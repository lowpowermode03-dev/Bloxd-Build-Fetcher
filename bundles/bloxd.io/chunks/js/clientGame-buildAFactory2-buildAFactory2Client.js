export const id = 12;
export const ids = [12];
export const modules = {
  39195: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      e: () => aI
    });
    const AI = new Map;

    function XI(II) {
      var LI;
      return null === II ? null : null !== (LI = AI.get(II)) && void 0 !== LI ? LI : null
    }

    function aI(II, LI) {
      return AI.set(II, LI), () => {
        AI.get(II) === LI && AI.delete(II)
      }
    }
  },
  65595: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI
    });
    var AI = eI(45210);
    const XI = [0, 0, 0];
    class aI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI;
        this.pool = II, this.origin = LI, this.count = 0, this.free = []
      }
      take() {
        var II;
        const LI = null !== (II = this.free.pop()) && void 0 !== II ? II : this.count++;
        return LI >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, LI + 1)), this.hide(LI), LI
      }
      release(II) {
        this.hide(II), this.free.push(II)
      }
      write(II, LI, eI, XI) {
        const {
          records: aI
        } = this.pool, {
          origin: KI
        } = this, SI = II * AI.e;
        aI[SI] = LI - KI[0], aI[SI + 1] = eI - KI[1], aI[SI + 2] = XI - KI[2], aI[SI + AI.g] = 0, this.pool.markDirty(II)
      }
      hide(II) {
        this.pool.records[II * AI.e + AI.g] = 1, this.pool.markDirty(II)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class KI {
      constructor(II, LI, eI) {
        this.api = II, this.model = LI, this.initialCapacity = eI, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(II) {
        let LI = this.kinds.get(II);
        if (void 0 === LI) {
          const eI = this.api.createInstancePool({
            ...this.model,
            item: II
          }, this.initialCapacity);
          null === eI || void 0 === eI || eI.setOrigin(this.origin[0], this.origin[1], this.origin[2]), LI = eI && new aI(eI, this.origin), this.kinds.set(II, LI)
        }
        return LI
      }
      follow(II) {
        const {
          origin: LI
        } = this;
        if (Math.abs(II[0] - LI[0]) <= 512 && Math.abs(II[1] - LI[1]) <= 512 && Math.abs(II[2] - LI[2]) <= 512) return !1;
        LI[0] = Math.floor(II[0]), LI[1] = Math.floor(II[1]), LI[2] = Math.floor(II[2]);
        for (const eI of this.kinds.values()) null === eI || void 0 === eI || eI.pool.setOrigin(LI[0], LI[1], LI[2]);
        return !0
      }
      commit() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.commit()
      }
      dispose() {
        for (const II of this.kinds.values()) null === II || void 0 === II || II.dispose();
        this.kinds.clear()
      }
    }
  },
  65553: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      default: () => rB
    });
    var AI = eI(73);
    const XI = [{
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
      aI = 10;
    let KI = !0;

    function SI() {
      return KI
    }

    function fI(II) {
      KI = II
    }
    const GI = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function uI() {
      return KI ? XI.length : aI
    }

    function yI(II) {
      var LI, eI;
      return null !== (LI = null === (eI = XI[II - 1]) || void 0 === eI ? void 0 : eI.reactorTier) && void 0 !== LI ? LI : 0
    }

    function TI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yI(II) > 0;
      return eI && !KI ? "hidden" : II <= LI ? "open" : eI ? LI < 5 ? "hidden" : LI < aI ? "teaser" : "locked" : "locked"
    }

    function HI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: AI,
        n: XI
      } = JI(II);
      return {
        key: LI[AI],
        params: {
          [AI]: eI ? String(XI) : XI
        }
      }
    }
    const vI = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function cI(II, LI) {
      return yI(II) > 0 && LI < aI
    }

    function JI(II) {
      const LI = yI(II);
      if (LI > 0) return {
        kind: "atomic",
        n: LI,
        short: `A${LI}`
      };
      const eI = function(II) {
        return II >= 6 && II <= 10 ? II - 6 + 1 : 0
      }(II);
      return eI > 0 ? {
        kind: "stage",
        n: eI,
        short: `S${eI}`
      } : {
        kind: "tier",
        n: II,
        short: String(II)
      }
    }

    function BI(II) {
      return XI[Math.max(1, Math.min(II, XI.length)) - 1]
    }

    function hI(II, LI) {
      return II < LI ? function(II) {
        var LI;
        return null !== (LI = XI[II]) && void 0 !== LI ? LI : null
      }(II) : null
    }
    const pI = "baf2CoreRequest";

    function zI(II) {
      var LI;
      return null !== (LI = II.baf2CoreOpen) && void 0 !== LI ? LI : aI
    }
    const dI = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function CI(II) {
      return dI.includes(II)
    }
    const wI = (II, LI) => LI.map((LI => [LI, [II]])),
      mI = Object.fromEntries([...wI("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...wI("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...wI("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...wI("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...wI("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...wI("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...wI("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...wI("Parts Bench", ["Focus Lens"]), ...wI("Machine Bench", ["Laser", "Collider"]), ...wI("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...wI("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...wI("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...wI("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...wI("Tool Bench", ["Mob Cage"]), ...wI("Tool Bench", ["Pocket Terminal"]), ...wI("Tool Bench", ["Comet Beacon"]), ...wI("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function UI(II) {
      var LI;
      return null !== (LI = mI[II]) && void 0 !== LI ? LI : ["Workbench"]
    }

    function sI(II) {
      return UI(II)[0]
    }
    XI.slice(1).map(((II, LI) => `Core Tier ${LI+2}`));
    var WI = eI(9539);
    const FI = ["on", "hud", "off"];

    function lI(II) {
      return "on" === II
    }
    const nI = "baf2RxRequest";

    function DI(II, LI) {
      for (var eI = arguments.length, AI = new Array(eI > 2 ? eI - 2 : 0), XI = 2; XI < eI; XI++) AI[XI - 2] = arguments[XI];
      return {
        baf2RxAt: [II[0], II[1], II[2]],
        baf2RxVerb: LI,
        baf2RxArgs: AI
      }
    }
    const OI = 2,
      MI = 4,
      NI = 8,
      ZI = 16,
      jI = 32,
      QI = 64,
      iI = 128,
      VI = 256,
      EI = 512;
    var xI = eI(441);
    const YI = "Mob Farm",
      rI = {
        Pig: 1,
        Cow: 1,
        Sheep: 1,
        Deer: 1,
        Stag: 1,
        "Draugr Zombie": 2,
        "Draugr Skeleton": 2,
        "Cave Golem": 3,
        "Magma Golem": 3
      },
      RI = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      qI = {
        1: 20,
        2: 60,
        3: 120
      },
      tI = "Caged ",
      gI = " Spawner Block";

    function PI(II) {
      return `lifeform:${(0,xI.sd)(II)}`
    }

    function bI(II) {
      if (!II) return null;
      if (II.startsWith(tI)) {
        const LI = II.slice(6);
        return RI.includes(LI) ? LI : null
      }
      if (II.endsWith(gI)) {
        const LI = II.slice(0, -14);
        return void 0 !== rI[LI] ? LI : null
      }
      return null
    }

    function kI(II) {
      return !0 === II.mobFarm
    }

    function oI(II, LI) {
      return qI[rI[LI]] * II.opMs / 1e3
    }
    const IL = new Map;
    const LL = "baf2IslandsRequest",
      eL = "baf2CoopRequest";

    function AL(II) {
      const LI = XI.findIndex((LI => LI.unlocks.includes(II)));
      return LI < 0 ? 1 : LI + 1
    }

    function XL(II) {
      return Math.floor(II).toLocaleString("en-US")
    }
    var aL = eI(65570);
    const KL = "baf2TerminalRequest";

    function SL(II, LI) {
      const eI = "number" === typeof II ? II : "one" === II ? 1 : "stack" === II ? 99 : LI;
      return Math.min(LI, eI)
    }
    const fL = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function GL(II) {
      return [0, 1, 2, 3].map((LI => 0 !== (II & 1 << LI)))
    }

    function uL(II) {
      const LI = [];
      for (let eI = 8; eI + 2 < II.length; eI += 3) LI.push([II[eI], II[eI + 1], II[eI + 2]]);
      return {
        focus: [II[0], II[1], II[2]],
        lasers: GL(II[3]),
        open: GL(II[4]),
        live: GL(II[5]),
        on: 1 === II[6],
        state: fL[II[7]],
        blockers: LI
      }
    }
    const yL = "baf2ColRequest",
      TL = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      HL = [{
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
    const vL = "Biomass",
      cL = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function JL(II) {
      return {
        input: vL,
        inputAmount: 1,
        output: II,
        outputAmount: 1
      }
    }
    const BL = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      hL = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      pL = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      zL = function(II, LI) {
        return {
          input: II,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: LI,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      dL = function(II, LI) {
        return {
          ...zL(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      CL = hL.map((II => dL(II, "Biomass", 2))),
      wL = {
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
          recipes: [zL("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), zL("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), zL("Raw Gold", "Gold Grit", 2), zL("Messy Stone", "Sand"), zL("Gravel", "Sand"), zL("Raw Voltite", "Voltite Dust", 2), zL("Moonstone", "Moonstone Dust", 4), zL("Wheat Seeds", "Fertiliser"), zL("Raw Uranium", "Uranium Grit", 2), dL("Mossy Messy Stone", "Sand"), ...CL],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [zL("Iron Grit", "Iron Bar"), zL("Copper Grit", "Copper Bar"), zL("Gold Grit", "Gold Bar"), zL("Raw Iron", "Iron Bar"), zL("Raw Copper", "Copper Bar"), zL("Raw Gold", "Gold Bar"), zL("Sand", "Glass"), zL("Messy Stone", "Stone"), ...xI.Fc.map((II => zL(II, "Charcoal", 1, 4))), zL("Wheat", "Bread", 1, 2), ...hL.map(((II, LI) => dL(II, pL[LI])))],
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
          recipes: [zL("Iron Bar", "Iron Plate"), zL("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [zL("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [zL("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [zL("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), zL("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), zL("Raw Gold", "Gold Grit", 3), zL("Raw Voltite", "Voltite Dust", 3), zL("Messy Stone", "Sand", 2), zL("Gravel", "Sand", 2), zL("Moonstone", "Moonstone Dust", 6), zL("Raw Uranium", "Uranium Grit", 3), dL("Mossy Messy Stone", "Sand", 2), ...CL],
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
          table: TL
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [zL("Coal", "Diamond", 1, 24), zL("Voltite Dust", "Moonstone", 1, 12)],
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
        ...aL.h
      },
      mL = {
        Crusher: [zL("Spent Pellet", "Glow Dust"), zL("Wheat Seeds", "Biomass"), zL("Wheat", "Biomass"), zL("Dead Bush", "Biomass"), zL("Dusk Moss", "Biomass"), zL("Rotten Flesh", "Biomass"), zL("Bone", "Biomass", 2)],
        "Shatter Mill": [zL("Spent Pellet", "Glow Dust"), zL("Wheat Seeds", "Biomass"), zL("Wheat", "Biomass"), zL("Dead Bush", "Biomass"), zL("Dusk Moss", "Biomass"), zL("Rotten Flesh", "Biomass"), zL("Bone", "Biomass", 2), ...xI.Fc.map((II => zL(II, "Biomass")))],
        Smelter: [zL("Biomass", "Fertiliser", 2)],
        Press: [zL("Coal", "Graphite", 1, 4)]
      },
      UL = "Power Coupler",
      sL = "Advanced Coupler",
      WL = "Nova Coupler",
      FL = [{
        item: UL,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: sL,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: WL,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const lL = new Map;

    function nL(II) {
      var LI, eI;
      return null !== (LI = null !== (eI = II.fuelSlot) && void 0 !== eI ? eI : II.couplerSlot) && void 0 !== LI ? LI : null
    }

    function DL(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!II.couplable) throw new Error(`${II.kind} takes no Power Coupler`);
      let eI = lL.get(II);
      eI || (eI = [], lL.set(II, eI));
      let AI = eI[LI];
      if (!AI) {
        var XI;
        const {
          divisor: aI,
          powerPerS: KI
        } = FL[LI - 1], SI = II.opMs / aI, fI = void 0 !== II.fluidMade || void 0 !== II.cryoMade ? II.powerPerOp : KI * SI / 1e3;
        AI = {
          ...II,
          fuelSlot: null,
          couplerSlot: null !== (XI = nL(II)) && void 0 !== XI ? XI : void 0,
          opMs: SI,
          powerPerOp: fI,
          coupled: !0
        }, LI > 1 && (AI = {
          ...AI,
          couplerLevel: LI
        }), eI[LI] = AI
      }
      return AI
    }
    const OL = new Map;
    const ML = new Map;

    function NL(II, LI) {
      if (null === LI || (eI = LI, !cL.includes(eI))) return II;
      var eI;
      let AI = ML.get(LI);
      return AI || (AI = {
        ...II,
        recipes: [JL(LI)]
      }, ML.set(LI, AI)), AI
    }

    function ZL(II) {
      return !0 === II.synth
    }
    const jL = (II, LI, eI, AI) => ({
        output: II,
        outputAmount: LI,
        tier: eI,
        inputs: AI.map((II => {
          let [LI, eI] = II;
          return {
            item: LI,
            amount: eI
          }
        }))
      }),
      QL = Object.fromEntries([jL("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), jL("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), jL("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), jL("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), jL("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), jL("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), jL("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), jL("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), jL("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), jL("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), jL("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), jL("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), jL("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), jL("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), jL("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), jL("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), jL("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), jL("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), jL("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), jL("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), jL("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), jL("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), jL("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), jL("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), jL("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), jL("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), jL("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), jL("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), jL("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), jL("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((II => [II.output, II]))),
      iL = new Map;

    function VL(II, LI) {
      let eI = wL[II];
      if (LI.atomic && (eI = function(II) {
          const LI = mL[II.kind];
          if (!LI) return II;
          let eI = OL.get(II.kind);
          if (!eI) {
            const AI = new Set(LI.map((II => II.input))),
              XI = II.recipes.filter((II => !AI.has(II.input)));
            eI = {
              ...II,
              recipes: [...XI, ...LI]
            }, OL.set(II.kind, eI)
          }
          return eI
        }(eI)), eI.synth) return NL(eI, LI.taught);
      if (LI.coupled && eI.couplable) return DL(eI, LI.level);
      const AI = eI.inputSlots && null !== LI.taught ? QL[LI.taught] : void 0;
      if (!AI) return eI;
      const XI = `${II}|${AI.output}`;
      let aI = iL.get(XI);
      return aI || (aI = {
        ...eI,
        bench: AI
      }, iL.set(XI, aI)), aI
    }
    const EL = ["Diamond", "Moonstone"];

    function xL(II) {
      return new Set(II.flatMap((II => II.bonus ? [II.output, II.bonus.item] : [II.output])).filter((II => !EL.includes(II))))
    }
    const YL = Object.values(wL).flatMap((II => II.recipes));
    xL(YL.filter((II => !0 !== II.nuclear))), xL([...YL.filter((II => !0 === II.nuclear)), ...Object.values(mL).flat()]);

    function rL(II) {
      return null === II.inputSlot && void 0 === II.inputSlots && void 0 === II.powerMade && void 0 === II.fluidMade && !II.treeCutter && void 0 === II.table
    }

    function RL(II) {
      return !0 === II.treeCutter
    }
    const qL = ["Voltite Cell"];

    function tL(II) {
      var LI, eI;
      return null !== (LI = null === (eI = II.fuels) || void 0 === eI ? void 0 : eI.some((II => qL.includes(II)))) && void 0 !== LI && LI
    }
    const gL = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(xI.Fc.map((II => [II, 8e3]))),
        ...Object.fromEntries(xI.Wc.map((II => [II, 2e3]))),
        "Voltite Cell": 12e4
      },
      PL = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      bL = {
        "Uranium Deposit": 4e3
      };

    function kL(II) {
      var LI;
      return null !== (LI = Object.keys(PL).find((LI => PL[LI] === II))) && void 0 !== LI ? LI : null
    }

    function oL(II) {
      return BL.includes(II)
    }

    function Ie(II) {
      return !0 !== II.nuclear || SI()
    }
    var Le = eI(435);
    var ee = eI(9619),
      Ae = eI(9551),
      Xe = eI(9631),
      ae = eI(9611);
    const Ke = "Reactor Controller",
      Se = "Reactor Port",
      fe = "Battery Cell",
      Ge = ["fuel", "water", "waste"],
      ue = {
        fuel: Se,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ye = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Te = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      He = "Reactor Frame",
      ve = "Reactor Glass",
      ce = {
        edge: [He],
        cap: [ve, Se],
        wall: [ve, Se],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Ke]
      },
      Je = {
        edge: [fe],
        cap: [fe],
        wall: [fe],
        inside: [fe],
        ctrl: [fe]
      },
      Be = ["edge", "cap", "wall", "inside"],
      he = ["Reactor Slag"];

    function pe(II) {
      return he.includes(ze(II))
    }

    function ze(II) {
      const LI = II.indexOf("|");
      return LI < 0 ? II : II.slice(0, LI)
    }

    function de(II) {
      return ze(II) === Ke ? "reactor" : null
    }

    function Ce(II) {
      return ze(II) !== Se ? null : II.endsWith("|Water") ? "water" : II.endsWith("|Waste") ? "waste" : "fuel"
    }

    function we(II) {
      const LI = Ce(II);
      return null === LI ? null : se(ue[Ge[(Ge.indexOf(LI) + 1) % Ge.length]], function(II) {
        return II.includes(me)
      }(II))
    }
    const me = "|meta|rot1|Formed",
      Ue = new Set([He, ve, Se]);

    function se(II, LI) {
      var eI;
      const AI = ze(II);
      if (!Ue.has(AI)) return II;
      if (AI !== Se) return LI ? AI + me : AI;
      const XI = null !== (eI = Ce(II)) && void 0 !== eI ? eI : "fuel";
      return LI ? "fuel" === XI ? AI + me : `${AI}${me}|${"water"===XI?"Water":"Waste"}` : ue[XI]
    }

    function We(II, LI) {
      const eI = qe(II, LI);
      if ("Air" === eI) return !1;
      const AI = "reactor" === II ? ce : Je;
      return Be.some((II => AI[II].includes(eI))) || "reactor" === II && he.includes(eI)
    }

    function Fe(II) {
      return Te[II]
    }

    function le(II) {
      var LI;
      return null !== (LI = ye[II]) && void 0 !== LI ? LI : ye[1]
    }

    function ne(II) {
      const [LI, , eI] = le(II);
      return [eI, 0, -LI]
    }

    function De(II, LI, eI, AI, XI, aI) {
      return {
        ctrl: [II[0], II[1], II[2]],
        rot: ye[LI] ? LI : 1,
        w: eI,
        h: AI,
        d: XI,
        cu: aI[0],
        cv: aI[1]
      }
    }

    function Oe(II, LI) {
      return "reactor" === II ? [Math.floor((LI - 1) / 2), 0] : [0, 0]
    }

    function Me(II, LI, eI, AI, XI) {
      let aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : II.rot;
      if (eI === II.w && AI === II.h && XI === II.d && aI === II.rot) return II;
      const [KI] = Oe(LI, II.w);
      if (II.cu === KI && II.cv <= 1) return De(II.ctrl, aI, eI, AI, XI, Oe(LI, eI));
      const SI = (II, LI) => Math.max(1, Math.min(LI, II));
      return De(II.ctrl, aI, eI, AI, XI, [SI(II.cu, eI - 2), 0 === II.cv ? 0 : SI(II.cv, AI - 2)])
    }
    const Ne = 11,
      Ze = 2 * Ne + 1;
    new Uint8Array(Ze * Ze * Ze);

    function je(II) {
      return II.w * II.h * II.d
    }

    function Qe(II) {
      const LI = ne(II.rot);
      return [II.ctrl[0] - LI[0] * II.cu, II.ctrl[1] - II.cv, II.ctrl[2] - LI[2] * II.cu]
    }

    function ie(II) {
      return II.cv * II.d * II.w + II.cu
    }

    function Ve(II, LI) {
      const eI = LI % II.w,
        AI = Math.floor(LI / II.w) % II.d;
      return [eI, Math.floor(LI / (II.w * II.d)), AI]
    }

    function Ee(II, LI) {
      const [eI, AI, XI] = Ve(II, LI), aI = Qe(II), KI = le(II.rot), SI = ne(II.rot);
      return [aI[0] + SI[0] * eI - KI[0] * XI, aI[1] + AI, aI[2] + SI[2] * eI - KI[2] * XI]
    }

    function xe(II, LI) {
      const eI = Qe(II),
        AI = le(II.rot),
        XI = ne(II.rot),
        aI = LI[0] - eI[0],
        KI = LI[2] - eI[2],
        SI = aI * XI[0] + KI * XI[2],
        fI = -(aI * AI[0] + KI * AI[2]),
        GI = LI[1] - eI[1];
      return SI < 0 || SI >= II.w || GI < 0 || GI >= II.h || fI < 0 || fI >= II.d ? -1 : (GI * II.d + fI) * II.w + SI
    }

    function Ye(II, LI) {
      if (LI === ie(II)) return "ctrl";
      const [eI, AI, XI] = Ve(II, LI), aI = 0 === AI || AI === II.h - 1, KI = Number(0 === eI || eI === II.w - 1) + Number(aI) + Number(0 === XI || XI === II.d - 1);
      return KI >= 2 ? "edge" : 1 === KI ? aI ? "cap" : "wall" : "inside"
    }

    function re(II, LI) {
      const [eI, AI, XI] = Ve(II, LI);
      return 0 === eI || eI === II.w - 1 || 0 === AI || AI === II.h - 1 || 0 === XI || XI === II.d - 1 ? -1 : ((AI - 1) * (II.d - 2) + (XI - 1)) * (II.w - 2) + (eI - 1)
    }

    function Re(II, LI) {
      const eI = II.w - 2,
        AI = II.d - 2,
        XI = LI % eI + 1,
        aI = Math.floor(LI / eI) % AI + 1;
      return ((Math.floor(LI / (eI * AI)) + 1) * II.d + aI) * II.w + XI
    }

    function qe(II, LI) {
      const eI = ze(LI);
      return "reactor" === II && eI === Ke ? He : eI
    }

    function te(II, LI, eI) {
      const AI = "ctrl" === LI ? ze(eI) : qe(II, eI);
      return ("reactor" === II ? ce : Je)[LI].includes(AI) ? "ok" : "Air" === AI ? "missing" : We(II, eI) ? "wrong" : "blocked"
    }

    function ge(II, LI) {
      return "battery" === II ? fe : "inside" === LI ? null : function(II, LI) {
        if ("inside" === LI || "ctrl" === LI || "battery" === II) return null;
        return "edge" === LI ? He : ve
      }(II, LI)
    }
    const Pe = {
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
      be = "Collider",
      ke = "Laser",
      oe = "Star Alloy",
      IA = "Glow Dust",
      LA = [be, "_Collider Focus"];

    function eA(II) {
      return LA.indexOf(ze(II))
    }

    function AA(II) {
      return ze(II) === ke
    }

    function XA(II) {
      return [
        [II[0], II[1], II[2]],
        [II[0], II[1] + 1, II[2]]
      ]
    }
    const aA = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function KA(II, LI, eI) {
      const AI = aA[LI];
      return [II[0] + AI[0] * eI, II[1], II[2] + AI[2] * eI]
    }

    function SA(II, LI) {
      if (LI[1] !== II[1]) return null;
      const eI = LI[0] - II[0],
        AI = LI[2] - II[2];
      if (0 !== eI === (0 !== AI)) return null;
      const XI = Math.abs(eI + AI);
      if (XI > Pe.LASER_D) return null;
      return {
        dir: AI < 0 ? 0 : eI > 0 ? 1 : AI > 0 ? 2 : 3,
        ku: XI
      }
    }

    function fA(II, LI, eI) {
      const AI = LI => Math.abs(II[0] - LI[0]) <= 1 && Math.abs(II[1] - LI[1]) <= 1;
      return AI(LI) || AI(eI)
    }

    function GA(II, LI) {
      return function(II, LI, eI, AI) {
        return [0, 1, 2, 3].map((XI => {
          for (let aI = 1; aI <= Pe.LASER_D; aI++) {
            const KI = KA(II, XI, aI);
            if (fA([KI[0], KI[2]], LI, eI) || !AI(KI)) return !1
          }
          return !0
        }))
      }(XA(II)[1], LI.spawnXZ, LI.coreXZ, (II => II[1] >= ee.j && II[1] < ee.j + ee.m && II[0] >= LI.minXZ[0] && II[0] <= LI.maxXZ[0] && II[2] >= LI.minXZ[1] && II[2] <= LI.maxXZ[1]))
    }
    const uA = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function yA(II) {
      return Math.max(48 + 16 * II, BI(II).machineAllowance)
    }
    const TA = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function HA(II) {
      const LI = II.split("|")[0];
      return TA.includes(LI) ? "Solar Panel" : LI === Xe.c ? "Fluid Pipe" : eA(LI) >= 0 ? "Collider" : (eI = LI, uA.includes(eI) ? LI : null);
      var eI
    }
    const vA = "buildAFactory2Game:solarPanelDescription";
    const cA = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function JA(II, LI) {
      var eI;
      return null !== (eI = cA.find((eI => {
        var AI;
        return (null !== (AI = II.level(eI)) && void 0 !== AI ? AI : 0) >= LI
      }))) && void 0 !== eI ? eI : null
    }
    const BA = "buildAFactory2Game:";
    let hA = null;
    const pA = {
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
      zA = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      dA = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      CA = {
        "Loot Chest": `${BA}lookRuinChestName`
      };

    function wA(II, LI) {
      var eI, AI, XI;
      let aI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LI;
      if ("Solar Panel" === HA(LI)) return {
        name: (0, xI.zd)(II.displayName("Solar Panel")),
        detail: vA,
        detailItem: null
      };
      const KI = LI.endsWith(" Ore"),
        fI = (hA ??= new Set([...Object.keys((0, Ae.i)()), ...Object.keys((0, Xe.w)())].map((II => II.split("|")[0]))), hA).has(LI),
        GI = KI || fI ? null : function(II) {
          var LI;
          return II.endsWith(" Log") && !II.startsWith("Barkless ") ? "lookLog" : II.endsWith(" Sapling") ? "lookSapling" : II.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (LI = pA[II]) && void 0 !== LI ? LI : null
        }(LI);
      if (!II.isBlock(LI) || !KI && !fI && null === GI) return null;
      const uI = null !== (eI = CA[LI]) && void 0 !== eI ? eI : (0, xI.Lb)(LI, null !== (AI = II.displayName(aI)) && void 0 !== AI ? AI : II.displayName(LI));
      if (null !== GI) return {
        name: uI,
        detail: `${BA}${GI}`,
        detailItem: null
      };
      const yI = null !== (XI = zA[LI]) && void 0 !== XI ? XI : SI() ? dA[LI] : void 0;
      if (fI && void 0 !== yI) return {
        name: uI,
        detail: `${BA}${yI}`,
        detailItem: null
      };
      const TI = PL[LI];
      if (void 0 !== TI) return {
        name: uI,
        detail: `${BA}lookDeposit`,
        detailItem: (0, xI.Lb)(TI, II.displayName(TI))
      };
      const HI = II.harvestLevel(LI);
      if (KI && "rock" === II.harvestType(LI) && 0 !== HI) {
        const LI = JA(II, null !== HI && void 0 !== HI ? HI : 0);
        if (LI === cA[0]) return {
          name: uI,
          detail: `${BA}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== LI) return {
          name: uI,
          detail: `${BA}lookPickaxe`,
          detailItem: (0, xI.Lb)(LI, II.displayName(LI))
        }
      }
      return {
        name: uI,
        detail: (0, xI.zd)(II.description(LI)),
        detailItem: null
      }
    }

    function mA(II) {
      return II < ee.j - 24
    }
    const UA = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const sA = "Wrench",
      WA = "Nova Wrench";

    function FA(II) {
      return II === sA || II === WA
    }
    const lA = [...ee.D, "Belt Lift", "Belt Drop"];
    const nA = ["Belt Lift", "Belt Drop"],
      DA = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function OA(II) {
      return II.split("|")[0]
    }

    function MA(II) {
      const LI = /\|rot(\d)/.exec(II);
      return LI ? Number(LI[1]) : 1
    }

    function NA(II) {
      return II % 4 + 1
    }

    function ZA(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === LI && "" === eI ? II : `${II}|meta|rot${LI}${eI}`
    }

    function jA(II) {
      return OA(II) === ee.u ? (0, ee.J)(II) ? "gateRight" : "gateLeft" : (0, ee.N)(II)
    }

    function QA(II) {
      const LI = OA(II),
        eI = MA(II);
      if (ee.D.includes(LI)) return (0, ee.E)(LI, NA(eI), null);
      if (LI === ee.f) return (0, ee.Q)(NA(eI), (0, ee.M)(II));
      if (LI === ee.v) {
        const AI = DA[(0, ee.N)(II)];
        return null === AI ? ZA(LI, NA(eI)) : ZA(LI, eI, ee.z[AI])
      }
      return LI === ee.u ? (0, ee.J)(II) ? ZA(LI, NA(eI)) : ZA(LI, eI, ee.i) : ae.d.includes(LI) && !nA.includes(LI) || oL(LI) ? ZA(LI, NA(eI)) : null
    }

    function iA(II) {
      return ae.d.includes(II) || oL(II) || null !== HA(II)
    }

    function VA(II) {
      return "Solar Panel" === HA(II)
    }
    const EA = "buildAFactory2Game:",
      xA = {
        leftFront: `${EA}lookSplitDetail_leftFront`,
        frontRight: `${EA}lookSplitDetail_frontRight`,
        gateRight: `${EA}lookGateDetail_gateRight`
      };

    function YA(II, LI) {
      var eI;
      let AI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const XI = jA(II),
        aI = null === XI ? null : `${EA}${XI.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${XI}`,
        KI = null === XI ? null : null !== (eI = xA[XI]) && void 0 !== eI ? eI : null;
      if (FA(LI) && AI) {
        const eI = OA(II);
        return LI === WA && SI() && function(II) {
          return lA.includes(OA(II))
        }(II) ? {
          mode: aI,
          detail: KI,
          next: `${EA}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: aI,
          detail: KI,
          next: iA(eI) && !VA(eI) ? `${EA}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const fI = FA(LI) ? QA(II) : null;
      if (null === fI) return {
        mode: aI,
        detail: KI,
        next: null,
        nextState: null
      };
      const GI = jA(fI);
      return null === GI || MA(fI) !== MA(II) ? {
        mode: aI,
        detail: KI,
        next: `${EA}lookWrenchTurn`,
        nextState: null
      } : {
        mode: aI,
        detail: KI,
        next: `${EA}lookWrenchNext`,
        nextState: `${EA}lookWrenchState_${GI}`
      }
    }
    const rA = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const RA = "Arc Caster",
      qA = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      tA = (Object.values(qA), "Jet Chestplate"),
      gA = "Nova Jet Chestplate",
      PA = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      bA = Object.values(PA);

    function kA(II, LI, eI) {
      return Math.min(function(II) {
        return SI() && yI(II) >= 5 ? 20 : 10
      }(eI), Math.floor(function(II, LI) {
        return Math.max(0, II) + (SI() ? Math.max(0, LI) : 0)
      }(II, LI) / 5))
    }

    function oA(II, LI, eI) {
      const AI = kA(LI, eI, II),
        XI = yI(II),
        aI = (XI >= 3 ? 55 : XI >= 1 ? 50 : II >= 8 ? 45 : 30) + AI,
        KI = Math.max(100 + AI, 2 * aI);
      return {
        arcDamage: aI,
        arcPierce: II >= 7 ? 2 : 1,
        arcChain: II >= 10,
        barrierMax: (XI >= 4 ? 100 : XI >= 2 ? 90 : II >= 9 ? 80 : II >= 6 ? 60 : 40) + 5 * AI,
        barrierRegenPerS: XI >= 5 ? 20 : II >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * AI,
        novaShieldRegenPerS: 32,
        bladeDamage: KI,
        bladePunch: Math.round(.5 * KI),
        forgeRank: AI
      }
    }
    const IX = {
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
    var LX = eI(39195),
      eX = eI(4162),
      AX = eI(4155),
      XX = eI(26),
      aX = eI(2089),
      KX = eI(1315),
      SX = eI(1326),
      fX = eI(1309),
      GX = eI.n(fX);

    function uX(II) {
      return !0 === II.field
    }
    const yX = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function TX(II) {
      return yX.has(II) ? `buildAFactory2Game:itemPlural_${(0,xI.sd)(II)}` : null
    }
    var HX = eI(1438),
      vX = eI(1771),
      cX = eI(2706),
      JX = eI(2492),
      BX = eI(1786),
      hX = eI(42488),
      pX = eI(29),
      zX = eI(42486),
      dX = eI(45216);
    const CX = "baf2QuestView",
      wX = "baf2PlayerY",
      mX = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class UX {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = II, this.view = {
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
      set(II, LI) {
        var eI, AI, XI, aI, KI, SI, fI, GI;
        const uI = JSON.stringify(II.baf2QuestName) === JSON.stringify(this.view.name),
          yI = new Set(this.view.rows.filter((II => II.done)).map((II => II.id))),
          TI = new Set(this.view.rows.filter((II => II.justFinished)).map((II => II.id))),
          HI = II.baf2QuestSide,
          vI = null !== HI && !0 === II.baf2QuestSideFocus;
        let cI = !1,
          JI = 0;
        const BI = II.baf2QuestSteps.map((II => {
            const LI = MX(II, mX.has(II[0]) ? II[0] : "" + JI++),
              eI = uI && LI.done && !yI.has(LI.id);
            return LI.justFinished = eI || uI && LI.done && TI.has(LI.id), cI ||= eI, LI
          })),
          hI = OX(BI);
        hI >= 0 && !vI && (BI[hI].current = !0);
        const pI = !uI && null !== II.baf2QuestName,
          zI = JSON.stringify(HI && [HI[0], HI[1]]),
          dI = zI === JSON.stringify(null !== (eI = null === (AI = this.view.side) || void 0 === AI ? void 0 : AI.name) && void 0 !== eI ? eI : null),
          CI = null !== HI && !this.sidesSeen.has(zI);
        CI && this.sidesSeen.add(zI), this.serverTutorial = null !== (XI = II.baf2QuestTutorial) && void 0 !== XI ? XI : "on", (null !== (aI = II.baf2QuestTutorialSeq) && void 0 !== aI ? aI : 0) >= this.pickSeq && this.endPick();
        const wI = !uI || !dI || II.baf2QuestTier !== this.view.tier;
        this.view = {
          name: II.baf2QuestName,
          rows: BI,
          reward: II.baf2QuestReward,
          goal: II.baf2QuestGoal,
          pulse: this.view.pulse + (cI || pI ? 1 : 0),
          itemNames: LI,
          side: HI && {
            name: [HI[0], HI[1]],
            row: {
              ...MX(HI[2], "side"),
              current: vI
            },
            goal: null !== (KI = HI[3]) && void 0 !== KI ? KI : null
          },
          sideCameUpAt: CI ? Date.now() : this.view.sideCameUpAt,
          tier: II.baf2QuestTier,
          core: II.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (SI = II.baf2QuestAlso) && void 0 !== SI ? SI : [],
          depth: null !== (fI = II.baf2QuestDepth) && void 0 !== fI ? fI : null,
          tutorial: null !== (GI = this.pickedTutorial) && void 0 !== GI ? GI : this.serverTutorial,
          tutorialKnown: !0
        }, this.zy(), cI && this.scheduleClear(), wI && this.requestBook()
      }
      setTutorial(II) {
        return this.endPick(), this.pickedTutorial = II, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.zy()
        }), dX.b), this.view = {
          ...this.view,
          tutorial: II
        }, this.zy(), this.pickSeq
      }
      onPlayerY(II) {
        const LI = Math.floor(II);
        LI !== this.playerY && (this.playerY = LI, this.view.depth && pX.i.zy(wX, LI))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(II) {
        this.view = {
          ...this.view,
          chapters: II.baf2BookChapters
        }, this.zy()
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
            rows: this.view.rows.map((II => II.justFinished ? {
              ...II,
              justFinished: !1
            } : II))
          }, this.zy()
        }), 2400)
      }
      zy() {
        pX.i.zy(CX, this.view, !0)
      }
    }

    function sX(II, LI) {
      return II.sideCameUpAt > 0 && LI - II.sideCameUpAt < 2400
    }

    function WX(II) {
      return (null === II.name || FX(II)) && null === II.side && null !== II.chapters
    }

    function FX(II) {
      var LI;
      return "quest_forgeOngoing" === (null === (LI = II.name) || void 0 === LI ? void 0 : LI[0])
    }

    function lX(II) {
      return II.filter((II => !mX.has(II.key)))
    }

    function nX(II) {
      return II.key.startsWith("stepCraft")
    }

    function DX(II, LI) {
      const eI = new Set,
        AI = II.side ? [...II.rows, II.side.row] : II.rows;
      for (const aI of AI)
        if (!aI.done) {
          !aI.item || LI && !nX(aI) || eI.add(aI.item);
          for (const [II, LI, AI] of null !== (XI = aI.chips) && void 0 !== XI ? XI : []) {
            var XI;
            LI < AI && eI.add(II)
          }
        } return eI
    }

    function OX(II) {
      const LI = II.findIndex((II => !II.done && !II.away));
      return LI >= 0 ? LI : II.findIndex((II => !II.done))
    }

    function MX(II, LI) {
      let [eI, AI, XI, aI, KI, SI, fI, GI, uI, yI] = II;
      return {
        id: LI,
        key: eI,
        params: AI,
        item: XI,
        amount: aI,
        total: KI,
        done: SI,
        chips: null !== fI && void 0 !== fI ? fI : null,
        current: !1,
        away: !0 === GI,
        madeFor: null !== uI && void 0 !== uI ? uI : [],
        also: null !== yI && void 0 !== yI ? yI : [],
        justFinished: !1
      }
    }
    const NX = "baf2QuestItems",
      ZX = new Set;
    let jX = new Set,
      QX = null;

    function iX(II) {
      var LI;
      const eI = lI(II.tutorial),
        AI = eI ? DX(II, !0) : ZX;
      "inventory" === (null === (LI = KX.h.topDialog()) || void 0 === LI ? void 0 : LI.menu) ? (QX = null, (0, zX.u)(AI)) : QX = AI;
      const XI = eI ? DX(II, !1) : ZX;
      (0, hX.c)(XI, jX) || (jX = XI, pX.i.zy(NX, jX))
    }

    function VX() {
      const II = pX.i.subscribe(CX, iX),
        LI = pX.i.subscribe("appManagerUpdated|menuStack", (II => {
          "inventory" === (0, SX.t)(II) && (() => {
            if (QX) {
              const II = QX;
              QX = null, (0, zX.u)(II)
            }
          })()
        }));
      return () => {
        pX.i.unsubscribe(II), pX.i.unsubscribe(LI)
      }
    }

    function EX() {
      return (0, BX.d)(NX, (() => jX))
    }
    var xX = eI(65558);
    const YX = [{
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

    function rX(II, LI) {
      return [`Deposit Seed (${II})`, {
        item: PL[`${II} Deposit`],
        amount: LI
      }]
    }
    const RX = Object.fromEntries([rX("Coal", 8), rX("Iron", 8), rX("Copper", 8), rX("Gold", 6), rX("Voltite", 4), rX("Uranium", 4)]),
      qX = "Relay Coil",
      tX = new Map;

    function gX(II) {
      let LI = tX.get(II);
      if (!LI) {
        const eI = Math.max(1, II);
        LI = YX.filter((II => {
          var LI;
          return eI >= II.fromTier && eI <= (null !== (LI = II.untilTier) && void 0 !== LI ? LI : 1 / 0)
        })).map((II => II.later && eI >= II.later.tier ? {
          ...II,
          weight: II.later.weight
        } : II)), tX.set(II, LI)
      }
      return LI
    }

    function PX(II) {
      return gX(II).some((II => {
        let {
          item: LI
        } = II;
        return LI === qX
      }))
    }

    function bX(II, LI) {
      var eI, AI;
      const XI = null !== (eI = null === (AI = YX.find((LI => LI.item === II))) || void 0 === AI ? void 0 : AI.amount) && void 0 !== eI ? eI : 1;
      return LI && II === qX ? 2 * XI : XI
    }

    function kX(II) {
      return II.startsWith("Deposit Seed (")
    }

    function oX(II, LI) {
      const eI = gX(II);
      return LI ? eI.filter((II => LI(II.item))) : eI
    }

    function Ia(II) {
      return II.reduce(((II, LI) => II + LI.weight), 0)
    }

    function La(II, LI) {
      const eI = oX(II, LI),
        AI = Ia(eI);
      return eI.map((II => ({
        find: II,
        chance: II.weight / AI
      })))
    }
    const ea = 6e4,
      Aa = new Intl.NumberFormat("en-US");

    function Xa(II, LI) {
      const eI = II >= 10 ? Math.round(II) : Math.round(10 * II) / 10;
      return 0 === eI ? "0" : `${LI}${Aa.format(eI)}`
    }

    function aa(II) {
      return II < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Aa.format(II) : II < 1e6 ? `${II<1e5?Math.floor(II/100)/10:Math.floor(II/1e3)}k` : Math.floor(II / 1e5) / 10 + "M"
    }

    function Ka(II) {
      return II < 0 ? "\u2212" + -II : String(II)
    }

    function Sa(II, LI) {
      const eI = Math.max(1, Math.round(LI));
      if (eI < 60) return II("buildAFactory2Game:durationSeconds", {
        seconds: String(eI)
      });
      const AI = Math.round(eI / 60);
      if (AI < 60) return II("buildAFactory2Game:durationMinutes", {
        minutes: String(AI)
      });
      const XI = String(Math.floor(AI / 60));
      return AI % 60 === 0 ? II("buildAFactory2Game:durationWholeHours", {
        hours: XI
      }) : II("buildAFactory2Game:durationHours", {
        hours: XI,
        minutes: String(AI % 60)
      })
    }
    var fa = eI(65562),
      Ga = eI(1336);

    function ua(II, LI) {
      return null !== II && II > LI + 1
    }

    function ya(II) {
      const LI = 100 * II;
      return String(LI <= 0 || LI >= 1 ? Math.round(LI) : Math.max(.1, Math.round(10 * LI) / 10))
    }

    function Ta(II) {
      let {
        item: LI,
        amount: eI
      } = II;
      return (0, Ga.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), eI > 1 && (0, Ga.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", eI]
        })]
      })
    }

    function Ha(II) {
      let {
        label: LI,
        names: eI
      } = II;
      const [XI, aI] = (0, AI.useState)(!1), KI = eI.join(" / ");
      return (0, Ga.jsxs)(Ga.Fragment, {
        children: [(0, Ga.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: KI,
          "aria-expanded": XI,
          onClick: () => {
            aI(!XI)
          },
          children: LI
        }), XI && (0, Ga.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: KI
        })]
      })
    }

    function va(II) {
      let {
        tier: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), {
        key: AI,
        params: XI
      } = HI(LI, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), aI = eI(`buildAFactory2Game:${AI}`, XI);
      return (0, Ga.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Ga.jsx)(vX.d, {
          name: "lock"
        }), aI]
      })
    }
    const ca = (0, AI.createContext)(null);

    function Ja() {
      const {
        t: II
      } = (0, HX.C)(), LI = (0, AI.useContext)(ca);
      return (0, AI.useEffect)((() => null === LI || void 0 === LI ? void 0 : LI()), [LI]), (0, Ga.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: II("buildAFactory2Game:recipeForQuest"),
        "aria-label": II("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Ba(II) {
      let {
        title: LI,
        count: eI,
        children: XI,
        startOpen: aI = !0
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), [SI, fI] = (0, AI.useState)((() => aI && !(0, fa.e)())), [GI, uI] = (0, AI.useState)(0), yI = (0, AI.useCallback)((() => (uI((II => II + 1)), () => {
        uI((II => II - 1))
      })), []);
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2Recipes", {
          Open: SI
        }),
        children: [(0, Ga.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            fI(!SI)
          },
          "aria-expanded": SI,
          children: [KI("buildAFactory2Game:recipesToggle", {
            title: LI,
            count: String(eI)
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: SI ? "\u25be" : "\u25b8"
          })]
        }), SI && (0, Ga.jsxs)(ca.Provider, {
          value: yI,
          children: [(0, Ga.jsx)("ul", {
            className: "Baf2RecipeList",
            children: XI
          }), GI > 0 && (0, Ga.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Ga.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), KI("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const ha = "buildAFactory2Game:",
      pa = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const za = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      da = {
        "Uranium Grit": aI,
        "Raw Uranium": aI
      };

    function Ca(II) {
      var LI;
      return null !== (LI = da[II]) && void 0 !== LI ? LI : Math.max(AL(II), za[II] ? AL(za[II]) : 1, function(II) {
        const LI = XI.findIndex((LI => LI.cost.some((LI => LI.item === II))));
        return LI > aI ? LI : 1
      }(II))
    }

    function wa(II, LI) {
      return ma(LI) ? Ca(LI) : function(II) {
        if (pa.has(II)) return 1;
        const LI = XI.findIndex((LI => LI.newDeposits.some((LI => {
          let {
            block: eI
          } = LI;
          return eI === II
        }))));
        return LI < 0 ? 1 : LI + 1
      }(II)
    }

    function ma(II) {
      return II in da || yI(Ca(II)) > 0
    }

    function Ua(II, LI) {
      return VL(II, {
        coupled: !1,
        taught: null,
        atomic: SI() && LI >= 11
      }).recipes
    }

    function sa(II, LI) {
      const eI = TI(II, LI, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yI(II) > 0);
      return "open" === eI || "locked" === eI
    }

    function Wa(II, LI) {
      return II.map(((II, eI) => ({
        value: II,
        idx: eI,
        tier: LI(II)
      }))).sort(((II, LI) => II.tier - LI.tier || II.idx - LI.idx)).map((II => {
        let {
          value: LI
        } = II;
        return LI
      }))
    }

    function Fa(II, LI, eI) {
      const AI = TI(II, LI);
      if ("hidden" === AI || "open" === AI) return null;
      if ("teaser" === AI) return {
        tag: {
          translationKey: `${ha}${eI?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${ha}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const XI = HI(II, {
          tier: eI ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        aI = HI(II, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${ha}${XI.key}`,
          params: XI.params
        },
        reason: {
          translationKey: `${ha}${aI.key}`,
          params: aI.params
        }
      }
    }

    function la(II) {
      return !kX(II)
    }

    function na(II) {
      let {
        seconds: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)();
      return (0, Ga.jsx)(Ba, {
        title: eI("buildAFactory2Game:recipesCuts", {
          seconds: LI
        }),
        count: 1,
        children: (0, Ga.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ga.jsx)(Ta, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ga.jsx)(Ta, {
            item: "Maple Log",
            amount: 1
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipeName",
            children: eI("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Da(II) {
      let {
        fertilised: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)();
      return (0, Ga.jsxs)(Ba, {
        title: eI("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Ga.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ga.jsx)(Ta, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ga.jsx)(Ta, {
            item: "Wheat",
            amount: 1
          }), (0, Ga.jsx)(Ta, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipeName",
            children: eI("buildAFactory2Game:recipeField")
          })]
        }), (0, Ga.jsxs)("li", {
          className: GX()("Baf2Recipe", {
            InUse: LI
          }),
          children: [(0, Ga.jsx)(Ta, {
            item: "Fertiliser",
            amount: 1
          }), (0, Ga.jsx)("span", {
            className: "Baf2RecipeName",
            children: eI("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Oa(II) {
      let {
        tier: LI,
        seconds: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = function(II) {
        return II >= 5 ? HL : TL
      }(LI);
      return (0, Ga.jsx)(Ba, {
        title: AI("buildAFactory2Game:recipesBringsUp", {
          seconds: eI
        }),
        count: XI.length,
        children: XI.map((II => {
          let {
            item: LI,
            chance: eI
          } = II;
          return (0, Ga.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ga.jsx)(Ta, {
              item: LI,
              amount: 1
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(AI, LI)
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: AI("buildAFactory2Game:recipeChance", {
                percent: ya(eI)
              })
            })]
          }, LI)
        }))
      })
    }

    function Ma(II) {
      let {
        tier: LI,
        seconds: eI,
        noSeeds: AI,
        doubleRelay: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), KI = EX(), SI = La(LI, AI ? la : void 0), fI = AI && La(LI).length > SI.length, GI = PX(LI);
      return (0, Ga.jsxs)(Ba, {
        title: aI("buildAFactory2Game:recipesRecycles", {
          seconds: eI
        }),
        count: SI.length,
        children: [SI.map((II => {
          let {
            find: LI,
            chance: eI
          } = II;
          return (0, Ga.jsxs)("li", {
            className: "Baf2Recipe",
            children: [KI.has(LI.item) && (0, Ga.jsx)(Ja, {}), (0, Ga.jsx)(Ta, {
              item: LI.item,
              amount: bX(LI.item, XI)
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(aI, LI.item)
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aI("buildAFactory2Game:recipeChance", {
                percent: ya(eI)
              })
            })]
          }, LI.item)
        })), fI && (0, Ga.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ga.jsx)("span", {
            className: "Baf2RecipeName",
            children: aI("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), GI && (0, Ga.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ga.jsx)("span", {
            className: "Baf2RecipeName",
            children: aI("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Na(II) {
      let {
        tier: LI,
        seconds: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = Object.entries(RX).filter((II => {
        let [, {
          item: eI
        }] = II;
        return sa(Ca(eI), LI, ma(eI))
      }));
      return (0, Ga.jsx)(Ba, {
        title: AI("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: eI
        }),
        count: XI.length,
        children: XI.map((II => {
          let [LI, {
            item: eI,
            amount: XI
          }] = II;
          return (0, Ga.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ga.jsx)(Ta, {
              item: LI,
              amount: 1
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ga.jsx)(Ta, {
              item: eI,
              amount: XI
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(AI, eI)
            })]
          }, LI)
        }))
      })
    }

    function Za(II) {
      let {
        tier: LI,
        seconds: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = EX(), aI = Wa(Object.entries(PL).filter((II => {
        let [eI, AI] = II;
        return sa(wa(eI, AI), LI, ma(AI))
      })), (II => {
        let [LI, eI] = II;
        return wa(LI, eI)
      }));
      return (0, Ga.jsx)(Ba, {
        title: AI("buildAFactory2Game:recipesDigs", {
          seconds: eI
        }),
        count: aI.length,
        children: aI.map((II => {
          let [eI, aI] = II;
          const KI = wa(eI, aI),
            SI = KI > LI ? KI : null,
            fI = bL[eI],
            GI = null === SI && XI.has(aI);
          return (0, Ga.jsxs)("li", {
            className: GX()("Baf2Recipe", {
              Locked: null !== SI,
              Far: ua(SI, LI)
            }),
            children: [GI && (0, Ga.jsx)(Ja, {}), (0, Ga.jsx)(Ta, {
              item: eI,
              amount: 1
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ga.jsx)(Ta, {
              item: aI,
              amount: 1
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(AI, aI)
            }), void 0 !== fI && (0, Ga.jsx)("span", {
              className: "Baf2RecipeMore",
              children: AI("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / fI)
              })
            }), null !== SI && (0, Ga.jsx)(va, {
              tier: SI
            })]
          }, eI)
        }))
      })
    }

    function ja(II) {
      var LI;
      let {
        def: eI,
        seconds: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)();
      return (0, Ga.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ga.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (LI = eI.fuels) && void 0 !== LI ? LI : []).map((II => (0, Ga.jsx)(Ta, {
            item: II,
            amount: 1
          }, II))), (0, Ga.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ga.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ga.jsx)(vX.d, {
              name: "bolt"
            }), XI("buildAFactory2Game:recipePower", {
              power: XL(eI.powerMade),
              seconds: AI
            })]
          })]
        })
      })
    }

    function Qa(II) {
      let {
        def: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)();
      return (0, Ga.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ga.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ga.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ga.jsx)(vX.d, {
              name: "bolt"
            }), eI("buildAFactory2Game:recipeMixer", {
              cryo: Xa((0, aL.y)(LI, LI.cryoMade), "")
            })]
          })
        })
      })
    }

    function ia(II) {
      let {
        def: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)();
      return (0, Ga.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ga.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ga.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ga.jsx)(vX.d, {
              name: "bolt"
            }), eI("buildAFactory2Game:recipeCondenser", {
              power: Xa((0, aL.y)(LI, LI.powerPerOp), ""),
              water: Xa((0, aL.y)(LI, LI.fluidMade), "")
            })]
          })
        })
      })
    }

    function Va(II) {
      let {
        kind: LI,
        def: eI,
        input: AI,
        tier: XI,
        noSeeds: aI = !1,
        doubleRelay: KI = !1
      } = II;
      const SI = String(eI.opMs / 1e3);
      return RL(eI) ? (0, Ga.jsx)(na, {
        seconds: SI
      }) : eI.field ? (0, Ga.jsx)(Da, {
        fertilised: null !== AI
      }) : eI.table ? (0, Ga.jsx)(Oa, {
        tier: XI,
        seconds: SI
      }) : eI.recycles ? (0, Ga.jsxs)(Ga.Fragment, {
        children: [(0, Ga.jsx)(Ma, {
          tier: XI,
          seconds: SI,
          noSeeds: aI,
          doubleRelay: KI
        }), (0, Ga.jsx)(Na, {
          tier: XI,
          seconds: SI
        })]
      }) : rL(eI) ? (0, Ga.jsx)(Za, {
        tier: XI,
        seconds: SI
      }) : void 0 !== eI.fluidMade ? (0, Ga.jsx)(ia, {
        def: eI
      }) : void 0 !== eI.cryoMade ? (0, Ga.jsx)(Qa, {
        def: eI
      }) : void 0 !== eI.powerMade ? (0, Ga.jsx)(ja, {
        def: eI,
        seconds: SI
      }) : (0, Ga.jsx)(Ea, {
        kind: LI,
        input: AI,
        tier: XI,
        seconds: SI
      })
    }

    function Ea(II) {
      let {
        kind: LI,
        input: eI,
        tier: AI,
        seconds: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), KI = EX(), SI = Wa(function(II) {
        const LI = new Map;
        for (const XI of II) {
          var eI, AI;
          const II = [XI.output, XI.outputAmount, XI.inputAmount, null === (eI = XI.bonus) || void 0 === eI ? void 0 : eI.item, null === (AI = XI.bonus) || void 0 === AI ? void 0 : AI.chance].join("|"),
            aI = LI.get(II);
          aI ? aI.inputs.push(XI.input) : LI.set(II, {
            inputs: [XI.input],
            inputAmount: XI.inputAmount,
            output: XI.output,
            outputAmount: XI.outputAmount,
            bonus: XI.bonus
          })
        }
        return [...LI.values()]
      }(Ua(LI, AI).filter(Ie)), (II => Ca(II.output))).filter((II => sa(Ca(II.output), AI, ma(II.output))));
      return (0, Ga.jsx)(Ba, {
        title: aI("buildAFactory2Game:recipesEach", {
          seconds: XI
        }),
        count: SI.length,
        children: SI.map((II => {
          const LI = null !== eI && II.inputs.includes(eI),
            XI = II.inputs.length > 3 ? [LI ? eI : II.inputs[0]] : II.inputs,
            SI = Ca(II.output) > AI ? Ca(II.output) : null,
            fI = null === SI && KI.has(II.output);
          return (0, Ga.jsxs)("li", {
            className: GX()("Baf2Recipe", {
              InUse: LI,
              Locked: null !== SI,
              Far: ua(SI, AI)
            }),
            children: [fI && (0, Ga.jsx)(Ja, {}), XI.map(((LI, eI) => (0, Ga.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [eI > 0 && (0, Ga.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Ga.jsx)(Ta, {
                item: LI,
                amount: II.inputAmount
              })]
            }, LI))), XI.length < II.inputs.length && (0, Ga.jsx)(Ha, {
              label: aI("buildAFactory2Game:recipeMore", {
                count: String(II.inputs.length - XI.length)
              }),
              names: II.inputs.filter((II => !XI.includes(II))).map((II => (0, xX.h)(aI, II)))
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ga.jsx)(Ta, {
              item: II.output,
              amount: II.outputAmount
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(aI, II.output)
            }), II.bonus && (0, Ga.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [aI("buildAFactory2Game:recipeBonus", {
                percent: ya(II.bonus.chance)
              }), (0, Ga.jsx)(Ta, {
                item: II.bonus.item,
                amount: 1
              })]
            }), null !== SI && (0, Ga.jsx)(va, {
              tier: SI
            })]
          }, `${II.output}|${II.inputs[0]}`)
        }))
      })
    }

    function xa(II) {
      let {
        taught: LI,
        tier: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = EX(), aI = Wa(Object.values(QL), (II => II.tier)).filter((II => sa(II.tier, eI)));
      return (0, Ga.jsx)(Ba, {
        title: AI("buildAFactory2Game:benchCanMake"),
        count: aI.length,
        startOpen: !1,
        children: aI.map((II => {
          const aI = II.tier > eI,
            KI = !aI && XI.has(II.output);
          return (0, Ga.jsxs)("li", {
            className: GX()("Baf2Recipe", {
              InUse: II.output === LI,
              Locked: aI,
              Far: ua(aI ? II.tier : null, eI)
            }),
            children: [KI && (0, Ga.jsx)(Ja, {}), (0, Ga.jsx)(Ta, {
              item: II.output,
              amount: II.outputAmount
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(AI, II.output)
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), II.inputs.map((II => (0, Ga.jsx)(Ta, {
              item: II.item,
              amount: II.amount
            }, II.item))), aI && (0, Ga.jsx)(va, {
              tier: II.tier
            })]
          }, II.output)
        }))
      })
    }
    var Ya, ra, Ra, qa, ta;
    const ga = wL.Generator,
      Pa = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      ba = 1e3 * (null !== (Ya = ga.powerMade) && void 0 !== Ya ? Ya : 0) / ga.opMs,
      ka = Math.min(...(null !== (ra = ga.fuels) && void 0 !== ra ? ra : []).map((II => gL[II]))) / 1e3,
      oa = wL["Volt Engine"],
      IK = 1e3 * (null !== (Ra = oa.powerMade) && void 0 !== Ra ? Ra : 0) / oa.opMs,
      LK = gL[null !== (qa = null === (ta = oa.fuels) || void 0 === ta ? void 0 : ta[0]) && void 0 !== qa ? qa : ""] / 1e3;

    function eK(II) {
      let {
        item: LI,
        label: eI,
        value: AI,
        note: XI,
        dim: aI
      } = II;
      return (0, Ga.jsxs)("li", {
        className: GX()("Baf2PowerRow", {
          Dim: aI
        }),
        children: [(0, Ga.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, Ga.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Ga.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: eI
          }), XI && (0, Ga.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: XI
          })]
        }), (0, Ga.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: AI
        })]
      })
    }

    function AK(II, LI, eI, AI) {
      var XI;
      const aI = void 0 === AI ? wL[II] : function(II, LI) {
          if (null === LI) return II;
          let eI = IL.get(LI);
          return eI || (eI = {
            ...II,
            powerPerOp: oI(II, LI),
            farmMob: LI
          }, IL.set(LI, eI)), eI
        }(wL[II], AI),
        KI = LI && aI.couplable ? DL(aI, eI) : aI;
      return 1e3 * (null !== (XI = KI.powerPerOp) && void 0 !== XI ? XI : 0) / KI.opMs
    }

    function XK(II) {
      var LI, eI, AI, XI, aI, KI, SI, fI;
      let {
        message: GI
      } = II;
      const {
        t: uI
      } = (0, HX.C)(), yI = (II, LI) => uI("buildAFactory2Game:powerPerSecond", {
        rate: Xa(II, LI)
      }), [TI, HI] = GI.baf2PowerGenerators, vI = GI.baf2PowerGeneratorFuel, cI = GI.baf2PowerSunPanels, JI = null !== (LI = GI.baf2PowerSunShare) && void 0 !== LI ? LI : 1, BI = GI.baf2PowerVaults, hI = GI.baf2PowerUsers, [pI, zI] = null !== (eI = GI.baf2PowerEngines) && void 0 !== eI ? eI : [0, 0], dI = null !== (AI = GI.baf2PowerEngineCells) && void 0 !== AI ? AI : 0, CI = null !== (XI = GI.baf2PowerPads) && void 0 !== XI ? XI : 0, wI = null !== (aI = GI.baf2PowerCharge) && void 0 !== aI ? aI : 0, [mI, UI] = null !== (KI = GI.baf2PowerReactors) && void 0 !== KI ? KI : [0, 0], [sI, WI] = null !== (SI = GI.baf2PowerBatteries) && void 0 !== SI ? SI : [0, 0];
      let FI = uI("buildAFactory2Game:powerEngineCells", {
        amount: String(dI)
      });
      dI > 0 && zI > 0 && (FI = uI("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(dI),
        time: Sa(uI, dI * LK / zI)
      }));
      let lI = uI("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(vI)
      });
      vI > 0 && HI > 0 && (lI = uI("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(vI),
        time: Sa(uI, vI * ka / HI)
      }));
      const nI = TI + pI + cI + mI;
      return (0, Ga.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Ga.jsxs)("section", {
          children: [(0, Ga.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerMaking"), (0, Ga.jsx)("span", {
              children: yI(GI.baf2PowerMadePerS, "+")
            })]
          }), (0, Ga.jsxs)("ul", {
            children: [0 === nI && (0, Ga.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: uI("buildAFactory2Game:powerNoMakers")
            }), TI > 0 && (0, Ga.jsx)(eK, {
              item: "Generator",
              label: `${(0,xX.h)(uI,"Generator")} \xd7${TI}`,
              note: `${uI("buildAFactory2Game:powerRunning",{amount:String(HI)})} \xb7 ${lI}`,
              value: yI(HI * ba, "+"),
              dim: 0 === HI
            }), pI > 0 && (0, Ga.jsx)(eK, {
              item: "Volt Engine",
              label: `${(0,xX.h)(uI,"Volt Engine")} \xd7${pI}`,
              note: `${uI("buildAFactory2Game:powerRunning",{amount:String(zI)})} \xb7 ${FI}`,
              value: yI(zI * IK, "+"),
              dim: 0 === zI
            }), cI > 0 && (0, Ga.jsx)(eK, {
              item: "Solar Panel",
              label: `${(0,xX.h)(uI,"Solar Panel")} \xd7${cI}`,
              note: uI(JI < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: yI(4 * cI * JI, "+")
            }), mI > 0 && (0, Ga.jsx)(eK, {
              item: "Reactor Frame",
              label: `${uI("buildAFactory2Game:powerReactors")} \xd7${mI}`,
              note: uI("buildAFactory2Game:powerRunning", {
                amount: String(UI)
              }),
              value: yI(null !== (fI = GI.baf2PowerReactorPerS) && void 0 !== fI ? fI : 0, "+"),
              dim: 0 === UI
            })]
          })]
        }), (0, Ga.jsxs)("section", {
          children: [(0, Ga.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerStorage"), (0, Ga.jsx)("span", {
              children: XL(GI.baf2PowerCap)
            })]
          }), (BI > 0 || sI > 0) && (0, Ga.jsxs)("ul", {
            children: [BI > 0 && (0, Ga.jsx)(eK, {
              item: "Charge Vault",
              label: `${(0,xX.h)(uI,"Charge Vault")} \xd7${BI}`,
              value: `+${XL(8e3*BI)}`
            }), sI > 0 && (0, Ga.jsx)(eK, {
              item: "Battery Cell",
              label: `${uI("buildAFactory2Game:powerBatteries")} \xd7${sI}`,
              value: `+${XL(WI)}`
            })]
          })]
        }), (0, Ga.jsxs)("section", {
          children: [(0, Ga.jsxs)("h3", {
            children: [uI("buildAFactory2Game:powerUsing"), (0, Ga.jsx)("span", {
              children: yI(GI.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Ga.jsxs)("ul", {
            children: [0 === hI.length && 0 === CI && 0 === wI && (0, Ga.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: uI("buildAFactory2Game:powerNoUsers")
            }), hI.map((II => {
              let [LI, eI, AI, XI, aI = 1, KI] = II, SI = eI ? uI(Pa[aI - 1], {
                name: (0, xX.h)(uI, LI)
              }) : (0, xX.h)(uI, LI);
              return void 0 !== KI && (SI = uI("buildAFactory2Game:powerFarmName", {
                name: SI,
                mob: uI(PI(KI))
              })), (0, Ga.jsx)(eK, {
                item: LI,
                label: `${SI} \xd7${AI}`,
                note: uI("buildAFactory2Game:powerRunning", {
                  amount: String(XI)
                }),
                value: XI > 0 ? yI(XI * AK(LI, eI, aI, KI), "\u2212") : uI("buildAFactory2Game:powerIdle"),
                dim: 0 === XI
              }, `${LI}|${eI}|${aI}|${KI}`)
            })), CI > 0 && (0, Ga.jsx)(eK, {
              item: "Charging Pad",
              label: `${(0,xX.h)(uI,"Charging Pad")} \xd7${CI}`,
              value: uI("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), wI > 0 && (0, Ga.jsx)(eK, {
              item: "Homestead Core",
              label: uI("buildAFactory2Game:powerCharge"),
              value: yI(wI, "\u2212")
            }), GI.baf2PowerStarved > 0 && (0, Ga.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Ga.jsx)(vX.d, {
                name: "triangle-exclamation"
              }), uI("buildAFactory2Game:powerStarved", {
                amount: String(GI.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var aK = eI(6828),
      KK = eI(1853),
      SK = eI(6488);
    class fK extends SK.b {}

    function GK(II, LI) {
      const eI = () => {
          const eI = II.get();
          if (!eI || !LI) return eI;
          const [AI, XI, aI] = eI.baf2PowerAt;
          return AI === LI[0] && XI === LI[1] && aI === LI[2] ? eI : null
        },
        [XI, aI] = (0, AI.useState)(eI);
      return (0, AI.useEffect)((() => (aI(eI()), II.subscribe((() => {
        aI(eI())
      })))), [II, ...null !== LI && void 0 !== LI ? LI : []]), XI
    }

    function uK(II) {
      return {
        stored: II.baf2PowerStored,
        cap: II.baf2PowerCap,
        madePerS: II.baf2PowerMadePerS,
        usedPerS: II.baf2PowerUsedPerS
      }
    }

    function yK(II) {
      let {
        stored: LI,
        cap: eI
      } = II;
      return (0, Ga.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Ga.jsx)("div", {
          style: {
            width: `${Math.min(100,100*LI/Math.max(1,eI))}%`
          }
        })
      })
    }

    function TK(II) {
      let {
        figures: LI,
        labelled: eI = !1
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = LI.madePerS - LI.usedPerS, {
        text: aI,
        draining: KI
      } = function(II, LI) {
        let {
          stored: eI,
          cap: AI,
          madePerS: XI,
          usedPerS: aI
        } = LI;
        const KI = XI - aI;
        return eI >= AI ? {
          text: II("buildAFactory2Game:powerFull"),
          draining: !1
        } : KI > .05 ? {
          text: II("buildAFactory2Game:powerFullIn", {
            time: Sa(II, (AI - eI) / KI)
          }),
          draining: !1
        } : KI < -.05 ? {
          text: II("buildAFactory2Game:powerEmptyIn", {
            time: Sa(II, eI / -KI)
          }),
          draining: !0
        } : {
          text: II("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(AI, LI);
      return (0, Ga.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Ga.jsx)(yK, {
          stored: LI.stored,
          cap: LI.cap
        }), (0, Ga.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Ga.jsx)("span", {
            children: AI(eI ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: XL(LI.stored),
              cap: XL(LI.cap)
            })
          }), (0, Ga.jsxs)("span", {
            className: GX()("Baf2PowerNet", {
              Draining: KI
            }),
            children: [AI("buildAFactory2Game:powerPerSecond", {
              rate: Xa(Math.abs(XI), XI < 0 ? "\u2212" : "+")
            }), " \xb7 ", aI]
          })]
        })]
      })
    }

    function HK(II) {
      let {
        stored: LI,
        cap: eI,
        rates: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)();
      return AI ? (0, Ga.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ga.jsx)(TK, {
          figures: {
            stored: LI,
            cap: eI,
            madePerS: AI[0],
            usedPerS: AI[1]
          },
          labelled: !0
        })
      }) : (0, Ga.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ga.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Ga.jsx)(yK, {
            stored: LI,
            cap: eI
          }), (0, Ga.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Ga.jsx)("span", {
              children: XI("buildAFactory2Game:powerStoredLabelled", {
                stored: XL(LI),
                cap: XL(eI)
              })
            })
          })]
        })
      })
    }

    function vK(II) {
      let {
        store: LI,
        close: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = GK(LI);
      return (0, Ga.jsx)(aK.b, {
        close: eI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2PowerTitle",
                children: AI("buildAFactory2Game:powerTitle")
              }), (0, Ga.jsx)("p", {
                children: AI("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Ga.jsx)(KK.i, {
              onClick: eI
            })]
          }), XI && (0, Ga.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Ga.jsx)(TK, {
              figures: uK(XI)
            }), (0, Ga.jsx)(XK, {
              message: XI
            })]
          })]
        })
      })
    }

    function cK(II) {
      var LI;
      let {
        kind: eI,
        def: XI,
        nL: aI,
        power: KI,
        stored: SI,
        cap: fI
      } = II;
      const {
        t: GI
      } = (0, HX.C)(), uI = GK(KI, aI), [yI, TI] = (0, AI.useState)(!1);
      return (0, Ga.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Ga.jsx)(Va, {
          kind: eI,
          def: XI,
          input: null,
          tier: null !== (LI = null === uI || void 0 === uI ? void 0 : uI.baf2PowerTier) && void 0 !== LI ? LI : 1
        }), (0, Ga.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: GI("buildAFactory2Game:powerTitle")
        }), uI && (0, Ga.jsx)(TK, {
          figures: uK(uI)
        }), !uI && (0, Ga.jsx)(HK, {
          stored: SI,
          cap: fI,
          rates: null
        }), uI && (0, Ga.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            TI(!yI)
          },
          "aria-expanded": yI,
          children: GI(yI ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), uI && yI && (0, Ga.jsx)(XK, {
          message: uI
        })]
      })
    }
    class JK {
      constructor(II) {
        this.sendMessageToServer = II, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(II, LI) {
        this.sendMessageToServer(II, LI)
      }
      sendIslandEdit(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = eI, this.send(II, LI), this.islandEdits.count
      }
      syncIslandEdits(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: eI
        } = this, AI = LI - eI.lastAtMs < dX.b;
        eI.count = AI ? Math.max(eI.count, II) : II
      }
    }
    const BK = (0, AI.createContext)(null);

    function hK() {
      const II = (0, AI.useContext)(BK);
      if (!II) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return II
    }

    function pK(II, LI) {
      return null !== LI && void 0 !== LI ? LI : 1 === II
    }

    function zK(II, LI) {
      return II.every((II => {
        var eI;
        let [AI, , XI] = II;
        return !pK(XI, null === (eI = LI.get(AI)) || void 0 === eI ? void 0 : eI.my)
      }))
    }

    function dK(II, LI, eI) {
      if (0 === II.size) return II;
      const AI = new Map(II);
      for (const [XI, aI] of II) {
        const II = LI.find((II => {
          let [LI] = II;
          return LI === XI
        }));
        (!II || aI.my === (1 === II[2]) || aI.atMs < eI) && AI.delete(XI)
      }
      return AI
    }

    function CK(II) {
      var LI;
      let {
        nL: eI,
        input: XI,
        drops: aI,
        seconds: KI
      } = II;
      const {
        t: SI
      } = (0, HX.C)(), fI = hK(), [GI, uI] = (0, AI.useState)(new Map);
      (0, AI.useEffect)((() => {
        aI && uI((II => dK(II, aI, Date.now() - dX.b)))
      }), [aI]), (0, AI.useEffect)((() => {
        const II = function(II, LI) {
          let eI = null;
          for (const {
              atMs: AI
            }
            of II.values()) eI = null === eI ? AI : Math.min(eI, AI);
          return null === eI ? null : eI + LI
        }(GI, dX.b);
        if (null === II || !aI) return;
        const LI = setTimeout((() => {
          uI((II => dK(II, aI, Date.now() - dX.b)))
        }), Math.max(0, II - Date.now()) + 1);
        return () => {
          clearTimeout(LI)
        }
      }), [GI, aI]);
      const yI = bI(XI),
        TI = null !== yI && null !== aI && zK(aI, GI),
        HI = function(II, LI, eI) {
          return null === II || null === LI || zK(LI, eI) ? 0 : qI[rI[II]]
        }(yI, aI, GI);
      return (0, Ga.jsxs)(Ba, {
        title: SI("buildAFactory2Game:farmDropsTitle", {
          seconds: KI
        }),
        count: null !== (LI = null === aI || void 0 === aI ? void 0 : aI.length) && void 0 !== LI ? LI : 0,
        children: [HI > 0 && (0, Ga.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: SI("buildAFactory2Game:farmDropsPower", {
            power: String(HI)
          })
        }), (null === yI || !aI) && (0, Ga.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: SI("buildAFactory2Game:farmDropsEmpty")
        }), TI && (0, Ga.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: SI("buildAFactory2Game:farmDropsAllVoided")
        }), null !== yI && (null === aI || void 0 === aI ? void 0 : aI.map((II => {
          var LI;
          let [AI, XI, aI] = II;
          const KI = XI < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            yI = pK(aI, null === (LI = GI.get(AI)) || void 0 === LI ? void 0 : LI.my);
          return (0, Ga.jsxs)("li", {
            className: GX()("Baf2Recipe Baf2FarmDrop", {
              Voided: !yI
            }),
            children: [(0, Ga.jsx)(Ta, {
              item: AI,
              amount: 1
            }), (0, Ga.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, xX.h)(SI, AI)
            }), (0, Ga.jsx)("span", {
              className: "Baf2FarmRate",
              children: SI(KI, {
                amount: String(XI)
              })
            }), (0, Ga.jsx)("button", {
              type: "button",
              className: GX()("Baf2FarmToggle SmallTextBold", {
                Kept: yI
              }),
              "aria-pressed": yI,
              onClick: () => {
                uI(new Map(GI).set(AI, {
                  my: !yI,
                  atMs: Date.now()
                })), fI.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [eI[0], eI[1], eI[2]],
                  baf2FarmVoidItem: AI
                })
              },
              children: SI(yI ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, AI)
        })))]
      })
    }
    var wK;
    const mK = String(null !== (wK = wL.Synthesizer.waterPerOp) && void 0 !== wK ? wK : 0);

    function UK(II) {
      let {
        nL: LI,
        taught: eI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), aI = hK(), [KI, SI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        null !== KI && eI === KI && SI(null)
      }), [KI, eI]);
      const fI = null !== KI && void 0 !== KI ? KI : eI;
      let GI = XI("buildAFactory2Game:synthPick");
      return null !== fI && (GI = XI("buildAFactory2Game:synthGrows", {
        name: (0, xX.h)(XI, fI),
        input: (0, xX.h)(XI, vL),
        water: mK
      })), (0, Ga.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Ga.jsx)("div", {
          className: GX()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === fI
          }),
          children: GI
        }), (0, Ga.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: cL.map(((II, eI) => {
            const AI = (0, xX.h)(XI, II),
              KI = II === fI;
            return (0, Ga.jsx)("li", {
              children: (0, Ga.jsx)("button", {
                type: "button",
                className: GX()("Baf2SynthTile", {
                  Selected: KI
                }),
                title: AI,
                "aria-label": AI,
                "aria-pressed": KI,
                onClick: () => {
                  KI || (SI(II), aI.send("baf2Synth", {
                    baf2SynthAt: [LI[0], LI[1], LI[2]],
                    baf2SynthChoice: eI
                  }))
                },
                children: (0, Ga.jsx)(cX.b, {
                  itemName: II,
                  amount: 0
                })
              })
            }, II)
          }))
        })]
      })
    }
    const sK = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function WK(II) {
      let {
        kind: LI,
        tier: eI,
        coupled: AI,
        level: XI,
        slot: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), fI = AL(UL);
      if (!AI && null !== eI && eI < fI) return (0, Ga.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Ga.jsx)(vX.d, {
            name: "lock"
          })
        }), (0, Ga.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: KI("buildAFactory2Game:upgradeLocked")
        }), (0, Ga.jsx)("span", {
          className: "Baf2TierTag",
          children: KI("buildAFactory2Game:tierTag", {
            tier: String(fI)
          })
        })]
      });
      const GI = function(II, LI) {
          if (SI() && "Crusher" !== II && null !== LI) {
            if (FK(WL, LI)) return {
              item: WL,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (FK(sL, LI)) return {
              item: sL,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: UL,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(LI, eI),
        uI = KI(AI ? sK[XI - 1] : GI.emptyKey),
        yI = null !== eI ? function(II, LI, eI, AI) {
          if (!SI() || !eI || "Crusher" === II || LI < 10) return null;
          const XI = AL(WL);
          if (AI < 3 && XI > 1 && (2 === AI || LI >= XI)) return {
            tier: XI,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const aI = AL(sL);
          if (1 === AI && aI > 1) return {
            tier: aI,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(LI, eI, AI, XI) : null;
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2UpgradeSocket", {
          Fitted: AI
        }),
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [AI && aI, !AI && (0, Ga.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Ga.jsx)(cX.b, {
              itemName: GI.item,
              amount: 0
            })
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Ga.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: KI("buildAFactory2Game:upgradeTitle")
          }), (0, Ga.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: uI
          }), AI && XI >= 2 && "Crusher" === LI && (0, Ga.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: KI("buildAFactory2Game:couplerCrusherHint")
          }), yI && null !== eI && eI < yI.tier && (0, Ga.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Ga.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Ga.jsx)(vX.d, {
                name: "lock"
              })
            }), KI(yI.lockedKey), (0, Ga.jsx)("span", {
              className: "Baf2TierTag",
              children: KI("buildAFactory2Game:tierTag", {
                tier: String(yI.tier)
              })
            })]
          }), yI && null !== eI && eI >= yI.tier && (0, Ga.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: KI(yI.nextKey)
          })]
        })]
      })
    }

    function FK(II, LI) {
      const eI = AL(II);
      return eI > 1 && LI >= eI
    }
    var lK = eI(9537);
    const nK = (0, aL.y)(wL.Condenser, wL.Condenser.fluidMade),
      DK = .05;
    class OK extends SK.b {}

    function MK(II) {
      return Xa(II, "")
    }

    function NK(II, LI, eI) {
      return II(LI ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: eI
      })
    }

    function ZK(II, LI, eI, AI) {
      return eI <= DK && AI <= DK ? null : AI <= DK || eI <= DK ? NK(II, LI, AI <= DK ? Xa(eI, "+") : Xa(AI, "\u2212")) : II(LI ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: MK(eI),
        used: MK(AI)
      })
    }

    function jK(II, LI) {
      return Math.min(100, 100 * II / Math.max(1, LI))
    }

    function QK(II) {
      let {
        stored: LI,
        cap: eI,
        netPerS: AI,
        rates: XI,
        cryo: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), SI = function(II, LI, eI, AI) {
        return eI <= 0 ? II("buildAFactory2Game:waterNoStorage") : LI >= eI ? II("buildAFactory2Game:powerFull") : AI > DK ? II("buildAFactory2Game:powerFullIn", {
          time: Sa(II, (eI - LI) / AI)
        }) : AI < -.05 ? LI <= 0 ? II("buildAFactory2Game:waterEmpty") : II("buildAFactory2Game:powerEmptyIn", {
          time: Sa(II, LI / -AI)
        }) : II("buildAFactory2Game:powerSteady")
      }(KI, LI, eI, AI), fI = eI > 0 && LI < eI && Math.abs(AI) <= DK, GI = KI(aI ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), uI = null !== XI ? `${XI} \xb7 ${SI}` : fI ? GI : `${GI} \xb7 ${SI}`;
      return (0, Ga.jsxs)(Ga.Fragment, {
        children: [(0, Ga.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Ga.jsx)("div", {
            style: {
              width: `${jK(LI,eI)}%`
            }
          })
        }), (0, Ga.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Ga.jsx)("span", {
            children: eI > 0 && KI("buildAFactory2Game:powerStored", {
              stored: (0, aL.J)(LI),
              cap: (0, aL.J)(eI)
            })
          }), (0, Ga.jsx)("span", {
            className: GX()("Baf2WaterNet", {
              Draining: AI < -.05
            }),
            children: uI
          })]
        })]
      })
    }

    function iK(II) {
      let {
        water: LI,
        at: eI,
        side: AI = null
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), aI = hK(), [KI, SI, fI] = LI;
      return (0, Ga.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Ga.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: XI(null === AI ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${AI}`)
          }), (0, Ga.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              aI.send(aL.u, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [eI[0], eI[1], eI[2]],
                baf2WaterOpenCryo: "cryoOut" === AI
              })
            },
            children: XI("buildAFactory2Game:waterDetails")
          })]
        }), (0, Ga.jsx)(QK, {
          stored: KI,
          cap: SI,
          netPerS: fI,
          rates: NK(XI, "cryoOut" === AI, Xa(Math.abs(fI), fI < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === AI
        })]
      })
    }

    function VK(II, LI) {
      var eI, AI, XI;
      const aI = !0 === LI.baf2WaterCryo,
        KI = null !== (eI = null === (AI = LI.baf2WaterMakers.find((II => II[0] === (aI ? aL.b : "Condenser")))) || void 0 === AI ? void 0 : AI[1]) && void 0 !== eI ? eI : 0,
        SI = [],
        fI = (LI, eI, AI) => {
          LI > 0 && SI.push(II(1 === LI ? eI : AI, {
            count: String(LI)
          }))
        };
      return aI ? fI(KI, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : fI(KI, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), fI(null !== (XI = LI.baf2WaterPipes) && void 0 !== XI ? XI : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), fI(LI.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), SI.join(" \xb7 ")
    }

    function EK(II, LI) {
      if (!0 === LI.baf2WaterCryo) return function(II, LI) {
        const eI = wL[aL.b];
        switch (LI.baf2WaterThis) {
          case "pipe":
            return {
              text: II("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: II("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: II("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: II("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var AI;
            const [XI, aI] = null !== (AI = LI.baf2WaterThisRates) && void 0 !== AI ? AI : [(0, aL.y)(eI, eI.cryoMade), (0, aL.y)(eI, eI.powerPerOp)];
            return !0 === LI.baf2WaterDriven ? {
              text: II("buildAFactory2Game:cryoThisMixerDriven", {
                rate: MK(XI)
              }),
              bad: !1
            } : {
              text: II("buildAFactory2Game:cryoThisMixer", {
                rate: MK(XI),
                power: MK(aI)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: II("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(II, LI);
      const eI = !0 === LI.baf2WaterDriven,
        AI = wL.Condenser;
      switch (LI.baf2WaterThis) {
        case "pipe":
          return {
            text: II("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: II("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: II("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: II("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: II("buildAFactory2Game:waterThisTank", {
              tank: (0, aL.J)(aL.m),
              cap: (0, aL.J)(LI.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var XI;
          const [aI, KI] = null !== (XI = LI.baf2WaterThisRates) && void 0 !== XI ? XI : [nK, (0, aL.y)(AI, AI.powerPerOp)];
          return eI ? {
            text: II("buildAFactory2Game:waterThisCondenserDriven", {
              rate: MK(aI)
            }),
            bad: !1
          } : {
            text: II("buildAFactory2Game:waterThisCondenser", {
              rate: MK(aI),
              power: MK(KI)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: II("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function xK(II, LI) {
      const eI = LI.baf2WaterMakers.some((II => !0 === II[5]));
      if (!0 === LI.baf2WaterCryo) {
        const AI = LI.baf2WaterUsedPerS - LI.baf2WaterMadePerS,
          XI = eI || AI <= DK ? 0 : (0, aL.v)(AI);
        return 0 === XI ? null : XI > 1 ? II("buildAFactory2Game:cryoNextMixers", {
          mixers: String(XI)
        }) : II("buildAFactory2Game:cryoNextOne")
      }
      const AI = eI ? null : function(II, LI) {
        const eI = LI - II;
        return eI <= DK ? null : Math.ceil(eI / nK)
      }(LI.baf2WaterMadePerS, LI.baf2WaterUsedPerS);
      return null === AI ? null : AI > 1 ? II("buildAFactory2Game:waterNextCondensers", {
        condensers: String(AI)
      }) : II("buildAFactory2Game:waterNextOne")
    }

    function YK(II) {
      let {
        item: LI,
        label: eI,
        note: AI,
        value: XI,
        dim: aI,
        bad: KI
      } = II;
      return (0, Ga.jsxs)("li", {
        className: GX()("Baf2WaterRow", {
          Dim: aI,
          Bad: KI
        }),
        children: [(0, Ga.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, Ga.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Ga.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: eI
          }), AI && (0, Ga.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: AI
          })]
        }), (0, Ga.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: XI
        })]
      })
    }

    function rK(II) {
      return lK.h[II] ? II : "Reactor Port"
    }

    function RK(II) {
      let {
        message: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), AI = !0 === LI.baf2WaterCryo, XI = (II, LI) => NK(eI, AI, Xa(II, LI));
      return (0, Ga.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Ga.jsxs)("section", {
          children: [(0, Ga.jsxs)("h3", {
            children: [eI("buildAFactory2Game:waterMakes"), (0, Ga.jsx)("span", {
              children: XI(LI.baf2WaterMadePerS, "+")
            })]
          }), (0, Ga.jsxs)("ul", {
            children: [0 === LI.baf2WaterMakers.length && (0, Ga.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eI(AI ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), LI.baf2WaterMakers.map((II => {
              let [LI, AI, aI, KI, SI, fI] = II;
              const GI = eI("buildAFactory2Game:powerRunning", {
                amount: String(aI)
              });
              let uI = SI > 0 ? eI("buildAFactory2Game:waterMakerPower", {
                running: GI,
                power: MK(SI)
              }) : GI;
              return fI && (uI = eI(0 === aI && KI <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Ga.jsx)(YK, {
                item: LI,
                label: `${(0,xX.h)(eI,LI)} \xd7${AI}`,
                note: uI,
                value: aI > 0 || fI && KI > 0 ? XI(KI, "+") : eI("buildAFactory2Game:powerIdle"),
                dim: 0 === aI && !fI,
                bad: fI
              }, LI)
            }))]
          })]
        }), (0, Ga.jsxs)("section", {
          children: [(0, Ga.jsxs)("h3", {
            children: [eI("buildAFactory2Game:waterUses"), (0, Ga.jsx)("span", {
              children: XI(LI.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Ga.jsxs)("ul", {
            children: [0 === LI.baf2WaterUsers.length && (0, Ga.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: eI(AI ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), LI.baf2WaterUsers.map((II => {
              let [LI, AI, aI, KI] = II;
              const SI = lK.h[LI] ? (0, xX.h)(eI, LI) : LI;
              return (0, Ga.jsx)(YK, {
                item: rK(LI),
                label: AI > 1 ? `${SI} \xd7${AI}` : SI,
                note: KI ? eI("buildAFactory2Game:waterPortFirst") : void 0,
                value: aI > 0 ? XI(aI, "\u2212") : eI("buildAFactory2Game:powerIdle"),
                dim: 0 === aI
              }, LI)
            }))]
          })]
        })]
      })
    }

    function qK(II) {
      var LI, eI, AI, XI, aI;
      let {
        store: KI,
        close: SI
      } = II;
      const {
        t: fI
      } = (0, HX.C)(), GI = (0, SK.e)(KI), uI = null !== (LI = null === GI || void 0 === GI ? void 0 : GI.baf2WaterStored) && void 0 !== LI ? LI : 0, yI = null !== (eI = null === GI || void 0 === GI ? void 0 : GI.baf2WaterCap) && void 0 !== eI ? eI : 0, TI = null !== (AI = null === GI || void 0 === GI ? void 0 : GI.baf2WaterMadePerS) && void 0 !== AI ? AI : 0, HI = null !== (XI = null === GI || void 0 === GI ? void 0 : GI.baf2WaterUsedPerS) && void 0 !== XI ? XI : 0, vI = null !== (aI = null === GI || void 0 === GI ? void 0 : GI.baf2WaterNetPerS) && void 0 !== aI ? aI : TI - HI, cI = GI && EK(fI, GI), JI = GI && xK(fI, GI), BI = !0 === (null === GI || void 0 === GI ? void 0 : GI.baf2WaterCryo);
      return (0, Ga.jsx)(aK.b, {
        close: SI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== GI && yI <= 0 ? (0, Ga.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Ga.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Ga.jsx)(cX.b, {
                  itemName: BI ? Xe.f : aL.i,
                  amount: 0
                })
              }), (0, Ga.jsxs)("div", {
                children: [(0, Ga.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: fI(BI ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), GI && (0, Ga.jsx)("p", {
                  children: VK(fI, GI)
                })]
              })]
            }), (0, Ga.jsx)(KK.i, {
              onClick: SI
            })]
          }), GI && cI && (0, Ga.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Ga.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Ga.jsx)(QK, {
                stored: uI,
                cap: yI,
                netPerS: vI,
                cryo: BI,
                rates: ZK(fI, BI, TI, HI)
              })
            }), (0, Ga.jsx)("div", {
              className: GX()("Baf2WaterThis", {
                Bad: cI.bad
              }),
              children: cI.text
            }), GI.baf2WaterDriven && (0, Ga.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Ga.jsx)(vX.d, {
                name: "bolt"
              }), fI(BI ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), JI && (0, Ga.jsx)("p", {
              className: "Baf2WaterNext",
              children: JI
            }), (0, Ga.jsx)(RK, {
              message: GI
            })]
          })]
        })
      })
    }

    function tK(II) {
      let {
        requests: LI,
        children: eI
      } = II;
      return (0, Ga.jsx)(BK.Provider, {
        value: LI,
        children: (0, Ga.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: II => {
            II.repeat && "Enter" === II.key && (II.preventDefault(), II.stopPropagation())
          },
          children: eI
        })
      })
    }
    class gK {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(II, LI) {
        const eI = this.get(II);
        eI && null === LI.opLeftMs && null === LI.fuelLeftMs && LI.status === eI.status ? LI = {
          ...LI,
          opLeftMs: eI.opLeftMs,
          fuelLeftMs: eI.fuelLeftMs,
          burning: eI.burning
        } : this.updates++, this.pos = II, this.view = LI;
        for (const AI of this.listeners) AI()
      }
      get(II) {
        return null !== this.pos && this.pos[0] === II[0] && this.pos[1] === II[1] && this.pos[2] === II[2] ? this.view : null
      }
      forget(II) {
        null !== this.get(II) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function PK(II, LI, eI, AI) {
      return "noFuel" === LI && AI && !tL(wL[II]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === LI && !0 === (null === eI || void 0 === eI ? void 0 : eI.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === LI && !0 === (null === eI || void 0 === eI ? void 0 : eI.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === LI && !0 === (null === eI || void 0 === eI ? void 0 : eI.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === LI && !0 === (null === eI || void 0 === eI ? void 0 : eI.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : bK(LI, eI) ? "buildAFactory2Game:machineStatus_noInputShort" : function(II, LI) {
        const eI = wL[II];
        if ("noFuel" === LI && void 0 !== eI.fuels) return tL(eI) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (eI.mobFarm && ("noInput" === LI || "badInput" === LI)) return `buildAFactory2Game:machineStatus_${LI}MobFarm`;
        if ("outputFull" === LI && (void 0 !== eI.table || eI.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === LI && ZL(eI)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== eI.cryoMade && ("noInput" === LI || "noOutlet" === LI || "fluidFull" === LI)) return `buildAFactory2Game:machineStatus_${LI}Mixer`;
        return `buildAFactory2Game:machineStatus_${LI}`
      }(II, LI)
    }

    function bK(II, LI) {
      return "noInput" === II && null !== LI && void 0 !== LI && LI.input && LI.inputShort ? {
        input: LI.input,
        short: LI.inputShort
      } : null
    }

    function kK(II) {
      return uX(II) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== II.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function oK(II) {
      const LI = (0, xI.sd)(II);
      return `Baf2Pane Baf2Pane${LI.charAt(0).toUpperCase()}${LI.slice(1)}`
    }

    function IS(II, LI) {
      const [eI, XI] = (0, AI.useState)((() => II.get(LI)));
      return (0, AI.useEffect)((() => {
        XI(II.get(LI));
        const eI = II.subscribe((() => {
          XI(II.get(LI))
        }));
        return () => {
          eI(), II.forget(LI)
        }
      }), [II, ...LI]), eI
    }

    function LS(II, LI, eI, AI) {
      const XI = wL[II],
        aI = LI && XI.couplable ? DL(XI, eI) : XI,
        KI = null !== AI && rL(aI) ? function(II, LI) {
          var eI;
          return null !== (eI = null !== LI && rL(II) ? bL[LI] : void 0) && void 0 !== eI ? eI : II.opMs
        }(aI, kL(AI)) : aI.opMs;
      return KI === aI.opMs ? aI : {
        ...aI,
        opMs: KI
      }
    }

    function eS(II) {
      let {
        running: LI,
        opMs: eI,
        opLeftMs: AI,
        updateCount: XI
      } = II;
      return (0, Ga.jsx)("div", {
        className: GX()("Baf2MachineProgress", {
          Running: LI
        }),
        children: (0, Ga.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: eI / 1e3 + "s",
            animationDelay: null === AI ? void 0 : (AI - eI) / 1e3 + "s"
          }
        }, XI)
      })
    }

    function AS(II) {
      let {
        running: LI,
        leftMs: eI,
        periodMs: AI,
        updateCount: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), KI = Math.min(Math.max(null !== eI && void 0 !== eI ? eI : 0, 0), AI), SI = LI && KI > 0, fI = aI("buildAFactory2Game:machineBarFuel");
      return (0, Ga.jsx)("div", {
        className: GX()("Baf2FuelBurn", {
          Draining: SI
        }),
        role: "img",
        title: fI,
        "aria-label": fI,
        children: (0, Ga.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: SI ? {
            animationDuration: AI / 1e3 + "s",
            animationDelay: (KI - AI) / 1e3 + "s"
          } : {
            transform: `scaleY(${KI/AI})`
          }
        }, XI)
      })
    }

    function XS(II, LI, eI) {
      let [AI, XI] = eI;
      const aI = 1 !== AI ? TX(LI) : null;
      return {
        amount: AI,
        have: XI,
        item: II(aI || (0, xX.e)(LI))
      }
    }

    function aS(II) {
      return rL(II) ? "buildAFactory2Game:machineBarMining" : RL(II) ? "buildAFactory2Game:machineBarCutting" : void 0 !== II.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function KS(II) {
      var LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI, HI, vI, cI, JI, BI, hI, pI;
      let {
        kind: zI,
        nL: dI,
        store: CI,
        power: wI,
        renderSlot: mI
      } = II;
      const {
        t: UI
      } = (0, HX.C)(), sI = IS(CI, dI), WI = wL[zI], FI = null !== (LI = null === sI || void 0 === sI ? void 0 : sI.coupled) && void 0 !== LI && LI, lI = null !== (eI = null === sI || void 0 === sI ? void 0 : sI.couplerLevel) && void 0 !== eI ? eI : 1, nI = LS(zI, FI, lI, null !== (AI = null === sI || void 0 === sI || null === (XI = sI.dug) || void 0 === XI ? void 0 : XI.item) && void 0 !== AI ? AI : null), DI = null !== (aI = null === sI || void 0 === sI ? void 0 : sI.status) && void 0 !== aI ? aI : null, OI = null !== (KI = null === sI || void 0 === sI ? void 0 : sI.power) && void 0 !== KI ? KI : null, MI = null !== (SI = null === sI || void 0 === sI ? void 0 : sI.opLeftMs) && void 0 !== SI ? SI : null, NI = null !== (fI = null === sI || void 0 === sI ? void 0 : sI.dug) && void 0 !== fI ? fI : null, ZI = null !== NI && rL(WI) ? bL[null !== (GI = kL(NI.item)) && void 0 !== GI ? GI : ""] : void 0, jI = void 0 === ZI ? null : 6e4 / ZI, QI = null !== (uI = null === sI || void 0 === sI ? void 0 : sI.powerCap) && void 0 !== uI ? uI : 4e3, iI = null !== (yI = null === sI || void 0 === sI ? void 0 : sI.tier) && void 0 !== yI ? yI : null, VI = void 0 !== nI.powerMade, EI = null !== WI.fuelSlot ? mI(WI.fuelSlot) : null, xI = nL(WI), YI = !FI && !0 === (null === sI || void 0 === sI ? void 0 : sI.fuelFed), rI = !FI && !0 === (null === sI || void 0 === sI ? void 0 : sI.fuelFeeds), RI = null !== WI.fuelSlot && !FI, qI = null !== (TI = null === sI || void 0 === sI ? void 0 : sI.fuelLeftMs) && void 0 !== TI ? TI : null, tI = function(II, LI, eI) {
        var AI;
        const XI = null === LI ? void 0 : gL[LI];
        return Math.max(null !== (AI = null !== XI && void 0 !== XI ? XI : eI) && void 0 !== AI ? AI : 0, II.opMs)
      }(nI, null !== (HI = null === sI || void 0 === sI ? void 0 : sI.burning) && void 0 !== HI ? HI : null, qI), gI = null !== (vI = null === sI || void 0 === sI ? void 0 : sI.fuelKeep) && void 0 !== vI ? vI : null, PI = null === DI ? null : PK(zI, DI, sI, YI), bI = null === DI ? null : bK(DI, sI);
      return (0, Ga.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ga.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: UI((0, xX.e)(zI))
          }), NI && (0, Ga.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [UI("Tree Cutter" === zI ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Ga.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ga.jsx)(cX.b, {
                itemName: NI.item,
                amount: 0
              })
            }), (0, Ga.jsx)(JX.b, {
              text: NI.name
            })]
          }), null !== jI && (0, Ga.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: UI("buildAFactory2Game:machineDigsFixed", {
              perMin: String(jI)
            })
          }), (null === sI || void 0 === sI ? void 0 : sI.field) && (0, Ga.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Ga.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ga.jsx)(cX.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), UI("buildAFactory2Game:machineField", {
              planted: String(sI.field[0]),
              ripe: String(sI.field[1])
            })]
          }), (0, Ga.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ga.jsxs)("div", {
              className: GX()("Baf2MachineColumn", {
                Baf2Burns: RI
              }),
              children: [null !== nI.inputSlot && (0, Ga.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Ga.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: UI(kK(nI))
                }), mI(nI.inputSlot)]
              }), null !== WI.fuelSlot && !FI && (0, Ga.jsxs)("div", {
                className: GX()("Baf2MachineSlot", {
                  Baf2FuelFed: YI
                }),
                children: [(0, Ga.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [YI && (0, Ga.jsx)(vX.d, {
                    name: "fire"
                  }), UI("buildAFactory2Game:machineFuel")]
                }), (0, Ga.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Ga.jsx)(AS, {
                    running: "running" === DI,
                    leftMs: qI,
                    periodMs: tI,
                    updateCount: CI.updateCount
                  }), EI]
                })]
              }), null !== WI.fuelSlot && FI && (0, Ga.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Ga.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: UI("buildAFactory2Game:machineFuel")
                }), (0, Ga.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: UI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": UI("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Ga.jsx)(vX.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Ga.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Ga.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: UI(aS(nI))
              }), (0, Ga.jsx)(eS, {
                running: "running" === DI,
                opMs: nI.opMs,
                opLeftMs: MI,
                updateCount: CI.updateCount
              })]
            }), nI.outputSlots.length > 0 && (0, Ga.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ga.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: UI("buildAFactory2Game:machineOutput")
              }), (0, Ga.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: nI.outputSlots.map((II => (0, Ga.jsx)("div", {
                  children: mI(II)
                }, II)))
              })]
            }), null !== OI && VI && (0, Ga.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Ga.jsx)("div", {
                style: {
                  height: 100 * OI / QI + "%"
                }
              })
            })]
          }), RI && null !== gI && (0, Ga.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ga.jsx)(vX.d, {
              name: "arrows-rotate"
            }), UI(RL(nI) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(gI)
            })]
          }), (YI || rI) && (0, Ga.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ga.jsx)(vX.d, {
              name: "fire"
            }), UI(YI ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), WI.couplable && (0, Ga.jsx)(WK, {
            kind: zI,
            tier: iI,
            coupled: FI,
            level: lI,
            slot: xI === WI.fuelSlot ? EI : null !== xI ? mI(xI) : null
          }), null !== OI && !VI && !0 === (null === sI || void 0 === sI ? void 0 : sI.reactorPowered) && (0, Ga.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: UI("buildAFactory2Game:machineReactorPowered")
          }), null !== OI && !VI && !0 !== (null === sI || void 0 === sI ? void 0 : sI.reactorPowered) && (0, Ga.jsx)(HK, {
            stored: OI,
            cap: QI,
            rates: null !== (cI = null === sI || void 0 === sI ? void 0 : sI.powerRates) && void 0 !== cI ? cI : null
          }), (null === sI || void 0 === sI ? void 0 : sI.water) && (0, Ga.jsx)(iK, {
            water: sI.water,
            at: dI,
            side: sI.cryo ? "waterIn" : null
          }), (null === sI || void 0 === sI ? void 0 : sI.cryo) && (0, Ga.jsx)(iK, {
            water: sI.cryo,
            at: dI,
            side: "cryoOut"
          }), null !== sI && void 0 !== sI && sI.inertCoupler ? (0, Ga.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: UI("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, xX.h)(UI, sI.inertCoupler)
            })
          }) : null !== PI && (0, Ga.jsx)("div", {
            className: GX()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== DI
            }),
            children: UI(PI, bI ? XS(UI, bI.input, bI.short) : void 0)
          })]
        }), (0, Ga.jsxs)("div", {
          className: GX()("Baf2MachineSide", {
            Baf2SynthSide: ZL(WI)
          }),
          children: [ZL(WI) && (0, Ga.jsx)(UK, {
            nL: dI,
            taught: null !== (JI = null === sI || void 0 === sI ? void 0 : sI.taught) && void 0 !== JI ? JI : null
          }, dI.join(",")), VI && (0, Ga.jsx)(cK, {
            kind: zI,
            def: nI,
            nL: dI,
            power: wI,
            stored: null !== OI && void 0 !== OI ? OI : 0,
            cap: QI
          }), kI(WI) && (0, Ga.jsx)(CK, {
            nL: dI,
            input: null !== (BI = null === sI || void 0 === sI ? void 0 : sI.input) && void 0 !== BI ? BI : null,
            drops: null !== (hI = null === sI || void 0 === sI ? void 0 : sI.farm) && void 0 !== hI ? hI : null,
            seconds: String(nI.opMs / 1e3)
          }), !VI && !kI(WI) && !ZL(WI) && (0, Ga.jsx)(Va, {
            kind: zI,
            def: nI,
            input: null !== (pI = null === sI || void 0 === sI ? void 0 : sI.input) && void 0 !== pI ? pI : null,
            tier: null !== iI && void 0 !== iI ? iI : 1,
            noSeeds: !0 === (null === sI || void 0 === sI ? void 0 : sI.noSeeds),
            doubleRelay: !0 === (null === sI || void 0 === sI ? void 0 : sI.doubleRelay)
          })]
        })]
      })
    }

    function SS(II, LI, eI, AI) {
      var XI;
      const aI = wL[II],
        KI = [aI.inputSlot, aI.fuelSlot, ...null !== (XI = aI.inputSlots) && void 0 !== XI ? XI : []].filter((II => null !== II));
      return {
        render: XI => {
          let {
            nL: aI,
            renderSlot: KI
          } = XI;
          return (0, Ga.jsx)(tK, {
            requests: AI,
            children: (0, Ga.jsx)(KS, {
              kind: II,
              nL: aI,
              store: LI,
              power: eI,
              renderSlot: KI
            })
          })
        },
        quickMoveRange: KI.length > 0 ? [Math.min(...KI), Math.max(...KI) + 1] : [0, 0],
        className: oK(II)
      }
    }
    const fS = "Assembler";

    function GS(II) {
      var LI, eI, AI, XI, aI, KI, SI, fI, GI;
      let {
        nL: uI,
        store: yI,
        renderSlot: TI
      } = II;
      const {
        t: HI
      } = (0, HX.C)(), vI = IS(yI, uI), cI = null !== (LI = null === vI || void 0 === vI ? void 0 : vI.tier) && void 0 !== LI ? LI : 1, JI = null !== (eI = null === vI || void 0 === vI ? void 0 : vI.taught) && void 0 !== eI ? eI : null, BI = VL(fS, {
        coupled: !1,
        taught: JI
      }), hI = null !== (AI = BI.bench) && void 0 !== AI ? AI : null, pI = null !== (XI = null === vI || void 0 === vI ? void 0 : vI.status) && void 0 !== XI ? XI : null, zI = null !== (aI = null === vI || void 0 === vI ? void 0 : vI.power) && void 0 !== aI ? aI : null, dI = null !== (KI = null === vI || void 0 === vI ? void 0 : vI.powerCap) && void 0 !== KI ? KI : 4e3;
      return (0, Ga.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ga.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: HI((0, xX.e)(fS))
          }), hI && (0, Ga.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [HI("buildAFactory2Game:benchMakes"), (0, Ga.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Ga.jsx)(cX.b, {
                itemName: hI.output,
                amount: 0
              })
            }), (null === vI || void 0 === vI ? void 0 : vI.taughtName) && (0, Ga.jsx)(JX.b, {
              text: vI.taughtName
            }), hI.outputAmount > 1 && (0, Ga.jsxs)("span", {
              children: ["\xd7", hI.outputAmount]
            })]
          }), !hI && (0, Ga.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: HI("buildAFactory2Game:benchTeachHint")
          }), (0, Ga.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ga.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (SI = BI.inputSlots) && void 0 !== SI ? SI : []).map(((II, LI) => {
                const eI = null === hI || void 0 === hI ? void 0 : hI.inputs[LI];
                return (0, Ga.jsxs)("div", {
                  className: GX()("Baf2BenchInput", {
                    Spare: !eI
                  }),
                  children: [(0, Ga.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [TI(II), eI && (0, Ga.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Ga.jsx)(cX.b, {
                        itemName: eI.item,
                        amount: 0
                      })
                    })]
                  }), (0, Ga.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: eI ? `\xd7${eI.amount}` : "\xa0"
                  })]
                }, II)
              }))
            }), (0, Ga.jsx)(eS, {
              running: "running" === pI,
              opMs: BI.opMs,
              opLeftMs: null !== (fI = null === vI || void 0 === vI ? void 0 : vI.opLeftMs) && void 0 !== fI ? fI : null,
              updateCount: yI.updateCount
            }), (0, Ga.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ga.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: HI("buildAFactory2Game:machineOutput")
              }), (0, Ga.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: BI.outputSlots.map((II => (0, Ga.jsx)("div", {
                  children: TI(II)
                }, II)))
              })]
            })]
          }), null !== zI && (0, Ga.jsx)(HK, {
            stored: zI,
            cap: dI,
            rates: null !== (GI = null === vI || void 0 === vI ? void 0 : vI.powerRates) && void 0 !== GI ? GI : null
          }), null !== pI && (0, Ga.jsx)("div", {
            className: GX()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== pI
            }),
            children: HI(PK(fS, pI, vI, !1))
          }), hI && hI.inputs.length > 1 && (0, Ga.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: HI("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Ga.jsx)(xa, {
            taught: JI,
            tier: cI
          }), hI && (0, Ga.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: HI("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function uS(II) {
      var LI;
      const eI = null !== (LI = wL[fS].inputSlots) && void 0 !== LI ? LI : [];
      return {
        render: LI => {
          let {
            nL: eI,
            renderSlot: AI
          } = LI;
          return (0, Ga.jsx)(GS, {
            nL: eI,
            store: II,
            renderSlot: AI
          })
        },
        quickMoveRange: [Math.min(...eI), Math.max(...eI) + 1],
        className: oK(fS)
      }
    }
    var yS = eI(121),
      TS = eI(1367),
      HS = eI(3831);
    const vS = 600,
      cS = .5,
      JS = 4,
      BS = 1200,
      hS = 140,
      pS = 100,
      zS = 32,
      dS = 16,
      CS = 100.5,
      wS = 90,
      mS = 1.5,
      US = 50;

    function sS(II) {
      switch (ze(II)) {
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
    const WS = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function FS(II) {
      const LI = Math.ceil(60 * II / pS);
      return {
        fuel: Math.max(zS, LI),
        waste: Math.max(dS, LI)
      }
    }

    function lS(II, LI, eI) {
      const [AI, XI, aI] = [II - 2, LI - 2, eI - 2];
      return 2 * (AI * XI + XI * aI + aI * AI) * hS
    }

    function nS(II, LI, eI) {
      return Math.max(0, II - 2) * Math.max(0, LI - 2) * Math.max(0, eI - 2)
    }

    function DS(II, LI) {
      const [eI, AI, XI] = II, aI = eI * AI * XI, KI = new Float32Array(aI);
      let SI = 0,
        fI = 0,
        GI = 0,
        uI = 0,
        yI = 0;
      const TI = (II, aI, KI) => II < 0 || II >= eI || aI < 0 || aI >= AI || KI < 0 || KI >= XI ? 0 : LI[(aI * XI + KI) * eI + II];
      for (let JI = 0; JI < AI; JI++)
        for (let II = 0; II < XI; II++)
          for (let AI = 0; AI < eI; AI++) {
            const aI = (JI * XI + II) * eI + AI,
              HI = LI[aI];
            if (1 === HI) {
              SI++;
              let LI = 0;
              for (const [eI, XI, aI] of WS) {
                const KI = TI(AI + eI, JI + XI, II + aI);
                1 !== KI && 2 !== KI || LI++
              }
              KI[aI] = vS * (1 + cS * Math.min(LI, JS)), uI += KI[aI]
            } else if (2 === HI) fI++;
            else if (3 === HI) {
              GI++;
              WS.some((LI => {
                let [eI, XI, aI] = LI;
                return 1 === TI(AI + eI, JI + XI, II + aI)
              })) && (yI += BS)
            }
          }
      const HI = lS(eI + 2, AI + 2, XI + 2),
        vI = Math.min(uI, yI, HI),
        cI = SI > 0 ? uI * pS / SI : 0;
      return {
        rods: SI,
        graphite: fI,
        channels: GI,
        fuelHeat: uI,
        cooling: yI,
        size: HI,
        max: vI,
        vol: aI,
        powerPerUnit: cI,
        pelletsPerMin: cI > 0 ? vI / cI * 60 : 0,
        waterPerS: vI * aL.l,
        rodHeat: KI
      }
    }
    const OS = 0,
      MS = 1,
      NS = 6,
      ZS = 7,
      jS = 8;

    function QS(II, LI) {
      const [eI, AI, XI] = II, aI = new Uint8Array(eI * AI * XI), KI = (II, aI, KI) => II < 0 || II >= eI || aI < 0 || aI >= AI || KI < 0 || KI >= XI ? 0 : LI[(aI * XI + KI) * eI + II];
      for (let SI = 0; SI < AI; SI++)
        for (let II = 0; II < XI; II++)
          for (let AI = 0; AI < eI; AI++) {
            const fI = (SI * XI + II) * eI + AI,
              GI = LI[fI];
            if (1 === GI) {
              let LI = 0;
              for (const [eI, XI, aI] of WS) {
                const fI = KI(AI + eI, SI + XI, II + aI);
                LI += 1 === fI || 2 === fI ? 1 : 0
              }
              aI[fI] = MS + Math.min(LI, JS)
            } else if (3 === GI) {
              const LI = WS.some((LI => {
                let [eI, XI, aI] = LI;
                return 1 === KI(AI + eI, SI + XI, II + aI)
              }));
              aI[fI] = LI ? NS : ZS
            } else 2 === GI && (aI[fI] = jS)
          }
      return aI
    }

    function iS(II) {
      return II.fuelHeat <= II.cooling && II.fuelHeat <= II.size ? "fuel" : II.cooling <= II.size ? "cooling" : "size"
    }
    const VS = wS;

    function ES(II, LI, eI) {
      return Math.round(II * LI * eI * 25e3 * (1 + .25 * (Math.min(II, LI, eI) - 2)))
    }

    function xS(II) {
      return Math.max(0, Math.min(aL.f, II))
    }

    function YS(II, LI, eI) {
      const AI = LI * xS(eI);
      return II <= 0 ? 0 : AI > 0 ? Math.min(200, 100 * II / AI) : 200
    }

    function rS(II, LI) {
      const eI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? mS : 1;
      return Math.min(II.fuelHeat * eI, II.cooling * xS(LI), II.size * eI)
    }

    function RS(II) {
      return 2 + II / 10
    }
    const qS = "buildAFactory2Game:";

    function tS(II) {
      var LI;
      return null !== (LI = II.baf2RxMood) && void 0 !== LI ? LI : function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const eI = [
          ["calm", 50],
          ["warm", VS],
          ["hot", CS]
        ];
        for (const [AI, XI] of eI)
          if (II < XI + (AI === LI ? 3 : 0)) return AI;
        return "alarm"
      }(II.baf2RxHeat)
    }
    const gS = 120;

    function PS(II) {
      const LI = II.baf2RxState;
      if ("running" === LI && II.baf2RxHeat > CS) return {
        label: `${qS}rxState_tooHot`,
        tone: "bad",
        fix: `${qS}rxFix_tooHot`
      };
      switch (LI) {
        case "running":
          return {
            label: `${qS}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${qS}rxState_idle`, tone: "off", fix: `${qS}rxFix_idle`
          };
        case "scram":
          return {
            label: `${qS}rxState_scram`, tone: "off", fix: II.baf2RxHeat < US ? `${qS}rxFix_scramCool` : `${qS}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${qS}rxState_${LI}`, tone: "off", fix: `${qS}rxFix_${LI}`
          };
        case "melted":
          return {
            label: `${qS}rxState_melted`, tone: "bad", fix: `${qS}rxFix_melted`
          };
        default:
          return {
            label: `${qS}rxState_${LI}`, tone: "warn", fix: `${qS}rxFix_${LI}`
          }
      }
    }

    function bS(II) {
      const [LI, eI, AI] = II.baf2RxStats;
      return {
        fuelHeat: LI,
        cooling: eI * (II.baf2RxCryo ? Math.max(1, xS(II.baf2RxWater / 100)) : 1),
        size: AI
      }
    }

    function kS(II) {
      var LI;
      const eI = "idle" === II.baf2RxState || "running" === II.baf2RxState && II.baf2RxHeat <= CS || "scram" === II.baf2RxState && II.baf2RxHeat < US;
      if (0 === (II.baf2RxFlags & EI) || !II.baf2RxFormed || !eI) return null;
      const {
        fuelHeat: AI,
        cooling: XI,
        size: aI
      } = bS(II), KI = Math.min(AI, XI, aI), SI = iS({
        fuelHeat: AI,
        cooling: XI,
        size: aI
      }), fI = "cooling" === SI && !0 === II.baf2RxCryoOpen && !II.baf2RxCryo, GI = null !== (LI = II.baf2RxCells) && void 0 !== LI ? LI : "", uI = ("fuel" === SI || "cooling" === SI && !0 === II.baf2RxCryo) && GI.length > 0 && !GI.includes(String(0)), yI = fI ? "Cryo" : "scram" === II.baf2RxState ? "Off" : "";
      return KI < 12e3 ? {
        key: `${qS}rxGrow_${uI?"full":SI}${yI}`,
        amount: KI
      } : null
    }

    function oS(II, LI) {
      return II[0] === LI[0] && II[1] === LI[1] && II[2] === LI[2]
    }

    function If(II) {
      return [...II].sort(((II, LI) => Number(LI[2] < LI[1]) - Number(II[2] < II[1])))
    }

    function Lf(II, LI) {
      return LI.some((LI => {
        let [eI, AI] = LI;
        return !(AI <= 0) && ["edge", "cap", "wall", "inside"].some((LI => eI === ge(II, LI)))
      }))
    }

    function ef(II, LI, eI) {
      const AI = II.baf2RxFuel - II.baf2RxPu > 0 ? eI : 0;
      return {
        full: II.baf2RxWaste > LI - 3,
        fullInS: AI > 0 ? Math.max(0, LI - II.baf2RxWaste) / AI : null
      }
    }
    const Af = {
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

    function Xf(II) {
      return af[II]
    }
    const af = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Kf(II) {
      let [LI, eI, AI] = II;
      return Math.ceil(lS(LI, eI, AI) * aL.l)
    }

    function Sf(II, LI) {
      return "battery" === II ? LI[0] * LI[1] * LI[2] : function(II) {
        let [LI, eI, AI] = II;
        return LI * eI * AI - Math.max(0, LI - 2) * Math.max(0, eI - 2) * Math.max(0, AI - 2)
      }(LI) - 1
    }

    function ff(II) {
      const LI = Math.max(0, II);
      if (LI < 10) return String(Math.round(10 * LI) / 10);
      if (LI < 1e4) return Math.round(LI).toLocaleString("en-US");
      if (LI < 1e6) return `${LI<1e5?(Math.floor(LI/100)/10).toFixed(1):Math.floor(LI/1e3)}k`;
      const eI = LI / 1e6;
      return `${eI<10?(Math.floor(100*eI)/100).toFixed(2):eI<100?(Math.floor(10*eI)/10).toFixed(1):Math.floor(eI)}M`
    }

    function Gf(II) {
      return II <= 0 ? "0" : II >= 10 ? String(Math.round(II)) : II.toFixed(II >= 1 ? 1 : 2)
    }

    function uf(II) {
      const LI = Ee(II, 0),
        eI = Ee(II, je(II) - 1);
      return {
        lo: [Math.min(LI[0], eI[0]), Math.min(LI[1], eI[1]), Math.min(LI[2], eI[2])],
        hi: [Math.max(LI[0], eI[0]) + 1, Math.max(LI[1], eI[1]) + 1, Math.max(LI[2], eI[2]) + 1]
      }
    }
    const yf = "buildAFactory2Game:",
      Tf = [`${yf}colNorth`, `${yf}colEast`, `${yf}colSouth`, `${yf}colWest`];

    function Hf(II) {
      return function(II) {
        if (!Number.isFinite(II)) return "";
        const LI = Math.max(1, Math.round(II));
        if (LI < 60) return `${LI}s`;
        const eI = LI % 60;
        return 0 === eI ? LI / 60 + "m" : `${Math.floor(LI/60)}m ${eI}s`
      }(function(II) {
        const LI = Pe.FOCUS_BY_LASERS[Math.max(0, Math.min(4, II))];
        return LI > 0 ? Pe.NOVA_FOCUS / LI : 1 / 0
      }(II))
    }

    function vf(II) {
      const LI = Math.abs(Math.round(II));
      return LI < 1e3 ? Math.round(II).toLocaleString("en-US") : LI < 1e6 ? `${LI<1e5?(II/1e3).toFixed(1).replace(/\.0$/,""):Math.round(II/1e3)}k` : `${(II/1e6).toFixed(LI<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Jf(II, LI, eI) {
      if (eA(LI) >= 0) {
        const LI = function(II, LI) {
          return II.find((II => {
            let {
              focus: eI
            } = II;
            return eI[0] === LI[0] && eI[2] === LI[2] && (LI[1] === eI[1] || LI[1] === eI[1] - 1)
          }))
        }(II, eI);
        if (!LI) return null;
        const XI = function(II) {
          let LI = 0,
            eI = 0;
          for (let AI = 0; AI < 4; AI++) LI += II.laser[AI] ? 1 : 0, eI += II.live[AI] ? 1 : 0;
          return {
            lasers: LI,
            live: eI,
            focusPerS: Pe.FOCUS_BY_LASERS[eI],
            drawPerS: Pe.LASER_DRAW * eI
          }
        }({
          laser: LI.lasers,
          live: LI.live
        });
        if (0 === XI.lasers || "noLasers" === LI.state) return {
          key: `${yf}lookColNoLasers`
        };
        if (0 === XI.live) return {
          key: `${yf}lookColOff_blocked`
        };
        if (!(LI.on && XI.live > 0) && ("running" !== (AI = LI.state) && "slowed" !== AI)) return {
          key: `${yf}lookColOff_${LI.state}`
        };
        if (XI.live < XI.lasers) return {
          key: `${yf}lookColLasersSome`,
          params: {
            lasers: String(XI.lasers),
            live: String(XI.live)
          }
        };
        const aI = LI.open.filter(Boolean).length;
        return aI < 4 ? {
          key: `${yf}lookColLasersSpots`,
          params: {
            live: String(XI.live),
            spots: String(aI),
            time: Hf(XI.live)
          }
        } : {
          key: `${yf}lookColLasers`,
          params: {
            live: String(XI.live),
            time: Hf(XI.live)
          }
        }
      }
      var AI;
      if (!AA(LI)) return null;
      const XI = function(II, LI) {
        for (const eI of II) {
          const II = SA(eI.focus, [LI[0], LI[1], LI[2]]);
          if (II && II.ku === Pe.LASER_D && eI.lasers[II.dir]) return {
            entry: eI,
            dir: II.dir
          }
        }
        return null
      }(II, eI);
      if (!XI) return {
        key: `${yf}lookLaserNoCollider`
      };
      const {
        entry: aI,
        dir: KI
      } = XI;
      return aI.open[KI] ? aI.live[KI] ? {
        key: aI.on ? `${yf}lookLaserFiring` : `${yf}lookLaserReady`
      } : {
        key: `${yf}lookLaserBlocked`
      } : {
        key: `${yf}lookLaserClosed`
      }
    }

    function Bf(II, LI) {
      const eI = [];
      for (let AI = 1; AI < Pe.LASER_D; AI++) II & 1 << LI * (Pe.LASER_D - 1) + AI - 1 && eI.push(AI);
      return eI
    }
    const hf = {
      firing: `${yf}colSlotFiring`,
      ready: `${yf}colSlotReady`,
      blocked: `${yf}colSlotBlocked`,
      empty: `${yf}colSlotEmpty`,
      closed: `${yf}colSlotClosed`
    };

    function pf(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const aI = GL(II),
        KI = GL(LI),
        SI = GL(eI),
        fI = SI.filter(Boolean).length,
        GI = aI.filter(Boolean).length,
        uI = [0, 1, 2, 3].map((II => KI[II] ? aI[II] ? SI[II] ? AI ? "firing" : "ready" : "blocked" : (II => Bf(XI, II).length > 0)(II) ? "blocked" : "empty" : "closed")),
        yI = uI.indexOf("blocked"),
        TI = yI < 0 && GI > 0 ? uI.indexOf("empty") : -1;
      return uI.map(((II, LI) => {
        const eI = LI === yI ? {
          key: `${yf}colSlotClear`
        } : LI === TI ? {
          key: `${yf}colSlotAdd`,
          params: {
            time: Hf(Math.min(4, fI + 1))
          }
        } : null;
        return {
          dir: LI,
          tone: II,
          title: {
            key: "blocked" !== II || aI[LI] ? hf[II] : `${yf}colSlotGap`,
            keys: {
              dir: Tf[LI]
            }
          },
          hint: eI
        }
      }))
    }

    function zf(II) {
      var LI;
      return "noPower" === II.baf2ColState && II.baf2ColRxState ? PS({
        baf2RxState: II.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (LI = II.baf2ColRxHeat) && void 0 !== LI ? LI : 0
      }) : null
    }

    function df(II) {
      const LI = GL(II.baf2ColSpots).filter(Boolean).length,
        eI = GL(II.baf2ColLive);
      let AI = 0,
        XI = 0;
      return GL(II.baf2ColLasers).forEach(((II, LI) => {
        II && (AI++, XI += eI[LI] ? 0 : 1)
      })), XI > 0 ? {
        key: `${yf}colSubSome`,
        params: {
          blocked: String(XI),
          lasers: String(AI)
        }
      } : LI < 4 ? {
        key: `${yf}colSubSpots`,
        params: {
          lasers: String(AI),
          spots: String(LI)
        }
      } : {
        key: `${yf}colSub`,
        params: {
          lasers: String(AI)
        }
      }
    }

    function Cf(II) {
      const LI = zf(II);
      if ("idle" === II.baf2ColRxState && LI) return {
        key: `${yf}colState_noPowerIdle`
      };
      if (LI) return {
        key: `${yf}colState_noPowerReactor`,
        keys: {
          state: LI.label
        }
      };
      if ("noInput" !== II.baf2ColState) return {
        key: `${yf}colState_${II.baf2ColState}`
      };
      const eI = String(Math.max(0, Pe.NOVA_SA - II.baf2ColSa)),
        AI = String(Math.max(0, Pe.NOVA_GD - II.baf2ColGd));
      return "0" !== eI && "0" !== AI ? {
        key: `${yf}colState_noInput`,
        params: {
          sa: eI,
          gd: AI
        }
      } : "0" !== eI ? {
        key: `${yf}colState_noStarAlloy`,
        params: {
          sa: eI
        }
      } : "0" !== AI ? {
        key: `${yf}colState_noGlowDust`,
        params: {
          gd: AI
        }
      } : {
        key: `${yf}colState_running`
      }
    }

    function wf(II) {
      return II.baf2ColP < 0 ? `${yf}colNext` : function(II) {
        const LI = II.baf2ColState;
        return II.baf2ColP >= 0 && ("blocked" === LI || "noLasers" === LI || "noPower" === LI)
      }(II) ? `${yf}colStalled` : null === mf(II) ? `${yf}colMaking` : `${yf}colNovaIn`
    }

    function mf(II) {
      if (II.baf2ColP < 0 || II.baf2ColWant <= 0) return null;
      const LI = II.baf2ColFocusPerS * Math.min(1, II.baf2ColDraw / II.baf2ColWant);
      return LI > 0 ? Math.max(0, Pe.NOVA_FOCUS - II.baf2ColP) / LI : null
    }

    function Uf(II, LI) {
      const eI = [];
      for (let AI = 1; AI <= 3; AI++) {
        const XI = [II[0], II[1] - AI, II[2]];
        if (!LI(XI)) return eI;
        eI.push(XI)
      }
      return []
    }

    function sf(II, LI) {
      const eI = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let AI = 0; AI < 4; AI++) {
        const XI = AI,
          aI = KA(II.focus, XI, Pe.LASER_D);
        if (II.lasers[AI] || !II.open[AI] || !LI(aI)) continue;
        const KI = [];
        for (let eI = 1; eI < Pe.LASER_D; eI++) {
          const AI = KA(II.focus, XI, eI);
          LI(AI) || KI.push(AI)
        }
        eI.supports.push(...Uf(aI, LI)), 0 === KI.length ? eI.free.push(aI) : (eI.blocked.push(aI), eI.gaps.push(...KI))
      }
      return eI
    }
    const Wf = Pe.LASER_D - .25,
      Ff = 4,
      lf = 2,
      nf = 16;
    const Df = {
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
        blendMode: HS.d.Standard,
        soft: !0
      },
      Of = {
        green: Df,
        pink: {
          ...Df,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Mf(II, LI) {
      const eI = {
        ...LI.params
      };
      for (const [XI, aI] of Object.entries(null !== (AI = LI.keys) && void 0 !== AI ? AI : {})) {
        var AI;
        eI[XI] = II(aI)
      }
      return eI
    }
    const Nf = "buildAFactory2Game:",
      Zf = 2 * Pe.LASER_D + 1,
      jf = Pe.LASER_D;

    function Qf(II) {
      return II(`${Nf}colFocusTip`, {
        need: vf(Pe.NOVA_FOCUS)
      })
    }

    function Vf(II, LI) {
      return II(LI.key, Mf(II, LI))
    }

    function Ef(II) {
      const LI = II.getStatus();
      return {
        status: LI,
        entry: LI ? II.entryAtRoot(LI.baf2ColAt) : void 0
      }
    }

    function xf(II, LI) {
      return {
        left: 100 * (jf + II) / Zf + "%",
        top: 100 * (jf + LI) / Zf + "%"
      }
    }

    function Yf(II) {
      let {
        status: LI,
        entry: eI
      } = II;
      const AI = GL(LI.baf2ColLasers),
        XI = GL(LI.baf2ColSpots),
        aI = GL(LI.baf2ColLive),
        KI = !0 === (null === eI || void 0 === eI ? void 0 : eI.on),
        SI = Pe.LASER_D,
        fI = [];
      for (let HI = 0; HI < 4; HI++) {
        const [II, , LI] = aA[HI];
        if (aI[HI]) {
          const eI = 100 * (SI - 1) / Zf,
            AI = II + LI > 0 ? 100 * (jf + 1) / Zf : 100 * (jf - (SI - 1)) / Zf,
            XI = 100 * (jf + .35) / Zf,
            aI = 30 / Zf,
            GI = 0 !== II ? {
              left: `${AI}%`,
              width: `${eI}%`,
              top: `${XI}%`,
              height: `${aI}%`
            } : {
              top: `${AI}%`,
              height: `${eI}%`,
              left: `${XI}%`,
              width: `${aI}%`
            };
          fI.push((0, Ga.jsx)("i", {
            className: GX()("Baf2ColDiagramBeam", {
              Off: !KI
            }),
            style: GI
          }, `beam${HI}`))
        }
        const eI = AI[HI] ? "Baf2ColDiagramLaser" : XI[HI] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        fI.push((0, Ga.jsx)("i", {
          className: eI,
          style: xf(II * SI, LI * SI)
        }, `spot${HI}`))
      }
      for (let HI = 0; HI < 4; HI++) {
        if (AI[HI] || !XI[HI]) continue;
        const [II, , eI] = aA[HI];
        for (const AI of Bf(null !== (GI = LI.baf2ColGaps) && void 0 !== GI ? GI : 0, HI)) {
          var GI;
          fI.push((0, Ga.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: xf(II * AI, eI * AI)
          }, `gap${HI},${AI}`))
        }
      }
      for (const [HI, , vI] of null !== (uI = null === eI || void 0 === eI ? void 0 : eI.blockers) && void 0 !== uI ? uI : []) {
        var uI, yI, TI;
        const II = HI - (null !== (yI = null === eI || void 0 === eI ? void 0 : eI.focus[0]) && void 0 !== yI ? yI : 0),
          LI = vI - (null !== (TI = null === eI || void 0 === eI ? void 0 : eI.focus[2]) && void 0 !== TI ? TI : 0);
        fI.push((0, Ga.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: xf(II, LI)
        }, `block${II},${LI}`))
      }
      return (0, Ga.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [fI, (0, Ga.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function rf(II) {
      let {
        status: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), AI = GL(LI.baf2ColLive).filter(Boolean).length;
      return (0, Ga.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Qf(eI),
          children: eI(`${Nf}colLadder`)
        }), (0, Ga.jsx)("ul", {
          children: [1, 2, 3, 4].map((II => (0, Ga.jsx)("li", {
            className: GX()({
              On: II === AI
            }),
            children: eI(`${Nf}colLadderChip`, {
              lasers: String(II),
              time: Hf(II)
            })
          }, II)))
        })]
      })
    }

    function Rf(II) {
      let {
        item: LI,
        held: eI,
        need: AI,
        cap: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), KI = Math.min(eI, AI);
      return (0, Ga.jsxs)("li", {
        className: GX()("Baf2ColTile", {
          Short: eI < AI
        }),
        children: [(0, Ga.jsx)(qf, {
          item: LI
        }), (0, Ga.jsx)("b", {
          className: "Baf2ColTileValue",
          children: aI(`${Nf}colOutOf`, {
            amount: String(KI),
            cap: String(AI)
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Ga.jsx)("i", {
            style: {
              width: 100 * KI / AI + "%"
            }
          })
        }), eI > AI && (0, Ga.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: aI(`${Nf}colIntakeHeld`, {
            amount: String(eI),
            cap: String(XI)
          })
        })]
      })
    }

    function qf(II) {
      let {
        item: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)();
      return (0, Ga.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, xX.h)(eI, LI)
        })]
      })
    }

    function tf(II) {
      switch (II.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function gf(II) {
      var LI, eI, XI;
      let {
        store: aI,
        close: KI
      } = II;
      const {
        t: SI
      } = (0, HX.C)(), fI = hK(), {
        status: GI,
        entry: uI
      } = function(II) {
        const [LI, eI] = (0, AI.useState)((() => Ef(II)));
        return (0, AI.useEffect)((() => (eI(Ef(II)), II.subscribe((() => {
          eI(Ef(II))
        })))), [II]), LI
      }(aI), [yI, TI] = (0, AI.useState)(null), HI = null === GI || void 0 === GI ? void 0 : GI.baf2ColHold;
      (0, AI.useEffect)((() => {
        TI(null)
      }), [HI]);
      const vI = (0, AI.useRef)({
          p: -1,
          n: 0
        }),
        cI = null !== (LI = null === GI || void 0 === GI ? void 0 : GI.baf2ColP) && void 0 !== LI ? LI : -1;
      cI < vI.current.p && vI.current.n++, vI.current.p = cI;
      const JI = (0, AI.useRef)(null),
        [BI] = (0, AI.useState)((() => {
          return (II = aI.heldAtOpen()) === oe || II === IA ? {
            key: `${yf}colBeltItIn`,
            item: II
          } : null;
          var II
        }));
      if (!GI) return null;
      const hI = GI.baf2ColMember,
        pI = GI.baf2ColP >= 0,
        zI = function(II, LI) {
          if (II.baf2ColP >= 0 && II.baf2ColDraw > 0) {
            const LI = II.baf2ColWant > 0 ? Math.min(1, II.baf2ColDraw / II.baf2ColWant) : 0;
            return {
              focus: II.baf2ColFocusPerS * LI,
              draw: II.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === II.baf2ColState && LI && LI.draw > 0 ? {
            ...LI,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(GI, JI.current);
      JI.current = zI.draw > 0 ? zI : null;
      const dI = "slowed" === GI.baf2ColState || "noPower" === GI.baf2ColState,
        CI = mf(GI),
        wI = null !== yI && void 0 !== yI ? yI : GI.baf2ColHold,
        mI = function(II) {
          var LI, eI;
          return "idle" === II.baf2ColRxState ? null : null !== (LI = null === (eI = zf(II)) || void 0 === eI ? void 0 : eI.fix) && void 0 !== LI ? LI : null
        }(GI),
        UI = null === mI && null === BI ? function(II) {
          var LI;
          const eI = II.baf2ColSentTo;
          if (!eI) return null;
          const AI = null !== (LI = II.baf2ColSentHeld) && void 0 !== LI ? LI : null;
          return {
            key: null === AI ? `${yf}colNovaSentToMachine` : `${yf}colNovaSentTo`,
            target: eI,
            held: AI
          }
        }(GI) : null,
        sI = pI ? SI(`${Nf}colFocusOf`, {
          focus: vf(GI.baf2ColP),
          need: vf(Pe.NOVA_FOCUS)
        }) : null;
      return (0, Ga.jsx)(aK.b, {
        close: KI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Ga.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ga.jsx)(cX.b, {
                  itemName: be,
                  amount: 0
                })
              }), (0, Ga.jsxs)("div", {
                children: [(0, Ga.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, xX.h)(SI, be)
                }), (0, Ga.jsx)("p", {
                  children: Vf(SI, df(GI))
                })]
              })]
            }), (0, Ga.jsx)(KK.i, {
              onClick: KI
            })]
          }), (0, Ga.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Ga.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Ga.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Ga.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: SI(wf(GI), {
                    time: null === CI ? "" : Sa(SI, CI)
                  })
                }), (0, Ga.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Ga.jsx)("i", {
                    style: {
                      width: (pI ? 100 * GI.baf2ColP / Pe.NOVA_FOCUS : 0) + "%"
                    }
                  }, vI.current.n)
                }), (0, Ga.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Ga.jsxs)("span", {
                    title: Qf(SI),
                    children: [(0, Ga.jsx)("b", {
                      children: vf(zI.focus)
                    }), " ", SI(`${Nf}colFocusPerS`)]
                  }), (0, Ga.jsxs)("span", {
                    className: GX()("Baf2ColDraw", {
                      Short: dI
                    }),
                    children: [(0, Ga.jsx)(vX.d, {
                      name: "bolt"
                    }), dI ? SI(`${Nf}colDrawOf`, {
                      draw: vf(GI.baf2ColDraw),
                      want: vf(GI.baf2ColWant)
                    }) : SI(`${Nf}colPowerPerS`, {
                      rate: vf(zI.draw)
                    })]
                  }), null !== sI && (0, Ga.jsx)("span", {
                    className: "Soft",
                    children: sI
                  })]
                })]
              }), (0, Ga.jsx)("p", {
                className: GX()("Baf2ColState", tf(GI)),
                children: Vf(SI, Cf(GI))
              }), null !== mI && (0, Ga.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SI(mI)
              }), null === mI && null !== BI && (0, Ga.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SI(BI.key, {
                  item: (0, xX.h)(SI, BI.item)
                })
              }), UI && (0, Ga.jsx)("p", {
                className: "Baf2ColStateFix",
                children: SI(UI.key, {
                  target: (0, xX.h)(SI, UI.target),
                  amount: String(null !== (eI = UI.held) && void 0 !== eI ? eI : 0)
                })
              }), (0, Ga.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Ga.jsx)(Rf, {
                  item: oe,
                  held: GI.baf2ColSa,
                  need: Pe.NOVA_SA,
                  cap: Pe.SA_CAP
                }), (0, Ga.jsx)(Rf, {
                  item: IA,
                  held: GI.baf2ColGd,
                  need: Pe.NOVA_GD,
                  cap: Pe.GD_CAP
                }), (0, Ga.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Ga.jsx)(qf, {
                    item: "Nova Matter"
                  }), (0, Ga.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: SI(`${Nf}colNovaHeld`, {
                      amount: String(GI.baf2ColOut),
                      cap: String(Pe.OUT_CAP)
                    })
                  }), hI && (0, Ga.jsx)(KK.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === GI.baf2ColOut,
                    onClick: () => {
                      fI.send(yL, {
                        baf2ColAt: GI.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: SI(`${Nf}colTake`)
                  })]
                })]
              }), hI && (0, Ga.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": wI,
                className: GX()("Baf2ColHold", {
                  On: wI
                }),
                onClick: II => {
                  II.detail > 0 && II.currentTarget.blur(), TI(!wI), fI.send(yL, {
                    baf2ColAt: GI.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !wI
                  })
                },
                children: [(0, Ga.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Ga.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Ga.jsx)("b", {
                    children: SI(`${Nf}colHold`)
                  }), (0, Ga.jsx)("span", {
                    children: SI(`${Nf}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Ga.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Ga.jsx)(Yf, {
                status: GI,
                entry: uI
              }), (0, Ga.jsx)("ul", {
                className: "Baf2ColSlots",
                children: pf(GI.baf2ColLasers, GI.baf2ColSpots, GI.baf2ColLive, zI.beamsOn, null !== (XI = GI.baf2ColGaps) && void 0 !== XI ? XI : 0).map((II => (0, Ga.jsxs)("li", {
                  className: II.tone,
                  children: [(0, Ga.jsx)("b", {
                    children: Vf(SI, II.title)
                  }), null !== II.hint && (0, Ga.jsx)("span", {
                    children: Vf(SI, II.hint)
                  })]
                }, II.dir)))
              }), (0, Ga.jsx)(rf, {
                status: GI
              })]
            })]
          })]
        })
      })
    }
    const Pf = "buildAFactory2Game:",
      bf = 36e5,
      kf = 864e5;

    function of(II, LI, eI) {
      return Math.max(0, Math.ceil((II + LI - Math.max(eI, II)) / 1e3))
    }

    function IG(II) {
      return II.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function LG(II) {
      return "Homestead" === II
    }

    function eG(II) {
      return function(II) {
        let LI = 0;
        for (const eI of II) {
          const II = /^Island ([1-9]\d{0,5})$/.exec(eI);
          II && (LI = Math.max(LI, Number(II[1])))
        }
        return `Island ${LI+1}`
      }(II.map((II => II.baf2IslandName)))
    }

    function AG(II, LI) {
      return function(II) {
        return `${Pf}islandsBlocked${II[0].toUpperCase()}${II.slice(1)}`
      }("degraded" === II && 0 === LI ? "stuck" : II)
    }

    function XG(II) {
      return II.filter((II => {
        var LI;
        return !II.baf2IslandActive && void 0 === II.baf2IslandUnreadable && void 0 === (null === (LI = II.baf2IslandCoop) || void 0 === LI ? void 0 : LI.baf2CoopState)
      })).length
    }

    function aG(II) {
      return "coopMoving" === II || "coopUnreachable" === II
    }

    function KG(II, LI) {
      const eI = LI > 0;
      return {
        change: null === II && !eI,
        switch: (null === II || "degraded" === II || aG(II)) && !eI,
        rename: "loading" !== II && "degraded" !== II && "stuck" !== II
      }
    }

    function SG(II, LI) {
      return void 0 === II || "corrupt" === II && LI
    }
    const fG = dX.b + 15e3;

    function GG(II, LI, eI) {
      if (null !== II && void 0 !== II && II.untilGone) {
        var AI;
        return !("dismiss" === II.untilGone && void 0 === (null === (AI = LI.baf2IslandCoop) || void 0 === AI ? void 0 : AI.baf2CoopState)) && eI - II.atMs < fG
      }
      return void 0 !== II && eI - II.atMs < dX.b && LI.baf2IslandName === II.from
    }

    function uG(II) {
      return "core" === (null === II || void 0 === II ? void 0 : II.kind) ? II.core : "islands" === (null === II || void 0 === II ? void 0 : II.kind) ? II.backToCore : void 0
    }

    function yG(II) {
      return `\0${II}\0`
    }

    function TG(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AI = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const aI of Object.keys(eI)) AI[aI] = yG(aI);
      let XI = Object.keys(AI).length > 0 ? II(LI, AI) : II(LI);
      for (const [aI, KI] of Object.entries(eI)) XI = XI.split(yG(aI)).join(KI);
      return XI
    }

    function HG(II, LI) {
      return II ? LI ? "enabled" : "disabled" : "hidden"
    }
    const vG = {
      removed: `${Pf}islandsCoopRemoved`,
      deleted: `${Pf}islandsCoopDeleted`,
      notReady: `${Pf}islandsCoopNotReady`,
      gone: `${Pf}islandsCoopGone`
    };

    function cG(II) {
      var LI;
      return "member" !== (null === (LI = II.baf2IslandCoop) || void 0 === LI ? void 0 : LI.baf2CoopRole) && "newer" !== II.baf2IslandUnreadable
    }

    function JG(II, LI, eI, AI, XI, aI) {
      const KI = II.baf2IslandActive,
        SI = II.baf2IslandUnreadable,
        fI = II.baf2IslandCoop,
        GI = function(II, LI, eI) {
          return {
            switch: II.switch && void 0 === LI,
            delete: II.change && SG(LI, eI)
          }
        }(LI, SI, AI),
        uI = KI && void 0 !== fI && void 0 === fI.baf2CoopState && "coopUnreachable" === aI,
        yI = {
          switch: HG((!KI || uI) && void 0 === SI, uI || GI.switch),
          switchLabel: uI ? "tryAgain" : "switch",
          rename: HG(!0, LI.rename),
          delete: HG(!KI, GI.delete),
          deleteWaits: !KI && SG(SI, AI),
          people: HG(void 0 !== II.baf2IslandInvitable || XI && KI && void 0 === SI && void 0 === fI, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        TI = !KI && GI.delete;
      if (void 0 === fI) return eI ? {
        ...yI,
        delete: HG(!KI, !1),
        deleteWaits: !1,
        note: TI ? {
          key: `${Pf}islandsCoopKeepOwn`
        } : null
      } : yI;
      const HI = fI.baf2CoopState,
        vI = fI.baf2CoopMembers.length > 1,
        cI = {
          ...yI,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== HI && "member" === fI.baf2CoopRole) return {
        ...cI,
        dismiss: HG(!0, LI.rename),
        note: {
          key: vG[HI],
          names: {
            owner: fI.baf2CoopOwner
          }
        }
      };
      if (void 0 !== HI) {
        let II = {
          key: `${Pf}islandsCoopOwnLost`
        };
        return TI && vI ? II = {
          key: `${Pf}islandsCoopDeleteMembers`
        } : TI && eI && (II = {
          key: `${Pf}islandsCoopKeepOwn`
        }), {
          ...cI,
          delete: HG(!KI, GI.delete && !vI && !eI),
          deleteWaits: yI.deleteWaits && !vI && !eI,
          note: II
        }
      }
      if ("member" === fI.baf2CoopRole) return {
        ...yI,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: HG(!0, KI ? LI.switch : LI.rename)
      };
      const JI = fI.baf2CoopManageHere;
      let BI = null;
      var hI;
      JI || KI ? TI && vI ? BI = {
        key: `${Pf}islandsCoopDeleteMembers`
      } : TI && eI && (BI = {
        key: `${Pf}islandsCoopKeepOwn`
      }) : BI = {
        key: null !== (hI = fI.baf2CoopLeft) && void 0 !== hI && hI.length ? `${Pf}islandsCoopManageThereClaim` : `${Pf}islandsCoopManageThere`
      };
      return {
        ...yI,
        rename: HG(!0, LI.rename && JI),
        delete: HG(!KI, GI.delete && !vI && !eI),
        deleteWaits: yI.deleteWaits && !vI && !eI,
        people: "enabled",
        peopleLabel: "players",
        unshare: HG(JI && KI && !vI, LI.change),
        remove: JI,
        note: BI
      }
    }

    function BG(II) {
      var LI;
      const eI = II.baf2IslandCoop;
      if ("owner" !== (null === eI || void 0 === eI ? void 0 : eI.baf2CoopRole) || void 0 !== eI.baf2CoopState || null === (LI = eI.baf2CoopLeft) || void 0 === LI || !LI.length) return null;
      const AI = II.baf2IslandActive && eI.baf2CoopManageHere;
      return {
        left: eI.baf2CoopLeft,
        claim: AI,
        goThere: !AI && eI.baf2CoopManageHere
      }
    }

    function hG(II) {
      return II.baf2CoopMembers.length >= II.baf2CoopMax
    }

    function pG(II, LI, eI) {
      return void 0 !== II && LI < II.answer && eI - II.atMs < dX.b
    }
    const zG = "buildAFactory2Game:";

    function dG(II, LI) {
      return {
        onKeyDown: eI => {
          eI.stopPropagation(), eI.nativeEvent.isComposing || 229 === eI.nativeEvent.keyCode || ("Enter" === eI.key ? (eI.preventDefault(), II()) : "Escape" === eI.key && (eI.preventDefault(), LI()))
        }
      }
    }

    function CG(II) {
      return {
        onKeyDown: LI => {
          "Escape" !== LI.key || LI.nativeEvent.isComposing || (LI.preventDefault(), LI.stopPropagation(), II())
        }
      }
    }

    function wG(II) {
      II.currentTarget.select()
    }

    function mG(II, LI) {
      (0, AI.useEffect)((() => {
        var eI;
        II && (null === (eI = LI.current) || void 0 === eI || eI.scrollIntoView({
          block: "nearest"
        }))
      }), [II, LI])
    }

    function UG(II) {
      const [LI, eI] = (0, AI.useState)(null);
      return (0, AI.useEffect)((() => {
        const LI = document.querySelector(".UiRequests"),
          AI = II.current;
        if (!LI || !AI || "undefined" === typeof ResizeObserver) return;
        const XI = () => {
          const II = LI.getBoundingClientRect(),
            XI = AI.getBoundingClientRect(),
            aI = AI.parentElement,
            KI = aI && parseFloat(getComputedStyle(aI).paddingTop) || 0,
            SI = function(II, LI, eI, AI) {
              if (!II || II.height <= 0 || II.right <= LI.left || II.left >= LI.right) return null;
              const XI = Math.max(AI, II.bottom + 8);
              return {
                marginTop: Math.round(XI - AI),
                maxHeight: Math.max(0, Math.floor(eI - XI - AI))
              }
            }(II, XI, window.innerHeight, KI);
          eI((II => (null === II || void 0 === II ? void 0 : II.marginTop) === (null === SI || void 0 === SI ? void 0 : SI.marginTop) && (null === II || void 0 === II ? void 0 : II.maxHeight) === (null === SI || void 0 === SI ? void 0 : SI.maxHeight) ? II : SI))
        };
        XI();
        const aI = new ResizeObserver(XI);
        return aI.observe(LI), window.addEventListener("resize", XI), () => {
          aI.disconnect(), window.removeEventListener("resize", XI)
        }
      }), [II]), LI
    }

    function sG() {
      (0, AI.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function WG(II) {
      (0, AI.useEffect)((() => {
        var LI;
        null === (LI = II.current) || void 0 === LI || LI.focus()
      }), [II])
    }

    function FG(II) {
      const [LI, eI] = (0, AI.useState)(Date.now);
      return (0, AI.useEffect)((() => {
        const LI = window.setInterval((() => {
          eI(Date.now())
        }), II);
        return () => {
          window.clearInterval(LI)
        }
      }), [II]), LI
    }

    function lG(II) {
      let {
        tier: LI,
        t: eI
      } = II;
      const {
        kind: AI,
        short: XI
      } = JI(LI), aI = HI(LI, vI), KI = eI(`${zG}${aI.key}`, {
        ...aI.params,
        name: eI(`${zG}${BI(LI).nameKey}`)
      });
      return (0, Ga.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Ga.jsx)("span", {
          className: GX()("Baf2IslandTierPip", {
            Stage: "tier" !== AI
          }),
          "aria-hidden": "true",
          children: XI
        }), KI]
      })
    }

    function nG(II) {
      let {
        note: LI,
        className: eI,
        t: AI
      } = II;
      return (0, Ga.jsx)("p", {
        className: GX()("Baf2IslandNote", eI),
        children: TG(AI, LI.key, LI.names, LI.params)
      })
    }
    const DG = "buildAFactory2Game:";

    function OG(II) {
      let {
        message: LI,
        arrivedAtMs: eI,
        close: XI,
        leave: aI
      } = II;
      const KI = hK(),
        {
          t: SI
        } = (0, HX.C)(),
        fI = FG(1e3),
        GI = (0, AI.useRef)(null);
      sG(), (0, AI.useEffect)((() => {
        var II;
        null === (II = GI.current) || void 0 === II || II.focus()
      }), []);
      const uI = of(eI, LI.baf2TransferInMs, fI),
        yI = eI + LI.baf2TransferInMs - 1e3,
        [TI, HI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        const II = window.setTimeout((() => {
          HI(yI)
        }), Math.max(0, yI - Date.now()));
        return () => {
          window.clearTimeout(II)
        }
      }), [yI]);
      const vI = TI === yI || fI >= yI,
        cI = LI.baf2TransferIsland,
        JI = LI.baf2TransferOwner;
      return (0, Ga.jsx)(aK.b, {
        close: XI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ga.jsxs)("section", {
          ref: GI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === JI ? TG(SI, `${DG}islandsTransferOwn`, {
                  island: cI
                }) : TG(SI, `${DG}islandsTransfer`, {
                  island: cI,
                  owner: JI
                })
              }), (0, Ga.jsx)("p", {
                children: vI ? SI(`${DG}islandsTransferNow`) : SI(`${DG}islandsTransferIn`, {
                  time: Sa(SI, uI)
                })
              })]
            }), (0, Ga.jsx)(KK.i, {
              ariaLabel: SI(`${DG}islandsClose`),
              onClick: XI
            })]
          }), !vI && (0, Ga.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Ga.jsx)("p", {
              className: "Baf2TransferNote",
              children: SI(`${DG}islandsTransferNote`)
            }), (0, Ga.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Ga.jsx)(KK.f, {
                onClick: () => {
                  KI.send(eL, {
                    baf2CoopAction: "stay"
                  }), aI()
                },
                children: SI(`${DG}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var MG = eI(1840),
      NG = eI(1380),
      ZG = eI.n(NG);
    const jG = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const QG = "buildAFactory2Game:",
      iG = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function VG(II, LI, eI) {
      return void 0 === LI ? eI : "string" === typeof LI ? LI : Array.isArray(LI) ? LI.map((LI => "string" === typeof LI ? LI : "translationKey" in LI ? II(LI.translationKey) : "")).join("") : II(LI.translationKey)
    }

    function EG(II) {
      const LI = {};
      for (const [eI, AI] of Object.entries(null !== II && void 0 !== II ? II : {})) LI[eI] = AI < 0 ? Ka(AI) : AI.toLocaleString("en-US");
      return LI
    }

    function xG(II, LI) {
      const eI = LI ? "touch" : "mouse";
      return {
        use: II(`${QG}lookUse_${eI}`),
        Use: II(`${QG}lookUseStart_${eI}`)
      }
    }
    const YG = (0, AI.memo)((function(II) {
      let {
        item: LI
      } = II;
      return (0, Ga.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ga.jsx)(cX.b, {
          itemName: LI,
          amount: 0
        })
      })
    }));

    function rG(II) {
      let {
        label: LI,
        percent: eI,
        progress: AI
      } = II;
      return (0, Ga.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${LI}: ${AI}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": eI,
          children: (0, Ga.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${eI}%`
            }
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: AI
        })]
      })
    }

    function RG(II) {
      let {
        chips: LI
      } = II;
      return (0, Ga.jsx)("span", {
        className: "Baf2QuestChips",
        children: LI.map((II => {
          let [LI, eI, AI] = II;
          const XI = eI >= AI;
          return (0, Ga.jsxs)("span", {
            className: GX()("Baf2QuestChip", {
              Met: XI
            }),
            children: [(0, Ga.jsx)(YG, {
              item: LI
            }), (0, Ga.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: XI ? `\u2713${AI}` : `${eI}/${AI}`
            })]
          }, LI)
        }))
      })
    }

    function qG(II, LI) {
      const {
        key: eI,
        params: AI
      } = HI(LI, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return II(`${QG}${eI}`, {
        ...AI,
        name: II(`${QG}${BI(LI).nameKey}`)
      })
    }

    function tG(II) {
      let {
        core: LI,
        t: eI
      } = II;
      const [AI, XI] = LI, aI = XI > 0 ? Math.floor(100 * AI / XI) : 100;
      return (0, Ga.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": eI(`${QG}questCoreLabel`, {
          have: String(AI),
          need: String(XI)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": aI,
        children: [(0, Ga.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: eI(`${QG}questCore`, {
            percent: String(aI)
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Ga.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${aI}%`
            }
          })
        })]
      })
    }

    function gG(II) {
      let {
        rows: LI,
        t: eI
      } = II;
      const AI = LI.filter((II => II.done)).length;
      return (0, Ga.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": eI(`${QG}questStepsProgress`, {
          done: String(AI),
          total: String(LI.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": LI.length,
        "aria-valuenow": AI,
        children: LI.map((II => (0, Ga.jsx)("span", {
          className: GX()("Baf2QuestSegment", {
            Done: II.done,
            Current: II.current
          })
        }, II.id)))
      })
    }
    const PG = (0, AI.memo)(kG, bG);

    function bG(II, LI) {
      const eI = eI => II.view.itemNames[eI] === LI.view.itemNames[eI];
      return II.t === LI.t && II.extra === LI.extra && (null === II.row.item || eI(II.row.item)) && II.row.madeFor.every(eI) && II.row.also.every(eI) && ZG()(II.row, LI.row)
    }

    function kG(II) {
      let {
        row: LI,
        view: eI,
        t: AI,
        extra: XI
      } = II;
      const {
        isTouchScreen: aI
      } = (0, XX.n)(["isTouchScreen"]), KI = LI.item ? function(II, LI, eI) {
        return 1 !== eI && jG.has(II) ? TX(LI) : null
      }(LI.key, LI.item, LI.total) : null, SI = KI ? AI(KI) : LI.item ? VG(AI, eI.itemNames[LI.item], LI.item) : "", fI = LI.also.map((II => VG(AI, eI.itemNames[II], II))), GI = fI.join(", "), uI = function(II, LI) {
        var eI;
        return LI.length < 2 ? null !== (eI = LI[0]) && void 0 !== eI ? eI : "" : II(`${QG}listAnd`, {
          rest: LI.slice(0, -1).join(II(`${QG}listComma`)),
          last: LI[LI.length - 1]
        })
      }(AI, [SI, ...fI]), yI = AI(`${QG}${LI.key}`, {
        ...xG(AI, aI),
        ...EG(LI.params),
        item: SI,
        also: GI,
        itemList: uI,
        total: String(LI.total)
      }), [TI, ...HI] = yI.split("\n"), vI = LI.total > 1 && !LI.done && !LI.away;
      return (0, Ga.jsxs)("li", {
        className: GX()("Baf2QuestStep", {
          Done: LI.done,
          Current: LI.current,
          JustFinished: LI.justFinished,
          Away: LI.away
        }),
        children: [!LI.done && null !== LI.item && (0, Ga.jsx)(YG, {
          item: LI.item
        }), (LI.done || null === LI.item) && (0, Ga.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: LI.done ? "\u2713" : "\u25cb"
        }), (0, Ga.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ga.jsx)("strong", {
            children: TI
          }), HI.length > 0 && (0, Ga.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: HI.join(" ")
          }), !LI.done && LI.madeFor.length > 0 && (0, Ga.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: AI("buildAFactory2Game:questRowFor", {
              items: LI.madeFor.map((II => VG(AI, eI.itemNames[II], II))).join(" \u2192 ")
            })
          }), vI && (0, Ga.jsx)(rG, {
            label: TI,
            percent: Math.round(100 * LI.amount / LI.total),
            progress: `${LI.amount.toLocaleString("en-US")}/${LI.total.toLocaleString("en-US")}`
          }), !LI.done && !LI.away && LI.chips && LI.chips.length > 0 && (0, Ga.jsx)(RG, {
            chips: LI.chips
          }), XI]
        })]
      })
    }
    const oG = "buildAFactory2Game:",
      Iu = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Lu = {
        on: `${oG}tutorialButtonOn`,
        hud: `${oG}tutorialButtonHud`,
        off: `${oG}tutorialButtonOff`
      },
      eu = {
        on: `${oG}tutorialPickedOn`,
        hud: `${oG}tutorialPickedHud`,
        off: `${oG}tutorialPickedOff`
      };
    class Au {
      constructor(II, LI, eI) {
        this.requests = II, this.quests = LI, this.toasts = eI
      }
      next() {
        const II = function(II) {
            return FI[(FI.indexOf(II) + 1) % FI.length]
          }(this.quests.get().tutorial),
          LI = this.quests.setTutorial(II);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: II,
          baf2TutorialSeq: LI
        }), this.toasts.show({
          baf2ToastText: [(0, xI.gd)({
            translationKey: eu[II]
          }, xI.x.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Xu(II, LI) {
      let [eI, AI] = LI;
      return II(`${QG}${eI}`, EG(AI))
    }

    function au(II) {
      let [LI, eI] = II;
      return LI + JSON.stringify(eI)
    }

    function Ku(II) {
      let {
        goal: LI,
        t: eI
      } = II;
      return LI ? (0, Ga.jsx)("span", {
        className: "Baf2BookGoal",
        children: eI(`${QG}${LI}`)
      }) : null
    }

    function Su(II) {
      let {
        view: LI,
        t: eI
      } = II;
      if (!LI.name) return null;
      const AI = lX(LI.rows);
      return (0, Ga.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: eI(`${QG}currentQuest`)
        }), (0, Ga.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Xu(eI, LI.name)
        }), (0, Ga.jsx)(Ku, {
          goal: LI.goal,
          t: eI
        }), AI.length > 1 && (0, Ga.jsx)(gG, {
          rows: AI,
          t: eI
        }), (0, Ga.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: LI.rows.map((II => (0, Ga.jsx)(PG, {
            row: II,
            view: LI,
            t: eI
          }, II.id)))
        }), LI.reward && (0, Ga.jsxs)("span", {
          className: "Baf2BookReward",
          children: [eI(`${QG}questReward`), (0, Ga.jsx)(YG, {
            item: LI.reward
          }), VG(eI, LI.itemNames[LI.reward], LI.reward)]
        })]
      })
    }

    function fu(II) {
      let {
        quest: LI,
        upcoming: eI,
        t: AI
      } = II;
      return (0, Ga.jsxs)("li", {
        className: GX()("Baf2BookQuest", {
          Done: LI[3],
          Upcoming: eI
        }),
        children: [(0, Ga.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: LI[3] ? "\u2713" : "\u25cb"
        }), (0, Ga.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Ga.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Xu(AI, LI)
          }), (0, Ga.jsx)(Ku, {
            goal: LI[2],
            t: AI
          })]
        })]
      })
    }

    function Gu(II) {
      let {
        done: LI,
        total: eI,
        t: AI
      } = II;
      const XI = eI > 0 ? Math.round(100 * LI / eI) : 0,
        aI = AI(`${QG}questBookChapterProgress`, {
          done: String(LI),
          total: String(eI)
        });
      return (0, Ga.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": aI,
          "aria-valuemin": 0,
          "aria-valuemax": eI,
          "aria-valuenow": LI,
          children: (0, Ga.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${XI}%`
            }
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2BookProgressText",
          children: aI
        })]
      })
    }

    function uu(II) {
      let {
        view: LI,
        tier: eI,
        quests: AI,
        t: XI
      } = II;
      const aI = eI === LI.tier,
        KI = (null !== AI && void 0 !== AI ? AI : []).filter((II => !II[4])),
        SI = (null !== AI && void 0 !== AI ? AI : []).filter((II => II[4])),
        fI = KI.filter((II => II[3])).length,
        GI = aI && LI.name ? au(LI.name) : null,
        uI = KI.findIndex((II => !II[3] && au(II) === GI));
      return (0, Ga.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Ga.jsx)("h3", {
            children: qG(XI, eI)
          }), KI.length > 0 && (0, Ga.jsx)(Gu, {
            done: fI,
            total: KI.length,
            t: XI
          }), aI && LI.core && (0, Ga.jsx)(tG, {
            core: LI.core,
            t: XI
          })]
        }), (0, Ga.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === AI && aI && (0, Ga.jsx)(Su, {
            view: LI,
            t: XI
          }), KI.map(((II, eI) => eI === uI ? (0, Ga.jsx)(Su, {
            view: LI,
            t: XI
          }, au(II)) : (0, Ga.jsx)(fu, {
            quest: II,
            upcoming: !II[3],
            t: XI
          }, au(II))))]
        }), aI && LI.side && (0, Ga.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Ga.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: XI(`${QG}questSide`)
          }), (0, Ga.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Xu(XI, LI.side.name)
          }), (0, Ga.jsx)(Ku, {
            goal: LI.side.goal,
            t: XI
          }), (0, Ga.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Ga.jsx)(PG, {
              row: LI.side.row,
              view: LI,
              t: XI
            })
          })]
        }), SI.length > 0 && (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: XI(`${QG}questBookSidesDone`)
          }), (0, Ga.jsx)("ol", {
            className: "Baf2BookQuests",
            children: SI.map((II => (0, Ga.jsx)(fu, {
              quest: II,
              upcoming: !1,
              t: XI
            }, au(II))))
          })]
        })]
      })
    }

    function yu(II) {
      var LI, eI, aI;
      let {
        store: KI,
        tutorial: SI,
        close: fI
      } = II;
      const {
        t: GI
      } = (0, HX.C)(), yI = (0, MG.m)(CX, KI.get()), TI = null !== (LI = yI.tier) && void 0 !== LI ? LI : 1, [HI, vI] = (0, AI.useState)(null), BI = (null === HI || void 0 === HI ? void 0 : HI.at) === TI ? HI.tier : TI, hI = (0, AI.useRef)(null), pI = null !== yI.chapters;
      (0, AI.useEffect)((() => {
        var II;
        hI.current && (hI.current.scrollTop = 0);
        const LI = null === (II = hI.current) || void 0 === II ? void 0 : II.querySelector(".Baf2BookQuest.Current");
        if (hI.current && LI) {
          const II = LI.getBoundingClientRect().bottom - hI.current.getBoundingClientRect().bottom;
          II > 0 && (hI.current.scrollTop += Math.min(II, LI.getBoundingClientRect().top - hI.current.getBoundingClientRect().top))
        }
      }), [BI, pI]);
      const zI = null === (eI = yI.chapters) || void 0 === eI ? void 0 : eI.find((II => {
        let [LI] = II;
        return LI === BI
      }));
      return (0, Ga.jsx)(aK.b, {
        close: fI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: iG,
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: GI(`${QG}questBookTitle`)
            }), (0, Ga.jsx)(KK.k, {
              className: "Baf2BookTutorialButton",
              disabled: !yI.tutorialKnown,
              ariaLabel: GI(Lu[yI.tutorial]),
              title: GI(Lu[yI.tutorial]),
              onClick: () => {
                SI.next()
              },
              children: (0, Ga.jsx)(vX.d, {
                name: Iu[yI.tutorial]
              })
            }), (0, Ga.jsx)(KK.i, {
              onClick: fI
            })]
          }), (0, Ga.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": GI(`${QG}questBookChapters`),
            "data-pad-initial-area": !0,
            children: XI.slice(0, uI()).map(((II, LI) => {
              const eI = LI + 1,
                {
                  kind: AI,
                  short: XI
                } = JI(eI),
                aI = cI(eI, TI),
                KI = aI ? GI(`${QG}coreAtomicHidden`) : qG(GI, eI);
              return (0, Ga.jsx)("li", {
                children: (0, Ga.jsx)("button", {
                  type: "button",
                  className: GX()({
                    Stage: "tier" !== AI,
                    Atomic: "atomic" === AI,
                    Current: eI === TI,
                    Selected: eI === BI
                  }),
                  disabled: eI > TI,
                  "aria-pressed": eI === BI,
                  "aria-label": KI,
                  title: aI ? void 0 : KI,
                  onClick: () => {
                    vI({
                      tier: eI,
                      at: TI
                    })
                  },
                  children: aI ? "?" : XI
                })
              }, II.nameKey)
            }))
          }), (0, Ga.jsxs)("div", {
            ref: hI,
            className: "Baf2BookBody",
            children: [WX(yI) && BI === TI && (0, Ga.jsx)("p", {
              className: "Baf2BookEmpty",
              children: GI(`${QG}questBookAllDone`)
            }), (0, Ga.jsx)(uu, {
              view: yI,
              tier: BI,
              quests: null !== (aI = null === zI || void 0 === zI ? void 0 : zI[1]) && void 0 !== aI ? aI : null,
              t: GI
            })]
          })]
        })
      })
    }
    const Tu = "buildAFactory2Game:";

    function Hu(II) {
      let {
        tiers: LI,
        from: eI,
        tier: AI,
        shown: XI,
        Xv: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), SI = LI.map(((II, LI) => {
        const SI = eI + LI,
          {
            kind: fI,
            short: GI
          } = JI(SI),
          uI = cI(SI, AI);
        return (0, Ga.jsx)("li", {
          children: (0, Ga.jsx)("button", {
            type: "button",
            className: GX()({
              Stage: "tier" !== fI,
              Silhouette: uI,
              Reached: SI <= AI,
              Current: SI === AI,
              Next: SI === AI + 1,
              Selected: SI === XI
            }),
            disabled: uI,
            "aria-pressed": SI === XI,
            "aria-label": uI ? KI(`${Tu}coreAtomicHidden`) : void 0,
            title: uI ? void 0 : KI(`${Tu}${II.nameKey}`),
            onClick: () => {
              aI(SI)
            },
            children: uI ? "?" : GI
          })
        }, II.nameKey)
      }));
      return (0, Ga.jsx)(Ga.Fragment, {
        children: SI
      })
    }

    function vu(II) {
      let {
        id: LI,
        label: eI,
        tiers: AI,
        from: XI,
        ...aI
      } = II;
      return (0, Ga.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Ga.jsx)("span", {
          id: LI,
          className: "Baf2CoreLadderLabel",
          children: eI
        }), (0, Ga.jsx)("ol", {
          "aria-labelledby": LI,
          children: (0, Ga.jsx)(Hu, {
            ...aI,
            tiers: AI,
            from: XI
          })
        })]
      })
    }

    function cu(II) {
      const {
        t: LI
      } = (0, HX.C)(), eI = XI.findIndex((II => void 0 !== II.stage)), AI = XI.findIndex((II => void 0 !== II.reactorTier)), aI = eI < 0 ? XI : XI.slice(0, eI), KI = eI < 0 ? [] : XI.slice(eI, AI < 0 ? void 0 : AI), fI = AI < 0 || !SI() ? [] : XI.slice(AI);
      return (0, Ga.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Ga.jsx)(vu, {
          ...II,
          id: "baf2CoreTiersLabel",
          label: LI(`${Tu}coreTiersLabel`),
          tiers: aI,
          from: 1
        }), KI.length > 0 && (0, Ga.jsx)(vu, {
          ...II,
          id: "baf2CoreStagesLabel",
          label: LI(`${Tu}coreStagesLabel`),
          tiers: KI,
          from: eI + 1
        }), fI.length > 0 && (0, Ga.jsx)(vu, {
          ...II,
          id: "baf2CoreAtomicLabel",
          label: LI(`${Tu}coreAtomicLabel`),
          tiers: fI,
          from: AI + 1
        })]
      })
    }
    const Ju = "buildAFactory2Game:";

    function Bu(II) {
      let {
        item: LI,
        itemNames: eI,
        children: AI
      } = II;
      return (0, Ga.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, Ga.jsx)(JX.b, {
          text: eI[LI]
        }), AI]
      })
    }

    function hu(II) {
      const LI = new Map;
      for (const {
          block: AI
        }
        of II.newDeposits) {
        var eI;
        LI.set(AI, (null !== (eI = LI.get(AI)) && void 0 !== eI ? eI : 0) + 1)
      }
      return [...LI]
    }

    function pu(II) {
      let {
        value: LI,
        label: eI,
        more: AI
      } = II;
      return (0, Ga.jsxs)("li", {
        children: [(0, Ga.jsx)("strong", {
          children: LI
        }), (0, Ga.jsx)("span", {
          children: eI
        }), AI > 0 && (0, Ga.jsxs)("em", {
          children: ["+", AI]
        })]
      })
    }

    function zu(II) {
      let {
        items: LI,
        itemNames: eI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), [aI, KI] = (0, AI.useState)(null), SI = null !== aI && LI.includes(aI) ? aI : null;
      return (0, Ga.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Ga.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: XI(`${Ju}coreRewardUnlocks`)
        }), (0, Ga.jsx)("ul", {
          children: LI.map((II => (0, Ga.jsx)("li", {
            children: (0, Ga.jsx)("button", {
              type: "button",
              className: GX()("Baf2PanelIcon", {
                Picked: II === SI
              }),
              title: (0, xX.h)(XI, II),
              "aria-label": (0, xX.h)(XI, II),
              "aria-pressed": II === SI,
              onClick: () => {
                KI(II === SI ? null : II)
              },
              children: (0, Ga.jsx)(cX.b, {
                itemName: II,
                amount: 0
              })
            })
          }, II)))
        }), (0, Ga.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== SI && (0, Ga.jsxs)(Ga.Fragment, {
            children: [(0, Ga.jsx)(JX.b, {
              text: eI[SI]
            }), " \xb7 ", (0, Ga.jsx)(JX.b, {
              text: eI[sI(SI)]
            })]
          }), null === SI && XI(`${Ju}coreRecipeTap`)]
        })]
      })
    }

    function du(II) {
      var LI, eI;
      let {
        def: AI,
        tier: XI,
        itemNames: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), SI = XI > 1 ? BI(XI - 1) : void 0, fI = Math.round(2 * AI.islandRadius), GI = SI ? Math.round(2 * SI.islandRadius) : fI, uI = XI >= 3 ? yA(XI) : null;
      return (0, Ga.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Ga.jsxs)("ul", {
          className: GX()("Baf2CoreStats", {
            Four: null !== uI
          }),
          children: [(0, Ga.jsx)(pu, {
            value: `${fI}\xd7${fI}`,
            label: KI(`${Ju}coreStatIsland`),
            more: fI - GI
          }), (0, Ga.jsx)(pu, {
            value: String(AI.machineAllowance),
            label: KI(`${Ju}coreStatMachines`),
            more: AI.machineAllowance - (null !== (LI = null === SI || void 0 === SI ? void 0 : SI.machineAllowance) && void 0 !== LI ? LI : AI.machineAllowance)
          }), (0, Ga.jsx)(pu, {
            value: String(AI.beltAllowance),
            label: KI(`${Ju}coreStatBelts`),
            more: AI.beltAllowance - (null !== (eI = null === SI || void 0 === SI ? void 0 : SI.beltAllowance) && void 0 !== eI ? eI : AI.beltAllowance)
          }), null !== uI && (0, Ga.jsx)(pu, {
            value: String(uI),
            label: KI(`${Ju}coreStatStorage`),
            more: uI - (SI ? yA(XI - 1) : uI)
          })]
        }), AI.reward && (0, Ga.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ga.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: KI(`${Ju}coreRewardItem`)
          }), (0, Ga.jsx)(Bu, {
            item: AI.reward,
            itemNames: aI
          })]
        }), AI.newDeposits.length > 0 && (0, Ga.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ga.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: KI(AI.newDeposits.length > 1 ? `${Ju}coreRewardDeposits` : `${Ju}coreRewardDeposit`)
          }), hu(AI).map((II => {
            let [LI, eI] = II;
            return (0, Ga.jsx)(Bu, {
              item: LI,
              itemNames: aI,
              children: eI > 1 && ` \xd7${eI}`
            }, LI)
          }))]
        }), AI.unlocks.length > 0 && (0, Ga.jsx)(zu, {
          items: AI.unlocks,
          itemNames: aI
        }), (0, Ga.jsx)(Cu, {
          tier: XI
        })]
      })
    }

    function Cu(II) {
      let {
        tier: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), AI = IX[LI];
      if (!AI) return null;
      const XI = oA(LI, 0, 0).barrierMax !== oA(LI - 1, 0, 0).barrierMax;
      return (0, Ga.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: XI ? qA.Chestplate : RA,
            amount: 0
          })
        }), eI(`${Ju}gearPerkLine`, {
          perk: eI(`${Ju}${AI}`)
        })]
      })
    }

    function wu(II, LI) {
      return null === II ? LI : II.value
    }

    function mu(II, LI, eI, AI) {
      return null === II || eI - II.atMs >= AI ? null : Object.is(II.value, LI) ? II.armed ? null : II : II.armed ? II : {
        ...II,
        armed: !0
      }
    }

    function Uu(II, LI) {
      const eI = LI.filter((LI => {
        var eI;
        return !1 !== (null === (eI = II.get(LI)) || void 0 === eI ? void 0 : eI.value)
      }));
      for (const [AI, XI] of II) XI.value && !LI.includes(AI) && eI.push(AI);
      return eI
    }

    function su(II, LI) {
      const [eI, XI] = (0, AI.useState)((() => new Map)), aI = () => {
        XI((LI => function(II, LI, eI, AI) {
          var XI;
          let aI = null;
          for (const [KI, SI] of II) {
            const XI = mu(SI, LI(KI), eI, AI);
            XI !== SI && (aI ??= new Map(II), null === XI ? aI.delete(KI) : aI.set(KI, XI))
          }
          return null !== (XI = aI) && void 0 !== XI ? XI : II
        }(LI, II, Date.now(), dX.b)))
      };
      (0, AI.useEffect)((() => {
        aI()
      }), [LI]), (0, AI.useEffect)((() => {
        if (0 === eI.size) return;
        const II = Math.min(...[...eI.values()].map((II => II.atMs))),
          LI = setTimeout(aI, Math.max(0, II + dX.b - Date.now()) + 1);
        return () => {
          clearTimeout(LI)
        }
      }), [eI, LI]);
      return [eI, (LI, eI) => {
        XI((AI => {
          const XI = new Map(AI);
          return XI.set(LI, function(II, LI, eI) {
            return {
              value: II,
              atMs: eI,
              armed: !Object.is(II, LI)
            }
          }(eI, II(LI), Date.now())), XI
        }))
      }]
    }
    const Wu = "buildAFactory2Game:";

    function Fu(II) {
      let {
        message: LI,
        itemNames: eI
      } = II;
      const XI = hK(),
        {
          t: aI
        } = (0, HX.C)(),
        [KI, SI] = (0, AI.useState)(!1),
        [fI, GI] = function(II) {
          const [LI, eI] = su((LI => II.includes(LI)), II);
          return [Uu(LI, II), eI]
        }(LI.baf2CoreBankPaused),
        uI = new Set(fI),
        yI = [...LI.baf2CoreBanked];
      for (const AI of uI) yI.some((II => {
        let [LI] = II;
        return LI === AI
      })) || yI.push([AI, 0]);
      return 0 === yI.length ? null : (0, Ga.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Ga.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": KI,
          onClick: () => {
            SI(!KI)
          },
          children: [(0, Ga.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: aI(`${Wu}coreBankedLater`)
          }), (0, Ga.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: yI.map((II => {
              let [LI, eI] = II;
              const AI = uI.has(LI);
              return (0, Ga.jsxs)("span", {
                className: GX()({
                  Paused: AI
                }),
                title: AI ? aI(`${Wu}coreBankPausedTag`) : void 0,
                children: [(0, Ga.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Ga.jsx)(cX.b, {
                    itemName: LI,
                    amount: 0
                  })
                }), eI, AI && (0, Ga.jsx)(vX.d, {
                  name: "pause"
                })]
              }, LI)
            }))
          }), (0, Ga.jsx)(vX.d, {
            name: KI ? "angle-up" : "angle-down"
          })]
        }), KI && (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)("ul", {
            children: yI.map((II => {
              let [LI, AI] = II;
              const KI = uI.has(LI);
              return (0, Ga.jsxs)("li", {
                children: [(0, Ga.jsxs)(Bu, {
                  item: LI,
                  itemNames: eI,
                  children: [(0, Ga.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: AI
                  }), KI && (0, Ga.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: aI(`${Wu}coreBankPausedTag`)
                  })]
                }), (0, Ga.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Ga.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === AI,
                    onClick: () => {
                      XI.send(pI, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: LI,
                        baf2CoreAmount: AI
                      })
                    },
                    children: aI(`${Wu}coreTake`)
                  }), (0, Ga.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      XI.send(pI, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: LI
                      }), GI(LI, !KI)
                    },
                    children: aI(KI ? `${Wu}coreBankResume` : `${Wu}coreBankStop`)
                  })]
                })]
              }, LI)
            }))
          }), (0, Ga.jsx)("p", {
            className: "Baf2CoreHint",
            children: aI(`${Wu}coreBankNote`)
          })]
        })]
      })
    }
    const lu = "buildAFactory2Game:";

    function nu(II) {
      const LI = Math.max(0, Math.floor(II));
      return `${Math.floor(LI/60)}:${String(LI%60).padStart(2,"0")}`
    }

    function Du(II) {
      let {
        item: LI
      } = II;
      return (0, Ga.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Ga.jsx)(cX.b, {
          itemName: LI,
          amount: 0
        })
      })
    }

    function Ou() {
      return (0, Ga.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Ga.jsx)(vX.d, {
          name: "bolt"
        })
      })
    }

    function Mu(II) {
      let {
        charge: LI,
        hint: eI,
        itemNames: AI
      } = II;
      const XI = hK(),
        {
          t: aI
        } = (0, HX.C)(),
        [KI, SI, fI, GI, uI, yI, TI] = LI,
        [HI, vI] = function(II) {
          var LI;
          const [eI, AI] = su((() => II), II);
          return [wu(null !== (LI = eI.get("")) && void 0 !== LI ? LI : null, II), II => {
            AI("", II)
          }]
        }(TI),
        cI = HI === TI ? yI : !HI,
        JI = GI >= uI,
        BI = KI.find((II => {
          let [, LI, eI] = II;
          return eI < .9 * LI
        }));
      let hI = `${lu}coreChargeWaiting`,
        zI = {};
      return JI ? hI = `${lu}coreChargeDone` : HI ? hI = `${lu}coreChargeStopped` : cI && eI ? (hI = `${lu}${eI[0]}`, zI = {
        item: (0, xX.h)(aI, eI[1])
      }) : cI && BI ? (hI = `${lu}coreChargeShort`, zI = {
        item: (0, xX.h)(aI, BI[0])
      }) : cI && SI > 0 && !fI ? hI = `${lu}coreChargePower` : cI && (hI = `${lu}coreChargeRunning`), (0, Ga.jsxs)("div", {
        className: GX()("Baf2CoreCharge", {
          Waiting: !cI && !JI,
          Done: JI
        }),
        children: [(0, Ga.jsxs)("h4", {
          children: [aI(`${lu}coreChargeTitle`), (0, Ga.jsx)("span", {
            children: aI(`${lu}coreChargeProgress`, {
              done: nu(GI),
              need: nu(uI)
            })
          })]
        }), (0, Ga.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Ga.jsx)("div", {
            style: {
              width: 100 * Math.min(GI, uI) / uI + "%"
            }
          })
        }), (0, Ga.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [KI.map((II => {
            var LI;
            let [eI, XI, KI] = II;
            const SI = KI >= .9 * XI;
            return (0, Ga.jsxs)("li", {
              className: GX()({
                Done: SI,
                Short: cI && !SI
              }),
              children: [(0, Ga.jsx)(Du, {
                item: eI
              }), (0, Ga.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Ga.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ga.jsx)(JX.b, {
                    text: null !== (LI = AI[eI]) && void 0 !== LI ? LI : eI
                  }), (0, Ga.jsx)("span", {
                    children: aI(`${lu}coreChargeItem`, {
                      now: String(KI),
                      need: String(XI)
                    })
                  })]
                }), (0, Ga.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Ga.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*KI/XI)}%`
                    }
                  })
                })]
              })]
            }, eI)
          })), SI > 0 && (0, Ga.jsxs)("li", {
            className: GX()("Baf2CoreChargePower", {
              Short: cI && !fI
            }),
            children: [(0, Ga.jsx)(Ou, {}), (0, Ga.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ga.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ga.jsx)("span", {
                  children: aI(`${lu}coreChargePowerRow`, {
                    power: XL(SI)
                  })
                })
              })
            })]
          })]
        }), (0, Ga.jsx)("p", {
          className: "Baf2CoreHint",
          children: aI(hI, zI)
        }), !JI && (cI || HI) && (0, Ga.jsx)("button", {
          type: "button",
          className: GX()("Baf2CoreChargeToggle", {
            Stopped: HI
          }),
          onClick: () => {
            XI.send(pI, {
              baf2CoreAction: "chargePause"
            }), vI(!HI)
          },
          children: aI(HI ? `${lu}coreChargeRestart` : `${lu}coreChargeStop`)
        })]
      })
    }

    function Nu(II) {
      let {
        charge: LI,
        reached: eI,
        itemNames: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)();
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2CoreCharge", {
          Done: eI
        }),
        children: [(0, Ga.jsxs)("h4", {
          children: [XI(`${lu}coreChargeTitle`), (0, Ga.jsx)("span", {
            children: XI(`${lu}coreChargeSpecTime`, {
              time: nu(LI.seconds)
            })
          })]
        }), (0, Ga.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [LI.items.map((II => {
            var LI;
            let {
              item: aI,
              amount: KI
            } = II;
            return (0, Ga.jsxs)("li", {
              className: GX()({
                Done: eI
              }),
              children: [(0, Ga.jsx)(Du, {
                item: aI
              }), (0, Ga.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Ga.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ga.jsx)(JX.b, {
                    text: null !== (LI = AI[aI]) && void 0 !== LI ? LI : aI
                  }), (0, Ga.jsx)("span", {
                    children: XI(`${lu}coreChargeSpecItem`, {
                      need: String(KI)
                    })
                  })]
                })
              })]
            }, aI)
          })), LI.powerPerS > 0 && (0, Ga.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Ga.jsx)(Ou, {}), (0, Ga.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ga.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ga.jsx)("span", {
                  children: XI(`${lu}coreChargePowerRow`, {
                    power: XL(LI.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Zu = "buildAFactory2Game:";

    function ju(II) {
      let {
        def: LI,
        reached: eI,
        banked: AI,
        itemNames: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)();
      return (0, Ga.jsx)("ul", {
        className: "Baf2CoreCost",
        children: LI.cost.map((II => {
          let {
            item: LI,
            amount: KI
          } = II;
          const SI = eI ? 0 : AI(LI);
          return (0, Ga.jsx)("li", {
            children: (0, Ga.jsx)(Bu, {
              item: LI,
              itemNames: XI,
              children: (0, Ga.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: SI > 0 ? aI(`${Zu}coreBankedFor`, {
                  amount: String(SI),
                  total: String(KI)
                }) : `\xd7${KI}`
              })
            })
          }, LI)
        }))
      })
    }

    function Qu(II, LI) {
      if (LI >= uI()) return II(`${Zu}coreMaxTier`);
      const eI = GI[LI + 1];
      return eI && !eI.startsWith("upgradeCore") ? II(`${Zu}coreGateQuest`, {
        quest: II(`${Zu}quest_${eI}`)
      }) : II(`${Zu}coreGateClosed`)
    }

    function iu() {
      const {
        t: II
      } = (0, HX.C)(), LI = hK(), eI = (0, AI.useRef)(null), XI = (0, AI.useRef)(Date.now());
      return mG(!0, eI), (0, Ga.jsx)("div", {
        ref: eI,
        className: "Baf2CoreGrow",
        children: (0, Ga.jsx)(KK.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - XI.current >= 600 && LI.send(pI, {
              baf2CoreAction: "submit"
            })
          },
          children: II(`${Zu}coreGrow`)
        })
      })
    }

    function Vu(II) {
      let {
        message: LI,
        itemNames: eI,
        next: AI
      } = II;
      const XI = hK(),
        {
          t: aI
        } = (0, HX.C)(),
        KI = LI.baf2CoreTier,
        SI = LI.baf2CoreReady,
        fI = LI.baf2CoreNeeds.filter((II => {
          let [, LI, eI, AI] = II;
          return AI > 0 && LI < eI
        })),
        GI = LI.baf2CoreNeeds.every((II => {
          let [, LI, eI] = II;
          return LI >= eI
        })),
        uI = LI.baf2CoreKeep;
      return (0, Ga.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [SI && (0, Ga.jsx)(iu, {}), (0, Ga.jsx)("h3", {
            children: aI(`${Zu}coreBring`)
          }), (0, Ga.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: LI.baf2CoreNeeds.map((II => {
              let [LI, AI, KI, SI] = II;
              return (0, Ga.jsxs)("li", {
                className: GX()({
                  Done: AI >= KI
                }),
                children: [(0, Ga.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Ga.jsx)(cX.b, {
                    itemName: LI,
                    amount: 0
                  })
                }), (0, Ga.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Ga.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Ga.jsx)(JX.b, {
                      text: eI[LI]
                    }), (0, Ga.jsxs)("span", {
                      children: [AI, "/", KI]
                    })]
                  }), (0, Ga.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Ga.jsx)("div", {
                      style: {
                        width: 100 * AI / KI + "%"
                      }
                    }), SI > 0 && (0, Ga.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * SI / KI + "%"
                      }
                    })]
                  })]
                }), SI > 0 && AI < KI && (0, Ga.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    XI.send(pI, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: LI
                    })
                  },
                  children: aI(`${Zu}coreDeposit`, {
                    amount: String(SI)
                  })
                })]
              }, LI)
            }))
          }), LI.baf2CoreCharge && (0, Ga.jsx)(Mu, {
            charge: LI.baf2CoreCharge,
            hint: LI.baf2CoreChargeHint,
            itemNames: eI
          }), !SI && fI.length > 1 && (0, Ga.jsx)(KK.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              XI.send(pI, {
                baf2CoreAction: "submit"
              })
            },
            children: aI(`${Zu}coreHandOver`)
          }), !SI && void 0 !== uI && (0, Ga.jsx)("p", {
            className: "Baf2CoreHint",
            children: aI(`${Zu}coreKeepRest`, {
              item: (0, xX.h)(aI, uI)
            })
          }), !SI && !GI && 0 === fI.length && void 0 === uI && (0, Ga.jsx)("p", {
            className: "Baf2CoreHint",
            children: aI(`${Zu}coreNothingHeld`)
          }), (0, Ga.jsx)(Fu, {
            message: LI,
            itemNames: eI
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ga.jsx)("h3", {
            children: aI(`${Zu}coreRewards`)
          }), (0, Ga.jsx)(du, {
            def: AI,
            tier: KI + 1,
            itemNames: eI
          })]
        })]
      })
    }

    function Eu(II) {
      let {
        message: LI,
        itemNames: eI,
        shown: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), aI = LI.baf2CoreTier, KI = BI(AI), SI = AI <= aI, fI = new Map(LI.baf2CoreBanked), GI = !hI(aI, zI(LI)) && AI === aI;
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2CoreBody", {
          Locked: !SI
        }),
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ga.jsx)("h3", {
            children: XI(SI ? `${Zu}coreItTook` : `${Zu}coreItNeeds`)
          }), 0 === KI.cost.length && (0, Ga.jsx)("p", {
            className: "Baf2CoreHint",
            children: XI(`${Zu}coreTierStart`)
          }), KI.cost.length > 0 && (0, Ga.jsx)(ju, {
            def: KI,
            reached: SI,
            banked: II => {
              var LI;
              return function(II, LI, eI, AI) {
                let XI = II;
                for (let KI = LI + 2; KI <= eI; KI++) {
                  var aI;
                  const II = BI(KI).cost.find((II => II.item === AI)),
                    LI = Math.min(XI, null !== (aI = null === II || void 0 === II ? void 0 : II.amount) && void 0 !== aI ? aI : 0);
                  if (KI === eI) return LI;
                  XI -= LI
                }
                return 0
              }(null !== (LI = fI.get(II)) && void 0 !== LI ? LI : 0, aI, AI, II)
            },
            itemNames: eI
          }), KI.charge && (0, Ga.jsx)(Nu, {
            charge: KI.charge,
            reached: SI,
            itemNames: eI
          }), GI && (0, Ga.jsxs)(Ga.Fragment, {
            children: [(0, Ga.jsx)("p", {
              className: "Baf2CoreHint",
              children: Qu(XI, aI)
            }), (0, Ga.jsx)(Fu, {
              message: LI,
              itemNames: eI
            })]
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ga.jsx)("h3", {
            children: XI(SI ? `${Zu}coreGave` : `${Zu}coreLockedRewards`)
          }), (0, Ga.jsx)(du, {
            def: KI,
            tier: AI,
            itemNames: eI
          })]
        })]
      })
    }

    function xu(II, LI) {
      const {
        key: eI,
        params: AI
      } = HI(LI - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return II(`${Zu}${eI}`, AI)
    }
    const Yu = "buildAFactory2Game:",
      ru = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Ru = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function qu(II) {
      let {
        view: LI,
        close: eI,
        askIslands: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), [KI, SI] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        if (!KI) return;
        const II = window.setTimeout((() => {
          SI(!1)
        }), dX.b);
        return () => {
          window.clearTimeout(II)
        }
      }), [KI]);
      const {
        message: fI,
        itemNames: GI
      } = LI, uI = fI.baf2CoreTier, yI = BI(uI), TI = hI(uI, zI(fI)), [cI, JI] = fI.baf2CoreMachines, [pI, dI] = fI.baf2CoreBelts, CI = fI.baf2CoreStorage, wI = fI.baf2CoreReady, [mI, UI] = (0, AI.useState)(null), sI = (null === mI || void 0 === mI ? void 0 : mI.at) === uI && mI.ready === wI ? mI.tier : TI ? uI + 1 : uI;
      let WI = "coreTierLocked";
      sI <= uI ? WI = "coreTierReached" : sI === uI + 1 && (WI = "coreTierNext");
      const FI = aI(`${Yu}${BI(sI).nameKey}`),
        lI = sI === uI + 1 ? TI : null,
        nI = HI(sI, {
          tier: WI,
          stage: ru[WI],
          atomic: Ru[WI]
        }),
        DI = aI(`${Yu}${nI.key}`, {
          ...nI.params,
          name: FI
        }),
        OI = HI(uI, vI),
        MI = aI(`${Yu}${OI.key}`, {
          ...OI.params,
          name: aI(`${Yu}${yI.nameKey}`)
        });
      return (0, Ga.jsx)(aK.b, {
        close: eI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2CoreTitle",
                children: aI(`${Yu}coreTitle`)
              }), void 0 !== fI.baf2CoreIslandName && (0, Ga.jsx)("p", {
                className: "Baf2CoreIsland",
                children: fI.baf2CoreIslandName
              }), (0, Ga.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Ga.jsx)("span", {
                  children: MI
                }), (0, Ga.jsx)("span", {
                  className: GX()({
                    Full: cI >= JI
                  }),
                  children: aI(`${Yu}coreMachineCount`, {
                    amount: String(cI),
                    total: String(JI)
                  })
                }), (0, Ga.jsx)("span", {
                  className: GX()({
                    Full: pI >= dI
                  }),
                  children: aI(`${Yu}coreBeltCount`, {
                    amount: String(pI),
                    total: String(dI)
                  })
                }), void 0 !== CI && (0, Ga.jsx)("span", {
                  className: GX()({
                    Full: CI[0] >= CI[1]
                  }),
                  children: aI(`${Yu}coreStorageCount`, {
                    amount: String(CI[0]),
                    total: String(CI[1])
                  })
                })]
              })]
            }), (0, Ga.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [fI.baf2CoreIslands && (0, Ga.jsx)(KK.f, {
                className: "Baf2CoreIslandsButton",
                disabled: KI,
                onClick: () => {
                  SI(!0), XI()
                },
                children: aI(`${Yu}islandsOpenButton`)
              }), (0, Ga.jsx)(KK.i, {
                onClick: eI
              })]
            })]
          }), (0, Ga.jsx)(cu, {
            tier: uI,
            shown: sI,
            Xv: II => {
              UI({
                tier: II,
                at: uI,
                ready: wI
              })
            }
          }), (0, Ga.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [DI, sI > uI + 1 && (0, Ga.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: xu(aI, sI)
            })]
          }), 6 === sI && sI > uI && (0, Ga.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: aI(`${Yu}coreStagesNote`)
          }), 11 === sI && sI > uI && (0, Ga.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: aI(`${Yu}coreAtomicNote`)
          }), lI && (0, Ga.jsx)(Vu, {
            message: fI,
            itemNames: GI,
            next: lI
          }), !lI && (0, Ga.jsx)(Eu, {
            message: fI,
            itemNames: GI,
            shown: sI
          })]
        })
      })
    }
    const tu = {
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
    const gu = [{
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

    function Pu(II) {
      return II.baf2DropCometOreOnly ? "dropCometOre" : II.baf2DropCometIsotope ? "seed" === II.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function bu(II) {
      let {
        message: LI,
        quests: eI,
        close: XI,
        leave: aI
      } = II;
      const KI = hK(),
        {
          t: SI
        } = (0, HX.C)(),
        fI = (0, MG.m)(CX, eI.get()),
        GI = function(II) {
          var LI;
          if (!lI(II.tutorial)) return null;
          const eI = II.rows.find((II => II.current)),
            AI = eI ? tu[eI.key] : void 0;
          return null !== (LI = null !== AI && void 0 !== AI ? AI : II.side ? tu[II.side.row.key] : void 0) && void 0 !== LI ? LI : null
        }(fI),
        uI = null === fI.tier || PX(fI.tier),
        yI = uI ? gu : gu.filter((II => {
          let {
            item: LI
          } = II;
          return LI !== qX
        })),
        [TI, HI] = (0, AI.useState)(null),
        vI = null !== TI && void 0 !== TI ? TI : !LI.baf2DropFoundSalvage && uI,
        cI = LI.baf2DropRuinDistance,
        JI = LI.baf2DropComet,
        BI = LI.baf2DropOldWorks,
        hI = LI.baf2DropGrove,
        pI = function(II) {
          return 2 + Number(void 0 !== II.baf2DropComet) + Number(!!II.baf2DropOwedComet || void 0 !== II.baf2DropOwedWaitMinutes) + Number(void 0 !== II.baf2DropDigDistance) + Number(void 0 !== II.baf2DropOldWorks) + Number(void 0 !== II.baf2DropGrove)
        }(LI),
        zI = II => {
          KI.send("baf2Drop", {
            baf2DropTo: II
          }), aI()
        };
      let dI = SI("buildAFactory2Game:dropRuinNone");
      if (null !== cI) {
        let II = LI.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        LI.baf2DropRuinOldWorks && (II = "dropRuinOldWorks");
        const eI = void 0 === LI.baf2DropRuinCluster ? SI("buildAFactory2Game:dropRuinOpen") : SI("buildAFactory2Game:dropRuinCluster", {
          count: String(LI.baf2DropRuinCluster)
        });
        dI = `${SI(`buildAFactory2Game:${II}`,{distance:String(cI)})} ${eI}`
      }
      let CI = SI("buildAFactory2Game:dropBelowDescription");
      void 0 !== LI.baf2DropBelowLook && (CI = SI("buildAFactory2Game:dropBelowLook", {
        look: SI(LI.baf2DropBelowLook)
      }));
      const wI = "buildAFactory2Game:wildsRegion_survivorGrove" === LI.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        mI = Sa(SI, 60 * function(II) {
          const [LI, eI] = (0, AI.useState)((() => Date.now())), [XI, aI] = (0, AI.useState)(LI);
          return (0, AI.useEffect)((() => {
            const II = Date.now();
            eI(II), aI(II)
          }), [II]), (0, AI.useEffect)((() => {
            const II = window.setInterval((() => {
              aI(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(II)
            }
          }), []), Math.max(1, II.baf2DropRenewMinutes - Math.floor((XI - LI) / 6e4))
        }(LI)),
        UI = function(II, LI, eI) {
          return "ruin" === II && !eI || "owed" === II && !LI.baf2DropOwedComet ? null : II
        }(GI, LI, null !== cI),
        sI = function(II) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          return GX()("Baf2DropTile", ...eI, {
            Wanted: UI === II
          })
        };
      return (0, Ga.jsx)(aK.b, {
        close: XI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ga.jsxs)("section", {
          className: GX()("Baf2Panel Baf2DropMap", {
            Many: pI >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: SI("buildAFactory2Game:dropMapTitle")
              }), (0, Ga.jsx)("p", {
                children: SI("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Ga.jsx)(KK.i, {
              onClick: XI
            })]
          }), (0, Ga.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== JI && (0, Ga.jsxs)(KK.z, {
              className: sI("comet", "Baf2DropComet"),
              onClick: () => {
                zI("comet")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropComet")
              }), (0, Ga.jsx)("span", {
                children: SI(`buildAFactory2Game:${Pu(LI)}`, {
                  distance: String(JI)
                })
              })]
            }), LI.baf2DropOwedComet && (0, Ga.jsxs)(KK.z, {
              className: sI("owed", "Baf2DropComet"),
              onClick: () => {
                zI("owed")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropOwedComet")
              }), (0, Ga.jsx)("span", {
                children: LI.baf2DropOwedIsotope ? SI("buildAFactory2Game:dropOwedIsotopeDescription") : SI("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== LI.baf2DropOwedWaitMinutes && (0, Ga.jsxs)(KK.z, {
              className: sI("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropOwedComet")
              }), (0, Ga.jsx)("span", {
                children: SI("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(LI.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Ga.jsxs)(KK.f, {
              className: sI("below"),
              onClick: () => {
                zI("below")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropBelow")
              }), (0, Ga.jsx)("span", {
                children: CI
              })]
            }), void 0 !== LI.baf2DropDigDistance && (0, Ga.jsxs)(KK.n, {
              className: sI("dig"),
              onClick: () => {
                zI("dig")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropDig")
              }), (0, Ga.jsx)("span", {
                children: SI("buildAFactory2Game:dropDigDescription", {
                  distance: String(LI.baf2DropDigDistance),
                  y: Ka(LI.baf2DropDigY)
                })
              })]
            }), void 0 !== hI && (0, Ga.jsxs)(KK.n, {
              className: sI("grove", "Baf2DropGrove"),
              onClick: () => {
                zI("grove")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropGrove")
              }), (0, Ga.jsx)("span", {
                children: SI(`buildAFactory2Game:${wI}`, {
                  distance: String(hI)
                })
              })]
            }), (0, Ga.jsxs)(KK.k, {
              className: sI("ruin"),
              disabled: null === cI,
              onClick: () => {
                zI("ruin")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropRuin")
              }), (0, Ga.jsx)("span", {
                children: dI
              })]
            }), void 0 !== BI && (0, Ga.jsxs)(KK.N, {
              className: sI("works"),
              onClick: () => {
                zI("works")
              },
              children: [(0, Ga.jsx)("strong", {
                children: SI("buildAFactory2Game:dropOldWorks")
              }), (0, Ga.jsx)("span", {
                children: SI("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(BI)
                })
              })]
            })]
          }), (0, Ga.jsx)("p", {
            className: "Baf2DropRenew",
            children: SI("buildAFactory2Game:dropRenew", {
              time: mI
            })
          }), (0, Ga.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: vI,
            onToggle: II => {
              II.currentTarget.open !== vI && HI(II.currentTarget.open)
            },
            children: [(0, Ga.jsx)("summary", {
              children: SI("buildAFactory2Game:dropSalvageWhat")
            }), (0, Ga.jsx)("p", {
              children: SI("buildAFactory2Game:dropSalvageIntro")
            }), (0, Ga.jsx)("ul", {
              children: yI.map((II => {
                let {
                  item: LI,
                  nameKey: eI,
                  useKey: AI,
                  params: XI
                } = II;
                return (0, Ga.jsxs)("li", {
                  children: [(0, Ga.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Ga.jsx)(cX.b, {
                      itemName: LI,
                      amount: 0
                    })
                  }), (0, Ga.jsxs)("span", {
                    children: [(0, Ga.jsx)("strong", {
                      children: SI(eI)
                    }), ": ", SI(AI, XI)]
                  })]
                }, LI)
              }))
            })]
          })]
        })
      })
    }
    const ku = "buildAFactory2Game:";

    function ou(II, LI) {
      return II.sendIslandEdit(eL, {
        baf2CoopAction: "leave",
        baf2IslandId: LI.baf2IslandId
      })
    }

    function Iy(II) {
      let {
        card: LI,
        canRename: eI,
        done: XI,
        t: aI
      } = II;
      const KI = hK(),
        [SI, fI] = (0, AI.useState)(LI.baf2IslandName),
        GI = IG(SI),
        uI = "" === GI || LG(GI),
        yI = () => {
          !uI && eI && (GI !== LI.baf2IslandName ? XI(KI.sendIslandEdit(LL, {
            baf2IslandsAction: "rename",
            baf2IslandId: LI.baf2IslandId,
            baf2IslandName: GI
          })) : XI(null))
        },
        TI = () => {
          XI(null)
        };
      return (0, Ga.jsxs)("div", {
        className: "Baf2IslandForm",
        ...CG(TI),
        children: [(0, Ga.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [aI(`${ku}islandsRenameLabel`), (0, Ga.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: SI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: wG,
            onChange: II => {
              fI(II.target.value)
            },
            ...dG(yI, TI)
          })]
        }), "" === GI && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: aI(`${ku}islandsRenameEmpty`)
        }), LG(GI) && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: aI(`${ku}islandsNameReserved`)
        }), (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ga.jsx)(KK.n, {
            disabled: uI || !eI,
            onClick: yI,
            children: aI(`${ku}islandsRenameSave`)
          }), (0, Ga.jsx)(KK.f, {
            onClick: TI,
            children: aI(`${ku}islandsCancel`)
          })]
        })]
      })
    }

    function Ly(II) {
      let {
        card: LI,
        canDelete: eI,
        done: XI,
        t: aI
      } = II;
      const KI = hK(),
        [SI, fI] = (0, AI.useState)(""),
        GI = function(II, LI) {
          return IG(II).toLowerCase() === IG(LI).toLowerCase()
        }(SI, LI.baf2IslandName),
        uI = () => {
          GI && eI && XI(KI.sendIslandEdit(LL, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: LI.baf2IslandId
          }))
        },
        yI = () => {
          XI(null)
        },
        TI = yG("name"),
        [HI, vI = ""] = aI(`${ku}islandsDeleteConfirm`, {
          name: TI
        }).split(TI);
      return (0, Ga.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...CG(yI),
        children: [(0, Ga.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Ga.jsxs)("span", {
            children: [HI, (0, Ga.jsx)("strong", {
              children: LI.baf2IslandName
            }), vI]
          }), (0, Ga.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: SI,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: wG,
            onChange: II => {
              fI(II.target.value)
            },
            ...dG(uI, yI)
          })]
        }), BG(LI) && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: aI(`${ku}islandsDeleteLeftBack`)
        }), (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ga.jsx)(KK.N, {
            disabled: !GI || !eI,
            onClick: uI,
            children: aI(`${ku}islandsDeleteForGood`)
          }), (0, Ga.jsx)(KK.f, {
            onClick: yI,
            children: aI(`${ku}islandsCancel`)
          })]
        })]
      })
    }

    function ey(II) {
      let {
        members: LI,
        t: eI
      } = II;
      const AI = LI.length;
      return (0, Ga.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Ga.jsxs)("span", {
          children: [1 === AI ? eI(`${ku}islandsPlayersOne`) : eI(`${ku}islandsPlayers`, {
            count: String(AI)
          }), " "]
        }), LI.map(((II, LI) => (0, Ga.jsxs)("span", {
          className: GX()("Baf2IslandMember", {
            Here: II.baf2MemberHere
          }),
          title: II.baf2MemberHere ? eI(`${ku}islandsPlayerHere`) : void 0,
          children: [II.baf2MemberName, LI < AI - 1 ? ", " : ""]
        }, II.baf2MemberKey)))]
      })
    }

    function Ay(II) {
      let {
        card: LI,
        answered: eI,
        nowMs: XI,
        t: aI
      } = II;
      const KI = hK(),
        [SI, fI] = (0, AI.useState)(new Map),
        GI = BG(LI);
      if (!GI) return null;
      return (0, Ga.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Ga.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: aI(`${ku}islandsLeftTitle`)
        }), (0, Ga.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: GI.left.map((II => {
            const AI = II.baf2LeftKey,
              uI = pG(SI.get(AI), eI, XI),
              yI = function(II) {
                return 1 === II ? [`${Pf}islandsLeftItemsOne`] : [`${Pf}islandsLeftItems`, {
                  count: String(II)
                }]
              }(II.baf2LeftItems);
            return (0, Ga.jsx)("li", {
              className: GX()("Baf2IslandPerson", {
                Pending: uI
              }),
              children: (0, Ga.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ga.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2LeftName
                }), (0, Ga.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: aI(yI[0], yI[1])
                }), GI.claim && (0, Ga.jsx)(KK.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: uI,
                  onClick: () => {
                    (II => {
                      const eI = KI.sendIslandEdit(eL, {
                        baf2CoopAction: "claim",
                        baf2IslandId: LI.baf2IslandId,
                        baf2LeftKey: II
                      });
                      fI((LI => new Map(LI).set(II, {
                        atMs: Date.now(),
                        answer: eI
                      })))
                    })(AI)
                  },
                  children: aI(`${ku}islandsClaim`)
                })]
              })
            }, AI)
          }))
        }), GI.goThere && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: aI(`${ku}islandsClaimGoThere`)
        })]
      })
    }

    function Xy(II) {
      let {
        card: LI,
        view: eI,
        blocked: XI,
        maxIslands: aI,
        answered: KI,
        nowMs: SI,
        done: fI,
        openSocial: GI,
        t: uI
      } = II;
      const yI = hK(),
        [TI, HI] = (0, AI.useState)(new Map),
        [vI, cI] = (0, AI.useState)(new Map),
        [JI, BI] = (0, AI.useState)(null),
        hI = (0, AI.useRef)(null);
      WG(hI);
      const pI = LI.baf2IslandId,
        zI = LI.baf2IslandCoop,
        dI = null !== zI && void 0 !== zI && zI.baf2CoopMembers.some((II => II.baf2MemberKey === JI)) ? JI : null,
        CI = function(II, LI) {
          const eI = II.baf2IslandCoop;
          return eI && hG(eI) || null !== LI ? void 0 : II.baf2IslandInvitable
        }(LI, XI),
        wI = function(II, LI) {
          const eI = II.baf2IslandCoop;
          return eI && hG(eI) ? {
            key: `${Pf}islandsCoopFull`,
            params: {
              max: String(eI.baf2CoopMax)
            }
          } : void 0 !== II.baf2IslandInvitable && null === LI || eI && !eI.baf2CoopManageHere ? null : "degraded" === LI || "stuck" === LI ? {
            key: `${Pf}islandsInviteNotLoaded`
          } : null === LI || function(II) {
            return "notHome" === II || "wilds" === II || "visiting" === II
          }(LI) || aG(LI) ? {
            key: `${Pf}islandsInviteGoThere`
          } : {
            key: `${Pf}islandsInviteBusy`
          }
        }(LI, XI),
        mI = () => {
          var II;
          BI(null), null === (II = hI.current) || void 0 === II || II.focus()
        };
      return (0, Ga.jsxs)("div", {
        ref: hI,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...CG(null === dI ? fI : mI),
        children: [zI && (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: uI(`${ku}islandsPlayersTitle`, {
              count: String(zI.baf2CoopMembers.length),
              max: String(zI.baf2CoopMax)
            })
          }), (0, Ga.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: zI.baf2CoopMembers.map(((II, LI) => {
              const AI = II.baf2MemberKey,
                XI = pG(TI.get(AI), KI, SI);
              return (0, Ga.jsxs)("li", {
                className: GX()("Baf2IslandPerson", {
                  Pending: XI
                }),
                children: [(0, Ga.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Ga.jsx)("span", {
                    className: GX()("Baf2IslandPersonName", {
                      Here: II.baf2MemberHere
                    }),
                    children: II.baf2MemberName
                  }), II.baf2MemberHere && (0, Ga.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: uI(`${ku}islandsPlayerHere`)
                  }), 0 === LI && (0, Ga.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: uI(`${ku}islandsPlayerOwner`)
                  }), eI.remove && LI > 0 && !XI && dI !== AI && (0, Ga.jsx)(KK.P, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var II;
                      BI(AI), null === (II = hI.current) || void 0 === II || II.focus()
                    },
                    children: uI(`${ku}islandsRemove`)
                  })]
                }), dI === AI && (0, Ga.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Ga.jsx)("p", {
                    children: TG(uI, `${ku}islandsRemoveConfirm`, {
                      player: II.baf2MemberName
                    })
                  }), (0, Ga.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Ga.jsx)(KK.N, {
                      onClick: () => {
                        (II => {
                          const LI = yI.sendIslandEdit(eL, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: pI,
                            baf2MemberKey: II.baf2MemberKey
                          });
                          HI((eI => new Map(eI).set(II.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: LI
                          }))), mI()
                        })(II)
                      },
                      children: uI(`${ku}islandsRemoveYes`)
                    }), (0, Ga.jsx)(KK.f, {
                      onClick: mI,
                      children: uI(`${ku}islandsCancel`)
                    })]
                  })]
                })]
              }, AI)
            }))
          })]
        }), (void 0 !== CI || null !== wI) && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: uI(`${ku}islandsInviteTitle`)
        }), !zI && (void 0 !== CI || null !== wI) && (0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: uI(`${ku}islandsInviteShareNote`)
        }), 0 === (null === CI || void 0 === CI ? void 0 : CI.length) && (0, Ga.jsx)(ay, {
          openSocial: GI,
          t: uI
        }), void 0 !== CI && CI.length > 0 && (0, Ga.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: CI.map((II => {
            const LI = !0 === II.baf2InvitableSent || pG(vI.get(II.baf2InvitableId), KI, SI);
            return (0, Ga.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Ga.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ga.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: II.baf2InvitableName
                }), II.baf2InvitableFull && !LI && (0, Ga.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: uI(`${ku}islandsInviteTheirFull`, {
                    max: String(aI)
                  })
                }), (LI || !II.baf2InvitableFull) && (0, Ga.jsx)(KK.n, {
                  className: "Baf2IslandPersonButton",
                  disabled: LI,
                  onClick: () => {
                    (II => {
                      const LI = yI.sendIslandEdit(eL, {
                        baf2CoopAction: "invite",
                        baf2IslandId: pI,
                        baf2InvitableId: II
                      });
                      cI((eI => new Map(eI).set(II, {
                        atMs: Date.now(),
                        answer: LI
                      })))
                    })(II.baf2InvitableId)
                  },
                  children: uI(LI ? `${ku}islandsInvited` : `${ku}islandsInvite`)
                })]
              })
            }, II.baf2InvitableId)
          }))
        }), wI && (0, Ga.jsx)(nG, {
          note: wI,
          t: uI
        }), (0, Ga.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ga.jsx)(KK.f, {
            onClick: fI,
            children: uI(`${ku}islandsDone`)
          })
        })]
      })
    }

    function ay(II) {
      let {
        openSocial: LI,
        t: eI
      } = II;
      return (0, Ga.jsxs)(Ga.Fragment, {
        children: [(0, Ga.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: eI(LI ? `${ku}islandsInviteNobody` : `${ku}islandsInviteNobodyGuest`)
        }), LI && (0, Ga.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ga.jsx)(KK.f, {
            onClick: LI,
            children: eI("socialBar:social")
          })
        })]
      })
    }

    function Ky(II) {
      let {
        className: LI,
        text: eI,
        ConfirmButton: XI,
        confirmLabel: aI,
        canConfirm: KI,
        send: SI,
        done: fI,
        t: GI
      } = II;
      const uI = (0, AI.useRef)(null);
      WG(uI);
      const yI = () => {
        fI(null)
      };
      return (0, Ga.jsxs)("div", {
        ref: uI,
        tabIndex: -1,
        className: GX()("Baf2IslandForm", LI),
        ...CG(yI),
        children: [(0, Ga.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: eI
        }), (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ga.jsx)(XI, {
            disabled: !KI,
            onClick: () => {
              KI && fI(SI())
            },
            children: aI
          }), (0, Ga.jsx)(KK.f, {
            onClick: yI,
            children: GI(`${ku}islandsCancel`)
          })]
        })]
      })
    }

    function Sy(II) {
      return "hidden" !== II
    }

    function fy(II) {
      var LI, eI;
      let {
        card: XI,
        keepOwn: aI,
        blocked: KI,
        maxIslands: SI,
        serverNowMs: fI,
        nowMs: GI,
        actions: uI,
        full: yI,
        waits: TI,
        answered: HI,
        mode: vI,
        setMode: cI,
        pending: JI,
        onSent: BI,
        switchTo: hI,
        leave: pI,
        coopOn: zI,
        openSocial: dI,
        t: CI
      } = II;
      const wI = hK(),
        mI = XI.baf2IslandActive,
        UI = mI ? null : function(II, LI) {
          if (II <= 0) return null;
          const eI = LI - II;
          if (eI < ea) return [`${Pf}islandsPlayedJustNow`];
          if (eI < bf) return [`${Pf}islandsPlayedMinutes`, {
            minutes: String(Math.floor(eI / ea))
          }];
          if (eI < kf) return [`${Pf}islandsPlayedHours`, {
            hours: String(Math.floor(eI / bf))
          }];
          const AI = Math.floor(eI / kf);
          return 1 === AI ? [`${Pf}islandsPlayedDay`] : [`${Pf}islandsPlayedDays`, {
            days: String(AI)
          }]
        }(XI.baf2IslandLastPlayedMs, fI),
        sI = void 0 === (WI = XI.baf2IslandItems) ? null : 0 === WI ? [`${Pf}islandsItemsNone`] : 1 === WI ? [`${Pf}islandsItemsOne`] : [`${Pf}islandsItems`, {
          count: String(WI)
        }];
      var WI;
      const FI = function(II) {
          return II ? 1 === II ? [`${Pf}islandsWaitingOne`] : [`${Pf}islandsWaiting`, {
            count: String(II)
          }] : null
        }(XI.baf2IslandWaiting),
        lI = XI.baf2IslandUnreadable,
        nI = XI.baf2IslandCoop,
        DI = JG(XI, uI, aI, yI, zI, KI),
        OI = (0, AI.useRef)(null);
      mG(null !== vI, OI);
      const MI = () => {
          var II;
          cI(null), null === (II = OI.current) || void 0 === II || II.focus()
        },
        NI = (II, LI) => {
          MI(), null !== II && BI(II, LI)
        },
        ZI = (II, LI) => CI(`${ku}${II}`, {
          time: Sa(CI, LI)
        });
      return (0, Ga.jsxs)("li", {
        ref: OI,
        tabIndex: -1,
        className: GX()("Baf2IslandCard", {
          Active: mI,
          Pending: JI,
          Shared: void 0 !== nI
        }),
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Ga.jsx)("strong", {
            className: "Baf2IslandName",
            children: XI.baf2IslandName
          }), mI && (0, Ga.jsx)("span", {
            className: "Baf2IslandBadge",
            children: CI(`${ku}islandsOnThis`)
          }), nI && (0, Ga.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: CI(`${ku}islandsShared`)
          })]
        }), "member" === (null === nI || void 0 === nI ? void 0 : nI.baf2CoopRole) && (0, Ga.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: TG(CI, `${ku}islandsSharedBy`, {
            owner: nI.baf2CoopOwner
          })
        }), void 0 !== lI && (0, Ga.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: CI("newer" === lI ? `${ku}islandsUnreadable` : `${ku}islandsDamaged`)
        }), "corrupt" === lI && yI && (0, Ga.jsx)("p", {
          className: "Baf2IslandStats",
          children: CI(`${ku}islandsDamagedFull`)
        }), void 0 === lI && (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)(lG, {
            tier: XI.baf2IslandTier,
            t: CI
          }), (0, Ga.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Ga.jsx)("span", {
              children: 1 === XI.baf2IslandQuestsDone ? CI(`${ku}islandsQuestsDoneOne`) : CI(`${ku}islandsQuestsDone`, {
                count: String(XI.baf2IslandQuestsDone)
              })
            }), (0, Ga.jsx)("span", {
              children: 1 === XI.baf2IslandMachines ? CI(`${ku}islandsMachinesOne`) : CI(`${ku}islandsMachines`, {
                count: String(XI.baf2IslandMachines)
              })
            }), sI && (0, Ga.jsx)("span", {
              children: CI(sI[0], sI[1])
            }), FI && (0, Ga.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: CI(FI[0], FI[1])
            }), UI && (0, Ga.jsx)("span", {
              children: CI(UI[0], UI[1])
            })]
          })]
        }), nI && void 0 === nI.baf2CoopState && "people" !== vI && (0, Ga.jsx)(ey, {
          members: nI.baf2CoopMembers,
          t: CI
        }), null === vI && (0, Ga.jsx)(Ay, {
          card: XI,
          answered: HI,
          nowMs: GI,
          t: CI
        }), DI.note && (0, Ga.jsx)(nG, {
          note: DI.note,
          className: GX()({
            Unreachable: void 0 !== (null === nI || void 0 === nI ? void 0 : nI.baf2CoopState)
          }),
          t: CI
        }), "rename" === vI && (0, Ga.jsx)(Iy, {
          card: XI,
          canRename: "enabled" === DI.rename,
          done: NI,
          t: CI
        }), "delete" === vI && (0, Ga.jsx)(Ly, {
          card: XI,
          canDelete: "enabled" === DI.delete,
          done: II => {
            NI(II, nI ? "delete" : void 0)
          },
          t: CI
        }), "people" === vI && (0, Ga.jsx)(Xy, {
          card: XI,
          view: DI,
          blocked: KI,
          maxIslands: SI,
          answered: HI,
          nowMs: GI,
          done: MI,
          openSocial: dI,
          t: CI
        }), "leave" === vI && (0, Ga.jsx)(Ky, {
          className: "Leave",
          text: TG(CI, `${ku}islandsLeaveConfirm`, {
            island: XI.baf2IslandName,
            owner: null !== (LI = null === (eI = XI.baf2IslandCoop) || void 0 === eI ? void 0 : eI.baf2CoopOwner) && void 0 !== LI ? LI : ""
          }),
          ConfirmButton: KK.N,
          confirmLabel: CI(`${ku}islandsLeaveYes`),
          canConfirm: "enabled" === DI.leave,
          send: () => ou(wI, XI),
          done: II => {
            NI(II, "leave"), null !== II && mI && pI()
          },
          t: CI
        }), "unshare" === vI && (0, Ga.jsx)(Ky, {
          className: "Unshare",
          text: TG(CI, `${ku}islandsStopSharingConfirm`, {
            island: XI.baf2IslandName
          }),
          ConfirmButton: KK.n,
          confirmLabel: CI(`${ku}islandsStopSharing`),
          canConfirm: "enabled" === DI.unshare,
          send: () => wI.sendIslandEdit(eL, {
            baf2CoopAction: "unshare",
            baf2IslandId: XI.baf2IslandId
          }),
          done: II => {
            NI(II), null !== II && pI()
          },
          t: CI
        }), null === vI && !JI && (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": XI.baf2IslandName,
          children: [Sy(DI.switch) && (0, Ga.jsx)(KK.n, {
            disabled: "enabled" !== DI.switch,
            onClick: hI,
            children: "tryAgain" === DI.switchLabel ? CI(`${ku}islandsTryAgain`) : TI.switch > 0 ? ZI("islandsSwitchIn", TI.switch) : CI(`${ku}islandsSwitch`)
          }), Sy(DI.rename) && (0, Ga.jsx)(KK.f, {
            disabled: "enabled" !== DI.rename,
            onClick: () => {
              cI("rename")
            },
            children: CI(`${ku}islandsRename`)
          }), Sy(DI.people) && (0, Ga.jsx)(KK.f, {
            disabled: "enabled" !== DI.people,
            onClick: () => {
              cI("people")
            },
            children: CI("players" === DI.peopleLabel ? `${ku}islandsPlayersButton` : `${ku}islandsInviteButton`)
          }), Sy(DI.unshare) && (0, Ga.jsx)(KK.f, {
            disabled: "enabled" !== DI.unshare,
            onClick: () => {
              cI("unshare")
            },
            children: CI(`${ku}islandsStopSharing`)
          }), Sy(DI.dismiss) && (0, Ga.jsx)(KK.f, {
            disabled: "enabled" !== DI.dismiss,
            onClick: () => {
              BI(ou(wI, XI), "dismiss"), mI && pI()
            },
            children: CI(`${ku}islandsDismiss`)
          }), Sy(DI.leave) && (0, Ga.jsx)(KK.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== DI.leave,
            onClick: () => {
              cI("leave")
            },
            children: mI && TI.switch > 0 ? ZI("islandsLeaveIn", TI.switch) : CI(`${ku}islandsLeave`)
          }), Sy(DI.delete) && (0, Ga.jsx)(KK.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== DI.delete,
            onClick: () => {
              cI("delete")
            },
            children: TI.change > 0 && DI.deleteWaits ? ZI("islandsDeleteIn", TI.change) : CI(`${ku}islandsDelete`)
          })]
        })]
      })
    }
    const Gy = "buildAFactory2Game:";

    function uy(II) {
      let {
        invite: LI,
        actions: eI,
        full: XI,
        maxIslands: aI,
        waitSeconds: KI,
        focus: SI,
        focused: fI,
        join: GI,
        decline: uI,
        t: yI
      } = II;
      const [TI, HI] = (0, AI.useState)(!1), vI = (0, AI.useRef)(null);
      mG(TI, vI), (0, AI.useEffect)((() => {
        var II;
        SI && (HI(!0), null === (II = vI.current) || void 0 === II || II.focus(), fI())
      }), [SI, fI]);
      const cI = function(II, LI, eI, AI, XI) {
          return eI ? {
            join: !1,
            note: {
              key: `${Pf}islandsJoinTooMany`,
              params: {
                max: String(AI)
              }
            }
          } : II.baf2InvitePlayers >= XI ? {
            join: !1,
            note: {
              key: `${Pf}islandsJoinFull`
            }
          } : {
            join: LI.switch,
            note: null
          }
        }(LI, eI, XI, aI, 10),
        JI = LI.baf2InviteIsland,
        BI = LI.baf2InvitePlayers,
        hI = () => {
          var II;
          HI(!1), null === (II = vI.current) || void 0 === II || II.focus()
        },
        pI = KI > 0 && null === cI.note ? yI(`${Gy}islandsJoinIn`, {
          time: Sa(yI, KI)
        }) : yI(`${Gy}islandsJoin`);
      return (0, Ga.jsxs)("li", {
        ref: vI,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...TI ? CG(hI) : {},
        children: [(0, Ga.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Ga.jsx)("strong", {
            className: "Baf2IslandName",
            children: JI
          })
        }), (0, Ga.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: TG(yI, `${Gy}islandsInvitedBy`, {
            owner: LI.baf2InviteOwner
          })
        }), (0, Ga.jsx)(lG, {
          tier: LI.baf2InviteTier,
          t: yI
        }), (0, Ga.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Ga.jsx)("span", {
            children: 1 === BI ? yI(`${Gy}islandsPlayersCountOne`) : yI(`${Gy}islandsPlayersCount`, {
              count: String(BI)
            })
          })
        }), cI.note && (0, Ga.jsx)(nG, {
          note: cI.note,
          t: yI
        }), TI && (0, Ga.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: TG(yI, `${Gy}islandsJoinConfirm`, {
            island: JI
          })
        }), !TI && (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": JI,
          children: [(0, Ga.jsx)(KK.n, {
            disabled: !cI.join,
            onClick: () => {
              var II;
              HI(!0), null === (II = vI.current) || void 0 === II || II.focus()
            },
            children: pI
          }), (0, Ga.jsx)(KK.f, {
            onClick: uI,
            children: yI(`${Gy}islandsDecline`)
          })]
        }), TI && (0, Ga.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ga.jsx)(KK.n, {
            disabled: !cI.join,
            onClick: GI,
            children: yI(`${Gy}islandsJoinYes`)
          }), (0, Ga.jsx)(KK.f, {
            onClick: hI,
            children: yI(`${Gy}islandsCancel`)
          })]
        })]
      })
    }

    function yy(II) {
      let {
        invites: LI,
        actions: eI,
        full: AI,
        maxIslands: XI,
        waitSeconds: aI,
        focus: KI,
        focused: SI,
        leave: fI,
        declined: GI,
        t: uI
      } = II;
      const yI = hK();
      return (0, Ga.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Ga.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: uI(`${Gy}islandsInvitesTitle`)
        }), (0, Ga.jsx)("ul", {
          className: "Baf2IslandCards",
          children: LI.map((II => {
            const LI = II.baf2InviteId;
            return (0, Ga.jsx)(uy, {
              invite: II,
              actions: eI,
              full: AI,
              maxIslands: XI,
              waitSeconds: aI,
              focus: KI === LI,
              focused: SI,
              join: () => {
                yI.send(eL, {
                  baf2CoopAction: "accept",
                  baf2InviteId: LI
                }), fI()
              },
              decline: () => {
                yI.send(eL, {
                  baf2CoopAction: "decline",
                  baf2InviteId: LI
                }), GI(LI)
              },
              t: uI
            }, LI)
          }))
        })]
      })
    }
    const Ty = "buildAFactory2Game:";

    function Hy(II) {
      let {
        cards: LI,
        activeName: eI,
        canStart: XI,
        waitSeconds: aI,
        leave: KI,
        t: SI
      } = II;
      const fI = hK(),
        [GI, uI] = (0, AI.useState)(!1),
        [yI, TI] = (0, AI.useState)(""),
        HI = (0, AI.useRef)(null);
      mG(GI, HI), (0, AI.useEffect)((() => {
        var II;
        GI && (null === (II = HI.current) || void 0 === II || II.focus())
      }), [GI]);
      const vI = eG(LI),
        cI = IG(yI),
        JI = LG(cI),
        BI = () => {
          XI && !JI && (fI.send(LL, {
            baf2IslandsAction: "new",
            baf2IslandName: cI === vI ? "" : cI
          }), KI())
        },
        hI = () => {
          var II;
          uI(!1), null === (II = HI.current) || void 0 === II || II.focus()
        };
      return (0, Ga.jsxs)("li", {
        ref: HI,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...GI ? CG(hI) : {},
        children: [(0, Ga.jsx)("strong", {
          className: "Baf2IslandName",
          children: SI(`${Ty}islandsNewTitle`)
        }), !GI && (0, Ga.jsx)("p", {
          className: "Baf2IslandStats",
          children: SI(`${Ty}islandsNewNote`)
        }), GI && (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: TG(SI, `${Ty}islandsNewConfirm`, {
              name: eI
            })
          }), (0, Ga.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [SI(`${Ty}islandsNewNameLabel`), (0, Ga.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: yI,
              placeholder: vI,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: wG,
              onChange: II => {
                TI(II.target.value)
              },
              ...dG(BI, hI)
            })]
          }), JI && (0, Ga.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: SI(`${Ty}islandsNameReserved`)
          })]
        }), (0, Ga.jsxs)("div", {
          className: GX()("Baf2IslandButtons", {
            Stacked: GI
          }),
          children: [(0, Ga.jsx)(KK.n, {
            disabled: !XI || GI && JI,
            onClick: () => {
              if (!GI) return TI(vI), void uI(!0);
              BI()
            },
            children: aI > 0 ? SI(`${Ty}islandsNewIn`, {
              time: Sa(SI, aI)
            }) : SI(GI ? `${Ty}islandsNewConfirmButton` : `${Ty}islandsNew`)
          }), GI && (0, Ga.jsx)(KK.f, {
            onClick: hI,
            children: SI(`${Ty}islandsCancel`)
          })]
        })]
      })
    }

    function vy(II) {
      var LI, eI;
      let {
        message: XI,
        arrivedAtMs: aI,
        close: KI,
        leave: SI,
        openSocial: fI
      } = II;
      const GI = hK(),
        {
          t: uI
        } = (0, HX.C)(),
        yI = FG(1e3),
        [TI, HI] = (0, AI.useState)(null),
        [vI, cI] = (0, AI.useState)(new Map),
        [JI, BI] = (0, AI.useState)(new Set),
        hI = XI.baf2IslandCards,
        pI = function(II, LI, eI, AI) {
          return (null !== II && void 0 !== II ? II : []).filter((II => LI + II.baf2InviteLeftMs > eI && !AI.has(II.baf2InviteId)))
        }(XI.baf2IslandsInvites, aI, yI, JI),
        zI = pI.map((II => II.baf2InviteId)).join(" "),
        dI = (0, AI.useRef)(null),
        CI = UG(dI);
      sG(), (0, AI.useEffect)((() => {
        var II, LI;
        null !== (II = dI.current) && void 0 !== II && II.contains(document.activeElement) || (null === (LI = dI.current) || void 0 === LI || LI.focus())
      }), [XI, zI]), (0, AI.useEffect)((() => {
        cI((II => function(II, LI, eI, AI) {
          const XI = new Map;
          for (const aI of LI) {
            const LI = II.get(aI.baf2IslandId);
            LI && (void 0 !== LI.untilGone || AI < LI.answer) && GG(LI, aI, eI) && XI.set(aI.baf2IslandId, LI)
          }
          return XI.size === II.size ? II : XI
        }(II, XI.baf2IslandCards, Date.now(), XI.baf2IslandsAnswered)))
      }), [XI]);
      const wI = of(aI, XI.baf2IslandsWaitMs, yI),
        mI = XI.baf2IslandsBlocked,
        UI = KG(mI, wI),
        sI = function(II, LI) {
          const eI = KG(II, 0);
          return {
            switch: eI.switch ? LI : 0,
            change: eI.change ? LI : 0
          }
        }(mI, wI),
        WI = hI.length >= XI.baf2IslandsMax,
        FI = hI.length > 0,
        lI = function(II, LI, eI) {
          return II + Math.max(0, eI - LI)
        }(XI.baf2IslandsNowMs, aI, yI),
        nI = null !== (LI = null === (eI = hI.find((II => II.baf2IslandActive))) || void 0 === eI ? void 0 : eI.baf2IslandName) && void 0 !== LI ? LI : "",
        DI = function(II) {
          const LI = II.filter(cG).length;
          return LI <= 1 && LI < II.length
        }(hI),
        OI = !0 === XI.baf2IslandsCoop,
        MI = function(II, LI) {
          const eI = II.find((II => II.baf2IslandActive)),
            AI = null === eI || void 0 === eI ? void 0 : eI.baf2IslandCoop;
          return eI && "member" === (null === AI || void 0 === AI ? void 0 : AI.baf2CoopRole) ? {
            key: `${Pf}islandsKeepOwnMember`,
            names: {
              owner: AI.baf2CoopOwner,
              island: eI.baf2IslandName
            }
          } : {
            key: LI ? `${Pf}islandsKeepOwn` : `${Pf}islandsKeepOwnSolo`
          }
        }(hI, OI),
        [NI, ZI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        void 0 !== XI.baf2IslandsFocusInvite && ZI(XI.baf2IslandsFocusInvite)
      }), [XI]);
      const jI = (0, AI.useCallback)((() => {
          ZI(null)
        }), []),
        QI = TI ? hI.find((II => II.baf2IslandId === TI.id)) : void 0,
        iI = TI && QI && "hidden" !== JG(QI, UI, DI, WI, OI, mI)[TI.mode] ? TI : null;
      return (0, Ga.jsx)(aK.b, {
        close: KI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ga.jsxs)("section", {
          ref: dI,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: CI ? {
            marginTop: `${CI.marginTop}px`,
            maxHeight: `${CI.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: uI(`${Ty}islandsTitle`)
              }), FI && (0, Ga.jsx)("p", {
                children: uI(`${Ty}islandsSubtitle`, {
                  count: String(hI.length),
                  max: String(XI.baf2IslandsMax)
                })
              })]
            }), (0, Ga.jsx)(KK.i, {
              ariaLabel: uI(`${Ty}islandsClose`),
              onClick: KI
            })]
          }), (0, Ga.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== mI && (0, Ga.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: TG(uI, AG(mI, XG(hI)), {
                island: nI
              })
            }), FI && pI.length > 0 && (0, Ga.jsx)(yy, {
              invites: pI,
              actions: UI,
              full: WI,
              maxIslands: XI.baf2IslandsMax,
              waitSeconds: sI.switch,
              focus: NI,
              focused: jI,
              leave: SI,
              declined: II => {
                BI((LI => new Set(LI).add(II)))
              },
              t: uI
            }), FI && (0, Ga.jsxs)(Ga.Fragment, {
              children: [WI && (0, Ga.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: uI(`${Ty}islandsFull`, {
                  max: String(XI.baf2IslandsMax)
                })
              }), (0, Ga.jsx)("p", {
                className: "Baf2IslandsNote",
                children: TG(uI, MI.key, MI.names)
              }), (0, Ga.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [hI.map((II => {
                  const LI = II.baf2IslandId;
                  return (0, Ga.jsx)(fy, {
                    card: II,
                    keepOwn: DI,
                    coopOn: OI,
                    openSocial: fI,
                    blocked: mI,
                    maxIslands: XI.baf2IslandsMax,
                    serverNowMs: lI,
                    nowMs: yI,
                    actions: UI,
                    full: WI,
                    waits: sI,
                    answered: XI.baf2IslandsAnswered,
                    mode: (null === iI || void 0 === iI ? void 0 : iI.id) === LI ? iI.mode : null,
                    setMode: II => {
                      HI(null === II ? null : {
                        id: LI,
                        mode: II
                      })
                    },
                    pending: GG(vI.get(LI), II, yI),
                    onSent: (eI, AI) => {
                      cI((XI => {
                        const aI = {
                          atMs: Date.now(),
                          from: II.baf2IslandName,
                          answer: eI
                        };
                        return new Map(XI).set(LI, AI ? {
                          ...aI,
                          untilGone: AI
                        } : aI)
                      }))
                    },
                    leave: SI,
                    switchTo: () => {
                      GI.send(LL, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: LI
                      }), SI()
                    },
                    t: uI
                  }, LI)
                })), !WI && (0, Ga.jsx)(Hy, {
                  cards: hI,
                  activeName: nI,
                  canStart: UI.change,
                  waitSeconds: sI.change,
                  leave: SI,
                  t: uI
                })]
              })]
            })]
          })]
        })
      })
    }
    var cy = eI(4953);
    const Jy = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        LA: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      By = Object.keys(Jy),
      hy = new Set([...Object.keys(QL), ...[...wL.Press.recipes, ...wL["Wire Mill"].recipes].map((II => II.output))]),
      py = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      zy = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      dy = / Bar$|Alloy$/,
      Cy = /Porkchop|Beef|Mutton|Venison|Steak/,
      wy = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const my = (0, AI.memo)((function(II) {
      let {
        item: LI,
        name: eI,
        amount: AI,
        selected: XI,
        small: aI,
        onPick: KI
      } = II;
      return (0, Ga.jsxs)("button", {
        type: "button",
        className: GX()("Baf2TermTile", {
          On: XI,
          Small: aI
        }),
        "aria-label": `${eI}: ${AI}`,
        "aria-pressed": XI,
        onClick: () => {
          KI(LI)
        },
        children: [(0, Ga.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2TermCount",
          children: aa(AI, 1e4)
        }), !aI && (0, Ga.jsx)("span", {
          className: "Baf2TermName",
          children: eI
        })]
      })
    }));

    function Uy(II) {
      let {
        store: LI,
        close: eI,
        send: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), {
        isTouchScreen: KI
      } = (0, XX.n)(["isTouchScreen"]);
      ! function(II) {
        const [LI, eI] = (0, AI.useState)(II.version);
        (0, AI.useEffect)((() => (eI(II.version), II.subscribe((() => {
          eI(II.version)
        })))), [II])
      }(LI);
      const [SI, fI] = (0, AI.useState)("all"), [GI, uI] = (0, AI.useState)(!1), [yI, TI] = (0, AI.useState)(""), [HI, vI] = (0, AI.useState)(""), [cI, JI] = (0, AI.useState)(null), [BI, hI] = (0, AI.useState)(!1), [pI, zI, dI] = function() {
        const II = (0, AI.useRef)(null),
          [LI, eI] = (0, AI.useState)(!1),
          XI = () => {
            const LI = II.current;
            eI(null !== LI && LI.scrollLeft + LI.clientWidth < LI.scrollWidth - 1)
          };
        return (0, AI.useEffect)(XI), (0, AI.useEffect)((() => {
          const LI = II.current;
          if (!LI) return;
          const eI = new ResizeObserver(XI);
          return eI.observe(LI), () => {
            eI.disconnect()
          }
        }), []), [II, LI, XI]
      }(), CI = (0, AI.useMemo)((() => new Map), [aI]), wI = II => {
        let LI = CI.get(II);
        return void 0 === LI && (LI = function(II, LI) {
          const eI = /^(.+) \((.+)\)$/.exec(II);
          return eI ? LI(eI[2], eI[1]) : II
        }((0, xX.h)(aI, II), ((II, LI) => aI("buildAFactory2Game:terminalTileKind", {
          kind: II,
          base: LI
        }))), CI.set(II, LI)), LI
      }, mI = LI.isReadOnly(), UI = BI && !mI, sI = LI.recent(), WI = LI.items(), FI = HI.trim().toLowerCase(), lI = UI ? LI.heldItems(cI) : ("recent" === SI ? sI : WI).filter((II => {
        const LI = wI(II);
        return ("all" === SI || "recent" === SI || function(II) {
          return kX(II) ? "farm" : py.test(II) ? "nuclear" : dy.test(II) ? "bars" : Cy.test(II) ? "farm" : zy.test(II) ? "LA" : hy.has(II) ? "parts" : wy.test(II) ? "farm" : "other"
        }(II) === SI) && ("" === FI || LI.toLowerCase().includes(FI)) && ("" === yI || LI.toUpperCase().startsWith(yI))
      })), nI = new Set(WI.map((II => wI(II).charAt(0).toUpperCase()))), DI = II => UI ? LI.heldAmount(II) : LI.amount(II), OI = !UI && "recent" !== SI && sI.length > 0, MI = function(II, LI) {
        return null !== II && LI.includes(II) ? II : null
      }(cI, OI ? [...lI, ...sI] : lI), NI = null === MI ? 0 : LI.amount(MI), ZI = null === MI ? 0 : DI(MI), jI = (0, AI.useCallback)((II => {
        JI((LI => LI === II ? null : II))
      }), []), QI = II => ZI > 0 || UI && null === MI && "fill" === II && lI.length > 0, iI = UI ? [
        ["one", aI("buildAFactory2Game:terminalStoreOne")],
        ["stack", aI("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", aI(null === MI ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", aI("buildAFactory2Game:terminalTakeOne")],
        ["stack", aI("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", aI("buildAFactory2Game:terminalFill")]
      ], VI = UI ? aI("buildAFactory2Game:terminalStoreEmpty") : "" !== yI ? aI("buildAFactory2Game:terminalEmptyLetter", {
        letter: yI
      }) : "" !== FI ? aI("buildAFactory2Game:terminalEmptySearch", {
        query: HI
      }) : aI("buildAFactory2Game:terminalEmpty");
      return (0, Ga.jsx)(aK.b, {
        close: eI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              children: [(0, Ga.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: aI(LI.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Ga.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Ga.jsx)("span", {
                  className: GX()({
                    Off: UI
                  }),
                  children: aI("buildAFactory2Game:terminalSubtitle", {
                    count: String(LI.siloCount())
                  })
                }), !mI && (0, Ga.jsx)("span", {
                  className: GX()({
                    Off: !UI
                  }),
                  children: aI("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !mI && (0, Ga.jsx)(cy.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: aI("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: aI("buildAFactory2Game:terminalModeStore")
              }],
              value: UI ? "store" : "take",
              onChange: II => {
                hI("store" === II), JI(null)
              },
              ariaLabel: aI("buildAFactory2Game:terminalModes")
            }), (0, Ga.jsx)(KK.i, {
              onClick: eI
            })]
          }), (0, Ga.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Ga.jsxs)("div", {
              className: GX()("Baf2TermTools", {
                Hidden: UI
              }),
              children: [(0, Ga.jsx)("div", {
                ref: pI,
                className: GX()("Baf2TermChips", {
                  MoreRight: zI
                }),
                onScroll: dI,
                children: GI ? (0, Ga.jsxs)(Ga.Fragment, {
                  children: [(0, Ga.jsx)("button", {
                    type: "button",
                    "aria-label": aI("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      uI(!1), TI("")
                    },
                    children: "\u2190"
                  }), [...nI].sort().map((II => (0, Ga.jsx)("button", {
                    type: "button",
                    className: GX()({
                      On: yI === II
                    }),
                    onClick: () => {
                      TI(yI === II ? "" : II)
                    },
                    children: II
                  }, II)))]
                }) : (0, Ga.jsxs)(Ga.Fragment, {
                  children: [(0, Ga.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      uI(!0)
                    },
                    children: aI("buildAFactory2Game:terminalLetters")
                  }), By.map((II => (0, Ga.jsx)("button", {
                    type: "button",
                    className: GX()({
                      On: SI === II
                    }),
                    onClick: () => {
                      fI(II)
                    },
                    children: aI(Jy[II])
                  }, II)))]
                })
              }), !KI && (0, Ga.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: HI,
                placeholder: aI("buildAFactory2Game:terminalSearch"),
                "aria-label": aI("buildAFactory2Game:terminalSearch"),
                onChange: II => {
                  vI(II.target.value)
                },
                onKeyDown: II => {
                  II.stopPropagation()
                }
              }), (0, Ga.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": aI("buildAFactory2Game:terminalResort"),
                title: aI("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  LI.resort()
                },
                children: "\u21c5"
              })]
            }), OI && (0, Ga.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Ga.jsx)("span", {
                children: aI(Jy.recent)
              }), sI.map((II => (0, Ga.jsx)(my, {
                item: II,
                name: wI(II),
                amount: LI.amount(II),
                selected: MI === II,
                small: !0,
                onPick: jI
              }, II)))]
            }), (0, Ga.jsx)("div", {
              className: "Baf2TermTiles",
              children: lI.length > 0 ? lI.map((II => (0, Ga.jsx)(my, {
                item: II,
                name: wI(II),
                amount: DI(II),
                selected: MI === II,
                onPick: jI
              }, II))) : (0, Ga.jsx)("p", {
                className: "Baf2TermEmpty",
                children: VI
              })
            }), (0, Ga.jsxs)("div", {
              className: GX()("Baf2TermActions", {
                Hidden: UI && 0 === lI.length
              }),
              children: [(0, Ga.jsx)("span", {
                className: "Baf2TermPicked",
                children: mI ? (0, Ga.jsxs)(Ga.Fragment, {
                  children: [null !== MI && NI > 0 ? wI(MI) : aI("buildAFactory2Game:terminalVisiting"), (0, Ga.jsx)("small", {
                    children: aI("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== MI ? (0, Ga.jsxs)(Ga.Fragment, {
                  children: [wI(MI), (0, Ga.jsx)("small", {
                    children: aI("buildAFactory2Game:terminalStored", {
                      amount: NI.toLocaleString()
                    })
                  })]
                }) : aI(UI ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !mI && iI.map((II => {
                let [eI, AI] = II;
                const aI = "fill" === eI ? KK.k : KK.f;
                return (0, Ga.jsx)(aI, {
                  className: "Baf2TermTake",
                  disabled: !QI(eI),
                  onClick: () => {
                    (II => {
                      QI(II) && XI(null === MI ? LI.putAll() : UI ? LI.put(II, MI) : LI.take(II, MI))
                    })(eI)
                  },
                  children: AI
                }, eI)
              }))]
            })]
          })]
        })
      })
    }

    function sy(II) {
      let {
        kind: LI,
        icon: eI,
        label: AI,
        number: XI,
        preview: aI,
        note: KI,
        tone: SI = null,
        share: fI,
        onExplain: GI
      } = II;
      return (0, Ga.jsxs)("button", {
        type: "button",
        className: GX()("NxLane", LI, {
          Warn: "warn" === SI,
          Danger: "danger" === SI
        }),
        onClick: GI,
        children: [(0, Ga.jsxs)("span", {
          className: "NxLaneHead",
          children: [eI, (0, Ga.jsx)("span", {
            className: "NxLaneLabel",
            children: AI
          })]
        }), (0, Ga.jsxs)("span", {
          className: "NxLaneNum",
          children: [XI, aI && (0, Ga.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", aI]
          })]
        }), (0, Ga.jsx)("span", {
          className: "NxLaneNote",
          children: KI
        }), void 0 !== fI && (0, Ga.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, fI)) + "%"
          }
        })]
      })
    }

    function Wy(II) {
      let {
        kind: LI,
        step: eI,
        short: AI,
        planned: XI
      } = II;
      return (0, Ga.jsx)("i", {
        className: GX()("NxPipe", LI, `Step${eI}`, {
          Short: AI,
          Planned: XI
        }),
        "aria-hidden": "true"
      })
    }

    function Fy(II) {
      let {
        max: LI,
        bands: eI,
        ticks: AI,
        now: XI,
        settle: aI,
        settleTone: KI,
        onExplain: SI
      } = II;
      const fI = II => Math.max(0, Math.min(LI, II)) / LI * 100 + "%";
      let GI = 0;
      return (0, Ga.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: SI,
        children: [(0, Ga.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [eI.map((II => {
            const LI = {
              bottom: fI(GI),
              height: `calc(${fI(II.upTo)} - ${fI(GI)})`
            };
            return GI = II.upTo, (0, Ga.jsx)("i", {
              className: GX()("NxGaugeBand", II.kind),
              style: LI
            }, II.kind)
          })), null !== XI && (0, Ga.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: fI(XI)
            }
          }), void 0 !== aI && null !== aI && (0, Ga.jsx)("i", {
            className: GX()("NxGaugeSettle", {
              Bad: "bad" === KI
            }),
            style: {
              bottom: fI(aI)
            }
          })]
        }), (0, Ga.jsx)("span", {
          className: "NxGaugeTicks",
          children: AI.map((II => (0, Ga.jsx)("small", {
            style: {
              bottom: fI(II)
            },
            children: II
          }, II)))
        })]
      })
    }

    function ly(II) {
      const [LI, eI] = (0, AI.useState)(null), [XI, aI] = (0, AI.useState)((() => {
        try {
          return null === window.localStorage.getItem(II)
        } catch {
          return !1
        }
      })), KI = (0, AI.useRef)(null);
      (0, AI.useEffect)((() => () => {
        null !== KI.current && clearTimeout(KI.current)
      }), []);
      const SI = (0, AI.useCallback)((LI => {
          eI(LI), aI(!1);
          try {
            window.localStorage.setItem(II, "1")
          } catch {}
          null !== KI.current && clearTimeout(KI.current), KI.current = setTimeout((() => {
            KI.current = null, eI(null)
          }), 5e3)
        }), [II]),
        fI = (0, AI.useCallback)(((LI, eI) => {
          const AI = `${II}:${LI}`;
          try {
            if (null !== window.localStorage.getItem(AI)) return;
            window.localStorage.setItem(AI, "1")
          } catch {
            return
          }
          SI(eI)
        }), [SI, II]);
      return {
        explained: LI,
        hinting: XI,
        explain: SI,
        explainOnce: fI
      }
    }

    function ny(II) {
      let {
        text: LI,
        tone: eI,
        explained: AI
      } = II;
      return (0, Ga.jsxs)("p", {
        className: GX()("NxStatus", null === AI ? eI : "Explain"),
        "aria-live": "polite",
        children: [null !== AI && (0, Ga.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== AI && void 0 !== AI ? AI : LI]
      })
    }
    const Dy = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Oy(II, LI) {
      const eI = Number(II[LI]);
      return 1 === eI || 2 === eI || 3 === eI ? eI : 0
    }

    function My(II) {
      return !!Lf("reactor", II.baf2RxNeed) || void 0 !== II.baf2RxLayout && II.baf2RxNeed.some((II => {
        let [LI, eI] = II;
        return eI > 0 && Dy.includes(LI)
      }))
    }
    const Ny = "buildAFactory2Game:";

    function Zy(II) {
      let {
        status: LI,
        store: eI,
        busy: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)();
      return function(II) {
        return 0 !== (II.baf2RxFlags & ZI) && (!II.baf2RxFormed || void 0 !== II.baf2RxLayout)
      }(LI) ? (0, Ga.jsx)(KK.k, {
        disabled: !My(LI) || AI,
        onClick: () => {
          eI.tap("fill", (() => {
            eI.send("fill")
          }))
        },
        children: XI(void 0 !== LI.baf2RxLayout ? `${Ny}rxFillLayout` : `${Ny}rxFill`)
      }) : null
    }

    function jy(II) {
      let {
        status: LI,
        store: eI,
        readOnly: XI,
        bare: aI = !1
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), SI = LI.baf2RxLayout, [fI, GI, uI] = LI.baf2RxDims, yI = (0, AI.useMemo)((() => {
        if (void 0 === SI) return 0;
        const II = Uint8Array.from(SI, ((II, LI) => Oy(SI, LI)));
        return DS([fI - 2, GI - 2, uI - 2], II).max
      }), [SI, fI, GI, uI]);
      return void 0 === SI ? null : (0, Ga.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!aI && (0, Ga.jsx)("span", {
          className: "Baf2RxHint",
          children: KI(`${Ny}rxLayoutLine`, {
            amount: ff(yI)
          })
        }), !XI && (0, Ga.jsx)(KK.f, {
          onClick: () => {
            eI.send("layout", 0)
          },
          children: KI(`${Ny}rxLayoutHide`)
        })]
      })
    }
    const Qy = "buildAFactory2Game:",
      iy = {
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

    function Vy(II) {
      let {
        id: LI,
        title: eI,
        body: AI,
        bodyParams: XI,
        yes: aI,
        cancel: KI,
        confirm: SI
      } = II;
      const {
        t: fI
      } = (0, HX.C)();
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": LI,
        children: [(0, Ga.jsx)("h3", {
          id: LI,
          children: fI(eI)
        }), (0, Ga.jsx)("p", {
          children: fI(AI, XI)
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Ga.jsx)(KK.g, {
            onClick: KI,
            children: fI(`${Qy}rxCancel`)
          }), (0, Ga.jsx)(KK.N, {
            onClick: SI,
            children: fI(aI)
          })]
        })]
      })
    }

    function Ey(II) {
      const [LI, eI] = (0, AI.useState)((() => II.get()));
      return (0, AI.useEffect)((() => (eI(II.get()), II.subscribe((() => {
        eI(II.get())
      })))), [II]), LI
    }

    function xy(II) {
      let {
        kind: LI,
        cap: eI,
        busy: XI = !1,
        whyNot: aI = null,
        apart: KI
      } = II;
      const {
        t: SI
      } = (0, HX.C)(), [fI, GI] = (0, AI.useState)(!1), uI = null !== aI, yI = (0, AI.useRef)(null);
      if ((0, AI.useEffect)((() => {
          uI && GI(!1)
        }), [uI]), (0, AI.useLayoutEffect)((() => {
          var II;
          const LI = null === (II = yI.current) || void 0 === II ? void 0 : II.firstElementChild;
          uI ? null === LI || void 0 === LI || LI.setAttribute("aria-disabled", "true") : XI || null === LI || void 0 === LI || LI.removeAttribute("aria-disabled")
        })), !fI || uI) return (0, Ga.jsx)("span", {
        ref: yI,
        className: "Baf2RxApartWrap",
        children: (0, Ga.jsx)(KK.g, {
          disabled: XI,
          className: GX()({
            Baf2RxNotYet: uI
          }),
          onClick: () => {
            aI ? aI() : GI(!0)
          },
          children: SI(`${Qy}rxApart`)
        })
      });
      const TI = "battery" === LI,
        HI = void 0 === eI ? `${Qy}batApartConfirmBodyPlan` : `${Qy}batApartConfirmBody`;
      return (0, Ga.jsx)(Vy, {
        id: `baf2ApartTitle_${LI}`,
        title: TI ? `${Qy}batApartConfirmTitle` : `${Qy}rxApartConfirmTitle`,
        body: TI ? HI : `${Qy}rxApartConfirmBody`,
        bodyParams: void 0 === eI ? void 0 : {
          cap: eI
        },
        yes: `${Qy}rxApart`,
        cancel: () => {
          GI(!1)
        },
        confirm: () => {
          GI(!1), KI()
        }
      })
    }

    function Yy(II) {
      let {
        mood: LI,
        big: eI
      } = II;
      const AI = iy[LI],
        XI = [];
      return AI.rows.forEach(((II, LI) => {
        for (let eI = 0; eI < II.length; eI++) "." !== II[eI] && XI.push((0, Ga.jsx)("rect", {
          x: eI + 1,
          y: LI + 1,
          width: 1,
          height: 1,
          fill: "w" === II[eI] ? "#8fd3ff" : AI.colour
        }, `${eI},${LI}`))
      })), (0, Ga.jsxs)("svg", {
        className: GX()("Baf2RxFace", {
          Big: eI,
          Alarm: "alarm" === LI
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Ga.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Ga.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), XI]
      })
    }

    function ry(II) {
      return Xa(II, "+").replace("+", "")
    }

    function Ry(II) {
      let {
        kind: LI,
        dims: eI,
        cap: AI,
        disabled: XI,
        compact: aI,
        resize: KI
      } = II;
      const {
        t: SI
      } = (0, HX.C)(), {
        min: fI,
        max: GI
      } = Fe(LI), uI = Math.min(AI, GI), yI = [`${Qy}rxWide`, `${Qy}rxTall`, `${Qy}rxDeep`], TI = {
        w: String(eI[0]),
        h: String(eI[1]),
        d: String(eI[2]),
        blocks: String(Sf(LI, eI))
      };
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Ga.jsx)("div", {
          className: "Baf2RxSteppers",
          children: eI.map(((II, LI) => {
            const aI = AI => {
                const XI = [eI[0], eI[1], eI[2]];
                XI[LI] = II + AI, KI(XI)
              },
              TI = II >= uI;
            return (0, Ga.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Ga.jsx)("button", {
                type: "button",
                "aria-label": SI(`${Qy}rxSmaller`),
                disabled: XI || II <= fI,
                onClick: () => {
                  aI(-1)
                },
                children: "\u2212"
              }), (0, Ga.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [II, (0, Ga.jsx)("small", {
                  children: SI(yI[LI])
                })]
              }), (0, Ga.jsx)("button", {
                type: "button",
                "aria-label": SI(`${Qy}rxBigger`),
                disabled: XI || TI,
                onClick: () => {
                  aI(1)
                },
                children: TI && AI < GI ? "\ud83d\udd12" : "+"
              })]
            }, yI[LI])
          }))
        }), !aI && (0, Ga.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === LI ? SI(`${Qy}rxSizeLine`, {
            ...TI,
            water: String(Kf(eI))
          }) : SI(`${Qy}batSizeLine`, TI)
        })]
      })
    }

    function qy(II) {
      let {
        on: LI,
        label: eI,
        disabled: AI,
        locked: XI,
        pending: aI,
        toggle: KI
      } = II;
      return (0, Ga.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": LI,
        disabled: AI,
        "aria-disabled": XI || void 0,
        className: GX()("Baf2RxSwitch", {
          On: LI,
          Locked: XI,
          Pending: aI
        }),
        onClick: KI,
        children: [(0, Ga.jsx)("span", {
          className: "Baf2RxKnob"
        }), eI]
      })
    }
    const ty = "buildAFactory2Game:",
      gy = .95;

    function Py(II, LI) {
      return 0 !== (II.baf2RxFlags & LI)
    }

    function by(II) {
      return "cryo" === II ? aL.j : aL.l
    }

    function ky(II) {
      var LI, eI, AI, XI, aI, KI, SI, fI, GI;
      return II.baf2RxCryo ? {
        HT: "cryo",
        usePerS: null !== (XI = II.baf2RxCryoUse) && void 0 !== XI ? XI : 0,
        needPerS: null !== (aI = II.baf2RxCryoNeed) && void 0 !== aI ? aI : 0,
        inPerS: null !== (KI = II.baf2RxCryoIn) && void 0 !== KI ? KI : 0,
        stored: null !== (SI = II.baf2RxCryoStored) && void 0 !== SI ? SI : 0,
        makersShort: null !== (fI = II.baf2RxMixersShort) && void 0 !== fI ? fI : 0,
        waterBeside: null !== (GI = II.baf2RxWaterUse) && void 0 !== GI ? GI : 0,
        pct: II.baf2RxWater
      } : {
        HT: "water",
        usePerS: null !== (LI = II.baf2RxWaterUse) && void 0 !== LI ? LI : 0,
        needPerS: null !== (eI = II.baf2RxWaterNeed) && void 0 !== eI ? eI : 0,
        inPerS: II.baf2RxWaterIn,
        stored: II.baf2RxWaterStored,
        makersShort: null !== (AI = II.baf2RxCondensersShort) && void 0 !== AI ? AI : 0,
        waterBeside: 0,
        pct: II.baf2RxWater
      }
    }

    function oy(II) {
      const LI = "running" === II.baf2RxState || "idle" === II.baf2RxState;
      return II.baf2RxFormed && II.baf2RxTarget !== II.baf2RxThrottle && LI ? IT(II, II.baf2RxTarget) : null
    }

    function IT(II, LI) {
      const [eI, AI, XI, , , , aI, , KI] = II.baf2RxStats, SI = Py(II, MI), fI = ky(II), GI = fI.pct / 100, {
        gen: uI,
        out: yI,
        load: TI
      } = function(II, LI, eI, AI) {
        const XI = eI ? mS : 1,
          aI = Math.min(II.fuelHeat * XI * Math.max(0, Math.min(1, LI)), II.size * XI);
        return {
          gen: aI,
          out: aI,
          load: YS(aI, II.cooling, AI)
        }
      }({
        fuelHeat: eI,
        cooling: AI,
        size: XI
      }, LI / 100, SI, GI), HI = RS(aI || nS(...II.baf2RxDims)), vI = II.baf2RxHeat, cI = Math.abs(TI - vI), JI = function(II, LI, eI, AI) {
        let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aL.l;
        const aI = eI ? mS : 1,
          KI = Math.min(II.fuelHeat * aI * LI / 100, II.size * aI),
          SI = KI,
          fI = II.fuelHeat * aI,
          GI = II.cooling * xS(AI.pct / 100),
          uI = fI > 0 && GI < II.size * aI ? Math.floor(100 * GI / fI) : 100,
          yI = KI * XI - AI.inPerS;
        return {
          out: SI,
          hotAbove: uI >= 100 ? null : Math.max(0, uI),
          waterSecs: AI.pct >= 100 && yI > 1e-6 ? Math.max(0, AI.stored) / yI : null
        }
      }({
        fuelHeat: eI,
        cooling: AI,
        size: XI
      }, LI, SI, {
        pct: fI.pct,
        inPerS: fI.inPerS,
        stored: fI.stored
      }, by(fI.HT));
      return {
        pct: LI,
        out: yI,
        coolPerS: uI * by(fI.HT),
        pelletsPerMin: KI > 0 ? yI / KI * 60 : 0,
        settle: TI,
        settleS: cI > 2 ? HI * Math.log(cI / 2) : 0,
        overheatS: TI > 100 && vI < 100 ? HI * Math.log((TI - vI) / (TI - 100)) : null,
        hotAbove: JI.hotAbove,
        coolantSecs: JI.waterSecs
      }
    }

    function LT(II) {
      return II.baf2RxThrottle <= 0 && "running" !== II.baf2RxState ? 0 : IT(II, II.baf2RxTarget).pelletsPerMin / 60
    }

    function eT(II, LI) {
      if (II <= 0 || LI <= 0) return 0;
      const eI = II / LI;
      return eI < .25 ? 1 : eI < .5 ? 2 : eI < .8 ? 3 : 4
    }

    function AT(II, LI) {
      const eI = {};
      for (const [AI, XI] of Object.entries(LI.params)) eI[AI] = "time" === AI ? Sa(II, XI) : "amount" === AI ? ff(XI) : String(Math.round(XI));
      return II(LI.key, eI)
    }

    function XT(II, LI) {
      return {
        key: `${ty}${II}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: LI
      }
    }

    function aT(II) {
      var LI;
      const eI = Py(II, MI),
        AI = "running" === II.baf2RxState,
        XI = PS(II),
        aI = II.baf2RxHeat;
      var KI;
      if (AI && aI > CS) return {
        key: null !== (KI = XI.fix) && void 0 !== KI ? KI : `${ty}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const SI = AI ? IT(II, II.baf2RxTarget).coolantSecs : null,
        fI = "cryo" === ky(II).HT;
      if (null !== SI && SI >= 1 && SI <= 30) return XT(fI ? "rxWarnCryo" : "rxWarnWater", "bad");
      const GI = FS(nS(...II.baf2RxDims)).waste,
        uI = AI ? ef(II, GI, LT(II)).fullInS : null;
      if (null !== uI && uI <= 120 && II.baf2RxWaste >= .5 * GI) return XT("rxWarnWaste", "warn");
      if (null !== SI && SI >= 1) return XT(fI ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: SI
      });
      const yI = "noWater" === II.baf2RxState && aI > CS;
      if (II.baf2RxDamage >= 1 && !yI) return XT("rxDamagedHeals", "warn", {
        pct: II.baf2RxDamage
      });
      if (II.baf2RxCryoCut) return XT("rxFix_cryoCut", "warn");
      const TI = ky(II);
      if ("noWater" === II.baf2RxState && "cryo" === TI.HT) return XT("noWater" === II.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const HI = XI.fix === `${ty}rxFix_scramCool` || "idle" === II.baf2RxState && II.baf2RxTarget <= 0;
      if (HI && II.baf2RxFuel <= 0) return XT("rxFix_noFuel", "warn");
      if (HI && II.baf2RxWaterIn <= 0 && (null !== (LI = II.baf2RxCryoIn) && void 0 !== LI ? LI : 0) <= 0) return XT("rxFix_noWater", "warn");
      const vI = XI.fix === `${ty}rxFix_scramCool` ? kS(II) : null;
      if (null !== vI) return {
        key: vI.key,
        params: {
          amount: vI.amount
        },
        tone: "info"
      };
      if ("running" !== II.baf2RxState && "idle" !== II.baf2RxState && null !== XI.fix) return {
        key: XI.fix,
        params: {},
        tone: "scram" === II.baf2RxState ? "info" : yI ? "bad" : "warn"
      };
      var cI;
      if ("idle" === II.baf2RxState && II.baf2RxTarget <= 0) return {
        key: null !== (cI = XI.fix) && void 0 !== cI ? cI : `${ty}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const JI = II.baf2RxCryoStarved;
      if ("cryo" === TI.HT && JI && TI.needPerS > 0 && TI.usePerS < gy * TI.needPerS) return XT("noWater" === JI ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const BI = "cryo" === TI.HT,
        hI = TI.needPerS > 0 && TI.usePerS < gy * TI.needPerS;
      if (BI ? hI || TI.makersShort > 0 && TI.pct < 100 : TI.pct < 100) {
        const LI = BI && hI ? Math.floor(100 * TI.usePerS / TI.needPerS) : Math.min(100, TI.pct);
        if (TI.makersShort > 0) {
          return XT(`${BI?"rxCryoShortLine":"rxWaterShortLine"}${1===TI.makersShort?"One":""}${!BI&&II.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: LI,
            count: TI.makersShort
          })
        }
        return XT(BI ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: LI
        })
      }
      const pI = function(II) {
        const [LI, eI, AI] = II.baf2RxStats, XI = ky(II), aI = rS({
          fuelHeat: LI,
          cooling: eI,
          size: AI
        }, "cryo" === XI.HT ? aL.f : 1, !0);
        return Math.max(0, aI * by(XI.HT) - XI.inPerS)
      }(II);
      if (eI && pI > 0) return XT("cryo" === TI.HT ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(pI)
      });
      if (aI >= VS) return XT("rxHotLine", "warn");
      const zI = IT(II, II.baf2RxTarget);
      var dI;
      if (null !== zI.overheatS) return XT("rxWillOverheat", "bad", {
        pct: II.baf2RxTarget,
        time: zI.overheatS,
        safe: null !== (dI = zI.hotAbove) && void 0 !== dI ? dI : 100
      });
      if (Math.abs(zI.settle - aI) >= 3) return XT("rxSettling", "info", {
        pct: II.baf2RxTarget,
        heat: Math.round(zI.settle),
        time: zI.settleS
      });
      const CI = kS(II);
      if (null !== CI) return {
        key: CI.key,
        params: {
          amount: CI.amount
        },
        tone: "info"
      };
      const wI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== LI && ("running" !== LI || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === II.rods ? `${qS}rxLimitNoRods` : `${qS}rxLimit_${iS(II)}`
      }({
        rods: II.baf2RxStats[3],
        ...bS(II)
      }, II.baf2RxState, II.baf2RxOut >= gy * II.baf2RxMaxNow, !1);
      if (wI === `${ty}rxLimit_size`) {
        const [LI, , eI, AI] = II.baf2RxStats, XI = AI > 0 && LI > 0 ? Math.ceil(eI / (LI / AI) - 1e-9) : AI, aI = II.baf2RxDims.every((II => II >= Fe("reactor").max));
        if (XI < AI) return XT(aI ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: XI,
          have: AI
        });
        if (aI) return XT("rxLimit_sizeMax", "info")
      }
      return null !== wI ? {
        key: wI,
        params: {},
        tone: "info"
      } : XT("rxSteady", "ok", {
        pct: II.baf2RxTarget
      })
    }

    function KT(II) {
      var LI;
      if (II.melted) return XT("rxMeltedBody", "bad");
      if (-1 === II.bad) return XT("rxFix_noRoom", "warn");
      if (II.bad > 0) return XT(1 === II.bad ? "rxBadOne" : "rxBad", "warn", {
        count: II.bad
      });
      if (II.left > 0) {
        const LI = 1 === II.left ? "One" : "";
        return XT(II.canFill ? `rxPlanLeft${LI}` : `rxPlanLeftNoFill${LI}`, "info", {
          count: II.left
        })
      }
      if (0 === II.rods) return XT("rxLimitNoRods", "warn");
      const eI = null !== (LI = II.idle) && void 0 !== LI ? LI : 0;
      return eI > 0 ? XT(1 === eI ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: eI
      }) : XT("rxPlanReady", "ok")
    }

    function ST(II) {
      return Math.floor(Math.max(0, II[1] - 1) / 2)
    }

    function fT(II) {
      if (II >= MS && II < NS) {
        const LI = II - MS;
        return {
          key: 0 === LI ? `${ty}rxWhy_rodAlone` : 1 === LI ? `${ty}rxWhy_rodOne` : `${ty}rxWhy_rod`,
          params: {
            count: String(LI),
            heat: String(vS * (1 + cS * LI))
          }
        }
      }
      return II === NS ? {
        key: `${ty}rxWhy_channel`,
        params: {
          amount: String(BS)
        }
      } : II === ZS ? {
        key: `${ty}rxWhy_deadChannel`,
        params: {}
      } : II === jS ? {
        key: `${ty}rxWhy_graphite`,
        params: {}
      } : {
        key: `${ty}rxWhy_core`,
        params: {}
      }
    }
    const GT = "buildAFactory2Game:";

    function uT(II, LI) {
      return 0 !== (II.baf2RxFlags & LI)
    }

    function yT(II) {
      let {
        status: LI,
        pending: eI,
        store: AI,
        explain: XI
      } = II;
      const {
        t: aI
      } = (0, HX.C)(), KI = uT(LI, OI), SI = LI.baf2RxTarget, fI = LI.baf2RxThrottle, GI = function(II) {
        return {
          press: () => {
            II.throttlePress()
          },
          drag: LI => {
            II.throttleDrag(LI)
          },
          release: () => {
            II.throttleRelease()
          }
        }
      }(AI), uI = null === (yI = IT(LI, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, yI - 10),
        red: yI
      };
      var yI;
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2RxThrottle", {
          Off: KI
        }),
        onClick: () => {
          KI && XI(`${GT}rxWhy_startFirst`)
        },
        children: [(0, Ga.jsx)("span", {
          className: "HideNarrow",
          children: aI(`${GT}rxThrottle`)
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Ga.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: SI,
            disabled: KI,
            style: KI ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": aI(`${GT}rxThrottle`),
            onPointerDown: () => {
              GI.press();
              const II = () => {
                window.removeEventListener("pointerup", II), window.removeEventListener("pointercancel", II), GI.release()
              };
              window.addEventListener("pointerup", II), window.addEventListener("pointercancel", II)
            },
            onKeyUp: GI.release,
            onChange: II => {
              GI.drag(Number(II.target.value))
            }
          }), (0, Ga.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${uI.amber}%, #ffb020 ${uI.amber}% ${uI.red}%, #ff3b30 ${uI.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Ga.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${fI}% + ${8*(1-fI/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Ga.jsxs)("b", {
          children: [`${SI}%`, (0, Ga.jsx)("i", {
            className: GX()("Baf2RxPendingDot", {
              On: eI
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function TT(II) {
      let {
        status: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), AI = IT(LI, LI.baf2RxTarget), XI = ky(LI).HT, aI = eI("cryo" === XI ? `${GT}rxRateCryo` : `${GT}rxRateWater`, {
        rate: ry(AI.coolPerS)
      }), KI = eI(`${GT}rxChain`, {
        pct: String(LI.baf2RxTarget),
        out: ff(AI.out),
        heat: String(Math.round(AI.settle)),
        coolant: aI
      }), SI = null !== AI.coolantSecs ? AI.coolantSecs >= 1 ? eI("cryo" === XI ? `${GT}rxThrottleCryoOut` : `${GT}rxThrottleWaterOut`, {
        time: Sa(eI, AI.coolantSecs)
      }) : eI("cryo" === XI ? `${GT}rxThrottleCryoDry` : `${GT}rxThrottleWaterDry`) : null;
      return (0, Ga.jsxs)("p", {
        className: "Baf2RxChain",
        children: [KI, null !== SI ? (0, Ga.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", SI]
        }) : (0, Ga.jsxs)("span", {
          children: [" \xb7 ", eI(`${GT}rxChainPellets`, {
            amount: Gf(AI.pelletsPerMin)
          })]
        })]
      })
    }

    function HT(II) {
      let {
        view: LI,
        store: eI,
        explain: XI,
        explainOnce: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), {
        status: SI
      } = LI, [fI, GI] = (0, AI.useState)(!1), uI = uT(SI, OI), TI = uT(SI, MI), HI = !uT(SI, jI), vI = SI.baf2RxHeat > 100;
      return (0, Ga.jsxs)(Ga.Fragment, {
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Ga.jsx)(yT, {
            status: SI,
            pending: LI.throttlePending,
            store: eI,
            explain: XI
          }), (0, Ga.jsx)(qy, {
            on: TI,
            label: TI ? KI(`${GT}rxOdLeft`, {
              time: Sa(KI, SI.baf2RxOdLeft)
            }) : KI(`${GT}rxOverdrive`),
            locked: HI,
            pending: 0 !== (LI.pendingFlags & MI),
            toggle: () => {
              HI ? XI(`${GT}rxOverdriveTier`, {
                amount: String(yI(13))
              }) : TI ? eI.setFlag(MI, !1) : LI.odConfirmed ? eI.setFlag(MI, !0) : GI(!0)
            }
          }), uI || LI.startGuard ? (0, Ga.jsx)(KK.n, {
            disabled: LI.busy.has("start") || LI.startGuard,
            onClick: () => {
              eI.tap("start", (() => {
                eI.setFlag(OI, !1)
              }))
            },
            children: KI(LI.startGuard ? `${GT}rxStarting` : `${GT}rxStart`)
          }) : (0, Ga.jsx)("span", {
            className: GX()("Baf2RxScram", {
              Pulse: vI
            }),
            children: (0, Ga.jsx)(KK.N, {
              onClick: () => {
                eI.shutDown()
              },
              children: KI(`${GT}rxScram`)
            })
          })]
        }), (0, Ga.jsx)(TT, {
          status: SI
        }), fI && (0, Ga.jsx)(Vy, {
          id: "baf2RxOdTitle",
          title: `${GT}rxOdConfirmTitle`,
          body: `${GT}rxOdConfirmBody`,
          yes: `${GT}rxOdConfirm`,
          cancel: () => {
            GI(!1)
          },
          confirm: () => {
            GI(!1), eI.tap("odConfirm", (() => {
              eI.confirmOverdrive(), eI.setFlag(MI, !0)
            })), aI(`${GT}rxWhy_overdrive`)
          }
        })]
      })
    }

    function vT(II) {
      let {
        view: LI,
        store: eI,
        keepSize: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), {
        status: aI
      } = LI;
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Ga.jsx)(Ry, {
          kind: "reactor",
          dims: LI.dims,
          cap: aI.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: II => {
            eI.resize(II)
          }
        }), AI ? (0, Ga.jsx)(KK.g, {
          onClick: AI,
          children: XI(`${GT}rxKeepSize`)
        }) : (0, Ga.jsxs)(Ga.Fragment, {
          children: [(0, Ga.jsx)(qy, {
            on: LI.guide,
            label: XI(`${GT}rxGuide`),
            toggle: () => {
              eI.toggleGuide()
            }
          }), uT(aI, iI) && (0, Ga.jsx)(qy, {
            on: LI.starter,
            label: XI(`${GT}rxStarter`),
            toggle: () => {
              eI.toggleStarter()
            }
          }), (0, Ga.jsx)(Zy, {
            status: aI,
            store: eI,
            busy: LI.busy.has("fill")
          })]
        })]
      })
    }

    function cT(II) {
      let {
        need: LI,
        kind: eI = "reactor",
        explain: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), aI = LI.length <= 3, KI = LI.reduce(((II, LI) => {
        let [, eI] = LI;
        return II + eI
      }), 0);
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2RxParts", {
          Compact: !aI
        }),
        onClick: () => {
          AI("battery" === eI ? `${GT}batWhy_store` : `${GT}rxShellHint`)
        },
        children: [KI > 0 && (0, Ga.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === KI ? XI(`${GT}rxBlocksOne`) : XI(`${GT}rxBlocks`, {
            blocks: String(KI)
          })
        }), 0 === LI.length ? (0, Ga.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: XI("battery" === eI ? `${GT}batPartsDone` : `${GT}rxShellDone`)
        }) : If(LI).map((II => {
          let [LI, eI, AI] = II;
          const KI = function(II) {
            const LI = af[II];
            if (void 0 === LI) return null;
            const [eI, AI, XI] = Af[LI].colour.map((II => Math.round(255 * II)));
            return `rgb(${eI}, ${AI}, ${XI})`
          }(LI);
          return (0, Ga.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, xX.h)(XI, LI),
            children: [(0, Ga.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === KI ? {
                visibility: "hidden"
              } : {
                background: KI
              },
              title: XI(`${GT}rxShopGhost`)
            }), (0, Ga.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Ga.jsx)(cX.b, {
                itemName: LI,
                amount: 0
              })
            }), (0, Ga.jsx)("span", {
              className: "Baf2RxChipName",
              children: aI ? `${eI} ${SI=(0,xX.h)(XI,LI),SI.replace(/^(Reactor|Battery) (?=\S)/,"")}` : eI
            }), AI >= eI ? (0, Ga.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Ga.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: aI ? XI(`${GT}rxShopShort`, {
                count: String(eI - AI)
              }) : "\u2212" + (eI - AI)
            })]
          }, LI);
          var SI
        }))]
      })
    }
    const JT = "buildAFactory2Game:";

    function BT(II) {
      var LI, eI, XI, aI, KI, SI, fI;
      let {
        store: GI,
        close: uI
      } = II;
      const {
        t: yI
      } = (0, HX.C)(), TI = hK(), HI = Ey(GI), {
        explained: vI,
        explain: cI
      } = ly("baf2RxExplained"), JI = (0, AI.useCallback)(((II, LI) => {
        cI(yI(II, LI))
      }), [cI, yI]), BI = null === HI || void 0 === HI ? void 0 : HI.status, hI = !0 === (null === BI || void 0 === BI ? void 0 : BI.baf2BatReadOnly), pI = II => {
        BI && TI.send(nI, DI(BI.baf2BatAt, II))
      }, [zI, dI, CI] = null !== (LI = null === HI || void 0 === HI ? void 0 : HI.dims) && void 0 !== LI ? LI : [0, 0, 0], wI = ff(null !== (eI = null === HI || void 0 === HI ? void 0 : HI.capacity) && void 0 !== eI ? eI : 0), mI = !0 === (null === BI || void 0 === BI ? void 0 : BI.baf2BatFormed), UI = null !== (XI = null === BI || void 0 === BI ? void 0 : BI.baf2BatStored) && void 0 !== XI ? XI : 0, sI = Math.max(1, null !== (aI = null === BI || void 0 === BI ? void 0 : BI.baf2BatIslandCap) && void 0 !== aI ? aI : 1), WI = Math.min(100, 100 * UI / sI), FI = null === BI || void 0 === BI ? void 0 : BI.baf2BatNetPerS, lI = function(II, LI, eI) {
        return eI > 0 && LI >= eI ? "full" : void 0 !== II && II >= .05 ? "charging" : void 0 !== II && II <= -.05 && LI > 0 ? "draining" : "steady"
      }(FI, UI, null !== (KI = null === BI || void 0 === BI ? void 0 : BI.baf2BatIslandCap) && void 0 !== KI ? KI : 0), OI = null !== (SI = null === BI || void 0 === BI ? void 0 : BI.baf2BatMadePerS) && void 0 !== SI ? SI : 0, MI = null !== (fI = null === BI || void 0 === BI ? void 0 : BI.baf2BatUsedPerS) && void 0 !== fI ? fI : 0;
      let NI, ZI = {},
        jI = "info";
      if (BI)
        if (mI) "charging" === lI ? (NI = `${JT}batLine_charging`, ZI = {
          time: Sa(yI, (sI - UI) / Math.max(.05, null !== FI && void 0 !== FI ? FI : 0))
        }, jI = "ok") : "draining" === lI ? (NI = `${JT}batLine_draining`, ZI = {
          time: Sa(yI, UI / Math.max(.05, -(null !== FI && void 0 !== FI ? FI : 0)))
        }, jI = "warn") : NI = "full" === lI ? `${JT}batLine_full` : UI <= 0 && MI > 0 ? `${JT}batLine_empty` : `${JT}batLine_steady`;
        else {
          var QI;
          const II = KT({
            left: BI.baf2BatNeed.reduce(((II, LI) => {
              let [, eI] = LI;
              return II + eI
            }), 0),
            bad: BI.baf2BatBad,
            rods: 1,
            canFill: !0 === BI.baf2BatCanFill,
            melted: !1
          });
          NI = II.key, ZI = {
            count: String(null !== (QI = II.params.count) && void 0 !== QI ? QI : 0)
          }, jI = II.tone
        }
      else NI = `${JT}batLine_steady`;
      const iI = Math.max(OI, MI, 1);
      return (0, Ga.jsx)(aK.b, {
        close: uI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ga.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ga.jsx)(cX.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Ga.jsxs)("div", {
                children: [(0, Ga.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: yI(`${JT}batTitle`)
                }), BI && (0, Ga.jsxs)("p", {
                  className: GX()("Baf2RxSubtitle", {
                    good: mI && "charging" === lI,
                    warn: mI && "draining" === lI
                  }),
                  children: [zI, "\xd7", dI, "\xd7", CI, " \xb7 ", yI(mI ? `${JT}batState_${lI}` : `${JT}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ga.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [BI && !hI && (0, Ga.jsx)(xy, {
                kind: "battery",
                cap: mI ? wI : void 0,
                busy: null === HI || void 0 === HI ? void 0 : HI.busy.has("apart"),
                apart: () => {
                  GI.tap("apart", (() => {
                    pI("apart")
                  }))
                }
              }), (0, Ga.jsx)(KK.i, {
                onClick: uI
              })]
            })]
          }), HI && BI && (0, Ga.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Ga.jsxs)("div", {
              className: GX()("Baf2RxFlow Baf2BatFlow", {
                Plan: !mI
              }),
              children: [(0, Ga.jsx)(sy, {
                kind: "Power",
                label: yI(`${JT}batMade`),
                number: mI ? `\u26a1 ${ff(OI)}/s` : "\u2014",
                note: yI(`${JT}batMadeNote`),
                share: mI ? OI / iI : void 0,
                onExplain: () => {
                  JI(`${JT}batWhy_made`)
                }
              }), (0, Ga.jsx)(Wy, {
                kind: "Power",
                step: mI ? eT(OI, iI) : 0,
                planned: !mI
              }), (0, Ga.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  JI(`${JT}batWhy_store`)
                },
                children: [(0, Ga.jsx)(Fy, {
                  max: 100,
                  bands: [{
                    upTo: mI ? WI : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Ga.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Ga.jsx)("b", {
                    className: "Baf2BatStored",
                    children: mI ? yI(`${JT}batStoredOf`, {
                      amount: ff(UI),
                      cap: ff(BI.baf2BatIslandCap)
                    }) : yI(`${JT}batWillHold`, {
                      cap: wI
                    })
                  }), (0, Ga.jsx)("span", {
                    children: yI(`${JT}batAdds`, {
                      cap: wI
                    })
                  }), mI && (0, Ga.jsx)("small", {
                    children: yI(`${JT}batBreakNote`, {
                      cap: wI
                    })
                  })]
                })]
              }), (0, Ga.jsx)(Wy, {
                kind: "Power",
                step: mI ? eT(MI, iI) : 0,
                planned: !mI
              }), (0, Ga.jsx)(sy, {
                kind: "Power",
                label: yI(`${JT}batUsed`),
                number: mI ? `\u26a1 ${ff(MI)}/s` : "\u2014",
                note: yI(`${JT}batUsedNote`),
                share: mI ? MI / iI : void 0,
                onExplain: () => {
                  JI(`${JT}batWhy_used`)
                }
              })]
            }), (0, Ga.jsx)(ny, {
              text: yI(NI, ZI),
              tone: jI,
              explained: vI
            }), hI ? (0, Ga.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: yI(`${JT}rxNotYours`)
            }) : !mI && (0, Ga.jsxs)(Ga.Fragment, {
              children: [(0, Ga.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Ga.jsx)(Ry, {
                  kind: "battery",
                  dims: HI.dims,
                  cap: BI.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: II => {
                    GI.resize(II)
                  }
                }), (0, Ga.jsx)(qy, {
                  on: HI.guide,
                  label: yI(`${JT}rxGuide`),
                  toggle: () => {
                    GI.toggleGuide()
                  }
                }), BI.baf2BatCanFill && (0, Ga.jsx)(KK.k, {
                  disabled: !Lf("battery", BI.baf2BatNeed) || HI.busy.has("fill"),
                  onClick: () => {
                    GI.tap("fill", (() => {
                      pI("fill")
                    }))
                  },
                  children: yI(`${JT}rxFill`)
                })]
              }), (0, Ga.jsx)(cT, {
                need: BI.baf2BatNeed,
                kind: "battery",
                explain: JI
              })]
            })]
          })]
        })
      })
    }
    const hT = "buildAFactory2Game:",
      pT = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function zT(II, LI) {
      return II === OS ? null : LI ? "#4a4440" : II < NS ? pT[II - MS] : II === NS ? "#3fd0f0" : II === ZS ? "#2c3e4c" : "#55585e"
    }

    function dT(II) {
      let {
        inner: LI,
        looks: eI,
        layer: AI,
        setLayer: XI,
        glow: aI,
        melted: KI,
        explain: SI
      } = II;
      const {
        t: fI
      } = (0, HX.C)(), [GI, uI, yI] = LI, TI = Math.max(0, Math.min(uI - 1, AI)), HI = [];
      for (let cI = 0; cI < yI; cI++)
        for (let II = 0; II < GI; II++) {
          var vI;
          const LI = null !== (vI = eI[(TI * yI + cI) * GI + II]) && void 0 !== vI ? vI : OS,
            AI = zT(LI, KI),
            XI = LI >= MS && LI < NS;
          HI.push(null === AI ? (0, Ga.jsx)("circle", {
            cx: II + .5,
            cy: cI + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${II},${cI}`) : (0, Ga.jsx)("rect", {
            x: II + .06,
            y: cI + .06,
            width: .88,
            height: .88,
            fill: AI,
            opacity: XI && !KI ? .5 + .5 * aI : 1,
            onClick: II => {
              II.stopPropagation();
              const eI = fT(LI);
              SI(eI.key, eI.params)
            }
          }, `${II},${cI}`))
        }
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Ga.jsx)("svg", {
          className: GX()("Baf2RxMapGrid", {
            Melted: KI
          }),
          viewBox: `0 0 ${Math.max(1,GI)} ${Math.max(1,yI)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": fI(`${hT}rxWhy_core`),
          onClick: () => {
            SI(`${hT}rxWhy_core`, {})
          },
          children: HI
        }), uI > 1 && (0, Ga.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Ga.jsx)("button", {
            type: "button",
            "aria-label": fI(`${hT}rxLayerDown`),
            disabled: TI <= 0,
            onClick: () => {
              XI(TI - 1)
            },
            children: "\u25bc"
          }), (0, Ga.jsxs)("span", {
            children: [(0, Ga.jsx)("span", {
              className: "HideNarrow",
              children: fI(`${hT}rxLayer`, {
                n: String(TI + 1),
                of: String(uI)
              })
            }), (0, Ga.jsx)("span", {
              className: "ShowNarrow",
              children: fI(`${hT}rxLayerShort`, {
                n: String(TI + 1),
                of: String(uI)
              })
            })]
          }), (0, Ga.jsx)("button", {
            type: "button",
            "aria-label": fI(`${hT}rxLayerUp`),
            disabled: TI >= uI - 1,
            onClick: () => {
              XI(TI + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const CT = "buildAFactory2Game:",
      wT = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: wS,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: gS,
        kind: "red"
      }],
      mT = [50, wS, 100];

    function UT(II) {
      let {
        stats: LI,
        t: eI,
        explain: AI
      } = II;
      const XI = iS(LI),
        aI = Math.max(1, LI.fuelHeat, LI.cooling, LI.size),
        KI = [
          ["fuel", `${CT}rxBarRods`, LI.fuelHeat],
          ["cooling", `${CT}rxBarCooling`, LI.cooling],
          ["size", `${CT}rxBarSize`, LI.size]
        ];
      return (0, Ga.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          AI(`${CT}rxWhy_bars`)
        },
        children: [(0, Ga.jsx)("span", {
          className: "Baf2RxMostLine",
          children: eI(`${CT}rxMost`, {
            amount: ff(Math.min(LI.fuelHeat, LI.cooling, LI.size))
          })
        }), (0, Ga.jsx)("span", {
          className: "Baf2RxMostBars",
          children: KI.map((II => {
            let [LI, AI, KI] = II;
            return (0, Ga.jsxs)("span", {
              className: GX()("Baf2RxMostBar", LI, {
                Low: LI === XI
              }),
              children: [(0, Ga.jsx)("small", {
                children: eI(AI)
              }), (0, Ga.jsx)("i", {
                children: (0, Ga.jsx)("b", {
                  style: {
                    width: 100 * KI / aI + "%"
                  }
                })
              })]
            }, LI)
          }))
        })]
      })
    }

    function sT(II) {
      var LI;
      let {
        view: eI,
        heat: XI,
        settle: aI,
        settleLine: KI,
        settleBad: SI,
        explain: fI
      } = II;
      const {
        t: GI
      } = (0, HX.C)(), {
        status: uI
      } = eI, yI = uI.baf2RxAt.join(","), [TI, HI] = (0, AI.useState)((() => ST(eI.inner)));
      (0, AI.useEffect)((() => {
        HI(ST(eI.inner))
      }), [yI, eI.inner[1]]);
      const vI = null !== (LI = eI.plan) && void 0 !== LI ? LI : bS(uI),
        cI = eI.plan ? eI.plan.powerPerUnit : uI.baf2RxStats[8],
        JI = null === XI ? null : "alarm" === (BI = tS(uI)) ? "red" : "hot" === BI ? "hot" : "warm" === BI ? "warm" : "cold";
      var BI;
      const hI = !uI.baf2RxFormed && function(II, LI) {
          return 0 !== (II.baf2RxFlags & LI)
        }(uI, NI),
        pI = uI.baf2RxDamage,
        zI = uI.baf2RxDamageTrend;
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2RxCore", null !== JI && void 0 !== JI ? JI : "plan"),
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Ga.jsx)(dT, {
            inner: eI.inner,
            looks: eI.looks,
            layer: TI,
            setLayer: HI,
            glow: uI.baf2RxFormed ? uI.baf2RxThrottle / 100 : 1,
            melted: hI,
            explain: fI
          }), (0, Ga.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              fI(`${CT}rxWhy_heat`)
            },
            children: [null !== XI ? (0, Ga.jsxs)(Ga.Fragment, {
              children: [(0, Ga.jsx)("b", {
                children: GI(`${CT}rxHeatPct`, {
                  pct: String(XI)
                })
              }), (0, Ga.jsx)("span", {
                className: GX()("Baf2RxBand", JI),
                children: GI(`${CT}rxBand_${JI}`)
              })]
            }) : (0, Ga.jsx)("b", {
              children: GI(`${CT}rxHeat`)
            }), null !== KI && (0, Ga.jsx)("span", {
              className: GX()("Baf2RxSettle", {
                Bad: SI
              }),
              children: KI
            }), pI >= 1 && (0, Ga.jsxs)("span", {
              className: GX()("Baf2RxDamage", zI),
              children: [GI(`${CT}rxDamageLine`, {
                pct: String(pI)
              }), " \xb7 ", GI(`${CT}rxDamage_${zI}`), (0, Ga.jsx)("i", {
                children: (0, Ga.jsx)("b", {
                  style: {
                    width: `${Math.min(100,pI)}%`
                  }
                })
              })]
            })]
          }), (0, Ga.jsx)(Fy, {
            max: gS,
            bands: wT,
            ticks: mT,
            now: XI,
            settle: aI,
            settleTone: SI ? "bad" : null,
            onExplain: () => {
              fI(`${CT}rxWhy_heat`)
            }
          })]
        }), (0, Ga.jsx)(UT, {
          stats: vI,
          t: GI,
          explain: fI
        }), cI > 0 && (0, Ga.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            fI(`${CT}rxWhy_perPellet`)
          },
          children: GI(`${CT}rxPerPellet`, {
            amount: ff(cI)
          })
        })]
      })
    }

    function WT(II, LI) {
      var eI;
      if (!II.baf2RxStore) return {
        note: LI(`${CT}rxUpTo`, {
          amount: ff(II.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [AI, XI] = II.baf2RxStore, aI = XI > 0 ? AI / XI : 0, KI = String(Math.floor(100 * aI)), SI = null !== (eI = II.baf2RxStoreNetPerS) && void 0 !== eI ? eI : 0, fI = function(II) {
        var LI, eI;
        const [AI, XI] = null !== (LI = II.baf2RxStore) && void 0 !== LI ? LI : [0, 0], aI = null !== (eI = II.baf2RxStoreNetPerS) && void 0 !== eI ? eI : 0;
        return XI > 0 && AI >= XI - 1 ? "running" === II.baf2RxState ? `${ty}rxStoreFull` : `${ty}rxStoreFullOnly` : aI > .05 ? `${ty}rxStoreLine` : aI < -.05 ? "running" === II.baf2RxState ? `${ty}rxStoreUsesMore` : `${ty}rxStoreDraining` : `${ty}rxStorePct`
      }(II);
      return {
        note: LI(fI, fI === `${CT}rxStoreLine` ? {
          pct: KI,
          time: Sa(LI, (XI - AI) / SI)
        } : {
          pct: KI
        }),
        share: aI
      }
    }

    function FT(II) {
      let {
        view: LI,
        explain: eI,
        preview: AI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), {
        status: aI
      } = LI, KI = FS(nS(...LI.dims)), SI = LT(aI), fI = Math.min(Math.round(aI.baf2RxFuel), KI.fuel), GI = "running" === aI.baf2RxState, uI = GI ? eT(aI.baf2RxOut, aI.baf2RxMaxNow) : 0, yI = function(II, LI, eI) {
        const AI = ky(II),
          XI = "cryo" === AI.HT,
          aI = eI ? eI.coolantSecs : AI.pct >= 100 && II.baf2RxOut >= 1 ? IT(II, II.baf2RxThrottle).coolantSecs : null;
        let KI, SI = !1;
        if (AI.pct < 100) {
          const eI = 1 === AI.makersShort,
            aI = !XI && II.baf2RxCryoOpen ? "OrCryo" : "";
          KI = AI.makersShort > 0 ? LI(XI ? `${CT}rxCryoAddMixer${eI?"":"s"}` : `${CT}rxWaterAddCondenser${eI?"":"s"}${aI}`, {
            count: String(AI.makersShort)
          }) : LI(`${CT}rxWaterNeeds`, {
            rate: ry(AI.needPerS)
          })
        } else if (null !== aI) KI = LI(`${CT}rxWaterRunsOut`, {
          time: Sa(LI, aI)
        });
        else if (AI.waterBeside > 0) KI = LI(`${CT}rxCryoPlusWater`, {
          rate: ry(AI.waterBeside)
        });
        else {
          const II = function(II) {
            return II.inPerS <= 0 ? "rxWaterNoSupply" : II.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(AI);
          SI = "rxWaterNoSupply" === II, KI = LI(`${CT}${II}`, {
            amount: ff(AI.stored)
          })
        }
        return {
          kind: XI ? "Cryo" : "Water",
          label: LI(XI ? `${CT}rxCryo` : `${CT}rxWater`),
          number: `${ry(AI.usePerS)}/s`,
          preview: eI ? `${ry(eI.coolPerS)}/s` : null,
          note: KI,
          tone: "noWater" === II.baf2RxState ? "danger" : SI ? "warn" : (fI = AI.pct, GI = aI, fI < 100 ? "danger" : null === GI ? null : GI < 300 ? "danger" : "warn"),
          share: AI.pct / 100,
          why: XI ? `${CT}rxWhy_cryo` : `${CT}rxWhy_water`,
          short: AI.pct < 100
        };
        var fI, GI
      }(aI, XI, AI), TI = ef(aI, KI.waste, SI), HI = WT(aI, XI), vI = IT(aI, aI.baf2RxTarget), cI = GI && Math.abs(vI.settle - aI.baf2RxHeat) >= 3, JI = AI ? AI.pelletsPerMin / 60 : null;
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ga.jsx)(sy, {
            kind: "Fuel",
            label: XI(`${CT}rxFuel`),
            number: String(fI),
            preview: null !== JI && JI > 0 && aI.baf2RxFuel > 0 ? Sa(XI, aI.baf2RxFuel / JI) : null,
            note: aI.baf2RxFuel <= 0 ? XI(`${CT}rxFuelEmpty`) : SI > 0 ? XI(`${CT}rxFuelLeft`, {
              time: Sa(XI, aI.baf2RxFuel / SI)
            }) : XI(1 === fI ? `${CT}rxFuelPellet` : `${CT}rxFuelPellets`),
            tone: "noFuel" === aI.baf2RxState ? "danger" : aI.baf2RxFuel < 2 ? "warn" : null,
            share: aI.baf2RxFuel / KI.fuel,
            onExplain: () => {
              eI(`${CT}rxWhy_fuel`)
            }
          }), (0, Ga.jsx)(sy, {
            kind: yI.kind,
            label: yI.label,
            number: yI.number,
            preview: yI.preview,
            note: yI.note,
            tone: yI.tone,
            share: yI.share,
            onExplain: () => {
              eI(yI.why)
            }
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ga.jsx)(Wy, {
            kind: "Fuel",
            step: uI,
            short: "noFuel" === aI.baf2RxState
          }), (0, Ga.jsx)(Wy, {
            kind: yI.kind,
            step: uI,
            short: yI.short || "noWater" === aI.baf2RxState
          })]
        }), (0, Ga.jsx)(sT, {
          view: LI,
          heat: aI.baf2RxHeat,
          settle: Math.min(gS, vI.settle),
          settleLine: cI ? XI(`${CT}rxHeatSettles`, {
            pct: String(Math.round(vI.settle)),
            time: Sa(XI, vI.settleS)
          }) : null,
          settleBad: vI.settle > 100,
          explain: eI
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ga.jsx)(Wy, {
            kind: "Power",
            step: uI
          }), (0, Ga.jsx)(Wy, {
            kind: "Waste",
            step: GI && aI.baf2RxFuel - aI.baf2RxPu > 0 ? uI : 0,
            short: TI.full
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ga.jsx)(sy, {
            kind: "Power",
            label: XI(`${CT}rxPowerOut`),
            number: `\u26a1 ${ff(aI.baf2RxOut)}/s`,
            preview: AI ? ff(AI.out) : null,
            note: HI.note,
            share: HI.share,
            onExplain: () => {
              eI(`${CT}rxWhy_power`)
            }
          }), (0, Ga.jsx)(sy, {
            kind: "Waste",
            label: XI(`${CT}rxWaste`),
            number: `${Math.floor(aI.baf2RxWaste)}/${KI.waste}`,
            note: TI.full ? XI(`${CT}rxWasteFull`) : null !== TI.fullInS ? XI(`${CT}rxWasteFullIn`, {
              time: Sa(XI, TI.fullInS)
            }) : XI(`${CT}rxWasteSpent`),
            tone: "wasteFull" === aI.baf2RxState ? "danger" : TI.full ? "warn" : null,
            share: aI.baf2RxWaste / KI.waste,
            onExplain: () => {
              eI(`${CT}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function lT(II) {
      let {
        view: LI,
        explain: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = LI.plan;
      if (!XI) return null;
      const aI = XI.fuelHeat <= 0 ? null : XI.cooling > 0 ? Math.min(gS, 100 * XI.fuelHeat / XI.cooling) : gS,
        KI = AI(`${CT}rxPlanAtFull`);
      return (0, Ga.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Ga.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ga.jsx)(sy, {
            kind: "Fuel",
            label: AI(`${CT}rxFuel`),
            number: AI(`${CT}rxPlanPerMin`, {
              amount: Gf(XI.pelletsPerMin)
            }),
            note: AI(`${CT}rxPlanPellets`),
            onExplain: () => {
              eI(`${CT}rxWhy_fuel`)
            }
          }), (0, Ga.jsx)(sy, {
            kind: "Water",
            label: AI(`${CT}rxWater`),
            number: `${ry(XI.waterPerS)}/s`,
            note: LI.status.baf2RxCryoOpen && XI.waterPerS > 0 ? AI(`${CT}rxPlanOrCryo`, {
              rate: ry(rS(XI, aL.f) * aL.j)
            }) : KI,
            onExplain: () => {
              eI(`${CT}rxWhy_water`)
            }
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ga.jsx)(Wy, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Ga.jsx)(Wy, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Ga.jsx)(sT, {
          view: LI,
          heat: null,
          settle: aI,
          settleLine: null === aI ? null : AI(`${CT}rxPlanHeat`, {
            pct: String(Math.round(aI))
          }),
          settleBad: null !== aI && aI > 100,
          explain: eI
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ga.jsx)(Wy, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Ga.jsx)(Wy, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Ga.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ga.jsx)(sy, {
            kind: "Power",
            label: AI(`${CT}rxPowerOut`),
            number: `\u26a1 ${ff(XI.max)}/s`,
            note: KI,
            onExplain: () => {
              eI(`${CT}rxWhy_power`)
            }
          }), (0, Ga.jsx)(sy, {
            kind: "Waste",
            label: AI(`${CT}rxWaste`),
            number: AI(`${CT}rxPlanPerMin`, {
              amount: Gf(XI.pelletsPerMin)
            }),
            note: AI(`${CT}rxWasteSpent`),
            onExplain: () => {
              eI(`${CT}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const nT = "buildAFactory2Game:";

    function DT(II, LI) {
      return 0 !== (II.baf2RxFlags & LI)
    }

    function OT(II) {
      var LI, eI;
      let {
        store: XI,
        close: aI
      } = II;
      const {
        t: KI
      } = (0, HX.C)(), SI = Ey(XI), {
        explained: fI,
        hinting: GI,
        explain: uI,
        explainOnce: yI
      } = ly("baf2RxExplained"), TI = (0, AI.useCallback)(((II, LI) => {
        uI(KI(II, LI))
      }), [uI, KI]), HI = (0, AI.useCallback)(((II, LI) => {
        yI(II, KI(II, LI))
      }), [yI, KI]), [vI, cI] = (0, AI.useState)(!1), [JI, BI] = (0, AI.useState)(!1), hI = null === SI || void 0 === SI ? void 0 : SI.status, pI = null === hI || void 0 === hI ? void 0 : hI.baf2RxAt.join(","), zI = !0 === (null === hI || void 0 === hI ? void 0 : hI.baf2RxFormed);
      (0, AI.useEffect)((() => {
        BI(!1), cI(!1)
      }), [pI, zI]), (0, AI.useEffect)((() => () => {
        XI.closed()
      }), [XI]);
      const dI = void 0 !== hI && DT(hI, QI),
        CI = hI ? zI ? tS(hI) : null !== SI && void 0 !== SI && SI.plan ? function(II, LI) {
          if (II <= 0) return "off";
          if (LI <= 0) return "alarm";
          const eI = 100 * II / LI;
          return eI < 50 ? "calm" : eI < VS ? "warm" : eI <= 100 ? "hot" : "alarm"
        }(SI.plan.fuelHeat, SI.plan.cooling) : "off" : "off",
        wI = hI ? PS(hI) : null,
        mI = SI ? zI ? aT(SI.status) : function(II) {
          var LI, eI;
          const {
            status: AI
          } = II;
          return KT({
            left: AI.baf2RxNeed.reduce(((II, LI) => {
              let [, eI] = LI;
              return II + eI
            }), 0),
            bad: AI.baf2RxBad,
            rods: null !== (LI = null === (eI = II.plan) || void 0 === eI ? void 0 : eI.rods) && void 0 !== LI ? LI : 0,
            canFill: DT(AI, ZI),
            melted: DT(AI, NI),
            idle: II.looks.reduce(((II, LI) => II + (LI === ZS ? 1 : 0)), 0)
          })
        }(SI) : null,
        UI = GI && null !== mI && ("ok" === mI.tone || "info" === mI.tone),
        sI = hI ? function(II) {
          const LI = 0 !== (II.baf2RxFlags & OI),
            eI = II.baf2RxHeat < US;
          return 0 !== (II.baf2RxFlags & NI) || eI && (LI || !II.baf2RxFormed) ? null : II.baf2RxFormed && !LI ? {
            key: `${qS}rxApartScram`,
            params: {}
          } : {
            key: `${qS}rxApartCooling`,
            params: {
              pct: String(US)
            }
          }
        }(hI) : null,
        [WI, FI, lI] = null !== (LI = null === SI || void 0 === SI ? void 0 : SI.dims) && void 0 !== LI ? LI : [0, 0, 0],
        nI = `${WI}\xd7${FI}\xd7${lI}`;
      return (0, Ga.jsx)(aK.b, {
        close: aI,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ga.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Ga.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ga.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ga.jsx)(Yy, {
                mood: CI
              }), (0, Ga.jsxs)("div", {
                children: [(0, Ga.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: KI(`${nT}rxTitle`)
                }), SI && (0, Ga.jsxs)("p", {
                  className: GX()("Baf2RxSubtitle", zI && (null === wI || void 0 === wI ? void 0 : wI.tone)),
                  children: [zI && !dI ? (0, Ga.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": KI(`${nT}rxChangeSize`),
                    onClick: () => {
                      if (!hI) return;
                      const II = DT(hI, OI);
                      var LI;
                      (LI = {
                        scram: II,
                        heat: hI.baf2RxHeat
                      }).scram && LI.heat < US ? cI(!0) : TI(II ? `${nT}rxResizeCooling` : `${nT}rxResizeHot`, {
                        pct: String(US)
                      })
                    },
                    children: [nI, " \u270e"]
                  }) : nI, " \xb7 ", KI(zI ? null !== (eI = null === wI || void 0 === wI ? void 0 : wI.label) && void 0 !== eI ? eI : `${nT}rxState_running` : `${nT}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ga.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [SI && !dI && (0, Ga.jsx)(xy, {
                kind: "reactor",
                busy: SI.busy.has("apart"),
                whyNot: sI ? () => {
                  TI(sI.key, sI.params)
                } : null,
                apart: () => {
                  XI.tap("apart", (() => {
                    XI.send("apart")
                  }))
                }
              }), (0, Ga.jsx)(KK.i, {
                onClick: aI
              })]
            })]
          }), SI && mI && (0, Ga.jsxs)("div", {
            className: "Baf2RxBody",
            children: [zI ? (0, Ga.jsx)(FT, {
              view: SI,
              explain: TI,
              preview: oy(SI.status)
            }) : (0, Ga.jsx)(lT, {
              view: SI,
              explain: TI
            }), (0, Ga.jsx)(ny, {
              text: UI ? `${AT(KI,mI)} ${KI(`${nT}rxTapHint`)}` : AT(KI, mI),
              tone: mI.tone,
              explained: fI
            }), dI ? (0, Ga.jsxs)(Ga.Fragment, {
              children: [(0, Ga.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: KI(`${nT}rxNotYours`)
              }), (0, Ga.jsx)(jy, {
                status: SI.status,
                store: XI,
                readOnly: !0
              })]
            }) : zI && !JI ? (0, Ga.jsxs)(Ga.Fragment, {
              children: [(0, Ga.jsx)(HT, {
                view: SI,
                store: XI,
                explain: TI,
                explainOnce: HI
              }), void 0 !== SI.status.baf2RxLayout && My(SI.status) && (0, Ga.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Ga.jsx)(jy, {
                  status: SI.status,
                  store: XI,
                  readOnly: !1,
                  bare: !0
                }), (0, Ga.jsx)(Zy, {
                  status: SI.status,
                  store: XI,
                  busy: SI.busy.has("fill")
                })]
              })]
            }) : (0, Ga.jsxs)(Ga.Fragment, {
              children: [(0, Ga.jsx)(vT, {
                view: SI,
                store: XI,
                keepSize: zI ? () => {
                  BI(!1)
                } : void 0
              }), oS(SI.dims, SI.status.baf2RxDims) && (0, Ga.jsx)(cT, {
                need: SI.status.baf2RxNeed,
                explain: TI
              }), (0, Ga.jsx)(jy, {
                status: SI.status,
                store: XI,
                readOnly: !1
              })]
            }), vI && (0, Ga.jsx)(Vy, {
              id: "baf2ResizeTitle",
              title: `${nT}rxResizeConfirmTitle`,
              body: `${nT}rxResizeConfirmBody`,
              yes: `${nT}rxChangeSize`,
              cancel: () => {
                cI(!1)
              },
              confirm: () => {
                cI(!1), BI(!0)
              }
            })]
          })]
        })
      })
    }
    class MT {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(II) {
        this.view = II;
        for (const LI of this.listeners) LI()
      }
      get() {
        return this.view
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function NT(II) {
      let {
        requests: LI,
        store: eI,
        power: XI,
        water: aI,
        reactor: KI,
        battery: SI,
        collider: fI,
        terminal: GI,
        quests: uI,
        tutorial: yI,
        close: TI,
        leave: HI,
        askIslands: vI,
        showCore: cI,
        openSocial: JI
      } = II;
      const {
        userContext: BI
      } = (0, TS.d)(), hI = yS.featureFlags.useSocialFeatures && BI.isLoggedIn(), [pI, zI] = (0, AI.useState)((() => eI.get()));
      (0, AI.useEffect)((() => eI.subscribe((() => {
        zI(eI.get())
      }))), [eI]);
      const dI = "islands" === (null === pI || void 0 === pI ? void 0 : pI.kind) ? pI.backToCore : void 0;
      return (0, Ga.jsxs)(tK, {
        requests: LI,
        children: ["core" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(qu, {
          view: pI.core,
          close: TI,
          askIslands: vI
        }), "dropMap" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(bu, {
          message: pI.dropMap,
          quests: uI,
          close: TI,
          leave: HI
        }), "islands" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(vy, {
          message: pI.islands,
          arrivedAtMs: pI.arrivedAtMs,
          close: dI ? () => {
            cI(dI)
          } : TI,
          leave: HI,
          openSocial: hI ? JI : null
        }), "quests" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(yu, {
          store: uI,
          tutorial: yI,
          close: TI
        }), "transfer" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(OG, {
          message: pI.transfer,
          arrivedAtMs: pI.arrivedAtMs,
          close: TI,
          leave: HI
        }), "power" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(vK, {
          store: XI,
          close: TI
        }), "water" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(qK, {
          store: aI,
          close: TI
        }), "reactor" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(OT, {
          store: KI,
          close: TI
        }), "battery" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(BT, {
          store: SI,
          close: TI
        }), "collider" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(gf, {
          store: fI,
          close: TI
        }), "terminal" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, Ga.jsx)(Uy, {
          store: GI,
          close: TI,
          send: II => {
            LI.send(KL, II)
          }
        })]
      })
    }
    var ZT = eI(65578);

    function jT(II, LI) {
      return II.distSq - LI.distSq
    }
    class QT {
      constructor() {
        this.list = [], this.pool = []
      }
      add(II, LI, eI, AI) {
        let XI = this.pool[this.list.length];
        XI || (XI = {
          x: 0,
          y: 0,
          distSq: 0,
          element: LI,
          liftRem: eI,
          dot: AI
        }, this.pool.push(XI)), XI.x = II.x, XI.y = II.y, XI.distSq = II.distSq, XI.element = LI, XI.liftRem = eI, XI.dot = AI, this.list.push(XI)
      }
    }
    class iT {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = II, this.sizes = new WeakMap, this.observer = new ResizeObserver((II => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const LI of II) {
            const II = LI.borderBoxSize[0];
            "dot" !== LI.target.dataset.crowded && 0 !== II.inlineSize && 0 !== II.blockSize && this.sizes.set(LI.target, {
              width: II.inlineSize,
              height: II.blockSize
            })
          }
        })), this.remPx = 16, this.my = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Xp = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Xp)
      }
      observe(II) {
        this.observer.observe(II)
      }
      unobserve(II) {
        this.observer.unobserve(II)
      }
      run(II) {
        const LI = II.list;
        LI.sort(jT);
        const eI = this.pxPerVw,
          AI = this.pxPerVh;
        this.my.length = 0, this.hud && this.my.push(...this.hud.boxes(performance.now()));
        for (const aI of LI) {
          var XI;
          const II = this.sizes.get(aI.element);
          let LI = "no";
          if (II && II.width > 0) {
            const XI = aI.x * eI,
              KI = aI.y * AI - aI.liftRem * this.remPx;
            this.fit(XI, KI, II.width, II.height) || (LI = aI.dot && this.fit(XI, KI, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (XI = aI.element.dataset.crowded) && void 0 !== XI ? XI : "no") !== LI && ("no" === LI ? delete aI.element.dataset.crowded : aI.element.dataset.crowded = LI), "hidden" !== LI && (0, ZT.b)(aI.element, aI.x, aI.y)
        }
        LI.length = 0
      }
      fit(II, LI, eI, AI) {
        const XI = II - eI / 2,
          aI = II + eI / 2,
          KI = LI - AI,
          SI = this.my;
        for (let fI = 0; fI < SI.length; fI += 4)
          if (XI < SI[fI + 1] - 2 && aI > SI[fI] + 2 && KI < SI[fI + 3] - 2 && LI > SI[fI + 2] + 2) return !1;
        return SI.push(XI, aI, KI, LI), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Xp)
      }
    }
    const VT = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class ET {
      constructor() {
        this.cards = VT.map((II => document.getElementsByClassName(II))), this.watched = VT.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(II) {
        II - this.refreshedAt > 1e3 && (this.refreshedAt = II, this.stale = !0);
        for (let eI = 0; eI < this.cards.length; eI++) {
          var LI;
          const II = null !== (LI = this.cards[eI][0]) && void 0 !== LI ? LI : null;
          II !== this.watched[eI] && this.watch(eI, II)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let II = 0; II < this.watched.length; II++) this.watch(II, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const II = this.list;
        II.length = 0;
        for (const LI of this.watched) {
          if (!LI || LI.closest(".NoRoom")) continue;
          const eI = LI.getBoundingClientRect();
          let AI = eI.top,
            XI = eI.bottom;
          if (LI === this.watched[0] && this.hud) {
            const II = this.hud.getBoundingClientRect();
            AI = Math.max(AI, II.top), XI = Math.min(XI, II.bottom)
          }
          eI.width > 0 && XI > AI && II.push(eI.left, eI.right, AI, XI)
        }
      }
      watch(II, LI) {
        const eI = this.watched[II];
        var AI, XI;
        (eI && this.sizes.unobserve(eI), this.watched[II] = LI, this.stale = !0, LI && this.sizes.observe(LI), 0 === II) && (null === (AI = this.hud) || void 0 === AI || AI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (XI = null === LI || void 0 === LI ? void 0 : LI.closest(".Baf2QuestHud")) && void 0 !== XI ? XI : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var xT = eI(65586);
    class YT {
      constructor(II) {
        this.onElement = II, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(II) {
        const LI = [];
        for (let eI = 0; eI + 4 < II.length; eI += 5) {
          const AI = [II[eI], II[eI + 1], II[eI + 2]];
          LI.push({
            key: AI.join(","),
            pos: AI,
            status: rA[II[eI + 3]],
            kind: BL[II[eI + 4]]
          })
        }
        this.markers = LI, this.keys = new Set(LI.map((II => {
          let {
            key: LI
          } = II;
          return LI
        }))), this.notify()
      }
      covers(II) {
        return this.keys.has(II)
      }
      get() {
        return this.markers
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      bind(II) {
        let LI = this.refs.get(II);
        return LI || (LI = LI => {
          const eI = this.elements.get(II);
          var AI, XI;
          eI && (null === (AI = this.onElement) || void 0 === AI || AI.call(this, eI, !1));
          LI ? (this.elements.set(II, LI), null === (XI = this.onElement) || void 0 === XI || XI.call(this, LI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, LI)), LI
      }
      onAfterRender(II, LI, eI) {
        for (const AI of this.markers) {
          const XI = this.elements.get(AI.key);
          if (!XI) continue;
          const aI = (0, xT.b)(XI, II, LI, AI.pos, 1.05, 24);
          aI && eI.add(aI, XI, .45, !0)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    const rT = {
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
    const RT = (0, AI.memo)((function(II) {
        let {
          status: LI,
          kind: eI,
          bindRef: AI
        } = II;
        const {
          t: XI
        } = (0, HX.C)(), aI = function(II, LI) {
          var eI;
          if ("noFuel" === II) {
            var AI, XI;
            const II = null === (AI = wL[LI]) || void 0 === AI || null === (XI = AI.fuels) || void 0 === XI ? void 0 : XI.find((II => qL.includes(II)));
            return null !== II && void 0 !== II ? II : rT.noFuel
          }
          return void 0 !== (null === (eI = wL[LI]) || void 0 === eI ? void 0 : eI.cryoMade) ? "noOutlet" === II ? "Fluid Pipe" : "noInput" === II ? "Biomass" : rT[II] : rT[II]
        }(LI, eI);
        return (0, Ga.jsxs)("div", {
          className: GX()("Baf2StallMarker", LI),
          ref: AI,
          hidden: !0,
          children: [aI && (0, Ga.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Ga.jsx)(cX.b, {
              itemName: aI,
              amount: 0
            })
          }), (0, Ga.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === LI ? "?" : "!"
          }), (0, Ga.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: XI(`buildAFactory2Game:stallTag_${LI}`)
          })]
        })
      })),
      qT = (0, AI.memo)((function(II) {
        let {
          controller: LI
        } = II;
        const [eI, XI] = (0, AI.useState)((() => LI.get()));
        return (0, AI.useEffect)((() => (XI(LI.get()), LI.subscribe((() => {
          XI(LI.get())
        })))), [LI]), (0, Ga.jsx)("div", {
          className: "Baf2StallMarkers",
          children: eI.map((II => (0, Ga.jsx)(RT, {
            status: II.status,
            kind: II.kind,
            bindRef: LI.bind(II.key)
          }, II.key)))
        })
      })),
      tT = ae.i + 150;
    class gT {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(II, LI) {
        const eI = LI - II;
        null === this.offset || eI < this.offset ? this.offset = eI : this.offset = Math.min(eI, this.offset + .02 * (LI - this.sampledAt)), this.sampledAt = LI
      }
      toLocal(II) {
        var LI;
        return II + (null !== (LI = this.offset) && void 0 !== LI ? LI : 0) + tT
      }
    }
    var PT = eI(65595);
    const bT = 15 * Math.PI / 180,
      kT = Math.SQRT2,
      oT = [4, 2];

    function IH(II, LI) {
      const eI = [1 / 0, 1 / 0, 1 / 0],
        AI = [-1 / 0, -1 / 0, -1 / 0];
      for (const fI of II)
        for (let II = 0; II < 3; II++) eI[II] = Math.min(eI[II], fI[II]), AI[II] = Math.max(AI[II], fI[II]);
      const XI = (eI[0] + AI[0]) / 2,
        aI = (eI[1] + AI[1]) / 2,
        KI = (eI[2] + AI[2]) / 2;
      let SI = 0;
      for (const fI of II) SI = Math.max(SI, Math.hypot(fI[0] - XI, fI[1] - aI, fI[2] - KI));
      return {
        x: XI,
        y: aI,
        z: KI,
        r: SI + LI
      }
    }

    function LH(II, LI, eI) {
      const AI = LI.x - II.x,
        XI = LI.y - II.y,
        aI = LI.z - II.z,
        KI = Math.sqrt(AI * AI + XI * XI + aI * aI);
      if (KI <= LI.r + 8) return 1;
      const SI = LI.r / KI,
        fI = Math.sqrt(1 - SI * SI),
        GI = fI < -II.cosHalf,
        uI = (AI * II.dx + XI * II.dy + aI * II.dz) / KI;
      if (!GI && uI < II.cosHalf * fI - II.sinHalf * SI) return 0;
      const yI = eI * kT * II.frameMs * II.pxPerBlock / (KI - LI.r);
      for (let TI = 0; TI < oT.length; TI++)
        if (yI * oT[TI] <= 1) return oT[TI];
      return 1
    }

    function eH(II, LI) {
      return {
        name: II,
        at: LI,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const AH = [0, 0, 0];

    function XH(II, LI, eI) {
      let [, AI, XI, aI, KI, SI] = LI;
      const fI = ae.f * (null !== KI && void 0 !== KI ? KI : 1),
        GI = [];
      for (let HI = 0; HI < AI.length; HI += 3) GI.push([AI[HI] + .5, AI[HI + 1] + .65, AI[HI + 2] + .5]);
      const uI = [];
      for (let HI = 0; HI < GI.length - 1; HI++) {
        const [II, LI] = [GI[HI], GI[HI + 1]];
        uI.push([(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2])
      }
      const yI = GI.slice(1, -1),
        TI = new Uint8Array(yI.length);
      for (const HI of null !== SI && void 0 !== SI ? SI : []) TI[HI >> 1] |= 1 & HI ? 2 : 1;
      return {
        island: II,
        length: yI.length,
        loop: aI,
        cellsPerMs: fI,
        edges: uI,
        eD: yI,
        bounds: IH([...uI, ...yI], .3),
        changed: !0,
        culled: !1,
        hide: TI,
        items: XI.map((II => {
          let [LI, AI] = II;
          return eH(LI, (0, ae.z)(LI, AI, eI, fI).at)
        }))
      }
    }

    function aH(II, LI) {
      const {
        items: eI
      } = II;
      if (0 === eI.length) return;
      const AI = II.length / II.cellsPerMs,
        XI = Math.floor((LI - eI[0].at) / AI) - 1;
      if (XI > 0)
        for (const aI of eI) aI.at += XI * AI
    }

    function KH(II, LI) {
      const eI = Math.min(Math.floor(LI), II.length - 1),
        AI = II.hide[eI];
      return 0 !== AI && 0 !== (AI & (LI - eI < .5 ? 1 : 2))
    }

    function SH(II, LI) {
      const eI = Math.min(Math.floor(LI), II.length - 1),
        AI = LI - eI,
        XI = AI < .5,
        aI = XI ? II.edges[eI] : II.eD[eI],
        KI = XI ? II.eD[eI] : II.edges[eI + 1],
        SI = XI ? 2 * AI : 2 * AI - 1;
      AH[0] = aI[0] + (KI[0] - aI[0]) * SI, AH[1] = aI[1] + (KI[1] - aI[1]) * SI, AH[2] = aI[2] + (KI[2] - aI[2]) * SI
    }
    const fH = Math.PI / 4;
    class GH {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new gT, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Xp = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(II) {
        const LI = performance.now();
        this.clock.sample(II.baf2BeltLinesAt, LI), this.queue(II.baf2BeltLinesAt, II, 0, null, null, 0), this.applyDue(LI)
      }
      onMoves(II) {
        const LI = performance.now(),
          eI = II.baf2BeltMovesAt;
        this.clock.sample(eI, LI);
        for (const [AI, XI, aI, KI] of II.baf2BeltMoveList) null === XI ? this.queue(eI - aI, null, AI, null, null, null !== KI && void 0 !== KI ? KI : 0) : this.queue(eI - aI, null, AI, XI, null !== KI && void 0 !== KI ? KI : null, 0);
        this.applyDue(LI)
      }
      start(II) {
        this.pool = new PT.b(II, {
          scale: .3,
          yaw: fH
        }, 64), this.Xp(), window.addEventListener("resize", this.Xp)
      }
      onAfterRender(II) {
        const {
          pool: LI
        } = this;
        if (!LI) return;
        const eI = performance.now(),
          AI = eI - this.lastRenderAt;
        this.lastRenderAt = eI, AI < 100 && (this.frameMs += .1 * (AI - this.frameMs));
        const XI = eI + this.frameMs;
        this.applyDue(XI);
        const aI = II.cameraPosition,
          KI = LI.follow(aI);
        this.setView(II, aI);
        const SI = this.frame++;
        for (let fI = 0; fI < this.shown.length; fI++) {
          const II = this.shown[fI],
            eI = LH(this.view, II.bounds, II.cellsPerMs),
            AI = II.culled && 0 !== eI;
          if (II.culled = 0 === eI, !KI && !II.changed && !AI && (0 === eI || (SI + fI) % eI !== 0)) continue;
          II.changed = !1, II.loop && (aH(II, XI), (0, ae.u)(II.items, II.length, XI, II.cellsPerMs));
          let aI = II.length;
          for (let SI = 0; SI < II.items.length; SI++) {
            const eI = II.items[SI],
              AI = (0, ae.B)(eI.at, aI, XI, II.cellsPerMs);
            if (aI = AI - ae.n, KH(II, AI)) {
              null === eI.kind || eI.hidden || (eI.kind.hide(eI.slot), eI.hidden = !0);
              continue
            }
            let fI = eI.kind;
            if (null === fI) {
              if (fI = LI.kindOf(eI.name), null === fI) continue;
              eI.kind = fI, eI.slot = fI.take(), eI.hidden = !0, eI.drawn = NaN
            } else if (AI === eI.drawn && !eI.hidden && !KI) continue;
            SH(II, AI), fI.write(eI.slot, AH[0], AH[1], AH[2]), eI.hidden = !1, eI.drawn = AI
          }
        }
        LI.commit()
      }
      dispose() {
        var II;
        window.removeEventListener("resize", this.Xp), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (II = this.pool) || void 0 === II || II.dispose(), this.pool = null
      }
      setView(II, LI) {
        const {
          cameraDir: eI,
          lastDir: AI
        } = this, XI = II.cameraDirection;
        for (let uI = 0; uI < 3; uI++) AI[uI] = eI[uI], eI[uI] = XI[uI];
        const aI = eI[0] * AI[0] + eI[1] * AI[1] + eI[2] * AI[2],
          KI = Number.isNaN(aI) ? 0 : Math.acos(Math.min(1, Math.max(-1, aI))),
          {
            width: SI,
            height: fI
          } = this,
          GI = II.tanHalfFovX;
        ! function(II, LI, eI, AI, XI, aI, KI) {
          let SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          II.x = LI[0], II.y = LI[1], II.z = LI[2], II.dx = eI[0], II.dy = eI[1], II.dz = eI[2];
          const fI = Math.min(Math.PI, Math.atan(Math.sqrt(AI * AI + XI * XI)) + bT + SI);
          II.cosHalf = Math.cos(fI), II.sinHalf = Math.sin(fI), II.pxPerBlock = aI / (2 * XI), II.frameMs = KI
        }(this.view, LI, eI, GI, GI * fI / SI, fI * window.devicePixelRatio, this.frameMs, KI)
      }
      queue(II, LI, eI, AI, XI, aI) {
        const KI = Math.max(this.clock.toLocal(II), this.lastPendingAt);
        this.lastPendingAt = KI, this.pending.push({
          at: KI,
          lines: LI,
          line: eI,
          name: AI,
          pos: XI,
          idx: aI
        })
      }
      applyDue(II) {
        const {
          pending: LI
        } = this;
        for (; this.pendingHead < LI.length && LI[this.pendingHead].at <= II;) {
          const II = LI[this.pendingHead++];
          if (II.lines) this.applyLines(II.lines, II.at), II.lines = null;
          else {
            const LI = this.lines.get(II.line);
            LI && this.applyMove(LI, II, II.at)
          }
        }
        this.pendingHead === LI.length ? (LI.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > LI.length && (LI.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(II, LI) {
        this.clearIsland(II.baf2BeltIsland);
        for (const eI of II.baf2BeltLineList) this.lines.set(eI[0], XH(II.baf2BeltIsland, eI, LI));
        this.shown = [...this.lines.values()]
      }
      applyMove(II, LI, eI) {
        let {
          name: AI,
          pos: XI,
          idx: aI
        } = LI;
        II.changed = !0, II.loop && (aH(II, eI), (0, ae.u)(II.items, II.length, eI, II.cellsPerMs)), null !== AI && null !== XI ? (0, ae.y)(II.items, II.length, eH(AI, eI), XI, eI, II.cellsPerMs) : null !== AI ? II.items.push(eH(AI, eI)) : II.items.length > aI && this.release((0, ae.E)(II.items, II.length, eI, II.cellsPerMs, aI))
      }
      clearIsland(II) {
        for (const [LI, eI] of this.lines)
          if (eI.island === II) {
            for (const II of eI.items) this.release(II);
            this.lines.delete(LI)
          }
      }
      release(II) {
        null !== II.kind && (II.kind.release(II.slot), II.kind = null, II.slot = -1, II.hidden = !0, II.drawn = NaN)
      }
    }
    var uH = eI(42380),
      yH = eI(65602);

    function TH(II) {
      let {
        depth: LI,
        store: eI,
        t: XI
      } = II;
      const aI = function(II) {
        const [LI, eI] = (0, AI.useState)(II.lastPlayerY());
        return (0, MG.i)(wX, eI), (0, AI.useEffect)((() => {
          eI(II.lastPlayerY())
        }), [II]), LI
      }(eI);
      if (null === aI) return null;
      const [KI, SI] = LI, fI = aI > KI ? KI : null !== SI && aI < SI ? SI : null, GI = {
        y: Ka(aI),
        target: null === fI ? "" : Ka(fI)
      };
      return (0, Ga.jsx)("span", {
        className: GX()("Baf2QuestDepth", {
          Reached: null === fI
        }),
        children: XI(`${QG}${null===fI?"questDepthReached":"questDepth"}`, GI)
      })
    }

    function HH(II) {
      let {
        also: LI,
        view: eI,
        t: AI
      } = II;
      return (0, Ga.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Ga.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ga.jsx)("strong", {
            children: AI(`${QG}questAlsoDownHere`)
          }), (0, Ga.jsx)("span", {
            className: "Baf2QuestChips",
            children: LI.map((II => {
              let [LI, XI, aI, KI] = II;
              return (0, Ga.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": AI(`${QG}questAlsoItem`, {
                  item: VG(AI, eI.itemNames[LI], LI),
                  have: String(XI),
                  need: String(aI)
                }),
                children: [(0, Ga.jsx)(YG, {
                  item: LI
                }), (0, Ga.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${XI}/${aI}`
                }), null !== KI && (0, Ga.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: AI(`${QG}questAlsoDepth`, {
                    y: Ka(KI)
                  })
                })]
              }, LI)
            }))
          })]
        })]
      })
    }

    function vH(II) {
      const LI = II.firstElementChild,
        eI = LI ? LI.scrollHeight - LI.clientHeight : 0;
      return II.getBoundingClientRect().height + Math.max(0, eI)
    }

    function cH(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (LI.every((LI => LI.bottom <= II))) return II;
      let AI = 0;
      for (const {
          bottom: XI
        }
        of LI) {
        if (XI > II + eI || XI <= AI) continue;
        LI.some((II => II.top < XI - .5 && II.bottom > XI + .5)) || (AI = XI)
      }
      return AI > 0 ? AI : II
    }

    function JH(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      const eI = II.getBoundingClientRect().top,
        AI = [],
        XI = document.createTreeWalker(LI, NodeFilter.SHOW_TEXT),
        aI = document.createRange(),
        KI = II => {
          II.height > 0 && AI.push({
            top: II.top - eI,
            bottom: II.bottom - eI
          })
        };
      for (let GI = XI.nextNode(); GI; GI = XI.nextNode()) {
        var SI, fI;
        if (null !== (SI = GI.textContent) && void 0 !== SI && SI.trim() && (null === (fI = GI.parentElement) || void 0 === fI || !fI.closest(".Baf2QuestStepMark"))) {
          aI.selectNodeContents(GI);
          for (const II of aI.getClientRects()) KI(II)
        }
      }
      for (const GI of LI.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) KI(GI.getBoundingClientRect());
      return AI
    }
    var BH = eI(6254),
      hH = eI(6744);

    function pH(II) {
      let {
        expanded: LI,
        inventoryOpen: eI,
        children: XI
      } = II;
      const aI = (0, AI.useRef)(null);
      return (0, AI.useEffect)((() => {
        const II = aI.current,
          AI = null === II || void 0 === II ? void 0 : II.closest(".RightElements"),
          XI = null === II || void 0 === II ? void 0 : II.firstElementChild;
        if (!II || !AI || !XI) return;
        const KI = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          SI = `${KI}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, yH.e)(SI, [AI, XI], (() => {
          const aI = [...document.querySelectorAll(KI)];
          if (0 === aI.length && !(0, hH.h)()) return;
          const SI = AI.getBoundingClientRect(),
            fI = 0 === aI.length ? SI.top : Math.max(...aI.map((II => II.getBoundingClientRect().bottom))),
            GI = eI ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (GI) {
            const LI = parseFloat(getComputedStyle(XI).marginLeft) + parseFloat(getComputedStyle(XI).marginRight),
              eI = SI.right - GI.getBoundingClientRect().right - 8 - LI;
            II.style.setProperty("--baf2-quest-room", `${eI}px`), II.classList.toggle("NoRoom", eI < 150)
          } else II.style.removeProperty("--baf2-quest-room"), II.classList.remove("NoRoom");
          const uI = fI - SI.top + 8,
            yI = function(II, LI, eI) {
              const AI = LI.getBoundingClientRect(),
                XI = II.getBoundingClientRect(),
                aI = (0, BH.i)(XI.left, XI.right, AI.top + eI);
              if (null !== aI && aI < AI.bottom) return aI - AI.top;
              return AI.height - (parseFloat(getComputedStyle(LI).paddingBottom) || 0)
            }(II, AI, uI) - 8,
            TI = window.innerHeight / 2 - SI.top;
          II.classList.remove("Tight");
          const HI = vH(XI),
            {
              top: vI,
              maxHeight: cI
            } = function(II, LI, eI, AI, XI) {
              const aI = Math.min(eI, Math.max(0, LI - II)),
                KI = XI ? II : Math.max(II, Math.min(AI - aI / 2, LI - aI));
              return {
                top: KI,
                maxHeight: Math.max(0, LI - KI)
              }
            }(uI, yI, HI, TI, (0, fa.e)());
          let JI = cI;
          if (!LI && HI > cI) {
            JI = HI <= cI + 8 ? HI : cH(cI, JH(XI), 8);
            const LI = XI.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (LI && JH(XI, LI).some((II => II.bottom > JI))) {
              II.classList.add("Tight");
              const LI = vH(XI);
              JI = LI <= cI + 8 ? LI : cH(cI, JH(XI), 8)
            }
          }
          II.style.top = `${vI}px`, II.style.maxHeight = `${JI}px`
        }))
      }), [eI, LI]), (0, Ga.jsx)("div", {
        ref: aI,
        className: GX()("Baf2QuestHud", {
          Expanded: LI
        }),
        children: XI
      })
    }

    function zH(II) {
      let {
        amount: LI,
        t: eI
      } = II;
      return (0, Ga.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Ga.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Ga.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: eI(`${QG}questStepsDone`, {
            amount: String(LI)
          })
        })]
      })
    }

    function dH(II) {
      let {
        pulse: LI
      } = II;
      return 0 === LI ? null : (0, Ga.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, LI)
    }

    function CH(II) {
      var LI;
      let {
        store: eI
      } = II;
      const XI = (0, MG.m)(CX, eI.get()),
        [aI, KI] = (0, AI.useState)(!1),
        {
          t: SI
        } = (0, HX.C)(),
        fI = (0, fa.h)(),
        GI = (0, KX.l)(),
        uI = "inventory" === (0, SX.t)(GI),
        yI = GI.length > 0 && !uI;
      if (! function(II) {
          return null !== II.name || null !== II.side
        }(XI) || yI || "off" === XI.tutorial) return null;
      const TI = lX(XI.rows),
        HI = TI.filter((II => II.done)).length,
        vI = function(II, LI) {
          const eI = OX(II);
          let AI = 0;
          return II.filter(((II, XI) => !!II.justFinished || !(II.done || XI < eI || AI > LI) && (AI++, !0)))
        }(XI.rows, fI ? 0 : 2),
        cI = fI ? vI : function(II, LI) {
          const eI = LI.filter((II => !II.justFinished));
          if (eI.length < 2) return [...LI];
          const AI = II.indexOf(eI[0]),
            XI = II.indexOf(eI[eI.length - 1]),
            aI = new Set(lX(II));
          return II.filter(((II, eI) => LI.includes(II) || II.done && aI.has(II) && eI > AI && eI < XI))
        }(XI.rows, vI),
        JI = aI ? XI.rows : cI,
        BI = aI || fI ? [] : function(II, LI) {
          const eI = new Array(LI.length + 1).fill(0),
            AI = new Set(lX(II));
          let XI = 0;
          for (const aI of II) XI < LI.length && aI === LI[XI] ? XI++ : aI.done && AI.has(aI) && eI[XI]++;
          return eI
        }(XI.rows, cI),
        hI = aI || cI.length < XI.rows.length || null !== XI.reward,
        pI = FX(XI),
        zI = pI ? SI(`${QG}questLineComplete`) : XI.tier ? qG(SI, XI.tier) : SI(`${QG}currentQuest`),
        dI = function(II) {
          var LI, eI;
          if (FX(II)) return null;
          const AI = null === (LI = II.chapters) || void 0 === LI ? void 0 : LI.find((LI => {
            let [eI] = LI;
            return eI === II.tier
          }));
          if (!AI) return null;
          const XI = AI[1].filter((II => !II[4]));
          if (0 === XI.length) return null;
          const aI = null === (eI = II.name) || void 0 === eI ? void 0 : eI[0],
            KI = II => XI.findIndex((LI => LI[0] === aI && (!II || !LI[3]))),
            SI = KI(!0),
            fI = SI >= 0 ? SI : KI(!1);
          if (fI >= 0) return [fI + 1, XI.length];
          const GI = XI.filter((II => II[3])).length;
          return [Math.min(GI + 1, XI.length), XI.length]
        }(XI);
      return (0, Ga.jsx)(uH.h, {
        placement: "topRight",
        children: (0, Ga.jsx)(pH, {
          expanded: aI,
          inventoryOpen: uI,
          children: (0, Ga.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: iG,
            children: [null !== XI.name && (0, Ga.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Ga.jsx)(dH, {
                pulse: XI.pulse
              }), (0, Ga.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Ga.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [zI, dI && (0, Ga.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": SI(`${QG}questPlaceLabel`, {
                      n: String(dI[0]),
                      total: String(dI[1])
                    }),
                    children: SI(`${QG}questPlace`, {
                      n: String(dI[0]),
                      total: String(dI[1])
                    })
                  }), XI.tier && XI.core && !pI && (0, Ga.jsx)(tG, {
                    core: XI.core,
                    t: SI
                  })]
                })
              }), (0, Ga.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: SI(`${QG}${XI.name[0]}`, EG(XI.name[1]))
              }), (TI.length > 1 || hI) && (0, Ga.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [TI.length > 1 && (0, Ga.jsx)(gG, {
                  rows: TI,
                  t: SI
                }), hI && (0, Ga.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": aI,
                  onClick: () => {
                    KI(!aI)
                  },
                  children: [(0, Ga.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: SI(`${QG}questStepsToggle`, {
                      done: String(HI),
                      total: String(TI.length)
                    })
                  }), (0, Ga.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: aI ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Ga.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [JI.map(((II, LI) => {
                  var aI;
                  const KI = II.current && XI.depth;
                  return (0, Ga.jsxs)(AI.Fragment, {
                    children: [(null !== (aI = BI[LI]) && void 0 !== aI ? aI : 0) > 0 && (0, Ga.jsx)(zH, {
                      amount: BI[LI],
                      t: SI
                    }), (0, Ga.jsx)(PG, {
                      row: II,
                      view: XI,
                      t: SI,
                      extra: KI && (0, Ga.jsx)(TH, {
                        depth: KI,
                        store: eI,
                        t: SI
                      })
                    })]
                  }, II.id)
                })), (null !== (LI = BI[JI.length]) && void 0 !== LI ? LI : 0) > 0 && (0, Ga.jsx)(zH, {
                  amount: BI[JI.length],
                  t: SI
                }), XI.also.length > 0 && (0, Ga.jsx)(HH, {
                  also: XI.also,
                  view: XI,
                  t: SI
                })]
              }), aI && XI.reward && (0, Ga.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [SI(`${QG}questReward`), (0, Ga.jsx)(YG, {
                  item: XI.reward
                }), VG(SI, XI.itemNames[XI.reward], XI.reward)]
              })]
            }), XI.side && (0, Ga.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [sX(XI, Date.now()) && (0, Ga.jsx)(dH, {
                pulse: XI.sideCameUpAt
              }), (0, Ga.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: SI(`${QG}questSide`)
              }), (0, Ga.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: SI(`${QG}${XI.side.name[0]}`, EG(XI.side.name[1]))
              }), (0, Ga.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Ga.jsx)(PG, {
                  row: XI.side.row,
                  view: XI,
                  t: SI
                })
              })]
            })]
          })
        })
      })
    }
    const wH = "baf2ToastView";
    class mH {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = II, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: II,
          holdMs: LI
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const II = this.dropCovered();
          II && this.show(II.message, II.holdMs)
        }), 250));
        const eI = this.dropCovered();
        null !== eI && (eI.holdMs > 0 || "baf2ToastCelebrate" === eI.message.baf2ToastStyle) && "baf2ToastCelebrate" !== II.baf2ToastStyle && this.show(eI.message, eI.holdMs);
        const AI = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== II.baf2ToastStyle && AI > 0) return this.pending = {
          message: II,
          holdMs: LI
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const II = this.pending;
          this.pending = null, II && this.present(II.message, II.holdMs)
        }), AI));
        this.present(II, LI)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(II, LI) {
        this.clearTimers(), this.pending = null;
        const eI = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: II.baf2ToastText,
          style: II.baf2ToastStyle,
          swapped: eI,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === II.baf2ToastStyle ? 1500 : LI), this.zy();
        const AI = Math.min(8e3, Math.max(1e3, II.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), AI)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.zy(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zy()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const II = this.covering;
        return this.covering = null, II
      }
      zy() {
        pX.i.zy(wH, this.view, !0)
      }
    }
    var UH = eI(97);
    const sH = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function WH(II) {
      let {
        store: LI
      } = II;
      const eI = (0, MG.m)(wH, LI.get()),
        AI = null !== (0, KX.o)(),
        XI = eI && (0, Ga.jsxs)("div", {
          className: GX()("Baf2Toast", sH[eI.style], {
            Swapped: eI.swapped,
            Leaving: eI.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === eI.style && (0, Ga.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Ga.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Ga.jsx)(JX.b, {
              text: eI.text
            })
          })]
        }, eI.id);
      return AI ? (0, UH.createPortal)((0, Ga.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: XI
      }), document.body) : (0, Ga.jsx)(uH.h, {
        children: XI
      })
    }
    const FH = "baf2AreaView";
    class lH {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(II, LI) {
        LI && function(II) {
          return "home" === II.baf2AreaPlace && void 0 !== II.baf2AreaNameText
        }(II) ? this.held = II : this.show(II)
      }
      release() {
        const II = this.held;
        null !== II && this.show(II)
      }
      show(II) {
        this.clearTimer(), this.held = null;
        const LI = void 0 === II.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: II,
          ms: LI
        }, this.zy(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.zy()
        }), LI)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      zy() {
        pX.i.zy(FH, this.view, !0)
      }
    }

    function nH(II) {
      var LI;
      let {
        store: eI
      } = II;
      const {
        t: AI
      } = (0, HX.C)(), XI = (0, MG.m)(FH, eI.get());
      if (!XI) return null;
      const {
        area: aI
      } = XI, KI = aI.baf2AreaResetMinutes;
      return (0, Ga.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": aI.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${XI.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ga.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), aI.baf2AreaHeading && (0, Ga.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: AI(aI.baf2AreaHeading)
        }), (0, Ga.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (LI = aI.baf2AreaNameText) && void 0 !== LI ? LI : AI(aI.baf2AreaName)
        }), aI.baf2AreaNote && (0, Ga.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: AI(aI.baf2AreaNote)
        }), void 0 !== KI && (0, Ga.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: AI("buildAFactory2Game:areaWildsReset", {
            time: Sa(AI, 60 * KI)
          })
        })]
      }, XI.id)
    }
    const DH = "baf2GearGauge";
    class OH {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      vT(II) {
        var LI;
        if (this.clearLinger(), null === II.gearPowerKind) return void this.set(null);
        const eI = "jetpack" === II.gearPowerKind && (AI = II.gearChargeState, XI = II.gearCharge, "flying" === AI || "charging" === AI || "outOfCharge" === AI || "ceiling" === AI || "offPlot" === AI || "noPower" === AI && XI <= 0);
        var AI, XI;
        const aI = !0 === (null === (LI = this.view) || void 0 === LI ? void 0 : LI.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          KI = eI || "jetpack" === II.gearPowerKind && aI;
        this.set({
          gauge: II,
          jetShown: KI
        }), KI && !eI && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(II) {
        this.view = II, pX.i.zy(DH, II, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const MH = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function NH(II) {
      let {
        store: LI
      } = II;
      const eI = (0, MG.m)(DH, LI.get());
      return eI ? "jetpack" === eI.gauge.gearPowerKind ? (0, Ga.jsx)(ZH, {
        view: eI
      }) : (0, Ga.jsx)(jH, {
        gauge: eI.gauge
      }) : null
    }

    function ZH(II) {
      let {
        view: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), {
        gauge: AI
      } = LI, XI = AI.gearChargeMax > 0 ? Math.max(0, Math.min(1, AI.gearCharge / AI.gearChargeMax)) : 0, aI = MH[AI.gearChargeState], KI = aI ? eI(aI) : null;
      return (0, Ga.jsxs)("div", {
        className: GX()("Baf2JetArc", {
          Shown: LI.jetShown,
          Low: XI < .2,
          Warm: XI >= .2 && XI < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - XI)
        },
        "aria-hidden": !LI.jetShown,
        children: [(0, Ga.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Ga.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: QH,
            pathLength: 100
          }), (0, Ga.jsx)("path", {
            className: "Baf2JetArcFill",
            d: QH,
            pathLength: 100
          })]
        }), (0, Ga.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * XI), "%"]
        }), KI && (0, Ga.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: KI
        })]
      })
    }

    function jH(II) {
      let {
        gauge: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), AI = function(II, LI) {
        switch (LI.gearPowerKind) {
          case "skyPack":
            return II("buildAFactory2Game:gearSkyPack", {
              charge: LI.gearCharge,
              max: LI.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return II("buildAFactory2Game:gearIslandDraw", {
              power: XL(LI.gearIslandPower),
              cost: XL(LI.gearCostPerUse)
            });
          case "barrier":
            return II("buildAFactory2Game:gearBarrier", {
              shield: Math.round(LI.gearCharge),
              max: LI.gearChargeMax,
              power: XL(LI.gearIslandPower)
            });
          default:
            return null
        }
      }(eI, LI);
      return null === AI ? null : (0, Ga.jsx)(uH.h, {
        children: (0, Ga.jsx)("div", {
          className: GX()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === LI.gearChargeState || "outOfCharge" === LI.gearChargeState
          }),
          role: "status",
          children: AI
        })
      })
    }
    const QH = (() => {
      const II = II => {
        const LI = II * Math.PI / 180;
        return `${(40*Math.cos(LI)).toFixed(2)} ${(40*Math.sin(LI)).toFixed(2)}`
      };
      return `M ${II(160)} A 40 40 0 1 1 ${II(380)}`
    })();
    class iH {
      constructor(II) {
        this.onElement = II, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      vT(II) {
        let LI = II.baf2LabelsReset || II.baf2LabelsIsland !== this.island;
        LI && (this.labels.clear(), this.island = II.baf2LabelsIsland);
        for (const [eI, AI, XI, aI, KI] of II.baf2LabelsList) {
          const II = `${eI},${AI},${XI}`,
            SI = this.labels.get(II);
          null === aI ? LI = this.labels.delete(II) || LI : SI && SI.item === aI && (SI.count === KI || SI.count >= 0 && KI >= 0) ? SI.count !== KI && (SI.count = KI, this.writeCount(II, KI)) : (this.labels.set(II, {
            key: II,
            pos: [eI, AI, XI],
            item: aI,
            count: KI
          }), this.writeCount(II, KI), LI = !0)
        }
        if (this.changes++, LI) {
          this.snapshot = [...this.labels.values()];
          for (const II of this.listeners) II()
        }
      }
      bindCount(II) {
        const LI = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${II}`;
        let eI = this.countRefs.get(LI);
        return eI || (eI = eI => {
          var AI, XI;
          eI ? (this.countElements.set(LI, eI), this.writeCount(II, null !== (AI = null === (XI = this.labels.get(II)) || void 0 === XI ? void 0 : XI.count) && void 0 !== AI ? AI : -1)) : (this.countElements.delete(LI), this.countRefs.delete(LI))
        }, this.countRefs.set(LI, eI)), eI
      }
      setCountWords(II) {
        this.countWords = II;
        for (const [LI, eI] of this.labels) this.writePart(`words|${LI}`, II(eI.count), eI.count)
      }
      writeCount(II, LI) {
        this.writePart(`bare|${II}`, aa(LI), LI), this.countElements.has(`words|${II}`) && this.writePart(`words|${II}`, this.countWords(LI), LI)
      }
      writePart(II, LI, eI) {
        const AI = this.countElements.get(II);
        if (!AI || eI < 0) return;
        const XI = AI.firstChild;
        XI && 3 === XI.nodeType && !XI.nextSibling ? XI.nodeValue !== LI && (XI.nodeValue = LI) : AI.textContent !== LI && (AI.textContent = LI)
      }
      list() {
        return this.snapshot
      }
      at(II) {
        return this.labels.get(`${II[0]},${II[1]},${II[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      bind(II) {
        let LI = this.refs.get(II);
        return LI || (LI = LI => {
          const eI = this.elements.get(II);
          var AI, XI;
          eI && (null === (AI = this.onElement) || void 0 === AI || AI.call(this, eI, !1));
          LI ? (this.elements.set(II, LI), null === (XI = this.onElement) || void 0 === XI || XI.call(this, LI, !0)) : (this.elements.delete(II), this.refs.delete(II))
        }, this.refs.set(II, LI)), LI
      }
      onAfterRender(II, LI, eI, AI) {
        for (const XI of this.snapshot) {
          const aI = this.elements.get(XI.key);
          if (!aI) continue;
          if (AI(XI.key)) {
            (0, ZT.d)(aI, !0);
            continue
          }
          const KI = (0, xT.b)(aI, II, LI, XI.pos, 1.1, 24);
          KI && eI.add(KI, aI, 0, !1)
        }
      }
    }
    const VH = (0, AI.memo)((function(II) {
        let {
          item: LI
        } = II;
        return (0, Ga.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Ga.jsx)(cX.b, {
            itemName: LI,
            amount: 0
          })
        })
      })),
      EH = (0, AI.memo)((function(II) {
        let {
          label: LI,
          bindRef: eI,
          countRef: AI,
          wordsRef: XI
        } = II;
        return (0, Ga.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: eI,
          hidden: !0,
          children: [(0, Ga.jsx)(VH, {
            item: LI.item
          }), LI.count >= 0 && (0, Ga.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Ga.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: XI
            }), (0, Ga.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: AI
            })]
          })]
        })
      })),
      xH = (0, AI.memo)((function(II) {
        let {
          store: LI
        } = II;
        const {
          t: eI
        } = (0, HX.C)(), [XI, aI] = (0, AI.useState)((() => LI.list()));
        return (0, AI.useEffect)((() => (aI(LI.list()), LI.subscribe((() => {
          aI(LI.list())
        })))), [LI]), (0, AI.useEffect)((() => {
          LI.setCountWords((II => eI("buildAFactory2Game:labelSiloCount", {
            count: aa(II)
          })))
        }), [LI, eI]), (0, Ga.jsx)("div", {
          className: "Baf2IslandLabels",
          children: XI.map((II => -2 === II.count ? null : (0, Ga.jsx)(EH, {
            label: II,
            bindRef: LI.bind(II.key),
            countRef: LI.bindCount(II.key),
            wordsRef: LI.bindCount(II.key, "words")
          }, II.key)))
        })
      })),
      YH = {
        read: () => !0,
        write: () => {}
      };

    function rH(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }

    function RH(II) {
      let [LI, eI, AI, XI, aI, KI, SI, fI, GI, uI, yI, TI] = II;
      const HI = void 0 === yI || void 0 === TI ? function(II) {
        return [Math.floor((II - 1) / 2), 0]
      }(aI) : [yI, TI];
      return {
        kind: 0 === fI ? "reactor" : "battery",
        box: De([LI, eI, AI], XI, aI, KI, SI, HI),
        formed: 1 === GI,
        level: uI
      }
    }
    class qH {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : YH;
        this.guideSetting = II, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = II.read()
      }
      vT(II) {
        var LI;
        const eI = new Map;
        for (const AI of II.baf2RxPlanList) {
          const II = RH(AI);
          eI.set(rH(II.box.ctrl), II)
        }
        this.plans = eI, this.layouts = new Map((null !== (LI = II.baf2RxLayouts) && void 0 !== LI ? LI : []).map((II => {
          let [LI, eI, AI, XI] = II;
          return [rH([LI, eI, AI]), XI]
        }))), this.predicted.clear(), II.baf2RxFormedAt && (this.formed = {
          ctrl: II.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const AI of [...this.startersOff]) {
          const II = eI.get(AI);
          II && !II.formed || this.startersOff.delete(AI)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((II => this.planByKey(II)))
      }
      planAt(II) {
        return this.planByKey(rH(II))
      }
      predictSize(II, LI) {
        this.predicted.set(rH(II), LI), this.changed()
      }
      unpredict(II) {
        this.predicted.delete(rH(II)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(II) {
        var LI;
        const eI = rH(II);
        return this.predicted.has(eI) ? null : null !== (LI = this.layouts.get(eI)) && void 0 !== LI ? LI : null
      }
      showsStarter(II) {
        return !this.startersOff.has(rH(II))
      }
      setStarter(II, LI) {
        const eI = rH(II);
        LI ? this.startersOff.delete(eI) : this.startersOff.add(eI), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(II) {
        this.guide = II, this.guideSetting.write(II), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(II) {
        const LI = this.plans.get(II);
        if (!LI) return null;
        const eI = this.predicted.get(II);
        return eI ? {
          ...LI,
          box: Me(LI.box, LI.kind, eI[0], eI[1], eI[2])
        } : LI
      }
      changed() {
        this.version++;
        for (const II of this.listeners) II()
      }
    }
    var tH = eI(896),
      gH = eI(65373);

    function PH(II, LI) {
      const eI = II.w - 2,
        AI = II.d - 2;
      return 1 === function(II, LI, eI, AI) {
        const [XI, aI, KI] = II;
        if (Number(XI <= 2) + Number(aI <= 2) + Number(KI <= 2) >= 2) return function(II, LI, eI) {
          return (II + LI + eI) % 2 === 0 ? 1 : 3
        }(LI, eI, AI);
        const [SI, fI] = XI >= aI && XI >= KI ? [eI, AI] : aI >= KI ? [LI, AI] : [LI, eI];
        return SI % 2 === 0 && fI % 2 === 0 ? 1 : 3
      }([eI, II.h - 2, AI], LI % eI, Math.floor(LI / (eI * AI)), Math.floor(LI / eI) % AI) ? "rod" : "channel"
    }

    function bH(II, LI, eI) {
      if ("reactor" !== II.kind || II.formed || !LI) return !1;
      const AI = je(II.box);
      for (let XI = 0; XI < AI; XI++) {
        const II = eI(XI);
        if (null !== II && pe(II)) return !1
      }
      return !0
    }

    function kH(II, LI, eI, AI, XI) {
      var aI;
      let KI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const SI = Ye(II.box, LI),
        fI = te(II.kind, SI, eI);
      if ("wrong" === fI || "blocked" === fI) return "wrong";
      if (!XI) return null;
      if ("inside" === SI && "reactor" === II.kind && "Air" === ze(eI)) {
        if (null !== KI) {
          var GI;
          const eI = Dy[Oy(KI, re(II.box, LI))];
          return eI && null !== (GI = Xf(eI)) && void 0 !== GI ? GI : null
        }
        if (AI) return PH(II.box, re(II.box, LI))
      }
      if ("missing" !== fI) return null;
      const uI = ge(II.kind, SI);
      return null === uI ? null : null !== (aI = Xf(uI)) && void 0 !== aI ? aI : null
    }
    const oH = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Iv(II, LI, eI) {
      const AI = eI => {
        const AI = LI(Ee(II.box, eI));
        return null !== AI && function(II, LI) {
          return "reactor" !== II.kind || LI !== ie(II.box) && "inside" !== Ye(II.box, LI)
        }(II, eI) && "ok" !== te(II.kind, Ye(II.box, eI), AI)
      };
      if (eI) {
        const aI = xe(II.box, [Math.floor(eI[0]), Math.floor(eI[1]), Math.floor(eI[2])]);
        if (aI >= 0 && (AI(aI) || (XI = aI, "reactor" === II.kind && "inside" === Ye(II.box, XI) && "Air" === LI(Ee(II.box, XI))))) return aI
      }
      var XI;
      const aI = je(II.box);
      for (let KI = 0; KI < aI; KI++)
        if (AI(KI)) return KI;
      return -1
    }

    function Lv(II, LI) {
      return Math.floor(LI / (II.w * II.d))
    }

    function ev(II, LI, eI) {
      return eI >= 0 && Lv(II, LI) > Lv(II, eI)
    }

    function Av(II, LI) {
      return LI >= 0 && II.h >= 3 && Lv(II, LI) === II.h - 1
    }

    function Xv(II) {
      const LI = ze(II);
      return LI === fe || "Collider" === LI || "Laser" === LI || LI.startsWith("_Collider ")
    }

    function av(II, LI, eI, AI) {
      if (AI(II)) return null;
      if (!oH.every((LI => {
          let [AI, XI, aI] = LI;
          const KI = eI([II[0] + AI, II[1] + XI, II[2] + aI]);
          return null !== KI && !We("reactor", KI) && "reactor" !== de(KI)
        }))) return null;
      const XI = Fe("reactor").min,
        aI = De([II[0], II[1], II[2]], function(II, LI) {
          const eI = LI[0] - (II[0] + .5),
            AI = LI[2] - (II[2] + .5);
          return Math.abs(eI) >= Math.abs(AI) ? eI >= 0 ? 2 : 4 : AI >= 0 ? 1 : 3
        }(II, LI), XI, XI, XI, Oe("reactor", XI)),
        KI = ie(aI);
      let SI = !0;
      for (let fI = 0; fI < je(aI) && SI; fI++) {
        if (fI === KI) continue;
        const II = Ee(aI, fI),
          LI = eI(II);
        SI = !AI(II) && (null === LI || !Xv(LI))
      }
      return {
        box: aI,
        fits: SI
      }
    }
    const Kv = Af,
      Sv = "baf2Goal",
      fv = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Gv = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      uv = .4;

    function yv(II, LI) {
      let [eI, AI, XI] = II;
      const aI = (0, gH.q)([eI - .02, AI - .02, XI - .02], [eI + 1.02, AI + 1.02, XI + 1.02], .07);
      return LI && (aI.push([
        [eI + .5, AI + 1 + .7, XI + .5],
        [.08, 1.4, .08]
      ]), aI.push([
        [eI + .5, AI + 1 + 1.4 + .2, XI + .5],
        [uv, uv, uv]
      ])), aI
    }

    function Tv(II, LI) {
      let [eI, AI, XI] = LI;
      return II.isBlockInLoadedChunk(eI, AI, XI) ? II.blockIdToBlockName(II.getBlockId(eI, AI, XI)) : null
    }
    let Hv = null;
    const vv = new Set;
    let cv = null;

    function Jv(II) {
      Hv = II;
      for (const LI of vv) LI(II)
    }
    class Bv {
      constructor(II) {
        var LI;
        this.plans = II, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (LI = II => {
          var LI, eI;
          this.setGoal(null !== (LI = null === II || void 0 === II ? void 0 : II.goal) && void 0 !== LI ? LI : null, null !== (eI = null === II || void 0 === II ? void 0 : II.startsBattery) && void 0 !== eI && eI)
        }, cv ??= [pX.i.subscribe("setDirectionArrow", (II => {
          let {
            id: LI,
            position: eI,
            text: AI
          } = II;
          LI === Sv && Jv({
            goal: [Math.floor(eI[0]), Math.floor(eI[1]), Math.floor(eI[2])],
            startsBattery: JSON.stringify(null !== AI && void 0 !== AI ? AI : null).includes("arrowStartBattery")
          })
        })), pX.i.subscribe("clearDirectionArrow", (II => {
          let {
            id: LI
          } = II;
          null !== LI && LI !== Sv || Jv(null)
        }))], vv.add(LI), LI(Hv), () => {
          vv.delete(LI)
        })
      }
      onAfterRender(II, LI) {
        const eI = performance.now();
        if (this.cues.length > 0) {
          const LI = .55 + .45 * Math.sin(eI / 1100 * Math.PI * 2);
          for (const eI of this.cues) II.setGameMesh(eI, {
            visibility: LI
          })
        }
        if (eI - this.lastCheckMs < 150) return;
        this.lastCheckMs = eI;
        const AI = this.plans.all().filter((II => {
            const [eI, AI, XI] = II.box.ctrl;
            return (!II.formed || null !== this.plans.layoutOf(II.box.ctrl)) && (eI - LI[0]) ** 2 + (AI - LI[1]) ** 2 + (XI - LI[2]) ** 2 <= 2304
          })),
          XI = function(II, LI) {
            const eI = tH.i.jy,
              AI = new Map;
            for (const aI of LI) {
              const LI = Ee(aI.box, 0),
                KI = Ee(aI.box, je(aI.box) - 1),
                SI = [Math.min(LI[0], KI[0]), Math.min(LI[1], KI[1]), Math.min(LI[2], KI[2])].map((II => Math.floor(II / eI))),
                fI = [Math.max(LI[0], KI[0]), Math.max(LI[1], KI[1]), Math.max(LI[2], KI[2])].map((II => Math.floor(II / eI)));
              for (let eI = SI[0]; eI <= fI[0]; eI++)
                for (let LI = SI[1]; LI <= fI[1]; LI++)
                  for (let aI = SI[2]; aI <= fI[2]; aI++) {
                    var XI;
                    AI.set(`${eI},${LI},${aI}`, null !== (XI = II.getChunkVersion(eI, LI, aI)) && void 0 !== XI ? XI : -1)
                  }
            }
            return AI
          }(II, AI);
        this.plans.getVersion() === this.storeVersion && (function(II, LI) {
          if (II.size !== LI.size) return !1;
          for (const [eI, AI] of II)
            if (LI.get(eI) !== AI) return !1;
          return !0
        }(XI, this.chunkVersions) || eI - this.lastRescanMs < 600) || (this.lastRescanMs = eI, this.storeVersion = this.plans.getVersion(), this.chunkVersions = XI, this.redraw(II, AI))
      }
      dispose(II) {
        this.unwatch(), Hv = null, this.clearMeshes(II), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(II, LI) {
        var eI;
        (null === II || void 0 === II ? void 0 : II.join()) === (null === (eI = this.goal) || void 0 === eI ? void 0 : eI.join()) && LI === this.startsBattery || (this.goal = II, this.startsBattery = LI, this.storeVersion = -1)
      }
      redraw(II, LI) {
        const eI = LI => Tv(II, LI),
          AI = new Map,
          XI = [],
          aI = this.plans.guideOn();
        for (const GI of LI) {
          const II = aI && bH(GI, this.plans.showsStarter(GI.box.ctrl), (II => eI(Ee(GI.box, II)))),
            LI = "reactor" === GI.kind ? this.plans.layoutOf(GI.box.ctrl) : null,
            KI = aI && !GI.formed ? Iv(GI, eI, this.goal) : -1;
          KI >= 0 && XI.push([Ee(GI.box, KI), Av(GI.box, KI)]);
          const SI = je(GI.box);
          for (let XI = 0; XI < SI; XI++) {
            const SI = Ee(GI.box, XI),
              fI = eI(SI),
              uI = null === fI ? null : kH(GI, XI, fI, II, aI, LI);
            if (null !== uI) {
              const II = "wrong" !== uI && ev(GI.box, XI, KI),
                LI = II ? `${uI}Dim` : uI;
              let eI = AI.get(LI);
              eI || (eI = {
                draw: {
                  ghost: uI,
                  dim: II
                },
                list: []
              }, AI.set(LI, eI)), eI.list.push(SI)
            }
          }
        }
        if (aI && this.startsBattery && this.goal) {
          const [II, LI, XI] = this.goal, aI = [];
          for (const [AI, KI, SI] of fv) {
            const fI = [II + AI, LI + KI, XI + SI];
            "Air" === eI(fI) && aI.push(fI)
          }
          if (aI.length > 0) {
            var KI;
            const II = null !== (KI = AI.get("cell")) && void 0 !== KI ? KI : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            II.list.push(...aI), AI.set("cell", II)
          }
        }
        const SI = [...AI.keys()].sort(),
          fI = [...SI.map((II => `${II}:${AI.get(II).list.join(";")}`)), `cue:${XI.join(";")}`].join("|");
        if (fI !== this.shownKey) {
          this.shownKey = fI, this.clearMeshes(II);
          for (const LI of SI) {
            const {
              draw: eI,
              list: XI
            } = AI.get(LI);
            this.meshes.push(this.build(II, eI, XI))
          }
          for (const [LI, eI] of XI) this.cues.push((0, gH.n)(II, yv(LI, eI), Gv))
        }
      }
      build(II, LI, eI) {
        let {
          ghost: AI,
          dim: XI
        } = LI;
        const {
          size: aI,
          colour: KI,
          alpha: SI
        } = Kv[AI], fI = eI[0], GI = [], uI = [];
        for (const [yI, TI, HI] of eI)(0, gH.j)(GI, uI, [yI - fI[0] + .5, TI - fI[1] + .5, HI - fI[2] + .5], [aI, aI, aI]);
        return II.createGameMesh({
          positions: GI,
          indices: uI
        }, {
          rgb: KI,
          alpha: SI * (XI ? .3 : 1)
        }, fI)
      }
      clearMeshes(II) {
        for (const LI of [...this.meshes, ...this.cues]) II.disposeGameMesh(LI);
        this.meshes = [], this.cues = []
      }
    }
    const hv = [.56, .83, 1],
      pv = [1, .3, .25];
    class zv {
      constructor(II) {
        this.plans = II, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, LI, eI) {
        var AI;
        const XI = performance.now();
        if (XI - this.lastCheckMs < 150) return;
        this.lastCheckMs = XI;
        const aI = LI => Tv(II, LI),
          KI = null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name,
          SI = KI && "Reactor Frame" === ze(KI) ? II.getTargetedBlock() : null,
          fI = SI ? [SI.YF[0], SI.YF[1], SI.YF[2]] : null,
          GI = null !== fI && "Air" === aI(fI) && fI.every(((II, LI) => Math.abs(II + .5 - eI[LI]) <= 8)) ? av(fI, eI, aI, (II => this.inPlan(II))) : null,
          uI = GI ? `${GI.box.ctrl.join()}|${GI.box.rot}|${GI.fits}` : "";
        uI !== this.shownKey && this.show(II, uI, GI)
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      inPlan(II) {
        return this.plans.all().some((LI => xe(LI.box, II) >= 0))
      }
      show(II, LI, eI) {
        if (this.clear(II), this.shownKey = LI, !eI) return;
        const {
          box: AI,
          fits: XI
        } = eI, aI = XI ? hv : pv, {
          lo: KI,
          hi: SI
        } = uf(AI);
        this.meshes.push((0, gH.n)(II, (0, gH.q)(KI, SI, .05), {
          rgb: aI,
          alpha: 1
        }));
        const fI = [],
          GI = Ee(AI, 0)[1];
        for (let uI = 0; uI < AI.w * AI.d; uI++) {
          const [II, , LI] = Ee(AI, uI);
          fI.push([
            [II + .5, GI + .02 + .01, LI + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, gH.n)(II, fI, {
          rgb: aI,
          alpha: .25
        }))
      }
      clear(II) {
        for (const LI of this.meshes) II.disposeGameMesh(LI);
        this.meshes = []
      }
    }
    const dv = "buildAFactory2Game:";

    function Cv(II, LI, eI) {
      const AI = II => {
          const [eI, AI, XI] = II.box.ctrl;
          return eI === LI[0] && AI === LI[1] && XI === LI[2]
        },
        XI = II.find((II => AI(II) || xe(II.box, LI) >= 0));
      if (!XI) return null;
      const aI = function(II, LI, eI) {
        const {
          w: AI,
          h: XI,
          d: aI
        } = II.box, KI = "reactor" === II.kind ? `${dv}rxTitle` : `${dv}batTitle`;
        if (II.formed) return {
          key: `${dv}lookPlanFormed`,
          kindKey: KI,
          w: AI,
          h: XI,
          d: aI,
          count: 0
        };
        let SI = 0,
          fI = 0;
        for (let uI = 0; uI < je(II.box); uI++) {
          const LI = eI(Ee(II.box, uI)),
            AI = null === LI ? "ok" : te(II.kind, Ye(II.box, uI), LI);
          SI += "missing" === AI ? 1 : 0, fI += "wrong" === AI || "blocked" === AI ? 1 : 0
        }
        const GI = function(II, LI, eI) {
          if (LI < 0 || null === eI) return;
          const AI = Ye(II.box, LI),
            XI = te(II.kind, AI, eI);
          return "blocked" === XI ? `${dv}lookWhy_blocked` : "wrong" === XI ? "ctrl" === AI ? `${dv}lookWhy_ctrl` : `${dv}lookWhy_reactor_${AI}` : void 0
        }(II, xe(II.box, LI), eI([LI[0], LI[1], LI[2]]));
        if (SI > 0) return {
          key: `${dv}lookPlanToBuild`,
          kindKey: KI,
          w: AI,
          h: XI,
          d: aI,
          count: SI,
          why: GI
        };
        if (fI > 0) return {
          key: `${dv}lookPlanTakeOut`,
          kindKey: KI,
          w: AI,
          h: XI,
          d: aI,
          count: fI,
          why: GI
        };
        return {
          key: "reactor" === II.kind ? `${dv}lookPlanNoRods` : `${dv}lookPlanDone`,
          kindKey: KI,
          w: AI,
          h: XI,
          d: aI,
          count: 0
        }
      }(XI, LI, eI);
      return "reactor" === XI.kind && AI(XI) ? {
        ...aI,
        ctrl: !0
      } : aI
    }

    function wv(II, LI) {
      return II === LI || null !== II && null !== LI && II.key === LI.key && II.kindKey === LI.kindKey && II.w === LI.w && II.h === LI.h && II.d === LI.d && II.count === LI.count && II.why === LI.why && II.ctrl === LI.ctrl
    }

    function mv() {
      return performance.now()
    }
    class Uv {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mv;
        this.now = II, this.sentAt = void 0, this.sentAt = II()
      }
      answered() {
        return this.age() > dX.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class sv {
      constructor() {
        this.echoes = []
      }
      add(II) {
        this.echoes = this.echoes.filter((II => !II.answered())), this.echoes.push(II)
      }
      answered() {
        var II, LI;
        return null === (II = null === (LI = this.echoes.at(-1)) || void 0 === LI ? void 0 : LI.answered()) || void 0 === II || II
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((II => II.answered()))
      }
      age() {
        var II, LI;
        return null !== (II = null === (LI = this.echoes.at(-1)) || void 0 === LI ? void 0 : LI.age()) && void 0 !== II ? II : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Wv {
      constructor(II) {
        this.send = II, this.value = null, this.sent = null, this.echoes = new sv, this.down = !1, this.timer = null
      }
      shown(II) {
        return null === this.value ? II : this.down || this.value !== this.sent ? this.value : II === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), II) : this.value
      }
      pendingFor(II) {
        return null !== this.value && this.value === this.sent && II !== this.value ? this.echoes.age() : null
      }
      assume(II, LI) {
        this.disarm(), this.down = !1, this.value = II, this.sent = II, this.echoes.clear(), this.echoes.add(LI)
      }
      press() {
        this.down = !0
      }
      drag(II) {
        this.value = II, this.arm(this.down ? 1e3 : 400)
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
      arm(II) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), II)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Fv {
      constructor() {
        this.pending = new Map
      }
      set(II, LI, eI) {
        var AI;
        const XI = null !== (AI = this.pending.get(II)) && void 0 !== AI ? AI : {
          on: LI,
          echoes: new sv
        };
        XI.on = LI, XI.echoes.add(eI), this.pending.set(II, XI)
      }
      shown(II) {
        let LI = II;
        for (const [eI, {
            on: AI,
            echoes: XI
          }] of this.pending) 0 !== (II & eI) === AI && XI.agreeCounts() || XI.answered() ? this.pending.delete(eI) : LI = AI ? LI | eI : LI & ~eI;
        return LI
      }
      pendingMask() {
        let II = 0;
        for (const LI of this.pending.keys()) II |= LI;
        return II
      }
      pendingFor(II) {
        let LI = null;
        for (const [AI, {
            on: XI,
            echoes: aI
          }] of this.pending) {
          if (void 0 !== II && 0 !== (II & AI) === XI) continue;
          const KI = aI.age();
          var eI;
          if (null !== KI) LI = Math.max(null !== (eI = LI) && void 0 !== eI ? eI : 0, KI)
        }
        return LI
      }
      clear() {
        this.pending.clear()
      }
    }
    class lv {
      constructor() {
        this.dims = null, this.echoes = new sv, this.unmet = null
      }
      shown(II) {
        var LI;
        return this.dims && (nv(this.dims, II) && this.echoes.agreeCounts() || this.echoes.answered()) && (nv(this.dims, II) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (LI = this.dims) && void 0 !== LI ? LI : II
      }
      takeUnmet() {
        const II = this.unmet;
        return this.unmet = null, II
      }
      set(II, LI) {
        this.dims = II, this.echoes.add(LI)
      }
      pendingFor(II) {
        return null === this.dims || II && nv(this.dims, II) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function nv(II, LI) {
      return II[0] === LI[0] && II[1] === LI[1] && II[2] === LI[2]
    }
    class Dv {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mv;
        this.now = II, this.taps = new Map
      }
      tap(II, LI, eI) {
        return !this.busy(II) && (this.taps.set(II, {
          at: this.now(),
          done: LI
        }), eI(), !0)
      }
      settle(II) {
        for (const [LI, eI] of [...this.taps]) eI.done(II) && this.taps.delete(LI)
      }
      busy(II) {
        const LI = this.taps.get(II);
        return !!LI && (!(this.now() - LI.at >= dX.b) || (this.taps.delete(II), !1))
      }
      busyIds() {
        const II = new Set;
        for (const LI of [...this.taps.keys()]) this.busy(LI) && II.add(LI);
        return II
      }
      clear() {
        this.taps.clear()
      }
    }

    function Ov() {
      return performance.now()
    }

    function Mv(II) {
      const LI = II.baf2RxNeed.map((II => {
        let [LI, eI] = II;
        return [LI, eI]
      }));
      return JSON.stringify([II.baf2RxFormed, LI, II.baf2RxBad, II.baf2RxCells])
    }

    function Nv(II, LI) {
      const eI = 0 !== (LI & OI),
        AI = 0 !== (II.baf2RxFlags & OI);
      return !eI || AI || "running" !== II.baf2RxState && "idle" !== II.baf2RxState ? !eI && AI && "scram" === II.baf2RxState && II.baf2RxFuel > 0 ? "idle" : II.baf2RxState : "scram"
    }

    function Zv(II) {
      return JSON.stringify([II.baf2BatFormed, II.baf2BatNeed, II.baf2BatBad])
    }

    function jv(II) {
      return II.join(",")
    }
    class Qv {
      constructor() {
        this.listeners = new Set
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class iv {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(II, LI) {
        this.lastAt = II, this.lastUntil = II + LI
      }
      answered(II) {
        return this.lastAt >= II || II < this.lastUntil
      }
    }
    class Vv {
      constructor(II, LI) {
        this.send = II, this.now = LI, this.hold = new lv, this.picked = null, this.notTaken = null
      }
      shown(II) {
        const LI = this.hold.shown(II);
        if (this.hold.takeUnmet() && this.picked) {
          var eI;
          const {
            plans: LI,
            ctrl: AI,
            at: XI
          } = this.picked;
          this.picked = null, LI.unpredict(AI), null === (eI = this.notTaken) || void 0 === eI || eI.call(this, II, XI)
        }
        return LI
      }
      pendingFor(II) {
        return this.hold.pendingFor(II)
      }
      Xv(II, LI, eI) {
        II.predictSize(LI, eI), this.picked = {
          plans: II,
          ctrl: LI,
          at: this.now()
        }, this.send(DI(LI, "plan", ...eI)), this.hold.set(eI, new Uv(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Ev {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ov;
        this.plans = II, this.readInterior = LI, this.sendRequest = eI, this.now = AI, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Fv, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Qv, this.redraw = null, this.size = new Vv(eI, AI), this.oneShots = new Dv(AI), this.throttle = new Wv((II => this.sendEchoed("throttle", II)))
      }
      set(II) {
        !II.baf2RxOpen && this.raw && jv(this.raw.baf2RxAt) === jv(II.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(II), this.zy(II)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.raw && (this.size.Xv(this.plans, this.raw.baf2RxAt, II), this.zy(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const II = this.raw.baf2RxAt;
        this.plans.setStarter(II, !this.plans.showsStarter(II)), this.zy(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.zy(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.zy(this.raw)
      }
      send(II) {
        if (this.raw) {
          for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
          this.sendRequest(DI(this.raw.baf2RxAt, II, ...eI))
        }
      }
      tap(II, LI) {
        this.raw && this.oneShots.tap(II, function(II, LI) {
          if ("start" === II) return II => 0 === (II.baf2RxFlags & OI);
          if ("odConfirm" === II) return II => 0 !== (II.baf2RxFlags & MI);
          const eI = Mv(LI);
          return II => Mv(II) !== eI
        }(II, this.raw), LI) && ("start" === II && (this.startedAt = this.now()), this.zy(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(OI, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(II, LI) {
        if (!this.raw) return;
        const eI = II === OI ? this.sendEchoed(LI ? "scram" : "start") : this.sendEchoed("od", LI ? 1 : 0);
        this.flags.set(II, LI, eI), LI && II === OI && this.throttle.assume(0, eI), this.zy(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(II) {
        this.throttle.drag(II), this.raw && this.zy(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.zy(this.raw)
      }
      subscribe(II) {
        return this.listeners.subscribe(II)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(II) {
        for (var LI = arguments.length, eI = new Array(LI > 1 ? LI - 1 : 0), AI = 1; AI < LI; AI++) eI[AI - 1] = arguments[AI];
        return this.sendRequest(DI(this.raw.baf2RxAt, II, ...eI)), new Uv(this.now)
      }
      zy(II) {
        var LI;
        this.raw = II;
        const eI = this.flags.shown(II.baf2RxFlags),
          AI = {
            ...II,
            baf2RxFlags: eI,
            baf2RxTarget: this.throttle.shown(II.baf2RxTarget),
            baf2RxState: Nv(II, eI)
          },
          XI = this.size.shown(AI.baf2RxDims),
          aI = this.throttle.pendingFor(),
          KI = [this.throttle.pendingFor(II.baf2RxTarget), this.flags.pendingFor(II.baf2RxFlags), this.size.pendingFor(II.baf2RxDims)].some((II => null !== II)),
          SI = this.oneShots.busyIds(),
          fI = AI.baf2RxAt;
        let GI, uI, yI = null,
          TI = [Math.max(0, XI[0] - 2), Math.max(0, XI[1] - 2), Math.max(0, XI[2] - 2)];
        if (AI.baf2RxFormed) {
          const [II, LI, eI] = AI.baf2RxDims;
          TI = [Math.max(0, II - 2), Math.max(0, LI - 2), Math.max(0, eI - 2)], GI = Array.from(AI.baf2RxCells, Number), uI = `${TI.join(",")}:${AI.baf2RxCells}`
        } else {
          var HI;
          const II = null === (HI = this.plans.planAt(fI)) || void 0 === HI ? void 0 : HI.box,
            LI = II ? Me(II, "reactor", ...XI) : De(fI, 1, ...XI, Oe("reactor", XI[0])),
            eI = this.readInterior(LI);
          yI = DS(TI, eI), GI = eI, uI = `${TI.join(",")}:${eI.join("")}`
        }(null === (LI = this.looksOf) || void 0 === LI ? void 0 : LI.key) !== uI && (this.looksOf = {
          key: uI,
          looks: QS(TI, GI)
        }), this.view = {
          status: AI,
          dims: XI,
          plan: yI,
          inner: TI,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(fI),
          odConfirmed: this.odConfirmed || 0 !== (AI.baf2RxFlags & VI),
          guide: this.plans.guideOn(),
          throttlePending: null !== aI,
          pendingFlags: this.flags.pendingMask(),
          busy: SI,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (KI || SI.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.zy(this.raw)
        }), 250))
      }
    }
    class xv {
      constructor(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ov;
        this.plans = II, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Qv, this.redraw = null, this.size = new Vv(LI, eI), this.oneShots = new Dv(eI)
      }
      set(II) {
        !II.baf2BatOpen && this.view && jv(this.view.status.baf2BatAt) === jv(II.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(II), this.zy(II)
      }
      tap(II, LI) {
        if (!this.view) return;
        const eI = Zv(this.view.status);
        this.oneShots.tap(II, (II => Zv(II) !== eI), LI) && this.zy(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(II) {
        this.size.notTaken = II
      }
      resize(II) {
        this.view && (this.size.Xv(this.plans, this.view.status.baf2BatAt, II), this.zy(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.zy(this.view.status)
      }
      subscribe(II) {
        return this.listeners.subscribe(II)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      zy(II) {
        const LI = this.size.shown(II.baf2BatDims),
          eI = this.oneShots.busyIds();
        this.view = {
          status: II,
          dims: LI,
          capacity: oS(LI, II.baf2BatDims) ? II.baf2BatCapacity : ES(...LI),
          guide: this.plans.guideOn(),
          busy: eI
        }, this.listeners.notify(), eI.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.zy(this.view.status)
        }), 250))
      }
    }
    const Yv = "buildAFactory2Game:";

    function rv() {
      var II;
      const LI = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!LI) return null;
      const eI = LI.querySelector(".ExitButton");
      return function(II, LI) {
        const eI = LI ? LI.left - 8 : II.right;
        return {
          left: II.left,
          top: II.top,
          width: Math.max(0, eI - II.left),
          height: II.height
        }
      }(LI.getBoundingClientRect(), null !== (II = null === eI || void 0 === eI ? void 0 : eI.getBoundingClientRect()) && void 0 !== II ? II : null)
    }
    const Rv = (0, AI.memo)((function(II) {
      let {
        store: LI
      } = II;
      const {
        t: eI
      } = (0, HX.C)(), [XI, aI] = (0, AI.useState)((() => LI.get())), [KI, SI] = (0, AI.useState)((() => performance.now()));
      (0, AI.useEffect)((() => (aI(LI.get()), LI.subscribe((() => {
        aI(LI.get()), SI(performance.now())
      })))), [LI]);
      const {
        alarm: fI,
        boomAt: GI
      } = XI, uI = null !== fI && null !== fI.secs, [yI, TI] = (0, AI.useState)(null);
      (0, AI.useEffect)((() => {
        if (!uI) return;
        TI(rv());
        const II = setInterval((() => {
          SI(performance.now()), TI(rv())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [uI]);
      const [HI, vI] = (0, AI.useState)(!1);
      return (0, AI.useEffect)((() => {
        if (GI === -1 / 0) return;
        vI(!0);
        const II = setTimeout((() => {
          vI(!1)
        }), 1300);
        return () => {
          clearTimeout(II)
        }
      }), [GI]), (0, Ga.jsxs)(Ga.Fragment, {
        children: [null !== fI && (0, Ga.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: eI(fI.hot ? `${Yv}rxAlarmSiren` : `${Yv}rxAlarmDamaged`, {
            amount: String(fI.damage)
          })
        }), null !== fI && null !== fI.secs && (0, Ga.jsx)("div", {
          className: yI ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== yI && void 0 !== yI ? yI : void 0,
          "aria-live": "assertive",
          children: eI(`${Yv}rxAlarmCountdown`, {
            amount: String((cI = fI.secs, JI = KI - fI.receivedAt, Math.max(1, Math.ceil(cI - JI / 1e3))))
          })
        }), HI && (0, Ga.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var cI, JI
    }));
    class qv {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      vT(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const eI = II.baf2RxAlarmAt.join(",");
        let AI = this.snapshot.boomAt;
        if (II.baf2RxAlarmBoom) this.byReactor.delete(eI), AI = LI;
        else if (II.baf2RxAlarmDamage <= 0) this.byReactor.delete(eI);
        else {
          var XI;
          this.byReactor.set(eI, {
            damage: II.baf2RxAlarmDamage,
            secs: null !== (XI = II.baf2RxAlarmSecs) && void 0 !== XI ? XI : null,
            hot: !0 === II.baf2RxAlarmHot,
            receivedAt: LI
          })
        }
        this.zy(AI)
      }
      retain(II) {
        let LI = !1;
        for (const eI of [...this.byReactor.keys()]) II.has(eI) || (this.byReactor.delete(eI), LI = !0);
        LI && this.zy(this.snapshot.boomAt)
      }
      has(II) {
        return this.byReactor.has(II)
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      zy(II) {
        let LI = null;
        for (const eI of this.byReactor.values())(!LI || eI.damage > LI.damage) && (LI = eI);
        this.snapshot = {
          alarm: LI,
          boomAt: II
        };
        for (const eI of this.listeners) eI()
      }
    }
    const tv = {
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

    function gv(II) {
      return [II[0], II[1], II[2]]
    }

    function Pv(II) {
      return `${II[0]},${II[1]},${II[2]}`
    }
    class bv {
      constructor(II) {
        if (this.plans = II, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var II;
            return {
              active: this.glows.flatMap((II => {
                let {
                  record: LI
                } = II;
                return LI ? [LI] : []
              })),
              log: [...null !== (II = this.devLog) && void 0 !== II ? II : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var II;
        return null !== (II = this.devLog) && void 0 !== II ? II : []
      }
      check(II, LI, eI) {
        const AI = new Set(LI.map((II => Pv(II.box.ctrl))));
        for (const KI of function(II, LI) {
            const eI = [],
              AI = new Map(II);
            II.clear();
            for (const XI of LI) {
              const LI = rH(XI.box.ctrl),
                aI = XI.formed ? XI.level : 0;
              II.set(LI, aI), aI > 0 && 0 === AI.get(LI) && eI.push(XI)
            }
            return eI
          }(this.levels, this.plans.all())) AI.has(Pv(KI.box.ctrl)) && this.show(II, KI, "on", eI);
        const XI = this.plans.lastFormed();
        if (null === XI || XI.receivedAt <= this.flashedAt) return null;
        this.flashedAt = XI.receivedAt;
        const aI = function(II, LI) {
          var eI;
          const AI = rH(II);
          return null !== (eI = LI.find((II => rH(II.box.ctrl) === AI))) && void 0 !== eI ? eI : null
        }(XI.ctrl, LI);
        return aI && this.show(II, aI, "formed", eI), aI
      }
      fade(II, LI) {
        0 !== this.glows.length && (this.glows = this.glows.filter((eI => {
          let {
            mesh: AI,
            glow: XI,
            startMs: aI,
            record: KI
          } = eI;
          const SI = (LI - aI) / tv[XI].ms;
          return SI >= 1 ? (II.disposeGameMesh(AI), KI && (KI.endMs = LI), !1) : (II.setGameMesh(AI, {
            visibility: "formed" === XI ? 1 - SI : Math.sin(Math.PI * SI)
          }), !0)
        })))
      }
      dispose(II) {
        for (const {
            mesh: eI
          }
          of this.glows) II.disposeGameMesh(eI);
        this.glows = [], this.levels.clear();
        const LI = "undefined" !== typeof window ? window : null;
        (null === LI || void 0 === LI ? void 0 : LI.baf2Glows) === this.devAccessor && delete LI.baf2Glows
      }
      show(II, LI, eI, AI) {
        const {
          lo: XI,
          hi: aI
        } = uf(LI.box);
        let KI = null;
        this.devLog && (KI = {
          glow: eI,
          ctrl: gv(LI.box.ctrl),
          lo: gv(XI),
          hi: gv(aI),
          startMs: AI,
          endMs: null
        }, this.devLog.push(KI), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(II, eI, (0, gH.q)(XI, aI, tv[eI].thick)),
          glow: eI,
          startMs: AI,
          record: KI
        })
      }
      build(II, LI, eI) {
        const AI = (0, gH.n)(II, eI, {
          rgb: tv[LI].colour,
          alpha: 1
        });
        return II.setGameMesh(AI, {
          visibility: 0
        }), AI
      }
    }
    const kv = 1 / .6,
      ov = {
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
        blendMode: HS.d.Standard,
        soft: !0
      },
      Ic = {
        ...ov,
        size: [.25, .4],
        count: 2
      };

    function Lc(II) {
      return {
        colours: [II, II],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: HS.d.Add,
        soft: !1
      }
    }
    const ec = Lc([150, 225, 255]),
      Ac = Lc([185, 145, 255]),
      Xc = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function ac(II) {
      const LI = wL[II];
      return null === LI.fuelSlot || tL(LI) ? Xc.includes(II) ? Ac : ec : ov
    }
    const Kc = {
        kind: "smokePuff"
      },
      Sc = [.2, .025, .2];

    function fc(II, LI) {
      const [
        [eI, AI, XI],
        [aI, KI, SI]
      ] = II.colours;
      return {
        texture: II.soft ? Kc : "square_particle",
        capacity: LI,
        minLifeTime: II.life[0] / kv,
        maxLifeTime: II.life[1] / kv,
        minEmitPower: II.power[0] * kv,
        maxEmitPower: II.power[1] * kv,
        minSize: II.size[0],
        maxSize: II.size[1],
        emitRate: 0,
        gravity: [0, II.lift * kv * kv, 0],
        dir1: [-II.spread, 1, -II.spread],
        dir2: [II.spread, 1, II.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [eI, AI, XI, II.alpha],
          maxColor: [aI, KI, SI, II.alpha]
        }, {
          timeFraction: 1,
          minColor: [eI, AI, XI, 0],
          maxColor: [aI, KI, SI, 0]
        }],
        blendMode: II.blendMode
      }
    }
    class Gc {
      constructor(II) {
        this.fixed = II, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(II, LI, eI) {
        var AI;
        if (eI === this.lastFrame) return !1;
        this.lastFrame = eI;
        const XI = this.at;
        XI[0] = LI[0] + .5, XI[1] = LI[1] + 1.025, XI[2] = LI[2] + .5;
        const aI = null !== (AI = this.fixed) && void 0 !== AI ? AI : SI() ? Ic : ov;
        let KI = this.particles.get(aI);
        return KI || (KI = II.createParticles(function(II) {
          return fc(II, Math.ceil(12 * II.count * II.life[1]) + II.count)
        }(aI), {
          pos: XI,
          half: Sc
        }), this.particles.set(aI, KI)), KI.moveTo(XI), KI.emit(aI.count), !0
      }
      dispose() {
        for (const II of this.particles.values()) II.stop();
        this.particles.clear()
      }
    }
    class uc {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(II) {
        this.indexed = !0;
        for (const LI of BL) {
          const eI = ac(LI);
          for (let AI = 1; AI <= 4; AI++) {
            const XI = II.blockNameToBlockId(`${LI}|meta|rot${AI}|Running`, !0);
            if (null === XI) continue;
            let aI = this.pufferIndexByStyle.get(eI);
            void 0 === aI && (aI = this.pufferList.push(new Gc(eI === ov ? null : eI)) - 1, this.pufferIndexByStyle.set(eI, aI)), this.pufferIndexById[XI] = aI + 1
          }
        }
      }
      onAfterRender(II, LI) {
        this.indexed || this.index(II);
        const eI = performance.now(),
          AI = 0 === this.lastMs ? 0 : Math.min(eI - this.lastMs, 250) / 1e3;
        this.lastMs = eI, this.frame++, II.particlesEnabled() ? (this.scan(II, LI), this.puff(II, AI)) : this.sources = []
      }
      dispose() {
        for (const II of this.pufferList) II.dispose();
        this.sources = [], this.found = []
      }
      scan(II, LI) {
        0 === this.scanRow && (this.origin = [Math.floor(LI[0]) - 12, Math.floor(LI[1]) - 6, Math.floor(LI[2]) - 12]);
        const eI = Math.min(this.scanRow + 16, 325),
          [AI, XI, aI] = this.origin,
          KI = this.hits;
        KI.length = 0;
        for (let SI = this.scanRow; SI < eI; SI++) {
          const LI = AI + SI % 25,
            eI = XI + Math.floor(SI / 25);
          II.scanBlocks(LI, eI, aI, LI + 1, eI + 1, aI + 25, this.pufferIndexById, KI)
        }
        for (let SI = 0; SI < KI.length; SI += 4) {
          const II = KI[SI + 3];
          this.found.push({
            pos: [KI[SI], KI[SI + 1], KI[SI + 2]],
            uS: II,
            puffer: this.pufferList[this.pufferIndexById[II] - 1]
          })
        }
        this.scanRow = eI, 325 === eI && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(II, LI) {
        const eI = this.sources.length;
        if (0 !== eI) {
          this.budget = Math.min(this.budget + Math.min(eI / 1.2, 12) * LI, 2);
          for (let LI = 0; LI < eI && this.budget >= 1; LI++) {
            const LI = this.sources[this.cursor % eI];
            this.cursor = (this.cursor + 1) % eI, II.getBlockId(LI.pos[0], LI.pos[1], LI.pos[2]) === LI.uS && (LI.puffer.puff(II, LI.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const yc = {
        ...Lc([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Tc = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Hc(II) {
      return 0 === II.spots.length ? 0 : Math.min(1 * II.level, 4)
    }

    function vc(II) {
      return 0 === II.glass.length ? 0 : Math.min(.75 * II.level, 3)
    }

    function cc(II) {
      return `${II.ctrl.join(",")}:${II.rot}:${II.cu},${II.cv}:${II.w},${II.h},${II.d}`
    }

    function Jc(II, LI) {
      const eI = LI.w - 2,
        AI = LI.h - 2,
        XI = LI.d - 2,
        aI = [];
      for (let KI = 0; KI < eI * AI * XI; KI++) {
        const SI = KI % eI,
          fI = Math.floor(KI / eI) % XI,
          GI = Math.floor(KI / (eI * XI));
        if (SI > 0 && SI < eI - 1 && fI > 0 && fI < XI - 1 && GI > 0 && GI < AI - 1) continue;
        const uI = Ee(LI, Re(LI, KI)),
          yI = Tv(II, uI);
        if (null !== yI && "Fuel Rod" === ze(yI))
          for (const LI of Tc) {
            const eI = [uI[0] + LI[0], uI[1] + LI[1], uI[2] + LI[2]];
            hc(II, eI) && aI.push(pc(eI, LI))
          }
      }
      return aI
    }

    function Bc(II, LI) {
      const {
        lo: eI,
        hi: AI
      } = uf(LI), XI = [];
      for (let aI = eI[0]; aI < AI[0]; aI++)
        for (let LI = eI[1]; LI < AI[1]; LI++) {
          const KI = aI === eI[0] || aI === AI[0] - 1 || LI === eI[1] || LI === AI[1] - 1 ? 1 : Math.max(1, AI[2] - 1 - eI[2]);
          for (let SI = eI[2]; SI < AI[2]; SI += KI) {
            const KI = [aI, LI, SI];
            if (!hc(II, KI)) continue;
            const fI = aI === eI[0] ? Tc[1] : aI === AI[0] - 1 ? Tc[0] : SI === eI[2] ? Tc[5] : SI === AI[2] - 1 ? Tc[4] : LI === eI[1] ? Tc[3] : Tc[2];
            XI.push(pc(KI, fI))
          }
        }
      return XI
    }

    function hc(II, LI) {
      const eI = Tv(II, LI);
      return null !== eI && "Reactor Glass" === ze(eI)
    }

    function pc(II, LI) {
      return [
        [II[0] + .5 + .55 * LI[0], II[1] + .5 + .55 * LI[1], II[2] + .5 + .55 * LI[2]],
        [0 === LI[0] ? .4 : .02, 0 === LI[1] ? .4 : .02, 0 === LI[2] ? .4 : .02]
      ]
    }
    class zc {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(II, LI, eI, AI) {
        const XI = [],
          aI = new Set;
        for (const GI of LI) {
          var KI, SI, fI;
          const {
            box: LI
          } = GI;
          if ("reactor" !== GI.kind || GI.level <= 0 || (LI.ctrl[0] - eI[0]) ** 2 + (LI.ctrl[1] - eI[1]) ** 2 + (LI.ctrl[2] - eI[2]) ** 2 > 576) continue;
          const uI = cc(LI);
          aI.add(uI);
          let yI = this.spots.get(uI);
          if ((!yI || AI - yI.at > 3e3) && (yI = {
              at: AI,
              spots: Jc(II, LI),
              glass: Bc(II, LI)
            }, this.spots.set(uI, yI)), 0 === yI.spots.length && 0 === yI.glass.length) continue;
          const TI = this.sparking.find((II => II.key === uI));
          XI.push({
            key: uI,
            level: GI.level,
            spots: yI.spots,
            glass: yI.glass,
            budget: null !== (KI = null === TI || void 0 === TI ? void 0 : TI.budget) && void 0 !== KI ? KI : 0,
            cursor: null !== (SI = null === TI || void 0 === TI ? void 0 : TI.cursor) && void 0 !== SI ? SI : 0,
            glassBudget: null !== (fI = null === TI || void 0 === TI ? void 0 : TI.glassBudget) && void 0 !== fI ? fI : 0
          })
        }
        for (const GI of this.spots.keys()) aI.has(GI) || this.spots.delete(GI);
        this.sparking = XI
      }
      emit(II, LI, eI) {
        var AI;
        if (0 === this.sparking.length || !II.particlesEnabled() || eI === this.lastFrame) return;
        this.lastFrame = eI;
        let XI = 0,
          aI = 0;
        for (const vI of this.sparking) XI += Hc(vI), aI += vc(vI);
        const KI = XI > 8 ? 8 / XI : 1,
          SI = aI > 6 ? 6 / aI : 1;
        let fI, GI = null,
          uI = null;
        for (const vI of this.sparking) vI.budget = Math.min(vI.budget + Hc(vI) * KI * LI, 2), vI.budget >= 1 && (!GI || vI.budget > GI.budget) && (GI = vI), vI.glassBudget = Math.min(vI.glassBudget + vc(vI) * SI * LI, 2), vI.glassBudget >= 1 && (!uI || vI.glassBudget > uI.glassBudget) && (uI = vI);
        if (GI) GI.budget--, fI = GI.spots[GI.cursor++ % GI.spots.length];
        else {
          if (!uI) return;
          uI.glassBudget--, fI = uI.glass[Math.floor(Math.random() * uI.glass.length)]
        }
        const [yI, TI] = fI, HI = null !== (AI = this.emitter) && void 0 !== AI ? AI : this.create(II, yI, TI);
        HI.moveTo(yI, TI), HI.emit(yc.count)
      }
      dispose() {
        var II;
        null === (II = this.emitter) || void 0 === II || II.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(II, LI, eI) {
        const AI = Math.ceil(14 * yc.count * yc.life[1]) + yc.count;
        return this.emitter = II.createParticles(fc(yc, AI), {
          pos: LI,
          half: eI
        }), this.emitter
      }
    }
    const dc = [2, 3.2],
      Cc = 1 / 3,
      wc = 1 / .6,
      mc = {
        texture: Kc,
        capacity: Math.ceil(18 * dc[1]) + 4,
        minLifeTime: dc[0] / wc,
        maxLifeTime: dc[1] / wc,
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
        blendMode: HS.d.Standard
      };
    class Uc {
      constructor(II) {
        this.plans = II, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new zc, this.frame = 0, this.outline = new bv(II)
      }
      onAfterRender(II, LI, eI) {
        const AI = performance.now(),
          XI = 0 === this.lastMs ? 0 : Math.min(AI - this.lastMs, 250) / 1e3;
        if (this.lastMs = AI, this.outline.fade(II, AI), this.puff(II, XI, eI), this.sparks.emit(II, XI, this.frame++), AI - this.lastCheckMs < 150) return;
        this.lastCheckMs = AI;
        const aI = this.plans.all().filter((II => II.formed && sc(II.box.ctrl, eI) <= 4096));
        this.plumes = aI.filter((II => "reactor" === II.kind && II.level > 0)).map((II => ({
          box: II.box,
          level: II.level
        }))), this.updateHums(II, LI, aI, eI), this.sparks.update(II, aI, eI, AI), this.chimeFormed(II, LI, aI, AI)
      }
      dispose(II) {
        var LI;
        this.outline.dispose(II), null === (LI = this.steam) || void 0 === LI || LI.dispose(), this.steam = null, this.sparks.dispose();
        for (const eI of this.hums.values()) eI.stop();
        this.hums.clear()
      }
      chimeFormed(II, LI, eI, AI) {
        const XI = this.outline.check(II, eI, AI);
        XI && II.playSound(LI, "exp_levelup", .6, 1, {
          NI: [XI.box.ctrl[0] + .5, XI.box.ctrl[1], XI.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(II, LI, eI) {
        const AI = this.plumes;
        if (0 === AI.length || !II.particlesEnabled()) return void(this.plumeBudget = 0);
        const XI = AI.reduce(((II, LI) => II + 3 * LI.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + XI * LI, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let aI = this.plumeCursor % (XI / 3);
        this.plumeCursor++;
        let KI = AI[0];
        for (const yI of AI) {
          if (aI < yI.level) {
            KI = yI;
            break
          }
          aI -= yI.level
        }
        const {
          lo: SI,
          hi: fI
        } = uf(KI.box);
        if (function(II, LI, eI) {
            const AI = Math.max(II[0] - eI[0], 0, eI[0] - LI[0]),
              XI = Math.max(II[2] - eI[2], 0, eI[2] - LI[2]);
            return Math.hypot(AI, eI[1] - LI[1], XI)
          }(SI, fI, eI) < 6 && Math.random() > Cc) return;
        const GI = [(SI[0] + fI[0]) / 2, fI[1] + .05, (SI[2] + fI[2]) / 2],
          uI = [(fI[0] - SI[0]) / 2 - .5, .05, (fI[2] - SI[2]) / 2 - .5];
        this.steam ??= II.createParticles(mc, {
          pos: GI,
          half: uI
        }), this.steam.moveTo(GI, uI), this.steam.emit(1)
      }
      updateHums(II, LI, eI, AI) {
        const XI = new Map;
        for (const KI of eI) "reactor" === KI.kind && KI.level > 0 && sc(KI.box.ctrl, AI) <= 576 && XI.set(`${aI=KI.box.ctrl,`${aI[0]},${aI[1]},${aI[2]}`}:${KI.level}`, KI);
        var aI;
        for (const [KI, SI] of this.hums) XI.has(KI) || (SI.stop(), this.hums.delete(KI));
        for (const [KI, SI] of XI) {
          if (this.hums.has(KI)) continue;
          const {
            lo: eI,
            hi: AI
          } = uf(SI.box), XI = [(eI[0] + AI[0]) / 2, eI[1], (eI[2] + AI[2]) / 2], aI = II.playSound(LI, "rocketEngineLoop", .08 + .06 * SI.level, .55, {
            NI: XI,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          aI && this.hums.set(KI, aI)
        }
      }
    }

    function sc(II, LI) {
      return (II[0] - LI[0]) ** 2 + (II[1] - LI[1]) ** 2 + (II[2] - LI[2]) ** 2
    }
    class Wc {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      vT(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const AI = [II.baf2BombAt[0], II.baf2BombAt[1], II.baf2BombAt[2]],
          XI = II.baf2BombR;
        if (II.baf2BombBoom) {
          const II = Math.hypot(LI[0] - AI[0], LI[1] - AI[1], LI[2] - AI[2]);
          this.zy({
            fuse: null,
            blast: {
              at: AI,
              r: XI,
              receivedAt: eI,
              distance: II,
              flash: II <= 3 * XI
            }
          })
        } else this.zy({
          ...this.snapshot,
          fuse: II.baf2BombMs > 0 ? {
            at: AI,
            r: XI,
            endsAt: eI + II.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      zy(II) {
        this.snapshot = II;
        for (const LI of this.listeners) LI()
      }
    }
    const Fc = (0, AI.memo)((function(II) {
      var LI;
      let {
        store: eI
      } = II;
      const {
        t: XI
      } = (0, HX.C)(), [aI, KI] = (0, AI.useState)((() => eI.get())), [SI, fI] = (0, AI.useState)((() => performance.now()));
      (0, AI.useEffect)((() => (KI(eI.get()), eI.subscribe((() => {
        KI(eI.get()), fI(performance.now())
      })))), [eI]);
      const {
        fuse: GI,
        blast: uI
      } = aI;
      (0, AI.useEffect)((() => {
        if (!GI) return;
        const II = setInterval((() => {
          fI(performance.now())
        }), 250);
        return () => {
          clearInterval(II)
        }
      }), [GI]);
      const [yI, TI] = (0, AI.useState)(!1);
      (0, AI.useEffect)((() => {
        if (null === uI || void 0 === uI || !uI.flash) return;
        TI(!0);
        const II = setTimeout((() => {
          TI(!1)
        }), 2500);
        return () => {
          clearTimeout(II)
        }
      }), [uI]);
      const HI = GI ? function(II, LI) {
        return II.endsAt <= LI ? 0 : Math.ceil((II.endsAt - LI) / 1e3)
      }(GI, SI) : 0;
      return (0, Ga.jsxs)(Ga.Fragment, {
        children: [HI > 0 && (0, Ga.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: XI("buildAFactory2Game:bombCountdown", {
            amount: String(HI),
            radius: String(null !== (LI = null === GI || void 0 === GI ? void 0 : GI.r) && void 0 !== LI ? LI : 0)
          })
        }), yI && (0, Ga.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function lc(II) {
      const LI = Math.min(4, Math.max(1, II / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * II / 4)),
        capSpread: Math.min(5 * II / 8, 24 * LI),
        capThick: 6 * LI,
        stemHalfWidth: 3 * LI,
        puffScale: LI
      }
    }
    class nc {
      constructor() {
        this.held = !1
      }
      hold(II) {
        II.getCameraFar() < 1e3 && (II.setCameraFar(1e3), this.held = !0)
      }
      release(II) {
        this.held && (this.held = !1, II.setCameraFar(null))
      }
    }
    const Dc = 1 / .6,
      Oc = [.2, .1, .2],
      Mc = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Nc = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: HS.d.Standard,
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
      Zc = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: HS.d.Standard,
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
      jc = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: HS.d.Standard,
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
      Qc = {
        texture: Kc,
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
        blendMode: HS.d.Add
      };
    class ic {
      constructor(II) {
        this.store = II, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new nc, this.timers = []
      }
      onAfterRender(II, LI) {
        const eI = performance.now(),
          AI = 0 === this.lastMs ? 0 : Math.min(eI - this.lastMs, 250) / 1e3;
        this.lastMs = eI;
        const {
          fuse: XI,
          blast: aI
        } = this.store.get();
        null !== aI && aI !== this.shownBlast && (this.shownBlast = aI, this.startBlast(II, LI, aI, eI));
        const KI = II.particlesEnabled();
        null !== XI && XI.endsAt > eI && KI ? this.emitBeacon(II, XI, AI, eI) : this.beaconBudget = 0, null !== this.cloud && (eI - this.cloud.startMs > 33e3 ? this.disposeCloud(II) : (this.far.hold(II), KI && this.emitCloud(II, AI, eI)))
      }
      dispose(II) {
        var LI;
        null === (LI = this.beacon) || void 0 === LI || LI.dispose(), this.beacon = null, this.disposeCloud(II);
        for (const eI of this.timers) clearTimeout(eI);
        this.timers.length = 0
      }
      emitBeacon(II, LI, eI, AI) {
        const XI = LI.endsAt - AI < 5e3 ? 350 : 1e3,
          aI = .5 + .5 * Math.sin(2 * Math.PI * AI / XI);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * aI * eI, 4), this.beaconBudget < 1) return;
        const KI = Math.floor(this.beaconBudget);
        this.beaconBudget -= KI;
        const [SI, fI, GI] = LI.at, uI = [SI + .5, fI + 1.1, GI + .5];
        this.beacon ??= II.createParticles(Qc, {
          pos: uI,
          half: Oc
        }), this.beacon.moveTo(uI), this.beacon.emit(KI)
      }
      startBlast(II, LI, eI, AI) {
        var XI;
        null === (XI = this.beacon) || void 0 === XI || XI.dispose(), this.beacon = null, this.disposeCloud(II);
        const aI = (0, yS.isMobile)() ? .5 : 1;
        this.streams = [Nc, Zc, jc].map((II => {
          const LI = Math.round(II.count * aI);
          return {
            spec: II,
            particles: null,
            rate: LI / ((II.toMs - II.fromMs) / 1e3),
            budget: 0,
            left: LI
          }
        })), this.cloud = {
          blast: eI,
          startMs: AI
        };
        const KI = Math.max(.25, 1 - eI.distance / (6 * eI.r)),
          SI = eI.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [eI, AI, XI] of Mc) Ec(II, LI, eI, KI * AI, XI)
        }), SI))
      }
      emitCloud(II, LI, eI) {
        const {
          blast: AI,
          startMs: XI
        } = this.cloud, aI = eI - XI, [KI, SI, fI] = AI.at, GI = lc(AI.r);
        for (const uI of this.streams) {
          const {
            spec: eI
          } = uI;
          if (uI.left <= 0 || aI < eI.fromMs) continue;
          uI.budget += uI.rate * LI;
          const XI = Math.min(Math.floor(uI.budget), uI.left);
          if (XI < 1) continue;
          uI.budget -= XI, uI.left -= XI;
          const yI = uI.particles ??= this.createStream(II, eI, AI);
          if (eI === Nc) {
            const II = GI.stemHalfWidth;
            yI.moveTo([KI, SI + 1, fI], [II, 1, II])
          } else if (eI === Zc) {
            const II = GI.capSpread * Math.min(1, (aI - eI.fromMs) / 3e3),
              LI = Math.sqrt(Math.random()),
              AI = 2 * Math.random() * Math.PI,
              XI = Math.cos(AI) * LI,
              uI = Math.sin(AI) * LI,
              TI = KI + XI * II,
              HI = fI + uI * II,
              vI = GI.capThick,
              cI = SI + GI.capHeight + vI * (1 - LI * LI) * 2;
            yI.setDirections([.7 * XI, .05, .7 * uI], [XI, .2, uI]), yI.moveTo([TI, cI, HI], [vI, vI, vI])
          } else {
            this.ringAngle += 2.39996;
            const II = Math.cos(this.ringAngle),
              LI = Math.sin(this.ringAngle);
            yI.setDirections([II, .05, LI], [II, .1, LI]), yI.moveTo([KI + 2 * II, SI + .5, fI + 2 * LI], [0, .5, 0])
          }
          yI.emit(XI)
        }
      }
      createStream(II, LI, eI) {
        const {
          r: AI
        } = eI, XI = Math.max(LI.life[0], AI / 25), aI = LI === jc ? [.9 * XI, XI] : LI.life, KI = lc(AI), SI = LI === jc ? 1 : KI.puffScale, fI = {
          texture: Kc,
          capacity: LI.count + 4,
          minLifeTime: aI[0] / Dc,
          maxLifeTime: aI[1] / Dc,
          minSize: LI.size[0] * SI,
          maxSize: LI.size[1] * SI,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, LI.gravity * Dc * Dc, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: LI.from[0],
            maxColor: LI.from[1]
          }, {
            timeFraction: .6,
            minColor: Vc(LI.from[0], LI.to[0]),
            maxColor: Vc(LI.from[1], LI.to[1])
          }, {
            timeFraction: 1,
            minColor: LI.to[0],
            maxColor: LI.to[1]
          }],
          blendMode: LI.blend
        };
        if (LI === Nc) {
          const II = KI.capHeight / ((aI[0] + aI[1]) / 2);
          fI.minEmitPower = .9 * II * Dc, fI.maxEmitPower = 1.05 * II * Dc, fI.dir1 = [-.1, 1, -.1], fI.dir2 = [.1, 1, .1]
        } else LI === Zc ? (fI.minEmitPower = 1.2, fI.maxEmitPower = 2, fI.dir1 = [-1, .05, -1], fI.dir2 = [1, .2, 1]) : (fI.minEmitPower = 39.583333333333336, fI.maxEmitPower = 41.66666666666667, fI.dir1 = [1, 0, 0], fI.dir2 = [1, 0, 0]);
        return II.createParticles(fI, {
          pos: eI.at
        })
      }
      disposeCloud(II) {
        for (const eI of this.streams) {
          var LI;
          null === (LI = eI.particles) || void 0 === LI || LI.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(II)
      }
    }

    function Vc(II, LI) {
      return [(II[0] + LI[0]) / 2, (II[1] + LI[1]) / 2, (II[2] + LI[2]) / 2, .75 * II[3]]
    }

    function Ec(II, LI, eI, AI, XI) {
      try {
        II.playSound(LI, eI, AI, XI)
      } catch (aI) {
        console.error(aI)
      }
    }
    const xc = {
        capacity: 720,
        perS: 100
      },
      Yc = {
        capacity: 320,
        perS: 44
      };
    class rc {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(II, LI) {
        this.zone = {
          centre: [...II.centre],
          r: II.r,
          band: II.band ? [II.band[0], II.band[1]] : void 0
        }, this.endsAt = LI
      }
      stop() {
        this.zone = null
      }
      vT(II, LI) {
        const {
          baf2FalloutMs: eI,
          baf2FalloutAt: AI,
          baf2FalloutR: XI,
          baf2FalloutY: aI
        } = II;
        eI > 0 && AI && void 0 !== XI ? this.start({
          centre: AI,
          r: XI,
          band: aI
        }, LI + eI) : this.stop()
      }
      perS(II, LI, eI) {
        const AI = this.zone;
        if (!AI) return 0;
        const XI = this.endsAt - II;
        return XI <= 0 ? (this.zone = null, 0) : AI.band && (LI[1] < AI.band[0] || LI[1] > AI.band[1]) || Math.hypot(LI[0] - AI.centre[0], LI[2] - AI.centre[2]) > AI.r ? 0 : eI.perS * Math.min(1, XI / 5e3)
      }
    }
    const Rc = [5, 7],
      qc = [24, 8, 24],
      tc = .5,
      gc = 1 / .6,
      Pc = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class bc {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, yS.isMobile)();
        this.state = new rc, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(II) {
          return II ? Yc : xc
        }(II)
      }
      startFallout(II, LI) {
        this.state.start(II, LI)
      }
      stopFallout() {
        this.state.stop()
      }
      vT(II) {
        this.state.vT(II, performance.now())
      }
      onAfterRender(II, LI) {
        var eI;
        const AI = performance.now(),
          XI = 0 === this.lastMs ? 0 : Math.min(AI - this.lastMs, 250) / 1e3;
        this.lastMs = AI;
        const aI = this.state.perS(AI, LI, this.tier);
        if (aI <= 0 || !II.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + aI * XI, aI / 4);
        const KI = Math.floor(this.budget);
        if (KI < 1) return;
        this.budget -= KI;
        const SI = this.at;
        SI[0] = LI[0], SI[1] = LI[1] + 12, SI[2] = LI[2];
        const fI = null !== (eI = this.systems) && void 0 !== eI ? eI : this.create(II, SI),
          GI = this.amounts;
        GI[0] = 0, GI[1] = 0;
        for (let uI = 0; uI < KI; uI++) GI[Math.random() < .3 ? 1 : 0]++;
        for (let uI = 0; uI < fI.length; uI++) GI[uI] > 0 && (fI[uI].moveTo(SI, qc), fI[uI].emit(GI[uI]))
      }
      dispose() {
        for (const LI of null !== (II = this.systems) && void 0 !== II ? II : []) {
          var II;
          LI.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(II, LI) {
        return this.systems = Pc.map((eI => {
          let {
            rgba: [AI, XI, aI, KI],
            share: SI
          } = eI;
          const fI = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * SI),
            minLifeTime: Rc[0] / gc,
            maxLifeTime: Rc[1] / gc,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [tc, -1, tc],
            colorGradients: [{
              timeFraction: 0,
              minColor: [AI, XI, aI, 0]
            }, {
              timeFraction: .15,
              minColor: [AI, XI, aI, KI]
            }, {
              timeFraction: .8,
              minColor: [AI, XI, aI, KI]
            }, {
              timeFraction: 1,
              minColor: [AI, XI, aI, 0]
            }],
            blendMode: HS.d.Standard
          };
          return II.createParticles(fI, {
            pos: LI,
            half: qc
          })
        })), this.systems
      }
    }
    const kc = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function oc(II) {
      const LI = /\|rot(\d)/.exec(II);
      return kc[LI ? Number(LI[1]) : 1]
    }
    var IJ = eI(719),
      LJ = eI(65611);
    const eJ = new Set(IJ.h);

    function AJ(II) {
      if (-2 !== II.count) return null;
      const LI = bI(II.item);
      return null !== LI && eJ.has(LI) ? LI : null
    }

    function XJ(II) {
      const {
        width: LI,
        height: eI
      } = (0, LJ.c)(II).hitBoxDimensions;
      return .55 / Math.max(LI, eI)
    }

    function aJ(II, LI, eI) {
      if (!eI) return !1;
      const AI = II[0] + .5 - LI[0],
        XI = II[1] + .5 - LI[1],
        aI = II[2] + .5 - LI[2];
      return AI * AI + XI * XI + aI * aI <= 576
    }

    function KJ(II, LI) {
      return Math.atan2(II[0], II[2]) + Math.PI + LI
    }

    function SJ(II, LI) {
      const eI = 2 * Math.PI;
      return (II + eI * LI / 1e4) % eI
    }
    class fJ {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = II, this.now = LI, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = II.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(II, LI) {
        if (0 === this.farms.size) return;
        const eI = this.now(),
          AI = Number.isNaN(this.frameMs) ? 0 : Math.min(eI - this.frameMs, 100);
        this.frameMs = eI, eI - this.checkedMs >= 1e3 && (this.checkedMs = eI, this.check(II, LI));
        for (const XI of this.farms.values()) XI.shown && XI.running && null !== XI.model && AI > 0 && (XI.spin = SJ(XI.spin, AI), XI.model.setPose(XI.feet, KJ(XI.front, XI.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const II of this.farms.values()) this.drop(II);
        this.farms.clear()
      }
      sync() {
        const II = new Set;
        for (const LI of this.labels.list()) {
          const eI = AJ(LI);
          if (null === eI) continue;
          II.add(LI.key);
          const AI = this.farms.get(LI.key);
          if ((null === AI || void 0 === AI ? void 0 : AI.mob) === eI) continue;
          AI && this.drop(AI);
          const [XI, aI, KI] = LI.pos;
          this.farms.set(LI.key, {
            pos: LI.pos,
            feet: [XI + .5, aI + 1, KI + .5],
            mob: eI,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [LI, eI] of this.farms) II.has(LI) || (this.drop(eI), this.farms.delete(LI));
        this.checkedMs = -1 / 0
      }
      check(II, LI) {
        for (const eI of this.farms.values()) {
          const [AI, XI, aI] = eI.pos, KI = Tv(II, eI.pos);
          null !== KI && ze(KI) === YI && aJ(eI.pos, LI, "Air" === Tv(II, [AI, XI + 1, aI])) ? (eI.running = KI.endsWith("|Running"), eI.front = oc(KI), null === eI.model && (eI.model = II.createMobModel(eI.mob, XJ(eI.mob)), null === eI.model) || (eI.model.setPose(eI.feet, KJ(eI.front, eI.spin)), eI.shown || (eI.model.setVisible(!0), eI.shown = !0))) : (eI.shown && null !== eI.model && eI.model.setVisible(!1), eI.shown = !1)
        }
      }
      drop(II) {
        var LI;
        null === (LI = II.model) || void 0 === LI || LI.dispose(), II.model = null, II.shown = !1
      }
    }
    class GJ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(II) {
        var LI;
        this.island = II.baf2ColIsland, this.islandSite = (LI = II.baf2ColSite) && 8 === LI.length ? {
          spawnXZ: [LI[0], LI[1]],
          coreXZ: [LI[2], LI[3]],
          minXZ: [LI[4], LI[5]],
          maxXZ: [LI[6], LI[7]]
        } : null, this.views = II.baf2ColList.map((II => ({
          entry: uL(II)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(II) {
        this.status = II, this.emit()
      }
      onOpen(II) {
        this.openHeld = II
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
        return this.views.map((II => II.entry))
      }
      entryAtRoot(II) {
        var LI;
        return null === (LI = this.views.find((LI => {
          let {
            entry: eI
          } = LI;
          return eI.focus[0] === II[0] && eI.focus[1] === II[1] + 1 && eI.focus[2] === II[2]
        }))) || void 0 === LI ? void 0 : LI.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(II, LI) {
        return Jf(this.entries(), II, LI)
      }
      lookSource() {
        return {
          handles: II => eA(II) >= 0 || AA(II),
          line: (II, LI) => this.lookLine(II, LI),
          version: () => this.beamsVersion
        }
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const II of this.listeners) II()
      }
    }
    const uJ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((II => II / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((II => [II, II + 1, II + 2, II, II + 2, II + 3]))
    };

    function yJ(II, LI, eI, AI, XI, aI, KI) {
      let SI = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const fI = Math.cos(SI),
        GI = Math.sin(SI),
        uI = II.positions.length / 3,
        {
          positions: yI,
          indices: TI
        } = uJ;
      for (let HI = 0; HI < yI.length; HI += 3) {
        const SI = yI[HI] * XI,
          uI = yI[HI + 2] * KI;
        II.positions.push(LI + SI * fI + uI * GI, eI + yI[HI + 1] * aI, AI - SI * GI + uI * fI)
      }
      for (const HI of TI) II.indices.push(uI + HI)
    }

    function TJ(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return LI < 1 ? {
        rgb: II,
        alpha: LI
      } : {
        rgb: II,
        alpha: 1,
        opaque: !0
      }
    }
    class HJ {
      constructor(II, LI) {
        this.style = II, this.perSource = LI, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(II) {
        this.sources = II, 0 === II.length && (this.budget = 0)
      }
      gy(II, LI, eI) {
        const AI = this.sources.length;
        if (0 !== AI) {
          var XI, aI;
          this.budget = Math.min(this.budget + (XI = AI, aI = this.perSource, Math.min(XI * aI, nf) * LI), 2);
          for (let LI = 0; LI < AI && this.budget >= 1; LI++) {
            const LI = this.sources[this.cursor % AI];
            this.cursor = (this.cursor + 1) % AI;
            if (!(Math.max(Math.abs(LI.x - eI[0]), Math.abs(LI.y - eI[1]), Math.abs(LI.z - eI[2])) > 32)) return this.puff(II, LI), void this.budget--
          }
        }
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.dispose(), this.particles = null, this.sources = []
      }
      puff(II, LI) {
        let {
          x: eI,
          y: AI,
          z: XI,
          h: aI,
          faces: KI
        } = LI;
        const SI = function(II, LI, eI, AI, XI) {
            const [aI, KI, SI] = XI[Math.floor(Math.random() * XI.length)], fI = .04, GI = (II, LI, eI) => II > 0 ? LI + eI + fI : II < 0 ? LI - fI : LI + .1, uI = (II, LI, eI) => II > 0 ? LI + eI + fI : II < 0 ? LI - fI : LI + eI - .1, yI = [GI(aI, II, 1), GI(KI, LI, AI), GI(SI, eI, 1)], TI = [uI(aI, II, 1), uI(KI, LI, AI), uI(SI, eI, 1)];
            return {
              pos: [(yI[0] + TI[0]) / 2, (yI[1] + TI[1]) / 2, (yI[2] + TI[2]) / 2],
              half: [(TI[0] - yI[0]) / 2, (TI[1] - yI[1]) / 2, (TI[2] - yI[2]) / 2],
              out: [aI, KI, SI]
            }
          }(eI, AI, XI, aI, KI),
          {
            style: fI
          } = this,
          GI = this.particles ??= II.createParticles(fc(fI, Math.ceil(fI.count * nf * fI.life[1]) + 4), SI);
        GI.moveTo(SI.pos, SI.half);
        const [uI, yI, TI] = SI.out, HI = fI.spread;
        GI.setDirections([uI - HI, .6 + yI, TI - HI], [uI + HI, 1 + yI, TI + HI]), GI.emit(fI.count)
      }
    }
    const vJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class cJ {
      constructor() {
        this.green = new HJ(Of.green, Ff), this.pink = new HJ(Of.pink, lf), this.colliders = [], this.lastMs = 0
      }
      setSources(II) {
        this.colliders = II;
        const LI = [],
          eI = [];
        for (const AI of II) {
          const [II, XI, aI] = AI.focus;
          LI.push({
            x: II,
            y: XI - 1,
            z: aI,
            h: 2,
            faces: vJ
          });
          for (let LI = 0; LI < 4; LI++) {
            if (!AI.live[LI]) continue;
            const [II, XI, aI] = KA(AI.focus, LI, Pe.LASER_D), [KI, , SI] = aA[LI], fI = vJ.filter((II => II[0] !== KI || II[2] !== SI || 0 !== II[1]));
            eI.push({
              x: II,
              y: XI,
              z: aI,
              h: 1,
              faces: fI
            })
          }
        }
        this.green.setSources(LI), this.pink.setSources(eI)
      }
      onAfterRender(II) {
        const LI = performance.now(),
          eI = 0 === this.lastMs ? 0 : Math.min(LI - this.lastMs, 250) / 1e3;
        if (this.lastMs = LI, 0 === this.colliders.length || !II.particlesEnabled()) return;
        const AI = II.getCameraPosition();
        this.green.gy(II, eI, AI), this.pink.gy(II, eI, AI)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const JJ = 1.04,
      BJ = TJ([1, 120 / 255, 220 / 255]),
      hJ = TJ([1, .25, .25], .35);
    class pJ {
      constructor(II) {
        this.store = II, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new cJ
      }
      onAfterRender(II) {
        this.store.version() !== this.builtVersion && this.rebuild(II);
        const LI = performance.now();
        for (const eI of this.beams) {
          const AI = 1 + .35 * Math.sin(LI / 700 * Math.PI * 2 + eI.phase);
          II.setGameMesh(eI.mesh, {
            scale: [eI.alongX ? 1 : AI, AI, eI.alongX ? AI : 1]
          })
        }
        this.glow.onAfterRender(II)
      }
      dispose(II) {
        this.clear(II), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(II) {
        this.clear(II), this.builtVersion = this.store.version();
        const LI = [];
        for (const {
            entry: eI
          }
          of this.store.colliders()) eI.on && eI.live.some(Boolean) && (this.addBeams(II, eI), LI.push(eI)), eI.blockers.length > 0 && this.addMarkers(II, eI);
        this.glow.setSources(LI)
      }
      addBeams(II, LI) {
        const [eI, AI, XI] = LI.focus, aI = Wf - .25, KI = (.25 + Wf) / 2;
        for (let SI = 0; SI < 4; SI++) {
          if (!LI.live[SI]) continue;
          const [fI, , GI] = aA[SI], uI = 0 !== fI, yI = {
            positions: [],
            indices: []
          };
          yJ(yI, 0, 0, 0, uI ? aI : .2, .2, uI ? .2 : aI);
          const TI = [eI + .5 + fI * KI, AI + .5, XI + .5 + GI * KI],
            HI = II.createGameMesh(yI, BJ, TI);
          this.meshes.push(HI), this.beams.push({
            mesh: HI,
            alongX: uI,
            phase: SI * Math.PI / 2
          })
        }
      }
      addMarkers(II, LI) {
        const eI = LI.blockers[0],
          AI = {
            positions: [],
            indices: []
          };
        for (const [XI, aI, KI] of LI.blockers) yJ(AI, XI - eI[0] + .5, aI - eI[1] + .5, KI - eI[2] + .5, JJ, JJ, JJ);
        this.meshes.push(II.createGameMesh(AI, hJ, eI))
      }
      clear(II) {
        for (const LI of this.meshes) II.disposeGameMesh(LI);
        this.meshes = [], this.beams = []
      }
    }
    const zJ = [.56, .83, 1],
      dJ = [1, .73, .08],
      CJ = [1, .25, .25],
      wJ = [.85, .85, .85],
      mJ = [.3, .45, .6];

    function UJ(II, LI, eI, AI) {
      let XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        aI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const KI = XI / 2,
        SI = XI + aI;
      for (const fI of [-KI, KI])
        for (const XI of [-KI, KI]) yJ(II, LI, eI + fI, AI + XI, SI, aI, aI), yJ(II, LI + fI, eI, AI + XI, aI, SI, aI), yJ(II, LI + fI, eI + XI, AI, aI, aI, SI)
    }

    function sJ(II) {
      return LI => II.isBlockInLoadedChunk(LI[0], LI[1], LI[2]) && 0 === II.getBlockId(LI[0], LI[1], LI[2])
    }

    function WJ(II) {
      return II.map((II => {
        let {
          free: LI,
          blocked: eI,
          gaps: AI,
          supports: XI
        } = II;
        return `${LI.join(";")}|${eI.join(";")}|${AI.join(";")}|${XI.join(";")}`
      })).join("/")
    }

    function FJ(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        XI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const aI = LI[0],
        KI = {
          positions: [],
          indices: []
        };
      for (const [SI, fI, GI] of LI) UJ(KI, SI - aI[0] + .5, fI - aI[1] + .5, GI - aI[2] + .5, AI, XI);
      return II.createGameMesh(KI, eI, aI)
    }
    class lJ {
      constructor(II) {
        this.store = II, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(II, LI, eI) {
        var AI;
        const XI = null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name;
        if (XI !== ke && XI !== be) return void("" !== this.shownKey && this.show(II, "", []));
        const aI = performance.now();
        if (aI - this.lastCheckMs >= 200 && (this.lastCheckMs = aI, XI === ke ? this.check(II, eI) : this.preview(II, eI)), this.pulses.length > 0) {
          const LI = 1 + .12 * Math.sin(aI / 1e3 * 1.25 * Math.PI * 2),
            eI = [LI, LI, LI];
          for (const AI of this.pulses) II.setGameMesh(AI, {
            scale: eI
          })
        }
      }
      dispose(II) {
        this.clear(II), this.shownKey = ""
      }
      check(II, LI) {
        const eI = sJ(II),
          AI = [];
        for (const {
            entry: aI
          }
          of this.store.colliders()) {
          aI.focus.every(((II, eI) => Math.abs(II + .5 - LI[eI]) <= Pe.GHOST_REACH)) && AI.push(sf(aI, eI))
        }
        const XI = WJ(AI);
        XI !== this.shownKey && this.show(II, XI, AI)
      }
      preview(II, LI) {
        const eI = II.getTargetedBlock(),
          AI = eI ? [eI.YF[0], eI.YF[1], eI.YF[2]] : null,
          XI = null !== AI && AI.every(((II, eI) => Math.abs(II + .5 - LI[eI]) <= 8)),
          aI = this.store.site(),
          KI = XI && aI ? function(II, LI, eI) {
            const AI = XA(II);
            if (!AI.every(LI)) return null;
            const XI = GA(II, eI);
            return {
              column: AI,
              spots: sf({
                focus: AI[1],
                lasers: [!1, !1, !1, !1],
                open: XI,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, LI),
              fits: XI.filter(Boolean).length >= Pe.MIN_SPOTS
            }
          }(AI, sJ(II), aI) : null,
          SI = KI ? [KI.spots] : [],
          fI = KI ? `preview ${AI.join(",")}|${KI.fits}|${WJ(SI)}` : "";
        var GI, uI;
        fI !== this.shownKey && this.show(II, fI, SI, null !== (GI = null === KI || void 0 === KI ? void 0 : KI.column) && void 0 !== GI ? GI : [], null === (uI = null === KI || void 0 === KI ? void 0 : KI.fits) || void 0 === uI || uI)
      }
      show(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          XI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(II), this.shownKey = LI, AI.length > 0 && this.meshes.push(FJ(II, AI, TJ(XI ? wJ : CJ)));
        for (const {
            free: aI,
            blocked: KI,
            gaps: SI,
            supports: fI
          }
          of eI) {
          for (const [LI, eI, AI] of aI) {
            const XI = {
              positions: [],
              indices: []
            };
            UJ(XI, 0, 0, 0);
            const aI = II.createGameMesh(XI, TJ(zJ), [LI + .5, eI + .5, AI + .5]);
            this.meshes.push(aI), this.pulses.push(aI)
          }
          KI.length > 0 && this.meshes.push(FJ(II, KI, TJ(dJ))), SI.length > 0 && this.meshes.push(FJ(II, SI, TJ(CJ), 1.06, .07)), fI.length > 0 && this.meshes.push(FJ(II, fI, TJ(mJ)))
        }
      }
      clear(II) {
        for (const LI of this.meshes) II.disposeGameMesh(LI);
        this.meshes = [], this.pulses = []
      }
    }
    class nJ {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(II) {
        if (!II.baf2TermOpen) return !1;
        II.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [LI, eI] of II.baf2TermItems) eI > 0 ? this.stored.set(LI, eI) : this.stored.delete(LI);
        if (II.baf2TermHeld && (this.held = new Map(II.baf2TermHeld)), this.pending = this.pending.filter((LI => LI.seq > II.baf2TermAcked)), this.silos = II.baf2TermSilos, this.readOnly = II.baf2TermReadOnly, this.pocket = !0 === II.baf2TermPocket, II.baf2TermReset) this.resort();
        else {
          const II = new Set(this.order);
          for (const LI of this.stored.keys()) II.has(LI) || this.order.push(LI)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((II, LI) => this.amount(LI) - this.amount(II) || II.localeCompare(LI))), this.changed()
      }
      take(II, LI) {
        const eI = SL(II, this.amount(LI));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: LI,
          amount: eI,
          put: !1
        }), this.recents = [LI, ...this.recents.filter((II => II !== LI))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: LI
        }
      }
      put(II, LI) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: LI,
          amount: SL(II, this.heldAmount(LI)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: II,
          baf2TerminalItem: LI
        }
      }
      putAll() {
        this.seq++;
        for (const II of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: II,
          amount: this.heldAmount(II),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(II) {
        var LI;
        let eI = null !== (LI = this.stored.get(II)) && void 0 !== LI ? LI : 0;
        for (const AI of this.pending) AI.item === II && (eI += AI.put ? AI.amount : -AI.amount);
        return Math.max(0, eI)
      }
      heldAmount(II) {
        var LI;
        let eI = null !== (LI = this.held.get(II)) && void 0 !== LI ? LI : 0;
        for (const AI of this.pending) AI.put && AI.item === II && (eI -= AI.amount);
        return Math.max(0, eI)
      }
      heldItems() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((LI => LI === II || this.heldAmount(LI) > 0))
      }
      items() {
        return this.order.filter((II => this.amount(II) > 0))
      }
      recent() {
        return this.recents.filter((II => this.amount(II) > 0))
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
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      changed() {
        this.version++;
        for (const II of this.listeners) II()
      }
    }
    var DJ = eI(65616);
    const OJ = {
      isBlock: II => void 0 !== WI.j[II],
      harvestType: II => {
        var LI;
        return null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.harvestType
      },
      harvestLevel: II => {
        var LI;
        return null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.harvestLevel
      },
      dropsNothing: II => {
        var LI;
        return null === (null === (LI = WI.j[II]) || void 0 === LI ? void 0 : LI.drops)
      },
      displayName: II => {
        var LI;
        return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.displayName
      },
      description: II => {
        var LI;
        return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.description
      },
      harvests: II => {
        var LI;
        return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.harvests
      },
      level: II => {
        var LI;
        return null === (LI = lK.h[II]) || void 0 === LI ? void 0 : LI.level
      }
    };

    function MJ(II, LI, eI) {
      return function(II, LI, eI, AI) {
        var XI, aI;
        const KI = LI.split("|")[0],
          SI = II.isBlock(LI) ? LI : II.isBlock(KI) ? KI : null;
        if (null === SI || "rock" !== II.harvestType(SI) || II.dropsNothing(SI) && !UA.has(KI)) return null;
        const fI = eI && "rock" === II.harvests(eI) ? null !== (XI = II.level(eI)) && void 0 !== XI ? XI : 0 : null,
          GI = null !== (aI = null !== AI && void 0 !== AI ? AI : II.harvestLevel(SI)) && void 0 !== aI ? aI : 0;
        return (null !== fI ? GI <= fI : 0 === II.harvestLevel(SI)) ? null : JA(II, GI)
      }(OJ, II, LI, eI)
    }

    function NJ(II, LI) {
      return function(II, LI, eI) {
        if (LI === cA[0]) return [(0, xI.gd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, xI.x.whiteUiText)];
        const AI = eI.split("|")[0],
          XI = II.isBlock(AI) ? II.displayName(AI) : void 0,
          aI = "string" === typeof XI ? XI : XI && "translationKey" in XI ? `$t(${XI.translationKey})` : AI;
        return [(0, xI.gd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: aI
          }
        }, xI.x.whiteUiText), (0, xI.gd)({
          translationKey: `item:${(0,xI.sd)(LI)}`
        }, xI.x.yellowUiText)]
      }(OJ, II, LI)
    }
    const ZJ = "buildAFactory2Game:";
    const jJ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function QJ(II) {
      return II.endsWith(" Ore")
    }
    const iJ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      VJ = [],
      EJ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: iJ,
        plan: null,
        atomic: VJ
      },
      xJ = "buildAFactory2Game:",
      YJ = new Set(["Splitter", "Sorting Gate"]),
      rJ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class RJ {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = II, this.planAt = LI, this.tierOf = eI, this.uS = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = EJ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(II, LI, eI) {
        var AI, XI, aI;
        let KI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const SI = null !== (AI = null === (XI = II.tV(LI)) || void 0 === XI ? void 0 : XI.name) && void 0 !== AI ? AI : null,
          fI = II.isPlayerCrouching(LI),
          GI = 0 === eI ? null : this.resolve(II, eI),
          uI = null !== GI && null !== KI && YJ.has(GI.rootName) && function(II, LI) {
            return rJ.some((eI => {
              let [AI, XI] = eI;
              const aI = II.getBlockId(LI[0] + AI, LI[1], LI[2] + XI);
              return 0 !== aI && "Express Belt" === II.getMetaInfo(aI).rootName
            }))
          }(II, KI),
          yI = this.updatePlan(0 === eI ? null : KI),
          TI = this.tierOf(),
          HI = null === KI ? null : (0, DJ.f)(eI),
          vI = null !== HI && null !== KI && (0, DJ.i)(function(II) {
            return (LI, eI, AI) => II.getBlockId(LI, eI, AI)
          }(II), KI[0], KI[1], KI[2], HI),
          cI = this.readAfloat(II, eI, KI);
        if (eI === this.uS && vI === this.missesMaker && cI === this.afloat && SI === this.held && fI === this.crouching && uI === this.express && TI === this.tier && !yI && (!this.targetsLive || !this.liveMoved(KI))) return;
        this.uS = eI, this.missesMaker = vI, this.afloat = cI, this.held = SI, this.crouching = fI, this.express = uI;
        const JI = uI && GI ? function(II) {
          if (null === II.info) return null;
          return II.express ??= {
            ...II.info,
            detail: `${xJ}lookKeepsUpExpress`,
            detailItem: null
          }, II.express
        }(GI) : null !== GI && vI && null !== HI ? this.besideMaker(GI, eI, HI) : null !== GI && cI ? this.hanging(GI) : null !== (aI = null === GI || void 0 === GI ? void 0 : GI.info) && void 0 !== aI ? aI : null;
        this.tier = TI;
        const BI = GI && JI ? function(II, LI) {
          var eI, AI;
          const XI = WI.j[II];
          if (!II.endsWith(" Ore") || "rock" !== (null === XI || void 0 === XI ? void 0 : XI.harvestType) || 0 === XI.harvestLevel) return null;
          const aI = null !== (eI = XI.harvestLevel) && void 0 !== eI ? eI : 0,
            KI = LI ? lK.h[LI] : void 0;
          if ("rock" === (null === KI || void 0 === KI ? void 0 : KI.harvests) && (null !== (AI = KI.level) && void 0 !== AI ? AI : 0) >= aI) return null;
          const SI = (fI = aI, JA(OJ, fI));
          var fI;
          if (null === SI) return null;
          const GI = (0, xX.e)(SI),
            uI = /^[AEIOU]/.test(SI) ? "An" : "";
          if ("rock" === (null === KI || void 0 === KI ? void 0 : KI.harvests) && LI) return {
            key: `${xJ}lookToolTooWeak${uI}`,
            held: (0, xX.e)(LI),
            needed: GI
          };
          return {
            key: SI === cA[0] ? `${xJ}lookNeedAnyPickaxe` : `${xJ}lookNeedPickaxe${uI}`,
            held: null,
            needed: GI
          }
        }(GI.rootName, SI) : null;
        this.targetsLive = !0 === (null === GI || void 0 === GI ? void 0 : GI.live) && null !== KI;
        let hI = null;
        this.targetsLive && GI && KI && this.live && (this.livePos[0] = KI[0], this.livePos[1] = KI[1], this.livePos[2] = KI[2], this.liveVersion = this.live.version(), hI = this.live.line(GI.rootName, KI));
        const pI = null === JI ? iJ : function(II, LI, eI) {
            const AI = function(II, LI, eI) {
              const AI = Ce(II);
              if (null === AI) return null;
              const XI = `${ZJ}lookPortMode_${AI}`,
                aI = FA(LI);
              if (aI && eI) return {
                mode: null,
                detail: XI,
                next: `${ZJ}lookWrenchPickUp`,
                nextState: null
              };
              const KI = we(II),
                SI = null === KI ? null : Ce(KI);
              return null === SI ? {
                mode: null,
                detail: XI,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: XI,
                next: aI ? `${ZJ}lookWrenchNext` : `${ZJ}lookPortWrench`,
                nextState: `${ZJ}lookPortState_${SI}`
              }
            }(II, LI, eI);
            if (null !== AI) return AI;
            const XI = YA(II, LI, eI);
            return null === XI.mode && null === XI.next ? iJ : XI
          }(II.blockIdToBlockName(eI), SI, fI),
          zI = this.plan,
          dI = GI && JI ? this.rowsOf(GI.rootName, TI) : VJ,
          CI = this.snapshot;
        if (!(null === JI ? !CI.visible : CI.visible && JI === CI.info && (wI = BI, mI = CI.tool, wI === mI || null !== wI && null !== mI && wI.key === mI.key && wI.held === mI.held && wI.needed === mI.needed) && function(II, LI) {
            return II === LI || null !== II && null !== LI && II.key === LI.key && JSON.stringify([II.params, II.keys]) === JSON.stringify([LI.params, LI.keys])
          }(hI, CI.live) && function(II, LI) {
            return II.mode === LI.mode && II.detail === LI.detail && II.next === LI.next && II.nextState === LI.nextState
          }(pI, CI.wrench) && wv(zI, CI.plan) && dI === CI.atomic)) {
          var wI, mI;
          this.snapshot = null === JI ? {
            ...CI,
            visible: !1
          } : {
            info: JI,
            visible: !0,
            tool: BI,
            live: hI,
            wrench: pI,
            plan: zI,
            atomic: dI
          };
          for (const II of this.listeners) II()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = EJ, this.uS = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(II, LI, eI) {
        if (null === eI || 0 === LI || !SI() || !QJ(this.resolve(II, LI).rootName)) return !1;
        const AI = `${eI[0]},${eI[1]},${eI[2]},${LI}`,
          XI = performance.now();
        return AI === this.afloatKey && XI - this.afloatAt < qJ ? this.afloat : (this.afloatKey = AI, this.afloatAt = XI, function(II, LI) {
          for (const [eI, AI, XI] of jJ) {
            const aI = LI(II[0] + eI, II[1] + AI, II[2] + XI);
            if (void 0 === aI || null !== aI && !QJ(aI)) return !1
          }
          return !0
        }(eI, ((LI, eI, AI) => function(II, LI, eI, AI) {
          if (!II.isBlockInLoadedChunk(LI, eI, AI)) return;
          const XI = II.getBlockId(LI, eI, AI);
          return 0 === XI ? null : II.getMetaInfo(XI).rootName
        }(II, LI, eI, AI))))
      }
      liveMoved(II) {
        var LI;
        const {
          livePos: eI
        } = this;
        return null === II || II[0] !== eI[0] || II[1] !== eI[1] || II[2] !== eI[2] || (null === (LI = this.live) || void 0 === LI ? void 0 : LI.version()) !== this.liveVersion
      }
      updatePlan(II) {
        const LI = null === II ? "" : II.join(","),
          eI = performance.now();
        if (LI === this.planPos && eI - this.planMs < 250) return !1;
        this.planPos = LI, this.planMs = eI;
        const AI = null === II ? null : this.planAt([II[0], II[1], II[2]]),
          XI = !wv(AI, this.plan);
        return this.plan = AI, XI
      }
      besideMaker(II, LI, eI) {
        let {
          info: AI
        } = II;
        if (null === AI) return null;
        let XI = this.besideMakerById.get(LI);
        if (void 0 === XI) {
          const II = "cryo" === eI ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          XI = {
            ...AI,
            detail: `${xJ}${II}`,
            detailItem: null
          }, this.besideMakerById.set(LI, XI)
        }
        return XI
      }
      hanging(II) {
        let {
          info: LI,
          rootName: eI
        } = II;
        if (null === LI) return null;
        let AI = this.afloatByRoot.get(eI);
        return void 0 === AI && (AI = {
          ...LI,
          detail: `${xJ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(eI, AI)), AI
      }
      rowsOf(II, LI) {
        if (null === LI) return VJ;
        const eI = `${II}|${LI}`;
        let AI = this.rowsByKey.get(eI);
        if (void 0 === AI) {
          const XI = function(II, LI) {
            var eI;
            if (!(II in wL)) return [];
            const AI = null !== (eI = mL[II]) && void 0 !== eI ? eI : [],
              XI = new Map;
            for (const KI of Ua(II, LI))
              if ((AI.includes(KI) || ma(KI.output) && Ca(KI.output) > AL(II)) && Ca(KI.output) <= LI) {
                var aI;
                const II = null !== (aI = XI.get(KI.output)) && void 0 !== aI ? aI : [];
                II.push(KI.input), XI.set(KI.output, II)
              } return Wa([...XI], (II => {
              let [LI] = II;
              return -Ca(LI)
            })).map((II => {
              let [LI, eI] = II;
              return {
                output: LI,
                inputs: eI
              }
            }))
          }(II, LI);
          AI = XI.length > 0 ? XI : VJ, this.rowsByKey.set(eI, AI)
        }
        return AI
      }
      resolve(II, LI) {
        const {
          rootId: eI,
          rootName: AI
        } = II.getMetaInfo(LI), XI = (0, Xe.l)(AI) ? LI : eI;
        let aI = this.byRootId.get(XI);
        const KI = SI();
        if (void 0 === aI || aI.nuclear !== KI) {
          var fI;
          const eI = function(II) {
            return wA(OJ, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II)
          }(AI, II.blockIdToBlockName(LI));
          aI = {
            info: eI,
            rootName: AI,
            live: null !== eI && !0 === (null === (fI = this.live) || void 0 === fI ? void 0 : fI.handles(AI)),
            nuclear: KI
          }, this.byRootId.set(XI, aI)
        }
        return aI
      }
    }
    const qJ = 500;
    var tJ = eI(12858);
    const gJ = (0, AI.memo)((function(II) {
        var LI, eI;
        let {
          store: XI
        } = II;
        const {
          t: aI
        } = (0, HX.C)(), [KI, SI] = (0, AI.useState)(null), {
          top: fI
        } = (0, tJ.G)(KI), [GI, uI] = (0, AI.useState)((() => XI.get()));
        (0, AI.useEffect)((() => (uI(XI.get()), XI.subscribe((() => {
          uI(XI.get())
        })))), [XI]);
        const yI = null !== GI.info;
        (0, AI.useEffect)((() => {
          if (null === fI || !yI) return;
          const II = document.documentElement;
          return II.style.setProperty("--baf2-look-target-top", `${fI}px`), () => {
            II.style.removeProperty("--baf2-look-target-top")
          }
        }), [fI, yI]);
        const {
          isTouchScreen: TI
        } = (0, XX.n)(["isTouchScreen"]), HI = (0, KX.l)().length > 0, {
          info: vI,
          tool: cI,
          live: JI,
          wrench: BI,
          atomic: hI
        } = GI, pI = GI.visible && !HI;
        if (null === vI) return null;
        const zI = null !== BI.detail ? aI(BI.detail) : null !== (LI = GI.plan) && void 0 !== LI && LI.ctrl ? aI("buildAFactory2Game:lookPlanCtrl") : null !== vI.detail ? aI(vI.detail, null === vI.detailItem ? void 0 : {
          item: aI(vI.detailItem)
        }) : null;
        return (0, Ga.jsxs)("div", {
          ref: SI,
          className: GX()("Baf2LookTarget", {
            Visible: pI
          }),
          style: null === fI ? void 0 : {
            top: fI
          },
          "aria-hidden": !pI,
          children: [(0, Ga.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: aI(vI.name)
          }), null !== GI.plan && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: aI(GI.plan.key, {
              kind: aI(GI.plan.kindKey),
              w: String(GI.plan.w),
              h: String(GI.plan.h),
              d: String(GI.plan.d),
              count: String(GI.plan.count)
            })
          }), void 0 !== (null === (eI = GI.plan) || void 0 === eI ? void 0 : eI.why) && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: aI(GI.plan.why)
          }), null !== BI.mode && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: aI(BI.mode)
          }), null !== cI ? (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: aI(cI.key, {
              item: aI(cI.needed),
              held: null === cI.held ? "" : aI(cI.held)
            })
          }) : null !== JI ? (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: aI(JI.key, Mf(aI, JI))
          }) : null !== zI && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: zI
          }), hI.length > 0 && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: aI("buildAFactory2Game:lookAtomicRecipes", {
              list: hI.map((II => {
                let {
                  output: LI,
                  inputs: eI
                } = II;
                const AI = eI.length > 1 ? ` ${aI("buildAFactory2Game:recipeMore",{count:String(eI.length-1)})}` : "";
                return `${aI((0,xX.e)(eI[0]))}${AI} \u2192 ${aI((0,xX.e)(LI))}`
              })).join(", ")
            })
          }), null !== BI.next && (0, Ga.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: aI(BI.next, {
              state: null === BI.nextState ? "" : aI(BI.nextState),
              use: aI(TI ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      PJ = [],
      bJ = [
        [0, -1, 0]
      ];

    function kJ(II) {
      const LI = [II];
      for (let eI = 1; eI <= 4; eI++) eI > 1 && LI.push(`${II}|meta|rot${eI}`), LI.push(`${II}|meta|rot${eI}|Running`);
      return LI
    }

    function oJ(II, LI) {
      return [Math.floor(II[0] / LI), Math.floor(II[1] / LI), Math.floor(II[2] / LI)]
    }

    function IB(II, LI, eI) {
      return `${II},${LI},${eI}`
    }

    function LB(II) {
      const LI = II.split("|")[0];
      if (!oL(LI)) return PJ;
      const eI = wL[LI];
      if (rL(eI)) return bJ;
      const AI = oc(II);
      return RL(eI) ? [
        [-AI[0], -AI[1], -AI[2]]
      ] : uX(eI) ? function(II, LI) {
        const eI = II[0] - 2 * LI[0],
          AI = II[2] - 2 * LI[2],
          XI = [];
        for (let aI = -1; aI <= 1; aI++)
          for (let LI = -1; LI <= 1; LI++) XI.push([eI + aI, II[1], AI + LI]);
        return XI
      }([0, 0, 0], AI) : PJ
    }
    const eB = [.5, .5, .5],
      AB = [.2, .8, .3],
      XB = [.45, 1, .5];
    class aB {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(II) {
        this.indexed = !0;
        for (const LI of BL)
          for (const eI of kJ(LI)) {
            const LI = II.blockNameToBlockId(eI, !0),
              AI = LB(eI);
            null !== LI && AI.length > 0 && (this.offsetsList.push(AI), this.offsetsIndexById[LI] = this.offsetsList.length)
          }
      }
      onAfterRender(II, LI) {
        this.indexed || this.index(II);
        const eI = performance.now();
        if (eI - this.lastCheckMs < 100) return;
        this.lastCheckMs = eI, this.checks++;
        const AI = tH.i.jy,
          [XI, aI, KI] = oJ(LI, AI);
        let SI = !1;
        const fI = [];
        let GI = 0;
        for (let uI = XI - 2; uI <= XI + 2; uI++)
          for (let LI = aI - 1; LI <= aI + 1; LI++)
            for (let XI = KI - 2; XI <= KI + 2; XI++) {
              const aI = GI++,
                KI = IB(uI, LI, XI),
                yI = II.getChunkVersion(uI, LI, XI);
              let TI = this.chunks.get(KI);
              null !== yI ? (TI || (TI = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(KI, TI)), TI.seenAt = this.checks, TI.checkedVersion !== yI && (TI.checkedVersion = yI, SI = !0), TI.scannedVersion !== yI && eI - TI.scannedAt >= 500 && fI.push({
                slot: aI,
                entry: TI,
                origin: [uI * AI, LI * AI, XI * AI]
              })) : (SI ||= void 0 !== TI, this.chunks.delete(KI))
            }
        this.scanDue(II, fI) && (SI = !0);
        for (const [uI, yI] of this.chunks) yI.seenAt !== this.checks && (SI ||= yI.machines.length > 0, this.chunks.delete(uI));
        for (const uI of this.chunks.values())
          for (const [LI, eI, AI] of uI.cellChunks)(Math.abs(LI - XI) > 2 || Math.abs(eI - aI) > 1 || Math.abs(AI - KI) > 2) && this.watchCellChunk(II, LI, eI, AI) && (SI = !0);
        for (const [uI, yI] of this.cellChunks) yI.seenAt !== this.checks && this.cellChunks.delete(uI);
        SI && this.refresh(II)
      }
      dispose(II) {
        this.clearMeshes(II), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(II, LI) {
        const eI = Math.max(LI.findIndex((II => {
          let {
            slot: LI
          } = II;
          return LI >= this.scanFrom
        })), 0);
        let AI = 96;
        for (let XI = 0; XI < LI.length; XI++) {
          const {
            slot: aI,
            entry: KI,
            origin: SI
          } = LI[(eI + XI) % LI.length];
          if (AI -= this.scan(II, KI, SI), AI <= 0) {
            this.scanFrom = aI + 1;
            break
          }
        }
        return LI.length > 0
      }
      scan(II, LI, eI) {
        let [AI, XI, aI] = eI;
        const KI = tH.i.jy,
          SI = this.hits;
        SI.length = 0;
        const fI = II.scanBlocks(AI, XI, aI, AI + KI, XI + KI, aI + KI, this.offsetsIndexById, SI),
          GI = [];
        for (let uI = 0; uI < SI.length; uI += 4) GI.push({
          pos: [SI[uI], SI[uI + 1], SI[uI + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[SI[uI + 3]] - 1]
        });
        return LI.machines = GI, LI.cellChunks = function(II, LI) {
          const eI = new Set,
            AI = [];
          for (const {
              pos: XI,
              offsets: aI
            }
            of II)
            for (const [II, KI, SI] of aI) {
              const aI = oJ([XI[0] + II, XI[1] + KI, XI[2] + SI], LI),
                fI = IB(...aI);
              eI.has(fI) || (eI.add(fI), AI.push(aI))
            }
          return AI
        }(GI, KI), LI.scannedVersion = LI.checkedVersion, LI.scannedAt = performance.now(), Math.max(fI, 1)
      }
      watchCellChunk(II, LI, eI, AI) {
        const XI = IB(LI, eI, AI),
          aI = II.getChunkVersion(LI, eI, AI),
          KI = this.cellChunks.get(XI);
        return null === aI ? this.cellChunks.delete(XI) : (null === KI || void 0 === KI ? void 0 : KI.version) === aI ? (KI.seenAt = this.checks, !1) : (this.cellChunks.set(XI, {
          version: aI,
          seenAt: this.checks
        }), !0)
      }
      refresh(II) {
        const LI = function(II, LI) {
            const eI = new Set,
              AI = [];
            for (const {
                pos: XI,
                offsets: aI
              }
              of II)
              for (const [II, KI, SI] of aI) {
                const aI = XI[0] + II,
                  fI = XI[1] + KI,
                  GI = XI[2] + SI,
                  uI = `${aI},${fI},${GI}`;
                eI.has(uI) || (eI.add(uI), LI(aI, fI, GI) && AI.push([aI, fI, GI]))
              }
            return AI
          }([...this.chunks.values()].flatMap((II => II.machines)), ((LI, eI, AI) => II.isBlockInLoadedChunk(LI, eI, AI) && 0 === II.getBlockId(LI, eI, AI))),
          eI = LI.join(";");
        eI !== this.shownKey && (this.shownKey = eI, this.clearMeshes(II), LI.length > 0 && (this.meshes = [this.build(II, LI, !1), this.build(II, LI, !0)]))
      }
      build(II, LI, eI) {
        const AI = LI[0],
          XI = [],
          aI = [];
        for (const [KI, SI, fI] of LI)(0, gH.g)(XI, aI, [KI - AI[0] + .5, SI - AI[1] + .5, fI - AI[2] + .5], eB, eI);
        return II.createGameMesh({
          positions: XI,
          indices: aI
        }, {
          rgb: eI ? XB : AB,
          alpha: .4
        }, AI)
      }
      clearMeshes(II) {
        for (const LI of this.meshes) II.disposeGameMesh(LI);
        this.meshes = []
      }
    }
    const KB = 1 / .6,
      SB = 200,
      fB = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      GB = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      uB = 2 * Math.PI / 3;
    class yB {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fB;
        this.style = II, this.particles = null, this.points = new Float32Array(800), this.budget = SB, this.lastMs = 0
      }
      static blade() {
        return new yB(GB)
      }
      vT(II, LI) {
        const eI = Math.min(LI.arcStruck, LI.arcPoints.length);
        this.draw(II, [LI.arcFrom, ...LI.arcPoints], LI.arcPoints.slice(0, eI))
      }
      onBlade(II, LI) {
        const [eI, AI, XI] = LI.bladeCentre, [aI, KI] = LI.bladeFacing, SI = eI - 1.5 * aI, fI = XI - 1.5 * KI, GI = Math.atan2(KI, aI), uI = [];
        for (let yI = 0; yI <= 8; yI++) {
          const II = GI - uB / 2 + uB * yI / 8;
          uI.push([SI + 2.5 * Math.cos(II), AI, fI + 2.5 * Math.sin(II)])
        }
        this.draw(II, uI, LI.bladeStruck)
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null
      }
      draw(II, LI, eI) {
        if (!II.particlesEnabled() || LI.length < 2) return;
        const AI = performance.now();
        this.budget = Math.min(SB, this.budget + (AI - this.lastMs) / 1e3 * SB), this.lastMs = AI;
        const XI = [];
        let aI = 0,
          KI = LI[0];
        for (const BI of LI.slice(1)) {
          const II = Math.min(48, Math.round(Math.hypot(BI[0] - KI[0], BI[1] - KI[1], BI[2] - KI[2]) * this.style.perBlock));
          XI.push([KI, BI, II]), aI += II, KI = BI
        }
        const SI = eI.length;
        aI += 10 * SI;
        const fI = aI > this.budget ? this.budget / aI : 1;
        if (0 === aI || fI * aI < 1) return;
        const GI = LI[0],
          [uI, yI, TI] = GI,
          HI = this.points;
        let vI = 0;
        const cI = (II, LI, eI, AI) => {
          const XI = 4 * vI;
          HI[XI] = II - uI, HI[XI + 1] = LI - yI, HI[XI + 2] = eI - TI, HI[XI + 3] = AI, vI++
        };
        XI.forEach(((II, LI) => {
          let [eI, AI, XI] = II;
          const aI = Math.min(Math.floor(XI * fI), SB - vI),
            KI = Math.hypot(AI[0] - eI[0], AI[1] - eI[1], AI[2] - eI[2]),
            SI = 0 === LI && KI > 0 ? Math.min(.5, .1 * KI) / KI : 0;
          for (let fI = 0; fI < aI; fI++) {
            const II = SI + (fI + .5) / aI * (1 - SI);
            cI(eI[0] + (AI[0] - eI[0]) * II, eI[1] + (AI[1] - eI[1]) * II, eI[2] + (AI[2] - eI[2]) * II, .15)
          }
        }));
        const JI = Math.floor(10 * fI);
        for (let BI = 0; BI < SI; BI++) {
          const [II, LI, AI] = eI[BI];
          for (let eI = 0; eI < JI && vI < SB; eI++) cI(II, LI, AI, 2.5)
        }
        this.budget -= vI, this.particles ??= II.createParticles(function(II) {
          const [LI, eI] = II.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: II.life[0] / KB,
            maxLifeTime: II.life[1] / KB,
            minSize: II.size[0],
            maxSize: II.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [LI[0], LI[1], LI[2], 1],
              maxColor: [eI[0], eI[1], eI[2], 1]
            }, {
              timeFraction: 1,
              minColor: [LI[0], LI[1], LI[2], 0],
              maxColor: [eI[0], eI[1], eI[2], 0]
            }],
            blendMode: HS.d.Add
          }
        }(this.style), {
          pos: GI
        }), this.particles.emitPoints(GI, HI, vI)
      }
    }
    const TB = new Set(["Sky Spring"]);

    function HB(II, LI, eI) {
      const AI = II.split("|")[0];
      return "Air" !== LI || eI || ! function(II) {
        const LI = II.split("|")[0];
        return void 0 !== PL[LI] || TB.has(LI)
      }(AI) ? null : II
    }
    class vB {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(II) {
        const LI = II - this.lastTapAt >= 300;
        return this.lastTapAt = II, LI
      }
    }
    class cB {
      constructor() {
        this.presses = new vB, this.predicted = null
      }
      tap(II, LI) {
        const eI = this.presses.isNewPress(LI);
        return eI && (this.predicted = {
          station: II,
          at: LI
        }), eI
      }
      consumeServerOpen(II, LI) {
        const eI = this.predicted;
        return !(null === eI || eI.station !== II || LI - eI.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class JB {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(II, LI) {
        return II && (this.thrustAt = LI), LI - this.thrustAt < 200
      }
    }
    const BB = [.1, .05, .1],
      hB = {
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
        blendMode: HS.d.OneOne
      };
    class pB {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new JB, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      vT(II, LI) {
        for (const [eI, AI] of LI.baf2JetFlames) II.isLocalPlayer(eI) || (AI ? this.lit.add(eI) : this.lit.delete(eI))
      }
      onAfterRender(II, LI) {
        const eI = performance.now(),
          AI = this.hold.lit(this.selfThrusting(II, LI), eI);
        for (const [XI, aI] of this.flames)(XI === LI ? AI : this.lit.has(XI)) || this.setEmitting(aI, !1), XI === LI || II.getPositionView(XI) ? !aI.emitting && eI - aI.offAt >= 1300 && (aI.particles.stop(), this.flames.delete(XI)) : (aI.particles.dispose(), this.flames.delete(XI), this.lit.delete(XI));
        AI && this.draw(II, LI, LI);
        for (const XI of this.lit) this.draw(II, LI, XI)
      }
      dispose() {
        for (const II of this.flames.values()) II.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(II, LI) {
        var eI;
        const AI = II.getLocalPlayerMovement();
        return !!AI && (null !== (XI = {
          option: null !== (eI = II.getClientOption(LI, "jumpHoldThrust")) && void 0 !== eI ? eI : null,
          jumping: AI.jumpHeld,
          onGround: AI.onGround,
          alive: II.isAlive(LI)
        }).option && XI.option.maxUpSpeed >= 0 && XI.jumping && !XI.onGround && XI.alive);
        var XI
      }
      draw(II, LI, eI) {
        var AI, XI;
        const aI = this.pos;
        if (!II.readDrawnPosition(eI, aI)) return;
        const KI = II.readDrawnPosition(LI, this.camera) ? this.camera : aI;
        if (!((aI[0] - KI[0]) ** 2 + (aI[1] - KI[1]) ** 2 + (aI[2] - KI[2]) ** 2 < 1600) || !II.particlesEnabled()) {
          const II = this.flames.get(eI);
          return void(II && this.setEmitting(II, !1))
        }
        const SI = null !== (AI = this.flames.get(eI)) && void 0 !== AI ? AI : this.create(II, eI, aI),
          fI = null !== (XI = II.getDrawnHeading(eI)) && void 0 !== XI ? XI : 0,
          GI = this.at;
        GI[0] = aI[0] - .35 * Math.sin(fI), GI[1] = aI[1] + 1.05, GI[2] = aI[2] - .35 * Math.cos(fI), SI.particles.moveTo(GI), this.setEmitting(SI, !0)
      }
      setEmitting(II, LI) {
        II.emitting !== LI && (II.emitting = LI, LI || (II.offAt = performance.now()), II.particles.setEmitRate(LI ? 60 : 0))
      }
      create(II, LI, eI) {
        const AI = {
          particles: II.createParticles(hB, {
            pos: eI,
            half: BB
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(LI, AI), AI
      }
    }

    function zB(II) {
      return "Reactor Frame" === qe("reactor", II)
    }

    function dB(II) {
      return We("reactor", II) && !zB(II) && (II.startsWith("Reactor Glass") || II.startsWith("Reactor Port"))
    }
    const CB = "baf2Goal";
    class wB {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [pX.i.subscribe("setDirectionArrow", (II => {
          let {
            id: LI,
            position: eI
          } = II;
          LI === CB && (this.goal = eI, this.checkedAt = -1 / 0)
        })), pX.i.subscribe("clearDirectionArrow", (II => {
          let {
            id: LI
          } = II;
          null !== LI && LI !== CB || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const II of this.subs) pX.i.unsubscribe(II)
      }
      sideOf(II, LI, eI, AI) {
        const XI = this.goal;
        if (!XI) return 0;
        eI - this.checkedAt > 1e3 && (this.checkedAt = eI, this.open = function(II, LI) {
          const [eI, AI, XI] = II.map(Math.floor);
          if (!dB(LI(eI, AI, XI))) return null;
          for (const [aI, KI] of [
              [1, 0],
              [0, 1]
            ]) {
            const II = LI(eI + aI, AI, XI + KI),
              SI = LI(eI - aI, AI, XI - KI);
            if (zB(SI) && dB(II)) return [aI, 0, KI];
            if (zB(II) && dB(SI)) return [0 - aI, 0, 0 - KI]
          }
          return null
        }(XI, ((LI, eI, AI) => II.blockIdToBlockName(II.getBlockId(LI, eI, AI)))));
        const aI = this.open;
        if (!aI) return 0;
        const KI = AI(XI);
        if (Math.abs(KI.x - LI.x) > .05 || Math.abs(KI.y - LI.y) > .05) return 0;
        const SI = AI([XI[0] + aI[0], XI[1], XI[2] + aI[2]]).x - KI.x;
        return Math.abs(SI) < .3 ? 0 : SI > 0 ? 1 : -1
      }
    }
    class mB {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new wB, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Av = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Xp = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((II => {
          for (const LI of II) LI.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(LI.target, LI.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Av || this.clear()
        }, window.addEventListener("resize", this.Xp)
      }
      onAfterRender(II, LI) {
        var eI;
        this.api = II, this.project = null !== (eI = null === LI || void 0 === LI ? void 0 : LI.projectWorldPosToScreenPos) && void 0 !== eI ? eI : null, this.queued || this.Av || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Av = !0;
        for (const II of this.moved.keys()) II.style.transform = "";
        this.moved.clear();
        for (const II of this.sideLabels.keys()) II.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Xp)
      }
      clear() {
        for (const aI of this.moved.keys()) aI.isConnected || this.moved.delete(aI);
        for (const aI of this.sideLabels.keys()) aI.isConnected || this.sideLabels.delete(aI);
        if (0 === this.arrows.length) return;
        const II = performance.now(),
          LI = II - this.refreshedAt > 1e3;
        LI && (this.refreshedAt = II, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const eI = this.trackerBox(),
          AI = this.barsBox(),
          XI = this.toastBox(LI);
        (eI || AI || XI) && LI && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let aI = 0; aI < this.arrows.length; aI++) {
          const LI = this.arrows[aI];
          this.labelOffsets.set(LI, this.runLabelAside(LI, II));
          const KI = (eI ? this.shiftLeftOf(LI, eI) : 0) || this.shiftOnScreen(LI),
            SI = Math.min(AI ? this.liftAbove(LI, AI, KI) : 0, XI ? this.liftAbove(LI, XI, KI) : 0),
            fI = this.moved.get(LI);
          if (0 !== KI || 0 !== SI) {
            const II = 0 === SI ? `translateX(${KI}px)` : `translate(${KI}px, ${SI}px)`;
            fI !== II && (LI.style.transform = II, this.moved.set(LI, II))
          } else void 0 !== fI && (LI.style.transform = "", this.moved.delete(LI))
        }
      }
      trackerBox() {
        var II, LI;
        const eI = null !== (II = this.tracker) && void 0 !== II && II.isConnected ? this.tracker : null !== (LI = this.trackers[0]) && void 0 !== LI ? LI : null;
        if (eI !== this.tracker && this.watch(eI), this.boxStale && eI) {
          var AI, XI, aI;
          this.boxStale = !1;
          const II = eI.closest(".NoRoom") ? null : eI.getBoundingClientRect(),
            LI = II && II.width > 0 ? null === (AI = this.hud) || void 0 === AI ? void 0 : AI.getBoundingClientRect() : void 0,
            KI = II && LI ? Math.max(II.top, LI.top) : null !== (XI = null === II || void 0 === II ? void 0 : II.top) && void 0 !== XI ? XI : 0,
            SI = II && LI ? Math.min(II.bottom, LI.bottom) : null !== (aI = null === II || void 0 === II ? void 0 : II.bottom) && void 0 !== aI ? aI : 0;
          this.box = II && II.width > 0 && SI > KI ? {
            left: II.left,
            top: KI,
            right: II.right,
            bottom: SI
          } : null
        }
        return eI ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var II;
          this.barsStale = !1;
          const LI = null === (II = this.statBars[0]) || void 0 === II ? void 0 : II.getBoundingClientRect();
          this.bars = LI && LI.width > 0 && LI.height > 0 ? {
            left: LI.left,
            top: LI.top,
            right: LI.right,
            bottom: LI.bottom
          } : null
        }
        return this.bars
      }
      toastBox(II) {
        var LI;
        const eI = null !== (LI = this.toasts[0]) && void 0 !== LI ? LI : null;
        if (eI !== this.toastEl || II && eI) {
          this.toastEl = eI;
          const II = null === eI || void 0 === eI ? void 0 : eI.getBoundingClientRect();
          this.toast = II && II.width > 0 && II.height > 0 ? {
            left: II.left,
            top: II.top,
            right: II.right,
            bottom: II.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(II, LI, eI) {
        var AI;
        const XI = this.anchorOf(II);
        if (!XI) return 0;
        const aI = XI.x + eI + (null !== (AI = this.labelOffsets.get(II)) && void 0 !== AI ? AI : 0),
          {
            halfWidth: KI,
            labelled: SI
          } = this.extentOf(II),
          fI = XI.y + this.em * (SI ? 6.2 : 3);
        return fI < LI.top - 6 || aI + KI < LI.left - 6 || aI - KI > LI.right + 6 ? 0 : LI.top - 6 - fI
      }
      watch(II) {
        var LI, eI;
        this.tracker && this.sizes.unobserve(this.tracker), null === (LI = this.hud) || void 0 === LI || LI.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = II, this.hud = null !== (eI = null === II || void 0 === II ? void 0 : II.closest(".Baf2QuestHud")) && void 0 !== eI ? eI : null, this.box = null, this.boxStale = !0, II && this.sizes.observe(II), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(II, LI) {
        var eI;
        const AI = this.anchorOf(II);
        if (!AI) return 0;
        const {
          y: XI
        } = AI, aI = AI.x + (null !== (eI = this.labelOffsets.get(II)) && void 0 !== eI ? eI : 0), KI = this.em, {
          halfWidth: SI,
          labelled: fI
        } = this.extentOf(II), GI = XI - KI, uI = aI + SI;
        return XI + KI * (fI ? 6.2 : 3) < LI.top || GI > LI.bottom || uI < LI.left - 6 || aI - SI > LI.right ? 0 : Math.max(LI.left - 6 - uI, 6 - (aI - SI))
      }
      shiftOnScreen(II) {
        var LI;
        const eI = this.anchorOf(II);
        if (!eI) return 0;
        const {
          halfWidth: AI
        } = this.extentOf(II), XI = eI.x + (null !== (LI = this.labelOffsets.get(II)) && void 0 !== LI ? LI : 0), aI = XI + AI - (this.innerWidth - 6);
        return aI > 0 ? -aI : Math.max(0, 6 - (XI - AI))
      }
      runLabelAside(II, LI) {
        var eI;
        let AI = null;
        for (let KI = 0; KI < II.children.length; KI++) II.children[KI].classList.contains("DirectionArrowLabel") && (AI = II.children[KI]);
        if (!AI) return 0;
        const XI = II.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(II) : null,
          aI = (XI && this.api ? this.side.sideOf(this.api, {
            x: XI.x / this.innerWidth * 100,
            y: XI.y / this.innerHeight * 100
          }, LI, this.project) : 0) * this.halfWidthOf(AI);
        return aI !== (null !== (eI = this.sideLabels.get(AI)) && void 0 !== eI ? eI : 0) && (AI.style.transform = 0 === aI ? "" : `translateX(-50%) translateX(${aI}px)`, 0 === aI ? this.sideLabels.delete(AI) : this.sideLabels.set(AI, aI)), aI
      }
      extentOf(II) {
        let LI = this.em,
          eI = !1;
        for (let AI = 0; AI < II.children.length; AI++) {
          const XI = II.children[AI],
            aI = XI.classList.contains("DirectionArrowLabel");
          eI ||= aI, (aI || XI.classList.contains("DirectionArrowDistance")) && (LI = Math.max(LI, this.halfWidthOf(XI)))
        }
        return {
          halfWidth: LI,
          labelled: eI
        }
      }
      halfWidthOf(II) {
        let LI = this.halfWidths.get(II);
        return void 0 === LI && (LI = II.offsetWidth / 2, this.halfWidths.set(II, LI), this.sizes.observe(II), this.labels.add(II)), LI
      }
      forgetGoneLabels() {
        for (const II of this.labels) II.isConnected || (this.sizes.unobserve(II), this.halfWidths.delete(II), this.labels.delete(II))
      }
      anchorOf(II) {
        const LI = II.style.translate,
          eI = this.anchors.get(II);
        if (eI && eI.translate === LI && eI.innerWidth === this.innerWidth && eI.innerHeight === this.innerHeight) return eI;
        const AI = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(LI);
        if (!AI) return null;
        const XI = {
          translate: LI,
          x: parseFloat(AI[1]) / 100 * this.innerWidth,
          y: parseFloat(AI[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(II, XI), XI
      }
    }
    const UB = "Baf2ArrowText";

    function sB(II, LI) {
      const eI = II.rows.find((II => II.current));
      return lI(II.tutorial) && null !== eI && void 0 !== eI && eI.item && nX(eI) && UI(eI.item).includes(LI) ? eI.item : null
    }
    const WB = new class {
      constructor(II) {
        this.select = II, this.picks = new Map
      }
      open(II, LI, eI) {
        const AI = sB(LI, II);
        null !== AI && this.Xv(II, AI, eI)
      }
      follow(II, LI) {
        if (SI())
          for (const [eI, {
              item: AI,
              had: XI
            }] of this.picks) {
            const aI = sB(II, eI);
            aI !== AI && (null !== aI && LI(AI) > XI ? this.Xv(eI, aI, LI) : this.picks.delete(eI))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Xv(II, LI, eI) {
        this.picks.set(II, {
          item: LI,
          had: eI(LI)
        }), this.select(II, LI)
      }
    }(zX.n);

    function FB(II) {
      return LI => {
        let eI = 0;
        for (const AI of II.getInventoryItems())(null === AI || void 0 === AI ? void 0 : AI.name) === LI && (eI += null === AI.amount ? 1 : Math.max(AI.amount, 0));
        return eI
      }
    }

    function lB(II, LI, eI, AI) {
      var XI;
      II.getClientOption(LI, "canCraft") && "inventory" !== (null === (XI = KX.h.topDialog()) || void 0 === XI ? void 0 : XI.menu) && (WB.open(eI, AI.get(), FB(II)), KX.h.toggleDialog("inventory", eI))
    }
    let nB = null,
      DB = !1;

    function OB(II) {
      const LI = (0, fa.e)();
      II === nB && LI === DB || (nB = II, DB = LI, (0, zX.r)(function(II, LI) {
        const eI = new Map;
        for (let AI = II + 1; AI <= XI.length; AI++) {
          const XI = Fa(AI, II, LI);
          if (XI)
            for (const LI of BI(AI).unlocks) eI.set(LI, {
              ...XI,
              stepsAway: AI - II
            })
        }
        return eI
      }(II, LI)))
    }

    function MB() {
      return (0, zX.v)(Wa(Object.keys(mI), Ca)), () => {
        (0, zX.v)([])
      }
    }

    function NB(II, LI, eI) {
      var AI, XI;
      const aI = II.getTargetedBlock();
      if (!aI || ! function(II, LI, eI) {
          if ("Chest" !== LI) return !1;
          const AI = II.split("|")[0];
          if (!oL(AI) || 0 === wL[AI].outputSlots.length) return !1;
          const XI = oc(II);
          return eI[0] === XI[0] && eI[1] === XI[1] && eI[2] === XI[2]
        }(eI, null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name, aI.normal)) return !1;
      const [KI, SI, fI] = aI.YF, GI = II.getBlockId(KI, SI, fI);
      return 0 === GI || !0 === (null === (XI = WI.j[GI]) || void 0 === XI ? void 0 : XI.canBePlacedOver)
    }
    var ZB = eI(13280);
    const jB = new Set(ae.d);
    class QB {
      constructor(II) {
        this.toasts = II, this.lastAt = -1 / 0
      }
      onAltAction(II, LI, eI) {
        const AI = II.getTargetedBlock();
        if (!AI || function(II) {
            const LI = II.split("|")[0];
            return oL(LI) || null !== HA(LI) || CI(LI) || ae.d.includes(LI)
          }(eI) && !jB.has(eI.split("|")[0])) return;
        const XI = II.tV(LI);
        if (!XI || !jB.has(XI.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const aI = XI.typeObj.id,
          [KI, SI, fI] = AI.YF,
          GI = II.getBlockId(KI, SI, fI),
          uI = WI.j[GI];
        (0 === GI || null !== uI && void 0 !== uI && uI.HT || null !== uI && void 0 !== uI && uI.canBePlacedOver) && II.isSolidToPlayerBlockId(aI) && II.canModifyBlockAt(KI, SI, fI) && II.fLI(KI, SI, fI, aI) && !II.fLI(KI, SI, fI, aI, LI) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, xI.gd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, xI.x.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class iB {
      constructor(II) {
        this.show = II, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(II, LI, eI) {
        var AI;
        if (!LI) return this.started = null, void this.gatedThisHold.clear();
        if (!II) return void(this.started = null);
        const XI = `${II.x},${II.y},${II.z},${II.held}`;
        if (XI === this.started) return;
        this.started = XI;
        const aI = mA(II.y) ? MJ(II.block, II.held, II.level) : null;
        if (null === aI || this.gatedThisHold.has(XI)) return;
        this.gatedThisHold.add(XI);
        const KI = II.block.split("|")[0];
        eI - (null !== (AI = this.hintedAt.get(KI)) && void 0 !== AI ? AI : -1 / 0) < 5e3 || (this.hintedAt.set(KI, eI), this.show({
          baf2ToastText: NJ(aI, II.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var VB = eI(42);

    function EB(II, LI) {
      const eI = [...II.baf2CoreBankPaused];
      for (const [XI] of II.baf2CoreBanked) eI.push(XI);
      for (const KI of XI) {
        for (const {
            item: II
          }
          of KI.cost) eI.push(II);
        for (const II of KI.newDeposits) eI.push(II.block);
        for (const II of KI.unlocks) eI.push(II, sI(II));
        KI.reward && eI.push(KI.reward);
        for (const {
            item: II
          }
          of null !== (AI = null === (aI = KI.charge) || void 0 === aI ? void 0 : aI.items) && void 0 !== AI ? AI : []) {
          var AI, aI;
          eI.push(II)
        }
      }
      return {
        message: II,
        itemNames: LI([...new Set(eI)])
      }
    }
    const xB = "baf2MultiblockGuide";
    const YB = new Map;
    const rB = function(II, LI, eI, XI) {
      let {
        localPlayerId: aI
      } = XI;
      const KI = new gK,
        SI = new MT,
        GI = new ET,
        uI = new iT(GI),
        yI = (II, LI) => {
          LI ? uI.observe(II) : uI.unobserve(II)
        },
        TI = new QT,
        HI = new YT(yI),
        vI = II => HI.covers(II),
        cI = new GH;
      let JI;
      const BI = new JK(((II, LI) => {
          JI.sendMessageToServer(II, LI)
        })),
        hI = () => {
          BI.send("baf2QuestBookRequest", null)
        },
        zI = II => {
          BI.send(nI, II)
        },
        dI = II => function(II, LI, eI) {
          const AI = {};
          for (const XI of eI) {
            let eI = YB.get(XI);
            void 0 === eI && (eI = II.getItemStat(LI, XI, "displayName"), YB.set(XI, eI)), AI[XI] = eI
          }
          return AI
        }(JI, aI, II),
        wI = new UX(hI),
        mI = new mH((() => XX.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        UI = new Au(BI, wI, mI),
        sI = new lH,
        FI = new QB(mI),
        lI = new iB((II => {
          mI.show(II, II.baf2ToastMs)
        })),
        OI = new iH(yI),
        MI = new fJ(OI),
        NI = new fK,
        ZI = new nJ,
        jI = new OK,
        QI = new qH({
          read: () => !1 !== VB.g.getItem(xB),
          write: II => {
            VB.g.setItem(xB, II)
          }
        }),
        iI = new Bv(QI),
        VI = new zv(QI),
        EI = new Ev(QI, (II => function(II, LI) {
          const eI = nS(LI.w, LI.h, LI.d),
            AI = new Uint8Array(eI);
          for (let XI = 0; XI < eI; XI++) {
            const eI = Tv(II, Ee(LI, Re(LI, XI)));
            AI[XI] = null === eI ? 0 : sS(eI)
          }
          return AI
        }(JI, II)), zI),
        rI = new xv(QI, zI),
        RI = new iv,
        qI = (II, LI) => {
          let [eI, AI, XI] = II;
          RI.answered(LI) || mI.show({
            baf2ToastText: [(0, xI.gd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: eI,
                h: AI,
                d: XI
              }
            }, xI.x.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      EI.onSizeNotTaken(qI), rI.onSizeNotTaken(qI);
      const tI = new qv,
        gI = new Uc(QI),
        kI = new Wc,
        oI = new ic(kI),
        IL = new bc,
        eL = new GJ,
        AL = new pJ(eL),
        XL = new lJ(eL),
        SL = eL.lookSource(),
        fL = new RJ({
          handles: II => SL.handles(II) || II === YI,
          line: (II, LI) => II === YI ? function(II, LI, eI) {
            var AI;
            const XI = bI(null === (AI = LI.at(eI)) || void 0 === AI ? void 0 : AI.item);
            return null === XI ? {
              key: `${xJ}lookFarmEmpty`
            } : {
              key: II.blockIdToBlockName(II.getBlockId(eI[0], eI[1], eI[2])).endsWith("|Running") ? `${xJ}lookFarmRunning` : `${xJ}lookFarmWaiting`,
              keys: {
                mob: PI(XI)
              }
            }
          }(JI, OI, LI) : SL.line(II, LI),
          version: () => SL.version() + OI.version()
        }, (II => Cv(QI.all(), II, (II => Tv(JI, II)))), (() => wI.get().tier)),
        GL = new uc,
        uL = new aB,
        TL = new yB,
        HL = yB.blade(),
        vL = new pB,
        cL = new OH,
        JL = new mB,
        hL = new cB,
        pL = new vB;
      let zL = -1 / 0,
        dL = -1 / 0,
        CL = -1 / 0;
      const mL = () => {
          BI.send(LL, {
            baf2IslandsAction: "close"
          }), CL = Date.now()
        },
        UL = [];

      function sL(II) {
        var LI, eI, AI, XI, aI, KI, fI;
        "core" === (null === (LI = SI.get()) || void 0 === LI ? void 0 : LI.kind) && "core" !== (null === II || void 0 === II ? void 0 : II.kind) && BI.send(pI, {
          baf2CoreAction: "close"
        }), "power" === (null === (eI = SI.get()) || void 0 === eI ? void 0 : eI.kind) && "power" !== (null === II || void 0 === II ? void 0 : II.kind) && BI.send("baf2PowerClose", null), "water" === (null === (AI = SI.get()) || void 0 === AI ? void 0 : AI.kind) && "water" !== (null === II || void 0 === II ? void 0 : II.kind) && BI.send(aL.u, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (XI = SI.get()) || void 0 === XI ? void 0 : XI.kind) && "terminal" !== (null === II || void 0 === II ? void 0 : II.kind) && BI.send(KL, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (aI = SI.get()) || void 0 === aI ? void 0 : aI.kind) && "islands" !== (null === II || void 0 === II ? void 0 : II.kind) && mL();
        const GI = eL.getStatus();
        "collider" === (null === (KI = SI.get()) || void 0 === KI ? void 0 : KI.kind) && "collider" !== (null === II || void 0 === II ? void 0 : II.kind) && GI && BI.send(yL, {
          baf2ColAt: GI.baf2ColAt,
          baf2ColAction: "close"
        });
        const uI = II => "reactor" === II || "battery" === II;
        if (uI(null === (fI = SI.get()) || void 0 === fI ? void 0 : fI.kind) && !uI(null === II || void 0 === II ? void 0 : II.kind)) {
          var yI, TI, HI;
          const II = "reactor" === (null === (yI = SI.get()) || void 0 === yI ? void 0 : yI.kind) ? null === (TI = EI.get()) || void 0 === TI ? void 0 : TI.status.baf2RxAt : null === (HI = rI.get()) || void 0 === HI ? void 0 : HI.status.baf2BatAt;
          II && zI(DI(II, "close"))
        }
        "quests" === (null === II || void 0 === II ? void 0 : II.kind) && hI(), SI.set(II), null === II && sI.release()
      }

      function WL() {
        (0, AX.m)(), sL(null)
      }
      let FL = new Set,
        lL = !1;
      const nL = {
        onCreate: II => {
          JI = II, JI.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const LI of BL) {
            const II = wL[LI].inputSlots ? uS(KI) : SS(LI, KI, NI, BI);
            UL.push((0, LX.e)(LI, II))
          }
          UL.push((0, AX.I)((0, AI.createElement)(AI.Fragment, null, (0, AI.createElement)(qT, {
            controller: HI
          }), (0, AI.createElement)(xH, {
            store: OI
          }), (0, AI.createElement)(gJ, {
            store: fL
          }), (0, AI.createElement)(CH, {
            store: wI
          }), (0, AI.createElement)(WH, {
            store: mI
          }), (0, AI.createElement)(nH, {
            store: sI
          }), (0, AI.createElement)(NH, {
            store: cL
          }), (0, AI.createElement)(Rv, {
            store: tI
          }), (0, AI.createElement)(Fc, {
            store: kI
          })), {
            content: (0, AI.createElement)(NT, {
              requests: BI,
              store: SI,
              power: NI,
              water: jI,
              reactor: EI,
              battery: rI,
              collider: eL,
              terminal: ZI,
              quests: wI,
              tutorial: UI,
              close: AX.o,
              leave: () => {
                sI.dropHeld(), (0, AX.m)()
              },
              askIslands: () => {
                CL = -1 / 0, zL = Date.now(), BI.send(LL, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, AX.m)(), KX.h.openPage(Le.r.SOCIAL)
              },
              showCore: II => {
                sL({
                  kind: "core",
                  core: II
                }), BI.send(pI, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              sL(null)
            }
          })), UL.push((0, eX.r)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              sL({
                kind: "quests"
              }), (0, AX.x)()
            }
          })), UL.push(function(II, LI) {
            let eI = null,
              AI = () => {};
            const XI = LI => {
              var XI;
              let {
                tutorial: aI,
                tutorialKnown: KI
              } = LI;
              (null === (XI = eI) || void 0 === XI ? void 0 : XI.tutorial) === aI && eI.tutorialKnown === KI || (eI = {
                tutorial: aI,
                tutorialKnown: KI
              }, AI = (0, eX.r)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Lu[aI],
                icon: {
                  kind: "icon",
                  name: Iu[aI]
                },
                iconOnly: !0,
                disabled: !KI,
                className: "Baf2TutorialButton",
                onClick: () => {
                  II.next()
                }
              }))
            };
            XI(LI.get());
            const aI = pX.i.subscribe(CX, XI);
            return () => {
              pX.i.unsubscribe(aI), AI()
            }
          }(UI, wI)), lL = !1, UL.push((0, fa.l)((() => {
            null !== nB && OB(nB)
          }))), UL.push(MB()), UL.push(VX()), UL.push(function(II) {
            const LI = FB(II),
              eI = pX.i.subscribe(CX, (II => {
                WB.follow(II, LI)
              }));
            return () => {
              pX.i.unsubscribe(eI), WB.clear()
            }
          }(JI)), UL.push(function() {
            const II = document.documentElement,
              LI = (0, yH.e)(".InvenBodyRight", [], (() => {
                const LI = document.querySelector(".InvenBodyRight");
                LI && II.style.setProperty("--baf2-backpack-width", `${LI.offsetWidth}px`)
              }));
            return () => {
              LI(), II.style.removeProperty("--baf2-backpack-width")
            }
          }()), UL.push(function() {
            const II = document.documentElement;
            return II.classList.add(UB), () => {
              II.classList.remove(UB)
            }
          }()), UL.push((() => {
            uI.dispose(), GI.dispose()
          })), cI.start(JI), UL.push((() => {
            cI.dispose(), vL.dispose(), MI.dispose()
          }))
        },
        onClose: () => {
          (0, zX.u)([]), QX = null, jX = new Set, nB = null, (0, zX.r)(new Map), YB.clear();
          for (const II of UL) II();
          wI.dispose(), fL.dispose(), mI.dispose(), sI.dispose(), GL.dispose(), uL.dispose(JI), iI.dispose(JI), VI.dispose(JI), gI.dispose(JI), oI.dispose(JI), kI.dispose(), IL.dispose(), QI.dispose(), EI.dispose(), rI.dispose(), tI.dispose(), TL.dispose(), HL.dispose(), cL.dispose(), AL.dispose(JI), XL.dispose(JI), eL.dispose(), JL.dispose()
        },
        onAfterRender: (II, LI) => {
          var eI, AI, XI;
          try {
            cI.onAfterRender(LI)
          } catch (GI) {
            console.error("Error drawing BAF2 belt items", GI)
          }
          try {
            vL.onAfterRender(JI, aI)
          } catch (GI) {
            console.error("Error drawing BAF2 jet flames", GI)
          }
          lL || (lL = !0, BI.send("baf2ClientReady", null));
          const KI = JI.getPositionView(aI);
          HI.onAfterRender(LI, KI, TI), OI.onAfterRender(LI, KI, TI, vI), uI.run(TI), GL.onAfterRender(JI, KI), uL.onAfterRender(JI, KI), MI.onAfterRender(JI, KI), iI.onAfterRender(JI, KI), VI.onAfterRender(JI, aI, KI), gI.onAfterRender(JI, aI, KI), oI.onAfterRender(JI, aI), IL.onAfterRender(JI, KI), wI.onPlayerY(KI[1]), AL.onAfterRender(JI), XL.onAfterRender(JI, aI, KI);
          const fI = JI.getTargetedBlock();
          fL.onAfterRender(JI, aI, null !== (eI = null === fI || void 0 === fI ? void 0 : fI.qE) && void 0 !== eI ? eI : 0, null !== (AI = null === fI || void 0 === fI ? void 0 : fI.position) && void 0 !== AI ? AI : null), JL.onAfterRender(JI, LI), lI.onMining(function(II, LI) {
            var eI, AI;
            const XI = II.getMiningBlock();
            if (!XI) return null;
            const aI = (0, WI.g)(II.getBlockId(XI[0], XI[1], XI[2])),
              KI = null !== (eI = null === (AI = II.tV(LI)) || void 0 === AI ? void 0 : AI.name) && void 0 !== eI ? eI : null,
              SI = II.getItemStat(LI, aI.split("|")[0], "harvestLevel");
            return {
              block: aI,
              x: XI[0],
              y: XI[1],
              z: XI[2],
              held: KI,
              level: SI
            }
          }(JI, aI), JI.isMining(), performance.now()), "dropMap" === (null === (XI = SI.get()) || void 0 === XI ? void 0 : XI.kind) && mA(KI[1]) && WL()
        },
        onPlayerChangeBlock: (II, LI, eI, AI, XI, KI) => {
          II === aI && function(II, LI, eI, AI, XI, aI, KI) {
            const SI = HB(aI, KI, II.isPlayerCrouching(LI));
            if (null === SI) return;
            if (II.pT(eI, AI, XI, SI), !II.getClientOption(LI, "canPickUpItems")) return;
            const fI = PL[SI.split("|")[0]];
            var GI, uI, yI;
            void 0 !== fI && (GI = II.getInventoryItems(), uI = fI, yI = tH.i.maxItemStackSize, II.getInventoryFreeSlotCount(LI) > 0 || GI.some((II => null !== II && II.name === uI && null !== II.amount && II.amount < yI))) && II.playSound(LI, (0, ZB.f)("pickUp"), .5, 1)
          }(JI, II, LI, eI, AI, XI, KI)
        },
        onPlayerAltAction: (II, LI, eI, AI, XI) => {
          var KI, SI;
          if (!JI.getClientOption(aI, "canPickUpItems")) return;
          const fI = null !== (KI = null === (SI = JI.tV(aI)) || void 0 === SI ? void 0 : SI.name) && void 0 !== KI ? KI : null,
            GI = function(II, LI) {
              const eI = II.split("|")[0];
              return CI(eI) && LI !== RA && "Sky Pack" !== LI ? eI : null
            }(XI, fI);
          if (null !== GI) return void(hL.tap(GI, performance.now()) && lB(JI, aI, GI, wI));
          if (!FA(fI)) return;
          const uI = pL.isNewPress(performance.now()),
            yI = function(II, LI, eI) {
              return !FA(LI) || eI ? null : QA(II)
            }(XI, fI, JI.isPlayerCrouching(aI));
          null !== yI && uI && JI.pT(LI, eI, AI, yI)
        },
        onPlayerAttemptAltAction: (II, LI, eI, AI, XI) => {
          if (function(II, LI, eI, AI, XI) {
              "Workbench" === AI.split("|")[0] && II.getClientOption(eI, "canCraft") && (WB.open("Workbench", XI.get(), FB(II)), LI.send("baf2WorkbenchOpened", null))
            }(JI, BI, aI, XI, wI), NB(JI, aI, XI)) return "preventAction";
          FI.onAltAction(JI, aI, XI)
        },
        onReceivedMessageFromServer: (II, LI) => {
          if ("baf2MachineStatus" === II) {
            var eI, AI, XI, GI, uI, yI, TI, vI, hI, pI, zI, CI, UI, WI, FI, lI;
            const II = LI,
              aI = II.baf2MachineTaught;
            KI.set(II.baf2MachinePos, {
              status: II.baf2MachineStatus,
              power: null !== (eI = II.baf2MachinePower) && void 0 !== eI ? eI : null,
              opLeftMs: null !== (AI = II.baf2MachineOpLeftMs) && void 0 !== AI ? AI : null,
              dug: II.baf2MachineYield ? {
                item: II.baf2MachineYield,
                name: dI([II.baf2MachineYield])[II.baf2MachineYield]
              } : null,
              powerCap: null !== (XI = II.baf2MachinePowerCap) && void 0 !== XI ? XI : null,
              powerRates: null !== (GI = II.baf2MachinePowerRates) && void 0 !== GI ? GI : null,
              coupled: !0 === II.baf2MachineCoupled,
              couplerLevel: null !== (uI = II.baf2MachineCoupler) && void 0 !== uI ? uI : 1,
              taught: aI,
              taughtName: aI ? dI([aI])[aI] : null,
              tier: null !== (yI = II.baf2MachineTier) && void 0 !== yI ? yI : null,
              input: null !== (TI = II.baf2MachineInput) && void 0 !== TI ? TI : null,
              inertCoupler: null !== (vI = II.baf2MachineInertCoupler) && void 0 !== vI ? vI : null,
              inputShort: null !== (hI = II.baf2MachineInputShort) && void 0 !== hI ? hI : null,
              field: null !== (pI = II.baf2MachineField) && void 0 !== pI ? pI : null,
              noSeeds: !0 === II.baf2MachineNoSeeds,
              doubleRelay: !0 === II.baf2MachineDoubleRelay,
              fuelFed: !0 === II.baf2MachineFuelFed,
              fuelFeeds: !0 === II.baf2MachineFuelFeeds,
              coreFull: !0 === II.baf2MachineCoreFull,
              waterUnpowered: !0 === II.baf2MachineWaterUnpowered,
              powerShort: !0 === II.baf2MachinePowerShort,
              powerWait: !0 === II.baf2MachinePowerWait,
              reactorPowered: !0 === II.baf2MachineReactorPowered,
              fuelLeftMs: null !== (zI = II.baf2MachineFuelLeftMs) && void 0 !== zI ? zI : null,
              burning: null !== (CI = II.baf2MachineBurning) && void 0 !== CI ? CI : null,
              fuelKeep: null !== (UI = II.baf2MachineFuelKeep) && void 0 !== UI ? UI : null,
              water: null !== (WI = II.baf2MachineWater) && void 0 !== WI ? WI : null,
              farm: null !== (FI = II.baf2MachineFarm) && void 0 !== FI ? FI : null,
              cryo: null !== (lI = II.baf2MachineCryo) && void 0 !== lI ? lI : null
            })
          } else if ("baf2StationOpen" === II) {
            const II = LI.baf2Station;
            hL.consumeServerOpen(II, performance.now()) || lB(JI, aI, II, wI)
          } else if ("baf2Power" === II) {
            const II = LI;
            NI.set(II), II.baf2PowerOpen && (sL({
              kind: "power"
            }), (0, AX.x)())
          } else if (II === aL.t) {
            const II = LI;
            jI.set(II), II.baf2WaterOpen && (sL({
              kind: "water"
            }), (0, AX.x)())
          } else if ("baf2RxPlans" === II) {
            var nI, DI, MI;
            const II = LI;
            QI.vT(II);
            const eI = new Set(II.baf2RxPlanList.map((II => {
              let [LI, eI, AI] = II;
              return `${LI},${eI},${AI}`
            })));
            tI.retain(eI);
            const AI = null === (nI = SI.get()) || void 0 === nI ? void 0 : nI.kind,
              XI = "reactor" === AI ? null === (DI = EI.get()) || void 0 === DI ? void 0 : DI.status.baf2RxAt : "battery" === AI ? null === (MI = rI.get()) || void 0 === MI ? void 0 : MI.status.baf2BatAt : void 0;
            XI && FL.has(XI.join(",")) && !eI.has(XI.join(",")) && WL(), FL = eI
          } else if ("baf2RxStatus" === II) {
            const II = LI;
            EI.set(II), II.baf2RxOpen && (sL({
              kind: "reactor"
            }), (0, AX.x)())
          } else if ("baf2BatStatus" === II) {
            const II = LI;
            rI.set(II), II.baf2BatOpen && (sL({
              kind: "battery"
            }), (0, AX.x)())
          } else if ("baf2RxAlarm" === II) tI.vT(LI);
          else if ("baf2Bomb" === II) kI.vT(LI, JI.getPositionView(aI));
          else if ("baf2Fallout" === II) IL.vT(LI);
          else if ("baf2ColBeams" === II) eL.onBeams(LI);
          else if ("baf2ColStatus" === II) {
            const II = LI;
            var iI, VI;
            if (eL.onStatus(II), II.baf2ColOpen) eL.onOpen(null !== (iI = null === (VI = JI.tV(aI)) || void 0 === VI ? void 0 : VI.name) && void 0 !== iI ? iI : null), sL({
              kind: "collider"
            }), (0, AX.x)()
          } else if ("baf2Terminal" === II) {
            const II = LI;
            var xI;
            if (ZI.apply(II)) II.baf2TermReset && (sL({
              kind: "terminal"
            }), (0, AX.x)());
            else "terminal" === (null === (xI = SI.get()) || void 0 === xI ? void 0 : xI.kind) && (SI.set(null), (0, AX.m)())
          } else if ("baf2Core" === II) {
            var YI;
            const II = LI;
            if (fI(!0 === II.baf2CoreNuclear), function(II, LI) {
                return "core" === (null === II || void 0 === II ? void 0 : II.kind) && LI.baf2CoreTier > II.core.message.baf2CoreTier
              }(SI.get(), II)) return void(0, AX.m)();
            if (II.baf2CoreRefresh && "core" !== (null === (YI = SI.get()) || void 0 === YI ? void 0 : YI.kind)) return;
            sL({
              kind: "core",
              core: EB(II, dI)
            }), II.baf2CoreRefresh || (0, AX.x)()
          } else if ("baf2WrenchUndo" === II) {
            const {
              baf2WrenchPos: II,
              baf2WrenchBlock: eI
            } = LI;
            JI.pT(II[0], II[1], II[2], eI)
          } else if ("baf2Toast" === II) {
            const II = LI;
            RI.heard(performance.now(), II.baf2ToastMs), mI.show(II)
          } else if ("baf2Area" === II) sI.arrive(LI, null !== SI.get());
          else if ("baf2Quest" === II) {
            const II = LI;
            fI(!0 === II.baf2QuestNuclear), wI.set(II, function(II, LI) {
              var eI, AI, XI, aI, KI;
              const SI = [];
              for (const [, , uI, , , , , , yI, TI] of II.baf2QuestSteps) null !== uI && SI.push(uI), SI.push(...null !== yI && void 0 !== yI ? yI : [], ...null !== TI && void 0 !== TI ? TI : []);
              II.baf2QuestReward && SI.push(II.baf2QuestReward);
              const fI = null === (eI = II.baf2QuestSide) || void 0 === eI ? void 0 : eI[2][2];
              fI && SI.push(fI), SI.push(...null !== (AI = null === (XI = II.baf2QuestSide) || void 0 === XI ? void 0 : XI[2][8]) && void 0 !== AI ? AI : [], ...null !== (aI = null === (KI = II.baf2QuestSide) || void 0 === KI ? void 0 : KI[2][9]) && void 0 !== aI ? aI : []);
              for (const [uI] of null !== (GI = II.baf2QuestAlso) && void 0 !== GI ? GI : []) {
                var GI;
                SI.push(uI)
              }
              return LI(SI)
            }(II, dI)), OB(II.baf2QuestTier)
          } else if ("baf2Route" === II) ! function(II, LI) {
            let {
              baf2RouteCells: eI,
              baf2RouteInto: AI
            } = LI;
            0 !== eI.length && AI ? II.setRouteChevrons({
              cells: eI.map(((II, LI) => {
                const [XI, , aI] = function(II, LI, eI) {
                  const AI = eI + 1 < II.length ? II[eI + 1] : LI;
                  return [AI[0] - II[eI][0], 0, AI[2] - II[eI][2]]
                }(eI, AI, LI);
                return {
                  pos: II,
                  way: [XI, aI]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : II.setRouteChevrons(null)
          }(JI, LI);
          else if ("baf2QuestBook" === II) wI.setBook(LI);
          else if ("baf2Stalls" === II) HI.set(LI.baf2StallCells);
          else if (II === ae.j) cI.onMoves(LI);
          else if (II === ae.g) cI.onLines(LI);
          else if ("baf2Labels" === II) OI.vT(LI);
          else if ("baf2DropMap" === II) sL({
            kind: "dropMap",
            dropMap: LI
          }), (0, AX.x)();
          else if ("baf2Islands" === II) {
            var qI, gI;
            const II = LI;
            if (BI.syncIslandEdits(II.baf2IslandsAnswered), !II.baf2IslandsOpen && "islands" !== (null === (qI = SI.get()) || void 0 === qI ? void 0 : qI.kind)) return;
            if (II.baf2IslandsOpen) {
              var PI, bI;
              const LI = KX.h.stack(),
                eI = "other" !== (uL = {
                  askedAtMs: zL,
                  reaskedAtMs: dL,
                  nowMs: Date.now(),
                  panel: null !== (PI = null === (bI = SI.get()) || void 0 === bI ? void 0 : bI.kind) && void 0 !== PI ? PI : null,
                  inGameMenu: (0, SX.t)(LI),
                  everythingMenu: (0, SX.i)(LI, Le.r.SHOP) ? "shop" : (0, SX.f)(LI) ? "other" : null,
                  focusInvite: void 0 !== II.baf2IslandsFocusInvite
                }).everythingMenu && (!!uL.focusInvite || "islands" === uL.panel && "clientGame" === uL.inGameMenu || !(uL.nowMs - uL.reaskedAtMs < dX.b) && (uL.nowMs - uL.askedAtMs < dX.b ? "core" === uL.panel && "clientGame" === uL.inGameMenu && null === uL.everythingMenu : "shop" === uL.everythingMenu || null === uL.inGameMenu));
              if (zL = -1 / 0, dL = -1 / 0, !eI) return void mL()
            }
            const eI = (KL = II.baf2IslandsOpen, SL = "islands" === (null === (gI = SI.get()) || void 0 === gI ? void 0 : gI.kind), fL = CL, GL = Date.now(), KL && !SL && GL - fL < dX.b);
            var oI;
            if (sL({
                kind: "islands",
                islands: II,
                arrivedAtMs: Date.now(),
                backToCore: uG(SI.get())
              }), eI && (CL = -1 / 0, dL = Date.now(), BI.send(LL, {
                baf2IslandsAction: "open"
              })), II.baf2IslandsOpen) "clientGame" !== (null === (oI = KX.h.topDialog()) || void 0 === oI ? void 0 : oI.menu) && (0, aX.l)(), (0, AX.x)()
          } else if ("baf2CoopTransfer" === II) {
            var AL;
            const II = LI;
            II.baf2TransferOn ? (sL({
              kind: "transfer",
              transfer: II,
              arrivedAtMs: Date.now()
            }), (0, AX.x)()) : "transfer" === (null === (AL = SI.get()) || void 0 === AL ? void 0 : AL.kind) && (0, AX.m)()
          } else if ("baf2IslandLeft" === II) {
            var XL;
            sI.dropHeld(), null !== SI.get() && WL(), "inventory" === (null === (XL = KX.h.topDialog()) || void 0 === XL ? void 0 : XL.menu) && (0, aX.l)()
          } else "baf2Arc" === II ? TL.vT(JI, LI) : "baf2Blade" === II ? HL.onBlade(JI, LI) : "baf2JetFlame" === II ? vL.vT(JI, LI) : "baf2GearPower" === II && cL.vT(LI);
          var KL, SL, fL, GL, uL
        }
      };
      return nL
    }
  },
  65558: (II, LI, eI) => {
    eI.d(LI, {
      e: () => KI,
      h: () => SI
    });
    var AI = eI(441),
      XI = eI(39211),
      aI = eI(6120);

    function KI(II) {
      const LI = (0, aI.d)(II);
      return (0, AI.Lb)(II, void 0 === LI ? void 0 : (0, XI.displayNameOf)(LI))
    }

    function SI(II, LI) {
      return II(KI(LI))
    }
  },
  65602: (II, LI, eI) => {
    function AI(II, LI, eI) {
      const AI = new Set,
        XI = new ResizeObserver(eI),
        aI = () => {
          const LI = new Set(document.querySelectorAll(II));
          let aI = !1;
          for (const II of AI) LI.has(II) || (XI.unobserve(II), AI.delete(II), aI = !0);
          for (const II of LI) AI.has(II) || (XI.observe(II), KI.observe(II, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), AI.add(II));
          aI && eI()
        },
        KI = new MutationObserver((LI => {
          LI.some((II => "attributes" === II.type)) && eI(), LI.some((LI => function(II, LI, eI) {
            if ("childList" !== II.type) return !1;
            for (const AI of II.addedNodes)
              if (AI instanceof Element && (AI.matches(LI) || AI.querySelector(LI))) return !0;
            for (const AI of II.removedNodes)
              if (AI instanceof Element)
                for (const II of eI)
                  if (AI.contains(II)) return !0;
            return !1
          }(LI, II, AI))) && aI()
        }));
      KI.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const SI of LI) XI.observe(SI);
      return window.addEventListener("resize", eI), aI(), eI(), () => {
        XI.disconnect(), KI.disconnect(), window.removeEventListener("resize", eI)
      }
    }
    eI.d(LI, {
      e: () => AI
    })
  },
  65562: (II, LI, eI) => {
    eI.d(LI, {
      e: () => aI,
      h: () => SI,
      l: () => KI
    });
    var AI = eI(1126);
    const XI = "(max-height: 420px), (max-width: 650px)";

    function aI() {
      return (0, AI.e)(XI)
    }

    function KI(II) {
      return (0, AI.h)(XI, II)
    }

    function SI() {
      return (0, AI.f)(XI)
    }
  },
  65611: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI
    });
    var AI = eI(896),
      XI = eI(54248);
    const aI = 1.2,
      KI = {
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
        gS: .5,
        ceI: !1
      },
      SI = {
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
        gS: .5,
        ceI: !1
      },
      fI = {
        physicsBodyDimensions: {
          width: AI.i.bH,
          height: AI.i.kH
        },
        hitBoxDimensions: {
          width: AI.i.bH + .4,
          height: AI.i.kH + .6
        },
        eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
        rideHeight: AI.i.kH - .3,
        gS: .5,
        ceI: !1
      },
      GI = {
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
        gS: .5,
        ceI: !1
      },
      uI = {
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
        gS: .5,
        ceI: !1
      },
      yI = {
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
        gS: .5,
        ceI: !1
      },
      TI = {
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
        gS: .5,
        ceI: !1
      },
      HI = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: XI.e.gS,
          ceI: !0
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        Camel: {
          modelScale: aI,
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        "Cave Golem": KI,
        "Draugr Zombie": {
          ...fI,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": fI,
        "Frost Golem": KI,
        "Frost Zombie": {
          ...fI,
          defaultPose: "zombie"
        },
        "Frost Skeleton": fI,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          gS: .5,
          ceI: !1
        },
        Wolf: GI,
        Bear: uI,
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
          gS: .5,
          ceI: !1
        },
        Stag: yI,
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
          gS: .5,
          ceI: !1
        },
        Gorilla: TI,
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
          gS: .5,
          ceI: !1
        },
        "Draugr Huntress": fI,
        "Magma Golem": KI,
        "Spirit Golem": KI,
        "Spirit Wolf": GI,
        "Spirit Bear": uI,
        "Spirit Stag": yI,
        "Spirit Gorilla": TI,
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: AI.i.bH,
            height: AI.i.kH
          },
          hitBoxDimensions: {
            width: AI.i.bH + .4,
            height: AI.i.kH + .6
          },
          eyeHeight: AI.i.kH * AI.i.playerEyeToHeightRatio,
          rideHeight: AI.i.kH - .1,
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        Zombie: {
          ...fI,
          defaultPose: "zombie"
        },
        Skeleton: fI,
        Mummy: {
          ...fI,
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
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
          gS: .5,
          ceI: !1
        },
        "Iron Guardian": SI,
        "Gold Guardian": SI,
        "Diamond Guardian": SI,
        "Moonstone Guardian": SI,
        "Iron Goofy Golem": SI,
        "Gold Goofy Golem": SI,
        "Diamond Goofy Golem": SI,
        "Moonstone Goofy Golem": SI,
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
          gS: .5,
          ceI: !1
        }
      };

    function vI(II) {
      return HI[II]
    }
  },
  9678: (II, LI, eI) => {
    eI.d(LI, {
      e: () => AI
    });
    const AI = {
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
for (const II in modules) Object.freeze(modules[II]);