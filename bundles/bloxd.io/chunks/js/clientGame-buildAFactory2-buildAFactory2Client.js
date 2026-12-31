export const id = 12;
export const ids = [12];
export const modules = {
  40350: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      e: () => XU
    });
    const EU = new Map;

    function cU(UU) {
      var pU;
      return null === UU ? null : null !== (pU = EU.get(UU)) && void 0 !== pU ? pU : null
    }

    function XU(UU, pU) {
      return EU.set(UU, pU), () => {
        EU.get(UU) === pU && EU.delete(UU)
      }
    }
  },
  66818: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(46353);
    const cU = [0, 0, 0];
    class XU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cU;
        this.pool = UU, this.origin = pU, this.count = 0, this.free = []
      }
      take() {
        var UU;
        const pU = null !== (UU = this.free.pop()) && void 0 !== UU ? UU : this.count++;
        return pU >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, pU + 1)), this.hide(pU), pU
      }
      release(UU) {
        this.hide(UU), this.free.push(UU)
      }
      write(UU, pU, aU, cU) {
        const {
          records: XU
        } = this.pool, {
          origin: dU
        } = this, HU = UU * EU.b;
        XU[HU] = pU - dU[0], XU[HU + 1] = aU - dU[1], XU[HU + 2] = cU - dU[2], XU[HU + EU.c] = 0, this.pool.markDirty(UU)
      }
      hide(UU) {
        this.pool.records[UU * EU.b + EU.c] = 1, this.pool.markDirty(UU)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class dU {
      constructor(UU, pU, aU) {
        this.api = UU, this.model = pU, this.initialCapacity = aU, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(UU) {
        let pU = this.kinds.get(UU);
        if (void 0 === pU) {
          const aU = this.api.createInstancePool({
            ...this.model,
            item: UU
          }, this.initialCapacity);
          null === aU || void 0 === aU || aU.setOrigin(this.origin[0], this.origin[1], this.origin[2]), pU = aU && new XU(aU, this.origin), this.kinds.set(UU, pU)
        }
        return pU
      }
      follow(UU) {
        const {
          origin: pU
        } = this;
        if (Math.abs(UU[0] - pU[0]) <= 512 && Math.abs(UU[1] - pU[1]) <= 512 && Math.abs(UU[2] - pU[2]) <= 512) return !1;
        pU[0] = Math.floor(UU[0]), pU[1] = Math.floor(UU[1]), pU[2] = Math.floor(UU[2]);
        for (const aU of this.kinds.values()) null === aU || void 0 === aU || aU.pool.setOrigin(pU[0], pU[1], pU[2]);
        return !0
      }
      commit() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.commit()
      }
      dispose() {
        for (const UU of this.kinds.values()) null === UU || void 0 === UU || UU.dispose();
        this.kinds.clear()
      }
    }
  },
  66793: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      default: () => Uf
    });
    var EU = aU(76);
    const cU = [{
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
      XU = 10;
    let dU = !0;

    function HU() {
      return dU
    }

    function sU(UU) {
      dU = UU
    }
    const hU = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function DU() {
      return dU ? cU.length : XU
    }

    function vU(UU) {
      return UU >= 6 && UU <= 10 ? UU - 6 + 1 : 0
    }

    function AU(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = cU[UU - 1]) || void 0 === aU ? void 0 : aU.reactorTier) && void 0 !== pU ? pU : 0
    }

    function nU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AU(UU) > 0;
      return aU && !dU ? "hidden" : UU <= pU ? "open" : aU ? pU < 5 ? "hidden" : pU < XU ? "teaser" : "locked" : "locked"
    }

    function MU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: EU,
        n: cU
      } = bU(UU);
      return {
        key: pU[EU],
        params: {
          [EU]: aU ? String(cU) : cU
        }
      }
    }
    const KU = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function VU(UU, pU) {
      return AU(UU) > 0 && pU < XU
    }

    function bU(UU) {
      const pU = AU(UU);
      if (pU > 0) return {
        kind: "atomic",
        n: pU,
        short: `A${pU}`
      };
      const aU = vU(UU);
      return aU > 0 ? {
        kind: "stage",
        n: aU,
        short: `S${aU}`
      } : {
        kind: "tier",
        n: UU,
        short: String(UU)
      }
    }

    function CU(UU) {
      return cU[Math.max(1, Math.min(UU, cU.length)) - 1]
    }

    function rU(UU) {
      var pU;
      return null !== (pU = cU[UU]) && void 0 !== pU ? pU : null
    }

    function TU(UU, pU) {
      return UU < pU ? rU(UU) : null
    }
    const fU = "baf2CoreRequest";

    function WU(UU) {
      var pU;
      return null !== (pU = UU.baf2CoreOpen) && void 0 !== pU ? pU : XU
    }
    const qU = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function lU(UU) {
      return qU.includes(UU)
    }
    const RU = (UU, pU) => pU.map((pU => [pU, [UU]])),
      FU = Object.fromEntries([...RU("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...RU("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...RU("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...RU("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...RU("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...RU("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...RU("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...RU("Parts Bench", ["Focus Lens"]), ...RU("Machine Bench", ["Laser", "Collider"]), ...RU("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...RU("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...RU("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...RU("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...RU("Tool Bench", ["Mob Cage"]), ...RU("Tool Bench", ["Pocket Terminal"]), ...RU("Tool Bench", ["Comet Beacon"]), ...RU("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function PU(UU) {
      var pU;
      return null !== (pU = FU[UU]) && void 0 !== pU ? pU : ["Workbench"]
    }

    function IU(UU) {
      return PU(UU)[0]
    }
    cU.slice(1).map(((UU, pU) => `Core Tier ${pU+2}`));
    var ZU = aU(10610);
    const xU = ["on", "hud", "off"];

    function zU(UU) {
      return "on" === UU
    }

    function BU(UU) {
      return xU[(xU.indexOf(UU) + 1) % xU.length]
    }

    function uU(UU, pU, aU) {
      const EU = aU + 1 < UU.length ? UU[aU + 1] : pU;
      return [EU[0] - UU[aU][0], 0, EU[2] - UU[aU][2]]
    }
    const YU = "baf2RxRequest";

    function NU(UU, pU) {
      for (var aU = arguments.length, EU = new Array(aU > 2 ? aU - 2 : 0), cU = 2; cU < aU; cU++) EU[cU - 2] = arguments[cU];
      return {
        baf2RxAt: [UU[0], UU[1], UU[2]],
        baf2RxVerb: pU,
        baf2RxArgs: EU
      }
    }
    const LU = 2,
      GU = 4,
      SU = 8,
      iU = 16,
      jU = 32,
      eU = 64,
      QU = 128,
      tU = 256,
      JU = 512;
    var yU = aU(153);
    const kU = "Mob Farm",
      oU = {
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
      gU = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      mU = {
        1: 20,
        2: 60,
        3: 120
      },
      wU = "Caged ",
      OU = " Spawner Block";

    function Up(UU) {
      return `lifeform:${(0,yU.Ed)(UU)}`
    }

    function pp(UU) {
      if (!UU) return null;
      if (UU.startsWith(wU)) {
        const pU = UU.slice(6);
        return gU.includes(pU) ? pU : null
      }
      if (UU.endsWith(OU)) {
        const pU = UU.slice(0, -14);
        return void 0 !== oU[pU] ? pU : null
      }
      return null
    }

    function ap(UU) {
      return !0 === UU.mobFarm
    }

    function Ep(UU, pU) {
      return mU[oU[pU]] * UU.opMs / 1e3
    }
    const cp = new Map;

    function Xp(UU, pU) {
      if (null === pU) return UU;
      let aU = cp.get(pU);
      return aU || (aU = {
        ...UU,
        powerPerOp: Ep(UU, pU),
        farmMob: pU
      }, cp.set(pU, aU)), aU
    }

    function dp(UU) {
      let pU = 0;
      for (const aU of UU) {
        const UU = /^Island ([1-9]\d{0,5})$/.exec(aU);
        UU && (pU = Math.max(pU, Number(UU[1])))
      }
      return `Island ${pU+1}`
    }
    const Hp = "baf2IslandsRequest",
      sp = "baf2CoopRequest";

    function hp(UU) {
      return "notHome" === UU || "wilds" === UU || "visiting" === UU
    }

    function Dp(UU) {
      const pU = cU.findIndex((pU => pU.unlocks.includes(UU)));
      return pU < 0 ? 1 : pU + 1
    }

    function vp(UU) {
      return Math.floor(UU).toLocaleString("en-US")
    }
    var Ap = aU(66810);
    const np = "baf2TerminalRequest";

    function Mp(UU, pU) {
      const aU = "number" === typeof UU ? UU : "one" === UU ? 1 : "stack" === UU ? 99 : pU;
      return Math.min(pU, aU)
    }
    const Kp = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Vp(UU) {
      return [0, 1, 2, 3].map((pU => 0 !== (UU & 1 << pU)))
    }

    function bp(UU) {
      const pU = [];
      for (let aU = 8; aU + 2 < UU.length; aU += 3) pU.push([UU[aU], UU[aU + 1], UU[aU + 2]]);
      return {
        focus: [UU[0], UU[1], UU[2]],
        lasers: Vp(UU[3]),
        open: Vp(UU[4]),
        live: Vp(UU[5]),
        on: 1 === UU[6],
        state: Kp[UU[7]],
        blockers: pU
      }
    }
    const Cp = "baf2ColRequest",
      rp = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Tp = [{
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

    function fp(UU) {
      return UU >= 5 ? Tp : rp
    }
    const Wp = "Biomass",
      qp = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function lp(UU) {
      return {
        input: Wp,
        inputAmount: 1,
        output: UU,
        outputAmount: 1
      }
    }
    const Rp = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Fp = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Pp = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Ip = function(UU, pU) {
        return {
          input: UU,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: pU,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Zp = function(UU, pU) {
        return {
          ...Ip(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      xp = Fp.map((UU => Zp(UU, "Biomass", 2))),
      zp = {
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
          recipes: [Ip("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ip("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ip("Raw Gold", "Gold Grit", 2), Ip("Messy Stone", "Sand"), Ip("Gravel", "Sand"), Ip("Raw Voltite", "Voltite Dust", 2), Ip("Moonstone", "Moonstone Dust", 4), Ip("Wheat Seeds", "Fertiliser"), Ip("Raw Uranium", "Uranium Grit", 2), Zp("Mossy Messy Stone", "Sand"), ...xp],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ip("Iron Grit", "Iron Bar"), Ip("Copper Grit", "Copper Bar"), Ip("Gold Grit", "Gold Bar"), Ip("Raw Iron", "Iron Bar"), Ip("Raw Copper", "Copper Bar"), Ip("Raw Gold", "Gold Bar"), Ip("Sand", "Glass"), Ip("Messy Stone", "Stone"), ...yU.Sc.map((UU => Ip(UU, "Charcoal", 1, 4))), Ip("Wheat", "Bread", 1, 2), ...Fp.map(((UU, pU) => Zp(UU, Pp[pU])))],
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
          recipes: [Ip("Iron Bar", "Iron Plate"), Ip("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ip("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Ip("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Ip("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Ip("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Ip("Raw Gold", "Gold Grit", 3), Ip("Raw Voltite", "Voltite Dust", 3), Ip("Messy Stone", "Sand", 2), Ip("Gravel", "Sand", 2), Ip("Moonstone", "Moonstone Dust", 6), Ip("Raw Uranium", "Uranium Grit", 3), Zp("Mossy Messy Stone", "Sand", 2), ...xp],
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
          table: rp
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Ip("Coal", "Diamond", 1, 24), Ip("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Ap.j
      },
      Bp = {
        Crusher: [Ip("Spent Pellet", "Glow Dust"), Ip("Wheat Seeds", "Biomass"), Ip("Wheat", "Biomass"), Ip("Dead Bush", "Biomass"), Ip("Dusk Moss", "Biomass"), Ip("Rotten Flesh", "Biomass"), Ip("Bone", "Biomass", 2)],
        "Shatter Mill": [Ip("Spent Pellet", "Glow Dust"), Ip("Wheat Seeds", "Biomass"), Ip("Wheat", "Biomass"), Ip("Dead Bush", "Biomass"), Ip("Dusk Moss", "Biomass"), Ip("Rotten Flesh", "Biomass"), Ip("Bone", "Biomass", 2), ...yU.Sc.map((UU => Ip(UU, "Biomass")))],
        Smelter: [Ip("Biomass", "Fertiliser", 2)],
        Press: [Ip("Coal", "Graphite", 1, 4)]
      },
      Yp = "Power Coupler",
      Np = "Advanced Coupler",
      Lp = "Nova Coupler",
      Gp = [{
        item: Yp,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Np,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Lp,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Sp = new Map;

    function ip(UU) {
      var pU, aU;
      return null !== (pU = null !== (aU = UU.fuelSlot) && void 0 !== aU ? aU : UU.couplerSlot) && void 0 !== pU ? pU : null
    }

    function jp(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!UU.couplable) throw new Error(`${UU.kind} takes no Power Coupler`);
      let aU = Sp.get(UU);
      aU || (aU = [], Sp.set(UU, aU));
      let EU = aU[pU];
      if (!EU) {
        var cU;
        const {
          divisor: XU,
          powerPerS: dU
        } = Gp[pU - 1], HU = UU.opMs / XU, sU = void 0 !== UU.fluidMade || void 0 !== UU.cryoMade ? UU.powerPerOp : dU * HU / 1e3;
        EU = {
          ...UU,
          fuelSlot: null,
          couplerSlot: null !== (cU = ip(UU)) && void 0 !== cU ? cU : void 0,
          opMs: HU,
          powerPerOp: sU,
          coupled: !0
        }, pU > 1 && (EU = {
          ...EU,
          couplerLevel: pU
        }), aU[pU] = EU
      }
      return EU
    }
    const ep = new Map;

    function Qp(UU) {
      const pU = Bp[UU.kind];
      if (!pU) return UU;
      let aU = ep.get(UU.kind);
      if (!aU) {
        const EU = new Set(pU.map((UU => UU.input))),
          cU = UU.recipes.filter((UU => !EU.has(UU.input)));
        aU = {
          ...UU,
          recipes: [...cU, ...pU]
        }, ep.set(UU.kind, aU)
      }
      return aU
    }
    const tp = new Map;

    function Jp(UU, pU) {
      if (null === pU || (aU = pU, !qp.includes(aU))) return UU;
      var aU;
      let EU = tp.get(pU);
      return EU || (EU = {
        ...UU,
        recipes: [lp(pU)]
      }, tp.set(pU, EU)), EU
    }

    function yp(UU) {
      return !0 === UU.synth
    }
    const kp = (UU, pU, aU, EU) => ({
        output: UU,
        outputAmount: pU,
        tier: aU,
        inputs: EU.map((UU => {
          let [pU, aU] = UU;
          return {
            item: pU,
            amount: aU
          }
        }))
      }),
      op = Object.fromEntries([kp("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), kp("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), kp("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), kp("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), kp("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), kp("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), kp("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), kp("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), kp("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), kp("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), kp("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), kp("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), kp("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), kp("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), kp("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), kp("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), kp("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), kp("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), kp("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), kp("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), kp("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), kp("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), kp("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), kp("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), kp("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), kp("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), kp("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), kp("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), kp("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), kp("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((UU => [UU.output, UU]))),
      gp = new Map;

    function mp(UU, pU) {
      let aU = zp[UU];
      if (pU.atomic && (aU = Qp(aU)), aU.synth) return Jp(aU, pU.taught);
      if (pU.coupled && aU.couplable) return jp(aU, pU.level);
      const EU = aU.inputSlots && null !== pU.taught ? op[pU.taught] : void 0;
      if (!EU) return aU;
      const cU = `${UU}|${EU.output}`;
      let XU = gp.get(cU);
      return XU || (XU = {
        ...aU,
        bench: EU
      }, gp.set(cU, XU)), XU
    }
    const wp = ["Diamond", "Moonstone"];

    function Op(UU) {
      return new Set(UU.flatMap((UU => UU.bonus ? [UU.output, UU.bonus.item] : [UU.output])).filter((UU => !wp.includes(UU))))
    }
    const Ua = Object.values(zp).flatMap((UU => UU.recipes));
    Op(Ua.filter((UU => !0 !== UU.nuclear))), Op([...Ua.filter((UU => !0 === UU.nuclear)), ...Object.values(Bp).flat()]);

    function pa(UU) {
      return null === UU.inputSlot && void 0 === UU.inputSlots && void 0 === UU.powerMade && void 0 === UU.fluidMade && !UU.treeCutter && void 0 === UU.table
    }

    function aa(UU) {
      return !0 === UU.treeCutter
    }
    const Ea = ["Voltite Cell"];

    function ca(UU) {
      var pU, aU;
      return null !== (pU = null === (aU = UU.fuels) || void 0 === aU ? void 0 : aU.some((UU => Ea.includes(UU)))) && void 0 !== pU && pU
    }
    const Xa = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(yU.Sc.map((UU => [UU, 8e3]))),
        ...Object.fromEntries(yU.ad.map((UU => [UU, 2e3]))),
        "Voltite Cell": 12e4
      },
      da = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Ha = {
        "Uranium Deposit": 4e3
      };

    function sa(UU, pU) {
      var aU;
      return null !== (aU = null !== pU && pa(UU) ? Ha[pU] : void 0) && void 0 !== aU ? aU : UU.opMs
    }

    function ha(UU) {
      var pU;
      return null !== (pU = Object.keys(da).find((pU => da[pU] === UU))) && void 0 !== pU ? pU : null
    }

    function Da(UU) {
      return Rp.includes(UU)
    }

    function va(UU) {
      return !0 !== UU.nuclear || HU()
    }
    var Aa = aU(467);
    var na = aU(10689),
      Ma = aU(10625),
      Ka = aU(10699),
      Va = aU(10683);
    const ba = "Reactor Controller",
      Ca = "Reactor Port",
      ra = "Battery Cell",
      Ta = ["fuel", "water", "waste"],
      fa = {
        fuel: Ca,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Wa = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      qa = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      la = "Reactor Frame",
      Ra = "Reactor Glass",
      Fa = {
        edge: [la],
        cap: [Ra, Ca],
        wall: [Ra, Ca],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [ba]
      },
      Pa = {
        edge: [ra],
        cap: [ra],
        wall: [ra],
        inside: [ra],
        ctrl: [ra]
      },
      Ia = ["edge", "cap", "wall", "inside"],
      Za = ["Reactor Slag"];

    function xa(UU) {
      return Za.includes(za(UU))
    }

    function za(UU) {
      const pU = UU.indexOf("|");
      return pU < 0 ? UU : UU.slice(0, pU)
    }

    function Ba(UU) {
      return za(UU) === ba ? "reactor" : null
    }

    function ua(UU) {
      return za(UU) !== Ca ? null : UU.endsWith("|Water") ? "water" : UU.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Ya(UU) {
      const pU = ua(UU);
      return null === pU ? null : Ga(fa[Ta[(Ta.indexOf(pU) + 1) % Ta.length]], Sa(UU))
    }
    const Na = "|meta|rot1|Formed",
      La = new Set([la, Ra, Ca]);

    function Ga(UU, pU) {
      var aU;
      const EU = za(UU);
      if (!La.has(EU)) return UU;
      if (EU !== Ca) return pU ? EU + Na : EU;
      const cU = null !== (aU = ua(UU)) && void 0 !== aU ? aU : "fuel";
      return pU ? "fuel" === cU ? EU + Na : `${EU}${Na}|${"water"===cU?"Water":"Waste"}` : fa[cU]
    }

    function Sa(UU) {
      return UU.includes(Na)
    }

    function ia(UU, pU) {
      const aU = dE(UU, pU);
      if ("Air" === aU) return !1;
      const EU = "reactor" === UU ? Fa : Pa;
      return Ia.some((UU => EU[UU].includes(aU))) || "reactor" === UU && Za.includes(aU)
    }

    function ja(UU) {
      return qa[UU]
    }

    function ea(UU) {
      var pU;
      return null !== (pU = Wa[UU]) && void 0 !== pU ? pU : Wa[1]
    }

    function Qa(UU) {
      const [pU, , aU] = ea(UU);
      return [aU, 0, -pU]
    }

    function ta(UU, pU, aU, EU, cU, XU) {
      return {
        ctrl: [UU[0], UU[1], UU[2]],
        rot: Wa[pU] ? pU : 1,
        w: aU,
        h: EU,
        d: cU,
        cu: XU[0],
        cv: XU[1]
      }
    }

    function Ja(UU, pU) {
      return "reactor" === UU ? [Math.floor((pU - 1) / 2), 0] : [0, 0]
    }

    function ya(UU) {
      return [Math.floor((UU - 1) / 2), 0]
    }

    function ka(UU, pU, aU, EU, cU) {
      let XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : UU.rot;
      if (aU === UU.w && EU === UU.h && cU === UU.d && XU === UU.rot) return UU;
      const [dU] = Ja(pU, UU.w);
      if (UU.cu === dU && UU.cv <= 1) return ta(UU.ctrl, XU, aU, EU, cU, Ja(pU, aU));
      const HU = (UU, pU) => Math.max(1, Math.min(pU, UU));
      return ta(UU.ctrl, XU, aU, EU, cU, [HU(UU.cu, aU - 2), 0 === UU.cv ? 0 : HU(UU.cv, EU - 2)])
    }
    const oa = 11,
      ga = 2 * oa + 1;
    new Uint8Array(ga * ga * ga);

    function ma(UU) {
      return UU.w * UU.h * UU.d
    }

    function wa(UU) {
      const pU = Qa(UU.rot);
      return [UU.ctrl[0] - pU[0] * UU.cu, UU.ctrl[1] - UU.cv, UU.ctrl[2] - pU[2] * UU.cu]
    }

    function Oa(UU) {
      return UU.cv * UU.d * UU.w + UU.cu
    }

    function UE(UU, pU) {
      const aU = pU % UU.w,
        EU = Math.floor(pU / UU.w) % UU.d;
      return [aU, Math.floor(pU / (UU.w * UU.d)), EU]
    }

    function pE(UU, pU) {
      const [aU, EU, cU] = UE(UU, pU), XU = wa(UU), dU = ea(UU.rot), HU = Qa(UU.rot);
      return [XU[0] + HU[0] * aU - dU[0] * cU, XU[1] + EU, XU[2] + HU[2] * aU - dU[2] * cU]
    }

    function aE(UU, pU) {
      const aU = wa(UU),
        EU = ea(UU.rot),
        cU = Qa(UU.rot),
        XU = pU[0] - aU[0],
        dU = pU[2] - aU[2],
        HU = XU * cU[0] + dU * cU[2],
        sU = -(XU * EU[0] + dU * EU[2]),
        hU = pU[1] - aU[1];
      return HU < 0 || HU >= UU.w || hU < 0 || hU >= UU.h || sU < 0 || sU >= UU.d ? -1 : (hU * UU.d + sU) * UU.w + HU
    }

    function EE(UU, pU) {
      if (pU === Oa(UU)) return "ctrl";
      const [aU, EU, cU] = UE(UU, pU), XU = 0 === EU || EU === UU.h - 1, dU = Number(0 === aU || aU === UU.w - 1) + Number(XU) + Number(0 === cU || cU === UU.d - 1);
      return dU >= 2 ? "edge" : 1 === dU ? XU ? "cap" : "wall" : "inside"
    }

    function cE(UU, pU) {
      const [aU, EU, cU] = UE(UU, pU);
      return 0 === aU || aU === UU.w - 1 || 0 === EU || EU === UU.h - 1 || 0 === cU || cU === UU.d - 1 ? -1 : ((EU - 1) * (UU.d - 2) + (cU - 1)) * (UU.w - 2) + (aU - 1)
    }

    function XE(UU, pU) {
      const aU = UU.w - 2,
        EU = UU.d - 2,
        cU = pU % aU + 1,
        XU = Math.floor(pU / aU) % EU + 1;
      return ((Math.floor(pU / (aU * EU)) + 1) * UU.d + XU) * UU.w + cU
    }

    function dE(UU, pU) {
      const aU = za(pU);
      return "reactor" === UU && aU === ba ? la : aU
    }

    function HE(UU, pU, aU) {
      const EU = "ctrl" === pU ? za(aU) : dE(UU, aU);
      return ("reactor" === UU ? Fa : Pa)[pU].includes(EU) ? "ok" : "Air" === EU ? "missing" : ia(UU, aU) ? "wrong" : "blocked"
    }

    function sE(UU, pU) {
      return "battery" === UU ? ra : "inside" === pU ? null : hE(UU, pU)
    }

    function hE(UU, pU) {
      return "inside" === pU || "ctrl" === pU || "battery" === UU ? null : "edge" === pU ? la : Ra
    }
    const DE = {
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
      vE = "Collider",
      AE = "Laser",
      nE = "Star Alloy",
      ME = "Glow Dust",
      KE = [vE, "_Collider Focus"];

    function VE(UU) {
      return KE.indexOf(za(UU))
    }

    function bE(UU) {
      return za(UU) === AE
    }

    function CE(UU) {
      return [
        [UU[0], UU[1], UU[2]],
        [UU[0], UU[1] + 1, UU[2]]
      ]
    }
    const rE = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function TE(UU, pU, aU) {
      const EU = rE[pU];
      return [UU[0] + EU[0] * aU, UU[1], UU[2] + EU[2] * aU]
    }

    function fE(UU, pU) {
      if (pU[1] !== UU[1]) return null;
      const aU = pU[0] - UU[0],
        EU = pU[2] - UU[2];
      if (0 !== aU === (0 !== EU)) return null;
      const cU = Math.abs(aU + EU);
      if (cU > DE.LASER_D) return null;
      return {
        dir: EU < 0 ? 0 : aU > 0 ? 1 : EU > 0 ? 2 : 3,
        bs: cU
      }
    }

    function WE(UU) {
      let pU = 0,
        aU = 0;
      for (let EU = 0; EU < 4; EU++) pU += UU.laser[EU] ? 1 : 0, aU += UU.live[EU] ? 1 : 0;
      return {
        lasers: pU,
        live: aU,
        focusPerS: DE.FOCUS_BY_LASERS[aU],
        drawPerS: DE.LASER_DRAW * aU
      }
    }

    function qE(UU) {
      const pU = DE.FOCUS_BY_LASERS[Math.max(0, Math.min(4, UU))];
      return pU > 0 ? DE.NOVA_FOCUS / pU : 1 / 0
    }

    function lE(UU) {
      if (!Number.isFinite(UU)) return "";
      const pU = Math.max(1, Math.round(UU));
      if (pU < 60) return `${pU}s`;
      const aU = pU % 60;
      return 0 === aU ? pU / 60 + "m" : `${Math.floor(pU/60)}m ${aU}s`
    }

    function RE(UU, pU, aU) {
      const EU = pU => Math.abs(UU[0] - pU[0]) <= 1 && Math.abs(UU[1] - pU[1]) <= 1;
      return EU(pU) || EU(aU)
    }

    function FE(UU, pU, aU, EU) {
      return [0, 1, 2, 3].map((cU => {
        for (let XU = 1; XU <= DE.LASER_D; XU++) {
          const dU = TE(UU, cU, XU);
          if (RE([dU[0], dU[2]], pU, aU) || !EU(dU)) return !1
        }
        return !0
      }))
    }

    function PE(UU, pU) {
      return FE(CE(UU)[1], pU.spawnXZ, pU.coreXZ, (UU => UU[1] >= na.m && UU[1] < na.m + na.q && UU[0] >= pU.minXZ[0] && UU[0] <= pU.maxXZ[0] && UU[2] >= pU.minXZ[1] && UU[2] <= pU.maxXZ[1]))
    }
    const IE = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function ZE(UU) {
      return Math.max(48 + 16 * UU, CU(UU).machineAllowance)
    }
    const xE = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function zE(UU) {
      const pU = UU.split("|")[0];
      return xE.includes(pU) ? "Solar Panel" : pU === Ka.d ? "Fluid Pipe" : VE(pU) >= 0 ? "Collider" : (aU = pU, IE.includes(aU) ? pU : null);
      var aU
    }
    const BE = "buildAFactory2Game:solarPanelDescription";

    function uE(UU) {
      const pU = UU.split("|")[0];
      return Da(pU) || null !== zE(pU) || lU(pU) || Va.e.includes(pU)
    }
    const YE = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function NE(UU, pU) {
      var aU;
      return null !== (aU = YE.find((aU => {
        var EU;
        return (null !== (EU = UU.level(aU)) && void 0 !== EU ? EU : 0) >= pU
      }))) && void 0 !== aU ? aU : null
    }
    const LE = "buildAFactory2Game:";
    let GE = null;
    const SE = {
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
      iE = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      jE = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      eE = {
        "Loot Chest": `${LE}lookRuinChestName`
      };

    function QE(UU) {
      var pU;
      return UU.endsWith(" Log") && !UU.startsWith("Barkless ") ? "lookLog" : UU.endsWith(" Sapling") ? "lookSapling" : UU.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (pU = SE[UU]) && void 0 !== pU ? pU : null
    }

    function tE(UU, pU) {
      var aU, EU, cU;
      let XU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pU;
      if ("Solar Panel" === zE(pU)) return {
        name: (0, yU.Id)(UU.displayName("Solar Panel")),
        detail: BE,
        detailItem: null
      };
      const dU = pU.endsWith(" Ore"),
        sU = (GE ??= new Set([...Object.keys((0, Ma.h)()), ...Object.keys((0, Ka.q)())].map((UU => UU.split("|")[0]))), GE).has(pU),
        hU = dU || sU ? null : QE(pU);
      if (!UU.isBlock(pU) || !dU && !sU && null === hU) return null;
      const DU = null !== (aU = eE[pU]) && void 0 !== aU ? aU : (0, yU.Nb)(pU, null !== (EU = UU.displayName(XU)) && void 0 !== EU ? EU : UU.displayName(pU));
      if (null !== hU) return {
        name: DU,
        detail: `${LE}${hU}`,
        detailItem: null
      };
      const vU = null !== (cU = iE[pU]) && void 0 !== cU ? cU : HU() ? jE[pU] : void 0;
      if (sU && void 0 !== vU) return {
        name: DU,
        detail: `${LE}${vU}`,
        detailItem: null
      };
      const AU = da[pU];
      if (void 0 !== AU) return {
        name: DU,
        detail: `${LE}lookDeposit`,
        detailItem: (0, yU.Nb)(AU, UU.displayName(AU))
      };
      const nU = UU.harvestLevel(pU);
      if (dU && "rock" === UU.harvestType(pU) && 0 !== nU) {
        const pU = NE(UU, null !== nU && void 0 !== nU ? nU : 0);
        if (pU === YE[0]) return {
          name: DU,
          detail: `${LE}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== pU) return {
          name: DU,
          detail: `${LE}lookPickaxe`,
          detailItem: (0, yU.Nb)(pU, UU.displayName(pU))
        }
      }
      return {
        name: DU,
        detail: (0, yU.Id)(UU.description(pU)),
        detailItem: null
      }
    }

    function JE(UU) {
      return UU < na.m - 24
    }
    const yE = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);

    function kE(UU, pU, aU, EU) {
      var cU, XU;
      const dU = pU.split("|")[0],
        HU = UU.isBlock(pU) ? pU : UU.isBlock(dU) ? dU : null;
      if (null === HU || "rock" !== UU.harvestType(HU) || UU.dropsNothing(HU) && !yE.has(dU)) return null;
      const sU = aU && "rock" === UU.harvests(aU) ? null !== (cU = UU.level(aU)) && void 0 !== cU ? cU : 0 : null,
        hU = null !== (XU = null !== EU && void 0 !== EU ? EU : UU.harvestLevel(HU)) && void 0 !== XU ? XU : 0;
      return (null !== sU ? hU <= sU : 0 === UU.harvestLevel(HU)) ? null : NE(UU, hU)
    }

    function oE(UU, pU, aU) {
      if (pU === YE[0]) return [(0, yU.ld)({
        translationKey: "buildAFactory2Game:toolNeededAny"
      }, yU.y.whiteUiText)];
      const EU = aU.split("|")[0],
        cU = UU.isBlock(EU) ? UU.displayName(EU) : void 0,
        XU = "string" === typeof cU ? cU : cU && "translationKey" in cU ? `$t(${cU.translationKey})` : EU;
      return [(0, yU.ld)({
        translationKey: "buildAFactory2Game:toolNeeded",
        params: {
          block: XU
        }
      }, yU.y.whiteUiText), (0, yU.ld)({
        translationKey: `item:${(0,yU.Ed)(pU)}`
      }, yU.y.yellowUiText)]
    }
    const gE = "Wrench",
      mE = "Nova Wrench";

    function wE(UU) {
      return UU === gE || UU === mE
    }
    const OE = [...na.L, "Belt Lift", "Belt Drop"];

    function Uc(UU) {
      return OE.includes(Ec(UU))
    }
    const pc = ["Belt Lift", "Belt Drop"],
      ac = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Ec(UU) {
      return UU.split("|")[0]
    }

    function cc(UU) {
      const pU = /\|rot(\d)/.exec(UU);
      return pU ? Number(pU[1]) : 1
    }

    function Xc(UU) {
      return UU % 4 + 1
    }

    function dc(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === pU && "" === aU ? UU : `${UU}|meta|rot${pU}${aU}`
    }

    function Hc(UU) {
      return Ec(UU) === na.A ? (0, na.S)(UU) ? "gateRight" : "gateLeft" : (0, na.X)(UU)
    }

    function sc(UU) {
      const pU = Ec(UU),
        aU = cc(UU);
      if (na.L.includes(pU)) return (0, na.M)(pU, Xc(aU), null);
      if (pU === na.e) return (0, na.ab)(Xc(aU), (0, na.T)(UU));
      if (pU === na.C) {
        const EU = ac[(0, na.X)(UU)];
        return null === EU ? dc(pU, Xc(aU)) : dc(pU, aU, na.E[EU])
      }
      return pU === na.A ? (0, na.S)(UU) ? dc(pU, Xc(aU)) : dc(pU, aU, na.j) : Va.e.includes(pU) && !pc.includes(pU) || Da(pU) ? dc(pU, Xc(aU)) : null
    }

    function hc(UU) {
      return Va.e.includes(UU) || Da(UU) || null !== zE(UU)
    }

    function Dc(UU) {
      return "Solar Panel" === zE(UU)
    }
    const vc = "buildAFactory2Game:",
      Ac = {
        leftFront: `${vc}lookSplitDetail_leftFront`,
        frontRight: `${vc}lookSplitDetail_frontRight`,
        gateRight: `${vc}lookGateDetail_gateRight`
      };

    function nc(UU, pU) {
      var aU;
      let EU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const cU = Hc(UU),
        XU = null === cU ? null : `${vc}${cU.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${cU}`,
        dU = null === cU ? null : null !== (aU = Ac[cU]) && void 0 !== aU ? aU : null;
      if (wE(pU) && EU) {
        const aU = Ec(UU);
        return pU === mE && HU() && Uc(UU) ? {
          mode: XU,
          detail: dU,
          next: `${vc}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: XU,
          detail: dU,
          next: hc(aU) && !Dc(aU) ? `${vc}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const sU = wE(pU) ? sc(UU) : null;
      if (null === sU) return {
        mode: XU,
        detail: dU,
        next: null,
        nextState: null
      };
      const hU = Hc(sU);
      return null === hU || cc(sU) !== cc(UU) ? {
        mode: XU,
        detail: dU,
        next: `${vc}lookWrenchTurn`,
        nextState: null
      } : {
        mode: XU,
        detail: dU,
        next: `${vc}lookWrenchNext`,
        nextState: `${vc}lookWrenchState_${hU}`
      }
    }
    const Mc = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];

    function Kc(UU) {
      return 2 + Number(void 0 !== UU.baf2DropComet) + Number(!!UU.baf2DropOwedComet || void 0 !== UU.baf2DropOwedWaitMinutes) + Number(void 0 !== UU.baf2DropDigDistance) + Number(void 0 !== UU.baf2DropOldWorks) + Number(void 0 !== UU.baf2DropGrove)
    }
    const Vc = "Arc Caster",
      bc = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Cc = (Object.values(bc), "Jet Chestplate"),
      rc = "Nova Jet Chestplate",
      Tc = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      fc = Object.values(Tc);

    function Wc(UU) {
      return HU() && AU(UU) >= 5 ? 20 : 10
    }

    function qc(UU, pU) {
      return Math.max(0, UU) + (HU() ? Math.max(0, pU) : 0)
    }

    function lc(UU, pU, aU) {
      return Math.min(Wc(aU), Math.floor(qc(UU, pU) / 5))
    }

    function Rc(UU, pU, aU) {
      const EU = lc(pU, aU, UU),
        cU = AU(UU),
        XU = (cU >= 3 ? 55 : cU >= 1 ? 50 : UU >= 8 ? 45 : 30) + EU,
        dU = Math.max(100 + EU, 2 * XU);
      return {
        arcDamage: XU,
        arcPierce: UU >= 7 ? 2 : 1,
        arcChain: UU >= 10,
        barrierMax: (cU >= 4 ? 100 : cU >= 2 ? 90 : UU >= 9 ? 80 : UU >= 6 ? 60 : 40) + 5 * EU,
        barrierRegenPerS: cU >= 5 ? 20 : UU >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * EU,
        novaShieldRegenPerS: 32,
        bladeDamage: dU,
        bladePunch: Math.round(.5 * dU),
        forgeRank: EU
      }
    }
    const Fc = {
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
    var Pc = aU(40350),
      Ic = aU(5131),
      Zc = aU(5128),
      xc = aU(28),
      zc = aU(2231),
      Bc = aU(1428),
      uc = aU(1436),
      Yc = aU(1423),
      Nc = aU.n(Yc);

    function Lc(UU) {
      return !0 === UU.field
    }

    function Gc(UU, pU) {
      const aU = UU[0] - 2 * pU[0],
        EU = UU[2] - 2 * pU[2],
        cU = [];
      for (let XU = -1; XU <= 1; XU++)
        for (let pU = -1; pU <= 1; pU++) cU.push([aU + XU, UU[1], EU + pU]);
      return cU
    }
    const Sc = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function ic(UU) {
      return Sc.has(UU) ? `buildAFactory2Game:itemPlural_${(0,yU.Ed)(UU)}` : null
    }
    var jc = aU(1609),
      ec = aU(1932),
      Qc = aU(2926),
      tc = aU(2716),
      Jc = aU(1950),
      yc = aU(43487),
      kc = aU(31),
      oc = aU(43481),
      gc = aU(46357);
    const mc = "baf2QuestView",
      wc = "baf2PlayerY",
      Oc = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class UX {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = UU, this.view = {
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
      set(UU, pU) {
        var aU, EU, cU, XU, dU, HU, sU, hU;
        const DU = JSON.stringify(UU.baf2QuestName) === JSON.stringify(this.view.name),
          vU = new Set(this.view.rows.filter((UU => UU.done)).map((UU => UU.id))),
          AU = new Set(this.view.rows.filter((UU => UU.justFinished)).map((UU => UU.id))),
          nU = UU.baf2QuestSide,
          MU = null !== nU && !0 === UU.baf2QuestSideFocus;
        let KU = !1,
          VU = 0;
        const bU = UU.baf2QuestSteps.map((UU => {
            const pU = nX(UU, Oc.has(UU[0]) ? UU[0] : "" + VU++),
              aU = DU && pU.done && !vU.has(pU.id);
            return pU.justFinished = aU || DU && pU.done && AU.has(pU.id), KU ||= aU, pU
          })),
          CU = hX(bU);
        CU >= 0 && !MU && (bU[CU].current = !0);
        const rU = !DU && null !== UU.baf2QuestName,
          TU = JSON.stringify(nU && [nU[0], nU[1]]),
          fU = TU === JSON.stringify(null !== (aU = null === (EU = this.view.side) || void 0 === EU ? void 0 : EU.name) && void 0 !== aU ? aU : null),
          WU = null !== nU && !this.sidesSeen.has(TU);
        WU && this.sidesSeen.add(TU), this.serverTutorial = null !== (cU = UU.baf2QuestTutorial) && void 0 !== cU ? cU : "on", (null !== (XU = UU.baf2QuestTutorialSeq) && void 0 !== XU ? XU : 0) >= this.pickSeq && this.endPick();
        const qU = !DU || !fU || UU.baf2QuestTier !== this.view.tier;
        this.view = {
          name: UU.baf2QuestName,
          rows: bU,
          reward: UU.baf2QuestReward,
          goal: UU.baf2QuestGoal,
          pulse: this.view.pulse + (KU || rU ? 1 : 0),
          itemNames: pU,
          side: nU && {
            name: [nU[0], nU[1]],
            row: {
              ...nX(nU[2], "side"),
              current: MU
            },
            goal: null !== (dU = nU[3]) && void 0 !== dU ? dU : null
          },
          sideCameUpAt: WU ? Date.now() : this.view.sideCameUpAt,
          tier: UU.baf2QuestTier,
          core: UU.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (HU = UU.baf2QuestAlso) && void 0 !== HU ? HU : [],
          depth: null !== (sU = UU.baf2QuestDepth) && void 0 !== sU ? sU : null,
          tutorial: null !== (hU = this.pickedTutorial) && void 0 !== hU ? hU : this.serverTutorial,
          tutorialKnown: !0
        }, this.Ov(), KU && this.scheduleClear(), qU && this.requestBook()
      }
      setTutorial(UU) {
        return this.endPick(), this.pickedTutorial = UU, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Ov()
        }), gc.c), this.view = {
          ...this.view,
          tutorial: UU
        }, this.Ov(), this.pickSeq
      }
      onPlayerY(UU) {
        const pU = Math.floor(UU);
        pU !== this.playerY && (this.playerY = pU, this.view.depth && kc.n.Ov(wc, pU))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(UU) {
        this.view = {
          ...this.view,
          chapters: UU.baf2BookChapters
        }, this.Ov()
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
            rows: this.view.rows.map((UU => UU.justFinished ? {
              ...UU,
              justFinished: !1
            } : UU))
          }, this.Ov()
        }), 2400)
      }
      Ov() {
        kc.n.Ov(mc, this.view, !0)
      }
    }

    function pX(UU, pU) {
      return UU.sideCameUpAt > 0 && pU - UU.sideCameUpAt < 2400
    }

    function aX(UU) {
      return null !== UU.name || null !== UU.side
    }

    function EX(UU) {
      return (null === UU.name || cX(UU)) && null === UU.side && null !== UU.chapters
    }

    function cX(UU) {
      var pU;
      return "quest_forgeOngoing" === (null === (pU = UU.name) || void 0 === pU ? void 0 : pU[0])
    }

    function XX(UU) {
      var pU, aU;
      if (cX(UU)) return null;
      const EU = null === (pU = UU.chapters) || void 0 === pU ? void 0 : pU.find((pU => {
        let [aU] = pU;
        return aU === UU.tier
      }));
      if (!EU) return null;
      const cU = EU[1].filter((UU => !UU[4]));
      if (0 === cU.length) return null;
      const XU = null === (aU = UU.name) || void 0 === aU ? void 0 : aU[0],
        dU = UU => cU.findIndex((pU => pU[0] === XU && (!UU || !pU[3]))),
        HU = dU(!0),
        sU = HU >= 0 ? HU : dU(!1);
      if (sU >= 0) return [sU + 1, cU.length];
      const hU = cU.filter((UU => UU[3])).length;
      return [Math.min(hU + 1, cU.length), cU.length]
    }

    function dX(UU) {
      return UU.filter((UU => !Oc.has(UU.key)))
    }

    function HX(UU) {
      return UU.key.startsWith("stepCraft")
    }

    function sX(UU, pU) {
      const aU = new Set,
        EU = UU.side ? [...UU.rows, UU.side.row] : UU.rows;
      for (const XU of EU)
        if (!XU.done) {
          !XU.item || pU && !HX(XU) || aU.add(XU.item);
          for (const [UU, pU, EU] of null !== (cU = XU.chips) && void 0 !== cU ? cU : []) {
            var cU;
            pU < EU && aU.add(UU)
          }
        } return aU
    }

    function hX(UU) {
      const pU = UU.findIndex((UU => !UU.done && !UU.away));
      return pU >= 0 ? pU : UU.findIndex((UU => !UU.done))
    }

    function DX(UU, pU) {
      const aU = pU.filter((UU => !UU.justFinished));
      if (aU.length < 2) return [...pU];
      const EU = UU.indexOf(aU[0]),
        cU = UU.indexOf(aU[aU.length - 1]),
        XU = new Set(dX(UU));
      return UU.filter(((UU, aU) => pU.includes(UU) || UU.done && XU.has(UU) && aU > EU && aU < cU))
    }

    function vX(UU, pU) {
      const aU = new Array(pU.length + 1).fill(0),
        EU = new Set(dX(UU));
      let cU = 0;
      for (const XU of UU) cU < pU.length && XU === pU[cU] ? cU++ : XU.done && EU.has(XU) && aU[cU]++;
      return aU
    }

    function AX(UU, pU) {
      const aU = hX(UU);
      let EU = 0;
      return UU.filter(((UU, cU) => !!UU.justFinished || !(UU.done || cU < aU || EU > pU) && (EU++, !0)))
    }

    function nX(UU, pU) {
      let [aU, EU, cU, XU, dU, HU, sU, hU, DU, vU] = UU;
      return {
        id: pU,
        key: aU,
        params: EU,
        item: cU,
        amount: XU,
        total: dU,
        done: HU,
        chips: null !== sU && void 0 !== sU ? sU : null,
        current: !1,
        away: !0 === hU,
        madeFor: null !== DU && void 0 !== DU ? DU : [],
        also: null !== vU && void 0 !== vU ? vU : [],
        justFinished: !1
      }
    }
    const MX = "baf2QuestItems",
      KX = new Set;
    let VX = new Set,
      bX = null;

    function CX(UU) {
      var pU;
      const aU = zU(UU.tutorial),
        EU = aU ? sX(UU, !0) : KX;
      "inventory" === (null === (pU = Bc.d.topDialog()) || void 0 === pU ? void 0 : pU.menu) ? (bX = null, (0, oc.s)(EU)) : bX = EU;
      const cU = aU ? sX(UU, !1) : KX;
      (0, yc.e)(cU, VX) || (VX = cU, kc.n.Ov(MX, VX))
    }

    function rX() {
      const UU = kc.n.subscribe(mc, CX),
        pU = () => {
          if (bX) {
            const UU = bX;
            bX = null, (0, oc.s)(UU)
          }
        },
        aU = kc.n.subscribe("appManagerUpdated|menuStack", (UU => {
          "inventory" === (0, uc.y)(UU) && pU()
        }));
      return () => {
        kc.n.unsubscribe(UU), kc.n.unsubscribe(aU)
      }
    }

    function TX() {
      return (0, Jc.e)(MX, (() => VX))
    }
    var fX = aU(66800);
    const WX = [{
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

    function qX(UU, pU) {
      return [`Deposit Seed (${UU})`, {
        item: da[`${UU} Deposit`],
        amount: pU
      }]
    }
    const lX = Object.fromEntries([qX("Coal", 8), qX("Iron", 8), qX("Copper", 8), qX("Gold", 6), qX("Voltite", 4), qX("Uranium", 4)]),
      RX = "Relay Coil",
      FX = new Map;

    function PX(UU) {
      let pU = FX.get(UU);
      if (!pU) {
        const aU = Math.max(1, UU);
        pU = WX.filter((UU => {
          var pU;
          return aU >= UU.fromTier && aU <= (null !== (pU = UU.untilTier) && void 0 !== pU ? pU : 1 / 0)
        })).map((UU => UU.later && aU >= UU.later.tier ? {
          ...UU,
          weight: UU.later.weight
        } : UU)), FX.set(UU, pU)
      }
      return pU
    }

    function IX(UU) {
      return PX(UU).some((UU => {
        let {
          item: pU
        } = UU;
        return pU === RX
      }))
    }

    function ZX(UU) {
      return UU.startsWith("Deposit Seed (")
    }

    function xX(UU, pU) {
      const aU = PX(UU);
      return pU ? aU.filter((UU => pU(UU.item))) : aU
    }

    function zX(UU) {
      return UU.reduce(((UU, pU) => UU + pU.weight), 0)
    }

    function BX(UU, pU) {
      const aU = xX(UU, pU),
        EU = zX(aU);
      return aU.map((UU => ({
        find: UU,
        chance: UU.weight / EU
      })))
    }
    const uX = 6e4,
      YX = new Intl.NumberFormat("en-US");

    function NX(UU, pU) {
      const aU = UU >= 10 ? Math.round(UU) : Math.round(10 * UU) / 10;
      return 0 === aU ? "0" : `${pU}${YX.format(aU)}`
    }

    function LX(UU) {
      return UU < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? YX.format(UU) : UU < 1e6 ? `${UU<1e5?Math.floor(UU/100)/10:Math.floor(UU/1e3)}k` : Math.floor(UU / 1e5) / 10 + "M"
    }

    function GX(UU) {
      return UU < 0 ? "\u2212" + -UU : String(UU)
    }

    function SX(UU, pU) {
      const aU = Math.max(1, Math.round(pU));
      if (aU < 60) return UU("buildAFactory2Game:durationSeconds", {
        seconds: String(aU)
      });
      const EU = Math.round(aU / 60);
      if (EU < 60) return UU("buildAFactory2Game:durationMinutes", {
        minutes: String(EU)
      });
      const cU = String(Math.floor(EU / 60));
      return EU % 60 === 0 ? UU("buildAFactory2Game:durationWholeHours", {
        hours: cU
      }) : UU("buildAFactory2Game:durationHours", {
        hours: cU,
        minutes: String(EU % 60)
      })
    }
    var iX = aU(66804),
      jX = aU(1455);

    function eX(UU, pU) {
      return null !== UU && UU > pU + 1
    }

    function QX(UU) {
      const pU = 100 * UU;
      return String(pU <= 0 || pU >= 1 ? Math.round(pU) : Math.max(.1, Math.round(10 * pU) / 10))
    }

    function tX(UU) {
      let {
        item: pU,
        amount: aU
      } = UU;
      return (0, jX.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, jX.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), aU > 1 && (0, jX.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", aU]
        })]
      })
    }

    function JX(UU) {
      let {
        label: pU,
        names: aU
      } = UU;
      const [cU, XU] = (0, EU.useState)(!1), dU = aU.join(" / ");
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: dU,
          "aria-expanded": cU,
          onClick: () => {
            XU(!cU)
          },
          children: pU
        }), cU && (0, jX.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: dU
        })]
      })
    }

    function yX(UU) {
      let {
        tier: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), {
        key: EU,
        params: cU
      } = MU(pU, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), XU = aU(`buildAFactory2Game:${EU}`, cU);
      return (0, jX.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, jX.jsx)(ec.d, {
          name: "lock"
        }), XU]
      })
    }
    const kX = (0, EU.createContext)(null);

    function oX() {
      const {
        t: UU
      } = (0, jc.J)(), pU = (0, EU.useContext)(kX);
      return (0, EU.useEffect)((() => null === pU || void 0 === pU ? void 0 : pU()), [pU]), (0, jX.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: UU("buildAFactory2Game:recipeForQuest"),
        "aria-label": UU("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function gX(UU) {
      let {
        title: pU,
        count: aU,
        children: cU,
        startOpen: XU = !0
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), [HU, sU] = (0, EU.useState)((() => XU && !(0, iX.e)())), [hU, DU] = (0, EU.useState)(0), vU = (0, EU.useCallback)((() => (DU((UU => UU + 1)), () => {
        DU((UU => UU - 1))
      })), []);
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2Recipes", {
          Open: HU
        }),
        children: [(0, jX.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            sU(!HU)
          },
          "aria-expanded": HU,
          children: [dU("buildAFactory2Game:recipesToggle", {
            title: pU,
            count: String(aU)
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: HU ? "\u25be" : "\u25b8"
          })]
        }), HU && (0, jX.jsxs)(kX.Provider, {
          value: vU,
          children: [(0, jX.jsx)("ul", {
            className: "Baf2RecipeList",
            children: cU
          }), hU > 0 && (0, jX.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, jX.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), dU("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const mX = "buildAFactory2Game:",
      wX = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);

    function OX(UU) {
      if (wX.has(UU)) return 1;
      const pU = cU.findIndex((pU => pU.newDeposits.some((pU => {
        let {
          block: aU
        } = pU;
        return aU === UU
      }))));
      return pU < 0 ? 1 : pU + 1
    }
    const Ud = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      pd = {
        "Uranium Grit": XU,
        "Raw Uranium": XU
      };

    function Ed(UU) {
      const pU = cU.findIndex((pU => pU.cost.some((pU => pU.item === UU))));
      return pU > XU ? pU : 1
    }

    function cd(UU) {
      var pU;
      return null !== (pU = pd[UU]) && void 0 !== pU ? pU : Math.max(Dp(UU), Ud[UU] ? Dp(Ud[UU]) : 1, Ed(UU))
    }

    function Xd(UU, pU) {
      return dd(pU) ? cd(pU) : OX(UU)
    }

    function dd(UU) {
      return UU in pd || AU(cd(UU)) > 0
    }

    function Hd(UU, pU) {
      return mp(UU, {
        coupled: !1,
        taught: null,
        atomic: HU() && pU >= 11
      }).recipes
    }

    function sd(UU, pU) {
      var aU;
      if (!(UU in zp)) return [];
      const EU = null !== (aU = Bp[UU]) && void 0 !== aU ? aU : [],
        cU = new Map;
      for (const dU of Hd(UU, pU)) {
        if ((EU.includes(dU) || dd(dU.output) && cd(dU.output) > Dp(UU)) && cd(dU.output) <= pU) {
          var XU;
          const UU = null !== (XU = cU.get(dU.output)) && void 0 !== XU ? XU : [];
          UU.push(dU.input), cU.set(dU.output, UU)
        }
      }
      return Dd([...cU], (UU => {
        let [pU] = UU;
        return -cd(pU)
      })).map((UU => {
        let [pU, aU] = UU;
        return {
          output: pU,
          inputs: aU
        }
      }))
    }

    function hd(UU, pU) {
      const aU = nU(UU, pU, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AU(UU) > 0);
      return "open" === aU || "locked" === aU
    }

    function Dd(UU, pU) {
      return UU.map(((UU, aU) => ({
        value: UU,
        idx: aU,
        tier: pU(UU)
      }))).sort(((UU, pU) => UU.tier - pU.tier || UU.idx - pU.idx)).map((UU => {
        let {
          value: pU
        } = UU;
        return pU
      }))
    }

    function vd(UU, pU, aU) {
      const EU = nU(UU, pU);
      if ("hidden" === EU || "open" === EU) return null;
      if ("teaser" === EU) return {
        tag: {
          translationKey: `${mX}${aU?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${mX}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const cU = MU(UU, {
          tier: aU ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        XU = MU(UU, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${mX}${cU.key}`,
          params: cU.params
        },
        reason: {
          translationKey: `${mX}${XU.key}`,
          params: XU.params
        }
      }
    }

    function Ad(UU, pU) {
      const aU = new Map;
      for (let EU = UU + 1; EU <= cU.length; EU++) {
        const cU = vd(EU, UU, pU);
        if (cU)
          for (const pU of CU(EU).unlocks) aU.set(pU, {
            ...cU,
            stepsAway: EU - UU
          })
      }
      return aU
    }

    function nd(UU) {
      return !ZX(UU)
    }

    function Md(UU) {
      let {
        seconds: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)();
      return (0, jX.jsx)(gX, {
        title: aU("buildAFactory2Game:recipesCuts", {
          seconds: pU
        }),
        count: 1,
        children: (0, jX.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jX.jsx)(tX, {
            item: "Maple Sapling",
            amount: 1
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jX.jsx)(tX, {
            item: "Maple Log",
            amount: 1
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipeName",
            children: aU("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Kd(UU) {
      let {
        fertilised: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)();
      return (0, jX.jsxs)(gX, {
        title: aU("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, jX.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jX.jsx)(tX, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jX.jsx)(tX, {
            item: "Wheat",
            amount: 1
          }), (0, jX.jsx)(tX, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipeName",
            children: aU("buildAFactory2Game:recipeField")
          })]
        }), (0, jX.jsxs)("li", {
          className: Nc()("Baf2Recipe", {
            InUse: pU
          }),
          children: [(0, jX.jsx)(tX, {
            item: "Fertiliser",
            amount: 1
          }), (0, jX.jsx)("span", {
            className: "Baf2RecipeName",
            children: aU("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Vd(UU) {
      let {
        tier: pU,
        seconds: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = fp(pU);
      return (0, jX.jsx)(gX, {
        title: EU("buildAFactory2Game:recipesBringsUp", {
          seconds: aU
        }),
        count: cU.length,
        children: cU.map((UU => {
          let {
            item: pU,
            chance: aU
          } = UU;
          return (0, jX.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jX.jsx)(tX, {
              item: pU,
              amount: 1
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(EU, pU)
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: EU("buildAFactory2Game:recipeChance", {
                percent: QX(aU)
              })
            })]
          }, pU)
        }))
      })
    }

    function bd(UU) {
      let {
        tier: pU,
        seconds: aU,
        noSeeds: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), XU = TX(), dU = BX(pU, EU ? nd : void 0), HU = EU && BX(pU).length > dU.length, sU = IX(pU);
      return (0, jX.jsxs)(gX, {
        title: cU("buildAFactory2Game:recipesRecycles", {
          seconds: aU
        }),
        count: dU.length,
        children: [dU.map((UU => {
          let {
            find: pU,
            chance: aU
          } = UU;
          return (0, jX.jsxs)("li", {
            className: "Baf2Recipe",
            children: [XU.has(pU.item) && (0, jX.jsx)(oX, {}), (0, jX.jsx)(tX, {
              item: pU.item,
              amount: pU.amount
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(cU, pU.item)
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: cU("buildAFactory2Game:recipeChance", {
                percent: QX(aU)
              })
            })]
          }, pU.item)
        })), HU && (0, jX.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jX.jsx)("span", {
            className: "Baf2RecipeName",
            children: cU("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), sU && (0, jX.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jX.jsx)("span", {
            className: "Baf2RecipeName",
            children: cU("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Cd(UU) {
      let {
        tier: pU,
        seconds: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = Object.entries(lX).filter((UU => {
        let [, {
          item: aU
        }] = UU;
        return hd(cd(aU), pU, dd(aU))
      }));
      return (0, jX.jsx)(gX, {
        title: EU("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: aU
        }),
        count: cU.length,
        children: cU.map((UU => {
          let [pU, {
            item: aU,
            amount: cU
          }] = UU;
          return (0, jX.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jX.jsx)(tX, {
              item: pU,
              amount: 1
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jX.jsx)(tX, {
              item: aU,
              amount: cU
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(EU, aU)
            })]
          }, pU)
        }))
      })
    }

    function rd(UU) {
      let {
        tier: pU,
        seconds: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = TX(), XU = Dd(Object.entries(da).filter((UU => {
        let [aU, EU] = UU;
        return hd(Xd(aU, EU), pU, dd(EU))
      })), (UU => {
        let [pU, aU] = UU;
        return Xd(pU, aU)
      }));
      return (0, jX.jsx)(gX, {
        title: EU("buildAFactory2Game:recipesDigs", {
          seconds: aU
        }),
        count: XU.length,
        children: XU.map((UU => {
          let [aU, XU] = UU;
          const dU = Xd(aU, XU),
            HU = dU > pU ? dU : null,
            sU = Ha[aU],
            hU = null === HU && cU.has(XU);
          return (0, jX.jsxs)("li", {
            className: Nc()("Baf2Recipe", {
              Locked: null !== HU,
              Far: eX(HU, pU)
            }),
            children: [hU && (0, jX.jsx)(oX, {}), (0, jX.jsx)(tX, {
              item: aU,
              amount: 1
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jX.jsx)(tX, {
              item: XU,
              amount: 1
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(EU, XU)
            }), void 0 !== sU && (0, jX.jsx)("span", {
              className: "Baf2RecipeMore",
              children: EU("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / sU)
              })
            }), null !== HU && (0, jX.jsx)(yX, {
              tier: HU
            })]
          }, aU)
        }))
      })
    }

    function Td(UU) {
      var pU;
      let {
        def: aU,
        seconds: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)();
      return (0, jX.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jX.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (pU = aU.fuels) && void 0 !== pU ? pU : []).map((UU => (0, jX.jsx)(tX, {
            item: UU,
            amount: 1
          }, UU))), (0, jX.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jX.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jX.jsx)(ec.d, {
              name: "bolt"
            }), cU("buildAFactory2Game:recipePower", {
              power: vp(aU.powerMade),
              seconds: EU
            })]
          })]
        })
      })
    }

    function fd(UU) {
      let {
        def: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)();
      return (0, jX.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jX.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jX.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jX.jsx)(ec.d, {
              name: "bolt"
            }), aU("buildAFactory2Game:recipeMixer", {
              cryo: NX((0, Ap.H)(pU, pU.cryoMade), "")
            })]
          })
        })
      })
    }

    function Wd(UU) {
      let {
        def: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)();
      return (0, jX.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jX.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jX.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jX.jsx)(ec.d, {
              name: "bolt"
            }), aU("buildAFactory2Game:recipeCondenser", {
              power: NX((0, Ap.H)(pU, pU.powerPerOp), ""),
              water: NX((0, Ap.H)(pU, pU.fluidMade), "")
            })]
          })
        })
      })
    }

    function qd(UU) {
      const pU = new Map;
      for (const cU of UU) {
        var aU, EU;
        const UU = [cU.output, cU.outputAmount, cU.inputAmount, null === (aU = cU.bonus) || void 0 === aU ? void 0 : aU.item, null === (EU = cU.bonus) || void 0 === EU ? void 0 : EU.chance].join("|"),
          XU = pU.get(UU);
        XU ? XU.inputs.push(cU.input) : pU.set(UU, {
          inputs: [cU.input],
          inputAmount: cU.inputAmount,
          output: cU.output,
          outputAmount: cU.outputAmount,
          bonus: cU.bonus
        })
      }
      return [...pU.values()]
    }

    function ld(UU) {
      let {
        kind: pU,
        def: aU,
        input: EU,
        tier: cU,
        noSeeds: XU = !1
      } = UU;
      const dU = String(aU.opMs / 1e3);
      return aa(aU) ? (0, jX.jsx)(Md, {
        seconds: dU
      }) : aU.field ? (0, jX.jsx)(Kd, {
        fertilised: null !== EU
      }) : aU.table ? (0, jX.jsx)(Vd, {
        tier: cU,
        seconds: dU
      }) : aU.recycles ? (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)(bd, {
          tier: cU,
          seconds: dU,
          noSeeds: XU
        }), (0, jX.jsx)(Cd, {
          tier: cU,
          seconds: dU
        })]
      }) : pa(aU) ? (0, jX.jsx)(rd, {
        tier: cU,
        seconds: dU
      }) : void 0 !== aU.fluidMade ? (0, jX.jsx)(Wd, {
        def: aU
      }) : void 0 !== aU.cryoMade ? (0, jX.jsx)(fd, {
        def: aU
      }) : void 0 !== aU.powerMade ? (0, jX.jsx)(Td, {
        def: aU,
        seconds: dU
      }) : (0, jX.jsx)(Rd, {
        kind: pU,
        input: EU,
        tier: cU,
        seconds: dU
      })
    }

    function Rd(UU) {
      let {
        kind: pU,
        input: aU,
        tier: EU,
        seconds: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), dU = TX(), HU = Dd(qd(Hd(pU, EU).filter(va)), (UU => cd(UU.output))).filter((UU => hd(cd(UU.output), EU, dd(UU.output))));
      return (0, jX.jsx)(gX, {
        title: XU("buildAFactory2Game:recipesEach", {
          seconds: cU
        }),
        count: HU.length,
        children: HU.map((UU => {
          const pU = null !== aU && UU.inputs.includes(aU),
            cU = UU.inputs.length > 3 ? [pU ? aU : UU.inputs[0]] : UU.inputs,
            HU = cd(UU.output) > EU ? cd(UU.output) : null,
            sU = null === HU && dU.has(UU.output);
          return (0, jX.jsxs)("li", {
            className: Nc()("Baf2Recipe", {
              InUse: pU,
              Locked: null !== HU,
              Far: eX(HU, EU)
            }),
            children: [sU && (0, jX.jsx)(oX, {}), cU.map(((pU, aU) => (0, jX.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [aU > 0 && (0, jX.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, jX.jsx)(tX, {
                item: pU,
                amount: UU.inputAmount
              })]
            }, pU))), cU.length < UU.inputs.length && (0, jX.jsx)(JX, {
              label: XU("buildAFactory2Game:recipeMore", {
                count: String(UU.inputs.length - cU.length)
              }),
              names: UU.inputs.filter((UU => !cU.includes(UU))).map((UU => (0, fX.h)(XU, UU)))
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jX.jsx)(tX, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(XU, UU.output)
            }), UU.bonus && (0, jX.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [XU("buildAFactory2Game:recipeBonus", {
                percent: QX(UU.bonus.chance)
              }), (0, jX.jsx)(tX, {
                item: UU.bonus.item,
                amount: 1
              })]
            }), null !== HU && (0, jX.jsx)(yX, {
              tier: HU
            })]
          }, `${UU.output}|${UU.inputs[0]}`)
        }))
      })
    }

    function Fd(UU) {
      let {
        taught: pU,
        tier: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = TX(), XU = Dd(Object.values(op), (UU => UU.tier)).filter((UU => hd(UU.tier, aU)));
      return (0, jX.jsx)(gX, {
        title: EU("buildAFactory2Game:benchCanMake"),
        count: XU.length,
        startOpen: !1,
        children: XU.map((UU => {
          const XU = UU.tier > aU,
            dU = !XU && cU.has(UU.output);
          return (0, jX.jsxs)("li", {
            className: Nc()("Baf2Recipe", {
              InUse: UU.output === pU,
              Locked: XU,
              Far: eX(XU ? UU.tier : null, aU)
            }),
            children: [dU && (0, jX.jsx)(oX, {}), (0, jX.jsx)(tX, {
              item: UU.output,
              amount: UU.outputAmount
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(EU, UU.output)
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), UU.inputs.map((UU => (0, jX.jsx)(tX, {
              item: UU.item,
              amount: UU.amount
            }, UU.item))), XU && (0, jX.jsx)(yX, {
              tier: UU.tier
            })]
          }, UU.output)
        }))
      })
    }
    var Pd, Id, Zd, xd, zd;
    const Bd = zp.Generator,
      ud = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Yd = 1e3 * (null !== (Pd = Bd.powerMade) && void 0 !== Pd ? Pd : 0) / Bd.opMs,
      Nd = Math.min(...(null !== (Id = Bd.fuels) && void 0 !== Id ? Id : []).map((UU => Xa[UU]))) / 1e3,
      Ld = zp["Volt Engine"],
      Gd = 1e3 * (null !== (Zd = Ld.powerMade) && void 0 !== Zd ? Zd : 0) / Ld.opMs,
      Sd = Xa[null !== (xd = null === (zd = Ld.fuels) || void 0 === zd ? void 0 : zd[0]) && void 0 !== xd ? xd : ""] / 1e3;

    function jd(UU) {
      let {
        item: pU,
        label: aU,
        value: EU,
        note: cU,
        dim: XU
      } = UU;
      return (0, jX.jsxs)("li", {
        className: Nc()("Baf2PowerRow", {
          Dim: XU
        }),
        children: [(0, jX.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, jX.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, jX.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: aU
          }), cU && (0, jX.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: cU
          })]
        }), (0, jX.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: EU
        })]
      })
    }

    function ed(UU, pU, aU, EU) {
      var cU;
      const XU = void 0 === EU ? zp[UU] : Xp(zp[UU], EU),
        dU = pU && XU.couplable ? jp(XU, aU) : XU;
      return 1e3 * (null !== (cU = dU.powerPerOp) && void 0 !== cU ? cU : 0) / dU.opMs
    }

    function Qd(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU;
      let {
        message: hU
      } = UU;
      const {
        t: DU
      } = (0, jc.J)(), vU = (UU, pU) => DU("buildAFactory2Game:powerPerSecond", {
        rate: NX(UU, pU)
      }), [AU, nU] = hU.baf2PowerGenerators, MU = hU.baf2PowerGeneratorFuel, KU = hU.baf2PowerSunPanels, VU = null !== (pU = hU.baf2PowerSunShare) && void 0 !== pU ? pU : 1, bU = hU.baf2PowerVaults, CU = hU.baf2PowerUsers, [rU, TU] = null !== (aU = hU.baf2PowerEngines) && void 0 !== aU ? aU : [0, 0], fU = null !== (EU = hU.baf2PowerEngineCells) && void 0 !== EU ? EU : 0, WU = null !== (cU = hU.baf2PowerPads) && void 0 !== cU ? cU : 0, qU = null !== (XU = hU.baf2PowerCharge) && void 0 !== XU ? XU : 0, [lU, RU] = null !== (dU = hU.baf2PowerReactors) && void 0 !== dU ? dU : [0, 0], [FU, PU] = null !== (HU = hU.baf2PowerBatteries) && void 0 !== HU ? HU : [0, 0];
      let IU = DU("buildAFactory2Game:powerEngineCells", {
        amount: String(fU)
      });
      fU > 0 && TU > 0 && (IU = DU("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(fU),
        time: SX(DU, fU * Sd / TU)
      }));
      let ZU = DU("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(MU)
      });
      MU > 0 && nU > 0 && (ZU = DU("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(MU),
        time: SX(DU, MU * Nd / nU)
      }));
      const xU = AU + rU + KU + lU;
      return (0, jX.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, jX.jsxs)("section", {
          children: [(0, jX.jsxs)("h3", {
            children: [DU("buildAFactory2Game:powerMaking"), (0, jX.jsx)("span", {
              children: vU(hU.baf2PowerMadePerS, "+")
            })]
          }), (0, jX.jsxs)("ul", {
            children: [0 === xU && (0, jX.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: DU("buildAFactory2Game:powerNoMakers")
            }), AU > 0 && (0, jX.jsx)(jd, {
              item: "Generator",
              label: `${(0,fX.h)(DU,"Generator")} \xd7${AU}`,
              note: `${DU("buildAFactory2Game:powerRunning",{amount:String(nU)})} \xb7 ${ZU}`,
              value: vU(nU * Yd, "+"),
              dim: 0 === nU
            }), rU > 0 && (0, jX.jsx)(jd, {
              item: "Volt Engine",
              label: `${(0,fX.h)(DU,"Volt Engine")} \xd7${rU}`,
              note: `${DU("buildAFactory2Game:powerRunning",{amount:String(TU)})} \xb7 ${IU}`,
              value: vU(TU * Gd, "+"),
              dim: 0 === TU
            }), KU > 0 && (0, jX.jsx)(jd, {
              item: "Solar Panel",
              label: `${(0,fX.h)(DU,"Solar Panel")} \xd7${KU}`,
              note: DU(VU < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: vU(4 * KU * VU, "+")
            }), lU > 0 && (0, jX.jsx)(jd, {
              item: "Reactor Frame",
              label: `${DU("buildAFactory2Game:powerReactors")} \xd7${lU}`,
              note: DU("buildAFactory2Game:powerRunning", {
                amount: String(RU)
              }),
              value: vU(null !== (sU = hU.baf2PowerReactorPerS) && void 0 !== sU ? sU : 0, "+"),
              dim: 0 === RU
            })]
          })]
        }), (0, jX.jsxs)("section", {
          children: [(0, jX.jsxs)("h3", {
            children: [DU("buildAFactory2Game:powerStorage"), (0, jX.jsx)("span", {
              children: vp(hU.baf2PowerCap)
            })]
          }), (bU > 0 || FU > 0) && (0, jX.jsxs)("ul", {
            children: [bU > 0 && (0, jX.jsx)(jd, {
              item: "Charge Vault",
              label: `${(0,fX.h)(DU,"Charge Vault")} \xd7${bU}`,
              value: `+${vp(8e3*bU)}`
            }), FU > 0 && (0, jX.jsx)(jd, {
              item: "Battery Cell",
              label: `${DU("buildAFactory2Game:powerBatteries")} \xd7${FU}`,
              value: `+${vp(PU)}`
            })]
          })]
        }), (0, jX.jsxs)("section", {
          children: [(0, jX.jsxs)("h3", {
            children: [DU("buildAFactory2Game:powerUsing"), (0, jX.jsx)("span", {
              children: vU(hU.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, jX.jsxs)("ul", {
            children: [0 === CU.length && 0 === WU && 0 === qU && (0, jX.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: DU("buildAFactory2Game:powerNoUsers")
            }), CU.map((UU => {
              let [pU, aU, EU, cU, XU = 1, dU] = UU, HU = aU ? DU(ud[XU - 1], {
                name: (0, fX.h)(DU, pU)
              }) : (0, fX.h)(DU, pU);
              return void 0 !== dU && (HU = DU("buildAFactory2Game:powerFarmName", {
                name: HU,
                mob: DU(Up(dU))
              })), (0, jX.jsx)(jd, {
                item: pU,
                label: `${HU} \xd7${EU}`,
                note: DU("buildAFactory2Game:powerRunning", {
                  amount: String(cU)
                }),
                value: cU > 0 ? vU(cU * ed(pU, aU, XU, dU), "\u2212") : DU("buildAFactory2Game:powerIdle"),
                dim: 0 === cU
              }, `${pU}|${aU}|${XU}|${dU}`)
            })), WU > 0 && (0, jX.jsx)(jd, {
              item: "Charging Pad",
              label: `${(0,fX.h)(DU,"Charging Pad")} \xd7${WU}`,
              value: DU("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), qU > 0 && (0, jX.jsx)(jd, {
              item: "Homestead Core",
              label: DU("buildAFactory2Game:powerCharge"),
              value: vU(qU, "\u2212")
            }), hU.baf2PowerStarved > 0 && (0, jX.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, jX.jsx)(ec.d, {
                name: "triangle-exclamation"
              }), DU("buildAFactory2Game:powerStarved", {
                amount: String(hU.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var td = aU(7812),
      Jd = aU(2018),
      yd = aU(3955);
    class kd extends yd.b {}

    function od(UU, pU) {
      const aU = () => {
          const aU = UU.get();
          if (!aU || !pU) return aU;
          const [EU, cU, XU] = aU.baf2PowerAt;
          return EU === pU[0] && cU === pU[1] && XU === pU[2] ? aU : null
        },
        [cU, XU] = (0, EU.useState)(aU);
      return (0, EU.useEffect)((() => (XU(aU()), UU.subscribe((() => {
        XU(aU())
      })))), [UU, ...null !== pU && void 0 !== pU ? pU : []]), cU
    }

    function gd(UU) {
      return {
        stored: UU.baf2PowerStored,
        cap: UU.baf2PowerCap,
        madePerS: UU.baf2PowerMadePerS,
        usedPerS: UU.baf2PowerUsedPerS
      }
    }

    function md(UU, pU) {
      let {
        stored: aU,
        cap: EU,
        madePerS: cU,
        usedPerS: XU
      } = pU;
      const dU = cU - XU;
      return aU >= EU ? {
        text: UU("buildAFactory2Game:powerFull"),
        draining: !1
      } : dU > .05 ? {
        text: UU("buildAFactory2Game:powerFullIn", {
          time: SX(UU, (EU - aU) / dU)
        }),
        draining: !1
      } : dU < -.05 ? {
        text: UU("buildAFactory2Game:powerEmptyIn", {
          time: SX(UU, aU / -dU)
        }),
        draining: !0
      } : {
        text: UU("buildAFactory2Game:powerSteady"),
        draining: !1
      }
    }

    function wd(UU) {
      let {
        stored: pU,
        cap: aU
      } = UU;
      return (0, jX.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, jX.jsx)("div", {
          style: {
            width: `${Math.min(100,100*pU/Math.max(1,aU))}%`
          }
        })
      })
    }

    function Od(UU) {
      let {
        figures: pU,
        labelled: aU = !1
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = pU.madePerS - pU.usedPerS, {
        text: XU,
        draining: dU
      } = md(EU, pU);
      return (0, jX.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, jX.jsx)(wd, {
          stored: pU.stored,
          cap: pU.cap
        }), (0, jX.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, jX.jsx)("span", {
            children: EU(aU ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: vp(pU.stored),
              cap: vp(pU.cap)
            })
          }), (0, jX.jsxs)("span", {
            className: Nc()("Baf2PowerNet", {
              Draining: dU
            }),
            children: [EU("buildAFactory2Game:powerPerSecond", {
              rate: NX(Math.abs(cU), cU < 0 ? "\u2212" : "+")
            }), " \xb7 ", XU]
          })]
        })]
      })
    }

    function UH(UU) {
      let {
        stored: pU,
        cap: aU,
        rates: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)();
      return EU ? (0, jX.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jX.jsx)(Od, {
          figures: {
            stored: pU,
            cap: aU,
            madePerS: EU[0],
            usedPerS: EU[1]
          },
          labelled: !0
        })
      }) : (0, jX.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jX.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, jX.jsx)(wd, {
            stored: pU,
            cap: aU
          }), (0, jX.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, jX.jsx)("span", {
              children: cU("buildAFactory2Game:powerStoredLabelled", {
                stored: vp(pU),
                cap: vp(aU)
              })
            })
          })]
        })
      })
    }

    function pH(UU) {
      let {
        store: pU,
        close: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = od(pU);
      return (0, jX.jsx)(td.e, {
        close: aU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2PowerTitle",
                children: EU("buildAFactory2Game:powerTitle")
              }), (0, jX.jsx)("p", {
                children: EU("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, jX.jsx)(Jd.f, {
              onClick: aU
            })]
          }), cU && (0, jX.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, jX.jsx)(Od, {
              figures: gd(cU)
            }), (0, jX.jsx)(Qd, {
              message: cU
            })]
          })]
        })
      })
    }

    function aH(UU) {
      var pU;
      let {
        kind: aU,
        def: cU,
        Md: XU,
        power: dU,
        stored: HU,
        cap: sU
      } = UU;
      const {
        t: hU
      } = (0, jc.J)(), DU = od(dU, XU), [vU, AU] = (0, EU.useState)(!1);
      return (0, jX.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, jX.jsx)(ld, {
          kind: aU,
          def: cU,
          input: null,
          tier: null !== (pU = null === DU || void 0 === DU ? void 0 : DU.baf2PowerTier) && void 0 !== pU ? pU : 1
        }), (0, jX.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: hU("buildAFactory2Game:powerTitle")
        }), DU && (0, jX.jsx)(Od, {
          figures: gd(DU)
        }), !DU && (0, jX.jsx)(UH, {
          stored: HU,
          cap: sU,
          rates: null
        }), DU && (0, jX.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            AU(!vU)
          },
          "aria-expanded": vU,
          children: hU(vU ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), DU && vU && (0, jX.jsx)(Qd, {
          message: DU
        })]
      })
    }
    class EH {
      constructor(UU) {
        this.sendMessageToServer = UU, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(UU, pU) {
        this.sendMessageToServer(UU, pU)
      }
      sendIslandEdit(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = aU, this.send(UU, pU), this.islandEdits.count
      }
      syncIslandEdits(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: aU
        } = this, EU = pU - aU.lastAtMs < gc.c;
        aU.count = EU ? Math.max(aU.count, UU) : UU
      }
    }
    const cH = (0, EU.createContext)(null);

    function XH() {
      const UU = (0, EU.useContext)(cH);
      if (!UU) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return UU
    }

    function dH(UU, pU) {
      return null !== pU && void 0 !== pU ? pU : 1 === UU
    }

    function HH(UU, pU) {
      return UU.every((UU => {
        var aU;
        let [EU, , cU] = UU;
        return !dH(cU, null === (aU = pU.get(EU)) || void 0 === aU ? void 0 : aU.pA)
      }))
    }

    function sH(UU, pU, aU) {
      return null === UU || null === pU || HH(pU, aU) ? 0 : mU[oU[UU]]
    }

    function hH(UU, pU) {
      let aU = null;
      for (const {
          atMs: EU
        }
        of UU.values()) aU = null === aU ? EU : Math.min(aU, EU);
      return null === aU ? null : aU + pU
    }

    function DH(UU, pU, aU) {
      if (0 === UU.size) return UU;
      const EU = new Map(UU);
      for (const [cU, XU] of UU) {
        const UU = pU.find((UU => {
          let [pU] = UU;
          return pU === cU
        }));
        (!UU || XU.pA === (1 === UU[2]) || XU.atMs < aU) && EU.delete(cU)
      }
      return EU
    }

    function vH(UU) {
      var pU;
      let {
        Md: aU,
        input: cU,
        drops: XU,
        seconds: dU
      } = UU;
      const {
        t: HU
      } = (0, jc.J)(), sU = XH(), [hU, DU] = (0, EU.useState)(new Map);
      (0, EU.useEffect)((() => {
        XU && DU((UU => DH(UU, XU, Date.now() - gc.c)))
      }), [XU]), (0, EU.useEffect)((() => {
        const UU = hH(hU, gc.c);
        if (null === UU || !XU) return;
        const pU = setTimeout((() => {
          DU((UU => DH(UU, XU, Date.now() - gc.c)))
        }), Math.max(0, UU - Date.now()) + 1);
        return () => {
          clearTimeout(pU)
        }
      }), [hU, XU]);
      const vU = pp(cU),
        AU = null !== vU && null !== XU && HH(XU, hU),
        nU = sH(vU, XU, hU);
      return (0, jX.jsxs)(gX, {
        title: HU("buildAFactory2Game:farmDropsTitle", {
          seconds: dU
        }),
        count: null !== (pU = null === XU || void 0 === XU ? void 0 : XU.length) && void 0 !== pU ? pU : 0,
        children: [nU > 0 && (0, jX.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: HU("buildAFactory2Game:farmDropsPower", {
            power: String(nU)
          })
        }), (null === vU || !XU) && (0, jX.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: HU("buildAFactory2Game:farmDropsEmpty")
        }), AU && (0, jX.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: HU("buildAFactory2Game:farmDropsAllVoided")
        }), null !== vU && (null === XU || void 0 === XU ? void 0 : XU.map((UU => {
          var pU;
          let [EU, cU, XU] = UU;
          const dU = cU < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            vU = dH(XU, null === (pU = hU.get(EU)) || void 0 === pU ? void 0 : pU.pA);
          return (0, jX.jsxs)("li", {
            className: Nc()("Baf2Recipe Baf2FarmDrop", {
              Voided: !vU
            }),
            children: [(0, jX.jsx)(tX, {
              item: EU,
              amount: 1
            }), (0, jX.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, fX.h)(HU, EU)
            }), (0, jX.jsx)("span", {
              className: "Baf2FarmRate",
              children: HU(dU, {
                amount: String(cU)
              })
            }), (0, jX.jsx)("button", {
              type: "button",
              className: Nc()("Baf2FarmToggle SmallTextBold", {
                Kept: vU
              }),
              "aria-pressed": vU,
              onClick: () => {
                DU(new Map(hU).set(EU, {
                  pA: !vU,
                  atMs: Date.now()
                })), sU.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [aU[0], aU[1], aU[2]],
                  baf2FarmVoidItem: EU
                })
              },
              children: HU(vU ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, EU)
        })))]
      })
    }
    var AH;
    const nH = String(null !== (AH = zp.Synthesizer.waterPerOp) && void 0 !== AH ? AH : 0);

    function MH(UU) {
      let {
        Md: pU,
        taught: aU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), XU = XH(), [dU, HU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        null !== dU && aU === dU && HU(null)
      }), [dU, aU]);
      const sU = null !== dU && void 0 !== dU ? dU : aU;
      let hU = cU("buildAFactory2Game:synthPick");
      return null !== sU && (hU = cU("buildAFactory2Game:synthGrows", {
        name: (0, fX.h)(cU, sU),
        input: (0, fX.h)(cU, Wp),
        water: nH
      })), (0, jX.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, jX.jsx)("div", {
          className: Nc()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === sU
          }),
          children: hU
        }), (0, jX.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: qp.map(((UU, aU) => {
            const EU = (0, fX.h)(cU, UU),
              dU = UU === sU;
            return (0, jX.jsx)("li", {
              children: (0, jX.jsx)("button", {
                type: "button",
                className: Nc()("Baf2SynthTile", {
                  Selected: dU
                }),
                title: EU,
                "aria-label": EU,
                "aria-pressed": dU,
                onClick: () => {
                  dU || (HU(UU), XU.send("baf2Synth", {
                    baf2SynthAt: [pU[0], pU[1], pU[2]],
                    baf2SynthChoice: aU
                  }))
                },
                children: (0, jX.jsx)(Qc.d, {
                  itemName: UU,
                  amount: 0
                })
              })
            }, UU)
          }))
        })]
      })
    }
    const KH = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function VH(UU) {
      let {
        kind: pU,
        tier: aU,
        coupled: EU,
        level: cU,
        slot: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = Dp(Yp);
      if (!EU && null !== aU && aU < HU) return (0, jX.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, jX.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, jX.jsx)(ec.d, {
            name: "lock"
          })
        }), (0, jX.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: dU("buildAFactory2Game:upgradeLocked")
        }), (0, jX.jsx)("span", {
          className: "Baf2TierTag",
          children: dU("buildAFactory2Game:tierTag", {
            tier: String(HU)
          })
        })]
      });
      const sU = bH(pU, aU),
        hU = dU(EU ? KH[cU - 1] : sU.emptyKey),
        DU = null !== aU ? rH(pU, aU, EU, cU) : null;
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2UpgradeSocket", {
          Fitted: EU
        }),
        children: [(0, jX.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [EU && XU, !EU && (0, jX.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, jX.jsx)(Qc.d, {
              itemName: sU.item,
              amount: 0
            })
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, jX.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: dU("buildAFactory2Game:upgradeTitle")
          }), (0, jX.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: hU
          }), EU && cU >= 2 && "Crusher" === pU && (0, jX.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: dU("buildAFactory2Game:couplerCrusherHint")
          }), DU && null !== aU && aU < DU.tier && (0, jX.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, jX.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, jX.jsx)(ec.d, {
                name: "lock"
              })
            }), dU(DU.lockedKey), (0, jX.jsx)("span", {
              className: "Baf2TierTag",
              children: dU("buildAFactory2Game:tierTag", {
                tier: String(DU.tier)
              })
            })]
          }), DU && null !== aU && aU >= DU.tier && (0, jX.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: dU(DU.nextKey)
          })]
        })]
      })
    }

    function bH(UU, pU) {
      if (HU() && "Crusher" !== UU && null !== pU) {
        if (CH(Lp, pU)) return {
          item: Lp,
          emptyKey: "buildAFactory2Game:upgradeEmptyNova"
        };
        if (CH(Np, pU)) return {
          item: Np,
          emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
        }
      }
      return {
        item: Yp,
        emptyKey: "buildAFactory2Game:upgradeEmpty"
      }
    }

    function CH(UU, pU) {
      const aU = Dp(UU);
      return aU > 1 && pU >= aU
    }

    function rH(UU, pU, aU, EU) {
      if (!HU() || !aU || "Crusher" === UU || pU < 10) return null;
      const cU = Dp(Lp);
      if (EU < 3 && cU > 1 && (2 === EU || pU >= cU)) return {
        tier: cU,
        lockedKey: "buildAFactory2Game:upgradeNovaLocked",
        nextKey: "buildAFactory2Game:upgradeNovaNext"
      };
      const XU = Dp(Np);
      return 1 === EU && XU > 1 ? {
        tier: XU,
        lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
        nextKey: "buildAFactory2Game:upgradeAdvancedNext"
      } : null
    }
    var TH = aU(10602);
    const fH = (0, Ap.H)(zp.Condenser, zp.Condenser.fluidMade),
      WH = .05;

    function qH(UU, pU) {
      const aU = pU - UU;
      return aU <= WH ? null : Math.ceil(aU / fH)
    }
    class lH extends yd.b {}

    function RH(UU) {
      return NX(UU, "")
    }

    function FH(UU, pU, aU) {
      return UU(pU ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: aU
      })
    }

    function PH(UU, pU, aU, EU) {
      return aU <= WH && EU <= WH ? null : EU <= WH || aU <= WH ? FH(UU, pU, EU <= WH ? NX(aU, "+") : NX(EU, "\u2212")) : UU(pU ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: RH(aU),
        used: RH(EU)
      })
    }

    function IH(UU, pU, aU, EU) {
      return aU <= 0 ? UU("buildAFactory2Game:waterNoStorage") : pU >= aU ? UU("buildAFactory2Game:powerFull") : EU > WH ? UU("buildAFactory2Game:powerFullIn", {
        time: SX(UU, (aU - pU) / EU)
      }) : EU < -.05 ? pU <= 0 ? UU("buildAFactory2Game:waterEmpty") : UU("buildAFactory2Game:powerEmptyIn", {
        time: SX(UU, pU / -EU)
      }) : UU("buildAFactory2Game:powerSteady")
    }

    function ZH(UU, pU) {
      return Math.min(100, 100 * UU / Math.max(1, pU))
    }

    function xH(UU) {
      let {
        stored: pU,
        cap: aU,
        netPerS: EU,
        rates: cU,
        cryo: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = IH(dU, pU, aU, EU), sU = aU > 0 && pU < aU && Math.abs(EU) <= WH, hU = dU(XU ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), DU = null !== cU ? `${cU} \xb7 ${HU}` : sU ? hU : `${hU} \xb7 ${HU}`;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, jX.jsx)("div", {
            style: {
              width: `${ZH(pU,aU)}%`
            }
          })
        }), (0, jX.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, jX.jsx)("span", {
            children: aU > 0 && dU("buildAFactory2Game:powerStored", {
              stored: (0, Ap.Q)(pU),
              cap: (0, Ap.Q)(aU)
            })
          }), (0, jX.jsx)("span", {
            className: Nc()("Baf2WaterNet", {
              Draining: EU < -.05
            }),
            children: DU
          })]
        })]
      })
    }

    function zH(UU) {
      let {
        water: pU,
        at: aU,
        side: EU = null
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), XU = XH(), [dU, HU, sU] = pU;
      return (0, jX.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, jX.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: cU(null === EU ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${EU}`)
          }), (0, jX.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              XU.send(Ap.D, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [aU[0], aU[1], aU[2]],
                baf2WaterOpenCryo: "cryoOut" === EU
              })
            },
            children: cU("buildAFactory2Game:waterDetails")
          })]
        }), (0, jX.jsx)(xH, {
          stored: dU,
          cap: HU,
          netPerS: sU,
          rates: FH(cU, "cryoOut" === EU, NX(Math.abs(sU), sU < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === EU
        })]
      })
    }

    function BH(UU, pU) {
      var aU, EU, cU;
      const XU = !0 === pU.baf2WaterCryo,
        dU = null !== (aU = null === (EU = pU.baf2WaterMakers.find((UU => UU[0] === (XU ? Ap.b : "Condenser")))) || void 0 === EU ? void 0 : EU[1]) && void 0 !== aU ? aU : 0,
        HU = [],
        sU = (pU, aU, EU) => {
          pU > 0 && HU.push(UU(1 === pU ? aU : EU, {
            count: String(pU)
          }))
        };
      return XU ? sU(dU, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : sU(dU, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), sU(null !== (cU = pU.baf2WaterPipes) && void 0 !== cU ? cU : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), sU(pU.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), HU.join(" \xb7 ")
    }

    function uH(UU, pU) {
      const aU = zp[Ap.b];
      switch (pU.baf2WaterThis) {
        case "pipe":
          return {
            text: UU("buildAFactory2Game:cryoThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
          };
        case "mixerNoInput":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
          };
        case "mixerBadInput":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
          };
        case "mixerNoWater":
          return {
            text: UU("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
          };
        case "condenser": {
          var EU;
          const [cU, XU] = null !== (EU = pU.baf2WaterThisRates) && void 0 !== EU ? EU : [(0, Ap.H)(aU, aU.cryoMade), (0, Ap.H)(aU, aU.powerPerOp)];
          return !0 === pU.baf2WaterDriven ? {
            text: UU("buildAFactory2Game:cryoThisMixerDriven", {
              rate: RH(cU)
            }),
            bad: !1
          } : {
            text: UU("buildAFactory2Game:cryoThisMixer", {
              rate: RH(cU),
              power: RH(XU)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: UU("buildAFactory2Game:cryoThisUser"), bad: !1
          }
      }
    }

    function YH(UU, pU) {
      if (!0 === pU.baf2WaterCryo) return uH(UU, pU);
      const aU = !0 === pU.baf2WaterDriven,
        EU = zp.Condenser;
      switch (pU.baf2WaterThis) {
        case "pipe":
          return {
            text: UU("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: UU("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: UU("buildAFactory2Game:waterThisTank", {
              tank: (0, Ap.Q)(Ap.u),
              cap: (0, Ap.Q)(pU.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var cU;
          const [XU, dU] = null !== (cU = pU.baf2WaterThisRates) && void 0 !== cU ? cU : [fH, (0, Ap.H)(EU, EU.powerPerOp)];
          return aU ? {
            text: UU("buildAFactory2Game:waterThisCondenserDriven", {
              rate: RH(XU)
            }),
            bad: !1
          } : {
            text: UU("buildAFactory2Game:waterThisCondenser", {
              rate: RH(XU),
              power: RH(dU)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: UU("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function NH(UU, pU) {
      const aU = pU.baf2WaterMakers.some((UU => !0 === UU[5]));
      if (!0 === pU.baf2WaterCryo) {
        const EU = pU.baf2WaterUsedPerS - pU.baf2WaterMadePerS,
          cU = aU || EU <= WH ? 0 : (0, Ap.E)(EU);
        return 0 === cU ? null : cU > 1 ? UU("buildAFactory2Game:cryoNextMixers", {
          mixers: String(cU)
        }) : UU("buildAFactory2Game:cryoNextOne")
      }
      const EU = aU ? null : qH(pU.baf2WaterMadePerS, pU.baf2WaterUsedPerS);
      return null === EU ? null : EU > 1 ? UU("buildAFactory2Game:waterNextCondensers", {
        condensers: String(EU)
      }) : UU("buildAFactory2Game:waterNextOne")
    }

    function LH(UU) {
      let {
        item: pU,
        label: aU,
        note: EU,
        value: cU,
        dim: XU,
        bad: dU
      } = UU;
      return (0, jX.jsxs)("li", {
        className: Nc()("Baf2WaterRow", {
          Dim: XU,
          Bad: dU
        }),
        children: [(0, jX.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, jX.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, jX.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: aU
          }), EU && (0, jX.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: EU
          })]
        }), (0, jX.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: cU
        })]
      })
    }

    function GH(UU) {
      return TH.i[UU] ? UU : "Reactor Port"
    }

    function SH(UU) {
      let {
        message: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), EU = !0 === pU.baf2WaterCryo, cU = (UU, pU) => FH(aU, EU, NX(UU, pU));
      return (0, jX.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, jX.jsxs)("section", {
          children: [(0, jX.jsxs)("h3", {
            children: [aU("buildAFactory2Game:waterMakes"), (0, jX.jsx)("span", {
              children: cU(pU.baf2WaterMadePerS, "+")
            })]
          }), (0, jX.jsxs)("ul", {
            children: [0 === pU.baf2WaterMakers.length && (0, jX.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: aU(EU ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), pU.baf2WaterMakers.map((UU => {
              let [pU, EU, XU, dU, HU, sU] = UU;
              const hU = aU("buildAFactory2Game:powerRunning", {
                amount: String(XU)
              });
              let DU = HU > 0 ? aU("buildAFactory2Game:waterMakerPower", {
                running: hU,
                power: RH(HU)
              }) : hU;
              return sU && (DU = aU(0 === XU && dU <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, jX.jsx)(LH, {
                item: pU,
                label: `${(0,fX.h)(aU,pU)} \xd7${EU}`,
                note: DU,
                value: XU > 0 || sU && dU > 0 ? cU(dU, "+") : aU("buildAFactory2Game:powerIdle"),
                dim: 0 === XU && !sU,
                bad: sU
              }, pU)
            }))]
          })]
        }), (0, jX.jsxs)("section", {
          children: [(0, jX.jsxs)("h3", {
            children: [aU("buildAFactory2Game:waterUses"), (0, jX.jsx)("span", {
              children: cU(pU.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, jX.jsxs)("ul", {
            children: [0 === pU.baf2WaterUsers.length && (0, jX.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: aU(EU ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), pU.baf2WaterUsers.map((UU => {
              let [pU, EU, XU, dU] = UU;
              const HU = TH.i[pU] ? (0, fX.h)(aU, pU) : pU;
              return (0, jX.jsx)(LH, {
                item: GH(pU),
                label: EU > 1 ? `${HU} \xd7${EU}` : HU,
                note: dU ? aU("buildAFactory2Game:waterPortFirst") : void 0,
                value: XU > 0 ? cU(XU, "\u2212") : aU("buildAFactory2Game:powerIdle"),
                dim: 0 === XU
              }, pU)
            }))]
          })]
        })]
      })
    }

    function iH(UU) {
      var pU, aU, EU, cU, XU;
      let {
        store: dU,
        close: HU
      } = UU;
      const {
        t: sU
      } = (0, jc.J)(), hU = (0, yd.d)(dU), DU = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterStored) && void 0 !== pU ? pU : 0, vU = null !== (aU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterCap) && void 0 !== aU ? aU : 0, AU = null !== (EU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterMadePerS) && void 0 !== EU ? EU : 0, nU = null !== (cU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterUsedPerS) && void 0 !== cU ? cU : 0, MU = null !== (XU = null === hU || void 0 === hU ? void 0 : hU.baf2WaterNetPerS) && void 0 !== XU ? XU : AU - nU, KU = hU && YH(sU, hU), VU = hU && NH(sU, hU), bU = !0 === (null === hU || void 0 === hU ? void 0 : hU.baf2WaterCryo);
      return (0, jX.jsx)(td.e, {
        close: HU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== hU && vU <= 0 ? (0, jX.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, jX.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, jX.jsx)(Qc.d, {
                  itemName: bU ? Ka.h : Ap.m,
                  amount: 0
                })
              }), (0, jX.jsxs)("div", {
                children: [(0, jX.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: sU(bU ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), hU && (0, jX.jsx)("p", {
                  children: BH(sU, hU)
                })]
              })]
            }), (0, jX.jsx)(Jd.f, {
              onClick: HU
            })]
          }), hU && KU && (0, jX.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, jX.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, jX.jsx)(xH, {
                stored: DU,
                cap: vU,
                netPerS: MU,
                cryo: bU,
                rates: PH(sU, bU, AU, nU)
              })
            }), (0, jX.jsx)("div", {
              className: Nc()("Baf2WaterThis", {
                Bad: KU.bad
              }),
              children: KU.text
            }), hU.baf2WaterDriven && (0, jX.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, jX.jsx)(ec.d, {
                name: "bolt"
              }), sU(bU ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), VU && (0, jX.jsx)("p", {
              className: "Baf2WaterNext",
              children: VU
            }), (0, jX.jsx)(SH, {
              message: hU
            })]
          })]
        })
      })
    }

    function jH(UU) {
      let {
        requests: pU,
        children: aU
      } = UU;
      return (0, jX.jsx)(cH.Provider, {
        value: pU,
        children: (0, jX.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: UU => {
            UU.repeat && "Enter" === UU.key && (UU.preventDefault(), UU.stopPropagation())
          },
          children: aU
        })
      })
    }
    class eH {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(UU, pU) {
        const aU = this.get(UU);
        aU && null === pU.opLeftMs && null === pU.fuelLeftMs && pU.status === aU.status ? pU = {
          ...pU,
          opLeftMs: aU.opLeftMs,
          fuelLeftMs: aU.fuelLeftMs,
          burning: aU.burning
        } : this.updates++, this.pos = UU, this.view = pU;
        for (const EU of this.listeners) EU()
      }
      get(UU) {
        return null !== this.pos && this.pos[0] === UU[0] && this.pos[1] === UU[1] && this.pos[2] === UU[2] ? this.view : null
      }
      forget(UU) {
        null !== this.get(UU) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function QH(UU, pU, aU, EU) {
      return "noFuel" === pU && EU && !ca(zp[UU]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === pU && !0 === (null === aU || void 0 === aU ? void 0 : aU.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === pU && !0 === (null === aU || void 0 === aU ? void 0 : aU.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === pU && !0 === (null === aU || void 0 === aU ? void 0 : aU.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === pU && !0 === (null === aU || void 0 === aU ? void 0 : aU.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : tH(pU, aU) ? "buildAFactory2Game:machineStatus_noInputShort" : JH(UU, pU)
    }

    function tH(UU, pU) {
      return "noInput" === UU && null !== pU && void 0 !== pU && pU.input && pU.inputShort ? {
        input: pU.input,
        short: pU.inputShort
      } : null
    }

    function JH(UU, pU) {
      const aU = zp[UU];
      return "noFuel" === pU && void 0 !== aU.fuels ? ca(aU) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal" : !aU.mobFarm || "noInput" !== pU && "badInput" !== pU ? "outputFull" !== pU || void 0 === aU.table && !aU.recycles ? "notTaught" === pU && yp(aU) ? "buildAFactory2Game:machineStatus_notTaughtSynth" : void 0 === aU.cryoMade || "noInput" !== pU && "noOutlet" !== pU && "fluidFull" !== pU ? `buildAFactory2Game:machineStatus_${pU}` : `buildAFactory2Game:machineStatus_${pU}Mixer` : "buildAFactory2Game:machineStatus_outputFullSkyTap" : `buildAFactory2Game:machineStatus_${pU}MobFarm`
    }

    function yH(UU) {
      return Lc(UU) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== UU.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function kH(UU) {
      const pU = (0, yU.Ed)(UU);
      return `Baf2Pane Baf2Pane${pU.charAt(0).toUpperCase()}${pU.slice(1)}`
    }

    function oH(UU, pU) {
      const [aU, cU] = (0, EU.useState)((() => UU.get(pU)));
      return (0, EU.useEffect)((() => {
        cU(UU.get(pU));
        const aU = UU.subscribe((() => {
          cU(UU.get(pU))
        }));
        return () => {
          aU(), UU.forget(pU)
        }
      }), [UU, ...pU]), aU
    }

    function gH(UU, pU, aU, EU) {
      const cU = zp[UU],
        XU = pU && cU.couplable ? jp(cU, aU) : cU,
        dU = null !== EU && pa(XU) ? sa(XU, ha(EU)) : XU.opMs;
      return dU === XU.opMs ? XU : {
        ...XU,
        opMs: dU
      }
    }

    function mH(UU) {
      let {
        running: pU,
        opMs: aU,
        opLeftMs: EU,
        updateCount: cU
      } = UU;
      return (0, jX.jsx)("div", {
        className: Nc()("Baf2MachineProgress", {
          Running: pU
        }),
        children: (0, jX.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: aU / 1e3 + "s",
            animationDelay: null === EU ? void 0 : (EU - aU) / 1e3 + "s"
          }
        }, cU)
      })
    }

    function wH(UU) {
      let {
        running: pU,
        leftMs: aU,
        periodMs: EU,
        updateCount: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), dU = Math.min(Math.max(null !== aU && void 0 !== aU ? aU : 0, 0), EU), HU = pU && dU > 0, sU = XU("buildAFactory2Game:machineBarFuel");
      return (0, jX.jsx)("div", {
        className: Nc()("Baf2FuelBurn", {
          Draining: HU
        }),
        role: "img",
        title: sU,
        "aria-label": sU,
        children: (0, jX.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: HU ? {
            animationDuration: EU / 1e3 + "s",
            animationDelay: (dU - EU) / 1e3 + "s"
          } : {
            transform: `scaleY(${dU/EU})`
          }
        }, cU)
      })
    }

    function OH(UU, pU, aU) {
      var EU;
      const cU = null === pU ? void 0 : Xa[pU];
      return Math.max(null !== (EU = null !== cU && void 0 !== cU ? cU : aU) && void 0 !== EU ? EU : 0, UU.opMs)
    }

    function Us(UU, pU, aU) {
      let [EU, cU] = aU;
      const XU = 1 !== EU ? ic(pU) : null;
      return {
        amount: EU,
        have: cU,
        item: UU(XU || (0, fX.d)(pU))
      }
    }

    function ps(UU) {
      return pa(UU) ? "buildAFactory2Game:machineBarMining" : aa(UU) ? "buildAFactory2Game:machineBarCutting" : void 0 !== UU.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function as(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU, MU, KU, VU, bU, CU, rU;
      let {
        kind: TU,
        Md: fU,
        store: WU,
        power: qU,
        renderSlot: lU
      } = UU;
      const {
        t: RU
      } = (0, jc.J)(), FU = oH(WU, fU), PU = zp[TU], IU = null !== (pU = null === FU || void 0 === FU ? void 0 : FU.coupled) && void 0 !== pU && pU, ZU = null !== (aU = null === FU || void 0 === FU ? void 0 : FU.couplerLevel) && void 0 !== aU ? aU : 1, xU = gH(TU, IU, ZU, null !== (EU = null === FU || void 0 === FU || null === (cU = FU.dug) || void 0 === cU ? void 0 : cU.item) && void 0 !== EU ? EU : null), zU = null !== (XU = null === FU || void 0 === FU ? void 0 : FU.status) && void 0 !== XU ? XU : null, BU = null !== (dU = null === FU || void 0 === FU ? void 0 : FU.power) && void 0 !== dU ? dU : null, uU = null !== (HU = null === FU || void 0 === FU ? void 0 : FU.opLeftMs) && void 0 !== HU ? HU : null, YU = null !== (sU = null === FU || void 0 === FU ? void 0 : FU.dug) && void 0 !== sU ? sU : null, NU = null !== YU && pa(PU) ? Ha[null !== (hU = ha(YU.item)) && void 0 !== hU ? hU : ""] : void 0, LU = void 0 === NU ? null : 6e4 / NU, GU = null !== (DU = null === FU || void 0 === FU ? void 0 : FU.powerCap) && void 0 !== DU ? DU : 4e3, SU = null !== (vU = null === FU || void 0 === FU ? void 0 : FU.tier) && void 0 !== vU ? vU : null, iU = void 0 !== xU.powerMade, jU = null !== PU.fuelSlot ? lU(PU.fuelSlot) : null, eU = ip(PU), QU = !IU && !0 === (null === FU || void 0 === FU ? void 0 : FU.fuelFed), tU = !IU && !0 === (null === FU || void 0 === FU ? void 0 : FU.fuelFeeds), JU = null !== PU.fuelSlot && !IU, yU = null !== (AU = null === FU || void 0 === FU ? void 0 : FU.fuelLeftMs) && void 0 !== AU ? AU : null, kU = OH(xU, null !== (nU = null === FU || void 0 === FU ? void 0 : FU.burning) && void 0 !== nU ? nU : null, yU), oU = null !== (MU = null === FU || void 0 === FU ? void 0 : FU.fuelKeep) && void 0 !== MU ? MU : null, gU = null === zU ? null : QH(TU, zU, FU, QU), mU = null === zU ? null : tH(zU, FU);
      return (0, jX.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jX.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: RU((0, fX.d)(TU))
          }), YU && (0, jX.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [RU("Tree Cutter" === TU ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, jX.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jX.jsx)(Qc.d, {
                itemName: YU.item,
                amount: 0
              })
            }), (0, jX.jsx)(tc.c, {
              text: YU.name
            })]
          }), null !== LU && (0, jX.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: RU("buildAFactory2Game:machineDigsFixed", {
              perMin: String(LU)
            })
          }), (null === FU || void 0 === FU ? void 0 : FU.field) && (0, jX.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, jX.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jX.jsx)(Qc.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), RU("buildAFactory2Game:machineField", {
              planted: String(FU.field[0]),
              ripe: String(FU.field[1])
            })]
          }), (0, jX.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jX.jsxs)("div", {
              className: Nc()("Baf2MachineColumn", {
                Baf2Burns: JU
              }),
              children: [null !== xU.inputSlot && (0, jX.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, jX.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: RU(yH(xU))
                }), lU(xU.inputSlot)]
              }), null !== PU.fuelSlot && !IU && (0, jX.jsxs)("div", {
                className: Nc()("Baf2MachineSlot", {
                  Baf2FuelFed: QU
                }),
                children: [(0, jX.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [QU && (0, jX.jsx)(ec.d, {
                    name: "fire"
                  }), RU("buildAFactory2Game:machineFuel")]
                }), (0, jX.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, jX.jsx)(wH, {
                    running: "running" === zU,
                    leftMs: yU,
                    periodMs: kU,
                    updateCount: WU.updateCount
                  }), jU]
                })]
              }), null !== PU.fuelSlot && IU && (0, jX.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, jX.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: RU("buildAFactory2Game:machineFuel")
                }), (0, jX.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: RU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": RU("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, jX.jsx)(ec.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, jX.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, jX.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: RU(ps(xU))
              }), (0, jX.jsx)(mH, {
                running: "running" === zU,
                opMs: xU.opMs,
                opLeftMs: uU,
                updateCount: WU.updateCount
              })]
            }), xU.outputSlots.length > 0 && (0, jX.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jX.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: RU("buildAFactory2Game:machineOutput")
              }), (0, jX.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: xU.outputSlots.map((UU => (0, jX.jsx)("div", {
                  children: lU(UU)
                }, UU)))
              })]
            }), null !== BU && iU && (0, jX.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, jX.jsx)("div", {
                style: {
                  height: 100 * BU / GU + "%"
                }
              })
            })]
          }), JU && null !== oU && (0, jX.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jX.jsx)(ec.d, {
              name: "arrows-rotate"
            }), RU(aa(xU) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(oU)
            })]
          }), (QU || tU) && (0, jX.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jX.jsx)(ec.d, {
              name: "fire"
            }), RU(QU ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), PU.couplable && (0, jX.jsx)(VH, {
            kind: TU,
            tier: SU,
            coupled: IU,
            level: ZU,
            slot: eU === PU.fuelSlot ? jU : null !== eU ? lU(eU) : null
          }), null !== BU && !iU && !0 === (null === FU || void 0 === FU ? void 0 : FU.reactorPowered) && (0, jX.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: RU("buildAFactory2Game:machineReactorPowered")
          }), null !== BU && !iU && !0 !== (null === FU || void 0 === FU ? void 0 : FU.reactorPowered) && (0, jX.jsx)(UH, {
            stored: BU,
            cap: GU,
            rates: null !== (KU = null === FU || void 0 === FU ? void 0 : FU.powerRates) && void 0 !== KU ? KU : null
          }), (null === FU || void 0 === FU ? void 0 : FU.water) && (0, jX.jsx)(zH, {
            water: FU.water,
            at: fU,
            side: FU.cryo ? "waterIn" : null
          }), (null === FU || void 0 === FU ? void 0 : FU.cryo) && (0, jX.jsx)(zH, {
            water: FU.cryo,
            at: fU,
            side: "cryoOut"
          }), null !== FU && void 0 !== FU && FU.inertCoupler ? (0, jX.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: RU("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, fX.h)(RU, FU.inertCoupler)
            })
          }) : null !== gU && (0, jX.jsx)("div", {
            className: Nc()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== zU
            }),
            children: RU(gU, mU ? Us(RU, mU.input, mU.short) : void 0)
          })]
        }), (0, jX.jsxs)("div", {
          className: Nc()("Baf2MachineSide", {
            Baf2SynthSide: yp(PU)
          }),
          children: [yp(PU) && (0, jX.jsx)(MH, {
            Md: fU,
            taught: null !== (VU = null === FU || void 0 === FU ? void 0 : FU.taught) && void 0 !== VU ? VU : null
          }, fU.join(",")), iU && (0, jX.jsx)(aH, {
            kind: TU,
            def: xU,
            Md: fU,
            power: qU,
            stored: null !== BU && void 0 !== BU ? BU : 0,
            cap: GU
          }), ap(PU) && (0, jX.jsx)(vH, {
            Md: fU,
            input: null !== (bU = null === FU || void 0 === FU ? void 0 : FU.input) && void 0 !== bU ? bU : null,
            drops: null !== (CU = null === FU || void 0 === FU ? void 0 : FU.farm) && void 0 !== CU ? CU : null,
            seconds: String(xU.opMs / 1e3)
          }), !iU && !ap(PU) && !yp(PU) && (0, jX.jsx)(ld, {
            kind: TU,
            def: xU,
            input: null !== (rU = null === FU || void 0 === FU ? void 0 : FU.input) && void 0 !== rU ? rU : null,
            tier: null !== SU && void 0 !== SU ? SU : 1,
            noSeeds: !0 === (null === FU || void 0 === FU ? void 0 : FU.noSeeds)
          })]
        })]
      })
    }

    function Es(UU, pU, aU, EU) {
      var cU;
      const XU = zp[UU],
        dU = [XU.inputSlot, XU.fuelSlot, ...null !== (cU = XU.inputSlots) && void 0 !== cU ? cU : []].filter((UU => null !== UU));
      return {
        render: cU => {
          let {
            Md: XU,
            renderSlot: dU
          } = cU;
          return (0, jX.jsx)(jH, {
            requests: EU,
            children: (0, jX.jsx)(as, {
              kind: UU,
              Md: XU,
              store: pU,
              power: aU,
              renderSlot: dU
            })
          })
        },
        quickMoveRange: dU.length > 0 ? [Math.min(...dU), Math.max(...dU) + 1] : [0, 0],
        className: kH(UU)
      }
    }
    const cs = "Assembler";

    function Xs(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU, hU;
      let {
        Md: DU,
        store: vU,
        renderSlot: AU
      } = UU;
      const {
        t: nU
      } = (0, jc.J)(), MU = oH(vU, DU), KU = null !== (pU = null === MU || void 0 === MU ? void 0 : MU.tier) && void 0 !== pU ? pU : 1, VU = null !== (aU = null === MU || void 0 === MU ? void 0 : MU.taught) && void 0 !== aU ? aU : null, bU = mp(cs, {
        coupled: !1,
        taught: VU
      }), CU = null !== (EU = bU.bench) && void 0 !== EU ? EU : null, rU = null !== (cU = null === MU || void 0 === MU ? void 0 : MU.status) && void 0 !== cU ? cU : null, TU = null !== (XU = null === MU || void 0 === MU ? void 0 : MU.power) && void 0 !== XU ? XU : null, fU = null !== (dU = null === MU || void 0 === MU ? void 0 : MU.powerCap) && void 0 !== dU ? dU : 4e3;
      return (0, jX.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jX.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: nU((0, fX.d)(cs))
          }), CU && (0, jX.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [nU("buildAFactory2Game:benchMakes"), (0, jX.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, jX.jsx)(Qc.d, {
                itemName: CU.output,
                amount: 0
              })
            }), (null === MU || void 0 === MU ? void 0 : MU.taughtName) && (0, jX.jsx)(tc.c, {
              text: MU.taughtName
            }), CU.outputAmount > 1 && (0, jX.jsxs)("span", {
              children: ["\xd7", CU.outputAmount]
            })]
          }), !CU && (0, jX.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: nU("buildAFactory2Game:benchTeachHint")
          }), (0, jX.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jX.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (HU = bU.inputSlots) && void 0 !== HU ? HU : []).map(((UU, pU) => {
                const aU = null === CU || void 0 === CU ? void 0 : CU.inputs[pU];
                return (0, jX.jsxs)("div", {
                  className: Nc()("Baf2BenchInput", {
                    Spare: !aU
                  }),
                  children: [(0, jX.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [AU(UU), aU && (0, jX.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, jX.jsx)(Qc.d, {
                        itemName: aU.item,
                        amount: 0
                      })
                    })]
                  }), (0, jX.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: aU ? `\xd7${aU.amount}` : "\xa0"
                  })]
                }, UU)
              }))
            }), (0, jX.jsx)(mH, {
              running: "running" === rU,
              opMs: bU.opMs,
              opLeftMs: null !== (sU = null === MU || void 0 === MU ? void 0 : MU.opLeftMs) && void 0 !== sU ? sU : null,
              updateCount: vU.updateCount
            }), (0, jX.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jX.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nU("buildAFactory2Game:machineOutput")
              }), (0, jX.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bU.outputSlots.map((UU => (0, jX.jsx)("div", {
                  children: AU(UU)
                }, UU)))
              })]
            })]
          }), null !== TU && (0, jX.jsx)(UH, {
            stored: TU,
            cap: fU,
            rates: null !== (hU = null === MU || void 0 === MU ? void 0 : MU.powerRates) && void 0 !== hU ? hU : null
          }), null !== rU && (0, jX.jsx)("div", {
            className: Nc()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== rU
            }),
            children: nU(QH(cs, rU, MU, !1))
          }), CU && CU.inputs.length > 1 && (0, jX.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: nU("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, jX.jsx)(Fd, {
            taught: VU,
            tier: KU
          }), CU && (0, jX.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: nU("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function ds(UU) {
      var pU;
      const aU = null !== (pU = zp[cs].inputSlots) && void 0 !== pU ? pU : [];
      return {
        render: pU => {
          let {
            Md: aU,
            renderSlot: EU
          } = pU;
          return (0, jX.jsx)(Xs, {
            Md: aU,
            store: UU,
            renderSlot: EU
          })
        },
        quickMoveRange: [Math.min(...aU), Math.max(...aU) + 1],
        className: kH(cs)
      }
    }
    var Hs = aU(106),
      ss = aU(1482),
      hs = aU(4816);
    const Ds = 600,
      vs = .5,
      As = 4,
      ns = 1200,
      Ms = 140,
      Ks = 100,
      Vs = 32,
      bs = 16,
      Cs = 100.5,
      rs = 90,
      Ts = 1.5,
      fs = 50;

    function Ws(UU, pU, aU) {
      return (UU + pU + aU) % 2 === 0 ? 1 : 3
    }

    function qs(UU, pU, aU, EU) {
      const [cU, XU, dU] = UU;
      if (Number(cU <= 2) + Number(XU <= 2) + Number(dU <= 2) >= 2) return Ws(pU, aU, EU);
      const [HU, sU] = cU >= XU && cU >= dU ? [aU, EU] : XU >= dU ? [pU, EU] : [pU, aU];
      return HU % 2 === 0 && sU % 2 === 0 ? 1 : 3
    }

    function ls(UU) {
      switch (za(UU)) {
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
    const Rs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Fs(UU) {
      const pU = Math.ceil(60 * UU / Ks);
      return {
        fuel: Math.max(Vs, pU),
        waste: Math.max(bs, pU)
      }
    }

    function Ps(UU, pU, aU) {
      const [EU, cU, XU] = [UU - 2, pU - 2, aU - 2];
      return 2 * (EU * cU + cU * XU + XU * EU) * Ms
    }

    function Is(UU, pU, aU) {
      return Math.max(0, UU - 2) * Math.max(0, pU - 2) * Math.max(0, aU - 2)
    }

    function Zs(UU, pU) {
      const [aU, EU, cU] = UU, XU = aU * EU * cU, dU = new Float32Array(XU);
      let HU = 0,
        sU = 0,
        hU = 0,
        DU = 0,
        vU = 0;
      const AU = (UU, XU, dU) => UU < 0 || UU >= aU || XU < 0 || XU >= EU || dU < 0 || dU >= cU ? 0 : pU[(XU * cU + dU) * aU + UU];
      for (let VU = 0; VU < EU; VU++)
        for (let UU = 0; UU < cU; UU++)
          for (let EU = 0; EU < aU; EU++) {
            const XU = (VU * cU + UU) * aU + EU,
              nU = pU[XU];
            if (1 === nU) {
              HU++;
              let pU = 0;
              for (const [aU, cU, XU] of Rs) {
                const dU = AU(EU + aU, VU + cU, UU + XU);
                1 !== dU && 2 !== dU || pU++
              }
              dU[XU] = Ds * (1 + vs * Math.min(pU, As)), DU += dU[XU]
            } else if (2 === nU) sU++;
            else if (3 === nU) {
              hU++;
              Rs.some((pU => {
                let [aU, cU, XU] = pU;
                return 1 === AU(EU + aU, VU + cU, UU + XU)
              })) && (vU += ns)
            }
          }
      const nU = Ps(aU + 2, EU + 2, cU + 2),
        MU = Math.min(DU, vU, nU),
        KU = HU > 0 ? DU * Ks / HU : 0;
      return {
        rods: HU,
        graphite: sU,
        channels: hU,
        fuelHeat: DU,
        cooling: vU,
        size: nU,
        max: MU,
        vol: XU,
        powerPerUnit: KU,
        pelletsPerMin: KU > 0 ? MU / KU * 60 : 0,
        waterPerS: MU * Ap.r,
        rodHeat: dU
      }
    }
    const xs = 0,
      zs = 1,
      Bs = 6,
      us = 7,
      Ys = 8;

    function Ns(UU, pU) {
      const [aU, EU, cU] = UU, XU = new Uint8Array(aU * EU * cU), dU = (UU, XU, dU) => UU < 0 || UU >= aU || XU < 0 || XU >= EU || dU < 0 || dU >= cU ? 0 : pU[(XU * cU + dU) * aU + UU];
      for (let HU = 0; HU < EU; HU++)
        for (let UU = 0; UU < cU; UU++)
          for (let EU = 0; EU < aU; EU++) {
            const sU = (HU * cU + UU) * aU + EU,
              hU = pU[sU];
            if (1 === hU) {
              let pU = 0;
              for (const [aU, cU, XU] of Rs) {
                const sU = dU(EU + aU, HU + cU, UU + XU);
                pU += 1 === sU || 2 === sU ? 1 : 0
              }
              XU[sU] = zs + Math.min(pU, As)
            } else if (3 === hU) {
              const pU = Rs.some((pU => {
                let [aU, cU, XU] = pU;
                return 1 === dU(EU + aU, HU + cU, UU + XU)
              }));
              XU[sU] = pU ? Bs : us
            } else 2 === hU && (XU[sU] = Ys)
          }
      return XU
    }

    function Ls(UU) {
      return UU.fuelHeat <= UU.cooling && UU.fuelHeat <= UU.size ? "fuel" : UU.cooling <= UU.size ? "cooling" : "size"
    }
    const Gs = rs;

    function Ss(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
      const aU = [
        ["calm", 50],
        ["warm", Gs],
        ["hot", Cs]
      ];
      for (const [EU, cU] of aU) {
        if (UU < cU + (EU === pU ? 3 : 0)) return EU
      }
      return "alarm"
    }

    function es(UU, pU, aU) {
      return Math.round(UU * pU * aU * 25e3 * (1 + .25 * (Math.min(UU, pU, aU) - 2)))
    }

    function Qs(UU) {
      return Math.max(0, Math.min(Ap.f, UU))
    }

    function ts(UU, pU, aU) {
      const EU = pU * Qs(aU);
      return UU <= 0 ? 0 : EU > 0 ? Math.min(200, 100 * UU / EU) : 200
    }

    function ys(UU, pU) {
      const aU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Ts : 1;
      return Math.min(UU.fuelHeat * aU, UU.cooling * Qs(pU), UU.size * aU)
    }

    function ks(UU) {
      return 2 + UU / 10
    }

    function os(UU, pU, aU, EU) {
      const cU = aU ? Ts : 1,
        XU = Math.min(UU.fuelHeat * cU * Math.max(0, Math.min(1, pU)), UU.size * cU);
      return {
        gen: XU,
        out: XU,
        load: ts(XU, UU.cooling, EU)
      }
    }
    const gs = "buildAFactory2Game:";

    function ms(UU) {
      var pU;
      return null !== (pU = UU.baf2RxMood) && void 0 !== pU ? pU : Ss(UU.baf2RxHeat)
    }
    const ws = 120;

    function Os(UU) {
      const pU = UU.baf2RxState;
      if ("running" === pU && UU.baf2RxHeat > Cs) return {
        label: `${gs}rxState_tooHot`,
        tone: "bad",
        fix: `${gs}rxFix_tooHot`
      };
      switch (pU) {
        case "running":
          return {
            label: `${gs}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${gs}rxState_idle`, tone: "off", fix: `${gs}rxFix_idle`
          };
        case "scram":
          return {
            label: `${gs}rxState_scram`, tone: "off", fix: UU.baf2RxHeat < fs ? `${gs}rxFix_scramCool` : `${gs}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${gs}rxState_${pU}`, tone: "off", fix: `${gs}rxFix_${pU}`
          };
        case "melted":
          return {
            label: `${gs}rxState_melted`, tone: "bad", fix: `${gs}rxFix_melted`
          };
        default:
          return {
            label: `${gs}rxState_${pU}`, tone: "warn", fix: `${gs}rxFix_${pU}`
          }
      }
    }

    function Uh(UU) {
      const pU = 0 !== (UU.baf2RxFlags & LU),
        aU = UU.baf2RxHeat < fs;
      return 0 !== (UU.baf2RxFlags & SU) || aU && (pU || !UU.baf2RxFormed) ? null : UU.baf2RxFormed && !pU ? {
        key: `${gs}rxApartScram`,
        params: {}
      } : {
        key: `${gs}rxApartCooling`,
        params: {
          pct: String(fs)
        }
      }
    }

    function ph(UU, pU) {
      if (UU <= 0) return "off";
      if (pU <= 0) return "alarm";
      const aU = 100 * UU / pU;
      return aU < 50 ? "calm" : aU < Gs ? "warm" : aU <= 100 ? "hot" : "alarm"
    }

    function ah(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return null === pU || "running" === pU && (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !(arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? 0 === UU.rods ? `${gs}rxLimitNoRods` : `${gs}rxLimit_${Ls(UU)}` : null
    }

    function Eh(UU) {
      const [pU, aU, EU] = UU.baf2RxStats;
      return {
        fuelHeat: pU,
        cooling: aU * (UU.baf2RxCryo ? Math.max(1, Qs(UU.baf2RxWater / 100)) : 1),
        size: EU
      }
    }

    function ch(UU) {
      var pU;
      const aU = "idle" === UU.baf2RxState || "running" === UU.baf2RxState && UU.baf2RxHeat <= Cs || "scram" === UU.baf2RxState && UU.baf2RxHeat < fs;
      if (0 === (UU.baf2RxFlags & JU) || !UU.baf2RxFormed || !aU) return null;
      const {
        fuelHeat: EU,
        cooling: cU,
        size: XU
      } = Eh(UU), dU = Math.min(EU, cU, XU), HU = Ls({
        fuelHeat: EU,
        cooling: cU,
        size: XU
      }), sU = "cooling" === HU && !0 === UU.baf2RxCryoOpen && !UU.baf2RxCryo, hU = null !== (pU = UU.baf2RxCells) && void 0 !== pU ? pU : "", DU = ("fuel" === HU || "cooling" === HU && !0 === UU.baf2RxCryo) && hU.length > 0 && !hU.includes(String(0)), vU = sU ? "Cryo" : "scram" === UU.baf2RxState ? "Off" : "";
      return dU < 12e3 ? {
        key: `${gs}rxGrow_${DU?"full":HU}${vU}`,
        amount: dU
      } : null
    }

    function Xh(UU, pU) {
      return UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
    }

    function dh(UU) {
      return [...UU].sort(((UU, pU) => Number(pU[2] < pU[1]) - Number(UU[2] < UU[1])))
    }

    function Hh(UU, pU) {
      return pU.some((pU => {
        let [aU, EU] = pU;
        return !(EU <= 0) && ["edge", "cap", "wall", "inside"].some((pU => aU === sE(UU, pU)))
      }))
    }

    function sh(UU, pU, aU) {
      const EU = UU.baf2RxFuel - UU.baf2RxPu > 0 ? aU : 0;
      return {
        full: UU.baf2RxWaste > pU - 3,
        fullInS: EU > 0 ? Math.max(0, pU - UU.baf2RxWaste) / EU : null
      }
    }

    function hh(UU, pU) {
      const aU = pU ? pU.left - 8 : UU.right;
      return {
        left: UU.left,
        top: UU.top,
        width: Math.max(0, aU - UU.left),
        height: UU.height
      }
    }
    const Dh = {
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

    function vh(UU) {
      return Ah[UU]
    }
    const Ah = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function nh(UU) {
      const pU = Ah[UU];
      if (void 0 === pU) return null;
      const [aU, EU, cU] = Dh[pU].colour.map((UU => Math.round(255 * UU)));
      return `rgb(${aU}, ${EU}, ${cU})`
    }

    function Mh(UU) {
      let [pU, aU, EU] = UU;
      return Math.ceil(Ps(pU, aU, EU) * Ap.r)
    }

    function Kh(UU) {
      let [pU, aU, EU] = UU;
      return pU * aU * EU - Math.max(0, pU - 2) * Math.max(0, aU - 2) * Math.max(0, EU - 2)
    }

    function Vh(UU, pU) {
      return "battery" === UU ? pU[0] * pU[1] * pU[2] : Kh(pU) - 1
    }

    function bh(UU) {
      const pU = Math.max(0, UU);
      if (pU < 10) return String(Math.round(10 * pU) / 10);
      if (pU < 1e4) return Math.round(pU).toLocaleString("en-US");
      if (pU < 1e6) return `${pU<1e5?(Math.floor(pU/100)/10).toFixed(1):Math.floor(pU/1e3)}k`;
      const aU = pU / 1e6;
      return `${aU<10?(Math.floor(100*aU)/100).toFixed(2):aU<100?(Math.floor(10*aU)/10).toFixed(1):Math.floor(aU)}M`
    }

    function Ch(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ap.r;
      const XU = aU ? Ts : 1,
        dU = Math.min(UU.fuelHeat * XU * pU / 100, UU.size * XU),
        HU = dU,
        sU = UU.fuelHeat * XU,
        hU = UU.cooling * Qs(EU.pct / 100),
        DU = sU > 0 && hU < UU.size * XU ? Math.floor(100 * hU / sU) : 100,
        vU = dU * cU - EU.inPerS;
      return {
        out: HU,
        hotAbove: DU >= 100 ? null : Math.max(0, DU),
        waterSecs: EU.pct >= 100 && vU > 1e-6 ? Math.max(0, EU.stored) / vU : null
      }
    }

    function rh(UU) {
      return UU <= 0 ? "0" : UU >= 10 ? String(Math.round(UU)) : UU.toFixed(UU >= 1 ? 1 : 2)
    }

    function Th(UU) {
      const pU = pE(UU, 0),
        aU = pE(UU, ma(UU) - 1);
      return {
        lo: [Math.min(pU[0], aU[0]), Math.min(pU[1], aU[1]), Math.min(pU[2], aU[2])],
        hi: [Math.max(pU[0], aU[0]) + 1, Math.max(pU[1], aU[1]) + 1, Math.max(pU[2], aU[2]) + 1]
      }
    }
    const fh = "buildAFactory2Game:",
      Wh = [`${fh}colNorth`, `${fh}colEast`, `${fh}colSouth`, `${fh}colWest`];

    function qh(UU) {
      return lE(qE(UU))
    }

    function lh(UU, pU) {
      return UU.find((UU => {
        let {
          focus: aU
        } = UU;
        return aU[0] === pU[0] && aU[2] === pU[2] && (pU[1] === aU[1] || pU[1] === aU[1] - 1)
      }))
    }

    function Rh(UU, pU) {
      for (const aU of UU) {
        const UU = fE(aU.focus, [pU[0], pU[1], pU[2]]);
        if (UU && UU.bs === DE.LASER_D && aU.lasers[UU.dir]) return {
          entry: aU,
          dir: UU.dir
        }
      }
      return null
    }

    function Fh(UU) {
      const pU = Math.abs(Math.round(UU));
      return pU < 1e3 ? Math.round(UU).toLocaleString("en-US") : pU < 1e6 ? `${pU<1e5?(UU/1e3).toFixed(1).replace(/\.0$/,""):Math.round(UU/1e3)}k` : `${(UU/1e6).toFixed(pU<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Ph(UU, pU, aU) {
      if (VE(pU) >= 0) {
        const pU = lh(UU, aU);
        if (!pU) return null;
        const cU = WE({
          laser: pU.lasers,
          live: pU.live
        });
        if (0 === cU.lasers || "noLasers" === pU.state) return {
          key: `${fh}lookColNoLasers`
        };
        if (0 === cU.live) return {
          key: `${fh}lookColOff_blocked`
        };
        if (!(pU.on && cU.live > 0) && ("running" !== (EU = pU.state) && "slowed" !== EU)) return {
          key: `${fh}lookColOff_${pU.state}`
        };
        if (cU.live < cU.lasers) return {
          key: `${fh}lookColLasersSome`,
          params: {
            lasers: String(cU.lasers),
            live: String(cU.live)
          }
        };
        const XU = pU.open.filter(Boolean).length;
        return XU < 4 ? {
          key: `${fh}lookColLasersSpots`,
          params: {
            live: String(cU.live),
            spots: String(XU),
            time: qh(cU.live)
          }
        } : {
          key: `${fh}lookColLasers`,
          params: {
            live: String(cU.live),
            time: qh(cU.live)
          }
        }
      }
      var EU;
      if (!bE(pU)) return null;
      const cU = Rh(UU, aU);
      if (!cU) return {
        key: `${fh}lookLaserNoCollider`
      };
      const {
        entry: XU,
        dir: dU
      } = cU;
      return XU.open[dU] ? XU.live[dU] ? {
        key: XU.on ? `${fh}lookLaserFiring` : `${fh}lookLaserReady`
      } : {
        key: `${fh}lookLaserBlocked`
      } : {
        key: `${fh}lookLaserClosed`
      }
    }

    function Ih(UU, pU) {
      const aU = [];
      for (let EU = 1; EU < DE.LASER_D; EU++) UU & 1 << pU * (DE.LASER_D - 1) + EU - 1 && aU.push(EU);
      return aU
    }
    const Zh = {
      firing: `${fh}colSlotFiring`,
      ready: `${fh}colSlotReady`,
      blocked: `${fh}colSlotBlocked`,
      empty: `${fh}colSlotEmpty`,
      closed: `${fh}colSlotClosed`
    };

    function xh(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const XU = Vp(UU),
        dU = Vp(pU),
        HU = Vp(aU),
        sU = UU => Ih(cU, UU).length > 0,
        hU = HU.filter(Boolean).length,
        DU = XU.filter(Boolean).length,
        vU = [0, 1, 2, 3].map((UU => dU[UU] ? XU[UU] ? HU[UU] ? EU ? "firing" : "ready" : "blocked" : sU(UU) ? "blocked" : "empty" : "closed")),
        AU = vU.indexOf("blocked"),
        nU = AU < 0 && DU > 0 ? vU.indexOf("empty") : -1;
      return vU.map(((UU, pU) => {
        const aU = pU === AU ? {
          key: `${fh}colSlotClear`
        } : pU === nU ? {
          key: `${fh}colSlotAdd`,
          params: {
            time: qh(Math.min(4, hU + 1))
          }
        } : null;
        return {
          dir: pU,
          tone: UU,
          title: {
            key: "blocked" !== UU || XU[pU] ? Zh[UU] : `${fh}colSlotGap`,
            keys: {
              dir: Wh[pU]
            }
          },
          hint: aU
        }
      }))
    }

    function zh(UU, pU) {
      if (UU.baf2ColP >= 0 && UU.baf2ColDraw > 0) {
        const pU = UU.baf2ColWant > 0 ? Math.min(1, UU.baf2ColDraw / UU.baf2ColWant) : 0;
        return {
          focus: UU.baf2ColFocusPerS * pU,
          draw: UU.baf2ColDraw,
          beamsOn: !0
        }
      }
      return "running" === UU.baf2ColState && pU && pU.draw > 0 ? {
        ...pU,
        beamsOn: !0
      } : {
        focus: 0,
        draw: 0,
        beamsOn: !1
      }
    }

    function Bh(UU) {
      var pU;
      return "noPower" === UU.baf2ColState && UU.baf2ColRxState ? Os({
        baf2RxState: UU.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (pU = UU.baf2ColRxHeat) && void 0 !== pU ? pU : 0
      }) : null
    }

    function uh(UU) {
      const pU = Vp(UU.baf2ColSpots).filter(Boolean).length,
        aU = Vp(UU.baf2ColLive);
      let EU = 0,
        cU = 0;
      return Vp(UU.baf2ColLasers).forEach(((UU, pU) => {
        UU && (EU++, cU += aU[pU] ? 0 : 1)
      })), cU > 0 ? {
        key: `${fh}colSubSome`,
        params: {
          blocked: String(cU),
          lasers: String(EU)
        }
      } : pU < 4 ? {
        key: `${fh}colSubSpots`,
        params: {
          lasers: String(EU),
          spots: String(pU)
        }
      } : {
        key: `${fh}colSub`,
        params: {
          lasers: String(EU)
        }
      }
    }

    function Yh(UU) {
      const pU = UU.baf2ColState;
      return UU.baf2ColP >= 0 && ("blocked" === pU || "noLasers" === pU || "noPower" === pU)
    }

    function Nh(UU) {
      const pU = Bh(UU);
      if ("idle" === UU.baf2ColRxState && pU) return {
        key: `${fh}colState_noPowerIdle`
      };
      if (pU) return {
        key: `${fh}colState_noPowerReactor`,
        keys: {
          state: pU.label
        }
      };
      if ("noInput" !== UU.baf2ColState) return {
        key: `${fh}colState_${UU.baf2ColState}`
      };
      const aU = String(Math.max(0, DE.NOVA_SA - UU.baf2ColSa)),
        EU = String(Math.max(0, DE.NOVA_GD - UU.baf2ColGd));
      return "0" !== aU && "0" !== EU ? {
        key: `${fh}colState_noInput`,
        params: {
          sa: aU,
          gd: EU
        }
      } : "0" !== aU ? {
        key: `${fh}colState_noStarAlloy`,
        params: {
          sa: aU
        }
      } : "0" !== EU ? {
        key: `${fh}colState_noGlowDust`,
        params: {
          gd: EU
        }
      } : {
        key: `${fh}colState_running`
      }
    }

    function Lh(UU) {
      var pU;
      const aU = UU.baf2ColSentTo;
      if (!aU) return null;
      const EU = null !== (pU = UU.baf2ColSentHeld) && void 0 !== pU ? pU : null;
      return {
        key: null === EU ? `${fh}colNovaSentToMachine` : `${fh}colNovaSentTo`,
        target: aU,
        held: EU
      }
    }

    function Gh(UU) {
      var pU, aU;
      return "idle" === UU.baf2ColRxState ? null : null !== (pU = null === (aU = Bh(UU)) || void 0 === aU ? void 0 : aU.fix) && void 0 !== pU ? pU : null
    }

    function Sh(UU) {
      return UU.baf2ColP < 0 ? `${fh}colNext` : Yh(UU) ? `${fh}colStalled` : null === ih(UU) ? `${fh}colMaking` : `${fh}colNovaIn`
    }

    function ih(UU) {
      if (UU.baf2ColP < 0 || UU.baf2ColWant <= 0) return null;
      const pU = UU.baf2ColFocusPerS * Math.min(1, UU.baf2ColDraw / UU.baf2ColWant);
      return pU > 0 ? Math.max(0, DE.NOVA_FOCUS - UU.baf2ColP) / pU : null
    }

    function jh(UU, pU) {
      const aU = [];
      for (let EU = 1; EU <= 3; EU++) {
        const cU = [UU[0], UU[1] - EU, UU[2]];
        if (!pU(cU)) return aU;
        aU.push(cU)
      }
      return []
    }

    function eh(UU, pU) {
      const aU = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let EU = 0; EU < 4; EU++) {
        const cU = EU,
          XU = TE(UU.focus, cU, DE.LASER_D);
        if (UU.lasers[EU] || !UU.open[EU] || !pU(XU)) continue;
        const dU = [];
        for (let aU = 1; aU < DE.LASER_D; aU++) {
          const EU = TE(UU.focus, cU, aU);
          pU(EU) || dU.push(EU)
        }
        aU.supports.push(...jh(XU, pU)), 0 === dU.length ? aU.free.push(XU) : (aU.blocked.push(XU), aU.gaps.push(...dU))
      }
      return aU
    }

    function Qh(UU, pU, aU) {
      const EU = CE(UU);
      if (!EU.every(pU)) return null;
      const cU = PE(UU, aU);
      return {
        column: EU,
        spots: eh({
          focus: EU[1],
          lasers: [!1, !1, !1, !1],
          open: cU,
          live: [!1, !1, !1, !1],
          on: !1,
          state: "noLasers",
          blockers: []
        }, pU),
        fits: cU.filter(Boolean).length >= DE.MIN_SPOTS
      }
    }
    const th = DE.LASER_D - .25,
      Jh = 4,
      yh = 2,
      kh = 16;
    const oh = {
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
        blendMode: hs.e.Standard,
        soft: !0
      },
      gh = {
        green: oh,
        pink: {
          ...oh,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function mh(UU, pU) {
      const aU = {
        ...pU.params
      };
      for (const [cU, XU] of Object.entries(null !== (EU = pU.keys) && void 0 !== EU ? EU : {})) {
        var EU;
        aU[cU] = UU(XU)
      }
      return aU
    }
    const wh = "buildAFactory2Game:",
      Oh = 2 * DE.LASER_D + 1,
      UD = DE.LASER_D;

    function pD(UU) {
      return UU(`${wh}colFocusTip`, {
        need: Fh(DE.NOVA_FOCUS)
      })
    }

    function aD(UU, pU) {
      return UU(pU.key, mh(UU, pU))
    }

    function ED(UU) {
      const pU = UU.getStatus();
      return {
        status: pU,
        entry: pU ? UU.entryAtRoot(pU.baf2ColAt) : void 0
      }
    }

    function cD(UU) {
      const [pU, aU] = (0, EU.useState)((() => ED(UU)));
      return (0, EU.useEffect)((() => (aU(ED(UU)), UU.subscribe((() => {
        aU(ED(UU))
      })))), [UU]), pU
    }

    function XD(UU, pU) {
      return {
        left: 100 * (UD + UU) / Oh + "%",
        top: 100 * (UD + pU) / Oh + "%"
      }
    }

    function dD(UU) {
      let {
        status: pU,
        entry: aU
      } = UU;
      const EU = Vp(pU.baf2ColLasers),
        cU = Vp(pU.baf2ColSpots),
        XU = Vp(pU.baf2ColLive),
        dU = !0 === (null === aU || void 0 === aU ? void 0 : aU.on),
        HU = DE.LASER_D,
        sU = [];
      for (let nU = 0; nU < 4; nU++) {
        const [UU, , pU] = rE[nU];
        if (XU[nU]) {
          const aU = 100 * (HU - 1) / Oh,
            EU = UU + pU > 0 ? 100 * (UD + 1) / Oh : 100 * (UD - (HU - 1)) / Oh,
            cU = 100 * (UD + .35) / Oh,
            XU = 30 / Oh,
            hU = 0 !== UU ? {
              left: `${EU}%`,
              width: `${aU}%`,
              top: `${cU}%`,
              height: `${XU}%`
            } : {
              top: `${EU}%`,
              height: `${aU}%`,
              left: `${cU}%`,
              width: `${XU}%`
            };
          sU.push((0, jX.jsx)("i", {
            className: Nc()("Baf2ColDiagramBeam", {
              Off: !dU
            }),
            style: hU
          }, `beam${nU}`))
        }
        const aU = EU[nU] ? "Baf2ColDiagramLaser" : cU[nU] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        sU.push((0, jX.jsx)("i", {
          className: aU,
          style: XD(UU * HU, pU * HU)
        }, `spot${nU}`))
      }
      for (let nU = 0; nU < 4; nU++) {
        if (EU[nU] || !cU[nU]) continue;
        const [UU, , aU] = rE[nU];
        for (const EU of Ih(null !== (hU = pU.baf2ColGaps) && void 0 !== hU ? hU : 0, nU)) {
          var hU;
          sU.push((0, jX.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: XD(UU * EU, aU * EU)
          }, `gap${nU},${EU}`))
        }
      }
      for (const [nU, , MU] of null !== (DU = null === aU || void 0 === aU ? void 0 : aU.blockers) && void 0 !== DU ? DU : []) {
        var DU, vU, AU;
        const UU = nU - (null !== (vU = null === aU || void 0 === aU ? void 0 : aU.focus[0]) && void 0 !== vU ? vU : 0),
          pU = MU - (null !== (AU = null === aU || void 0 === aU ? void 0 : aU.focus[2]) && void 0 !== AU ? AU : 0);
        sU.push((0, jX.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: XD(UU, pU)
        }, `block${UU},${pU}`))
      }
      return (0, jX.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [sU, (0, jX.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function HD(UU) {
      let {
        status: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), EU = Vp(pU.baf2ColLive).filter(Boolean).length;
      return (0, jX.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, jX.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: pD(aU),
          children: aU(`${wh}colLadder`)
        }), (0, jX.jsx)("ul", {
          children: [1, 2, 3, 4].map((UU => (0, jX.jsx)("li", {
            className: Nc()({
              On: UU === EU
            }),
            children: aU(`${wh}colLadderChip`, {
              lasers: String(UU),
              time: qh(UU)
            })
          }, UU)))
        })]
      })
    }

    function sD(UU) {
      let {
        item: pU,
        held: aU,
        need: EU,
        cap: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), dU = Math.min(aU, EU);
      return (0, jX.jsxs)("li", {
        className: Nc()("Baf2ColTile", {
          Short: aU < EU
        }),
        children: [(0, jX.jsx)(hD, {
          item: pU
        }), (0, jX.jsx)("b", {
          className: "Baf2ColTileValue",
          children: XU(`${wh}colOutOf`, {
            amount: String(dU),
            cap: String(EU)
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, jX.jsx)("i", {
            style: {
              width: 100 * dU / EU + "%"
            }
          })
        }), aU > EU && (0, jX.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: XU(`${wh}colIntakeHeld`, {
            amount: String(aU),
            cap: String(cU)
          })
        })]
      })
    }

    function hD(UU) {
      let {
        item: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)();
      return (0, jX.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, jX.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, fX.h)(aU, pU)
        })]
      })
    }

    function DD(UU) {
      switch (UU.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function vD(UU) {
      var pU, aU, cU;
      let {
        store: XU,
        close: dU
      } = UU;
      const {
        t: HU
      } = (0, jc.J)(), sU = XH(), {
        status: hU,
        entry: DU
      } = cD(XU), [vU, AU] = (0, EU.useState)(null), nU = null === hU || void 0 === hU ? void 0 : hU.baf2ColHold;
      (0, EU.useEffect)((() => {
        AU(null)
      }), [nU]);
      const MU = (0, EU.useRef)({
          p: -1,
          n: 0
        }),
        KU = null !== (pU = null === hU || void 0 === hU ? void 0 : hU.baf2ColP) && void 0 !== pU ? pU : -1;
      KU < MU.current.p && MU.current.n++, MU.current.p = KU;
      const VU = (0, EU.useRef)(null),
        [bU] = (0, EU.useState)((() => {
          return (UU = XU.heldAtOpen()) === nE || UU === ME ? {
            key: `${fh}colBeltItIn`,
            item: UU
          } : null;
          var UU
        }));
      if (!hU) return null;
      const CU = hU.baf2ColMember,
        rU = hU.baf2ColP >= 0,
        TU = zh(hU, VU.current);
      VU.current = TU.draw > 0 ? TU : null;
      const fU = "slowed" === hU.baf2ColState || "noPower" === hU.baf2ColState,
        WU = ih(hU),
        qU = null !== vU && void 0 !== vU ? vU : hU.baf2ColHold,
        lU = Gh(hU),
        RU = null === lU && null === bU ? Lh(hU) : null,
        FU = rU ? HU(`${wh}colFocusOf`, {
          focus: Fh(hU.baf2ColP),
          need: Fh(DE.NOVA_FOCUS)
        }) : null;
      return (0, jX.jsx)(td.e, {
        close: dU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, jX.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jX.jsx)(Qc.d, {
                  itemName: vE,
                  amount: 0
                })
              }), (0, jX.jsxs)("div", {
                children: [(0, jX.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, fX.h)(HU, vE)
                }), (0, jX.jsx)("p", {
                  children: aD(HU, uh(hU))
                })]
              })]
            }), (0, jX.jsx)(Jd.f, {
              onClick: dU
            })]
          }), (0, jX.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, jX.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, jX.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, jX.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: HU(Sh(hU), {
                    time: null === WU ? "" : SX(HU, WU)
                  })
                }), (0, jX.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, jX.jsx)("i", {
                    style: {
                      width: (rU ? 100 * hU.baf2ColP / DE.NOVA_FOCUS : 0) + "%"
                    }
                  }, MU.current.n)
                }), (0, jX.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, jX.jsxs)("span", {
                    title: pD(HU),
                    children: [(0, jX.jsx)("b", {
                      children: Fh(TU.focus)
                    }), " ", HU(`${wh}colFocusPerS`)]
                  }), (0, jX.jsxs)("span", {
                    className: Nc()("Baf2ColDraw", {
                      Short: fU
                    }),
                    children: [(0, jX.jsx)(ec.d, {
                      name: "bolt"
                    }), fU ? HU(`${wh}colDrawOf`, {
                      draw: Fh(hU.baf2ColDraw),
                      want: Fh(hU.baf2ColWant)
                    }) : HU(`${wh}colPowerPerS`, {
                      rate: Fh(TU.draw)
                    })]
                  }), null !== FU && (0, jX.jsx)("span", {
                    className: "Soft",
                    children: FU
                  })]
                })]
              }), (0, jX.jsx)("p", {
                className: Nc()("Baf2ColState", DD(hU)),
                children: aD(HU, Nh(hU))
              }), null !== lU && (0, jX.jsx)("p", {
                className: "Baf2ColStateFix",
                children: HU(lU)
              }), null === lU && null !== bU && (0, jX.jsx)("p", {
                className: "Baf2ColStateFix",
                children: HU(bU.key, {
                  item: (0, fX.h)(HU, bU.item)
                })
              }), RU && (0, jX.jsx)("p", {
                className: "Baf2ColStateFix",
                children: HU(RU.key, {
                  target: (0, fX.h)(HU, RU.target),
                  amount: String(null !== (aU = RU.held) && void 0 !== aU ? aU : 0)
                })
              }), (0, jX.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, jX.jsx)(sD, {
                  item: nE,
                  held: hU.baf2ColSa,
                  need: DE.NOVA_SA,
                  cap: DE.SA_CAP
                }), (0, jX.jsx)(sD, {
                  item: ME,
                  held: hU.baf2ColGd,
                  need: DE.NOVA_GD,
                  cap: DE.GD_CAP
                }), (0, jX.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, jX.jsx)(hD, {
                    item: "Nova Matter"
                  }), (0, jX.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: HU(`${wh}colNovaHeld`, {
                      amount: String(hU.baf2ColOut),
                      cap: String(DE.OUT_CAP)
                    })
                  }), CU && (0, jX.jsx)(Jd.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === hU.baf2ColOut,
                    onClick: () => {
                      sU.send(Cp, {
                        baf2ColAt: hU.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: HU(`${wh}colTake`)
                  })]
                })]
              }), CU && (0, jX.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": qU,
                className: Nc()("Baf2ColHold", {
                  On: qU
                }),
                onClick: UU => {
                  UU.detail > 0 && UU.currentTarget.blur(), AU(!qU), sU.send(Cp, {
                    baf2ColAt: hU.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !qU
                  })
                },
                children: [(0, jX.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, jX.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, jX.jsx)("b", {
                    children: HU(`${wh}colHold`)
                  }), (0, jX.jsx)("span", {
                    children: HU(`${wh}colHoldNote`)
                  })]
                })]
              })]
            }), (0, jX.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, jX.jsx)(dD, {
                status: hU,
                entry: DU
              }), (0, jX.jsx)("ul", {
                className: "Baf2ColSlots",
                children: xh(hU.baf2ColLasers, hU.baf2ColSpots, hU.baf2ColLive, TU.beamsOn, null !== (cU = hU.baf2ColGaps) && void 0 !== cU ? cU : 0).map((UU => (0, jX.jsxs)("li", {
                  className: UU.tone,
                  children: [(0, jX.jsx)("b", {
                    children: aD(HU, UU.title)
                  }), null !== UU.hint && (0, jX.jsx)("span", {
                    children: aD(HU, UU.hint)
                  })]
                }, UU.dir)))
              }), (0, jX.jsx)(HD, {
                status: hU
              })]
            })]
          })]
        })
      })
    }
    const AD = "buildAFactory2Game:",
      nD = 36e5,
      MD = 864e5;

    function KD(UU, pU, aU) {
      return UU + Math.max(0, aU - pU)
    }

    function VD(UU, pU) {
      if (UU <= 0) return null;
      const aU = pU - UU;
      if (aU < uX) return [`${AD}islandsPlayedJustNow`];
      if (aU < nD) return [`${AD}islandsPlayedMinutes`, {
        minutes: String(Math.floor(aU / uX))
      }];
      if (aU < MD) return [`${AD}islandsPlayedHours`, {
        hours: String(Math.floor(aU / nD))
      }];
      const EU = Math.floor(aU / MD);
      return 1 === EU ? [`${AD}islandsPlayedDay`] : [`${AD}islandsPlayedDays`, {
        days: String(EU)
      }]
    }

    function bD(UU) {
      return UU ? 1 === UU ? [`${AD}islandsWaitingOne`] : [`${AD}islandsWaiting`, {
        count: String(UU)
      }] : null
    }

    function CD(UU, pU, aU) {
      return Math.max(0, Math.ceil((UU + pU - Math.max(aU, UU)) / 1e3))
    }

    function rD(UU) {
      return UU.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function TD(UU) {
      return "Homestead" === UU
    }

    function fD(UU) {
      return dp(UU.map((UU => UU.baf2IslandName)))
    }

    function WD(UU, pU) {
      return rD(UU).toLowerCase() === rD(pU).toLowerCase()
    }

    function qD(UU) {
      return `${AD}islandsBlocked${UU[0].toUpperCase()}${UU.slice(1)}`
    }

    function lD(UU, pU) {
      return qD("degraded" === UU && 0 === pU ? "stuck" : UU)
    }

    function RD(UU) {
      return UU.filter((UU => {
        var pU;
        return !UU.baf2IslandActive && void 0 === UU.baf2IslandUnreadable && void 0 === (null === (pU = UU.baf2IslandCoop) || void 0 === pU ? void 0 : pU.baf2CoopState)
      })).length
    }

    function FD(UU) {
      return "coopMoving" === UU || "coopUnreachable" === UU
    }

    function PD(UU, pU) {
      const aU = pU > 0;
      return {
        change: null === UU && !aU,
        switch: (null === UU || "degraded" === UU || FD(UU)) && !aU,
        rename: "loading" !== UU && "degraded" !== UU && "stuck" !== UU
      }
    }

    function ID(UU, pU) {
      return void 0 === UU || "corrupt" === UU && pU
    }

    function ZD(UU, pU) {
      const aU = PD(UU, 0);
      return {
        switch: aU.switch ? pU : 0,
        change: aU.change ? pU : 0
      }
    }

    function xD(UU, pU, aU) {
      return {
        switch: UU.switch && void 0 === pU,
        delete: UU.change && ID(pU, aU)
      }
    }
    const zD = gc.c + 15e3;

    function BD(UU, pU, aU) {
      if (null !== UU && void 0 !== UU && UU.untilGone) {
        var EU;
        return !("dismiss" === UU.untilGone && void 0 === (null === (EU = pU.baf2IslandCoop) || void 0 === EU ? void 0 : EU.baf2CoopState)) && aU - UU.atMs < zD
      }
      return void 0 !== UU && aU - UU.atMs < gc.c && pU.baf2IslandName === UU.from
    }

    function uD(UU, pU, aU, EU) {
      const cU = new Map;
      for (const XU of pU) {
        const pU = UU.get(XU.baf2IslandId);
        pU && (void 0 !== pU.untilGone || EU < pU.answer) && BD(pU, XU, aU) && cU.set(XU.baf2IslandId, pU)
      }
      return cU.size === UU.size ? UU : cU
    }

    function YD(UU) {
      return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.core : "islands" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.backToCore : void 0
    }

    function ND(UU) {
      return `\0${UU}\0`
    }

    function LD(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const XU of Object.keys(aU)) EU[XU] = ND(XU);
      let cU = Object.keys(EU).length > 0 ? UU(pU, EU) : UU(pU);
      for (const [XU, dU] of Object.entries(aU)) cU = cU.split(ND(XU)).join(dU);
      return cU
    }

    function GD(UU, pU) {
      return UU ? pU ? "enabled" : "disabled" : "hidden"
    }
    const SD = {
      removed: `${AD}islandsCoopRemoved`,
      deleted: `${AD}islandsCoopDeleted`,
      notReady: `${AD}islandsCoopNotReady`,
      gone: `${AD}islandsCoopGone`
    };

    function iD(UU) {
      var pU;
      return "member" !== (null === (pU = UU.baf2IslandCoop) || void 0 === pU ? void 0 : pU.baf2CoopRole) && "newer" !== UU.baf2IslandUnreadable
    }

    function jD(UU) {
      const pU = UU.filter(iD).length;
      return pU <= 1 && pU < UU.length
    }

    function eD(UU, pU) {
      const aU = UU.find((UU => UU.baf2IslandActive)),
        EU = null === aU || void 0 === aU ? void 0 : aU.baf2IslandCoop;
      return aU && "member" === (null === EU || void 0 === EU ? void 0 : EU.baf2CoopRole) ? {
        key: `${AD}islandsKeepOwnMember`,
        names: {
          owner: EU.baf2CoopOwner,
          island: aU.baf2IslandName
        }
      } : {
        key: pU ? `${AD}islandsKeepOwn` : `${AD}islandsKeepOwnSolo`
      }
    }

    function QD(UU, pU, aU, EU, cU, XU) {
      const dU = UU.baf2IslandActive,
        HU = UU.baf2IslandUnreadable,
        sU = UU.baf2IslandCoop,
        hU = xD(pU, HU, EU),
        DU = dU && void 0 !== sU && void 0 === sU.baf2CoopState && "coopUnreachable" === XU,
        vU = {
          switch: GD((!dU || DU) && void 0 === HU, DU || hU.switch),
          switchLabel: DU ? "tryAgain" : "switch",
          rename: GD(!0, pU.rename),
          delete: GD(!dU, hU.delete),
          deleteWaits: !dU && ID(HU, EU),
          people: GD(void 0 !== UU.baf2IslandInvitable || cU && dU && void 0 === HU && void 0 === sU, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        AU = !dU && hU.delete;
      if (void 0 === sU) return aU ? {
        ...vU,
        delete: GD(!dU, !1),
        deleteWaits: !1,
        note: AU ? {
          key: `${AD}islandsCoopKeepOwn`
        } : null
      } : vU;
      const nU = sU.baf2CoopState,
        MU = sU.baf2CoopMembers.length > 1,
        KU = {
          ...vU,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== nU && "member" === sU.baf2CoopRole) return {
        ...KU,
        dismiss: GD(!0, pU.rename),
        note: {
          key: SD[nU],
          names: {
            owner: sU.baf2CoopOwner
          }
        }
      };
      if (void 0 !== nU) {
        let UU = {
          key: `${AD}islandsCoopOwnLost`
        };
        return AU && MU ? UU = {
          key: `${AD}islandsCoopDeleteMembers`
        } : AU && aU && (UU = {
          key: `${AD}islandsCoopKeepOwn`
        }), {
          ...KU,
          delete: GD(!dU, hU.delete && !MU && !aU),
          deleteWaits: vU.deleteWaits && !MU && !aU,
          note: UU
        }
      }
      if ("member" === sU.baf2CoopRole) return {
        ...vU,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: GD(!0, dU ? pU.switch : pU.rename)
      };
      const VU = sU.baf2CoopManageHere;
      let bU = null;
      var CU;
      VU || dU ? AU && MU ? bU = {
        key: `${AD}islandsCoopDeleteMembers`
      } : AU && aU && (bU = {
        key: `${AD}islandsCoopKeepOwn`
      }) : bU = {
        key: null !== (CU = sU.baf2CoopLeft) && void 0 !== CU && CU.length ? `${AD}islandsCoopManageThereClaim` : `${AD}islandsCoopManageThere`
      };
      return {
        ...vU,
        rename: GD(!0, pU.rename && VU),
        delete: GD(!dU, hU.delete && !MU && !aU),
        deleteWaits: vU.deleteWaits && !MU && !aU,
        people: "enabled",
        peopleLabel: "players",
        unshare: GD(VU && dU && !MU, pU.change),
        remove: VU,
        note: bU
      }
    }

    function tD(UU) {
      var pU;
      const aU = UU.baf2IslandCoop;
      if ("owner" !== (null === aU || void 0 === aU ? void 0 : aU.baf2CoopRole) || void 0 !== aU.baf2CoopState || null === (pU = aU.baf2CoopLeft) || void 0 === pU || !pU.length) return null;
      const EU = UU.baf2IslandActive && aU.baf2CoopManageHere;
      return {
        left: aU.baf2CoopLeft,
        claim: EU,
        goThere: !EU && aU.baf2CoopManageHere
      }
    }

    function JD(UU) {
      return 1 === UU ? [`${AD}islandsLeftItemsOne`] : [`${AD}islandsLeftItems`, {
        count: String(UU)
      }]
    }

    function yD(UU) {
      return UU.baf2CoopMembers.length >= UU.baf2CoopMax
    }

    function kD(UU, pU) {
      const aU = UU.baf2IslandCoop;
      return aU && yD(aU) || null !== pU ? void 0 : UU.baf2IslandInvitable
    }

    function oD(UU, pU) {
      const aU = UU.baf2IslandCoop;
      return aU && yD(aU) ? {
        key: `${AD}islandsCoopFull`,
        params: {
          max: String(aU.baf2CoopMax)
        }
      } : void 0 !== UU.baf2IslandInvitable && null === pU || aU && !aU.baf2CoopManageHere ? null : "degraded" === pU || "stuck" === pU ? {
        key: `${AD}islandsInviteNotLoaded`
      } : null === pU || hp(pU) || FD(pU) ? {
        key: `${AD}islandsInviteGoThere`
      } : {
        key: `${AD}islandsInviteBusy`
      }
    }

    function gD(UU, pU, aU, EU) {
      return (null !== UU && void 0 !== UU ? UU : []).filter((UU => pU + UU.baf2InviteLeftMs > aU && !EU.has(UU.baf2InviteId)))
    }

    function mD(UU, pU, aU, EU, cU) {
      return aU ? {
        join: !1,
        note: {
          key: `${AD}islandsJoinTooMany`,
          params: {
            max: String(EU)
          }
        }
      } : UU.baf2InvitePlayers >= cU ? {
        join: !1,
        note: {
          key: `${AD}islandsJoinFull`
        }
      } : {
        join: pU.switch,
        note: null
      }
    }

    function wD(UU, pU, aU) {
      return void 0 !== UU && pU < UU.answer && aU - UU.atMs < gc.c
    }
    var OD = aU(4855),
      Uv = aU(1685);
    const pv = "buildAFactory2Game:";

    function av(UU, pU) {
      return {
        onKeyDown: aU => {
          aU.stopPropagation(), (0, Uv.c)(aU.nativeEvent) || ("Enter" === aU.key ? (aU.preventDefault(), UU()) : "Escape" === aU.key && (aU.preventDefault(), pU()))
        }
      }
    }

    function Ev(UU) {
      return {
        onKeyDown: pU => {
          "Escape" !== pU.key || pU.nativeEvent.isComposing || (pU.preventDefault(), pU.stopPropagation(), UU())
        }
      }
    }

    function cv(UU) {
      UU.currentTarget.select()
    }

    function Xv(UU, pU) {
      (0, EU.useEffect)((() => {
        var aU;
        UU && (null === (aU = pU.current) || void 0 === aU || aU.scrollIntoView({
          block: "nearest"
        }))
      }), [UU, pU])
    }

    function dv(UU, pU, aU, EU) {
      if (!UU || UU.height <= 0 || UU.right <= pU.left || UU.left >= pU.right) return null;
      const cU = Math.max(EU, UU.bottom + 8);
      return {
        marginTop: Math.round(cU - EU),
        maxHeight: Math.max(0, Math.floor(aU - cU - EU))
      }
    }

    function Hv(UU) {
      const [pU, aU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        const pU = document.querySelector(".UiRequests"),
          EU = UU.current;
        if (!pU || !EU || "undefined" === typeof ResizeObserver) return;
        const cU = () => {
          const UU = pU.getBoundingClientRect(),
            cU = EU.getBoundingClientRect(),
            XU = EU.parentElement,
            dU = XU && parseFloat(getComputedStyle(XU).paddingTop) || 0,
            HU = dv(UU, cU, window.innerHeight, dU);
          aU((UU => (null === UU || void 0 === UU ? void 0 : UU.marginTop) === (null === HU || void 0 === HU ? void 0 : HU.marginTop) && (null === UU || void 0 === UU ? void 0 : UU.maxHeight) === (null === HU || void 0 === HU ? void 0 : HU.maxHeight) ? UU : HU))
        };
        cU();
        const XU = new ResizeObserver(cU);
        XU.observe(pU);
        const dU = (0, OD.k)(cU);
        return () => {
          XU.disconnect(), dU()
        }
      }), [UU]), pU
    }

    function sv() {
      (0, EU.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function hv(UU) {
      (0, EU.useEffect)((() => {
        var pU;
        null === (pU = UU.current) || void 0 === pU || pU.focus()
      }), [UU])
    }

    function Dv(UU) {
      const [pU, aU] = (0, EU.useState)(Date.now);
      return (0, EU.useEffect)((() => {
        const pU = window.setInterval((() => {
          aU(Date.now())
        }), UU);
        return () => {
          window.clearInterval(pU)
        }
      }), [UU]), pU
    }

    function vv(UU) {
      let {
        tier: pU,
        t: aU
      } = UU;
      const {
        kind: EU,
        short: cU
      } = bU(pU), XU = MU(pU, KU), dU = aU(`${pv}${XU.key}`, {
        ...XU.params,
        name: aU(`${pv}${CU(pU).nameKey}`)
      });
      return (0, jX.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, jX.jsx)("span", {
          className: Nc()("Baf2IslandTierPip", {
            Stage: "tier" !== EU
          }),
          "aria-hidden": "true",
          children: cU
        }), dU]
      })
    }

    function Av(UU) {
      let {
        note: pU,
        className: aU,
        t: EU
      } = UU;
      return (0, jX.jsx)("p", {
        className: Nc()("Baf2IslandNote", aU),
        children: LD(EU, pU.key, pU.names, pU.params)
      })
    }
    const nv = "buildAFactory2Game:";

    function Mv(UU) {
      let {
        message: pU,
        arrivedAtMs: aU,
        close: cU,
        leave: XU
      } = UU;
      const dU = XH(),
        {
          t: HU
        } = (0, jc.J)(),
        sU = Dv(1e3),
        hU = (0, EU.useRef)(null);
      sv(), (0, EU.useEffect)((() => {
        var UU;
        null === (UU = hU.current) || void 0 === UU || UU.focus()
      }), []);
      const DU = CD(aU, pU.baf2TransferInMs, sU),
        vU = aU + pU.baf2TransferInMs - 1e3,
        [AU, nU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        const UU = window.setTimeout((() => {
          nU(vU)
        }), Math.max(0, vU - Date.now()));
        return () => {
          window.clearTimeout(UU)
        }
      }), [vU]);
      const MU = AU === vU || sU >= vU,
        KU = pU.baf2TransferIsland,
        VU = pU.baf2TransferOwner;
      return (0, jX.jsx)(td.e, {
        close: cU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jX.jsxs)("section", {
          ref: hU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === VU ? LD(HU, `${nv}islandsTransferOwn`, {
                  island: KU
                }) : LD(HU, `${nv}islandsTransfer`, {
                  island: KU,
                  owner: VU
                })
              }), (0, jX.jsx)("p", {
                children: MU ? HU(`${nv}islandsTransferNow`) : HU(`${nv}islandsTransferIn`, {
                  time: SX(HU, DU)
                })
              })]
            }), (0, jX.jsx)(Jd.f, {
              ariaLabel: HU(`${nv}islandsClose`),
              onClick: cU
            })]
          }), !MU && (0, jX.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, jX.jsx)("p", {
              className: "Baf2TransferNote",
              children: HU(`${nv}islandsTransferNote`)
            }), (0, jX.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, jX.jsx)(Jd.c, {
                onClick: () => {
                  dU.send(sp, {
                    baf2CoopAction: "stay"
                  }), XU()
                },
                children: HU(`${nv}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Kv = aU(2010),
      Vv = aU(1493),
      bv = aU.n(Vv);
    const Cv = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);

    function rv(UU, pU, aU) {
      return 1 !== aU && Cv.has(UU) ? ic(pU) : null
    }
    const Tv = "buildAFactory2Game:",
      fv = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Wv(UU, pU, aU) {
      return void 0 === pU ? aU : "string" === typeof pU ? pU : Array.isArray(pU) ? pU.map((pU => "string" === typeof pU ? pU : "translationKey" in pU ? UU(pU.translationKey) : "")).join("") : UU(pU.translationKey)
    }

    function qv(UU, pU) {
      var aU;
      return pU.length < 2 ? null !== (aU = pU[0]) && void 0 !== aU ? aU : "" : UU(`${Tv}listAnd`, {
        rest: pU.slice(0, -1).join(UU(`${Tv}listComma`)),
        last: pU[pU.length - 1]
      })
    }

    function lv(UU) {
      const pU = {};
      for (const [aU, EU] of Object.entries(null !== UU && void 0 !== UU ? UU : {})) pU[aU] = EU < 0 ? GX(EU) : EU.toLocaleString("en-US");
      return pU
    }

    function Rv(UU, pU) {
      const aU = pU ? "touch" : "mouse";
      return {
        use: UU(`${Tv}lookUse_${aU}`),
        Use: UU(`${Tv}lookUseStart_${aU}`)
      }
    }
    const Fv = (0, EU.memo)((function(UU) {
      let {
        item: pU
      } = UU;
      return (0, jX.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, jX.jsx)(Qc.d, {
          itemName: pU,
          amount: 0
        })
      })
    }));

    function Pv(UU) {
      let {
        label: pU,
        percent: aU,
        progress: EU
      } = UU;
      return (0, jX.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, jX.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${pU}: ${EU}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": aU,
          children: (0, jX.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${aU}%`
            }
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: EU
        })]
      })
    }

    function Iv(UU) {
      let {
        chips: pU
      } = UU;
      return (0, jX.jsx)("span", {
        className: "Baf2QuestChips",
        children: pU.map((UU => {
          let [pU, aU, EU] = UU;
          const cU = aU >= EU;
          return (0, jX.jsxs)("span", {
            className: Nc()("Baf2QuestChip", {
              Met: cU
            }),
            children: [(0, jX.jsx)(Fv, {
              item: pU
            }), (0, jX.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: cU ? `\u2713${EU}` : `${aU}/${EU}`
            })]
          }, pU)
        }))
      })
    }

    function Zv(UU, pU) {
      const {
        key: aU,
        params: EU
      } = MU(pU, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return UU(`${Tv}${aU}`, {
        ...EU,
        name: UU(`${Tv}${CU(pU).nameKey}`)
      })
    }

    function xv(UU) {
      let {
        core: pU,
        t: aU
      } = UU;
      const [EU, cU] = pU, XU = cU > 0 ? Math.floor(100 * EU / cU) : 100;
      return (0, jX.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": aU(`${Tv}questCoreLabel`, {
          have: String(EU),
          need: String(cU)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": XU,
        children: [(0, jX.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: aU(`${Tv}questCore`, {
            percent: String(XU)
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, jX.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${XU}%`
            }
          })
        })]
      })
    }

    function zv(UU) {
      let {
        rows: pU,
        t: aU
      } = UU;
      const EU = pU.filter((UU => UU.done)).length;
      return (0, jX.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": aU(`${Tv}questStepsProgress`, {
          done: String(EU),
          total: String(pU.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": pU.length,
        "aria-valuenow": EU,
        children: pU.map((UU => (0, jX.jsx)("span", {
          className: Nc()("Baf2QuestSegment", {
            Done: UU.done,
            Current: UU.current
          })
        }, UU.id)))
      })
    }
    const Bv = (0, EU.memo)(Yv, uv);

    function uv(UU, pU) {
      const aU = aU => UU.view.itemNames[aU] === pU.view.itemNames[aU];
      return UU.t === pU.t && UU.extra === pU.extra && (null === UU.row.item || aU(UU.row.item)) && UU.row.madeFor.every(aU) && UU.row.also.every(aU) && bv()(UU.row, pU.row)
    }

    function Yv(UU) {
      let {
        row: pU,
        view: aU,
        t: EU,
        extra: cU
      } = UU;
      const {
        isTouchScreen: XU
      } = (0, xc.o)(["isTouchScreen"]), dU = pU.item ? rv(pU.key, pU.item, pU.total) : null, HU = dU ? EU(dU) : pU.item ? Wv(EU, aU.itemNames[pU.item], pU.item) : "", sU = pU.also.map((UU => Wv(EU, aU.itemNames[UU], UU))), hU = sU.join(", "), DU = qv(EU, [HU, ...sU]), vU = EU(`${Tv}${pU.key}`, {
        ...Rv(EU, XU),
        ...lv(pU.params),
        item: HU,
        also: hU,
        itemList: DU,
        total: String(pU.total)
      }), [AU, ...nU] = vU.split("\n"), MU = pU.total > 1 && !pU.done && !pU.away;
      return (0, jX.jsxs)("li", {
        className: Nc()("Baf2QuestStep", {
          Done: pU.done,
          Current: pU.current,
          JustFinished: pU.justFinished,
          Away: pU.away
        }),
        children: [!pU.done && null !== pU.item && (0, jX.jsx)(Fv, {
          item: pU.item
        }), (pU.done || null === pU.item) && (0, jX.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: pU.done ? "\u2713" : "\u25cb"
        }), (0, jX.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jX.jsx)("strong", {
            children: AU
          }), nU.length > 0 && (0, jX.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: nU.join(" ")
          }), !pU.done && pU.madeFor.length > 0 && (0, jX.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: EU("buildAFactory2Game:questRowFor", {
              items: pU.madeFor.map((UU => Wv(EU, aU.itemNames[UU], UU))).join(" \u2192 ")
            })
          }), MU && (0, jX.jsx)(Pv, {
            label: AU,
            percent: Math.round(100 * pU.amount / pU.total),
            progress: `${pU.amount.toLocaleString("en-US")}/${pU.total.toLocaleString("en-US")}`
          }), !pU.done && !pU.away && pU.chips && pU.chips.length > 0 && (0, jX.jsx)(Iv, {
            chips: pU.chips
          }), cU]
        })]
      })
    }
    const Nv = "buildAFactory2Game:",
      Lv = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Gv = {
        on: `${Nv}tutorialButtonOn`,
        hud: `${Nv}tutorialButtonHud`,
        off: `${Nv}tutorialButtonOff`
      },
      Sv = {
        on: `${Nv}tutorialPickedOn`,
        hud: `${Nv}tutorialPickedHud`,
        off: `${Nv}tutorialPickedOff`
      };
    class iv {
      constructor(UU, pU, aU) {
        this.requests = UU, this.quests = pU, this.toasts = aU
      }
      next() {
        const UU = BU(this.quests.get().tutorial),
          pU = this.quests.setTutorial(UU);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: UU,
          baf2TutorialSeq: pU
        }), this.toasts.show({
          baf2ToastText: [(0, yU.ld)({
            translationKey: Sv[UU]
          }, yU.y.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function jv(UU, pU) {
      let aU = null,
        EU = () => {};
      const cU = pU => {
        var cU;
        let {
          tutorial: XU,
          tutorialKnown: dU
        } = pU;
        (null === (cU = aU) || void 0 === cU ? void 0 : cU.tutorial) === XU && aU.tutorialKnown === dU || (aU = {
          tutorial: XU,
          tutorialKnown: dU
        }, EU = (0, Ic.s)({
          id: "baf2Tutorial",
          order: -1,
          labelKey: Gv[XU],
          icon: {
            kind: "icon",
            name: Lv[XU]
          },
          iconOnly: !0,
          disabled: !dU,
          className: "Baf2TutorialButton",
          onClick: () => {
            UU.next()
          }
        }))
      };
      cU(pU.get());
      const XU = kc.n.subscribe(mc, cU);
      return () => {
        kc.n.unsubscribe(XU), EU()
      }
    }

    function ev(UU, pU) {
      let [aU, EU] = pU;
      return UU(`${Tv}${aU}`, lv(EU))
    }

    function Qv(UU) {
      let [pU, aU] = UU;
      return pU + JSON.stringify(aU)
    }

    function tv(UU) {
      let {
        goal: pU,
        t: aU
      } = UU;
      return pU ? (0, jX.jsx)("span", {
        className: "Baf2BookGoal",
        children: aU(`${Tv}${pU}`)
      }) : null
    }

    function Jv(UU) {
      let {
        view: pU,
        t: aU
      } = UU;
      if (!pU.name) return null;
      const EU = dX(pU.rows);
      return (0, jX.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, jX.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: aU(`${Tv}currentQuest`)
        }), (0, jX.jsx)("strong", {
          className: "Baf2BookTitle",
          children: ev(aU, pU.name)
        }), (0, jX.jsx)(tv, {
          goal: pU.goal,
          t: aU
        }), EU.length > 1 && (0, jX.jsx)(zv, {
          rows: EU,
          t: aU
        }), (0, jX.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: pU.rows.map((UU => (0, jX.jsx)(Bv, {
            row: UU,
            view: pU,
            t: aU
          }, UU.id)))
        }), pU.reward && (0, jX.jsxs)("span", {
          className: "Baf2BookReward",
          children: [aU(`${Tv}questReward`), (0, jX.jsx)(Fv, {
            item: pU.reward
          }), Wv(aU, pU.itemNames[pU.reward], pU.reward)]
        })]
      })
    }

    function yv(UU) {
      let {
        quest: pU,
        upcoming: aU,
        t: EU
      } = UU;
      return (0, jX.jsxs)("li", {
        className: Nc()("Baf2BookQuest", {
          Done: pU[3],
          Upcoming: aU
        }),
        children: [(0, jX.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: pU[3] ? "\u2713" : "\u25cb"
        }), (0, jX.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, jX.jsx)("strong", {
            className: "Baf2BookTitle",
            children: ev(EU, pU)
          }), (0, jX.jsx)(tv, {
            goal: pU[2],
            t: EU
          })]
        })]
      })
    }

    function kv(UU) {
      let {
        done: pU,
        total: aU,
        t: EU
      } = UU;
      const cU = aU > 0 ? Math.round(100 * pU / aU) : 0,
        XU = EU(`${Tv}questBookChapterProgress`, {
          done: String(pU),
          total: String(aU)
        });
      return (0, jX.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, jX.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": XU,
          "aria-valuemin": 0,
          "aria-valuemax": aU,
          "aria-valuenow": pU,
          children: (0, jX.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${cU}%`
            }
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2BookProgressText",
          children: XU
        })]
      })
    }

    function ov(UU) {
      let {
        view: pU,
        tier: aU,
        quests: EU,
        t: cU
      } = UU;
      const XU = aU === pU.tier,
        dU = (null !== EU && void 0 !== EU ? EU : []).filter((UU => !UU[4])),
        HU = (null !== EU && void 0 !== EU ? EU : []).filter((UU => UU[4])),
        sU = dU.filter((UU => UU[3])).length,
        hU = XU && pU.name ? Qv(pU.name) : null,
        DU = dU.findIndex((UU => !UU[3] && Qv(UU) === hU));
      return (0, jX.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, jX.jsx)("h3", {
            children: Zv(cU, aU)
          }), dU.length > 0 && (0, jX.jsx)(kv, {
            done: sU,
            total: dU.length,
            t: cU
          }), XU && pU.core && (0, jX.jsx)(xv, {
            core: pU.core,
            t: cU
          })]
        }), (0, jX.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === EU && XU && (0, jX.jsx)(Jv, {
            view: pU,
            t: cU
          }), dU.map(((UU, aU) => aU === DU ? (0, jX.jsx)(Jv, {
            view: pU,
            t: cU
          }, Qv(UU)) : (0, jX.jsx)(yv, {
            quest: UU,
            upcoming: !UU[3],
            t: cU
          }, Qv(UU))))]
        }), XU && pU.side && (0, jX.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, jX.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: cU(`${Tv}questSide`)
          }), (0, jX.jsx)("strong", {
            className: "Baf2BookTitle",
            children: ev(cU, pU.side.name)
          }), (0, jX.jsx)(tv, {
            goal: pU.side.goal,
            t: cU
          }), (0, jX.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, jX.jsx)(Bv, {
              row: pU.side.row,
              view: pU,
              t: cU
            })
          })]
        }), HU.length > 0 && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: cU(`${Tv}questBookSidesDone`)
          }), (0, jX.jsx)("ol", {
            className: "Baf2BookQuests",
            children: HU.map((UU => (0, jX.jsx)(yv, {
              quest: UU,
              upcoming: !1,
              t: cU
            }, Qv(UU))))
          })]
        })]
      })
    }

    function gv(UU) {
      var pU, aU, XU;
      let {
        store: dU,
        tutorial: HU,
        close: sU
      } = UU;
      const {
        t: hU
      } = (0, jc.J)(), vU = (0, Kv.e)(mc, dU.get()), AU = null !== (pU = vU.tier) && void 0 !== pU ? pU : 1, [nU, MU] = (0, EU.useState)(null), KU = (null === nU || void 0 === nU ? void 0 : nU.at) === AU ? nU.tier : AU, CU = (0, EU.useRef)(null), rU = null !== vU.chapters;
      (0, EU.useEffect)((() => {
        var UU;
        CU.current && (CU.current.scrollTop = 0);
        const pU = null === (UU = CU.current) || void 0 === UU ? void 0 : UU.querySelector(".Baf2BookQuest.Current");
        if (CU.current && pU) {
          const UU = pU.getBoundingClientRect().bottom - CU.current.getBoundingClientRect().bottom;
          UU > 0 && (CU.current.scrollTop += Math.min(UU, pU.getBoundingClientRect().top - CU.current.getBoundingClientRect().top))
        }
      }), [KU, rU]);
      const TU = null === (aU = vU.chapters) || void 0 === aU ? void 0 : aU.find((UU => {
        let [pU] = UU;
        return pU === KU
      }));
      return (0, jX.jsx)(td.e, {
        close: sU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: fv,
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: hU(`${Tv}questBookTitle`)
            }), (0, jX.jsx)(Jd.j, {
              className: "Baf2BookTutorialButton",
              disabled: !vU.tutorialKnown,
              ariaLabel: hU(Gv[vU.tutorial]),
              title: hU(Gv[vU.tutorial]),
              onClick: () => {
                HU.next()
              },
              children: (0, jX.jsx)(ec.d, {
                name: Lv[vU.tutorial]
              })
            }), (0, jX.jsx)(Jd.f, {
              onClick: sU
            })]
          }), (0, jX.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": hU(`${Tv}questBookChapters`),
            "data-pad-initial-area": !0,
            children: cU.slice(0, DU()).map(((UU, pU) => {
              const aU = pU + 1,
                {
                  kind: EU,
                  short: cU
                } = bU(aU),
                XU = VU(aU, AU),
                dU = XU ? hU(`${Tv}coreAtomicHidden`) : Zv(hU, aU);
              return (0, jX.jsx)("li", {
                children: (0, jX.jsx)("button", {
                  type: "button",
                  className: Nc()({
                    Stage: "tier" !== EU,
                    Atomic: "atomic" === EU,
                    Current: aU === AU,
                    Selected: aU === KU
                  }),
                  disabled: aU > AU,
                  "aria-pressed": aU === KU,
                  "aria-label": dU,
                  title: XU ? void 0 : dU,
                  onClick: () => {
                    MU({
                      tier: aU,
                      at: AU
                    })
                  },
                  children: XU ? "?" : cU
                })
              }, UU.nameKey)
            }))
          }), (0, jX.jsxs)("div", {
            ref: CU,
            className: "Baf2BookBody",
            children: [EX(vU) && KU === AU && (0, jX.jsx)("p", {
              className: "Baf2BookEmpty",
              children: hU(`${Tv}questBookAllDone`)
            }), (0, jX.jsx)(ov, {
              view: vU,
              tier: KU,
              quests: null !== (XU = null === TU || void 0 === TU ? void 0 : TU[1]) && void 0 !== XU ? XU : null,
              t: hU
            })]
          })]
        })
      })
    }
    const mv = "buildAFactory2Game:";

    function wv(UU) {
      let {
        tiers: pU,
        from: aU,
        tier: EU,
        shown: cU,
        mM: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = pU.map(((UU, pU) => {
        const HU = aU + pU,
          {
            kind: sU,
            short: hU
          } = bU(HU),
          DU = VU(HU, EU);
        return (0, jX.jsx)("li", {
          children: (0, jX.jsx)("button", {
            type: "button",
            className: Nc()({
              Stage: "tier" !== sU,
              Silhouette: DU,
              Reached: HU <= EU,
              Current: HU === EU,
              Next: HU === EU + 1,
              Selected: HU === cU
            }),
            disabled: DU,
            "aria-pressed": HU === cU,
            "aria-label": DU ? dU(`${mv}coreAtomicHidden`) : void 0,
            title: DU ? void 0 : dU(`${mv}${UU.nameKey}`),
            onClick: () => {
              XU(HU)
            },
            children: DU ? "?" : hU
          })
        }, UU.nameKey)
      }));
      return (0, jX.jsx)(jX.Fragment, {
        children: HU
      })
    }

    function Ov(UU) {
      let {
        id: pU,
        label: aU,
        tiers: EU,
        from: cU,
        ...XU
      } = UU;
      return (0, jX.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, jX.jsx)("span", {
          id: pU,
          className: "Baf2CoreLadderLabel",
          children: aU
        }), (0, jX.jsx)("ol", {
          "aria-labelledby": pU,
          children: (0, jX.jsx)(wv, {
            ...XU,
            tiers: EU,
            from: cU
          })
        })]
      })
    }

    function UA(UU) {
      const {
        t: pU
      } = (0, jc.J)(), aU = cU.findIndex((UU => void 0 !== UU.stage)), EU = cU.findIndex((UU => void 0 !== UU.reactorTier)), XU = aU < 0 ? cU : cU.slice(0, aU), dU = aU < 0 ? [] : cU.slice(aU, EU < 0 ? void 0 : EU), sU = EU < 0 || !HU() ? [] : cU.slice(EU);
      return (0, jX.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, jX.jsx)(Ov, {
          ...UU,
          id: "baf2CoreTiersLabel",
          label: pU(`${mv}coreTiersLabel`),
          tiers: XU,
          from: 1
        }), dU.length > 0 && (0, jX.jsx)(Ov, {
          ...UU,
          id: "baf2CoreStagesLabel",
          label: pU(`${mv}coreStagesLabel`),
          tiers: dU,
          from: aU + 1
        }), sU.length > 0 && (0, jX.jsx)(Ov, {
          ...UU,
          id: "baf2CoreAtomicLabel",
          label: pU(`${mv}coreAtomicLabel`),
          tiers: sU,
          from: EU + 1
        })]
      })
    }
    const pA = "buildAFactory2Game:";

    function aA(UU) {
      let {
        item: pU,
        itemNames: aU,
        children: EU
      } = UU;
      return (0, jX.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jX.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, jX.jsx)(tc.c, {
          text: aU[pU]
        }), EU]
      })
    }

    function EA(UU) {
      const pU = new Map;
      for (const {
          block: EU
        }
        of UU.newDeposits) {
        var aU;
        pU.set(EU, (null !== (aU = pU.get(EU)) && void 0 !== aU ? aU : 0) + 1)
      }
      return [...pU]
    }

    function cA(UU) {
      let {
        value: pU,
        label: aU,
        more: EU
      } = UU;
      return (0, jX.jsxs)("li", {
        children: [(0, jX.jsx)("strong", {
          children: pU
        }), (0, jX.jsx)("span", {
          children: aU
        }), EU > 0 && (0, jX.jsxs)("em", {
          children: ["+", EU]
        })]
      })
    }

    function XA(UU) {
      let {
        items: pU,
        itemNames: aU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), [XU, dU] = (0, EU.useState)(null), HU = null !== XU && pU.includes(XU) ? XU : null;
      return (0, jX.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, jX.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: cU(`${pA}coreRewardUnlocks`)
        }), (0, jX.jsx)("ul", {
          children: pU.map((UU => (0, jX.jsx)("li", {
            children: (0, jX.jsx)("button", {
              type: "button",
              className: Nc()("Baf2PanelIcon", {
                Picked: UU === HU
              }),
              title: (0, fX.h)(cU, UU),
              "aria-label": (0, fX.h)(cU, UU),
              "aria-pressed": UU === HU,
              onClick: () => {
                dU(UU === HU ? null : UU)
              },
              children: (0, jX.jsx)(Qc.d, {
                itemName: UU,
                amount: 0
              })
            })
          }, UU)))
        }), (0, jX.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== HU && (0, jX.jsxs)(jX.Fragment, {
            children: [(0, jX.jsx)(tc.c, {
              text: aU[HU]
            }), " \xb7 ", (0, jX.jsx)(tc.c, {
              text: aU[IU(HU)]
            })]
          }), null === HU && cU(`${pA}coreRecipeTap`)]
        })]
      })
    }

    function dA(UU) {
      var pU, aU;
      let {
        def: EU,
        tier: cU,
        itemNames: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = cU > 1 ? CU(cU - 1) : void 0, sU = Math.round(2 * EU.islandRadius), hU = HU ? Math.round(2 * HU.islandRadius) : sU, DU = cU >= 3 ? ZE(cU) : null;
      return (0, jX.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, jX.jsxs)("ul", {
          className: Nc()("Baf2CoreStats", {
            Four: null !== DU
          }),
          children: [(0, jX.jsx)(cA, {
            value: `${sU}\xd7${sU}`,
            label: dU(`${pA}coreStatIsland`),
            more: sU - hU
          }), (0, jX.jsx)(cA, {
            value: String(EU.machineAllowance),
            label: dU(`${pA}coreStatMachines`),
            more: EU.machineAllowance - (null !== (pU = null === HU || void 0 === HU ? void 0 : HU.machineAllowance) && void 0 !== pU ? pU : EU.machineAllowance)
          }), (0, jX.jsx)(cA, {
            value: String(EU.beltAllowance),
            label: dU(`${pA}coreStatBelts`),
            more: EU.beltAllowance - (null !== (aU = null === HU || void 0 === HU ? void 0 : HU.beltAllowance) && void 0 !== aU ? aU : EU.beltAllowance)
          }), null !== DU && (0, jX.jsx)(cA, {
            value: String(DU),
            label: dU(`${pA}coreStatStorage`),
            more: DU - (HU ? ZE(cU - 1) : DU)
          })]
        }), EU.reward && (0, jX.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jX.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: dU(`${pA}coreRewardItem`)
          }), (0, jX.jsx)(aA, {
            item: EU.reward,
            itemNames: XU
          })]
        }), EU.newDeposits.length > 0 && (0, jX.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jX.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: dU(EU.newDeposits.length > 1 ? `${pA}coreRewardDeposits` : `${pA}coreRewardDeposit`)
          }), EA(EU).map((UU => {
            let [pU, aU] = UU;
            return (0, jX.jsx)(aA, {
              item: pU,
              itemNames: XU,
              children: aU > 1 && ` \xd7${aU}`
            }, pU)
          }))]
        }), EU.unlocks.length > 0 && (0, jX.jsx)(XA, {
          items: EU.unlocks,
          itemNames: XU
        }), (0, jX.jsx)(HA, {
          tier: cU
        })]
      })
    }

    function HA(UU) {
      let {
        tier: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), EU = Fc[pU];
      if (!EU) return null;
      const cU = Rc(pU, 0, 0).barrierMax !== Rc(pU - 1, 0, 0).barrierMax;
      return (0, jX.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jX.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: cU ? bc.Chestplate : Vc,
            amount: 0
          })
        }), aU(`${pA}gearPerkLine`, {
          perk: aU(`${pA}${EU}`)
        })]
      })
    }

    function sA(UU, pU) {
      return null === UU ? pU : UU.value
    }

    function hA(UU, pU, aU) {
      return {
        value: UU,
        atMs: aU,
        armed: !Object.is(UU, pU)
      }
    }

    function DA(UU, pU, aU, EU) {
      return null === UU || aU - UU.atMs >= EU ? null : Object.is(UU.value, pU) ? UU.armed ? null : UU : UU.armed ? UU : {
        ...UU,
        armed: !0
      }
    }

    function vA(UU, pU, aU, EU) {
      var cU;
      let XU = null;
      for (const [dU, HU] of UU) {
        const cU = DA(HU, pU(dU), aU, EU);
        cU !== HU && (XU ??= new Map(UU), null === cU ? XU.delete(dU) : XU.set(dU, cU))
      }
      return null !== (cU = XU) && void 0 !== cU ? cU : UU
    }

    function AA(UU, pU) {
      const aU = pU.filter((pU => {
        var aU;
        return !1 !== (null === (aU = UU.get(pU)) || void 0 === aU ? void 0 : aU.value)
      }));
      for (const [EU, cU] of UU) cU.value && !pU.includes(EU) && aU.push(EU);
      return aU
    }

    function nA(UU, pU) {
      const [aU, cU] = (0, EU.useState)((() => new Map)), XU = () => {
        cU((pU => vA(pU, UU, Date.now(), gc.c)))
      };
      (0, EU.useEffect)((() => {
        XU()
      }), [pU]), (0, EU.useEffect)((() => {
        if (0 === aU.size) return;
        const UU = Math.min(...[...aU.values()].map((UU => UU.atMs))),
          pU = setTimeout(XU, Math.max(0, UU + gc.c - Date.now()) + 1);
        return () => {
          clearTimeout(pU)
        }
      }), [aU, pU]);
      return [aU, (pU, aU) => {
        cU((EU => {
          const cU = new Map(EU);
          return cU.set(pU, hA(aU, UU(pU), Date.now())), cU
        }))
      }]
    }

    function MA(UU) {
      var pU;
      const [aU, EU] = nA((() => UU), UU);
      return [sA(null !== (pU = aU.get("")) && void 0 !== pU ? pU : null, UU), UU => {
        EU("", UU)
      }]
    }

    function KA(UU) {
      const [pU, aU] = nA((pU => UU.includes(pU)), UU);
      return [AA(pU, UU), aU]
    }
    const VA = "buildAFactory2Game:";

    function bA(UU) {
      let {
        message: pU,
        itemNames: aU
      } = UU;
      const cU = XH(),
        {
          t: XU
        } = (0, jc.J)(),
        [dU, HU] = (0, EU.useState)(!1),
        [sU, hU] = KA(pU.baf2CoreBankPaused),
        DU = new Set(sU),
        vU = [...pU.baf2CoreBanked];
      for (const EU of DU) vU.some((UU => {
        let [pU] = UU;
        return pU === EU
      })) || vU.push([EU, 0]);
      return 0 === vU.length ? null : (0, jX.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, jX.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": dU,
          onClick: () => {
            HU(!dU)
          },
          children: [(0, jX.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: XU(`${VA}coreBankedLater`)
          }), (0, jX.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: vU.map((UU => {
              let [pU, aU] = UU;
              const EU = DU.has(pU);
              return (0, jX.jsxs)("span", {
                className: Nc()({
                  Paused: EU
                }),
                title: EU ? XU(`${VA}coreBankPausedTag`) : void 0,
                children: [(0, jX.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, jX.jsx)(Qc.d, {
                    itemName: pU,
                    amount: 0
                  })
                }), aU, EU && (0, jX.jsx)(ec.d, {
                  name: "pause"
                })]
              }, pU)
            }))
          }), (0, jX.jsx)(ec.d, {
            name: dU ? "angle-up" : "angle-down"
          })]
        }), dU && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)("ul", {
            children: vU.map((UU => {
              let [pU, EU] = UU;
              const dU = DU.has(pU);
              return (0, jX.jsxs)("li", {
                children: [(0, jX.jsxs)(aA, {
                  item: pU,
                  itemNames: aU,
                  children: [(0, jX.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: EU
                  }), dU && (0, jX.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: XU(`${VA}coreBankPausedTag`)
                  })]
                }), (0, jX.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, jX.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === EU,
                    onClick: () => {
                      cU.send(fU, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: pU,
                        baf2CoreAmount: EU
                      })
                    },
                    children: XU(`${VA}coreTake`)
                  }), (0, jX.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      cU.send(fU, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: pU
                      }), hU(pU, !dU)
                    },
                    children: XU(dU ? `${VA}coreBankResume` : `${VA}coreBankStop`)
                  })]
                })]
              }, pU)
            }))
          }), (0, jX.jsx)("p", {
            className: "Baf2CoreHint",
            children: XU(`${VA}coreBankNote`)
          })]
        })]
      })
    }
    const CA = "buildAFactory2Game:";

    function rA(UU) {
      const pU = Math.max(0, Math.floor(UU));
      return `${Math.floor(pU/60)}:${String(pU%60).padStart(2,"0")}`
    }

    function TA(UU) {
      let {
        item: pU
      } = UU;
      return (0, jX.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, jX.jsx)(Qc.d, {
          itemName: pU,
          amount: 0
        })
      })
    }

    function fA() {
      return (0, jX.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, jX.jsx)(ec.d, {
          name: "bolt"
        })
      })
    }

    function WA(UU) {
      let {
        charge: pU,
        hint: aU,
        itemNames: EU
      } = UU;
      const cU = XH(),
        {
          t: XU
        } = (0, jc.J)(),
        [dU, HU, sU, hU, DU, vU, AU] = pU,
        [nU, MU] = MA(AU),
        KU = nU === AU ? vU : !nU,
        VU = hU >= DU,
        bU = dU.find((UU => {
          let [, pU, aU] = UU;
          return aU < .9 * pU
        }));
      let CU = `${CA}coreChargeWaiting`,
        rU = {};
      return VU ? CU = `${CA}coreChargeDone` : nU ? CU = `${CA}coreChargeStopped` : KU && aU ? (CU = `${CA}${aU[0]}`, rU = {
        item: (0, fX.h)(XU, aU[1])
      }) : KU && bU ? (CU = `${CA}coreChargeShort`, rU = {
        item: (0, fX.h)(XU, bU[0])
      }) : KU && HU > 0 && !sU ? CU = `${CA}coreChargePower` : KU && (CU = `${CA}coreChargeRunning`), (0, jX.jsxs)("div", {
        className: Nc()("Baf2CoreCharge", {
          Waiting: !KU && !VU,
          Done: VU
        }),
        children: [(0, jX.jsxs)("h4", {
          children: [XU(`${CA}coreChargeTitle`), (0, jX.jsx)("span", {
            children: XU(`${CA}coreChargeProgress`, {
              done: rA(hU),
              need: rA(DU)
            })
          })]
        }), (0, jX.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, jX.jsx)("div", {
            style: {
              width: 100 * Math.min(hU, DU) / DU + "%"
            }
          })
        }), (0, jX.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [dU.map((UU => {
            var pU;
            let [aU, cU, dU] = UU;
            const HU = dU >= .9 * cU;
            return (0, jX.jsxs)("li", {
              className: Nc()({
                Done: HU,
                Short: KU && !HU
              }),
              children: [(0, jX.jsx)(TA, {
                item: aU
              }), (0, jX.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, jX.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jX.jsx)(tc.c, {
                    text: null !== (pU = EU[aU]) && void 0 !== pU ? pU : aU
                  }), (0, jX.jsx)("span", {
                    children: XU(`${CA}coreChargeItem`, {
                      now: String(dU),
                      need: String(cU)
                    })
                  })]
                }), (0, jX.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, jX.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*dU/cU)}%`
                    }
                  })
                })]
              })]
            }, aU)
          })), HU > 0 && (0, jX.jsxs)("li", {
            className: Nc()("Baf2CoreChargePower", {
              Short: KU && !sU
            }),
            children: [(0, jX.jsx)(fA, {}), (0, jX.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jX.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jX.jsx)("span", {
                  children: XU(`${CA}coreChargePowerRow`, {
                    power: vp(HU)
                  })
                })
              })
            })]
          })]
        }), (0, jX.jsx)("p", {
          className: "Baf2CoreHint",
          children: XU(CU, rU)
        }), !VU && (KU || nU) && (0, jX.jsx)("button", {
          type: "button",
          className: Nc()("Baf2CoreChargeToggle", {
            Stopped: nU
          }),
          onClick: () => {
            cU.send(fU, {
              baf2CoreAction: "chargePause"
            }), MU(!nU)
          },
          children: XU(nU ? `${CA}coreChargeRestart` : `${CA}coreChargeStop`)
        })]
      })
    }

    function qA(UU) {
      let {
        charge: pU,
        reached: aU,
        itemNames: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)();
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2CoreCharge", {
          Done: aU
        }),
        children: [(0, jX.jsxs)("h4", {
          children: [cU(`${CA}coreChargeTitle`), (0, jX.jsx)("span", {
            children: cU(`${CA}coreChargeSpecTime`, {
              time: rA(pU.seconds)
            })
          })]
        }), (0, jX.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [pU.items.map((UU => {
            var pU;
            let {
              item: XU,
              amount: dU
            } = UU;
            return (0, jX.jsxs)("li", {
              className: Nc()({
                Done: aU
              }),
              children: [(0, jX.jsx)(TA, {
                item: XU
              }), (0, jX.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, jX.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jX.jsx)(tc.c, {
                    text: null !== (pU = EU[XU]) && void 0 !== pU ? pU : XU
                  }), (0, jX.jsx)("span", {
                    children: cU(`${CA}coreChargeSpecItem`, {
                      need: String(dU)
                    })
                  })]
                })
              })]
            }, XU)
          })), pU.powerPerS > 0 && (0, jX.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, jX.jsx)(fA, {}), (0, jX.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jX.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jX.jsx)("span", {
                  children: cU(`${CA}coreChargePowerRow`, {
                    power: vp(pU.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const lA = "buildAFactory2Game:";

    function RA(UU, pU, aU, EU) {
      let cU = UU;
      for (let dU = pU + 2; dU <= aU; dU++) {
        var XU;
        const UU = CU(dU).cost.find((UU => UU.item === EU)),
          pU = Math.min(cU, null !== (XU = null === UU || void 0 === UU ? void 0 : UU.amount) && void 0 !== XU ? XU : 0);
        if (dU === aU) return pU;
        cU -= pU
      }
      return 0
    }

    function FA(UU) {
      let {
        def: pU,
        reached: aU,
        banked: EU,
        itemNames: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)();
      return (0, jX.jsx)("ul", {
        className: "Baf2CoreCost",
        children: pU.cost.map((UU => {
          let {
            item: pU,
            amount: dU
          } = UU;
          const HU = aU ? 0 : EU(pU);
          return (0, jX.jsx)("li", {
            children: (0, jX.jsx)(aA, {
              item: pU,
              itemNames: cU,
              children: (0, jX.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: HU > 0 ? XU(`${lA}coreBankedFor`, {
                  amount: String(HU),
                  total: String(dU)
                }) : `\xd7${dU}`
              })
            })
          }, pU)
        }))
      })
    }

    function PA(UU, pU) {
      if (pU >= DU()) return UU(`${lA}coreMaxTier`);
      const aU = hU[pU + 1];
      return aU && !aU.startsWith("upgradeCore") ? UU(`${lA}coreGateQuest`, {
        quest: UU(`${lA}quest_${aU}`)
      }) : UU(`${lA}coreGateClosed`)
    }

    function IA() {
      const {
        t: UU
      } = (0, jc.J)(), pU = XH(), aU = (0, EU.useRef)(null), cU = (0, EU.useRef)(Date.now());
      return Xv(!0, aU), (0, jX.jsx)("div", {
        ref: aU,
        className: "Baf2CoreGrow",
        children: (0, jX.jsx)(Jd.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - cU.current >= 600 && pU.send(fU, {
              baf2CoreAction: "submit"
            })
          },
          children: UU(`${lA}coreGrow`)
        })
      })
    }

    function ZA(UU) {
      let {
        message: pU,
        itemNames: aU,
        next: EU
      } = UU;
      const cU = XH(),
        {
          t: XU
        } = (0, jc.J)(),
        dU = pU.baf2CoreTier,
        HU = pU.baf2CoreReady,
        sU = pU.baf2CoreNeeds.filter((UU => {
          let [, pU, aU, EU] = UU;
          return EU > 0 && pU < aU
        })),
        hU = pU.baf2CoreNeeds.every((UU => {
          let [, pU, aU] = UU;
          return pU >= aU
        })),
        DU = pU.baf2CoreKeep;
      return (0, jX.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [HU && (0, jX.jsx)(IA, {}), (0, jX.jsx)("h3", {
            children: XU(`${lA}coreBring`)
          }), (0, jX.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: pU.baf2CoreNeeds.map((UU => {
              let [pU, EU, dU, HU] = UU;
              return (0, jX.jsxs)("li", {
                className: Nc()({
                  Done: EU >= dU
                }),
                children: [(0, jX.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, jX.jsx)(Qc.d, {
                    itemName: pU,
                    amount: 0
                  })
                }), (0, jX.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, jX.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, jX.jsx)(tc.c, {
                      text: aU[pU]
                    }), (0, jX.jsxs)("span", {
                      children: [EU, "/", dU]
                    })]
                  }), (0, jX.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, jX.jsx)("div", {
                      style: {
                        width: 100 * EU / dU + "%"
                      }
                    }), HU > 0 && (0, jX.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * HU / dU + "%"
                      }
                    })]
                  })]
                }), HU > 0 && EU < dU && (0, jX.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    cU.send(fU, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: pU
                    })
                  },
                  children: XU(`${lA}coreDeposit`, {
                    amount: String(HU)
                  })
                })]
              }, pU)
            }))
          }), pU.baf2CoreCharge && (0, jX.jsx)(WA, {
            charge: pU.baf2CoreCharge,
            hint: pU.baf2CoreChargeHint,
            itemNames: aU
          }), !HU && sU.length > 1 && (0, jX.jsx)(Jd.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              cU.send(fU, {
                baf2CoreAction: "submit"
              })
            },
            children: XU(`${lA}coreHandOver`)
          }), !HU && void 0 !== DU && (0, jX.jsx)("p", {
            className: "Baf2CoreHint",
            children: XU(`${lA}coreKeepRest`, {
              item: (0, fX.h)(XU, DU)
            })
          }), !HU && !hU && 0 === sU.length && void 0 === DU && (0, jX.jsx)("p", {
            className: "Baf2CoreHint",
            children: XU(`${lA}coreNothingHeld`)
          }), (0, jX.jsx)(bA, {
            message: pU,
            itemNames: aU
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jX.jsx)("h3", {
            children: XU(`${lA}coreRewards`)
          }), (0, jX.jsx)(dA, {
            def: EU,
            tier: dU + 1,
            itemNames: aU
          })]
        })]
      })
    }

    function xA(UU) {
      let {
        message: pU,
        itemNames: aU,
        shown: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), XU = pU.baf2CoreTier, dU = CU(EU), HU = EU <= XU, sU = new Map(pU.baf2CoreBanked), hU = !TU(XU, WU(pU)) && EU === XU;
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2CoreBody", {
          Locked: !HU
        }),
        children: [(0, jX.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jX.jsx)("h3", {
            children: cU(HU ? `${lA}coreItTook` : `${lA}coreItNeeds`)
          }), 0 === dU.cost.length && (0, jX.jsx)("p", {
            className: "Baf2CoreHint",
            children: cU(`${lA}coreTierStart`)
          }), dU.cost.length > 0 && (0, jX.jsx)(FA, {
            def: dU,
            reached: HU,
            banked: UU => {
              var pU;
              return RA(null !== (pU = sU.get(UU)) && void 0 !== pU ? pU : 0, XU, EU, UU)
            },
            itemNames: aU
          }), dU.charge && (0, jX.jsx)(qA, {
            charge: dU.charge,
            reached: HU,
            itemNames: aU
          }), hU && (0, jX.jsxs)(jX.Fragment, {
            children: [(0, jX.jsx)("p", {
              className: "Baf2CoreHint",
              children: PA(cU, XU)
            }), (0, jX.jsx)(bA, {
              message: pU,
              itemNames: aU
            })]
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jX.jsx)("h3", {
            children: cU(HU ? `${lA}coreGave` : `${lA}coreLockedRewards`)
          }), (0, jX.jsx)(dA, {
            def: dU,
            tier: EU,
            itemNames: aU
          })]
        })]
      })
    }

    function zA(UU, pU) {
      const {
        key: aU,
        params: EU
      } = MU(pU - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return UU(`${lA}${aU}`, EU)
    }
    const BA = "buildAFactory2Game:",
      uA = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      YA = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function NA(UU) {
      let {
        view: pU,
        close: aU,
        askIslands: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), [dU, HU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        if (!dU) return;
        const UU = window.setTimeout((() => {
          HU(!1)
        }), gc.c);
        return () => {
          window.clearTimeout(UU)
        }
      }), [dU]);
      const {
        message: sU,
        itemNames: hU
      } = pU, DU = sU.baf2CoreTier, vU = CU(DU), AU = TU(DU, WU(sU)), [nU, VU] = sU.baf2CoreMachines, [bU, rU] = sU.baf2CoreBelts, fU = sU.baf2CoreStorage, qU = sU.baf2CoreReady, [lU, RU] = (0, EU.useState)(null), FU = (null === lU || void 0 === lU ? void 0 : lU.at) === DU && lU.ready === qU ? lU.tier : AU ? DU + 1 : DU;
      let PU = "coreTierLocked";
      FU <= DU ? PU = "coreTierReached" : FU === DU + 1 && (PU = "coreTierNext");
      const IU = XU(`${BA}${CU(FU).nameKey}`),
        ZU = FU === DU + 1 ? AU : null,
        xU = MU(FU, {
          tier: PU,
          stage: uA[PU],
          atomic: YA[PU]
        }),
        zU = XU(`${BA}${xU.key}`, {
          ...xU.params,
          name: IU
        }),
        BU = MU(DU, KU),
        uU = XU(`${BA}${BU.key}`, {
          ...BU.params,
          name: XU(`${BA}${vU.nameKey}`)
        });
      return (0, jX.jsx)(td.e, {
        close: aU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2CoreTitle",
                children: XU(`${BA}coreTitle`)
              }), void 0 !== sU.baf2CoreIslandName && (0, jX.jsx)("p", {
                className: "Baf2CoreIsland",
                children: sU.baf2CoreIslandName
              }), (0, jX.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, jX.jsx)("span", {
                  children: uU
                }), (0, jX.jsx)("span", {
                  className: Nc()({
                    Full: nU >= VU
                  }),
                  children: XU(`${BA}coreMachineCount`, {
                    amount: String(nU),
                    total: String(VU)
                  })
                }), (0, jX.jsx)("span", {
                  className: Nc()({
                    Full: bU >= rU
                  }),
                  children: XU(`${BA}coreBeltCount`, {
                    amount: String(bU),
                    total: String(rU)
                  })
                }), void 0 !== fU && (0, jX.jsx)("span", {
                  className: Nc()({
                    Full: fU[0] >= fU[1]
                  }),
                  children: XU(`${BA}coreStorageCount`, {
                    amount: String(fU[0]),
                    total: String(fU[1])
                  })
                })]
              })]
            }), (0, jX.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [sU.baf2CoreIslands && (0, jX.jsx)(Jd.c, {
                className: "Baf2CoreIslandsButton",
                disabled: dU,
                onClick: () => {
                  HU(!0), cU()
                },
                children: XU(`${BA}islandsOpenButton`)
              }), (0, jX.jsx)(Jd.f, {
                onClick: aU
              })]
            })]
          }), (0, jX.jsx)(UA, {
            tier: DU,
            shown: FU,
            mM: UU => {
              RU({
                tier: UU,
                at: DU,
                ready: qU
              })
            }
          }), (0, jX.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [zU, FU > DU + 1 && (0, jX.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: zA(XU, FU)
            })]
          }), 6 === FU && FU > DU && (0, jX.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: XU(`${BA}coreStagesNote`)
          }), 11 === FU && FU > DU && (0, jX.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: XU(`${BA}coreAtomicNote`)
          }), ZU && (0, jX.jsx)(ZA, {
            message: sU,
            itemNames: hU,
            next: ZU
          }), !ZU && (0, jX.jsx)(xA, {
            message: sU,
            itemNames: hU,
            shown: FU
          })]
        })
      })
    }
    const LA = {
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

    function GA(UU, pU, aU) {
      return "ruin" === UU && !aU || "owed" === UU && !pU.baf2DropOwedComet ? null : UU
    }

    function SA(UU) {
      var pU;
      if (!zU(UU.tutorial)) return null;
      const aU = UU.rows.find((UU => UU.current)),
        EU = aU ? LA[aU.key] : void 0;
      return null !== (pU = null !== EU && void 0 !== EU ? EU : UU.side ? LA[UU.side.row.key] : void 0) && void 0 !== pU ? pU : null
    }
    const iA = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: RX,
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

    function jA(UU) {
      return UU.baf2DropCometOreOnly ? "dropCometOre" : UU.baf2DropCometIsotope ? "seed" === UU.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function eA(UU) {
      const [pU, aU] = (0, EU.useState)((() => Date.now())), [cU, XU] = (0, EU.useState)(pU);
      return (0, EU.useEffect)((() => {
        const UU = Date.now();
        aU(UU), XU(UU)
      }), [UU]), (0, EU.useEffect)((() => {
        const UU = window.setInterval((() => {
          XU(Date.now())
        }), 1e4);
        return () => {
          window.clearInterval(UU)
        }
      }), []), Math.max(1, UU.baf2DropRenewMinutes - Math.floor((cU - pU) / 6e4))
    }

    function QA(UU) {
      let {
        message: pU,
        quests: aU,
        close: cU,
        leave: XU
      } = UU;
      const dU = XH(),
        {
          t: HU
        } = (0, jc.J)(),
        sU = (0, Kv.e)(mc, aU.get()),
        hU = SA(sU),
        DU = null === sU.tier || IX(sU.tier),
        vU = DU ? iA : iA.filter((UU => {
          let {
            item: pU
          } = UU;
          return pU !== RX
        })),
        [AU, nU] = (0, EU.useState)(null),
        MU = null !== AU && void 0 !== AU ? AU : !pU.baf2DropFoundSalvage && DU,
        KU = pU.baf2DropRuinDistance,
        VU = pU.baf2DropComet,
        bU = pU.baf2DropOldWorks,
        CU = pU.baf2DropGrove,
        rU = Kc(pU),
        TU = UU => {
          dU.send("baf2Drop", {
            baf2DropTo: UU
          }), XU()
        };
      let fU = HU("buildAFactory2Game:dropRuinNone");
      if (null !== KU) {
        let UU = pU.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        pU.baf2DropRuinOldWorks && (UU = "dropRuinOldWorks");
        const aU = void 0 === pU.baf2DropRuinCluster ? HU("buildAFactory2Game:dropRuinOpen") : HU("buildAFactory2Game:dropRuinCluster", {
          count: String(pU.baf2DropRuinCluster)
        });
        fU = `${HU(`buildAFactory2Game:${UU}`,{distance:String(KU)})} ${aU}`
      }
      let WU = HU("buildAFactory2Game:dropBelowDescription");
      void 0 !== pU.baf2DropBelowLook && (WU = HU("buildAFactory2Game:dropBelowLook", {
        look: HU(pU.baf2DropBelowLook)
      }));
      const qU = "buildAFactory2Game:wildsRegion_survivorGrove" === pU.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        lU = SX(HU, 60 * eA(pU)),
        RU = GA(hU, pU, null !== KU),
        FU = function(UU) {
          for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
          return Nc()("Baf2DropTile", ...aU, {
            Wanted: RU === UU
          })
        };
      return (0, jX.jsx)(td.e, {
        close: cU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jX.jsxs)("section", {
          className: Nc()("Baf2Panel Baf2DropMap", {
            Many: rU >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: HU("buildAFactory2Game:dropMapTitle")
              }), (0, jX.jsx)("p", {
                children: HU("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, jX.jsx)(Jd.f, {
              onClick: cU
            })]
          }), (0, jX.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== VU && (0, jX.jsxs)(Jd.A, {
              className: FU("comet", "Baf2DropComet"),
              onClick: () => {
                TU("comet")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropComet")
              }), (0, jX.jsx)("span", {
                children: HU(`buildAFactory2Game:${jA(pU)}`, {
                  distance: String(VU)
                })
              })]
            }), pU.baf2DropOwedComet && (0, jX.jsxs)(Jd.A, {
              className: FU("owed", "Baf2DropComet"),
              onClick: () => {
                TU("owed")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropOwedComet")
              }), (0, jX.jsx)("span", {
                children: pU.baf2DropOwedIsotope ? HU("buildAFactory2Game:dropOwedIsotopeDescription") : HU("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== pU.baf2DropOwedWaitMinutes && (0, jX.jsxs)(Jd.A, {
              className: FU("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropOwedComet")
              }), (0, jX.jsx)("span", {
                children: HU("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(pU.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, jX.jsxs)(Jd.c, {
              className: FU("below"),
              onClick: () => {
                TU("below")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropBelow")
              }), (0, jX.jsx)("span", {
                children: WU
              })]
            }), void 0 !== pU.baf2DropDigDistance && (0, jX.jsxs)(Jd.m, {
              className: FU("dig"),
              onClick: () => {
                TU("dig")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropDig")
              }), (0, jX.jsx)("span", {
                children: HU("buildAFactory2Game:dropDigDescription", {
                  distance: String(pU.baf2DropDigDistance),
                  y: GX(pU.baf2DropDigY)
                })
              })]
            }), void 0 !== CU && (0, jX.jsxs)(Jd.m, {
              className: FU("grove", "Baf2DropGrove"),
              onClick: () => {
                TU("grove")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropGrove")
              }), (0, jX.jsx)("span", {
                children: HU(`buildAFactory2Game:${qU}`, {
                  distance: String(CU)
                })
              })]
            }), (0, jX.jsxs)(Jd.j, {
              className: FU("ruin"),
              disabled: null === KU,
              onClick: () => {
                TU("ruin")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropRuin")
              }), (0, jX.jsx)("span", {
                children: fU
              })]
            }), void 0 !== bU && (0, jX.jsxs)(Jd.K, {
              className: FU("works"),
              onClick: () => {
                TU("works")
              },
              children: [(0, jX.jsx)("strong", {
                children: HU("buildAFactory2Game:dropOldWorks")
              }), (0, jX.jsx)("span", {
                children: HU("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(bU)
                })
              })]
            })]
          }), (0, jX.jsx)("p", {
            className: "Baf2DropRenew",
            children: HU("buildAFactory2Game:dropRenew", {
              time: lU
            })
          }), (0, jX.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: MU,
            onToggle: UU => {
              UU.currentTarget.open !== MU && nU(UU.currentTarget.open)
            },
            children: [(0, jX.jsx)("summary", {
              children: HU("buildAFactory2Game:dropSalvageWhat")
            }), (0, jX.jsx)("p", {
              children: HU("buildAFactory2Game:dropSalvageIntro")
            }), (0, jX.jsx)("ul", {
              children: vU.map((UU => {
                let {
                  item: pU,
                  nameKey: aU,
                  useKey: EU,
                  params: cU
                } = UU;
                return (0, jX.jsxs)("li", {
                  children: [(0, jX.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, jX.jsx)(Qc.d, {
                      itemName: pU,
                      amount: 0
                    })
                  }), (0, jX.jsxs)("span", {
                    children: [(0, jX.jsx)("strong", {
                      children: HU(aU)
                    }), ": ", HU(EU, cU)]
                  })]
                }, pU)
              }))
            })]
          })]
        })
      })
    }
    const tA = "buildAFactory2Game:";

    function JA(UU, pU) {
      return UU.sendIslandEdit(sp, {
        baf2CoopAction: "leave",
        baf2IslandId: pU.baf2IslandId
      })
    }

    function yA(UU) {
      let {
        card: pU,
        canRename: aU,
        done: cU,
        t: XU
      } = UU;
      const dU = XH(),
        [HU, sU] = (0, EU.useState)(pU.baf2IslandName),
        hU = rD(HU),
        DU = "" === hU || TD(hU),
        vU = () => {
          !DU && aU && (hU !== pU.baf2IslandName ? cU(dU.sendIslandEdit(Hp, {
            baf2IslandsAction: "rename",
            baf2IslandId: pU.baf2IslandId,
            baf2IslandName: hU
          })) : cU(null))
        },
        AU = () => {
          cU(null)
        };
      return (0, jX.jsxs)("div", {
        className: "Baf2IslandForm",
        ...Ev(AU),
        children: [(0, jX.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [XU(`${tA}islandsRenameLabel`), (0, jX.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: HU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cv,
            onChange: UU => {
              sU(UU.target.value)
            },
            ...av(vU, AU)
          })]
        }), "" === hU && (0, jX.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: XU(`${tA}islandsRenameEmpty`)
        }), TD(hU) && (0, jX.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: XU(`${tA}islandsNameReserved`)
        }), (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jX.jsx)(Jd.m, {
            disabled: DU || !aU,
            onClick: vU,
            children: XU(`${tA}islandsRenameSave`)
          }), (0, jX.jsx)(Jd.c, {
            onClick: AU,
            children: XU(`${tA}islandsCancel`)
          })]
        })]
      })
    }

    function kA(UU) {
      let {
        card: pU,
        canDelete: aU,
        done: cU,
        t: XU
      } = UU;
      const dU = XH(),
        [HU, sU] = (0, EU.useState)(""),
        hU = WD(HU, pU.baf2IslandName),
        DU = () => {
          hU && aU && cU(dU.sendIslandEdit(Hp, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: pU.baf2IslandId
          }))
        },
        vU = () => {
          cU(null)
        },
        AU = ND("name"),
        [nU, MU = ""] = XU(`${tA}islandsDeleteConfirm`, {
          name: AU
        }).split(AU);
      return (0, jX.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...Ev(vU),
        children: [(0, jX.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, jX.jsxs)("span", {
            children: [nU, (0, jX.jsx)("strong", {
              children: pU.baf2IslandName
            }), MU]
          }), (0, jX.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: HU,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cv,
            onChange: UU => {
              sU(UU.target.value)
            },
            ...av(DU, vU)
          })]
        }), tD(pU) && (0, jX.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: XU(`${tA}islandsDeleteLeftBack`)
        }), (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jX.jsx)(Jd.K, {
            disabled: !hU || !aU,
            onClick: DU,
            children: XU(`${tA}islandsDeleteForGood`)
          }), (0, jX.jsx)(Jd.c, {
            onClick: vU,
            children: XU(`${tA}islandsCancel`)
          })]
        })]
      })
    }

    function oA(UU) {
      let {
        members: pU,
        t: aU
      } = UU;
      const EU = pU.length;
      return (0, jX.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, jX.jsxs)("span", {
          children: [1 === EU ? aU(`${tA}islandsPlayersOne`) : aU(`${tA}islandsPlayers`, {
            count: String(EU)
          }), " "]
        }), pU.map(((UU, pU) => (0, jX.jsxs)("span", {
          className: Nc()("Baf2IslandMember", {
            Here: UU.baf2MemberHere
          }),
          title: UU.baf2MemberHere ? aU(`${tA}islandsPlayerHere`) : void 0,
          children: [UU.baf2MemberName, pU < EU - 1 ? ", " : ""]
        }, UU.baf2MemberKey)))]
      })
    }

    function gA(UU) {
      let {
        card: pU,
        answered: aU,
        nowMs: cU,
        t: XU
      } = UU;
      const dU = XH(),
        [HU, sU] = (0, EU.useState)(new Map),
        hU = tD(pU);
      if (!hU) return null;
      const DU = UU => {
        const aU = dU.sendIslandEdit(sp, {
          baf2CoopAction: "claim",
          baf2IslandId: pU.baf2IslandId,
          baf2LeftKey: UU
        });
        sU((pU => new Map(pU).set(UU, {
          atMs: Date.now(),
          answer: aU
        })))
      };
      return (0, jX.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, jX.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: XU(`${tA}islandsLeftTitle`)
        }), (0, jX.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: hU.left.map((UU => {
            const pU = UU.baf2LeftKey,
              EU = wD(HU.get(pU), aU, cU),
              dU = JD(UU.baf2LeftItems);
            return (0, jX.jsx)("li", {
              className: Nc()("Baf2IslandPerson", {
                Pending: EU
              }),
              children: (0, jX.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jX.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2LeftName
                }), (0, jX.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: XU(dU[0], dU[1])
                }), hU.claim && (0, jX.jsx)(Jd.m, {
                  className: "Baf2IslandPersonButton",
                  disabled: EU,
                  onClick: () => {
                    DU(pU)
                  },
                  children: XU(`${tA}islandsClaim`)
                })]
              })
            }, pU)
          }))
        }), hU.goThere && (0, jX.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: XU(`${tA}islandsClaimGoThere`)
        })]
      })
    }

    function mA(UU) {
      let {
        card: pU,
        view: aU,
        blocked: cU,
        maxIslands: XU,
        answered: dU,
        nowMs: HU,
        done: sU,
        openSocial: hU,
        t: DU
      } = UU;
      const vU = XH(),
        [AU, nU] = (0, EU.useState)(new Map),
        [MU, KU] = (0, EU.useState)(new Map),
        [VU, bU] = (0, EU.useState)(null),
        CU = (0, EU.useRef)(null);
      hv(CU);
      const rU = pU.baf2IslandId,
        TU = pU.baf2IslandCoop,
        fU = null !== TU && void 0 !== TU && TU.baf2CoopMembers.some((UU => UU.baf2MemberKey === VU)) ? VU : null,
        WU = kD(pU, cU),
        qU = oD(pU, cU),
        lU = () => {
          var UU;
          bU(null), null === (UU = CU.current) || void 0 === UU || UU.focus()
        },
        RU = UU => {
          const pU = vU.sendIslandEdit(sp, {
            baf2CoopAction: "removeMember",
            baf2IslandId: rU,
            baf2MemberKey: UU.baf2MemberKey
          });
          nU((aU => new Map(aU).set(UU.baf2MemberKey, {
            atMs: Date.now(),
            answer: pU
          }))), lU()
        },
        FU = UU => {
          const pU = vU.sendIslandEdit(sp, {
            baf2CoopAction: "invite",
            baf2IslandId: rU,
            baf2InvitableId: UU
          });
          KU((aU => new Map(aU).set(UU, {
            atMs: Date.now(),
            answer: pU
          })))
        };
      return (0, jX.jsxs)("div", {
        ref: CU,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...Ev(null === fU ? sU : lU),
        children: [TU && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: DU(`${tA}islandsPlayersTitle`, {
              count: String(TU.baf2CoopMembers.length),
              max: String(TU.baf2CoopMax)
            })
          }), (0, jX.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: TU.baf2CoopMembers.map(((UU, pU) => {
              const EU = UU.baf2MemberKey,
                cU = wD(AU.get(EU), dU, HU);
              return (0, jX.jsxs)("li", {
                className: Nc()("Baf2IslandPerson", {
                  Pending: cU
                }),
                children: [(0, jX.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, jX.jsx)("span", {
                    className: Nc()("Baf2IslandPersonName", {
                      Here: UU.baf2MemberHere
                    }),
                    children: UU.baf2MemberName
                  }), UU.baf2MemberHere && (0, jX.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: DU(`${tA}islandsPlayerHere`)
                  }), 0 === pU && (0, jX.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: DU(`${tA}islandsPlayerOwner`)
                  }), aU.remove && pU > 0 && !cU && fU !== EU && (0, jX.jsx)(Jd.O, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var UU;
                      bU(EU), null === (UU = CU.current) || void 0 === UU || UU.focus()
                    },
                    children: DU(`${tA}islandsRemove`)
                  })]
                }), fU === EU && (0, jX.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, jX.jsx)("p", {
                    children: LD(DU, `${tA}islandsRemoveConfirm`, {
                      player: UU.baf2MemberName
                    })
                  }), (0, jX.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, jX.jsx)(Jd.K, {
                      onClick: () => {
                        RU(UU)
                      },
                      children: DU(`${tA}islandsRemoveYes`)
                    }), (0, jX.jsx)(Jd.c, {
                      onClick: lU,
                      children: DU(`${tA}islandsCancel`)
                    })]
                  })]
                })]
              }, EU)
            }))
          })]
        }), (void 0 !== WU || null !== qU) && (0, jX.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: DU(`${tA}islandsInviteTitle`)
        }), !TU && (void 0 !== WU || null !== qU) && (0, jX.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: DU(`${tA}islandsInviteShareNote`)
        }), 0 === (null === WU || void 0 === WU ? void 0 : WU.length) && (0, jX.jsx)(wA, {
          openSocial: hU,
          t: DU
        }), void 0 !== WU && WU.length > 0 && (0, jX.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: WU.map((UU => {
            const pU = !0 === UU.baf2InvitableSent || wD(MU.get(UU.baf2InvitableId), dU, HU);
            return (0, jX.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, jX.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jX.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: UU.baf2InvitableName
                }), UU.baf2InvitableFull && !pU && (0, jX.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: DU(`${tA}islandsInviteTheirFull`, {
                    max: String(XU)
                  })
                }), (pU || !UU.baf2InvitableFull) && (0, jX.jsx)(Jd.m, {
                  className: "Baf2IslandPersonButton",
                  disabled: pU,
                  onClick: () => {
                    FU(UU.baf2InvitableId)
                  },
                  children: DU(pU ? `${tA}islandsInvited` : `${tA}islandsInvite`)
                })]
              })
            }, UU.baf2InvitableId)
          }))
        }), qU && (0, jX.jsx)(Av, {
          note: qU,
          t: DU
        }), (0, jX.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jX.jsx)(Jd.c, {
            onClick: sU,
            children: DU(`${tA}islandsDone`)
          })
        })]
      })
    }

    function wA(UU) {
      let {
        openSocial: pU,
        t: aU
      } = UU;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: aU(pU ? `${tA}islandsInviteNobody` : `${tA}islandsInviteNobodyGuest`)
        }), pU && (0, jX.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jX.jsx)(Jd.c, {
            onClick: pU,
            children: aU("socialBar:social")
          })
        })]
      })
    }

    function OA(UU) {
      let {
        className: pU,
        text: aU,
        ConfirmButton: cU,
        confirmLabel: XU,
        canConfirm: dU,
        send: HU,
        done: sU,
        t: hU
      } = UU;
      const DU = (0, EU.useRef)(null);
      hv(DU);
      const vU = () => {
        sU(null)
      };
      return (0, jX.jsxs)("div", {
        ref: DU,
        tabIndex: -1,
        className: Nc()("Baf2IslandForm", pU),
        ...Ev(vU),
        children: [(0, jX.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: aU
        }), (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jX.jsx)(cU, {
            disabled: !dU,
            onClick: () => {
              dU && sU(HU())
            },
            children: XU
          }), (0, jX.jsx)(Jd.c, {
            onClick: vU,
            children: hU(`${tA}islandsCancel`)
          })]
        })]
      })
    }

    function Un(UU) {
      return "hidden" !== UU
    }

    function pn(UU) {
      var pU, aU;
      let {
        card: cU,
        keepOwn: XU,
        blocked: dU,
        maxIslands: HU,
        serverNowMs: sU,
        nowMs: hU,
        actions: DU,
        full: vU,
        waits: AU,
        answered: nU,
        mode: MU,
        setMode: KU,
        pending: VU,
        onSent: bU,
        switchTo: CU,
        leave: rU,
        coopOn: TU,
        openSocial: fU,
        t: WU
      } = UU;
      const qU = XH(),
        lU = cU.baf2IslandActive,
        RU = lU ? null : VD(cU.baf2IslandLastPlayedMs, sU),
        FU = void 0 === (PU = cU.baf2IslandItems) ? null : 0 === PU ? [`${AD}islandsItemsNone`] : 1 === PU ? [`${AD}islandsItemsOne`] : [`${AD}islandsItems`, {
          count: String(PU)
        }];
      var PU;
      const IU = bD(cU.baf2IslandWaiting),
        ZU = cU.baf2IslandUnreadable,
        xU = cU.baf2IslandCoop,
        zU = QD(cU, DU, XU, vU, TU, dU),
        BU = (0, EU.useRef)(null);
      Xv(null !== MU, BU);
      const uU = () => {
          var UU;
          KU(null), null === (UU = BU.current) || void 0 === UU || UU.focus()
        },
        YU = (UU, pU) => {
          uU(), null !== UU && bU(UU, pU)
        },
        NU = (UU, pU) => WU(`${tA}${UU}`, {
          time: SX(WU, pU)
        });
      return (0, jX.jsxs)("li", {
        ref: BU,
        tabIndex: -1,
        className: Nc()("Baf2IslandCard", {
          Active: lU,
          Pending: VU,
          Shared: void 0 !== xU
        }),
        children: [(0, jX.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, jX.jsx)("strong", {
            className: "Baf2IslandName",
            children: cU.baf2IslandName
          }), lU && (0, jX.jsx)("span", {
            className: "Baf2IslandBadge",
            children: WU(`${tA}islandsOnThis`)
          }), xU && (0, jX.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: WU(`${tA}islandsShared`)
          })]
        }), "member" === (null === xU || void 0 === xU ? void 0 : xU.baf2CoopRole) && (0, jX.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: LD(WU, `${tA}islandsSharedBy`, {
            owner: xU.baf2CoopOwner
          })
        }), void 0 !== ZU && (0, jX.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: WU("newer" === ZU ? `${tA}islandsUnreadable` : `${tA}islandsDamaged`)
        }), "corrupt" === ZU && vU && (0, jX.jsx)("p", {
          className: "Baf2IslandStats",
          children: WU(`${tA}islandsDamagedFull`)
        }), void 0 === ZU && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)(vv, {
            tier: cU.baf2IslandTier,
            t: WU
          }), (0, jX.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, jX.jsx)("span", {
              children: 1 === cU.baf2IslandQuestsDone ? WU(`${tA}islandsQuestsDoneOne`) : WU(`${tA}islandsQuestsDone`, {
                count: String(cU.baf2IslandQuestsDone)
              })
            }), (0, jX.jsx)("span", {
              children: 1 === cU.baf2IslandMachines ? WU(`${tA}islandsMachinesOne`) : WU(`${tA}islandsMachines`, {
                count: String(cU.baf2IslandMachines)
              })
            }), FU && (0, jX.jsx)("span", {
              children: WU(FU[0], FU[1])
            }), IU && (0, jX.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: WU(IU[0], IU[1])
            }), RU && (0, jX.jsx)("span", {
              children: WU(RU[0], RU[1])
            })]
          })]
        }), xU && void 0 === xU.baf2CoopState && "people" !== MU && (0, jX.jsx)(oA, {
          members: xU.baf2CoopMembers,
          t: WU
        }), null === MU && (0, jX.jsx)(gA, {
          card: cU,
          answered: nU,
          nowMs: hU,
          t: WU
        }), zU.note && (0, jX.jsx)(Av, {
          note: zU.note,
          className: Nc()({
            Unreachable: void 0 !== (null === xU || void 0 === xU ? void 0 : xU.baf2CoopState)
          }),
          t: WU
        }), "rename" === MU && (0, jX.jsx)(yA, {
          card: cU,
          canRename: "enabled" === zU.rename,
          done: YU,
          t: WU
        }), "delete" === MU && (0, jX.jsx)(kA, {
          card: cU,
          canDelete: "enabled" === zU.delete,
          done: UU => {
            YU(UU, xU ? "delete" : void 0)
          },
          t: WU
        }), "people" === MU && (0, jX.jsx)(mA, {
          card: cU,
          view: zU,
          blocked: dU,
          maxIslands: HU,
          answered: nU,
          nowMs: hU,
          done: uU,
          openSocial: fU,
          t: WU
        }), "leave" === MU && (0, jX.jsx)(OA, {
          className: "Leave",
          text: LD(WU, `${tA}islandsLeaveConfirm`, {
            island: cU.baf2IslandName,
            owner: null !== (pU = null === (aU = cU.baf2IslandCoop) || void 0 === aU ? void 0 : aU.baf2CoopOwner) && void 0 !== pU ? pU : ""
          }),
          ConfirmButton: Jd.K,
          confirmLabel: WU(`${tA}islandsLeaveYes`),
          canConfirm: "enabled" === zU.leave,
          send: () => JA(qU, cU),
          done: UU => {
            YU(UU, "leave"), null !== UU && lU && rU()
          },
          t: WU
        }), "unshare" === MU && (0, jX.jsx)(OA, {
          className: "Unshare",
          text: LD(WU, `${tA}islandsStopSharingConfirm`, {
            island: cU.baf2IslandName
          }),
          ConfirmButton: Jd.m,
          confirmLabel: WU(`${tA}islandsStopSharing`),
          canConfirm: "enabled" === zU.unshare,
          send: () => qU.sendIslandEdit(sp, {
            baf2CoopAction: "unshare",
            baf2IslandId: cU.baf2IslandId
          }),
          done: UU => {
            YU(UU), null !== UU && rU()
          },
          t: WU
        }), null === MU && !VU && (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": cU.baf2IslandName,
          children: [Un(zU.switch) && (0, jX.jsx)(Jd.m, {
            disabled: "enabled" !== zU.switch,
            onClick: CU,
            children: "tryAgain" === zU.switchLabel ? WU(`${tA}islandsTryAgain`) : AU.switch > 0 ? NU("islandsSwitchIn", AU.switch) : WU(`${tA}islandsSwitch`)
          }), Un(zU.rename) && (0, jX.jsx)(Jd.c, {
            disabled: "enabled" !== zU.rename,
            onClick: () => {
              KU("rename")
            },
            children: WU(`${tA}islandsRename`)
          }), Un(zU.people) && (0, jX.jsx)(Jd.c, {
            disabled: "enabled" !== zU.people,
            onClick: () => {
              KU("people")
            },
            children: WU("players" === zU.peopleLabel ? `${tA}islandsPlayersButton` : `${tA}islandsInviteButton`)
          }), Un(zU.unshare) && (0, jX.jsx)(Jd.c, {
            disabled: "enabled" !== zU.unshare,
            onClick: () => {
              KU("unshare")
            },
            children: WU(`${tA}islandsStopSharing`)
          }), Un(zU.dismiss) && (0, jX.jsx)(Jd.c, {
            disabled: "enabled" !== zU.dismiss,
            onClick: () => {
              bU(JA(qU, cU), "dismiss"), lU && rU()
            },
            children: WU(`${tA}islandsDismiss`)
          }), Un(zU.leave) && (0, jX.jsx)(Jd.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== zU.leave,
            onClick: () => {
              KU("leave")
            },
            children: lU && AU.switch > 0 ? NU("islandsLeaveIn", AU.switch) : WU(`${tA}islandsLeave`)
          }), Un(zU.delete) && (0, jX.jsx)(Jd.O, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== zU.delete,
            onClick: () => {
              KU("delete")
            },
            children: AU.change > 0 && zU.deleteWaits ? NU("islandsDeleteIn", AU.change) : WU(`${tA}islandsDelete`)
          })]
        })]
      })
    }
    const an = "buildAFactory2Game:";

    function En(UU) {
      let {
        invite: pU,
        actions: aU,
        full: cU,
        maxIslands: XU,
        waitSeconds: dU,
        focus: HU,
        focused: sU,
        join: hU,
        decline: DU,
        t: vU
      } = UU;
      const [AU, nU] = (0, EU.useState)(!1), MU = (0, EU.useRef)(null);
      Xv(AU, MU), (0, EU.useEffect)((() => {
        var UU;
        HU && (nU(!0), null === (UU = MU.current) || void 0 === UU || UU.focus(), sU())
      }), [HU, sU]);
      const KU = mD(pU, aU, cU, XU, 10),
        VU = pU.baf2InviteIsland,
        bU = pU.baf2InvitePlayers,
        CU = () => {
          var UU;
          nU(!1), null === (UU = MU.current) || void 0 === UU || UU.focus()
        },
        rU = dU > 0 && null === KU.note ? vU(`${an}islandsJoinIn`, {
          time: SX(vU, dU)
        }) : vU(`${an}islandsJoin`);
      return (0, jX.jsxs)("li", {
        ref: MU,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...AU ? Ev(CU) : {},
        children: [(0, jX.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, jX.jsx)("strong", {
            className: "Baf2IslandName",
            children: VU
          })
        }), (0, jX.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: LD(vU, `${an}islandsInvitedBy`, {
            owner: pU.baf2InviteOwner
          })
        }), (0, jX.jsx)(vv, {
          tier: pU.baf2InviteTier,
          t: vU
        }), (0, jX.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, jX.jsx)("span", {
            children: 1 === bU ? vU(`${an}islandsPlayersCountOne`) : vU(`${an}islandsPlayersCount`, {
              count: String(bU)
            })
          })
        }), KU.note && (0, jX.jsx)(Av, {
          note: KU.note,
          t: vU
        }), AU && (0, jX.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: LD(vU, `${an}islandsJoinConfirm`, {
            island: VU
          })
        }), !AU && (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": VU,
          children: [(0, jX.jsx)(Jd.m, {
            disabled: !KU.join,
            onClick: () => {
              var UU;
              nU(!0), null === (UU = MU.current) || void 0 === UU || UU.focus()
            },
            children: rU
          }), (0, jX.jsx)(Jd.c, {
            onClick: DU,
            children: vU(`${an}islandsDecline`)
          })]
        }), AU && (0, jX.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jX.jsx)(Jd.m, {
            disabled: !KU.join,
            onClick: hU,
            children: vU(`${an}islandsJoinYes`)
          }), (0, jX.jsx)(Jd.c, {
            onClick: CU,
            children: vU(`${an}islandsCancel`)
          })]
        })]
      })
    }

    function cn(UU) {
      let {
        invites: pU,
        actions: aU,
        full: EU,
        maxIslands: cU,
        waitSeconds: XU,
        focus: dU,
        focused: HU,
        leave: sU,
        declined: hU,
        t: DU
      } = UU;
      const vU = XH();
      return (0, jX.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, jX.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: DU(`${an}islandsInvitesTitle`)
        }), (0, jX.jsx)("ul", {
          className: "Baf2IslandCards",
          children: pU.map((UU => {
            const pU = UU.baf2InviteId;
            return (0, jX.jsx)(En, {
              invite: UU,
              actions: aU,
              full: EU,
              maxIslands: cU,
              waitSeconds: XU,
              focus: dU === pU,
              focused: HU,
              join: () => {
                vU.send(sp, {
                  baf2CoopAction: "accept",
                  baf2InviteId: pU
                }), sU()
              },
              decline: () => {
                vU.send(sp, {
                  baf2CoopAction: "decline",
                  baf2InviteId: pU
                }), hU(pU)
              },
              t: DU
            }, pU)
          }))
        })]
      })
    }
    const Xn = "buildAFactory2Game:";

    function dn(UU) {
      let {
        cards: pU,
        activeName: aU,
        canStart: cU,
        waitSeconds: XU,
        leave: dU,
        t: HU
      } = UU;
      const sU = XH(),
        [hU, DU] = (0, EU.useState)(!1),
        [vU, AU] = (0, EU.useState)(""),
        nU = (0, EU.useRef)(null);
      Xv(hU, nU), (0, EU.useEffect)((() => {
        var UU;
        hU && (null === (UU = nU.current) || void 0 === UU || UU.focus())
      }), [hU]);
      const MU = fD(pU),
        KU = rD(vU),
        VU = TD(KU),
        bU = () => {
          cU && !VU && (sU.send(Hp, {
            baf2IslandsAction: "new",
            baf2IslandName: KU === MU ? "" : KU
          }), dU())
        },
        CU = () => {
          var UU;
          DU(!1), null === (UU = nU.current) || void 0 === UU || UU.focus()
        };
      return (0, jX.jsxs)("li", {
        ref: nU,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...hU ? Ev(CU) : {},
        children: [(0, jX.jsx)("strong", {
          className: "Baf2IslandName",
          children: HU(`${Xn}islandsNewTitle`)
        }), !hU && (0, jX.jsx)("p", {
          className: "Baf2IslandStats",
          children: HU(`${Xn}islandsNewNote`)
        }), hU && (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: LD(HU, `${Xn}islandsNewConfirm`, {
              name: aU
            })
          }), (0, jX.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [HU(`${Xn}islandsNewNameLabel`), (0, jX.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: vU,
              placeholder: MU,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: cv,
              onChange: UU => {
                AU(UU.target.value)
              },
              ...av(bU, CU)
            })]
          }), VU && (0, jX.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: HU(`${Xn}islandsNameReserved`)
          })]
        }), (0, jX.jsxs)("div", {
          className: Nc()("Baf2IslandButtons", {
            Stacked: hU
          }),
          children: [(0, jX.jsx)(Jd.m, {
            disabled: !cU || hU && VU,
            onClick: () => {
              if (!hU) return AU(MU), void DU(!0);
              bU()
            },
            children: XU > 0 ? HU(`${Xn}islandsNewIn`, {
              time: SX(HU, XU)
            }) : HU(hU ? `${Xn}islandsNewConfirmButton` : `${Xn}islandsNew`)
          }), hU && (0, jX.jsx)(Jd.c, {
            onClick: CU,
            children: HU(`${Xn}islandsCancel`)
          })]
        })]
      })
    }

    function Hn(UU) {
      var pU, aU;
      let {
        message: cU,
        arrivedAtMs: XU,
        close: dU,
        leave: HU,
        openSocial: sU
      } = UU;
      const hU = XH(),
        {
          t: DU
        } = (0, jc.J)(),
        vU = Dv(1e3),
        [AU, nU] = (0, EU.useState)(null),
        [MU, KU] = (0, EU.useState)(new Map),
        [VU, bU] = (0, EU.useState)(new Set),
        CU = cU.baf2IslandCards,
        rU = gD(cU.baf2IslandsInvites, XU, vU, VU),
        TU = rU.map((UU => UU.baf2InviteId)).join(" "),
        fU = (0, EU.useRef)(null),
        WU = Hv(fU);
      sv(), (0, EU.useEffect)((() => {
        var UU, pU;
        null !== (UU = fU.current) && void 0 !== UU && UU.contains(document.activeElement) || (null === (pU = fU.current) || void 0 === pU || pU.focus())
      }), [cU, TU]), (0, EU.useEffect)((() => {
        KU((UU => uD(UU, cU.baf2IslandCards, Date.now(), cU.baf2IslandsAnswered)))
      }), [cU]);
      const qU = CD(XU, cU.baf2IslandsWaitMs, vU),
        lU = cU.baf2IslandsBlocked,
        RU = PD(lU, qU),
        FU = ZD(lU, qU),
        PU = CU.length >= cU.baf2IslandsMax,
        IU = CU.length > 0,
        ZU = KD(cU.baf2IslandsNowMs, XU, vU),
        xU = null !== (pU = null === (aU = CU.find((UU => UU.baf2IslandActive))) || void 0 === aU ? void 0 : aU.baf2IslandName) && void 0 !== pU ? pU : "",
        zU = jD(CU),
        BU = !0 === cU.baf2IslandsCoop,
        uU = eD(CU, BU),
        [YU, NU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        void 0 !== cU.baf2IslandsFocusInvite && NU(cU.baf2IslandsFocusInvite)
      }), [cU]);
      const LU = (0, EU.useCallback)((() => {
          NU(null)
        }), []),
        GU = AU ? CU.find((UU => UU.baf2IslandId === AU.id)) : void 0,
        SU = AU && GU && "hidden" !== QD(GU, RU, zU, PU, BU, lU)[AU.mode] ? AU : null;
      return (0, jX.jsx)(td.e, {
        close: dU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jX.jsxs)("section", {
          ref: fU,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: WU ? {
            marginTop: `${WU.marginTop}px`,
            maxHeight: `${WU.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: DU(`${Xn}islandsTitle`)
              }), IU && (0, jX.jsx)("p", {
                children: DU(`${Xn}islandsSubtitle`, {
                  count: String(CU.length),
                  max: String(cU.baf2IslandsMax)
                })
              })]
            }), (0, jX.jsx)(Jd.f, {
              ariaLabel: DU(`${Xn}islandsClose`),
              onClick: dU
            })]
          }), (0, jX.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== lU && (0, jX.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: LD(DU, lD(lU, RD(CU)), {
                island: xU
              })
            }), IU && rU.length > 0 && (0, jX.jsx)(cn, {
              invites: rU,
              actions: RU,
              full: PU,
              maxIslands: cU.baf2IslandsMax,
              waitSeconds: FU.switch,
              focus: YU,
              focused: LU,
              leave: HU,
              declined: UU => {
                bU((pU => new Set(pU).add(UU)))
              },
              t: DU
            }), IU && (0, jX.jsxs)(jX.Fragment, {
              children: [PU && (0, jX.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: DU(`${Xn}islandsFull`, {
                  max: String(cU.baf2IslandsMax)
                })
              }), (0, jX.jsx)("p", {
                className: "Baf2IslandsNote",
                children: LD(DU, uU.key, uU.names)
              }), (0, jX.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [CU.map((UU => {
                  const pU = UU.baf2IslandId;
                  return (0, jX.jsx)(pn, {
                    card: UU,
                    keepOwn: zU,
                    coopOn: BU,
                    openSocial: sU,
                    blocked: lU,
                    maxIslands: cU.baf2IslandsMax,
                    serverNowMs: ZU,
                    nowMs: vU,
                    actions: RU,
                    full: PU,
                    waits: FU,
                    answered: cU.baf2IslandsAnswered,
                    mode: (null === SU || void 0 === SU ? void 0 : SU.id) === pU ? SU.mode : null,
                    setMode: UU => {
                      nU(null === UU ? null : {
                        id: pU,
                        mode: UU
                      })
                    },
                    pending: BD(MU.get(pU), UU, vU),
                    onSent: (aU, EU) => {
                      KU((cU => {
                        const XU = {
                          atMs: Date.now(),
                          from: UU.baf2IslandName,
                          answer: aU
                        };
                        return new Map(cU).set(pU, EU ? {
                          ...XU,
                          untilGone: EU
                        } : XU)
                      }))
                    },
                    leave: HU,
                    switchTo: () => {
                      hU.send(Hp, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: pU
                      }), HU()
                    },
                    t: DU
                  }, pU)
                })), !PU && (0, jX.jsx)(dn, {
                  cards: CU,
                  activeName: xU,
                  canStart: RU.change,
                  waitSeconds: FU.change,
                  leave: HU,
                  t: DU
                })]
              })]
            })]
          })]
        })
      })
    }
    var sn = aU(5980);
    const hn = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        dX: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Dn = Object.keys(hn),
      vn = new Set([...Object.keys(op), ...[...zp.Press.recipes, ...zp["Wire Mill"].recipes].map((UU => UU.output))]),
      An = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      nn = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Mn = / Bar$|Alloy$/,
      Kn = /Porkchop|Beef|Mutton|Venison|Steak/,
      Vn = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;

    function bn(UU) {
      return ZX(UU) ? "farm" : An.test(UU) ? "nuclear" : Mn.test(UU) ? "bars" : Kn.test(UU) ? "farm" : nn.test(UU) ? "dX" : vn.has(UU) ? "parts" : Vn.test(UU) ? "farm" : "other"
    }

    function Cn(UU, pU) {
      const aU = /^(.+) \((.+)\)$/.exec(UU);
      return aU ? pU(aU[2], aU[1]) : UU
    }

    function rn(UU, pU) {
      return null !== UU && pU.includes(UU) ? UU : null
    }

    function Tn() {
      const UU = (0, EU.useRef)(null),
        [pU, aU] = (0, EU.useState)(!1),
        cU = () => {
          const pU = UU.current;
          aU(null !== pU && pU.scrollLeft + pU.clientWidth < pU.scrollWidth - 1)
        };
      return (0, EU.useEffect)(cU), (0, EU.useEffect)((() => {
        const pU = UU.current;
        if (!pU) return;
        const aU = new ResizeObserver(cU);
        return aU.observe(pU), () => {
          aU.disconnect()
        }
      }), []), [UU, pU, cU]
    }

    function fn(UU) {
      const [pU, aU] = (0, EU.useState)(UU.version);
      return (0, EU.useEffect)((() => (aU(UU.version), UU.subscribe((() => {
        aU(UU.version)
      })))), [UU]), pU
    }
    const Wn = (0, EU.memo)((function(UU) {
      let {
        item: pU,
        name: aU,
        amount: EU,
        selected: cU,
        small: XU,
        onPick: dU
      } = UU;
      return (0, jX.jsxs)("button", {
        type: "button",
        className: Nc()("Baf2TermTile", {
          On: cU,
          Small: XU
        }),
        "aria-label": `${aU}: ${EU}`,
        "aria-pressed": cU,
        onClick: () => {
          dU(pU)
        },
        children: [(0, jX.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2TermCount",
          children: LX(EU, 1e4)
        }), !XU && (0, jX.jsx)("span", {
          className: "Baf2TermName",
          children: aU
        })]
      })
    }));

    function qn(UU) {
      let {
        store: pU,
        close: aU,
        send: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), {
        isTouchScreen: dU
      } = (0, xc.o)(["isTouchScreen"]);
      fn(pU);
      const [HU, sU] = (0, EU.useState)("all"), [hU, DU] = (0, EU.useState)(!1), [vU, AU] = (0, EU.useState)(""), [nU, MU] = (0, EU.useState)(""), [KU, VU] = (0, EU.useState)(null), [bU, CU] = (0, EU.useState)(!1), [rU, TU, fU] = Tn(), WU = (0, EU.useMemo)((() => new Map), [XU]), qU = UU => {
        let pU = WU.get(UU);
        return void 0 === pU && (pU = Cn((0, fX.h)(XU, UU), ((UU, pU) => XU("buildAFactory2Game:terminalTileKind", {
          kind: UU,
          base: pU
        }))), WU.set(UU, pU)), pU
      }, lU = pU.isReadOnly(), RU = bU && !lU, FU = pU.recent(), PU = pU.items(), IU = nU.trim().toLowerCase(), ZU = RU ? pU.heldItems(KU) : ("recent" === HU ? FU : PU).filter((UU => {
        const pU = qU(UU);
        return ("all" === HU || "recent" === HU || bn(UU) === HU) && ("" === IU || pU.toLowerCase().includes(IU)) && ("" === vU || pU.toUpperCase().startsWith(vU))
      })), xU = new Set(PU.map((UU => qU(UU).charAt(0).toUpperCase()))), zU = UU => RU ? pU.heldAmount(UU) : pU.amount(UU), BU = !RU && "recent" !== HU && FU.length > 0, uU = rn(KU, BU ? [...ZU, ...FU] : ZU), YU = null === uU ? 0 : pU.amount(uU), NU = null === uU ? 0 : zU(uU), LU = (0, EU.useCallback)((UU => {
        VU((pU => pU === UU ? null : UU))
      }), []), GU = UU => NU > 0 || RU && null === uU && "fill" === UU && ZU.length > 0, SU = UU => {
        GU(UU) && cU(null === uU ? pU.putAll() : RU ? pU.put(UU, uU) : pU.take(UU, uU))
      }, iU = RU ? [
        ["one", XU("buildAFactory2Game:terminalStoreOne")],
        ["stack", XU("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", XU(null === uU ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", XU("buildAFactory2Game:terminalTakeOne")],
        ["stack", XU("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", XU("buildAFactory2Game:terminalFill")]
      ], jU = RU ? XU("buildAFactory2Game:terminalStoreEmpty") : "" !== vU ? XU("buildAFactory2Game:terminalEmptyLetter", {
        letter: vU
      }) : "" !== IU ? XU("buildAFactory2Game:terminalEmptySearch", {
        query: nU
      }) : XU("buildAFactory2Game:terminalEmpty");
      return (0, jX.jsx)(td.e, {
        close: aU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              children: [(0, jX.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: XU(pU.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, jX.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, jX.jsx)("span", {
                  className: Nc()({
                    Off: RU
                  }),
                  children: XU("buildAFactory2Game:terminalSubtitle", {
                    count: String(pU.siloCount())
                  })
                }), !lU && (0, jX.jsx)("span", {
                  className: Nc()({
                    Off: !RU
                  }),
                  children: XU("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !lU && (0, jX.jsx)(sn.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: XU("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: XU("buildAFactory2Game:terminalModeStore")
              }],
              value: RU ? "store" : "take",
              onChange: UU => {
                CU("store" === UU), VU(null)
              },
              ariaLabel: XU("buildAFactory2Game:terminalModes")
            }), (0, jX.jsx)(Jd.f, {
              onClick: aU
            })]
          }), (0, jX.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, jX.jsxs)("div", {
              className: Nc()("Baf2TermTools", {
                Hidden: RU
              }),
              children: [(0, jX.jsx)("div", {
                ref: rU,
                className: Nc()("Baf2TermChips", {
                  MoreRight: TU
                }),
                onScroll: fU,
                children: hU ? (0, jX.jsxs)(jX.Fragment, {
                  children: [(0, jX.jsx)("button", {
                    type: "button",
                    "aria-label": XU("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      DU(!1), AU("")
                    },
                    children: "\u2190"
                  }), [...xU].sort().map((UU => (0, jX.jsx)("button", {
                    type: "button",
                    className: Nc()({
                      On: vU === UU
                    }),
                    onClick: () => {
                      AU(vU === UU ? "" : UU)
                    },
                    children: UU
                  }, UU)))]
                }) : (0, jX.jsxs)(jX.Fragment, {
                  children: [(0, jX.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      DU(!0)
                    },
                    children: XU("buildAFactory2Game:terminalLetters")
                  }), Dn.map((UU => (0, jX.jsx)("button", {
                    type: "button",
                    className: Nc()({
                      On: HU === UU
                    }),
                    onClick: () => {
                      sU(UU)
                    },
                    children: XU(hn[UU])
                  }, UU)))]
                })
              }), !dU && (0, jX.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: nU,
                placeholder: XU("buildAFactory2Game:terminalSearch"),
                "aria-label": XU("buildAFactory2Game:terminalSearch"),
                onChange: UU => {
                  MU(UU.target.value)
                },
                onKeyDown: UU => {
                  UU.stopPropagation()
                }
              }), (0, jX.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": XU("buildAFactory2Game:terminalResort"),
                title: XU("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  pU.resort()
                },
                children: "\u21c5"
              })]
            }), BU && (0, jX.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, jX.jsx)("span", {
                children: XU(hn.recent)
              }), FU.map((UU => (0, jX.jsx)(Wn, {
                item: UU,
                name: qU(UU),
                amount: pU.amount(UU),
                selected: uU === UU,
                small: !0,
                onPick: LU
              }, UU)))]
            }), (0, jX.jsx)("div", {
              className: "Baf2TermTiles",
              children: ZU.length > 0 ? ZU.map((UU => (0, jX.jsx)(Wn, {
                item: UU,
                name: qU(UU),
                amount: zU(UU),
                selected: uU === UU,
                onPick: LU
              }, UU))) : (0, jX.jsx)("p", {
                className: "Baf2TermEmpty",
                children: jU
              })
            }), (0, jX.jsxs)("div", {
              className: Nc()("Baf2TermActions", {
                Hidden: RU && 0 === ZU.length
              }),
              children: [(0, jX.jsx)("span", {
                className: "Baf2TermPicked",
                children: lU ? (0, jX.jsxs)(jX.Fragment, {
                  children: [null !== uU && YU > 0 ? qU(uU) : XU("buildAFactory2Game:terminalVisiting"), (0, jX.jsx)("small", {
                    children: XU("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== uU ? (0, jX.jsxs)(jX.Fragment, {
                  children: [qU(uU), (0, jX.jsx)("small", {
                    children: XU("buildAFactory2Game:terminalStored", {
                      amount: YU.toLocaleString()
                    })
                  })]
                }) : XU(RU ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !lU && iU.map((UU => {
                let [pU, aU] = UU;
                const EU = "fill" === pU ? Jd.j : Jd.c;
                return (0, jX.jsx)(EU, {
                  className: "Baf2TermTake",
                  disabled: !GU(pU),
                  onClick: () => {
                    SU(pU)
                  },
                  children: aU
                }, pU)
              }))]
            })]
          })]
        })
      })
    }

    function Rn(UU) {
      let {
        kind: pU,
        icon: aU,
        label: EU,
        number: cU,
        preview: XU,
        note: dU,
        tone: HU = null,
        share: sU,
        onExplain: hU
      } = UU;
      return (0, jX.jsxs)("button", {
        type: "button",
        className: Nc()("NxLane", pU, {
          Warn: "warn" === HU,
          Danger: "danger" === HU
        }),
        onClick: hU,
        children: [(0, jX.jsxs)("span", {
          className: "NxLaneHead",
          children: [aU, (0, jX.jsx)("span", {
            className: "NxLaneLabel",
            children: EU
          })]
        }), (0, jX.jsxs)("span", {
          className: "NxLaneNum",
          children: [cU, XU && (0, jX.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", XU]
          })]
        }), (0, jX.jsx)("span", {
          className: "NxLaneNote",
          children: dU
        }), void 0 !== sU && (0, jX.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, sU)) + "%"
          }
        })]
      })
    }

    function Fn(UU) {
      let {
        kind: pU,
        step: aU,
        short: EU,
        planned: cU
      } = UU;
      return (0, jX.jsx)("i", {
        className: Nc()("NxPipe", pU, `Step${aU}`, {
          Short: EU,
          Planned: cU
        }),
        "aria-hidden": "true"
      })
    }

    function Pn(UU) {
      let {
        max: pU,
        bands: aU,
        ticks: EU,
        now: cU,
        settle: XU,
        settleTone: dU,
        onExplain: HU
      } = UU;
      const sU = UU => Math.max(0, Math.min(pU, UU)) / pU * 100 + "%";
      let hU = 0;
      return (0, jX.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: HU,
        children: [(0, jX.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [aU.map((UU => {
            const pU = {
              bottom: sU(hU),
              height: `calc(${sU(UU.upTo)} - ${sU(hU)})`
            };
            return hU = UU.upTo, (0, jX.jsx)("i", {
              className: Nc()("NxGaugeBand", UU.kind),
              style: pU
            }, UU.kind)
          })), null !== cU && (0, jX.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: sU(cU)
            }
          }), void 0 !== XU && null !== XU && (0, jX.jsx)("i", {
            className: Nc()("NxGaugeSettle", {
              Bad: "bad" === dU
            }),
            style: {
              bottom: sU(XU)
            }
          })]
        }), (0, jX.jsx)("span", {
          className: "NxGaugeTicks",
          children: EU.map((UU => (0, jX.jsx)("small", {
            style: {
              bottom: sU(UU)
            },
            children: UU
          }, UU)))
        })]
      })
    }

    function In(UU) {
      const [pU, aU] = (0, EU.useState)(null), [cU, XU] = (0, EU.useState)((() => {
        try {
          return null === window.localStorage.getItem(UU)
        } catch {
          return !1
        }
      })), dU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => () => {
        null !== dU.current && clearTimeout(dU.current)
      }), []);
      const HU = (0, EU.useCallback)((pU => {
          aU(pU), XU(!1);
          try {
            window.localStorage.setItem(UU, "1")
          } catch {}
          null !== dU.current && clearTimeout(dU.current), dU.current = setTimeout((() => {
            dU.current = null, aU(null)
          }), 5e3)
        }), [UU]),
        sU = (0, EU.useCallback)(((pU, aU) => {
          const EU = `${UU}:${pU}`;
          try {
            if (null !== window.localStorage.getItem(EU)) return;
            window.localStorage.setItem(EU, "1")
          } catch {
            return
          }
          HU(aU)
        }), [HU, UU]);
      return {
        explained: pU,
        hinting: cU,
        explain: HU,
        explainOnce: sU
      }
    }

    function Zn(UU) {
      let {
        text: pU,
        tone: aU,
        explained: EU
      } = UU;
      return (0, jX.jsxs)("p", {
        className: Nc()("NxStatus", null === EU ? aU : "Explain"),
        "aria-live": "polite",
        children: [null !== EU && (0, jX.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== EU && void 0 !== EU ? EU : pU]
      })
    }
    const xn = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function zn(UU, pU) {
      const aU = Number(UU[pU]);
      return 1 === aU || 2 === aU || 3 === aU ? aU : 0
    }

    function Bn(UU) {
      return 0 !== (UU.baf2RxFlags & iU) && (!UU.baf2RxFormed || void 0 !== UU.baf2RxLayout)
    }

    function un(UU) {
      return !!Hh("reactor", UU.baf2RxNeed) || void 0 !== UU.baf2RxLayout && UU.baf2RxNeed.some((UU => {
        let [pU, aU] = UU;
        return aU > 0 && xn.includes(pU)
      }))
    }
    const Yn = "buildAFactory2Game:";

    function Nn(UU) {
      let {
        status: pU,
        store: aU,
        busy: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)();
      return Bn(pU) ? (0, jX.jsx)(Jd.j, {
        disabled: !un(pU) || EU,
        onClick: () => {
          aU.tap("fill", (() => {
            aU.send("fill")
          }))
        },
        children: cU(void 0 !== pU.baf2RxLayout ? `${Yn}rxFillLayout` : `${Yn}rxFill`)
      }) : null
    }

    function Ln(UU) {
      let {
        status: pU,
        store: aU,
        readOnly: cU,
        bare: XU = !1
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = pU.baf2RxLayout, [sU, hU, DU] = pU.baf2RxDims, vU = (0, EU.useMemo)((() => {
        if (void 0 === HU) return 0;
        const UU = Uint8Array.from(HU, ((UU, pU) => zn(HU, pU)));
        return Zs([sU - 2, hU - 2, DU - 2], UU).max
      }), [HU, sU, hU, DU]);
      return void 0 === HU ? null : (0, jX.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!XU && (0, jX.jsx)("span", {
          className: "Baf2RxHint",
          children: dU(`${Yn}rxLayoutLine`, {
            amount: bh(vU)
          })
        }), !cU && (0, jX.jsx)(Jd.c, {
          onClick: () => {
            aU.send("layout", 0)
          },
          children: dU(`${Yn}rxLayoutHide`)
        })]
      })
    }
    const Gn = "buildAFactory2Game:",
      Sn = {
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

    function jn(UU) {
      let {
        id: pU,
        title: aU,
        body: EU,
        bodyParams: cU,
        yes: XU,
        cancel: dU,
        confirm: HU
      } = UU;
      const {
        t: sU
      } = (0, jc.J)();
      return (0, jX.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": pU,
        children: [(0, jX.jsx)("h3", {
          id: pU,
          children: sU(aU)
        }), (0, jX.jsx)("p", {
          children: sU(EU, cU)
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, jX.jsx)(Jd.e, {
            onClick: dU,
            children: sU(`${Gn}rxCancel`)
          }), (0, jX.jsx)(Jd.K, {
            onClick: HU,
            children: sU(XU)
          })]
        })]
      })
    }

    function en(UU) {
      const [pU, aU] = (0, EU.useState)((() => UU.get()));
      return (0, EU.useEffect)((() => (aU(UU.get()), UU.subscribe((() => {
        aU(UU.get())
      })))), [UU]), pU
    }

    function Qn(UU) {
      let {
        kind: pU,
        cap: aU,
        busy: cU = !1,
        whyNot: XU = null,
        apart: dU
      } = UU;
      const {
        t: HU
      } = (0, jc.J)(), [sU, hU] = (0, EU.useState)(!1), DU = null !== XU, vU = (0, EU.useRef)(null);
      if ((0, EU.useEffect)((() => {
          DU && hU(!1)
        }), [DU]), (0, EU.useLayoutEffect)((() => {
          var UU;
          const pU = null === (UU = vU.current) || void 0 === UU ? void 0 : UU.firstElementChild;
          DU ? null === pU || void 0 === pU || pU.setAttribute("aria-disabled", "true") : cU || null === pU || void 0 === pU || pU.removeAttribute("aria-disabled")
        })), !sU || DU) return (0, jX.jsx)("span", {
        ref: vU,
        className: "Baf2RxApartWrap",
        children: (0, jX.jsx)(Jd.e, {
          disabled: cU,
          className: Nc()({
            Baf2RxNotYet: DU
          }),
          onClick: () => {
            XU ? XU() : hU(!0)
          },
          children: HU(`${Gn}rxApart`)
        })
      });
      const AU = "battery" === pU,
        nU = void 0 === aU ? `${Gn}batApartConfirmBodyPlan` : `${Gn}batApartConfirmBody`;
      return (0, jX.jsx)(jn, {
        id: `baf2ApartTitle_${pU}`,
        title: AU ? `${Gn}batApartConfirmTitle` : `${Gn}rxApartConfirmTitle`,
        body: AU ? nU : `${Gn}rxApartConfirmBody`,
        bodyParams: void 0 === aU ? void 0 : {
          cap: aU
        },
        yes: `${Gn}rxApart`,
        cancel: () => {
          hU(!1)
        },
        confirm: () => {
          hU(!1), dU()
        }
      })
    }

    function tn(UU) {
      let {
        mood: pU,
        big: aU
      } = UU;
      const EU = Sn[pU],
        cU = [];
      return EU.rows.forEach(((UU, pU) => {
        for (let aU = 0; aU < UU.length; aU++) "." !== UU[aU] && cU.push((0, jX.jsx)("rect", {
          x: aU + 1,
          y: pU + 1,
          width: 1,
          height: 1,
          fill: "w" === UU[aU] ? "#8fd3ff" : EU.colour
        }, `${aU},${pU}`))
      })), (0, jX.jsxs)("svg", {
        className: Nc()("Baf2RxFace", {
          Big: aU,
          Alarm: "alarm" === pU
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, jX.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, jX.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), cU]
      })
    }

    function Jn(UU) {
      return NX(UU, "+").replace("+", "")
    }

    function yn(UU) {
      let {
        kind: pU,
        dims: aU,
        cap: EU,
        disabled: cU,
        compact: XU,
        resize: dU
      } = UU;
      const {
        t: HU
      } = (0, jc.J)(), {
        min: sU,
        max: hU
      } = ja(pU), DU = Math.min(EU, hU), vU = [`${Gn}rxWide`, `${Gn}rxTall`, `${Gn}rxDeep`], AU = {
        w: String(aU[0]),
        h: String(aU[1]),
        d: String(aU[2]),
        blocks: String(Vh(pU, aU))
      };
      return (0, jX.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, jX.jsx)("div", {
          className: "Baf2RxSteppers",
          children: aU.map(((UU, pU) => {
            const XU = EU => {
                const cU = [aU[0], aU[1], aU[2]];
                cU[pU] = UU + EU, dU(cU)
              },
              AU = UU >= DU;
            return (0, jX.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, jX.jsx)("button", {
                type: "button",
                "aria-label": HU(`${Gn}rxSmaller`),
                disabled: cU || UU <= sU,
                onClick: () => {
                  XU(-1)
                },
                children: "\u2212"
              }), (0, jX.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [UU, (0, jX.jsx)("small", {
                  children: HU(vU[pU])
                })]
              }), (0, jX.jsx)("button", {
                type: "button",
                "aria-label": HU(`${Gn}rxBigger`),
                disabled: cU || AU,
                onClick: () => {
                  XU(1)
                },
                children: AU && EU < hU ? "\ud83d\udd12" : "+"
              })]
            }, vU[pU])
          }))
        }), !XU && (0, jX.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === pU ? HU(`${Gn}rxSizeLine`, {
            ...AU,
            water: String(Mh(aU))
          }) : HU(`${Gn}batSizeLine`, AU)
        })]
      })
    }

    function kn(UU) {
      let {
        on: pU,
        label: aU,
        disabled: EU,
        locked: cU,
        pending: XU,
        toggle: dU
      } = UU;
      return (0, jX.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": pU,
        disabled: EU,
        "aria-disabled": cU || void 0,
        className: Nc()("Baf2RxSwitch", {
          On: pU,
          Locked: cU,
          Pending: XU
        }),
        onClick: dU,
        children: [(0, jX.jsx)("span", {
          className: "Baf2RxKnob"
        }), aU]
      })
    }
    const gn = "buildAFactory2Game:",
      mn = .95;

    function wn(UU, pU) {
      return 0 !== (UU.baf2RxFlags & pU)
    }

    function On(UU) {
      return "cryo" === UU ? Ap.q : Ap.r
    }

    function UM(UU) {
      var pU, aU, EU, cU, XU, dU, HU, sU, hU;
      return UU.baf2RxCryo ? {
        YA: "cryo",
        usePerS: null !== (cU = UU.baf2RxCryoUse) && void 0 !== cU ? cU : 0,
        needPerS: null !== (XU = UU.baf2RxCryoNeed) && void 0 !== XU ? XU : 0,
        inPerS: null !== (dU = UU.baf2RxCryoIn) && void 0 !== dU ? dU : 0,
        stored: null !== (HU = UU.baf2RxCryoStored) && void 0 !== HU ? HU : 0,
        makersShort: null !== (sU = UU.baf2RxMixersShort) && void 0 !== sU ? sU : 0,
        waterBeside: null !== (hU = UU.baf2RxWaterUse) && void 0 !== hU ? hU : 0,
        pct: UU.baf2RxWater
      } : {
        YA: "water",
        usePerS: null !== (pU = UU.baf2RxWaterUse) && void 0 !== pU ? pU : 0,
        needPerS: null !== (aU = UU.baf2RxWaterNeed) && void 0 !== aU ? aU : 0,
        inPerS: UU.baf2RxWaterIn,
        stored: UU.baf2RxWaterStored,
        makersShort: null !== (EU = UU.baf2RxCondensersShort) && void 0 !== EU ? EU : 0,
        waterBeside: 0,
        pct: UU.baf2RxWater
      }
    }

    function pM(UU) {
      return UU.inPerS <= 0 ? "rxWaterNoSupply" : UU.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
    }

    function aM(UU) {
      const pU = "running" === UU.baf2RxState || "idle" === UU.baf2RxState;
      return UU.baf2RxFormed && UU.baf2RxTarget !== UU.baf2RxThrottle && pU ? EM(UU, UU.baf2RxTarget) : null
    }

    function EM(UU, pU) {
      const [aU, EU, cU, , , , XU, , dU] = UU.baf2RxStats, HU = wn(UU, GU), sU = UM(UU), hU = sU.pct / 100, {
        gen: DU,
        out: vU,
        load: AU
      } = os({
        fuelHeat: aU,
        cooling: EU,
        size: cU
      }, pU / 100, HU, hU), nU = ks(XU || Is(...UU.baf2RxDims)), MU = UU.baf2RxHeat, KU = Math.abs(AU - MU), VU = Ch({
        fuelHeat: aU,
        cooling: EU,
        size: cU
      }, pU, HU, {
        pct: sU.pct,
        inPerS: sU.inPerS,
        stored: sU.stored
      }, On(sU.YA));
      return {
        pct: pU,
        out: vU,
        coolPerS: DU * On(sU.YA),
        pelletsPerMin: dU > 0 ? vU / dU * 60 : 0,
        settle: AU,
        settleS: KU > 2 ? nU * Math.log(KU / 2) : 0,
        overheatS: AU > 100 && MU < 100 ? nU * Math.log((AU - MU) / (AU - 100)) : null,
        hotAbove: VU.hotAbove,
        coolantSecs: VU.waterSecs
      }
    }

    function cM(UU) {
      return UU.baf2RxThrottle <= 0 && "running" !== UU.baf2RxState ? 0 : EM(UU, UU.baf2RxTarget).pelletsPerMin / 60
    }

    function XM(UU, pU) {
      if (UU <= 0 || pU <= 0) return 0;
      const aU = UU / pU;
      return aU < .25 ? 1 : aU < .5 ? 2 : aU < .8 ? 3 : 4
    }

    function dM(UU, pU) {
      const aU = {};
      for (const [EU, cU] of Object.entries(pU.params)) aU[EU] = "time" === EU ? SX(UU, cU) : "amount" === EU ? bh(cU) : String(Math.round(cU));
      return UU(pU.key, aU)
    }

    function HM(UU, pU) {
      return {
        key: `${gn}${UU}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: pU
      }
    }

    function sM(UU) {
      var pU, aU;
      const [EU, cU] = null !== (pU = UU.baf2RxStore) && void 0 !== pU ? pU : [0, 0], XU = null !== (aU = UU.baf2RxStoreNetPerS) && void 0 !== aU ? aU : 0;
      return cU > 0 && EU >= cU - 1 ? "running" === UU.baf2RxState ? `${gn}rxStoreFull` : `${gn}rxStoreFullOnly` : XU > .05 ? `${gn}rxStoreLine` : XU < -.05 ? "running" === UU.baf2RxState ? `${gn}rxStoreUsesMore` : `${gn}rxStoreDraining` : `${gn}rxStorePct`
    }

    function hM(UU) {
      var pU;
      const aU = wn(UU, GU),
        EU = "running" === UU.baf2RxState,
        cU = Os(UU),
        XU = UU.baf2RxHeat;
      var dU;
      if (EU && XU > Cs) return {
        key: null !== (dU = cU.fix) && void 0 !== dU ? dU : `${gn}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const HU = EU ? EM(UU, UU.baf2RxTarget).coolantSecs : null,
        sU = "cryo" === UM(UU).YA;
      if (null !== HU && HU >= 1 && HU <= 30) return HM(sU ? "rxWarnCryo" : "rxWarnWater", "bad");
      const hU = Fs(Is(...UU.baf2RxDims)).waste,
        DU = EU ? sh(UU, hU, cM(UU)).fullInS : null;
      if (null !== DU && DU <= 120 && UU.baf2RxWaste >= .5 * hU) return HM("rxWarnWaste", "warn");
      if (null !== HU && HU >= 1) return HM(sU ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: HU
      });
      const vU = "noWater" === UU.baf2RxState && XU > Cs;
      if (UU.baf2RxDamage >= 1 && !vU) return HM("rxDamagedHeals", "warn", {
        pct: UU.baf2RxDamage
      });
      if (UU.baf2RxCryoCut) return HM("rxFix_cryoCut", "warn");
      const AU = UM(UU);
      if ("noWater" === UU.baf2RxState && "cryo" === AU.YA) return HM("noWater" === UU.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const nU = cU.fix === `${gn}rxFix_scramCool` || "idle" === UU.baf2RxState && UU.baf2RxTarget <= 0;
      if (nU && UU.baf2RxFuel <= 0) return HM("rxFix_noFuel", "warn");
      if (nU && UU.baf2RxWaterIn <= 0 && (null !== (pU = UU.baf2RxCryoIn) && void 0 !== pU ? pU : 0) <= 0) return HM("rxFix_noWater", "warn");
      const MU = cU.fix === `${gn}rxFix_scramCool` ? ch(UU) : null;
      if (null !== MU) return {
        key: MU.key,
        params: {
          amount: MU.amount
        },
        tone: "info"
      };
      if ("running" !== UU.baf2RxState && "idle" !== UU.baf2RxState && null !== cU.fix) return {
        key: cU.fix,
        params: {},
        tone: "scram" === UU.baf2RxState ? "info" : vU ? "bad" : "warn"
      };
      var KU;
      if ("idle" === UU.baf2RxState && UU.baf2RxTarget <= 0) return {
        key: null !== (KU = cU.fix) && void 0 !== KU ? KU : `${gn}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const VU = UU.baf2RxCryoStarved;
      if ("cryo" === AU.YA && VU && AU.needPerS > 0 && AU.usePerS < mn * AU.needPerS) return HM("noWater" === VU ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const bU = "cryo" === AU.YA,
        CU = AU.needPerS > 0 && AU.usePerS < mn * AU.needPerS;
      if (bU ? CU || AU.makersShort > 0 && AU.pct < 100 : AU.pct < 100) {
        const pU = bU && CU ? Math.floor(100 * AU.usePerS / AU.needPerS) : Math.min(100, AU.pct);
        if (AU.makersShort > 0) {
          return HM(`${bU?"rxCryoShortLine":"rxWaterShortLine"}${1===AU.makersShort?"One":""}${!bU&&UU.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: pU,
            count: AU.makersShort
          })
        }
        return HM(bU ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: pU
        })
      }
      const rU = DM(UU);
      if (aU && rU > 0) return HM("cryo" === AU.YA ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(rU)
      });
      if (XU >= Gs) return HM("rxHotLine", "warn");
      const TU = EM(UU, UU.baf2RxTarget);
      var fU;
      if (null !== TU.overheatS) return HM("rxWillOverheat", "bad", {
        pct: UU.baf2RxTarget,
        time: TU.overheatS,
        safe: null !== (fU = TU.hotAbove) && void 0 !== fU ? fU : 100
      });
      if (Math.abs(TU.settle - XU) >= 3) return HM("rxSettling", "info", {
        pct: UU.baf2RxTarget,
        heat: Math.round(TU.settle),
        time: TU.settleS
      });
      const WU = ch(UU);
      if (null !== WU) return {
        key: WU.key,
        params: {
          amount: WU.amount
        },
        tone: "info"
      };
      const qU = ah({
        rods: UU.baf2RxStats[3],
        ...Eh(UU)
      }, UU.baf2RxState, UU.baf2RxOut >= mn * UU.baf2RxMaxNow, !1);
      if (qU === `${gn}rxLimit_size`) {
        const [pU, , aU, EU] = UU.baf2RxStats, cU = EU > 0 && pU > 0 ? Math.ceil(aU / (pU / EU) - 1e-9) : EU, XU = UU.baf2RxDims.every((UU => UU >= ja("reactor").max));
        if (cU < EU) return HM(XU ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: cU,
          have: EU
        });
        if (XU) return HM("rxLimit_sizeMax", "info")
      }
      return null !== qU ? {
        key: qU,
        params: {},
        tone: "info"
      } : HM("rxSteady", "ok", {
        pct: UU.baf2RxTarget
      })
    }

    function DM(UU) {
      const [pU, aU, EU] = UU.baf2RxStats, cU = UM(UU), XU = ys({
        fuelHeat: pU,
        cooling: aU,
        size: EU
      }, "cryo" === cU.YA ? Ap.f : 1, !0);
      return Math.max(0, XU * On(cU.YA) - cU.inPerS)
    }

    function vM(UU) {
      var pU;
      if (UU.melted) return HM("rxMeltedBody", "bad");
      if (-1 === UU.bad) return HM("rxFix_noRoom", "warn");
      if (UU.bad > 0) return HM(1 === UU.bad ? "rxBadOne" : "rxBad", "warn", {
        count: UU.bad
      });
      if (UU.left > 0) {
        const pU = 1 === UU.left ? "One" : "";
        return HM(UU.canFill ? `rxPlanLeft${pU}` : `rxPlanLeftNoFill${pU}`, "info", {
          count: UU.left
        })
      }
      if (0 === UU.rods) return HM("rxLimitNoRods", "warn");
      const aU = null !== (pU = UU.idle) && void 0 !== pU ? pU : 0;
      return aU > 0 ? HM(1 === aU ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: aU
      }) : HM("rxPlanReady", "ok")
    }

    function AM(UU, pU, aU) {
      return aU > 0 && pU >= aU ? "full" : void 0 !== UU && UU >= .05 ? "charging" : void 0 !== UU && UU <= -.05 && pU > 0 ? "draining" : "steady"
    }

    function nM(UU) {
      return Math.floor(Math.max(0, UU[1] - 1) / 2)
    }

    function MM(UU) {
      if (UU >= zs && UU < Bs) {
        const pU = UU - zs;
        return {
          key: 0 === pU ? `${gn}rxWhy_rodAlone` : 1 === pU ? `${gn}rxWhy_rodOne` : `${gn}rxWhy_rod`,
          params: {
            count: String(pU),
            heat: String(Ds * (1 + vs * pU))
          }
        }
      }
      return UU === Bs ? {
        key: `${gn}rxWhy_channel`,
        params: {
          amount: String(ns)
        }
      } : UU === us ? {
        key: `${gn}rxWhy_deadChannel`,
        params: {}
      } : UU === Ys ? {
        key: `${gn}rxWhy_graphite`,
        params: {}
      } : {
        key: `${gn}rxWhy_core`,
        params: {}
      }
    }
    const KM = "buildAFactory2Game:";

    function VM(UU, pU) {
      return 0 !== (UU.baf2RxFlags & pU)
    }

    function bM(UU) {
      return {
        press: () => {
          UU.throttlePress()
        },
        drag: pU => {
          UU.throttleDrag(pU)
        },
        release: () => {
          UU.throttleRelease()
        }
      }
    }

    function CM(UU) {
      let {
        status: pU,
        pending: aU,
        store: EU,
        explain: cU
      } = UU;
      const {
        t: XU
      } = (0, jc.J)(), dU = VM(pU, LU), HU = pU.baf2RxTarget, sU = pU.baf2RxThrottle, hU = bM(EU), DU = null === (vU = EM(pU, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, vU - 10),
        red: vU
      };
      var vU;
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2RxThrottle", {
          Off: dU
        }),
        "data-click-sound": dU ? "on" : void 0,
        onClick: () => {
          dU && cU(`${KM}rxWhy_startFirst`)
        },
        children: [(0, jX.jsx)("span", {
          className: "HideNarrow",
          children: XU(`${KM}rxThrottle`)
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, jX.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: HU,
            disabled: dU,
            style: dU ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": XU(`${KM}rxThrottle`),
            onPointerDown: () => {
              hU.press();
              const UU = () => {
                window.removeEventListener("pointerup", UU), window.removeEventListener("pointercancel", UU), hU.release()
              };
              window.addEventListener("pointerup", UU), window.addEventListener("pointercancel", UU)
            },
            onKeyUp: hU.release,
            onChange: UU => {
              hU.drag(Number(UU.target.value))
            }
          }), (0, jX.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${DU.amber}%, #ffb020 ${DU.amber}% ${DU.red}%, #ff3b30 ${DU.red}%)`
            },
            "aria-hidden": "true"
          }), (0, jX.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${sU}% + ${8*(1-sU/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, jX.jsxs)("b", {
          children: [`${HU}%`, (0, jX.jsx)("i", {
            className: Nc()("Baf2RxPendingDot", {
              On: aU
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function rM(UU) {
      let {
        status: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), EU = EM(pU, pU.baf2RxTarget), cU = UM(pU).YA, XU = aU("cryo" === cU ? `${KM}rxRateCryo` : `${KM}rxRateWater`, {
        rate: Jn(EU.coolPerS)
      }), dU = aU(`${KM}rxChain`, {
        pct: String(pU.baf2RxTarget),
        out: bh(EU.out),
        heat: String(Math.round(EU.settle)),
        coolant: XU
      }), HU = null !== EU.coolantSecs ? EU.coolantSecs >= 1 ? aU("cryo" === cU ? `${KM}rxThrottleCryoOut` : `${KM}rxThrottleWaterOut`, {
        time: SX(aU, EU.coolantSecs)
      }) : aU("cryo" === cU ? `${KM}rxThrottleCryoDry` : `${KM}rxThrottleWaterDry`) : null;
      return (0, jX.jsxs)("p", {
        className: "Baf2RxChain",
        children: [dU, null !== HU ? (0, jX.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", HU]
        }) : (0, jX.jsxs)("span", {
          children: [" \xb7 ", aU(`${KM}rxChainPellets`, {
            amount: rh(EU.pelletsPerMin)
          })]
        })]
      })
    }

    function TM(UU) {
      let {
        view: pU,
        store: aU,
        explain: cU,
        explainOnce: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), {
        status: HU
      } = pU, [sU, hU] = (0, EU.useState)(!1), DU = VM(HU, LU), vU = VM(HU, GU), nU = !VM(HU, jU), MU = HU.baf2RxHeat > 100;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [(0, jX.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, jX.jsx)(CM, {
            status: HU,
            pending: pU.throttlePending,
            store: aU,
            explain: cU
          }), (0, jX.jsx)(kn, {
            on: vU,
            label: vU ? dU(`${KM}rxOdLeft`, {
              time: SX(dU, HU.baf2RxOdLeft)
            }) : dU(`${KM}rxOverdrive`),
            locked: nU,
            pending: 0 !== (pU.pendingFlags & GU),
            toggle: () => {
              nU ? cU(`${KM}rxOverdriveTier`, {
                amount: String(AU(13))
              }) : vU ? aU.setFlag(GU, !1) : pU.odConfirmed ? aU.setFlag(GU, !0) : hU(!0)
            }
          }), DU || pU.startGuard ? (0, jX.jsx)(Jd.m, {
            disabled: pU.busy.has("start") || pU.startGuard,
            onClick: () => {
              aU.tap("start", (() => {
                aU.setFlag(LU, !1)
              }))
            },
            children: dU(pU.startGuard ? `${KM}rxStarting` : `${KM}rxStart`)
          }) : (0, jX.jsx)("span", {
            className: Nc()("Baf2RxScram", {
              Pulse: MU
            }),
            children: (0, jX.jsx)(Jd.K, {
              onClick: () => {
                aU.shutDown()
              },
              children: dU(`${KM}rxScram`)
            })
          })]
        }), (0, jX.jsx)(rM, {
          status: HU
        }), sU && (0, jX.jsx)(jn, {
          id: "baf2RxOdTitle",
          title: `${KM}rxOdConfirmTitle`,
          body: `${KM}rxOdConfirmBody`,
          yes: `${KM}rxOdConfirm`,
          cancel: () => {
            hU(!1)
          },
          confirm: () => {
            hU(!1), aU.tap("odConfirm", (() => {
              aU.confirmOverdrive(), aU.setFlag(GU, !0)
            })), XU(`${KM}rxWhy_overdrive`)
          }
        })]
      })
    }

    function fM(UU) {
      let {
        view: pU,
        store: aU,
        keepSize: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), {
        status: XU
      } = pU;
      return (0, jX.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, jX.jsx)(yn, {
          kind: "reactor",
          dims: pU.dims,
          cap: XU.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: UU => {
            aU.resize(UU)
          }
        }), EU ? (0, jX.jsx)(Jd.e, {
          onClick: EU,
          children: cU(`${KM}rxKeepSize`)
        }) : (0, jX.jsxs)(jX.Fragment, {
          children: [(0, jX.jsx)(kn, {
            on: pU.guide,
            label: cU(`${KM}rxGuide`),
            toggle: () => {
              aU.toggleGuide()
            }
          }), VM(XU, QU) && (0, jX.jsx)(kn, {
            on: pU.starter,
            label: cU(`${KM}rxStarter`),
            toggle: () => {
              aU.toggleStarter()
            }
          }), (0, jX.jsx)(Nn, {
            status: XU,
            store: aU,
            busy: pU.busy.has("fill")
          })]
        })]
      })
    }

    function WM(UU) {
      let {
        need: pU,
        kind: aU = "reactor",
        explain: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), XU = pU.length <= 3, dU = pU.reduce(((UU, pU) => {
        let [, aU] = pU;
        return UU + aU
      }), 0);
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2RxParts", {
          Compact: !XU
        }),
        "data-click-sound": "on",
        onClick: () => {
          EU("battery" === aU ? `${KM}batWhy_store` : `${KM}rxShellHint`)
        },
        children: [dU > 0 && (0, jX.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === dU ? cU(`${KM}rxBlocksOne`) : cU(`${KM}rxBlocks`, {
            blocks: String(dU)
          })
        }), 0 === pU.length ? (0, jX.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: cU("battery" === aU ? `${KM}batPartsDone` : `${KM}rxShellDone`)
        }) : dh(pU).map((UU => {
          let [pU, aU, EU] = UU;
          const dU = nh(pU);
          return (0, jX.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, fX.h)(cU, pU),
            children: [(0, jX.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === dU ? {
                visibility: "hidden"
              } : {
                background: dU
              },
              title: cU(`${KM}rxShopGhost`)
            }), (0, jX.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, jX.jsx)(Qc.d, {
                itemName: pU,
                amount: 0
              })
            }), (0, jX.jsx)("span", {
              className: "Baf2RxChipName",
              children: XU ? `${aU} ${HU=(0,fX.h)(cU,pU),HU.replace(/^(Reactor|Battery) (?=\S)/,"")}` : aU
            }), EU >= aU ? (0, jX.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, jX.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: XU ? cU(`${KM}rxShopShort`, {
                count: String(aU - EU)
              }) : "\u2212" + (aU - EU)
            })]
          }, pU);
          var HU
        }))]
      })
    }
    const qM = "buildAFactory2Game:";

    function lM(UU) {
      var pU, aU, cU, XU, dU, HU, sU;
      let {
        store: hU,
        close: DU
      } = UU;
      const {
        t: vU
      } = (0, jc.J)(), AU = XH(), nU = en(hU), {
        explained: MU,
        explain: KU
      } = In("baf2RxExplained"), VU = (0, EU.useCallback)(((UU, pU) => {
        KU(vU(UU, pU))
      }), [KU, vU]), bU = null === nU || void 0 === nU ? void 0 : nU.status, CU = !0 === (null === bU || void 0 === bU ? void 0 : bU.baf2BatReadOnly), rU = UU => {
        bU && AU.send(YU, NU(bU.baf2BatAt, UU))
      }, [TU, fU, WU] = null !== (pU = null === nU || void 0 === nU ? void 0 : nU.dims) && void 0 !== pU ? pU : [0, 0, 0], qU = bh(null !== (aU = null === nU || void 0 === nU ? void 0 : nU.capacity) && void 0 !== aU ? aU : 0), lU = !0 === (null === bU || void 0 === bU ? void 0 : bU.baf2BatFormed), RU = null !== (cU = null === bU || void 0 === bU ? void 0 : bU.baf2BatStored) && void 0 !== cU ? cU : 0, FU = Math.max(1, null !== (XU = null === bU || void 0 === bU ? void 0 : bU.baf2BatIslandCap) && void 0 !== XU ? XU : 1), PU = Math.min(100, 100 * RU / FU), IU = null === bU || void 0 === bU ? void 0 : bU.baf2BatNetPerS, ZU = AM(IU, RU, null !== (dU = null === bU || void 0 === bU ? void 0 : bU.baf2BatIslandCap) && void 0 !== dU ? dU : 0), xU = null !== (HU = null === bU || void 0 === bU ? void 0 : bU.baf2BatMadePerS) && void 0 !== HU ? HU : 0, zU = null !== (sU = null === bU || void 0 === bU ? void 0 : bU.baf2BatUsedPerS) && void 0 !== sU ? sU : 0;
      let BU, uU = {},
        LU = "info";
      if (bU)
        if (lU) "charging" === ZU ? (BU = `${qM}batLine_charging`, uU = {
          time: SX(vU, (FU - RU) / Math.max(.05, null !== IU && void 0 !== IU ? IU : 0))
        }, LU = "ok") : "draining" === ZU ? (BU = `${qM}batLine_draining`, uU = {
          time: SX(vU, RU / Math.max(.05, -(null !== IU && void 0 !== IU ? IU : 0)))
        }, LU = "warn") : BU = "full" === ZU ? `${qM}batLine_full` : RU <= 0 && zU > 0 ? `${qM}batLine_empty` : `${qM}batLine_steady`;
        else {
          var GU;
          const UU = vM({
            left: bU.baf2BatNeed.reduce(((UU, pU) => {
              let [, aU] = pU;
              return UU + aU
            }), 0),
            bad: bU.baf2BatBad,
            rods: 1,
            canFill: !0 === bU.baf2BatCanFill,
            melted: !1
          });
          BU = UU.key, uU = {
            count: String(null !== (GU = UU.params.count) && void 0 !== GU ? GU : 0)
          }, LU = UU.tone
        }
      else BU = `${qM}batLine_steady`;
      const SU = Math.max(xU, zU, 1);
      return (0, jX.jsx)(td.e, {
        close: DU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jX.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jX.jsx)(Qc.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, jX.jsxs)("div", {
                children: [(0, jX.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: vU(`${qM}batTitle`)
                }), bU && (0, jX.jsxs)("p", {
                  className: Nc()("Baf2RxSubtitle", {
                    good: lU && "charging" === ZU,
                    warn: lU && "draining" === ZU
                  }),
                  children: [TU, "\xd7", fU, "\xd7", WU, " \xb7 ", vU(lU ? `${qM}batState_${ZU}` : `${qM}rxSubPlanShort`)]
                })]
              })]
            }), (0, jX.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [bU && !CU && (0, jX.jsx)(Qn, {
                kind: "battery",
                cap: lU ? qU : void 0,
                busy: null === nU || void 0 === nU ? void 0 : nU.busy.has("apart"),
                apart: () => {
                  hU.tap("apart", (() => {
                    rU("apart")
                  }))
                }
              }), (0, jX.jsx)(Jd.f, {
                onClick: DU
              })]
            })]
          }), nU && bU && (0, jX.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, jX.jsxs)("div", {
              className: Nc()("Baf2RxFlow Baf2BatFlow", {
                Plan: !lU
              }),
              children: [(0, jX.jsx)(Rn, {
                kind: "Power",
                label: vU(`${qM}batMade`),
                number: lU ? `\u26a1 ${bh(xU)}/s` : "\u2014",
                note: vU(`${qM}batMadeNote`),
                share: lU ? xU / SU : void 0,
                onExplain: () => {
                  VU(`${qM}batWhy_made`)
                }
              }), (0, jX.jsx)(Fn, {
                kind: "Power",
                step: lU ? XM(xU, SU) : 0,
                planned: !lU
              }), (0, jX.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  VU(`${qM}batWhy_store`)
                },
                children: [(0, jX.jsx)(Pn, {
                  max: 100,
                  bands: [{
                    upTo: lU ? PU : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, jX.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, jX.jsx)("b", {
                    className: "Baf2BatStored",
                    children: lU ? vU(`${qM}batStoredOf`, {
                      amount: bh(RU),
                      cap: bh(bU.baf2BatIslandCap)
                    }) : vU(`${qM}batWillHold`, {
                      cap: qU
                    })
                  }), (0, jX.jsx)("span", {
                    children: vU(`${qM}batAdds`, {
                      cap: qU
                    })
                  }), lU && (0, jX.jsx)("small", {
                    children: vU(`${qM}batBreakNote`, {
                      cap: qU
                    })
                  })]
                })]
              }), (0, jX.jsx)(Fn, {
                kind: "Power",
                step: lU ? XM(zU, SU) : 0,
                planned: !lU
              }), (0, jX.jsx)(Rn, {
                kind: "Power",
                label: vU(`${qM}batUsed`),
                number: lU ? `\u26a1 ${bh(zU)}/s` : "\u2014",
                note: vU(`${qM}batUsedNote`),
                share: lU ? zU / SU : void 0,
                onExplain: () => {
                  VU(`${qM}batWhy_used`)
                }
              })]
            }), (0, jX.jsx)(Zn, {
              text: vU(BU, uU),
              tone: LU,
              explained: MU
            }), CU ? (0, jX.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: vU(`${qM}rxNotYours`)
            }) : !lU && (0, jX.jsxs)(jX.Fragment, {
              children: [(0, jX.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, jX.jsx)(yn, {
                  kind: "battery",
                  dims: nU.dims,
                  cap: bU.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: UU => {
                    hU.resize(UU)
                  }
                }), (0, jX.jsx)(kn, {
                  on: nU.guide,
                  label: vU(`${qM}rxGuide`),
                  toggle: () => {
                    hU.toggleGuide()
                  }
                }), bU.baf2BatCanFill && (0, jX.jsx)(Jd.j, {
                  disabled: !Hh("battery", bU.baf2BatNeed) || nU.busy.has("fill"),
                  onClick: () => {
                    hU.tap("fill", (() => {
                      rU("fill")
                    }))
                  },
                  children: vU(`${qM}rxFill`)
                })]
              }), (0, jX.jsx)(WM, {
                need: bU.baf2BatNeed,
                kind: "battery",
                explain: VU
              })]
            })]
          })]
        })
      })
    }
    const RM = "buildAFactory2Game:",
      FM = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function PM(UU, pU) {
      return UU === xs ? null : pU ? "#4a4440" : UU < Bs ? FM[UU - zs] : UU === Bs ? "#3fd0f0" : UU === us ? "#2c3e4c" : "#55585e"
    }

    function IM(UU) {
      let {
        inner: pU,
        looks: aU,
        layer: EU,
        setLayer: cU,
        glow: XU,
        melted: dU,
        explain: HU
      } = UU;
      const {
        t: sU
      } = (0, jc.J)(), [hU, DU, vU] = pU, AU = Math.max(0, Math.min(DU - 1, EU)), nU = [];
      for (let KU = 0; KU < vU; KU++)
        for (let UU = 0; UU < hU; UU++) {
          var MU;
          const pU = null !== (MU = aU[(AU * vU + KU) * hU + UU]) && void 0 !== MU ? MU : xs,
            EU = PM(pU, dU),
            cU = pU >= zs && pU < Bs;
          nU.push(null === EU ? (0, jX.jsx)("circle", {
            cx: UU + .5,
            cy: KU + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${UU},${KU}`) : (0, jX.jsx)("rect", {
            x: UU + .06,
            y: KU + .06,
            width: .88,
            height: .88,
            fill: EU,
            opacity: cU && !dU ? .5 + .5 * XU : 1,
            "data-click-sound": "on",
            onClick: UU => {
              UU.stopPropagation();
              const aU = MM(pU);
              HU(aU.key, aU.params)
            }
          }, `${UU},${KU}`))
        }
      return (0, jX.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, jX.jsx)("svg", {
          className: Nc()("Baf2RxMapGrid", {
            Melted: dU
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,hU)} ${Math.max(1,vU)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": sU(`${RM}rxWhy_core`),
          onClick: () => {
            HU(`${RM}rxWhy_core`, {})
          },
          children: nU
        }), DU > 1 && (0, jX.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, jX.jsx)("button", {
            type: "button",
            "aria-label": sU(`${RM}rxLayerDown`),
            disabled: AU <= 0,
            onClick: () => {
              cU(AU - 1)
            },
            children: "\u25bc"
          }), (0, jX.jsxs)("span", {
            children: [(0, jX.jsx)("span", {
              className: "HideNarrow",
              children: sU(`${RM}rxLayer`, {
                n: String(AU + 1),
                of: String(DU)
              })
            }), (0, jX.jsx)("span", {
              className: "ShowNarrow",
              children: sU(`${RM}rxLayerShort`, {
                n: String(AU + 1),
                of: String(DU)
              })
            })]
          }), (0, jX.jsx)("button", {
            type: "button",
            "aria-label": sU(`${RM}rxLayerUp`),
            disabled: AU >= DU - 1,
            onClick: () => {
              cU(AU + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const ZM = "buildAFactory2Game:",
      xM = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: rs,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: ws,
        kind: "red"
      }],
      zM = [50, rs, 100];

    function BM(UU, pU) {
      return 0 !== (UU.baf2RxFlags & pU)
    }

    function uM(UU) {
      let {
        stats: pU,
        t: aU,
        explain: EU
      } = UU;
      const cU = Ls(pU),
        XU = Math.max(1, pU.fuelHeat, pU.cooling, pU.size),
        dU = [
          ["fuel", `${ZM}rxBarRods`, pU.fuelHeat],
          ["cooling", `${ZM}rxBarCooling`, pU.cooling],
          ["size", `${ZM}rxBarSize`, pU.size]
        ];
      return (0, jX.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          EU(`${ZM}rxWhy_bars`)
        },
        children: [(0, jX.jsx)("span", {
          className: "Baf2RxMostLine",
          children: aU(`${ZM}rxMost`, {
            amount: bh(Math.min(pU.fuelHeat, pU.cooling, pU.size))
          })
        }), (0, jX.jsx)("span", {
          className: "Baf2RxMostBars",
          children: dU.map((UU => {
            let [pU, EU, dU] = UU;
            return (0, jX.jsxs)("span", {
              className: Nc()("Baf2RxMostBar", pU, {
                Low: pU === cU
              }),
              children: [(0, jX.jsx)("small", {
                children: aU(EU)
              }), (0, jX.jsx)("i", {
                children: (0, jX.jsx)("b", {
                  style: {
                    width: 100 * dU / XU + "%"
                  }
                })
              })]
            }, pU)
          }))
        })]
      })
    }

    function YM(UU) {
      var pU;
      let {
        view: aU,
        heat: cU,
        settle: XU,
        settleLine: dU,
        settleBad: HU,
        explain: sU
      } = UU;
      const {
        t: hU
      } = (0, jc.J)(), {
        status: DU
      } = aU, vU = DU.baf2RxAt.join(","), [AU, nU] = (0, EU.useState)((() => nM(aU.inner)));
      (0, EU.useEffect)((() => {
        nU(nM(aU.inner))
      }), [vU, aU.inner[1]]);
      const MU = null !== (pU = aU.plan) && void 0 !== pU ? pU : Eh(DU),
        KU = aU.plan ? aU.plan.powerPerUnit : DU.baf2RxStats[8],
        VU = null === cU ? null : "alarm" === (bU = ms(DU)) ? "red" : "hot" === bU ? "hot" : "warm" === bU ? "warm" : "cold";
      var bU;
      const CU = !DU.baf2RxFormed && BM(DU, SU),
        rU = DU.baf2RxDamage,
        TU = DU.baf2RxDamageTrend;
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2RxCore", null !== VU && void 0 !== VU ? VU : "plan"),
        children: [(0, jX.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, jX.jsx)(IM, {
            inner: aU.inner,
            looks: aU.looks,
            layer: AU,
            setLayer: nU,
            glow: DU.baf2RxFormed ? DU.baf2RxThrottle / 100 : 1,
            melted: CU,
            explain: sU
          }), (0, jX.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              sU(`${ZM}rxWhy_heat`)
            },
            children: [null !== cU ? (0, jX.jsxs)(jX.Fragment, {
              children: [(0, jX.jsx)("b", {
                children: hU(`${ZM}rxHeatPct`, {
                  pct: String(cU)
                })
              }), (0, jX.jsx)("span", {
                className: Nc()("Baf2RxBand", VU),
                children: hU(`${ZM}rxBand_${VU}`)
              })]
            }) : (0, jX.jsx)("b", {
              children: hU(`${ZM}rxHeat`)
            }), null !== dU && (0, jX.jsx)("span", {
              className: Nc()("Baf2RxSettle", {
                Bad: HU
              }),
              children: dU
            }), rU >= 1 && (0, jX.jsxs)("span", {
              className: Nc()("Baf2RxDamage", TU),
              children: [hU(`${ZM}rxDamageLine`, {
                pct: String(rU)
              }), " \xb7 ", hU(`${ZM}rxDamage_${TU}`), (0, jX.jsx)("i", {
                children: (0, jX.jsx)("b", {
                  style: {
                    width: `${Math.min(100,rU)}%`
                  }
                })
              })]
            })]
          }), (0, jX.jsx)(Pn, {
            max: ws,
            bands: xM,
            ticks: zM,
            now: cU,
            settle: XU,
            settleTone: HU ? "bad" : null,
            onExplain: () => {
              sU(`${ZM}rxWhy_heat`)
            }
          })]
        }), (0, jX.jsx)(uM, {
          stats: MU,
          t: hU,
          explain: sU
        }), KU > 0 && (0, jX.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            sU(`${ZM}rxWhy_perPellet`)
          },
          children: hU(`${ZM}rxPerPellet`, {
            amount: bh(KU)
          })
        })]
      })
    }

    function NM(UU, pU, aU) {
      const EU = UM(UU),
        cU = "cryo" === EU.YA,
        XU = aU ? aU.coolantSecs : EU.pct >= 100 && UU.baf2RxOut >= 1 ? EM(UU, UU.baf2RxThrottle).coolantSecs : null;
      let dU, HU = !1;
      if (EU.pct < 100) {
        const aU = 1 === EU.makersShort,
          XU = !cU && UU.baf2RxCryoOpen ? "OrCryo" : "";
        dU = EU.makersShort > 0 ? pU(cU ? `${ZM}rxCryoAddMixer${aU?"":"s"}` : `${ZM}rxWaterAddCondenser${aU?"":"s"}${XU}`, {
          count: String(EU.makersShort)
        }) : pU(`${ZM}rxWaterNeeds`, {
          rate: Jn(EU.needPerS)
        })
      } else if (null !== XU) dU = pU(`${ZM}rxWaterRunsOut`, {
        time: SX(pU, XU)
      });
      else if (EU.waterBeside > 0) dU = pU(`${ZM}rxCryoPlusWater`, {
        rate: Jn(EU.waterBeside)
      });
      else {
        const UU = pM(EU);
        HU = "rxWaterNoSupply" === UU, dU = pU(`${ZM}${UU}`, {
          amount: bh(EU.stored)
        })
      }
      return {
        kind: cU ? "Cryo" : "Water",
        label: pU(cU ? `${ZM}rxCryo` : `${ZM}rxWater`),
        number: `${Jn(EU.usePerS)}/s`,
        preview: aU ? `${Jn(aU.coolPerS)}/s` : null,
        note: dU,
        tone: "noWater" === UU.baf2RxState ? "danger" : HU ? "warn" : (sU = EU.pct, hU = XU, sU < 100 ? "danger" : null === hU ? null : hU < 300 ? "danger" : "warn"),
        share: EU.pct / 100,
        why: cU ? `${ZM}rxWhy_cryo` : `${ZM}rxWhy_water`,
        short: EU.pct < 100
      };
      var sU, hU
    }

    function LM(UU, pU) {
      var aU;
      if (!UU.baf2RxStore) return {
        note: pU(`${ZM}rxUpTo`, {
          amount: bh(UU.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [EU, cU] = UU.baf2RxStore, XU = cU > 0 ? EU / cU : 0, dU = String(Math.floor(100 * XU)), HU = null !== (aU = UU.baf2RxStoreNetPerS) && void 0 !== aU ? aU : 0, sU = sM(UU);
      return {
        note: pU(sU, sU === `${ZM}rxStoreLine` ? {
          pct: dU,
          time: SX(pU, (cU - EU) / HU)
        } : {
          pct: dU
        }),
        share: XU
      }
    }

    function GM(UU) {
      let {
        view: pU,
        explain: aU,
        preview: EU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), {
        status: XU
      } = pU, dU = Fs(Is(...pU.dims)), HU = cM(XU), sU = Math.min(Math.round(XU.baf2RxFuel), dU.fuel), hU = "running" === XU.baf2RxState, DU = hU ? XM(XU.baf2RxOut, XU.baf2RxMaxNow) : 0, vU = NM(XU, cU, EU), AU = sh(XU, dU.waste, HU), nU = LM(XU, cU), MU = EM(XU, XU.baf2RxTarget), KU = hU && Math.abs(MU.settle - XU.baf2RxHeat) >= 3, VU = EU ? EU.pelletsPerMin / 60 : null;
      return (0, jX.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jX.jsx)(Rn, {
            kind: "Fuel",
            label: cU(`${ZM}rxFuel`),
            number: String(sU),
            preview: null !== VU && VU > 0 && XU.baf2RxFuel > 0 ? SX(cU, XU.baf2RxFuel / VU) : null,
            note: XU.baf2RxFuel <= 0 ? cU(`${ZM}rxFuelEmpty`) : HU > 0 ? cU(`${ZM}rxFuelLeft`, {
              time: SX(cU, XU.baf2RxFuel / HU)
            }) : cU(1 === sU ? `${ZM}rxFuelPellet` : `${ZM}rxFuelPellets`),
            tone: "noFuel" === XU.baf2RxState ? "danger" : XU.baf2RxFuel < 2 ? "warn" : null,
            share: XU.baf2RxFuel / dU.fuel,
            onExplain: () => {
              aU(`${ZM}rxWhy_fuel`)
            }
          }), (0, jX.jsx)(Rn, {
            kind: vU.kind,
            label: vU.label,
            number: vU.number,
            preview: vU.preview,
            note: vU.note,
            tone: vU.tone,
            share: vU.share,
            onExplain: () => {
              aU(vU.why)
            }
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jX.jsx)(Fn, {
            kind: "Fuel",
            step: DU,
            short: "noFuel" === XU.baf2RxState
          }), (0, jX.jsx)(Fn, {
            kind: vU.kind,
            step: DU,
            short: vU.short || "noWater" === XU.baf2RxState
          })]
        }), (0, jX.jsx)(YM, {
          view: pU,
          heat: XU.baf2RxHeat,
          settle: Math.min(ws, MU.settle),
          settleLine: KU ? cU(`${ZM}rxHeatSettles`, {
            pct: String(Math.round(MU.settle)),
            time: SX(cU, MU.settleS)
          }) : null,
          settleBad: MU.settle > 100,
          explain: aU
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jX.jsx)(Fn, {
            kind: "Power",
            step: DU
          }), (0, jX.jsx)(Fn, {
            kind: "Waste",
            step: hU && XU.baf2RxFuel - XU.baf2RxPu > 0 ? DU : 0,
            short: AU.full
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jX.jsx)(Rn, {
            kind: "Power",
            label: cU(`${ZM}rxPowerOut`),
            number: `\u26a1 ${bh(XU.baf2RxOut)}/s`,
            preview: EU ? bh(EU.out) : null,
            note: nU.note,
            share: nU.share,
            onExplain: () => {
              aU(`${ZM}rxWhy_power`)
            }
          }), (0, jX.jsx)(Rn, {
            kind: "Waste",
            label: cU(`${ZM}rxWaste`),
            number: `${Math.floor(XU.baf2RxWaste)}/${dU.waste}`,
            note: AU.full ? cU(`${ZM}rxWasteFull`) : null !== AU.fullInS ? cU(`${ZM}rxWasteFullIn`, {
              time: SX(cU, AU.fullInS)
            }) : cU(`${ZM}rxWasteSpent`),
            tone: "wasteFull" === XU.baf2RxState ? "danger" : AU.full ? "warn" : null,
            share: XU.baf2RxWaste / dU.waste,
            onExplain: () => {
              aU(`${ZM}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function SM(UU) {
      let {
        view: pU,
        explain: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = pU.plan;
      if (!cU) return null;
      const XU = cU.fuelHeat <= 0 ? null : cU.cooling > 0 ? Math.min(ws, 100 * cU.fuelHeat / cU.cooling) : ws,
        dU = EU(`${ZM}rxPlanAtFull`);
      return (0, jX.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, jX.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jX.jsx)(Rn, {
            kind: "Fuel",
            label: EU(`${ZM}rxFuel`),
            number: EU(`${ZM}rxPlanPerMin`, {
              amount: rh(cU.pelletsPerMin)
            }),
            note: EU(`${ZM}rxPlanPellets`),
            onExplain: () => {
              aU(`${ZM}rxWhy_fuel`)
            }
          }), (0, jX.jsx)(Rn, {
            kind: "Water",
            label: EU(`${ZM}rxWater`),
            number: `${Jn(cU.waterPerS)}/s`,
            note: pU.status.baf2RxCryoOpen && cU.waterPerS > 0 ? EU(`${ZM}rxPlanOrCryo`, {
              rate: Jn(ys(cU, Ap.f) * Ap.q)
            }) : dU,
            onExplain: () => {
              aU(`${ZM}rxWhy_water`)
            }
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jX.jsx)(Fn, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, jX.jsx)(Fn, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, jX.jsx)(YM, {
          view: pU,
          heat: null,
          settle: XU,
          settleLine: null === XU ? null : EU(`${ZM}rxPlanHeat`, {
            pct: String(Math.round(XU))
          }),
          settleBad: null !== XU && XU > 100,
          explain: aU
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jX.jsx)(Fn, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, jX.jsx)(Fn, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, jX.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jX.jsx)(Rn, {
            kind: "Power",
            label: EU(`${ZM}rxPowerOut`),
            number: `\u26a1 ${bh(cU.max)}/s`,
            note: dU,
            onExplain: () => {
              aU(`${ZM}rxWhy_power`)
            }
          }), (0, jX.jsx)(Rn, {
            kind: "Waste",
            label: EU(`${ZM}rxWaste`),
            number: EU(`${ZM}rxPlanPerMin`, {
              amount: rh(cU.pelletsPerMin)
            }),
            note: EU(`${ZM}rxWasteSpent`),
            onExplain: () => {
              aU(`${ZM}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const iM = "buildAFactory2Game:";

    function jM(UU, pU) {
      return 0 !== (UU.baf2RxFlags & pU)
    }

    function eM(UU) {
      var pU, aU;
      const {
        status: EU
      } = UU;
      return vM({
        left: EU.baf2RxNeed.reduce(((UU, pU) => {
          let [, aU] = pU;
          return UU + aU
        }), 0),
        bad: EU.baf2RxBad,
        rods: null !== (pU = null === (aU = UU.plan) || void 0 === aU ? void 0 : aU.rods) && void 0 !== pU ? pU : 0,
        canFill: jM(EU, iU),
        melted: jM(EU, SU),
        idle: UU.looks.reduce(((UU, pU) => UU + (pU === us ? 1 : 0)), 0)
      })
    }

    function QM(UU) {
      var pU, aU;
      let {
        store: cU,
        close: XU
      } = UU;
      const {
        t: dU
      } = (0, jc.J)(), HU = en(cU), {
        explained: sU,
        hinting: hU,
        explain: DU,
        explainOnce: vU
      } = In("baf2RxExplained"), AU = (0, EU.useCallback)(((UU, pU) => {
        DU(dU(UU, pU))
      }), [DU, dU]), nU = (0, EU.useCallback)(((UU, pU) => {
        vU(UU, dU(UU, pU))
      }), [vU, dU]), [MU, KU] = (0, EU.useState)(!1), [VU, bU] = (0, EU.useState)(!1), CU = null === HU || void 0 === HU ? void 0 : HU.status, rU = null === CU || void 0 === CU ? void 0 : CU.baf2RxAt.join(","), TU = !0 === (null === CU || void 0 === CU ? void 0 : CU.baf2RxFormed);
      (0, EU.useEffect)((() => {
        bU(!1), KU(!1)
      }), [rU, TU]), (0, EU.useEffect)((() => () => {
        cU.closed()
      }), [cU]);
      const fU = void 0 !== CU && jM(CU, eU),
        WU = CU ? TU ? ms(CU) : null !== HU && void 0 !== HU && HU.plan ? ph(HU.plan.fuelHeat, HU.plan.cooling) : "off" : "off",
        qU = CU ? Os(CU) : null,
        lU = HU ? TU ? hM(HU.status) : eM(HU) : null,
        RU = hU && null !== lU && ("ok" === lU.tone || "info" === lU.tone),
        FU = CU ? Uh(CU) : null,
        [PU, IU, ZU] = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.dims) && void 0 !== pU ? pU : [0, 0, 0],
        xU = `${PU}\xd7${IU}\xd7${ZU}`;
      return (0, jX.jsx)(td.e, {
        close: XU,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jX.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, jX.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jX.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jX.jsx)(tn, {
                mood: WU
              }), (0, jX.jsxs)("div", {
                children: [(0, jX.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: dU(`${iM}rxTitle`)
                }), HU && (0, jX.jsxs)("p", {
                  className: Nc()("Baf2RxSubtitle", TU && (null === qU || void 0 === qU ? void 0 : qU.tone)),
                  children: [TU && !fU ? (0, jX.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": dU(`${iM}rxChangeSize`),
                    onClick: () => {
                      if (!CU) return;
                      const UU = jM(CU, LU);
                      var pU;
                      (pU = {
                        scram: UU,
                        heat: CU.baf2RxHeat
                      }).scram && pU.heat < fs ? KU(!0) : AU(UU ? `${iM}rxResizeCooling` : `${iM}rxResizeHot`, {
                        pct: String(fs)
                      })
                    },
                    children: [xU, " \u270e"]
                  }) : xU, " \xb7 ", dU(TU ? null !== (aU = null === qU || void 0 === qU ? void 0 : qU.label) && void 0 !== aU ? aU : `${iM}rxState_running` : `${iM}rxSubPlanShort`)]
                })]
              })]
            }), (0, jX.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [HU && !fU && (0, jX.jsx)(Qn, {
                kind: "reactor",
                busy: HU.busy.has("apart"),
                whyNot: FU ? () => {
                  AU(FU.key, FU.params)
                } : null,
                apart: () => {
                  cU.tap("apart", (() => {
                    cU.send("apart")
                  }))
                }
              }), (0, jX.jsx)(Jd.f, {
                onClick: XU
              })]
            })]
          }), HU && lU && (0, jX.jsxs)("div", {
            className: "Baf2RxBody",
            children: [TU ? (0, jX.jsx)(GM, {
              view: HU,
              explain: AU,
              preview: aM(HU.status)
            }) : (0, jX.jsx)(SM, {
              view: HU,
              explain: AU
            }), (0, jX.jsx)(Zn, {
              text: RU ? `${dM(dU,lU)} ${dU(`${iM}rxTapHint`)}` : dM(dU, lU),
              tone: lU.tone,
              explained: sU
            }), fU ? (0, jX.jsxs)(jX.Fragment, {
              children: [(0, jX.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: dU(`${iM}rxNotYours`)
              }), (0, jX.jsx)(Ln, {
                status: HU.status,
                store: cU,
                readOnly: !0
              })]
            }) : TU && !VU ? (0, jX.jsxs)(jX.Fragment, {
              children: [(0, jX.jsx)(TM, {
                view: HU,
                store: cU,
                explain: AU,
                explainOnce: nU
              }), void 0 !== HU.status.baf2RxLayout && un(HU.status) && (0, jX.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, jX.jsx)(Ln, {
                  status: HU.status,
                  store: cU,
                  readOnly: !1,
                  bare: !0
                }), (0, jX.jsx)(Nn, {
                  status: HU.status,
                  store: cU,
                  busy: HU.busy.has("fill")
                })]
              })]
            }) : (0, jX.jsxs)(jX.Fragment, {
              children: [(0, jX.jsx)(fM, {
                view: HU,
                store: cU,
                keepSize: TU ? () => {
                  bU(!1)
                } : void 0
              }), Xh(HU.dims, HU.status.baf2RxDims) && (0, jX.jsx)(WM, {
                need: HU.status.baf2RxNeed,
                explain: AU
              }), (0, jX.jsx)(Ln, {
                status: HU.status,
                store: cU,
                readOnly: !1
              })]
            }), MU && (0, jX.jsx)(jn, {
              id: "baf2ResizeTitle",
              title: `${iM}rxResizeConfirmTitle`,
              body: `${iM}rxResizeConfirmBody`,
              yes: `${iM}rxChangeSize`,
              cancel: () => {
                KU(!1)
              },
              confirm: () => {
                KU(!1), bU(!0)
              }
            })]
          })]
        })
      })
    }
    class tM {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(UU) {
        this.view = UU;
        for (const pU of this.listeners) pU()
      }
      get() {
        return this.view
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function JM(UU) {
      let {
        requests: pU,
        store: aU,
        power: cU,
        water: XU,
        reactor: dU,
        battery: HU,
        collider: sU,
        terminal: hU,
        quests: DU,
        tutorial: vU,
        close: AU,
        leave: nU,
        askIslands: MU,
        showCore: KU,
        openSocial: VU
      } = UU;
      const {
        userContext: bU
      } = (0, ss.d)(), CU = Hs.featureFlags.useSocialFeatures && bU.isLoggedIn(), [rU, TU] = (0, EU.useState)((() => aU.get()));
      (0, EU.useEffect)((() => aU.subscribe((() => {
        TU(aU.get())
      }))), [aU]);
      const fU = "islands" === (null === rU || void 0 === rU ? void 0 : rU.kind) ? rU.backToCore : void 0;
      return (0, jX.jsxs)(jH, {
        requests: pU,
        children: ["core" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(NA, {
          view: rU.core,
          close: AU,
          askIslands: MU
        }), "dropMap" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(QA, {
          message: rU.dropMap,
          quests: DU,
          close: AU,
          leave: nU
        }), "islands" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(Hn, {
          message: rU.islands,
          arrivedAtMs: rU.arrivedAtMs,
          close: fU ? () => {
            KU(fU)
          } : AU,
          leave: nU,
          openSocial: CU ? VU : null
        }), "quests" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(gv, {
          store: DU,
          tutorial: vU,
          close: AU
        }), "transfer" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(Mv, {
          message: rU.transfer,
          arrivedAtMs: rU.arrivedAtMs,
          close: AU,
          leave: nU
        }), "power" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(pH, {
          store: cU,
          close: AU
        }), "water" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(iH, {
          store: XU,
          close: AU
        }), "reactor" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(QM, {
          store: dU,
          close: AU
        }), "battery" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(lM, {
          store: HU,
          close: AU
        }), "collider" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(vD, {
          store: sU,
          close: AU
        }), "terminal" === (null === rU || void 0 === rU ? void 0 : rU.kind) && (0, jX.jsx)(qn, {
          store: hU,
          close: AU,
          send: UU => {
            pU.send(np, UU)
          }
        })]
      })
    }

    function yM(UU, pU) {
      return "core" === (null === UU || void 0 === UU ? void 0 : UU.kind) && pU.baf2CoreTier > UU.core.message.baf2CoreTier
    }
    var kM = aU(66812);

    function oM(UU, pU) {
      return UU.distSq - pU.distSq
    }
    class gM {
      constructor() {
        this.list = [], this.pool = []
      }
      add(UU, pU, aU, EU) {
        let cU = this.pool[this.list.length];
        cU || (cU = {
          x: 0,
          y: 0,
          distSq: 0,
          element: pU,
          liftRem: aU,
          dot: EU
        }, this.pool.push(cU)), cU.x = UU.x, cU.y = UU.y, cU.distSq = UU.distSq, cU.element = pU, cU.liftRem = aU, cU.dot = EU, this.list.push(cU)
      }
    }
    class mM {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = UU, this.sizes = new WeakMap, this.observer = new ResizeObserver((UU => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const pU of UU) {
            const UU = pU.borderBoxSize[0];
            "dot" !== pU.target.dataset.crowded && 0 !== UU.inlineSize && 0 !== UU.blockSize && this.sizes.set(pU.target, {
              width: UU.inlineSize,
              height: UU.blockSize
            })
          }
        })), this.remPx = 16, this.pA = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mV = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mV)
      }
      observe(UU) {
        this.observer.observe(UU)
      }
      unobserve(UU) {
        this.observer.unobserve(UU)
      }
      run(UU) {
        const pU = UU.list;
        pU.sort(oM);
        const aU = this.pxPerVw,
          EU = this.pxPerVh;
        this.pA.length = 0, this.hud && this.pA.push(...this.hud.boxes(performance.now()));
        for (const XU of pU) {
          var cU;
          const UU = this.sizes.get(XU.element);
          let pU = "no";
          if (UU && UU.width > 0) {
            const cU = XU.x * aU,
              dU = XU.y * EU - XU.liftRem * this.remPx;
            this.fit(cU, dU, UU.width, UU.height) || (pU = XU.dot && this.fit(cU, dU, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (cU = XU.element.dataset.crowded) && void 0 !== cU ? cU : "no") !== pU && ("no" === pU ? delete XU.element.dataset.crowded : XU.element.dataset.crowded = pU), "hidden" !== pU && (0, kM.d)(XU.element, XU.x, XU.y)
        }
        pU.length = 0
      }
      fit(UU, pU, aU, EU) {
        const cU = UU - aU / 2,
          XU = UU + aU / 2,
          dU = pU - EU,
          HU = this.pA;
        for (let sU = 0; sU < HU.length; sU += 4)
          if (cU < HU[sU + 1] - 2 && XU > HU[sU] + 2 && dU < HU[sU + 3] - 2 && pU > HU[sU + 2] + 2) return !1;
        return HU.push(cU, XU, dU, pU), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mV)
      }
    }
    const wM = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class OM {
      constructor() {
        this.cards = wM.map((UU => document.getElementsByClassName(UU))), this.watched = wM.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(UU) {
        UU - this.refreshedAt > 1e3 && (this.refreshedAt = UU, this.stale = !0);
        for (let aU = 0; aU < this.cards.length; aU++) {
          var pU;
          const UU = null !== (pU = this.cards[aU][0]) && void 0 !== pU ? pU : null;
          UU !== this.watched[aU] && this.watch(aU, UU)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let UU = 0; UU < this.watched.length; UU++) this.watch(UU, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const UU = this.list;
        UU.length = 0;
        for (const pU of this.watched) {
          if (!pU || pU.closest(".NoRoom")) continue;
          const aU = pU.getBoundingClientRect();
          let EU = aU.top,
            cU = aU.bottom;
          if (pU === this.watched[0] && this.hud) {
            const UU = this.hud.getBoundingClientRect();
            EU = Math.max(EU, UU.top), cU = Math.min(cU, UU.bottom)
          }
          aU.width > 0 && cU > EU && UU.push(aU.left, aU.right, EU, cU)
        }
      }
      watch(UU, pU) {
        const aU = this.watched[UU];
        var EU, cU;
        (aU && this.sizes.unobserve(aU), this.watched[UU] = pU, this.stale = !0, pU && this.sizes.observe(pU), 0 === UU) && (null === (EU = this.hud) || void 0 === EU || EU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (cU = null === pU || void 0 === pU ? void 0 : pU.closest(".Baf2QuestHud")) && void 0 !== cU ? cU : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var UK = aU(66816);
    class pK {
      constructor(UU) {
        this.onElement = UU, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(UU) {
        const pU = [];
        for (let aU = 0; aU + 4 < UU.length; aU += 5) {
          const EU = [UU[aU], UU[aU + 1], UU[aU + 2]];
          pU.push({
            key: EU.join(","),
            pos: EU,
            status: Mc[UU[aU + 3]],
            kind: Rp[UU[aU + 4]]
          })
        }
        this.markers = pU, this.keys = new Set(pU.map((UU => {
          let {
            key: pU
          } = UU;
          return pU
        }))), this.notify()
      }
      covers(UU) {
        return this.keys.has(UU)
      }
      get() {
        return this.markers
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      bind(UU) {
        let pU = this.refs.get(UU);
        return pU || (pU = pU => {
          const aU = this.elements.get(UU);
          var EU, cU;
          aU && (null === (EU = this.onElement) || void 0 === EU || EU.call(this, aU, !1));
          pU ? (this.elements.set(UU, pU), null === (cU = this.onElement) || void 0 === cU || cU.call(this, pU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, pU)), pU
      }
      onAfterRender(UU, pU, aU) {
        for (const EU of this.markers) {
          const cU = this.elements.get(EU.key);
          if (!cU) continue;
          const XU = (0, UK.c)(cU, UU, pU, EU.pos, 1.05, 24);
          XU && aU.add(XU, cU, .45, !0)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    const aK = {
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

    function EK(UU, pU) {
      var aU;
      if ("noFuel" === UU) {
        var EU, cU;
        const UU = null === (EU = zp[pU]) || void 0 === EU || null === (cU = EU.fuels) || void 0 === cU ? void 0 : cU.find((UU => Ea.includes(UU)));
        return null !== UU && void 0 !== UU ? UU : aK.noFuel
      }
      return void 0 !== (null === (aU = zp[pU]) || void 0 === aU ? void 0 : aU.cryoMade) ? "noOutlet" === UU ? "Fluid Pipe" : "noInput" === UU ? "Biomass" : aK[UU] : aK[UU]
    }
    const cK = (0, EU.memo)((function(UU) {
        let {
          status: pU,
          kind: aU,
          bindRef: EU
        } = UU;
        const {
          t: cU
        } = (0, jc.J)(), XU = EK(pU, aU);
        return (0, jX.jsxs)("div", {
          className: Nc()("Baf2StallMarker", pU),
          ref: EU,
          hidden: !0,
          children: [XU && (0, jX.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, jX.jsx)(Qc.d, {
              itemName: XU,
              amount: 0
            })
          }), (0, jX.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === pU ? "?" : "!"
          }), (0, jX.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: cU(`buildAFactory2Game:stallTag_${pU}`)
          })]
        })
      })),
      XK = (0, EU.memo)((function(UU) {
        let {
          controller: pU
        } = UU;
        const [aU, cU] = (0, EU.useState)((() => pU.get()));
        return (0, EU.useEffect)((() => (cU(pU.get()), pU.subscribe((() => {
          cU(pU.get())
        })))), [pU]), (0, jX.jsx)("div", {
          className: "Baf2StallMarkers",
          children: aU.map((UU => (0, jX.jsx)(cK, {
            status: UU.status,
            kind: UU.kind,
            bindRef: pU.bind(UU.key)
          }, UU.key)))
        })
      })),
      dK = Va.h + 150;
    class HK {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(UU, pU) {
        const aU = pU - UU;
        null === this.offset || aU < this.offset ? this.offset = aU : this.offset = Math.min(aU, this.offset + .02 * (pU - this.sampledAt)), this.sampledAt = pU
      }
      toLocal(UU) {
        var pU;
        return UU + (null !== (pU = this.offset) && void 0 !== pU ? pU : 0) + dK
      }
    }
    var sK = aU(66818);
    const hK = 15 * Math.PI / 180,
      DK = Math.SQRT2,
      vK = [4, 2];

    function AK(UU, pU) {
      const aU = [1 / 0, 1 / 0, 1 / 0],
        EU = [-1 / 0, -1 / 0, -1 / 0];
      for (const sU of UU)
        for (let UU = 0; UU < 3; UU++) aU[UU] = Math.min(aU[UU], sU[UU]), EU[UU] = Math.max(EU[UU], sU[UU]);
      const cU = (aU[0] + EU[0]) / 2,
        XU = (aU[1] + EU[1]) / 2,
        dU = (aU[2] + EU[2]) / 2;
      let HU = 0;
      for (const sU of UU) HU = Math.max(HU, Math.hypot(sU[0] - cU, sU[1] - XU, sU[2] - dU));
      return {
        x: cU,
        y: XU,
        z: dU,
        r: HU + pU
      }
    }

    function nK(UU, pU, aU, EU, cU, XU, dU) {
      let HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      UU.x = pU[0], UU.y = pU[1], UU.z = pU[2], UU.dx = aU[0], UU.dy = aU[1], UU.dz = aU[2];
      const sU = Math.min(Math.PI, Math.atan(Math.sqrt(EU * EU + cU * cU)) + hK + HU);
      UU.cosHalf = Math.cos(sU), UU.sinHalf = Math.sin(sU), UU.pxPerBlock = XU / (2 * cU), UU.frameMs = dU
    }

    function MK(UU, pU, aU) {
      const EU = pU.x - UU.x,
        cU = pU.y - UU.y,
        XU = pU.z - UU.z,
        dU = Math.sqrt(EU * EU + cU * cU + XU * XU);
      if (dU <= pU.r + 8) return 1;
      const HU = pU.r / dU,
        sU = Math.sqrt(1 - HU * HU),
        hU = sU < -UU.cosHalf,
        DU = (EU * UU.dx + cU * UU.dy + XU * UU.dz) / dU;
      if (!hU && DU < UU.cosHalf * sU - UU.sinHalf * HU) return 0;
      const vU = aU * DK * UU.frameMs * UU.pxPerBlock / (dU - pU.r);
      for (let AU = 0; AU < vK.length; AU++)
        if (vU * vK[AU] <= 1) return vK[AU];
      return 1
    }

    function KK(UU, pU) {
      return {
        name: UU,
        at: pU,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const VK = [0, 0, 0];

    function bK(UU, pU, aU) {
      let [, EU, cU, XU, dU, HU] = pU;
      const sU = Va.f * (null !== dU && void 0 !== dU ? dU : 1),
        hU = [];
      for (let nU = 0; nU < EU.length; nU += 3) hU.push([EU[nU] + .5, EU[nU + 1] + .65, EU[nU + 2] + .5]);
      const DU = [];
      for (let nU = 0; nU < hU.length - 1; nU++) {
        const [UU, pU] = [hU[nU], hU[nU + 1]];
        DU.push([(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2])
      }
      const vU = hU.slice(1, -1),
        AU = new Uint8Array(vU.length);
      for (const nU of null !== HU && void 0 !== HU ? HU : []) AU[nU >> 1] |= 1 & nU ? 2 : 1;
      return {
        island: UU,
        length: vU.length,
        loop: XU,
        cellsPerMs: sU,
        edges: DU,
        YF: vU,
        bounds: AK([...DU, ...vU], .3),
        changed: !0,
        culled: !1,
        hide: AU,
        items: cU.map((UU => {
          let [pU, EU] = UU;
          return KK(pU, (0, Va.A)(pU, EU, aU, sU).at)
        }))
      }
    }

    function CK(UU, pU) {
      const {
        items: aU
      } = UU;
      if (0 === aU.length) return;
      const EU = UU.length / UU.cellsPerMs,
        cU = Math.floor((pU - aU[0].at) / EU) - 1;
      if (cU > 0)
        for (const XU of aU) XU.at += cU * EU
    }

    function rK(UU, pU) {
      const aU = Math.min(Math.floor(pU), UU.length - 1),
        EU = UU.hide[aU];
      return 0 !== EU && 0 !== (EU & (pU - aU < .5 ? 1 : 2))
    }

    function TK(UU, pU) {
      const aU = Math.min(Math.floor(pU), UU.length - 1),
        EU = pU - aU,
        cU = EU < .5,
        XU = cU ? UU.edges[aU] : UU.YF[aU],
        dU = cU ? UU.YF[aU] : UU.edges[aU + 1],
        HU = cU ? 2 * EU : 2 * EU - 1;
      VK[0] = XU[0] + (dU[0] - XU[0]) * HU, VK[1] = XU[1] + (dU[1] - XU[1]) * HU, VK[2] = XU[2] + (dU[2] - XU[2]) * HU
    }
    const fK = Math.PI / 4;
    class WK {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new HK, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mV = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(UU) {
        const pU = performance.now();
        this.clock.sample(UU.baf2BeltLinesAt, pU), this.queue(UU.baf2BeltLinesAt, UU, 0, null, null, 0), this.applyDue(pU)
      }
      onMoves(UU) {
        const pU = performance.now(),
          aU = UU.baf2BeltMovesAt;
        this.clock.sample(aU, pU);
        for (const [EU, cU, XU, dU] of UU.baf2BeltMoveList) null === cU ? this.queue(aU - XU, null, EU, null, null, null !== dU && void 0 !== dU ? dU : 0) : this.queue(aU - XU, null, EU, cU, null !== dU && void 0 !== dU ? dU : null, 0);
        this.applyDue(pU)
      }
      start(UU) {
        this.pool = new sK.e(UU, {
          scale: .3,
          yaw: fK
        }, 64), this.mV(), window.addEventListener("resize", this.mV)
      }
      onAfterRender(UU) {
        const {
          pool: pU
        } = this;
        if (!pU) return;
        const aU = performance.now(),
          EU = aU - this.lastRenderAt;
        this.lastRenderAt = aU, EU < 100 && (this.frameMs += .1 * (EU - this.frameMs));
        const cU = aU + this.frameMs;
        this.applyDue(cU);
        const XU = UU.cameraPosition,
          dU = pU.follow(XU);
        this.setView(UU, XU);
        const HU = this.frame++;
        for (let sU = 0; sU < this.shown.length; sU++) {
          const UU = this.shown[sU],
            aU = MK(this.view, UU.bounds, UU.cellsPerMs),
            EU = UU.culled && 0 !== aU;
          if (UU.culled = 0 === aU, !dU && !UU.changed && !EU && (0 === aU || (HU + sU) % aU !== 0)) continue;
          UU.changed = !1, UU.loop && (CK(UU, cU), (0, Va.u)(UU.items, UU.length, cU, UU.cellsPerMs));
          let XU = UU.length;
          for (let HU = 0; HU < UU.items.length; HU++) {
            const aU = UU.items[HU],
              EU = (0, Va.E)(aU.at, XU, cU, UU.cellsPerMs);
            if (XU = EU - Va.n, rK(UU, EU)) {
              null === aU.kind || aU.hidden || (aU.kind.hide(aU.slot), aU.hidden = !0);
              continue
            }
            let sU = aU.kind;
            if (null === sU) {
              if (sU = pU.kindOf(aU.name), null === sU) continue;
              aU.kind = sU, aU.slot = sU.take(), aU.hidden = !0, aU.drawn = NaN
            } else if (EU === aU.drawn && !aU.hidden && !dU) continue;
            TK(UU, EU), sU.write(aU.slot, VK[0], VK[1], VK[2]), aU.hidden = !1, aU.drawn = EU
          }
        }
        pU.commit()
      }
      dispose() {
        var UU;
        window.removeEventListener("resize", this.mV), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (UU = this.pool) || void 0 === UU || UU.dispose(), this.pool = null
      }
      setView(UU, pU) {
        const {
          cameraDir: aU,
          lastDir: EU
        } = this, cU = UU.cameraDirection;
        for (let DU = 0; DU < 3; DU++) EU[DU] = aU[DU], aU[DU] = cU[DU];
        const XU = aU[0] * EU[0] + aU[1] * EU[1] + aU[2] * EU[2],
          dU = Number.isNaN(XU) ? 0 : Math.acos(Math.min(1, Math.max(-1, XU))),
          {
            width: HU,
            height: sU
          } = this,
          hU = UU.tanHalfFovX;
        nK(this.view, pU, aU, hU, hU * sU / HU, sU * window.devicePixelRatio, this.frameMs, dU)
      }
      queue(UU, pU, aU, EU, cU, XU) {
        const dU = Math.max(this.clock.toLocal(UU), this.lastPendingAt);
        this.lastPendingAt = dU, this.pending.push({
          at: dU,
          lines: pU,
          line: aU,
          name: EU,
          pos: cU,
          idx: XU
        })
      }
      applyDue(UU) {
        const {
          pending: pU
        } = this;
        for (; this.pendingHead < pU.length && pU[this.pendingHead].at <= UU;) {
          const UU = pU[this.pendingHead++];
          if (UU.lines) this.applyLines(UU.lines, UU.at), UU.lines = null;
          else {
            const pU = this.lines.get(UU.line);
            pU && this.applyMove(pU, UU, UU.at)
          }
        }
        this.pendingHead === pU.length ? (pU.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > pU.length && (pU.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(UU, pU) {
        this.clearIsland(UU.baf2BeltIsland);
        for (const aU of UU.baf2BeltLineList) this.lines.set(aU[0], bK(UU.baf2BeltIsland, aU, pU));
        this.shown = [...this.lines.values()]
      }
      applyMove(UU, pU, aU) {
        let {
          name: EU,
          pos: cU,
          idx: XU
        } = pU;
        UU.changed = !0, UU.loop && (CK(UU, aU), (0, Va.u)(UU.items, UU.length, aU, UU.cellsPerMs)), null !== EU && null !== cU ? (0, Va.w)(UU.items, UU.length, KK(EU, aU), cU, aU, UU.cellsPerMs) : null !== EU ? UU.items.push(KK(EU, aU)) : UU.items.length > XU && this.release((0, Va.G)(UU.items, UU.length, aU, UU.cellsPerMs, XU))
      }
      clearIsland(UU) {
        for (const [pU, aU] of this.lines)
          if (aU.island === UU) {
            for (const UU of aU.items) this.release(UU);
            this.lines.delete(pU)
          }
      }
      release(UU) {
        null !== UU.kind && (UU.kind.release(UU.slot), UU.kind = null, UU.slot = -1, UU.hidden = !0, UU.drawn = NaN)
      }
    }
    var qK = aU(43370),
      lK = aU(66826);

    function RK(UU) {
      const [pU, aU] = (0, EU.useState)(UU.lastPlayerY());
      return (0, Kv.c)(wc, aU), (0, EU.useEffect)((() => {
        aU(UU.lastPlayerY())
      }), [UU]), pU
    }

    function FK(UU) {
      let {
        depth: pU,
        store: aU,
        t: EU
      } = UU;
      const cU = RK(aU);
      if (null === cU) return null;
      const [XU, dU] = pU, HU = cU > XU ? XU : null !== dU && cU < dU ? dU : null, sU = {
        y: GX(cU),
        target: null === HU ? "" : GX(HU)
      };
      return (0, jX.jsx)("span", {
        className: Nc()("Baf2QuestDepth", {
          Reached: null === HU
        }),
        children: EU(`${Tv}${null===HU?"questDepthReached":"questDepth"}`, sU)
      })
    }

    function PK(UU) {
      let {
        also: pU,
        view: aU,
        t: EU
      } = UU;
      return (0, jX.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, jX.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, jX.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jX.jsx)("strong", {
            children: EU(`${Tv}questAlsoDownHere`)
          }), (0, jX.jsx)("span", {
            className: "Baf2QuestChips",
            children: pU.map((UU => {
              let [pU, cU, XU, dU] = UU;
              return (0, jX.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": EU(`${Tv}questAlsoItem`, {
                  item: Wv(EU, aU.itemNames[pU], pU),
                  have: String(cU),
                  need: String(XU)
                }),
                children: [(0, jX.jsx)(Fv, {
                  item: pU
                }), (0, jX.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${cU}/${XU}`
                }), null !== dU && (0, jX.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: EU(`${Tv}questAlsoDepth`, {
                    y: GX(dU)
                  })
                })]
              }, pU)
            }))
          })]
        })]
      })
    }

    function IK(UU, pU, aU, EU, cU) {
      const XU = Math.min(aU, Math.max(0, pU - UU)),
        dU = cU ? UU : Math.max(UU, Math.min(EU - XU / 2, pU - XU));
      return {
        top: dU,
        maxHeight: Math.max(0, pU - dU)
      }
    }

    function ZK(UU) {
      const pU = UU.firstElementChild,
        aU = pU ? pU.scrollHeight - pU.clientHeight : 0;
      return UU.getBoundingClientRect().height + Math.max(0, aU)
    }

    function xK(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (pU.every((pU => pU.bottom <= UU))) return UU;
      let EU = 0;
      for (const {
          bottom: cU
        }
        of pU) {
        if (cU > UU + aU || cU <= EU) continue;
        pU.some((UU => UU.top < cU - .5 && UU.bottom > cU + .5)) || (EU = cU)
      }
      return EU > 0 ? EU : UU
    }

    function zK(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      const aU = UU.getBoundingClientRect().top,
        EU = [],
        cU = document.createTreeWalker(pU, NodeFilter.SHOW_TEXT),
        XU = document.createRange(),
        dU = UU => {
          UU.height > 0 && EU.push({
            top: UU.top - aU,
            bottom: UU.bottom - aU
          })
        };
      for (let hU = cU.nextNode(); hU; hU = cU.nextNode()) {
        var HU, sU;
        if (null !== (HU = hU.textContent) && void 0 !== HU && HU.trim() && (null === (sU = hU.parentElement) || void 0 === sU || !sU.closest(".Baf2QuestStepMark"))) {
          XU.selectNodeContents(hU);
          for (const UU of XU.getClientRects()) dU(UU)
        }
      }
      for (const hU of pU.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) dU(hU.getBoundingClientRect());
      return EU
    }
    var BK = aU(7209),
      uK = aU(7712);

    function YK(UU) {
      let {
        expanded: pU,
        inventoryOpen: aU,
        children: cU
      } = UU;
      const XU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        const UU = XU.current,
          EU = null === UU || void 0 === UU ? void 0 : UU.closest(".RightElements"),
          cU = null === UU || void 0 === UU ? void 0 : UU.firstElementChild;
        if (!UU || !EU || !cU) return;
        const dU = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          HU = `${dU}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, lK.e)(HU, [EU, cU], (() => {
          const XU = [...document.querySelectorAll(dU)];
          if (0 === XU.length && !(0, uK.d)()) return;
          const HU = EU.getBoundingClientRect(),
            sU = 0 === XU.length ? HU.top : Math.max(...XU.map((UU => UU.getBoundingClientRect().bottom))),
            hU = aU ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (hU) {
            const pU = parseFloat(getComputedStyle(cU).marginLeft) + parseFloat(getComputedStyle(cU).marginRight),
              aU = HU.right - hU.getBoundingClientRect().right - 8 - pU;
            UU.style.setProperty("--baf2-quest-room", `${aU}px`), UU.classList.toggle("NoRoom", aU < 150)
          } else UU.style.removeProperty("--baf2-quest-room"), UU.classList.remove("NoRoom");
          const DU = sU - HU.top + 8,
            vU = NK(UU, EU, DU) - 8,
            AU = window.innerHeight / 2 - HU.top;
          UU.classList.remove("Tight");
          const nU = ZK(cU),
            {
              top: MU,
              maxHeight: KU
            } = IK(DU, vU, nU, AU, (0, iX.e)());
          let VU = KU;
          if (!pU && nU > KU) {
            VU = nU <= KU + 8 ? nU : xK(KU, zK(cU), 8);
            const pU = cU.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (pU && zK(cU, pU).some((UU => UU.bottom > VU))) {
              UU.classList.add("Tight");
              const pU = ZK(cU);
              VU = pU <= KU + 8 ? pU : xK(KU, zK(cU), 8)
            }
          }
          UU.style.top = `${MU}px`, UU.style.maxHeight = `${VU}px`
        }))
      }), [aU, pU]), (0, jX.jsx)("div", {
        ref: XU,
        className: Nc()("Baf2QuestHud", {
          Expanded: pU
        }),
        children: cU
      })
    }

    function NK(UU, pU, aU) {
      const EU = pU.getBoundingClientRect(),
        cU = UU.getBoundingClientRect(),
        XU = (0, BK.p)(cU.left, cU.right, EU.top + aU);
      return null !== XU && XU < EU.bottom ? XU - EU.top : EU.height - (parseFloat(getComputedStyle(pU).paddingBottom) || 0)
    }

    function LK(UU) {
      let {
        amount: pU,
        t: aU
      } = UU;
      return (0, jX.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, jX.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, jX.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: aU(`${Tv}questStepsDone`, {
            amount: String(pU)
          })
        })]
      })
    }

    function GK(UU) {
      let {
        pulse: pU
      } = UU;
      return 0 === pU ? null : (0, jX.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, pU)
    }

    function SK(UU) {
      var pU;
      let {
        store: aU
      } = UU;
      const cU = (0, Kv.e)(mc, aU.get()),
        [XU, dU] = (0, EU.useState)(!1),
        {
          t: HU
        } = (0, jc.J)(),
        sU = (0, iX.i)(),
        hU = (0, Bc.n)(),
        DU = "inventory" === (0, uc.y)(hU),
        vU = hU.length > 0 && !DU;
      if (!aX(cU) || vU || "off" === cU.tutorial) return null;
      const AU = dX(cU.rows),
        nU = AU.filter((UU => UU.done)).length,
        MU = AX(cU.rows, sU ? 0 : 2),
        KU = sU ? MU : DX(cU.rows, MU),
        VU = XU ? cU.rows : KU,
        bU = XU || sU ? [] : vX(cU.rows, KU),
        CU = XU || KU.length < cU.rows.length || null !== cU.reward,
        rU = cX(cU),
        TU = rU ? HU(`${Tv}questLineComplete`) : cU.tier ? Zv(HU, cU.tier) : HU(`${Tv}currentQuest`),
        fU = XX(cU);
      return (0, jX.jsx)(qK.d, {
        placement: "topRight",
        children: (0, jX.jsx)(YK, {
          expanded: XU,
          inventoryOpen: DU,
          children: (0, jX.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: fv,
            children: [null !== cU.name && (0, jX.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, jX.jsx)(GK, {
                pulse: cU.pulse
              }), (0, jX.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, jX.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [TU, fU && (0, jX.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": HU(`${Tv}questPlaceLabel`, {
                      n: String(fU[0]),
                      total: String(fU[1])
                    }),
                    children: HU(`${Tv}questPlace`, {
                      n: String(fU[0]),
                      total: String(fU[1])
                    })
                  }), cU.tier && cU.core && !rU && (0, jX.jsx)(xv, {
                    core: cU.core,
                    t: HU
                  })]
                })
              }), (0, jX.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: HU(`${Tv}${cU.name[0]}`, lv(cU.name[1]))
              }), (AU.length > 1 || CU) && (0, jX.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [AU.length > 1 && (0, jX.jsx)(zv, {
                  rows: AU,
                  t: HU
                }), CU && (0, jX.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": XU,
                  onClick: () => {
                    dU(!XU)
                  },
                  children: [(0, jX.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: HU(`${Tv}questStepsToggle`, {
                      done: String(nU),
                      total: String(AU.length)
                    })
                  }), (0, jX.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: XU ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, jX.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [VU.map(((UU, pU) => {
                  var XU;
                  const dU = UU.current && cU.depth;
                  return (0, jX.jsxs)(EU.Fragment, {
                    children: [(null !== (XU = bU[pU]) && void 0 !== XU ? XU : 0) > 0 && (0, jX.jsx)(LK, {
                      amount: bU[pU],
                      t: HU
                    }), (0, jX.jsx)(Bv, {
                      row: UU,
                      view: cU,
                      t: HU,
                      extra: dU && (0, jX.jsx)(FK, {
                        depth: dU,
                        store: aU,
                        t: HU
                      })
                    })]
                  }, UU.id)
                })), (null !== (pU = bU[VU.length]) && void 0 !== pU ? pU : 0) > 0 && (0, jX.jsx)(LK, {
                  amount: bU[VU.length],
                  t: HU
                }), cU.also.length > 0 && (0, jX.jsx)(PK, {
                  also: cU.also,
                  view: cU,
                  t: HU
                })]
              }), XU && cU.reward && (0, jX.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [HU(`${Tv}questReward`), (0, jX.jsx)(Fv, {
                  item: cU.reward
                }), Wv(HU, cU.itemNames[cU.reward], cU.reward)]
              })]
            }), cU.side && (0, jX.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [pX(cU, Date.now()) && (0, jX.jsx)(GK, {
                pulse: cU.sideCameUpAt
              }), (0, jX.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: HU(`${Tv}questSide`)
              }), (0, jX.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: HU(`${Tv}${cU.side.name[0]}`, lv(cU.side.name[1]))
              }), (0, jX.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, jX.jsx)(Bv, {
                  row: cU.side.row,
                  view: cU,
                  t: HU
                })
              })]
            })]
          })
        })
      })
    }
    const iK = "baf2ToastView";
    class jK {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = UU, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: UU,
          holdMs: pU
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const UU = this.dropCovered();
          UU && this.show(UU.message, UU.holdMs)
        }), 250));
        const aU = this.dropCovered();
        null !== aU && (aU.holdMs > 0 || "baf2ToastCelebrate" === aU.message.baf2ToastStyle) && "baf2ToastCelebrate" !== UU.baf2ToastStyle && this.show(aU.message, aU.holdMs);
        const EU = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== UU.baf2ToastStyle && EU > 0) return this.pending = {
          message: UU,
          holdMs: pU
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const UU = this.pending;
          this.pending = null, UU && this.present(UU.message, UU.holdMs)
        }), EU));
        this.present(UU, pU)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(UU, pU) {
        this.clearTimers(), this.pending = null;
        const aU = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: UU.baf2ToastText,
          style: UU.baf2ToastStyle,
          swapped: aU,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === UU.baf2ToastStyle ? 1500 : pU), this.Ov();
        const EU = Math.min(8e3, Math.max(1e3, UU.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), EU)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Ov(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ov()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const UU = this.covering;
        return this.covering = null, UU
      }
      Ov() {
        kc.n.Ov(iK, this.view, !0)
      }
    }
    var eK = aU(89),
      QK = aU(2016);
    const tK = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function JK(UU) {
      let {
        store: pU
      } = UU;
      const aU = (0, Kv.e)(iK, pU.get()),
        EU = null !== (0, Bc.q)(),
        cU = aU && (0, jX.jsxs)("div", {
          className: Nc()("Baf2Toast", tK[aU.style], {
            Swapped: aU.swapped,
            Leaving: aU.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === aU.style && (0, jX.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, jX.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, jX.jsx)(tc.c, {
              text: aU.text
            })
          })]
        }, aU.id);
      return EU ? (0, eK.createPortal)((0, jX.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: cU
      }), (0, QK.d)()) : (0, jX.jsx)(qK.d, {
        children: cU
      })
    }
    const yK = "baf2AreaView";

    function kK(UU) {
      return "home" === UU.baf2AreaPlace && void 0 !== UU.baf2AreaNameText
    }
    class oK {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(UU, pU) {
        pU && kK(UU) ? this.held = UU : this.show(UU)
      }
      release() {
        const UU = this.held;
        null !== UU && this.show(UU)
      }
      show(UU) {
        this.clearTimer(), this.held = null;
        const pU = void 0 === UU.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: UU,
          ms: pU
        }, this.Ov(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ov()
        }), pU)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Ov() {
        kc.n.Ov(yK, this.view, !0)
      }
    }

    function gK(UU) {
      var pU;
      let {
        store: aU
      } = UU;
      const {
        t: EU
      } = (0, jc.J)(), cU = (0, Kv.e)(yK, aU.get());
      if (!cU) return null;
      const {
        area: XU
      } = cU, dU = XU.baf2AreaResetMinutes;
      return (0, jX.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": XU.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${cU.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jX.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), XU.baf2AreaHeading && (0, jX.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: EU(XU.baf2AreaHeading)
        }), (0, jX.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (pU = XU.baf2AreaNameText) && void 0 !== pU ? pU : EU(XU.baf2AreaName)
        }), XU.baf2AreaNote && (0, jX.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: EU(XU.baf2AreaNote)
        }), void 0 !== dU && (0, jX.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: EU("buildAFactory2Game:areaWildsReset", {
            time: SX(EU, 60 * dU)
          })
        })]
      }, cU.id)
    }
    const mK = "baf2GearGauge";
    class wK {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      NA(UU) {
        var pU;
        if (this.clearLinger(), null === UU.gearPowerKind) return void this.set(null);
        const aU = "jetpack" === UU.gearPowerKind && (EU = UU.gearChargeState, cU = UU.gearCharge, "flying" === EU || "charging" === EU || "outOfCharge" === EU || "ceiling" === EU || "offPlot" === EU || "noPower" === EU && cU <= 0);
        var EU, cU;
        const XU = !0 === (null === (pU = this.view) || void 0 === pU ? void 0 : pU.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          dU = aU || "jetpack" === UU.gearPowerKind && XU;
        this.set({
          gauge: UU,
          jetShown: dU
        }), dU && !aU && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(UU) {
        this.view = UU, kc.n.Ov(mK, UU, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const OK = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function UV(UU) {
      let {
        store: pU
      } = UU;
      const aU = (0, Kv.e)(mK, pU.get());
      return aU ? "jetpack" === aU.gauge.gearPowerKind ? (0, jX.jsx)(pV, {
        view: aU
      }) : (0, jX.jsx)(aV, {
        gauge: aU.gauge
      }) : null
    }

    function pV(UU) {
      let {
        view: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), {
        gauge: EU
      } = pU, cU = EU.gearChargeMax > 0 ? Math.max(0, Math.min(1, EU.gearCharge / EU.gearChargeMax)) : 0, XU = OK[EU.gearChargeState], dU = XU ? aU(XU) : null;
      return (0, jX.jsxs)("div", {
        className: Nc()("Baf2JetArc", {
          Shown: pU.jetShown,
          Low: cU < .2,
          Warm: cU >= .2 && cU < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - cU)
        },
        "aria-hidden": !pU.jetShown,
        children: [(0, jX.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, jX.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: cV,
            pathLength: 100
          }), (0, jX.jsx)("path", {
            className: "Baf2JetArcFill",
            d: cV,
            pathLength: 100
          })]
        }), (0, jX.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * cU), "%"]
        }), dU && (0, jX.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: dU
        })]
      })
    }

    function aV(UU) {
      let {
        gauge: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), EU = EV(aU, pU);
      return null === EU ? null : (0, jX.jsx)(qK.d, {
        children: (0, jX.jsx)("div", {
          className: Nc()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === pU.gearChargeState || "outOfCharge" === pU.gearChargeState
          }),
          role: "status",
          children: EU
        })
      })
    }

    function EV(UU, pU) {
      switch (pU.gearPowerKind) {
        case "skyPack":
          return UU("buildAFactory2Game:gearSkyPack", {
            charge: pU.gearCharge,
            max: pU.gearChargeMax
          });
        case "arcCaster":
        case "novaBlade":
          return UU("buildAFactory2Game:gearIslandDraw", {
            power: vp(pU.gearIslandPower),
            cost: vp(pU.gearCostPerUse)
          });
        case "barrier":
          return UU("buildAFactory2Game:gearBarrier", {
            shield: Math.round(pU.gearCharge),
            max: pU.gearChargeMax,
            power: vp(pU.gearIslandPower)
          });
        default:
          return null
      }
    }
    const cV = (() => {
      const UU = UU => {
        const pU = UU * Math.PI / 180;
        return `${(40*Math.cos(pU)).toFixed(2)} ${(40*Math.sin(pU)).toFixed(2)}`
      };
      return `M ${UU(160)} A 40 40 0 1 1 ${UU(380)}`
    })();
    class XV {
      constructor(UU) {
        this.onElement = UU, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      NA(UU) {
        let pU = UU.baf2LabelsReset || UU.baf2LabelsIsland !== this.island;
        pU && (this.labels.clear(), this.island = UU.baf2LabelsIsland);
        for (const [aU, EU, cU, XU, dU] of UU.baf2LabelsList) {
          const UU = `${aU},${EU},${cU}`,
            HU = this.labels.get(UU);
          null === XU ? pU = this.labels.delete(UU) || pU : HU && HU.item === XU && (HU.count === dU || HU.count >= 0 && dU >= 0) ? HU.count !== dU && (HU.count = dU, this.writeCount(UU, dU)) : (this.labels.set(UU, {
            key: UU,
            pos: [aU, EU, cU],
            item: XU,
            count: dU
          }), this.writeCount(UU, dU), pU = !0)
        }
        if (this.changes++, pU) {
          this.snapshot = [...this.labels.values()];
          for (const UU of this.listeners) UU()
        }
      }
      bindCount(UU) {
        const pU = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${UU}`;
        let aU = this.countRefs.get(pU);
        return aU || (aU = aU => {
          var EU, cU;
          aU ? (this.countElements.set(pU, aU), this.writeCount(UU, null !== (EU = null === (cU = this.labels.get(UU)) || void 0 === cU ? void 0 : cU.count) && void 0 !== EU ? EU : -1)) : (this.countElements.delete(pU), this.countRefs.delete(pU))
        }, this.countRefs.set(pU, aU)), aU
      }
      setCountWords(UU) {
        this.countWords = UU;
        for (const [pU, aU] of this.labels) this.writePart(`words|${pU}`, UU(aU.count), aU.count)
      }
      writeCount(UU, pU) {
        this.writePart(`bare|${UU}`, LX(pU), pU), this.countElements.has(`words|${UU}`) && this.writePart(`words|${UU}`, this.countWords(pU), pU)
      }
      writePart(UU, pU, aU) {
        const EU = this.countElements.get(UU);
        if (!EU || aU < 0) return;
        const cU = EU.firstChild;
        cU && 3 === cU.nodeType && !cU.nextSibling ? cU.nodeValue !== pU && (cU.nodeValue = pU) : EU.textContent !== pU && (EU.textContent = pU)
      }
      list() {
        return this.snapshot
      }
      at(UU) {
        return this.labels.get(`${UU[0]},${UU[1]},${UU[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      bind(UU) {
        let pU = this.refs.get(UU);
        return pU || (pU = pU => {
          const aU = this.elements.get(UU);
          var EU, cU;
          aU && (null === (EU = this.onElement) || void 0 === EU || EU.call(this, aU, !1));
          pU ? (this.elements.set(UU, pU), null === (cU = this.onElement) || void 0 === cU || cU.call(this, pU, !0)) : (this.elements.delete(UU), this.refs.delete(UU))
        }, this.refs.set(UU, pU)), pU
      }
      onAfterRender(UU, pU, aU, EU) {
        for (const cU of this.snapshot) {
          const XU = this.elements.get(cU.key);
          if (!XU) continue;
          if (EU(cU.key)) {
            (0, kM.f)(XU, !0);
            continue
          }
          const dU = (0, UK.c)(XU, UU, pU, cU.pos, 1.1, 24);
          dU && aU.add(dU, XU, 0, !1)
        }
      }
    }
    const dV = (0, EU.memo)((function(UU) {
        let {
          item: pU
        } = UU;
        return (0, jX.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, jX.jsx)(Qc.d, {
            itemName: pU,
            amount: 0
          })
        })
      })),
      HV = (0, EU.memo)((function(UU) {
        let {
          label: pU,
          bindRef: aU,
          countRef: EU,
          wordsRef: cU
        } = UU;
        return (0, jX.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: aU,
          hidden: !0,
          children: [(0, jX.jsx)(dV, {
            item: pU.item
          }), pU.count >= 0 && (0, jX.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, jX.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: cU
            }), (0, jX.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: EU
            })]
          })]
        })
      })),
      sV = (0, EU.memo)((function(UU) {
        let {
          store: pU
        } = UU;
        const {
          t: aU
        } = (0, jc.J)(), [cU, XU] = (0, EU.useState)((() => pU.list()));
        return (0, EU.useEffect)((() => (XU(pU.list()), pU.subscribe((() => {
          XU(pU.list())
        })))), [pU]), (0, EU.useEffect)((() => {
          pU.setCountWords((UU => aU("buildAFactory2Game:labelSiloCount", {
            count: LX(UU)
          })))
        }), [pU, aU]), (0, jX.jsx)("div", {
          className: "Baf2IslandLabels",
          children: cU.map((UU => -2 === UU.count ? null : (0, jX.jsx)(HV, {
            label: UU,
            bindRef: pU.bind(UU.key),
            countRef: pU.bindCount(UU.key),
            wordsRef: pU.bindCount(UU.key, "words")
          }, UU.key)))
        })
      })),
      hV = {
        read: () => !0,
        write: () => {}
      };

    function DV(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }

    function vV(UU) {
      let [pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU] = UU;
      return {
        kind: 0 === sU ? "reactor" : "battery",
        box: ta([pU, aU, EU], cU, XU, dU, HU, void 0 === vU || void 0 === AU ? ya(XU) : [vU, AU]),
        formed: 1 === hU,
        level: DU
      }
    }

    function AV(UU, pU) {
      const aU = [],
        EU = new Map(UU);
      UU.clear();
      for (const cU of pU) {
        const pU = DV(cU.box.ctrl),
          XU = cU.formed ? cU.level : 0;
        UU.set(pU, XU), XU > 0 && 0 === EU.get(pU) && aU.push(cU)
      }
      return aU
    }

    function nV(UU, pU) {
      var aU;
      const EU = DV(UU);
      return null !== (aU = pU.find((UU => DV(UU.box.ctrl) === EU))) && void 0 !== aU ? aU : null
    }
    class MV {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hV;
        this.guideSetting = UU, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = UU.read()
      }
      NA(UU) {
        var pU;
        const aU = new Map;
        for (const EU of UU.baf2RxPlanList) {
          const UU = vV(EU);
          aU.set(DV(UU.box.ctrl), UU)
        }
        this.plans = aU, this.layouts = new Map((null !== (pU = UU.baf2RxLayouts) && void 0 !== pU ? pU : []).map((UU => {
          let [pU, aU, EU, cU] = UU;
          return [DV([pU, aU, EU]), cU]
        }))), this.predicted.clear(), UU.baf2RxFormedAt && (this.formed = {
          ctrl: UU.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const EU of [...this.startersOff]) {
          const UU = aU.get(EU);
          UU && !UU.formed || this.startersOff.delete(EU)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((UU => this.planByKey(UU)))
      }
      planAt(UU) {
        return this.planByKey(DV(UU))
      }
      predictSize(UU, pU) {
        this.predicted.set(DV(UU), pU), this.changed()
      }
      unpredict(UU) {
        this.predicted.delete(DV(UU)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(UU) {
        var pU;
        const aU = DV(UU);
        return this.predicted.has(aU) ? null : null !== (pU = this.layouts.get(aU)) && void 0 !== pU ? pU : null
      }
      showsStarter(UU) {
        return !this.startersOff.has(DV(UU))
      }
      setStarter(UU, pU) {
        const aU = DV(UU);
        pU ? this.startersOff.delete(aU) : this.startersOff.add(aU), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(UU) {
        this.guide = UU, this.guideSetting.write(UU), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(UU) {
        const pU = this.plans.get(UU);
        if (!pU) return null;
        const aU = this.predicted.get(UU);
        return aU ? {
          ...pU,
          box: ka(pU.box, pU.kind, aU[0], aU[1], aU[2])
        } : pU
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var KV = aU(951),
      VV = aU(66608);

    function bV(UU, pU) {
      const aU = UU.w - 2,
        EU = UU.d - 2;
      return 1 === qs([aU, UU.h - 2, EU], pU % aU, Math.floor(pU / (aU * EU)), Math.floor(pU / aU) % EU) ? "rod" : "channel"
    }

    function CV(UU, pU, aU) {
      if ("reactor" !== UU.kind || UU.formed || !pU) return !1;
      const EU = ma(UU.box);
      for (let cU = 0; cU < EU; cU++) {
        const UU = aU(cU);
        if (null !== UU && xa(UU)) return !1
      }
      return !0
    }

    function rV(UU, pU, aU, EU, cU) {
      var XU;
      let dU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const HU = EE(UU.box, pU),
        sU = HE(UU.kind, HU, aU);
      if ("wrong" === sU || "blocked" === sU) return "wrong";
      if (!cU) return null;
      if ("inside" === HU && "reactor" === UU.kind && "Air" === za(aU)) {
        if (null !== dU) {
          var hU;
          const aU = xn[zn(dU, cE(UU.box, pU))];
          return aU && null !== (hU = vh(aU)) && void 0 !== hU ? hU : null
        }
        if (EU) return bV(UU.box, cE(UU.box, pU))
      }
      if ("missing" !== sU) return null;
      const DU = sE(UU.kind, HU);
      return null === DU ? null : null !== (XU = vh(DU)) && void 0 !== XU ? XU : null
    }
    const TV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fV(UU, pU) {
      return "reactor" !== UU.kind || pU !== Oa(UU.box) && "inside" !== EE(UU.box, pU)
    }

    function WV(UU, pU, aU) {
      const EU = aU => {
        const EU = pU(pE(UU.box, aU));
        return null !== EU && fV(UU, aU) && "ok" !== HE(UU.kind, EE(UU.box, aU), EU)
      };
      if (aU) {
        const XU = aE(UU.box, [Math.floor(aU[0]), Math.floor(aU[1]), Math.floor(aU[2])]);
        if (XU >= 0 && (EU(XU) || (cU = XU, "reactor" === UU.kind && "inside" === EE(UU.box, cU) && "Air" === pU(pE(UU.box, cU))))) return XU
      }
      var cU;
      const XU = ma(UU.box);
      for (let dU = 0; dU < XU; dU++)
        if (EU(dU)) return dU;
      return -1
    }

    function qV(UU, pU) {
      return Math.floor(pU / (UU.w * UU.d))
    }

    function lV(UU, pU, aU) {
      return aU >= 0 && qV(UU, pU) > qV(UU, aU)
    }

    function RV(UU, pU) {
      return pU >= 0 && UU.h >= 3 && qV(UU, pU) === UU.h - 1
    }

    function FV(UU, pU) {
      const aU = pU[0] - (UU[0] + .5),
        EU = pU[2] - (UU[2] + .5);
      return Math.abs(aU) >= Math.abs(EU) ? aU >= 0 ? 2 : 4 : EU >= 0 ? 1 : 3
    }

    function PV(UU) {
      const pU = za(UU);
      return pU === ra || "Collider" === pU || "Laser" === pU || pU.startsWith("_Collider ")
    }

    function IV(UU, pU, aU, EU) {
      if (EU(UU)) return null;
      if (!TV.every((pU => {
          let [EU, cU, XU] = pU;
          const dU = aU([UU[0] + EU, UU[1] + cU, UU[2] + XU]);
          return null !== dU && !ia("reactor", dU) && "reactor" !== Ba(dU)
        }))) return null;
      const cU = ja("reactor").min,
        XU = ta([UU[0], UU[1], UU[2]], FV(UU, pU), cU, cU, cU, Ja("reactor", cU)),
        dU = Oa(XU);
      let HU = !0;
      for (let sU = 0; sU < ma(XU) && HU; sU++) {
        if (sU === dU) continue;
        const UU = pE(XU, sU),
          pU = aU(UU);
        HU = !EU(UU) && (null === pU || !PV(pU))
      }
      return {
        box: XU,
        fits: HU
      }
    }
    const ZV = Dh,
      xV = "baf2Goal",
      zV = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      BV = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      uV = .4;

    function YV(UU, pU) {
      let [aU, EU, cU] = UU;
      const XU = (0, VV.l)([aU - .02, EU - .02, cU - .02], [aU + 1.02, EU + 1.02, cU + 1.02], .07);
      return pU && (XU.push([
        [aU + .5, EU + 1 + .7, cU + .5],
        [.08, 1.4, .08]
      ]), XU.push([
        [aU + .5, EU + 1 + 1.4 + .2, cU + .5],
        [uV, uV, uV]
      ])), XU
    }

    function NV(UU, pU) {
      let [aU, EU, cU] = pU;
      return UU.isBlockInLoadedChunk(aU, EU, cU) ? UU.blockIdToBlockName(UU.getBlockId(aU, EU, cU)) : null
    }

    function LV(UU, pU) {
      const aU = Is(pU.w, pU.h, pU.d),
        EU = new Uint8Array(aU);
      for (let cU = 0; cU < aU; cU++) {
        const aU = NV(UU, pE(pU, XE(pU, cU)));
        EU[cU] = null === aU ? 0 : ls(aU)
      }
      return EU
    }
    let GV = null;
    const SV = new Set;
    let iV = null;

    function jV(UU) {
      GV = UU;
      for (const pU of SV) pU(UU)
    }
    class eV {
      constructor(UU) {
        var pU;
        this.plans = UU, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (pU = UU => {
          var pU, aU;
          this.setGoal(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.goal) && void 0 !== pU ? pU : null, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.startsBattery) && void 0 !== aU && aU)
        }, iV ??= [kc.n.subscribe("setDirectionArrow", (UU => {
          let {
            id: pU,
            position: aU,
            text: EU
          } = UU;
          pU === xV && jV({
            goal: [Math.floor(aU[0]), Math.floor(aU[1]), Math.floor(aU[2])],
            startsBattery: JSON.stringify(null !== EU && void 0 !== EU ? EU : null).includes("arrowStartBattery")
          })
        })), kc.n.subscribe("clearDirectionArrow", (UU => {
          let {
            id: pU
          } = UU;
          null !== pU && pU !== xV || jV(null)
        }))], SV.add(pU), pU(GV), () => {
          SV.delete(pU)
        })
      }
      onAfterRender(UU, pU) {
        const aU = performance.now();
        if (this.cues.length > 0) {
          const pU = .55 + .45 * Math.sin(aU / 1100 * Math.PI * 2);
          for (const aU of this.cues) UU.setGameMesh(aU, {
            visibility: pU
          })
        }
        if (aU - this.lastCheckMs < 150) return;
        this.lastCheckMs = aU;
        const EU = this.plans.all().filter((UU => {
            const [aU, EU, cU] = UU.box.ctrl;
            return (!UU.formed || null !== this.plans.layoutOf(UU.box.ctrl)) && (aU - pU[0]) ** 2 + (EU - pU[1]) ** 2 + (cU - pU[2]) ** 2 <= 2304
          })),
          cU = QV(UU, EU);
        this.plans.getVersion() === this.storeVersion && (tV(cU, this.chunkVersions) || aU - this.lastRescanMs < 600) || (this.lastRescanMs = aU, this.storeVersion = this.plans.getVersion(), this.chunkVersions = cU, this.redraw(UU, EU))
      }
      dispose(UU) {
        this.unwatch(), GV = null, this.clearMeshes(UU), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(UU, pU) {
        var aU;
        (null === UU || void 0 === UU ? void 0 : UU.join()) === (null === (aU = this.goal) || void 0 === aU ? void 0 : aU.join()) && pU === this.startsBattery || (this.goal = UU, this.startsBattery = pU, this.storeVersion = -1)
      }
      redraw(UU, pU) {
        const aU = pU => NV(UU, pU),
          EU = new Map,
          cU = [],
          XU = this.plans.guideOn();
        for (const hU of pU) {
          const UU = XU && CV(hU, this.plans.showsStarter(hU.box.ctrl), (UU => aU(pE(hU.box, UU)))),
            pU = "reactor" === hU.kind ? this.plans.layoutOf(hU.box.ctrl) : null,
            dU = XU && !hU.formed ? WV(hU, aU, this.goal) : -1;
          dU >= 0 && cU.push([pE(hU.box, dU), RV(hU.box, dU)]);
          const HU = ma(hU.box);
          for (let cU = 0; cU < HU; cU++) {
            const HU = pE(hU.box, cU),
              sU = aU(HU),
              DU = null === sU ? null : rV(hU, cU, sU, UU, XU, pU);
            if (null !== DU) {
              const UU = "wrong" !== DU && lV(hU.box, cU, dU),
                pU = UU ? `${DU}Dim` : DU;
              let aU = EU.get(pU);
              aU || (aU = {
                draw: {
                  ghost: DU,
                  dim: UU
                },
                list: []
              }, EU.set(pU, aU)), aU.list.push(HU)
            }
          }
        }
        if (XU && this.startsBattery && this.goal) {
          const [UU, pU, cU] = this.goal, XU = [];
          for (const [EU, dU, HU] of zV) {
            const sU = [UU + EU, pU + dU, cU + HU];
            "Air" === aU(sU) && XU.push(sU)
          }
          if (XU.length > 0) {
            var dU;
            const UU = null !== (dU = EU.get("cell")) && void 0 !== dU ? dU : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            UU.list.push(...XU), EU.set("cell", UU)
          }
        }
        const HU = [...EU.keys()].sort(),
          sU = [...HU.map((UU => `${UU}:${EU.get(UU).list.join(";")}`)), `cue:${cU.join(";")}`].join("|");
        if (sU !== this.shownKey) {
          this.shownKey = sU, this.clearMeshes(UU);
          for (const pU of HU) {
            const {
              draw: aU,
              list: cU
            } = EU.get(pU);
            this.meshes.push(this.build(UU, aU, cU))
          }
          for (const [pU, aU] of cU) this.cues.push((0, VV.i)(UU, YV(pU, aU), BV))
        }
      }
      build(UU, pU, aU) {
        let {
          ghost: EU,
          dim: cU
        } = pU;
        const {
          size: XU,
          colour: dU,
          alpha: HU
        } = ZV[EU], sU = aU[0], hU = [], DU = [];
        for (const [vU, AU, nU] of aU)(0, VV.f)(hU, DU, [vU - sU[0] + .5, AU - sU[1] + .5, nU - sU[2] + .5], [XU, XU, XU]);
        return UU.createGameMesh({
          positions: hU,
          indices: DU
        }, {
          rgb: dU,
          alpha: HU * (cU ? .3 : 1)
        }, sU)
      }
      clearMeshes(UU) {
        for (const pU of [...this.meshes, ...this.cues]) UU.disposeGameMesh(pU);
        this.meshes = [], this.cues = []
      }
    }

    function QV(UU, pU) {
      const aU = KV.f.vA,
        EU = new Map;
      for (const XU of pU) {
        const pU = pE(XU.box, 0),
          dU = pE(XU.box, ma(XU.box) - 1),
          HU = [Math.min(pU[0], dU[0]), Math.min(pU[1], dU[1]), Math.min(pU[2], dU[2])].map((UU => Math.floor(UU / aU))),
          sU = [Math.max(pU[0], dU[0]), Math.max(pU[1], dU[1]), Math.max(pU[2], dU[2])].map((UU => Math.floor(UU / aU)));
        for (let aU = HU[0]; aU <= sU[0]; aU++)
          for (let pU = HU[1]; pU <= sU[1]; pU++)
            for (let XU = HU[2]; XU <= sU[2]; XU++) {
              var cU;
              EU.set(`${aU},${pU},${XU}`, null !== (cU = UU.getChunkVersion(aU, pU, XU)) && void 0 !== cU ? cU : -1)
            }
      }
      return EU
    }

    function tV(UU, pU) {
      if (UU.size !== pU.size) return !1;
      for (const [aU, EU] of UU)
        if (pU.get(aU) !== EU) return !1;
      return !0
    }
    const JV = [.56, .83, 1],
      yV = [1, .3, .25];
    class kV {
      constructor(UU) {
        this.plans = UU, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, pU, aU) {
        var EU;
        const cU = performance.now();
        if (cU - this.lastCheckMs < 150) return;
        this.lastCheckMs = cU;
        const XU = pU => NV(UU, pU),
          dU = null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name,
          HU = dU && "Reactor Frame" === za(dU) ? UU.getTargetedBlock() : null,
          sU = HU ? [HU.vF[0], HU.vF[1], HU.vF[2]] : null,
          hU = null !== sU && "Air" === XU(sU) && sU.every(((UU, pU) => Math.abs(UU + .5 - aU[pU]) <= 8)) ? IV(sU, aU, XU, (UU => this.inPlan(UU))) : null,
          DU = hU ? `${hU.box.ctrl.join()}|${hU.box.rot}|${hU.fits}` : "";
        DU !== this.shownKey && this.show(UU, DU, hU)
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      inPlan(UU) {
        return this.plans.all().some((pU => aE(pU.box, UU) >= 0))
      }
      show(UU, pU, aU) {
        if (this.clear(UU), this.shownKey = pU, !aU) return;
        const {
          box: EU,
          fits: cU
        } = aU, XU = cU ? JV : yV, {
          lo: dU,
          hi: HU
        } = Th(EU);
        this.meshes.push((0, VV.i)(UU, (0, VV.l)(dU, HU, .05), {
          rgb: XU,
          alpha: 1
        }));
        const sU = [],
          hU = pE(EU, 0)[1];
        for (let DU = 0; DU < EU.w * EU.d; DU++) {
          const [UU, , pU] = pE(EU, DU);
          sU.push([
            [UU + .5, hU + .02 + .01, pU + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, VV.i)(UU, sU, {
          rgb: XU,
          alpha: .25
        }))
      }
      clear(UU) {
        for (const pU of this.meshes) UU.disposeGameMesh(pU);
        this.meshes = []
      }
    }
    const oV = "buildAFactory2Game:";

    function gV(UU, pU, aU) {
      if (pU < 0 || null === aU) return;
      const EU = EE(UU.box, pU),
        cU = HE(UU.kind, EU, aU);
      return "blocked" === cU ? `${oV}lookWhy_blocked` : "wrong" === cU ? "ctrl" === EU ? `${oV}lookWhy_ctrl` : `${oV}lookWhy_reactor_${EU}` : void 0
    }

    function mV(UU, pU, aU) {
      const EU = UU => {
          const [aU, EU, cU] = UU.box.ctrl;
          return aU === pU[0] && EU === pU[1] && cU === pU[2]
        },
        cU = UU.find((UU => EU(UU) || aE(UU.box, pU) >= 0));
      if (!cU) return null;
      const XU = wV(cU, pU, aU);
      return "reactor" === cU.kind && EU(cU) ? {
        ...XU,
        ctrl: !0
      } : XU
    }

    function wV(UU, pU, aU) {
      const {
        w: EU,
        h: cU,
        d: XU
      } = UU.box, dU = "reactor" === UU.kind ? `${oV}rxTitle` : `${oV}batTitle`;
      if (UU.formed) return {
        key: `${oV}lookPlanFormed`,
        kindKey: dU,
        w: EU,
        h: cU,
        d: XU,
        count: 0
      };
      let HU = 0,
        sU = 0;
      for (let DU = 0; DU < ma(UU.box); DU++) {
        const pU = aU(pE(UU.box, DU)),
          EU = null === pU ? "ok" : HE(UU.kind, EE(UU.box, DU), pU);
        HU += "missing" === EU ? 1 : 0, sU += "wrong" === EU || "blocked" === EU ? 1 : 0
      }
      const hU = gV(UU, aE(UU.box, pU), aU([pU[0], pU[1], pU[2]]));
      return HU > 0 ? {
        key: `${oV}lookPlanToBuild`,
        kindKey: dU,
        w: EU,
        h: cU,
        d: XU,
        count: HU,
        why: hU
      } : sU > 0 ? {
        key: `${oV}lookPlanTakeOut`,
        kindKey: dU,
        w: EU,
        h: cU,
        d: XU,
        count: sU,
        why: hU
      } : {
        key: "reactor" === UU.kind ? `${oV}lookPlanNoRods` : `${oV}lookPlanDone`,
        kindKey: dU,
        w: EU,
        h: cU,
        d: XU,
        count: 0
      }
    }

    function OV(UU, pU) {
      return UU === pU || null !== UU && null !== pU && UU.key === pU.key && UU.kindKey === pU.kindKey && UU.w === pU.w && UU.h === pU.h && UU.d === pU.d && UU.count === pU.count && UU.why === pU.why && UU.ctrl === pU.ctrl
    }

    function Ub() {
      return performance.now()
    }
    class pb {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ub;
        this.now = UU, this.sentAt = void 0, this.sentAt = UU()
      }
      answered() {
        return this.age() > gc.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class ab {
      constructor() {
        this.echoes = []
      }
      add(UU) {
        this.echoes = this.echoes.filter((UU => !UU.answered())), this.echoes.push(UU)
      }
      answered() {
        var UU, pU;
        return null === (UU = null === (pU = this.echoes.at(-1)) || void 0 === pU ? void 0 : pU.answered()) || void 0 === UU || UU
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((UU => UU.answered()))
      }
      age() {
        var UU, pU;
        return null !== (UU = null === (pU = this.echoes.at(-1)) || void 0 === pU ? void 0 : pU.age()) && void 0 !== UU ? UU : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Eb {
      constructor(UU) {
        this.send = UU, this.value = null, this.sent = null, this.echoes = new ab, this.down = !1, this.timer = null
      }
      shown(UU) {
        return null === this.value ? UU : this.down || this.value !== this.sent ? this.value : UU === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), UU) : this.value
      }
      pendingFor(UU) {
        return null !== this.value && this.value === this.sent && UU !== this.value ? this.echoes.age() : null
      }
      assume(UU, pU) {
        this.disarm(), this.down = !1, this.value = UU, this.sent = UU, this.echoes.clear(), this.echoes.add(pU)
      }
      press() {
        this.down = !0
      }
      drag(UU) {
        this.value = UU, this.arm(this.down ? 1e3 : 400)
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
      arm(UU) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), UU)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class cb {
      constructor() {
        this.pending = new Map
      }
      set(UU, pU, aU) {
        var EU;
        const cU = null !== (EU = this.pending.get(UU)) && void 0 !== EU ? EU : {
          on: pU,
          echoes: new ab
        };
        cU.on = pU, cU.echoes.add(aU), this.pending.set(UU, cU)
      }
      shown(UU) {
        let pU = UU;
        for (const [aU, {
            on: EU,
            echoes: cU
          }] of this.pending) 0 !== (UU & aU) === EU && cU.agreeCounts() || cU.answered() ? this.pending.delete(aU) : pU = EU ? pU | aU : pU & ~aU;
        return pU
      }
      pendingMask() {
        let UU = 0;
        for (const pU of this.pending.keys()) UU |= pU;
        return UU
      }
      pendingFor(UU) {
        let pU = null;
        for (const [EU, {
            on: cU,
            echoes: XU
          }] of this.pending) {
          if (void 0 !== UU && 0 !== (UU & EU) === cU) continue;
          const dU = XU.age();
          var aU;
          if (null !== dU) pU = Math.max(null !== (aU = pU) && void 0 !== aU ? aU : 0, dU)
        }
        return pU
      }
      clear() {
        this.pending.clear()
      }
    }
    class Xb {
      constructor() {
        this.dims = null, this.echoes = new ab, this.unmet = null
      }
      shown(UU) {
        var pU;
        return this.dims && (db(this.dims, UU) && this.echoes.agreeCounts() || this.echoes.answered()) && (db(this.dims, UU) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (pU = this.dims) && void 0 !== pU ? pU : UU
      }
      takeUnmet() {
        const UU = this.unmet;
        return this.unmet = null, UU
      }
      set(UU, pU) {
        this.dims = UU, this.echoes.add(pU)
      }
      pendingFor(UU) {
        return null === this.dims || UU && db(this.dims, UU) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function db(UU, pU) {
      return UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
    }
    class Hb {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ub;
        this.now = UU, this.taps = new Map
      }
      tap(UU, pU, aU) {
        return !this.busy(UU) && (this.taps.set(UU, {
          at: this.now(),
          done: pU
        }), aU(), !0)
      }
      settle(UU) {
        for (const [pU, aU] of [...this.taps]) aU.done(UU) && this.taps.delete(pU)
      }
      busy(UU) {
        const pU = this.taps.get(UU);
        return !!pU && (!(this.now() - pU.at >= gc.c) || (this.taps.delete(UU), !1))
      }
      busyIds() {
        const UU = new Set;
        for (const pU of [...this.taps.keys()]) this.busy(pU) && UU.add(pU);
        return UU
      }
      clear() {
        this.taps.clear()
      }
    }

    function sb() {
      return performance.now()
    }

    function hb(UU) {
      const pU = UU.baf2RxNeed.map((UU => {
        let [pU, aU] = UU;
        return [pU, aU]
      }));
      return JSON.stringify([UU.baf2RxFormed, pU, UU.baf2RxBad, UU.baf2RxCells])
    }

    function Db(UU, pU) {
      if ("start" === UU) return UU => 0 === (UU.baf2RxFlags & LU);
      if ("odConfirm" === UU) return UU => 0 !== (UU.baf2RxFlags & GU);
      const aU = hb(pU);
      return UU => hb(UU) !== aU
    }

    function vb(UU, pU) {
      const aU = 0 !== (pU & LU),
        EU = 0 !== (UU.baf2RxFlags & LU);
      return !aU || EU || "running" !== UU.baf2RxState && "idle" !== UU.baf2RxState ? !aU && EU && "scram" === UU.baf2RxState && UU.baf2RxFuel > 0 ? "idle" : UU.baf2RxState : "scram"
    }

    function Ab(UU) {
      return JSON.stringify([UU.baf2BatFormed, UU.baf2BatNeed, UU.baf2BatBad])
    }

    function nb(UU) {
      return UU.join(",")
    }
    class Mb {
      constructor() {
        this.listeners = new Set
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Kb {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(UU, pU) {
        this.lastAt = UU, this.lastUntil = UU + pU
      }
      answered(UU) {
        return this.lastAt >= UU || UU < this.lastUntil
      }
    }
    class Vb {
      constructor(UU, pU) {
        this.send = UU, this.now = pU, this.hold = new Xb, this.picked = null, this.notTaken = null
      }
      shown(UU) {
        const pU = this.hold.shown(UU);
        if (this.hold.takeUnmet() && this.picked) {
          var aU;
          const {
            plans: pU,
            ctrl: EU,
            at: cU
          } = this.picked;
          this.picked = null, pU.unpredict(EU), null === (aU = this.notTaken) || void 0 === aU || aU.call(this, UU, cU)
        }
        return pU
      }
      pendingFor(UU) {
        return this.hold.pendingFor(UU)
      }
      mM(UU, pU, aU) {
        UU.predictSize(pU, aU), this.picked = {
          plans: UU,
          ctrl: pU,
          at: this.now()
        }, this.send(NU(pU, "plan", ...aU)), this.hold.set(aU, new pb(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class bb {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sb;
        this.plans = UU, this.readInterior = pU, this.sendRequest = aU, this.now = EU, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new cb, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Mb, this.redraw = null, this.size = new Vb(aU, EU), this.oneShots = new Hb(EU), this.throttle = new Eb((UU => this.sendEchoed("throttle", UU)))
      }
      set(UU) {
        !UU.baf2RxOpen && this.raw && nb(this.raw.baf2RxAt) === nb(UU.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(UU), this.Ov(UU)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.raw && (this.size.mM(this.plans, this.raw.baf2RxAt, UU), this.Ov(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const UU = this.raw.baf2RxAt;
        this.plans.setStarter(UU, !this.plans.showsStarter(UU)), this.Ov(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Ov(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Ov(this.raw)
      }
      send(UU) {
        if (this.raw) {
          for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
          this.sendRequest(NU(this.raw.baf2RxAt, UU, ...aU))
        }
      }
      tap(UU, pU) {
        this.raw && this.oneShots.tap(UU, Db(UU, this.raw), pU) && ("start" === UU && (this.startedAt = this.now()), this.Ov(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(LU, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(UU, pU) {
        if (!this.raw) return;
        const aU = UU === LU ? this.sendEchoed(pU ? "scram" : "start") : this.sendEchoed("od", pU ? 1 : 0);
        this.flags.set(UU, pU, aU), pU && UU === LU && this.throttle.assume(0, aU), this.Ov(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(UU) {
        this.throttle.drag(UU), this.raw && this.Ov(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Ov(this.raw)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(UU) {
        for (var pU = arguments.length, aU = new Array(pU > 1 ? pU - 1 : 0), EU = 1; EU < pU; EU++) aU[EU - 1] = arguments[EU];
        return this.sendRequest(NU(this.raw.baf2RxAt, UU, ...aU)), new pb(this.now)
      }
      Ov(UU) {
        var pU;
        this.raw = UU;
        const aU = this.flags.shown(UU.baf2RxFlags),
          EU = {
            ...UU,
            baf2RxFlags: aU,
            baf2RxTarget: this.throttle.shown(UU.baf2RxTarget),
            baf2RxState: vb(UU, aU)
          },
          cU = this.size.shown(EU.baf2RxDims),
          XU = this.throttle.pendingFor(),
          dU = [this.throttle.pendingFor(UU.baf2RxTarget), this.flags.pendingFor(UU.baf2RxFlags), this.size.pendingFor(UU.baf2RxDims)].some((UU => null !== UU)),
          HU = this.oneShots.busyIds(),
          sU = EU.baf2RxAt;
        let hU, DU, vU = null,
          AU = [Math.max(0, cU[0] - 2), Math.max(0, cU[1] - 2), Math.max(0, cU[2] - 2)];
        if (EU.baf2RxFormed) {
          const [UU, pU, aU] = EU.baf2RxDims;
          AU = [Math.max(0, UU - 2), Math.max(0, pU - 2), Math.max(0, aU - 2)], hU = Array.from(EU.baf2RxCells, Number), DU = `${AU.join(",")}:${EU.baf2RxCells}`
        } else {
          var nU;
          const UU = null === (nU = this.plans.planAt(sU)) || void 0 === nU ? void 0 : nU.box,
            pU = UU ? ka(UU, "reactor", ...cU) : ta(sU, 1, ...cU, Ja("reactor", cU[0])),
            aU = this.readInterior(pU);
          vU = Zs(AU, aU), hU = aU, DU = `${AU.join(",")}:${aU.join("")}`
        }(null === (pU = this.looksOf) || void 0 === pU ? void 0 : pU.key) !== DU && (this.looksOf = {
          key: DU,
          looks: Ns(AU, hU)
        }), this.view = {
          status: EU,
          dims: cU,
          plan: vU,
          inner: AU,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(sU),
          odConfirmed: this.odConfirmed || 0 !== (EU.baf2RxFlags & tU),
          guide: this.plans.guideOn(),
          throttlePending: null !== XU,
          pendingFlags: this.flags.pendingMask(),
          busy: HU,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (dU || HU.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Ov(this.raw)
        }), 250))
      }
    }
    class Cb {
      constructor(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sb;
        this.plans = UU, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Mb, this.redraw = null, this.size = new Vb(pU, aU), this.oneShots = new Hb(aU)
      }
      set(UU) {
        !UU.baf2BatOpen && this.view && nb(this.view.status.baf2BatAt) === nb(UU.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(UU), this.Ov(UU)
      }
      tap(UU, pU) {
        if (!this.view) return;
        const aU = Ab(this.view.status);
        this.oneShots.tap(UU, (UU => Ab(UU) !== aU), pU) && this.Ov(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(UU) {
        this.size.notTaken = UU
      }
      resize(UU) {
        this.view && (this.size.mM(this.plans, this.view.status.baf2BatAt, UU), this.Ov(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Ov(this.view.status)
      }
      subscribe(UU) {
        return this.listeners.subscribe(UU)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Ov(UU) {
        const pU = this.size.shown(UU.baf2BatDims),
          aU = this.oneShots.busyIds();
        this.view = {
          status: UU,
          dims: pU,
          capacity: Xh(pU, UU.baf2BatDims) ? UU.baf2BatCapacity : es(...pU),
          guide: this.plans.guideOn(),
          busy: aU
        }, this.listeners.notify(), aU.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Ov(this.view.status)
        }), 250))
      }
    }
    const rb = "buildAFactory2Game:";

    function Tb() {
      var UU;
      const pU = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!pU) return null;
      const aU = pU.querySelector(".ExitButton");
      return hh(pU.getBoundingClientRect(), null !== (UU = null === aU || void 0 === aU ? void 0 : aU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
    }
    const fb = (0, EU.memo)((function(UU) {
      let {
        store: pU
      } = UU;
      const {
        t: aU
      } = (0, jc.J)(), [cU, XU] = (0, EU.useState)((() => pU.get())), [dU, HU] = (0, EU.useState)((() => performance.now()));
      (0, EU.useEffect)((() => (XU(pU.get()), pU.subscribe((() => {
        XU(pU.get()), HU(performance.now())
      })))), [pU]);
      const {
        alarm: sU,
        boomAt: hU
      } = cU, DU = null !== sU && null !== sU.secs, [vU, AU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        if (!DU) return;
        AU(Tb());
        const UU = setInterval((() => {
          HU(performance.now()), AU(Tb())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [DU]);
      const [nU, MU] = (0, EU.useState)(!1);
      return (0, EU.useEffect)((() => {
        if (hU === -1 / 0) return;
        MU(!0);
        const UU = setTimeout((() => {
          MU(!1)
        }), 1300);
        return () => {
          clearTimeout(UU)
        }
      }), [hU]), (0, jX.jsxs)(jX.Fragment, {
        children: [null !== sU && (0, jX.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: aU(sU.hot ? `${rb}rxAlarmSiren` : `${rb}rxAlarmDamaged`, {
            amount: String(sU.damage)
          })
        }), null !== sU && null !== sU.secs && (0, jX.jsx)("div", {
          className: vU ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== vU && void 0 !== vU ? vU : void 0,
          "aria-live": "assertive",
          children: aU(`${rb}rxAlarmCountdown`, {
            amount: String((KU = sU.secs, VU = dU - sU.receivedAt, Math.max(1, Math.ceil(KU - VU / 1e3))))
          })
        }), nU && (0, jX.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var KU, VU
    }));
    class Wb {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      NA(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const aU = UU.baf2RxAlarmAt.join(",");
        let EU = this.snapshot.boomAt;
        if (UU.baf2RxAlarmBoom) this.byReactor.delete(aU), EU = pU;
        else if (UU.baf2RxAlarmDamage <= 0) this.byReactor.delete(aU);
        else {
          var cU;
          this.byReactor.set(aU, {
            damage: UU.baf2RxAlarmDamage,
            secs: null !== (cU = UU.baf2RxAlarmSecs) && void 0 !== cU ? cU : null,
            hot: !0 === UU.baf2RxAlarmHot,
            receivedAt: pU
          })
        }
        this.Ov(EU)
      }
      retain(UU) {
        let pU = !1;
        for (const aU of [...this.byReactor.keys()]) UU.has(aU) || (this.byReactor.delete(aU), pU = !0);
        pU && this.Ov(this.snapshot.boomAt)
      }
      has(UU) {
        return this.byReactor.has(UU)
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Ov(UU) {
        let pU = null;
        for (const aU of this.byReactor.values())(!pU || aU.damage > pU.damage) && (pU = aU);
        this.snapshot = {
          alarm: pU,
          boomAt: UU
        };
        for (const aU of this.listeners) aU()
      }
    }
    const qb = {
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

    function lb(UU) {
      return [UU[0], UU[1], UU[2]]
    }

    function Rb(UU) {
      return `${UU[0]},${UU[1]},${UU[2]}`
    }
    class Fb {
      constructor(UU) {
        if (this.plans = UU, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var UU;
            return {
              active: this.glows.flatMap((UU => {
                let {
                  record: pU
                } = UU;
                return pU ? [pU] : []
              })),
              log: [...null !== (UU = this.devLog) && void 0 !== UU ? UU : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var UU;
        return null !== (UU = this.devLog) && void 0 !== UU ? UU : []
      }
      check(UU, pU, aU) {
        const EU = new Set(pU.map((UU => Rb(UU.box.ctrl))));
        for (const dU of AV(this.levels, this.plans.all())) EU.has(Rb(dU.box.ctrl)) && this.show(UU, dU, "on", aU);
        const cU = this.plans.lastFormed();
        if (null === cU || cU.receivedAt <= this.flashedAt) return null;
        this.flashedAt = cU.receivedAt;
        const XU = nV(cU.ctrl, pU);
        return XU && this.show(UU, XU, "formed", aU), XU
      }
      fade(UU, pU) {
        0 !== this.glows.length && (this.glows = this.glows.filter((aU => {
          let {
            mesh: EU,
            glow: cU,
            startMs: XU,
            record: dU
          } = aU;
          const HU = (pU - XU) / qb[cU].ms;
          return HU >= 1 ? (UU.disposeGameMesh(EU), dU && (dU.endMs = pU), !1) : (UU.setGameMesh(EU, {
            visibility: "formed" === cU ? 1 - HU : Math.sin(Math.PI * HU)
          }), !0)
        })))
      }
      dispose(UU) {
        for (const {
            mesh: aU
          }
          of this.glows) UU.disposeGameMesh(aU);
        this.glows = [], this.levels.clear();
        const pU = "undefined" !== typeof window ? window : null;
        (null === pU || void 0 === pU ? void 0 : pU.baf2Glows) === this.devAccessor && delete pU.baf2Glows
      }
      show(UU, pU, aU, EU) {
        const {
          lo: cU,
          hi: XU
        } = Th(pU.box);
        let dU = null;
        this.devLog && (dU = {
          glow: aU,
          ctrl: lb(pU.box.ctrl),
          lo: lb(cU),
          hi: lb(XU),
          startMs: EU,
          endMs: null
        }, this.devLog.push(dU), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(UU, aU, (0, VV.l)(cU, XU, qb[aU].thick)),
          glow: aU,
          startMs: EU,
          record: dU
        })
      }
      build(UU, pU, aU) {
        const EU = (0, VV.i)(UU, aU, {
          rgb: qb[pU].colour,
          alpha: 1
        });
        return UU.setGameMesh(EU, {
          visibility: 0
        }), EU
      }
    }
    const Pb = 1 / .6,
      Ib = {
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
        blendMode: hs.e.Standard,
        soft: !0
      },
      Zb = {
        ...Ib,
        size: [.25, .4],
        count: 2
      };

    function xb(UU) {
      return {
        colours: [UU, UU],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: hs.e.Add,
        soft: !1
      }
    }
    const zb = xb([150, 225, 255]),
      Bb = xb([185, 145, 255]),
      ub = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Yb(UU) {
      const pU = zp[UU];
      return null === pU.fuelSlot || ca(pU) ? ub.includes(UU) ? Bb : zb : Ib
    }
    const Nb = {
        kind: "smokePuff"
      },
      Lb = [.2, .025, .2];

    function Gb(UU) {
      return Sb(UU, Math.ceil(12 * UU.count * UU.life[1]) + UU.count)
    }

    function Sb(UU, pU) {
      const [
        [aU, EU, cU],
        [XU, dU, HU]
      ] = UU.colours;
      return {
        texture: UU.soft ? Nb : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / Pb,
        maxLifeTime: UU.life[1] / Pb,
        minEmitPower: UU.power[0] * Pb,
        maxEmitPower: UU.power[1] * Pb,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * Pb * Pb, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [aU, EU, cU, UU.alpha],
          maxColor: [XU, dU, HU, UU.alpha]
        }, {
          timeFraction: 1,
          minColor: [aU, EU, cU, 0],
          maxColor: [XU, dU, HU, 0]
        }],
        blendMode: UU.blendMode
      }
    }
    class ib {
      constructor(UU) {
        this.fixed = UU, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(UU, pU, aU) {
        var EU;
        if (aU === this.lastFrame) return !1;
        this.lastFrame = aU;
        const cU = this.at;
        cU[0] = pU[0] + .5, cU[1] = pU[1] + 1.025, cU[2] = pU[2] + .5;
        const XU = null !== (EU = this.fixed) && void 0 !== EU ? EU : HU() ? Zb : Ib;
        let dU = this.particles.get(XU);
        return dU || (dU = UU.createParticles(Gb(XU), {
          pos: cU,
          half: Lb
        }), this.particles.set(XU, dU)), dU.moveTo(cU), dU.emit(XU.count), !0
      }
      dispose() {
        for (const UU of this.particles.values()) UU.stop();
        this.particles.clear()
      }
    }
    class jb {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(UU) {
        this.indexed = !0;
        for (const pU of Rp) {
          const aU = Yb(pU);
          for (let EU = 1; EU <= 4; EU++) {
            const cU = UU.blockNameToBlockId(`${pU}|meta|rot${EU}|Running`, !0);
            if (null === cU) continue;
            let XU = this.pufferIndexByStyle.get(aU);
            void 0 === XU && (XU = this.pufferList.push(new ib(aU === Ib ? null : aU)) - 1, this.pufferIndexByStyle.set(aU, XU)), this.pufferIndexById[cU] = XU + 1
          }
        }
      }
      onAfterRender(UU, pU) {
        this.indexed || this.index(UU);
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250) / 1e3;
        this.lastMs = aU, this.frame++, UU.particlesEnabled() ? (this.scan(UU, pU), this.puff(UU, EU)) : this.sources = []
      }
      dispose() {
        for (const UU of this.pufferList) UU.dispose();
        this.sources = [], this.found = []
      }
      scan(UU, pU) {
        0 === this.scanRow && (this.origin = [Math.floor(pU[0]) - 12, Math.floor(pU[1]) - 6, Math.floor(pU[2]) - 12]);
        const aU = Math.min(this.scanRow + 16, 325),
          [EU, cU, XU] = this.origin,
          dU = this.hits;
        dU.length = 0;
        for (let HU = this.scanRow; HU < aU; HU++) {
          const pU = EU + HU % 25,
            aU = cU + Math.floor(HU / 25);
          UU.scanBlocks(pU, aU, XU, pU + 1, aU + 1, XU + 25, this.pufferIndexById, dU)
        }
        for (let HU = 0; HU < dU.length; HU += 4) {
          const UU = dU[HU + 3];
          this.found.push({
            pos: [dU[HU], dU[HU + 1], dU[HU + 2]],
            fH: UU,
            puffer: this.pufferList[this.pufferIndexById[UU] - 1]
          })
        }
        this.scanRow = aU, 325 === aU && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(UU, pU) {
        const aU = this.sources.length;
        if (0 !== aU) {
          this.budget = Math.min(this.budget + Math.min(aU / 1.2, 12) * pU, 2);
          for (let pU = 0; pU < aU && this.budget >= 1; pU++) {
            const pU = this.sources[this.cursor % aU];
            this.cursor = (this.cursor + 1) % aU, UU.getBlockId(pU.pos[0], pU.pos[1], pU.pos[2]) === pU.fH && (pU.puffer.puff(UU, pU.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const eb = {
        ...xb([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Qb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function tb(UU) {
      return 0 === UU.spots.length ? 0 : Math.min(1 * UU.level, 4)
    }

    function Jb(UU) {
      return 0 === UU.glass.length ? 0 : Math.min(.75 * UU.level, 3)
    }

    function yb(UU) {
      return `${UU.ctrl.join(",")}:${UU.rot}:${UU.cu},${UU.cv}:${UU.w},${UU.h},${UU.d}`
    }

    function kb(UU, pU) {
      const aU = pU.w - 2,
        EU = pU.h - 2,
        cU = pU.d - 2,
        XU = [];
      for (let dU = 0; dU < aU * EU * cU; dU++) {
        const HU = dU % aU,
          sU = Math.floor(dU / aU) % cU,
          hU = Math.floor(dU / (aU * cU));
        if (HU > 0 && HU < aU - 1 && sU > 0 && sU < cU - 1 && hU > 0 && hU < EU - 1) continue;
        const DU = pE(pU, XE(pU, dU)),
          vU = NV(UU, DU);
        if (null !== vU && "Fuel Rod" === za(vU))
          for (const pU of Qb) {
            const aU = [DU[0] + pU[0], DU[1] + pU[1], DU[2] + pU[2]];
            gb(UU, aU) && XU.push(mb(aU, pU))
          }
      }
      return XU
    }

    function ob(UU, pU) {
      const {
        lo: aU,
        hi: EU
      } = Th(pU), cU = [];
      for (let XU = aU[0]; XU < EU[0]; XU++)
        for (let pU = aU[1]; pU < EU[1]; pU++) {
          const dU = XU === aU[0] || XU === EU[0] - 1 || pU === aU[1] || pU === EU[1] - 1 ? 1 : Math.max(1, EU[2] - 1 - aU[2]);
          for (let HU = aU[2]; HU < EU[2]; HU += dU) {
            const dU = [XU, pU, HU];
            if (!gb(UU, dU)) continue;
            const sU = XU === aU[0] ? Qb[1] : XU === EU[0] - 1 ? Qb[0] : HU === aU[2] ? Qb[5] : HU === EU[2] - 1 ? Qb[4] : pU === aU[1] ? Qb[3] : Qb[2];
            cU.push(mb(dU, sU))
          }
        }
      return cU
    }

    function gb(UU, pU) {
      const aU = NV(UU, pU);
      return null !== aU && "Reactor Glass" === za(aU)
    }

    function mb(UU, pU) {
      return [
        [UU[0] + .5 + .55 * pU[0], UU[1] + .5 + .55 * pU[1], UU[2] + .5 + .55 * pU[2]],
        [0 === pU[0] ? .4 : .02, 0 === pU[1] ? .4 : .02, 0 === pU[2] ? .4 : .02]
      ]
    }
    class wb {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(UU, pU, aU, EU) {
        const cU = [],
          XU = new Set;
        for (const hU of pU) {
          var dU, HU, sU;
          const {
            box: pU
          } = hU;
          if ("reactor" !== hU.kind || hU.level <= 0 || (pU.ctrl[0] - aU[0]) ** 2 + (pU.ctrl[1] - aU[1]) ** 2 + (pU.ctrl[2] - aU[2]) ** 2 > 576) continue;
          const DU = yb(pU);
          XU.add(DU);
          let vU = this.spots.get(DU);
          if ((!vU || EU - vU.at > 3e3) && (vU = {
              at: EU,
              spots: kb(UU, pU),
              glass: ob(UU, pU)
            }, this.spots.set(DU, vU)), 0 === vU.spots.length && 0 === vU.glass.length) continue;
          const AU = this.sparking.find((UU => UU.key === DU));
          cU.push({
            key: DU,
            level: hU.level,
            spots: vU.spots,
            glass: vU.glass,
            budget: null !== (dU = null === AU || void 0 === AU ? void 0 : AU.budget) && void 0 !== dU ? dU : 0,
            cursor: null !== (HU = null === AU || void 0 === AU ? void 0 : AU.cursor) && void 0 !== HU ? HU : 0,
            glassBudget: null !== (sU = null === AU || void 0 === AU ? void 0 : AU.glassBudget) && void 0 !== sU ? sU : 0
          })
        }
        for (const hU of this.spots.keys()) XU.has(hU) || this.spots.delete(hU);
        this.sparking = cU
      }
      emit(UU, pU, aU) {
        var EU;
        if (0 === this.sparking.length || !UU.particlesEnabled() || aU === this.lastFrame) return;
        this.lastFrame = aU;
        let cU = 0,
          XU = 0;
        for (const MU of this.sparking) cU += tb(MU), XU += Jb(MU);
        const dU = cU > 8 ? 8 / cU : 1,
          HU = XU > 6 ? 6 / XU : 1;
        let sU, hU = null,
          DU = null;
        for (const MU of this.sparking) MU.budget = Math.min(MU.budget + tb(MU) * dU * pU, 2), MU.budget >= 1 && (!hU || MU.budget > hU.budget) && (hU = MU), MU.glassBudget = Math.min(MU.glassBudget + Jb(MU) * HU * pU, 2), MU.glassBudget >= 1 && (!DU || MU.glassBudget > DU.glassBudget) && (DU = MU);
        if (hU) hU.budget--, sU = hU.spots[hU.cursor++ % hU.spots.length];
        else {
          if (!DU) return;
          DU.glassBudget--, sU = DU.glass[Math.floor(Math.random() * DU.glass.length)]
        }
        const [vU, AU] = sU, nU = null !== (EU = this.emitter) && void 0 !== EU ? EU : this.create(UU, vU, AU);
        nU.moveTo(vU, AU), nU.emit(eb.count)
      }
      dispose() {
        var UU;
        null === (UU = this.emitter) || void 0 === UU || UU.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(UU, pU, aU) {
        const EU = Math.ceil(14 * eb.count * eb.life[1]) + eb.count;
        return this.emitter = UU.createParticles(Sb(eb, EU), {
          pos: pU,
          half: aU
        }), this.emitter
      }
    }
    const Ob = [2, 3.2],
      UC = 1 / 3,
      pC = 1 / .6,
      aC = {
        texture: Nb,
        capacity: Math.ceil(18 * Ob[1]) + 4,
        minLifeTime: Ob[0] / pC,
        maxLifeTime: Ob[1] / pC,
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
        blendMode: hs.e.Standard
      };
    class EC {
      constructor(UU) {
        this.plans = UU, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new wb, this.frame = 0, this.outline = new Fb(UU)
      }
      onAfterRender(UU, pU, aU) {
        const EU = performance.now(),
          cU = 0 === this.lastMs ? 0 : Math.min(EU - this.lastMs, 250) / 1e3;
        if (this.lastMs = EU, this.outline.fade(UU, EU), this.puff(UU, cU, aU), this.sparks.emit(UU, cU, this.frame++), EU - this.lastCheckMs < 150) return;
        this.lastCheckMs = EU;
        const XU = this.plans.all().filter((UU => UU.formed && cC(UU.box.ctrl, aU) <= 4096));
        this.plumes = XU.filter((UU => "reactor" === UU.kind && UU.level > 0)).map((UU => ({
          box: UU.box,
          level: UU.level
        }))), this.updateHums(UU, pU, XU, aU), this.sparks.update(UU, XU, aU, EU), this.chimeFormed(UU, pU, XU, EU)
      }
      dispose(UU) {
        var pU;
        this.outline.dispose(UU), null === (pU = this.steam) || void 0 === pU || pU.dispose(), this.steam = null, this.sparks.dispose();
        for (const aU of this.hums.values()) aU.stop();
        this.hums.clear()
      }
      chimeFormed(UU, pU, aU, EU) {
        const cU = this.outline.check(UU, aU, EU);
        cU && UU.playSound(pU, "exp_levelup", .6, 1, {
          vp: [cU.box.ctrl[0] + .5, cU.box.ctrl[1], cU.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(UU, pU, aU) {
        const EU = this.plumes;
        if (0 === EU.length || !UU.particlesEnabled()) return void(this.plumeBudget = 0);
        const cU = EU.reduce(((UU, pU) => UU + 3 * pU.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + cU * pU, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let XU = this.plumeCursor % (cU / 3);
        this.plumeCursor++;
        let dU = EU[0];
        for (const vU of EU) {
          if (XU < vU.level) {
            dU = vU;
            break
          }
          XU -= vU.level
        }
        const {
          lo: HU,
          hi: sU
        } = Th(dU.box);
        if (XC(HU, sU, aU) < 6 && Math.random() > UC) return;
        const hU = [(HU[0] + sU[0]) / 2, sU[1] + .05, (HU[2] + sU[2]) / 2],
          DU = [(sU[0] - HU[0]) / 2 - .5, .05, (sU[2] - HU[2]) / 2 - .5];
        this.steam ??= UU.createParticles(aC, {
          pos: hU,
          half: DU
        }), this.steam.moveTo(hU, DU), this.steam.emit(1)
      }
      updateHums(UU, pU, aU, EU) {
        const cU = new Map;
        for (const dU of aU) "reactor" === dU.kind && dU.level > 0 && cC(dU.box.ctrl, EU) <= 576 && cU.set(`${XU=dU.box.ctrl,`${XU[0]},${XU[1]},${XU[2]}`}:${dU.level}`, dU);
        var XU;
        for (const [dU, HU] of this.hums) cU.has(dU) || (HU.stop(), this.hums.delete(dU));
        for (const [dU, HU] of cU) {
          if (this.hums.has(dU)) continue;
          const {
            lo: aU,
            hi: EU
          } = Th(HU.box), cU = [(aU[0] + EU[0]) / 2, aU[1], (aU[2] + EU[2]) / 2], XU = UU.playSound(pU, "rocketEngineLoop", .08 + .06 * HU.level, .55, {
            vp: cU,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          XU && this.hums.set(dU, XU)
        }
      }
    }

    function cC(UU, pU) {
      return (UU[0] - pU[0]) ** 2 + (UU[1] - pU[1]) ** 2 + (UU[2] - pU[2]) ** 2
    }

    function XC(UU, pU, aU) {
      const EU = Math.max(UU[0] - aU[0], 0, aU[0] - pU[0]),
        cU = Math.max(UU[2] - aU[2], 0, aU[2] - pU[2]);
      return Math.hypot(EU, aU[1] - pU[1], cU)
    }
    class dC {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      NA(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const EU = [UU.baf2BombAt[0], UU.baf2BombAt[1], UU.baf2BombAt[2]],
          cU = UU.baf2BombR;
        if (UU.baf2BombBoom) {
          const UU = Math.hypot(pU[0] - EU[0], pU[1] - EU[1], pU[2] - EU[2]);
          this.Ov({
            fuse: null,
            blast: {
              at: EU,
              r: cU,
              receivedAt: aU,
              distance: UU,
              flash: UU <= 3 * cU
            }
          })
        } else this.Ov({
          ...this.snapshot,
          fuse: UU.baf2BombMs > 0 ? {
            at: EU,
            r: cU,
            endsAt: aU + UU.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Ov(UU) {
        this.snapshot = UU;
        for (const pU of this.listeners) pU()
      }
    }

    function HC(UU, pU) {
      return UU.endsAt <= pU ? 0 : Math.ceil((UU.endsAt - pU) / 1e3)
    }
    const sC = (0, EU.memo)((function(UU) {
      var pU;
      let {
        store: aU
      } = UU;
      const {
        t: cU
      } = (0, jc.J)(), [XU, dU] = (0, EU.useState)((() => aU.get())), [HU, sU] = (0, EU.useState)((() => performance.now()));
      (0, EU.useEffect)((() => (dU(aU.get()), aU.subscribe((() => {
        dU(aU.get()), sU(performance.now())
      })))), [aU]);
      const {
        fuse: hU,
        blast: DU
      } = XU;
      (0, EU.useEffect)((() => {
        if (!hU) return;
        const UU = setInterval((() => {
          sU(performance.now())
        }), 250);
        return () => {
          clearInterval(UU)
        }
      }), [hU]);
      const [vU, AU] = (0, EU.useState)(!1);
      (0, EU.useEffect)((() => {
        if (null === DU || void 0 === DU || !DU.flash) return;
        AU(!0);
        const UU = setTimeout((() => {
          AU(!1)
        }), 2500);
        return () => {
          clearTimeout(UU)
        }
      }), [DU]);
      const nU = hU ? HC(hU, HU) : 0;
      return (0, jX.jsxs)(jX.Fragment, {
        children: [nU > 0 && (0, jX.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: cU("buildAFactory2Game:bombCountdown", {
            amount: String(nU),
            radius: String(null !== (pU = null === hU || void 0 === hU ? void 0 : hU.r) && void 0 !== pU ? pU : 0)
          })
        }), vU && (0, jX.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function hC(UU) {
      const pU = Math.min(4, Math.max(1, UU / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * UU / 4)),
        capSpread: Math.min(5 * UU / 8, 24 * pU),
        capThick: 6 * pU,
        stemHalfWidth: 3 * pU,
        puffScale: pU
      }
    }
    class DC {
      constructor() {
        this.held = !1
      }
      hold(UU) {
        UU.getCameraFar() < 1e3 && (UU.setCameraFar(1e3), this.held = !0)
      }
      release(UU) {
        this.held && (this.held = !1, UU.setCameraFar(null))
      }
    }
    const vC = 1 / .6,
      AC = [.2, .1, .2],
      nC = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      MC = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: hs.e.Standard,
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
      KC = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: hs.e.Standard,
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
      VC = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: hs.e.Standard,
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
      bC = {
        texture: Nb,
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
        blendMode: hs.e.Add
      };
    class CC {
      constructor(UU) {
        this.store = UU, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new DC, this.timers = []
      }
      onAfterRender(UU, pU) {
        const aU = performance.now(),
          EU = 0 === this.lastMs ? 0 : Math.min(aU - this.lastMs, 250) / 1e3;
        this.lastMs = aU;
        const {
          fuse: cU,
          blast: XU
        } = this.store.get();
        null !== XU && XU !== this.shownBlast && (this.shownBlast = XU, this.startBlast(UU, pU, XU, aU));
        const dU = UU.particlesEnabled();
        null !== cU && cU.endsAt > aU && dU ? this.emitBeacon(UU, cU, EU, aU) : this.beaconBudget = 0, null !== this.cloud && (aU - this.cloud.startMs > 33e3 ? this.disposeCloud(UU) : (this.far.hold(UU), dU && this.emitCloud(UU, EU, aU)))
      }
      dispose(UU) {
        var pU;
        null === (pU = this.beacon) || void 0 === pU || pU.dispose(), this.beacon = null, this.disposeCloud(UU);
        for (const aU of this.timers) clearTimeout(aU);
        this.timers.length = 0
      }
      emitBeacon(UU, pU, aU, EU) {
        const cU = pU.endsAt - EU < 5e3 ? 350 : 1e3,
          XU = .5 + .5 * Math.sin(2 * Math.PI * EU / cU);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * XU * aU, 4), this.beaconBudget < 1) return;
        const dU = Math.floor(this.beaconBudget);
        this.beaconBudget -= dU;
        const [HU, sU, hU] = pU.at, DU = [HU + .5, sU + 1.1, hU + .5];
        this.beacon ??= UU.createParticles(bC, {
          pos: DU,
          half: AC
        }), this.beacon.moveTo(DU), this.beacon.emit(dU)
      }
      startBlast(UU, pU, aU, EU) {
        var cU;
        null === (cU = this.beacon) || void 0 === cU || cU.dispose(), this.beacon = null, this.disposeCloud(UU);
        const XU = (0, Hs.isMobile)() ? .5 : 1;
        this.streams = [MC, KC, VC].map((UU => {
          const pU = Math.round(UU.count * XU);
          return {
            spec: UU,
            particles: null,
            rate: pU / ((UU.toMs - UU.fromMs) / 1e3),
            budget: 0,
            left: pU
          }
        })), this.cloud = {
          blast: aU,
          startMs: EU
        };
        const dU = Math.max(.25, 1 - aU.distance / (6 * aU.r)),
          HU = aU.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [aU, EU, cU] of nC) TC(UU, pU, aU, dU * EU, cU)
        }), HU))
      }
      emitCloud(UU, pU, aU) {
        const {
          blast: EU,
          startMs: cU
        } = this.cloud, XU = aU - cU, [dU, HU, sU] = EU.at, hU = hC(EU.r);
        for (const DU of this.streams) {
          const {
            spec: aU
          } = DU;
          if (DU.left <= 0 || XU < aU.fromMs) continue;
          DU.budget += DU.rate * pU;
          const cU = Math.min(Math.floor(DU.budget), DU.left);
          if (cU < 1) continue;
          DU.budget -= cU, DU.left -= cU;
          const vU = DU.particles ??= this.createStream(UU, aU, EU);
          if (aU === MC) {
            const UU = hU.stemHalfWidth;
            vU.moveTo([dU, HU + 1, sU], [UU, 1, UU])
          } else if (aU === KC) {
            const UU = hU.capSpread * Math.min(1, (XU - aU.fromMs) / 3e3),
              pU = Math.sqrt(Math.random()),
              EU = 2 * Math.random() * Math.PI,
              cU = Math.cos(EU) * pU,
              DU = Math.sin(EU) * pU,
              AU = dU + cU * UU,
              nU = sU + DU * UU,
              MU = hU.capThick,
              KU = HU + hU.capHeight + MU * (1 - pU * pU) * 2;
            vU.setDirections([.7 * cU, .05, .7 * DU], [cU, .2, DU]), vU.moveTo([AU, KU, nU], [MU, MU, MU])
          } else {
            this.ringAngle += 2.39996;
            const UU = Math.cos(this.ringAngle),
              pU = Math.sin(this.ringAngle);
            vU.setDirections([UU, .05, pU], [UU, .1, pU]), vU.moveTo([dU + 2 * UU, HU + .5, sU + 2 * pU], [0, .5, 0])
          }
          vU.emit(cU)
        }
      }
      createStream(UU, pU, aU) {
        const {
          r: EU
        } = aU, cU = Math.max(pU.life[0], EU / 25), XU = pU === VC ? [.9 * cU, cU] : pU.life, dU = hC(EU), HU = pU === VC ? 1 : dU.puffScale, sU = {
          texture: Nb,
          capacity: pU.count + 4,
          minLifeTime: XU[0] / vC,
          maxLifeTime: XU[1] / vC,
          minSize: pU.size[0] * HU,
          maxSize: pU.size[1] * HU,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, pU.gravity * vC * vC, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: pU.from[0],
            maxColor: pU.from[1]
          }, {
            timeFraction: .6,
            minColor: rC(pU.from[0], pU.to[0]),
            maxColor: rC(pU.from[1], pU.to[1])
          }, {
            timeFraction: 1,
            minColor: pU.to[0],
            maxColor: pU.to[1]
          }],
          blendMode: pU.blend
        };
        if (pU === MC) {
          const UU = dU.capHeight / ((XU[0] + XU[1]) / 2);
          sU.minEmitPower = .9 * UU * vC, sU.maxEmitPower = 1.05 * UU * vC, sU.dir1 = [-.1, 1, -.1], sU.dir2 = [.1, 1, .1]
        } else pU === KC ? (sU.minEmitPower = 1.2, sU.maxEmitPower = 2, sU.dir1 = [-1, .05, -1], sU.dir2 = [1, .2, 1]) : (sU.minEmitPower = 39.583333333333336, sU.maxEmitPower = 41.66666666666667, sU.dir1 = [1, 0, 0], sU.dir2 = [1, 0, 0]);
        return UU.createParticles(sU, {
          pos: aU.at
        })
      }
      disposeCloud(UU) {
        for (const aU of this.streams) {
          var pU;
          null === (pU = aU.particles) || void 0 === pU || pU.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(UU)
      }
    }

    function rC(UU, pU) {
      return [(UU[0] + pU[0]) / 2, (UU[1] + pU[1]) / 2, (UU[2] + pU[2]) / 2, .75 * UU[3]]
    }

    function TC(UU, pU, aU, EU, cU) {
      try {
        UU.playSound(pU, aU, EU, cU)
      } catch (XU) {
        console.error(XU)
      }
    }
    const fC = {
        capacity: 720,
        perS: 100
      },
      WC = {
        capacity: 320,
        perS: 44
      };

    function qC(UU) {
      return UU ? WC : fC
    }
    class lC {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(UU, pU) {
        this.zone = {
          centre: [...UU.centre],
          r: UU.r,
          band: UU.band ? [UU.band[0], UU.band[1]] : void 0
        }, this.endsAt = pU
      }
      stop() {
        this.zone = null
      }
      NA(UU, pU) {
        const {
          baf2FalloutMs: aU,
          baf2FalloutAt: EU,
          baf2FalloutR: cU,
          baf2FalloutY: XU
        } = UU;
        aU > 0 && EU && void 0 !== cU ? this.start({
          centre: EU,
          r: cU,
          band: XU
        }, pU + aU) : this.stop()
      }
      perS(UU, pU, aU) {
        const EU = this.zone;
        if (!EU) return 0;
        const cU = this.endsAt - UU;
        return cU <= 0 ? (this.zone = null, 0) : EU.band && (pU[1] < EU.band[0] || pU[1] > EU.band[1]) || Math.hypot(pU[0] - EU.centre[0], pU[2] - EU.centre[2]) > EU.r ? 0 : aU.perS * Math.min(1, cU / 5e3)
      }
    }
    const RC = [5, 7],
      FC = [24, 8, 24],
      PC = .5,
      IC = 1 / .6,
      ZC = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class xC {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Hs.isMobile)();
        this.state = new lC, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = qC(UU)
      }
      startFallout(UU, pU) {
        this.state.start(UU, pU)
      }
      stopFallout() {
        this.state.stop()
      }
      NA(UU) {
        this.state.NA(UU, performance.now())
      }
      onAfterRender(UU, pU) {
        var aU;
        const EU = performance.now(),
          cU = 0 === this.lastMs ? 0 : Math.min(EU - this.lastMs, 250) / 1e3;
        this.lastMs = EU;
        const XU = this.state.perS(EU, pU, this.tier);
        if (XU <= 0 || !UU.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + XU * cU, XU / 4);
        const dU = Math.floor(this.budget);
        if (dU < 1) return;
        this.budget -= dU;
        const HU = this.at;
        HU[0] = pU[0], HU[1] = pU[1] + 12, HU[2] = pU[2];
        const sU = null !== (aU = this.systems) && void 0 !== aU ? aU : this.create(UU, HU),
          hU = this.amounts;
        hU[0] = 0, hU[1] = 0;
        for (let DU = 0; DU < dU; DU++) hU[Math.random() < .3 ? 1 : 0]++;
        for (let DU = 0; DU < sU.length; DU++) hU[DU] > 0 && (sU[DU].moveTo(HU, FC), sU[DU].emit(hU[DU]))
      }
      dispose() {
        for (const pU of null !== (UU = this.systems) && void 0 !== UU ? UU : []) {
          var UU;
          pU.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(UU, pU) {
        return this.systems = ZC.map((aU => {
          let {
            rgba: [EU, cU, XU, dU],
            share: HU
          } = aU;
          const sU = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * HU),
            minLifeTime: RC[0] / IC,
            maxLifeTime: RC[1] / IC,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [PC, -1, PC],
            colorGradients: [{
              timeFraction: 0,
              minColor: [EU, cU, XU, 0]
            }, {
              timeFraction: .15,
              minColor: [EU, cU, XU, dU]
            }, {
              timeFraction: .8,
              minColor: [EU, cU, XU, dU]
            }, {
              timeFraction: 1,
              minColor: [EU, cU, XU, 0]
            }],
            blendMode: hs.e.Standard
          };
          return UU.createParticles(sU, {
            pos: pU,
            half: FC
          })
        })), this.systems
      }
    }
    const zC = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function BC(UU) {
      const pU = /\|rot(\d)/.exec(UU);
      return zC[pU ? Number(pU[1]) : 1]
    }

    function uC(UU, pU, aU) {
      if ("Chest" !== pU) return !1;
      const EU = UU.split("|")[0];
      if (!Da(EU) || 0 === zp[EU].outputSlots.length) return !1;
      const cU = BC(UU);
      return aU[0] === cU[0] && aU[1] === cU[1] && aU[2] === cU[2]
    }
    var YC = aU(447),
      NC = aU(66832);
    const LC = new Set(YC.n);

    function GC(UU) {
      if (-2 !== UU.count) return null;
      const pU = pp(UU.item);
      return null !== pU && LC.has(pU) ? pU : null
    }

    function SC(UU) {
      const {
        width: pU,
        height: aU
      } = (0, NC.d)(UU).hitBoxDimensions;
      return .55 / Math.max(pU, aU)
    }

    function iC(UU, pU, aU) {
      if (!aU) return !1;
      const EU = UU[0] + .5 - pU[0],
        cU = UU[1] + .5 - pU[1],
        XU = UU[2] + .5 - pU[2];
      return EU * EU + cU * cU + XU * XU <= 576
    }

    function jC(UU, pU) {
      return Math.atan2(UU[0], UU[2]) + Math.PI + pU
    }

    function eC(UU, pU) {
      const aU = 2 * Math.PI;
      return (UU + aU * pU / 1e4) % aU
    }
    class QC {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = UU, this.now = pU, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = UU.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(UU, pU) {
        if (0 === this.farms.size) return;
        const aU = this.now(),
          EU = Number.isNaN(this.frameMs) ? 0 : Math.min(aU - this.frameMs, 100);
        this.frameMs = aU, aU - this.checkedMs >= 1e3 && (this.checkedMs = aU, this.check(UU, pU));
        for (const cU of this.farms.values()) cU.shown && cU.running && null !== cU.model && EU > 0 && (cU.spin = eC(cU.spin, EU), cU.model.setPose(cU.feet, jC(cU.front, cU.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const UU of this.farms.values()) this.drop(UU);
        this.farms.clear()
      }
      sync() {
        const UU = new Set;
        for (const pU of this.labels.list()) {
          const aU = GC(pU);
          if (null === aU) continue;
          UU.add(pU.key);
          const EU = this.farms.get(pU.key);
          if ((null === EU || void 0 === EU ? void 0 : EU.mob) === aU) continue;
          EU && this.drop(EU);
          const [cU, XU, dU] = pU.pos;
          this.farms.set(pU.key, {
            pos: pU.pos,
            feet: [cU + .5, XU + 1, dU + .5],
            mob: aU,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [pU, aU] of this.farms) UU.has(pU) || (this.drop(aU), this.farms.delete(pU));
        this.checkedMs = -1 / 0
      }
      check(UU, pU) {
        for (const aU of this.farms.values()) {
          const [EU, cU, XU] = aU.pos, dU = NV(UU, aU.pos);
          null !== dU && za(dU) === kU && iC(aU.pos, pU, "Air" === NV(UU, [EU, cU + 1, XU])) ? (aU.running = dU.endsWith("|Running"), aU.front = BC(dU), null === aU.model && (aU.model = UU.createMobModel(aU.mob, SC(aU.mob)), null === aU.model) || (aU.model.setPose(aU.feet, jC(aU.front, aU.spin)), aU.shown || (aU.model.setVisible(!0), aU.shown = !0))) : (aU.shown && null !== aU.model && aU.model.setVisible(!1), aU.shown = !1)
        }
      }
      drop(UU) {
        var pU;
        null === (pU = UU.model) || void 0 === pU || pU.dispose(), UU.model = null, UU.shown = !1
      }
    }
    class tC {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(UU) {
        var pU;
        this.island = UU.baf2ColIsland, this.islandSite = (pU = UU.baf2ColSite) && 8 === pU.length ? {
          spawnXZ: [pU[0], pU[1]],
          coreXZ: [pU[2], pU[3]],
          minXZ: [pU[4], pU[5]],
          maxXZ: [pU[6], pU[7]]
        } : null, this.views = UU.baf2ColList.map((UU => ({
          entry: bp(UU)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(UU) {
        this.status = UU, this.emit()
      }
      onOpen(UU) {
        this.openHeld = UU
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
        return this.views.map((UU => UU.entry))
      }
      entryAtRoot(UU) {
        var pU;
        return null === (pU = this.views.find((pU => {
          let {
            entry: aU
          } = pU;
          return aU.focus[0] === UU[0] && aU.focus[1] === UU[1] + 1 && aU.focus[2] === UU[2]
        }))) || void 0 === pU ? void 0 : pU.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(UU, pU) {
        return Ph(this.entries(), UU, pU)
      }
      lookSource() {
        return {
          handles: UU => VE(UU) >= 0 || bE(UU),
          line: (UU, pU) => this.lookLine(UU, pU),
          version: () => this.beamsVersion
        }
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const UU of this.listeners) UU()
      }
    }
    const JC = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((UU => UU / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((UU => [UU, UU + 1, UU + 2, UU, UU + 2, UU + 3]))
    };

    function yC(UU, pU, aU, EU, cU, XU, dU) {
      let HU = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const sU = Math.cos(HU),
        hU = Math.sin(HU),
        DU = UU.positions.length / 3,
        {
          positions: vU,
          indices: AU
        } = JC;
      for (let nU = 0; nU < vU.length; nU += 3) {
        const HU = vU[nU] * cU,
          DU = vU[nU + 2] * dU;
        UU.positions.push(pU + HU * sU + DU * hU, aU + vU[nU + 1] * XU, EU - HU * hU + DU * sU)
      }
      for (const nU of AU) UU.indices.push(DU + nU)
    }

    function kC(UU) {
      let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return pU < 1 ? {
        rgb: UU,
        alpha: pU
      } : {
        rgb: UU,
        alpha: 1,
        opaque: !0
      }
    }
    class oC {
      constructor(UU, pU) {
        this.style = UU, this.perSource = pU, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(UU) {
        this.sources = UU, 0 === UU.length && (this.budget = 0)
      }
      rA(UU, pU, aU) {
        const EU = this.sources.length;
        if (0 !== EU) {
          var cU, XU;
          this.budget = Math.min(this.budget + (cU = EU, XU = this.perSource, Math.min(cU * XU, kh) * pU), 2);
          for (let pU = 0; pU < EU && this.budget >= 1; pU++) {
            const pU = this.sources[this.cursor % EU];
            this.cursor = (this.cursor + 1) % EU;
            if (!(Math.max(Math.abs(pU.x - aU[0]), Math.abs(pU.y - aU[1]), Math.abs(pU.z - aU[2])) > 32)) return this.puff(UU, pU), void this.budget--
          }
        }
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.dispose(), this.particles = null, this.sources = []
      }
      puff(UU, pU) {
        let {
          x: aU,
          y: EU,
          z: cU,
          h: XU,
          faces: dU
        } = pU;
        const HU = gC(aU, EU, cU, XU, dU),
          {
            style: sU
          } = this,
          hU = this.particles ??= UU.createParticles(Sb(sU, Math.ceil(sU.count * kh * sU.life[1]) + 4), HU);
        hU.moveTo(HU.pos, HU.half);
        const [DU, vU, AU] = HU.out, nU = sU.spread;
        hU.setDirections([DU - nU, .6 + vU, AU - nU], [DU + nU, 1 + vU, AU + nU]), hU.emit(sU.count)
      }
    }

    function gC(UU, pU, aU, EU, cU) {
      const [XU, dU, HU] = cU[Math.floor(Math.random() * cU.length)], sU = .04, hU = (UU, pU, aU) => UU > 0 ? pU + aU + sU : UU < 0 ? pU - sU : pU + .1, DU = (UU, pU, aU) => UU > 0 ? pU + aU + sU : UU < 0 ? pU - sU : pU + aU - .1, vU = [hU(XU, UU, 1), hU(dU, pU, EU), hU(HU, aU, 1)], AU = [DU(XU, UU, 1), DU(dU, pU, EU), DU(HU, aU, 1)];
      return {
        pos: [(vU[0] + AU[0]) / 2, (vU[1] + AU[1]) / 2, (vU[2] + AU[2]) / 2],
        half: [(AU[0] - vU[0]) / 2, (AU[1] - vU[1]) / 2, (AU[2] - vU[2]) / 2],
        out: [XU, dU, HU]
      }
    }
    const mC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class wC {
      constructor() {
        this.green = new oC(gh.green, Jh), this.pink = new oC(gh.pink, yh), this.colliders = [], this.lastMs = 0
      }
      setSources(UU) {
        this.colliders = UU;
        const pU = [],
          aU = [];
        for (const EU of UU) {
          const [UU, cU, XU] = EU.focus;
          pU.push({
            x: UU,
            y: cU - 1,
            z: XU,
            h: 2,
            faces: mC
          });
          for (let pU = 0; pU < 4; pU++) {
            if (!EU.live[pU]) continue;
            const [UU, cU, XU] = TE(EU.focus, pU, DE.LASER_D), [dU, , HU] = rE[pU], sU = mC.filter((UU => UU[0] !== dU || UU[2] !== HU || 0 !== UU[1]));
            aU.push({
              x: UU,
              y: cU,
              z: XU,
              h: 1,
              faces: sU
            })
          }
        }
        this.green.setSources(pU), this.pink.setSources(aU)
      }
      onAfterRender(UU) {
        const pU = performance.now(),
          aU = 0 === this.lastMs ? 0 : Math.min(pU - this.lastMs, 250) / 1e3;
        if (this.lastMs = pU, 0 === this.colliders.length || !UU.particlesEnabled()) return;
        const EU = UU.getCameraPosition();
        this.green.rA(UU, aU, EU), this.pink.rA(UU, aU, EU)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const OC = 1.04,
      Ur = kC([1, 120 / 255, 220 / 255]),
      pr = kC([1, .25, .25], .35);
    class ar {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new wC
      }
      onAfterRender(UU) {
        this.store.version() !== this.builtVersion && this.rebuild(UU);
        const pU = performance.now();
        for (const aU of this.beams) {
          const EU = 1 + .35 * Math.sin(pU / 700 * Math.PI * 2 + aU.phase);
          UU.setGameMesh(aU.mesh, {
            scale: [aU.alongX ? 1 : EU, EU, aU.alongX ? EU : 1]
          })
        }
        this.glow.onAfterRender(UU)
      }
      dispose(UU) {
        this.clear(UU), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(UU) {
        this.clear(UU), this.builtVersion = this.store.version();
        const pU = [];
        for (const {
            entry: aU
          }
          of this.store.colliders()) aU.on && aU.live.some(Boolean) && (this.addBeams(UU, aU), pU.push(aU)), aU.blockers.length > 0 && this.addMarkers(UU, aU);
        this.glow.setSources(pU)
      }
      addBeams(UU, pU) {
        const [aU, EU, cU] = pU.focus, XU = th - .25, dU = (.25 + th) / 2;
        for (let HU = 0; HU < 4; HU++) {
          if (!pU.live[HU]) continue;
          const [sU, , hU] = rE[HU], DU = 0 !== sU, vU = {
            positions: [],
            indices: []
          };
          yC(vU, 0, 0, 0, DU ? XU : .2, .2, DU ? .2 : XU);
          const AU = [aU + .5 + sU * dU, EU + .5, cU + .5 + hU * dU],
            nU = UU.createGameMesh(vU, Ur, AU);
          this.meshes.push(nU), this.beams.push({
            mesh: nU,
            alongX: DU,
            phase: HU * Math.PI / 2
          })
        }
      }
      addMarkers(UU, pU) {
        const aU = pU.blockers[0],
          EU = {
            positions: [],
            indices: []
          };
        for (const [cU, XU, dU] of pU.blockers) yC(EU, cU - aU[0] + .5, XU - aU[1] + .5, dU - aU[2] + .5, OC, OC, OC);
        this.meshes.push(UU.createGameMesh(EU, pr, aU))
      }
      clear(UU) {
        for (const pU of this.meshes) UU.disposeGameMesh(pU);
        this.meshes = [], this.beams = []
      }
    }
    const Er = [.56, .83, 1],
      cr = [1, .73, .08],
      Xr = [1, .25, .25],
      dr = [.85, .85, .85],
      Hr = [.3, .45, .6];

    function sr(UU, pU, aU, EU) {
      let cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        XU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const dU = cU / 2,
        HU = cU + XU;
      for (const sU of [-dU, dU])
        for (const cU of [-dU, dU]) yC(UU, pU, aU + sU, EU + cU, HU, XU, XU), yC(UU, pU + sU, aU, EU + cU, XU, HU, XU), yC(UU, pU + sU, aU + cU, EU, XU, XU, HU)
    }

    function hr(UU) {
      return pU => UU.isBlockInLoadedChunk(pU[0], pU[1], pU[2]) && 0 === UU.getBlockId(pU[0], pU[1], pU[2])
    }

    function Dr(UU) {
      return UU.map((UU => {
        let {
          free: pU,
          blocked: aU,
          gaps: EU,
          supports: cU
        } = UU;
        return `${pU.join(";")}|${aU.join(";")}|${EU.join(";")}|${cU.join(";")}`
      })).join("/")
    }

    function vr(UU, pU, aU) {
      let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        cU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const XU = pU[0],
        dU = {
          positions: [],
          indices: []
        };
      for (const [HU, sU, hU] of pU) sr(dU, HU - XU[0] + .5, sU - XU[1] + .5, hU - XU[2] + .5, EU, cU);
      return UU.createGameMesh(dU, aU, XU)
    }
    class Ar {
      constructor(UU) {
        this.store = UU, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(UU, pU, aU) {
        var EU;
        const cU = null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name;
        if (cU !== AE && cU !== vE) return void("" !== this.shownKey && this.show(UU, "", []));
        const XU = performance.now();
        if (XU - this.lastCheckMs >= 200 && (this.lastCheckMs = XU, cU === AE ? this.check(UU, aU) : this.preview(UU, aU)), this.pulses.length > 0) {
          const pU = 1 + .12 * Math.sin(XU / 1e3 * 1.25 * Math.PI * 2),
            aU = [pU, pU, pU];
          for (const EU of this.pulses) UU.setGameMesh(EU, {
            scale: aU
          })
        }
      }
      dispose(UU) {
        this.clear(UU), this.shownKey = ""
      }
      check(UU, pU) {
        const aU = hr(UU),
          EU = [];
        for (const {
            entry: XU
          }
          of this.store.colliders()) {
          XU.focus.every(((UU, aU) => Math.abs(UU + .5 - pU[aU]) <= DE.GHOST_REACH)) && EU.push(eh(XU, aU))
        }
        const cU = Dr(EU);
        cU !== this.shownKey && this.show(UU, cU, EU)
      }
      preview(UU, pU) {
        const aU = UU.getTargetedBlock(),
          EU = aU ? [aU.vF[0], aU.vF[1], aU.vF[2]] : null,
          cU = null !== EU && EU.every(((UU, aU) => Math.abs(UU + .5 - pU[aU]) <= 8)),
          XU = this.store.site(),
          dU = cU && XU ? Qh(EU, hr(UU), XU) : null,
          HU = dU ? [dU.spots] : [],
          sU = dU ? `preview ${EU.join(",")}|${dU.fits}|${Dr(HU)}` : "";
        var hU, DU;
        sU !== this.shownKey && this.show(UU, sU, HU, null !== (hU = null === dU || void 0 === dU ? void 0 : dU.column) && void 0 !== hU ? hU : [], null === (DU = null === dU || void 0 === dU ? void 0 : dU.fits) || void 0 === DU || DU)
      }
      show(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          cU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(UU), this.shownKey = pU, EU.length > 0 && this.meshes.push(vr(UU, EU, kC(cU ? dr : Xr)));
        for (const {
            free: XU,
            blocked: dU,
            gaps: HU,
            supports: sU
          }
          of aU) {
          for (const [pU, aU, EU] of XU) {
            const cU = {
              positions: [],
              indices: []
            };
            sr(cU, 0, 0, 0);
            const XU = UU.createGameMesh(cU, kC(Er), [pU + .5, aU + .5, EU + .5]);
            this.meshes.push(XU), this.pulses.push(XU)
          }
          dU.length > 0 && this.meshes.push(vr(UU, dU, kC(cr))), HU.length > 0 && this.meshes.push(vr(UU, HU, kC(Xr), 1.06, .07)), sU.length > 0 && this.meshes.push(vr(UU, sU, kC(Hr)))
        }
      }
      clear(UU) {
        for (const pU of this.meshes) UU.disposeGameMesh(pU);
        this.meshes = [], this.pulses = []
      }
    }
    class nr {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(UU) {
        if (!UU.baf2TermOpen) return !1;
        UU.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [pU, aU] of UU.baf2TermItems) aU > 0 ? this.stored.set(pU, aU) : this.stored.delete(pU);
        if (UU.baf2TermHeld && (this.held = new Map(UU.baf2TermHeld)), this.pending = this.pending.filter((pU => pU.seq > UU.baf2TermAcked)), this.silos = UU.baf2TermSilos, this.readOnly = UU.baf2TermReadOnly, this.pocket = !0 === UU.baf2TermPocket, UU.baf2TermReset) this.resort();
        else {
          const UU = new Set(this.order);
          for (const pU of this.stored.keys()) UU.has(pU) || this.order.push(pU)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((UU, pU) => this.amount(pU) - this.amount(UU) || UU.localeCompare(pU))), this.changed()
      }
      take(UU, pU) {
        const aU = Mp(UU, this.amount(pU));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: pU,
          amount: aU,
          put: !1
        }), this.recents = [pU, ...this.recents.filter((UU => UU !== pU))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: pU
        }
      }
      put(UU, pU) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: pU,
          amount: Mp(UU, this.heldAmount(pU)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: UU,
          baf2TerminalItem: pU
        }
      }
      putAll() {
        this.seq++;
        for (const UU of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: UU,
          amount: this.heldAmount(UU),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(UU) {
        var pU;
        let aU = null !== (pU = this.stored.get(UU)) && void 0 !== pU ? pU : 0;
        for (const EU of this.pending) EU.item === UU && (aU += EU.put ? EU.amount : -EU.amount);
        return Math.max(0, aU)
      }
      heldAmount(UU) {
        var pU;
        let aU = null !== (pU = this.held.get(UU)) && void 0 !== pU ? pU : 0;
        for (const EU of this.pending) EU.put && EU.item === UU && (aU -= EU.amount);
        return Math.max(0, aU)
      }
      heldItems() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((pU => pU === UU || this.heldAmount(pU) > 0))
      }
      items() {
        return this.order.filter((UU => this.amount(UU) > 0))
      }
      recent() {
        return this.recents.filter((UU => this.amount(UU) > 0))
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
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      changed() {
        this.version++;
        for (const UU of this.listeners) UU()
      }
    }
    var Mr = aU(66834);
    const Kr = {
      isBlock: UU => void 0 !== ZU.l[UU],
      harvestType: UU => {
        var pU;
        return null === (pU = ZU.l[UU]) || void 0 === pU ? void 0 : pU.harvestType
      },
      harvestLevel: UU => {
        var pU;
        return null === (pU = ZU.l[UU]) || void 0 === pU ? void 0 : pU.harvestLevel
      },
      dropsNothing: UU => {
        var pU;
        return null === (null === (pU = ZU.l[UU]) || void 0 === pU ? void 0 : pU.drops)
      },
      displayName: UU => {
        var pU;
        return null === (pU = TH.i[UU]) || void 0 === pU ? void 0 : pU.displayName
      },
      description: UU => {
        var pU;
        return null === (pU = TH.i[UU]) || void 0 === pU ? void 0 : pU.description
      },
      harvests: UU => {
        var pU;
        return null === (pU = TH.i[UU]) || void 0 === pU ? void 0 : pU.harvests
      },
      level: UU => {
        var pU;
        return null === (pU = TH.i[UU]) || void 0 === pU ? void 0 : pU.level
      }
    };

    function Vr(UU) {
      return tE(Kr, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU)
    }

    function br(UU, pU) {
      return oE(Kr, UU, pU)
    }
    const Cr = "buildAFactory2Game:";

    function rr(UU, pU, aU) {
      const EU = ua(UU);
      if (null === EU) return null;
      const cU = `${Cr}lookPortMode_${EU}`,
        XU = wE(pU);
      if (XU && aU) return {
        mode: null,
        detail: cU,
        next: `${Cr}lookWrenchPickUp`,
        nextState: null
      };
      const dU = Ya(UU),
        HU = null === dU ? null : ua(dU);
      return null === HU ? {
        mode: null,
        detail: cU,
        next: null,
        nextState: null
      } : {
        mode: null,
        detail: cU,
        next: XU ? `${Cr}lookWrenchNext` : `${Cr}lookPortWrench`,
        nextState: `${Cr}lookPortState_${HU}`
      }
    }
    const Tr = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function fr(UU) {
      return UU.endsWith(" Ore")
    }

    function Wr(UU, pU) {
      for (const [aU, EU, cU] of Tr) {
        const XU = pU(UU[0] + aU, UU[1] + EU, UU[2] + cU);
        if (void 0 === XU || null !== XU && !fr(XU)) return !1
      }
      return !0
    }
    const qr = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      lr = [],
      Rr = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: qr,
        plan: null,
        atomic: lr
      },
      Fr = "buildAFactory2Game:",
      Pr = new Set(["Splitter", "Sorting Gate"]),
      Ir = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Zr {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = UU, this.planAt = pU, this.tierOf = aU, this.fH = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Rr, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(UU, pU, aU) {
        var EU, cU, XU;
        let dU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const HU = null !== (EU = null === (cU = UU.rY(pU)) || void 0 === cU ? void 0 : cU.name) && void 0 !== EU ? EU : null,
          sU = UU.isPlayerCrouching(pU),
          hU = 0 === aU ? null : this.resolve(UU, aU),
          DU = null !== hU && null !== dU && Pr.has(hU.rootName) && zr(UU, dU),
          vU = this.updatePlan(0 === aU ? null : dU),
          AU = this.tierOf(),
          nU = null === dU ? null : (0, Mr.g)(aU),
          MU = null !== nU && null !== dU && (0, Mr.j)(Nr(UU), dU[0], dU[1], dU[2], nU),
          KU = this.readAfloat(UU, aU, dU);
        if (aU === this.fH && MU === this.missesMaker && KU === this.afloat && HU === this.held && sU === this.crouching && DU === this.express && AU === this.tier && !vU && (!this.targetsLive || !this.liveMoved(dU))) return;
        this.fH = aU, this.missesMaker = MU, this.afloat = KU, this.held = HU, this.crouching = sU, this.express = DU;
        const VU = DU && hU ? Br(hU) : null !== hU && MU && null !== nU ? this.besideMaker(hU, aU, nU) : null !== hU && KU ? this.hanging(hU) : null !== (XU = null === hU || void 0 === hU ? void 0 : hU.info) && void 0 !== XU ? XU : null;
        this.tier = AU;
        const bU = hU && VU ? Yr(hU.rootName, HU) : null;
        this.targetsLive = !0 === (null === hU || void 0 === hU ? void 0 : hU.live) && null !== dU;
        let CU = null;
        this.targetsLive && hU && dU && this.live && (this.livePos[0] = dU[0], this.livePos[1] = dU[1], this.livePos[2] = dU[2], this.liveVersion = this.live.version(), CU = this.live.line(hU.rootName, dU));
        const rU = null === VU ? qr : Sr(UU.blockIdToBlockName(aU), HU, sU),
          TU = this.plan,
          fU = hU && VU ? this.rowsOf(hU.rootName, AU) : lr,
          WU = this.snapshot;
        if (!(null === VU ? !WU.visible : WU.visible && VU === WU.info && (qU = bU, lU = WU.tool, qU === lU || null !== qU && null !== lU && qU.key === lU.key && qU.held === lU.held && qU.needed === lU.needed) && ur(CU, WU.live) && ir(rU, WU.wrench) && OV(TU, WU.plan) && fU === WU.atomic)) {
          var qU, lU;
          this.snapshot = null === VU ? {
            ...WU,
            visible: !1
          } : {
            info: VU,
            visible: !0,
            tool: bU,
            live: CU,
            wrench: rU,
            plan: TU,
            atomic: fU
          };
          for (const UU of this.listeners) UU()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Rr, this.fH = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(UU, pU, aU) {
        if (null === aU || 0 === pU || !HU() || !fr(this.resolve(UU, pU).rootName)) return !1;
        const EU = `${aU[0]},${aU[1]},${aU[2]},${pU}`,
          cU = performance.now();
        return EU === this.afloatKey && cU - this.afloatAt < Lr ? this.afloat : (this.afloatKey = EU, this.afloatAt = cU, Wr(aU, ((pU, aU, EU) => Gr(UU, pU, aU, EU))))
      }
      liveMoved(UU) {
        var pU;
        const {
          livePos: aU
        } = this;
        return null === UU || UU[0] !== aU[0] || UU[1] !== aU[1] || UU[2] !== aU[2] || (null === (pU = this.live) || void 0 === pU ? void 0 : pU.version()) !== this.liveVersion
      }
      updatePlan(UU) {
        const pU = null === UU ? "" : UU.join(","),
          aU = performance.now();
        if (pU === this.planPos && aU - this.planMs < 250) return !1;
        this.planPos = pU, this.planMs = aU;
        const EU = null === UU ? null : this.planAt([UU[0], UU[1], UU[2]]),
          cU = !OV(EU, this.plan);
        return this.plan = EU, cU
      }
      besideMaker(UU, pU, aU) {
        let {
          info: EU
        } = UU;
        if (null === EU) return null;
        let cU = this.besideMakerById.get(pU);
        if (void 0 === cU) {
          const UU = "cryo" === aU ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          cU = {
            ...EU,
            detail: `${Fr}${UU}`,
            detailItem: null
          }, this.besideMakerById.set(pU, cU)
        }
        return cU
      }
      hanging(UU) {
        let {
          info: pU,
          rootName: aU
        } = UU;
        if (null === pU) return null;
        let EU = this.afloatByRoot.get(aU);
        return void 0 === EU && (EU = {
          ...pU,
          detail: `${Fr}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(aU, EU)), EU
      }
      rowsOf(UU, pU) {
        if (null === pU) return lr;
        const aU = `${UU}|${pU}`;
        let EU = this.rowsByKey.get(aU);
        if (void 0 === EU) {
          const cU = sd(UU, pU);
          EU = cU.length > 0 ? cU : lr, this.rowsByKey.set(aU, EU)
        }
        return EU
      }
      resolve(UU, pU) {
        const {
          rootId: aU,
          rootName: EU
        } = UU.getMetaInfo(pU), cU = (0, Ka.m)(EU) ? pU : aU;
        let XU = this.byRootId.get(cU);
        const dU = HU();
        if (void 0 === XU || XU.nuclear !== dU) {
          var sU;
          const aU = Vr(EU, UU.blockIdToBlockName(pU));
          XU = {
            info: aU,
            rootName: EU,
            live: null !== aU && !0 === (null === (sU = this.live) || void 0 === sU ? void 0 : sU.handles(EU)),
            nuclear: dU
          }, this.byRootId.set(cU, XU)
        }
        return XU
      }
    }

    function xr(UU, pU, aU) {
      var EU;
      const cU = pp(null === (EU = pU.at(aU)) || void 0 === EU ? void 0 : EU.item);
      if (null === cU) return {
        key: `${Fr}lookFarmEmpty`
      };
      return {
        key: UU.blockIdToBlockName(UU.getBlockId(aU[0], aU[1], aU[2])).endsWith("|Running") ? `${Fr}lookFarmRunning` : `${Fr}lookFarmWaiting`,
        keys: {
          mob: Up(cU)
        }
      }
    }

    function zr(UU, pU) {
      return Ir.some((aU => {
        let [EU, cU] = aU;
        const XU = UU.getBlockId(pU[0] + EU, pU[1], pU[2] + cU);
        return 0 !== XU && "Express Belt" === UU.getMetaInfo(XU).rootName
      }))
    }

    function Br(UU) {
      return null === UU.info ? null : (UU.express ??= {
        ...UU.info,
        detail: `${Fr}lookKeepsUpExpress`,
        detailItem: null
      }, UU.express)
    }

    function ur(UU, pU) {
      return UU === pU || null !== UU && null !== pU && UU.key === pU.key && JSON.stringify([UU.params, UU.keys]) === JSON.stringify([pU.params, pU.keys])
    }

    function Yr(UU, pU) {
      var aU, EU;
      const cU = ZU.l[UU];
      if (!UU.endsWith(" Ore") || "rock" !== (null === cU || void 0 === cU ? void 0 : cU.harvestType) || 0 === cU.harvestLevel) return null;
      const XU = null !== (aU = cU.harvestLevel) && void 0 !== aU ? aU : 0,
        dU = pU ? TH.i[pU] : void 0;
      if ("rock" === (null === dU || void 0 === dU ? void 0 : dU.harvests) && (null !== (EU = dU.level) && void 0 !== EU ? EU : 0) >= XU) return null;
      const HU = NE(Kr, XU);
      if (null === HU) return null;
      const sU = (0, fX.d)(HU),
        hU = /^[AEIOU]/.test(HU) ? "An" : "";
      return "rock" === (null === dU || void 0 === dU ? void 0 : dU.harvests) && pU ? {
        key: `${Fr}lookToolTooWeak${hU}`,
        held: (0, fX.d)(pU),
        needed: sU
      } : {
        key: HU === YE[0] ? `${Fr}lookNeedAnyPickaxe` : `${Fr}lookNeedPickaxe${hU}`,
        held: null,
        needed: sU
      }
    }

    function Nr(UU) {
      return (pU, aU, EU) => UU.getBlockId(pU, aU, EU)
    }
    const Lr = 500;

    function Gr(UU, pU, aU, EU) {
      if (!UU.isBlockInLoadedChunk(pU, aU, EU)) return;
      const cU = UU.getBlockId(pU, aU, EU);
      return 0 === cU ? null : UU.getMetaInfo(cU).rootName
    }

    function Sr(UU, pU, aU) {
      const EU = rr(UU, pU, aU);
      if (null !== EU) return EU;
      const cU = nc(UU, pU, aU);
      return null === cU.mode && null === cU.next ? qr : cU
    }

    function ir(UU, pU) {
      return UU.mode === pU.mode && UU.detail === pU.detail && UU.next === pU.next && UU.nextState === pU.nextState
    }
    var jr = aU(7462);
    const er = (0, EU.memo)((function(UU) {
        var pU, aU;
        let {
          store: cU
        } = UU;
        const {
          t: XU
        } = (0, jc.J)(), [dU, HU] = (0, EU.useState)(null), {
          top: sU
        } = (0, jr.N)(dU), [hU, DU] = (0, EU.useState)((() => cU.get()));
        (0, EU.useEffect)((() => (DU(cU.get()), cU.subscribe((() => {
          DU(cU.get())
        })))), [cU]);
        const vU = null !== hU.info;
        (0, EU.useEffect)((() => {
          if (null === sU || !vU) return;
          const UU = document.documentElement;
          return UU.style.setProperty("--baf2-look-target-top", `${sU}px`), () => {
            UU.style.removeProperty("--baf2-look-target-top")
          }
        }), [sU, vU]);
        const {
          isTouchScreen: AU
        } = (0, xc.o)(["isTouchScreen"]), nU = (0, Bc.n)().length > 0, {
          info: MU,
          tool: KU,
          live: VU,
          wrench: bU,
          atomic: CU
        } = hU, rU = hU.visible && !nU;
        if (null === MU) return null;
        const TU = null !== bU.detail ? XU(bU.detail) : null !== (pU = hU.plan) && void 0 !== pU && pU.ctrl ? XU("buildAFactory2Game:lookPlanCtrl") : null !== MU.detail ? XU(MU.detail, null === MU.detailItem ? void 0 : {
          item: XU(MU.detailItem)
        }) : null;
        return (0, jX.jsxs)("div", {
          ref: HU,
          className: Nc()("Baf2LookTarget", {
            Visible: rU
          }),
          style: null === sU ? void 0 : {
            top: sU
          },
          "aria-hidden": !rU,
          children: [(0, jX.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: XU(MU.name)
          }), null !== hU.plan && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: XU(hU.plan.key, {
              kind: XU(hU.plan.kindKey),
              w: String(hU.plan.w),
              h: String(hU.plan.h),
              d: String(hU.plan.d),
              count: String(hU.plan.count)
            })
          }), void 0 !== (null === (aU = hU.plan) || void 0 === aU ? void 0 : aU.why) && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: XU(hU.plan.why)
          }), null !== bU.mode && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: XU(bU.mode)
          }), null !== KU ? (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: XU(KU.key, {
              item: XU(KU.needed),
              held: null === KU.held ? "" : XU(KU.held)
            })
          }) : null !== VU ? (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: XU(VU.key, mh(XU, VU))
          }) : null !== TU && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TU
          }), CU.length > 0 && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: XU("buildAFactory2Game:lookAtomicRecipes", {
              list: CU.map((UU => {
                let {
                  output: pU,
                  inputs: aU
                } = UU;
                const EU = aU.length > 1 ? ` ${XU("buildAFactory2Game:recipeMore",{count:String(aU.length-1)})}` : "";
                return `${XU((0,fX.d)(aU[0]))}${EU} \u2192 ${XU((0,fX.d)(pU))}`
              })).join(", ")
            })
          }), null !== bU.next && (0, jX.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: XU(bU.next, {
              state: null === bU.nextState ? "" : XU(bU.nextState),
              use: XU(AU ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Qr = [],
      tr = [
        [0, -1, 0]
      ];

    function Jr(UU) {
      const pU = [UU];
      for (let aU = 1; aU <= 4; aU++) aU > 1 && pU.push(`${UU}|meta|rot${aU}`), pU.push(`${UU}|meta|rot${aU}|Running`);
      return pU
    }

    function yr(UU, pU) {
      return [Math.floor(UU[0] / pU), Math.floor(UU[1] / pU), Math.floor(UU[2] / pU)]
    }

    function kr(UU, pU, aU) {
      return `${UU},${pU},${aU}`
    }

    function or(UU) {
      const pU = UU.split("|")[0];
      if (!Da(pU)) return Qr;
      const aU = zp[pU];
      if (pa(aU)) return tr;
      const EU = BC(UU);
      return aa(aU) ? [
        [-EU[0], -EU[1], -EU[2]]
      ] : Lc(aU) ? Gc([0, 0, 0], EU) : Qr
    }

    function gr(UU, pU) {
      const aU = new Set,
        EU = [];
      for (const {
          pos: cU,
          offsets: XU
        }
        of UU)
        for (const [UU, dU, HU] of XU) {
          const XU = yr([cU[0] + UU, cU[1] + dU, cU[2] + HU], pU),
            sU = kr(...XU);
          aU.has(sU) || (aU.add(sU), EU.push(XU))
        }
      return EU
    }

    function mr(UU, pU) {
      const aU = new Set,
        EU = [];
      for (const {
          pos: cU,
          offsets: XU
        }
        of UU)
        for (const [UU, dU, HU] of XU) {
          const XU = cU[0] + UU,
            sU = cU[1] + dU,
            hU = cU[2] + HU,
            DU = `${XU},${sU},${hU}`;
          aU.has(DU) || (aU.add(DU), pU(XU, sU, hU) && EU.push([XU, sU, hU]))
        }
      return EU
    }
    const wr = [.5, .5, .5],
      Or = [.2, .8, .3],
      UT = [.45, 1, .5];
    class pT {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(UU) {
        this.indexed = !0;
        for (const pU of Rp)
          for (const aU of Jr(pU)) {
            const pU = UU.blockNameToBlockId(aU, !0),
              EU = or(aU);
            null !== pU && EU.length > 0 && (this.offsetsList.push(EU), this.offsetsIndexById[pU] = this.offsetsList.length)
          }
      }
      onAfterRender(UU, pU) {
        this.indexed || this.index(UU);
        const aU = performance.now();
        if (aU - this.lastCheckMs < 100) return;
        this.lastCheckMs = aU, this.checks++;
        const EU = KV.f.vA,
          [cU, XU, dU] = yr(pU, EU);
        let HU = !1;
        const sU = [];
        let hU = 0;
        for (let DU = cU - 2; DU <= cU + 2; DU++)
          for (let pU = XU - 1; pU <= XU + 1; pU++)
            for (let cU = dU - 2; cU <= dU + 2; cU++) {
              const XU = hU++,
                dU = kr(DU, pU, cU),
                vU = UU.getChunkVersion(DU, pU, cU);
              let AU = this.chunks.get(dU);
              null !== vU ? (AU || (AU = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(dU, AU)), AU.seenAt = this.checks, AU.checkedVersion !== vU && (AU.checkedVersion = vU, HU = !0), AU.scannedVersion !== vU && aU - AU.scannedAt >= 500 && sU.push({
                slot: XU,
                entry: AU,
                origin: [DU * EU, pU * EU, cU * EU]
              })) : (HU ||= void 0 !== AU, this.chunks.delete(dU))
            }
        this.scanDue(UU, sU) && (HU = !0);
        for (const [DU, vU] of this.chunks) vU.seenAt !== this.checks && (HU ||= vU.machines.length > 0, this.chunks.delete(DU));
        for (const DU of this.chunks.values())
          for (const [pU, aU, EU] of DU.cellChunks)(Math.abs(pU - cU) > 2 || Math.abs(aU - XU) > 1 || Math.abs(EU - dU) > 2) && this.watchCellChunk(UU, pU, aU, EU) && (HU = !0);
        for (const [DU, vU] of this.cellChunks) vU.seenAt !== this.checks && this.cellChunks.delete(DU);
        HU && this.refresh(UU)
      }
      dispose(UU) {
        this.clearMeshes(UU), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(UU, pU) {
        const aU = Math.max(pU.findIndex((UU => {
          let {
            slot: pU
          } = UU;
          return pU >= this.scanFrom
        })), 0);
        let EU = 96;
        for (let cU = 0; cU < pU.length; cU++) {
          const {
            slot: XU,
            entry: dU,
            origin: HU
          } = pU[(aU + cU) % pU.length];
          if (EU -= this.scan(UU, dU, HU), EU <= 0) {
            this.scanFrom = XU + 1;
            break
          }
        }
        return pU.length > 0
      }
      scan(UU, pU, aU) {
        let [EU, cU, XU] = aU;
        const dU = KV.f.vA,
          HU = this.hits;
        HU.length = 0;
        const sU = UU.scanBlocks(EU, cU, XU, EU + dU, cU + dU, XU + dU, this.offsetsIndexById, HU),
          hU = [];
        for (let DU = 0; DU < HU.length; DU += 4) hU.push({
          pos: [HU[DU], HU[DU + 1], HU[DU + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[HU[DU + 3]] - 1]
        });
        return pU.machines = hU, pU.cellChunks = gr(hU, dU), pU.scannedVersion = pU.checkedVersion, pU.scannedAt = performance.now(), Math.max(sU, 1)
      }
      watchCellChunk(UU, pU, aU, EU) {
        const cU = kr(pU, aU, EU),
          XU = UU.getChunkVersion(pU, aU, EU),
          dU = this.cellChunks.get(cU);
        return null === XU ? this.cellChunks.delete(cU) : (null === dU || void 0 === dU ? void 0 : dU.version) === XU ? (dU.seenAt = this.checks, !1) : (this.cellChunks.set(cU, {
          version: XU,
          seenAt: this.checks
        }), !0)
      }
      refresh(UU) {
        const pU = mr([...this.chunks.values()].flatMap((UU => UU.machines)), ((pU, aU, EU) => UU.isBlockInLoadedChunk(pU, aU, EU) && 0 === UU.getBlockId(pU, aU, EU))),
          aU = pU.join(";");
        aU !== this.shownKey && (this.shownKey = aU, this.clearMeshes(UU), pU.length > 0 && (this.meshes = [this.build(UU, pU, !1), this.build(UU, pU, !0)]))
      }
      build(UU, pU, aU) {
        const EU = pU[0],
          cU = [],
          XU = [];
        for (const [dU, HU, sU] of pU)(0, VV.e)(cU, XU, [dU - EU[0] + .5, HU - EU[1] + .5, sU - EU[2] + .5], wr, aU);
        return UU.createGameMesh({
          positions: cU,
          indices: XU
        }, {
          rgb: aU ? UT : Or,
          alpha: .4
        }, EU)
      }
      clearMeshes(UU) {
        for (const pU of this.meshes) UU.disposeGameMesh(pU);
        this.meshes = []
      }
    }
    const aT = 1 / .6,
      ET = 200,
      cT = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      XT = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      dT = 2 * Math.PI / 3;

    function HT(UU) {
      const [pU, aU] = UU.colours;
      return {
        texture: "square_particle",
        capacity: 400,
        minLifeTime: UU.life[0] / aT,
        maxLifeTime: UU.life[1] / aT,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [pU[0], pU[1], pU[2], 1],
          maxColor: [aU[0], aU[1], aU[2], 1]
        }, {
          timeFraction: 1,
          minColor: [pU[0], pU[1], pU[2], 0],
          maxColor: [aU[0], aU[1], aU[2], 0]
        }],
        blendMode: hs.e.Add
      }
    }
    class sT {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cT;
        this.style = UU, this.particles = null, this.points = new Float32Array(800), this.budget = ET, this.lastMs = 0
      }
      static blade() {
        return new sT(XT)
      }
      NA(UU, pU) {
        const aU = Math.min(pU.arcStruck, pU.arcPoints.length);
        this.draw(UU, [pU.arcFrom, ...pU.arcPoints], pU.arcPoints.slice(0, aU))
      }
      onBlade(UU, pU) {
        const [aU, EU, cU] = pU.bladeCentre, [XU, dU] = pU.bladeFacing, HU = aU - 1.5 * XU, sU = cU - 1.5 * dU, hU = Math.atan2(dU, XU), DU = [];
        for (let vU = 0; vU <= 8; vU++) {
          const UU = hU - dT / 2 + dT * vU / 8;
          DU.push([HU + 2.5 * Math.cos(UU), EU, sU + 2.5 * Math.sin(UU)])
        }
        this.draw(UU, DU, pU.bladeStruck)
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null
      }
      draw(UU, pU, aU) {
        if (!UU.particlesEnabled() || pU.length < 2) return;
        const EU = performance.now();
        this.budget = Math.min(ET, this.budget + (EU - this.lastMs) / 1e3 * ET), this.lastMs = EU;
        const cU = [];
        let XU = 0,
          dU = pU[0];
        for (const bU of pU.slice(1)) {
          const UU = Math.min(48, Math.round(Math.hypot(bU[0] - dU[0], bU[1] - dU[1], bU[2] - dU[2]) * this.style.perBlock));
          cU.push([dU, bU, UU]), XU += UU, dU = bU
        }
        const HU = aU.length;
        XU += 10 * HU;
        const sU = XU > this.budget ? this.budget / XU : 1;
        if (0 === XU || sU * XU < 1) return;
        const hU = pU[0],
          [DU, vU, AU] = hU,
          nU = this.points;
        let MU = 0;
        const KU = (UU, pU, aU, EU) => {
          const cU = 4 * MU;
          nU[cU] = UU - DU, nU[cU + 1] = pU - vU, nU[cU + 2] = aU - AU, nU[cU + 3] = EU, MU++
        };
        cU.forEach(((UU, pU) => {
          let [aU, EU, cU] = UU;
          const XU = Math.min(Math.floor(cU * sU), ET - MU),
            dU = Math.hypot(EU[0] - aU[0], EU[1] - aU[1], EU[2] - aU[2]),
            HU = 0 === pU && dU > 0 ? Math.min(.5, .1 * dU) / dU : 0;
          for (let sU = 0; sU < XU; sU++) {
            const UU = HU + (sU + .5) / XU * (1 - HU);
            KU(aU[0] + (EU[0] - aU[0]) * UU, aU[1] + (EU[1] - aU[1]) * UU, aU[2] + (EU[2] - aU[2]) * UU, .15)
          }
        }));
        const VU = Math.floor(10 * sU);
        for (let bU = 0; bU < HU; bU++) {
          const [UU, pU, EU] = aU[bU];
          for (let aU = 0; aU < VU && MU < ET; aU++) KU(UU, pU, EU, 2.5)
        }
        this.budget -= MU, this.particles ??= UU.createParticles(HT(this.style), {
          pos: hU
        }), this.particles.emitPoints(hU, nU, MU)
      }
    }
    const hT = new Set(["Sky Spring"]);

    function DT(UU) {
      const pU = UU.split("|")[0];
      return void 0 !== da[pU] || hT.has(pU)
    }

    function vT(UU, pU, aU) {
      const EU = UU.split("|")[0];
      return "Air" !== pU || aU || !DT(EU) ? null : UU
    }

    function AT(UU, pU) {
      const aU = UU.split("|")[0];
      return lU(aU) && pU !== Vc && "Sky Pack" !== pU ? aU : null
    }
    class nT {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(UU) {
        const pU = UU - this.lastTapAt >= 300;
        return this.lastTapAt = UU, pU
      }
    }
    class MT {
      constructor() {
        this.presses = new nT, this.predicted = null
      }
      tap(UU, pU) {
        const aU = this.presses.isNewPress(pU);
        return aU && (this.predicted = {
          station: UU,
          at: pU
        }), aU
      }
      consumeServerOpen(UU, pU) {
        const aU = this.predicted;
        return !(null === aU || aU.station !== UU || pU - aU.at > 2e3) && (this.predicted = null, !0)
      }
    }

    function KT(UU, pU, aU) {
      return !wE(pU) || aU ? null : sc(UU)
    }
    class VT {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(UU, pU) {
        return UU && (this.thrustAt = pU), pU - this.thrustAt < 200
      }
    }
    const bT = [.1, .05, .1],
      CT = {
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
        blendMode: hs.e.OneOne
      };
    class rT {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new VT, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      NA(UU, pU) {
        for (const [aU, EU] of pU.baf2JetFlames) UU.isLocalPlayer(aU) || (EU ? this.lit.add(aU) : this.lit.delete(aU))
      }
      onAfterRender(UU, pU) {
        const aU = performance.now(),
          EU = this.hold.lit(this.selfThrusting(UU, pU), aU);
        for (const [cU, XU] of this.flames)(cU === pU ? EU : this.lit.has(cU)) || this.setEmitting(XU, !1), cU === pU || UU.getPositionView(cU) ? !XU.emitting && aU - XU.offAt >= 1300 && (XU.particles.stop(), this.flames.delete(cU)) : (XU.particles.dispose(), this.flames.delete(cU), this.lit.delete(cU));
        EU && this.draw(UU, pU, pU);
        for (const cU of this.lit) this.draw(UU, pU, cU)
      }
      dispose() {
        for (const UU of this.flames.values()) UU.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(UU, pU) {
        var aU;
        const EU = UU.getLocalPlayerMovement();
        return !!EU && (null !== (cU = {
          option: null !== (aU = UU.getClientOption(pU, "jumpHoldThrust")) && void 0 !== aU ? aU : null,
          jumping: EU.jumpHeld,
          onGround: EU.onGround,
          alive: UU.isAlive(pU)
        }).option && cU.option.maxUpSpeed >= 0 && cU.jumping && !cU.onGround && cU.alive);
        var cU
      }
      draw(UU, pU, aU) {
        var EU, cU;
        const XU = this.pos;
        if (!UU.readDrawnPosition(aU, XU)) return;
        const dU = UU.readDrawnPosition(pU, this.camera) ? this.camera : XU;
        if (!((XU[0] - dU[0]) ** 2 + (XU[1] - dU[1]) ** 2 + (XU[2] - dU[2]) ** 2 < 1600) || !UU.particlesEnabled()) {
          const UU = this.flames.get(aU);
          return void(UU && this.setEmitting(UU, !1))
        }
        const HU = null !== (EU = this.flames.get(aU)) && void 0 !== EU ? EU : this.create(UU, aU, XU),
          sU = null !== (cU = UU.getDrawnHeading(aU)) && void 0 !== cU ? cU : 0,
          hU = this.at;
        hU[0] = XU[0] - .35 * Math.sin(sU), hU[1] = XU[1] + 1.05, hU[2] = XU[2] - .35 * Math.cos(sU), HU.particles.moveTo(hU), this.setEmitting(HU, !0)
      }
      setEmitting(UU, pU) {
        UU.emitting !== pU && (UU.emitting = pU, pU || (UU.offAt = performance.now()), UU.particles.setEmitRate(pU ? 60 : 0))
      }
      create(UU, pU, aU) {
        const EU = {
          particles: UU.createParticles(CT, {
            pos: aU,
            half: bT
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(pU, EU), EU
      }
    }

    function TT(UU, pU) {
      let {
        baf2RouteCells: aU,
        baf2RouteInto: EU
      } = pU;
      0 !== aU.length && EU ? UU.setRouteChevrons({
        cells: aU.map(((UU, pU) => {
          const [cU, , XU] = uU(aU, EU, pU);
          return {
            pos: UU,
            way: [cU, XU]
          }
        })),
        colour: "#ffd640",
        alpha: .8
      }) : UU.setRouteChevrons(null)
    }

    function fT(UU, pU) {
      const [aU, EU, cU] = UU.map(Math.floor);
      if (!qT(pU(aU, EU, cU))) return null;
      for (const [XU, dU] of [
          [1, 0],
          [0, 1]
        ]) {
        const UU = pU(aU + XU, EU, cU + dU),
          HU = pU(aU - XU, EU, cU - dU);
        if (WT(HU) && qT(UU)) return [XU, 0, dU];
        if (WT(UU) && qT(HU)) return [0 - XU, 0, 0 - dU]
      }
      return null
    }

    function WT(UU) {
      return "Reactor Frame" === dE("reactor", UU)
    }

    function qT(UU) {
      return ia("reactor", UU) && !WT(UU) && (UU.startsWith("Reactor Glass") || UU.startsWith("Reactor Port"))
    }
    const lT = "baf2Goal";
    class RT {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [kc.n.subscribe("setDirectionArrow", (UU => {
          let {
            id: pU,
            position: aU
          } = UU;
          pU === lT && (this.goal = aU, this.checkedAt = -1 / 0)
        })), kc.n.subscribe("clearDirectionArrow", (UU => {
          let {
            id: pU
          } = UU;
          null !== pU && pU !== lT || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const UU of this.subs) kc.n.unsubscribe(UU)
      }
      sideOf(UU, pU, aU, EU) {
        const cU = this.goal;
        if (!cU) return 0;
        aU - this.checkedAt > 1e3 && (this.checkedAt = aU, this.open = fT(cU, ((pU, aU, EU) => UU.blockIdToBlockName(UU.getBlockId(pU, aU, EU)))));
        const XU = this.open;
        if (!XU) return 0;
        const dU = EU(cU);
        if (Math.abs(dU.x - pU.x) > .05 || Math.abs(dU.y - pU.y) > .05) return 0;
        const HU = EU([cU[0] + XU[0], cU[1], cU[2] + XU[2]]).x - dU.x;
        return Math.abs(HU) < .3 ? 0 : HU > 0 ? 1 : -1
      }
    }
    class FT {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new RT, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.gM = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mV = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((UU => {
          for (const pU of UU) pU.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(pU.target, pU.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.gM || this.clear()
        }, window.addEventListener("resize", this.mV)
      }
      onAfterRender(UU, pU) {
        var aU;
        this.api = UU, this.project = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.projectWorldPosToScreenPos) && void 0 !== aU ? aU : null, this.queued || this.gM || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.gM = !0;
        for (const UU of this.moved.keys()) UU.style.transform = "";
        this.moved.clear();
        for (const UU of this.sideLabels.keys()) UU.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mV)
      }
      clear() {
        for (const XU of this.moved.keys()) XU.isConnected || this.moved.delete(XU);
        for (const XU of this.sideLabels.keys()) XU.isConnected || this.sideLabels.delete(XU);
        if (0 === this.arrows.length) return;
        const UU = performance.now(),
          pU = UU - this.refreshedAt > 1e3;
        pU && (this.refreshedAt = UU, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const aU = this.trackerBox(),
          EU = this.barsBox(),
          cU = this.toastBox(pU);
        (aU || EU || cU) && pU && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let XU = 0; XU < this.arrows.length; XU++) {
          const pU = this.arrows[XU];
          this.labelOffsets.set(pU, this.runLabelAside(pU, UU));
          const dU = (aU ? this.shiftLeftOf(pU, aU) : 0) || this.shiftOnScreen(pU),
            HU = Math.min(EU ? this.liftAbove(pU, EU, dU) : 0, cU ? this.liftAbove(pU, cU, dU) : 0),
            sU = this.moved.get(pU);
          if (0 !== dU || 0 !== HU) {
            const UU = 0 === HU ? `translateX(${dU}px)` : `translate(${dU}px, ${HU}px)`;
            sU !== UU && (pU.style.transform = UU, this.moved.set(pU, UU))
          } else void 0 !== sU && (pU.style.transform = "", this.moved.delete(pU))
        }
      }
      trackerBox() {
        var UU, pU;
        const aU = null !== (UU = this.tracker) && void 0 !== UU && UU.isConnected ? this.tracker : null !== (pU = this.trackers[0]) && void 0 !== pU ? pU : null;
        if (aU !== this.tracker && this.watch(aU), this.boxStale && aU) {
          var EU, cU, XU;
          this.boxStale = !1;
          const UU = aU.closest(".NoRoom") ? null : aU.getBoundingClientRect(),
            pU = UU && UU.width > 0 ? null === (EU = this.hud) || void 0 === EU ? void 0 : EU.getBoundingClientRect() : void 0,
            dU = UU && pU ? Math.max(UU.top, pU.top) : null !== (cU = null === UU || void 0 === UU ? void 0 : UU.top) && void 0 !== cU ? cU : 0,
            HU = UU && pU ? Math.min(UU.bottom, pU.bottom) : null !== (XU = null === UU || void 0 === UU ? void 0 : UU.bottom) && void 0 !== XU ? XU : 0;
          this.box = UU && UU.width > 0 && HU > dU ? {
            left: UU.left,
            top: dU,
            right: UU.right,
            bottom: HU
          } : null
        }
        return aU ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var UU;
          this.barsStale = !1;
          const pU = null === (UU = this.statBars[0]) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
          this.bars = pU && pU.width > 0 && pU.height > 0 ? {
            left: pU.left,
            top: pU.top,
            right: pU.right,
            bottom: pU.bottom
          } : null
        }
        return this.bars
      }
      toastBox(UU) {
        var pU;
        const aU = null !== (pU = this.toasts[0]) && void 0 !== pU ? pU : null;
        if (aU !== this.toastEl || UU && aU) {
          this.toastEl = aU;
          const UU = null === aU || void 0 === aU ? void 0 : aU.getBoundingClientRect();
          this.toast = UU && UU.width > 0 && UU.height > 0 ? {
            left: UU.left,
            top: UU.top,
            right: UU.right,
            bottom: UU.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(UU, pU, aU) {
        var EU;
        const cU = this.anchorOf(UU);
        if (!cU) return 0;
        const XU = cU.x + aU + (null !== (EU = this.labelOffsets.get(UU)) && void 0 !== EU ? EU : 0),
          {
            halfWidth: dU,
            labelled: HU
          } = this.extentOf(UU),
          sU = cU.y + this.em * (HU ? 6.2 : 3);
        return sU < pU.top - 6 || XU + dU < pU.left - 6 || XU - dU > pU.right + 6 ? 0 : pU.top - 6 - sU
      }
      watch(UU) {
        var pU, aU;
        this.tracker && this.sizes.unobserve(this.tracker), null === (pU = this.hud) || void 0 === pU || pU.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = UU, this.hud = null !== (aU = null === UU || void 0 === UU ? void 0 : UU.closest(".Baf2QuestHud")) && void 0 !== aU ? aU : null, this.box = null, this.boxStale = !0, UU && this.sizes.observe(UU), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(UU, pU) {
        var aU;
        const EU = this.anchorOf(UU);
        if (!EU) return 0;
        const {
          y: cU
        } = EU, XU = EU.x + (null !== (aU = this.labelOffsets.get(UU)) && void 0 !== aU ? aU : 0), dU = this.em, {
          halfWidth: HU,
          labelled: sU
        } = this.extentOf(UU), hU = cU - dU, DU = XU + HU;
        return cU + dU * (sU ? 6.2 : 3) < pU.top || hU > pU.bottom || DU < pU.left - 6 || XU - HU > pU.right ? 0 : Math.max(pU.left - 6 - DU, 6 - (XU - HU))
      }
      shiftOnScreen(UU) {
        var pU;
        const aU = this.anchorOf(UU);
        if (!aU) return 0;
        const {
          halfWidth: EU
        } = this.extentOf(UU), cU = aU.x + (null !== (pU = this.labelOffsets.get(UU)) && void 0 !== pU ? pU : 0), XU = cU + EU - (this.innerWidth - 6);
        return XU > 0 ? -XU : Math.max(0, 6 - (cU - EU))
      }
      runLabelAside(UU, pU) {
        var aU;
        let EU = null;
        for (let dU = 0; dU < UU.children.length; dU++) UU.children[dU].classList.contains("DirectionArrowLabel") && (EU = UU.children[dU]);
        if (!EU) return 0;
        const cU = UU.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(UU) : null,
          XU = (cU && this.api ? this.side.sideOf(this.api, {
            x: cU.x / this.innerWidth * 100,
            y: cU.y / this.innerHeight * 100
          }, pU, this.project) : 0) * this.halfWidthOf(EU);
        return XU !== (null !== (aU = this.sideLabels.get(EU)) && void 0 !== aU ? aU : 0) && (EU.style.transform = 0 === XU ? "" : `translateX(-50%) translateX(${XU}px)`, 0 === XU ? this.sideLabels.delete(EU) : this.sideLabels.set(EU, XU)), XU
      }
      extentOf(UU) {
        let pU = this.em,
          aU = !1;
        for (let EU = 0; EU < UU.children.length; EU++) {
          const cU = UU.children[EU],
            XU = cU.classList.contains("DirectionArrowLabel");
          aU ||= XU, (XU || cU.classList.contains("DirectionArrowDistance")) && (pU = Math.max(pU, this.halfWidthOf(cU)))
        }
        return {
          halfWidth: pU,
          labelled: aU
        }
      }
      halfWidthOf(UU) {
        let pU = this.halfWidths.get(UU);
        return void 0 === pU && (pU = UU.offsetWidth / 2, this.halfWidths.set(UU, pU), this.sizes.observe(UU), this.labels.add(UU)), pU
      }
      forgetGoneLabels() {
        for (const UU of this.labels) UU.isConnected || (this.sizes.unobserve(UU), this.halfWidths.delete(UU), this.labels.delete(UU))
      }
      anchorOf(UU) {
        const pU = UU.style.translate,
          aU = this.anchors.get(UU);
        if (aU && aU.translate === pU && aU.innerWidth === this.innerWidth && aU.innerHeight === this.innerHeight) return aU;
        const EU = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(pU);
        if (!EU) return null;
        const cU = {
          translate: pU,
          x: parseFloat(EU[1]) / 100 * this.innerWidth,
          y: parseFloat(EU[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(UU, cU), cU
      }
    }
    const PT = "Baf2ArrowText";

    function IT() {
      const UU = document.documentElement;
      return UU.classList.add(PT), () => {
        UU.classList.remove(PT)
      }
    }

    function ZT(UU, pU) {
      const aU = UU.rows.find((UU => UU.current));
      return zU(UU.tutorial) && null !== aU && void 0 !== aU && aU.item && HX(aU) && PU(aU.item).includes(pU) ? aU.item : null
    }
    const xT = new class {
      constructor(UU) {
        this.select = UU, this.picks = new Map
      }
      open(UU, pU, aU) {
        const EU = ZT(pU, UU);
        null !== EU && this.mM(UU, EU, aU)
      }
      follow(UU, pU) {
        if (HU())
          for (const [aU, {
              item: EU,
              had: cU
            }] of this.picks) {
            const XU = ZT(UU, aU);
            XU !== EU && (null !== XU && pU(EU) > cU ? this.mM(aU, XU, pU) : this.picks.delete(aU))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      mM(UU, pU, aU) {
        this.picks.set(UU, {
          item: pU,
          had: aU(pU)
        }), this.select(UU, pU)
      }
    }(oc.o);

    function zT(UU) {
      return pU => {
        let aU = 0;
        for (const EU of UU.getInventoryItems())(null === EU || void 0 === EU ? void 0 : EU.name) === pU && (aU += null === EU.amount ? 1 : Math.max(EU.amount, 0));
        return aU
      }
    }

    function BT(UU, pU, aU, EU) {
      var cU;
      UU.getClientOption(pU, "canCraft") && "inventory" !== (null === (cU = Bc.d.topDialog()) || void 0 === cU ? void 0 : cU.menu) && (xT.open(aU, EU.get(), zT(UU)), Bc.d.toggleDialog("inventory", aU))
    }

    function uT(UU, pU, aU, EU, cU) {
      "Workbench" === EU.split("|")[0] && UU.getClientOption(aU, "canCraft") && (xT.open("Workbench", cU.get(), zT(UU)), pU.send("baf2WorkbenchOpened", null))
    }
    let YT = null,
      NT = !1;

    function LT(UU) {
      const pU = (0, iX.e)();
      UU === YT && pU === NT || (YT = UU, NT = pU, (0, oc.q)(Ad(UU, pU)))
    }

    function GT() {
      const UU = document.documentElement,
        pU = (0, lK.e)(".InvenBodyRight", [], (() => {
          const pU = document.querySelector(".InvenBodyRight");
          pU && UU.style.setProperty("--baf2-backpack-width", `${pU.offsetWidth}px`)
        }));
      return () => {
        pU(), UU.style.removeProperty("--baf2-backpack-width")
      }
    }

    function ST(UU) {
      const pU = zT(UU),
        aU = kc.n.subscribe(mc, (UU => {
          xT.follow(UU, pU)
        }));
      return () => {
        kc.n.unsubscribe(aU), xT.clear()
      }
    }

    function iT(UU, pU, aU) {
      var EU, cU;
      const XU = UU.getTargetedBlock();
      if (!XU || !uC(aU, null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name, XU.normal)) return !1;
      const [dU, HU, sU] = XU.vF, hU = UU.getBlockId(dU, HU, sU);
      return 0 === hU || !0 === (null === (cU = ZU.l[hU]) || void 0 === cU ? void 0 : cU.canBePlacedOver)
    }
    var jT = aU(14390);

    function eT(UU, pU, aU, EU, cU, XU, dU) {
      const HU = vT(XU, dU, UU.isPlayerCrouching(pU));
      if (null === HU) return;
      if (UU.jA(aU, EU, cU, HU), !UU.getClientOption(pU, "canPickUpItems")) return;
      const sU = da[HU.split("|")[0]];
      var hU, DU, vU;
      void 0 !== sU && (hU = UU.getInventoryItems(), DU = sU, vU = KV.f.maxItemStackSize, UU.getInventoryFreeSlotCount(pU) > 0 || hU.some((UU => null !== UU && UU.name === DU && null !== UU.amount && UU.amount < vU))) && UU.playSound(pU, (0, jT.e)("pickUp"), .5, 1)
    }
    const QT = new Set(Va.e);
    class tT {
      constructor(UU) {
        this.toasts = UU, this.lastAt = -1 / 0
      }
      onAltAction(UU, pU, aU) {
        const EU = UU.getTargetedBlock();
        if (!EU || uE(aU) && !QT.has(aU.split("|")[0])) return;
        const cU = UU.rY(pU);
        if (!cU || !QT.has(cU.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const XU = cU.typeObj.id,
          [dU, HU, sU] = EU.vF,
          hU = UU.getBlockId(dU, HU, sU),
          DU = ZU.l[hU];
        (0 === hU || null !== DU && void 0 !== DU && DU.YA || null !== DU && void 0 !== DU && DU.canBePlacedOver) && UU.isSolidToPlayerBlockId(XU) && UU.canModifyBlockAt(dU, HU, sU) && UU.IUU(dU, HU, sU, XU) && !UU.IUU(dU, HU, sU, XU, pU) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, yU.ld)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, yU.y.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class JT {
      constructor(UU) {
        this.show = UU, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(UU, pU, aU) {
        var EU;
        if (!pU) return this.started = null, void this.gatedThisHold.clear();
        if (!UU) return void(this.started = null);
        const cU = `${UU.x},${UU.y},${UU.z},${UU.held}`;
        if (cU === this.started) return;
        this.started = cU;
        const XU = JE(UU.y) ? (dU = UU.block, HU = UU.held, sU = UU.level, kE(Kr, dU, HU, sU)) : null;
        var dU, HU, sU;
        if (null === XU || this.gatedThisHold.has(cU)) return;
        this.gatedThisHold.add(cU);
        const hU = UU.block.split("|")[0];
        aU - (null !== (EU = this.hintedAt.get(hU)) && void 0 !== EU ? EU : -1 / 0) < 5e3 || (this.hintedAt.set(hU, aU), this.show({
          baf2ToastText: br(XU, UU.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var yT = aU(43);

    function kT(UU, pU) {
      const aU = [...UU.baf2CoreBankPaused];
      for (const [cU] of UU.baf2CoreBanked) aU.push(cU);
      for (const dU of cU) {
        for (const {
            item: UU
          }
          of dU.cost) aU.push(UU);
        for (const UU of dU.newDeposits) aU.push(UU.block);
        for (const UU of dU.unlocks) aU.push(UU, IU(UU));
        dU.reward && aU.push(dU.reward);
        for (const {
            item: UU
          }
          of null !== (EU = null === (XU = dU.charge) || void 0 === XU ? void 0 : XU.items) && void 0 !== EU ? EU : []) {
          var EU, XU;
          aU.push(UU)
        }
      }
      return {
        message: UU,
        itemNames: pU([...new Set(aU)])
      }
    }
    const oT = "baf2MultiblockGuide";

    function gT(UU, pU) {
      var aU, EU, cU, XU, dU;
      const HU = [];
      for (const [, , DU, , , , , , vU, AU] of UU.baf2QuestSteps) null !== DU && HU.push(DU), HU.push(...null !== vU && void 0 !== vU ? vU : [], ...null !== AU && void 0 !== AU ? AU : []);
      UU.baf2QuestReward && HU.push(UU.baf2QuestReward);
      const sU = null === (aU = UU.baf2QuestSide) || void 0 === aU ? void 0 : aU[2][2];
      sU && HU.push(sU), HU.push(...null !== (EU = null === (cU = UU.baf2QuestSide) || void 0 === cU ? void 0 : cU[2][8]) && void 0 !== EU ? EU : [], ...null !== (XU = null === (dU = UU.baf2QuestSide) || void 0 === dU ? void 0 : dU[2][9]) && void 0 !== XU ? XU : []);
      for (const [DU] of null !== (hU = UU.baf2QuestAlso) && void 0 !== hU ? hU : []) {
        var hU;
        HU.push(DU)
      }
      return pU(HU)
    }
    const mT = new Map;

    function wT(UU, pU, aU) {
      const EU = {};
      for (const cU of aU) {
        let aU = mT.get(cU);
        void 0 === aU && (aU = UU.getItemStat(pU, cU, "displayName"), mT.set(cU, aU)), EU[cU] = aU
      }
      return EU
    }

    function OT(UU, pU) {
      var aU, EU;
      const cU = UU.getMiningBlock();
      if (!cU) return null;
      const XU = (0, ZU.i)(UU.getBlockId(cU[0], cU[1], cU[2])),
        dU = null !== (aU = null === (EU = UU.rY(pU)) || void 0 === EU ? void 0 : EU.name) && void 0 !== aU ? aU : null,
        HU = UU.getItemStat(pU, XU.split("|")[0], "harvestLevel");
      return {
        block: XU,
        x: cU[0],
        y: cU[1],
        z: cU[2],
        held: dU,
        level: HU
      }
    }
    const Uf = function(UU, pU, aU, cU) {
      let {
        localPlayerId: XU
      } = cU;
      const dU = new eH,
        HU = new tM,
        hU = new OM,
        DU = new mM(hU),
        vU = (UU, pU) => {
          pU ? DU.observe(UU) : DU.unobserve(UU)
        },
        AU = new gM,
        nU = new pK(vU),
        MU = UU => nU.covers(UU),
        KU = new WK;
      let VU;
      const bU = new EH(((UU, pU) => {
          VU.sendMessageToServer(UU, pU)
        })),
        CU = () => {
          bU.send("baf2QuestBookRequest", null)
        },
        rU = UU => {
          bU.send(YU, UU)
        },
        TU = UU => wT(VU, XU, UU),
        WU = new UX(CU),
        qU = new jK((() => xc.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        lU = new iv(bU, WU, qU),
        RU = new oK,
        PU = new tT(qU),
        IU = new JT((UU => {
          qU.show(UU, UU.baf2ToastMs)
        })),
        ZU = new XV(vU),
        xU = new QC(ZU),
        zU = new kd,
        BU = new nr,
        uU = new lH,
        LU = new MV({
          read: () => !1 !== yT.g.getItem(oT),
          write: UU => {
            yT.g.setItem(oT, UU)
          }
        }),
        GU = new eV(LU),
        SU = new kV(LU),
        iU = new bb(LU, (UU => LV(VU, UU)), rU),
        jU = new Cb(LU, rU),
        eU = new Kb,
        QU = (UU, pU) => {
          let [aU, EU, cU] = UU;
          eU.answered(pU) || qU.show({
            baf2ToastText: [(0, yU.ld)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: aU,
                h: EU,
                d: cU
              }
            }, yU.y.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      iU.onSizeNotTaken(QU), jU.onSizeNotTaken(QU);
      const tU = new Wb,
        JU = new EC(LU),
        oU = new dC,
        gU = new CC(oU),
        mU = new xC,
        wU = new tC,
        OU = new ar(wU),
        Up = new Ar(wU),
        pp = wU.lookSource(),
        ap = new Zr({
          handles: UU => pp.handles(UU) || UU === kU,
          line: (UU, pU) => UU === kU ? xr(VU, ZU, pU) : pp.line(UU, pU),
          version: () => pp.version() + ZU.version()
        }, (UU => mV(LU.all(), UU, (UU => NV(VU, UU)))), (() => WU.get().tier)),
        Ep = new jb,
        cp = new pT,
        Xp = new sT,
        dp = sT.blade(),
        sp = new rT,
        hp = new wK,
        Dp = new FT,
        vp = new MT,
        Mp = new nT;
      let Kp = -1 / 0,
        Vp = -1 / 0,
        bp = -1 / 0;
      const rp = () => {
          bU.send(Hp, {
            baf2IslandsAction: "close"
          }), bp = Date.now()
        },
        Tp = [];

      function fp(UU) {
        var pU, aU, EU, cU, XU, dU, sU;
        "core" === (null === (pU = HU.get()) || void 0 === pU ? void 0 : pU.kind) && "core" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(fU, {
          baf2CoreAction: "close"
        }), "power" === (null === (aU = HU.get()) || void 0 === aU ? void 0 : aU.kind) && "power" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send("baf2PowerClose", null), "water" === (null === (EU = HU.get()) || void 0 === EU ? void 0 : EU.kind) && "water" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(Ap.D, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (cU = HU.get()) || void 0 === cU ? void 0 : cU.kind) && "terminal" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && bU.send(np, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (XU = HU.get()) || void 0 === XU ? void 0 : XU.kind) && "islands" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && rp();
        const hU = wU.getStatus();
        "collider" === (null === (dU = HU.get()) || void 0 === dU ? void 0 : dU.kind) && "collider" !== (null === UU || void 0 === UU ? void 0 : UU.kind) && hU && bU.send(Cp, {
          baf2ColAt: hU.baf2ColAt,
          baf2ColAction: "close"
        });
        const DU = UU => "reactor" === UU || "battery" === UU;
        if (DU(null === (sU = HU.get()) || void 0 === sU ? void 0 : sU.kind) && !DU(null === UU || void 0 === UU ? void 0 : UU.kind)) {
          var vU, AU, nU;
          const UU = "reactor" === (null === (vU = HU.get()) || void 0 === vU ? void 0 : vU.kind) ? null === (AU = iU.get()) || void 0 === AU ? void 0 : AU.status.baf2RxAt : null === (nU = jU.get()) || void 0 === nU ? void 0 : nU.status.baf2BatAt;
          UU && rU(NU(UU, "close"))
        }
        "quests" === (null === UU || void 0 === UU ? void 0 : UU.kind) && CU(), HU.set(UU), null === UU && RU.release()
      }

      function Wp() {
        (0, Zc.n)(), fp(null)
      }
      let qp = new Set,
        lp = !1;
      const Fp = {
        onCreate: UU => {
          VU = UU, VU.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const pU of Rp) {
            const UU = zp[pU].inputSlots ? ds(dU) : Es(pU, dU, zU, bU);
            Tp.push((0, Pc.e)(pU, UU))
          }
          Tp.push((0, Zc.R)((0, EU.createElement)(EU.Fragment, null, (0, EU.createElement)(XK, {
            controller: nU
          }), (0, EU.createElement)(sV, {
            store: ZU
          }), (0, EU.createElement)(er, {
            store: ap
          }), (0, EU.createElement)(SK, {
            store: WU
          }), (0, EU.createElement)(JK, {
            store: qU
          }), (0, EU.createElement)(gK, {
            store: RU
          }), (0, EU.createElement)(UV, {
            store: hp
          }), (0, EU.createElement)(fb, {
            store: tU
          }), (0, EU.createElement)(sC, {
            store: oU
          })), {
            content: (0, EU.createElement)(JM, {
              requests: bU,
              store: HU,
              power: zU,
              water: uU,
              reactor: iU,
              battery: jU,
              collider: wU,
              terminal: BU,
              quests: WU,
              tutorial: lU,
              close: Zc.p,
              leave: () => {
                RU.dropHeld(), (0, Zc.n)()
              },
              askIslands: () => {
                bp = -1 / 0, Kp = Date.now(), bU.send(Hp, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Zc.n)(), Bc.d.openPage(Aa.t.SOCIAL)
              },
              showCore: UU => {
                fp({
                  kind: "core",
                  core: UU
                }), bU.send(fU, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              fp(null)
            }
          })), Tp.push((0, Ic.s)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              fp({
                kind: "quests"
              }), (0, Zc.D)()
            }
          })), Tp.push(jv(lU, WU)), lp = !1, Tp.push((0, iX.l)((() => {
            null !== YT && LT(YT)
          }))), Tp.push(((0, oc.v)(Dd(Object.keys(FU), cd)), () => {
            (0, oc.v)([])
          })), Tp.push(rX()), Tp.push(ST(VU)), Tp.push(GT()), Tp.push(IT()), Tp.push((() => {
            DU.dispose(), hU.dispose()
          })), KU.start(VU), Tp.push((() => {
            KU.dispose(), sp.dispose(), xU.dispose()
          }))
        },
        onClose: () => {
          (0, oc.s)([]), bX = null, VX = new Set, YT = null, (0, oc.q)(new Map), mT.clear();
          for (const UU of Tp) UU();
          WU.dispose(), ap.dispose(), qU.dispose(), RU.dispose(), Ep.dispose(), cp.dispose(VU), GU.dispose(VU), SU.dispose(VU), JU.dispose(VU), gU.dispose(VU), oU.dispose(), mU.dispose(), LU.dispose(), iU.dispose(), jU.dispose(), tU.dispose(), Xp.dispose(), dp.dispose(), hp.dispose(), OU.dispose(VU), Up.dispose(VU), wU.dispose(), Dp.dispose()
        },
        onAfterRender: (UU, pU) => {
          var aU, EU, cU;
          try {
            KU.onAfterRender(pU)
          } catch (hU) {
            console.error("Error drawing BAF2 belt items", hU)
          }
          try {
            sp.onAfterRender(VU, XU)
          } catch (hU) {
            console.error("Error drawing BAF2 jet flames", hU)
          }
          lp || (lp = !0, bU.send("baf2ClientReady", null));
          const dU = VU.getPositionView(XU);
          nU.onAfterRender(pU, dU, AU), ZU.onAfterRender(pU, dU, AU, MU), DU.run(AU), Ep.onAfterRender(VU, dU), cp.onAfterRender(VU, dU), xU.onAfterRender(VU, dU), GU.onAfterRender(VU, dU), SU.onAfterRender(VU, XU, dU), JU.onAfterRender(VU, XU, dU), gU.onAfterRender(VU, XU), mU.onAfterRender(VU, dU), WU.onPlayerY(dU[1]), OU.onAfterRender(VU), Up.onAfterRender(VU, XU, dU);
          const sU = VU.getTargetedBlock();
          ap.onAfterRender(VU, XU, null !== (aU = null === sU || void 0 === sU ? void 0 : sU.fN) && void 0 !== aU ? aU : 0, null !== (EU = null === sU || void 0 === sU ? void 0 : sU.position) && void 0 !== EU ? EU : null), Dp.onAfterRender(VU, pU), IU.onMining(OT(VU, XU), VU.isMining(), performance.now()), "dropMap" === (null === (cU = HU.get()) || void 0 === cU ? void 0 : cU.kind) && JE(dU[1]) && Wp()
        },
        onPlayerChangeBlock: (UU, pU, aU, EU, cU, dU) => {
          UU === XU && eT(VU, UU, pU, aU, EU, cU, dU)
        },
        onPlayerAltAction: (UU, pU, aU, EU, cU) => {
          var dU, HU;
          if (!VU.getClientOption(XU, "canPickUpItems")) return;
          const sU = null !== (dU = null === (HU = VU.rY(XU)) || void 0 === HU ? void 0 : HU.name) && void 0 !== dU ? dU : null,
            hU = AT(cU, sU);
          if (null !== hU) return void(vp.tap(hU, performance.now()) && BT(VU, XU, hU, WU));
          if (!wE(sU)) return;
          const DU = Mp.isNewPress(performance.now()),
            vU = KT(cU, sU, VU.isPlayerCrouching(XU));
          null !== vU && DU && VU.jA(pU, aU, EU, vU)
        },
        onPlayerAttemptAltAction: (UU, pU, aU, EU, cU) => {
          if (uT(VU, bU, XU, cU, WU), iT(VU, XU, cU)) return "preventAction";
          PU.onAltAction(VU, XU, cU)
        },
        onReceivedMessageFromServer: (UU, pU) => {
          if ("baf2MachineStatus" === UU) {
            var aU, EU, cU, hU, DU, vU, AU, MU, CU, rU, fU, lU, FU, PU, IU, xU;
            const UU = pU,
              XU = UU.baf2MachineTaught;
            dU.set(UU.baf2MachinePos, {
              status: UU.baf2MachineStatus,
              power: null !== (aU = UU.baf2MachinePower) && void 0 !== aU ? aU : null,
              opLeftMs: null !== (EU = UU.baf2MachineOpLeftMs) && void 0 !== EU ? EU : null,
              dug: UU.baf2MachineYield ? {
                item: UU.baf2MachineYield,
                name: TU([UU.baf2MachineYield])[UU.baf2MachineYield]
              } : null,
              powerCap: null !== (cU = UU.baf2MachinePowerCap) && void 0 !== cU ? cU : null,
              powerRates: null !== (hU = UU.baf2MachinePowerRates) && void 0 !== hU ? hU : null,
              coupled: !0 === UU.baf2MachineCoupled,
              couplerLevel: null !== (DU = UU.baf2MachineCoupler) && void 0 !== DU ? DU : 1,
              taught: XU,
              taughtName: XU ? TU([XU])[XU] : null,
              tier: null !== (vU = UU.baf2MachineTier) && void 0 !== vU ? vU : null,
              input: null !== (AU = UU.baf2MachineInput) && void 0 !== AU ? AU : null,
              inertCoupler: null !== (MU = UU.baf2MachineInertCoupler) && void 0 !== MU ? MU : null,
              inputShort: null !== (CU = UU.baf2MachineInputShort) && void 0 !== CU ? CU : null,
              field: null !== (rU = UU.baf2MachineField) && void 0 !== rU ? rU : null,
              noSeeds: !0 === UU.baf2MachineNoSeeds,
              fuelFed: !0 === UU.baf2MachineFuelFed,
              fuelFeeds: !0 === UU.baf2MachineFuelFeeds,
              coreFull: !0 === UU.baf2MachineCoreFull,
              waterUnpowered: !0 === UU.baf2MachineWaterUnpowered,
              powerShort: !0 === UU.baf2MachinePowerShort,
              powerWait: !0 === UU.baf2MachinePowerWait,
              reactorPowered: !0 === UU.baf2MachineReactorPowered,
              fuelLeftMs: null !== (fU = UU.baf2MachineFuelLeftMs) && void 0 !== fU ? fU : null,
              burning: null !== (lU = UU.baf2MachineBurning) && void 0 !== lU ? lU : null,
              fuelKeep: null !== (FU = UU.baf2MachineFuelKeep) && void 0 !== FU ? FU : null,
              water: null !== (PU = UU.baf2MachineWater) && void 0 !== PU ? PU : null,
              farm: null !== (IU = UU.baf2MachineFarm) && void 0 !== IU ? IU : null,
              cryo: null !== (xU = UU.baf2MachineCryo) && void 0 !== xU ? xU : null
            })
          } else if ("baf2StationOpen" === UU) {
            const UU = pU.baf2Station;
            vp.consumeServerOpen(UU, performance.now()) || BT(VU, XU, UU, WU)
          } else if ("baf2Power" === UU) {
            const UU = pU;
            zU.set(UU), UU.baf2PowerOpen && (fp({
              kind: "power"
            }), (0, Zc.D)())
          } else if (UU === Ap.C) {
            const UU = pU;
            uU.set(UU), UU.baf2WaterOpen && (fp({
              kind: "water"
            }), (0, Zc.D)())
          } else if ("baf2RxPlans" === UU) {
            var YU, NU, GU;
            const UU = pU;
            LU.NA(UU);
            const aU = new Set(UU.baf2RxPlanList.map((UU => {
              let [pU, aU, EU] = UU;
              return `${pU},${aU},${EU}`
            })));
            tU.retain(aU);
            const EU = null === (YU = HU.get()) || void 0 === YU ? void 0 : YU.kind,
              cU = "reactor" === EU ? null === (NU = iU.get()) || void 0 === NU ? void 0 : NU.status.baf2RxAt : "battery" === EU ? null === (GU = jU.get()) || void 0 === GU ? void 0 : GU.status.baf2BatAt : void 0;
            cU && qp.has(cU.join(",")) && !aU.has(cU.join(",")) && Wp(), qp = aU
          } else if ("baf2RxStatus" === UU) {
            const UU = pU;
            iU.set(UU), UU.baf2RxOpen && (fp({
              kind: "reactor"
            }), (0, Zc.D)())
          } else if ("baf2BatStatus" === UU) {
            const UU = pU;
            jU.set(UU), UU.baf2BatOpen && (fp({
              kind: "battery"
            }), (0, Zc.D)())
          } else if ("baf2RxAlarm" === UU) tU.NA(pU);
          else if ("baf2Bomb" === UU) oU.NA(pU, VU.getPositionView(XU));
          else if ("baf2Fallout" === UU) mU.NA(pU);
          else if ("baf2ColBeams" === UU) wU.onBeams(pU);
          else if ("baf2ColStatus" === UU) {
            const UU = pU;
            var SU, QU;
            if (wU.onStatus(UU), UU.baf2ColOpen) wU.onOpen(null !== (SU = null === (QU = VU.rY(XU)) || void 0 === QU ? void 0 : QU.name) && void 0 !== SU ? SU : null), fp({
              kind: "collider"
            }), (0, Zc.D)()
          } else if ("baf2Terminal" === UU) {
            const UU = pU;
            var JU;
            if (BU.apply(UU)) UU.baf2TermReset && (fp({
              kind: "terminal"
            }), (0, Zc.D)());
            else "terminal" === (null === (JU = HU.get()) || void 0 === JU ? void 0 : JU.kind) && (HU.set(null), (0, Zc.n)())
          } else if ("baf2Core" === UU) {
            var yU;
            const UU = pU;
            if (sU(!0 === UU.baf2CoreNuclear), yM(HU.get(), UU)) return void(0, Zc.n)();
            if (UU.baf2CoreRefresh && "core" !== (null === (yU = HU.get()) || void 0 === yU ? void 0 : yU.kind)) return;
            fp({
              kind: "core",
              core: kT(UU, TU)
            }), UU.baf2CoreRefresh || (0, Zc.D)()
          } else if ("baf2WrenchUndo" === UU) {
            const {
              baf2WrenchPos: UU,
              baf2WrenchBlock: aU
            } = pU;
            VU.jA(UU[0], UU[1], UU[2], aU)
          } else if ("baf2Toast" === UU) {
            const UU = pU;
            eU.heard(performance.now(), UU.baf2ToastMs), qU.show(UU)
          } else if ("baf2Area" === UU) RU.arrive(pU, null !== HU.get());
          else if ("baf2Quest" === UU) {
            const UU = pU;
            sU(!0 === UU.baf2QuestNuclear), WU.set(UU, gT(UU, TU)), LT(UU.baf2QuestTier)
          } else if ("baf2Route" === UU) TT(VU, pU);
          else if ("baf2QuestBook" === UU) WU.setBook(pU);
          else if ("baf2Stalls" === UU) nU.set(pU.baf2StallCells);
          else if (UU === Va.k) KU.onMoves(pU);
          else if (UU === Va.g) KU.onLines(pU);
          else if ("baf2Labels" === UU) ZU.NA(pU);
          else if ("baf2DropMap" === UU) fp({
            kind: "dropMap",
            dropMap: pU
          }), (0, Zc.D)();
          else if ("baf2Islands" === UU) {
            var kU, gU;
            const UU = pU;
            if (bU.syncIslandEdits(UU.baf2IslandsAnswered), !UU.baf2IslandsOpen && "islands" !== (null === (kU = HU.get()) || void 0 === kU ? void 0 : kU.kind)) return;
            if (UU.baf2IslandsOpen) {
              var OU, Up;
              const pU = Bc.d.stack(),
                aU = "other" !== (Cp = {
                  askedAtMs: Kp,
                  reaskedAtMs: Vp,
                  nowMs: Date.now(),
                  panel: null !== (OU = null === (Up = HU.get()) || void 0 === Up ? void 0 : Up.kind) && void 0 !== OU ? OU : null,
                  inGameMenu: (0, uc.y)(pU),
                  everythingMenu: (0, uc.m)(pU, Aa.t.SHOP) ? "shop" : (0, uc.h)(pU) ? "other" : null,
                  focusInvite: void 0 !== UU.baf2IslandsFocusInvite
                }).everythingMenu && (!!Cp.focusInvite || "islands" === Cp.panel && "clientGame" === Cp.inGameMenu || !(Cp.nowMs - Cp.reaskedAtMs < gc.c) && (Cp.nowMs - Cp.askedAtMs < gc.c ? "core" === Cp.panel && "clientGame" === Cp.inGameMenu && null === Cp.everythingMenu : "shop" === Cp.everythingMenu || null === Cp.inGameMenu));
              if (Kp = -1 / 0, Vp = -1 / 0, !aU) return void rp()
            }
            const aU = (cp = UU.baf2IslandsOpen, Dp = "islands" === (null === (gU = HU.get()) || void 0 === gU ? void 0 : gU.kind), np = bp, Mp = Date.now(), cp && !Dp && Mp - np < gc.c);
            var pp;
            if (fp({
                kind: "islands",
                islands: UU,
                arrivedAtMs: Date.now(),
                backToCore: YD(HU.get())
              }), aU && (bp = -1 / 0, Vp = Date.now(), bU.send(Hp, {
                baf2IslandsAction: "open"
              })), UU.baf2IslandsOpen) "clientGame" !== (null === (pp = Bc.d.topDialog()) || void 0 === pp ? void 0 : pp.menu) && (0, zc.l)(), (0, Zc.D)()
          } else if ("baf2CoopTransfer" === UU) {
            var ap;
            const UU = pU;
            UU.baf2TransferOn ? (fp({
              kind: "transfer",
              transfer: UU,
              arrivedAtMs: Date.now()
            }), (0, Zc.D)()) : "transfer" === (null === (ap = HU.get()) || void 0 === ap ? void 0 : ap.kind) && (0, Zc.n)()
          } else if ("baf2IslandLeft" === UU) {
            var Ep;
            RU.dropHeld(), null !== HU.get() && Wp(), "inventory" === (null === (Ep = Bc.d.topDialog()) || void 0 === Ep ? void 0 : Ep.menu) && (0, zc.l)()
          } else "baf2Arc" === UU ? Xp.NA(VU, pU) : "baf2Blade" === UU ? dp.onBlade(VU, pU) : "baf2JetFlame" === UU ? sp.NA(VU, pU) : "baf2GearPower" === UU && hp.NA(pU);
          var cp, Dp, np, Mp, Cp
        }
      };
      return Fp
    }
  },
  66800: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      h: () => HU
    });
    var EU = aU(153),
      cU = aU(40373),
      XU = aU(7096);

    function dU(UU) {
      const pU = (0, XU.e)(UU);
      return (0, EU.Nb)(UU, void 0 === pU ? void 0 : (0, cU.displayNameOf)(pU))
    }

    function HU(UU, pU) {
      return UU(dU(pU))
    }
  },
  66826: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU
    });
    var EU = aU(4855);

    function cU(UU, pU, aU) {
      const cU = new Set,
        dU = new ResizeObserver(aU),
        HU = () => {
          const pU = new Set(document.querySelectorAll(UU));
          let EU = !1;
          for (const UU of cU) pU.has(UU) || (dU.unobserve(UU), cU.delete(UU), EU = !0);
          for (const UU of pU) cU.has(UU) || (dU.observe(UU), sU.observe(UU, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), cU.add(UU));
          EU && aU()
        },
        sU = new MutationObserver((pU => {
          pU.some((UU => "attributes" === UU.type)) && aU(), pU.some((pU => XU(pU, UU, cU))) && HU()
        }));
      sU.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const EU of pU) dU.observe(EU);
      const hU = (0, EU.k)(aU);
      return HU(), aU(), () => {
        dU.disconnect(), sU.disconnect(), hU()
      }
    }

    function XU(UU, pU, aU) {
      if ("childList" !== UU.type) return !1;
      for (const EU of UU.addedNodes)
        if (EU instanceof Element && (EU.matches(pU) || EU.querySelector(pU))) return !0;
      for (const EU of UU.removedNodes)
        if (EU instanceof Element)
          for (const UU of aU)
            if (EU.contains(UU)) return !0;
      return !1
    }
  },
  66804: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => XU,
      i: () => HU,
      l: () => dU
    });
    var EU = aU(1207);
    const cU = "(max-height: 420px), (max-width: 650px)";

    function XU() {
      return (0, EU.e)(cU)
    }

    function dU(UU) {
      return (0, EU.i)(cU, UU)
    }

    function HU() {
      return (0, EU.h)(cU)
    }
  },
  66832: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => MU
    });
    var EU = aU(951),
      cU = aU(55253);
    const XU = 1.2,
      dU = {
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
        Fh: .5,
        qpU: !1
      },
      HU = {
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
        Fh: .5,
        qpU: !1
      },
      sU = {
        physicsBodyDimensions: {
          width: EU.f.eM,
          height: EU.f.QM
        },
        hitBoxDimensions: {
          width: EU.f.eM + .4,
          height: EU.f.QM + .6
        },
        eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
        rideHeight: EU.f.QM - .3,
        Fh: .5,
        qpU: !1
      },
      hU = {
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
        Fh: .5,
        qpU: !1
      },
      DU = {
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
        Fh: .5,
        qpU: !1
      },
      vU = {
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
        Fh: .5,
        qpU: !1
      },
      AU = {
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
        Fh: .5,
        qpU: !1
      },
      nU = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: cU.e.Fh,
          qpU: !0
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        Camel: {
          modelScale: XU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Cave Golem": dU,
        "Draugr Zombie": {
          ...sU,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": sU,
        "Frost Golem": dU,
        "Frost Zombie": {
          ...sU,
          defaultPose: "zombie"
        },
        "Frost Skeleton": sU,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Fh: .5,
          qpU: !1
        },
        Wolf: hU,
        Bear: DU,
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
          Fh: .5,
          qpU: !1
        },
        Stag: vU,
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
          Fh: .5,
          qpU: !1
        },
        Gorilla: AU,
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
          Fh: .5,
          qpU: !1
        },
        "Draugr Huntress": sU,
        "Magma Golem": dU,
        "Spirit Golem": dU,
        "Spirit Wolf": hU,
        "Spirit Bear": DU,
        "Spirit Stag": vU,
        "Spirit Gorilla": AU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: EU.f.eM,
            height: EU.f.QM
          },
          hitBoxDimensions: {
            width: EU.f.eM + .4,
            height: EU.f.QM + .6
          },
          eyeHeight: EU.f.QM * EU.f.playerEyeToHeightRatio,
          rideHeight: EU.f.QM - .1,
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        Zombie: {
          ...sU,
          defaultPose: "zombie"
        },
        Skeleton: sU,
        Mummy: {
          ...sU,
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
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
          Fh: .5,
          qpU: !1
        },
        "Iron Guardian": HU,
        "Gold Guardian": HU,
        "Diamond Guardian": HU,
        "Moonstone Guardian": HU,
        "Iron Goofy Golem": HU,
        "Gold Goofy Golem": HU,
        "Diamond Goofy Golem": HU,
        "Moonstone Goofy Golem": HU,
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
          Fh: .5,
          qpU: !1
        }
      };

    function MU(UU) {
      return nU[UU]
    }
  },
  10776: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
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
for (const UU in modules) Object.freeze(modules[UU]);