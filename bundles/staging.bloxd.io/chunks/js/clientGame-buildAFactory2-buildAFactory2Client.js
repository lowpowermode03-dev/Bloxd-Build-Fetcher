export const id = 12;
export const ids = [12];
export const modules = {
  39290: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF,
      e: () => UF
    });
    const EF = new Map;

    function VF(FF) {
      var LF;
      return null === FF ? null : null !== (LF = EF.get(FF)) && void 0 !== LF ? LF : null
    }

    function UF(FF, LF) {
      return EF.set(FF, LF), () => {
        EF.get(FF) === LF && EF.delete(FF)
      }
    }
  },
  65478: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF
    });
    var EF = yF(45386);
    const VF = [0, 0, 0];
    class UF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF;
        this.pool = FF, this.origin = LF, this.count = 0, this.free = []
      }
      take() {
        var FF;
        const LF = null !== (FF = this.free.pop()) && void 0 !== FF ? FF : this.count++;
        return LF >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, LF + 1)), this.hide(LF), LF
      }
      release(FF) {
        this.hide(FF), this.free.push(FF)
      }
      write(FF, LF, yF, VF) {
        const {
          records: UF
        } = this.pool, {
          origin: ZF
        } = this, pF = FF * EF.e;
        UF[pF] = LF - ZF[0], UF[pF + 1] = yF - ZF[1], UF[pF + 2] = VF - ZF[2], UF[pF + EF.g] = 0, this.pool.markDirty(FF)
      }
      hide(FF) {
        this.pool.records[FF * EF.e + EF.g] = 1, this.pool.markDirty(FF)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class ZF {
      constructor(FF, LF, yF) {
        this.api = FF, this.model = LF, this.initialCapacity = yF, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(FF) {
        let LF = this.kinds.get(FF);
        if (void 0 === LF) {
          const yF = this.api.createInstancePool({
            ...this.model,
            item: FF
          }, this.initialCapacity);
          null === yF || void 0 === yF || yF.setOrigin(this.origin[0], this.origin[1], this.origin[2]), LF = yF && new UF(yF, this.origin), this.kinds.set(FF, LF)
        }
        return LF
      }
      follow(FF) {
        const {
          origin: LF
        } = this;
        if (Math.abs(FF[0] - LF[0]) <= 512 && Math.abs(FF[1] - LF[1]) <= 512 && Math.abs(FF[2] - LF[2]) <= 512) return !1;
        LF[0] = Math.floor(FF[0]), LF[1] = Math.floor(FF[1]), LF[2] = Math.floor(FF[2]);
        for (const yF of this.kinds.values()) null === yF || void 0 === yF || yF.pool.setOrigin(LF[0], LF[1], LF[2]);
        return !0
      }
      commit() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.commit()
      }
      dispose() {
        for (const FF of this.kinds.values()) null === FF || void 0 === FF || FF.dispose();
        this.kinds.clear()
      }
    }
  },
  65445: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      default: () => sb
    });
    var EF = yF(70);
    const VF = [{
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
      UF = 10;
    let ZF = !0;

    function pF() {
      return ZF
    }

    function uF(FF) {
      ZF = FF
    }
    const HF = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function NF() {
      return ZF ? VF.length : UF
    }

    function rF(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = VF[FF - 1]) || void 0 === yF ? void 0 : yF.reactorTier) && void 0 !== LF ? LF : 0
    }

    function AF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rF(FF) > 0;
      return yF && !ZF ? "hidden" : FF <= LF ? "open" : yF ? LF < 5 ? "hidden" : LF < UF ? "teaser" : "locked" : "locked"
    }

    function CF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: EF,
        n: VF
      } = eF(FF);
      return {
        key: LF[EF],
        params: {
          [EF]: yF ? String(VF) : VF
        }
      }
    }
    const JF = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function GF(FF, LF) {
      return rF(FF) > 0 && LF < UF
    }

    function eF(FF) {
      const LF = rF(FF);
      if (LF > 0) return {
        kind: "atomic",
        n: LF,
        short: `A${LF}`
      };
      const yF = function(FF) {
        return FF >= 6 && FF <= 10 ? FF - 6 + 1 : 0
      }(FF);
      return yF > 0 ? {
        kind: "stage",
        n: yF,
        short: `S${yF}`
      } : {
        kind: "tier",
        n: FF,
        short: String(FF)
      }
    }

    function bF(FF) {
      return VF[Math.max(1, Math.min(FF, VF.length)) - 1]
    }

    function vF(FF, LF) {
      return FF < LF ? function(FF) {
        var LF;
        return null !== (LF = VF[FF]) && void 0 !== LF ? LF : null
      }(FF) : null
    }
    const QF = "baf2CoreRequest";

    function MF(FF) {
      var LF;
      return null !== (LF = FF.baf2CoreOpen) && void 0 !== LF ? LF : UF
    }
    const wF = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function aF(FF) {
      return wF.includes(FF)
    }
    const RF = (FF, LF) => LF.map((LF => [LF, [FF]])),
      qF = Object.fromEntries([...RF("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...RF("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...RF("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...RF("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...RF("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...RF("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...RF("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...RF("Parts Bench", ["Focus Lens"]), ...RF("Machine Bench", ["Laser", "Collider"]), ...RF("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...RF("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...RF("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...RF("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...RF("Tool Bench", ["Mob Cage"]), ...RF("Tool Bench", ["Pocket Terminal"]), ...RF("Tool Bench", ["Comet Beacon"]), ...RF("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function gF(FF) {
      var LF;
      return null !== (LF = qF[FF]) && void 0 !== LF ? LF : ["Workbench"]
    }

    function fF(FF) {
      return gF(FF)[0]
    }
    VF.slice(1).map(((FF, LF) => `Core Tier ${LF+2}`));
    var tF = yF(9693);
    const XF = ["on", "hud", "off"];

    function kF(FF) {
      return "on" === FF
    }
    const PF = "baf2RxRequest";

    function nF(FF, LF) {
      for (var yF = arguments.length, EF = new Array(yF > 2 ? yF - 2 : 0), VF = 2; VF < yF; VF++) EF[VF - 2] = arguments[VF];
      return {
        baf2RxAt: [FF[0], FF[1], FF[2]],
        baf2RxVerb: LF,
        baf2RxArgs: EF
      }
    }
    const IF = 2,
      DF = 4,
      WF = 8,
      KF = 16,
      cF = 32,
      mF = 64,
      hF = 128,
      zF = 256,
      BF = 512;
    var oF = yF(439);
    const sF = "Mob Farm",
      SF = {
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
      lF = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      OF = {
        1: 20,
        2: 60,
        3: 120
      },
      jF = "Caged ",
      YF = " Spawner Block";

    function xF(FF) {
      return `lifeform:${(0,oF.od)(FF)}`
    }

    function TF(FF) {
      if (!FF) return null;
      if (FF.startsWith(jF)) {
        const LF = FF.slice(6);
        return lF.includes(LF) ? LF : null
      }
      if (FF.endsWith(YF)) {
        const LF = FF.slice(0, -14);
        return void 0 !== SF[LF] ? LF : null
      }
      return null
    }

    function iF(FF) {
      return !0 === FF.mobFarm
    }

    function dF(FF, LF) {
      return OF[SF[LF]] * FF.opMs / 1e3
    }
    const FL = new Map;
    const LL = "baf2IslandsRequest",
      yL = "baf2CoopRequest";

    function EL(FF) {
      const LF = VF.findIndex((LF => LF.unlocks.includes(FF)));
      return LF < 0 ? 1 : LF + 1
    }

    function VL(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    var UL = yF(65458);
    const ZL = "baf2TerminalRequest";

    function pL(FF, LF) {
      const yF = "number" === typeof FF ? FF : "one" === FF ? 1 : "stack" === FF ? 99 : LF;
      return Math.min(LF, yF)
    }
    const uL = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function HL(FF) {
      return [0, 1, 2, 3].map((LF => 0 !== (FF & 1 << LF)))
    }

    function NL(FF) {
      const LF = [];
      for (let yF = 8; yF + 2 < FF.length; yF += 3) LF.push([FF[yF], FF[yF + 1], FF[yF + 2]]);
      return {
        focus: [FF[0], FF[1], FF[2]],
        lasers: HL(FF[3]),
        open: HL(FF[4]),
        live: HL(FF[5]),
        on: 1 === FF[6],
        state: uL[FF[7]],
        blockers: LF
      }
    }
    const rL = "baf2ColRequest",
      AL = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      CL = [{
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
    const JL = "Biomass",
      GL = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function eL(FF) {
      return {
        input: JL,
        inputAmount: 1,
        output: FF,
        outputAmount: 1
      }
    }
    const bL = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      vL = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      QL = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      ML = function(FF, LF) {
        return {
          input: FF,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: LF,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      wL = function(FF, LF) {
        return {
          ...ML(FF, LF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      aL = vL.map((FF => wL(FF, "Biomass", 2))),
      RL = {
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
          recipes: [ML("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), ML("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), ML("Raw Gold", "Gold Grit", 2), ML("Messy Stone", "Sand"), ML("Gravel", "Sand"), ML("Raw Voltite", "Voltite Dust", 2), ML("Moonstone", "Moonstone Dust", 4), ML("Wheat Seeds", "Fertiliser"), ML("Raw Uranium", "Uranium Grit", 2), wL("Mossy Messy Stone", "Sand"), ...aL],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ML("Iron Grit", "Iron Bar"), ML("Copper Grit", "Copper Bar"), ML("Gold Grit", "Gold Bar"), ML("Raw Iron", "Iron Bar"), ML("Raw Copper", "Copper Bar"), ML("Raw Gold", "Gold Bar"), ML("Sand", "Glass"), ML("Messy Stone", "Stone"), ...oF.Bc.map((FF => ML(FF, "Charcoal", 1, 4))), ML("Wheat", "Bread", 1, 2), ...vL.map(((FF, LF) => wL(FF, QL[LF])))],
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
          recipes: [ML("Iron Bar", "Iron Plate"), ML("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ML("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [ML("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [ML("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), ML("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), ML("Raw Gold", "Gold Grit", 3), ML("Raw Voltite", "Voltite Dust", 3), ML("Messy Stone", "Sand", 2), ML("Gravel", "Sand", 2), ML("Moonstone", "Moonstone Dust", 6), ML("Raw Uranium", "Uranium Grit", 3), wL("Mossy Messy Stone", "Sand", 2), ...aL],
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
          table: AL
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ML("Coal", "Diamond", 1, 24), ML("Voltite Dust", "Moonstone", 1, 12)],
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
        ...UL.i
      },
      qL = {
        Crusher: [ML("Spent Pellet", "Glow Dust"), ML("Wheat Seeds", "Biomass"), ML("Wheat", "Biomass"), ML("Dead Bush", "Biomass"), ML("Dusk Moss", "Biomass"), ML("Rotten Flesh", "Biomass"), ML("Bone", "Biomass", 2)],
        "Shatter Mill": [ML("Spent Pellet", "Glow Dust"), ML("Wheat Seeds", "Biomass"), ML("Wheat", "Biomass"), ML("Dead Bush", "Biomass"), ML("Dusk Moss", "Biomass"), ML("Rotten Flesh", "Biomass"), ML("Bone", "Biomass", 2), ...oF.Bc.map((FF => ML(FF, "Biomass")))],
        Smelter: [ML("Biomass", "Fertiliser", 2)],
        Press: [ML("Coal", "Graphite", 1, 4)]
      },
      gL = "Power Coupler",
      fL = "Advanced Coupler",
      tL = "Nova Coupler",
      XL = [{
        item: gL,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: fL,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: tL,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const kL = new Map;

    function PL(FF) {
      var LF, yF;
      return null !== (LF = null !== (yF = FF.fuelSlot) && void 0 !== yF ? yF : FF.couplerSlot) && void 0 !== LF ? LF : null
    }

    function nL(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!FF.couplable) throw new Error(`${FF.kind} takes no Power Coupler`);
      let yF = kL.get(FF);
      yF || (yF = [], kL.set(FF, yF));
      let EF = yF[LF];
      if (!EF) {
        var VF;
        const {
          divisor: UF,
          powerPerS: ZF
        } = XL[LF - 1], pF = FF.opMs / UF, uF = void 0 !== FF.fluidMade || void 0 !== FF.cryoMade ? FF.powerPerOp : ZF * pF / 1e3;
        EF = {
          ...FF,
          fuelSlot: null,
          couplerSlot: null !== (VF = PL(FF)) && void 0 !== VF ? VF : void 0,
          opMs: pF,
          powerPerOp: uF,
          coupled: !0
        }, LF > 1 && (EF = {
          ...EF,
          couplerLevel: LF
        }), yF[LF] = EF
      }
      return EF
    }
    const IL = new Map;
    const DL = new Map;

    function WL(FF, LF) {
      if (null === LF || (yF = LF, !GL.includes(yF))) return FF;
      var yF;
      let EF = DL.get(LF);
      return EF || (EF = {
        ...FF,
        recipes: [eL(LF)]
      }, DL.set(LF, EF)), EF
    }

    function KL(FF) {
      return !0 === FF.synth
    }
    const cL = (FF, LF, yF, EF) => ({
        output: FF,
        outputAmount: LF,
        tier: yF,
        inputs: EF.map((FF => {
          let [LF, yF] = FF;
          return {
            item: LF,
            amount: yF
          }
        }))
      }),
      mL = Object.fromEntries([cL("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), cL("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), cL("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cL("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), cL("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), cL("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), cL("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), cL("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), cL("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), cL("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), cL("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), cL("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), cL("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), cL("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), cL("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cL("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), cL("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cL("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), cL("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cL("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), cL("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), cL("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), cL("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), cL("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), cL("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), cL("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), cL("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), cL("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), cL("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), cL("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((FF => [FF.output, FF]))),
      hL = new Map;

    function zL(FF, LF) {
      let yF = RL[FF];
      if (LF.atomic && (yF = function(FF) {
          const LF = qL[FF.kind];
          if (!LF) return FF;
          let yF = IL.get(FF.kind);
          if (!yF) {
            const EF = new Set(LF.map((FF => FF.input))),
              VF = FF.recipes.filter((FF => !EF.has(FF.input)));
            yF = {
              ...FF,
              recipes: [...VF, ...LF]
            }, IL.set(FF.kind, yF)
          }
          return yF
        }(yF)), yF.synth) return WL(yF, LF.taught);
      if (LF.coupled && yF.couplable) return nL(yF, LF.level);
      const EF = yF.inputSlots && null !== LF.taught ? mL[LF.taught] : void 0;
      if (!EF) return yF;
      const VF = `${FF}|${EF.output}`;
      let UF = hL.get(VF);
      return UF || (UF = {
        ...yF,
        bench: EF
      }, hL.set(VF, UF)), UF
    }
    const BL = ["Diamond", "Moonstone"];

    function oL(FF) {
      return new Set(FF.flatMap((FF => FF.bonus ? [FF.output, FF.bonus.item] : [FF.output])).filter((FF => !BL.includes(FF))))
    }
    const sL = Object.values(RL).flatMap((FF => FF.recipes));
    oL(sL.filter((FF => !0 !== FF.nuclear))), oL([...sL.filter((FF => !0 === FF.nuclear)), ...Object.values(qL).flat()]);

    function SL(FF) {
      return null === FF.inputSlot && void 0 === FF.inputSlots && void 0 === FF.powerMade && void 0 === FF.fluidMade && !FF.treeCutter && void 0 === FF.table
    }

    function lL(FF) {
      return !0 === FF.treeCutter
    }
    const OL = ["Voltite Cell"];

    function jL(FF) {
      var LF, yF;
      return null !== (LF = null === (yF = FF.fuels) || void 0 === yF ? void 0 : yF.some((FF => OL.includes(FF)))) && void 0 !== LF && LF
    }
    const YL = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(oF.Bc.map((FF => [FF, 8e3]))),
        ...Object.fromEntries(oF.Tc.map((FF => [FF, 2e3]))),
        "Voltite Cell": 12e4
      },
      xL = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      TL = {
        "Uranium Deposit": 4e3
      };

    function iL(FF) {
      var LF;
      return null !== (LF = Object.keys(xL).find((LF => xL[LF] === FF))) && void 0 !== LF ? LF : null
    }

    function dL(FF) {
      return bL.includes(FF)
    }

    function Fy(FF) {
      return !0 !== FF.nuclear || pF()
    }
    var Ly = yF(430);
    var yy = yF(9762),
      Ey = yF(9700),
      Vy = yF(9778),
      Uy = yF(9757);
    const Zy = "Reactor Controller",
      py = "Reactor Port",
      uy = "Battery Cell",
      Hy = ["fuel", "water", "waste"],
      Ny = {
        fuel: py,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      ry = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Ay = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Cy = "Reactor Frame",
      Jy = "Reactor Glass",
      Gy = {
        edge: [Cy],
        cap: [Jy, py],
        wall: [Jy, py],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [Zy]
      },
      ey = {
        edge: [uy],
        cap: [uy],
        wall: [uy],
        inside: [uy],
        ctrl: [uy]
      },
      by = ["edge", "cap", "wall", "inside"],
      vy = ["Reactor Slag"];

    function Qy(FF) {
      return vy.includes(My(FF))
    }

    function My(FF) {
      const LF = FF.indexOf("|");
      return LF < 0 ? FF : FF.slice(0, LF)
    }

    function wy(FF) {
      return My(FF) === Zy ? "reactor" : null
    }

    function ay(FF) {
      return My(FF) !== py ? null : FF.endsWith("|Water") ? "water" : FF.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Ry(FF) {
      const LF = ay(FF);
      return null === LF ? null : fy(Ny[Hy[(Hy.indexOf(LF) + 1) % Hy.length]], function(FF) {
        return FF.includes(qy)
      }(FF))
    }
    const qy = "|meta|rot1|Formed",
      gy = new Set([Cy, Jy, py]);

    function fy(FF, LF) {
      var yF;
      const EF = My(FF);
      if (!gy.has(EF)) return FF;
      if (EF !== py) return LF ? EF + qy : EF;
      const VF = null !== (yF = ay(FF)) && void 0 !== yF ? yF : "fuel";
      return LF ? "fuel" === VF ? EF + qy : `${EF}${qy}|${"water"===VF?"Water":"Waste"}` : Ny[VF]
    }

    function ty(FF, LF) {
      const yF = Oy(FF, LF);
      if ("Air" === yF) return !1;
      const EF = "reactor" === FF ? Gy : ey;
      return by.some((FF => EF[FF].includes(yF))) || "reactor" === FF && vy.includes(yF)
    }

    function Xy(FF) {
      return Ay[FF]
    }

    function ky(FF) {
      var LF;
      return null !== (LF = ry[FF]) && void 0 !== LF ? LF : ry[1]
    }

    function Py(FF) {
      const [LF, , yF] = ky(FF);
      return [yF, 0, -LF]
    }

    function ny(FF, LF, yF, EF, VF, UF) {
      return {
        ctrl: [FF[0], FF[1], FF[2]],
        rot: ry[LF] ? LF : 1,
        w: yF,
        h: EF,
        d: VF,
        cu: UF[0],
        cv: UF[1]
      }
    }

    function Iy(FF, LF) {
      return "reactor" === FF ? [Math.floor((LF - 1) / 2), 0] : [0, 0]
    }

    function Dy(FF, LF, yF, EF, VF) {
      let UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : FF.rot;
      if (yF === FF.w && EF === FF.h && VF === FF.d && UF === FF.rot) return FF;
      const [ZF] = Iy(LF, FF.w);
      if (FF.cu === ZF && FF.cv <= 1) return ny(FF.ctrl, UF, yF, EF, VF, Iy(LF, yF));
      const pF = (FF, LF) => Math.max(1, Math.min(LF, FF));
      return ny(FF.ctrl, UF, yF, EF, VF, [pF(FF.cu, yF - 2), 0 === FF.cv ? 0 : pF(FF.cv, EF - 2)])
    }
    const Wy = 11,
      Ky = 2 * Wy + 1;
    new Uint8Array(Ky * Ky * Ky);

    function cy(FF) {
      return FF.w * FF.h * FF.d
    }

    function my(FF) {
      const LF = Py(FF.rot);
      return [FF.ctrl[0] - LF[0] * FF.cu, FF.ctrl[1] - FF.cv, FF.ctrl[2] - LF[2] * FF.cu]
    }

    function hy(FF) {
      return FF.cv * FF.d * FF.w + FF.cu
    }

    function zy(FF, LF) {
      const yF = LF % FF.w,
        EF = Math.floor(LF / FF.w) % FF.d;
      return [yF, Math.floor(LF / (FF.w * FF.d)), EF]
    }

    function By(FF, LF) {
      const [yF, EF, VF] = zy(FF, LF), UF = my(FF), ZF = ky(FF.rot), pF = Py(FF.rot);
      return [UF[0] + pF[0] * yF - ZF[0] * VF, UF[1] + EF, UF[2] + pF[2] * yF - ZF[2] * VF]
    }

    function oy(FF, LF) {
      const yF = my(FF),
        EF = ky(FF.rot),
        VF = Py(FF.rot),
        UF = LF[0] - yF[0],
        ZF = LF[2] - yF[2],
        pF = UF * VF[0] + ZF * VF[2],
        uF = -(UF * EF[0] + ZF * EF[2]),
        HF = LF[1] - yF[1];
      return pF < 0 || pF >= FF.w || HF < 0 || HF >= FF.h || uF < 0 || uF >= FF.d ? -1 : (HF * FF.d + uF) * FF.w + pF
    }

    function sy(FF, LF) {
      if (LF === hy(FF)) return "ctrl";
      const [yF, EF, VF] = zy(FF, LF), UF = 0 === EF || EF === FF.h - 1, ZF = Number(0 === yF || yF === FF.w - 1) + Number(UF) + Number(0 === VF || VF === FF.d - 1);
      return ZF >= 2 ? "edge" : 1 === ZF ? UF ? "cap" : "wall" : "inside"
    }

    function Sy(FF, LF) {
      const [yF, EF, VF] = zy(FF, LF);
      return 0 === yF || yF === FF.w - 1 || 0 === EF || EF === FF.h - 1 || 0 === VF || VF === FF.d - 1 ? -1 : ((EF - 1) * (FF.d - 2) + (VF - 1)) * (FF.w - 2) + (yF - 1)
    }

    function ly(FF, LF) {
      const yF = FF.w - 2,
        EF = FF.d - 2,
        VF = LF % yF + 1,
        UF = Math.floor(LF / yF) % EF + 1;
      return ((Math.floor(LF / (yF * EF)) + 1) * FF.d + UF) * FF.w + VF
    }

    function Oy(FF, LF) {
      const yF = My(LF);
      return "reactor" === FF && yF === Zy ? Cy : yF
    }

    function jy(FF, LF, yF) {
      const EF = "ctrl" === LF ? My(yF) : Oy(FF, yF);
      return ("reactor" === FF ? Gy : ey)[LF].includes(EF) ? "ok" : "Air" === EF ? "missing" : ty(FF, yF) ? "wrong" : "blocked"
    }

    function Yy(FF, LF) {
      return "battery" === FF ? uy : "inside" === LF ? null : function(FF, LF) {
        if ("inside" === LF || "ctrl" === LF || "battery" === FF) return null;
        return "edge" === LF ? Cy : Jy
      }(FF, LF)
    }
    const xy = {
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
      Ty = "Collider",
      iy = "Laser",
      dy = "Star Alloy",
      FE = "Glow Dust",
      LE = [Ty, "_Collider Focus"];

    function yE(FF) {
      return LE.indexOf(My(FF))
    }

    function EE(FF) {
      return My(FF) === iy
    }

    function VE(FF) {
      return [
        [FF[0], FF[1], FF[2]],
        [FF[0], FF[1] + 1, FF[2]]
      ]
    }
    const UE = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ZE(FF, LF, yF) {
      const EF = UE[LF];
      return [FF[0] + EF[0] * yF, FF[1], FF[2] + EF[2] * yF]
    }

    function pE(FF, LF) {
      if (LF[1] !== FF[1]) return null;
      const yF = LF[0] - FF[0],
        EF = LF[2] - FF[2];
      if (0 !== yF === (0 !== EF)) return null;
      const VF = Math.abs(yF + EF);
      if (VF > xy.LASER_D) return null;
      return {
        dir: EF < 0 ? 0 : yF > 0 ? 1 : EF > 0 ? 2 : 3,
        sN: VF
      }
    }

    function uE(FF, LF, yF) {
      const EF = LF => Math.abs(FF[0] - LF[0]) <= 1 && Math.abs(FF[1] - LF[1]) <= 1;
      return EF(LF) || EF(yF)
    }

    function HE(FF, LF) {
      return function(FF, LF, yF, EF) {
        return [0, 1, 2, 3].map((VF => {
          for (let UF = 1; UF <= xy.LASER_D; UF++) {
            const ZF = ZE(FF, VF, UF);
            if (uE([ZF[0], ZF[2]], LF, yF) || !EF(ZF)) return !1
          }
          return !0
        }))
      }(VE(FF)[1], LF.spawnXZ, LF.coreXZ, (FF => FF[1] >= yy.n && FF[1] < yy.n + yy.q && FF[0] >= LF.minXZ[0] && FF[0] <= LF.maxXZ[0] && FF[2] >= LF.minXZ[1] && FF[2] <= LF.maxXZ[1]))
    }
    const NE = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function rE(FF) {
      return Math.max(48 + 16 * FF, bF(FF).machineAllowance)
    }
    const AE = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function CE(FF) {
      const LF = FF.split("|")[0];
      return AE.includes(LF) ? "Solar Panel" : LF === Vy.c ? "Fluid Pipe" : yE(LF) >= 0 ? "Collider" : (yF = LF, NE.includes(yF) ? LF : null);
      var yF
    }
    const JE = "buildAFactory2Game:solarPanelDescription";
    const GE = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function eE(FF, LF) {
      var yF;
      return null !== (yF = GE.find((yF => {
        var EF;
        return (null !== (EF = FF.level(yF)) && void 0 !== EF ? EF : 0) >= LF
      }))) && void 0 !== yF ? yF : null
    }
    const bE = "buildAFactory2Game:";
    let vE = null;
    const QE = {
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
      ME = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      wE = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      aE = {
        "Loot Chest": `${bE}lookRuinChestName`
      };

    function RE(FF, LF) {
      var yF, EF, VF;
      let UF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LF;
      if ("Solar Panel" === CE(LF)) return {
        name: (0, oF.ud)(FF.displayName("Solar Panel")),
        detail: JE,
        detailItem: null
      };
      const ZF = LF.endsWith(" Ore"),
        uF = (vE ??= new Set([...Object.keys((0, Ey.l)()), ...Object.keys((0, Vy.s)())].map((FF => FF.split("|")[0]))), vE).has(LF),
        HF = ZF || uF ? null : function(FF) {
          var LF;
          return FF.endsWith(" Log") && !FF.startsWith("Barkless ") ? "lookLog" : FF.endsWith(" Sapling") ? "lookSapling" : FF.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (LF = QE[FF]) && void 0 !== LF ? LF : null
        }(LF);
      if (!FF.isBlock(LF) || !ZF && !uF && null === HF) return null;
      const NF = null !== (yF = aE[LF]) && void 0 !== yF ? yF : (0, oF.Gb)(LF, null !== (EF = FF.displayName(UF)) && void 0 !== EF ? EF : FF.displayName(LF));
      if (null !== HF) return {
        name: NF,
        detail: `${bE}${HF}`,
        detailItem: null
      };
      const rF = null !== (VF = ME[LF]) && void 0 !== VF ? VF : pF() ? wE[LF] : void 0;
      if (uF && void 0 !== rF) return {
        name: NF,
        detail: `${bE}${rF}`,
        detailItem: null
      };
      const AF = xL[LF];
      if (void 0 !== AF) return {
        name: NF,
        detail: `${bE}lookDeposit`,
        detailItem: (0, oF.Gb)(AF, FF.displayName(AF))
      };
      const CF = FF.harvestLevel(LF);
      if (ZF && "rock" === FF.harvestType(LF) && 0 !== CF) {
        const LF = eE(FF, null !== CF && void 0 !== CF ? CF : 0);
        if (LF === GE[0]) return {
          name: NF,
          detail: `${bE}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== LF) return {
          name: NF,
          detail: `${bE}lookPickaxe`,
          detailItem: (0, oF.Gb)(LF, FF.displayName(LF))
        }
      }
      return {
        name: NF,
        detail: (0, oF.ud)(FF.description(LF)),
        detailItem: null
      }
    }

    function qE(FF) {
      return FF < yy.n - 24
    }
    const gE = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const fE = "Wrench",
      tE = "Nova Wrench";

    function XE(FF) {
      return FF === fE || FF === tE
    }
    const kE = [...yy.E, "Belt Lift", "Belt Drop"];
    const PE = ["Belt Lift", "Belt Drop"],
      nE = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function IE(FF) {
      return FF.split("|")[0]
    }

    function DE(FF) {
      const LF = /\|rot(\d)/.exec(FF);
      return LF ? Number(LF[1]) : 1
    }

    function WE(FF) {
      return FF % 4 + 1
    }

    function KE(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === LF && "" === yF ? FF : `${FF}|meta|rot${LF}${yF}`
    }

    function cE(FF) {
      return IE(FF) === yy.v ? (0, yy.L)(FF) ? "gateRight" : "gateLeft" : (0, yy.Q)(FF)
    }

    function mE(FF) {
      const LF = IE(FF),
        yF = DE(FF);
      if (yy.E.includes(LF)) return (0, yy.F)(LF, WE(yF), null);
      if (LF === yy.f) return (0, yy.T)(WE(yF), (0, yy.P)(FF));
      if (LF === yy.x) {
        const EF = nE[(0, yy.Q)(FF)];
        return null === EF ? KE(LF, WE(yF)) : KE(LF, yF, yy.B[EF])
      }
      return LF === yy.v ? (0, yy.L)(FF) ? KE(LF, WE(yF)) : KE(LF, yF, yy.l) : Uy.b.includes(LF) && !PE.includes(LF) || dL(LF) ? KE(LF, WE(yF)) : null
    }

    function hE(FF) {
      return Uy.b.includes(FF) || dL(FF) || null !== CE(FF)
    }

    function zE(FF) {
      return "Solar Panel" === CE(FF)
    }
    const BE = "buildAFactory2Game:",
      oE = {
        leftFront: `${BE}lookSplitDetail_leftFront`,
        frontRight: `${BE}lookSplitDetail_frontRight`,
        gateRight: `${BE}lookGateDetail_gateRight`
      };

    function sE(FF, LF) {
      var yF;
      let EF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const VF = cE(FF),
        UF = null === VF ? null : `${BE}${VF.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${VF}`,
        ZF = null === VF ? null : null !== (yF = oE[VF]) && void 0 !== yF ? yF : null;
      if (XE(LF) && EF) {
        const yF = IE(FF);
        return LF === tE && pF() && function(FF) {
          return kE.includes(IE(FF))
        }(FF) ? {
          mode: UF,
          detail: ZF,
          next: `${BE}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: UF,
          detail: ZF,
          next: hE(yF) && !zE(yF) ? `${BE}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const uF = XE(LF) ? mE(FF) : null;
      if (null === uF) return {
        mode: UF,
        detail: ZF,
        next: null,
        nextState: null
      };
      const HF = cE(uF);
      return null === HF || DE(uF) !== DE(FF) ? {
        mode: UF,
        detail: ZF,
        next: `${BE}lookWrenchTurn`,
        nextState: null
      } : {
        mode: UF,
        detail: ZF,
        next: `${BE}lookWrenchNext`,
        nextState: `${BE}lookWrenchState_${HF}`
      }
    }
    const SE = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const lE = "Arc Caster",
      OE = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      jE = (Object.values(OE), "Jet Chestplate"),
      YE = "Nova Jet Chestplate",
      xE = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      TE = Object.values(xE);

    function iE(FF, LF, yF) {
      return Math.min(function(FF) {
        return pF() && rF(FF) >= 5 ? 20 : 10
      }(yF), Math.floor(function(FF, LF) {
        return Math.max(0, FF) + (pF() ? Math.max(0, LF) : 0)
      }(FF, LF) / 5))
    }

    function dE(FF, LF, yF) {
      const EF = iE(LF, yF, FF),
        VF = rF(FF),
        UF = (VF >= 3 ? 55 : VF >= 1 ? 50 : FF >= 8 ? 45 : 30) + EF,
        ZF = Math.max(100 + EF, 2 * UF);
      return {
        arcDamage: UF,
        arcPierce: FF >= 7 ? 2 : 1,
        arcChain: FF >= 10,
        barrierMax: (VF >= 4 ? 100 : VF >= 2 ? 90 : FF >= 9 ? 80 : FF >= 6 ? 60 : 40) + 5 * EF,
        barrierRegenPerS: VF >= 5 ? 20 : FF >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * EF,
        novaShieldRegenPerS: 32,
        bladeDamage: ZF,
        bladePunch: Math.round(.5 * ZF),
        forgeRank: EF
      }
    }
    const FV = {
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
    var LV = yF(39290),
      yV = yF(4271),
      EV = yF(4263),
      VV = yF(15),
      UV = yF(2172),
      ZV = yF(1309),
      pV = yF(1325),
      uV = yF(1302),
      HV = yF.n(uV);

    function NV(FF) {
      return !0 === FF.field
    }
    const rV = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function AV(FF) {
      return rV.has(FF) ? `buildAFactory2Game:itemPlural_${(0,oF.od)(FF)}` : null
    }
    var CV = yF(1469),
      JV = yF(1824),
      GV = yF(2783),
      eV = yF(2597),
      bV = yF(1851),
      vV = yF(42569),
      QV = yF(22),
      MV = yF(42566),
      wV = yF(45394);
    const aV = "baf2QuestView",
      RV = "baf2PlayerY",
      qV = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class gV {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = FF, this.view = {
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
      set(FF, LF) {
        var yF, EF, VF, UF, ZF, pF, uF, HF;
        const NF = JSON.stringify(FF.baf2QuestName) === JSON.stringify(this.view.name),
          rF = new Set(this.view.rows.filter((FF => FF.done)).map((FF => FF.id))),
          AF = new Set(this.view.rows.filter((FF => FF.justFinished)).map((FF => FF.id))),
          CF = FF.baf2QuestSide,
          JF = null !== CF && !0 === FF.baf2QuestSideFocus;
        let GF = !1,
          eF = 0;
        const bF = FF.baf2QuestSteps.map((FF => {
            const LF = DV(FF, qV.has(FF[0]) ? FF[0] : "" + eF++),
              yF = NF && LF.done && !rF.has(LF.id);
            return LF.justFinished = yF || NF && LF.done && AF.has(LF.id), GF ||= yF, LF
          })),
          vF = IV(bF);
        vF >= 0 && !JF && (bF[vF].current = !0);
        const QF = !NF && null !== FF.baf2QuestName,
          MF = JSON.stringify(CF && [CF[0], CF[1]]),
          wF = MF === JSON.stringify(null !== (yF = null === (EF = this.view.side) || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : null),
          aF = null !== CF && !this.sidesSeen.has(MF);
        aF && this.sidesSeen.add(MF), this.serverTutorial = null !== (VF = FF.baf2QuestTutorial) && void 0 !== VF ? VF : "on", (null !== (UF = FF.baf2QuestTutorialSeq) && void 0 !== UF ? UF : 0) >= this.pickSeq && this.endPick();
        const RF = !NF || !wF || FF.baf2QuestTier !== this.view.tier;
        this.view = {
          name: FF.baf2QuestName,
          rows: bF,
          reward: FF.baf2QuestReward,
          goal: FF.baf2QuestGoal,
          pulse: this.view.pulse + (GF || QF ? 1 : 0),
          itemNames: LF,
          side: CF && {
            name: [CF[0], CF[1]],
            row: {
              ...DV(CF[2], "side"),
              current: JF
            },
            goal: null !== (ZF = CF[3]) && void 0 !== ZF ? ZF : null
          },
          sideCameUpAt: aF ? Date.now() : this.view.sideCameUpAt,
          tier: FF.baf2QuestTier,
          core: FF.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (pF = FF.baf2QuestAlso) && void 0 !== pF ? pF : [],
          depth: null !== (uF = FF.baf2QuestDepth) && void 0 !== uF ? uF : null,
          tutorial: null !== (HF = this.pickedTutorial) && void 0 !== HF ? HF : this.serverTutorial,
          tutorialKnown: !0
        }, this.Hr(), GF && this.scheduleClear(), RF && this.requestBook()
      }
      setTutorial(FF) {
        return this.endPick(), this.pickedTutorial = FF, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Hr()
        }), wV.c), this.view = {
          ...this.view,
          tutorial: FF
        }, this.Hr(), this.pickSeq
      }
      onPlayerY(FF) {
        const LF = Math.floor(FF);
        LF !== this.playerY && (this.playerY = LF, this.view.depth && QV.j.Hr(RV, LF))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(FF) {
        this.view = {
          ...this.view,
          chapters: FF.baf2BookChapters
        }, this.Hr()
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
            rows: this.view.rows.map((FF => FF.justFinished ? {
              ...FF,
              justFinished: !1
            } : FF))
          }, this.Hr()
        }), 2400)
      }
      Hr() {
        QV.j.Hr(aV, this.view, !0)
      }
    }

    function fV(FF, LF) {
      return FF.sideCameUpAt > 0 && LF - FF.sideCameUpAt < 2400
    }

    function tV(FF) {
      return (null === FF.name || XV(FF)) && null === FF.side && null !== FF.chapters
    }

    function XV(FF) {
      var LF;
      return "quest_forgeOngoing" === (null === (LF = FF.name) || void 0 === LF ? void 0 : LF[0])
    }

    function kV(FF) {
      return FF.filter((FF => !qV.has(FF.key)))
    }

    function PV(FF) {
      return FF.key.startsWith("stepCraft")
    }

    function nV(FF, LF) {
      const yF = new Set,
        EF = FF.side ? [...FF.rows, FF.side.row] : FF.rows;
      for (const UF of EF)
        if (!UF.done) {
          !UF.item || LF && !PV(UF) || yF.add(UF.item);
          for (const [FF, LF, EF] of null !== (VF = UF.chips) && void 0 !== VF ? VF : []) {
            var VF;
            LF < EF && yF.add(FF)
          }
        } return yF
    }

    function IV(FF) {
      const LF = FF.findIndex((FF => !FF.done && !FF.away));
      return LF >= 0 ? LF : FF.findIndex((FF => !FF.done))
    }

    function DV(FF, LF) {
      let [yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF] = FF;
      return {
        id: LF,
        key: yF,
        params: EF,
        item: VF,
        amount: UF,
        total: ZF,
        done: pF,
        chips: null !== uF && void 0 !== uF ? uF : null,
        current: !1,
        away: !0 === HF,
        madeFor: null !== NF && void 0 !== NF ? NF : [],
        also: null !== rF && void 0 !== rF ? rF : [],
        justFinished: !1
      }
    }
    const WV = "baf2QuestItems",
      KV = new Set;
    let cV = new Set,
      mV = null;

    function hV(FF) {
      var LF;
      const yF = kF(FF.tutorial),
        EF = yF ? nV(FF, !0) : KV;
      "inventory" === (null === (LF = ZV.e.topDialog()) || void 0 === LF ? void 0 : LF.menu) ? (mV = null, (0, MV.u)(EF)) : mV = EF;
      const VF = yF ? nV(FF, !1) : KV;
      (0, vV.b)(VF, cV) || (cV = VF, QV.j.Hr(WV, cV))
    }

    function zV() {
      const FF = QV.j.subscribe(aV, hV),
        LF = QV.j.subscribe("appManagerUpdated|menuStack", (FF => {
          "inventory" === (0, pV.w)(FF) && (() => {
            if (mV) {
              const FF = mV;
              mV = null, (0, MV.u)(FF)
            }
          })()
        }));
      return () => {
        QV.j.unsubscribe(FF), QV.j.unsubscribe(LF)
      }
    }

    function BV() {
      return (0, bV.d)(WV, (() => cV))
    }
    var oV = yF(65453);
    const sV = [{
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

    function SV(FF, LF) {
      return [`Deposit Seed (${FF})`, {
        item: xL[`${FF} Deposit`],
        amount: LF
      }]
    }
    const lV = Object.fromEntries([SV("Coal", 8), SV("Iron", 8), SV("Copper", 8), SV("Gold", 6), SV("Voltite", 4), SV("Uranium", 4)]),
      OV = "Relay Coil",
      jV = new Map;

    function YV(FF) {
      let LF = jV.get(FF);
      if (!LF) {
        const yF = Math.max(1, FF);
        LF = sV.filter((FF => {
          var LF;
          return yF >= FF.fromTier && yF <= (null !== (LF = FF.untilTier) && void 0 !== LF ? LF : 1 / 0)
        })).map((FF => FF.later && yF >= FF.later.tier ? {
          ...FF,
          weight: FF.later.weight
        } : FF)), jV.set(FF, LF)
      }
      return LF
    }

    function xV(FF) {
      return YV(FF).some((FF => {
        let {
          item: LF
        } = FF;
        return LF === OV
      }))
    }

    function TV(FF, LF) {
      var yF, EF;
      const VF = null !== (yF = null === (EF = sV.find((LF => LF.item === FF))) || void 0 === EF ? void 0 : EF.amount) && void 0 !== yF ? yF : 1;
      return LF && FF === OV ? 2 * VF : VF
    }

    function iV(FF) {
      return FF.startsWith("Deposit Seed (")
    }

    function dV(FF, LF) {
      const yF = YV(FF);
      return LF ? yF.filter((FF => LF(FF.item))) : yF
    }

    function FU(FF) {
      return FF.reduce(((FF, LF) => FF + LF.weight), 0)
    }

    function LU(FF, LF) {
      const yF = dV(FF, LF),
        EF = FU(yF);
      return yF.map((FF => ({
        find: FF,
        chance: FF.weight / EF
      })))
    }
    const yU = 6e4,
      EU = new Intl.NumberFormat("en-US");

    function VU(FF, LF) {
      const yF = FF >= 10 ? Math.round(FF) : Math.round(10 * FF) / 10;
      return 0 === yF ? "0" : `${LF}${EU.format(yF)}`
    }

    function UU(FF) {
      return FF < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? EU.format(FF) : FF < 1e6 ? `${FF<1e5?Math.floor(FF/100)/10:Math.floor(FF/1e3)}k` : Math.floor(FF / 1e5) / 10 + "M"
    }

    function ZU(FF) {
      return FF < 0 ? "\u2212" + -FF : String(FF)
    }

    function pU(FF, LF) {
      const yF = Math.max(1, Math.round(LF));
      if (yF < 60) return FF("buildAFactory2Game:durationSeconds", {
        seconds: String(yF)
      });
      const EF = Math.round(yF / 60);
      if (EF < 60) return FF("buildAFactory2Game:durationMinutes", {
        minutes: String(EF)
      });
      const VF = String(Math.floor(EF / 60));
      return EF % 60 === 0 ? FF("buildAFactory2Game:durationWholeHours", {
        hours: VF
      }) : FF("buildAFactory2Game:durationHours", {
        hours: VF,
        minutes: String(EF % 60)
      })
    }
    var uU = yF(65455),
      HU = yF(1343);

    function NU(FF, LF) {
      return null !== FF && FF > LF + 1
    }

    function rU(FF) {
      const LF = 100 * FF;
      return String(LF <= 0 || LF >= 1 ? Math.round(LF) : Math.max(.1, Math.round(10 * LF) / 10))
    }

    function AU(FF) {
      let {
        item: LF,
        amount: yF
      } = FF;
      return (0, HU.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, HU.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), yF > 1 && (0, HU.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", yF]
        })]
      })
    }

    function CU(FF) {
      let {
        label: LF,
        names: yF
      } = FF;
      const [VF, UF] = (0, EF.useState)(!1), ZF = yF.join(" / ");
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: ZF,
          "aria-expanded": VF,
          onClick: () => {
            UF(!VF)
          },
          children: LF
        }), VF && (0, HU.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: ZF
        })]
      })
    }

    function JU(FF) {
      let {
        tier: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), {
        key: EF,
        params: VF
      } = CF(LF, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), UF = yF(`buildAFactory2Game:${EF}`, VF);
      return (0, HU.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, HU.jsx)(JV.b, {
          name: "lock"
        }), UF]
      })
    }
    const GU = (0, EF.createContext)(null);

    function eU() {
      const {
        t: FF
      } = (0, CV.H)(), LF = (0, EF.useContext)(GU);
      return (0, EF.useEffect)((() => null === LF || void 0 === LF ? void 0 : LF()), [LF]), (0, HU.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: FF("buildAFactory2Game:recipeForQuest"),
        "aria-label": FF("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function bU(FF) {
      let {
        title: LF,
        count: yF,
        children: VF,
        startOpen: UF = !0
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), [pF, uF] = (0, EF.useState)((() => UF && !(0, uU.d)())), [HF, NF] = (0, EF.useState)(0), rF = (0, EF.useCallback)((() => (NF((FF => FF + 1)), () => {
        NF((FF => FF - 1))
      })), []);
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2Recipes", {
          Open: pF
        }),
        children: [(0, HU.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            uF(!pF)
          },
          "aria-expanded": pF,
          children: [ZF("buildAFactory2Game:recipesToggle", {
            title: LF,
            count: String(yF)
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: pF ? "\u25be" : "\u25b8"
          })]
        }), pF && (0, HU.jsxs)(GU.Provider, {
          value: rF,
          children: [(0, HU.jsx)("ul", {
            className: "Baf2RecipeList",
            children: VF
          }), HF > 0 && (0, HU.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, HU.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), ZF("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const vU = "buildAFactory2Game:",
      QU = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const MU = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      wU = {
        "Uranium Grit": UF,
        "Raw Uranium": UF
      };

    function aU(FF) {
      var LF;
      return null !== (LF = wU[FF]) && void 0 !== LF ? LF : Math.max(EL(FF), MU[FF] ? EL(MU[FF]) : 1, function(FF) {
        const LF = VF.findIndex((LF => LF.cost.some((LF => LF.item === FF))));
        return LF > UF ? LF : 1
      }(FF))
    }

    function RU(FF, LF) {
      return qU(LF) ? aU(LF) : function(FF) {
        if (QU.has(FF)) return 1;
        const LF = VF.findIndex((LF => LF.newDeposits.some((LF => {
          let {
            block: yF
          } = LF;
          return yF === FF
        }))));
        return LF < 0 ? 1 : LF + 1
      }(FF)
    }

    function qU(FF) {
      return FF in wU || rF(aU(FF)) > 0
    }

    function gU(FF, LF) {
      return zL(FF, {
        coupled: !1,
        taught: null,
        atomic: pF() && LF >= 11
      }).recipes
    }

    function fU(FF, LF) {
      const yF = AF(FF, LF, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rF(FF) > 0);
      return "open" === yF || "locked" === yF
    }

    function tU(FF, LF) {
      return FF.map(((FF, yF) => ({
        value: FF,
        idx: yF,
        tier: LF(FF)
      }))).sort(((FF, LF) => FF.tier - LF.tier || FF.idx - LF.idx)).map((FF => {
        let {
          value: LF
        } = FF;
        return LF
      }))
    }

    function XU(FF, LF, yF) {
      const EF = AF(FF, LF);
      if ("hidden" === EF || "open" === EF) return null;
      if ("teaser" === EF) return {
        tag: {
          translationKey: `${vU}${yF?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${vU}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const VF = CF(FF, {
          tier: yF ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        UF = CF(FF, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${vU}${VF.key}`,
          params: VF.params
        },
        reason: {
          translationKey: `${vU}${UF.key}`,
          params: UF.params
        }
      }
    }

    function kU(FF) {
      return !iV(FF)
    }

    function PU(FF) {
      let {
        seconds: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)();
      return (0, HU.jsx)(bU, {
        title: yF("buildAFactory2Game:recipesCuts", {
          seconds: LF
        }),
        count: 1,
        children: (0, HU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, HU.jsx)(AU, {
            item: "Maple Sapling",
            amount: 1
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HU.jsx)(AU, {
            item: "Maple Log",
            amount: 1
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipeName",
            children: yF("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function nU(FF) {
      let {
        fertilised: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)();
      return (0, HU.jsxs)(bU, {
        title: yF("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, HU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, HU.jsx)(AU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HU.jsx)(AU, {
            item: "Wheat",
            amount: 1
          }), (0, HU.jsx)(AU, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipeName",
            children: yF("buildAFactory2Game:recipeField")
          })]
        }), (0, HU.jsxs)("li", {
          className: HV()("Baf2Recipe", {
            InUse: LF
          }),
          children: [(0, HU.jsx)(AU, {
            item: "Fertiliser",
            amount: 1
          }), (0, HU.jsx)("span", {
            className: "Baf2RecipeName",
            children: yF("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function IU(FF) {
      let {
        tier: LF,
        seconds: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = function(FF) {
        return FF >= 5 ? CL : AL
      }(LF);
      return (0, HU.jsx)(bU, {
        title: EF("buildAFactory2Game:recipesBringsUp", {
          seconds: yF
        }),
        count: VF.length,
        children: VF.map((FF => {
          let {
            item: LF,
            chance: yF
          } = FF;
          return (0, HU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, HU.jsx)(AU, {
              item: LF,
              amount: 1
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(EF, LF)
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: EF("buildAFactory2Game:recipeChance", {
                percent: rU(yF)
              })
            })]
          }, LF)
        }))
      })
    }

    function DU(FF) {
      let {
        tier: LF,
        seconds: yF,
        noSeeds: EF,
        doubleRelay: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), ZF = BV(), pF = LU(LF, EF ? kU : void 0), uF = EF && LU(LF).length > pF.length, HF = xV(LF);
      return (0, HU.jsxs)(bU, {
        title: UF("buildAFactory2Game:recipesRecycles", {
          seconds: yF
        }),
        count: pF.length,
        children: [pF.map((FF => {
          let {
            find: LF,
            chance: yF
          } = FF;
          return (0, HU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [ZF.has(LF.item) && (0, HU.jsx)(eU, {}), (0, HU.jsx)(AU, {
              item: LF.item,
              amount: TV(LF.item, VF)
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(UF, LF.item)
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: UF("buildAFactory2Game:recipeChance", {
                percent: rU(yF)
              })
            })]
          }, LF.item)
        })), uF && (0, HU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HU.jsx)("span", {
            className: "Baf2RecipeName",
            children: UF("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), HF && (0, HU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HU.jsx)("span", {
            className: "Baf2RecipeName",
            children: UF("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function WU(FF) {
      let {
        tier: LF,
        seconds: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = Object.entries(lV).filter((FF => {
        let [, {
          item: yF
        }] = FF;
        return fU(aU(yF), LF, qU(yF))
      }));
      return (0, HU.jsx)(bU, {
        title: EF("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: yF
        }),
        count: VF.length,
        children: VF.map((FF => {
          let [LF, {
            item: yF,
            amount: VF
          }] = FF;
          return (0, HU.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, HU.jsx)(AU, {
              item: LF,
              amount: 1
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HU.jsx)(AU, {
              item: yF,
              amount: VF
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(EF, yF)
            })]
          }, LF)
        }))
      })
    }

    function KU(FF) {
      let {
        tier: LF,
        seconds: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = BV(), UF = tU(Object.entries(xL).filter((FF => {
        let [yF, EF] = FF;
        return fU(RU(yF, EF), LF, qU(EF))
      })), (FF => {
        let [LF, yF] = FF;
        return RU(LF, yF)
      }));
      return (0, HU.jsx)(bU, {
        title: EF("buildAFactory2Game:recipesDigs", {
          seconds: yF
        }),
        count: UF.length,
        children: UF.map((FF => {
          let [yF, UF] = FF;
          const ZF = RU(yF, UF),
            pF = ZF > LF ? ZF : null,
            uF = TL[yF],
            HF = null === pF && VF.has(UF);
          return (0, HU.jsxs)("li", {
            className: HV()("Baf2Recipe", {
              Locked: null !== pF,
              Far: NU(pF, LF)
            }),
            children: [HF && (0, HU.jsx)(eU, {}), (0, HU.jsx)(AU, {
              item: yF,
              amount: 1
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HU.jsx)(AU, {
              item: UF,
              amount: 1
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(EF, UF)
            }), void 0 !== uF && (0, HU.jsx)("span", {
              className: "Baf2RecipeMore",
              children: EF("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / uF)
              })
            }), null !== pF && (0, HU.jsx)(JU, {
              tier: pF
            })]
          }, yF)
        }))
      })
    }

    function cU(FF) {
      var LF;
      let {
        def: yF,
        seconds: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)();
      return (0, HU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HU.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (LF = yF.fuels) && void 0 !== LF ? LF : []).map((FF => (0, HU.jsx)(AU, {
            item: FF,
            amount: 1
          }, FF))), (0, HU.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, HU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HU.jsx)(JV.b, {
              name: "bolt"
            }), VF("buildAFactory2Game:recipePower", {
              power: VL(yF.powerMade),
              seconds: EF
            })]
          })]
        })
      })
    }

    function mU(FF) {
      let {
        def: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)();
      return (0, HU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HU.jsx)(JV.b, {
              name: "bolt"
            }), yF("buildAFactory2Game:recipeMixer", {
              cryo: VU((0, UL.F)(LF, LF.cryoMade), "")
            })]
          })
        })
      })
    }

    function hU(FF) {
      let {
        def: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)();
      return (0, HU.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, HU.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, HU.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, HU.jsx)(JV.b, {
              name: "bolt"
            }), yF("buildAFactory2Game:recipeCondenser", {
              power: VU((0, UL.F)(LF, LF.powerPerOp), ""),
              water: VU((0, UL.F)(LF, LF.fluidMade), "")
            })]
          })
        })
      })
    }

    function zU(FF) {
      let {
        kind: LF,
        def: yF,
        input: EF,
        tier: VF,
        noSeeds: UF = !1,
        doubleRelay: ZF = !1
      } = FF;
      const pF = String(yF.opMs / 1e3);
      return lL(yF) ? (0, HU.jsx)(PU, {
        seconds: pF
      }) : yF.field ? (0, HU.jsx)(nU, {
        fertilised: null !== EF
      }) : yF.table ? (0, HU.jsx)(IU, {
        tier: VF,
        seconds: pF
      }) : yF.recycles ? (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)(DU, {
          tier: VF,
          seconds: pF,
          noSeeds: UF,
          doubleRelay: ZF
        }), (0, HU.jsx)(WU, {
          tier: VF,
          seconds: pF
        })]
      }) : SL(yF) ? (0, HU.jsx)(KU, {
        tier: VF,
        seconds: pF
      }) : void 0 !== yF.fluidMade ? (0, HU.jsx)(hU, {
        def: yF
      }) : void 0 !== yF.cryoMade ? (0, HU.jsx)(mU, {
        def: yF
      }) : void 0 !== yF.powerMade ? (0, HU.jsx)(cU, {
        def: yF,
        seconds: pF
      }) : (0, HU.jsx)(BU, {
        kind: LF,
        input: EF,
        tier: VF,
        seconds: pF
      })
    }

    function BU(FF) {
      let {
        kind: LF,
        input: yF,
        tier: EF,
        seconds: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), ZF = BV(), pF = tU(function(FF) {
        const LF = new Map;
        for (const VF of FF) {
          var yF, EF;
          const FF = [VF.output, VF.outputAmount, VF.inputAmount, null === (yF = VF.bonus) || void 0 === yF ? void 0 : yF.item, null === (EF = VF.bonus) || void 0 === EF ? void 0 : EF.chance].join("|"),
            UF = LF.get(FF);
          UF ? UF.inputs.push(VF.input) : LF.set(FF, {
            inputs: [VF.input],
            inputAmount: VF.inputAmount,
            output: VF.output,
            outputAmount: VF.outputAmount,
            bonus: VF.bonus
          })
        }
        return [...LF.values()]
      }(gU(LF, EF).filter(Fy)), (FF => aU(FF.output))).filter((FF => fU(aU(FF.output), EF, qU(FF.output))));
      return (0, HU.jsx)(bU, {
        title: UF("buildAFactory2Game:recipesEach", {
          seconds: VF
        }),
        count: pF.length,
        children: pF.map((FF => {
          const LF = null !== yF && FF.inputs.includes(yF),
            VF = FF.inputs.length > 3 ? [LF ? yF : FF.inputs[0]] : FF.inputs,
            pF = aU(FF.output) > EF ? aU(FF.output) : null,
            uF = null === pF && ZF.has(FF.output);
          return (0, HU.jsxs)("li", {
            className: HV()("Baf2Recipe", {
              InUse: LF,
              Locked: null !== pF,
              Far: NU(pF, EF)
            }),
            children: [uF && (0, HU.jsx)(eU, {}), VF.map(((LF, yF) => (0, HU.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [yF > 0 && (0, HU.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, HU.jsx)(AU, {
                item: LF,
                amount: FF.inputAmount
              })]
            }, LF))), VF.length < FF.inputs.length && (0, HU.jsx)(CU, {
              label: UF("buildAFactory2Game:recipeMore", {
                count: String(FF.inputs.length - VF.length)
              }),
              names: FF.inputs.filter((FF => !VF.includes(FF))).map((FF => (0, oV.i)(UF, FF)))
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, HU.jsx)(AU, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(UF, FF.output)
            }), FF.bonus && (0, HU.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [UF("buildAFactory2Game:recipeBonus", {
                percent: rU(FF.bonus.chance)
              }), (0, HU.jsx)(AU, {
                item: FF.bonus.item,
                amount: 1
              })]
            }), null !== pF && (0, HU.jsx)(JU, {
              tier: pF
            })]
          }, `${FF.output}|${FF.inputs[0]}`)
        }))
      })
    }

    function oU(FF) {
      let {
        taught: LF,
        tier: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = BV(), UF = tU(Object.values(mL), (FF => FF.tier)).filter((FF => fU(FF.tier, yF)));
      return (0, HU.jsx)(bU, {
        title: EF("buildAFactory2Game:benchCanMake"),
        count: UF.length,
        startOpen: !1,
        children: UF.map((FF => {
          const UF = FF.tier > yF,
            ZF = !UF && VF.has(FF.output);
          return (0, HU.jsxs)("li", {
            className: HV()("Baf2Recipe", {
              InUse: FF.output === LF,
              Locked: UF,
              Far: NU(UF ? FF.tier : null, yF)
            }),
            children: [ZF && (0, HU.jsx)(eU, {}), (0, HU.jsx)(AU, {
              item: FF.output,
              amount: FF.outputAmount
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(EF, FF.output)
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), FF.inputs.map((FF => (0, HU.jsx)(AU, {
              item: FF.item,
              amount: FF.amount
            }, FF.item))), UF && (0, HU.jsx)(JU, {
              tier: FF.tier
            })]
          }, FF.output)
        }))
      })
    }
    var sU, SU, lU, OU, jU;
    const YU = RL.Generator,
      xU = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      TU = 1e3 * (null !== (sU = YU.powerMade) && void 0 !== sU ? sU : 0) / YU.opMs,
      iU = Math.min(...(null !== (SU = YU.fuels) && void 0 !== SU ? SU : []).map((FF => YL[FF]))) / 1e3,
      dU = RL["Volt Engine"],
      FZ = 1e3 * (null !== (lU = dU.powerMade) && void 0 !== lU ? lU : 0) / dU.opMs,
      LZ = YL[null !== (OU = null === (jU = dU.fuels) || void 0 === jU ? void 0 : jU[0]) && void 0 !== OU ? OU : ""] / 1e3;

    function yZ(FF) {
      let {
        item: LF,
        label: yF,
        value: EF,
        note: VF,
        dim: UF
      } = FF;
      return (0, HU.jsxs)("li", {
        className: HV()("Baf2PowerRow", {
          Dim: UF
        }),
        children: [(0, HU.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, HU.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, HU.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: yF
          }), VF && (0, HU.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: VF
          })]
        }), (0, HU.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: EF
        })]
      })
    }

    function EZ(FF, LF, yF, EF) {
      var VF;
      const UF = void 0 === EF ? RL[FF] : function(FF, LF) {
          if (null === LF) return FF;
          let yF = FL.get(LF);
          return yF || (yF = {
            ...FF,
            powerPerOp: dF(FF, LF),
            farmMob: LF
          }, FL.set(LF, yF)), yF
        }(RL[FF], EF),
        ZF = LF && UF.couplable ? nL(UF, yF) : UF;
      return 1e3 * (null !== (VF = ZF.powerPerOp) && void 0 !== VF ? VF : 0) / ZF.opMs
    }

    function VZ(FF) {
      var LF, yF, EF, VF, UF, ZF, pF, uF;
      let {
        message: HF
      } = FF;
      const {
        t: NF
      } = (0, CV.H)(), rF = (FF, LF) => NF("buildAFactory2Game:powerPerSecond", {
        rate: VU(FF, LF)
      }), [AF, CF] = HF.baf2PowerGenerators, JF = HF.baf2PowerGeneratorFuel, GF = HF.baf2PowerSunPanels, eF = null !== (LF = HF.baf2PowerSunShare) && void 0 !== LF ? LF : 1, bF = HF.baf2PowerVaults, vF = HF.baf2PowerUsers, [QF, MF] = null !== (yF = HF.baf2PowerEngines) && void 0 !== yF ? yF : [0, 0], wF = null !== (EF = HF.baf2PowerEngineCells) && void 0 !== EF ? EF : 0, aF = null !== (VF = HF.baf2PowerPads) && void 0 !== VF ? VF : 0, RF = null !== (UF = HF.baf2PowerCharge) && void 0 !== UF ? UF : 0, [qF, gF] = null !== (ZF = HF.baf2PowerReactors) && void 0 !== ZF ? ZF : [0, 0], [fF, tF] = null !== (pF = HF.baf2PowerBatteries) && void 0 !== pF ? pF : [0, 0];
      let XF = NF("buildAFactory2Game:powerEngineCells", {
        amount: String(wF)
      });
      wF > 0 && MF > 0 && (XF = NF("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(wF),
        time: pU(NF, wF * LZ / MF)
      }));
      let kF = NF("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(JF)
      });
      JF > 0 && CF > 0 && (kF = NF("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(JF),
        time: pU(NF, JF * iU / CF)
      }));
      const PF = AF + QF + GF + qF;
      return (0, HU.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, HU.jsxs)("section", {
          children: [(0, HU.jsxs)("h3", {
            children: [NF("buildAFactory2Game:powerMaking"), (0, HU.jsx)("span", {
              children: rF(HF.baf2PowerMadePerS, "+")
            })]
          }), (0, HU.jsxs)("ul", {
            children: [0 === PF && (0, HU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: NF("buildAFactory2Game:powerNoMakers")
            }), AF > 0 && (0, HU.jsx)(yZ, {
              item: "Generator",
              label: `${(0,oV.i)(NF,"Generator")} \xd7${AF}`,
              note: `${NF("buildAFactory2Game:powerRunning",{amount:String(CF)})} \xb7 ${kF}`,
              value: rF(CF * TU, "+"),
              dim: 0 === CF
            }), QF > 0 && (0, HU.jsx)(yZ, {
              item: "Volt Engine",
              label: `${(0,oV.i)(NF,"Volt Engine")} \xd7${QF}`,
              note: `${NF("buildAFactory2Game:powerRunning",{amount:String(MF)})} \xb7 ${XF}`,
              value: rF(MF * FZ, "+"),
              dim: 0 === MF
            }), GF > 0 && (0, HU.jsx)(yZ, {
              item: "Solar Panel",
              label: `${(0,oV.i)(NF,"Solar Panel")} \xd7${GF}`,
              note: NF(eF < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: rF(4 * GF * eF, "+")
            }), qF > 0 && (0, HU.jsx)(yZ, {
              item: "Reactor Frame",
              label: `${NF("buildAFactory2Game:powerReactors")} \xd7${qF}`,
              note: NF("buildAFactory2Game:powerRunning", {
                amount: String(gF)
              }),
              value: rF(null !== (uF = HF.baf2PowerReactorPerS) && void 0 !== uF ? uF : 0, "+"),
              dim: 0 === gF
            })]
          })]
        }), (0, HU.jsxs)("section", {
          children: [(0, HU.jsxs)("h3", {
            children: [NF("buildAFactory2Game:powerStorage"), (0, HU.jsx)("span", {
              children: VL(HF.baf2PowerCap)
            })]
          }), (bF > 0 || fF > 0) && (0, HU.jsxs)("ul", {
            children: [bF > 0 && (0, HU.jsx)(yZ, {
              item: "Charge Vault",
              label: `${(0,oV.i)(NF,"Charge Vault")} \xd7${bF}`,
              value: `+${VL(8e3*bF)}`
            }), fF > 0 && (0, HU.jsx)(yZ, {
              item: "Battery Cell",
              label: `${NF("buildAFactory2Game:powerBatteries")} \xd7${fF}`,
              value: `+${VL(tF)}`
            })]
          })]
        }), (0, HU.jsxs)("section", {
          children: [(0, HU.jsxs)("h3", {
            children: [NF("buildAFactory2Game:powerUsing"), (0, HU.jsx)("span", {
              children: rF(HF.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, HU.jsxs)("ul", {
            children: [0 === vF.length && 0 === aF && 0 === RF && (0, HU.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: NF("buildAFactory2Game:powerNoUsers")
            }), vF.map((FF => {
              let [LF, yF, EF, VF, UF = 1, ZF] = FF, pF = yF ? NF(xU[UF - 1], {
                name: (0, oV.i)(NF, LF)
              }) : (0, oV.i)(NF, LF);
              return void 0 !== ZF && (pF = NF("buildAFactory2Game:powerFarmName", {
                name: pF,
                mob: NF(xF(ZF))
              })), (0, HU.jsx)(yZ, {
                item: LF,
                label: `${pF} \xd7${EF}`,
                note: NF("buildAFactory2Game:powerRunning", {
                  amount: String(VF)
                }),
                value: VF > 0 ? rF(VF * EZ(LF, yF, UF, ZF), "\u2212") : NF("buildAFactory2Game:powerIdle"),
                dim: 0 === VF
              }, `${LF}|${yF}|${UF}|${ZF}`)
            })), aF > 0 && (0, HU.jsx)(yZ, {
              item: "Charging Pad",
              label: `${(0,oV.i)(NF,"Charging Pad")} \xd7${aF}`,
              value: NF("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), RF > 0 && (0, HU.jsx)(yZ, {
              item: "Homestead Core",
              label: NF("buildAFactory2Game:powerCharge"),
              value: rF(RF, "\u2212")
            }), HF.baf2PowerStarved > 0 && (0, HU.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, HU.jsx)(JV.b, {
                name: "triangle-exclamation"
              }), NF("buildAFactory2Game:powerStarved", {
                amount: String(HF.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var UZ = yF(6983),
      ZZ = yF(1936),
      pZ = yF(6615);
    class uZ extends pZ.c {}

    function HZ(FF, LF) {
      const yF = () => {
          const yF = FF.get();
          if (!yF || !LF) return yF;
          const [EF, VF, UF] = yF.baf2PowerAt;
          return EF === LF[0] && VF === LF[1] && UF === LF[2] ? yF : null
        },
        [VF, UF] = (0, EF.useState)(yF);
      return (0, EF.useEffect)((() => (UF(yF()), FF.subscribe((() => {
        UF(yF())
      })))), [FF, ...null !== LF && void 0 !== LF ? LF : []]), VF
    }

    function NZ(FF) {
      return {
        stored: FF.baf2PowerStored,
        cap: FF.baf2PowerCap,
        madePerS: FF.baf2PowerMadePerS,
        usedPerS: FF.baf2PowerUsedPerS
      }
    }

    function rZ(FF) {
      let {
        stored: LF,
        cap: yF
      } = FF;
      return (0, HU.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, HU.jsx)("div", {
          style: {
            width: `${Math.min(100,100*LF/Math.max(1,yF))}%`
          }
        })
      })
    }

    function AZ(FF) {
      let {
        figures: LF,
        labelled: yF = !1
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = LF.madePerS - LF.usedPerS, {
        text: UF,
        draining: ZF
      } = function(FF, LF) {
        let {
          stored: yF,
          cap: EF,
          madePerS: VF,
          usedPerS: UF
        } = LF;
        const ZF = VF - UF;
        return yF >= EF ? {
          text: FF("buildAFactory2Game:powerFull"),
          draining: !1
        } : ZF > .05 ? {
          text: FF("buildAFactory2Game:powerFullIn", {
            time: pU(FF, (EF - yF) / ZF)
          }),
          draining: !1
        } : ZF < -.05 ? {
          text: FF("buildAFactory2Game:powerEmptyIn", {
            time: pU(FF, yF / -ZF)
          }),
          draining: !0
        } : {
          text: FF("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(EF, LF);
      return (0, HU.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, HU.jsx)(rZ, {
          stored: LF.stored,
          cap: LF.cap
        }), (0, HU.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, HU.jsx)("span", {
            children: EF(yF ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: VL(LF.stored),
              cap: VL(LF.cap)
            })
          }), (0, HU.jsxs)("span", {
            className: HV()("Baf2PowerNet", {
              Draining: ZF
            }),
            children: [EF("buildAFactory2Game:powerPerSecond", {
              rate: VU(Math.abs(VF), VF < 0 ? "\u2212" : "+")
            }), " \xb7 ", UF]
          })]
        })]
      })
    }

    function CZ(FF) {
      let {
        stored: LF,
        cap: yF,
        rates: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)();
      return EF ? (0, HU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, HU.jsx)(AZ, {
          figures: {
            stored: LF,
            cap: yF,
            madePerS: EF[0],
            usedPerS: EF[1]
          },
          labelled: !0
        })
      }) : (0, HU.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, HU.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, HU.jsx)(rZ, {
            stored: LF,
            cap: yF
          }), (0, HU.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, HU.jsx)("span", {
              children: VF("buildAFactory2Game:powerStoredLabelled", {
                stored: VL(LF),
                cap: VL(yF)
              })
            })
          })]
        })
      })
    }

    function JZ(FF) {
      let {
        store: LF,
        close: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = HZ(LF);
      return (0, HU.jsx)(UZ.c, {
        close: yF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2PowerTitle",
                children: EF("buildAFactory2Game:powerTitle")
              }), (0, HU.jsx)("p", {
                children: EF("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, HU.jsx)(ZZ.h, {
              onClick: yF
            })]
          }), VF && (0, HU.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, HU.jsx)(AZ, {
              figures: NZ(VF)
            }), (0, HU.jsx)(VZ, {
              message: VF
            })]
          })]
        })
      })
    }

    function GZ(FF) {
      var LF;
      let {
        kind: yF,
        def: VF,
        kL: UF,
        power: ZF,
        stored: pF,
        cap: uF
      } = FF;
      const {
        t: HF
      } = (0, CV.H)(), NF = HZ(ZF, UF), [rF, AF] = (0, EF.useState)(!1);
      return (0, HU.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, HU.jsx)(zU, {
          kind: yF,
          def: VF,
          input: null,
          tier: null !== (LF = null === NF || void 0 === NF ? void 0 : NF.baf2PowerTier) && void 0 !== LF ? LF : 1
        }), (0, HU.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: HF("buildAFactory2Game:powerTitle")
        }), NF && (0, HU.jsx)(AZ, {
          figures: NZ(NF)
        }), !NF && (0, HU.jsx)(CZ, {
          stored: pF,
          cap: uF,
          rates: null
        }), NF && (0, HU.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            AF(!rF)
          },
          "aria-expanded": rF,
          children: HF(rF ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), NF && rF && (0, HU.jsx)(VZ, {
          message: NF
        })]
      })
    }
    class eZ {
      constructor(FF) {
        this.sendMessageToServer = FF, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(FF, LF) {
        this.sendMessageToServer(FF, LF)
      }
      sendIslandEdit(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = yF, this.send(FF, LF), this.islandEdits.count
      }
      syncIslandEdits(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: yF
        } = this, EF = LF - yF.lastAtMs < wV.c;
        yF.count = EF ? Math.max(yF.count, FF) : FF
      }
    }
    const bZ = (0, EF.createContext)(null);

    function vZ() {
      const FF = (0, EF.useContext)(bZ);
      if (!FF) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return FF
    }

    function QZ(FF, LF) {
      return null !== LF && void 0 !== LF ? LF : 1 === FF
    }

    function MZ(FF, LF) {
      return FF.every((FF => {
        var yF;
        let [EF, , VF] = FF;
        return !QZ(VF, null === (yF = LF.get(EF)) || void 0 === yF ? void 0 : yF.Ar)
      }))
    }

    function wZ(FF, LF, yF) {
      if (0 === FF.size) return FF;
      const EF = new Map(FF);
      for (const [VF, UF] of FF) {
        const FF = LF.find((FF => {
          let [LF] = FF;
          return LF === VF
        }));
        (!FF || UF.Ar === (1 === FF[2]) || UF.atMs < yF) && EF.delete(VF)
      }
      return EF
    }

    function aZ(FF) {
      var LF;
      let {
        kL: yF,
        input: VF,
        drops: UF,
        seconds: ZF
      } = FF;
      const {
        t: pF
      } = (0, CV.H)(), uF = vZ(), [HF, NF] = (0, EF.useState)(new Map);
      (0, EF.useEffect)((() => {
        UF && NF((FF => wZ(FF, UF, Date.now() - wV.c)))
      }), [UF]), (0, EF.useEffect)((() => {
        const FF = function(FF, LF) {
          let yF = null;
          for (const {
              atMs: EF
            }
            of FF.values()) yF = null === yF ? EF : Math.min(yF, EF);
          return null === yF ? null : yF + LF
        }(HF, wV.c);
        if (null === FF || !UF) return;
        const LF = setTimeout((() => {
          NF((FF => wZ(FF, UF, Date.now() - wV.c)))
        }), Math.max(0, FF - Date.now()) + 1);
        return () => {
          clearTimeout(LF)
        }
      }), [HF, UF]);
      const rF = TF(VF),
        AF = null !== rF && null !== UF && MZ(UF, HF),
        CF = function(FF, LF, yF) {
          return null === FF || null === LF || MZ(LF, yF) ? 0 : OF[SF[FF]]
        }(rF, UF, HF);
      return (0, HU.jsxs)(bU, {
        title: pF("buildAFactory2Game:farmDropsTitle", {
          seconds: ZF
        }),
        count: null !== (LF = null === UF || void 0 === UF ? void 0 : UF.length) && void 0 !== LF ? LF : 0,
        children: [CF > 0 && (0, HU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: pF("buildAFactory2Game:farmDropsPower", {
            power: String(CF)
          })
        }), (null === rF || !UF) && (0, HU.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: pF("buildAFactory2Game:farmDropsEmpty")
        }), AF && (0, HU.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: pF("buildAFactory2Game:farmDropsAllVoided")
        }), null !== rF && (null === UF || void 0 === UF ? void 0 : UF.map((FF => {
          var LF;
          let [EF, VF, UF] = FF;
          const ZF = VF < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            rF = QZ(UF, null === (LF = HF.get(EF)) || void 0 === LF ? void 0 : LF.Ar);
          return (0, HU.jsxs)("li", {
            className: HV()("Baf2Recipe Baf2FarmDrop", {
              Voided: !rF
            }),
            children: [(0, HU.jsx)(AU, {
              item: EF,
              amount: 1
            }), (0, HU.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, oV.i)(pF, EF)
            }), (0, HU.jsx)("span", {
              className: "Baf2FarmRate",
              children: pF(ZF, {
                amount: String(VF)
              })
            }), (0, HU.jsx)("button", {
              type: "button",
              className: HV()("Baf2FarmToggle SmallTextBold", {
                Kept: rF
              }),
              "aria-pressed": rF,
              onClick: () => {
                NF(new Map(HF).set(EF, {
                  Ar: !rF,
                  atMs: Date.now()
                })), uF.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [yF[0], yF[1], yF[2]],
                  baf2FarmVoidItem: EF
                })
              },
              children: pF(rF ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, EF)
        })))]
      })
    }
    var RZ;
    const qZ = String(null !== (RZ = RL.Synthesizer.waterPerOp) && void 0 !== RZ ? RZ : 0);

    function gZ(FF) {
      let {
        kL: LF,
        taught: yF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), UF = vZ(), [ZF, pF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        null !== ZF && yF === ZF && pF(null)
      }), [ZF, yF]);
      const uF = null !== ZF && void 0 !== ZF ? ZF : yF;
      let HF = VF("buildAFactory2Game:synthPick");
      return null !== uF && (HF = VF("buildAFactory2Game:synthGrows", {
        name: (0, oV.i)(VF, uF),
        input: (0, oV.i)(VF, JL),
        water: qZ
      })), (0, HU.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, HU.jsx)("div", {
          className: HV()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === uF
          }),
          children: HF
        }), (0, HU.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: GL.map(((FF, yF) => {
            const EF = (0, oV.i)(VF, FF),
              ZF = FF === uF;
            return (0, HU.jsx)("li", {
              children: (0, HU.jsx)("button", {
                type: "button",
                className: HV()("Baf2SynthTile", {
                  Selected: ZF
                }),
                title: EF,
                "aria-label": EF,
                "aria-pressed": ZF,
                onClick: () => {
                  ZF || (pF(FF), UF.send("baf2Synth", {
                    baf2SynthAt: [LF[0], LF[1], LF[2]],
                    baf2SynthChoice: yF
                  }))
                },
                children: (0, HU.jsx)(GV.d, {
                  itemName: FF,
                  amount: 0
                })
              })
            }, FF)
          }))
        })]
      })
    }
    const fZ = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function tZ(FF) {
      let {
        kind: LF,
        tier: yF,
        coupled: EF,
        level: VF,
        slot: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), uF = EL(gL);
      if (!EF && null !== yF && yF < uF) return (0, HU.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, HU.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, HU.jsx)(JV.b, {
            name: "lock"
          })
        }), (0, HU.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: ZF("buildAFactory2Game:upgradeLocked")
        }), (0, HU.jsx)("span", {
          className: "Baf2TierTag",
          children: ZF("buildAFactory2Game:tierTag", {
            tier: String(uF)
          })
        })]
      });
      const HF = function(FF, LF) {
          if (pF() && "Crusher" !== FF && null !== LF) {
            if (XZ(tL, LF)) return {
              item: tL,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (XZ(fL, LF)) return {
              item: fL,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: gL,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(LF, yF),
        NF = ZF(EF ? fZ[VF - 1] : HF.emptyKey),
        rF = null !== yF ? function(FF, LF, yF, EF) {
          if (!pF() || !yF || "Crusher" === FF || LF < 10) return null;
          const VF = EL(tL);
          if (EF < 3 && VF > 1 && (2 === EF || LF >= VF)) return {
            tier: VF,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const UF = EL(fL);
          if (1 === EF && UF > 1) return {
            tier: UF,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(LF, yF, EF, VF) : null;
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2UpgradeSocket", {
          Fitted: EF
        }),
        children: [(0, HU.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [EF && UF, !EF && (0, HU.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, HU.jsx)(GV.d, {
              itemName: HF.item,
              amount: 0
            })
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, HU.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: ZF("buildAFactory2Game:upgradeTitle")
          }), (0, HU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: NF
          }), EF && VF >= 2 && "Crusher" === LF && (0, HU.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: ZF("buildAFactory2Game:couplerCrusherHint")
          }), rF && null !== yF && yF < rF.tier && (0, HU.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, HU.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, HU.jsx)(JV.b, {
                name: "lock"
              })
            }), ZF(rF.lockedKey), (0, HU.jsx)("span", {
              className: "Baf2TierTag",
              children: ZF("buildAFactory2Game:tierTag", {
                tier: String(rF.tier)
              })
            })]
          }), rF && null !== yF && yF >= rF.tier && (0, HU.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: ZF(rF.nextKey)
          })]
        })]
      })
    }

    function XZ(FF, LF) {
      const yF = EL(FF);
      return yF > 1 && LF >= yF
    }
    var kZ = yF(9686);
    const PZ = (0, UL.F)(RL.Condenser, RL.Condenser.fluidMade),
      nZ = .05;
    class IZ extends pZ.c {}

    function DZ(FF) {
      return VU(FF, "")
    }

    function WZ(FF, LF, yF) {
      return FF(LF ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: yF
      })
    }

    function KZ(FF, LF, yF, EF) {
      return yF <= nZ && EF <= nZ ? null : EF <= nZ || yF <= nZ ? WZ(FF, LF, EF <= nZ ? VU(yF, "+") : VU(EF, "\u2212")) : FF(LF ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: DZ(yF),
        used: DZ(EF)
      })
    }

    function cZ(FF, LF) {
      return Math.min(100, 100 * FF / Math.max(1, LF))
    }

    function mZ(FF) {
      let {
        stored: LF,
        cap: yF,
        netPerS: EF,
        rates: VF,
        cryo: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), pF = function(FF, LF, yF, EF) {
        return yF <= 0 ? FF("buildAFactory2Game:waterNoStorage") : LF >= yF ? FF("buildAFactory2Game:powerFull") : EF > nZ ? FF("buildAFactory2Game:powerFullIn", {
          time: pU(FF, (yF - LF) / EF)
        }) : EF < -.05 ? LF <= 0 ? FF("buildAFactory2Game:waterEmpty") : FF("buildAFactory2Game:powerEmptyIn", {
          time: pU(FF, LF / -EF)
        }) : FF("buildAFactory2Game:powerSteady")
      }(ZF, LF, yF, EF), uF = yF > 0 && LF < yF && Math.abs(EF) <= nZ, HF = ZF(UF ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), NF = null !== VF ? `${VF} \xb7 ${pF}` : uF ? HF : `${HF} \xb7 ${pF}`;
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, HU.jsx)("div", {
            style: {
              width: `${cZ(LF,yF)}%`
            }
          })
        }), (0, HU.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, HU.jsx)("span", {
            children: yF > 0 && ZF("buildAFactory2Game:powerStored", {
              stored: (0, UL.P)(LF),
              cap: (0, UL.P)(yF)
            })
          }), (0, HU.jsx)("span", {
            className: HV()("Baf2WaterNet", {
              Draining: EF < -.05
            }),
            children: NF
          })]
        })]
      })
    }

    function hZ(FF) {
      let {
        water: LF,
        at: yF,
        side: EF = null
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), UF = vZ(), [ZF, pF, uF] = LF;
      return (0, HU.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, HU.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: VF(null === EF ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${EF}`)
          }), (0, HU.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              UF.send(UL.A, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [yF[0], yF[1], yF[2]],
                baf2WaterOpenCryo: "cryoOut" === EF
              })
            },
            children: VF("buildAFactory2Game:waterDetails")
          })]
        }), (0, HU.jsx)(mZ, {
          stored: ZF,
          cap: pF,
          netPerS: uF,
          rates: WZ(VF, "cryoOut" === EF, VU(Math.abs(uF), uF < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === EF
        })]
      })
    }

    function zZ(FF, LF) {
      var yF, EF, VF;
      const UF = !0 === LF.baf2WaterCryo,
        ZF = null !== (yF = null === (EF = LF.baf2WaterMakers.find((FF => FF[0] === (UF ? UL.e : "Condenser")))) || void 0 === EF ? void 0 : EF[1]) && void 0 !== yF ? yF : 0,
        pF = [],
        uF = (LF, yF, EF) => {
          LF > 0 && pF.push(FF(1 === LF ? yF : EF, {
            count: String(LF)
          }))
        };
      return UF ? uF(ZF, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : uF(ZF, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), uF(null !== (VF = LF.baf2WaterPipes) && void 0 !== VF ? VF : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), uF(LF.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), pF.join(" \xb7 ")
    }

    function BZ(FF, LF) {
      if (!0 === LF.baf2WaterCryo) return function(FF, LF) {
        const yF = RL[UL.e];
        switch (LF.baf2WaterThis) {
          case "pipe":
            return {
              text: FF("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: FF("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var EF;
            const [VF, UF] = null !== (EF = LF.baf2WaterThisRates) && void 0 !== EF ? EF : [(0, UL.F)(yF, yF.cryoMade), (0, UL.F)(yF, yF.powerPerOp)];
            return !0 === LF.baf2WaterDriven ? {
              text: FF("buildAFactory2Game:cryoThisMixerDriven", {
                rate: DZ(VF)
              }),
              bad: !1
            } : {
              text: FF("buildAFactory2Game:cryoThisMixer", {
                rate: DZ(VF),
                power: DZ(UF)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: FF("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(FF, LF);
      const yF = !0 === LF.baf2WaterDriven,
        EF = RL.Condenser;
      switch (LF.baf2WaterThis) {
        case "pipe":
          return {
            text: FF("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: FF("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: FF("buildAFactory2Game:waterThisTank", {
              tank: (0, UL.P)(UL.s),
              cap: (0, UL.P)(LF.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var VF;
          const [UF, ZF] = null !== (VF = LF.baf2WaterThisRates) && void 0 !== VF ? VF : [PZ, (0, UL.F)(EF, EF.powerPerOp)];
          return yF ? {
            text: FF("buildAFactory2Game:waterThisCondenserDriven", {
              rate: DZ(UF)
            }),
            bad: !1
          } : {
            text: FF("buildAFactory2Game:waterThisCondenser", {
              rate: DZ(UF),
              power: DZ(ZF)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: FF("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function oZ(FF, LF) {
      const yF = LF.baf2WaterMakers.some((FF => !0 === FF[5]));
      if (!0 === LF.baf2WaterCryo) {
        const EF = LF.baf2WaterUsedPerS - LF.baf2WaterMadePerS,
          VF = yF || EF <= nZ ? 0 : (0, UL.B)(EF);
        return 0 === VF ? null : VF > 1 ? FF("buildAFactory2Game:cryoNextMixers", {
          mixers: String(VF)
        }) : FF("buildAFactory2Game:cryoNextOne")
      }
      const EF = yF ? null : function(FF, LF) {
        const yF = LF - FF;
        return yF <= nZ ? null : Math.ceil(yF / PZ)
      }(LF.baf2WaterMadePerS, LF.baf2WaterUsedPerS);
      return null === EF ? null : EF > 1 ? FF("buildAFactory2Game:waterNextCondensers", {
        condensers: String(EF)
      }) : FF("buildAFactory2Game:waterNextOne")
    }

    function sZ(FF) {
      let {
        item: LF,
        label: yF,
        note: EF,
        value: VF,
        dim: UF,
        bad: ZF
      } = FF;
      return (0, HU.jsxs)("li", {
        className: HV()("Baf2WaterRow", {
          Dim: UF,
          Bad: ZF
        }),
        children: [(0, HU.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, HU.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, HU.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: yF
          }), EF && (0, HU.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: EF
          })]
        }), (0, HU.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: VF
        })]
      })
    }

    function SZ(FF) {
      return kZ.g[FF] ? FF : "Reactor Port"
    }

    function lZ(FF) {
      let {
        message: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), EF = !0 === LF.baf2WaterCryo, VF = (FF, LF) => WZ(yF, EF, VU(FF, LF));
      return (0, HU.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, HU.jsxs)("section", {
          children: [(0, HU.jsxs)("h3", {
            children: [yF("buildAFactory2Game:waterMakes"), (0, HU.jsx)("span", {
              children: VF(LF.baf2WaterMadePerS, "+")
            })]
          }), (0, HU.jsxs)("ul", {
            children: [0 === LF.baf2WaterMakers.length && (0, HU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: yF(EF ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), LF.baf2WaterMakers.map((FF => {
              let [LF, EF, UF, ZF, pF, uF] = FF;
              const HF = yF("buildAFactory2Game:powerRunning", {
                amount: String(UF)
              });
              let NF = pF > 0 ? yF("buildAFactory2Game:waterMakerPower", {
                running: HF,
                power: DZ(pF)
              }) : HF;
              return uF && (NF = yF(0 === UF && ZF <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, HU.jsx)(sZ, {
                item: LF,
                label: `${(0,oV.i)(yF,LF)} \xd7${EF}`,
                note: NF,
                value: UF > 0 || uF && ZF > 0 ? VF(ZF, "+") : yF("buildAFactory2Game:powerIdle"),
                dim: 0 === UF && !uF,
                bad: uF
              }, LF)
            }))]
          })]
        }), (0, HU.jsxs)("section", {
          children: [(0, HU.jsxs)("h3", {
            children: [yF("buildAFactory2Game:waterUses"), (0, HU.jsx)("span", {
              children: VF(LF.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, HU.jsxs)("ul", {
            children: [0 === LF.baf2WaterUsers.length && (0, HU.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: yF(EF ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), LF.baf2WaterUsers.map((FF => {
              let [LF, EF, UF, ZF] = FF;
              const pF = kZ.g[LF] ? (0, oV.i)(yF, LF) : LF;
              return (0, HU.jsx)(sZ, {
                item: SZ(LF),
                label: EF > 1 ? `${pF} \xd7${EF}` : pF,
                note: ZF ? yF("buildAFactory2Game:waterPortFirst") : void 0,
                value: UF > 0 ? VF(UF, "\u2212") : yF("buildAFactory2Game:powerIdle"),
                dim: 0 === UF
              }, LF)
            }))]
          })]
        })]
      })
    }

    function OZ(FF) {
      var LF, yF, EF, VF, UF;
      let {
        store: ZF,
        close: pF
      } = FF;
      const {
        t: uF
      } = (0, CV.H)(), HF = (0, pZ.e)(ZF), NF = null !== (LF = null === HF || void 0 === HF ? void 0 : HF.baf2WaterStored) && void 0 !== LF ? LF : 0, rF = null !== (yF = null === HF || void 0 === HF ? void 0 : HF.baf2WaterCap) && void 0 !== yF ? yF : 0, AF = null !== (EF = null === HF || void 0 === HF ? void 0 : HF.baf2WaterMadePerS) && void 0 !== EF ? EF : 0, CF = null !== (VF = null === HF || void 0 === HF ? void 0 : HF.baf2WaterUsedPerS) && void 0 !== VF ? VF : 0, JF = null !== (UF = null === HF || void 0 === HF ? void 0 : HF.baf2WaterNetPerS) && void 0 !== UF ? UF : AF - CF, GF = HF && BZ(uF, HF), eF = HF && oZ(uF, HF), bF = !0 === (null === HF || void 0 === HF ? void 0 : HF.baf2WaterCryo);
      return (0, HU.jsx)(UZ.c, {
        close: pF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== HF && rF <= 0 ? (0, HU.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, HU.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, HU.jsx)(GV.d, {
                  itemName: bF ? Vy.f : UL.k,
                  amount: 0
                })
              }), (0, HU.jsxs)("div", {
                children: [(0, HU.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: uF(bF ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), HF && (0, HU.jsx)("p", {
                  children: zZ(uF, HF)
                })]
              })]
            }), (0, HU.jsx)(ZZ.h, {
              onClick: pF
            })]
          }), HF && GF && (0, HU.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, HU.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, HU.jsx)(mZ, {
                stored: NF,
                cap: rF,
                netPerS: JF,
                cryo: bF,
                rates: KZ(uF, bF, AF, CF)
              })
            }), (0, HU.jsx)("div", {
              className: HV()("Baf2WaterThis", {
                Bad: GF.bad
              }),
              children: GF.text
            }), HF.baf2WaterDriven && (0, HU.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, HU.jsx)(JV.b, {
                name: "bolt"
              }), uF(bF ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), eF && (0, HU.jsx)("p", {
              className: "Baf2WaterNext",
              children: eF
            }), (0, HU.jsx)(lZ, {
              message: HF
            })]
          })]
        })
      })
    }

    function jZ(FF) {
      let {
        requests: LF,
        children: yF
      } = FF;
      return (0, HU.jsx)(bZ.Provider, {
        value: LF,
        children: (0, HU.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: FF => {
            FF.repeat && "Enter" === FF.key && (FF.preventDefault(), FF.stopPropagation())
          },
          children: yF
        })
      })
    }
    class YZ {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(FF, LF) {
        const yF = this.get(FF);
        yF && null === LF.opLeftMs && null === LF.fuelLeftMs && LF.status === yF.status ? LF = {
          ...LF,
          opLeftMs: yF.opLeftMs,
          fuelLeftMs: yF.fuelLeftMs,
          burning: yF.burning
        } : this.updates++, this.pos = FF, this.view = LF;
        for (const EF of this.listeners) EF()
      }
      get(FF) {
        return null !== this.pos && this.pos[0] === FF[0] && this.pos[1] === FF[1] && this.pos[2] === FF[2] ? this.view : null
      }
      forget(FF) {
        null !== this.get(FF) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function xZ(FF, LF, yF, EF) {
      return "noFuel" === LF && EF && !jL(RL[FF]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === LF && !0 === (null === yF || void 0 === yF ? void 0 : yF.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === LF && !0 === (null === yF || void 0 === yF ? void 0 : yF.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === LF && !0 === (null === yF || void 0 === yF ? void 0 : yF.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === LF && !0 === (null === yF || void 0 === yF ? void 0 : yF.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : TZ(LF, yF) ? "buildAFactory2Game:machineStatus_noInputShort" : function(FF, LF) {
        const yF = RL[FF];
        if ("noFuel" === LF && void 0 !== yF.fuels) return jL(yF) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (yF.mobFarm && ("noInput" === LF || "badInput" === LF)) return `buildAFactory2Game:machineStatus_${LF}MobFarm`;
        if ("outputFull" === LF && (void 0 !== yF.table || yF.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === LF && KL(yF)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== yF.cryoMade && ("noInput" === LF || "noOutlet" === LF || "fluidFull" === LF)) return `buildAFactory2Game:machineStatus_${LF}Mixer`;
        return `buildAFactory2Game:machineStatus_${LF}`
      }(FF, LF)
    }

    function TZ(FF, LF) {
      return "noInput" === FF && null !== LF && void 0 !== LF && LF.input && LF.inputShort ? {
        input: LF.input,
        short: LF.inputShort
      } : null
    }

    function iZ(FF) {
      return NV(FF) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== FF.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function dZ(FF) {
      const LF = (0, oF.od)(FF);
      return `Baf2Pane Baf2Pane${LF.charAt(0).toUpperCase()}${LF.slice(1)}`
    }

    function Fp(FF, LF) {
      const [yF, VF] = (0, EF.useState)((() => FF.get(LF)));
      return (0, EF.useEffect)((() => {
        VF(FF.get(LF));
        const yF = FF.subscribe((() => {
          VF(FF.get(LF))
        }));
        return () => {
          yF(), FF.forget(LF)
        }
      }), [FF, ...LF]), yF
    }

    function Lp(FF, LF, yF, EF) {
      const VF = RL[FF],
        UF = LF && VF.couplable ? nL(VF, yF) : VF,
        ZF = null !== EF && SL(UF) ? function(FF, LF) {
          var yF;
          return null !== (yF = null !== LF && SL(FF) ? TL[LF] : void 0) && void 0 !== yF ? yF : FF.opMs
        }(UF, iL(EF)) : UF.opMs;
      return ZF === UF.opMs ? UF : {
        ...UF,
        opMs: ZF
      }
    }

    function yp(FF) {
      let {
        running: LF,
        opMs: yF,
        opLeftMs: EF,
        updateCount: VF
      } = FF;
      return (0, HU.jsx)("div", {
        className: HV()("Baf2MachineProgress", {
          Running: LF
        }),
        children: (0, HU.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: yF / 1e3 + "s",
            animationDelay: null === EF ? void 0 : (EF - yF) / 1e3 + "s"
          }
        }, VF)
      })
    }

    function Ep(FF) {
      let {
        running: LF,
        leftMs: yF,
        periodMs: EF,
        updateCount: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), ZF = Math.min(Math.max(null !== yF && void 0 !== yF ? yF : 0, 0), EF), pF = LF && ZF > 0, uF = UF("buildAFactory2Game:machineBarFuel");
      return (0, HU.jsx)("div", {
        className: HV()("Baf2FuelBurn", {
          Draining: pF
        }),
        role: "img",
        title: uF,
        "aria-label": uF,
        children: (0, HU.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: pF ? {
            animationDuration: EF / 1e3 + "s",
            animationDelay: (ZF - EF) / 1e3 + "s"
          } : {
            transform: `scaleY(${ZF/EF})`
          }
        }, VF)
      })
    }

    function Vp(FF, LF, yF) {
      let [EF, VF] = yF;
      const UF = 1 !== EF ? AV(LF) : null;
      return {
        amount: EF,
        have: VF,
        item: FF(UF || (0, oV.e)(LF))
      }
    }

    function Up(FF) {
      return SL(FF) ? "buildAFactory2Game:machineBarMining" : lL(FF) ? "buildAFactory2Game:machineBarCutting" : void 0 !== FF.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Zp(FF) {
      var LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF, CF, JF, GF, eF, bF, vF, QF;
      let {
        kind: MF,
        kL: wF,
        store: aF,
        power: RF,
        renderSlot: qF
      } = FF;
      const {
        t: gF
      } = (0, CV.H)(), fF = Fp(aF, wF), tF = RL[MF], XF = null !== (LF = null === fF || void 0 === fF ? void 0 : fF.coupled) && void 0 !== LF && LF, kF = null !== (yF = null === fF || void 0 === fF ? void 0 : fF.couplerLevel) && void 0 !== yF ? yF : 1, PF = Lp(MF, XF, kF, null !== (EF = null === fF || void 0 === fF || null === (VF = fF.dug) || void 0 === VF ? void 0 : VF.item) && void 0 !== EF ? EF : null), nF = null !== (UF = null === fF || void 0 === fF ? void 0 : fF.status) && void 0 !== UF ? UF : null, IF = null !== (ZF = null === fF || void 0 === fF ? void 0 : fF.power) && void 0 !== ZF ? ZF : null, DF = null !== (pF = null === fF || void 0 === fF ? void 0 : fF.opLeftMs) && void 0 !== pF ? pF : null, WF = null !== (uF = null === fF || void 0 === fF ? void 0 : fF.dug) && void 0 !== uF ? uF : null, KF = null !== WF && SL(tF) ? TL[null !== (HF = iL(WF.item)) && void 0 !== HF ? HF : ""] : void 0, cF = void 0 === KF ? null : 6e4 / KF, mF = null !== (NF = null === fF || void 0 === fF ? void 0 : fF.powerCap) && void 0 !== NF ? NF : 4e3, hF = null !== (rF = null === fF || void 0 === fF ? void 0 : fF.tier) && void 0 !== rF ? rF : null, zF = void 0 !== PF.powerMade, BF = null !== tF.fuelSlot ? qF(tF.fuelSlot) : null, oF = PL(tF), sF = !XF && !0 === (null === fF || void 0 === fF ? void 0 : fF.fuelFed), SF = !XF && !0 === (null === fF || void 0 === fF ? void 0 : fF.fuelFeeds), lF = null !== tF.fuelSlot && !XF, OF = null !== (AF = null === fF || void 0 === fF ? void 0 : fF.fuelLeftMs) && void 0 !== AF ? AF : null, jF = function(FF, LF, yF) {
        var EF;
        const VF = null === LF ? void 0 : YL[LF];
        return Math.max(null !== (EF = null !== VF && void 0 !== VF ? VF : yF) && void 0 !== EF ? EF : 0, FF.opMs)
      }(PF, null !== (CF = null === fF || void 0 === fF ? void 0 : fF.burning) && void 0 !== CF ? CF : null, OF), YF = null !== (JF = null === fF || void 0 === fF ? void 0 : fF.fuelKeep) && void 0 !== JF ? JF : null, xF = null === nF ? null : xZ(MF, nF, fF, sF), TF = null === nF ? null : TZ(nF, fF);
      return (0, HU.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, HU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: gF((0, oV.e)(MF))
          }), WF && (0, HU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [gF("Tree Cutter" === MF ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, HU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, HU.jsx)(GV.d, {
                itemName: WF.item,
                amount: 0
              })
            }), (0, HU.jsx)(eV.b, {
              text: WF.name
            })]
          }), null !== cF && (0, HU.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: gF("buildAFactory2Game:machineDigsFixed", {
              perMin: String(cF)
            })
          }), (null === fF || void 0 === fF ? void 0 : fF.field) && (0, HU.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, HU.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, HU.jsx)(GV.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), gF("buildAFactory2Game:machineField", {
              planted: String(fF.field[0]),
              ripe: String(fF.field[1])
            })]
          }), (0, HU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, HU.jsxs)("div", {
              className: HV()("Baf2MachineColumn", {
                Baf2Burns: lF
              }),
              children: [null !== PF.inputSlot && (0, HU.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, HU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gF(iZ(PF))
                }), qF(PF.inputSlot)]
              }), null !== tF.fuelSlot && !XF && (0, HU.jsxs)("div", {
                className: HV()("Baf2MachineSlot", {
                  Baf2FuelFed: sF
                }),
                children: [(0, HU.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [sF && (0, HU.jsx)(JV.b, {
                    name: "fire"
                  }), gF("buildAFactory2Game:machineFuel")]
                }), (0, HU.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, HU.jsx)(Ep, {
                    running: "running" === nF,
                    leftMs: OF,
                    periodMs: jF,
                    updateCount: aF.updateCount
                  }), BF]
                })]
              }), null !== tF.fuelSlot && XF && (0, HU.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, HU.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gF("buildAFactory2Game:machineFuel")
                }), (0, HU.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: gF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": gF("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, HU.jsx)(JV.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, HU.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, HU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gF(Up(PF))
              }), (0, HU.jsx)(yp, {
                running: "running" === nF,
                opMs: PF.opMs,
                opLeftMs: DF,
                updateCount: aF.updateCount
              })]
            }), PF.outputSlots.length > 0 && (0, HU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, HU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gF("buildAFactory2Game:machineOutput")
              }), (0, HU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: PF.outputSlots.map((FF => (0, HU.jsx)("div", {
                  children: qF(FF)
                }, FF)))
              })]
            }), null !== IF && zF && (0, HU.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, HU.jsx)("div", {
                style: {
                  height: 100 * IF / mF + "%"
                }
              })
            })]
          }), lF && null !== YF && (0, HU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, HU.jsx)(JV.b, {
              name: "arrows-rotate"
            }), gF(lL(PF) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(YF)
            })]
          }), (sF || SF) && (0, HU.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, HU.jsx)(JV.b, {
              name: "fire"
            }), gF(sF ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), tF.couplable && (0, HU.jsx)(tZ, {
            kind: MF,
            tier: hF,
            coupled: XF,
            level: kF,
            slot: oF === tF.fuelSlot ? BF : null !== oF ? qF(oF) : null
          }), null !== IF && !zF && !0 === (null === fF || void 0 === fF ? void 0 : fF.reactorPowered) && (0, HU.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: gF("buildAFactory2Game:machineReactorPowered")
          }), null !== IF && !zF && !0 !== (null === fF || void 0 === fF ? void 0 : fF.reactorPowered) && (0, HU.jsx)(CZ, {
            stored: IF,
            cap: mF,
            rates: null !== (GF = null === fF || void 0 === fF ? void 0 : fF.powerRates) && void 0 !== GF ? GF : null
          }), (null === fF || void 0 === fF ? void 0 : fF.water) && (0, HU.jsx)(hZ, {
            water: fF.water,
            at: wF,
            side: fF.cryo ? "waterIn" : null
          }), (null === fF || void 0 === fF ? void 0 : fF.cryo) && (0, HU.jsx)(hZ, {
            water: fF.cryo,
            at: wF,
            side: "cryoOut"
          }), null !== fF && void 0 !== fF && fF.inertCoupler ? (0, HU.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: gF("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, oV.i)(gF, fF.inertCoupler)
            })
          }) : null !== xF && (0, HU.jsx)("div", {
            className: HV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== nF
            }),
            children: gF(xF, TF ? Vp(gF, TF.input, TF.short) : void 0)
          })]
        }), (0, HU.jsxs)("div", {
          className: HV()("Baf2MachineSide", {
            Baf2SynthSide: KL(tF)
          }),
          children: [KL(tF) && (0, HU.jsx)(gZ, {
            kL: wF,
            taught: null !== (eF = null === fF || void 0 === fF ? void 0 : fF.taught) && void 0 !== eF ? eF : null
          }, wF.join(",")), zF && (0, HU.jsx)(GZ, {
            kind: MF,
            def: PF,
            kL: wF,
            power: RF,
            stored: null !== IF && void 0 !== IF ? IF : 0,
            cap: mF
          }), iF(tF) && (0, HU.jsx)(aZ, {
            kL: wF,
            input: null !== (bF = null === fF || void 0 === fF ? void 0 : fF.input) && void 0 !== bF ? bF : null,
            drops: null !== (vF = null === fF || void 0 === fF ? void 0 : fF.farm) && void 0 !== vF ? vF : null,
            seconds: String(PF.opMs / 1e3)
          }), !zF && !iF(tF) && !KL(tF) && (0, HU.jsx)(zU, {
            kind: MF,
            def: PF,
            input: null !== (QF = null === fF || void 0 === fF ? void 0 : fF.input) && void 0 !== QF ? QF : null,
            tier: null !== hF && void 0 !== hF ? hF : 1,
            noSeeds: !0 === (null === fF || void 0 === fF ? void 0 : fF.noSeeds),
            doubleRelay: !0 === (null === fF || void 0 === fF ? void 0 : fF.doubleRelay)
          })]
        })]
      })
    }

    function pp(FF, LF, yF, EF) {
      var VF;
      const UF = RL[FF],
        ZF = [UF.inputSlot, UF.fuelSlot, ...null !== (VF = UF.inputSlots) && void 0 !== VF ? VF : []].filter((FF => null !== FF));
      return {
        render: VF => {
          let {
            kL: UF,
            renderSlot: ZF
          } = VF;
          return (0, HU.jsx)(jZ, {
            requests: EF,
            children: (0, HU.jsx)(Zp, {
              kind: FF,
              kL: UF,
              store: LF,
              power: yF,
              renderSlot: ZF
            })
          })
        },
        quickMoveRange: ZF.length > 0 ? [Math.min(...ZF), Math.max(...ZF) + 1] : [0, 0],
        className: dZ(FF)
      }
    }
    const Hp = "Assembler";

    function Np(FF) {
      var LF, yF, EF, VF, UF, ZF, pF, uF, HF;
      let {
        kL: NF,
        store: rF,
        renderSlot: AF
      } = FF;
      const {
        t: CF
      } = (0, CV.H)(), JF = Fp(rF, NF), GF = null !== (LF = null === JF || void 0 === JF ? void 0 : JF.tier) && void 0 !== LF ? LF : 1, eF = null !== (yF = null === JF || void 0 === JF ? void 0 : JF.taught) && void 0 !== yF ? yF : null, bF = zL(Hp, {
        coupled: !1,
        taught: eF
      }), vF = null !== (EF = bF.bench) && void 0 !== EF ? EF : null, QF = null !== (VF = null === JF || void 0 === JF ? void 0 : JF.status) && void 0 !== VF ? VF : null, MF = null !== (UF = null === JF || void 0 === JF ? void 0 : JF.power) && void 0 !== UF ? UF : null, wF = null !== (ZF = null === JF || void 0 === JF ? void 0 : JF.powerCap) && void 0 !== ZF ? ZF : 4e3;
      return (0, HU.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, HU.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: CF((0, oV.e)(Hp))
          }), vF && (0, HU.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [CF("buildAFactory2Game:benchMakes"), (0, HU.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, HU.jsx)(GV.d, {
                itemName: vF.output,
                amount: 0
              })
            }), (null === JF || void 0 === JF ? void 0 : JF.taughtName) && (0, HU.jsx)(eV.b, {
              text: JF.taughtName
            }), vF.outputAmount > 1 && (0, HU.jsxs)("span", {
              children: ["\xd7", vF.outputAmount]
            })]
          }), !vF && (0, HU.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: CF("buildAFactory2Game:benchTeachHint")
          }), (0, HU.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, HU.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (pF = bF.inputSlots) && void 0 !== pF ? pF : []).map(((FF, LF) => {
                const yF = null === vF || void 0 === vF ? void 0 : vF.inputs[LF];
                return (0, HU.jsxs)("div", {
                  className: HV()("Baf2BenchInput", {
                    Spare: !yF
                  }),
                  children: [(0, HU.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [AF(FF), yF && (0, HU.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, HU.jsx)(GV.d, {
                        itemName: yF.item,
                        amount: 0
                      })
                    })]
                  }), (0, HU.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: yF ? `\xd7${yF.amount}` : "\xa0"
                  })]
                }, FF)
              }))
            }), (0, HU.jsx)(yp, {
              running: "running" === QF,
              opMs: bF.opMs,
              opLeftMs: null !== (uF = null === JF || void 0 === JF ? void 0 : JF.opLeftMs) && void 0 !== uF ? uF : null,
              updateCount: rF.updateCount
            }), (0, HU.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, HU.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: CF("buildAFactory2Game:machineOutput")
              }), (0, HU.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: bF.outputSlots.map((FF => (0, HU.jsx)("div", {
                  children: AF(FF)
                }, FF)))
              })]
            })]
          }), null !== MF && (0, HU.jsx)(CZ, {
            stored: MF,
            cap: wF,
            rates: null !== (HF = null === JF || void 0 === JF ? void 0 : JF.powerRates) && void 0 !== HF ? HF : null
          }), null !== QF && (0, HU.jsx)("div", {
            className: HV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== QF
            }),
            children: CF(xZ(Hp, QF, JF, !1))
          }), vF && vF.inputs.length > 1 && (0, HU.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: CF("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, HU.jsx)(oU, {
            taught: eF,
            tier: GF
          }), vF && (0, HU.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: CF("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function rp(FF) {
      var LF;
      const yF = null !== (LF = RL[Hp].inputSlots) && void 0 !== LF ? LF : [];
      return {
        render: LF => {
          let {
            kL: yF,
            renderSlot: EF
          } = LF;
          return (0, HU.jsx)(Np, {
            kL: yF,
            store: FF,
            renderSlot: EF
          })
        },
        quickMoveRange: [Math.min(...yF), Math.max(...yF) + 1],
        className: dZ(Hp)
      }
    }
    var Ap = yF(104),
      Cp = yF(1374),
      Jp = yF(3889);
    const Gp = 600,
      ep = .5,
      bp = 4,
      vp = 1200,
      Qp = 140,
      Mp = 100,
      wp = 32,
      ap = 16,
      Rp = 100.5,
      qp = 90,
      gp = 1.5,
      fp = 50;

    function tp(FF) {
      switch (My(FF)) {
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
    const Xp = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function kp(FF) {
      const LF = Math.ceil(60 * FF / Mp);
      return {
        fuel: Math.max(wp, LF),
        waste: Math.max(ap, LF)
      }
    }

    function Pp(FF, LF, yF) {
      const [EF, VF, UF] = [FF - 2, LF - 2, yF - 2];
      return 2 * (EF * VF + VF * UF + UF * EF) * Qp
    }

    function np(FF, LF, yF) {
      return Math.max(0, FF - 2) * Math.max(0, LF - 2) * Math.max(0, yF - 2)
    }

    function Ip(FF, LF) {
      const [yF, EF, VF] = FF, UF = yF * EF * VF, ZF = new Float32Array(UF);
      let pF = 0,
        uF = 0,
        HF = 0,
        NF = 0,
        rF = 0;
      const AF = (FF, UF, ZF) => FF < 0 || FF >= yF || UF < 0 || UF >= EF || ZF < 0 || ZF >= VF ? 0 : LF[(UF * VF + ZF) * yF + FF];
      for (let eF = 0; eF < EF; eF++)
        for (let FF = 0; FF < VF; FF++)
          for (let EF = 0; EF < yF; EF++) {
            const UF = (eF * VF + FF) * yF + EF,
              CF = LF[UF];
            if (1 === CF) {
              pF++;
              let LF = 0;
              for (const [yF, VF, UF] of Xp) {
                const ZF = AF(EF + yF, eF + VF, FF + UF);
                1 !== ZF && 2 !== ZF || LF++
              }
              ZF[UF] = Gp * (1 + ep * Math.min(LF, bp)), NF += ZF[UF]
            } else if (2 === CF) uF++;
            else if (3 === CF) {
              HF++;
              Xp.some((LF => {
                let [yF, VF, UF] = LF;
                return 1 === AF(EF + yF, eF + VF, FF + UF)
              })) && (rF += vp)
            }
          }
      const CF = Pp(yF + 2, EF + 2, VF + 2),
        JF = Math.min(NF, rF, CF),
        GF = pF > 0 ? NF * Mp / pF : 0;
      return {
        rods: pF,
        graphite: uF,
        channels: HF,
        fuelHeat: NF,
        cooling: rF,
        size: CF,
        max: JF,
        vol: UF,
        powerPerUnit: GF,
        pelletsPerMin: GF > 0 ? JF / GF * 60 : 0,
        waterPerS: JF * UL.q,
        rodHeat: ZF
      }
    }
    const Dp = 0,
      Wp = 1,
      Kp = 6,
      cp = 7,
      mp = 8;

    function hp(FF, LF) {
      const [yF, EF, VF] = FF, UF = new Uint8Array(yF * EF * VF), ZF = (FF, UF, ZF) => FF < 0 || FF >= yF || UF < 0 || UF >= EF || ZF < 0 || ZF >= VF ? 0 : LF[(UF * VF + ZF) * yF + FF];
      for (let pF = 0; pF < EF; pF++)
        for (let FF = 0; FF < VF; FF++)
          for (let EF = 0; EF < yF; EF++) {
            const uF = (pF * VF + FF) * yF + EF,
              HF = LF[uF];
            if (1 === HF) {
              let LF = 0;
              for (const [yF, VF, UF] of Xp) {
                const uF = ZF(EF + yF, pF + VF, FF + UF);
                LF += 1 === uF || 2 === uF ? 1 : 0
              }
              UF[uF] = Wp + Math.min(LF, bp)
            } else if (3 === HF) {
              const LF = Xp.some((LF => {
                let [yF, VF, UF] = LF;
                return 1 === ZF(EF + yF, pF + VF, FF + UF)
              }));
              UF[uF] = LF ? Kp : cp
            } else 2 === HF && (UF[uF] = mp)
          }
      return UF
    }

    function zp(FF) {
      return FF.fuelHeat <= FF.cooling && FF.fuelHeat <= FF.size ? "fuel" : FF.cooling <= FF.size ? "cooling" : "size"
    }
    const Bp = qp;

    function op(FF, LF, yF) {
      return Math.round(FF * LF * yF * 25e3 * (1 + .25 * (Math.min(FF, LF, yF) - 2)))
    }

    function sp(FF) {
      return Math.max(0, Math.min(UL.f, FF))
    }

    function Sp(FF, LF, yF) {
      const EF = LF * sp(yF);
      return FF <= 0 ? 0 : EF > 0 ? Math.min(200, 100 * FF / EF) : 200
    }

    function lp(FF, LF) {
      const yF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? gp : 1;
      return Math.min(FF.fuelHeat * yF, FF.cooling * sp(LF), FF.size * yF)
    }

    function Op(FF) {
      return 2 + FF / 10
    }
    const jp = "buildAFactory2Game:";

    function Yp(FF) {
      var LF;
      return null !== (LF = FF.baf2RxMood) && void 0 !== LF ? LF : function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const yF = [
          ["calm", 50],
          ["warm", Bp],
          ["hot", Rp]
        ];
        for (const [EF, VF] of yF)
          if (FF < VF + (EF === LF ? 3 : 0)) return EF;
        return "alarm"
      }(FF.baf2RxHeat)
    }
    const xp = 120;

    function Tp(FF) {
      const LF = FF.baf2RxState;
      if ("running" === LF && FF.baf2RxHeat > Rp) return {
        label: `${jp}rxState_tooHot`,
        tone: "bad",
        fix: `${jp}rxFix_tooHot`
      };
      switch (LF) {
        case "running":
          return {
            label: `${jp}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${jp}rxState_idle`, tone: "off", fix: `${jp}rxFix_idle`
          };
        case "scram":
          return {
            label: `${jp}rxState_scram`, tone: "off", fix: FF.baf2RxHeat < fp ? `${jp}rxFix_scramCool` : `${jp}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${jp}rxState_${LF}`, tone: "off", fix: `${jp}rxFix_${LF}`
          };
        case "melted":
          return {
            label: `${jp}rxState_melted`, tone: "bad", fix: `${jp}rxFix_melted`
          };
        default:
          return {
            label: `${jp}rxState_${LF}`, tone: "warn", fix: `${jp}rxFix_${LF}`
          }
      }
    }

    function ip(FF) {
      const [LF, yF, EF] = FF.baf2RxStats;
      return {
        fuelHeat: LF,
        cooling: yF * (FF.baf2RxCryo ? Math.max(1, sp(FF.baf2RxWater / 100)) : 1),
        size: EF
      }
    }

    function dp(FF) {
      var LF;
      const yF = "idle" === FF.baf2RxState || "running" === FF.baf2RxState && FF.baf2RxHeat <= Rp || "scram" === FF.baf2RxState && FF.baf2RxHeat < fp;
      if (0 === (FF.baf2RxFlags & BF) || !FF.baf2RxFormed || !yF) return null;
      const {
        fuelHeat: EF,
        cooling: VF,
        size: UF
      } = ip(FF), ZF = Math.min(EF, VF, UF), pF = zp({
        fuelHeat: EF,
        cooling: VF,
        size: UF
      }), uF = "cooling" === pF && !0 === FF.baf2RxCryoOpen && !FF.baf2RxCryo, HF = null !== (LF = FF.baf2RxCells) && void 0 !== LF ? LF : "", NF = ("fuel" === pF || "cooling" === pF && !0 === FF.baf2RxCryo) && HF.length > 0 && !HF.includes(String(0)), rF = uF ? "Cryo" : "scram" === FF.baf2RxState ? "Off" : "";
      return ZF < 12e3 ? {
        key: `${jp}rxGrow_${NF?"full":pF}${rF}`,
        amount: ZF
      } : null
    }

    function Fu(FF, LF) {
      return FF[0] === LF[0] && FF[1] === LF[1] && FF[2] === LF[2]
    }

    function Lu(FF) {
      return [...FF].sort(((FF, LF) => Number(LF[2] < LF[1]) - Number(FF[2] < FF[1])))
    }

    function yu(FF, LF) {
      return LF.some((LF => {
        let [yF, EF] = LF;
        return !(EF <= 0) && ["edge", "cap", "wall", "inside"].some((LF => yF === Yy(FF, LF)))
      }))
    }

    function Eu(FF, LF, yF) {
      const EF = FF.baf2RxFuel - FF.baf2RxPu > 0 ? yF : 0;
      return {
        full: FF.baf2RxWaste > LF - 3,
        fullInS: EF > 0 ? Math.max(0, LF - FF.baf2RxWaste) / EF : null
      }
    }
    const Vu = {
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

    function Uu(FF) {
      return Zu[FF]
    }
    const Zu = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function pu(FF) {
      let [LF, yF, EF] = FF;
      return Math.ceil(Pp(LF, yF, EF) * UL.q)
    }

    function uu(FF, LF) {
      return "battery" === FF ? LF[0] * LF[1] * LF[2] : function(FF) {
        let [LF, yF, EF] = FF;
        return LF * yF * EF - Math.max(0, LF - 2) * Math.max(0, yF - 2) * Math.max(0, EF - 2)
      }(LF) - 1
    }

    function Hu(FF) {
      const LF = Math.max(0, FF);
      if (LF < 10) return String(Math.round(10 * LF) / 10);
      if (LF < 1e4) return Math.round(LF).toLocaleString("en-US");
      if (LF < 1e6) return `${LF<1e5?(Math.floor(LF/100)/10).toFixed(1):Math.floor(LF/1e3)}k`;
      const yF = LF / 1e6;
      return `${yF<10?(Math.floor(100*yF)/100).toFixed(2):yF<100?(Math.floor(10*yF)/10).toFixed(1):Math.floor(yF)}M`
    }

    function Nu(FF) {
      return FF <= 0 ? "0" : FF >= 10 ? String(Math.round(FF)) : FF.toFixed(FF >= 1 ? 1 : 2)
    }

    function ru(FF) {
      const LF = By(FF, 0),
        yF = By(FF, cy(FF) - 1);
      return {
        lo: [Math.min(LF[0], yF[0]), Math.min(LF[1], yF[1]), Math.min(LF[2], yF[2])],
        hi: [Math.max(LF[0], yF[0]) + 1, Math.max(LF[1], yF[1]) + 1, Math.max(LF[2], yF[2]) + 1]
      }
    }
    const Au = "buildAFactory2Game:",
      Cu = [`${Au}colNorth`, `${Au}colEast`, `${Au}colSouth`, `${Au}colWest`];

    function Ju(FF) {
      return function(FF) {
        if (!Number.isFinite(FF)) return "";
        const LF = Math.max(1, Math.round(FF));
        if (LF < 60) return `${LF}s`;
        const yF = LF % 60;
        return 0 === yF ? LF / 60 + "m" : `${Math.floor(LF/60)}m ${yF}s`
      }(function(FF) {
        const LF = xy.FOCUS_BY_LASERS[Math.max(0, Math.min(4, FF))];
        return LF > 0 ? xy.NOVA_FOCUS / LF : 1 / 0
      }(FF))
    }

    function Gu(FF) {
      const LF = Math.abs(Math.round(FF));
      return LF < 1e3 ? Math.round(FF).toLocaleString("en-US") : LF < 1e6 ? `${LF<1e5?(FF/1e3).toFixed(1).replace(/\.0$/,""):Math.round(FF/1e3)}k` : `${(FF/1e6).toFixed(LF<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function eu(FF, LF, yF) {
      if (yE(LF) >= 0) {
        const LF = function(FF, LF) {
          return FF.find((FF => {
            let {
              focus: yF
            } = FF;
            return yF[0] === LF[0] && yF[2] === LF[2] && (LF[1] === yF[1] || LF[1] === yF[1] - 1)
          }))
        }(FF, yF);
        if (!LF) return null;
        const VF = function(FF) {
          let LF = 0,
            yF = 0;
          for (let EF = 0; EF < 4; EF++) LF += FF.laser[EF] ? 1 : 0, yF += FF.live[EF] ? 1 : 0;
          return {
            lasers: LF,
            live: yF,
            focusPerS: xy.FOCUS_BY_LASERS[yF],
            drawPerS: xy.LASER_DRAW * yF
          }
        }({
          laser: LF.lasers,
          live: LF.live
        });
        if (0 === VF.lasers || "noLasers" === LF.state) return {
          key: `${Au}lookColNoLasers`
        };
        if (0 === VF.live) return {
          key: `${Au}lookColOff_blocked`
        };
        if (!(LF.on && VF.live > 0) && ("running" !== (EF = LF.state) && "slowed" !== EF)) return {
          key: `${Au}lookColOff_${LF.state}`
        };
        if (VF.live < VF.lasers) return {
          key: `${Au}lookColLasersSome`,
          params: {
            lasers: String(VF.lasers),
            live: String(VF.live)
          }
        };
        const UF = LF.open.filter(Boolean).length;
        return UF < 4 ? {
          key: `${Au}lookColLasersSpots`,
          params: {
            live: String(VF.live),
            spots: String(UF),
            time: Ju(VF.live)
          }
        } : {
          key: `${Au}lookColLasers`,
          params: {
            live: String(VF.live),
            time: Ju(VF.live)
          }
        }
      }
      var EF;
      if (!EE(LF)) return null;
      const VF = function(FF, LF) {
        for (const yF of FF) {
          const FF = pE(yF.focus, [LF[0], LF[1], LF[2]]);
          if (FF && FF.sN === xy.LASER_D && yF.lasers[FF.dir]) return {
            entry: yF,
            dir: FF.dir
          }
        }
        return null
      }(FF, yF);
      if (!VF) return {
        key: `${Au}lookLaserNoCollider`
      };
      const {
        entry: UF,
        dir: ZF
      } = VF;
      return UF.open[ZF] ? UF.live[ZF] ? {
        key: UF.on ? `${Au}lookLaserFiring` : `${Au}lookLaserReady`
      } : {
        key: `${Au}lookLaserBlocked`
      } : {
        key: `${Au}lookLaserClosed`
      }
    }

    function bu(FF, LF) {
      const yF = [];
      for (let EF = 1; EF < xy.LASER_D; EF++) FF & 1 << LF * (xy.LASER_D - 1) + EF - 1 && yF.push(EF);
      return yF
    }
    const vu = {
      firing: `${Au}colSlotFiring`,
      ready: `${Au}colSlotReady`,
      blocked: `${Au}colSlotBlocked`,
      empty: `${Au}colSlotEmpty`,
      closed: `${Au}colSlotClosed`
    };

    function Qu(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const UF = HL(FF),
        ZF = HL(LF),
        pF = HL(yF),
        uF = pF.filter(Boolean).length,
        HF = UF.filter(Boolean).length,
        NF = [0, 1, 2, 3].map((FF => ZF[FF] ? UF[FF] ? pF[FF] ? EF ? "firing" : "ready" : "blocked" : (FF => bu(VF, FF).length > 0)(FF) ? "blocked" : "empty" : "closed")),
        rF = NF.indexOf("blocked"),
        AF = rF < 0 && HF > 0 ? NF.indexOf("empty") : -1;
      return NF.map(((FF, LF) => {
        const yF = LF === rF ? {
          key: `${Au}colSlotClear`
        } : LF === AF ? {
          key: `${Au}colSlotAdd`,
          params: {
            time: Ju(Math.min(4, uF + 1))
          }
        } : null;
        return {
          dir: LF,
          tone: FF,
          title: {
            key: "blocked" !== FF || UF[LF] ? vu[FF] : `${Au}colSlotGap`,
            keys: {
              dir: Cu[LF]
            }
          },
          hint: yF
        }
      }))
    }

    function Mu(FF) {
      var LF;
      return "noPower" === FF.baf2ColState && FF.baf2ColRxState ? Tp({
        baf2RxState: FF.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (LF = FF.baf2ColRxHeat) && void 0 !== LF ? LF : 0
      }) : null
    }

    function wu(FF) {
      const LF = HL(FF.baf2ColSpots).filter(Boolean).length,
        yF = HL(FF.baf2ColLive);
      let EF = 0,
        VF = 0;
      return HL(FF.baf2ColLasers).forEach(((FF, LF) => {
        FF && (EF++, VF += yF[LF] ? 0 : 1)
      })), VF > 0 ? {
        key: `${Au}colSubSome`,
        params: {
          blocked: String(VF),
          lasers: String(EF)
        }
      } : LF < 4 ? {
        key: `${Au}colSubSpots`,
        params: {
          lasers: String(EF),
          spots: String(LF)
        }
      } : {
        key: `${Au}colSub`,
        params: {
          lasers: String(EF)
        }
      }
    }

    function au(FF) {
      const LF = Mu(FF);
      if ("idle" === FF.baf2ColRxState && LF) return {
        key: `${Au}colState_noPowerIdle`
      };
      if (LF) return {
        key: `${Au}colState_noPowerReactor`,
        keys: {
          state: LF.label
        }
      };
      if ("noInput" !== FF.baf2ColState) return {
        key: `${Au}colState_${FF.baf2ColState}`
      };
      const yF = String(Math.max(0, xy.NOVA_SA - FF.baf2ColSa)),
        EF = String(Math.max(0, xy.NOVA_GD - FF.baf2ColGd));
      return "0" !== yF && "0" !== EF ? {
        key: `${Au}colState_noInput`,
        params: {
          sa: yF,
          gd: EF
        }
      } : "0" !== yF ? {
        key: `${Au}colState_noStarAlloy`,
        params: {
          sa: yF
        }
      } : "0" !== EF ? {
        key: `${Au}colState_noGlowDust`,
        params: {
          gd: EF
        }
      } : {
        key: `${Au}colState_running`
      }
    }

    function Ru(FF) {
      return FF.baf2ColP < 0 ? `${Au}colNext` : function(FF) {
        const LF = FF.baf2ColState;
        return FF.baf2ColP >= 0 && ("blocked" === LF || "noLasers" === LF || "noPower" === LF)
      }(FF) ? `${Au}colStalled` : null === qu(FF) ? `${Au}colMaking` : `${Au}colNovaIn`
    }

    function qu(FF) {
      if (FF.baf2ColP < 0 || FF.baf2ColWant <= 0) return null;
      const LF = FF.baf2ColFocusPerS * Math.min(1, FF.baf2ColDraw / FF.baf2ColWant);
      return LF > 0 ? Math.max(0, xy.NOVA_FOCUS - FF.baf2ColP) / LF : null
    }

    function gu(FF, LF) {
      const yF = [];
      for (let EF = 1; EF <= 3; EF++) {
        const VF = [FF[0], FF[1] - EF, FF[2]];
        if (!LF(VF)) return yF;
        yF.push(VF)
      }
      return []
    }

    function fu(FF, LF) {
      const yF = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let EF = 0; EF < 4; EF++) {
        const VF = EF,
          UF = ZE(FF.focus, VF, xy.LASER_D);
        if (FF.lasers[EF] || !FF.open[EF] || !LF(UF)) continue;
        const ZF = [];
        for (let yF = 1; yF < xy.LASER_D; yF++) {
          const EF = ZE(FF.focus, VF, yF);
          LF(EF) || ZF.push(EF)
        }
        yF.supports.push(...gu(UF, LF)), 0 === ZF.length ? yF.free.push(UF) : (yF.blocked.push(UF), yF.gaps.push(...ZF))
      }
      return yF
    }
    const tu = xy.LASER_D - .25,
      Xu = 4,
      ku = 2,
      Pu = 16;
    const nu = {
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
        blendMode: Jp.c.Standard,
        soft: !0
      },
      Iu = {
        green: nu,
        pink: {
          ...nu,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function Du(FF, LF) {
      const yF = {
        ...LF.params
      };
      for (const [VF, UF] of Object.entries(null !== (EF = LF.keys) && void 0 !== EF ? EF : {})) {
        var EF;
        yF[VF] = FF(UF)
      }
      return yF
    }
    const Wu = "buildAFactory2Game:",
      Ku = 2 * xy.LASER_D + 1,
      cu = xy.LASER_D;

    function mu(FF) {
      return FF(`${Wu}colFocusTip`, {
        need: Gu(xy.NOVA_FOCUS)
      })
    }

    function hu(FF, LF) {
      return FF(LF.key, Du(FF, LF))
    }

    function zu(FF) {
      const LF = FF.getStatus();
      return {
        status: LF,
        entry: LF ? FF.entryAtRoot(LF.baf2ColAt) : void 0
      }
    }

    function Bu(FF, LF) {
      return {
        left: 100 * (cu + FF) / Ku + "%",
        top: 100 * (cu + LF) / Ku + "%"
      }
    }

    function ou(FF) {
      let {
        status: LF,
        entry: yF
      } = FF;
      const EF = HL(LF.baf2ColLasers),
        VF = HL(LF.baf2ColSpots),
        UF = HL(LF.baf2ColLive),
        ZF = !0 === (null === yF || void 0 === yF ? void 0 : yF.on),
        pF = xy.LASER_D,
        uF = [];
      for (let CF = 0; CF < 4; CF++) {
        const [FF, , LF] = UE[CF];
        if (UF[CF]) {
          const yF = 100 * (pF - 1) / Ku,
            EF = FF + LF > 0 ? 100 * (cu + 1) / Ku : 100 * (cu - (pF - 1)) / Ku,
            VF = 100 * (cu + .35) / Ku,
            UF = 30 / Ku,
            HF = 0 !== FF ? {
              left: `${EF}%`,
              width: `${yF}%`,
              top: `${VF}%`,
              height: `${UF}%`
            } : {
              top: `${EF}%`,
              height: `${yF}%`,
              left: `${VF}%`,
              width: `${UF}%`
            };
          uF.push((0, HU.jsx)("i", {
            className: HV()("Baf2ColDiagramBeam", {
              Off: !ZF
            }),
            style: HF
          }, `beam${CF}`))
        }
        const yF = EF[CF] ? "Baf2ColDiagramLaser" : VF[CF] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        uF.push((0, HU.jsx)("i", {
          className: yF,
          style: Bu(FF * pF, LF * pF)
        }, `spot${CF}`))
      }
      for (let CF = 0; CF < 4; CF++) {
        if (EF[CF] || !VF[CF]) continue;
        const [FF, , yF] = UE[CF];
        for (const EF of bu(null !== (HF = LF.baf2ColGaps) && void 0 !== HF ? HF : 0, CF)) {
          var HF;
          uF.push((0, HU.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Bu(FF * EF, yF * EF)
          }, `gap${CF},${EF}`))
        }
      }
      for (const [CF, , JF] of null !== (NF = null === yF || void 0 === yF ? void 0 : yF.blockers) && void 0 !== NF ? NF : []) {
        var NF, rF, AF;
        const FF = CF - (null !== (rF = null === yF || void 0 === yF ? void 0 : yF.focus[0]) && void 0 !== rF ? rF : 0),
          LF = JF - (null !== (AF = null === yF || void 0 === yF ? void 0 : yF.focus[2]) && void 0 !== AF ? AF : 0);
        uF.push((0, HU.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Bu(FF, LF)
        }, `block${FF},${LF}`))
      }
      return (0, HU.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [uF, (0, HU.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function su(FF) {
      let {
        status: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), EF = HL(LF.baf2ColLive).filter(Boolean).length;
      return (0, HU.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, HU.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: mu(yF),
          children: yF(`${Wu}colLadder`)
        }), (0, HU.jsx)("ul", {
          children: [1, 2, 3, 4].map((FF => (0, HU.jsx)("li", {
            className: HV()({
              On: FF === EF
            }),
            children: yF(`${Wu}colLadderChip`, {
              lasers: String(FF),
              time: Ju(FF)
            })
          }, FF)))
        })]
      })
    }

    function Su(FF) {
      let {
        item: LF,
        held: yF,
        need: EF,
        cap: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), ZF = Math.min(yF, EF);
      return (0, HU.jsxs)("li", {
        className: HV()("Baf2ColTile", {
          Short: yF < EF
        }),
        children: [(0, HU.jsx)(lu, {
          item: LF
        }), (0, HU.jsx)("b", {
          className: "Baf2ColTileValue",
          children: UF(`${Wu}colOutOf`, {
            amount: String(ZF),
            cap: String(EF)
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, HU.jsx)("i", {
            style: {
              width: 100 * ZF / EF + "%"
            }
          })
        }), yF > EF && (0, HU.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: UF(`${Wu}colIntakeHeld`, {
            amount: String(yF),
            cap: String(VF)
          })
        })]
      })
    }

    function lu(FF) {
      let {
        item: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)();
      return (0, HU.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, HU.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, oV.i)(yF, LF)
        })]
      })
    }

    function Ou(FF) {
      switch (FF.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function ju(FF) {
      var LF, yF, VF;
      let {
        store: UF,
        close: ZF
      } = FF;
      const {
        t: pF
      } = (0, CV.H)(), uF = vZ(), {
        status: HF,
        entry: NF
      } = function(FF) {
        const [LF, yF] = (0, EF.useState)((() => zu(FF)));
        return (0, EF.useEffect)((() => (yF(zu(FF)), FF.subscribe((() => {
          yF(zu(FF))
        })))), [FF]), LF
      }(UF), [rF, AF] = (0, EF.useState)(null), CF = null === HF || void 0 === HF ? void 0 : HF.baf2ColHold;
      (0, EF.useEffect)((() => {
        AF(null)
      }), [CF]);
      const JF = (0, EF.useRef)({
          p: -1,
          n: 0
        }),
        GF = null !== (LF = null === HF || void 0 === HF ? void 0 : HF.baf2ColP) && void 0 !== LF ? LF : -1;
      GF < JF.current.p && JF.current.n++, JF.current.p = GF;
      const eF = (0, EF.useRef)(null),
        [bF] = (0, EF.useState)((() => {
          return (FF = UF.heldAtOpen()) === dy || FF === FE ? {
            key: `${Au}colBeltItIn`,
            item: FF
          } : null;
          var FF
        }));
      if (!HF) return null;
      const vF = HF.baf2ColMember,
        QF = HF.baf2ColP >= 0,
        MF = function(FF, LF) {
          if (FF.baf2ColP >= 0 && FF.baf2ColDraw > 0) {
            const LF = FF.baf2ColWant > 0 ? Math.min(1, FF.baf2ColDraw / FF.baf2ColWant) : 0;
            return {
              focus: FF.baf2ColFocusPerS * LF,
              draw: FF.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === FF.baf2ColState && LF && LF.draw > 0 ? {
            ...LF,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(HF, eF.current);
      eF.current = MF.draw > 0 ? MF : null;
      const wF = "slowed" === HF.baf2ColState || "noPower" === HF.baf2ColState,
        aF = qu(HF),
        RF = null !== rF && void 0 !== rF ? rF : HF.baf2ColHold,
        qF = function(FF) {
          var LF, yF;
          return "idle" === FF.baf2ColRxState ? null : null !== (LF = null === (yF = Mu(FF)) || void 0 === yF ? void 0 : yF.fix) && void 0 !== LF ? LF : null
        }(HF),
        gF = null === qF && null === bF ? function(FF) {
          var LF;
          const yF = FF.baf2ColSentTo;
          if (!yF) return null;
          const EF = null !== (LF = FF.baf2ColSentHeld) && void 0 !== LF ? LF : null;
          return {
            key: null === EF ? `${Au}colNovaSentToMachine` : `${Au}colNovaSentTo`,
            target: yF,
            held: EF
          }
        }(HF) : null,
        fF = QF ? pF(`${Wu}colFocusOf`, {
          focus: Gu(HF.baf2ColP),
          need: Gu(xy.NOVA_FOCUS)
        }) : null;
      return (0, HU.jsx)(UZ.c, {
        close: ZF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, HU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, HU.jsx)(GV.d, {
                  itemName: Ty,
                  amount: 0
                })
              }), (0, HU.jsxs)("div", {
                children: [(0, HU.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, oV.i)(pF, Ty)
                }), (0, HU.jsx)("p", {
                  children: hu(pF, wu(HF))
                })]
              })]
            }), (0, HU.jsx)(ZZ.h, {
              onClick: ZF
            })]
          }), (0, HU.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, HU.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, HU.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, HU.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: pF(Ru(HF), {
                    time: null === aF ? "" : pU(pF, aF)
                  })
                }), (0, HU.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, HU.jsx)("i", {
                    style: {
                      width: (QF ? 100 * HF.baf2ColP / xy.NOVA_FOCUS : 0) + "%"
                    }
                  }, JF.current.n)
                }), (0, HU.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, HU.jsxs)("span", {
                    title: mu(pF),
                    children: [(0, HU.jsx)("b", {
                      children: Gu(MF.focus)
                    }), " ", pF(`${Wu}colFocusPerS`)]
                  }), (0, HU.jsxs)("span", {
                    className: HV()("Baf2ColDraw", {
                      Short: wF
                    }),
                    children: [(0, HU.jsx)(JV.b, {
                      name: "bolt"
                    }), wF ? pF(`${Wu}colDrawOf`, {
                      draw: Gu(HF.baf2ColDraw),
                      want: Gu(HF.baf2ColWant)
                    }) : pF(`${Wu}colPowerPerS`, {
                      rate: Gu(MF.draw)
                    })]
                  }), null !== fF && (0, HU.jsx)("span", {
                    className: "Soft",
                    children: fF
                  })]
                })]
              }), (0, HU.jsx)("p", {
                className: HV()("Baf2ColState", Ou(HF)),
                children: hu(pF, au(HF))
              }), null !== qF && (0, HU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pF(qF)
              }), null === qF && null !== bF && (0, HU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pF(bF.key, {
                  item: (0, oV.i)(pF, bF.item)
                })
              }), gF && (0, HU.jsx)("p", {
                className: "Baf2ColStateFix",
                children: pF(gF.key, {
                  target: (0, oV.i)(pF, gF.target),
                  amount: String(null !== (yF = gF.held) && void 0 !== yF ? yF : 0)
                })
              }), (0, HU.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, HU.jsx)(Su, {
                  item: dy,
                  held: HF.baf2ColSa,
                  need: xy.NOVA_SA,
                  cap: xy.SA_CAP
                }), (0, HU.jsx)(Su, {
                  item: FE,
                  held: HF.baf2ColGd,
                  need: xy.NOVA_GD,
                  cap: xy.GD_CAP
                }), (0, HU.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, HU.jsx)(lu, {
                    item: "Nova Matter"
                  }), (0, HU.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: pF(`${Wu}colNovaHeld`, {
                      amount: String(HF.baf2ColOut),
                      cap: String(xy.OUT_CAP)
                    })
                  }), vF && (0, HU.jsx)(ZZ.i, {
                    className: "Baf2ColTake",
                    disabled: 0 === HF.baf2ColOut,
                    onClick: () => {
                      uF.send(rL, {
                        baf2ColAt: HF.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: pF(`${Wu}colTake`)
                  })]
                })]
              }), vF && (0, HU.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": RF,
                className: HV()("Baf2ColHold", {
                  On: RF
                }),
                onClick: FF => {
                  FF.detail > 0 && FF.currentTarget.blur(), AF(!RF), uF.send(rL, {
                    baf2ColAt: HF.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !RF
                  })
                },
                children: [(0, HU.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, HU.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, HU.jsx)("b", {
                    children: pF(`${Wu}colHold`)
                  }), (0, HU.jsx)("span", {
                    children: pF(`${Wu}colHoldNote`)
                  })]
                })]
              })]
            }), (0, HU.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, HU.jsx)(ou, {
                status: HF,
                entry: NF
              }), (0, HU.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Qu(HF.baf2ColLasers, HF.baf2ColSpots, HF.baf2ColLive, MF.beamsOn, null !== (VF = HF.baf2ColGaps) && void 0 !== VF ? VF : 0).map((FF => (0, HU.jsxs)("li", {
                  className: FF.tone,
                  children: [(0, HU.jsx)("b", {
                    children: hu(pF, FF.title)
                  }), null !== FF.hint && (0, HU.jsx)("span", {
                    children: hu(pF, FF.hint)
                  })]
                }, FF.dir)))
              }), (0, HU.jsx)(su, {
                status: HF
              })]
            })]
          })]
        })
      })
    }
    const Yu = "buildAFactory2Game:",
      xu = 36e5,
      Tu = 864e5;

    function iu(FF, LF, yF) {
      return Math.max(0, Math.ceil((FF + LF - Math.max(yF, FF)) / 1e3))
    }

    function du(FF) {
      return FF.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function FH(FF) {
      return "Homestead" === FF
    }

    function LH(FF) {
      return function(FF) {
        let LF = 0;
        for (const yF of FF) {
          const FF = /^Island ([1-9]\d{0,5})$/.exec(yF);
          FF && (LF = Math.max(LF, Number(FF[1])))
        }
        return `Island ${LF+1}`
      }(FF.map((FF => FF.baf2IslandName)))
    }

    function yH(FF, LF) {
      return function(FF) {
        return `${Yu}islandsBlocked${FF[0].toUpperCase()}${FF.slice(1)}`
      }("degraded" === FF && 0 === LF ? "stuck" : FF)
    }

    function EH(FF) {
      return FF.filter((FF => {
        var LF;
        return !FF.baf2IslandActive && void 0 === FF.baf2IslandUnreadable && void 0 === (null === (LF = FF.baf2IslandCoop) || void 0 === LF ? void 0 : LF.baf2CoopState)
      })).length
    }

    function VH(FF) {
      return "coopMoving" === FF || "coopUnreachable" === FF
    }

    function UH(FF, LF) {
      const yF = LF > 0;
      return {
        change: null === FF && !yF,
        switch: (null === FF || "degraded" === FF || VH(FF)) && !yF,
        rename: "loading" !== FF && "degraded" !== FF && "stuck" !== FF
      }
    }

    function ZH(FF, LF) {
      return void 0 === FF || "corrupt" === FF && LF
    }
    const pH = wV.c + 15e3;

    function uH(FF, LF, yF) {
      if (null !== FF && void 0 !== FF && FF.untilGone) {
        var EF;
        return !("dismiss" === FF.untilGone && void 0 === (null === (EF = LF.baf2IslandCoop) || void 0 === EF ? void 0 : EF.baf2CoopState)) && yF - FF.atMs < pH
      }
      return void 0 !== FF && yF - FF.atMs < wV.c && LF.baf2IslandName === FF.from
    }

    function HH(FF) {
      return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.core : "islands" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.backToCore : void 0
    }

    function NH(FF) {
      return `\0${FF}\0`
    }

    function rH(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const UF of Object.keys(yF)) EF[UF] = NH(UF);
      let VF = Object.keys(EF).length > 0 ? FF(LF, EF) : FF(LF);
      for (const [UF, ZF] of Object.entries(yF)) VF = VF.split(NH(UF)).join(ZF);
      return VF
    }

    function AH(FF, LF) {
      return FF ? LF ? "enabled" : "disabled" : "hidden"
    }
    const CH = {
      removed: `${Yu}islandsCoopRemoved`,
      deleted: `${Yu}islandsCoopDeleted`,
      notReady: `${Yu}islandsCoopNotReady`,
      gone: `${Yu}islandsCoopGone`
    };

    function JH(FF) {
      var LF;
      return "member" !== (null === (LF = FF.baf2IslandCoop) || void 0 === LF ? void 0 : LF.baf2CoopRole) && "newer" !== FF.baf2IslandUnreadable
    }

    function GH(FF, LF, yF, EF, VF, UF) {
      const ZF = FF.baf2IslandActive,
        pF = FF.baf2IslandUnreadable,
        uF = FF.baf2IslandCoop,
        HF = function(FF, LF, yF) {
          return {
            switch: FF.switch && void 0 === LF,
            delete: FF.change && ZH(LF, yF)
          }
        }(LF, pF, EF),
        NF = ZF && void 0 !== uF && void 0 === uF.baf2CoopState && "coopUnreachable" === UF,
        rF = {
          switch: AH((!ZF || NF) && void 0 === pF, NF || HF.switch),
          switchLabel: NF ? "tryAgain" : "switch",
          rename: AH(!0, LF.rename),
          delete: AH(!ZF, HF.delete),
          deleteWaits: !ZF && ZH(pF, EF),
          people: AH(void 0 !== FF.baf2IslandInvitable || VF && ZF && void 0 === pF && void 0 === uF, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        AF = !ZF && HF.delete;
      if (void 0 === uF) return yF ? {
        ...rF,
        delete: AH(!ZF, !1),
        deleteWaits: !1,
        note: AF ? {
          key: `${Yu}islandsCoopKeepOwn`
        } : null
      } : rF;
      const CF = uF.baf2CoopState,
        JF = uF.baf2CoopMembers.length > 1,
        GF = {
          ...rF,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== CF && "member" === uF.baf2CoopRole) return {
        ...GF,
        dismiss: AH(!0, LF.rename),
        note: {
          key: CH[CF],
          names: {
            owner: uF.baf2CoopOwner
          }
        }
      };
      if (void 0 !== CF) {
        let FF = {
          key: `${Yu}islandsCoopOwnLost`
        };
        return AF && JF ? FF = {
          key: `${Yu}islandsCoopDeleteMembers`
        } : AF && yF && (FF = {
          key: `${Yu}islandsCoopKeepOwn`
        }), {
          ...GF,
          delete: AH(!ZF, HF.delete && !JF && !yF),
          deleteWaits: rF.deleteWaits && !JF && !yF,
          note: FF
        }
      }
      if ("member" === uF.baf2CoopRole) return {
        ...rF,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: AH(!0, ZF ? LF.switch : LF.rename)
      };
      const eF = uF.baf2CoopManageHere;
      let bF = null;
      var vF;
      eF || ZF ? AF && JF ? bF = {
        key: `${Yu}islandsCoopDeleteMembers`
      } : AF && yF && (bF = {
        key: `${Yu}islandsCoopKeepOwn`
      }) : bF = {
        key: null !== (vF = uF.baf2CoopLeft) && void 0 !== vF && vF.length ? `${Yu}islandsCoopManageThereClaim` : `${Yu}islandsCoopManageThere`
      };
      return {
        ...rF,
        rename: AH(!0, LF.rename && eF),
        delete: AH(!ZF, HF.delete && !JF && !yF),
        deleteWaits: rF.deleteWaits && !JF && !yF,
        people: "enabled",
        peopleLabel: "players",
        unshare: AH(eF && ZF && !JF, LF.change),
        remove: eF,
        note: bF
      }
    }

    function eH(FF) {
      var LF;
      const yF = FF.baf2IslandCoop;
      if ("owner" !== (null === yF || void 0 === yF ? void 0 : yF.baf2CoopRole) || void 0 !== yF.baf2CoopState || null === (LF = yF.baf2CoopLeft) || void 0 === LF || !LF.length) return null;
      const EF = FF.baf2IslandActive && yF.baf2CoopManageHere;
      return {
        left: yF.baf2CoopLeft,
        claim: EF,
        goThere: !EF && yF.baf2CoopManageHere
      }
    }

    function bH(FF) {
      return FF.baf2CoopMembers.length >= FF.baf2CoopMax
    }

    function vH(FF, LF, yF) {
      return void 0 !== FF && LF < FF.answer && yF - FF.atMs < wV.c
    }
    const QH = "buildAFactory2Game:";

    function MH(FF, LF) {
      return {
        onKeyDown: yF => {
          yF.stopPropagation(), yF.nativeEvent.isComposing || 229 === yF.nativeEvent.keyCode || ("Enter" === yF.key ? (yF.preventDefault(), FF()) : "Escape" === yF.key && (yF.preventDefault(), LF()))
        }
      }
    }

    function wH(FF) {
      return {
        onKeyDown: LF => {
          "Escape" !== LF.key || LF.nativeEvent.isComposing || (LF.preventDefault(), LF.stopPropagation(), FF())
        }
      }
    }

    function aH(FF) {
      FF.currentTarget.select()
    }

    function RH(FF, LF) {
      (0, EF.useEffect)((() => {
        var yF;
        FF && (null === (yF = LF.current) || void 0 === yF || yF.scrollIntoView({
          block: "nearest"
        }))
      }), [FF, LF])
    }

    function qH(FF) {
      const [LF, yF] = (0, EF.useState)(null);
      return (0, EF.useEffect)((() => {
        const LF = document.querySelector(".UiRequests"),
          EF = FF.current;
        if (!LF || !EF || "undefined" === typeof ResizeObserver) return;
        const VF = () => {
          const FF = LF.getBoundingClientRect(),
            VF = EF.getBoundingClientRect(),
            UF = EF.parentElement,
            ZF = UF && parseFloat(getComputedStyle(UF).paddingTop) || 0,
            pF = function(FF, LF, yF, EF) {
              if (!FF || FF.height <= 0 || FF.right <= LF.left || FF.left >= LF.right) return null;
              const VF = Math.max(EF, FF.bottom + 8);
              return {
                marginTop: Math.round(VF - EF),
                maxHeight: Math.max(0, Math.floor(yF - VF - EF))
              }
            }(FF, VF, window.innerHeight, ZF);
          yF((FF => (null === FF || void 0 === FF ? void 0 : FF.marginTop) === (null === pF || void 0 === pF ? void 0 : pF.marginTop) && (null === FF || void 0 === FF ? void 0 : FF.maxHeight) === (null === pF || void 0 === pF ? void 0 : pF.maxHeight) ? FF : pF))
        };
        VF();
        const UF = new ResizeObserver(VF);
        return UF.observe(LF), window.addEventListener("resize", VF), () => {
          UF.disconnect(), window.removeEventListener("resize", VF)
        }
      }), [FF]), LF
    }

    function gH() {
      (0, EF.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function fH(FF) {
      (0, EF.useEffect)((() => {
        var LF;
        null === (LF = FF.current) || void 0 === LF || LF.focus()
      }), [FF])
    }

    function tH(FF) {
      const [LF, yF] = (0, EF.useState)(Date.now);
      return (0, EF.useEffect)((() => {
        const LF = window.setInterval((() => {
          yF(Date.now())
        }), FF);
        return () => {
          window.clearInterval(LF)
        }
      }), [FF]), LF
    }

    function XH(FF) {
      let {
        tier: LF,
        t: yF
      } = FF;
      const {
        kind: EF,
        short: VF
      } = eF(LF), UF = CF(LF, JF), ZF = yF(`${QH}${UF.key}`, {
        ...UF.params,
        name: yF(`${QH}${bF(LF).nameKey}`)
      });
      return (0, HU.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, HU.jsx)("span", {
          className: HV()("Baf2IslandTierPip", {
            Stage: "tier" !== EF
          }),
          "aria-hidden": "true",
          children: VF
        }), ZF]
      })
    }

    function kH(FF) {
      let {
        note: LF,
        className: yF,
        t: EF
      } = FF;
      return (0, HU.jsx)("p", {
        className: HV()("Baf2IslandNote", yF),
        children: rH(EF, LF.key, LF.names, LF.params)
      })
    }
    const PH = "buildAFactory2Game:";

    function nH(FF) {
      let {
        message: LF,
        arrivedAtMs: yF,
        close: VF,
        leave: UF
      } = FF;
      const ZF = vZ(),
        {
          t: pF
        } = (0, CV.H)(),
        uF = tH(1e3),
        HF = (0, EF.useRef)(null);
      gH(), (0, EF.useEffect)((() => {
        var FF;
        null === (FF = HF.current) || void 0 === FF || FF.focus()
      }), []);
      const NF = iu(yF, LF.baf2TransferInMs, uF),
        rF = yF + LF.baf2TransferInMs - 1e3,
        [AF, CF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        const FF = window.setTimeout((() => {
          CF(rF)
        }), Math.max(0, rF - Date.now()));
        return () => {
          window.clearTimeout(FF)
        }
      }), [rF]);
      const JF = AF === rF || uF >= rF,
        GF = LF.baf2TransferIsland,
        eF = LF.baf2TransferOwner;
      return (0, HU.jsx)(UZ.c, {
        close: VF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, HU.jsxs)("section", {
          ref: HF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === eF ? rH(pF, `${PH}islandsTransferOwn`, {
                  island: GF
                }) : rH(pF, `${PH}islandsTransfer`, {
                  island: GF,
                  owner: eF
                })
              }), (0, HU.jsx)("p", {
                children: JF ? pF(`${PH}islandsTransferNow`) : pF(`${PH}islandsTransferIn`, {
                  time: pU(pF, NF)
                })
              })]
            }), (0, HU.jsx)(ZZ.h, {
              ariaLabel: pF(`${PH}islandsClose`),
              onClick: VF
            })]
          }), !JF && (0, HU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, HU.jsx)("p", {
              className: "Baf2TransferNote",
              children: pF(`${PH}islandsTransferNote`)
            }), (0, HU.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, HU.jsx)(ZZ.d, {
                onClick: () => {
                  ZF.send(yL, {
                    baf2CoopAction: "stay"
                  }), UF()
                },
                children: pF(`${PH}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var IH = yF(1920),
      DH = yF(1385),
      WH = yF.n(DH);
    const KH = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const cH = "buildAFactory2Game:",
      mH = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function hH(FF, LF, yF) {
      return void 0 === LF ? yF : "string" === typeof LF ? LF : Array.isArray(LF) ? LF.map((LF => "string" === typeof LF ? LF : "translationKey" in LF ? FF(LF.translationKey) : "")).join("") : FF(LF.translationKey)
    }

    function zH(FF) {
      const LF = {};
      for (const [yF, EF] of Object.entries(null !== FF && void 0 !== FF ? FF : {})) LF[yF] = EF < 0 ? ZU(EF) : EF.toLocaleString("en-US");
      return LF
    }

    function BH(FF, LF) {
      const yF = LF ? "touch" : "mouse";
      return {
        use: FF(`${cH}lookUse_${yF}`),
        Use: FF(`${cH}lookUseStart_${yF}`)
      }
    }
    const oH = (0, EF.memo)((function(FF) {
      let {
        item: LF
      } = FF;
      return (0, HU.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, HU.jsx)(GV.d, {
          itemName: LF,
          amount: 0
        })
      })
    }));

    function sH(FF) {
      let {
        label: LF,
        percent: yF,
        progress: EF
      } = FF;
      return (0, HU.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, HU.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${LF}: ${EF}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": yF,
          children: (0, HU.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${yF}%`
            }
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: EF
        })]
      })
    }

    function SH(FF) {
      let {
        chips: LF
      } = FF;
      return (0, HU.jsx)("span", {
        className: "Baf2QuestChips",
        children: LF.map((FF => {
          let [LF, yF, EF] = FF;
          const VF = yF >= EF;
          return (0, HU.jsxs)("span", {
            className: HV()("Baf2QuestChip", {
              Met: VF
            }),
            children: [(0, HU.jsx)(oH, {
              item: LF
            }), (0, HU.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: VF ? `\u2713${EF}` : `${yF}/${EF}`
            })]
          }, LF)
        }))
      })
    }

    function lH(FF, LF) {
      const {
        key: yF,
        params: EF
      } = CF(LF, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return FF(`${cH}${yF}`, {
        ...EF,
        name: FF(`${cH}${bF(LF).nameKey}`)
      })
    }

    function OH(FF) {
      let {
        core: LF,
        t: yF
      } = FF;
      const [EF, VF] = LF, UF = VF > 0 ? Math.floor(100 * EF / VF) : 100;
      return (0, HU.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": yF(`${cH}questCoreLabel`, {
          have: String(EF),
          need: String(VF)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": UF,
        children: [(0, HU.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: yF(`${cH}questCore`, {
            percent: String(UF)
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, HU.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${UF}%`
            }
          })
        })]
      })
    }

    function jH(FF) {
      let {
        rows: LF,
        t: yF
      } = FF;
      const EF = LF.filter((FF => FF.done)).length;
      return (0, HU.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": yF(`${cH}questStepsProgress`, {
          done: String(EF),
          total: String(LF.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": LF.length,
        "aria-valuenow": EF,
        children: LF.map((FF => (0, HU.jsx)("span", {
          className: HV()("Baf2QuestSegment", {
            Done: FF.done,
            Current: FF.current
          })
        }, FF.id)))
      })
    }
    const YH = (0, EF.memo)(TH, xH);

    function xH(FF, LF) {
      const yF = yF => FF.view.itemNames[yF] === LF.view.itemNames[yF];
      return FF.t === LF.t && FF.extra === LF.extra && (null === FF.row.item || yF(FF.row.item)) && FF.row.madeFor.every(yF) && FF.row.also.every(yF) && WH()(FF.row, LF.row)
    }

    function TH(FF) {
      let {
        row: LF,
        view: yF,
        t: EF,
        extra: VF
      } = FF;
      const {
        isTouchScreen: UF
      } = (0, VV.k)(["isTouchScreen"]), ZF = LF.item ? function(FF, LF, yF) {
        return 1 !== yF && KH.has(FF) ? AV(LF) : null
      }(LF.key, LF.item, LF.total) : null, pF = ZF ? EF(ZF) : LF.item ? hH(EF, yF.itemNames[LF.item], LF.item) : "", uF = LF.also.map((FF => hH(EF, yF.itemNames[FF], FF))), HF = uF.join(", "), NF = function(FF, LF) {
        var yF;
        return LF.length < 2 ? null !== (yF = LF[0]) && void 0 !== yF ? yF : "" : FF(`${cH}listAnd`, {
          rest: LF.slice(0, -1).join(FF(`${cH}listComma`)),
          last: LF[LF.length - 1]
        })
      }(EF, [pF, ...uF]), rF = EF(`${cH}${LF.key}`, {
        ...BH(EF, UF),
        ...zH(LF.params),
        item: pF,
        also: HF,
        itemList: NF,
        total: String(LF.total)
      }), [AF, ...CF] = rF.split("\n"), JF = LF.total > 1 && !LF.done && !LF.away;
      return (0, HU.jsxs)("li", {
        className: HV()("Baf2QuestStep", {
          Done: LF.done,
          Current: LF.current,
          JustFinished: LF.justFinished,
          Away: LF.away
        }),
        children: [!LF.done && null !== LF.item && (0, HU.jsx)(oH, {
          item: LF.item
        }), (LF.done || null === LF.item) && (0, HU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: LF.done ? "\u2713" : "\u25cb"
        }), (0, HU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, HU.jsx)("strong", {
            children: AF
          }), CF.length > 0 && (0, HU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: CF.join(" ")
          }), !LF.done && LF.madeFor.length > 0 && (0, HU.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: EF("buildAFactory2Game:questRowFor", {
              items: LF.madeFor.map((FF => hH(EF, yF.itemNames[FF], FF))).join(" \u2192 ")
            })
          }), JF && (0, HU.jsx)(sH, {
            label: AF,
            percent: Math.round(100 * LF.amount / LF.total),
            progress: `${LF.amount.toLocaleString("en-US")}/${LF.total.toLocaleString("en-US")}`
          }), !LF.done && !LF.away && LF.chips && LF.chips.length > 0 && (0, HU.jsx)(SH, {
            chips: LF.chips
          }), VF]
        })]
      })
    }
    const iH = "buildAFactory2Game:",
      dH = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      FN = {
        on: `${iH}tutorialButtonOn`,
        hud: `${iH}tutorialButtonHud`,
        off: `${iH}tutorialButtonOff`
      },
      LN = {
        on: `${iH}tutorialPickedOn`,
        hud: `${iH}tutorialPickedHud`,
        off: `${iH}tutorialPickedOff`
      };
    class yN {
      constructor(FF, LF, yF) {
        this.requests = FF, this.quests = LF, this.toasts = yF
      }
      next() {
        const FF = function(FF) {
            return XF[(XF.indexOf(FF) + 1) % XF.length]
          }(this.quests.get().tutorial),
          LF = this.quests.setTutorial(FF);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: FF,
          baf2TutorialSeq: LF
        }), this.toasts.show({
          baf2ToastText: [(0, oF.$c)({
            translationKey: LN[FF]
          }, oF.u.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function EN(FF, LF) {
      let [yF, EF] = LF;
      return FF(`${cH}${yF}`, zH(EF))
    }

    function VN(FF) {
      let [LF, yF] = FF;
      return LF + JSON.stringify(yF)
    }

    function UN(FF) {
      let {
        goal: LF,
        t: yF
      } = FF;
      return LF ? (0, HU.jsx)("span", {
        className: "Baf2BookGoal",
        children: yF(`${cH}${LF}`)
      }) : null
    }

    function ZN(FF) {
      let {
        view: LF,
        t: yF
      } = FF;
      if (!LF.name) return null;
      const EF = kV(LF.rows);
      return (0, HU.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, HU.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: yF(`${cH}currentQuest`)
        }), (0, HU.jsx)("strong", {
          className: "Baf2BookTitle",
          children: EN(yF, LF.name)
        }), (0, HU.jsx)(UN, {
          goal: LF.goal,
          t: yF
        }), EF.length > 1 && (0, HU.jsx)(jH, {
          rows: EF,
          t: yF
        }), (0, HU.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: LF.rows.map((FF => (0, HU.jsx)(YH, {
            row: FF,
            view: LF,
            t: yF
          }, FF.id)))
        }), LF.reward && (0, HU.jsxs)("span", {
          className: "Baf2BookReward",
          children: [yF(`${cH}questReward`), (0, HU.jsx)(oH, {
            item: LF.reward
          }), hH(yF, LF.itemNames[LF.reward], LF.reward)]
        })]
      })
    }

    function pN(FF) {
      let {
        quest: LF,
        upcoming: yF,
        t: EF
      } = FF;
      return (0, HU.jsxs)("li", {
        className: HV()("Baf2BookQuest", {
          Done: LF[3],
          Upcoming: yF
        }),
        children: [(0, HU.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: LF[3] ? "\u2713" : "\u25cb"
        }), (0, HU.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, HU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: EN(EF, LF)
          }), (0, HU.jsx)(UN, {
            goal: LF[2],
            t: EF
          })]
        })]
      })
    }

    function uN(FF) {
      let {
        done: LF,
        total: yF,
        t: EF
      } = FF;
      const VF = yF > 0 ? Math.round(100 * LF / yF) : 0,
        UF = EF(`${cH}questBookChapterProgress`, {
          done: String(LF),
          total: String(yF)
        });
      return (0, HU.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, HU.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": UF,
          "aria-valuemin": 0,
          "aria-valuemax": yF,
          "aria-valuenow": LF,
          children: (0, HU.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${VF}%`
            }
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2BookProgressText",
          children: UF
        })]
      })
    }

    function HN(FF) {
      let {
        view: LF,
        tier: yF,
        quests: EF,
        t: VF
      } = FF;
      const UF = yF === LF.tier,
        ZF = (null !== EF && void 0 !== EF ? EF : []).filter((FF => !FF[4])),
        pF = (null !== EF && void 0 !== EF ? EF : []).filter((FF => FF[4])),
        uF = ZF.filter((FF => FF[3])).length,
        HF = UF && LF.name ? VN(LF.name) : null,
        NF = ZF.findIndex((FF => !FF[3] && VN(FF) === HF));
      return (0, HU.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, HU.jsx)("h3", {
            children: lH(VF, yF)
          }), ZF.length > 0 && (0, HU.jsx)(uN, {
            done: uF,
            total: ZF.length,
            t: VF
          }), UF && LF.core && (0, HU.jsx)(OH, {
            core: LF.core,
            t: VF
          })]
        }), (0, HU.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === EF && UF && (0, HU.jsx)(ZN, {
            view: LF,
            t: VF
          }), ZF.map(((FF, yF) => yF === NF ? (0, HU.jsx)(ZN, {
            view: LF,
            t: VF
          }, VN(FF)) : (0, HU.jsx)(pN, {
            quest: FF,
            upcoming: !FF[3],
            t: VF
          }, VN(FF))))]
        }), UF && LF.side && (0, HU.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, HU.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: VF(`${cH}questSide`)
          }), (0, HU.jsx)("strong", {
            className: "Baf2BookTitle",
            children: EN(VF, LF.side.name)
          }), (0, HU.jsx)(UN, {
            goal: LF.side.goal,
            t: VF
          }), (0, HU.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, HU.jsx)(YH, {
              row: LF.side.row,
              view: LF,
              t: VF
            })
          })]
        }), pF.length > 0 && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: VF(`${cH}questBookSidesDone`)
          }), (0, HU.jsx)("ol", {
            className: "Baf2BookQuests",
            children: pF.map((FF => (0, HU.jsx)(pN, {
              quest: FF,
              upcoming: !1,
              t: VF
            }, VN(FF))))
          })]
        })]
      })
    }

    function NN(FF) {
      var LF, yF, UF;
      let {
        store: ZF,
        tutorial: pF,
        close: uF
      } = FF;
      const {
        t: HF
      } = (0, CV.H)(), rF = (0, IH.g)(aV, ZF.get()), AF = null !== (LF = rF.tier) && void 0 !== LF ? LF : 1, [CF, JF] = (0, EF.useState)(null), bF = (null === CF || void 0 === CF ? void 0 : CF.at) === AF ? CF.tier : AF, vF = (0, EF.useRef)(null), QF = null !== rF.chapters;
      (0, EF.useEffect)((() => {
        var FF;
        vF.current && (vF.current.scrollTop = 0);
        const LF = null === (FF = vF.current) || void 0 === FF ? void 0 : FF.querySelector(".Baf2BookQuest.Current");
        if (vF.current && LF) {
          const FF = LF.getBoundingClientRect().bottom - vF.current.getBoundingClientRect().bottom;
          FF > 0 && (vF.current.scrollTop += Math.min(FF, LF.getBoundingClientRect().top - vF.current.getBoundingClientRect().top))
        }
      }), [bF, QF]);
      const MF = null === (yF = rF.chapters) || void 0 === yF ? void 0 : yF.find((FF => {
        let [LF] = FF;
        return LF === bF
      }));
      return (0, HU.jsx)(UZ.c, {
        close: uF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: mH,
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: HF(`${cH}questBookTitle`)
            }), (0, HU.jsx)(ZZ.i, {
              className: "Baf2BookTutorialButton",
              disabled: !rF.tutorialKnown,
              ariaLabel: HF(FN[rF.tutorial]),
              title: HF(FN[rF.tutorial]),
              onClick: () => {
                pF.next()
              },
              children: (0, HU.jsx)(JV.b, {
                name: dH[rF.tutorial]
              })
            }), (0, HU.jsx)(ZZ.h, {
              onClick: uF
            })]
          }), (0, HU.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": HF(`${cH}questBookChapters`),
            "data-pad-initial-area": !0,
            children: VF.slice(0, NF()).map(((FF, LF) => {
              const yF = LF + 1,
                {
                  kind: EF,
                  short: VF
                } = eF(yF),
                UF = GF(yF, AF),
                ZF = UF ? HF(`${cH}coreAtomicHidden`) : lH(HF, yF);
              return (0, HU.jsx)("li", {
                children: (0, HU.jsx)("button", {
                  type: "button",
                  className: HV()({
                    Stage: "tier" !== EF,
                    Atomic: "atomic" === EF,
                    Current: yF === AF,
                    Selected: yF === bF
                  }),
                  disabled: yF > AF,
                  "aria-pressed": yF === bF,
                  "aria-label": ZF,
                  title: UF ? void 0 : ZF,
                  onClick: () => {
                    JF({
                      tier: yF,
                      at: AF
                    })
                  },
                  children: UF ? "?" : VF
                })
              }, FF.nameKey)
            }))
          }), (0, HU.jsxs)("div", {
            ref: vF,
            className: "Baf2BookBody",
            children: [tV(rF) && bF === AF && (0, HU.jsx)("p", {
              className: "Baf2BookEmpty",
              children: HF(`${cH}questBookAllDone`)
            }), (0, HU.jsx)(HN, {
              view: rF,
              tier: bF,
              quests: null !== (UF = null === MF || void 0 === MF ? void 0 : MF[1]) && void 0 !== UF ? UF : null,
              t: HF
            })]
          })]
        })
      })
    }
    const rN = "buildAFactory2Game:";

    function AN(FF) {
      let {
        tiers: LF,
        from: yF,
        tier: EF,
        shown: VF,
        EJ: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), pF = LF.map(((FF, LF) => {
        const pF = yF + LF,
          {
            kind: uF,
            short: HF
          } = eF(pF),
          NF = GF(pF, EF);
        return (0, HU.jsx)("li", {
          children: (0, HU.jsx)("button", {
            type: "button",
            className: HV()({
              Stage: "tier" !== uF,
              Silhouette: NF,
              Reached: pF <= EF,
              Current: pF === EF,
              Next: pF === EF + 1,
              Selected: pF === VF
            }),
            disabled: NF,
            "aria-pressed": pF === VF,
            "aria-label": NF ? ZF(`${rN}coreAtomicHidden`) : void 0,
            title: NF ? void 0 : ZF(`${rN}${FF.nameKey}`),
            onClick: () => {
              UF(pF)
            },
            children: NF ? "?" : HF
          })
        }, FF.nameKey)
      }));
      return (0, HU.jsx)(HU.Fragment, {
        children: pF
      })
    }

    function CN(FF) {
      let {
        id: LF,
        label: yF,
        tiers: EF,
        from: VF,
        ...UF
      } = FF;
      return (0, HU.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, HU.jsx)("span", {
          id: LF,
          className: "Baf2CoreLadderLabel",
          children: yF
        }), (0, HU.jsx)("ol", {
          "aria-labelledby": LF,
          children: (0, HU.jsx)(AN, {
            ...UF,
            tiers: EF,
            from: VF
          })
        })]
      })
    }

    function JN(FF) {
      const {
        t: LF
      } = (0, CV.H)(), yF = VF.findIndex((FF => void 0 !== FF.stage)), EF = VF.findIndex((FF => void 0 !== FF.reactorTier)), UF = yF < 0 ? VF : VF.slice(0, yF), ZF = yF < 0 ? [] : VF.slice(yF, EF < 0 ? void 0 : EF), uF = EF < 0 || !pF() ? [] : VF.slice(EF);
      return (0, HU.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, HU.jsx)(CN, {
          ...FF,
          id: "baf2CoreTiersLabel",
          label: LF(`${rN}coreTiersLabel`),
          tiers: UF,
          from: 1
        }), ZF.length > 0 && (0, HU.jsx)(CN, {
          ...FF,
          id: "baf2CoreStagesLabel",
          label: LF(`${rN}coreStagesLabel`),
          tiers: ZF,
          from: yF + 1
        }), uF.length > 0 && (0, HU.jsx)(CN, {
          ...FF,
          id: "baf2CoreAtomicLabel",
          label: LF(`${rN}coreAtomicLabel`),
          tiers: uF,
          from: EF + 1
        })]
      })
    }
    const GN = "buildAFactory2Game:";

    function eN(FF) {
      let {
        item: LF,
        itemNames: yF,
        children: EF
      } = FF;
      return (0, HU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, HU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, HU.jsx)(eV.b, {
          text: yF[LF]
        }), EF]
      })
    }

    function bN(FF) {
      const LF = new Map;
      for (const {
          block: EF
        }
        of FF.newDeposits) {
        var yF;
        LF.set(EF, (null !== (yF = LF.get(EF)) && void 0 !== yF ? yF : 0) + 1)
      }
      return [...LF]
    }

    function vN(FF) {
      let {
        value: LF,
        label: yF,
        more: EF
      } = FF;
      return (0, HU.jsxs)("li", {
        children: [(0, HU.jsx)("strong", {
          children: LF
        }), (0, HU.jsx)("span", {
          children: yF
        }), EF > 0 && (0, HU.jsxs)("em", {
          children: ["+", EF]
        })]
      })
    }

    function QN(FF) {
      let {
        items: LF,
        itemNames: yF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), [UF, ZF] = (0, EF.useState)(null), pF = null !== UF && LF.includes(UF) ? UF : null;
      return (0, HU.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, HU.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: VF(`${GN}coreRewardUnlocks`)
        }), (0, HU.jsx)("ul", {
          children: LF.map((FF => (0, HU.jsx)("li", {
            children: (0, HU.jsx)("button", {
              type: "button",
              className: HV()("Baf2PanelIcon", {
                Picked: FF === pF
              }),
              title: (0, oV.i)(VF, FF),
              "aria-label": (0, oV.i)(VF, FF),
              "aria-pressed": FF === pF,
              onClick: () => {
                ZF(FF === pF ? null : FF)
              },
              children: (0, HU.jsx)(GV.d, {
                itemName: FF,
                amount: 0
              })
            })
          }, FF)))
        }), (0, HU.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== pF && (0, HU.jsxs)(HU.Fragment, {
            children: [(0, HU.jsx)(eV.b, {
              text: yF[pF]
            }), " \xb7 ", (0, HU.jsx)(eV.b, {
              text: yF[fF(pF)]
            })]
          }), null === pF && VF(`${GN}coreRecipeTap`)]
        })]
      })
    }

    function MN(FF) {
      var LF, yF;
      let {
        def: EF,
        tier: VF,
        itemNames: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), pF = VF > 1 ? bF(VF - 1) : void 0, uF = Math.round(2 * EF.islandRadius), HF = pF ? Math.round(2 * pF.islandRadius) : uF, NF = VF >= 3 ? rE(VF) : null;
      return (0, HU.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, HU.jsxs)("ul", {
          className: HV()("Baf2CoreStats", {
            Four: null !== NF
          }),
          children: [(0, HU.jsx)(vN, {
            value: `${uF}\xd7${uF}`,
            label: ZF(`${GN}coreStatIsland`),
            more: uF - HF
          }), (0, HU.jsx)(vN, {
            value: String(EF.machineAllowance),
            label: ZF(`${GN}coreStatMachines`),
            more: EF.machineAllowance - (null !== (LF = null === pF || void 0 === pF ? void 0 : pF.machineAllowance) && void 0 !== LF ? LF : EF.machineAllowance)
          }), (0, HU.jsx)(vN, {
            value: String(EF.beltAllowance),
            label: ZF(`${GN}coreStatBelts`),
            more: EF.beltAllowance - (null !== (yF = null === pF || void 0 === pF ? void 0 : pF.beltAllowance) && void 0 !== yF ? yF : EF.beltAllowance)
          }), null !== NF && (0, HU.jsx)(vN, {
            value: String(NF),
            label: ZF(`${GN}coreStatStorage`),
            more: NF - (pF ? rE(VF - 1) : NF)
          })]
        }), EF.reward && (0, HU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, HU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: ZF(`${GN}coreRewardItem`)
          }), (0, HU.jsx)(eN, {
            item: EF.reward,
            itemNames: UF
          })]
        }), EF.newDeposits.length > 0 && (0, HU.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, HU.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: ZF(EF.newDeposits.length > 1 ? `${GN}coreRewardDeposits` : `${GN}coreRewardDeposit`)
          }), bN(EF).map((FF => {
            let [LF, yF] = FF;
            return (0, HU.jsx)(eN, {
              item: LF,
              itemNames: UF,
              children: yF > 1 && ` \xd7${yF}`
            }, LF)
          }))]
        }), EF.unlocks.length > 0 && (0, HU.jsx)(QN, {
          items: EF.unlocks,
          itemNames: UF
        }), (0, HU.jsx)(wN, {
          tier: VF
        })]
      })
    }

    function wN(FF) {
      let {
        tier: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), EF = FV[LF];
      if (!EF) return null;
      const VF = dE(LF, 0, 0).barrierMax !== dE(LF - 1, 0, 0).barrierMax;
      return (0, HU.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, HU.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: VF ? OE.Chestplate : lE,
            amount: 0
          })
        }), yF(`${GN}gearPerkLine`, {
          perk: yF(`${GN}${EF}`)
        })]
      })
    }

    function aN(FF, LF) {
      return null === FF ? LF : FF.value
    }

    function RN(FF, LF, yF, EF) {
      return null === FF || yF - FF.atMs >= EF ? null : Object.is(FF.value, LF) ? FF.armed ? null : FF : FF.armed ? FF : {
        ...FF,
        armed: !0
      }
    }

    function qN(FF, LF) {
      const yF = LF.filter((LF => {
        var yF;
        return !1 !== (null === (yF = FF.get(LF)) || void 0 === yF ? void 0 : yF.value)
      }));
      for (const [EF, VF] of FF) VF.value && !LF.includes(EF) && yF.push(EF);
      return yF
    }

    function gN(FF, LF) {
      const [yF, VF] = (0, EF.useState)((() => new Map)), UF = () => {
        VF((LF => function(FF, LF, yF, EF) {
          var VF;
          let UF = null;
          for (const [ZF, pF] of FF) {
            const VF = RN(pF, LF(ZF), yF, EF);
            VF !== pF && (UF ??= new Map(FF), null === VF ? UF.delete(ZF) : UF.set(ZF, VF))
          }
          return null !== (VF = UF) && void 0 !== VF ? VF : FF
        }(LF, FF, Date.now(), wV.c)))
      };
      (0, EF.useEffect)((() => {
        UF()
      }), [LF]), (0, EF.useEffect)((() => {
        if (0 === yF.size) return;
        const FF = Math.min(...[...yF.values()].map((FF => FF.atMs))),
          LF = setTimeout(UF, Math.max(0, FF + wV.c - Date.now()) + 1);
        return () => {
          clearTimeout(LF)
        }
      }), [yF, LF]);
      return [yF, (LF, yF) => {
        VF((EF => {
          const VF = new Map(EF);
          return VF.set(LF, function(FF, LF, yF) {
            return {
              value: FF,
              atMs: yF,
              armed: !Object.is(FF, LF)
            }
          }(yF, FF(LF), Date.now())), VF
        }))
      }]
    }
    const fN = "buildAFactory2Game:";

    function tN(FF) {
      let {
        message: LF,
        itemNames: yF
      } = FF;
      const VF = vZ(),
        {
          t: UF
        } = (0, CV.H)(),
        [ZF, pF] = (0, EF.useState)(!1),
        [uF, HF] = function(FF) {
          const [LF, yF] = gN((LF => FF.includes(LF)), FF);
          return [qN(LF, FF), yF]
        }(LF.baf2CoreBankPaused),
        NF = new Set(uF),
        rF = [...LF.baf2CoreBanked];
      for (const EF of NF) rF.some((FF => {
        let [LF] = FF;
        return LF === EF
      })) || rF.push([EF, 0]);
      return 0 === rF.length ? null : (0, HU.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, HU.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": ZF,
          onClick: () => {
            pF(!ZF)
          },
          children: [(0, HU.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: UF(`${fN}coreBankedLater`)
          }), (0, HU.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: rF.map((FF => {
              let [LF, yF] = FF;
              const EF = NF.has(LF);
              return (0, HU.jsxs)("span", {
                className: HV()({
                  Paused: EF
                }),
                title: EF ? UF(`${fN}coreBankPausedTag`) : void 0,
                children: [(0, HU.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, HU.jsx)(GV.d, {
                    itemName: LF,
                    amount: 0
                  })
                }), yF, EF && (0, HU.jsx)(JV.b, {
                  name: "pause"
                })]
              }, LF)
            }))
          }), (0, HU.jsx)(JV.b, {
            name: ZF ? "angle-up" : "angle-down"
          })]
        }), ZF && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)("ul", {
            children: rF.map((FF => {
              let [LF, EF] = FF;
              const ZF = NF.has(LF);
              return (0, HU.jsxs)("li", {
                children: [(0, HU.jsxs)(eN, {
                  item: LF,
                  itemNames: yF,
                  children: [(0, HU.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: EF
                  }), ZF && (0, HU.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: UF(`${fN}coreBankPausedTag`)
                  })]
                }), (0, HU.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, HU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === EF,
                    onClick: () => {
                      VF.send(QF, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: LF,
                        baf2CoreAmount: EF
                      })
                    },
                    children: UF(`${fN}coreTake`)
                  }), (0, HU.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      VF.send(QF, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: LF
                      }), HF(LF, !ZF)
                    },
                    children: UF(ZF ? `${fN}coreBankResume` : `${fN}coreBankStop`)
                  })]
                })]
              }, LF)
            }))
          }), (0, HU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UF(`${fN}coreBankNote`)
          })]
        })]
      })
    }
    const XN = "buildAFactory2Game:";

    function kN(FF) {
      const LF = Math.max(0, Math.floor(FF));
      return `${Math.floor(LF/60)}:${String(LF%60).padStart(2,"0")}`
    }

    function PN(FF) {
      let {
        item: LF
      } = FF;
      return (0, HU.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, HU.jsx)(GV.d, {
          itemName: LF,
          amount: 0
        })
      })
    }

    function nN() {
      return (0, HU.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, HU.jsx)(JV.b, {
          name: "bolt"
        })
      })
    }

    function IN(FF) {
      let {
        charge: LF,
        hint: yF,
        itemNames: EF
      } = FF;
      const VF = vZ(),
        {
          t: UF
        } = (0, CV.H)(),
        [ZF, pF, uF, HF, NF, rF, AF] = LF,
        [CF, JF] = function(FF) {
          var LF;
          const [yF, EF] = gN((() => FF), FF);
          return [aN(null !== (LF = yF.get("")) && void 0 !== LF ? LF : null, FF), FF => {
            EF("", FF)
          }]
        }(AF),
        GF = CF === AF ? rF : !CF,
        eF = HF >= NF,
        bF = ZF.find((FF => {
          let [, LF, yF] = FF;
          return yF < .9 * LF
        }));
      let vF = `${XN}coreChargeWaiting`,
        MF = {};
      return eF ? vF = `${XN}coreChargeDone` : CF ? vF = `${XN}coreChargeStopped` : GF && yF ? (vF = `${XN}${yF[0]}`, MF = {
        item: (0, oV.i)(UF, yF[1])
      }) : GF && bF ? (vF = `${XN}coreChargeShort`, MF = {
        item: (0, oV.i)(UF, bF[0])
      }) : GF && pF > 0 && !uF ? vF = `${XN}coreChargePower` : GF && (vF = `${XN}coreChargeRunning`), (0, HU.jsxs)("div", {
        className: HV()("Baf2CoreCharge", {
          Waiting: !GF && !eF,
          Done: eF
        }),
        children: [(0, HU.jsxs)("h4", {
          children: [UF(`${XN}coreChargeTitle`), (0, HU.jsx)("span", {
            children: UF(`${XN}coreChargeProgress`, {
              done: kN(HF),
              need: kN(NF)
            })
          })]
        }), (0, HU.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, HU.jsx)("div", {
            style: {
              width: 100 * Math.min(HF, NF) / NF + "%"
            }
          })
        }), (0, HU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ZF.map((FF => {
            var LF;
            let [yF, VF, ZF] = FF;
            const pF = ZF >= .9 * VF;
            return (0, HU.jsxs)("li", {
              className: HV()({
                Done: pF,
                Short: GF && !pF
              }),
              children: [(0, HU.jsx)(PN, {
                item: yF
              }), (0, HU.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, HU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, HU.jsx)(eV.b, {
                    text: null !== (LF = EF[yF]) && void 0 !== LF ? LF : yF
                  }), (0, HU.jsx)("span", {
                    children: UF(`${XN}coreChargeItem`, {
                      now: String(ZF),
                      need: String(VF)
                    })
                  })]
                }), (0, HU.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, HU.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*ZF/VF)}%`
                    }
                  })
                })]
              })]
            }, yF)
          })), pF > 0 && (0, HU.jsxs)("li", {
            className: HV()("Baf2CoreChargePower", {
              Short: GF && !uF
            }),
            children: [(0, HU.jsx)(nN, {}), (0, HU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, HU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, HU.jsx)("span", {
                  children: UF(`${XN}coreChargePowerRow`, {
                    power: VL(pF)
                  })
                })
              })
            })]
          })]
        }), (0, HU.jsx)("p", {
          className: "Baf2CoreHint",
          children: UF(vF, MF)
        }), !eF && (GF || CF) && (0, HU.jsx)("button", {
          type: "button",
          className: HV()("Baf2CoreChargeToggle", {
            Stopped: CF
          }),
          onClick: () => {
            VF.send(QF, {
              baf2CoreAction: "chargePause"
            }), JF(!CF)
          },
          children: UF(CF ? `${XN}coreChargeRestart` : `${XN}coreChargeStop`)
        })]
      })
    }

    function DN(FF) {
      let {
        charge: LF,
        reached: yF,
        itemNames: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)();
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2CoreCharge", {
          Done: yF
        }),
        children: [(0, HU.jsxs)("h4", {
          children: [VF(`${XN}coreChargeTitle`), (0, HU.jsx)("span", {
            children: VF(`${XN}coreChargeSpecTime`, {
              time: kN(LF.seconds)
            })
          })]
        }), (0, HU.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [LF.items.map((FF => {
            var LF;
            let {
              item: UF,
              amount: ZF
            } = FF;
            return (0, HU.jsxs)("li", {
              className: HV()({
                Done: yF
              }),
              children: [(0, HU.jsx)(PN, {
                item: UF
              }), (0, HU.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, HU.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, HU.jsx)(eV.b, {
                    text: null !== (LF = EF[UF]) && void 0 !== LF ? LF : UF
                  }), (0, HU.jsx)("span", {
                    children: VF(`${XN}coreChargeSpecItem`, {
                      need: String(ZF)
                    })
                  })]
                })
              })]
            }, UF)
          })), LF.powerPerS > 0 && (0, HU.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, HU.jsx)(nN, {}), (0, HU.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, HU.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, HU.jsx)("span", {
                  children: VF(`${XN}coreChargePowerRow`, {
                    power: VL(LF.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const WN = "buildAFactory2Game:";

    function KN(FF) {
      let {
        def: LF,
        reached: yF,
        banked: EF,
        itemNames: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)();
      return (0, HU.jsx)("ul", {
        className: "Baf2CoreCost",
        children: LF.cost.map((FF => {
          let {
            item: LF,
            amount: ZF
          } = FF;
          const pF = yF ? 0 : EF(LF);
          return (0, HU.jsx)("li", {
            children: (0, HU.jsx)(eN, {
              item: LF,
              itemNames: VF,
              children: (0, HU.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: pF > 0 ? UF(`${WN}coreBankedFor`, {
                  amount: String(pF),
                  total: String(ZF)
                }) : `\xd7${ZF}`
              })
            })
          }, LF)
        }))
      })
    }

    function cN(FF, LF) {
      if (LF >= NF()) return FF(`${WN}coreMaxTier`);
      const yF = HF[LF + 1];
      return yF && !yF.startsWith("upgradeCore") ? FF(`${WN}coreGateQuest`, {
        quest: FF(`${WN}quest_${yF}`)
      }) : FF(`${WN}coreGateClosed`)
    }

    function mN() {
      const {
        t: FF
      } = (0, CV.H)(), LF = vZ(), yF = (0, EF.useRef)(null), VF = (0, EF.useRef)(Date.now());
      return RH(!0, yF), (0, HU.jsx)("div", {
        ref: yF,
        className: "Baf2CoreGrow",
        children: (0, HU.jsx)(ZZ.i, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - VF.current >= 600 && LF.send(QF, {
              baf2CoreAction: "submit"
            })
          },
          children: FF(`${WN}coreGrow`)
        })
      })
    }

    function hN(FF) {
      let {
        message: LF,
        itemNames: yF,
        next: EF
      } = FF;
      const VF = vZ(),
        {
          t: UF
        } = (0, CV.H)(),
        ZF = LF.baf2CoreTier,
        pF = LF.baf2CoreReady,
        uF = LF.baf2CoreNeeds.filter((FF => {
          let [, LF, yF, EF] = FF;
          return EF > 0 && LF < yF
        })),
        HF = LF.baf2CoreNeeds.every((FF => {
          let [, LF, yF] = FF;
          return LF >= yF
        })),
        NF = LF.baf2CoreKeep;
      return (0, HU.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [pF && (0, HU.jsx)(mN, {}), (0, HU.jsx)("h3", {
            children: UF(`${WN}coreBring`)
          }), (0, HU.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: LF.baf2CoreNeeds.map((FF => {
              let [LF, EF, ZF, pF] = FF;
              return (0, HU.jsxs)("li", {
                className: HV()({
                  Done: EF >= ZF
                }),
                children: [(0, HU.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, HU.jsx)(GV.d, {
                    itemName: LF,
                    amount: 0
                  })
                }), (0, HU.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, HU.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, HU.jsx)(eV.b, {
                      text: yF[LF]
                    }), (0, HU.jsxs)("span", {
                      children: [EF, "/", ZF]
                    })]
                  }), (0, HU.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, HU.jsx)("div", {
                      style: {
                        width: 100 * EF / ZF + "%"
                      }
                    }), pF > 0 && (0, HU.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * pF / ZF + "%"
                      }
                    })]
                  })]
                }), pF > 0 && EF < ZF && (0, HU.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    VF.send(QF, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: LF
                    })
                  },
                  children: UF(`${WN}coreDeposit`, {
                    amount: String(pF)
                  })
                })]
              }, LF)
            }))
          }), LF.baf2CoreCharge && (0, HU.jsx)(IN, {
            charge: LF.baf2CoreCharge,
            hint: LF.baf2CoreChargeHint,
            itemNames: yF
          }), !pF && uF.length > 1 && (0, HU.jsx)(ZZ.i, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              VF.send(QF, {
                baf2CoreAction: "submit"
              })
            },
            children: UF(`${WN}coreHandOver`)
          }), !pF && void 0 !== NF && (0, HU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UF(`${WN}coreKeepRest`, {
              item: (0, oV.i)(UF, NF)
            })
          }), !pF && !HF && 0 === uF.length && void 0 === NF && (0, HU.jsx)("p", {
            className: "Baf2CoreHint",
            children: UF(`${WN}coreNothingHeld`)
          }), (0, HU.jsx)(tN, {
            message: LF,
            itemNames: yF
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HU.jsx)("h3", {
            children: UF(`${WN}coreRewards`)
          }), (0, HU.jsx)(MN, {
            def: EF,
            tier: ZF + 1,
            itemNames: yF
          })]
        })]
      })
    }

    function zN(FF) {
      let {
        message: LF,
        itemNames: yF,
        shown: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), UF = LF.baf2CoreTier, ZF = bF(EF), pF = EF <= UF, uF = new Map(LF.baf2CoreBanked), HF = !vF(UF, MF(LF)) && EF === UF;
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2CoreBody", {
          Locked: !pF
        }),
        children: [(0, HU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HU.jsx)("h3", {
            children: VF(pF ? `${WN}coreItTook` : `${WN}coreItNeeds`)
          }), 0 === ZF.cost.length && (0, HU.jsx)("p", {
            className: "Baf2CoreHint",
            children: VF(`${WN}coreTierStart`)
          }), ZF.cost.length > 0 && (0, HU.jsx)(KN, {
            def: ZF,
            reached: pF,
            banked: FF => {
              var LF;
              return function(FF, LF, yF, EF) {
                let VF = FF;
                for (let ZF = LF + 2; ZF <= yF; ZF++) {
                  var UF;
                  const FF = bF(ZF).cost.find((FF => FF.item === EF)),
                    LF = Math.min(VF, null !== (UF = null === FF || void 0 === FF ? void 0 : FF.amount) && void 0 !== UF ? UF : 0);
                  if (ZF === yF) return LF;
                  VF -= LF
                }
                return 0
              }(null !== (LF = uF.get(FF)) && void 0 !== LF ? LF : 0, UF, EF, FF)
            },
            itemNames: yF
          }), ZF.charge && (0, HU.jsx)(DN, {
            charge: ZF.charge,
            reached: pF,
            itemNames: yF
          }), HF && (0, HU.jsxs)(HU.Fragment, {
            children: [(0, HU.jsx)("p", {
              className: "Baf2CoreHint",
              children: cN(VF, UF)
            }), (0, HU.jsx)(tN, {
              message: LF,
              itemNames: yF
            })]
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, HU.jsx)("h3", {
            children: VF(pF ? `${WN}coreGave` : `${WN}coreLockedRewards`)
          }), (0, HU.jsx)(MN, {
            def: ZF,
            tier: EF,
            itemNames: yF
          })]
        })]
      })
    }

    function BN(FF, LF) {
      const {
        key: yF,
        params: EF
      } = CF(LF - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return FF(`${WN}${yF}`, EF)
    }
    const oN = "buildAFactory2Game:",
      sN = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      SN = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function lN(FF) {
      let {
        view: LF,
        close: yF,
        askIslands: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), [ZF, pF] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        if (!ZF) return;
        const FF = window.setTimeout((() => {
          pF(!1)
        }), wV.c);
        return () => {
          window.clearTimeout(FF)
        }
      }), [ZF]);
      const {
        message: uF,
        itemNames: HF
      } = LF, NF = uF.baf2CoreTier, rF = bF(NF), AF = vF(NF, MF(uF)), [GF, eF] = uF.baf2CoreMachines, [QF, wF] = uF.baf2CoreBelts, aF = uF.baf2CoreStorage, RF = uF.baf2CoreReady, [qF, gF] = (0, EF.useState)(null), fF = (null === qF || void 0 === qF ? void 0 : qF.at) === NF && qF.ready === RF ? qF.tier : AF ? NF + 1 : NF;
      let tF = "coreTierLocked";
      fF <= NF ? tF = "coreTierReached" : fF === NF + 1 && (tF = "coreTierNext");
      const XF = UF(`${oN}${bF(fF).nameKey}`),
        kF = fF === NF + 1 ? AF : null,
        PF = CF(fF, {
          tier: tF,
          stage: sN[tF],
          atomic: SN[tF]
        }),
        nF = UF(`${oN}${PF.key}`, {
          ...PF.params,
          name: XF
        }),
        IF = CF(NF, JF),
        DF = UF(`${oN}${IF.key}`, {
          ...IF.params,
          name: UF(`${oN}${rF.nameKey}`)
        });
      return (0, HU.jsx)(UZ.c, {
        close: yF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2CoreTitle",
                children: UF(`${oN}coreTitle`)
              }), void 0 !== uF.baf2CoreIslandName && (0, HU.jsx)("p", {
                className: "Baf2CoreIsland",
                children: uF.baf2CoreIslandName
              }), (0, HU.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, HU.jsx)("span", {
                  children: DF
                }), (0, HU.jsx)("span", {
                  className: HV()({
                    Full: GF >= eF
                  }),
                  children: UF(`${oN}coreMachineCount`, {
                    amount: String(GF),
                    total: String(eF)
                  })
                }), (0, HU.jsx)("span", {
                  className: HV()({
                    Full: QF >= wF
                  }),
                  children: UF(`${oN}coreBeltCount`, {
                    amount: String(QF),
                    total: String(wF)
                  })
                }), void 0 !== aF && (0, HU.jsx)("span", {
                  className: HV()({
                    Full: aF[0] >= aF[1]
                  }),
                  children: UF(`${oN}coreStorageCount`, {
                    amount: String(aF[0]),
                    total: String(aF[1])
                  })
                })]
              })]
            }), (0, HU.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [uF.baf2CoreIslands && (0, HU.jsx)(ZZ.d, {
                className: "Baf2CoreIslandsButton",
                disabled: ZF,
                onClick: () => {
                  pF(!0), VF()
                },
                children: UF(`${oN}islandsOpenButton`)
              }), (0, HU.jsx)(ZZ.h, {
                onClick: yF
              })]
            })]
          }), (0, HU.jsx)(JN, {
            tier: NF,
            shown: fF,
            EJ: FF => {
              gF({
                tier: FF,
                at: NF,
                ready: RF
              })
            }
          }), (0, HU.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [nF, fF > NF + 1 && (0, HU.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: BN(UF, fF)
            })]
          }), 6 === fF && fF > NF && (0, HU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: UF(`${oN}coreStagesNote`)
          }), 11 === fF && fF > NF && (0, HU.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: UF(`${oN}coreAtomicNote`)
          }), kF && (0, HU.jsx)(hN, {
            message: uF,
            itemNames: HF,
            next: kF
          }), !kF && (0, HU.jsx)(zN, {
            message: uF,
            itemNames: HF,
            shown: fF
          })]
        })
      })
    }
    const ON = {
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
    const jN = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: OV,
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

    function YN(FF) {
      return FF.baf2DropCometOreOnly ? "dropCometOre" : FF.baf2DropCometIsotope ? "seed" === FF.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function xN(FF) {
      let {
        message: LF,
        quests: yF,
        close: VF,
        leave: UF
      } = FF;
      const ZF = vZ(),
        {
          t: pF
        } = (0, CV.H)(),
        uF = (0, IH.g)(aV, yF.get()),
        HF = function(FF) {
          var LF;
          if (!kF(FF.tutorial)) return null;
          const yF = FF.rows.find((FF => FF.current)),
            EF = yF ? ON[yF.key] : void 0;
          return null !== (LF = null !== EF && void 0 !== EF ? EF : FF.side ? ON[FF.side.row.key] : void 0) && void 0 !== LF ? LF : null
        }(uF),
        NF = null === uF.tier || xV(uF.tier),
        rF = NF ? jN : jN.filter((FF => {
          let {
            item: LF
          } = FF;
          return LF !== OV
        })),
        [AF, CF] = (0, EF.useState)(null),
        JF = null !== AF && void 0 !== AF ? AF : !LF.baf2DropFoundSalvage && NF,
        GF = LF.baf2DropRuinDistance,
        eF = LF.baf2DropComet,
        bF = LF.baf2DropOldWorks,
        vF = LF.baf2DropGrove,
        QF = function(FF) {
          return 2 + Number(void 0 !== FF.baf2DropComet) + Number(!!FF.baf2DropOwedComet || void 0 !== FF.baf2DropOwedWaitMinutes) + Number(void 0 !== FF.baf2DropDigDistance) + Number(void 0 !== FF.baf2DropOldWorks) + Number(void 0 !== FF.baf2DropGrove)
        }(LF),
        MF = FF => {
          ZF.send("baf2Drop", {
            baf2DropTo: FF
          }), UF()
        };
      let wF = pF("buildAFactory2Game:dropRuinNone");
      if (null !== GF) {
        let FF = LF.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        LF.baf2DropRuinOldWorks && (FF = "dropRuinOldWorks");
        const yF = void 0 === LF.baf2DropRuinCluster ? pF("buildAFactory2Game:dropRuinOpen") : pF("buildAFactory2Game:dropRuinCluster", {
          count: String(LF.baf2DropRuinCluster)
        });
        wF = `${pF(`buildAFactory2Game:${FF}`,{distance:String(GF)})} ${yF}`
      }
      let aF = pF("buildAFactory2Game:dropBelowDescription");
      void 0 !== LF.baf2DropBelowLook && (aF = pF("buildAFactory2Game:dropBelowLook", {
        look: pF(LF.baf2DropBelowLook)
      }));
      const RF = "buildAFactory2Game:wildsRegion_survivorGrove" === LF.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        qF = pU(pF, 60 * function(FF) {
          const [LF, yF] = (0, EF.useState)((() => Date.now())), [VF, UF] = (0, EF.useState)(LF);
          return (0, EF.useEffect)((() => {
            const FF = Date.now();
            yF(FF), UF(FF)
          }), [FF]), (0, EF.useEffect)((() => {
            const FF = window.setInterval((() => {
              UF(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(FF)
            }
          }), []), Math.max(1, FF.baf2DropRenewMinutes - Math.floor((VF - LF) / 6e4))
        }(LF)),
        gF = function(FF, LF, yF) {
          return "ruin" === FF && !yF || "owed" === FF && !LF.baf2DropOwedComet ? null : FF
        }(HF, LF, null !== GF),
        fF = function(FF) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          return HV()("Baf2DropTile", ...yF, {
            Wanted: gF === FF
          })
        };
      return (0, HU.jsx)(UZ.c, {
        close: VF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, HU.jsxs)("section", {
          className: HV()("Baf2Panel Baf2DropMap", {
            Many: QF >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: pF("buildAFactory2Game:dropMapTitle")
              }), (0, HU.jsx)("p", {
                children: pF("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, HU.jsx)(ZZ.h, {
              onClick: VF
            })]
          }), (0, HU.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== eF && (0, HU.jsxs)(ZZ.v, {
              className: fF("comet", "Baf2DropComet"),
              onClick: () => {
                MF("comet")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropComet")
              }), (0, HU.jsx)("span", {
                children: pF(`buildAFactory2Game:${YN(LF)}`, {
                  distance: String(eF)
                })
              })]
            }), LF.baf2DropOwedComet && (0, HU.jsxs)(ZZ.v, {
              className: fF("owed", "Baf2DropComet"),
              onClick: () => {
                MF("owed")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropOwedComet")
              }), (0, HU.jsx)("span", {
                children: LF.baf2DropOwedIsotope ? pF("buildAFactory2Game:dropOwedIsotopeDescription") : pF("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== LF.baf2DropOwedWaitMinutes && (0, HU.jsxs)(ZZ.v, {
              className: fF("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropOwedComet")
              }), (0, HU.jsx)("span", {
                children: pF("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(LF.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, HU.jsxs)(ZZ.d, {
              className: fF("below"),
              onClick: () => {
                MF("below")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropBelow")
              }), (0, HU.jsx)("span", {
                children: aF
              })]
            }), void 0 !== LF.baf2DropDigDistance && (0, HU.jsxs)(ZZ.l, {
              className: fF("dig"),
              onClick: () => {
                MF("dig")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropDig")
              }), (0, HU.jsx)("span", {
                children: pF("buildAFactory2Game:dropDigDescription", {
                  distance: String(LF.baf2DropDigDistance),
                  y: ZU(LF.baf2DropDigY)
                })
              })]
            }), void 0 !== vF && (0, HU.jsxs)(ZZ.l, {
              className: fF("grove", "Baf2DropGrove"),
              onClick: () => {
                MF("grove")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropGrove")
              }), (0, HU.jsx)("span", {
                children: pF(`buildAFactory2Game:${RF}`, {
                  distance: String(vF)
                })
              })]
            }), (0, HU.jsxs)(ZZ.i, {
              className: fF("ruin"),
              disabled: null === GF,
              onClick: () => {
                MF("ruin")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropRuin")
              }), (0, HU.jsx)("span", {
                children: wF
              })]
            }), void 0 !== bF && (0, HU.jsxs)(ZZ.I, {
              className: fF("works"),
              onClick: () => {
                MF("works")
              },
              children: [(0, HU.jsx)("strong", {
                children: pF("buildAFactory2Game:dropOldWorks")
              }), (0, HU.jsx)("span", {
                children: pF("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(bF)
                })
              })]
            })]
          }), (0, HU.jsx)("p", {
            className: "Baf2DropRenew",
            children: pF("buildAFactory2Game:dropRenew", {
              time: qF
            })
          }), (0, HU.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: JF,
            onToggle: FF => {
              FF.currentTarget.open !== JF && CF(FF.currentTarget.open)
            },
            children: [(0, HU.jsx)("summary", {
              children: pF("buildAFactory2Game:dropSalvageWhat")
            }), (0, HU.jsx)("p", {
              children: pF("buildAFactory2Game:dropSalvageIntro")
            }), (0, HU.jsx)("ul", {
              children: rF.map((FF => {
                let {
                  item: LF,
                  nameKey: yF,
                  useKey: EF,
                  params: VF
                } = FF;
                return (0, HU.jsxs)("li", {
                  children: [(0, HU.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, HU.jsx)(GV.d, {
                      itemName: LF,
                      amount: 0
                    })
                  }), (0, HU.jsxs)("span", {
                    children: [(0, HU.jsx)("strong", {
                      children: pF(yF)
                    }), ": ", pF(EF, VF)]
                  })]
                }, LF)
              }))
            })]
          })]
        })
      })
    }
    const TN = "buildAFactory2Game:";

    function iN(FF, LF) {
      return FF.sendIslandEdit(yL, {
        baf2CoopAction: "leave",
        baf2IslandId: LF.baf2IslandId
      })
    }

    function dN(FF) {
      let {
        card: LF,
        canRename: yF,
        done: VF,
        t: UF
      } = FF;
      const ZF = vZ(),
        [pF, uF] = (0, EF.useState)(LF.baf2IslandName),
        HF = du(pF),
        NF = "" === HF || FH(HF),
        rF = () => {
          !NF && yF && (HF !== LF.baf2IslandName ? VF(ZF.sendIslandEdit(LL, {
            baf2IslandsAction: "rename",
            baf2IslandId: LF.baf2IslandId,
            baf2IslandName: HF
          })) : VF(null))
        },
        AF = () => {
          VF(null)
        };
      return (0, HU.jsxs)("div", {
        className: "Baf2IslandForm",
        ...wH(AF),
        children: [(0, HU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [UF(`${TN}islandsRenameLabel`), (0, HU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: pF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: aH,
            onChange: FF => {
              uF(FF.target.value)
            },
            ...MH(rF, AF)
          })]
        }), "" === HF && (0, HU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: UF(`${TN}islandsRenameEmpty`)
        }), FH(HF) && (0, HU.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: UF(`${TN}islandsNameReserved`)
        }), (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, HU.jsx)(ZZ.l, {
            disabled: NF || !yF,
            onClick: rF,
            children: UF(`${TN}islandsRenameSave`)
          }), (0, HU.jsx)(ZZ.d, {
            onClick: AF,
            children: UF(`${TN}islandsCancel`)
          })]
        })]
      })
    }

    function Fr(FF) {
      let {
        card: LF,
        canDelete: yF,
        done: VF,
        t: UF
      } = FF;
      const ZF = vZ(),
        [pF, uF] = (0, EF.useState)(""),
        HF = function(FF, LF) {
          return du(FF).toLowerCase() === du(LF).toLowerCase()
        }(pF, LF.baf2IslandName),
        NF = () => {
          HF && yF && VF(ZF.sendIslandEdit(LL, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: LF.baf2IslandId
          }))
        },
        rF = () => {
          VF(null)
        },
        AF = NH("name"),
        [CF, JF = ""] = UF(`${TN}islandsDeleteConfirm`, {
          name: AF
        }).split(AF);
      return (0, HU.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...wH(rF),
        children: [(0, HU.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, HU.jsxs)("span", {
            children: [CF, (0, HU.jsx)("strong", {
              children: LF.baf2IslandName
            }), JF]
          }), (0, HU.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: pF,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: aH,
            onChange: FF => {
              uF(FF.target.value)
            },
            ...MH(NF, rF)
          })]
        }), eH(LF) && (0, HU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: UF(`${TN}islandsDeleteLeftBack`)
        }), (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, HU.jsx)(ZZ.I, {
            disabled: !HF || !yF,
            onClick: NF,
            children: UF(`${TN}islandsDeleteForGood`)
          }), (0, HU.jsx)(ZZ.d, {
            onClick: rF,
            children: UF(`${TN}islandsCancel`)
          })]
        })]
      })
    }

    function Lr(FF) {
      let {
        members: LF,
        t: yF
      } = FF;
      const EF = LF.length;
      return (0, HU.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, HU.jsxs)("span", {
          children: [1 === EF ? yF(`${TN}islandsPlayersOne`) : yF(`${TN}islandsPlayers`, {
            count: String(EF)
          }), " "]
        }), LF.map(((FF, LF) => (0, HU.jsxs)("span", {
          className: HV()("Baf2IslandMember", {
            Here: FF.baf2MemberHere
          }),
          title: FF.baf2MemberHere ? yF(`${TN}islandsPlayerHere`) : void 0,
          children: [FF.baf2MemberName, LF < EF - 1 ? ", " : ""]
        }, FF.baf2MemberKey)))]
      })
    }

    function yr(FF) {
      let {
        card: LF,
        answered: yF,
        nowMs: VF,
        t: UF
      } = FF;
      const ZF = vZ(),
        [pF, uF] = (0, EF.useState)(new Map),
        HF = eH(LF);
      if (!HF) return null;
      return (0, HU.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, HU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: UF(`${TN}islandsLeftTitle`)
        }), (0, HU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: HF.left.map((FF => {
            const EF = FF.baf2LeftKey,
              NF = vH(pF.get(EF), yF, VF),
              rF = function(FF) {
                return 1 === FF ? [`${Yu}islandsLeftItemsOne`] : [`${Yu}islandsLeftItems`, {
                  count: String(FF)
                }]
              }(FF.baf2LeftItems);
            return (0, HU.jsx)("li", {
              className: HV()("Baf2IslandPerson", {
                Pending: NF
              }),
              children: (0, HU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, HU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2LeftName
                }), (0, HU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: UF(rF[0], rF[1])
                }), HF.claim && (0, HU.jsx)(ZZ.l, {
                  className: "Baf2IslandPersonButton",
                  disabled: NF,
                  onClick: () => {
                    (FF => {
                      const yF = ZF.sendIslandEdit(yL, {
                        baf2CoopAction: "claim",
                        baf2IslandId: LF.baf2IslandId,
                        baf2LeftKey: FF
                      });
                      uF((LF => new Map(LF).set(FF, {
                        atMs: Date.now(),
                        answer: yF
                      })))
                    })(EF)
                  },
                  children: UF(`${TN}islandsClaim`)
                })]
              })
            }, EF)
          }))
        }), HF.goThere && (0, HU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: UF(`${TN}islandsClaimGoThere`)
        })]
      })
    }

    function Er(FF) {
      let {
        card: LF,
        view: yF,
        blocked: VF,
        maxIslands: UF,
        answered: ZF,
        nowMs: pF,
        done: uF,
        openSocial: HF,
        t: NF
      } = FF;
      const rF = vZ(),
        [AF, CF] = (0, EF.useState)(new Map),
        [JF, GF] = (0, EF.useState)(new Map),
        [eF, bF] = (0, EF.useState)(null),
        vF = (0, EF.useRef)(null);
      fH(vF);
      const QF = LF.baf2IslandId,
        MF = LF.baf2IslandCoop,
        wF = null !== MF && void 0 !== MF && MF.baf2CoopMembers.some((FF => FF.baf2MemberKey === eF)) ? eF : null,
        aF = function(FF, LF) {
          const yF = FF.baf2IslandCoop;
          return yF && bH(yF) || null !== LF ? void 0 : FF.baf2IslandInvitable
        }(LF, VF),
        RF = function(FF, LF) {
          const yF = FF.baf2IslandCoop;
          return yF && bH(yF) ? {
            key: `${Yu}islandsCoopFull`,
            params: {
              max: String(yF.baf2CoopMax)
            }
          } : void 0 !== FF.baf2IslandInvitable && null === LF || yF && !yF.baf2CoopManageHere ? null : "degraded" === LF || "stuck" === LF ? {
            key: `${Yu}islandsInviteNotLoaded`
          } : null === LF || function(FF) {
            return "notHome" === FF || "wilds" === FF || "visiting" === FF
          }(LF) || VH(LF) ? {
            key: `${Yu}islandsInviteGoThere`
          } : {
            key: `${Yu}islandsInviteBusy`
          }
        }(LF, VF),
        qF = () => {
          var FF;
          bF(null), null === (FF = vF.current) || void 0 === FF || FF.focus()
        };
      return (0, HU.jsxs)("div", {
        ref: vF,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...wH(null === wF ? uF : qF),
        children: [MF && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: NF(`${TN}islandsPlayersTitle`, {
              count: String(MF.baf2CoopMembers.length),
              max: String(MF.baf2CoopMax)
            })
          }), (0, HU.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: MF.baf2CoopMembers.map(((FF, LF) => {
              const EF = FF.baf2MemberKey,
                VF = vH(AF.get(EF), ZF, pF);
              return (0, HU.jsxs)("li", {
                className: HV()("Baf2IslandPerson", {
                  Pending: VF
                }),
                children: [(0, HU.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, HU.jsx)("span", {
                    className: HV()("Baf2IslandPersonName", {
                      Here: FF.baf2MemberHere
                    }),
                    children: FF.baf2MemberName
                  }), FF.baf2MemberHere && (0, HU.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: NF(`${TN}islandsPlayerHere`)
                  }), 0 === LF && (0, HU.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: NF(`${TN}islandsPlayerOwner`)
                  }), yF.remove && LF > 0 && !VF && wF !== EF && (0, HU.jsx)(ZZ.M, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var FF;
                      bF(EF), null === (FF = vF.current) || void 0 === FF || FF.focus()
                    },
                    children: NF(`${TN}islandsRemove`)
                  })]
                }), wF === EF && (0, HU.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, HU.jsx)("p", {
                    children: rH(NF, `${TN}islandsRemoveConfirm`, {
                      player: FF.baf2MemberName
                    })
                  }), (0, HU.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, HU.jsx)(ZZ.I, {
                      onClick: () => {
                        (FF => {
                          const LF = rF.sendIslandEdit(yL, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: QF,
                            baf2MemberKey: FF.baf2MemberKey
                          });
                          CF((yF => new Map(yF).set(FF.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: LF
                          }))), qF()
                        })(FF)
                      },
                      children: NF(`${TN}islandsRemoveYes`)
                    }), (0, HU.jsx)(ZZ.d, {
                      onClick: qF,
                      children: NF(`${TN}islandsCancel`)
                    })]
                  })]
                })]
              }, EF)
            }))
          })]
        }), (void 0 !== aF || null !== RF) && (0, HU.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: NF(`${TN}islandsInviteTitle`)
        }), !MF && (void 0 !== aF || null !== RF) && (0, HU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: NF(`${TN}islandsInviteShareNote`)
        }), 0 === (null === aF || void 0 === aF ? void 0 : aF.length) && (0, HU.jsx)(Vr, {
          openSocial: HF,
          t: NF
        }), void 0 !== aF && aF.length > 0 && (0, HU.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: aF.map((FF => {
            const LF = !0 === FF.baf2InvitableSent || vH(JF.get(FF.baf2InvitableId), ZF, pF);
            return (0, HU.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, HU.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, HU.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: FF.baf2InvitableName
                }), FF.baf2InvitableFull && !LF && (0, HU.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: NF(`${TN}islandsInviteTheirFull`, {
                    max: String(UF)
                  })
                }), (LF || !FF.baf2InvitableFull) && (0, HU.jsx)(ZZ.l, {
                  className: "Baf2IslandPersonButton",
                  disabled: LF,
                  onClick: () => {
                    (FF => {
                      const LF = rF.sendIslandEdit(yL, {
                        baf2CoopAction: "invite",
                        baf2IslandId: QF,
                        baf2InvitableId: FF
                      });
                      GF((yF => new Map(yF).set(FF, {
                        atMs: Date.now(),
                        answer: LF
                      })))
                    })(FF.baf2InvitableId)
                  },
                  children: NF(LF ? `${TN}islandsInvited` : `${TN}islandsInvite`)
                })]
              })
            }, FF.baf2InvitableId)
          }))
        }), RF && (0, HU.jsx)(kH, {
          note: RF,
          t: NF
        }), (0, HU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, HU.jsx)(ZZ.d, {
            onClick: uF,
            children: NF(`${TN}islandsDone`)
          })
        })]
      })
    }

    function Vr(FF) {
      let {
        openSocial: LF,
        t: yF
      } = FF;
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: yF(LF ? `${TN}islandsInviteNobody` : `${TN}islandsInviteNobodyGuest`)
        }), LF && (0, HU.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, HU.jsx)(ZZ.d, {
            onClick: LF,
            children: yF("socialBar:social")
          })
        })]
      })
    }

    function Ur(FF) {
      let {
        className: LF,
        text: yF,
        ConfirmButton: VF,
        confirmLabel: UF,
        canConfirm: ZF,
        send: pF,
        done: uF,
        t: HF
      } = FF;
      const NF = (0, EF.useRef)(null);
      fH(NF);
      const rF = () => {
        uF(null)
      };
      return (0, HU.jsxs)("div", {
        ref: NF,
        tabIndex: -1,
        className: HV()("Baf2IslandForm", LF),
        ...wH(rF),
        children: [(0, HU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: yF
        }), (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, HU.jsx)(VF, {
            disabled: !ZF,
            onClick: () => {
              ZF && uF(pF())
            },
            children: UF
          }), (0, HU.jsx)(ZZ.d, {
            onClick: rF,
            children: HF(`${TN}islandsCancel`)
          })]
        })]
      })
    }

    function Zr(FF) {
      return "hidden" !== FF
    }

    function pr(FF) {
      var LF, yF;
      let {
        card: VF,
        keepOwn: UF,
        blocked: ZF,
        maxIslands: pF,
        serverNowMs: uF,
        nowMs: HF,
        actions: NF,
        full: rF,
        waits: AF,
        answered: CF,
        mode: JF,
        setMode: GF,
        pending: eF,
        onSent: bF,
        switchTo: vF,
        leave: QF,
        coopOn: MF,
        openSocial: wF,
        t: aF
      } = FF;
      const RF = vZ(),
        qF = VF.baf2IslandActive,
        gF = qF ? null : function(FF, LF) {
          if (FF <= 0) return null;
          const yF = LF - FF;
          if (yF < yU) return [`${Yu}islandsPlayedJustNow`];
          if (yF < xu) return [`${Yu}islandsPlayedMinutes`, {
            minutes: String(Math.floor(yF / yU))
          }];
          if (yF < Tu) return [`${Yu}islandsPlayedHours`, {
            hours: String(Math.floor(yF / xu))
          }];
          const EF = Math.floor(yF / Tu);
          return 1 === EF ? [`${Yu}islandsPlayedDay`] : [`${Yu}islandsPlayedDays`, {
            days: String(EF)
          }]
        }(VF.baf2IslandLastPlayedMs, uF),
        fF = void 0 === (tF = VF.baf2IslandItems) ? null : 0 === tF ? [`${Yu}islandsItemsNone`] : 1 === tF ? [`${Yu}islandsItemsOne`] : [`${Yu}islandsItems`, {
          count: String(tF)
        }];
      var tF;
      const XF = function(FF) {
          return FF ? 1 === FF ? [`${Yu}islandsWaitingOne`] : [`${Yu}islandsWaiting`, {
            count: String(FF)
          }] : null
        }(VF.baf2IslandWaiting),
        kF = VF.baf2IslandUnreadable,
        PF = VF.baf2IslandCoop,
        nF = GH(VF, NF, UF, rF, MF, ZF),
        IF = (0, EF.useRef)(null);
      RH(null !== JF, IF);
      const DF = () => {
          var FF;
          GF(null), null === (FF = IF.current) || void 0 === FF || FF.focus()
        },
        WF = (FF, LF) => {
          DF(), null !== FF && bF(FF, LF)
        },
        KF = (FF, LF) => aF(`${TN}${FF}`, {
          time: pU(aF, LF)
        });
      return (0, HU.jsxs)("li", {
        ref: IF,
        tabIndex: -1,
        className: HV()("Baf2IslandCard", {
          Active: qF,
          Pending: eF,
          Shared: void 0 !== PF
        }),
        children: [(0, HU.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, HU.jsx)("strong", {
            className: "Baf2IslandName",
            children: VF.baf2IslandName
          }), qF && (0, HU.jsx)("span", {
            className: "Baf2IslandBadge",
            children: aF(`${TN}islandsOnThis`)
          }), PF && (0, HU.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: aF(`${TN}islandsShared`)
          })]
        }), "member" === (null === PF || void 0 === PF ? void 0 : PF.baf2CoopRole) && (0, HU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: rH(aF, `${TN}islandsSharedBy`, {
            owner: PF.baf2CoopOwner
          })
        }), void 0 !== kF && (0, HU.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: aF("newer" === kF ? `${TN}islandsUnreadable` : `${TN}islandsDamaged`)
        }), "corrupt" === kF && rF && (0, HU.jsx)("p", {
          className: "Baf2IslandStats",
          children: aF(`${TN}islandsDamagedFull`)
        }), void 0 === kF && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)(XH, {
            tier: VF.baf2IslandTier,
            t: aF
          }), (0, HU.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, HU.jsx)("span", {
              children: 1 === VF.baf2IslandQuestsDone ? aF(`${TN}islandsQuestsDoneOne`) : aF(`${TN}islandsQuestsDone`, {
                count: String(VF.baf2IslandQuestsDone)
              })
            }), (0, HU.jsx)("span", {
              children: 1 === VF.baf2IslandMachines ? aF(`${TN}islandsMachinesOne`) : aF(`${TN}islandsMachines`, {
                count: String(VF.baf2IslandMachines)
              })
            }), fF && (0, HU.jsx)("span", {
              children: aF(fF[0], fF[1])
            }), XF && (0, HU.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: aF(XF[0], XF[1])
            }), gF && (0, HU.jsx)("span", {
              children: aF(gF[0], gF[1])
            })]
          })]
        }), PF && void 0 === PF.baf2CoopState && "people" !== JF && (0, HU.jsx)(Lr, {
          members: PF.baf2CoopMembers,
          t: aF
        }), null === JF && (0, HU.jsx)(yr, {
          card: VF,
          answered: CF,
          nowMs: HF,
          t: aF
        }), nF.note && (0, HU.jsx)(kH, {
          note: nF.note,
          className: HV()({
            Unreachable: void 0 !== (null === PF || void 0 === PF ? void 0 : PF.baf2CoopState)
          }),
          t: aF
        }), "rename" === JF && (0, HU.jsx)(dN, {
          card: VF,
          canRename: "enabled" === nF.rename,
          done: WF,
          t: aF
        }), "delete" === JF && (0, HU.jsx)(Fr, {
          card: VF,
          canDelete: "enabled" === nF.delete,
          done: FF => {
            WF(FF, PF ? "delete" : void 0)
          },
          t: aF
        }), "people" === JF && (0, HU.jsx)(Er, {
          card: VF,
          view: nF,
          blocked: ZF,
          maxIslands: pF,
          answered: CF,
          nowMs: HF,
          done: DF,
          openSocial: wF,
          t: aF
        }), "leave" === JF && (0, HU.jsx)(Ur, {
          className: "Leave",
          text: rH(aF, `${TN}islandsLeaveConfirm`, {
            island: VF.baf2IslandName,
            owner: null !== (LF = null === (yF = VF.baf2IslandCoop) || void 0 === yF ? void 0 : yF.baf2CoopOwner) && void 0 !== LF ? LF : ""
          }),
          ConfirmButton: ZZ.I,
          confirmLabel: aF(`${TN}islandsLeaveYes`),
          canConfirm: "enabled" === nF.leave,
          send: () => iN(RF, VF),
          done: FF => {
            WF(FF, "leave"), null !== FF && qF && QF()
          },
          t: aF
        }), "unshare" === JF && (0, HU.jsx)(Ur, {
          className: "Unshare",
          text: rH(aF, `${TN}islandsStopSharingConfirm`, {
            island: VF.baf2IslandName
          }),
          ConfirmButton: ZZ.l,
          confirmLabel: aF(`${TN}islandsStopSharing`),
          canConfirm: "enabled" === nF.unshare,
          send: () => RF.sendIslandEdit(yL, {
            baf2CoopAction: "unshare",
            baf2IslandId: VF.baf2IslandId
          }),
          done: FF => {
            WF(FF), null !== FF && QF()
          },
          t: aF
        }), null === JF && !eF && (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": VF.baf2IslandName,
          children: [Zr(nF.switch) && (0, HU.jsx)(ZZ.l, {
            disabled: "enabled" !== nF.switch,
            onClick: vF,
            children: "tryAgain" === nF.switchLabel ? aF(`${TN}islandsTryAgain`) : AF.switch > 0 ? KF("islandsSwitchIn", AF.switch) : aF(`${TN}islandsSwitch`)
          }), Zr(nF.rename) && (0, HU.jsx)(ZZ.d, {
            disabled: "enabled" !== nF.rename,
            onClick: () => {
              GF("rename")
            },
            children: aF(`${TN}islandsRename`)
          }), Zr(nF.people) && (0, HU.jsx)(ZZ.d, {
            disabled: "enabled" !== nF.people,
            onClick: () => {
              GF("people")
            },
            children: aF("players" === nF.peopleLabel ? `${TN}islandsPlayersButton` : `${TN}islandsInviteButton`)
          }), Zr(nF.unshare) && (0, HU.jsx)(ZZ.d, {
            disabled: "enabled" !== nF.unshare,
            onClick: () => {
              GF("unshare")
            },
            children: aF(`${TN}islandsStopSharing`)
          }), Zr(nF.dismiss) && (0, HU.jsx)(ZZ.d, {
            disabled: "enabled" !== nF.dismiss,
            onClick: () => {
              bF(iN(RF, VF), "dismiss"), qF && QF()
            },
            children: aF(`${TN}islandsDismiss`)
          }), Zr(nF.leave) && (0, HU.jsx)(ZZ.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== nF.leave,
            onClick: () => {
              GF("leave")
            },
            children: qF && AF.switch > 0 ? KF("islandsLeaveIn", AF.switch) : aF(`${TN}islandsLeave`)
          }), Zr(nF.delete) && (0, HU.jsx)(ZZ.M, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== nF.delete,
            onClick: () => {
              GF("delete")
            },
            children: AF.change > 0 && nF.deleteWaits ? KF("islandsDeleteIn", AF.change) : aF(`${TN}islandsDelete`)
          })]
        })]
      })
    }
    const ur = "buildAFactory2Game:";

    function Hr(FF) {
      let {
        invite: LF,
        actions: yF,
        full: VF,
        maxIslands: UF,
        waitSeconds: ZF,
        focus: pF,
        focused: uF,
        join: HF,
        decline: NF,
        t: rF
      } = FF;
      const [AF, CF] = (0, EF.useState)(!1), JF = (0, EF.useRef)(null);
      RH(AF, JF), (0, EF.useEffect)((() => {
        var FF;
        pF && (CF(!0), null === (FF = JF.current) || void 0 === FF || FF.focus(), uF())
      }), [pF, uF]);
      const GF = function(FF, LF, yF, EF, VF) {
          return yF ? {
            join: !1,
            note: {
              key: `${Yu}islandsJoinTooMany`,
              params: {
                max: String(EF)
              }
            }
          } : FF.baf2InvitePlayers >= VF ? {
            join: !1,
            note: {
              key: `${Yu}islandsJoinFull`
            }
          } : {
            join: LF.switch,
            note: null
          }
        }(LF, yF, VF, UF, 10),
        eF = LF.baf2InviteIsland,
        bF = LF.baf2InvitePlayers,
        vF = () => {
          var FF;
          CF(!1), null === (FF = JF.current) || void 0 === FF || FF.focus()
        },
        QF = ZF > 0 && null === GF.note ? rF(`${ur}islandsJoinIn`, {
          time: pU(rF, ZF)
        }) : rF(`${ur}islandsJoin`);
      return (0, HU.jsxs)("li", {
        ref: JF,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...AF ? wH(vF) : {},
        children: [(0, HU.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, HU.jsx)("strong", {
            className: "Baf2IslandName",
            children: eF
          })
        }), (0, HU.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: rH(rF, `${ur}islandsInvitedBy`, {
            owner: LF.baf2InviteOwner
          })
        }), (0, HU.jsx)(XH, {
          tier: LF.baf2InviteTier,
          t: rF
        }), (0, HU.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, HU.jsx)("span", {
            children: 1 === bF ? rF(`${ur}islandsPlayersCountOne`) : rF(`${ur}islandsPlayersCount`, {
              count: String(bF)
            })
          })
        }), GF.note && (0, HU.jsx)(kH, {
          note: GF.note,
          t: rF
        }), AF && (0, HU.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: rH(rF, `${ur}islandsJoinConfirm`, {
            island: eF
          })
        }), !AF && (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": eF,
          children: [(0, HU.jsx)(ZZ.l, {
            disabled: !GF.join,
            onClick: () => {
              var FF;
              CF(!0), null === (FF = JF.current) || void 0 === FF || FF.focus()
            },
            children: QF
          }), (0, HU.jsx)(ZZ.d, {
            onClick: NF,
            children: rF(`${ur}islandsDecline`)
          })]
        }), AF && (0, HU.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, HU.jsx)(ZZ.l, {
            disabled: !GF.join,
            onClick: HF,
            children: rF(`${ur}islandsJoinYes`)
          }), (0, HU.jsx)(ZZ.d, {
            onClick: vF,
            children: rF(`${ur}islandsCancel`)
          })]
        })]
      })
    }

    function Nr(FF) {
      let {
        invites: LF,
        actions: yF,
        full: EF,
        maxIslands: VF,
        waitSeconds: UF,
        focus: ZF,
        focused: pF,
        leave: uF,
        declined: HF,
        t: NF
      } = FF;
      const rF = vZ();
      return (0, HU.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, HU.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: NF(`${ur}islandsInvitesTitle`)
        }), (0, HU.jsx)("ul", {
          className: "Baf2IslandCards",
          children: LF.map((FF => {
            const LF = FF.baf2InviteId;
            return (0, HU.jsx)(Hr, {
              invite: FF,
              actions: yF,
              full: EF,
              maxIslands: VF,
              waitSeconds: UF,
              focus: ZF === LF,
              focused: pF,
              join: () => {
                rF.send(yL, {
                  baf2CoopAction: "accept",
                  baf2InviteId: LF
                }), uF()
              },
              decline: () => {
                rF.send(yL, {
                  baf2CoopAction: "decline",
                  baf2InviteId: LF
                }), HF(LF)
              },
              t: NF
            }, LF)
          }))
        })]
      })
    }
    const rr = "buildAFactory2Game:";

    function Ar(FF) {
      let {
        cards: LF,
        activeName: yF,
        canStart: VF,
        waitSeconds: UF,
        leave: ZF,
        t: pF
      } = FF;
      const uF = vZ(),
        [HF, NF] = (0, EF.useState)(!1),
        [rF, AF] = (0, EF.useState)(""),
        CF = (0, EF.useRef)(null);
      RH(HF, CF), (0, EF.useEffect)((() => {
        var FF;
        HF && (null === (FF = CF.current) || void 0 === FF || FF.focus())
      }), [HF]);
      const JF = LH(LF),
        GF = du(rF),
        eF = FH(GF),
        bF = () => {
          VF && !eF && (uF.send(LL, {
            baf2IslandsAction: "new",
            baf2IslandName: GF === JF ? "" : GF
          }), ZF())
        },
        vF = () => {
          var FF;
          NF(!1), null === (FF = CF.current) || void 0 === FF || FF.focus()
        };
      return (0, HU.jsxs)("li", {
        ref: CF,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...HF ? wH(vF) : {},
        children: [(0, HU.jsx)("strong", {
          className: "Baf2IslandName",
          children: pF(`${rr}islandsNewTitle`)
        }), !HF && (0, HU.jsx)("p", {
          className: "Baf2IslandStats",
          children: pF(`${rr}islandsNewNote`)
        }), HF && (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: rH(pF, `${rr}islandsNewConfirm`, {
              name: yF
            })
          }), (0, HU.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [pF(`${rr}islandsNewNameLabel`), (0, HU.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: rF,
              placeholder: JF,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: aH,
              onChange: FF => {
                AF(FF.target.value)
              },
              ...MH(bF, vF)
            })]
          }), eF && (0, HU.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: pF(`${rr}islandsNameReserved`)
          })]
        }), (0, HU.jsxs)("div", {
          className: HV()("Baf2IslandButtons", {
            Stacked: HF
          }),
          children: [(0, HU.jsx)(ZZ.l, {
            disabled: !VF || HF && eF,
            onClick: () => {
              if (!HF) return AF(JF), void NF(!0);
              bF()
            },
            children: UF > 0 ? pF(`${rr}islandsNewIn`, {
              time: pU(pF, UF)
            }) : pF(HF ? `${rr}islandsNewConfirmButton` : `${rr}islandsNew`)
          }), HF && (0, HU.jsx)(ZZ.d, {
            onClick: vF,
            children: pF(`${rr}islandsCancel`)
          })]
        })]
      })
    }

    function Cr(FF) {
      var LF, yF;
      let {
        message: VF,
        arrivedAtMs: UF,
        close: ZF,
        leave: pF,
        openSocial: uF
      } = FF;
      const HF = vZ(),
        {
          t: NF
        } = (0, CV.H)(),
        rF = tH(1e3),
        [AF, CF] = (0, EF.useState)(null),
        [JF, GF] = (0, EF.useState)(new Map),
        [eF, bF] = (0, EF.useState)(new Set),
        vF = VF.baf2IslandCards,
        QF = function(FF, LF, yF, EF) {
          return (null !== FF && void 0 !== FF ? FF : []).filter((FF => LF + FF.baf2InviteLeftMs > yF && !EF.has(FF.baf2InviteId)))
        }(VF.baf2IslandsInvites, UF, rF, eF),
        MF = QF.map((FF => FF.baf2InviteId)).join(" "),
        wF = (0, EF.useRef)(null),
        aF = qH(wF);
      gH(), (0, EF.useEffect)((() => {
        var FF, LF;
        null !== (FF = wF.current) && void 0 !== FF && FF.contains(document.activeElement) || (null === (LF = wF.current) || void 0 === LF || LF.focus())
      }), [VF, MF]), (0, EF.useEffect)((() => {
        GF((FF => function(FF, LF, yF, EF) {
          const VF = new Map;
          for (const UF of LF) {
            const LF = FF.get(UF.baf2IslandId);
            LF && (void 0 !== LF.untilGone || EF < LF.answer) && uH(LF, UF, yF) && VF.set(UF.baf2IslandId, LF)
          }
          return VF.size === FF.size ? FF : VF
        }(FF, VF.baf2IslandCards, Date.now(), VF.baf2IslandsAnswered)))
      }), [VF]);
      const RF = iu(UF, VF.baf2IslandsWaitMs, rF),
        qF = VF.baf2IslandsBlocked,
        gF = UH(qF, RF),
        fF = function(FF, LF) {
          const yF = UH(FF, 0);
          return {
            switch: yF.switch ? LF : 0,
            change: yF.change ? LF : 0
          }
        }(qF, RF),
        tF = vF.length >= VF.baf2IslandsMax,
        XF = vF.length > 0,
        kF = function(FF, LF, yF) {
          return FF + Math.max(0, yF - LF)
        }(VF.baf2IslandsNowMs, UF, rF),
        PF = null !== (LF = null === (yF = vF.find((FF => FF.baf2IslandActive))) || void 0 === yF ? void 0 : yF.baf2IslandName) && void 0 !== LF ? LF : "",
        nF = function(FF) {
          const LF = FF.filter(JH).length;
          return LF <= 1 && LF < FF.length
        }(vF),
        IF = !0 === VF.baf2IslandsCoop,
        DF = function(FF, LF) {
          const yF = FF.find((FF => FF.baf2IslandActive)),
            EF = null === yF || void 0 === yF ? void 0 : yF.baf2IslandCoop;
          return yF && "member" === (null === EF || void 0 === EF ? void 0 : EF.baf2CoopRole) ? {
            key: `${Yu}islandsKeepOwnMember`,
            names: {
              owner: EF.baf2CoopOwner,
              island: yF.baf2IslandName
            }
          } : {
            key: LF ? `${Yu}islandsKeepOwn` : `${Yu}islandsKeepOwnSolo`
          }
        }(vF, IF),
        [WF, KF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        void 0 !== VF.baf2IslandsFocusInvite && KF(VF.baf2IslandsFocusInvite)
      }), [VF]);
      const cF = (0, EF.useCallback)((() => {
          KF(null)
        }), []),
        mF = AF ? vF.find((FF => FF.baf2IslandId === AF.id)) : void 0,
        hF = AF && mF && "hidden" !== GH(mF, gF, nF, tF, IF, qF)[AF.mode] ? AF : null;
      return (0, HU.jsx)(UZ.c, {
        close: ZF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, HU.jsxs)("section", {
          ref: wF,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: aF ? {
            marginTop: `${aF.marginTop}px`,
            maxHeight: `${aF.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: NF(`${rr}islandsTitle`)
              }), XF && (0, HU.jsx)("p", {
                children: NF(`${rr}islandsSubtitle`, {
                  count: String(vF.length),
                  max: String(VF.baf2IslandsMax)
                })
              })]
            }), (0, HU.jsx)(ZZ.h, {
              ariaLabel: NF(`${rr}islandsClose`),
              onClick: ZF
            })]
          }), (0, HU.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== qF && (0, HU.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: rH(NF, yH(qF, EH(vF)), {
                island: PF
              })
            }), XF && QF.length > 0 && (0, HU.jsx)(Nr, {
              invites: QF,
              actions: gF,
              full: tF,
              maxIslands: VF.baf2IslandsMax,
              waitSeconds: fF.switch,
              focus: WF,
              focused: cF,
              leave: pF,
              declined: FF => {
                bF((LF => new Set(LF).add(FF)))
              },
              t: NF
            }), XF && (0, HU.jsxs)(HU.Fragment, {
              children: [tF && (0, HU.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: NF(`${rr}islandsFull`, {
                  max: String(VF.baf2IslandsMax)
                })
              }), (0, HU.jsx)("p", {
                className: "Baf2IslandsNote",
                children: rH(NF, DF.key, DF.names)
              }), (0, HU.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [vF.map((FF => {
                  const LF = FF.baf2IslandId;
                  return (0, HU.jsx)(pr, {
                    card: FF,
                    keepOwn: nF,
                    coopOn: IF,
                    openSocial: uF,
                    blocked: qF,
                    maxIslands: VF.baf2IslandsMax,
                    serverNowMs: kF,
                    nowMs: rF,
                    actions: gF,
                    full: tF,
                    waits: fF,
                    answered: VF.baf2IslandsAnswered,
                    mode: (null === hF || void 0 === hF ? void 0 : hF.id) === LF ? hF.mode : null,
                    setMode: FF => {
                      CF(null === FF ? null : {
                        id: LF,
                        mode: FF
                      })
                    },
                    pending: uH(JF.get(LF), FF, rF),
                    onSent: (yF, EF) => {
                      GF((VF => {
                        const UF = {
                          atMs: Date.now(),
                          from: FF.baf2IslandName,
                          answer: yF
                        };
                        return new Map(VF).set(LF, EF ? {
                          ...UF,
                          untilGone: EF
                        } : UF)
                      }))
                    },
                    leave: pF,
                    switchTo: () => {
                      HF.send(LL, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: LF
                      }), pF()
                    },
                    t: NF
                  }, LF)
                })), !tF && (0, HU.jsx)(Ar, {
                  cards: vF,
                  activeName: PF,
                  canStart: gF.change,
                  waitSeconds: fF.change,
                  leave: pF,
                  t: NF
                })]
              })]
            })]
          })]
        })
      })
    }
    var Jr = yF(5022);
    const Gr = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        LE: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      er = Object.keys(Gr),
      br = new Set([...Object.keys(mL), ...[...RL.Press.recipes, ...RL["Wire Mill"].recipes].map((FF => FF.output))]),
      vr = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Qr = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Mr = / Bar$|Alloy$/,
      wr = /Porkchop|Beef|Mutton|Venison|Steak/,
      ar = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Rr = (0, EF.memo)((function(FF) {
      let {
        item: LF,
        name: yF,
        amount: EF,
        selected: VF,
        small: UF,
        onPick: ZF
      } = FF;
      return (0, HU.jsxs)("button", {
        type: "button",
        className: HV()("Baf2TermTile", {
          On: VF,
          Small: UF
        }),
        "aria-label": `${yF}: ${EF}`,
        "aria-pressed": VF,
        onClick: () => {
          ZF(LF)
        },
        children: [(0, HU.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2TermCount",
          children: UU(EF, 1e4)
        }), !UF && (0, HU.jsx)("span", {
          className: "Baf2TermName",
          children: yF
        })]
      })
    }));

    function qr(FF) {
      let {
        store: LF,
        close: yF,
        send: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), {
        isTouchScreen: ZF
      } = (0, VV.k)(["isTouchScreen"]);
      ! function(FF) {
        const [LF, yF] = (0, EF.useState)(FF.version);
        (0, EF.useEffect)((() => (yF(FF.version), FF.subscribe((() => {
          yF(FF.version)
        })))), [FF])
      }(LF);
      const [pF, uF] = (0, EF.useState)("all"), [HF, NF] = (0, EF.useState)(!1), [rF, AF] = (0, EF.useState)(""), [CF, JF] = (0, EF.useState)(""), [GF, eF] = (0, EF.useState)(null), [bF, vF] = (0, EF.useState)(!1), [QF, MF, wF] = function() {
        const FF = (0, EF.useRef)(null),
          [LF, yF] = (0, EF.useState)(!1),
          VF = () => {
            const LF = FF.current;
            yF(null !== LF && LF.scrollLeft + LF.clientWidth < LF.scrollWidth - 1)
          };
        return (0, EF.useEffect)(VF), (0, EF.useEffect)((() => {
          const LF = FF.current;
          if (!LF) return;
          const yF = new ResizeObserver(VF);
          return yF.observe(LF), () => {
            yF.disconnect()
          }
        }), []), [FF, LF, VF]
      }(), aF = (0, EF.useMemo)((() => new Map), [UF]), RF = FF => {
        let LF = aF.get(FF);
        return void 0 === LF && (LF = function(FF, LF) {
          const yF = /^(.+) \((.+)\)$/.exec(FF);
          return yF ? LF(yF[2], yF[1]) : FF
        }((0, oV.i)(UF, FF), ((FF, LF) => UF("buildAFactory2Game:terminalTileKind", {
          kind: FF,
          base: LF
        }))), aF.set(FF, LF)), LF
      }, qF = LF.isReadOnly(), gF = bF && !qF, fF = LF.recent(), tF = LF.items(), XF = CF.trim().toLowerCase(), kF = gF ? LF.heldItems(GF) : ("recent" === pF ? fF : tF).filter((FF => {
        const LF = RF(FF);
        return ("all" === pF || "recent" === pF || function(FF) {
          return iV(FF) ? "farm" : vr.test(FF) ? "nuclear" : Mr.test(FF) ? "bars" : wr.test(FF) ? "farm" : Qr.test(FF) ? "LE" : br.has(FF) ? "parts" : ar.test(FF) ? "farm" : "other"
        }(FF) === pF) && ("" === XF || LF.toLowerCase().includes(XF)) && ("" === rF || LF.toUpperCase().startsWith(rF))
      })), PF = new Set(tF.map((FF => RF(FF).charAt(0).toUpperCase()))), nF = FF => gF ? LF.heldAmount(FF) : LF.amount(FF), IF = !gF && "recent" !== pF && fF.length > 0, DF = function(FF, LF) {
        return null !== FF && LF.includes(FF) ? FF : null
      }(GF, IF ? [...kF, ...fF] : kF), WF = null === DF ? 0 : LF.amount(DF), KF = null === DF ? 0 : nF(DF), cF = (0, EF.useCallback)((FF => {
        eF((LF => LF === FF ? null : FF))
      }), []), mF = FF => KF > 0 || gF && null === DF && "fill" === FF && kF.length > 0, hF = gF ? [
        ["one", UF("buildAFactory2Game:terminalStoreOne")],
        ["stack", UF("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", UF(null === DF ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", UF("buildAFactory2Game:terminalTakeOne")],
        ["stack", UF("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", UF("buildAFactory2Game:terminalFill")]
      ], zF = gF ? UF("buildAFactory2Game:terminalStoreEmpty") : "" !== rF ? UF("buildAFactory2Game:terminalEmptyLetter", {
        letter: rF
      }) : "" !== XF ? UF("buildAFactory2Game:terminalEmptySearch", {
        query: CF
      }) : UF("buildAFactory2Game:terminalEmpty");
      return (0, HU.jsx)(UZ.c, {
        close: yF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              children: [(0, HU.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: UF(LF.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, HU.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, HU.jsx)("span", {
                  className: HV()({
                    Off: gF
                  }),
                  children: UF("buildAFactory2Game:terminalSubtitle", {
                    count: String(LF.siloCount())
                  })
                }), !qF && (0, HU.jsx)("span", {
                  className: HV()({
                    Off: !gF
                  }),
                  children: UF("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !qF && (0, HU.jsx)(Jr.b, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: UF("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: UF("buildAFactory2Game:terminalModeStore")
              }],
              value: gF ? "store" : "take",
              onChange: FF => {
                vF("store" === FF), eF(null)
              },
              ariaLabel: UF("buildAFactory2Game:terminalModes")
            }), (0, HU.jsx)(ZZ.h, {
              onClick: yF
            })]
          }), (0, HU.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, HU.jsxs)("div", {
              className: HV()("Baf2TermTools", {
                Hidden: gF
              }),
              children: [(0, HU.jsx)("div", {
                ref: QF,
                className: HV()("Baf2TermChips", {
                  MoreRight: MF
                }),
                onScroll: wF,
                children: HF ? (0, HU.jsxs)(HU.Fragment, {
                  children: [(0, HU.jsx)("button", {
                    type: "button",
                    "aria-label": UF("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      NF(!1), AF("")
                    },
                    children: "\u2190"
                  }), [...PF].sort().map((FF => (0, HU.jsx)("button", {
                    type: "button",
                    className: HV()({
                      On: rF === FF
                    }),
                    onClick: () => {
                      AF(rF === FF ? "" : FF)
                    },
                    children: FF
                  }, FF)))]
                }) : (0, HU.jsxs)(HU.Fragment, {
                  children: [(0, HU.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      NF(!0)
                    },
                    children: UF("buildAFactory2Game:terminalLetters")
                  }), er.map((FF => (0, HU.jsx)("button", {
                    type: "button",
                    className: HV()({
                      On: pF === FF
                    }),
                    onClick: () => {
                      uF(FF)
                    },
                    children: UF(Gr[FF])
                  }, FF)))]
                })
              }), !ZF && (0, HU.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: CF,
                placeholder: UF("buildAFactory2Game:terminalSearch"),
                "aria-label": UF("buildAFactory2Game:terminalSearch"),
                onChange: FF => {
                  JF(FF.target.value)
                },
                onKeyDown: FF => {
                  FF.stopPropagation()
                }
              }), (0, HU.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": UF("buildAFactory2Game:terminalResort"),
                title: UF("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  LF.resort()
                },
                children: "\u21c5"
              })]
            }), IF && (0, HU.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, HU.jsx)("span", {
                children: UF(Gr.recent)
              }), fF.map((FF => (0, HU.jsx)(Rr, {
                item: FF,
                name: RF(FF),
                amount: LF.amount(FF),
                selected: DF === FF,
                small: !0,
                onPick: cF
              }, FF)))]
            }), (0, HU.jsx)("div", {
              className: "Baf2TermTiles",
              children: kF.length > 0 ? kF.map((FF => (0, HU.jsx)(Rr, {
                item: FF,
                name: RF(FF),
                amount: nF(FF),
                selected: DF === FF,
                onPick: cF
              }, FF))) : (0, HU.jsx)("p", {
                className: "Baf2TermEmpty",
                children: zF
              })
            }), (0, HU.jsxs)("div", {
              className: HV()("Baf2TermActions", {
                Hidden: gF && 0 === kF.length
              }),
              children: [(0, HU.jsx)("span", {
                className: "Baf2TermPicked",
                children: qF ? (0, HU.jsxs)(HU.Fragment, {
                  children: [null !== DF && WF > 0 ? RF(DF) : UF("buildAFactory2Game:terminalVisiting"), (0, HU.jsx)("small", {
                    children: UF("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== DF ? (0, HU.jsxs)(HU.Fragment, {
                  children: [RF(DF), (0, HU.jsx)("small", {
                    children: UF("buildAFactory2Game:terminalStored", {
                      amount: WF.toLocaleString()
                    })
                  })]
                }) : UF(gF ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !qF && hF.map((FF => {
                let [yF, EF] = FF;
                const UF = "fill" === yF ? ZZ.i : ZZ.d;
                return (0, HU.jsx)(UF, {
                  className: "Baf2TermTake",
                  disabled: !mF(yF),
                  onClick: () => {
                    (FF => {
                      mF(FF) && VF(null === DF ? LF.putAll() : gF ? LF.put(FF, DF) : LF.take(FF, DF))
                    })(yF)
                  },
                  children: EF
                }, yF)
              }))]
            })]
          })]
        })
      })
    }

    function gr(FF) {
      let {
        kind: LF,
        icon: yF,
        label: EF,
        number: VF,
        preview: UF,
        note: ZF,
        tone: pF = null,
        share: uF,
        onExplain: HF
      } = FF;
      return (0, HU.jsxs)("button", {
        type: "button",
        className: HV()("NxLane", LF, {
          Warn: "warn" === pF,
          Danger: "danger" === pF
        }),
        onClick: HF,
        children: [(0, HU.jsxs)("span", {
          className: "NxLaneHead",
          children: [yF, (0, HU.jsx)("span", {
            className: "NxLaneLabel",
            children: EF
          })]
        }), (0, HU.jsxs)("span", {
          className: "NxLaneNum",
          children: [VF, UF && (0, HU.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", UF]
          })]
        }), (0, HU.jsx)("span", {
          className: "NxLaneNote",
          children: ZF
        }), void 0 !== uF && (0, HU.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, uF)) + "%"
          }
        })]
      })
    }

    function fr(FF) {
      let {
        kind: LF,
        step: yF,
        short: EF,
        planned: VF
      } = FF;
      return (0, HU.jsx)("i", {
        className: HV()("NxPipe", LF, `Step${yF}`, {
          Short: EF,
          Planned: VF
        }),
        "aria-hidden": "true"
      })
    }

    function tr(FF) {
      let {
        max: LF,
        bands: yF,
        ticks: EF,
        now: VF,
        settle: UF,
        settleTone: ZF,
        onExplain: pF
      } = FF;
      const uF = FF => Math.max(0, Math.min(LF, FF)) / LF * 100 + "%";
      let HF = 0;
      return (0, HU.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: pF,
        children: [(0, HU.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [yF.map((FF => {
            const LF = {
              bottom: uF(HF),
              height: `calc(${uF(FF.upTo)} - ${uF(HF)})`
            };
            return HF = FF.upTo, (0, HU.jsx)("i", {
              className: HV()("NxGaugeBand", FF.kind),
              style: LF
            }, FF.kind)
          })), null !== VF && (0, HU.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: uF(VF)
            }
          }), void 0 !== UF && null !== UF && (0, HU.jsx)("i", {
            className: HV()("NxGaugeSettle", {
              Bad: "bad" === ZF
            }),
            style: {
              bottom: uF(UF)
            }
          })]
        }), (0, HU.jsx)("span", {
          className: "NxGaugeTicks",
          children: EF.map((FF => (0, HU.jsx)("small", {
            style: {
              bottom: uF(FF)
            },
            children: FF
          }, FF)))
        })]
      })
    }

    function Xr(FF) {
      const [LF, yF] = (0, EF.useState)(null), [VF, UF] = (0, EF.useState)((() => {
        try {
          return null === window.localStorage.getItem(FF)
        } catch {
          return !1
        }
      })), ZF = (0, EF.useRef)(null);
      (0, EF.useEffect)((() => () => {
        null !== ZF.current && clearTimeout(ZF.current)
      }), []);
      const pF = (0, EF.useCallback)((LF => {
          yF(LF), UF(!1);
          try {
            window.localStorage.setItem(FF, "1")
          } catch {}
          null !== ZF.current && clearTimeout(ZF.current), ZF.current = setTimeout((() => {
            ZF.current = null, yF(null)
          }), 5e3)
        }), [FF]),
        uF = (0, EF.useCallback)(((LF, yF) => {
          const EF = `${FF}:${LF}`;
          try {
            if (null !== window.localStorage.getItem(EF)) return;
            window.localStorage.setItem(EF, "1")
          } catch {
            return
          }
          pF(yF)
        }), [pF, FF]);
      return {
        explained: LF,
        hinting: VF,
        explain: pF,
        explainOnce: uF
      }
    }

    function kr(FF) {
      let {
        text: LF,
        tone: yF,
        explained: EF
      } = FF;
      return (0, HU.jsxs)("p", {
        className: HV()("NxStatus", null === EF ? yF : "Explain"),
        "aria-live": "polite",
        children: [null !== EF && (0, HU.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== EF && void 0 !== EF ? EF : LF]
      })
    }
    const Pr = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function nr(FF, LF) {
      const yF = Number(FF[LF]);
      return 1 === yF || 2 === yF || 3 === yF ? yF : 0
    }

    function Ir(FF) {
      return !!yu("reactor", FF.baf2RxNeed) || void 0 !== FF.baf2RxLayout && FF.baf2RxNeed.some((FF => {
        let [LF, yF] = FF;
        return yF > 0 && Pr.includes(LF)
      }))
    }
    const Dr = "buildAFactory2Game:";

    function Wr(FF) {
      let {
        status: LF,
        store: yF,
        busy: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)();
      return function(FF) {
        return 0 !== (FF.baf2RxFlags & KF) && (!FF.baf2RxFormed || void 0 !== FF.baf2RxLayout)
      }(LF) ? (0, HU.jsx)(ZZ.i, {
        disabled: !Ir(LF) || EF,
        onClick: () => {
          yF.tap("fill", (() => {
            yF.send("fill")
          }))
        },
        children: VF(void 0 !== LF.baf2RxLayout ? `${Dr}rxFillLayout` : `${Dr}rxFill`)
      }) : null
    }

    function Kr(FF) {
      let {
        status: LF,
        store: yF,
        readOnly: VF,
        bare: UF = !1
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), pF = LF.baf2RxLayout, [uF, HF, NF] = LF.baf2RxDims, rF = (0, EF.useMemo)((() => {
        if (void 0 === pF) return 0;
        const FF = Uint8Array.from(pF, ((FF, LF) => nr(pF, LF)));
        return Ip([uF - 2, HF - 2, NF - 2], FF).max
      }), [pF, uF, HF, NF]);
      return void 0 === pF ? null : (0, HU.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!UF && (0, HU.jsx)("span", {
          className: "Baf2RxHint",
          children: ZF(`${Dr}rxLayoutLine`, {
            amount: Hu(rF)
          })
        }), !VF && (0, HU.jsx)(ZZ.d, {
          onClick: () => {
            yF.send("layout", 0)
          },
          children: ZF(`${Dr}rxLayoutHide`)
        })]
      })
    }
    const cr = "buildAFactory2Game:",
      mr = {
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

    function hr(FF) {
      let {
        id: LF,
        title: yF,
        body: EF,
        bodyParams: VF,
        yes: UF,
        cancel: ZF,
        confirm: pF
      } = FF;
      const {
        t: uF
      } = (0, CV.H)();
      return (0, HU.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": LF,
        children: [(0, HU.jsx)("h3", {
          id: LF,
          children: uF(yF)
        }), (0, HU.jsx)("p", {
          children: uF(EF, VF)
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, HU.jsx)(ZZ.e, {
            onClick: ZF,
            children: uF(`${cr}rxCancel`)
          }), (0, HU.jsx)(ZZ.I, {
            onClick: pF,
            children: uF(UF)
          })]
        })]
      })
    }

    function zr(FF) {
      const [LF, yF] = (0, EF.useState)((() => FF.get()));
      return (0, EF.useEffect)((() => (yF(FF.get()), FF.subscribe((() => {
        yF(FF.get())
      })))), [FF]), LF
    }

    function Br(FF) {
      let {
        kind: LF,
        cap: yF,
        busy: VF = !1,
        whyNot: UF = null,
        apart: ZF
      } = FF;
      const {
        t: pF
      } = (0, CV.H)(), [uF, HF] = (0, EF.useState)(!1), NF = null !== UF, rF = (0, EF.useRef)(null);
      if ((0, EF.useEffect)((() => {
          NF && HF(!1)
        }), [NF]), (0, EF.useLayoutEffect)((() => {
          var FF;
          const LF = null === (FF = rF.current) || void 0 === FF ? void 0 : FF.firstElementChild;
          NF ? null === LF || void 0 === LF || LF.setAttribute("aria-disabled", "true") : VF || null === LF || void 0 === LF || LF.removeAttribute("aria-disabled")
        })), !uF || NF) return (0, HU.jsx)("span", {
        ref: rF,
        className: "Baf2RxApartWrap",
        children: (0, HU.jsx)(ZZ.e, {
          disabled: VF,
          className: HV()({
            Baf2RxNotYet: NF
          }),
          onClick: () => {
            UF ? UF() : HF(!0)
          },
          children: pF(`${cr}rxApart`)
        })
      });
      const AF = "battery" === LF,
        CF = void 0 === yF ? `${cr}batApartConfirmBodyPlan` : `${cr}batApartConfirmBody`;
      return (0, HU.jsx)(hr, {
        id: `baf2ApartTitle_${LF}`,
        title: AF ? `${cr}batApartConfirmTitle` : `${cr}rxApartConfirmTitle`,
        body: AF ? CF : `${cr}rxApartConfirmBody`,
        bodyParams: void 0 === yF ? void 0 : {
          cap: yF
        },
        yes: `${cr}rxApart`,
        cancel: () => {
          HF(!1)
        },
        confirm: () => {
          HF(!1), ZF()
        }
      })
    }

    function or(FF) {
      let {
        mood: LF,
        big: yF
      } = FF;
      const EF = mr[LF],
        VF = [];
      return EF.rows.forEach(((FF, LF) => {
        for (let yF = 0; yF < FF.length; yF++) "." !== FF[yF] && VF.push((0, HU.jsx)("rect", {
          x: yF + 1,
          y: LF + 1,
          width: 1,
          height: 1,
          fill: "w" === FF[yF] ? "#8fd3ff" : EF.colour
        }, `${yF},${LF}`))
      })), (0, HU.jsxs)("svg", {
        className: HV()("Baf2RxFace", {
          Big: yF,
          Alarm: "alarm" === LF
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, HU.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, HU.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), VF]
      })
    }

    function sr(FF) {
      return VU(FF, "+").replace("+", "")
    }

    function Sr(FF) {
      let {
        kind: LF,
        dims: yF,
        cap: EF,
        disabled: VF,
        compact: UF,
        resize: ZF
      } = FF;
      const {
        t: pF
      } = (0, CV.H)(), {
        min: uF,
        max: HF
      } = Xy(LF), NF = Math.min(EF, HF), rF = [`${cr}rxWide`, `${cr}rxTall`, `${cr}rxDeep`], AF = {
        w: String(yF[0]),
        h: String(yF[1]),
        d: String(yF[2]),
        blocks: String(uu(LF, yF))
      };
      return (0, HU.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, HU.jsx)("div", {
          className: "Baf2RxSteppers",
          children: yF.map(((FF, LF) => {
            const UF = EF => {
                const VF = [yF[0], yF[1], yF[2]];
                VF[LF] = FF + EF, ZF(VF)
              },
              AF = FF >= NF;
            return (0, HU.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, HU.jsx)("button", {
                type: "button",
                "aria-label": pF(`${cr}rxSmaller`),
                disabled: VF || FF <= uF,
                onClick: () => {
                  UF(-1)
                },
                children: "\u2212"
              }), (0, HU.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [FF, (0, HU.jsx)("small", {
                  children: pF(rF[LF])
                })]
              }), (0, HU.jsx)("button", {
                type: "button",
                "aria-label": pF(`${cr}rxBigger`),
                disabled: VF || AF,
                onClick: () => {
                  UF(1)
                },
                children: AF && EF < HF ? "\ud83d\udd12" : "+"
              })]
            }, rF[LF])
          }))
        }), !UF && (0, HU.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === LF ? pF(`${cr}rxSizeLine`, {
            ...AF,
            water: String(pu(yF))
          }) : pF(`${cr}batSizeLine`, AF)
        })]
      })
    }

    function lr(FF) {
      let {
        on: LF,
        label: yF,
        disabled: EF,
        locked: VF,
        pending: UF,
        toggle: ZF
      } = FF;
      return (0, HU.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": LF,
        disabled: EF,
        "aria-disabled": VF || void 0,
        className: HV()("Baf2RxSwitch", {
          On: LF,
          Locked: VF,
          Pending: UF
        }),
        onClick: ZF,
        children: [(0, HU.jsx)("span", {
          className: "Baf2RxKnob"
        }), yF]
      })
    }
    const Or = "buildAFactory2Game:",
      jr = .95;

    function Yr(FF, LF) {
      return 0 !== (FF.baf2RxFlags & LF)
    }

    function xr(FF) {
      return "cryo" === FF ? UL.o : UL.q
    }

    function Tr(FF) {
      var LF, yF, EF, VF, UF, ZF, pF, uF, HF;
      return FF.baf2RxCryo ? {
        NA: "cryo",
        usePerS: null !== (VF = FF.baf2RxCryoUse) && void 0 !== VF ? VF : 0,
        needPerS: null !== (UF = FF.baf2RxCryoNeed) && void 0 !== UF ? UF : 0,
        inPerS: null !== (ZF = FF.baf2RxCryoIn) && void 0 !== ZF ? ZF : 0,
        stored: null !== (pF = FF.baf2RxCryoStored) && void 0 !== pF ? pF : 0,
        makersShort: null !== (uF = FF.baf2RxMixersShort) && void 0 !== uF ? uF : 0,
        waterBeside: null !== (HF = FF.baf2RxWaterUse) && void 0 !== HF ? HF : 0,
        pct: FF.baf2RxWater
      } : {
        NA: "water",
        usePerS: null !== (LF = FF.baf2RxWaterUse) && void 0 !== LF ? LF : 0,
        needPerS: null !== (yF = FF.baf2RxWaterNeed) && void 0 !== yF ? yF : 0,
        inPerS: FF.baf2RxWaterIn,
        stored: FF.baf2RxWaterStored,
        makersShort: null !== (EF = FF.baf2RxCondensersShort) && void 0 !== EF ? EF : 0,
        waterBeside: 0,
        pct: FF.baf2RxWater
      }
    }

    function ir(FF) {
      const LF = "running" === FF.baf2RxState || "idle" === FF.baf2RxState;
      return FF.baf2RxFormed && FF.baf2RxTarget !== FF.baf2RxThrottle && LF ? dr(FF, FF.baf2RxTarget) : null
    }

    function dr(FF, LF) {
      const [yF, EF, VF, , , , UF, , ZF] = FF.baf2RxStats, pF = Yr(FF, DF), uF = Tr(FF), HF = uF.pct / 100, {
        gen: NF,
        out: rF,
        load: AF
      } = function(FF, LF, yF, EF) {
        const VF = yF ? gp : 1,
          UF = Math.min(FF.fuelHeat * VF * Math.max(0, Math.min(1, LF)), FF.size * VF);
        return {
          gen: UF,
          out: UF,
          load: Sp(UF, FF.cooling, EF)
        }
      }({
        fuelHeat: yF,
        cooling: EF,
        size: VF
      }, LF / 100, pF, HF), CF = Op(UF || np(...FF.baf2RxDims)), JF = FF.baf2RxHeat, GF = Math.abs(AF - JF), eF = function(FF, LF, yF, EF) {
        let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UL.q;
        const UF = yF ? gp : 1,
          ZF = Math.min(FF.fuelHeat * UF * LF / 100, FF.size * UF),
          pF = ZF,
          uF = FF.fuelHeat * UF,
          HF = FF.cooling * sp(EF.pct / 100),
          NF = uF > 0 && HF < FF.size * UF ? Math.floor(100 * HF / uF) : 100,
          rF = ZF * VF - EF.inPerS;
        return {
          out: pF,
          hotAbove: NF >= 100 ? null : Math.max(0, NF),
          waterSecs: EF.pct >= 100 && rF > 1e-6 ? Math.max(0, EF.stored) / rF : null
        }
      }({
        fuelHeat: yF,
        cooling: EF,
        size: VF
      }, LF, pF, {
        pct: uF.pct,
        inPerS: uF.inPerS,
        stored: uF.stored
      }, xr(uF.NA));
      return {
        pct: LF,
        out: rF,
        coolPerS: NF * xr(uF.NA),
        pelletsPerMin: ZF > 0 ? rF / ZF * 60 : 0,
        settle: AF,
        settleS: GF > 2 ? CF * Math.log(GF / 2) : 0,
        overheatS: AF > 100 && JF < 100 ? CF * Math.log((AF - JF) / (AF - 100)) : null,
        hotAbove: eF.hotAbove,
        coolantSecs: eF.waterSecs
      }
    }

    function FA(FF) {
      return FF.baf2RxThrottle <= 0 && "running" !== FF.baf2RxState ? 0 : dr(FF, FF.baf2RxTarget).pelletsPerMin / 60
    }

    function LA(FF, LF) {
      if (FF <= 0 || LF <= 0) return 0;
      const yF = FF / LF;
      return yF < .25 ? 1 : yF < .5 ? 2 : yF < .8 ? 3 : 4
    }

    function yA(FF, LF) {
      const yF = {};
      for (const [EF, VF] of Object.entries(LF.params)) yF[EF] = "time" === EF ? pU(FF, VF) : "amount" === EF ? Hu(VF) : String(Math.round(VF));
      return FF(LF.key, yF)
    }

    function EA(FF, LF) {
      return {
        key: `${Or}${FF}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: LF
      }
    }

    function VA(FF) {
      var LF;
      const yF = Yr(FF, DF),
        EF = "running" === FF.baf2RxState,
        VF = Tp(FF),
        UF = FF.baf2RxHeat;
      var ZF;
      if (EF && UF > Rp) return {
        key: null !== (ZF = VF.fix) && void 0 !== ZF ? ZF : `${Or}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const pF = EF ? dr(FF, FF.baf2RxTarget).coolantSecs : null,
        uF = "cryo" === Tr(FF).NA;
      if (null !== pF && pF >= 1 && pF <= 30) return EA(uF ? "rxWarnCryo" : "rxWarnWater", "bad");
      const HF = kp(np(...FF.baf2RxDims)).waste,
        NF = EF ? Eu(FF, HF, FA(FF)).fullInS : null;
      if (null !== NF && NF <= 120 && FF.baf2RxWaste >= .5 * HF) return EA("rxWarnWaste", "warn");
      if (null !== pF && pF >= 1) return EA(uF ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: pF
      });
      const rF = "noWater" === FF.baf2RxState && UF > Rp;
      if (FF.baf2RxDamage >= 1 && !rF) return EA("rxDamagedHeals", "warn", {
        pct: FF.baf2RxDamage
      });
      if (FF.baf2RxCryoCut) return EA("rxFix_cryoCut", "warn");
      const AF = Tr(FF);
      if ("noWater" === FF.baf2RxState && "cryo" === AF.NA) return EA("noWater" === FF.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const CF = VF.fix === `${Or}rxFix_scramCool` || "idle" === FF.baf2RxState && FF.baf2RxTarget <= 0;
      if (CF && FF.baf2RxFuel <= 0) return EA("rxFix_noFuel", "warn");
      if (CF && FF.baf2RxWaterIn <= 0 && (null !== (LF = FF.baf2RxCryoIn) && void 0 !== LF ? LF : 0) <= 0) return EA("rxFix_noWater", "warn");
      const JF = VF.fix === `${Or}rxFix_scramCool` ? dp(FF) : null;
      if (null !== JF) return {
        key: JF.key,
        params: {
          amount: JF.amount
        },
        tone: "info"
      };
      if ("running" !== FF.baf2RxState && "idle" !== FF.baf2RxState && null !== VF.fix) return {
        key: VF.fix,
        params: {},
        tone: "scram" === FF.baf2RxState ? "info" : rF ? "bad" : "warn"
      };
      var GF;
      if ("idle" === FF.baf2RxState && FF.baf2RxTarget <= 0) return {
        key: null !== (GF = VF.fix) && void 0 !== GF ? GF : `${Or}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const eF = FF.baf2RxCryoStarved;
      if ("cryo" === AF.NA && eF && AF.needPerS > 0 && AF.usePerS < jr * AF.needPerS) return EA("noWater" === eF ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const bF = "cryo" === AF.NA,
        vF = AF.needPerS > 0 && AF.usePerS < jr * AF.needPerS;
      if (bF ? vF || AF.makersShort > 0 && AF.pct < 100 : AF.pct < 100) {
        const LF = bF && vF ? Math.floor(100 * AF.usePerS / AF.needPerS) : Math.min(100, AF.pct);
        if (AF.makersShort > 0) {
          return EA(`${bF?"rxCryoShortLine":"rxWaterShortLine"}${1===AF.makersShort?"One":""}${!bF&&FF.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: LF,
            count: AF.makersShort
          })
        }
        return EA(bF ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: LF
        })
      }
      const QF = function(FF) {
        const [LF, yF, EF] = FF.baf2RxStats, VF = Tr(FF), UF = lp({
          fuelHeat: LF,
          cooling: yF,
          size: EF
        }, "cryo" === VF.NA ? UL.f : 1, !0);
        return Math.max(0, UF * xr(VF.NA) - VF.inPerS)
      }(FF);
      if (yF && QF > 0) return EA("cryo" === AF.NA ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(QF)
      });
      if (UF >= Bp) return EA("rxHotLine", "warn");
      const MF = dr(FF, FF.baf2RxTarget);
      var wF;
      if (null !== MF.overheatS) return EA("rxWillOverheat", "bad", {
        pct: FF.baf2RxTarget,
        time: MF.overheatS,
        safe: null !== (wF = MF.hotAbove) && void 0 !== wF ? wF : 100
      });
      if (Math.abs(MF.settle - UF) >= 3) return EA("rxSettling", "info", {
        pct: FF.baf2RxTarget,
        heat: Math.round(MF.settle),
        time: MF.settleS
      });
      const aF = dp(FF);
      if (null !== aF) return {
        key: aF.key,
        params: {
          amount: aF.amount
        },
        tone: "info"
      };
      const RF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== LF && ("running" !== LF || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === FF.rods ? `${jp}rxLimitNoRods` : `${jp}rxLimit_${zp(FF)}`
      }({
        rods: FF.baf2RxStats[3],
        ...ip(FF)
      }, FF.baf2RxState, FF.baf2RxOut >= jr * FF.baf2RxMaxNow, !1);
      if (RF === `${Or}rxLimit_size`) {
        const [LF, , yF, EF] = FF.baf2RxStats, VF = EF > 0 && LF > 0 ? Math.ceil(yF / (LF / EF) - 1e-9) : EF, UF = FF.baf2RxDims.every((FF => FF >= Xy("reactor").max));
        if (VF < EF) return EA(UF ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: VF,
          have: EF
        });
        if (UF) return EA("rxLimit_sizeMax", "info")
      }
      return null !== RF ? {
        key: RF,
        params: {},
        tone: "info"
      } : EA("rxSteady", "ok", {
        pct: FF.baf2RxTarget
      })
    }

    function UA(FF) {
      var LF;
      if (FF.melted) return EA("rxMeltedBody", "bad");
      if (-1 === FF.bad) return EA("rxFix_noRoom", "warn");
      if (FF.bad > 0) return EA(1 === FF.bad ? "rxBadOne" : "rxBad", "warn", {
        count: FF.bad
      });
      if (FF.left > 0) {
        const LF = 1 === FF.left ? "One" : "";
        return EA(FF.canFill ? `rxPlanLeft${LF}` : `rxPlanLeftNoFill${LF}`, "info", {
          count: FF.left
        })
      }
      if (0 === FF.rods) return EA("rxLimitNoRods", "warn");
      const yF = null !== (LF = FF.idle) && void 0 !== LF ? LF : 0;
      return yF > 0 ? EA(1 === yF ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: yF
      }) : EA("rxPlanReady", "ok")
    }

    function ZA(FF) {
      return Math.floor(Math.max(0, FF[1] - 1) / 2)
    }

    function pA(FF) {
      if (FF >= Wp && FF < Kp) {
        const LF = FF - Wp;
        return {
          key: 0 === LF ? `${Or}rxWhy_rodAlone` : 1 === LF ? `${Or}rxWhy_rodOne` : `${Or}rxWhy_rod`,
          params: {
            count: String(LF),
            heat: String(Gp * (1 + ep * LF))
          }
        }
      }
      return FF === Kp ? {
        key: `${Or}rxWhy_channel`,
        params: {
          amount: String(vp)
        }
      } : FF === cp ? {
        key: `${Or}rxWhy_deadChannel`,
        params: {}
      } : FF === mp ? {
        key: `${Or}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Or}rxWhy_core`,
        params: {}
      }
    }
    const uA = "buildAFactory2Game:";

    function HA(FF, LF) {
      return 0 !== (FF.baf2RxFlags & LF)
    }

    function NA(FF) {
      let {
        status: LF,
        pending: yF,
        store: EF,
        explain: VF
      } = FF;
      const {
        t: UF
      } = (0, CV.H)(), ZF = HA(LF, IF), pF = LF.baf2RxTarget, uF = LF.baf2RxThrottle, HF = function(FF) {
        return {
          press: () => {
            FF.throttlePress()
          },
          drag: LF => {
            FF.throttleDrag(LF)
          },
          release: () => {
            FF.throttleRelease()
          }
        }
      }(EF), NF = null === (rF = dr(LF, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, rF - 10),
        red: rF
      };
      var rF;
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2RxThrottle", {
          Off: ZF
        }),
        onClick: () => {
          ZF && VF(`${uA}rxWhy_startFirst`)
        },
        children: [(0, HU.jsx)("span", {
          className: "HideNarrow",
          children: UF(`${uA}rxThrottle`)
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, HU.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: pF,
            disabled: ZF,
            style: ZF ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": UF(`${uA}rxThrottle`),
            onPointerDown: () => {
              HF.press();
              const FF = () => {
                window.removeEventListener("pointerup", FF), window.removeEventListener("pointercancel", FF), HF.release()
              };
              window.addEventListener("pointerup", FF), window.addEventListener("pointercancel", FF)
            },
            onKeyUp: HF.release,
            onChange: FF => {
              HF.drag(Number(FF.target.value))
            }
          }), (0, HU.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${NF.amber}%, #ffb020 ${NF.amber}% ${NF.red}%, #ff3b30 ${NF.red}%)`
            },
            "aria-hidden": "true"
          }), (0, HU.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${uF}% + ${8*(1-uF/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, HU.jsxs)("b", {
          children: [`${pF}%`, (0, HU.jsx)("i", {
            className: HV()("Baf2RxPendingDot", {
              On: yF
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function rA(FF) {
      let {
        status: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), EF = dr(LF, LF.baf2RxTarget), VF = Tr(LF).NA, UF = yF("cryo" === VF ? `${uA}rxRateCryo` : `${uA}rxRateWater`, {
        rate: sr(EF.coolPerS)
      }), ZF = yF(`${uA}rxChain`, {
        pct: String(LF.baf2RxTarget),
        out: Hu(EF.out),
        heat: String(Math.round(EF.settle)),
        coolant: UF
      }), pF = null !== EF.coolantSecs ? EF.coolantSecs >= 1 ? yF("cryo" === VF ? `${uA}rxThrottleCryoOut` : `${uA}rxThrottleWaterOut`, {
        time: pU(yF, EF.coolantSecs)
      }) : yF("cryo" === VF ? `${uA}rxThrottleCryoDry` : `${uA}rxThrottleWaterDry`) : null;
      return (0, HU.jsxs)("p", {
        className: "Baf2RxChain",
        children: [ZF, null !== pF ? (0, HU.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", pF]
        }) : (0, HU.jsxs)("span", {
          children: [" \xb7 ", yF(`${uA}rxChainPellets`, {
            amount: Nu(EF.pelletsPerMin)
          })]
        })]
      })
    }

    function AA(FF) {
      let {
        view: LF,
        store: yF,
        explain: VF,
        explainOnce: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), {
        status: pF
      } = LF, [uF, HF] = (0, EF.useState)(!1), NF = HA(pF, IF), AF = HA(pF, DF), CF = !HA(pF, cF), JF = pF.baf2RxHeat > 100;
      return (0, HU.jsxs)(HU.Fragment, {
        children: [(0, HU.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, HU.jsx)(NA, {
            status: pF,
            pending: LF.throttlePending,
            store: yF,
            explain: VF
          }), (0, HU.jsx)(lr, {
            on: AF,
            label: AF ? ZF(`${uA}rxOdLeft`, {
              time: pU(ZF, pF.baf2RxOdLeft)
            }) : ZF(`${uA}rxOverdrive`),
            locked: CF,
            pending: 0 !== (LF.pendingFlags & DF),
            toggle: () => {
              CF ? VF(`${uA}rxOverdriveTier`, {
                amount: String(rF(13))
              }) : AF ? yF.setFlag(DF, !1) : LF.odConfirmed ? yF.setFlag(DF, !0) : HF(!0)
            }
          }), NF || LF.startGuard ? (0, HU.jsx)(ZZ.l, {
            disabled: LF.busy.has("start") || LF.startGuard,
            onClick: () => {
              yF.tap("start", (() => {
                yF.setFlag(IF, !1)
              }))
            },
            children: ZF(LF.startGuard ? `${uA}rxStarting` : `${uA}rxStart`)
          }) : (0, HU.jsx)("span", {
            className: HV()("Baf2RxScram", {
              Pulse: JF
            }),
            children: (0, HU.jsx)(ZZ.I, {
              onClick: () => {
                yF.shutDown()
              },
              children: ZF(`${uA}rxScram`)
            })
          })]
        }), (0, HU.jsx)(rA, {
          status: pF
        }), uF && (0, HU.jsx)(hr, {
          id: "baf2RxOdTitle",
          title: `${uA}rxOdConfirmTitle`,
          body: `${uA}rxOdConfirmBody`,
          yes: `${uA}rxOdConfirm`,
          cancel: () => {
            HF(!1)
          },
          confirm: () => {
            HF(!1), yF.tap("odConfirm", (() => {
              yF.confirmOverdrive(), yF.setFlag(DF, !0)
            })), UF(`${uA}rxWhy_overdrive`)
          }
        })]
      })
    }

    function CA(FF) {
      let {
        view: LF,
        store: yF,
        keepSize: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), {
        status: UF
      } = LF;
      return (0, HU.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, HU.jsx)(Sr, {
          kind: "reactor",
          dims: LF.dims,
          cap: UF.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: FF => {
            yF.resize(FF)
          }
        }), EF ? (0, HU.jsx)(ZZ.e, {
          onClick: EF,
          children: VF(`${uA}rxKeepSize`)
        }) : (0, HU.jsxs)(HU.Fragment, {
          children: [(0, HU.jsx)(lr, {
            on: LF.guide,
            label: VF(`${uA}rxGuide`),
            toggle: () => {
              yF.toggleGuide()
            }
          }), HA(UF, hF) && (0, HU.jsx)(lr, {
            on: LF.starter,
            label: VF(`${uA}rxStarter`),
            toggle: () => {
              yF.toggleStarter()
            }
          }), (0, HU.jsx)(Wr, {
            status: UF,
            store: yF,
            busy: LF.busy.has("fill")
          })]
        })]
      })
    }

    function JA(FF) {
      let {
        need: LF,
        kind: yF = "reactor",
        explain: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), UF = LF.length <= 3, ZF = LF.reduce(((FF, LF) => {
        let [, yF] = LF;
        return FF + yF
      }), 0);
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2RxParts", {
          Compact: !UF
        }),
        onClick: () => {
          EF("battery" === yF ? `${uA}batWhy_store` : `${uA}rxShellHint`)
        },
        children: [ZF > 0 && (0, HU.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === ZF ? VF(`${uA}rxBlocksOne`) : VF(`${uA}rxBlocks`, {
            blocks: String(ZF)
          })
        }), 0 === LF.length ? (0, HU.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: VF("battery" === yF ? `${uA}batPartsDone` : `${uA}rxShellDone`)
        }) : Lu(LF).map((FF => {
          let [LF, yF, EF] = FF;
          const ZF = function(FF) {
            const LF = Zu[FF];
            if (void 0 === LF) return null;
            const [yF, EF, VF] = Vu[LF].colour.map((FF => Math.round(255 * FF)));
            return `rgb(${yF}, ${EF}, ${VF})`
          }(LF);
          return (0, HU.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, oV.i)(VF, LF),
            children: [(0, HU.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === ZF ? {
                visibility: "hidden"
              } : {
                background: ZF
              },
              title: VF(`${uA}rxShopGhost`)
            }), (0, HU.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, HU.jsx)(GV.d, {
                itemName: LF,
                amount: 0
              })
            }), (0, HU.jsx)("span", {
              className: "Baf2RxChipName",
              children: UF ? `${yF} ${pF=(0,oV.i)(VF,LF),pF.replace(/^(Reactor|Battery) (?=\S)/,"")}` : yF
            }), EF >= yF ? (0, HU.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, HU.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: UF ? VF(`${uA}rxShopShort`, {
                count: String(yF - EF)
              }) : "\u2212" + (yF - EF)
            })]
          }, LF);
          var pF
        }))]
      })
    }
    const GA = "buildAFactory2Game:";

    function eA(FF) {
      var LF, yF, VF, UF, ZF, pF, uF;
      let {
        store: HF,
        close: NF
      } = FF;
      const {
        t: rF
      } = (0, CV.H)(), AF = vZ(), CF = zr(HF), {
        explained: JF,
        explain: GF
      } = Xr("baf2RxExplained"), eF = (0, EF.useCallback)(((FF, LF) => {
        GF(rF(FF, LF))
      }), [GF, rF]), bF = null === CF || void 0 === CF ? void 0 : CF.status, vF = !0 === (null === bF || void 0 === bF ? void 0 : bF.baf2BatReadOnly), QF = FF => {
        bF && AF.send(PF, nF(bF.baf2BatAt, FF))
      }, [MF, wF, aF] = null !== (LF = null === CF || void 0 === CF ? void 0 : CF.dims) && void 0 !== LF ? LF : [0, 0, 0], RF = Hu(null !== (yF = null === CF || void 0 === CF ? void 0 : CF.capacity) && void 0 !== yF ? yF : 0), qF = !0 === (null === bF || void 0 === bF ? void 0 : bF.baf2BatFormed), gF = null !== (VF = null === bF || void 0 === bF ? void 0 : bF.baf2BatStored) && void 0 !== VF ? VF : 0, fF = Math.max(1, null !== (UF = null === bF || void 0 === bF ? void 0 : bF.baf2BatIslandCap) && void 0 !== UF ? UF : 1), tF = Math.min(100, 100 * gF / fF), XF = null === bF || void 0 === bF ? void 0 : bF.baf2BatNetPerS, kF = function(FF, LF, yF) {
        return yF > 0 && LF >= yF ? "full" : void 0 !== FF && FF >= .05 ? "charging" : void 0 !== FF && FF <= -.05 && LF > 0 ? "draining" : "steady"
      }(XF, gF, null !== (ZF = null === bF || void 0 === bF ? void 0 : bF.baf2BatIslandCap) && void 0 !== ZF ? ZF : 0), IF = null !== (pF = null === bF || void 0 === bF ? void 0 : bF.baf2BatMadePerS) && void 0 !== pF ? pF : 0, DF = null !== (uF = null === bF || void 0 === bF ? void 0 : bF.baf2BatUsedPerS) && void 0 !== uF ? uF : 0;
      let WF, KF = {},
        cF = "info";
      if (bF)
        if (qF) "charging" === kF ? (WF = `${GA}batLine_charging`, KF = {
          time: pU(rF, (fF - gF) / Math.max(.05, null !== XF && void 0 !== XF ? XF : 0))
        }, cF = "ok") : "draining" === kF ? (WF = `${GA}batLine_draining`, KF = {
          time: pU(rF, gF / Math.max(.05, -(null !== XF && void 0 !== XF ? XF : 0)))
        }, cF = "warn") : WF = "full" === kF ? `${GA}batLine_full` : gF <= 0 && DF > 0 ? `${GA}batLine_empty` : `${GA}batLine_steady`;
        else {
          var mF;
          const FF = UA({
            left: bF.baf2BatNeed.reduce(((FF, LF) => {
              let [, yF] = LF;
              return FF + yF
            }), 0),
            bad: bF.baf2BatBad,
            rods: 1,
            canFill: !0 === bF.baf2BatCanFill,
            melted: !1
          });
          WF = FF.key, KF = {
            count: String(null !== (mF = FF.params.count) && void 0 !== mF ? mF : 0)
          }, cF = FF.tone
        }
      else WF = `${GA}batLine_steady`;
      const hF = Math.max(IF, DF, 1);
      return (0, HU.jsx)(UZ.c, {
        close: NF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, HU.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, HU.jsx)(GV.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, HU.jsxs)("div", {
                children: [(0, HU.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: rF(`${GA}batTitle`)
                }), bF && (0, HU.jsxs)("p", {
                  className: HV()("Baf2RxSubtitle", {
                    good: qF && "charging" === kF,
                    warn: qF && "draining" === kF
                  }),
                  children: [MF, "\xd7", wF, "\xd7", aF, " \xb7 ", rF(qF ? `${GA}batState_${kF}` : `${GA}rxSubPlanShort`)]
                })]
              })]
            }), (0, HU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [bF && !vF && (0, HU.jsx)(Br, {
                kind: "battery",
                cap: qF ? RF : void 0,
                busy: null === CF || void 0 === CF ? void 0 : CF.busy.has("apart"),
                apart: () => {
                  HF.tap("apart", (() => {
                    QF("apart")
                  }))
                }
              }), (0, HU.jsx)(ZZ.h, {
                onClick: NF
              })]
            })]
          }), CF && bF && (0, HU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, HU.jsxs)("div", {
              className: HV()("Baf2RxFlow Baf2BatFlow", {
                Plan: !qF
              }),
              children: [(0, HU.jsx)(gr, {
                kind: "Power",
                label: rF(`${GA}batMade`),
                number: qF ? `\u26a1 ${Hu(IF)}/s` : "\u2014",
                note: rF(`${GA}batMadeNote`),
                share: qF ? IF / hF : void 0,
                onExplain: () => {
                  eF(`${GA}batWhy_made`)
                }
              }), (0, HU.jsx)(fr, {
                kind: "Power",
                step: qF ? LA(IF, hF) : 0,
                planned: !qF
              }), (0, HU.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  eF(`${GA}batWhy_store`)
                },
                children: [(0, HU.jsx)(tr, {
                  max: 100,
                  bands: [{
                    upTo: qF ? tF : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, HU.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, HU.jsx)("b", {
                    className: "Baf2BatStored",
                    children: qF ? rF(`${GA}batStoredOf`, {
                      amount: Hu(gF),
                      cap: Hu(bF.baf2BatIslandCap)
                    }) : rF(`${GA}batWillHold`, {
                      cap: RF
                    })
                  }), (0, HU.jsx)("span", {
                    children: rF(`${GA}batAdds`, {
                      cap: RF
                    })
                  }), qF && (0, HU.jsx)("small", {
                    children: rF(`${GA}batBreakNote`, {
                      cap: RF
                    })
                  })]
                })]
              }), (0, HU.jsx)(fr, {
                kind: "Power",
                step: qF ? LA(DF, hF) : 0,
                planned: !qF
              }), (0, HU.jsx)(gr, {
                kind: "Power",
                label: rF(`${GA}batUsed`),
                number: qF ? `\u26a1 ${Hu(DF)}/s` : "\u2014",
                note: rF(`${GA}batUsedNote`),
                share: qF ? DF / hF : void 0,
                onExplain: () => {
                  eF(`${GA}batWhy_used`)
                }
              })]
            }), (0, HU.jsx)(kr, {
              text: rF(WF, KF),
              tone: cF,
              explained: JF
            }), vF ? (0, HU.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: rF(`${GA}rxNotYours`)
            }) : !qF && (0, HU.jsxs)(HU.Fragment, {
              children: [(0, HU.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, HU.jsx)(Sr, {
                  kind: "battery",
                  dims: CF.dims,
                  cap: bF.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: FF => {
                    HF.resize(FF)
                  }
                }), (0, HU.jsx)(lr, {
                  on: CF.guide,
                  label: rF(`${GA}rxGuide`),
                  toggle: () => {
                    HF.toggleGuide()
                  }
                }), bF.baf2BatCanFill && (0, HU.jsx)(ZZ.i, {
                  disabled: !yu("battery", bF.baf2BatNeed) || CF.busy.has("fill"),
                  onClick: () => {
                    HF.tap("fill", (() => {
                      QF("fill")
                    }))
                  },
                  children: rF(`${GA}rxFill`)
                })]
              }), (0, HU.jsx)(JA, {
                need: bF.baf2BatNeed,
                kind: "battery",
                explain: eF
              })]
            })]
          })]
        })
      })
    }
    const bA = "buildAFactory2Game:",
      vA = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function QA(FF, LF) {
      return FF === Dp ? null : LF ? "#4a4440" : FF < Kp ? vA[FF - Wp] : FF === Kp ? "#3fd0f0" : FF === cp ? "#2c3e4c" : "#55585e"
    }

    function MA(FF) {
      let {
        inner: LF,
        looks: yF,
        layer: EF,
        setLayer: VF,
        glow: UF,
        melted: ZF,
        explain: pF
      } = FF;
      const {
        t: uF
      } = (0, CV.H)(), [HF, NF, rF] = LF, AF = Math.max(0, Math.min(NF - 1, EF)), CF = [];
      for (let GF = 0; GF < rF; GF++)
        for (let FF = 0; FF < HF; FF++) {
          var JF;
          const LF = null !== (JF = yF[(AF * rF + GF) * HF + FF]) && void 0 !== JF ? JF : Dp,
            EF = QA(LF, ZF),
            VF = LF >= Wp && LF < Kp;
          CF.push(null === EF ? (0, HU.jsx)("circle", {
            cx: FF + .5,
            cy: GF + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${FF},${GF}`) : (0, HU.jsx)("rect", {
            x: FF + .06,
            y: GF + .06,
            width: .88,
            height: .88,
            fill: EF,
            opacity: VF && !ZF ? .5 + .5 * UF : 1,
            onClick: FF => {
              FF.stopPropagation();
              const yF = pA(LF);
              pF(yF.key, yF.params)
            }
          }, `${FF},${GF}`))
        }
      return (0, HU.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, HU.jsx)("svg", {
          className: HV()("Baf2RxMapGrid", {
            Melted: ZF
          }),
          viewBox: `0 0 ${Math.max(1,HF)} ${Math.max(1,rF)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": uF(`${bA}rxWhy_core`),
          onClick: () => {
            pF(`${bA}rxWhy_core`, {})
          },
          children: CF
        }), NF > 1 && (0, HU.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, HU.jsx)("button", {
            type: "button",
            "aria-label": uF(`${bA}rxLayerDown`),
            disabled: AF <= 0,
            onClick: () => {
              VF(AF - 1)
            },
            children: "\u25bc"
          }), (0, HU.jsxs)("span", {
            children: [(0, HU.jsx)("span", {
              className: "HideNarrow",
              children: uF(`${bA}rxLayer`, {
                n: String(AF + 1),
                of: String(NF)
              })
            }), (0, HU.jsx)("span", {
              className: "ShowNarrow",
              children: uF(`${bA}rxLayerShort`, {
                n: String(AF + 1),
                of: String(NF)
              })
            })]
          }), (0, HU.jsx)("button", {
            type: "button",
            "aria-label": uF(`${bA}rxLayerUp`),
            disabled: AF >= NF - 1,
            onClick: () => {
              VF(AF + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const wA = "buildAFactory2Game:",
      aA = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: qp,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: xp,
        kind: "red"
      }],
      RA = [50, qp, 100];

    function qA(FF) {
      let {
        stats: LF,
        t: yF,
        explain: EF
      } = FF;
      const VF = zp(LF),
        UF = Math.max(1, LF.fuelHeat, LF.cooling, LF.size),
        ZF = [
          ["fuel", `${wA}rxBarRods`, LF.fuelHeat],
          ["cooling", `${wA}rxBarCooling`, LF.cooling],
          ["size", `${wA}rxBarSize`, LF.size]
        ];
      return (0, HU.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          EF(`${wA}rxWhy_bars`)
        },
        children: [(0, HU.jsx)("span", {
          className: "Baf2RxMostLine",
          children: yF(`${wA}rxMost`, {
            amount: Hu(Math.min(LF.fuelHeat, LF.cooling, LF.size))
          })
        }), (0, HU.jsx)("span", {
          className: "Baf2RxMostBars",
          children: ZF.map((FF => {
            let [LF, EF, ZF] = FF;
            return (0, HU.jsxs)("span", {
              className: HV()("Baf2RxMostBar", LF, {
                Low: LF === VF
              }),
              children: [(0, HU.jsx)("small", {
                children: yF(EF)
              }), (0, HU.jsx)("i", {
                children: (0, HU.jsx)("b", {
                  style: {
                    width: 100 * ZF / UF + "%"
                  }
                })
              })]
            }, LF)
          }))
        })]
      })
    }

    function gA(FF) {
      var LF;
      let {
        view: yF,
        heat: VF,
        settle: UF,
        settleLine: ZF,
        settleBad: pF,
        explain: uF
      } = FF;
      const {
        t: HF
      } = (0, CV.H)(), {
        status: NF
      } = yF, rF = NF.baf2RxAt.join(","), [AF, CF] = (0, EF.useState)((() => ZA(yF.inner)));
      (0, EF.useEffect)((() => {
        CF(ZA(yF.inner))
      }), [rF, yF.inner[1]]);
      const JF = null !== (LF = yF.plan) && void 0 !== LF ? LF : ip(NF),
        GF = yF.plan ? yF.plan.powerPerUnit : NF.baf2RxStats[8],
        eF = null === VF ? null : "alarm" === (bF = Yp(NF)) ? "red" : "hot" === bF ? "hot" : "warm" === bF ? "warm" : "cold";
      var bF;
      const vF = !NF.baf2RxFormed && function(FF, LF) {
          return 0 !== (FF.baf2RxFlags & LF)
        }(NF, WF),
        QF = NF.baf2RxDamage,
        MF = NF.baf2RxDamageTrend;
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2RxCore", null !== eF && void 0 !== eF ? eF : "plan"),
        children: [(0, HU.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, HU.jsx)(MA, {
            inner: yF.inner,
            looks: yF.looks,
            layer: AF,
            setLayer: CF,
            glow: NF.baf2RxFormed ? NF.baf2RxThrottle / 100 : 1,
            melted: vF,
            explain: uF
          }), (0, HU.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              uF(`${wA}rxWhy_heat`)
            },
            children: [null !== VF ? (0, HU.jsxs)(HU.Fragment, {
              children: [(0, HU.jsx)("b", {
                children: HF(`${wA}rxHeatPct`, {
                  pct: String(VF)
                })
              }), (0, HU.jsx)("span", {
                className: HV()("Baf2RxBand", eF),
                children: HF(`${wA}rxBand_${eF}`)
              })]
            }) : (0, HU.jsx)("b", {
              children: HF(`${wA}rxHeat`)
            }), null !== ZF && (0, HU.jsx)("span", {
              className: HV()("Baf2RxSettle", {
                Bad: pF
              }),
              children: ZF
            }), QF >= 1 && (0, HU.jsxs)("span", {
              className: HV()("Baf2RxDamage", MF),
              children: [HF(`${wA}rxDamageLine`, {
                pct: String(QF)
              }), " \xb7 ", HF(`${wA}rxDamage_${MF}`), (0, HU.jsx)("i", {
                children: (0, HU.jsx)("b", {
                  style: {
                    width: `${Math.min(100,QF)}%`
                  }
                })
              })]
            })]
          }), (0, HU.jsx)(tr, {
            max: xp,
            bands: aA,
            ticks: RA,
            now: VF,
            settle: UF,
            settleTone: pF ? "bad" : null,
            onExplain: () => {
              uF(`${wA}rxWhy_heat`)
            }
          })]
        }), (0, HU.jsx)(qA, {
          stats: JF,
          t: HF,
          explain: uF
        }), GF > 0 && (0, HU.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            uF(`${wA}rxWhy_perPellet`)
          },
          children: HF(`${wA}rxPerPellet`, {
            amount: Hu(GF)
          })
        })]
      })
    }

    function fA(FF, LF) {
      var yF;
      if (!FF.baf2RxStore) return {
        note: LF(`${wA}rxUpTo`, {
          amount: Hu(FF.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [EF, VF] = FF.baf2RxStore, UF = VF > 0 ? EF / VF : 0, ZF = String(Math.floor(100 * UF)), pF = null !== (yF = FF.baf2RxStoreNetPerS) && void 0 !== yF ? yF : 0, uF = function(FF) {
        var LF, yF;
        const [EF, VF] = null !== (LF = FF.baf2RxStore) && void 0 !== LF ? LF : [0, 0], UF = null !== (yF = FF.baf2RxStoreNetPerS) && void 0 !== yF ? yF : 0;
        return VF > 0 && EF >= VF - 1 ? "running" === FF.baf2RxState ? `${Or}rxStoreFull` : `${Or}rxStoreFullOnly` : UF > .05 ? `${Or}rxStoreLine` : UF < -.05 ? "running" === FF.baf2RxState ? `${Or}rxStoreUsesMore` : `${Or}rxStoreDraining` : `${Or}rxStorePct`
      }(FF);
      return {
        note: LF(uF, uF === `${wA}rxStoreLine` ? {
          pct: ZF,
          time: pU(LF, (VF - EF) / pF)
        } : {
          pct: ZF
        }),
        share: UF
      }
    }

    function tA(FF) {
      let {
        view: LF,
        explain: yF,
        preview: EF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), {
        status: UF
      } = LF, ZF = kp(np(...LF.dims)), pF = FA(UF), uF = Math.min(Math.round(UF.baf2RxFuel), ZF.fuel), HF = "running" === UF.baf2RxState, NF = HF ? LA(UF.baf2RxOut, UF.baf2RxMaxNow) : 0, rF = function(FF, LF, yF) {
        const EF = Tr(FF),
          VF = "cryo" === EF.NA,
          UF = yF ? yF.coolantSecs : EF.pct >= 100 && FF.baf2RxOut >= 1 ? dr(FF, FF.baf2RxThrottle).coolantSecs : null;
        let ZF, pF = !1;
        if (EF.pct < 100) {
          const yF = 1 === EF.makersShort,
            UF = !VF && FF.baf2RxCryoOpen ? "OrCryo" : "";
          ZF = EF.makersShort > 0 ? LF(VF ? `${wA}rxCryoAddMixer${yF?"":"s"}` : `${wA}rxWaterAddCondenser${yF?"":"s"}${UF}`, {
            count: String(EF.makersShort)
          }) : LF(`${wA}rxWaterNeeds`, {
            rate: sr(EF.needPerS)
          })
        } else if (null !== UF) ZF = LF(`${wA}rxWaterRunsOut`, {
          time: pU(LF, UF)
        });
        else if (EF.waterBeside > 0) ZF = LF(`${wA}rxCryoPlusWater`, {
          rate: sr(EF.waterBeside)
        });
        else {
          const FF = function(FF) {
            return FF.inPerS <= 0 ? "rxWaterNoSupply" : FF.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(EF);
          pF = "rxWaterNoSupply" === FF, ZF = LF(`${wA}${FF}`, {
            amount: Hu(EF.stored)
          })
        }
        return {
          kind: VF ? "Cryo" : "Water",
          label: LF(VF ? `${wA}rxCryo` : `${wA}rxWater`),
          number: `${sr(EF.usePerS)}/s`,
          preview: yF ? `${sr(yF.coolPerS)}/s` : null,
          note: ZF,
          tone: "noWater" === FF.baf2RxState ? "danger" : pF ? "warn" : (uF = EF.pct, HF = UF, uF < 100 ? "danger" : null === HF ? null : HF < 300 ? "danger" : "warn"),
          share: EF.pct / 100,
          why: VF ? `${wA}rxWhy_cryo` : `${wA}rxWhy_water`,
          short: EF.pct < 100
        };
        var uF, HF
      }(UF, VF, EF), AF = Eu(UF, ZF.waste, pF), CF = fA(UF, VF), JF = dr(UF, UF.baf2RxTarget), GF = HF && Math.abs(JF.settle - UF.baf2RxHeat) >= 3, eF = EF ? EF.pelletsPerMin / 60 : null;
      return (0, HU.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HU.jsx)(gr, {
            kind: "Fuel",
            label: VF(`${wA}rxFuel`),
            number: String(uF),
            preview: null !== eF && eF > 0 && UF.baf2RxFuel > 0 ? pU(VF, UF.baf2RxFuel / eF) : null,
            note: UF.baf2RxFuel <= 0 ? VF(`${wA}rxFuelEmpty`) : pF > 0 ? VF(`${wA}rxFuelLeft`, {
              time: pU(VF, UF.baf2RxFuel / pF)
            }) : VF(1 === uF ? `${wA}rxFuelPellet` : `${wA}rxFuelPellets`),
            tone: "noFuel" === UF.baf2RxState ? "danger" : UF.baf2RxFuel < 2 ? "warn" : null,
            share: UF.baf2RxFuel / ZF.fuel,
            onExplain: () => {
              yF(`${wA}rxWhy_fuel`)
            }
          }), (0, HU.jsx)(gr, {
            kind: rF.kind,
            label: rF.label,
            number: rF.number,
            preview: rF.preview,
            note: rF.note,
            tone: rF.tone,
            share: rF.share,
            onExplain: () => {
              yF(rF.why)
            }
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HU.jsx)(fr, {
            kind: "Fuel",
            step: NF,
            short: "noFuel" === UF.baf2RxState
          }), (0, HU.jsx)(fr, {
            kind: rF.kind,
            step: NF,
            short: rF.short || "noWater" === UF.baf2RxState
          })]
        }), (0, HU.jsx)(gA, {
          view: LF,
          heat: UF.baf2RxHeat,
          settle: Math.min(xp, JF.settle),
          settleLine: GF ? VF(`${wA}rxHeatSettles`, {
            pct: String(Math.round(JF.settle)),
            time: pU(VF, JF.settleS)
          }) : null,
          settleBad: JF.settle > 100,
          explain: yF
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HU.jsx)(fr, {
            kind: "Power",
            step: NF
          }), (0, HU.jsx)(fr, {
            kind: "Waste",
            step: HF && UF.baf2RxFuel - UF.baf2RxPu > 0 ? NF : 0,
            short: AF.full
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HU.jsx)(gr, {
            kind: "Power",
            label: VF(`${wA}rxPowerOut`),
            number: `\u26a1 ${Hu(UF.baf2RxOut)}/s`,
            preview: EF ? Hu(EF.out) : null,
            note: CF.note,
            share: CF.share,
            onExplain: () => {
              yF(`${wA}rxWhy_power`)
            }
          }), (0, HU.jsx)(gr, {
            kind: "Waste",
            label: VF(`${wA}rxWaste`),
            number: `${Math.floor(UF.baf2RxWaste)}/${ZF.waste}`,
            note: AF.full ? VF(`${wA}rxWasteFull`) : null !== AF.fullInS ? VF(`${wA}rxWasteFullIn`, {
              time: pU(VF, AF.fullInS)
            }) : VF(`${wA}rxWasteSpent`),
            tone: "wasteFull" === UF.baf2RxState ? "danger" : AF.full ? "warn" : null,
            share: UF.baf2RxWaste / ZF.waste,
            onExplain: () => {
              yF(`${wA}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function XA(FF) {
      let {
        view: LF,
        explain: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = LF.plan;
      if (!VF) return null;
      const UF = VF.fuelHeat <= 0 ? null : VF.cooling > 0 ? Math.min(xp, 100 * VF.fuelHeat / VF.cooling) : xp,
        ZF = EF(`${wA}rxPlanAtFull`);
      return (0, HU.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, HU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HU.jsx)(gr, {
            kind: "Fuel",
            label: EF(`${wA}rxFuel`),
            number: EF(`${wA}rxPlanPerMin`, {
              amount: Nu(VF.pelletsPerMin)
            }),
            note: EF(`${wA}rxPlanPellets`),
            onExplain: () => {
              yF(`${wA}rxWhy_fuel`)
            }
          }), (0, HU.jsx)(gr, {
            kind: "Water",
            label: EF(`${wA}rxWater`),
            number: `${sr(VF.waterPerS)}/s`,
            note: LF.status.baf2RxCryoOpen && VF.waterPerS > 0 ? EF(`${wA}rxPlanOrCryo`, {
              rate: sr(lp(VF, UL.f) * UL.o)
            }) : ZF,
            onExplain: () => {
              yF(`${wA}rxWhy_water`)
            }
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HU.jsx)(fr, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, HU.jsx)(fr, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, HU.jsx)(gA, {
          view: LF,
          heat: null,
          settle: UF,
          settleLine: null === UF ? null : EF(`${wA}rxPlanHeat`, {
            pct: String(Math.round(UF))
          }),
          settleBad: null !== UF && UF > 100,
          explain: yF
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, HU.jsx)(fr, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, HU.jsx)(fr, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, HU.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, HU.jsx)(gr, {
            kind: "Power",
            label: EF(`${wA}rxPowerOut`),
            number: `\u26a1 ${Hu(VF.max)}/s`,
            note: ZF,
            onExplain: () => {
              yF(`${wA}rxWhy_power`)
            }
          }), (0, HU.jsx)(gr, {
            kind: "Waste",
            label: EF(`${wA}rxWaste`),
            number: EF(`${wA}rxPlanPerMin`, {
              amount: Nu(VF.pelletsPerMin)
            }),
            note: EF(`${wA}rxWasteSpent`),
            onExplain: () => {
              yF(`${wA}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const kA = "buildAFactory2Game:";

    function PA(FF, LF) {
      return 0 !== (FF.baf2RxFlags & LF)
    }

    function nA(FF) {
      var LF, yF;
      let {
        store: VF,
        close: UF
      } = FF;
      const {
        t: ZF
      } = (0, CV.H)(), pF = zr(VF), {
        explained: uF,
        hinting: HF,
        explain: NF,
        explainOnce: rF
      } = Xr("baf2RxExplained"), AF = (0, EF.useCallback)(((FF, LF) => {
        NF(ZF(FF, LF))
      }), [NF, ZF]), CF = (0, EF.useCallback)(((FF, LF) => {
        rF(FF, ZF(FF, LF))
      }), [rF, ZF]), [JF, GF] = (0, EF.useState)(!1), [eF, bF] = (0, EF.useState)(!1), vF = null === pF || void 0 === pF ? void 0 : pF.status, QF = null === vF || void 0 === vF ? void 0 : vF.baf2RxAt.join(","), MF = !0 === (null === vF || void 0 === vF ? void 0 : vF.baf2RxFormed);
      (0, EF.useEffect)((() => {
        bF(!1), GF(!1)
      }), [QF, MF]), (0, EF.useEffect)((() => () => {
        VF.closed()
      }), [VF]);
      const wF = void 0 !== vF && PA(vF, mF),
        aF = vF ? MF ? Yp(vF) : null !== pF && void 0 !== pF && pF.plan ? function(FF, LF) {
          if (FF <= 0) return "off";
          if (LF <= 0) return "alarm";
          const yF = 100 * FF / LF;
          return yF < 50 ? "calm" : yF < Bp ? "warm" : yF <= 100 ? "hot" : "alarm"
        }(pF.plan.fuelHeat, pF.plan.cooling) : "off" : "off",
        RF = vF ? Tp(vF) : null,
        qF = pF ? MF ? VA(pF.status) : function(FF) {
          var LF, yF;
          const {
            status: EF
          } = FF;
          return UA({
            left: EF.baf2RxNeed.reduce(((FF, LF) => {
              let [, yF] = LF;
              return FF + yF
            }), 0),
            bad: EF.baf2RxBad,
            rods: null !== (LF = null === (yF = FF.plan) || void 0 === yF ? void 0 : yF.rods) && void 0 !== LF ? LF : 0,
            canFill: PA(EF, KF),
            melted: PA(EF, WF),
            idle: FF.looks.reduce(((FF, LF) => FF + (LF === cp ? 1 : 0)), 0)
          })
        }(pF) : null,
        gF = HF && null !== qF && ("ok" === qF.tone || "info" === qF.tone),
        fF = vF ? function(FF) {
          const LF = 0 !== (FF.baf2RxFlags & IF),
            yF = FF.baf2RxHeat < fp;
          return 0 !== (FF.baf2RxFlags & WF) || yF && (LF || !FF.baf2RxFormed) ? null : FF.baf2RxFormed && !LF ? {
            key: `${jp}rxApartScram`,
            params: {}
          } : {
            key: `${jp}rxApartCooling`,
            params: {
              pct: String(fp)
            }
          }
        }(vF) : null,
        [tF, XF, kF] = null !== (LF = null === pF || void 0 === pF ? void 0 : pF.dims) && void 0 !== LF ? LF : [0, 0, 0],
        PF = `${tF}\xd7${XF}\xd7${kF}`;
      return (0, HU.jsx)(UZ.c, {
        close: UF,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, HU.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, HU.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, HU.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, HU.jsx)(or, {
                mood: aF
              }), (0, HU.jsxs)("div", {
                children: [(0, HU.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: ZF(`${kA}rxTitle`)
                }), pF && (0, HU.jsxs)("p", {
                  className: HV()("Baf2RxSubtitle", MF && (null === RF || void 0 === RF ? void 0 : RF.tone)),
                  children: [MF && !wF ? (0, HU.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": ZF(`${kA}rxChangeSize`),
                    onClick: () => {
                      if (!vF) return;
                      const FF = PA(vF, IF);
                      var LF;
                      (LF = {
                        scram: FF,
                        heat: vF.baf2RxHeat
                      }).scram && LF.heat < fp ? GF(!0) : AF(FF ? `${kA}rxResizeCooling` : `${kA}rxResizeHot`, {
                        pct: String(fp)
                      })
                    },
                    children: [PF, " \u270e"]
                  }) : PF, " \xb7 ", ZF(MF ? null !== (yF = null === RF || void 0 === RF ? void 0 : RF.label) && void 0 !== yF ? yF : `${kA}rxState_running` : `${kA}rxSubPlanShort`)]
                })]
              })]
            }), (0, HU.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [pF && !wF && (0, HU.jsx)(Br, {
                kind: "reactor",
                busy: pF.busy.has("apart"),
                whyNot: fF ? () => {
                  AF(fF.key, fF.params)
                } : null,
                apart: () => {
                  VF.tap("apart", (() => {
                    VF.send("apart")
                  }))
                }
              }), (0, HU.jsx)(ZZ.h, {
                onClick: UF
              })]
            })]
          }), pF && qF && (0, HU.jsxs)("div", {
            className: "Baf2RxBody",
            children: [MF ? (0, HU.jsx)(tA, {
              view: pF,
              explain: AF,
              preview: ir(pF.status)
            }) : (0, HU.jsx)(XA, {
              view: pF,
              explain: AF
            }), (0, HU.jsx)(kr, {
              text: gF ? `${yA(ZF,qF)} ${ZF(`${kA}rxTapHint`)}` : yA(ZF, qF),
              tone: qF.tone,
              explained: uF
            }), wF ? (0, HU.jsxs)(HU.Fragment, {
              children: [(0, HU.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: ZF(`${kA}rxNotYours`)
              }), (0, HU.jsx)(Kr, {
                status: pF.status,
                store: VF,
                readOnly: !0
              })]
            }) : MF && !eF ? (0, HU.jsxs)(HU.Fragment, {
              children: [(0, HU.jsx)(AA, {
                view: pF,
                store: VF,
                explain: AF,
                explainOnce: CF
              }), void 0 !== pF.status.baf2RxLayout && Ir(pF.status) && (0, HU.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, HU.jsx)(Kr, {
                  status: pF.status,
                  store: VF,
                  readOnly: !1,
                  bare: !0
                }), (0, HU.jsx)(Wr, {
                  status: pF.status,
                  store: VF,
                  busy: pF.busy.has("fill")
                })]
              })]
            }) : (0, HU.jsxs)(HU.Fragment, {
              children: [(0, HU.jsx)(CA, {
                view: pF,
                store: VF,
                keepSize: MF ? () => {
                  bF(!1)
                } : void 0
              }), Fu(pF.dims, pF.status.baf2RxDims) && (0, HU.jsx)(JA, {
                need: pF.status.baf2RxNeed,
                explain: AF
              }), (0, HU.jsx)(Kr, {
                status: pF.status,
                store: VF,
                readOnly: !1
              })]
            }), JF && (0, HU.jsx)(hr, {
              id: "baf2ResizeTitle",
              title: `${kA}rxResizeConfirmTitle`,
              body: `${kA}rxResizeConfirmBody`,
              yes: `${kA}rxChangeSize`,
              cancel: () => {
                GF(!1)
              },
              confirm: () => {
                GF(!1), bF(!0)
              }
            })]
          })]
        })
      })
    }
    class IA {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(FF) {
        this.view = FF;
        for (const LF of this.listeners) LF()
      }
      get() {
        return this.view
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function DA(FF) {
      let {
        requests: LF,
        store: yF,
        power: VF,
        water: UF,
        reactor: ZF,
        battery: pF,
        collider: uF,
        terminal: HF,
        quests: NF,
        tutorial: rF,
        close: AF,
        leave: CF,
        askIslands: JF,
        showCore: GF,
        openSocial: eF
      } = FF;
      const {
        userContext: bF
      } = (0, Cp.e)(), vF = Ap.featureFlags.useSocialFeatures && bF.isLoggedIn(), [QF, MF] = (0, EF.useState)((() => yF.get()));
      (0, EF.useEffect)((() => yF.subscribe((() => {
        MF(yF.get())
      }))), [yF]);
      const wF = "islands" === (null === QF || void 0 === QF ? void 0 : QF.kind) ? QF.backToCore : void 0;
      return (0, HU.jsxs)(jZ, {
        requests: LF,
        children: ["core" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(lN, {
          view: QF.core,
          close: AF,
          askIslands: JF
        }), "dropMap" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(xN, {
          message: QF.dropMap,
          quests: NF,
          close: AF,
          leave: CF
        }), "islands" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(Cr, {
          message: QF.islands,
          arrivedAtMs: QF.arrivedAtMs,
          close: wF ? () => {
            GF(wF)
          } : AF,
          leave: CF,
          openSocial: vF ? eF : null
        }), "quests" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(NN, {
          store: NF,
          tutorial: rF,
          close: AF
        }), "transfer" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(nH, {
          message: QF.transfer,
          arrivedAtMs: QF.arrivedAtMs,
          close: AF,
          leave: CF
        }), "power" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(JZ, {
          store: VF,
          close: AF
        }), "water" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(OZ, {
          store: UF,
          close: AF
        }), "reactor" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(nA, {
          store: ZF,
          close: AF
        }), "battery" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(eA, {
          store: pF,
          close: AF
        }), "collider" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(ju, {
          store: uF,
          close: AF
        }), "terminal" === (null === QF || void 0 === QF ? void 0 : QF.kind) && (0, HU.jsx)(qr, {
          store: HF,
          close: AF,
          send: FF => {
            LF.send(ZL, FF)
          }
        })]
      })
    }
    var WA = yF(65466);

    function KA(FF, LF) {
      return FF.distSq - LF.distSq
    }
    class cA {
      constructor() {
        this.list = [], this.pool = []
      }
      add(FF, LF, yF, EF) {
        let VF = this.pool[this.list.length];
        VF || (VF = {
          x: 0,
          y: 0,
          distSq: 0,
          element: LF,
          liftRem: yF,
          dot: EF
        }, this.pool.push(VF)), VF.x = FF.x, VF.y = FF.y, VF.distSq = FF.distSq, VF.element = LF, VF.liftRem = yF, VF.dot = EF, this.list.push(VF)
      }
    }
    class mA {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = FF, this.sizes = new WeakMap, this.observer = new ResizeObserver((FF => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const LF of FF) {
            const FF = LF.borderBoxSize[0];
            "dot" !== LF.target.dataset.crowded && 0 !== FF.inlineSize && 0 !== FF.blockSize && this.sizes.set(LF.target, {
              width: FF.inlineSize,
              height: FF.blockSize
            })
          }
        })), this.remPx = 16, this.Ar = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.YG = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.YG)
      }
      observe(FF) {
        this.observer.observe(FF)
      }
      unobserve(FF) {
        this.observer.unobserve(FF)
      }
      run(FF) {
        const LF = FF.list;
        LF.sort(KA);
        const yF = this.pxPerVw,
          EF = this.pxPerVh;
        this.Ar.length = 0, this.hud && this.Ar.push(...this.hud.boxes(performance.now()));
        for (const UF of LF) {
          var VF;
          const FF = this.sizes.get(UF.element);
          let LF = "no";
          if (FF && FF.width > 0) {
            const VF = UF.x * yF,
              ZF = UF.y * EF - UF.liftRem * this.remPx;
            this.fit(VF, ZF, FF.width, FF.height) || (LF = UF.dot && this.fit(VF, ZF, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (VF = UF.element.dataset.crowded) && void 0 !== VF ? VF : "no") !== LF && ("no" === LF ? delete UF.element.dataset.crowded : UF.element.dataset.crowded = LF), "hidden" !== LF && (0, WA.b)(UF.element, UF.x, UF.y)
        }
        LF.length = 0
      }
      fit(FF, LF, yF, EF) {
        const VF = FF - yF / 2,
          UF = FF + yF / 2,
          ZF = LF - EF,
          pF = this.Ar;
        for (let uF = 0; uF < pF.length; uF += 4)
          if (VF < pF[uF + 1] - 2 && UF > pF[uF] + 2 && ZF < pF[uF + 3] - 2 && LF > pF[uF + 2] + 2) return !1;
        return pF.push(VF, UF, ZF, LF), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.YG)
      }
    }
    const hA = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class zA {
      constructor() {
        this.cards = hA.map((FF => document.getElementsByClassName(FF))), this.watched = hA.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(FF) {
        FF - this.refreshedAt > 1e3 && (this.refreshedAt = FF, this.stale = !0);
        for (let yF = 0; yF < this.cards.length; yF++) {
          var LF;
          const FF = null !== (LF = this.cards[yF][0]) && void 0 !== LF ? LF : null;
          FF !== this.watched[yF] && this.watch(yF, FF)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let FF = 0; FF < this.watched.length; FF++) this.watch(FF, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const FF = this.list;
        FF.length = 0;
        for (const LF of this.watched) {
          if (!LF || LF.closest(".NoRoom")) continue;
          const yF = LF.getBoundingClientRect();
          let EF = yF.top,
            VF = yF.bottom;
          if (LF === this.watched[0] && this.hud) {
            const FF = this.hud.getBoundingClientRect();
            EF = Math.max(EF, FF.top), VF = Math.min(VF, FF.bottom)
          }
          yF.width > 0 && VF > EF && FF.push(yF.left, yF.right, EF, VF)
        }
      }
      watch(FF, LF) {
        const yF = this.watched[FF];
        var EF, VF;
        (yF && this.sizes.unobserve(yF), this.watched[FF] = LF, this.stale = !0, LF && this.sizes.observe(LF), 0 === FF) && (null === (EF = this.hud) || void 0 === EF || EF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (VF = null === LF || void 0 === LF ? void 0 : LF.closest(".Baf2QuestHud")) && void 0 !== VF ? VF : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var BA = yF(65473);
    class oA {
      constructor(FF) {
        this.onElement = FF, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(FF) {
        const LF = [];
        for (let yF = 0; yF + 4 < FF.length; yF += 5) {
          const EF = [FF[yF], FF[yF + 1], FF[yF + 2]];
          LF.push({
            key: EF.join(","),
            pos: EF,
            status: SE[FF[yF + 3]],
            kind: bL[FF[yF + 4]]
          })
        }
        this.markers = LF, this.keys = new Set(LF.map((FF => {
          let {
            key: LF
          } = FF;
          return LF
        }))), this.notify()
      }
      covers(FF) {
        return this.keys.has(FF)
      }
      get() {
        return this.markers
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let LF = this.refs.get(FF);
        return LF || (LF = LF => {
          const yF = this.elements.get(FF);
          var EF, VF;
          yF && (null === (EF = this.onElement) || void 0 === EF || EF.call(this, yF, !1));
          LF ? (this.elements.set(FF, LF), null === (VF = this.onElement) || void 0 === VF || VF.call(this, LF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, LF)), LF
      }
      onAfterRender(FF, LF, yF) {
        for (const EF of this.markers) {
          const VF = this.elements.get(EF.key);
          if (!VF) continue;
          const UF = (0, BA.e)(VF, FF, LF, EF.pos, 1.05, 24);
          UF && yF.add(UF, VF, .45, !0)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }
    const sA = {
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
    const SA = (0, EF.memo)((function(FF) {
        let {
          status: LF,
          kind: yF,
          bindRef: EF
        } = FF;
        const {
          t: VF
        } = (0, CV.H)(), UF = function(FF, LF) {
          var yF;
          if ("noFuel" === FF) {
            var EF, VF;
            const FF = null === (EF = RL[LF]) || void 0 === EF || null === (VF = EF.fuels) || void 0 === VF ? void 0 : VF.find((FF => OL.includes(FF)));
            return null !== FF && void 0 !== FF ? FF : sA.noFuel
          }
          return void 0 !== (null === (yF = RL[LF]) || void 0 === yF ? void 0 : yF.cryoMade) ? "noOutlet" === FF ? "Fluid Pipe" : "noInput" === FF ? "Biomass" : sA[FF] : sA[FF]
        }(LF, yF);
        return (0, HU.jsxs)("div", {
          className: HV()("Baf2StallMarker", LF),
          ref: EF,
          hidden: !0,
          children: [UF && (0, HU.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, HU.jsx)(GV.d, {
              itemName: UF,
              amount: 0
            })
          }), (0, HU.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === LF ? "?" : "!"
          }), (0, HU.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: VF(`buildAFactory2Game:stallTag_${LF}`)
          })]
        })
      })),
      lA = (0, EF.memo)((function(FF) {
        let {
          controller: LF
        } = FF;
        const [yF, VF] = (0, EF.useState)((() => LF.get()));
        return (0, EF.useEffect)((() => (VF(LF.get()), LF.subscribe((() => {
          VF(LF.get())
        })))), [LF]), (0, HU.jsx)("div", {
          className: "Baf2StallMarkers",
          children: yF.map((FF => (0, HU.jsx)(SA, {
            status: FF.status,
            kind: FF.kind,
            bindRef: LF.bind(FF.key)
          }, FF.key)))
        })
      })),
      OA = Uy.i + 150;
    class jA {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(FF, LF) {
        const yF = LF - FF;
        null === this.offset || yF < this.offset ? this.offset = yF : this.offset = Math.min(yF, this.offset + .02 * (LF - this.sampledAt)), this.sampledAt = LF
      }
      toLocal(FF) {
        var LF;
        return FF + (null !== (LF = this.offset) && void 0 !== LF ? LF : 0) + OA
      }
    }
    var YA = yF(65478);
    const xA = 15 * Math.PI / 180,
      TA = Math.SQRT2,
      iA = [4, 2];

    function dA(FF, LF) {
      const yF = [1 / 0, 1 / 0, 1 / 0],
        EF = [-1 / 0, -1 / 0, -1 / 0];
      for (const uF of FF)
        for (let FF = 0; FF < 3; FF++) yF[FF] = Math.min(yF[FF], uF[FF]), EF[FF] = Math.max(EF[FF], uF[FF]);
      const VF = (yF[0] + EF[0]) / 2,
        UF = (yF[1] + EF[1]) / 2,
        ZF = (yF[2] + EF[2]) / 2;
      let pF = 0;
      for (const uF of FF) pF = Math.max(pF, Math.hypot(uF[0] - VF, uF[1] - UF, uF[2] - ZF));
      return {
        x: VF,
        y: UF,
        z: ZF,
        r: pF + LF
      }
    }

    function FC(FF, LF, yF) {
      const EF = LF.x - FF.x,
        VF = LF.y - FF.y,
        UF = LF.z - FF.z,
        ZF = Math.sqrt(EF * EF + VF * VF + UF * UF);
      if (ZF <= LF.r + 8) return 1;
      const pF = LF.r / ZF,
        uF = Math.sqrt(1 - pF * pF),
        HF = uF < -FF.cosHalf,
        NF = (EF * FF.dx + VF * FF.dy + UF * FF.dz) / ZF;
      if (!HF && NF < FF.cosHalf * uF - FF.sinHalf * pF) return 0;
      const rF = yF * TA * FF.frameMs * FF.pxPerBlock / (ZF - LF.r);
      for (let AF = 0; AF < iA.length; AF++)
        if (rF * iA[AF] <= 1) return iA[AF];
      return 1
    }

    function LC(FF, LF) {
      return {
        name: FF,
        at: LF,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const yC = [0, 0, 0];

    function EC(FF, LF, yF) {
      let [, EF, VF, UF, ZF, pF] = LF;
      const uF = Uy.d * (null !== ZF && void 0 !== ZF ? ZF : 1),
        HF = [];
      for (let CF = 0; CF < EF.length; CF += 3) HF.push([EF[CF] + .5, EF[CF + 1] + .65, EF[CF + 2] + .5]);
      const NF = [];
      for (let CF = 0; CF < HF.length - 1; CF++) {
        const [FF, LF] = [HF[CF], HF[CF + 1]];
        NF.push([(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2])
      }
      const rF = HF.slice(1, -1),
        AF = new Uint8Array(rF.length);
      for (const CF of null !== pF && void 0 !== pF ? pF : []) AF[CF >> 1] |= 1 & CF ? 2 : 1;
      return {
        island: FF,
        length: rF.length,
        loop: UF,
        cellsPerMs: uF,
        edges: NF,
        mD: rF,
        bounds: dA([...NF, ...rF], .3),
        changed: !0,
        culled: !1,
        hide: AF,
        items: VF.map((FF => {
          let [LF, EF] = FF;
          return LC(LF, (0, Uy.A)(LF, EF, yF, uF).at)
        }))
      }
    }

    function VC(FF, LF) {
      const {
        items: yF
      } = FF;
      if (0 === yF.length) return;
      const EF = FF.length / FF.cellsPerMs,
        VF = Math.floor((LF - yF[0].at) / EF) - 1;
      if (VF > 0)
        for (const UF of yF) UF.at += VF * EF
    }

    function UC(FF, LF) {
      const yF = Math.min(Math.floor(LF), FF.length - 1),
        EF = FF.hide[yF];
      return 0 !== EF && 0 !== (EF & (LF - yF < .5 ? 1 : 2))
    }

    function ZC(FF, LF) {
      const yF = Math.min(Math.floor(LF), FF.length - 1),
        EF = LF - yF,
        VF = EF < .5,
        UF = VF ? FF.edges[yF] : FF.mD[yF],
        ZF = VF ? FF.mD[yF] : FF.edges[yF + 1],
        pF = VF ? 2 * EF : 2 * EF - 1;
      yC[0] = UF[0] + (ZF[0] - UF[0]) * pF, yC[1] = UF[1] + (ZF[1] - UF[1]) * pF, yC[2] = UF[2] + (ZF[2] - UF[2]) * pF
    }
    const pC = Math.PI / 4;
    class uC {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new jA, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.YG = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(FF) {
        const LF = performance.now();
        this.clock.sample(FF.baf2BeltLinesAt, LF), this.queue(FF.baf2BeltLinesAt, FF, 0, null, null, 0), this.applyDue(LF)
      }
      onMoves(FF) {
        const LF = performance.now(),
          yF = FF.baf2BeltMovesAt;
        this.clock.sample(yF, LF);
        for (const [EF, VF, UF, ZF] of FF.baf2BeltMoveList) null === VF ? this.queue(yF - UF, null, EF, null, null, null !== ZF && void 0 !== ZF ? ZF : 0) : this.queue(yF - UF, null, EF, VF, null !== ZF && void 0 !== ZF ? ZF : null, 0);
        this.applyDue(LF)
      }
      start(FF) {
        this.pool = new YA.e(FF, {
          scale: .3,
          yaw: pC
        }, 64), this.YG(), window.addEventListener("resize", this.YG)
      }
      onAfterRender(FF) {
        const {
          pool: LF
        } = this;
        if (!LF) return;
        const yF = performance.now(),
          EF = yF - this.lastRenderAt;
        this.lastRenderAt = yF, EF < 100 && (this.frameMs += .1 * (EF - this.frameMs));
        const VF = yF + this.frameMs;
        this.applyDue(VF);
        const UF = FF.cameraPosition,
          ZF = LF.follow(UF);
        this.setView(FF, UF);
        const pF = this.frame++;
        for (let uF = 0; uF < this.shown.length; uF++) {
          const FF = this.shown[uF],
            yF = FC(this.view, FF.bounds, FF.cellsPerMs),
            EF = FF.culled && 0 !== yF;
          if (FF.culled = 0 === yF, !ZF && !FF.changed && !EF && (0 === yF || (pF + uF) % yF !== 0)) continue;
          FF.changed = !1, FF.loop && (VC(FF, VF), (0, Uy.w)(FF.items, FF.length, VF, FF.cellsPerMs));
          let UF = FF.length;
          for (let pF = 0; pF < FF.items.length; pF++) {
            const yF = FF.items[pF],
              EF = (0, Uy.B)(yF.at, UF, VF, FF.cellsPerMs);
            if (UF = EF - Uy.p, UC(FF, EF)) {
              null === yF.kind || yF.hidden || (yF.kind.hide(yF.slot), yF.hidden = !0);
              continue
            }
            let uF = yF.kind;
            if (null === uF) {
              if (uF = LF.kindOf(yF.name), null === uF) continue;
              yF.kind = uF, yF.slot = uF.take(), yF.hidden = !0, yF.drawn = NaN
            } else if (EF === yF.drawn && !yF.hidden && !ZF) continue;
            ZC(FF, EF), uF.write(yF.slot, yC[0], yC[1], yC[2]), yF.hidden = !1, yF.drawn = EF
          }
        }
        LF.commit()
      }
      dispose() {
        var FF;
        window.removeEventListener("resize", this.YG), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (FF = this.pool) || void 0 === FF || FF.dispose(), this.pool = null
      }
      setView(FF, LF) {
        const {
          cameraDir: yF,
          lastDir: EF
        } = this, VF = FF.cameraDirection;
        for (let NF = 0; NF < 3; NF++) EF[NF] = yF[NF], yF[NF] = VF[NF];
        const UF = yF[0] * EF[0] + yF[1] * EF[1] + yF[2] * EF[2],
          ZF = Number.isNaN(UF) ? 0 : Math.acos(Math.min(1, Math.max(-1, UF))),
          {
            width: pF,
            height: uF
          } = this,
          HF = FF.tanHalfFovX;
        ! function(FF, LF, yF, EF, VF, UF, ZF) {
          let pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          FF.x = LF[0], FF.y = LF[1], FF.z = LF[2], FF.dx = yF[0], FF.dy = yF[1], FF.dz = yF[2];
          const uF = Math.min(Math.PI, Math.atan(Math.sqrt(EF * EF + VF * VF)) + xA + pF);
          FF.cosHalf = Math.cos(uF), FF.sinHalf = Math.sin(uF), FF.pxPerBlock = UF / (2 * VF), FF.frameMs = ZF
        }(this.view, LF, yF, HF, HF * uF / pF, uF * window.devicePixelRatio, this.frameMs, ZF)
      }
      queue(FF, LF, yF, EF, VF, UF) {
        const ZF = Math.max(this.clock.toLocal(FF), this.lastPendingAt);
        this.lastPendingAt = ZF, this.pending.push({
          at: ZF,
          lines: LF,
          line: yF,
          name: EF,
          pos: VF,
          idx: UF
        })
      }
      applyDue(FF) {
        const {
          pending: LF
        } = this;
        for (; this.pendingHead < LF.length && LF[this.pendingHead].at <= FF;) {
          const FF = LF[this.pendingHead++];
          if (FF.lines) this.applyLines(FF.lines, FF.at), FF.lines = null;
          else {
            const LF = this.lines.get(FF.line);
            LF && this.applyMove(LF, FF, FF.at)
          }
        }
        this.pendingHead === LF.length ? (LF.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > LF.length && (LF.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(FF, LF) {
        this.clearIsland(FF.baf2BeltIsland);
        for (const yF of FF.baf2BeltLineList) this.lines.set(yF[0], EC(FF.baf2BeltIsland, yF, LF));
        this.shown = [...this.lines.values()]
      }
      applyMove(FF, LF, yF) {
        let {
          name: EF,
          pos: VF,
          idx: UF
        } = LF;
        FF.changed = !0, FF.loop && (VC(FF, yF), (0, Uy.w)(FF.items, FF.length, yF, FF.cellsPerMs)), null !== EF && null !== VF ? (0, Uy.x)(FF.items, FF.length, LC(EF, yF), VF, yF, FF.cellsPerMs) : null !== EF ? FF.items.push(LC(EF, yF)) : FF.items.length > UF && this.release((0, Uy.E)(FF.items, FF.length, yF, FF.cellsPerMs, UF))
      }
      clearIsland(FF) {
        for (const [LF, yF] of this.lines)
          if (yF.island === FF) {
            for (const FF of yF.items) this.release(FF);
            this.lines.delete(LF)
          }
      }
      release(FF) {
        null !== FF.kind && (FF.kind.release(FF.slot), FF.kind = null, FF.slot = -1, FF.hidden = !0, FF.drawn = NaN)
      }
    }
    var HC = yF(42453),
      NC = yF(65486);

    function rC(FF) {
      let {
        depth: LF,
        store: yF,
        t: VF
      } = FF;
      const UF = function(FF) {
        const [LF, yF] = (0, EF.useState)(FF.lastPlayerY());
        return (0, IH.f)(RV, yF), (0, EF.useEffect)((() => {
          yF(FF.lastPlayerY())
        }), [FF]), LF
      }(yF);
      if (null === UF) return null;
      const [ZF, pF] = LF, uF = UF > ZF ? ZF : null !== pF && UF < pF ? pF : null, HF = {
        y: ZU(UF),
        target: null === uF ? "" : ZU(uF)
      };
      return (0, HU.jsx)("span", {
        className: HV()("Baf2QuestDepth", {
          Reached: null === uF
        }),
        children: VF(`${cH}${null===uF?"questDepthReached":"questDepth"}`, HF)
      })
    }

    function AC(FF) {
      let {
        also: LF,
        view: yF,
        t: EF
      } = FF;
      return (0, HU.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, HU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, HU.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, HU.jsx)("strong", {
            children: EF(`${cH}questAlsoDownHere`)
          }), (0, HU.jsx)("span", {
            className: "Baf2QuestChips",
            children: LF.map((FF => {
              let [LF, VF, UF, ZF] = FF;
              return (0, HU.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": EF(`${cH}questAlsoItem`, {
                  item: hH(EF, yF.itemNames[LF], LF),
                  have: String(VF),
                  need: String(UF)
                }),
                children: [(0, HU.jsx)(oH, {
                  item: LF
                }), (0, HU.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${VF}/${UF}`
                }), null !== ZF && (0, HU.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: EF(`${cH}questAlsoDepth`, {
                    y: ZU(ZF)
                  })
                })]
              }, LF)
            }))
          })]
        })]
      })
    }

    function CC(FF) {
      const LF = FF.firstElementChild,
        yF = LF ? LF.scrollHeight - LF.clientHeight : 0;
      return FF.getBoundingClientRect().height + Math.max(0, yF)
    }

    function JC(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (LF.every((LF => LF.bottom <= FF))) return FF;
      let EF = 0;
      for (const {
          bottom: VF
        }
        of LF) {
        if (VF > FF + yF || VF <= EF) continue;
        LF.some((FF => FF.top < VF - .5 && FF.bottom > VF + .5)) || (EF = VF)
      }
      return EF > 0 ? EF : FF
    }

    function GC(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF;
      const yF = FF.getBoundingClientRect().top,
        EF = [],
        VF = document.createTreeWalker(LF, NodeFilter.SHOW_TEXT),
        UF = document.createRange(),
        ZF = FF => {
          FF.height > 0 && EF.push({
            top: FF.top - yF,
            bottom: FF.bottom - yF
          })
        };
      for (let HF = VF.nextNode(); HF; HF = VF.nextNode()) {
        var pF, uF;
        if (null !== (pF = HF.textContent) && void 0 !== pF && pF.trim() && (null === (uF = HF.parentElement) || void 0 === uF || !uF.closest(".Baf2QuestStepMark"))) {
          UF.selectNodeContents(HF);
          for (const FF of UF.getClientRects()) ZF(FF)
        }
      }
      for (const HF of LF.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) ZF(HF.getBoundingClientRect());
      return EF
    }
    var eC = yF(6391),
      bC = yF(6874);

    function vC(FF) {
      let {
        expanded: LF,
        inventoryOpen: yF,
        children: VF
      } = FF;
      const UF = (0, EF.useRef)(null);
      return (0, EF.useEffect)((() => {
        const FF = UF.current,
          EF = null === FF || void 0 === FF ? void 0 : FF.closest(".RightElements"),
          VF = null === FF || void 0 === FF ? void 0 : FF.firstElementChild;
        if (!FF || !EF || !VF) return;
        const ZF = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          pF = `${ZF}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, NC.e)(pF, [EF, VF], (() => {
          const UF = [...document.querySelectorAll(ZF)];
          if (0 === UF.length && !(0, bC.g)()) return;
          const pF = EF.getBoundingClientRect(),
            uF = 0 === UF.length ? pF.top : Math.max(...UF.map((FF => FF.getBoundingClientRect().bottom))),
            HF = yF ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (HF) {
            const LF = parseFloat(getComputedStyle(VF).marginLeft) + parseFloat(getComputedStyle(VF).marginRight),
              yF = pF.right - HF.getBoundingClientRect().right - 8 - LF;
            FF.style.setProperty("--baf2-quest-room", `${yF}px`), FF.classList.toggle("NoRoom", yF < 150)
          } else FF.style.removeProperty("--baf2-quest-room"), FF.classList.remove("NoRoom");
          const NF = uF - pF.top + 8,
            rF = function(FF, LF, yF) {
              const EF = LF.getBoundingClientRect(),
                VF = FF.getBoundingClientRect(),
                UF = (0, eC.q)(VF.left, VF.right, EF.top + yF);
              if (null !== UF && UF < EF.bottom) return UF - EF.top;
              return EF.height - (parseFloat(getComputedStyle(LF).paddingBottom) || 0)
            }(FF, EF, NF) - 8,
            AF = window.innerHeight / 2 - pF.top;
          FF.classList.remove("Tight");
          const CF = CC(VF),
            {
              top: JF,
              maxHeight: GF
            } = function(FF, LF, yF, EF, VF) {
              const UF = Math.min(yF, Math.max(0, LF - FF)),
                ZF = VF ? FF : Math.max(FF, Math.min(EF - UF / 2, LF - UF));
              return {
                top: ZF,
                maxHeight: Math.max(0, LF - ZF)
              }
            }(NF, rF, CF, AF, (0, uU.d)());
          let eF = GF;
          if (!LF && CF > GF) {
            eF = CF <= GF + 8 ? CF : JC(GF, GC(VF), 8);
            const LF = VF.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (LF && GC(VF, LF).some((FF => FF.bottom > eF))) {
              FF.classList.add("Tight");
              const LF = CC(VF);
              eF = LF <= GF + 8 ? LF : JC(GF, GC(VF), 8)
            }
          }
          FF.style.top = `${JF}px`, FF.style.maxHeight = `${eF}px`
        }))
      }), [yF, LF]), (0, HU.jsx)("div", {
        ref: UF,
        className: HV()("Baf2QuestHud", {
          Expanded: LF
        }),
        children: VF
      })
    }

    function QC(FF) {
      let {
        amount: LF,
        t: yF
      } = FF;
      return (0, HU.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, HU.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, HU.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: yF(`${cH}questStepsDone`, {
            amount: String(LF)
          })
        })]
      })
    }

    function MC(FF) {
      let {
        pulse: LF
      } = FF;
      return 0 === LF ? null : (0, HU.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, LF)
    }

    function wC(FF) {
      var LF;
      let {
        store: yF
      } = FF;
      const VF = (0, IH.g)(aV, yF.get()),
        [UF, ZF] = (0, EF.useState)(!1),
        {
          t: pF
        } = (0, CV.H)(),
        uF = (0, uU.h)(),
        HF = (0, ZV.l)(),
        NF = "inventory" === (0, pV.w)(HF),
        rF = HF.length > 0 && !NF;
      if (! function(FF) {
          return null !== FF.name || null !== FF.side
        }(VF) || rF || "off" === VF.tutorial) return null;
      const AF = kV(VF.rows),
        CF = AF.filter((FF => FF.done)).length,
        JF = function(FF, LF) {
          const yF = IV(FF);
          let EF = 0;
          return FF.filter(((FF, VF) => !!FF.justFinished || !(FF.done || VF < yF || EF > LF) && (EF++, !0)))
        }(VF.rows, uF ? 0 : 2),
        GF = uF ? JF : function(FF, LF) {
          const yF = LF.filter((FF => !FF.justFinished));
          if (yF.length < 2) return [...LF];
          const EF = FF.indexOf(yF[0]),
            VF = FF.indexOf(yF[yF.length - 1]),
            UF = new Set(kV(FF));
          return FF.filter(((FF, yF) => LF.includes(FF) || FF.done && UF.has(FF) && yF > EF && yF < VF))
        }(VF.rows, JF),
        eF = UF ? VF.rows : GF,
        bF = UF || uF ? [] : function(FF, LF) {
          const yF = new Array(LF.length + 1).fill(0),
            EF = new Set(kV(FF));
          let VF = 0;
          for (const UF of FF) VF < LF.length && UF === LF[VF] ? VF++ : UF.done && EF.has(UF) && yF[VF]++;
          return yF
        }(VF.rows, GF),
        vF = UF || GF.length < VF.rows.length || null !== VF.reward,
        QF = XV(VF),
        MF = QF ? pF(`${cH}questLineComplete`) : VF.tier ? lH(pF, VF.tier) : pF(`${cH}currentQuest`),
        wF = function(FF) {
          var LF, yF;
          if (XV(FF)) return null;
          const EF = null === (LF = FF.chapters) || void 0 === LF ? void 0 : LF.find((LF => {
            let [yF] = LF;
            return yF === FF.tier
          }));
          if (!EF) return null;
          const VF = EF[1].filter((FF => !FF[4]));
          if (0 === VF.length) return null;
          const UF = null === (yF = FF.name) || void 0 === yF ? void 0 : yF[0],
            ZF = FF => VF.findIndex((LF => LF[0] === UF && (!FF || !LF[3]))),
            pF = ZF(!0),
            uF = pF >= 0 ? pF : ZF(!1);
          if (uF >= 0) return [uF + 1, VF.length];
          const HF = VF.filter((FF => FF[3])).length;
          return [Math.min(HF + 1, VF.length), VF.length]
        }(VF);
      return (0, HU.jsx)(HC.f, {
        placement: "topRight",
        children: (0, HU.jsx)(vC, {
          expanded: UF,
          inventoryOpen: NF,
          children: (0, HU.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: mH,
            children: [null !== VF.name && (0, HU.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, HU.jsx)(MC, {
                pulse: VF.pulse
              }), (0, HU.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, HU.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [MF, wF && (0, HU.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": pF(`${cH}questPlaceLabel`, {
                      n: String(wF[0]),
                      total: String(wF[1])
                    }),
                    children: pF(`${cH}questPlace`, {
                      n: String(wF[0]),
                      total: String(wF[1])
                    })
                  }), VF.tier && VF.core && !QF && (0, HU.jsx)(OH, {
                    core: VF.core,
                    t: pF
                  })]
                })
              }), (0, HU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: pF(`${cH}${VF.name[0]}`, zH(VF.name[1]))
              }), (AF.length > 1 || vF) && (0, HU.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [AF.length > 1 && (0, HU.jsx)(jH, {
                  rows: AF,
                  t: pF
                }), vF && (0, HU.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": UF,
                  onClick: () => {
                    ZF(!UF)
                  },
                  children: [(0, HU.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: pF(`${cH}questStepsToggle`, {
                      done: String(CF),
                      total: String(AF.length)
                    })
                  }), (0, HU.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: UF ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, HU.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [eF.map(((FF, LF) => {
                  var UF;
                  const ZF = FF.current && VF.depth;
                  return (0, HU.jsxs)(EF.Fragment, {
                    children: [(null !== (UF = bF[LF]) && void 0 !== UF ? UF : 0) > 0 && (0, HU.jsx)(QC, {
                      amount: bF[LF],
                      t: pF
                    }), (0, HU.jsx)(YH, {
                      row: FF,
                      view: VF,
                      t: pF,
                      extra: ZF && (0, HU.jsx)(rC, {
                        depth: ZF,
                        store: yF,
                        t: pF
                      })
                    })]
                  }, FF.id)
                })), (null !== (LF = bF[eF.length]) && void 0 !== LF ? LF : 0) > 0 && (0, HU.jsx)(QC, {
                  amount: bF[eF.length],
                  t: pF
                }), VF.also.length > 0 && (0, HU.jsx)(AC, {
                  also: VF.also,
                  view: VF,
                  t: pF
                })]
              }), UF && VF.reward && (0, HU.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [pF(`${cH}questReward`), (0, HU.jsx)(oH, {
                  item: VF.reward
                }), hH(pF, VF.itemNames[VF.reward], VF.reward)]
              })]
            }), VF.side && (0, HU.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [fV(VF, Date.now()) && (0, HU.jsx)(MC, {
                pulse: VF.sideCameUpAt
              }), (0, HU.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: pF(`${cH}questSide`)
              }), (0, HU.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: pF(`${cH}${VF.side.name[0]}`, zH(VF.side.name[1]))
              }), (0, HU.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, HU.jsx)(YH, {
                  row: VF.side.row,
                  view: VF,
                  t: pF
                })
              })]
            })]
          })
        })
      })
    }
    const aC = "baf2ToastView";
    class RC {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = FF, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: FF,
          holdMs: LF
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const FF = this.dropCovered();
          FF && this.show(FF.message, FF.holdMs)
        }), 250));
        const yF = this.dropCovered();
        null !== yF && (yF.holdMs > 0 || "baf2ToastCelebrate" === yF.message.baf2ToastStyle) && "baf2ToastCelebrate" !== FF.baf2ToastStyle && this.show(yF.message, yF.holdMs);
        const EF = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== FF.baf2ToastStyle && EF > 0) return this.pending = {
          message: FF,
          holdMs: LF
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const FF = this.pending;
          this.pending = null, FF && this.present(FF.message, FF.holdMs)
        }), EF));
        this.present(FF, LF)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(FF, LF) {
        this.clearTimers(), this.pending = null;
        const yF = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: FF.baf2ToastText,
          style: FF.baf2ToastStyle,
          swapped: yF,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === FF.baf2ToastStyle ? 1500 : LF), this.Hr();
        const EF = Math.min(8e3, Math.max(1e3, FF.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), EF)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Hr(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Hr()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const FF = this.covering;
        return this.covering = null, FF
      }
      Hr() {
        QV.j.Hr(aC, this.view, !0)
      }
    }
    var qC = yF(87);
    const gC = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function fC(FF) {
      let {
        store: LF
      } = FF;
      const yF = (0, IH.g)(aC, LF.get()),
        EF = null !== (0, ZV.p)(),
        VF = yF && (0, HU.jsxs)("div", {
          className: HV()("Baf2Toast", gC[yF.style], {
            Swapped: yF.swapped,
            Leaving: yF.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === yF.style && (0, HU.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, HU.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, HU.jsx)(eV.b, {
              text: yF.text
            })
          })]
        }, yF.id);
      return EF ? (0, qC.createPortal)((0, HU.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: VF
      }), document.body) : (0, HU.jsx)(HC.f, {
        children: VF
      })
    }
    const tC = "baf2AreaView";
    class XC {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(FF, LF) {
        LF && function(FF) {
          return "home" === FF.baf2AreaPlace && void 0 !== FF.baf2AreaNameText
        }(FF) ? this.held = FF : this.show(FF)
      }
      release() {
        const FF = this.held;
        null !== FF && this.show(FF)
      }
      show(FF) {
        this.clearTimer(), this.held = null;
        const LF = void 0 === FF.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: FF,
          ms: LF
        }, this.Hr(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Hr()
        }), LF)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Hr() {
        QV.j.Hr(tC, this.view, !0)
      }
    }

    function kC(FF) {
      var LF;
      let {
        store: yF
      } = FF;
      const {
        t: EF
      } = (0, CV.H)(), VF = (0, IH.g)(tC, yF.get());
      if (!VF) return null;
      const {
        area: UF
      } = VF, ZF = UF.baf2AreaResetMinutes;
      return (0, HU.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": UF.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${VF.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, HU.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), UF.baf2AreaHeading && (0, HU.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: EF(UF.baf2AreaHeading)
        }), (0, HU.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (LF = UF.baf2AreaNameText) && void 0 !== LF ? LF : EF(UF.baf2AreaName)
        }), UF.baf2AreaNote && (0, HU.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: EF(UF.baf2AreaNote)
        }), void 0 !== ZF && (0, HU.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: EF("buildAFactory2Game:areaWildsReset", {
            time: pU(EF, 60 * ZF)
          })
        })]
      }, VF.id)
    }
    const PC = "baf2GearGauge";
    class nC {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      rA(FF) {
        var LF;
        if (this.clearLinger(), null === FF.gearPowerKind) return void this.set(null);
        const yF = "jetpack" === FF.gearPowerKind && (EF = FF.gearChargeState, VF = FF.gearCharge, "flying" === EF || "charging" === EF || "outOfCharge" === EF || "ceiling" === EF || "offPlot" === EF || "noPower" === EF && VF <= 0);
        var EF, VF;
        const UF = !0 === (null === (LF = this.view) || void 0 === LF ? void 0 : LF.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          ZF = yF || "jetpack" === FF.gearPowerKind && UF;
        this.set({
          gauge: FF,
          jetShown: ZF
        }), ZF && !yF && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(FF) {
        this.view = FF, QV.j.Hr(PC, FF, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const IC = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function DC(FF) {
      let {
        store: LF
      } = FF;
      const yF = (0, IH.g)(PC, LF.get());
      return yF ? "jetpack" === yF.gauge.gearPowerKind ? (0, HU.jsx)(WC, {
        view: yF
      }) : (0, HU.jsx)(KC, {
        gauge: yF.gauge
      }) : null
    }

    function WC(FF) {
      let {
        view: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), {
        gauge: EF
      } = LF, VF = EF.gearChargeMax > 0 ? Math.max(0, Math.min(1, EF.gearCharge / EF.gearChargeMax)) : 0, UF = IC[EF.gearChargeState], ZF = UF ? yF(UF) : null;
      return (0, HU.jsxs)("div", {
        className: HV()("Baf2JetArc", {
          Shown: LF.jetShown,
          Low: VF < .2,
          Warm: VF >= .2 && VF < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - VF)
        },
        "aria-hidden": !LF.jetShown,
        children: [(0, HU.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, HU.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: cC,
            pathLength: 100
          }), (0, HU.jsx)("path", {
            className: "Baf2JetArcFill",
            d: cC,
            pathLength: 100
          })]
        }), (0, HU.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * VF), "%"]
        }), ZF && (0, HU.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: ZF
        })]
      })
    }

    function KC(FF) {
      let {
        gauge: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), EF = function(FF, LF) {
        switch (LF.gearPowerKind) {
          case "skyPack":
            return FF("buildAFactory2Game:gearSkyPack", {
              charge: LF.gearCharge,
              max: LF.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return FF("buildAFactory2Game:gearIslandDraw", {
              power: VL(LF.gearIslandPower),
              cost: VL(LF.gearCostPerUse)
            });
          case "barrier":
            return FF("buildAFactory2Game:gearBarrier", {
              shield: Math.round(LF.gearCharge),
              max: LF.gearChargeMax,
              power: VL(LF.gearIslandPower)
            });
          default:
            return null
        }
      }(yF, LF);
      return null === EF ? null : (0, HU.jsx)(HC.f, {
        children: (0, HU.jsx)("div", {
          className: HV()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === LF.gearChargeState || "outOfCharge" === LF.gearChargeState
          }),
          role: "status",
          children: EF
        })
      })
    }
    const cC = (() => {
      const FF = FF => {
        const LF = FF * Math.PI / 180;
        return `${(40*Math.cos(LF)).toFixed(2)} ${(40*Math.sin(LF)).toFixed(2)}`
      };
      return `M ${FF(160)} A 40 40 0 1 1 ${FF(380)}`
    })();
    class mC {
      constructor(FF) {
        this.onElement = FF, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      rA(FF) {
        let LF = FF.baf2LabelsReset || FF.baf2LabelsIsland !== this.island;
        LF && (this.labels.clear(), this.island = FF.baf2LabelsIsland);
        for (const [yF, EF, VF, UF, ZF] of FF.baf2LabelsList) {
          const FF = `${yF},${EF},${VF}`,
            pF = this.labels.get(FF);
          null === UF ? LF = this.labels.delete(FF) || LF : pF && pF.item === UF && (pF.count === ZF || pF.count >= 0 && ZF >= 0) ? pF.count !== ZF && (pF.count = ZF, this.writeCount(FF, ZF)) : (this.labels.set(FF, {
            key: FF,
            pos: [yF, EF, VF],
            item: UF,
            count: ZF
          }), this.writeCount(FF, ZF), LF = !0)
        }
        if (this.changes++, LF) {
          this.snapshot = [...this.labels.values()];
          for (const FF of this.listeners) FF()
        }
      }
      bindCount(FF) {
        const LF = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${FF}`;
        let yF = this.countRefs.get(LF);
        return yF || (yF = yF => {
          var EF, VF;
          yF ? (this.countElements.set(LF, yF), this.writeCount(FF, null !== (EF = null === (VF = this.labels.get(FF)) || void 0 === VF ? void 0 : VF.count) && void 0 !== EF ? EF : -1)) : (this.countElements.delete(LF), this.countRefs.delete(LF))
        }, this.countRefs.set(LF, yF)), yF
      }
      setCountWords(FF) {
        this.countWords = FF;
        for (const [LF, yF] of this.labels) this.writePart(`words|${LF}`, FF(yF.count), yF.count)
      }
      writeCount(FF, LF) {
        this.writePart(`bare|${FF}`, UU(LF), LF), this.countElements.has(`words|${FF}`) && this.writePart(`words|${FF}`, this.countWords(LF), LF)
      }
      writePart(FF, LF, yF) {
        const EF = this.countElements.get(FF);
        if (!EF || yF < 0) return;
        const VF = EF.firstChild;
        VF && 3 === VF.nodeType && !VF.nextSibling ? VF.nodeValue !== LF && (VF.nodeValue = LF) : EF.textContent !== LF && (EF.textContent = LF)
      }
      list() {
        return this.snapshot
      }
      at(FF) {
        return this.labels.get(`${FF[0]},${FF[1]},${FF[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      bind(FF) {
        let LF = this.refs.get(FF);
        return LF || (LF = LF => {
          const yF = this.elements.get(FF);
          var EF, VF;
          yF && (null === (EF = this.onElement) || void 0 === EF || EF.call(this, yF, !1));
          LF ? (this.elements.set(FF, LF), null === (VF = this.onElement) || void 0 === VF || VF.call(this, LF, !0)) : (this.elements.delete(FF), this.refs.delete(FF))
        }, this.refs.set(FF, LF)), LF
      }
      onAfterRender(FF, LF, yF, EF) {
        for (const VF of this.snapshot) {
          const UF = this.elements.get(VF.key);
          if (!UF) continue;
          if (EF(VF.key)) {
            (0, WA.d)(UF, !0);
            continue
          }
          const ZF = (0, BA.e)(UF, FF, LF, VF.pos, 1.1, 24);
          ZF && yF.add(ZF, UF, 0, !1)
        }
      }
    }
    const hC = (0, EF.memo)((function(FF) {
        let {
          item: LF
        } = FF;
        return (0, HU.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, HU.jsx)(GV.d, {
            itemName: LF,
            amount: 0
          })
        })
      })),
      zC = (0, EF.memo)((function(FF) {
        let {
          label: LF,
          bindRef: yF,
          countRef: EF,
          wordsRef: VF
        } = FF;
        return (0, HU.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: yF,
          hidden: !0,
          children: [(0, HU.jsx)(hC, {
            item: LF.item
          }), LF.count >= 0 && (0, HU.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, HU.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: VF
            }), (0, HU.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: EF
            })]
          })]
        })
      })),
      BC = (0, EF.memo)((function(FF) {
        let {
          store: LF
        } = FF;
        const {
          t: yF
        } = (0, CV.H)(), [VF, UF] = (0, EF.useState)((() => LF.list()));
        return (0, EF.useEffect)((() => (UF(LF.list()), LF.subscribe((() => {
          UF(LF.list())
        })))), [LF]), (0, EF.useEffect)((() => {
          LF.setCountWords((FF => yF("buildAFactory2Game:labelSiloCount", {
            count: UU(FF)
          })))
        }), [LF, yF]), (0, HU.jsx)("div", {
          className: "Baf2IslandLabels",
          children: VF.map((FF => -2 === FF.count ? null : (0, HU.jsx)(zC, {
            label: FF,
            bindRef: LF.bind(FF.key),
            countRef: LF.bindCount(FF.key),
            wordsRef: LF.bindCount(FF.key, "words")
          }, FF.key)))
        })
      })),
      oC = {
        read: () => !0,
        write: () => {}
      };

    function sC(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }

    function SC(FF) {
      let [LF, yF, EF, VF, UF, ZF, pF, uF, HF, NF, rF, AF] = FF;
      const CF = void 0 === rF || void 0 === AF ? function(FF) {
        return [Math.floor((FF - 1) / 2), 0]
      }(UF) : [rF, AF];
      return {
        kind: 0 === uF ? "reactor" : "battery",
        box: ny([LF, yF, EF], VF, UF, ZF, pF, CF),
        formed: 1 === HF,
        level: NF
      }
    }
    class lC {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oC;
        this.guideSetting = FF, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = FF.read()
      }
      rA(FF) {
        var LF;
        const yF = new Map;
        for (const EF of FF.baf2RxPlanList) {
          const FF = SC(EF);
          yF.set(sC(FF.box.ctrl), FF)
        }
        this.plans = yF, this.layouts = new Map((null !== (LF = FF.baf2RxLayouts) && void 0 !== LF ? LF : []).map((FF => {
          let [LF, yF, EF, VF] = FF;
          return [sC([LF, yF, EF]), VF]
        }))), this.predicted.clear(), FF.baf2RxFormedAt && (this.formed = {
          ctrl: FF.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const EF of [...this.startersOff]) {
          const FF = yF.get(EF);
          FF && !FF.formed || this.startersOff.delete(EF)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((FF => this.planByKey(FF)))
      }
      planAt(FF) {
        return this.planByKey(sC(FF))
      }
      predictSize(FF, LF) {
        this.predicted.set(sC(FF), LF), this.changed()
      }
      unpredict(FF) {
        this.predicted.delete(sC(FF)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(FF) {
        var LF;
        const yF = sC(FF);
        return this.predicted.has(yF) ? null : null !== (LF = this.layouts.get(yF)) && void 0 !== LF ? LF : null
      }
      showsStarter(FF) {
        return !this.startersOff.has(sC(FF))
      }
      setStarter(FF, LF) {
        const yF = sC(FF);
        LF ? this.startersOff.delete(yF) : this.startersOff.add(yF), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(FF) {
        this.guide = FF, this.guideSetting.write(FF), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(FF) {
        const LF = this.plans.get(FF);
        if (!LF) return null;
        const yF = this.predicted.get(FF);
        return yF ? {
          ...LF,
          box: Dy(LF.box, LF.kind, yF[0], yF[1], yF[2])
        } : LF
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var OC = yF(870),
      jC = yF(65283);

    function YC(FF, LF) {
      const yF = FF.w - 2,
        EF = FF.d - 2;
      return 1 === function(FF, LF, yF, EF) {
        const [VF, UF, ZF] = FF;
        if (Number(VF <= 2) + Number(UF <= 2) + Number(ZF <= 2) >= 2) return function(FF, LF, yF) {
          return (FF + LF + yF) % 2 === 0 ? 1 : 3
        }(LF, yF, EF);
        const [pF, uF] = VF >= UF && VF >= ZF ? [yF, EF] : UF >= ZF ? [LF, EF] : [LF, yF];
        return pF % 2 === 0 && uF % 2 === 0 ? 1 : 3
      }([yF, FF.h - 2, EF], LF % yF, Math.floor(LF / (yF * EF)), Math.floor(LF / yF) % EF) ? "rod" : "channel"
    }

    function xC(FF, LF, yF) {
      if ("reactor" !== FF.kind || FF.formed || !LF) return !1;
      const EF = cy(FF.box);
      for (let VF = 0; VF < EF; VF++) {
        const FF = yF(VF);
        if (null !== FF && Qy(FF)) return !1
      }
      return !0
    }

    function TC(FF, LF, yF, EF, VF) {
      var UF;
      let ZF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const pF = sy(FF.box, LF),
        uF = jy(FF.kind, pF, yF);
      if ("wrong" === uF || "blocked" === uF) return "wrong";
      if (!VF) return null;
      if ("inside" === pF && "reactor" === FF.kind && "Air" === My(yF)) {
        if (null !== ZF) {
          var HF;
          const yF = Pr[nr(ZF, Sy(FF.box, LF))];
          return yF && null !== (HF = Uu(yF)) && void 0 !== HF ? HF : null
        }
        if (EF) return YC(FF.box, Sy(FF.box, LF))
      }
      if ("missing" !== uF) return null;
      const NF = Yy(FF.kind, pF);
      return null === NF ? null : null !== (UF = Uu(NF)) && void 0 !== UF ? UF : null
    }
    const iC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dC(FF, LF, yF) {
      const EF = yF => {
        const EF = LF(By(FF.box, yF));
        return null !== EF && function(FF, LF) {
          return "reactor" !== FF.kind || LF !== hy(FF.box) && "inside" !== sy(FF.box, LF)
        }(FF, yF) && "ok" !== jy(FF.kind, sy(FF.box, yF), EF)
      };
      if (yF) {
        const UF = oy(FF.box, [Math.floor(yF[0]), Math.floor(yF[1]), Math.floor(yF[2])]);
        if (UF >= 0 && (EF(UF) || (VF = UF, "reactor" === FF.kind && "inside" === sy(FF.box, VF) && "Air" === LF(By(FF.box, VF))))) return UF
      }
      var VF;
      const UF = cy(FF.box);
      for (let ZF = 0; ZF < UF; ZF++)
        if (EF(ZF)) return ZF;
      return -1
    }

    function FJ(FF, LF) {
      return Math.floor(LF / (FF.w * FF.d))
    }

    function LJ(FF, LF, yF) {
      return yF >= 0 && FJ(FF, LF) > FJ(FF, yF)
    }

    function yJ(FF, LF) {
      return LF >= 0 && FF.h >= 3 && FJ(FF, LF) === FF.h - 1
    }

    function EJ(FF) {
      const LF = My(FF);
      return LF === uy || "Collider" === LF || "Laser" === LF || LF.startsWith("_Collider ")
    }

    function VJ(FF, LF, yF, EF) {
      if (EF(FF)) return null;
      if (!iC.every((LF => {
          let [EF, VF, UF] = LF;
          const ZF = yF([FF[0] + EF, FF[1] + VF, FF[2] + UF]);
          return null !== ZF && !ty("reactor", ZF) && "reactor" !== wy(ZF)
        }))) return null;
      const VF = Xy("reactor").min,
        UF = ny([FF[0], FF[1], FF[2]], function(FF, LF) {
          const yF = LF[0] - (FF[0] + .5),
            EF = LF[2] - (FF[2] + .5);
          return Math.abs(yF) >= Math.abs(EF) ? yF >= 0 ? 2 : 4 : EF >= 0 ? 1 : 3
        }(FF, LF), VF, VF, VF, Iy("reactor", VF)),
        ZF = hy(UF);
      let pF = !0;
      for (let uF = 0; uF < cy(UF) && pF; uF++) {
        if (uF === ZF) continue;
        const FF = By(UF, uF),
          LF = yF(FF);
        pF = !EF(FF) && (null === LF || !EJ(LF))
      }
      return {
        box: UF,
        fits: pF
      }
    }
    const UJ = Vu,
      ZJ = "baf2Goal",
      pJ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      uJ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      HJ = .4;

    function NJ(FF, LF) {
      let [yF, EF, VF] = FF;
      const UF = (0, jC.r)([yF - .02, EF - .02, VF - .02], [yF + 1.02, EF + 1.02, VF + 1.02], .07);
      return LF && (UF.push([
        [yF + .5, EF + 1 + .7, VF + .5],
        [.08, 1.4, .08]
      ]), UF.push([
        [yF + .5, EF + 1 + 1.4 + .2, VF + .5],
        [HJ, HJ, HJ]
      ])), UF
    }

    function rJ(FF, LF) {
      let [yF, EF, VF] = LF;
      return FF.isBlockInLoadedChunk(yF, EF, VF) ? FF.blockIdToBlockName(FF.getBlockId(yF, EF, VF)) : null
    }
    let AJ = null;
    const CJ = new Set;
    let JJ = null;

    function GJ(FF) {
      AJ = FF;
      for (const LF of CJ) LF(FF)
    }
    class eJ {
      constructor(FF) {
        var LF;
        this.plans = FF, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (LF = FF => {
          var LF, yF;
          this.setGoal(null !== (LF = null === FF || void 0 === FF ? void 0 : FF.goal) && void 0 !== LF ? LF : null, null !== (yF = null === FF || void 0 === FF ? void 0 : FF.startsBattery) && void 0 !== yF && yF)
        }, JJ ??= [QV.j.subscribe("setDirectionArrow", (FF => {
          let {
            id: LF,
            position: yF,
            text: EF
          } = FF;
          LF === ZJ && GJ({
            goal: [Math.floor(yF[0]), Math.floor(yF[1]), Math.floor(yF[2])],
            startsBattery: JSON.stringify(null !== EF && void 0 !== EF ? EF : null).includes("arrowStartBattery")
          })
        })), QV.j.subscribe("clearDirectionArrow", (FF => {
          let {
            id: LF
          } = FF;
          null !== LF && LF !== ZJ || GJ(null)
        }))], CJ.add(LF), LF(AJ), () => {
          CJ.delete(LF)
        })
      }
      onAfterRender(FF, LF) {
        const yF = performance.now();
        if (this.cues.length > 0) {
          const LF = .55 + .45 * Math.sin(yF / 1100 * Math.PI * 2);
          for (const yF of this.cues) FF.setGameMesh(yF, {
            visibility: LF
          })
        }
        if (yF - this.lastCheckMs < 150) return;
        this.lastCheckMs = yF;
        const EF = this.plans.all().filter((FF => {
            const [yF, EF, VF] = FF.box.ctrl;
            return (!FF.formed || null !== this.plans.layoutOf(FF.box.ctrl)) && (yF - LF[0]) ** 2 + (EF - LF[1]) ** 2 + (VF - LF[2]) ** 2 <= 2304
          })),
          VF = function(FF, LF) {
            const yF = OC.g.qr,
              EF = new Map;
            for (const UF of LF) {
              const LF = By(UF.box, 0),
                ZF = By(UF.box, cy(UF.box) - 1),
                pF = [Math.min(LF[0], ZF[0]), Math.min(LF[1], ZF[1]), Math.min(LF[2], ZF[2])].map((FF => Math.floor(FF / yF))),
                uF = [Math.max(LF[0], ZF[0]), Math.max(LF[1], ZF[1]), Math.max(LF[2], ZF[2])].map((FF => Math.floor(FF / yF)));
              for (let yF = pF[0]; yF <= uF[0]; yF++)
                for (let LF = pF[1]; LF <= uF[1]; LF++)
                  for (let UF = pF[2]; UF <= uF[2]; UF++) {
                    var VF;
                    EF.set(`${yF},${LF},${UF}`, null !== (VF = FF.getChunkVersion(yF, LF, UF)) && void 0 !== VF ? VF : -1)
                  }
            }
            return EF
          }(FF, EF);
        this.plans.getVersion() === this.storeVersion && (function(FF, LF) {
          if (FF.size !== LF.size) return !1;
          for (const [yF, EF] of FF)
            if (LF.get(yF) !== EF) return !1;
          return !0
        }(VF, this.chunkVersions) || yF - this.lastRescanMs < 600) || (this.lastRescanMs = yF, this.storeVersion = this.plans.getVersion(), this.chunkVersions = VF, this.redraw(FF, EF))
      }
      dispose(FF) {
        this.unwatch(), AJ = null, this.clearMeshes(FF), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(FF, LF) {
        var yF;
        (null === FF || void 0 === FF ? void 0 : FF.join()) === (null === (yF = this.goal) || void 0 === yF ? void 0 : yF.join()) && LF === this.startsBattery || (this.goal = FF, this.startsBattery = LF, this.storeVersion = -1)
      }
      redraw(FF, LF) {
        const yF = LF => rJ(FF, LF),
          EF = new Map,
          VF = [],
          UF = this.plans.guideOn();
        for (const HF of LF) {
          const FF = UF && xC(HF, this.plans.showsStarter(HF.box.ctrl), (FF => yF(By(HF.box, FF)))),
            LF = "reactor" === HF.kind ? this.plans.layoutOf(HF.box.ctrl) : null,
            ZF = UF && !HF.formed ? dC(HF, yF, this.goal) : -1;
          ZF >= 0 && VF.push([By(HF.box, ZF), yJ(HF.box, ZF)]);
          const pF = cy(HF.box);
          for (let VF = 0; VF < pF; VF++) {
            const pF = By(HF.box, VF),
              uF = yF(pF),
              NF = null === uF ? null : TC(HF, VF, uF, FF, UF, LF);
            if (null !== NF) {
              const FF = "wrong" !== NF && LJ(HF.box, VF, ZF),
                LF = FF ? `${NF}Dim` : NF;
              let yF = EF.get(LF);
              yF || (yF = {
                draw: {
                  ghost: NF,
                  dim: FF
                },
                list: []
              }, EF.set(LF, yF)), yF.list.push(pF)
            }
          }
        }
        if (UF && this.startsBattery && this.goal) {
          const [FF, LF, VF] = this.goal, UF = [];
          for (const [EF, ZF, pF] of pJ) {
            const uF = [FF + EF, LF + ZF, VF + pF];
            "Air" === yF(uF) && UF.push(uF)
          }
          if (UF.length > 0) {
            var ZF;
            const FF = null !== (ZF = EF.get("cell")) && void 0 !== ZF ? ZF : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            FF.list.push(...UF), EF.set("cell", FF)
          }
        }
        const pF = [...EF.keys()].sort(),
          uF = [...pF.map((FF => `${FF}:${EF.get(FF).list.join(";")}`)), `cue:${VF.join(";")}`].join("|");
        if (uF !== this.shownKey) {
          this.shownKey = uF, this.clearMeshes(FF);
          for (const LF of pF) {
            const {
              draw: yF,
              list: VF
            } = EF.get(LF);
            this.meshes.push(this.build(FF, yF, VF))
          }
          for (const [LF, yF] of VF) this.cues.push((0, jC.m)(FF, NJ(LF, yF), uJ))
        }
      }
      build(FF, LF, yF) {
        let {
          ghost: EF,
          dim: VF
        } = LF;
        const {
          size: UF,
          colour: ZF,
          alpha: pF
        } = UJ[EF], uF = yF[0], HF = [], NF = [];
        for (const [rF, AF, CF] of yF)(0, jC.j)(HF, NF, [rF - uF[0] + .5, AF - uF[1] + .5, CF - uF[2] + .5], [UF, UF, UF]);
        return FF.createGameMesh({
          positions: HF,
          indices: NF
        }, {
          rgb: ZF,
          alpha: pF * (VF ? .3 : 1)
        }, uF)
      }
      clearMeshes(FF) {
        for (const LF of [...this.meshes, ...this.cues]) FF.disposeGameMesh(LF);
        this.meshes = [], this.cues = []
      }
    }
    const bJ = [.56, .83, 1],
      vJ = [1, .3, .25];
    class QJ {
      constructor(FF) {
        this.plans = FF, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, LF, yF) {
        var EF;
        const VF = performance.now();
        if (VF - this.lastCheckMs < 150) return;
        this.lastCheckMs = VF;
        const UF = LF => rJ(FF, LF),
          ZF = null === (EF = FF.LO(LF)) || void 0 === EF ? void 0 : EF.name,
          pF = ZF && "Reactor Frame" === My(ZF) ? FF.getTargetedBlock() : null,
          uF = pF ? [pF.PD[0], pF.PD[1], pF.PD[2]] : null,
          HF = null !== uF && "Air" === UF(uF) && uF.every(((FF, LF) => Math.abs(FF + .5 - yF[LF]) <= 8)) ? VJ(uF, yF, UF, (FF => this.inPlan(FF))) : null,
          NF = HF ? `${HF.box.ctrl.join()}|${HF.box.rot}|${HF.fits}` : "";
        NF !== this.shownKey && this.show(FF, NF, HF)
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      inPlan(FF) {
        return this.plans.all().some((LF => oy(LF.box, FF) >= 0))
      }
      show(FF, LF, yF) {
        if (this.clear(FF), this.shownKey = LF, !yF) return;
        const {
          box: EF,
          fits: VF
        } = yF, UF = VF ? bJ : vJ, {
          lo: ZF,
          hi: pF
        } = ru(EF);
        this.meshes.push((0, jC.m)(FF, (0, jC.r)(ZF, pF, .05), {
          rgb: UF,
          alpha: 1
        }));
        const uF = [],
          HF = By(EF, 0)[1];
        for (let NF = 0; NF < EF.w * EF.d; NF++) {
          const [FF, , LF] = By(EF, NF);
          uF.push([
            [FF + .5, HF + .02 + .01, LF + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, jC.m)(FF, uF, {
          rgb: UF,
          alpha: .25
        }))
      }
      clear(FF) {
        for (const LF of this.meshes) FF.disposeGameMesh(LF);
        this.meshes = []
      }
    }
    const MJ = "buildAFactory2Game:";

    function wJ(FF, LF, yF) {
      const EF = FF => {
          const [yF, EF, VF] = FF.box.ctrl;
          return yF === LF[0] && EF === LF[1] && VF === LF[2]
        },
        VF = FF.find((FF => EF(FF) || oy(FF.box, LF) >= 0));
      if (!VF) return null;
      const UF = function(FF, LF, yF) {
        const {
          w: EF,
          h: VF,
          d: UF
        } = FF.box, ZF = "reactor" === FF.kind ? `${MJ}rxTitle` : `${MJ}batTitle`;
        if (FF.formed) return {
          key: `${MJ}lookPlanFormed`,
          kindKey: ZF,
          w: EF,
          h: VF,
          d: UF,
          count: 0
        };
        let pF = 0,
          uF = 0;
        for (let NF = 0; NF < cy(FF.box); NF++) {
          const LF = yF(By(FF.box, NF)),
            EF = null === LF ? "ok" : jy(FF.kind, sy(FF.box, NF), LF);
          pF += "missing" === EF ? 1 : 0, uF += "wrong" === EF || "blocked" === EF ? 1 : 0
        }
        const HF = function(FF, LF, yF) {
          if (LF < 0 || null === yF) return;
          const EF = sy(FF.box, LF),
            VF = jy(FF.kind, EF, yF);
          return "blocked" === VF ? `${MJ}lookWhy_blocked` : "wrong" === VF ? "ctrl" === EF ? `${MJ}lookWhy_ctrl` : `${MJ}lookWhy_reactor_${EF}` : void 0
        }(FF, oy(FF.box, LF), yF([LF[0], LF[1], LF[2]]));
        if (pF > 0) return {
          key: `${MJ}lookPlanToBuild`,
          kindKey: ZF,
          w: EF,
          h: VF,
          d: UF,
          count: pF,
          why: HF
        };
        if (uF > 0) return {
          key: `${MJ}lookPlanTakeOut`,
          kindKey: ZF,
          w: EF,
          h: VF,
          d: UF,
          count: uF,
          why: HF
        };
        return {
          key: "reactor" === FF.kind ? `${MJ}lookPlanNoRods` : `${MJ}lookPlanDone`,
          kindKey: ZF,
          w: EF,
          h: VF,
          d: UF,
          count: 0
        }
      }(VF, LF, yF);
      return "reactor" === VF.kind && EF(VF) ? {
        ...UF,
        ctrl: !0
      } : UF
    }

    function aJ(FF, LF) {
      return FF === LF || null !== FF && null !== LF && FF.key === LF.key && FF.kindKey === LF.kindKey && FF.w === LF.w && FF.h === LF.h && FF.d === LF.d && FF.count === LF.count && FF.why === LF.why && FF.ctrl === LF.ctrl
    }

    function RJ() {
      return performance.now()
    }
    class qJ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RJ;
        this.now = FF, this.sentAt = void 0, this.sentAt = FF()
      }
      answered() {
        return this.age() > wV.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class gJ {
      constructor() {
        this.echoes = []
      }
      add(FF) {
        this.echoes = this.echoes.filter((FF => !FF.answered())), this.echoes.push(FF)
      }
      answered() {
        var FF, LF;
        return null === (FF = null === (LF = this.echoes.at(-1)) || void 0 === LF ? void 0 : LF.answered()) || void 0 === FF || FF
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((FF => FF.answered()))
      }
      age() {
        var FF, LF;
        return null !== (FF = null === (LF = this.echoes.at(-1)) || void 0 === LF ? void 0 : LF.age()) && void 0 !== FF ? FF : null
      }
      clear() {
        this.echoes = []
      }
    }
    class fJ {
      constructor(FF) {
        this.send = FF, this.value = null, this.sent = null, this.echoes = new gJ, this.down = !1, this.timer = null
      }
      shown(FF) {
        return null === this.value ? FF : this.down || this.value !== this.sent ? this.value : FF === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), FF) : this.value
      }
      pendingFor(FF) {
        return null !== this.value && this.value === this.sent && FF !== this.value ? this.echoes.age() : null
      }
      assume(FF, LF) {
        this.disarm(), this.down = !1, this.value = FF, this.sent = FF, this.echoes.clear(), this.echoes.add(LF)
      }
      press() {
        this.down = !0
      }
      drag(FF) {
        this.value = FF, this.arm(this.down ? 1e3 : 400)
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
      arm(FF) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), FF)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class tJ {
      constructor() {
        this.pending = new Map
      }
      set(FF, LF, yF) {
        var EF;
        const VF = null !== (EF = this.pending.get(FF)) && void 0 !== EF ? EF : {
          on: LF,
          echoes: new gJ
        };
        VF.on = LF, VF.echoes.add(yF), this.pending.set(FF, VF)
      }
      shown(FF) {
        let LF = FF;
        for (const [yF, {
            on: EF,
            echoes: VF
          }] of this.pending) 0 !== (FF & yF) === EF && VF.agreeCounts() || VF.answered() ? this.pending.delete(yF) : LF = EF ? LF | yF : LF & ~yF;
        return LF
      }
      pendingMask() {
        let FF = 0;
        for (const LF of this.pending.keys()) FF |= LF;
        return FF
      }
      pendingFor(FF) {
        let LF = null;
        for (const [EF, {
            on: VF,
            echoes: UF
          }] of this.pending) {
          if (void 0 !== FF && 0 !== (FF & EF) === VF) continue;
          const ZF = UF.age();
          var yF;
          if (null !== ZF) LF = Math.max(null !== (yF = LF) && void 0 !== yF ? yF : 0, ZF)
        }
        return LF
      }
      clear() {
        this.pending.clear()
      }
    }
    class XJ {
      constructor() {
        this.dims = null, this.echoes = new gJ, this.unmet = null
      }
      shown(FF) {
        var LF;
        return this.dims && (kJ(this.dims, FF) && this.echoes.agreeCounts() || this.echoes.answered()) && (kJ(this.dims, FF) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (LF = this.dims) && void 0 !== LF ? LF : FF
      }
      takeUnmet() {
        const FF = this.unmet;
        return this.unmet = null, FF
      }
      set(FF, LF) {
        this.dims = FF, this.echoes.add(LF)
      }
      pendingFor(FF) {
        return null === this.dims || FF && kJ(this.dims, FF) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function kJ(FF, LF) {
      return FF[0] === LF[0] && FF[1] === LF[1] && FF[2] === LF[2]
    }
    class PJ {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RJ;
        this.now = FF, this.taps = new Map
      }
      tap(FF, LF, yF) {
        return !this.busy(FF) && (this.taps.set(FF, {
          at: this.now(),
          done: LF
        }), yF(), !0)
      }
      settle(FF) {
        for (const [LF, yF] of [...this.taps]) yF.done(FF) && this.taps.delete(LF)
      }
      busy(FF) {
        const LF = this.taps.get(FF);
        return !!LF && (!(this.now() - LF.at >= wV.c) || (this.taps.delete(FF), !1))
      }
      busyIds() {
        const FF = new Set;
        for (const LF of [...this.taps.keys()]) this.busy(LF) && FF.add(LF);
        return FF
      }
      clear() {
        this.taps.clear()
      }
    }

    function nJ() {
      return performance.now()
    }

    function IJ(FF) {
      const LF = FF.baf2RxNeed.map((FF => {
        let [LF, yF] = FF;
        return [LF, yF]
      }));
      return JSON.stringify([FF.baf2RxFormed, LF, FF.baf2RxBad, FF.baf2RxCells])
    }

    function DJ(FF, LF) {
      const yF = 0 !== (LF & IF),
        EF = 0 !== (FF.baf2RxFlags & IF);
      return !yF || EF || "running" !== FF.baf2RxState && "idle" !== FF.baf2RxState ? !yF && EF && "scram" === FF.baf2RxState && FF.baf2RxFuel > 0 ? "idle" : FF.baf2RxState : "scram"
    }

    function WJ(FF) {
      return JSON.stringify([FF.baf2BatFormed, FF.baf2BatNeed, FF.baf2BatBad])
    }

    function KJ(FF) {
      return FF.join(",")
    }
    class cJ {
      constructor() {
        this.listeners = new Set
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class mJ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(FF, LF) {
        this.lastAt = FF, this.lastUntil = FF + LF
      }
      answered(FF) {
        return this.lastAt >= FF || FF < this.lastUntil
      }
    }
    class hJ {
      constructor(FF, LF) {
        this.send = FF, this.now = LF, this.hold = new XJ, this.picked = null, this.notTaken = null
      }
      shown(FF) {
        const LF = this.hold.shown(FF);
        if (this.hold.takeUnmet() && this.picked) {
          var yF;
          const {
            plans: LF,
            ctrl: EF,
            at: VF
          } = this.picked;
          this.picked = null, LF.unpredict(EF), null === (yF = this.notTaken) || void 0 === yF || yF.call(this, FF, VF)
        }
        return LF
      }
      pendingFor(FF) {
        return this.hold.pendingFor(FF)
      }
      EJ(FF, LF, yF) {
        FF.predictSize(LF, yF), this.picked = {
          plans: FF,
          ctrl: LF,
          at: this.now()
        }, this.send(nF(LF, "plan", ...yF)), this.hold.set(yF, new qJ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class zJ {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nJ;
        this.plans = FF, this.readInterior = LF, this.sendRequest = yF, this.now = EF, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new tJ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new cJ, this.redraw = null, this.size = new hJ(yF, EF), this.oneShots = new PJ(EF), this.throttle = new fJ((FF => this.sendEchoed("throttle", FF)))
      }
      set(FF) {
        !FF.baf2RxOpen && this.raw && KJ(this.raw.baf2RxAt) === KJ(FF.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(FF), this.Hr(FF)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.raw && (this.size.EJ(this.plans, this.raw.baf2RxAt, FF), this.Hr(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const FF = this.raw.baf2RxAt;
        this.plans.setStarter(FF, !this.plans.showsStarter(FF)), this.Hr(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Hr(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Hr(this.raw)
      }
      send(FF) {
        if (this.raw) {
          for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
          this.sendRequest(nF(this.raw.baf2RxAt, FF, ...yF))
        }
      }
      tap(FF, LF) {
        this.raw && this.oneShots.tap(FF, function(FF, LF) {
          if ("start" === FF) return FF => 0 === (FF.baf2RxFlags & IF);
          if ("odConfirm" === FF) return FF => 0 !== (FF.baf2RxFlags & DF);
          const yF = IJ(LF);
          return FF => IJ(FF) !== yF
        }(FF, this.raw), LF) && ("start" === FF && (this.startedAt = this.now()), this.Hr(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(IF, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(FF, LF) {
        if (!this.raw) return;
        const yF = FF === IF ? this.sendEchoed(LF ? "scram" : "start") : this.sendEchoed("od", LF ? 1 : 0);
        this.flags.set(FF, LF, yF), LF && FF === IF && this.throttle.assume(0, yF), this.Hr(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(FF) {
        this.throttle.drag(FF), this.raw && this.Hr(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Hr(this.raw)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(FF) {
        for (var LF = arguments.length, yF = new Array(LF > 1 ? LF - 1 : 0), EF = 1; EF < LF; EF++) yF[EF - 1] = arguments[EF];
        return this.sendRequest(nF(this.raw.baf2RxAt, FF, ...yF)), new qJ(this.now)
      }
      Hr(FF) {
        var LF;
        this.raw = FF;
        const yF = this.flags.shown(FF.baf2RxFlags),
          EF = {
            ...FF,
            baf2RxFlags: yF,
            baf2RxTarget: this.throttle.shown(FF.baf2RxTarget),
            baf2RxState: DJ(FF, yF)
          },
          VF = this.size.shown(EF.baf2RxDims),
          UF = this.throttle.pendingFor(),
          ZF = [this.throttle.pendingFor(FF.baf2RxTarget), this.flags.pendingFor(FF.baf2RxFlags), this.size.pendingFor(FF.baf2RxDims)].some((FF => null !== FF)),
          pF = this.oneShots.busyIds(),
          uF = EF.baf2RxAt;
        let HF, NF, rF = null,
          AF = [Math.max(0, VF[0] - 2), Math.max(0, VF[1] - 2), Math.max(0, VF[2] - 2)];
        if (EF.baf2RxFormed) {
          const [FF, LF, yF] = EF.baf2RxDims;
          AF = [Math.max(0, FF - 2), Math.max(0, LF - 2), Math.max(0, yF - 2)], HF = Array.from(EF.baf2RxCells, Number), NF = `${AF.join(",")}:${EF.baf2RxCells}`
        } else {
          var CF;
          const FF = null === (CF = this.plans.planAt(uF)) || void 0 === CF ? void 0 : CF.box,
            LF = FF ? Dy(FF, "reactor", ...VF) : ny(uF, 1, ...VF, Iy("reactor", VF[0])),
            yF = this.readInterior(LF);
          rF = Ip(AF, yF), HF = yF, NF = `${AF.join(",")}:${yF.join("")}`
        }(null === (LF = this.looksOf) || void 0 === LF ? void 0 : LF.key) !== NF && (this.looksOf = {
          key: NF,
          looks: hp(AF, HF)
        }), this.view = {
          status: EF,
          dims: VF,
          plan: rF,
          inner: AF,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(uF),
          odConfirmed: this.odConfirmed || 0 !== (EF.baf2RxFlags & zF),
          guide: this.plans.guideOn(),
          throttlePending: null !== UF,
          pendingFlags: this.flags.pendingMask(),
          busy: pF,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (ZF || pF.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Hr(this.raw)
        }), 250))
      }
    }
    class BJ {
      constructor(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nJ;
        this.plans = FF, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new cJ, this.redraw = null, this.size = new hJ(LF, yF), this.oneShots = new PJ(yF)
      }
      set(FF) {
        !FF.baf2BatOpen && this.view && KJ(this.view.status.baf2BatAt) === KJ(FF.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(FF), this.Hr(FF)
      }
      tap(FF, LF) {
        if (!this.view) return;
        const yF = WJ(this.view.status);
        this.oneShots.tap(FF, (FF => WJ(FF) !== yF), LF) && this.Hr(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(FF) {
        this.size.notTaken = FF
      }
      resize(FF) {
        this.view && (this.size.EJ(this.plans, this.view.status.baf2BatAt, FF), this.Hr(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Hr(this.view.status)
      }
      subscribe(FF) {
        return this.listeners.subscribe(FF)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Hr(FF) {
        const LF = this.size.shown(FF.baf2BatDims),
          yF = this.oneShots.busyIds();
        this.view = {
          status: FF,
          dims: LF,
          capacity: Fu(LF, FF.baf2BatDims) ? FF.baf2BatCapacity : op(...LF),
          guide: this.plans.guideOn(),
          busy: yF
        }, this.listeners.notify(), yF.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Hr(this.view.status)
        }), 250))
      }
    }
    const oJ = "buildAFactory2Game:";

    function sJ() {
      var FF;
      const LF = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!LF) return null;
      const yF = LF.querySelector(".ExitButton");
      return function(FF, LF) {
        const yF = LF ? LF.left - 8 : FF.right;
        return {
          left: FF.left,
          top: FF.top,
          width: Math.max(0, yF - FF.left),
          height: FF.height
        }
      }(LF.getBoundingClientRect(), null !== (FF = null === yF || void 0 === yF ? void 0 : yF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
    }
    const SJ = (0, EF.memo)((function(FF) {
      let {
        store: LF
      } = FF;
      const {
        t: yF
      } = (0, CV.H)(), [VF, UF] = (0, EF.useState)((() => LF.get())), [ZF, pF] = (0, EF.useState)((() => performance.now()));
      (0, EF.useEffect)((() => (UF(LF.get()), LF.subscribe((() => {
        UF(LF.get()), pF(performance.now())
      })))), [LF]);
      const {
        alarm: uF,
        boomAt: HF
      } = VF, NF = null !== uF && null !== uF.secs, [rF, AF] = (0, EF.useState)(null);
      (0, EF.useEffect)((() => {
        if (!NF) return;
        AF(sJ());
        const FF = setInterval((() => {
          pF(performance.now()), AF(sJ())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [NF]);
      const [CF, JF] = (0, EF.useState)(!1);
      return (0, EF.useEffect)((() => {
        if (HF === -1 / 0) return;
        JF(!0);
        const FF = setTimeout((() => {
          JF(!1)
        }), 1300);
        return () => {
          clearTimeout(FF)
        }
      }), [HF]), (0, HU.jsxs)(HU.Fragment, {
        children: [null !== uF && (0, HU.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: yF(uF.hot ? `${oJ}rxAlarmSiren` : `${oJ}rxAlarmDamaged`, {
            amount: String(uF.damage)
          })
        }), null !== uF && null !== uF.secs && (0, HU.jsx)("div", {
          className: rF ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== rF && void 0 !== rF ? rF : void 0,
          "aria-live": "assertive",
          children: yF(`${oJ}rxAlarmCountdown`, {
            amount: String((GF = uF.secs, eF = ZF - uF.receivedAt, Math.max(1, Math.ceil(GF - eF / 1e3))))
          })
        }), CF && (0, HU.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var GF, eF
    }));
    class lJ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      rA(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const yF = FF.baf2RxAlarmAt.join(",");
        let EF = this.snapshot.boomAt;
        if (FF.baf2RxAlarmBoom) this.byReactor.delete(yF), EF = LF;
        else if (FF.baf2RxAlarmDamage <= 0) this.byReactor.delete(yF);
        else {
          var VF;
          this.byReactor.set(yF, {
            damage: FF.baf2RxAlarmDamage,
            secs: null !== (VF = FF.baf2RxAlarmSecs) && void 0 !== VF ? VF : null,
            hot: !0 === FF.baf2RxAlarmHot,
            receivedAt: LF
          })
        }
        this.Hr(EF)
      }
      retain(FF) {
        let LF = !1;
        for (const yF of [...this.byReactor.keys()]) FF.has(yF) || (this.byReactor.delete(yF), LF = !0);
        LF && this.Hr(this.snapshot.boomAt)
      }
      has(FF) {
        return this.byReactor.has(FF)
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Hr(FF) {
        let LF = null;
        for (const yF of this.byReactor.values())(!LF || yF.damage > LF.damage) && (LF = yF);
        this.snapshot = {
          alarm: LF,
          boomAt: FF
        };
        for (const yF of this.listeners) yF()
      }
    }
    const OJ = {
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

    function jJ(FF) {
      return [FF[0], FF[1], FF[2]]
    }

    function YJ(FF) {
      return `${FF[0]},${FF[1]},${FF[2]}`
    }
    class xJ {
      constructor(FF) {
        if (this.plans = FF, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var FF;
            return {
              active: this.glows.flatMap((FF => {
                let {
                  record: LF
                } = FF;
                return LF ? [LF] : []
              })),
              log: [...null !== (FF = this.devLog) && void 0 !== FF ? FF : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var FF;
        return null !== (FF = this.devLog) && void 0 !== FF ? FF : []
      }
      check(FF, LF, yF) {
        const EF = new Set(LF.map((FF => YJ(FF.box.ctrl))));
        for (const ZF of function(FF, LF) {
            const yF = [],
              EF = new Map(FF);
            FF.clear();
            for (const VF of LF) {
              const LF = sC(VF.box.ctrl),
                UF = VF.formed ? VF.level : 0;
              FF.set(LF, UF), UF > 0 && 0 === EF.get(LF) && yF.push(VF)
            }
            return yF
          }(this.levels, this.plans.all())) EF.has(YJ(ZF.box.ctrl)) && this.show(FF, ZF, "on", yF);
        const VF = this.plans.lastFormed();
        if (null === VF || VF.receivedAt <= this.flashedAt) return null;
        this.flashedAt = VF.receivedAt;
        const UF = function(FF, LF) {
          var yF;
          const EF = sC(FF);
          return null !== (yF = LF.find((FF => sC(FF.box.ctrl) === EF))) && void 0 !== yF ? yF : null
        }(VF.ctrl, LF);
        return UF && this.show(FF, UF, "formed", yF), UF
      }
      fade(FF, LF) {
        0 !== this.glows.length && (this.glows = this.glows.filter((yF => {
          let {
            mesh: EF,
            glow: VF,
            startMs: UF,
            record: ZF
          } = yF;
          const pF = (LF - UF) / OJ[VF].ms;
          return pF >= 1 ? (FF.disposeGameMesh(EF), ZF && (ZF.endMs = LF), !1) : (FF.setGameMesh(EF, {
            visibility: "formed" === VF ? 1 - pF : Math.sin(Math.PI * pF)
          }), !0)
        })))
      }
      dispose(FF) {
        for (const {
            mesh: yF
          }
          of this.glows) FF.disposeGameMesh(yF);
        this.glows = [], this.levels.clear();
        const LF = "undefined" !== typeof window ? window : null;
        (null === LF || void 0 === LF ? void 0 : LF.baf2Glows) === this.devAccessor && delete LF.baf2Glows
      }
      show(FF, LF, yF, EF) {
        const {
          lo: VF,
          hi: UF
        } = ru(LF.box);
        let ZF = null;
        this.devLog && (ZF = {
          glow: yF,
          ctrl: jJ(LF.box.ctrl),
          lo: jJ(VF),
          hi: jJ(UF),
          startMs: EF,
          endMs: null
        }, this.devLog.push(ZF), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(FF, yF, (0, jC.r)(VF, UF, OJ[yF].thick)),
          glow: yF,
          startMs: EF,
          record: ZF
        })
      }
      build(FF, LF, yF) {
        const EF = (0, jC.m)(FF, yF, {
          rgb: OJ[LF].colour,
          alpha: 1
        });
        return FF.setGameMesh(EF, {
          visibility: 0
        }), EF
      }
    }
    const TJ = 1 / .6,
      iJ = {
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
        blendMode: Jp.c.Standard,
        soft: !0
      },
      dJ = {
        ...iJ,
        size: [.25, .4],
        count: 2
      };

    function FG(FF) {
      return {
        colours: [FF, FF],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Jp.c.Add,
        soft: !1
      }
    }
    const LG = FG([150, 225, 255]),
      yG = FG([185, 145, 255]),
      EG = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function VG(FF) {
      const LF = RL[FF];
      return null === LF.fuelSlot || jL(LF) ? EG.includes(FF) ? yG : LG : iJ
    }
    const UG = {
        kind: "smokePuff"
      },
      ZG = [.2, .025, .2];

    function pG(FF, LF) {
      const [
        [yF, EF, VF],
        [UF, ZF, pF]
      ] = FF.colours;
      return {
        texture: FF.soft ? UG : "square_particle",
        capacity: LF,
        minLifeTime: FF.life[0] / TJ,
        maxLifeTime: FF.life[1] / TJ,
        minEmitPower: FF.power[0] * TJ,
        maxEmitPower: FF.power[1] * TJ,
        minSize: FF.size[0],
        maxSize: FF.size[1],
        emitRate: 0,
        gravity: [0, FF.lift * TJ * TJ, 0],
        dir1: [-FF.spread, 1, -FF.spread],
        dir2: [FF.spread, 1, FF.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [yF, EF, VF, FF.alpha],
          maxColor: [UF, ZF, pF, FF.alpha]
        }, {
          timeFraction: 1,
          minColor: [yF, EF, VF, 0],
          maxColor: [UF, ZF, pF, 0]
        }],
        blendMode: FF.blendMode
      }
    }
    class uG {
      constructor(FF) {
        this.fixed = FF, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(FF, LF, yF) {
        var EF;
        if (yF === this.lastFrame) return !1;
        this.lastFrame = yF;
        const VF = this.at;
        VF[0] = LF[0] + .5, VF[1] = LF[1] + 1.025, VF[2] = LF[2] + .5;
        const UF = null !== (EF = this.fixed) && void 0 !== EF ? EF : pF() ? dJ : iJ;
        let ZF = this.particles.get(UF);
        return ZF || (ZF = FF.createParticles(function(FF) {
          return pG(FF, Math.ceil(12 * FF.count * FF.life[1]) + FF.count)
        }(UF), {
          pos: VF,
          half: ZG
        }), this.particles.set(UF, ZF)), ZF.moveTo(VF), ZF.emit(UF.count), !0
      }
      dispose() {
        for (const FF of this.particles.values()) FF.stop();
        this.particles.clear()
      }
    }
    class HG {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(FF) {
        this.indexed = !0;
        for (const LF of bL) {
          const yF = VG(LF);
          for (let EF = 1; EF <= 4; EF++) {
            const VF = FF.blockNameToBlockId(`${LF}|meta|rot${EF}|Running`, !0);
            if (null === VF) continue;
            let UF = this.pufferIndexByStyle.get(yF);
            void 0 === UF && (UF = this.pufferList.push(new uG(yF === iJ ? null : yF)) - 1, this.pufferIndexByStyle.set(yF, UF)), this.pufferIndexById[VF] = UF + 1
          }
        }
      }
      onAfterRender(FF, LF) {
        this.indexed || this.index(FF);
        const yF = performance.now(),
          EF = 0 === this.lastMs ? 0 : Math.min(yF - this.lastMs, 250) / 1e3;
        this.lastMs = yF, this.frame++, FF.particlesEnabled() ? (this.scan(FF, LF), this.puff(FF, EF)) : this.sources = []
      }
      dispose() {
        for (const FF of this.pufferList) FF.dispose();
        this.sources = [], this.found = []
      }
      scan(FF, LF) {
        0 === this.scanRow && (this.origin = [Math.floor(LF[0]) - 12, Math.floor(LF[1]) - 6, Math.floor(LF[2]) - 12]);
        const yF = Math.min(this.scanRow + 16, 325),
          [EF, VF, UF] = this.origin,
          ZF = this.hits;
        ZF.length = 0;
        for (let pF = this.scanRow; pF < yF; pF++) {
          const LF = EF + pF % 25,
            yF = VF + Math.floor(pF / 25);
          FF.scanBlocks(LF, yF, UF, LF + 1, yF + 1, UF + 25, this.pufferIndexById, ZF)
        }
        for (let pF = 0; pF < ZF.length; pF += 4) {
          const FF = ZF[pF + 3];
          this.found.push({
            pos: [ZF[pF], ZF[pF + 1], ZF[pF + 2]],
            Hp: FF,
            puffer: this.pufferList[this.pufferIndexById[FF] - 1]
          })
        }
        this.scanRow = yF, 325 === yF && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(FF, LF) {
        const yF = this.sources.length;
        if (0 !== yF) {
          this.budget = Math.min(this.budget + Math.min(yF / 1.2, 12) * LF, 2);
          for (let LF = 0; LF < yF && this.budget >= 1; LF++) {
            const LF = this.sources[this.cursor % yF];
            this.cursor = (this.cursor + 1) % yF, FF.getBlockId(LF.pos[0], LF.pos[1], LF.pos[2]) === LF.Hp && (LF.puffer.puff(FF, LF.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const NG = {
        ...FG([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      rG = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function AG(FF) {
      return 0 === FF.spots.length ? 0 : Math.min(1 * FF.level, 4)
    }

    function CG(FF) {
      return 0 === FF.glass.length ? 0 : Math.min(.75 * FF.level, 3)
    }

    function JG(FF) {
      return `${FF.ctrl.join(",")}:${FF.rot}:${FF.cu},${FF.cv}:${FF.w},${FF.h},${FF.d}`
    }

    function GG(FF, LF) {
      const yF = LF.w - 2,
        EF = LF.h - 2,
        VF = LF.d - 2,
        UF = [];
      for (let ZF = 0; ZF < yF * EF * VF; ZF++) {
        const pF = ZF % yF,
          uF = Math.floor(ZF / yF) % VF,
          HF = Math.floor(ZF / (yF * VF));
        if (pF > 0 && pF < yF - 1 && uF > 0 && uF < VF - 1 && HF > 0 && HF < EF - 1) continue;
        const NF = By(LF, ly(LF, ZF)),
          rF = rJ(FF, NF);
        if (null !== rF && "Fuel Rod" === My(rF))
          for (const LF of rG) {
            const yF = [NF[0] + LF[0], NF[1] + LF[1], NF[2] + LF[2]];
            bG(FF, yF) && UF.push(vG(yF, LF))
          }
      }
      return UF
    }

    function eG(FF, LF) {
      const {
        lo: yF,
        hi: EF
      } = ru(LF), VF = [];
      for (let UF = yF[0]; UF < EF[0]; UF++)
        for (let LF = yF[1]; LF < EF[1]; LF++) {
          const ZF = UF === yF[0] || UF === EF[0] - 1 || LF === yF[1] || LF === EF[1] - 1 ? 1 : Math.max(1, EF[2] - 1 - yF[2]);
          for (let pF = yF[2]; pF < EF[2]; pF += ZF) {
            const ZF = [UF, LF, pF];
            if (!bG(FF, ZF)) continue;
            const uF = UF === yF[0] ? rG[1] : UF === EF[0] - 1 ? rG[0] : pF === yF[2] ? rG[5] : pF === EF[2] - 1 ? rG[4] : LF === yF[1] ? rG[3] : rG[2];
            VF.push(vG(ZF, uF))
          }
        }
      return VF
    }

    function bG(FF, LF) {
      const yF = rJ(FF, LF);
      return null !== yF && "Reactor Glass" === My(yF)
    }

    function vG(FF, LF) {
      return [
        [FF[0] + .5 + .55 * LF[0], FF[1] + .5 + .55 * LF[1], FF[2] + .5 + .55 * LF[2]],
        [0 === LF[0] ? .4 : .02, 0 === LF[1] ? .4 : .02, 0 === LF[2] ? .4 : .02]
      ]
    }
    class QG {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(FF, LF, yF, EF) {
        const VF = [],
          UF = new Set;
        for (const HF of LF) {
          var ZF, pF, uF;
          const {
            box: LF
          } = HF;
          if ("reactor" !== HF.kind || HF.level <= 0 || (LF.ctrl[0] - yF[0]) ** 2 + (LF.ctrl[1] - yF[1]) ** 2 + (LF.ctrl[2] - yF[2]) ** 2 > 576) continue;
          const NF = JG(LF);
          UF.add(NF);
          let rF = this.spots.get(NF);
          if ((!rF || EF - rF.at > 3e3) && (rF = {
              at: EF,
              spots: GG(FF, LF),
              glass: eG(FF, LF)
            }, this.spots.set(NF, rF)), 0 === rF.spots.length && 0 === rF.glass.length) continue;
          const AF = this.sparking.find((FF => FF.key === NF));
          VF.push({
            key: NF,
            level: HF.level,
            spots: rF.spots,
            glass: rF.glass,
            budget: null !== (ZF = null === AF || void 0 === AF ? void 0 : AF.budget) && void 0 !== ZF ? ZF : 0,
            cursor: null !== (pF = null === AF || void 0 === AF ? void 0 : AF.cursor) && void 0 !== pF ? pF : 0,
            glassBudget: null !== (uF = null === AF || void 0 === AF ? void 0 : AF.glassBudget) && void 0 !== uF ? uF : 0
          })
        }
        for (const HF of this.spots.keys()) UF.has(HF) || this.spots.delete(HF);
        this.sparking = VF
      }
      emit(FF, LF, yF) {
        var EF;
        if (0 === this.sparking.length || !FF.particlesEnabled() || yF === this.lastFrame) return;
        this.lastFrame = yF;
        let VF = 0,
          UF = 0;
        for (const JF of this.sparking) VF += AG(JF), UF += CG(JF);
        const ZF = VF > 8 ? 8 / VF : 1,
          pF = UF > 6 ? 6 / UF : 1;
        let uF, HF = null,
          NF = null;
        for (const JF of this.sparking) JF.budget = Math.min(JF.budget + AG(JF) * ZF * LF, 2), JF.budget >= 1 && (!HF || JF.budget > HF.budget) && (HF = JF), JF.glassBudget = Math.min(JF.glassBudget + CG(JF) * pF * LF, 2), JF.glassBudget >= 1 && (!NF || JF.glassBudget > NF.glassBudget) && (NF = JF);
        if (HF) HF.budget--, uF = HF.spots[HF.cursor++ % HF.spots.length];
        else {
          if (!NF) return;
          NF.glassBudget--, uF = NF.glass[Math.floor(Math.random() * NF.glass.length)]
        }
        const [rF, AF] = uF, CF = null !== (EF = this.emitter) && void 0 !== EF ? EF : this.create(FF, rF, AF);
        CF.moveTo(rF, AF), CF.emit(NG.count)
      }
      dispose() {
        var FF;
        null === (FF = this.emitter) || void 0 === FF || FF.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(FF, LF, yF) {
        const EF = Math.ceil(14 * NG.count * NG.life[1]) + NG.count;
        return this.emitter = FF.createParticles(pG(NG, EF), {
          pos: LF,
          half: yF
        }), this.emitter
      }
    }
    const MG = [2, 3.2],
      wG = 1 / 3,
      aG = 1 / .6,
      RG = {
        texture: UG,
        capacity: Math.ceil(18 * MG[1]) + 4,
        minLifeTime: MG[0] / aG,
        maxLifeTime: MG[1] / aG,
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
        blendMode: Jp.c.Standard
      };
    class qG {
      constructor(FF) {
        this.plans = FF, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new QG, this.frame = 0, this.outline = new xJ(FF)
      }
      onAfterRender(FF, LF, yF) {
        const EF = performance.now(),
          VF = 0 === this.lastMs ? 0 : Math.min(EF - this.lastMs, 250) / 1e3;
        if (this.lastMs = EF, this.outline.fade(FF, EF), this.puff(FF, VF, yF), this.sparks.emit(FF, VF, this.frame++), EF - this.lastCheckMs < 150) return;
        this.lastCheckMs = EF;
        const UF = this.plans.all().filter((FF => FF.formed && gG(FF.box.ctrl, yF) <= 4096));
        this.plumes = UF.filter((FF => "reactor" === FF.kind && FF.level > 0)).map((FF => ({
          box: FF.box,
          level: FF.level
        }))), this.updateHums(FF, LF, UF, yF), this.sparks.update(FF, UF, yF, EF), this.chimeFormed(FF, LF, UF, EF)
      }
      dispose(FF) {
        var LF;
        this.outline.dispose(FF), null === (LF = this.steam) || void 0 === LF || LF.dispose(), this.steam = null, this.sparks.dispose();
        for (const yF of this.hums.values()) yF.stop();
        this.hums.clear()
      }
      chimeFormed(FF, LF, yF, EF) {
        const VF = this.outline.check(FF, yF, EF);
        VF && FF.playSound(LF, "exp_levelup", .6, 1, {
          WF: [VF.box.ctrl[0] + .5, VF.box.ctrl[1], VF.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(FF, LF, yF) {
        const EF = this.plumes;
        if (0 === EF.length || !FF.particlesEnabled()) return void(this.plumeBudget = 0);
        const VF = EF.reduce(((FF, LF) => FF + 3 * LF.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + VF * LF, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let UF = this.plumeCursor % (VF / 3);
        this.plumeCursor++;
        let ZF = EF[0];
        for (const rF of EF) {
          if (UF < rF.level) {
            ZF = rF;
            break
          }
          UF -= rF.level
        }
        const {
          lo: pF,
          hi: uF
        } = ru(ZF.box);
        if (function(FF, LF, yF) {
            const EF = Math.max(FF[0] - yF[0], 0, yF[0] - LF[0]),
              VF = Math.max(FF[2] - yF[2], 0, yF[2] - LF[2]);
            return Math.hypot(EF, yF[1] - LF[1], VF)
          }(pF, uF, yF) < 6 && Math.random() > wG) return;
        const HF = [(pF[0] + uF[0]) / 2, uF[1] + .05, (pF[2] + uF[2]) / 2],
          NF = [(uF[0] - pF[0]) / 2 - .5, .05, (uF[2] - pF[2]) / 2 - .5];
        this.steam ??= FF.createParticles(RG, {
          pos: HF,
          half: NF
        }), this.steam.moveTo(HF, NF), this.steam.emit(1)
      }
      updateHums(FF, LF, yF, EF) {
        const VF = new Map;
        for (const ZF of yF) "reactor" === ZF.kind && ZF.level > 0 && gG(ZF.box.ctrl, EF) <= 576 && VF.set(`${UF=ZF.box.ctrl,`${UF[0]},${UF[1]},${UF[2]}`}:${ZF.level}`, ZF);
        var UF;
        for (const [ZF, pF] of this.hums) VF.has(ZF) || (pF.stop(), this.hums.delete(ZF));
        for (const [ZF, pF] of VF) {
          if (this.hums.has(ZF)) continue;
          const {
            lo: yF,
            hi: EF
          } = ru(pF.box), VF = [(yF[0] + EF[0]) / 2, yF[1], (yF[2] + EF[2]) / 2], UF = FF.playSound(LF, "rocketEngineLoop", .08 + .06 * pF.level, .55, {
            WF: VF,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          UF && this.hums.set(ZF, UF)
        }
      }
    }

    function gG(FF, LF) {
      return (FF[0] - LF[0]) ** 2 + (FF[1] - LF[1]) ** 2 + (FF[2] - LF[2]) ** 2
    }
    class fG {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      rA(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const EF = [FF.baf2BombAt[0], FF.baf2BombAt[1], FF.baf2BombAt[2]],
          VF = FF.baf2BombR;
        if (FF.baf2BombBoom) {
          const FF = Math.hypot(LF[0] - EF[0], LF[1] - EF[1], LF[2] - EF[2]);
          this.Hr({
            fuse: null,
            blast: {
              at: EF,
              r: VF,
              receivedAt: yF,
              distance: FF,
              flash: FF <= 3 * VF
            }
          })
        } else this.Hr({
          ...this.snapshot,
          fuse: FF.baf2BombMs > 0 ? {
            at: EF,
            r: VF,
            endsAt: yF + FF.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Hr(FF) {
        this.snapshot = FF;
        for (const LF of this.listeners) LF()
      }
    }
    const tG = (0, EF.memo)((function(FF) {
      var LF;
      let {
        store: yF
      } = FF;
      const {
        t: VF
      } = (0, CV.H)(), [UF, ZF] = (0, EF.useState)((() => yF.get())), [pF, uF] = (0, EF.useState)((() => performance.now()));
      (0, EF.useEffect)((() => (ZF(yF.get()), yF.subscribe((() => {
        ZF(yF.get()), uF(performance.now())
      })))), [yF]);
      const {
        fuse: HF,
        blast: NF
      } = UF;
      (0, EF.useEffect)((() => {
        if (!HF) return;
        const FF = setInterval((() => {
          uF(performance.now())
        }), 250);
        return () => {
          clearInterval(FF)
        }
      }), [HF]);
      const [rF, AF] = (0, EF.useState)(!1);
      (0, EF.useEffect)((() => {
        if (null === NF || void 0 === NF || !NF.flash) return;
        AF(!0);
        const FF = setTimeout((() => {
          AF(!1)
        }), 2500);
        return () => {
          clearTimeout(FF)
        }
      }), [NF]);
      const CF = HF ? function(FF, LF) {
        return FF.endsAt <= LF ? 0 : Math.ceil((FF.endsAt - LF) / 1e3)
      }(HF, pF) : 0;
      return (0, HU.jsxs)(HU.Fragment, {
        children: [CF > 0 && (0, HU.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: VF("buildAFactory2Game:bombCountdown", {
            amount: String(CF),
            radius: String(null !== (LF = null === HF || void 0 === HF ? void 0 : HF.r) && void 0 !== LF ? LF : 0)
          })
        }), rF && (0, HU.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function XG(FF) {
      const LF = Math.min(4, Math.max(1, FF / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * FF / 4)),
        capSpread: Math.min(5 * FF / 8, 24 * LF),
        capThick: 6 * LF,
        stemHalfWidth: 3 * LF,
        puffScale: LF
      }
    }
    class kG {
      constructor() {
        this.held = !1
      }
      hold(FF) {
        FF.getCameraFar() < 1e3 && (FF.setCameraFar(1e3), this.held = !0)
      }
      release(FF) {
        this.held && (this.held = !1, FF.setCameraFar(null))
      }
    }
    const PG = 1 / .6,
      nG = [.2, .1, .2],
      IG = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      DG = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Jp.c.Standard,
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
      WG = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Jp.c.Standard,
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
      KG = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Jp.c.Standard,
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
      cG = {
        texture: UG,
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
        blendMode: Jp.c.Add
      };
    class mG {
      constructor(FF) {
        this.store = FF, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new kG, this.timers = []
      }
      onAfterRender(FF, LF) {
        const yF = performance.now(),
          EF = 0 === this.lastMs ? 0 : Math.min(yF - this.lastMs, 250) / 1e3;
        this.lastMs = yF;
        const {
          fuse: VF,
          blast: UF
        } = this.store.get();
        null !== UF && UF !== this.shownBlast && (this.shownBlast = UF, this.startBlast(FF, LF, UF, yF));
        const ZF = FF.particlesEnabled();
        null !== VF && VF.endsAt > yF && ZF ? this.emitBeacon(FF, VF, EF, yF) : this.beaconBudget = 0, null !== this.cloud && (yF - this.cloud.startMs > 33e3 ? this.disposeCloud(FF) : (this.far.hold(FF), ZF && this.emitCloud(FF, EF, yF)))
      }
      dispose(FF) {
        var LF;
        null === (LF = this.beacon) || void 0 === LF || LF.dispose(), this.beacon = null, this.disposeCloud(FF);
        for (const yF of this.timers) clearTimeout(yF);
        this.timers.length = 0
      }
      emitBeacon(FF, LF, yF, EF) {
        const VF = LF.endsAt - EF < 5e3 ? 350 : 1e3,
          UF = .5 + .5 * Math.sin(2 * Math.PI * EF / VF);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * UF * yF, 4), this.beaconBudget < 1) return;
        const ZF = Math.floor(this.beaconBudget);
        this.beaconBudget -= ZF;
        const [pF, uF, HF] = LF.at, NF = [pF + .5, uF + 1.1, HF + .5];
        this.beacon ??= FF.createParticles(cG, {
          pos: NF,
          half: nG
        }), this.beacon.moveTo(NF), this.beacon.emit(ZF)
      }
      startBlast(FF, LF, yF, EF) {
        var VF;
        null === (VF = this.beacon) || void 0 === VF || VF.dispose(), this.beacon = null, this.disposeCloud(FF);
        const UF = (0, Ap.isMobile)() ? .5 : 1;
        this.streams = [DG, WG, KG].map((FF => {
          const LF = Math.round(FF.count * UF);
          return {
            spec: FF,
            particles: null,
            rate: LF / ((FF.toMs - FF.fromMs) / 1e3),
            budget: 0,
            left: LF
          }
        })), this.cloud = {
          blast: yF,
          startMs: EF
        };
        const ZF = Math.max(.25, 1 - yF.distance / (6 * yF.r)),
          pF = yF.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [yF, EF, VF] of IG) zG(FF, LF, yF, ZF * EF, VF)
        }), pF))
      }
      emitCloud(FF, LF, yF) {
        const {
          blast: EF,
          startMs: VF
        } = this.cloud, UF = yF - VF, [ZF, pF, uF] = EF.at, HF = XG(EF.r);
        for (const NF of this.streams) {
          const {
            spec: yF
          } = NF;
          if (NF.left <= 0 || UF < yF.fromMs) continue;
          NF.budget += NF.rate * LF;
          const VF = Math.min(Math.floor(NF.budget), NF.left);
          if (VF < 1) continue;
          NF.budget -= VF, NF.left -= VF;
          const rF = NF.particles ??= this.createStream(FF, yF, EF);
          if (yF === DG) {
            const FF = HF.stemHalfWidth;
            rF.moveTo([ZF, pF + 1, uF], [FF, 1, FF])
          } else if (yF === WG) {
            const FF = HF.capSpread * Math.min(1, (UF - yF.fromMs) / 3e3),
              LF = Math.sqrt(Math.random()),
              EF = 2 * Math.random() * Math.PI,
              VF = Math.cos(EF) * LF,
              NF = Math.sin(EF) * LF,
              AF = ZF + VF * FF,
              CF = uF + NF * FF,
              JF = HF.capThick,
              GF = pF + HF.capHeight + JF * (1 - LF * LF) * 2;
            rF.setDirections([.7 * VF, .05, .7 * NF], [VF, .2, NF]), rF.moveTo([AF, GF, CF], [JF, JF, JF])
          } else {
            this.ringAngle += 2.39996;
            const FF = Math.cos(this.ringAngle),
              LF = Math.sin(this.ringAngle);
            rF.setDirections([FF, .05, LF], [FF, .1, LF]), rF.moveTo([ZF + 2 * FF, pF + .5, uF + 2 * LF], [0, .5, 0])
          }
          rF.emit(VF)
        }
      }
      createStream(FF, LF, yF) {
        const {
          r: EF
        } = yF, VF = Math.max(LF.life[0], EF / 25), UF = LF === KG ? [.9 * VF, VF] : LF.life, ZF = XG(EF), pF = LF === KG ? 1 : ZF.puffScale, uF = {
          texture: UG,
          capacity: LF.count + 4,
          minLifeTime: UF[0] / PG,
          maxLifeTime: UF[1] / PG,
          minSize: LF.size[0] * pF,
          maxSize: LF.size[1] * pF,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, LF.gravity * PG * PG, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: LF.from[0],
            maxColor: LF.from[1]
          }, {
            timeFraction: .6,
            minColor: hG(LF.from[0], LF.to[0]),
            maxColor: hG(LF.from[1], LF.to[1])
          }, {
            timeFraction: 1,
            minColor: LF.to[0],
            maxColor: LF.to[1]
          }],
          blendMode: LF.blend
        };
        if (LF === DG) {
          const FF = ZF.capHeight / ((UF[0] + UF[1]) / 2);
          uF.minEmitPower = .9 * FF * PG, uF.maxEmitPower = 1.05 * FF * PG, uF.dir1 = [-.1, 1, -.1], uF.dir2 = [.1, 1, .1]
        } else LF === WG ? (uF.minEmitPower = 1.2, uF.maxEmitPower = 2, uF.dir1 = [-1, .05, -1], uF.dir2 = [1, .2, 1]) : (uF.minEmitPower = 39.583333333333336, uF.maxEmitPower = 41.66666666666667, uF.dir1 = [1, 0, 0], uF.dir2 = [1, 0, 0]);
        return FF.createParticles(uF, {
          pos: yF.at
        })
      }
      disposeCloud(FF) {
        for (const yF of this.streams) {
          var LF;
          null === (LF = yF.particles) || void 0 === LF || LF.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(FF)
      }
    }

    function hG(FF, LF) {
      return [(FF[0] + LF[0]) / 2, (FF[1] + LF[1]) / 2, (FF[2] + LF[2]) / 2, .75 * FF[3]]
    }

    function zG(FF, LF, yF, EF, VF) {
      try {
        FF.playSound(LF, yF, EF, VF)
      } catch (UF) {
        console.error(UF)
      }
    }
    const BG = {
        capacity: 720,
        perS: 100
      },
      oG = {
        capacity: 320,
        perS: 44
      };
    class sG {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(FF, LF) {
        this.zone = {
          centre: [...FF.centre],
          r: FF.r,
          band: FF.band ? [FF.band[0], FF.band[1]] : void 0
        }, this.endsAt = LF
      }
      stop() {
        this.zone = null
      }
      rA(FF, LF) {
        const {
          baf2FalloutMs: yF,
          baf2FalloutAt: EF,
          baf2FalloutR: VF,
          baf2FalloutY: UF
        } = FF;
        yF > 0 && EF && void 0 !== VF ? this.start({
          centre: EF,
          r: VF,
          band: UF
        }, LF + yF) : this.stop()
      }
      perS(FF, LF, yF) {
        const EF = this.zone;
        if (!EF) return 0;
        const VF = this.endsAt - FF;
        return VF <= 0 ? (this.zone = null, 0) : EF.band && (LF[1] < EF.band[0] || LF[1] > EF.band[1]) || Math.hypot(LF[0] - EF.centre[0], LF[2] - EF.centre[2]) > EF.r ? 0 : yF.perS * Math.min(1, VF / 5e3)
      }
    }
    const SG = [5, 7],
      lG = [24, 8, 24],
      OG = .5,
      jG = 1 / .6,
      YG = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class xG {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Ap.isMobile)();
        this.state = new sG, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(FF) {
          return FF ? oG : BG
        }(FF)
      }
      startFallout(FF, LF) {
        this.state.start(FF, LF)
      }
      stopFallout() {
        this.state.stop()
      }
      rA(FF) {
        this.state.rA(FF, performance.now())
      }
      onAfterRender(FF, LF) {
        var yF;
        const EF = performance.now(),
          VF = 0 === this.lastMs ? 0 : Math.min(EF - this.lastMs, 250) / 1e3;
        this.lastMs = EF;
        const UF = this.state.perS(EF, LF, this.tier);
        if (UF <= 0 || !FF.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + UF * VF, UF / 4);
        const ZF = Math.floor(this.budget);
        if (ZF < 1) return;
        this.budget -= ZF;
        const pF = this.at;
        pF[0] = LF[0], pF[1] = LF[1] + 12, pF[2] = LF[2];
        const uF = null !== (yF = this.systems) && void 0 !== yF ? yF : this.create(FF, pF),
          HF = this.amounts;
        HF[0] = 0, HF[1] = 0;
        for (let NF = 0; NF < ZF; NF++) HF[Math.random() < .3 ? 1 : 0]++;
        for (let NF = 0; NF < uF.length; NF++) HF[NF] > 0 && (uF[NF].moveTo(pF, lG), uF[NF].emit(HF[NF]))
      }
      dispose() {
        for (const LF of null !== (FF = this.systems) && void 0 !== FF ? FF : []) {
          var FF;
          LF.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(FF, LF) {
        return this.systems = YG.map((yF => {
          let {
            rgba: [EF, VF, UF, ZF],
            share: pF
          } = yF;
          const uF = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * pF),
            minLifeTime: SG[0] / jG,
            maxLifeTime: SG[1] / jG,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [OG, -1, OG],
            colorGradients: [{
              timeFraction: 0,
              minColor: [EF, VF, UF, 0]
            }, {
              timeFraction: .15,
              minColor: [EF, VF, UF, ZF]
            }, {
              timeFraction: .8,
              minColor: [EF, VF, UF, ZF]
            }, {
              timeFraction: 1,
              minColor: [EF, VF, UF, 0]
            }],
            blendMode: Jp.c.Standard
          };
          return FF.createParticles(uF, {
            pos: LF,
            half: lG
          })
        })), this.systems
      }
    }
    const TG = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function iG(FF) {
      const LF = /\|rot(\d)/.exec(FF);
      return TG[LF ? Number(LF[1]) : 1]
    }
    var dG = yF(693),
      Fe = yF(65492);
    const Le = new Set(dG.l);

    function ye(FF) {
      if (-2 !== FF.count) return null;
      const LF = TF(FF.item);
      return null !== LF && Le.has(LF) ? LF : null
    }

    function Ee(FF) {
      const {
        width: LF,
        height: yF
      } = (0, Fe.c)(FF).hitBoxDimensions;
      return .55 / Math.max(LF, yF)
    }

    function Ve(FF, LF, yF) {
      if (!yF) return !1;
      const EF = FF[0] + .5 - LF[0],
        VF = FF[1] + .5 - LF[1],
        UF = FF[2] + .5 - LF[2];
      return EF * EF + VF * VF + UF * UF <= 576
    }

    function Ue(FF, LF) {
      return Math.atan2(FF[0], FF[2]) + Math.PI + LF
    }

    function Ze(FF, LF) {
      const yF = 2 * Math.PI;
      return (FF + yF * LF / 1e4) % yF
    }
    class pe {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = FF, this.now = LF, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = FF.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(FF, LF) {
        if (0 === this.farms.size) return;
        const yF = this.now(),
          EF = Number.isNaN(this.frameMs) ? 0 : Math.min(yF - this.frameMs, 100);
        this.frameMs = yF, yF - this.checkedMs >= 1e3 && (this.checkedMs = yF, this.check(FF, LF));
        for (const VF of this.farms.values()) VF.shown && VF.running && null !== VF.model && EF > 0 && (VF.spin = Ze(VF.spin, EF), VF.model.setPose(VF.feet, Ue(VF.front, VF.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const FF of this.farms.values()) this.drop(FF);
        this.farms.clear()
      }
      sync() {
        const FF = new Set;
        for (const LF of this.labels.list()) {
          const yF = ye(LF);
          if (null === yF) continue;
          FF.add(LF.key);
          const EF = this.farms.get(LF.key);
          if ((null === EF || void 0 === EF ? void 0 : EF.mob) === yF) continue;
          EF && this.drop(EF);
          const [VF, UF, ZF] = LF.pos;
          this.farms.set(LF.key, {
            pos: LF.pos,
            feet: [VF + .5, UF + 1, ZF + .5],
            mob: yF,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [LF, yF] of this.farms) FF.has(LF) || (this.drop(yF), this.farms.delete(LF));
        this.checkedMs = -1 / 0
      }
      check(FF, LF) {
        for (const yF of this.farms.values()) {
          const [EF, VF, UF] = yF.pos, ZF = rJ(FF, yF.pos);
          null !== ZF && My(ZF) === sF && Ve(yF.pos, LF, "Air" === rJ(FF, [EF, VF + 1, UF])) ? (yF.running = ZF.endsWith("|Running"), yF.front = iG(ZF), null === yF.model && (yF.model = FF.createMobModel(yF.mob, Ee(yF.mob)), null === yF.model) || (yF.model.setPose(yF.feet, Ue(yF.front, yF.spin)), yF.shown || (yF.model.setVisible(!0), yF.shown = !0))) : (yF.shown && null !== yF.model && yF.model.setVisible(!1), yF.shown = !1)
        }
      }
      drop(FF) {
        var LF;
        null === (LF = FF.model) || void 0 === LF || LF.dispose(), FF.model = null, FF.shown = !1
      }
    }
    class ue {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(FF) {
        var LF;
        this.island = FF.baf2ColIsland, this.islandSite = (LF = FF.baf2ColSite) && 8 === LF.length ? {
          spawnXZ: [LF[0], LF[1]],
          coreXZ: [LF[2], LF[3]],
          minXZ: [LF[4], LF[5]],
          maxXZ: [LF[6], LF[7]]
        } : null, this.views = FF.baf2ColList.map((FF => ({
          entry: NL(FF)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(FF) {
        this.status = FF, this.emit()
      }
      onOpen(FF) {
        this.openHeld = FF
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
        return this.views.map((FF => FF.entry))
      }
      entryAtRoot(FF) {
        var LF;
        return null === (LF = this.views.find((LF => {
          let {
            entry: yF
          } = LF;
          return yF.focus[0] === FF[0] && yF.focus[1] === FF[1] + 1 && yF.focus[2] === FF[2]
        }))) || void 0 === LF ? void 0 : LF.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(FF, LF) {
        return eu(this.entries(), FF, LF)
      }
      lookSource() {
        return {
          handles: FF => yE(FF) >= 0 || EE(FF),
          line: (FF, LF) => this.lookLine(FF, LF),
          version: () => this.beamsVersion
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const FF of this.listeners) FF()
      }
    }
    const He = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((FF => FF / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((FF => [FF, FF + 1, FF + 2, FF, FF + 2, FF + 3]))
    };

    function Ne(FF, LF, yF, EF, VF, UF, ZF) {
      let pF = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const uF = Math.cos(pF),
        HF = Math.sin(pF),
        NF = FF.positions.length / 3,
        {
          positions: rF,
          indices: AF
        } = He;
      for (let CF = 0; CF < rF.length; CF += 3) {
        const pF = rF[CF] * VF,
          NF = rF[CF + 2] * ZF;
        FF.positions.push(LF + pF * uF + NF * HF, yF + rF[CF + 1] * UF, EF - pF * HF + NF * uF)
      }
      for (const CF of AF) FF.indices.push(NF + CF)
    }

    function re(FF) {
      let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return LF < 1 ? {
        rgb: FF,
        alpha: LF
      } : {
        rgb: FF,
        alpha: 1,
        opaque: !0
      }
    }
    class Ae {
      constructor(FF, LF) {
        this.style = FF, this.perSource = LF, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(FF) {
        this.sources = FF, 0 === FF.length && (this.budget = 0)
      }
      Kr(FF, LF, yF) {
        const EF = this.sources.length;
        if (0 !== EF) {
          var VF, UF;
          this.budget = Math.min(this.budget + (VF = EF, UF = this.perSource, Math.min(VF * UF, Pu) * LF), 2);
          for (let LF = 0; LF < EF && this.budget >= 1; LF++) {
            const LF = this.sources[this.cursor % EF];
            this.cursor = (this.cursor + 1) % EF;
            if (!(Math.max(Math.abs(LF.x - yF[0]), Math.abs(LF.y - yF[1]), Math.abs(LF.z - yF[2])) > 32)) return this.puff(FF, LF), void this.budget--
          }
        }
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.dispose(), this.particles = null, this.sources = []
      }
      puff(FF, LF) {
        let {
          x: yF,
          y: EF,
          z: VF,
          h: UF,
          faces: ZF
        } = LF;
        const pF = function(FF, LF, yF, EF, VF) {
            const [UF, ZF, pF] = VF[Math.floor(Math.random() * VF.length)], uF = .04, HF = (FF, LF, yF) => FF > 0 ? LF + yF + uF : FF < 0 ? LF - uF : LF + .1, NF = (FF, LF, yF) => FF > 0 ? LF + yF + uF : FF < 0 ? LF - uF : LF + yF - .1, rF = [HF(UF, FF, 1), HF(ZF, LF, EF), HF(pF, yF, 1)], AF = [NF(UF, FF, 1), NF(ZF, LF, EF), NF(pF, yF, 1)];
            return {
              pos: [(rF[0] + AF[0]) / 2, (rF[1] + AF[1]) / 2, (rF[2] + AF[2]) / 2],
              half: [(AF[0] - rF[0]) / 2, (AF[1] - rF[1]) / 2, (AF[2] - rF[2]) / 2],
              out: [UF, ZF, pF]
            }
          }(yF, EF, VF, UF, ZF),
          {
            style: uF
          } = this,
          HF = this.particles ??= FF.createParticles(pG(uF, Math.ceil(uF.count * Pu * uF.life[1]) + 4), pF);
        HF.moveTo(pF.pos, pF.half);
        const [NF, rF, AF] = pF.out, CF = uF.spread;
        HF.setDirections([NF - CF, .6 + rF, AF - CF], [NF + CF, 1 + rF, AF + CF]), HF.emit(uF.count)
      }
    }
    const Ce = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class Je {
      constructor() {
        this.green = new Ae(Iu.green, Xu), this.pink = new Ae(Iu.pink, ku), this.colliders = [], this.lastMs = 0
      }
      setSources(FF) {
        this.colliders = FF;
        const LF = [],
          yF = [];
        for (const EF of FF) {
          const [FF, VF, UF] = EF.focus;
          LF.push({
            x: FF,
            y: VF - 1,
            z: UF,
            h: 2,
            faces: Ce
          });
          for (let LF = 0; LF < 4; LF++) {
            if (!EF.live[LF]) continue;
            const [FF, VF, UF] = ZE(EF.focus, LF, xy.LASER_D), [ZF, , pF] = UE[LF], uF = Ce.filter((FF => FF[0] !== ZF || FF[2] !== pF || 0 !== FF[1]));
            yF.push({
              x: FF,
              y: VF,
              z: UF,
              h: 1,
              faces: uF
            })
          }
        }
        this.green.setSources(LF), this.pink.setSources(yF)
      }
      onAfterRender(FF) {
        const LF = performance.now(),
          yF = 0 === this.lastMs ? 0 : Math.min(LF - this.lastMs, 250) / 1e3;
        if (this.lastMs = LF, 0 === this.colliders.length || !FF.particlesEnabled()) return;
        const EF = FF.getCameraPosition();
        this.green.Kr(FF, yF, EF), this.pink.Kr(FF, yF, EF)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Ge = 1.04,
      ee = re([1, 120 / 255, 220 / 255]),
      be = re([1, .25, .25], .35);
    class ve {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new Je
      }
      onAfterRender(FF) {
        this.store.version() !== this.builtVersion && this.rebuild(FF);
        const LF = performance.now();
        for (const yF of this.beams) {
          const EF = 1 + .35 * Math.sin(LF / 700 * Math.PI * 2 + yF.phase);
          FF.setGameMesh(yF.mesh, {
            scale: [yF.alongX ? 1 : EF, EF, yF.alongX ? EF : 1]
          })
        }
        this.glow.onAfterRender(FF)
      }
      dispose(FF) {
        this.clear(FF), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(FF) {
        this.clear(FF), this.builtVersion = this.store.version();
        const LF = [];
        for (const {
            entry: yF
          }
          of this.store.colliders()) yF.on && yF.live.some(Boolean) && (this.addBeams(FF, yF), LF.push(yF)), yF.blockers.length > 0 && this.addMarkers(FF, yF);
        this.glow.setSources(LF)
      }
      addBeams(FF, LF) {
        const [yF, EF, VF] = LF.focus, UF = tu - .25, ZF = (.25 + tu) / 2;
        for (let pF = 0; pF < 4; pF++) {
          if (!LF.live[pF]) continue;
          const [uF, , HF] = UE[pF], NF = 0 !== uF, rF = {
            positions: [],
            indices: []
          };
          Ne(rF, 0, 0, 0, NF ? UF : .2, .2, NF ? .2 : UF);
          const AF = [yF + .5 + uF * ZF, EF + .5, VF + .5 + HF * ZF],
            CF = FF.createGameMesh(rF, ee, AF);
          this.meshes.push(CF), this.beams.push({
            mesh: CF,
            alongX: NF,
            phase: pF * Math.PI / 2
          })
        }
      }
      addMarkers(FF, LF) {
        const yF = LF.blockers[0],
          EF = {
            positions: [],
            indices: []
          };
        for (const [VF, UF, ZF] of LF.blockers) Ne(EF, VF - yF[0] + .5, UF - yF[1] + .5, ZF - yF[2] + .5, Ge, Ge, Ge);
        this.meshes.push(FF.createGameMesh(EF, be, yF))
      }
      clear(FF) {
        for (const LF of this.meshes) FF.disposeGameMesh(LF);
        this.meshes = [], this.beams = []
      }
    }
    const Qe = [.56, .83, 1],
      Me = [1, .73, .08],
      we = [1, .25, .25],
      ae = [.85, .85, .85],
      Re = [.3, .45, .6];

    function qe(FF, LF, yF, EF) {
      let VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        UF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const ZF = VF / 2,
        pF = VF + UF;
      for (const uF of [-ZF, ZF])
        for (const VF of [-ZF, ZF]) Ne(FF, LF, yF + uF, EF + VF, pF, UF, UF), Ne(FF, LF + uF, yF, EF + VF, UF, pF, UF), Ne(FF, LF + uF, yF + VF, EF, UF, UF, pF)
    }

    function ge(FF) {
      return LF => FF.isBlockInLoadedChunk(LF[0], LF[1], LF[2]) && 0 === FF.getBlockId(LF[0], LF[1], LF[2])
    }

    function fe(FF) {
      return FF.map((FF => {
        let {
          free: LF,
          blocked: yF,
          gaps: EF,
          supports: VF
        } = FF;
        return `${LF.join(";")}|${yF.join(";")}|${EF.join(";")}|${VF.join(";")}`
      })).join("/")
    }

    function te(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        VF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const UF = LF[0],
        ZF = {
          positions: [],
          indices: []
        };
      for (const [pF, uF, HF] of LF) qe(ZF, pF - UF[0] + .5, uF - UF[1] + .5, HF - UF[2] + .5, EF, VF);
      return FF.createGameMesh(ZF, yF, UF)
    }
    class Xe {
      constructor(FF) {
        this.store = FF, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(FF, LF, yF) {
        var EF;
        const VF = null === (EF = FF.LO(LF)) || void 0 === EF ? void 0 : EF.name;
        if (VF !== iy && VF !== Ty) return void("" !== this.shownKey && this.show(FF, "", []));
        const UF = performance.now();
        if (UF - this.lastCheckMs >= 200 && (this.lastCheckMs = UF, VF === iy ? this.check(FF, yF) : this.preview(FF, yF)), this.pulses.length > 0) {
          const LF = 1 + .12 * Math.sin(UF / 1e3 * 1.25 * Math.PI * 2),
            yF = [LF, LF, LF];
          for (const EF of this.pulses) FF.setGameMesh(EF, {
            scale: yF
          })
        }
      }
      dispose(FF) {
        this.clear(FF), this.shownKey = ""
      }
      check(FF, LF) {
        const yF = ge(FF),
          EF = [];
        for (const {
            entry: UF
          }
          of this.store.colliders()) {
          UF.focus.every(((FF, yF) => Math.abs(FF + .5 - LF[yF]) <= xy.GHOST_REACH)) && EF.push(fu(UF, yF))
        }
        const VF = fe(EF);
        VF !== this.shownKey && this.show(FF, VF, EF)
      }
      preview(FF, LF) {
        const yF = FF.getTargetedBlock(),
          EF = yF ? [yF.PD[0], yF.PD[1], yF.PD[2]] : null,
          VF = null !== EF && EF.every(((FF, yF) => Math.abs(FF + .5 - LF[yF]) <= 8)),
          UF = this.store.site(),
          ZF = VF && UF ? function(FF, LF, yF) {
            const EF = VE(FF);
            if (!EF.every(LF)) return null;
            const VF = HE(FF, yF);
            return {
              column: EF,
              spots: fu({
                focus: EF[1],
                lasers: [!1, !1, !1, !1],
                open: VF,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, LF),
              fits: VF.filter(Boolean).length >= xy.MIN_SPOTS
            }
          }(EF, ge(FF), UF) : null,
          pF = ZF ? [ZF.spots] : [],
          uF = ZF ? `preview ${EF.join(",")}|${ZF.fits}|${fe(pF)}` : "";
        var HF, NF;
        uF !== this.shownKey && this.show(FF, uF, pF, null !== (HF = null === ZF || void 0 === ZF ? void 0 : ZF.column) && void 0 !== HF ? HF : [], null === (NF = null === ZF || void 0 === ZF ? void 0 : ZF.fits) || void 0 === NF || NF)
      }
      show(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          VF = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(FF), this.shownKey = LF, EF.length > 0 && this.meshes.push(te(FF, EF, re(VF ? ae : we)));
        for (const {
            free: UF,
            blocked: ZF,
            gaps: pF,
            supports: uF
          }
          of yF) {
          for (const [LF, yF, EF] of UF) {
            const VF = {
              positions: [],
              indices: []
            };
            qe(VF, 0, 0, 0);
            const UF = FF.createGameMesh(VF, re(Qe), [LF + .5, yF + .5, EF + .5]);
            this.meshes.push(UF), this.pulses.push(UF)
          }
          ZF.length > 0 && this.meshes.push(te(FF, ZF, re(Me))), pF.length > 0 && this.meshes.push(te(FF, pF, re(we), 1.06, .07)), uF.length > 0 && this.meshes.push(te(FF, uF, re(Re)))
        }
      }
      clear(FF) {
        for (const LF of this.meshes) FF.disposeGameMesh(LF);
        this.meshes = [], this.pulses = []
      }
    }
    class ke {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(FF) {
        if (!FF.baf2TermOpen) return !1;
        FF.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [LF, yF] of FF.baf2TermItems) yF > 0 ? this.stored.set(LF, yF) : this.stored.delete(LF);
        if (FF.baf2TermHeld && (this.held = new Map(FF.baf2TermHeld)), this.pending = this.pending.filter((LF => LF.seq > FF.baf2TermAcked)), this.silos = FF.baf2TermSilos, this.readOnly = FF.baf2TermReadOnly, this.pocket = !0 === FF.baf2TermPocket, FF.baf2TermReset) this.resort();
        else {
          const FF = new Set(this.order);
          for (const LF of this.stored.keys()) FF.has(LF) || this.order.push(LF)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((FF, LF) => this.amount(LF) - this.amount(FF) || FF.localeCompare(LF))), this.changed()
      }
      take(FF, LF) {
        const yF = pL(FF, this.amount(LF));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: LF,
          amount: yF,
          put: !1
        }), this.recents = [LF, ...this.recents.filter((FF => FF !== LF))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: FF,
          baf2TerminalItem: LF
        }
      }
      put(FF, LF) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: LF,
          amount: pL(FF, this.heldAmount(LF)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: FF,
          baf2TerminalItem: LF
        }
      }
      putAll() {
        this.seq++;
        for (const FF of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: FF,
          amount: this.heldAmount(FF),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(FF) {
        var LF;
        let yF = null !== (LF = this.stored.get(FF)) && void 0 !== LF ? LF : 0;
        for (const EF of this.pending) EF.item === FF && (yF += EF.put ? EF.amount : -EF.amount);
        return Math.max(0, yF)
      }
      heldAmount(FF) {
        var LF;
        let yF = null !== (LF = this.held.get(FF)) && void 0 !== LF ? LF : 0;
        for (const EF of this.pending) EF.put && EF.item === FF && (yF -= EF.amount);
        return Math.max(0, yF)
      }
      heldItems() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((LF => LF === FF || this.heldAmount(LF) > 0))
      }
      items() {
        return this.order.filter((FF => this.amount(FF) > 0))
      }
      recent() {
        return this.recents.filter((FF => this.amount(FF) > 0))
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
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      changed() {
        this.version++;
        for (const FF of this.listeners) FF()
      }
    }
    var Pe = yF(65499);
    const ne = {
      isBlock: FF => void 0 !== tF.f[FF],
      harvestType: FF => {
        var LF;
        return null === (LF = tF.f[FF]) || void 0 === LF ? void 0 : LF.harvestType
      },
      harvestLevel: FF => {
        var LF;
        return null === (LF = tF.f[FF]) || void 0 === LF ? void 0 : LF.harvestLevel
      },
      dropsNothing: FF => {
        var LF;
        return null === (null === (LF = tF.f[FF]) || void 0 === LF ? void 0 : LF.drops)
      },
      displayName: FF => {
        var LF;
        return null === (LF = kZ.g[FF]) || void 0 === LF ? void 0 : LF.displayName
      },
      description: FF => {
        var LF;
        return null === (LF = kZ.g[FF]) || void 0 === LF ? void 0 : LF.description
      },
      harvests: FF => {
        var LF;
        return null === (LF = kZ.g[FF]) || void 0 === LF ? void 0 : LF.harvests
      },
      level: FF => {
        var LF;
        return null === (LF = kZ.g[FF]) || void 0 === LF ? void 0 : LF.level
      }
    };

    function Ie(FF, LF, yF) {
      return function(FF, LF, yF, EF) {
        var VF, UF;
        const ZF = LF.split("|")[0],
          pF = FF.isBlock(LF) ? LF : FF.isBlock(ZF) ? ZF : null;
        if (null === pF || "rock" !== FF.harvestType(pF) || FF.dropsNothing(pF) && !gE.has(ZF)) return null;
        const uF = yF && "rock" === FF.harvests(yF) ? null !== (VF = FF.level(yF)) && void 0 !== VF ? VF : 0 : null,
          HF = null !== (UF = null !== EF && void 0 !== EF ? EF : FF.harvestLevel(pF)) && void 0 !== UF ? UF : 0;
        return (null !== uF ? HF <= uF : 0 === FF.harvestLevel(pF)) ? null : eE(FF, HF)
      }(ne, FF, LF, yF)
    }

    function De(FF, LF) {
      return function(FF, LF, yF) {
        if (LF === GE[0]) return [(0, oF.$c)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, oF.u.whiteUiText)];
        const EF = yF.split("|")[0],
          VF = FF.isBlock(EF) ? FF.displayName(EF) : void 0,
          UF = "string" === typeof VF ? VF : VF && "translationKey" in VF ? `$t(${VF.translationKey})` : EF;
        return [(0, oF.$c)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: UF
          }
        }, oF.u.whiteUiText), (0, oF.$c)({
          translationKey: `item:${(0,oF.od)(LF)}`
        }, oF.u.yellowUiText)]
      }(ne, FF, LF)
    }
    const We = "buildAFactory2Game:";
    const Ke = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ce(FF) {
      return FF.endsWith(" Ore")
    }
    const me = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      he = [],
      ze = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: me,
        plan: null,
        atomic: he
      },
      Be = "buildAFactory2Game:",
      oe = new Set(["Splitter", "Sorting Gate"]),
      se = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class Se {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = FF, this.planAt = LF, this.tierOf = yF, this.Hp = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = ze, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(FF, LF, yF) {
        var EF, VF, UF;
        let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const pF = null !== (EF = null === (VF = FF.LO(LF)) || void 0 === VF ? void 0 : VF.name) && void 0 !== EF ? EF : null,
          uF = FF.isPlayerCrouching(LF),
          HF = 0 === yF ? null : this.resolve(FF, yF),
          NF = null !== HF && null !== ZF && oe.has(HF.rootName) && function(FF, LF) {
            return se.some((yF => {
              let [EF, VF] = yF;
              const UF = FF.getBlockId(LF[0] + EF, LF[1], LF[2] + VF);
              return 0 !== UF && "Express Belt" === FF.getMetaInfo(UF).rootName
            }))
          }(FF, ZF),
          rF = this.updatePlan(0 === yF ? null : ZF),
          AF = this.tierOf(),
          CF = null === ZF ? null : (0, Pe.h)(yF),
          JF = null !== CF && null !== ZF && (0, Pe.i)(function(FF) {
            return (LF, yF, EF) => FF.getBlockId(LF, yF, EF)
          }(FF), ZF[0], ZF[1], ZF[2], CF),
          GF = this.readAfloat(FF, yF, ZF);
        if (yF === this.Hp && JF === this.missesMaker && GF === this.afloat && pF === this.held && uF === this.crouching && NF === this.express && AF === this.tier && !rF && (!this.targetsLive || !this.liveMoved(ZF))) return;
        this.Hp = yF, this.missesMaker = JF, this.afloat = GF, this.held = pF, this.crouching = uF, this.express = NF;
        const eF = NF && HF ? function(FF) {
          if (null === FF.info) return null;
          return FF.express ??= {
            ...FF.info,
            detail: `${Be}lookKeepsUpExpress`,
            detailItem: null
          }, FF.express
        }(HF) : null !== HF && JF && null !== CF ? this.besideMaker(HF, yF, CF) : null !== HF && GF ? this.hanging(HF) : null !== (UF = null === HF || void 0 === HF ? void 0 : HF.info) && void 0 !== UF ? UF : null;
        this.tier = AF;
        const bF = HF && eF ? function(FF, LF) {
          var yF, EF;
          const VF = tF.f[FF];
          if (!FF.endsWith(" Ore") || "rock" !== (null === VF || void 0 === VF ? void 0 : VF.harvestType) || 0 === VF.harvestLevel) return null;
          const UF = null !== (yF = VF.harvestLevel) && void 0 !== yF ? yF : 0,
            ZF = LF ? kZ.g[LF] : void 0;
          if ("rock" === (null === ZF || void 0 === ZF ? void 0 : ZF.harvests) && (null !== (EF = ZF.level) && void 0 !== EF ? EF : 0) >= UF) return null;
          const pF = (uF = UF, eE(ne, uF));
          var uF;
          if (null === pF) return null;
          const HF = (0, oV.e)(pF),
            NF = /^[AEIOU]/.test(pF) ? "An" : "";
          if ("rock" === (null === ZF || void 0 === ZF ? void 0 : ZF.harvests) && LF) return {
            key: `${Be}lookToolTooWeak${NF}`,
            held: (0, oV.e)(LF),
            needed: HF
          };
          return {
            key: pF === GE[0] ? `${Be}lookNeedAnyPickaxe` : `${Be}lookNeedPickaxe${NF}`,
            held: null,
            needed: HF
          }
        }(HF.rootName, pF) : null;
        this.targetsLive = !0 === (null === HF || void 0 === HF ? void 0 : HF.live) && null !== ZF;
        let vF = null;
        this.targetsLive && HF && ZF && this.live && (this.livePos[0] = ZF[0], this.livePos[1] = ZF[1], this.livePos[2] = ZF[2], this.liveVersion = this.live.version(), vF = this.live.line(HF.rootName, ZF));
        const QF = null === eF ? me : function(FF, LF, yF) {
            const EF = function(FF, LF, yF) {
              const EF = ay(FF);
              if (null === EF) return null;
              const VF = `${We}lookPortMode_${EF}`,
                UF = XE(LF);
              if (UF && yF) return {
                mode: null,
                detail: VF,
                next: `${We}lookWrenchPickUp`,
                nextState: null
              };
              const ZF = Ry(FF),
                pF = null === ZF ? null : ay(ZF);
              return null === pF ? {
                mode: null,
                detail: VF,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: VF,
                next: UF ? `${We}lookWrenchNext` : `${We}lookPortWrench`,
                nextState: `${We}lookPortState_${pF}`
              }
            }(FF, LF, yF);
            if (null !== EF) return EF;
            const VF = sE(FF, LF, yF);
            return null === VF.mode && null === VF.next ? me : VF
          }(FF.blockIdToBlockName(yF), pF, uF),
          MF = this.plan,
          wF = HF && eF ? this.rowsOf(HF.rootName, AF) : he,
          aF = this.snapshot;
        if (!(null === eF ? !aF.visible : aF.visible && eF === aF.info && (RF = bF, qF = aF.tool, RF === qF || null !== RF && null !== qF && RF.key === qF.key && RF.held === qF.held && RF.needed === qF.needed) && function(FF, LF) {
            return FF === LF || null !== FF && null !== LF && FF.key === LF.key && JSON.stringify([FF.params, FF.keys]) === JSON.stringify([LF.params, LF.keys])
          }(vF, aF.live) && function(FF, LF) {
            return FF.mode === LF.mode && FF.detail === LF.detail && FF.next === LF.next && FF.nextState === LF.nextState
          }(QF, aF.wrench) && aJ(MF, aF.plan) && wF === aF.atomic)) {
          var RF, qF;
          this.snapshot = null === eF ? {
            ...aF,
            visible: !1
          } : {
            info: eF,
            visible: !0,
            tool: bF,
            live: vF,
            wrench: QF,
            plan: MF,
            atomic: wF
          };
          for (const FF of this.listeners) FF()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = ze, this.Hp = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(FF, LF, yF) {
        if (null === yF || 0 === LF || !pF() || !ce(this.resolve(FF, LF).rootName)) return !1;
        const EF = `${yF[0]},${yF[1]},${yF[2]},${LF}`,
          VF = performance.now();
        return EF === this.afloatKey && VF - this.afloatAt < le ? this.afloat : (this.afloatKey = EF, this.afloatAt = VF, function(FF, LF) {
          for (const [yF, EF, VF] of Ke) {
            const UF = LF(FF[0] + yF, FF[1] + EF, FF[2] + VF);
            if (void 0 === UF || null !== UF && !ce(UF)) return !1
          }
          return !0
        }(yF, ((LF, yF, EF) => function(FF, LF, yF, EF) {
          if (!FF.isBlockInLoadedChunk(LF, yF, EF)) return;
          const VF = FF.getBlockId(LF, yF, EF);
          return 0 === VF ? null : FF.getMetaInfo(VF).rootName
        }(FF, LF, yF, EF))))
      }
      liveMoved(FF) {
        var LF;
        const {
          livePos: yF
        } = this;
        return null === FF || FF[0] !== yF[0] || FF[1] !== yF[1] || FF[2] !== yF[2] || (null === (LF = this.live) || void 0 === LF ? void 0 : LF.version()) !== this.liveVersion
      }
      updatePlan(FF) {
        const LF = null === FF ? "" : FF.join(","),
          yF = performance.now();
        if (LF === this.planPos && yF - this.planMs < 250) return !1;
        this.planPos = LF, this.planMs = yF;
        const EF = null === FF ? null : this.planAt([FF[0], FF[1], FF[2]]),
          VF = !aJ(EF, this.plan);
        return this.plan = EF, VF
      }
      besideMaker(FF, LF, yF) {
        let {
          info: EF
        } = FF;
        if (null === EF) return null;
        let VF = this.besideMakerById.get(LF);
        if (void 0 === VF) {
          const FF = "cryo" === yF ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          VF = {
            ...EF,
            detail: `${Be}${FF}`,
            detailItem: null
          }, this.besideMakerById.set(LF, VF)
        }
        return VF
      }
      hanging(FF) {
        let {
          info: LF,
          rootName: yF
        } = FF;
        if (null === LF) return null;
        let EF = this.afloatByRoot.get(yF);
        return void 0 === EF && (EF = {
          ...LF,
          detail: `${Be}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(yF, EF)), EF
      }
      rowsOf(FF, LF) {
        if (null === LF) return he;
        const yF = `${FF}|${LF}`;
        let EF = this.rowsByKey.get(yF);
        if (void 0 === EF) {
          const VF = function(FF, LF) {
            var yF;
            if (!(FF in RL)) return [];
            const EF = null !== (yF = qL[FF]) && void 0 !== yF ? yF : [],
              VF = new Map;
            for (const ZF of gU(FF, LF))
              if ((EF.includes(ZF) || qU(ZF.output) && aU(ZF.output) > EL(FF)) && aU(ZF.output) <= LF) {
                var UF;
                const FF = null !== (UF = VF.get(ZF.output)) && void 0 !== UF ? UF : [];
                FF.push(ZF.input), VF.set(ZF.output, FF)
              } return tU([...VF], (FF => {
              let [LF] = FF;
              return -aU(LF)
            })).map((FF => {
              let [LF, yF] = FF;
              return {
                output: LF,
                inputs: yF
              }
            }))
          }(FF, LF);
          EF = VF.length > 0 ? VF : he, this.rowsByKey.set(yF, EF)
        }
        return EF
      }
      resolve(FF, LF) {
        const {
          rootId: yF,
          rootName: EF
        } = FF.getMetaInfo(LF), VF = (0, Vy.k)(EF) ? LF : yF;
        let UF = this.byRootId.get(VF);
        const ZF = pF();
        if (void 0 === UF || UF.nuclear !== ZF) {
          var uF;
          const yF = function(FF) {
            return RE(ne, FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF)
          }(EF, FF.blockIdToBlockName(LF));
          UF = {
            info: yF,
            rootName: EF,
            live: null !== yF && !0 === (null === (uF = this.live) || void 0 === uF ? void 0 : uF.handles(EF)),
            nuclear: ZF
          }, this.byRootId.set(VF, UF)
        }
        return UF
      }
    }
    const le = 500;
    var Oe = yF(13025);
    const je = (0, EF.memo)((function(FF) {
        var LF, yF;
        let {
          store: VF
        } = FF;
        const {
          t: UF
        } = (0, CV.H)(), [ZF, pF] = (0, EF.useState)(null), {
          top: uF
        } = (0, Oe.O)(ZF), [HF, NF] = (0, EF.useState)((() => VF.get()));
        (0, EF.useEffect)((() => (NF(VF.get()), VF.subscribe((() => {
          NF(VF.get())
        })))), [VF]);
        const rF = null !== HF.info;
        (0, EF.useEffect)((() => {
          if (null === uF || !rF) return;
          const FF = document.documentElement;
          return FF.style.setProperty("--baf2-look-target-top", `${uF}px`), () => {
            FF.style.removeProperty("--baf2-look-target-top")
          }
        }), [uF, rF]);
        const {
          isTouchScreen: AF
        } = (0, VV.k)(["isTouchScreen"]), CF = (0, ZV.l)().length > 0, {
          info: JF,
          tool: GF,
          live: eF,
          wrench: bF,
          atomic: vF
        } = HF, QF = HF.visible && !CF;
        if (null === JF) return null;
        const MF = null !== bF.detail ? UF(bF.detail) : null !== (LF = HF.plan) && void 0 !== LF && LF.ctrl ? UF("buildAFactory2Game:lookPlanCtrl") : null !== JF.detail ? UF(JF.detail, null === JF.detailItem ? void 0 : {
          item: UF(JF.detailItem)
        }) : null;
        return (0, HU.jsxs)("div", {
          ref: pF,
          className: HV()("Baf2LookTarget", {
            Visible: QF
          }),
          style: null === uF ? void 0 : {
            top: uF
          },
          "aria-hidden": !QF,
          children: [(0, HU.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: UF(JF.name)
          }), null !== HF.plan && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UF(HF.plan.key, {
              kind: UF(HF.plan.kindKey),
              w: String(HF.plan.w),
              h: String(HF.plan.h),
              d: String(HF.plan.d),
              count: String(HF.plan.count)
            })
          }), void 0 !== (null === (yF = HF.plan) || void 0 === yF ? void 0 : yF.why) && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: UF(HF.plan.why)
          }), null !== bF.mode && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UF(bF.mode)
          }), null !== GF ? (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: UF(GF.key, {
              item: UF(GF.needed),
              held: null === GF.held ? "" : UF(GF.held)
            })
          }) : null !== eF ? (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UF(eF.key, Du(UF, eF))
          }) : null !== MF && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: MF
          }), vF.length > 0 && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UF("buildAFactory2Game:lookAtomicRecipes", {
              list: vF.map((FF => {
                let {
                  output: LF,
                  inputs: yF
                } = FF;
                const EF = yF.length > 1 ? ` ${UF("buildAFactory2Game:recipeMore",{count:String(yF.length-1)})}` : "";
                return `${UF((0,oV.e)(yF[0]))}${EF} \u2192 ${UF((0,oV.e)(LF))}`
              })).join(", ")
            })
          }), null !== bF.next && (0, HU.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: UF(bF.next, {
              state: null === bF.nextState ? "" : UF(bF.nextState),
              use: UF(AF ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Ye = [],
      xe = [
        [0, -1, 0]
      ];

    function Te(FF) {
      const LF = [FF];
      for (let yF = 1; yF <= 4; yF++) yF > 1 && LF.push(`${FF}|meta|rot${yF}`), LF.push(`${FF}|meta|rot${yF}|Running`);
      return LF
    }

    function ie(FF, LF) {
      return [Math.floor(FF[0] / LF), Math.floor(FF[1] / LF), Math.floor(FF[2] / LF)]
    }

    function de(FF, LF, yF) {
      return `${FF},${LF},${yF}`
    }

    function Fb(FF) {
      const LF = FF.split("|")[0];
      if (!dL(LF)) return Ye;
      const yF = RL[LF];
      if (SL(yF)) return xe;
      const EF = iG(FF);
      return lL(yF) ? [
        [-EF[0], -EF[1], -EF[2]]
      ] : NV(yF) ? function(FF, LF) {
        const yF = FF[0] - 2 * LF[0],
          EF = FF[2] - 2 * LF[2],
          VF = [];
        for (let UF = -1; UF <= 1; UF++)
          for (let LF = -1; LF <= 1; LF++) VF.push([yF + UF, FF[1], EF + LF]);
        return VF
      }([0, 0, 0], EF) : Ye
    }
    const Lb = [.5, .5, .5],
      yb = [.2, .8, .3],
      Eb = [.45, 1, .5];
    class Vb {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(FF) {
        this.indexed = !0;
        for (const LF of bL)
          for (const yF of Te(LF)) {
            const LF = FF.blockNameToBlockId(yF, !0),
              EF = Fb(yF);
            null !== LF && EF.length > 0 && (this.offsetsList.push(EF), this.offsetsIndexById[LF] = this.offsetsList.length)
          }
      }
      onAfterRender(FF, LF) {
        this.indexed || this.index(FF);
        const yF = performance.now();
        if (yF - this.lastCheckMs < 100) return;
        this.lastCheckMs = yF, this.checks++;
        const EF = OC.g.qr,
          [VF, UF, ZF] = ie(LF, EF);
        let pF = !1;
        const uF = [];
        let HF = 0;
        for (let NF = VF - 2; NF <= VF + 2; NF++)
          for (let LF = UF - 1; LF <= UF + 1; LF++)
            for (let VF = ZF - 2; VF <= ZF + 2; VF++) {
              const UF = HF++,
                ZF = de(NF, LF, VF),
                rF = FF.getChunkVersion(NF, LF, VF);
              let AF = this.chunks.get(ZF);
              null !== rF ? (AF || (AF = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(ZF, AF)), AF.seenAt = this.checks, AF.checkedVersion !== rF && (AF.checkedVersion = rF, pF = !0), AF.scannedVersion !== rF && yF - AF.scannedAt >= 500 && uF.push({
                slot: UF,
                entry: AF,
                origin: [NF * EF, LF * EF, VF * EF]
              })) : (pF ||= void 0 !== AF, this.chunks.delete(ZF))
            }
        this.scanDue(FF, uF) && (pF = !0);
        for (const [NF, rF] of this.chunks) rF.seenAt !== this.checks && (pF ||= rF.machines.length > 0, this.chunks.delete(NF));
        for (const NF of this.chunks.values())
          for (const [LF, yF, EF] of NF.cellChunks)(Math.abs(LF - VF) > 2 || Math.abs(yF - UF) > 1 || Math.abs(EF - ZF) > 2) && this.watchCellChunk(FF, LF, yF, EF) && (pF = !0);
        for (const [NF, rF] of this.cellChunks) rF.seenAt !== this.checks && this.cellChunks.delete(NF);
        pF && this.refresh(FF)
      }
      dispose(FF) {
        this.clearMeshes(FF), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(FF, LF) {
        const yF = Math.max(LF.findIndex((FF => {
          let {
            slot: LF
          } = FF;
          return LF >= this.scanFrom
        })), 0);
        let EF = 96;
        for (let VF = 0; VF < LF.length; VF++) {
          const {
            slot: UF,
            entry: ZF,
            origin: pF
          } = LF[(yF + VF) % LF.length];
          if (EF -= this.scan(FF, ZF, pF), EF <= 0) {
            this.scanFrom = UF + 1;
            break
          }
        }
        return LF.length > 0
      }
      scan(FF, LF, yF) {
        let [EF, VF, UF] = yF;
        const ZF = OC.g.qr,
          pF = this.hits;
        pF.length = 0;
        const uF = FF.scanBlocks(EF, VF, UF, EF + ZF, VF + ZF, UF + ZF, this.offsetsIndexById, pF),
          HF = [];
        for (let NF = 0; NF < pF.length; NF += 4) HF.push({
          pos: [pF[NF], pF[NF + 1], pF[NF + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[pF[NF + 3]] - 1]
        });
        return LF.machines = HF, LF.cellChunks = function(FF, LF) {
          const yF = new Set,
            EF = [];
          for (const {
              pos: VF,
              offsets: UF
            }
            of FF)
            for (const [FF, ZF, pF] of UF) {
              const UF = ie([VF[0] + FF, VF[1] + ZF, VF[2] + pF], LF),
                uF = de(...UF);
              yF.has(uF) || (yF.add(uF), EF.push(UF))
            }
          return EF
        }(HF, ZF), LF.scannedVersion = LF.checkedVersion, LF.scannedAt = performance.now(), Math.max(uF, 1)
      }
      watchCellChunk(FF, LF, yF, EF) {
        const VF = de(LF, yF, EF),
          UF = FF.getChunkVersion(LF, yF, EF),
          ZF = this.cellChunks.get(VF);
        return null === UF ? this.cellChunks.delete(VF) : (null === ZF || void 0 === ZF ? void 0 : ZF.version) === UF ? (ZF.seenAt = this.checks, !1) : (this.cellChunks.set(VF, {
          version: UF,
          seenAt: this.checks
        }), !0)
      }
      refresh(FF) {
        const LF = function(FF, LF) {
            const yF = new Set,
              EF = [];
            for (const {
                pos: VF,
                offsets: UF
              }
              of FF)
              for (const [FF, ZF, pF] of UF) {
                const UF = VF[0] + FF,
                  uF = VF[1] + ZF,
                  HF = VF[2] + pF,
                  NF = `${UF},${uF},${HF}`;
                yF.has(NF) || (yF.add(NF), LF(UF, uF, HF) && EF.push([UF, uF, HF]))
              }
            return EF
          }([...this.chunks.values()].flatMap((FF => FF.machines)), ((LF, yF, EF) => FF.isBlockInLoadedChunk(LF, yF, EF) && 0 === FF.getBlockId(LF, yF, EF))),
          yF = LF.join(";");
        yF !== this.shownKey && (this.shownKey = yF, this.clearMeshes(FF), LF.length > 0 && (this.meshes = [this.build(FF, LF, !1), this.build(FF, LF, !0)]))
      }
      build(FF, LF, yF) {
        const EF = LF[0],
          VF = [],
          UF = [];
        for (const [ZF, pF, uF] of LF)(0, jC.f)(VF, UF, [ZF - EF[0] + .5, pF - EF[1] + .5, uF - EF[2] + .5], Lb, yF);
        return FF.createGameMesh({
          positions: VF,
          indices: UF
        }, {
          rgb: yF ? Eb : yb,
          alpha: .4
        }, EF)
      }
      clearMeshes(FF) {
        for (const LF of this.meshes) FF.disposeGameMesh(LF);
        this.meshes = []
      }
    }
    const Ub = 1 / .6,
      Zb = 200,
      pb = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      ub = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Hb = 2 * Math.PI / 3;
    class Nb {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pb;
        this.style = FF, this.particles = null, this.points = new Float32Array(800), this.budget = Zb, this.lastMs = 0
      }
      static blade() {
        return new Nb(ub)
      }
      rA(FF, LF) {
        const yF = Math.min(LF.arcStruck, LF.arcPoints.length);
        this.draw(FF, [LF.arcFrom, ...LF.arcPoints], LF.arcPoints.slice(0, yF))
      }
      onBlade(FF, LF) {
        const [yF, EF, VF] = LF.bladeCentre, [UF, ZF] = LF.bladeFacing, pF = yF - 1.5 * UF, uF = VF - 1.5 * ZF, HF = Math.atan2(ZF, UF), NF = [];
        for (let rF = 0; rF <= 8; rF++) {
          const FF = HF - Hb / 2 + Hb * rF / 8;
          NF.push([pF + 2.5 * Math.cos(FF), EF, uF + 2.5 * Math.sin(FF)])
        }
        this.draw(FF, NF, LF.bladeStruck)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
      draw(FF, LF, yF) {
        if (!FF.particlesEnabled() || LF.length < 2) return;
        const EF = performance.now();
        this.budget = Math.min(Zb, this.budget + (EF - this.lastMs) / 1e3 * Zb), this.lastMs = EF;
        const VF = [];
        let UF = 0,
          ZF = LF[0];
        for (const bF of LF.slice(1)) {
          const FF = Math.min(48, Math.round(Math.hypot(bF[0] - ZF[0], bF[1] - ZF[1], bF[2] - ZF[2]) * this.style.perBlock));
          VF.push([ZF, bF, FF]), UF += FF, ZF = bF
        }
        const pF = yF.length;
        UF += 10 * pF;
        const uF = UF > this.budget ? this.budget / UF : 1;
        if (0 === UF || uF * UF < 1) return;
        const HF = LF[0],
          [NF, rF, AF] = HF,
          CF = this.points;
        let JF = 0;
        const GF = (FF, LF, yF, EF) => {
          const VF = 4 * JF;
          CF[VF] = FF - NF, CF[VF + 1] = LF - rF, CF[VF + 2] = yF - AF, CF[VF + 3] = EF, JF++
        };
        VF.forEach(((FF, LF) => {
          let [yF, EF, VF] = FF;
          const UF = Math.min(Math.floor(VF * uF), Zb - JF),
            ZF = Math.hypot(EF[0] - yF[0], EF[1] - yF[1], EF[2] - yF[2]),
            pF = 0 === LF && ZF > 0 ? Math.min(.5, .1 * ZF) / ZF : 0;
          for (let uF = 0; uF < UF; uF++) {
            const FF = pF + (uF + .5) / UF * (1 - pF);
            GF(yF[0] + (EF[0] - yF[0]) * FF, yF[1] + (EF[1] - yF[1]) * FF, yF[2] + (EF[2] - yF[2]) * FF, .15)
          }
        }));
        const eF = Math.floor(10 * uF);
        for (let bF = 0; bF < pF; bF++) {
          const [FF, LF, EF] = yF[bF];
          for (let yF = 0; yF < eF && JF < Zb; yF++) GF(FF, LF, EF, 2.5)
        }
        this.budget -= JF, this.particles ??= FF.createParticles(function(FF) {
          const [LF, yF] = FF.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: FF.life[0] / Ub,
            maxLifeTime: FF.life[1] / Ub,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [LF[0], LF[1], LF[2], 1],
              maxColor: [yF[0], yF[1], yF[2], 1]
            }, {
              timeFraction: 1,
              minColor: [LF[0], LF[1], LF[2], 0],
              maxColor: [yF[0], yF[1], yF[2], 0]
            }],
            blendMode: Jp.c.Add
          }
        }(this.style), {
          pos: HF
        }), this.particles.emitPoints(HF, CF, JF)
      }
    }
    const rb = new Set(["Sky Spring"]);

    function Ab(FF, LF, yF) {
      const EF = FF.split("|")[0];
      return "Air" !== LF || yF || ! function(FF) {
        const LF = FF.split("|")[0];
        return void 0 !== xL[LF] || rb.has(LF)
      }(EF) ? null : FF
    }
    class Cb {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(FF) {
        const LF = FF - this.lastTapAt >= 300;
        return this.lastTapAt = FF, LF
      }
    }
    class Jb {
      constructor() {
        this.presses = new Cb, this.predicted = null
      }
      tap(FF, LF) {
        const yF = this.presses.isNewPress(LF);
        return yF && (this.predicted = {
          station: FF,
          at: LF
        }), yF
      }
      consumeServerOpen(FF, LF) {
        const yF = this.predicted;
        return !(null === yF || yF.station !== FF || LF - yF.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Gb {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(FF, LF) {
        return FF && (this.thrustAt = LF), LF - this.thrustAt < 200
      }
    }
    const eb = [.1, .05, .1],
      bb = {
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
        blendMode: Jp.c.OneOne
      };
    class vb {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Gb, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      rA(FF, LF) {
        for (const [yF, EF] of LF.baf2JetFlames) FF.isLocalPlayer(yF) || (EF ? this.lit.add(yF) : this.lit.delete(yF))
      }
      onAfterRender(FF, LF) {
        const yF = performance.now(),
          EF = this.hold.lit(this.selfThrusting(FF, LF), yF);
        for (const [VF, UF] of this.flames)(VF === LF ? EF : this.lit.has(VF)) || this.setEmitting(UF, !1), VF === LF || FF.getPositionView(VF) ? !UF.emitting && yF - UF.offAt >= 1300 && (UF.particles.stop(), this.flames.delete(VF)) : (UF.particles.dispose(), this.flames.delete(VF), this.lit.delete(VF));
        EF && this.draw(FF, LF, LF);
        for (const VF of this.lit) this.draw(FF, LF, VF)
      }
      dispose() {
        for (const FF of this.flames.values()) FF.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(FF, LF) {
        var yF;
        const EF = FF.getLocalPlayerMovement();
        return !!EF && (null !== (VF = {
          option: null !== (yF = FF.getClientOption(LF, "jumpHoldThrust")) && void 0 !== yF ? yF : null,
          jumping: EF.jumpHeld,
          onGround: EF.onGround,
          alive: FF.isAlive(LF)
        }).option && VF.option.maxUpSpeed >= 0 && VF.jumping && !VF.onGround && VF.alive);
        var VF
      }
      draw(FF, LF, yF) {
        var EF, VF;
        const UF = this.pos;
        if (!FF.readDrawnPosition(yF, UF)) return;
        const ZF = FF.readDrawnPosition(LF, this.camera) ? this.camera : UF;
        if (!((UF[0] - ZF[0]) ** 2 + (UF[1] - ZF[1]) ** 2 + (UF[2] - ZF[2]) ** 2 < 1600) || !FF.particlesEnabled()) {
          const FF = this.flames.get(yF);
          return void(FF && this.setEmitting(FF, !1))
        }
        const pF = null !== (EF = this.flames.get(yF)) && void 0 !== EF ? EF : this.create(FF, yF, UF),
          uF = null !== (VF = FF.getDrawnHeading(yF)) && void 0 !== VF ? VF : 0,
          HF = this.at;
        HF[0] = UF[0] - .35 * Math.sin(uF), HF[1] = UF[1] + 1.05, HF[2] = UF[2] - .35 * Math.cos(uF), pF.particles.moveTo(HF), this.setEmitting(pF, !0)
      }
      setEmitting(FF, LF) {
        FF.emitting !== LF && (FF.emitting = LF, LF || (FF.offAt = performance.now()), FF.particles.setEmitRate(LF ? 60 : 0))
      }
      create(FF, LF, yF) {
        const EF = {
          particles: FF.createParticles(bb, {
            pos: yF,
            half: eb
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(LF, EF), EF
      }
    }

    function Qb(FF) {
      return "Reactor Frame" === Oy("reactor", FF)
    }

    function Mb(FF) {
      return ty("reactor", FF) && !Qb(FF) && (FF.startsWith("Reactor Glass") || FF.startsWith("Reactor Port"))
    }
    const wb = "baf2Goal";
    class ab {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [QV.j.subscribe("setDirectionArrow", (FF => {
          let {
            id: LF,
            position: yF
          } = FF;
          LF === wb && (this.goal = yF, this.checkedAt = -1 / 0)
        })), QV.j.subscribe("clearDirectionArrow", (FF => {
          let {
            id: LF
          } = FF;
          null !== LF && LF !== wb || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const FF of this.subs) QV.j.unsubscribe(FF)
      }
      sideOf(FF, LF, yF, EF) {
        const VF = this.goal;
        if (!VF) return 0;
        yF - this.checkedAt > 1e3 && (this.checkedAt = yF, this.open = function(FF, LF) {
          const [yF, EF, VF] = FF.map(Math.floor);
          if (!Mb(LF(yF, EF, VF))) return null;
          for (const [UF, ZF] of [
              [1, 0],
              [0, 1]
            ]) {
            const FF = LF(yF + UF, EF, VF + ZF),
              pF = LF(yF - UF, EF, VF - ZF);
            if (Qb(pF) && Mb(FF)) return [UF, 0, ZF];
            if (Qb(FF) && Mb(pF)) return [0 - UF, 0, 0 - ZF]
          }
          return null
        }(VF, ((LF, yF, EF) => FF.blockIdToBlockName(FF.getBlockId(LF, yF, EF)))));
        const UF = this.open;
        if (!UF) return 0;
        const ZF = EF(VF);
        if (Math.abs(ZF.x - LF.x) > .05 || Math.abs(ZF.y - LF.y) > .05) return 0;
        const pF = EF([VF[0] + UF[0], VF[1], VF[2] + UF[2]]).x - ZF.x;
        return Math.abs(pF) < .3 ? 0 : pF > 0 ? 1 : -1
      }
    }
    class Rb {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ab, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.yJ = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.YG = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((FF => {
          for (const LF of FF) LF.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(LF.target, LF.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.yJ || this.clear()
        }, window.addEventListener("resize", this.YG)
      }
      onAfterRender(FF, LF) {
        var yF;
        this.api = FF, this.project = null !== (yF = null === LF || void 0 === LF ? void 0 : LF.projectWorldPosToScreenPos) && void 0 !== yF ? yF : null, this.queued || this.yJ || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.yJ = !0;
        for (const FF of this.moved.keys()) FF.style.transform = "";
        this.moved.clear();
        for (const FF of this.sideLabels.keys()) FF.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.YG)
      }
      clear() {
        for (const UF of this.moved.keys()) UF.isConnected || this.moved.delete(UF);
        for (const UF of this.sideLabels.keys()) UF.isConnected || this.sideLabels.delete(UF);
        if (0 === this.arrows.length) return;
        const FF = performance.now(),
          LF = FF - this.refreshedAt > 1e3;
        LF && (this.refreshedAt = FF, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const yF = this.trackerBox(),
          EF = this.barsBox(),
          VF = this.toastBox(LF);
        (yF || EF || VF) && LF && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let UF = 0; UF < this.arrows.length; UF++) {
          const LF = this.arrows[UF];
          this.labelOffsets.set(LF, this.runLabelAside(LF, FF));
          const ZF = (yF ? this.shiftLeftOf(LF, yF) : 0) || this.shiftOnScreen(LF),
            pF = Math.min(EF ? this.liftAbove(LF, EF, ZF) : 0, VF ? this.liftAbove(LF, VF, ZF) : 0),
            uF = this.moved.get(LF);
          if (0 !== ZF || 0 !== pF) {
            const FF = 0 === pF ? `translateX(${ZF}px)` : `translate(${ZF}px, ${pF}px)`;
            uF !== FF && (LF.style.transform = FF, this.moved.set(LF, FF))
          } else void 0 !== uF && (LF.style.transform = "", this.moved.delete(LF))
        }
      }
      trackerBox() {
        var FF, LF;
        const yF = null !== (FF = this.tracker) && void 0 !== FF && FF.isConnected ? this.tracker : null !== (LF = this.trackers[0]) && void 0 !== LF ? LF : null;
        if (yF !== this.tracker && this.watch(yF), this.boxStale && yF) {
          var EF, VF, UF;
          this.boxStale = !1;
          const FF = yF.closest(".NoRoom") ? null : yF.getBoundingClientRect(),
            LF = FF && FF.width > 0 ? null === (EF = this.hud) || void 0 === EF ? void 0 : EF.getBoundingClientRect() : void 0,
            ZF = FF && LF ? Math.max(FF.top, LF.top) : null !== (VF = null === FF || void 0 === FF ? void 0 : FF.top) && void 0 !== VF ? VF : 0,
            pF = FF && LF ? Math.min(FF.bottom, LF.bottom) : null !== (UF = null === FF || void 0 === FF ? void 0 : FF.bottom) && void 0 !== UF ? UF : 0;
          this.box = FF && FF.width > 0 && pF > ZF ? {
            left: FF.left,
            top: ZF,
            right: FF.right,
            bottom: pF
          } : null
        }
        return yF ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var FF;
          this.barsStale = !1;
          const LF = null === (FF = this.statBars[0]) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
          this.bars = LF && LF.width > 0 && LF.height > 0 ? {
            left: LF.left,
            top: LF.top,
            right: LF.right,
            bottom: LF.bottom
          } : null
        }
        return this.bars
      }
      toastBox(FF) {
        var LF;
        const yF = null !== (LF = this.toasts[0]) && void 0 !== LF ? LF : null;
        if (yF !== this.toastEl || FF && yF) {
          this.toastEl = yF;
          const FF = null === yF || void 0 === yF ? void 0 : yF.getBoundingClientRect();
          this.toast = FF && FF.width > 0 && FF.height > 0 ? {
            left: FF.left,
            top: FF.top,
            right: FF.right,
            bottom: FF.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(FF, LF, yF) {
        var EF;
        const VF = this.anchorOf(FF);
        if (!VF) return 0;
        const UF = VF.x + yF + (null !== (EF = this.labelOffsets.get(FF)) && void 0 !== EF ? EF : 0),
          {
            halfWidth: ZF,
            labelled: pF
          } = this.extentOf(FF),
          uF = VF.y + this.em * (pF ? 6.2 : 3);
        return uF < LF.top - 6 || UF + ZF < LF.left - 6 || UF - ZF > LF.right + 6 ? 0 : LF.top - 6 - uF
      }
      watch(FF) {
        var LF, yF;
        this.tracker && this.sizes.unobserve(this.tracker), null === (LF = this.hud) || void 0 === LF || LF.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = FF, this.hud = null !== (yF = null === FF || void 0 === FF ? void 0 : FF.closest(".Baf2QuestHud")) && void 0 !== yF ? yF : null, this.box = null, this.boxStale = !0, FF && this.sizes.observe(FF), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(FF, LF) {
        var yF;
        const EF = this.anchorOf(FF);
        if (!EF) return 0;
        const {
          y: VF
        } = EF, UF = EF.x + (null !== (yF = this.labelOffsets.get(FF)) && void 0 !== yF ? yF : 0), ZF = this.em, {
          halfWidth: pF,
          labelled: uF
        } = this.extentOf(FF), HF = VF - ZF, NF = UF + pF;
        return VF + ZF * (uF ? 6.2 : 3) < LF.top || HF > LF.bottom || NF < LF.left - 6 || UF - pF > LF.right ? 0 : Math.max(LF.left - 6 - NF, 6 - (UF - pF))
      }
      shiftOnScreen(FF) {
        var LF;
        const yF = this.anchorOf(FF);
        if (!yF) return 0;
        const {
          halfWidth: EF
        } = this.extentOf(FF), VF = yF.x + (null !== (LF = this.labelOffsets.get(FF)) && void 0 !== LF ? LF : 0), UF = VF + EF - (this.innerWidth - 6);
        return UF > 0 ? -UF : Math.max(0, 6 - (VF - EF))
      }
      runLabelAside(FF, LF) {
        var yF;
        let EF = null;
        for (let ZF = 0; ZF < FF.children.length; ZF++) FF.children[ZF].classList.contains("DirectionArrowLabel") && (EF = FF.children[ZF]);
        if (!EF) return 0;
        const VF = FF.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(FF) : null,
          UF = (VF && this.api ? this.side.sideOf(this.api, {
            x: VF.x / this.innerWidth * 100,
            y: VF.y / this.innerHeight * 100
          }, LF, this.project) : 0) * this.halfWidthOf(EF);
        return UF !== (null !== (yF = this.sideLabels.get(EF)) && void 0 !== yF ? yF : 0) && (EF.style.transform = 0 === UF ? "" : `translateX(-50%) translateX(${UF}px)`, 0 === UF ? this.sideLabels.delete(EF) : this.sideLabels.set(EF, UF)), UF
      }
      extentOf(FF) {
        let LF = this.em,
          yF = !1;
        for (let EF = 0; EF < FF.children.length; EF++) {
          const VF = FF.children[EF],
            UF = VF.classList.contains("DirectionArrowLabel");
          yF ||= UF, (UF || VF.classList.contains("DirectionArrowDistance")) && (LF = Math.max(LF, this.halfWidthOf(VF)))
        }
        return {
          halfWidth: LF,
          labelled: yF
        }
      }
      halfWidthOf(FF) {
        let LF = this.halfWidths.get(FF);
        return void 0 === LF && (LF = FF.offsetWidth / 2, this.halfWidths.set(FF, LF), this.sizes.observe(FF), this.labels.add(FF)), LF
      }
      forgetGoneLabels() {
        for (const FF of this.labels) FF.isConnected || (this.sizes.unobserve(FF), this.halfWidths.delete(FF), this.labels.delete(FF))
      }
      anchorOf(FF) {
        const LF = FF.style.translate,
          yF = this.anchors.get(FF);
        if (yF && yF.translate === LF && yF.innerWidth === this.innerWidth && yF.innerHeight === this.innerHeight) return yF;
        const EF = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(LF);
        if (!EF) return null;
        const VF = {
          translate: LF,
          x: parseFloat(EF[1]) / 100 * this.innerWidth,
          y: parseFloat(EF[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(FF, VF), VF
      }
    }
    const qb = "Baf2ArrowText";

    function gb(FF, LF) {
      const yF = FF.rows.find((FF => FF.current));
      return kF(FF.tutorial) && null !== yF && void 0 !== yF && yF.item && PV(yF) && gF(yF.item).includes(LF) ? yF.item : null
    }
    const fb = new class {
      constructor(FF) {
        this.select = FF, this.picks = new Map
      }
      open(FF, LF, yF) {
        const EF = gb(LF, FF);
        null !== EF && this.EJ(FF, EF, yF)
      }
      follow(FF, LF) {
        if (pF())
          for (const [yF, {
              item: EF,
              had: VF
            }] of this.picks) {
            const UF = gb(FF, yF);
            UF !== EF && (null !== UF && LF(EF) > VF ? this.EJ(yF, UF, LF) : this.picks.delete(yF))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      EJ(FF, LF, yF) {
        this.picks.set(FF, {
          item: LF,
          had: yF(LF)
        }), this.select(FF, LF)
      }
    }(MV.o);

    function tb(FF) {
      return LF => {
        let yF = 0;
        for (const EF of FF.getInventoryItems())(null === EF || void 0 === EF ? void 0 : EF.name) === LF && (yF += null === EF.amount ? 1 : Math.max(EF.amount, 0));
        return yF
      }
    }

    function Xb(FF, LF, yF, EF) {
      var VF;
      FF.getClientOption(LF, "canCraft") && "inventory" !== (null === (VF = ZV.e.topDialog()) || void 0 === VF ? void 0 : VF.menu) && (fb.open(yF, EF.get(), tb(FF)), ZV.e.toggleDialog("inventory", yF))
    }
    let kb = null,
      Pb = !1;

    function nb(FF) {
      const LF = (0, uU.d)();
      FF === kb && LF === Pb || (kb = FF, Pb = LF, (0, MV.q)(function(FF, LF) {
        const yF = new Map;
        for (let EF = FF + 1; EF <= VF.length; EF++) {
          const VF = XU(EF, FF, LF);
          if (VF)
            for (const LF of bF(EF).unlocks) yF.set(LF, {
              ...VF,
              stepsAway: EF - FF
            })
        }
        return yF
      }(FF, LF)))
    }

    function Ib() {
      return (0, MV.w)(tU(Object.keys(qF), aU)), () => {
        (0, MV.w)([])
      }
    }

    function Db(FF, LF, yF) {
      var EF, VF;
      const UF = FF.getTargetedBlock();
      if (!UF || ! function(FF, LF, yF) {
          if ("Chest" !== LF) return !1;
          const EF = FF.split("|")[0];
          if (!dL(EF) || 0 === RL[EF].outputSlots.length) return !1;
          const VF = iG(FF);
          return yF[0] === VF[0] && yF[1] === VF[1] && yF[2] === VF[2]
        }(yF, null === (EF = FF.LO(LF)) || void 0 === EF ? void 0 : EF.name, UF.normal)) return !1;
      const [ZF, pF, uF] = UF.PD, HF = FF.getBlockId(ZF, pF, uF);
      return 0 === HF || !0 === (null === (VF = tF.f[HF]) || void 0 === VF ? void 0 : VF.canBePlacedOver)
    }
    var Wb = yF(13462);
    const Kb = new Set(Uy.b);
    class cb {
      constructor(FF) {
        this.toasts = FF, this.lastAt = -1 / 0
      }
      onAltAction(FF, LF, yF) {
        const EF = FF.getTargetedBlock();
        if (!EF || function(FF) {
            const LF = FF.split("|")[0];
            return dL(LF) || null !== CE(LF) || aF(LF) || Uy.b.includes(LF)
          }(yF) && !Kb.has(yF.split("|")[0])) return;
        const VF = FF.LO(LF);
        if (!VF || !Kb.has(VF.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const UF = VF.typeObj.id,
          [ZF, pF, uF] = EF.PD,
          HF = FF.getBlockId(ZF, pF, uF),
          NF = tF.f[HF];
        (0 === HF || null !== NF && void 0 !== NF && NF.NA || null !== NF && void 0 !== NF && NF.canBePlacedOver) && FF.isSolidToPlayerBlockId(UF) && FF.canModifyBlockAt(ZF, pF, uF) && FF.sLF(ZF, pF, uF, UF) && !FF.sLF(ZF, pF, uF, UF, LF) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, oF.$c)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, oF.u.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class mb {
      constructor(FF) {
        this.show = FF, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(FF, LF, yF) {
        var EF;
        if (!LF) return this.started = null, void this.gatedThisHold.clear();
        if (!FF) return void(this.started = null);
        const VF = `${FF.x},${FF.y},${FF.z},${FF.held}`;
        if (VF === this.started) return;
        this.started = VF;
        const UF = qE(FF.y) ? Ie(FF.block, FF.held, FF.level) : null;
        if (null === UF || this.gatedThisHold.has(VF)) return;
        this.gatedThisHold.add(VF);
        const ZF = FF.block.split("|")[0];
        yF - (null !== (EF = this.hintedAt.get(ZF)) && void 0 !== EF ? EF : -1 / 0) < 5e3 || (this.hintedAt.set(ZF, yF), this.show({
          baf2ToastText: De(UF, FF.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var hb = yF(36);

    function zb(FF, LF) {
      const yF = [...FF.baf2CoreBankPaused];
      for (const [VF] of FF.baf2CoreBanked) yF.push(VF);
      for (const ZF of VF) {
        for (const {
            item: FF
          }
          of ZF.cost) yF.push(FF);
        for (const FF of ZF.newDeposits) yF.push(FF.block);
        for (const FF of ZF.unlocks) yF.push(FF, fF(FF));
        ZF.reward && yF.push(ZF.reward);
        for (const {
            item: FF
          }
          of null !== (EF = null === (UF = ZF.charge) || void 0 === UF ? void 0 : UF.items) && void 0 !== EF ? EF : []) {
          var EF, UF;
          yF.push(FF)
        }
      }
      return {
        message: FF,
        itemNames: LF([...new Set(yF)])
      }
    }
    const Bb = "baf2MultiblockGuide";
    const ob = new Map;
    const sb = function(FF, LF, yF, VF) {
      let {
        localPlayerId: UF
      } = VF;
      const ZF = new YZ,
        pF = new IA,
        HF = new zA,
        NF = new mA(HF),
        rF = (FF, LF) => {
          LF ? NF.observe(FF) : NF.unobserve(FF)
        },
        AF = new cA,
        CF = new oA(rF),
        JF = FF => CF.covers(FF),
        GF = new uC;
      let eF;
      const bF = new eZ(((FF, LF) => {
          eF.sendMessageToServer(FF, LF)
        })),
        vF = () => {
          bF.send("baf2QuestBookRequest", null)
        },
        MF = FF => {
          bF.send(PF, FF)
        },
        wF = FF => function(FF, LF, yF) {
          const EF = {};
          for (const VF of yF) {
            let yF = ob.get(VF);
            void 0 === yF && (yF = FF.getItemStat(LF, VF, "displayName"), ob.set(VF, yF)), EF[VF] = yF
          }
          return EF
        }(eF, UF, FF),
        RF = new gV(vF),
        qF = new RC((() => VV.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        gF = new yN(bF, RF, qF),
        fF = new XC,
        XF = new cb(qF),
        kF = new mb((FF => {
          qF.show(FF, FF.baf2ToastMs)
        })),
        IF = new mC(rF),
        DF = new pe(IF),
        WF = new uZ,
        KF = new ke,
        cF = new IZ,
        mF = new lC({
          read: () => !1 !== hb.g.getItem(Bb),
          write: FF => {
            hb.g.setItem(Bb, FF)
          }
        }),
        hF = new eJ(mF),
        zF = new QJ(mF),
        BF = new zJ(mF, (FF => function(FF, LF) {
          const yF = np(LF.w, LF.h, LF.d),
            EF = new Uint8Array(yF);
          for (let VF = 0; VF < yF; VF++) {
            const yF = rJ(FF, By(LF, ly(LF, VF)));
            EF[VF] = null === yF ? 0 : tp(yF)
          }
          return EF
        }(eF, FF)), MF),
        SF = new BJ(mF, MF),
        lF = new mJ,
        OF = (FF, LF) => {
          let [yF, EF, VF] = FF;
          lF.answered(LF) || qF.show({
            baf2ToastText: [(0, oF.$c)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: yF,
                h: EF,
                d: VF
              }
            }, oF.u.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      BF.onSizeNotTaken(OF), SF.onSizeNotTaken(OF);
      const jF = new lJ,
        YF = new qG(mF),
        iF = new fG,
        dF = new mG(iF),
        FL = new xG,
        yL = new ue,
        EL = new ve(yL),
        VL = new Xe(yL),
        pL = yL.lookSource(),
        uL = new Se({
          handles: FF => pL.handles(FF) || FF === sF,
          line: (FF, LF) => FF === sF ? function(FF, LF, yF) {
            var EF;
            const VF = TF(null === (EF = LF.at(yF)) || void 0 === EF ? void 0 : EF.item);
            return null === VF ? {
              key: `${Be}lookFarmEmpty`
            } : {
              key: FF.blockIdToBlockName(FF.getBlockId(yF[0], yF[1], yF[2])).endsWith("|Running") ? `${Be}lookFarmRunning` : `${Be}lookFarmWaiting`,
              keys: {
                mob: xF(VF)
              }
            }
          }(eF, IF, LF) : pL.line(FF, LF),
          version: () => pL.version() + IF.version()
        }, (FF => wJ(mF.all(), FF, (FF => rJ(eF, FF)))), (() => RF.get().tier)),
        HL = new HG,
        NL = new Vb,
        AL = new Nb,
        CL = Nb.blade(),
        JL = new vb,
        GL = new nC,
        eL = new Rb,
        vL = new Jb,
        QL = new Cb;
      let ML = -1 / 0,
        wL = -1 / 0,
        aL = -1 / 0;
      const qL = () => {
          bF.send(LL, {
            baf2IslandsAction: "close"
          }), aL = Date.now()
        },
        gL = [];

      function fL(FF) {
        var LF, yF, EF, VF, UF, ZF, uF;
        "core" === (null === (LF = pF.get()) || void 0 === LF ? void 0 : LF.kind) && "core" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && bF.send(QF, {
          baf2CoreAction: "close"
        }), "power" === (null === (yF = pF.get()) || void 0 === yF ? void 0 : yF.kind) && "power" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && bF.send("baf2PowerClose", null), "water" === (null === (EF = pF.get()) || void 0 === EF ? void 0 : EF.kind) && "water" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && bF.send(UL.A, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (VF = pF.get()) || void 0 === VF ? void 0 : VF.kind) && "terminal" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && bF.send(ZL, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (UF = pF.get()) || void 0 === UF ? void 0 : UF.kind) && "islands" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && qL();
        const HF = yL.getStatus();
        "collider" === (null === (ZF = pF.get()) || void 0 === ZF ? void 0 : ZF.kind) && "collider" !== (null === FF || void 0 === FF ? void 0 : FF.kind) && HF && bF.send(rL, {
          baf2ColAt: HF.baf2ColAt,
          baf2ColAction: "close"
        });
        const NF = FF => "reactor" === FF || "battery" === FF;
        if (NF(null === (uF = pF.get()) || void 0 === uF ? void 0 : uF.kind) && !NF(null === FF || void 0 === FF ? void 0 : FF.kind)) {
          var rF, AF, CF;
          const FF = "reactor" === (null === (rF = pF.get()) || void 0 === rF ? void 0 : rF.kind) ? null === (AF = BF.get()) || void 0 === AF ? void 0 : AF.status.baf2RxAt : null === (CF = SF.get()) || void 0 === CF ? void 0 : CF.status.baf2BatAt;
          FF && MF(nF(FF, "close"))
        }
        "quests" === (null === FF || void 0 === FF ? void 0 : FF.kind) && vF(), pF.set(FF), null === FF && fF.release()
      }

      function tL() {
        (0, EV.k)(), fL(null)
      }
      let XL = new Set,
        kL = !1;
      const PL = {
        onCreate: FF => {
          eF = FF, eF.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const LF of bL) {
            const FF = RL[LF].inputSlots ? rp(ZF) : pp(LF, ZF, WF, bF);
            gL.push((0, LV.e)(LF, FF))
          }
          gL.push((0, EV.N)((0, EF.createElement)(EF.Fragment, null, (0, EF.createElement)(lA, {
            controller: CF
          }), (0, EF.createElement)(BC, {
            store: IF
          }), (0, EF.createElement)(je, {
            store: uL
          }), (0, EF.createElement)(wC, {
            store: RF
          }), (0, EF.createElement)(fC, {
            store: qF
          }), (0, EF.createElement)(kC, {
            store: fF
          }), (0, EF.createElement)(DC, {
            store: GL
          }), (0, EF.createElement)(SJ, {
            store: jF
          }), (0, EF.createElement)(tG, {
            store: iF
          })), {
            content: (0, EF.createElement)(DA, {
              requests: bF,
              store: pF,
              power: WF,
              water: cF,
              reactor: BF,
              battery: SF,
              collider: yL,
              terminal: KF,
              quests: RF,
              tutorial: gF,
              close: EV.m,
              leave: () => {
                fF.dropHeld(), (0, EV.k)()
              },
              askIslands: () => {
                aL = -1 / 0, ML = Date.now(), bF.send(LL, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, EV.k)(), ZV.e.openPage(Ly.m.SOCIAL)
              },
              showCore: FF => {
                fL({
                  kind: "core",
                  core: FF
                }), bF.send(QF, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              fL(null)
            }
          })), gL.push((0, yV.q)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              fL({
                kind: "quests"
              }), (0, EV.C)()
            }
          })), gL.push(function(FF, LF) {
            let yF = null,
              EF = () => {};
            const VF = LF => {
              var VF;
              let {
                tutorial: UF,
                tutorialKnown: ZF
              } = LF;
              (null === (VF = yF) || void 0 === VF ? void 0 : VF.tutorial) === UF && yF.tutorialKnown === ZF || (yF = {
                tutorial: UF,
                tutorialKnown: ZF
              }, EF = (0, yV.q)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: FN[UF],
                icon: {
                  kind: "icon",
                  name: dH[UF]
                },
                iconOnly: !0,
                disabled: !ZF,
                className: "Baf2TutorialButton",
                onClick: () => {
                  FF.next()
                }
              }))
            };
            VF(LF.get());
            const UF = QV.j.subscribe(aV, VF);
            return () => {
              QV.j.unsubscribe(UF), EF()
            }
          }(gF, RF)), kL = !1, gL.push((0, uU.i)((() => {
            null !== kb && nb(kb)
          }))), gL.push(Ib()), gL.push(zV()), gL.push(function(FF) {
            const LF = tb(FF),
              yF = QV.j.subscribe(aV, (FF => {
                fb.follow(FF, LF)
              }));
            return () => {
              QV.j.unsubscribe(yF), fb.clear()
            }
          }(eF)), gL.push(function() {
            const FF = document.documentElement,
              LF = (0, NC.e)(".InvenBodyRight", [], (() => {
                const LF = document.querySelector(".InvenBodyRight");
                LF && FF.style.setProperty("--baf2-backpack-width", `${LF.offsetWidth}px`)
              }));
            return () => {
              LF(), FF.style.removeProperty("--baf2-backpack-width")
            }
          }()), gL.push(function() {
            const FF = document.documentElement;
            return FF.classList.add(qb), () => {
              FF.classList.remove(qb)
            }
          }()), gL.push((() => {
            NF.dispose(), HF.dispose()
          })), GF.start(eF), gL.push((() => {
            GF.dispose(), JL.dispose(), DF.dispose()
          }))
        },
        onClose: () => {
          (0, MV.u)([]), mV = null, cV = new Set, kb = null, (0, MV.q)(new Map), ob.clear();
          for (const FF of gL) FF();
          RF.dispose(), uL.dispose(), qF.dispose(), fF.dispose(), HL.dispose(), NL.dispose(eF), hF.dispose(eF), zF.dispose(eF), YF.dispose(eF), dF.dispose(eF), iF.dispose(), FL.dispose(), mF.dispose(), BF.dispose(), SF.dispose(), jF.dispose(), AL.dispose(), CL.dispose(), GL.dispose(), EL.dispose(eF), VL.dispose(eF), yL.dispose(), eL.dispose()
        },
        onAfterRender: (FF, LF) => {
          var yF, EF, VF;
          try {
            GF.onAfterRender(LF)
          } catch (HF) {
            console.error("Error drawing BAF2 belt items", HF)
          }
          try {
            JL.onAfterRender(eF, UF)
          } catch (HF) {
            console.error("Error drawing BAF2 jet flames", HF)
          }
          kL || (kL = !0, bF.send("baf2ClientReady", null));
          const ZF = eF.getPositionView(UF);
          CF.onAfterRender(LF, ZF, AF), IF.onAfterRender(LF, ZF, AF, JF), NF.run(AF), HL.onAfterRender(eF, ZF), NL.onAfterRender(eF, ZF), DF.onAfterRender(eF, ZF), hF.onAfterRender(eF, ZF), zF.onAfterRender(eF, UF, ZF), YF.onAfterRender(eF, UF, ZF), dF.onAfterRender(eF, UF), FL.onAfterRender(eF, ZF), RF.onPlayerY(ZF[1]), EL.onAfterRender(eF), VL.onAfterRender(eF, UF, ZF);
          const uF = eF.getTargetedBlock();
          uL.onAfterRender(eF, UF, null !== (yF = null === uF || void 0 === uF ? void 0 : uF.bY) && void 0 !== yF ? yF : 0, null !== (EF = null === uF || void 0 === uF ? void 0 : uF.position) && void 0 !== EF ? EF : null), eL.onAfterRender(eF, LF), kF.onMining(function(FF, LF) {
            var yF, EF;
            const VF = FF.getMiningBlock();
            if (!VF) return null;
            const UF = (0, tF.c)(FF.getBlockId(VF[0], VF[1], VF[2])),
              ZF = null !== (yF = null === (EF = FF.LO(LF)) || void 0 === EF ? void 0 : EF.name) && void 0 !== yF ? yF : null,
              pF = FF.getItemStat(LF, UF.split("|")[0], "harvestLevel");
            return {
              block: UF,
              x: VF[0],
              y: VF[1],
              z: VF[2],
              held: ZF,
              level: pF
            }
          }(eF, UF), eF.isMining(), performance.now()), "dropMap" === (null === (VF = pF.get()) || void 0 === VF ? void 0 : VF.kind) && qE(ZF[1]) && tL()
        },
        onPlayerChangeBlock: (FF, LF, yF, EF, VF, ZF) => {
          FF === UF && function(FF, LF, yF, EF, VF, UF, ZF) {
            const pF = Ab(UF, ZF, FF.isPlayerCrouching(LF));
            if (null === pF) return;
            if (FF.eA(yF, EF, VF, pF), !FF.getClientOption(LF, "canPickUpItems")) return;
            const uF = xL[pF.split("|")[0]];
            var HF, NF, rF;
            void 0 !== uF && (HF = FF.getInventoryItems(), NF = uF, rF = OC.g.maxItemStackSize, FF.getInventoryFreeSlotCount(LF) > 0 || HF.some((FF => null !== FF && FF.name === NF && null !== FF.amount && FF.amount < rF))) && FF.playSound(LF, (0, Wb.e)("pickUp"), .5, 1)
          }(eF, FF, LF, yF, EF, VF, ZF)
        },
        onPlayerAltAction: (FF, LF, yF, EF, VF) => {
          var ZF, pF;
          if (!eF.getClientOption(UF, "canPickUpItems")) return;
          const uF = null !== (ZF = null === (pF = eF.LO(UF)) || void 0 === pF ? void 0 : pF.name) && void 0 !== ZF ? ZF : null,
            HF = function(FF, LF) {
              const yF = FF.split("|")[0];
              return aF(yF) && LF !== lE && "Sky Pack" !== LF ? yF : null
            }(VF, uF);
          if (null !== HF) return void(vL.tap(HF, performance.now()) && Xb(eF, UF, HF, RF));
          if (!XE(uF)) return;
          const NF = QL.isNewPress(performance.now()),
            rF = function(FF, LF, yF) {
              return !XE(LF) || yF ? null : mE(FF)
            }(VF, uF, eF.isPlayerCrouching(UF));
          null !== rF && NF && eF.eA(LF, yF, EF, rF)
        },
        onPlayerAttemptAltAction: (FF, LF, yF, EF, VF) => {
          if (function(FF, LF, yF, EF, VF) {
              "Workbench" === EF.split("|")[0] && FF.getClientOption(yF, "canCraft") && (fb.open("Workbench", VF.get(), tb(FF)), LF.send("baf2WorkbenchOpened", null))
            }(eF, bF, UF, VF, RF), Db(eF, UF, VF)) return "preventAction";
          XF.onAltAction(eF, UF, VF)
        },
        onReceivedMessageFromServer: (FF, LF) => {
          if ("baf2MachineStatus" === FF) {
            var yF, EF, VF, HF, NF, rF, AF, JF, vF, QF, MF, aF, gF, tF, XF, kF;
            const FF = LF,
              UF = FF.baf2MachineTaught;
            ZF.set(FF.baf2MachinePos, {
              status: FF.baf2MachineStatus,
              power: null !== (yF = FF.baf2MachinePower) && void 0 !== yF ? yF : null,
              opLeftMs: null !== (EF = FF.baf2MachineOpLeftMs) && void 0 !== EF ? EF : null,
              dug: FF.baf2MachineYield ? {
                item: FF.baf2MachineYield,
                name: wF([FF.baf2MachineYield])[FF.baf2MachineYield]
              } : null,
              powerCap: null !== (VF = FF.baf2MachinePowerCap) && void 0 !== VF ? VF : null,
              powerRates: null !== (HF = FF.baf2MachinePowerRates) && void 0 !== HF ? HF : null,
              coupled: !0 === FF.baf2MachineCoupled,
              couplerLevel: null !== (NF = FF.baf2MachineCoupler) && void 0 !== NF ? NF : 1,
              taught: UF,
              taughtName: UF ? wF([UF])[UF] : null,
              tier: null !== (rF = FF.baf2MachineTier) && void 0 !== rF ? rF : null,
              input: null !== (AF = FF.baf2MachineInput) && void 0 !== AF ? AF : null,
              inertCoupler: null !== (JF = FF.baf2MachineInertCoupler) && void 0 !== JF ? JF : null,
              inputShort: null !== (vF = FF.baf2MachineInputShort) && void 0 !== vF ? vF : null,
              field: null !== (QF = FF.baf2MachineField) && void 0 !== QF ? QF : null,
              noSeeds: !0 === FF.baf2MachineNoSeeds,
              doubleRelay: !0 === FF.baf2MachineDoubleRelay,
              fuelFed: !0 === FF.baf2MachineFuelFed,
              fuelFeeds: !0 === FF.baf2MachineFuelFeeds,
              coreFull: !0 === FF.baf2MachineCoreFull,
              waterUnpowered: !0 === FF.baf2MachineWaterUnpowered,
              powerShort: !0 === FF.baf2MachinePowerShort,
              powerWait: !0 === FF.baf2MachinePowerWait,
              reactorPowered: !0 === FF.baf2MachineReactorPowered,
              fuelLeftMs: null !== (MF = FF.baf2MachineFuelLeftMs) && void 0 !== MF ? MF : null,
              burning: null !== (aF = FF.baf2MachineBurning) && void 0 !== aF ? aF : null,
              fuelKeep: null !== (gF = FF.baf2MachineFuelKeep) && void 0 !== gF ? gF : null,
              water: null !== (tF = FF.baf2MachineWater) && void 0 !== tF ? tF : null,
              farm: null !== (XF = FF.baf2MachineFarm) && void 0 !== XF ? XF : null,
              cryo: null !== (kF = FF.baf2MachineCryo) && void 0 !== kF ? kF : null
            })
          } else if ("baf2StationOpen" === FF) {
            const FF = LF.baf2Station;
            vL.consumeServerOpen(FF, performance.now()) || Xb(eF, UF, FF, RF)
          } else if ("baf2Power" === FF) {
            const FF = LF;
            WF.set(FF), FF.baf2PowerOpen && (fL({
              kind: "power"
            }), (0, EV.C)())
          } else if (FF === UL.x) {
            const FF = LF;
            cF.set(FF), FF.baf2WaterOpen && (fL({
              kind: "water"
            }), (0, EV.C)())
          } else if ("baf2RxPlans" === FF) {
            var PF, nF, DF;
            const FF = LF;
            mF.rA(FF);
            const yF = new Set(FF.baf2RxPlanList.map((FF => {
              let [LF, yF, EF] = FF;
              return `${LF},${yF},${EF}`
            })));
            jF.retain(yF);
            const EF = null === (PF = pF.get()) || void 0 === PF ? void 0 : PF.kind,
              VF = "reactor" === EF ? null === (nF = BF.get()) || void 0 === nF ? void 0 : nF.status.baf2RxAt : "battery" === EF ? null === (DF = SF.get()) || void 0 === DF ? void 0 : DF.status.baf2BatAt : void 0;
            VF && XL.has(VF.join(",")) && !yF.has(VF.join(",")) && tL(), XL = yF
          } else if ("baf2RxStatus" === FF) {
            const FF = LF;
            BF.set(FF), FF.baf2RxOpen && (fL({
              kind: "reactor"
            }), (0, EV.C)())
          } else if ("baf2BatStatus" === FF) {
            const FF = LF;
            SF.set(FF), FF.baf2BatOpen && (fL({
              kind: "battery"
            }), (0, EV.C)())
          } else if ("baf2RxAlarm" === FF) jF.rA(LF);
          else if ("baf2Bomb" === FF) iF.rA(LF, eF.getPositionView(UF));
          else if ("baf2Fallout" === FF) FL.rA(LF);
          else if ("baf2ColBeams" === FF) yL.onBeams(LF);
          else if ("baf2ColStatus" === FF) {
            const FF = LF;
            var hF, zF;
            if (yL.onStatus(FF), FF.baf2ColOpen) yL.onOpen(null !== (hF = null === (zF = eF.LO(UF)) || void 0 === zF ? void 0 : zF.name) && void 0 !== hF ? hF : null), fL({
              kind: "collider"
            }), (0, EV.C)()
          } else if ("baf2Terminal" === FF) {
            const FF = LF;
            var oF;
            if (KF.apply(FF)) FF.baf2TermReset && (fL({
              kind: "terminal"
            }), (0, EV.C)());
            else "terminal" === (null === (oF = pF.get()) || void 0 === oF ? void 0 : oF.kind) && (pF.set(null), (0, EV.k)())
          } else if ("baf2Core" === FF) {
            var sF;
            const FF = LF;
            if (uF(!0 === FF.baf2CoreNuclear), function(FF, LF) {
                return "core" === (null === FF || void 0 === FF ? void 0 : FF.kind) && LF.baf2CoreTier > FF.core.message.baf2CoreTier
              }(pF.get(), FF)) return void(0, EV.k)();
            if (FF.baf2CoreRefresh && "core" !== (null === (sF = pF.get()) || void 0 === sF ? void 0 : sF.kind)) return;
            fL({
              kind: "core",
              core: zb(FF, wF)
            }), FF.baf2CoreRefresh || (0, EV.C)()
          } else if ("baf2WrenchUndo" === FF) {
            const {
              baf2WrenchPos: FF,
              baf2WrenchBlock: yF
            } = LF;
            eF.eA(FF[0], FF[1], FF[2], yF)
          } else if ("baf2Toast" === FF) {
            const FF = LF;
            lF.heard(performance.now(), FF.baf2ToastMs), qF.show(FF)
          } else if ("baf2Area" === FF) fF.arrive(LF, null !== pF.get());
          else if ("baf2Quest" === FF) {
            const FF = LF;
            uF(!0 === FF.baf2QuestNuclear), RF.set(FF, function(FF, LF) {
              var yF, EF, VF, UF, ZF;
              const pF = [];
              for (const [, , NF, , , , , , rF, AF] of FF.baf2QuestSteps) null !== NF && pF.push(NF), pF.push(...null !== rF && void 0 !== rF ? rF : [], ...null !== AF && void 0 !== AF ? AF : []);
              FF.baf2QuestReward && pF.push(FF.baf2QuestReward);
              const uF = null === (yF = FF.baf2QuestSide) || void 0 === yF ? void 0 : yF[2][2];
              uF && pF.push(uF), pF.push(...null !== (EF = null === (VF = FF.baf2QuestSide) || void 0 === VF ? void 0 : VF[2][8]) && void 0 !== EF ? EF : [], ...null !== (UF = null === (ZF = FF.baf2QuestSide) || void 0 === ZF ? void 0 : ZF[2][9]) && void 0 !== UF ? UF : []);
              for (const [NF] of null !== (HF = FF.baf2QuestAlso) && void 0 !== HF ? HF : []) {
                var HF;
                pF.push(NF)
              }
              return LF(pF)
            }(FF, wF)), nb(FF.baf2QuestTier)
          } else if ("baf2Route" === FF) ! function(FF, LF) {
            let {
              baf2RouteCells: yF,
              baf2RouteInto: EF
            } = LF;
            0 !== yF.length && EF ? FF.setRouteChevrons({
              cells: yF.map(((FF, LF) => {
                const [VF, , UF] = function(FF, LF, yF) {
                  const EF = yF + 1 < FF.length ? FF[yF + 1] : LF;
                  return [EF[0] - FF[yF][0], 0, EF[2] - FF[yF][2]]
                }(yF, EF, LF);
                return {
                  pos: FF,
                  way: [VF, UF]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : FF.setRouteChevrons(null)
          }(eF, LF);
          else if ("baf2QuestBook" === FF) RF.setBook(LF);
          else if ("baf2Stalls" === FF) CF.set(LF.baf2StallCells);
          else if (FF === Uy.l) GF.onMoves(LF);
          else if (FF === Uy.g) GF.onLines(LF);
          else if ("baf2Labels" === FF) IF.rA(LF);
          else if ("baf2DropMap" === FF) fL({
            kind: "dropMap",
            dropMap: LF
          }), (0, EV.C)();
          else if ("baf2Islands" === FF) {
            var OF, YF;
            const FF = LF;
            if (bF.syncIslandEdits(FF.baf2IslandsAnswered), !FF.baf2IslandsOpen && "islands" !== (null === (OF = pF.get()) || void 0 === OF ? void 0 : OF.kind)) return;
            if (FF.baf2IslandsOpen) {
              var xF, TF;
              const LF = ZV.e.stack(),
                yF = "other" !== (NL = {
                  askedAtMs: ML,
                  reaskedAtMs: wL,
                  nowMs: Date.now(),
                  panel: null !== (xF = null === (TF = pF.get()) || void 0 === TF ? void 0 : TF.kind) && void 0 !== xF ? xF : null,
                  inGameMenu: (0, pV.w)(LF),
                  everythingMenu: (0, pV.j)(LF, Ly.m.SHOP) ? "shop" : (0, pV.f)(LF) ? "other" : null,
                  focusInvite: void 0 !== FF.baf2IslandsFocusInvite
                }).everythingMenu && (!!NL.focusInvite || "islands" === NL.panel && "clientGame" === NL.inGameMenu || !(NL.nowMs - NL.reaskedAtMs < wV.c) && (NL.nowMs - NL.askedAtMs < wV.c ? "core" === NL.panel && "clientGame" === NL.inGameMenu && null === NL.everythingMenu : "shop" === NL.everythingMenu || null === NL.inGameMenu));
              if (ML = -1 / 0, wL = -1 / 0, !yF) return void qL()
            }
            const yF = (ZL = FF.baf2IslandsOpen, pL = "islands" === (null === (YF = pF.get()) || void 0 === YF ? void 0 : YF.kind), uL = aL, HL = Date.now(), ZL && !pL && HL - uL < wV.c);
            var dF;
            if (fL({
                kind: "islands",
                islands: FF,
                arrivedAtMs: Date.now(),
                backToCore: HH(pF.get())
              }), yF && (aL = -1 / 0, wL = Date.now(), bF.send(LL, {
                baf2IslandsAction: "open"
              })), FF.baf2IslandsOpen) "clientGame" !== (null === (dF = ZV.e.topDialog()) || void 0 === dF ? void 0 : dF.menu) && (0, UV.f)(), (0, EV.C)()
          } else if ("baf2CoopTransfer" === FF) {
            var EL;
            const FF = LF;
            FF.baf2TransferOn ? (fL({
              kind: "transfer",
              transfer: FF,
              arrivedAtMs: Date.now()
            }), (0, EV.C)()) : "transfer" === (null === (EL = pF.get()) || void 0 === EL ? void 0 : EL.kind) && (0, EV.k)()
          } else if ("baf2IslandLeft" === FF) {
            var VL;
            fF.dropHeld(), null !== pF.get() && tL(), "inventory" === (null === (VL = ZV.e.topDialog()) || void 0 === VL ? void 0 : VL.menu) && (0, UV.f)()
          } else "baf2Arc" === FF ? AL.rA(eF, LF) : "baf2Blade" === FF ? CL.onBlade(eF, LF) : "baf2JetFlame" === FF ? JL.rA(eF, LF) : "baf2GearPower" === FF && GL.rA(LF);
          var ZL, pL, uL, HL, NL
        }
      };
      return PL
    }
  },
  65453: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      i: () => pF
    });
    var EF = yF(439),
      VF = yF(39312),
      UF = yF(6283);

    function ZF(FF) {
      const LF = (0, UF.e)(FF);
      return (0, EF.Gb)(FF, void 0 === LF ? void 0 : (0, VF.displayNameOf)(LF))
    }

    function pF(FF, LF) {
      return FF(ZF(LF))
    }
  },
  65486: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      const EF = new Set,
        VF = new ResizeObserver(yF),
        UF = () => {
          const LF = new Set(document.querySelectorAll(FF));
          let UF = !1;
          for (const FF of EF) LF.has(FF) || (VF.unobserve(FF), EF.delete(FF), UF = !0);
          for (const FF of LF) EF.has(FF) || (VF.observe(FF), ZF.observe(FF, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), EF.add(FF));
          UF && yF()
        },
        ZF = new MutationObserver((LF => {
          LF.some((FF => "attributes" === FF.type)) && yF(), LF.some((LF => function(FF, LF, yF) {
            if ("childList" !== FF.type) return !1;
            for (const EF of FF.addedNodes)
              if (EF instanceof Element && (EF.matches(LF) || EF.querySelector(LF))) return !0;
            for (const EF of FF.removedNodes)
              if (EF instanceof Element)
                for (const FF of yF)
                  if (EF.contains(FF)) return !0;
            return !1
          }(LF, FF, EF))) && UF()
        }));
      ZF.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const pF of LF) VF.observe(pF);
      return window.addEventListener("resize", yF), UF(), yF(), () => {
        VF.disconnect(), ZF.disconnect(), window.removeEventListener("resize", yF)
      }
    }
    yF.d(LF, {
      e: () => EF
    })
  },
  65455: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => UF,
      h: () => pF,
      i: () => ZF
    });
    var EF = yF(1087);
    const VF = "(max-height: 420px), (max-width: 650px)";

    function UF() {
      return (0, EF.e)(VF)
    }

    function ZF(FF) {
      return (0, EF.i)(VF, FF)
    }

    function pF() {
      return (0, EF.f)(VF)
    }
  },
  65492: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => JF
    });
    var EF = yF(870),
      VF = yF(54216);
    const UF = 1.2,
      ZF = {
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
        Sp: .5,
        xyF: !1
      },
      pF = {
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
        Sp: .5,
        xyF: !1
      },
      uF = {
        physicsBodyDimensions: {
          width: EF.g.jC,
          height: EF.g.YC
        },
        hitBoxDimensions: {
          width: EF.g.jC + .4,
          height: EF.g.YC + .6
        },
        eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
        rideHeight: EF.g.YC - .3,
        Sp: .5,
        xyF: !1
      },
      HF = {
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
        Sp: .5,
        xyF: !1
      },
      NF = {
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
        Sp: .5,
        xyF: !1
      },
      rF = {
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
        Sp: .5,
        xyF: !1
      },
      AF = {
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
        Sp: .5,
        xyF: !1
      },
      CF = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: VF.d.Sp,
          xyF: !0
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        Camel: {
          modelScale: UF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Cave Golem": ZF,
        "Draugr Zombie": {
          ...uF,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": uF,
        "Frost Golem": ZF,
        "Frost Zombie": {
          ...uF,
          defaultPose: "zombie"
        },
        "Frost Skeleton": uF,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Sp: .5,
          xyF: !1
        },
        Wolf: HF,
        Bear: NF,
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
          Sp: .5,
          xyF: !1
        },
        Stag: rF,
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
          Sp: .5,
          xyF: !1
        },
        Gorilla: AF,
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
          Sp: .5,
          xyF: !1
        },
        "Draugr Huntress": uF,
        "Magma Golem": ZF,
        "Spirit Golem": ZF,
        "Spirit Wolf": HF,
        "Spirit Bear": NF,
        "Spirit Stag": rF,
        "Spirit Gorilla": AF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: EF.g.jC,
            height: EF.g.YC
          },
          hitBoxDimensions: {
            width: EF.g.jC + .4,
            height: EF.g.YC + .6
          },
          eyeHeight: EF.g.YC * EF.g.playerEyeToHeightRatio,
          rideHeight: EF.g.YC - .1,
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        Zombie: {
          ...uF,
          defaultPose: "zombie"
        },
        Skeleton: uF,
        Mummy: {
          ...uF,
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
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
          Sp: .5,
          xyF: !1
        },
        "Iron Guardian": pF,
        "Gold Guardian": pF,
        "Diamond Guardian": pF,
        "Moonstone Guardian": pF,
        "Iron Goofy Golem": pF,
        "Gold Goofy Golem": pF,
        "Diamond Goofy Golem": pF,
        "Moonstone Goofy Golem": pF,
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
          Sp: .5,
          xyF: !1
        }
      };

    function JF(FF) {
      return CF[FF]
    }
  },
  9838: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF
    });
    const EF = {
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
for (const FF in modules) Object.freeze(modules[FF]);