export const id = 12;
export const ids = [12];
export const modules = {
  39259: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => iV,
      f: () => lV
    });
    const kV = new Map;

    function iV(VV) {
      var GV;
      return null === VV ? null : null !== (GV = kV.get(VV)) && void 0 !== GV ? GV : null
    }

    function lV(VV, GV) {
      return kV.set(VV, GV), () => {
        kV.get(VV) === GV && kV.delete(VV)
      }
    }
  },
  65384: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV
    });
    var kV = FV(45272);
    const iV = [0, 0, 0];
    class lV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV;
        this.pool = VV, this.origin = GV, this.count = 0, this.free = []
      }
      take() {
        var VV;
        const GV = null !== (VV = this.free.pop()) && void 0 !== VV ? VV : this.count++;
        return GV >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, GV + 1)), this.hide(GV), GV
      }
      release(VV) {
        this.hide(VV), this.free.push(VV)
      }
      write(VV, GV, FV, iV) {
        const {
          records: lV
        } = this.pool, {
          origin: fV
        } = this, KV = VV * kV.c;
        lV[KV] = GV - fV[0], lV[KV + 1] = FV - fV[1], lV[KV + 2] = iV - fV[2], lV[KV + kV.g] = 0, this.pool.markDirty(VV)
      }
      hide(VV) {
        this.pool.records[VV * kV.c + kV.g] = 1, this.pool.markDirty(VV)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class fV {
      constructor(VV, GV, FV) {
        this.api = VV, this.model = GV, this.initialCapacity = FV, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(VV) {
        let GV = this.kinds.get(VV);
        if (void 0 === GV) {
          const FV = this.api.createInstancePool({
            ...this.model,
            item: VV
          }, this.initialCapacity);
          null === FV || void 0 === FV || FV.setOrigin(this.origin[0], this.origin[1], this.origin[2]), GV = FV && new lV(FV, this.origin), this.kinds.set(VV, GV)
        }
        return GV
      }
      follow(VV) {
        const {
          origin: GV
        } = this;
        if (Math.abs(VV[0] - GV[0]) <= 512 && Math.abs(VV[1] - GV[1]) <= 512 && Math.abs(VV[2] - GV[2]) <= 512) return !1;
        GV[0] = Math.floor(VV[0]), GV[1] = Math.floor(VV[1]), GV[2] = Math.floor(VV[2]);
        for (const FV of this.kinds.values()) null === FV || void 0 === FV || FV.pool.setOrigin(GV[0], GV[1], GV[2]);
        return !0
      }
      commit() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.commit()
      }
      dispose() {
        for (const VV of this.kinds.values()) null === VV || void 0 === VV || VV.dispose();
        this.kinds.clear()
      }
    }
  },
  65352: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      default: () => zg
    });
    var kV = FV(76);
    const iV = [{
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
      lV = 10;
    let fV = !0;

    function KV() {
      return fV
    }

    function yV(VV) {
      fV = VV
    }
    const IV = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function dV() {
      return fV ? iV.length : lV
    }

    function XV(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = iV[VV - 1]) || void 0 === FV ? void 0 : FV.reactorTier) && void 0 !== GV ? GV : 0
    }

    function MV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV(VV) > 0;
      return FV && !fV ? "hidden" : VV <= GV ? "open" : FV ? GV < 5 ? "hidden" : GV < lV ? "teaser" : "locked" : "locked"
    }

    function LV(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: kV,
        n: iV
      } = eV(VV);
      return {
        key: GV[kV],
        params: {
          [kV]: FV ? String(iV) : iV
        }
      }
    }
    const jV = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function RV(VV, GV) {
      return XV(VV) > 0 && GV < lV
    }

    function eV(VV) {
      const GV = XV(VV);
      if (GV > 0) return {
        kind: "atomic",
        n: GV,
        short: `A${GV}`
      };
      const FV = function(VV) {
        return VV >= 6 && VV <= 10 ? VV - 6 + 1 : 0
      }(VV);
      return FV > 0 ? {
        kind: "stage",
        n: FV,
        short: `S${FV}`
      } : {
        kind: "tier",
        n: VV,
        short: String(VV)
      }
    }

    function gV(VV) {
      return iV[Math.max(1, Math.min(VV, iV.length)) - 1]
    }

    function YV(VV, GV) {
      return VV < GV ? function(VV) {
        var GV;
        return null !== (GV = iV[VV]) && void 0 !== GV ? GV : null
      }(VV) : null
    }
    const wV = "baf2CoreRequest";

    function oV(VV) {
      var GV;
      return null !== (GV = VV.baf2CoreOpen) && void 0 !== GV ? GV : lV
    }
    const OV = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function tV(VV) {
      return OV.includes(VV)
    }
    const qV = (VV, GV) => GV.map((GV => [GV, [VV]])),
      AV = Object.fromEntries([...qV("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...qV("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...qV("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...qV("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...qV("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...qV("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...qV("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...qV("Parts Bench", ["Focus Lens"]), ...qV("Machine Bench", ["Laser", "Collider"]), ...qV("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...qV("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...qV("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...qV("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...qV("Tool Bench", ["Mob Cage"]), ...qV("Tool Bench", ["Pocket Terminal"]), ...qV("Tool Bench", ["Comet Beacon"]), ...qV("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function TV(VV) {
      var GV;
      return null !== (GV = AV[VV]) && void 0 !== GV ? GV : ["Workbench"]
    }

    function cV(VV) {
      return TV(VV)[0]
    }
    iV.slice(1).map(((VV, GV) => `Core Tier ${GV+2}`));
    var pV = FV(9799);
    const aV = ["on", "hud", "off"];

    function BV(VV) {
      return "on" === VV
    }
    const mV = "baf2RxRequest";

    function DV(VV, GV) {
      for (var FV = arguments.length, kV = new Array(FV > 2 ? FV - 2 : 0), iV = 2; iV < FV; iV++) kV[iV - 2] = arguments[iV];
      return {
        baf2RxAt: [VV[0], VV[1], VV[2]],
        baf2RxVerb: GV,
        baf2RxArgs: kV
      }
    }
    const CV = 2,
      UV = 4,
      JV = 8,
      EV = 16,
      uV = 32,
      rV = 64,
      ZV = 128,
      WV = 256,
      vV = 512;
    var SV = FV(169);
    const PV = "Mob Farm",
      HV = {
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
      nV = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      xV = {
        1: 20,
        2: 60,
        3: 120
      },
      sV = "Caged ",
      NV = " Spawner Block";

    function zV(VV) {
      return `lifeform:${(0,SV.cd)(VV)}`
    }

    function bV(VV) {
      if (!VV) return null;
      if (VV.startsWith(sV)) {
        const GV = VV.slice(6);
        return nV.includes(GV) ? GV : null
      }
      if (VV.endsWith(NV)) {
        const GV = VV.slice(0, -14);
        return void 0 !== HV[GV] ? GV : null
      }
      return null
    }

    function hV(VV) {
      return !0 === VV.mobFarm
    }

    function QV(VV, GV) {
      return xV[HV[GV]] * VV.opMs / 1e3
    }
    const VG = new Map;
    const GG = "baf2IslandsRequest",
      FG = "baf2CoopRequest";

    function kG(VV) {
      const GV = iV.findIndex((GV => GV.unlocks.includes(VV)));
      return GV < 0 ? 1 : GV + 1
    }

    function iG(VV) {
      return Math.floor(VV).toLocaleString("en-US")
    }
    var lG = FV(65365);
    const fG = "baf2TerminalRequest";

    function KG(VV, GV) {
      const FV = "number" === typeof VV ? VV : "one" === VV ? 1 : "stack" === VV ? 99 : GV;
      return Math.min(GV, FV)
    }
    const yG = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function IG(VV) {
      return [0, 1, 2, 3].map((GV => 0 !== (VV & 1 << GV)))
    }

    function dG(VV) {
      const GV = [];
      for (let FV = 8; FV + 2 < VV.length; FV += 3) GV.push([VV[FV], VV[FV + 1], VV[FV + 2]]);
      return {
        focus: [VV[0], VV[1], VV[2]],
        lasers: IG(VV[3]),
        open: IG(VV[4]),
        live: IG(VV[5]),
        on: 1 === VV[6],
        state: yG[VV[7]],
        blockers: GV
      }
    }
    const XG = "baf2ColRequest",
      MG = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      LG = [{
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
    const jG = "Biomass",
      RG = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function eG(VV) {
      return {
        input: jG,
        inputAmount: 1,
        output: VV,
        outputAmount: 1
      }
    }
    const gG = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      YG = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      wG = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      oG = function(VV, GV) {
        return {
          input: VV,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: GV,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      OG = function(VV, GV) {
        return {
          ...oG(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      tG = YG.map((VV => OG(VV, "Biomass", 2))),
      qG = {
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
          recipes: [oG("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), oG("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), oG("Raw Gold", "Gold Grit", 2), oG("Messy Stone", "Sand"), oG("Gravel", "Sand"), oG("Raw Voltite", "Voltite Dust", 2), oG("Moonstone", "Moonstone Dust", 4), oG("Wheat Seeds", "Fertiliser"), oG("Raw Uranium", "Uranium Grit", 2), OG("Mossy Messy Stone", "Sand"), ...tG],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [oG("Iron Grit", "Iron Bar"), oG("Copper Grit", "Copper Bar"), oG("Gold Grit", "Gold Bar"), oG("Raw Iron", "Iron Bar"), oG("Raw Copper", "Copper Bar"), oG("Raw Gold", "Gold Bar"), oG("Sand", "Glass"), oG("Messy Stone", "Stone"), ...SV.vc.map((VV => oG(VV, "Charcoal", 1, 4))), oG("Wheat", "Bread", 1, 2), ...YG.map(((VV, GV) => OG(VV, wG[GV])))],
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
          recipes: [oG("Iron Bar", "Iron Plate"), oG("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [oG("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [oG("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [oG("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), oG("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), oG("Raw Gold", "Gold Grit", 3), oG("Raw Voltite", "Voltite Dust", 3), oG("Messy Stone", "Sand", 2), oG("Gravel", "Sand", 2), oG("Moonstone", "Moonstone Dust", 6), oG("Raw Uranium", "Uranium Grit", 3), OG("Mossy Messy Stone", "Sand", 2), ...tG],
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
          table: MG
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [oG("Coal", "Diamond", 1, 24), oG("Voltite Dust", "Moonstone", 1, 12)],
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
        ...lG.k
      },
      AG = {
        Crusher: [oG("Spent Pellet", "Glow Dust"), oG("Wheat Seeds", "Biomass"), oG("Wheat", "Biomass"), oG("Dead Bush", "Biomass"), oG("Dusk Moss", "Biomass"), oG("Rotten Flesh", "Biomass"), oG("Bone", "Biomass", 2)],
        "Shatter Mill": [oG("Spent Pellet", "Glow Dust"), oG("Wheat Seeds", "Biomass"), oG("Wheat", "Biomass"), oG("Dead Bush", "Biomass"), oG("Dusk Moss", "Biomass"), oG("Rotten Flesh", "Biomass"), oG("Bone", "Biomass", 2), ...SV.vc.map((VV => oG(VV, "Biomass")))],
        Smelter: [oG("Biomass", "Fertiliser", 2)],
        Press: [oG("Coal", "Graphite", 1, 4)]
      },
      TG = "Power Coupler",
      cG = "Advanced Coupler",
      pG = "Nova Coupler",
      aG = [{
        item: TG,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: cG,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: pG,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const BG = new Map;

    function mG(VV) {
      var GV, FV;
      return null !== (GV = null !== (FV = VV.fuelSlot) && void 0 !== FV ? FV : VV.couplerSlot) && void 0 !== GV ? GV : null
    }

    function DG(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!VV.couplable) throw new Error(`${VV.kind} takes no Power Coupler`);
      let FV = BG.get(VV);
      FV || (FV = [], BG.set(VV, FV));
      let kV = FV[GV];
      if (!kV) {
        var iV;
        const {
          divisor: lV,
          powerPerS: fV
        } = aG[GV - 1], KV = VV.opMs / lV, yV = void 0 !== VV.fluidMade || void 0 !== VV.cryoMade ? VV.powerPerOp : fV * KV / 1e3;
        kV = {
          ...VV,
          fuelSlot: null,
          couplerSlot: null !== (iV = mG(VV)) && void 0 !== iV ? iV : void 0,
          opMs: KV,
          powerPerOp: yV,
          coupled: !0
        }, GV > 1 && (kV = {
          ...kV,
          couplerLevel: GV
        }), FV[GV] = kV
      }
      return kV
    }
    const CG = new Map;
    const UG = new Map;

    function JG(VV, GV) {
      if (null === GV || (FV = GV, !RG.includes(FV))) return VV;
      var FV;
      let kV = UG.get(GV);
      return kV || (kV = {
        ...VV,
        recipes: [eG(GV)]
      }, UG.set(GV, kV)), kV
    }

    function EG(VV) {
      return !0 === VV.synth
    }
    const uG = (VV, GV, FV, kV) => ({
        output: VV,
        outputAmount: GV,
        tier: FV,
        inputs: kV.map((VV => {
          let [GV, FV] = VV;
          return {
            item: GV,
            amount: FV
          }
        }))
      }),
      rG = Object.fromEntries([uG("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), uG("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), uG("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), uG("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), uG("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), uG("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), uG("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), uG("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), uG("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), uG("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), uG("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), uG("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), uG("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), uG("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), uG("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), uG("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), uG("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), uG("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), uG("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), uG("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), uG("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), uG("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), uG("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), uG("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), uG("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), uG("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), uG("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), uG("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), uG("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), uG("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((VV => [VV.output, VV]))),
      ZG = new Map;

    function WG(VV, GV) {
      let FV = qG[VV];
      if (GV.atomic && (FV = function(VV) {
          const GV = AG[VV.kind];
          if (!GV) return VV;
          let FV = CG.get(VV.kind);
          if (!FV) {
            const kV = new Set(GV.map((VV => VV.input))),
              iV = VV.recipes.filter((VV => !kV.has(VV.input)));
            FV = {
              ...VV,
              recipes: [...iV, ...GV]
            }, CG.set(VV.kind, FV)
          }
          return FV
        }(FV)), FV.synth) return JG(FV, GV.taught);
      if (GV.coupled && FV.couplable) return DG(FV, GV.level);
      const kV = FV.inputSlots && null !== GV.taught ? rG[GV.taught] : void 0;
      if (!kV) return FV;
      const iV = `${VV}|${kV.output}`;
      let lV = ZG.get(iV);
      return lV || (lV = {
        ...FV,
        bench: kV
      }, ZG.set(iV, lV)), lV
    }
    const vG = ["Diamond", "Moonstone"];

    function SG(VV) {
      return new Set(VV.flatMap((VV => VV.bonus ? [VV.output, VV.bonus.item] : [VV.output])).filter((VV => !vG.includes(VV))))
    }
    const PG = Object.values(qG).flatMap((VV => VV.recipes));
    SG(PG.filter((VV => !0 !== VV.nuclear))), SG([...PG.filter((VV => !0 === VV.nuclear)), ...Object.values(AG).flat()]);

    function HG(VV) {
      return null === VV.inputSlot && void 0 === VV.inputSlots && void 0 === VV.powerMade && void 0 === VV.fluidMade && !VV.treeCutter && void 0 === VV.table
    }

    function nG(VV) {
      return !0 === VV.treeCutter
    }
    const xG = ["Voltite Cell"];

    function sG(VV) {
      var GV, FV;
      return null !== (GV = null === (FV = VV.fuels) || void 0 === FV ? void 0 : FV.some((VV => xG.includes(VV)))) && void 0 !== GV && GV
    }
    const NG = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(SV.vc.map((VV => [VV, 8e3]))),
        ...Object.fromEntries(SV.Kc.map((VV => [VV, 2e3]))),
        "Voltite Cell": 12e4
      },
      zG = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      bG = {
        "Uranium Deposit": 4e3
      };

    function hG(VV) {
      var GV;
      return null !== (GV = Object.keys(zG).find((GV => zG[GV] === VV))) && void 0 !== GV ? GV : null
    }

    function QG(VV) {
      return gG.includes(VV)
    }

    function VF(VV) {
      return !0 !== VV.nuclear || KV()
    }
    var GF = FV(481);
    var FF = FV(9872),
      kF = FV(9814),
      iF = FV(9879),
      lF = FV(9864);
    const fF = "Reactor Controller",
      KF = "Reactor Port",
      yF = "Battery Cell",
      IF = ["fuel", "water", "waste"],
      dF = {
        fuel: KF,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      XF = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      MF = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      LF = "Reactor Frame",
      jF = "Reactor Glass",
      RF = {
        edge: [LF],
        cap: [jF, KF],
        wall: [jF, KF],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [fF]
      },
      eF = {
        edge: [yF],
        cap: [yF],
        wall: [yF],
        inside: [yF],
        ctrl: [yF]
      },
      gF = ["edge", "cap", "wall", "inside"],
      YF = ["Reactor Slag"];

    function wF(VV) {
      return YF.includes(oF(VV))
    }

    function oF(VV) {
      const GV = VV.indexOf("|");
      return GV < 0 ? VV : VV.slice(0, GV)
    }

    function OF(VV) {
      return oF(VV) === fF ? "reactor" : null
    }

    function tF(VV) {
      return oF(VV) !== KF ? null : VV.endsWith("|Water") ? "water" : VV.endsWith("|Waste") ? "waste" : "fuel"
    }

    function qF(VV) {
      const GV = tF(VV);
      return null === GV ? null : cF(dF[IF[(IF.indexOf(GV) + 1) % IF.length]], function(VV) {
        return VV.includes(AF)
      }(VV))
    }
    const AF = "|meta|rot1|Formed",
      TF = new Set([LF, jF, KF]);

    function cF(VV, GV) {
      var FV;
      const kV = oF(VV);
      if (!TF.has(kV)) return VV;
      if (kV !== KF) return GV ? kV + AF : kV;
      const iV = null !== (FV = tF(VV)) && void 0 !== FV ? FV : "fuel";
      return GV ? "fuel" === iV ? kV + AF : `${kV}${AF}|${"water"===iV?"Water":"Waste"}` : dF[iV]
    }

    function pF(VV, GV) {
      const FV = xF(VV, GV);
      if ("Air" === FV) return !1;
      const kV = "reactor" === VV ? RF : eF;
      return gF.some((VV => kV[VV].includes(FV))) || "reactor" === VV && YF.includes(FV)
    }

    function aF(VV) {
      return MF[VV]
    }

    function BF(VV) {
      var GV;
      return null !== (GV = XF[VV]) && void 0 !== GV ? GV : XF[1]
    }

    function mF(VV) {
      const [GV, , FV] = BF(VV);
      return [FV, 0, -GV]
    }

    function DF(VV, GV, FV, kV, iV, lV) {
      return {
        ctrl: [VV[0], VV[1], VV[2]],
        rot: XF[GV] ? GV : 1,
        w: FV,
        h: kV,
        d: iV,
        cu: lV[0],
        cv: lV[1]
      }
    }

    function CF(VV, GV) {
      return "reactor" === VV ? [Math.floor((GV - 1) / 2), 0] : [0, 0]
    }

    function UF(VV, GV, FV, kV, iV) {
      let lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : VV.rot;
      if (FV === VV.w && kV === VV.h && iV === VV.d && lV === VV.rot) return VV;
      const [fV] = CF(GV, VV.w);
      if (VV.cu === fV && VV.cv <= 1) return DF(VV.ctrl, lV, FV, kV, iV, CF(GV, FV));
      const KV = (VV, GV) => Math.max(1, Math.min(GV, VV));
      return DF(VV.ctrl, lV, FV, kV, iV, [KV(VV.cu, FV - 2), 0 === VV.cv ? 0 : KV(VV.cv, kV - 2)])
    }
    const JF = 11,
      EF = 2 * JF + 1;
    new Uint8Array(EF * EF * EF);

    function uF(VV) {
      return VV.w * VV.h * VV.d
    }

    function rF(VV) {
      const GV = mF(VV.rot);
      return [VV.ctrl[0] - GV[0] * VV.cu, VV.ctrl[1] - VV.cv, VV.ctrl[2] - GV[2] * VV.cu]
    }

    function ZF(VV) {
      return VV.cv * VV.d * VV.w + VV.cu
    }

    function WF(VV, GV) {
      const FV = GV % VV.w,
        kV = Math.floor(GV / VV.w) % VV.d;
      return [FV, Math.floor(GV / (VV.w * VV.d)), kV]
    }

    function vF(VV, GV) {
      const [FV, kV, iV] = WF(VV, GV), lV = rF(VV), fV = BF(VV.rot), KV = mF(VV.rot);
      return [lV[0] + KV[0] * FV - fV[0] * iV, lV[1] + kV, lV[2] + KV[2] * FV - fV[2] * iV]
    }

    function SF(VV, GV) {
      const FV = rF(VV),
        kV = BF(VV.rot),
        iV = mF(VV.rot),
        lV = GV[0] - FV[0],
        fV = GV[2] - FV[2],
        KV = lV * iV[0] + fV * iV[2],
        yV = -(lV * kV[0] + fV * kV[2]),
        IV = GV[1] - FV[1];
      return KV < 0 || KV >= VV.w || IV < 0 || IV >= VV.h || yV < 0 || yV >= VV.d ? -1 : (IV * VV.d + yV) * VV.w + KV
    }

    function PF(VV, GV) {
      if (GV === ZF(VV)) return "ctrl";
      const [FV, kV, iV] = WF(VV, GV), lV = 0 === kV || kV === VV.h - 1, fV = Number(0 === FV || FV === VV.w - 1) + Number(lV) + Number(0 === iV || iV === VV.d - 1);
      return fV >= 2 ? "edge" : 1 === fV ? lV ? "cap" : "wall" : "inside"
    }

    function HF(VV, GV) {
      const [FV, kV, iV] = WF(VV, GV);
      return 0 === FV || FV === VV.w - 1 || 0 === kV || kV === VV.h - 1 || 0 === iV || iV === VV.d - 1 ? -1 : ((kV - 1) * (VV.d - 2) + (iV - 1)) * (VV.w - 2) + (FV - 1)
    }

    function nF(VV, GV) {
      const FV = VV.w - 2,
        kV = VV.d - 2,
        iV = GV % FV + 1,
        lV = Math.floor(GV / FV) % kV + 1;
      return ((Math.floor(GV / (FV * kV)) + 1) * VV.d + lV) * VV.w + iV
    }

    function xF(VV, GV) {
      const FV = oF(GV);
      return "reactor" === VV && FV === fF ? LF : FV
    }

    function sF(VV, GV, FV) {
      const kV = "ctrl" === GV ? oF(FV) : xF(VV, FV);
      return ("reactor" === VV ? RF : eF)[GV].includes(kV) ? "ok" : "Air" === kV ? "missing" : pF(VV, FV) ? "wrong" : "blocked"
    }

    function NF(VV, GV) {
      return "battery" === VV ? yF : "inside" === GV ? null : function(VV, GV) {
        if ("inside" === GV || "ctrl" === GV || "battery" === VV) return null;
        return "edge" === GV ? LF : jF
      }(VV, GV)
    }
    const zF = {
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
      bF = "Collider",
      hF = "Laser",
      QF = "Star Alloy",
      Vk = "Glow Dust",
      Gk = [bF, "_Collider Focus"];

    function Fk(VV) {
      return Gk.indexOf(oF(VV))
    }

    function kk(VV) {
      return oF(VV) === hF
    }

    function ik(VV) {
      return [
        [VV[0], VV[1], VV[2]],
        [VV[0], VV[1] + 1, VV[2]]
      ]
    }
    const lk = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function fk(VV, GV, FV) {
      const kV = lk[GV];
      return [VV[0] + kV[0] * FV, VV[1], VV[2] + kV[2] * FV]
    }

    function Kk(VV, GV) {
      if (GV[1] !== VV[1]) return null;
      const FV = GV[0] - VV[0],
        kV = GV[2] - VV[2];
      if (0 !== FV === (0 !== kV)) return null;
      const iV = Math.abs(FV + kV);
      if (iV > zF.LASER_D) return null;
      return {
        dir: kV < 0 ? 0 : FV > 0 ? 1 : kV > 0 ? 2 : 3,
        By: iV
      }
    }

    function yk(VV, GV, FV) {
      const kV = GV => Math.abs(VV[0] - GV[0]) <= 1 && Math.abs(VV[1] - GV[1]) <= 1;
      return kV(GV) || kV(FV)
    }

    function Ik(VV, GV) {
      return function(VV, GV, FV, kV) {
        return [0, 1, 2, 3].map((iV => {
          for (let lV = 1; lV <= zF.LASER_D; lV++) {
            const fV = fk(VV, iV, lV);
            if (yk([fV[0], fV[2]], GV, FV) || !kV(fV)) return !1
          }
          return !0
        }))
      }(ik(VV)[1], GV.spawnXZ, GV.coreXZ, (VV => VV[1] >= FF.o && VV[1] < FF.o + FF.s && VV[0] >= GV.minXZ[0] && VV[0] <= GV.maxXZ[0] && VV[2] >= GV.minXZ[1] && VV[2] <= GV.maxXZ[1]))
    }
    const dk = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Xk(VV) {
      return Math.max(48 + 16 * VV, gV(VV).machineAllowance)
    }
    const Mk = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Lk(VV) {
      const GV = VV.split("|")[0];
      return Mk.includes(GV) ? "Solar Panel" : GV === iF.b ? "Fluid Pipe" : Fk(GV) >= 0 ? "Collider" : (FV = GV, dk.includes(FV) ? GV : null);
      var FV
    }
    const jk = "buildAFactory2Game:solarPanelDescription";
    const Rk = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function ek(VV, GV) {
      var FV;
      return null !== (FV = Rk.find((FV => {
        var kV;
        return (null !== (kV = VV.level(FV)) && void 0 !== kV ? kV : 0) >= GV
      }))) && void 0 !== FV ? FV : null
    }
    const gk = "buildAFactory2Game:";
    let Yk = null;
    const wk = {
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
      Ok = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      tk = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      qk = {
        "Loot Chest": `${gk}lookRuinChestName`
      };

    function Ak(VV, GV) {
      var FV, kV, iV;
      let lV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GV;
      if ("Solar Panel" === Lk(GV)) return {
        name: (0, SV.id)(VV.displayName("Solar Panel")),
        detail: jk,
        detailItem: null
      };
      const fV = GV.endsWith(" Ore"),
        yV = (Yk ??= new Set([...Object.keys((0, kF.h)()), ...Object.keys((0, iF.l)())].map((VV => VV.split("|")[0]))), Yk).has(GV),
        IV = fV || yV ? null : function(VV) {
          var GV;
          return VV.endsWith(" Log") && !VV.startsWith("Barkless ") ? "lookLog" : VV.endsWith(" Sapling") ? "lookSapling" : VV.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (GV = wk[VV]) && void 0 !== GV ? GV : null
        }(GV);
      if (!VV.isBlock(GV) || !fV && !yV && null === IV) return null;
      const dV = null !== (FV = qk[GV]) && void 0 !== FV ? FV : (0, SV.Db)(GV, null !== (kV = VV.displayName(lV)) && void 0 !== kV ? kV : VV.displayName(GV));
      if (null !== IV) return {
        name: dV,
        detail: `${gk}${IV}`,
        detailItem: null
      };
      const XV = null !== (iV = Ok[GV]) && void 0 !== iV ? iV : KV() ? tk[GV] : void 0;
      if (yV && void 0 !== XV) return {
        name: dV,
        detail: `${gk}${XV}`,
        detailItem: null
      };
      const MV = zG[GV];
      if (void 0 !== MV) return {
        name: dV,
        detail: `${gk}lookDeposit`,
        detailItem: (0, SV.Db)(MV, VV.displayName(MV))
      };
      const LV = VV.harvestLevel(GV);
      if (fV && "rock" === VV.harvestType(GV) && 0 !== LV) {
        const GV = ek(VV, null !== LV && void 0 !== LV ? LV : 0);
        if (GV === Rk[0]) return {
          name: dV,
          detail: `${gk}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== GV) return {
          name: dV,
          detail: `${gk}lookPickaxe`,
          detailItem: (0, SV.Db)(GV, VV.displayName(GV))
        }
      }
      return {
        name: dV,
        detail: (0, SV.id)(VV.description(GV)),
        detailItem: null
      }
    }

    function Tk(VV) {
      return VV < FF.o - 24
    }
    const ck = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const pk = "Wrench",
      ak = "Nova Wrench";

    function Bk(VV) {
      return VV === pk || VV === ak
    }
    const mk = [...FF.J, "Belt Lift", "Belt Drop"];
    const Dk = ["Belt Lift", "Belt Drop"],
      Ck = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function Uk(VV) {
      return VV.split("|")[0]
    }

    function Jk(VV) {
      const GV = /\|rot(\d)/.exec(VV);
      return GV ? Number(GV[1]) : 1
    }

    function Ek(VV) {
      return VV % 4 + 1
    }

    function uk(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === GV && "" === FV ? VV : `${VV}|meta|rot${GV}${FV}`
    }

    function rk(VV) {
      return Uk(VV) === FF.v ? (0, FF.P)(VV) ? "gateRight" : "gateLeft" : (0, FF.T)(VV)
    }

    function Zk(VV) {
      const GV = Uk(VV),
        FV = Jk(VV);
      if (FF.J.includes(GV)) return (0, FF.L)(GV, Ek(FV), null);
      if (GV === FF.h) return (0, FF.Y)(Ek(FV), (0, FF.Q)(VV));
      if (GV === FF.z) {
        const kV = Ck[(0, FF.T)(VV)];
        return null === kV ? uk(GV, Ek(FV)) : uk(GV, FV, FF.D[kV])
      }
      return GV === FF.v ? (0, FF.P)(VV) ? uk(GV, Ek(FV)) : uk(GV, FV, FF.l) : lF.b.includes(GV) && !Dk.includes(GV) || QG(GV) ? uk(GV, Ek(FV)) : null
    }

    function Wk(VV) {
      return lF.b.includes(VV) || QG(VV) || null !== Lk(VV)
    }

    function vk(VV) {
      return "Solar Panel" === Lk(VV)
    }
    const Sk = "buildAFactory2Game:",
      Pk = {
        leftFront: `${Sk}lookSplitDetail_leftFront`,
        frontRight: `${Sk}lookSplitDetail_frontRight`,
        gateRight: `${Sk}lookGateDetail_gateRight`
      };

    function Hk(VV, GV) {
      var FV;
      let kV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const iV = rk(VV),
        lV = null === iV ? null : `${Sk}${iV.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${iV}`,
        fV = null === iV ? null : null !== (FV = Pk[iV]) && void 0 !== FV ? FV : null;
      if (Bk(GV) && kV) {
        const FV = Uk(VV);
        return GV === ak && KV() && function(VV) {
          return mk.includes(Uk(VV))
        }(VV) ? {
          mode: lV,
          detail: fV,
          next: `${Sk}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: lV,
          detail: fV,
          next: Wk(FV) && !vk(FV) ? `${Sk}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const yV = Bk(GV) ? Zk(VV) : null;
      if (null === yV) return {
        mode: lV,
        detail: fV,
        next: null,
        nextState: null
      };
      const IV = rk(yV);
      return null === IV || Jk(yV) !== Jk(VV) ? {
        mode: lV,
        detail: fV,
        next: `${Sk}lookWrenchTurn`,
        nextState: null
      } : {
        mode: lV,
        detail: fV,
        next: `${Sk}lookWrenchNext`,
        nextState: `${Sk}lookWrenchState_${IV}`
      }
    }
    const nk = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const xk = "Arc Caster",
      sk = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Nk = (Object.values(sk), "Jet Chestplate"),
      zk = "Nova Jet Chestplate",
      bk = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      hk = Object.values(bk);

    function Qk(VV, GV, FV) {
      return Math.min(function(VV) {
        return KV() && XV(VV) >= 5 ? 20 : 10
      }(FV), Math.floor(function(VV, GV) {
        return Math.max(0, VV) + (KV() ? Math.max(0, GV) : 0)
      }(VV, GV) / 5))
    }

    function Vi(VV, GV, FV) {
      const kV = Qk(GV, FV, VV),
        iV = XV(VV),
        lV = (iV >= 3 ? 55 : iV >= 1 ? 50 : VV >= 8 ? 45 : 30) + kV,
        fV = Math.max(100 + kV, 2 * lV);
      return {
        arcDamage: lV,
        arcPierce: VV >= 7 ? 2 : 1,
        arcChain: VV >= 10,
        barrierMax: (iV >= 4 ? 100 : iV >= 2 ? 90 : VV >= 9 ? 80 : VV >= 6 ? 60 : 40) + 5 * kV,
        barrierRegenPerS: iV >= 5 ? 20 : VV >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * kV,
        novaShieldRegenPerS: 32,
        bladeDamage: fV,
        bladePunch: Math.round(.5 * fV),
        forgeRank: kV
      }
    }
    const Gi = {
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
    var Fi = FV(39259),
      ki = FV(4334),
      ii = FV(4327),
      li = FV(21),
      fi = FV(2208),
      Ki = FV(1422),
      yi = FV(1428),
      Ii = FV(1414),
      di = FV.n(Ii);

    function Xi(VV) {
      return !0 === VV.field
    }
    const Mi = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Li(VV) {
      return Mi.has(VV) ? `buildAFactory2Game:itemPlural_${(0,SV.cd)(VV)}` : null
    }
    var ji = FV(1565),
      Ri = FV(1897),
      ei = FV(2812),
      gi = FV(2605),
      Yi = FV(1911),
      wi = FV(42473),
      oi = FV(27),
      Oi = FV(42468),
      ti = FV(45286);
    const qi = "baf2QuestView",
      Ai = "baf2PlayerY",
      Ti = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class ci {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = VV, this.view = {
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
      set(VV, GV) {
        var FV, kV, iV, lV, fV, KV, yV, IV;
        const dV = JSON.stringify(VV.baf2QuestName) === JSON.stringify(this.view.name),
          XV = new Set(this.view.rows.filter((VV => VV.done)).map((VV => VV.id))),
          MV = new Set(this.view.rows.filter((VV => VV.justFinished)).map((VV => VV.id))),
          LV = VV.baf2QuestSide,
          jV = null !== LV && !0 === VV.baf2QuestSideFocus;
        let RV = !1,
          eV = 0;
        const gV = VV.baf2QuestSteps.map((VV => {
            const GV = Ei(VV, Ti.has(VV[0]) ? VV[0] : "" + eV++),
              FV = dV && GV.done && !XV.has(GV.id);
            return GV.justFinished = FV || dV && GV.done && MV.has(GV.id), RV ||= FV, GV
          })),
          YV = Ji(gV);
        YV >= 0 && !jV && (gV[YV].current = !0);
        const wV = !dV && null !== VV.baf2QuestName,
          oV = JSON.stringify(LV && [LV[0], LV[1]]),
          OV = oV === JSON.stringify(null !== (FV = null === (kV = this.view.side) || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : null),
          tV = null !== LV && !this.sidesSeen.has(oV);
        tV && this.sidesSeen.add(oV), this.serverTutorial = null !== (iV = VV.baf2QuestTutorial) && void 0 !== iV ? iV : "on", (null !== (lV = VV.baf2QuestTutorialSeq) && void 0 !== lV ? lV : 0) >= this.pickSeq && this.endPick();
        const qV = !dV || !OV || VV.baf2QuestTier !== this.view.tier;
        this.view = {
          name: VV.baf2QuestName,
          rows: gV,
          reward: VV.baf2QuestReward,
          goal: VV.baf2QuestGoal,
          pulse: this.view.pulse + (RV || wV ? 1 : 0),
          itemNames: GV,
          side: LV && {
            name: [LV[0], LV[1]],
            row: {
              ...Ei(LV[2], "side"),
              current: jV
            },
            goal: null !== (fV = LV[3]) && void 0 !== fV ? fV : null
          },
          sideCameUpAt: tV ? Date.now() : this.view.sideCameUpAt,
          tier: VV.baf2QuestTier,
          core: VV.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (KV = VV.baf2QuestAlso) && void 0 !== KV ? KV : [],
          depth: null !== (yV = VV.baf2QuestDepth) && void 0 !== yV ? yV : null,
          tutorial: null !== (IV = this.pickedTutorial) && void 0 !== IV ? IV : this.serverTutorial,
          tutorialKnown: !0
        }, this.wX(), RV && this.scheduleClear(), qV && this.requestBook()
      }
      setTutorial(VV) {
        return this.endPick(), this.pickedTutorial = VV, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.wX()
        }), ti.b), this.view = {
          ...this.view,
          tutorial: VV
        }, this.wX(), this.pickSeq
      }
      onPlayerY(VV) {
        const GV = Math.floor(VV);
        GV !== this.playerY && (this.playerY = GV, this.view.depth && oi.i.wX(Ai, GV))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(VV) {
        this.view = {
          ...this.view,
          chapters: VV.baf2BookChapters
        }, this.wX()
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
            rows: this.view.rows.map((VV => VV.justFinished ? {
              ...VV,
              justFinished: !1
            } : VV))
          }, this.wX()
        }), 2400)
      }
      wX() {
        oi.i.wX(qi, this.view, !0)
      }
    }

    function ai(VV, GV) {
      return VV.sideCameUpAt > 0 && GV - VV.sideCameUpAt < 2400
    }

    function Bi(VV) {
      return (null === VV.name || mi(VV)) && null === VV.side && null !== VV.chapters
    }

    function mi(VV) {
      var GV;
      return "quest_forgeOngoing" === (null === (GV = VV.name) || void 0 === GV ? void 0 : GV[0])
    }

    function Di(VV) {
      return VV.filter((VV => !Ti.has(VV.key)))
    }

    function Ci(VV) {
      return VV.key.startsWith("stepCraft")
    }

    function Ui(VV, GV) {
      const FV = new Set,
        kV = VV.side ? [...VV.rows, VV.side.row] : VV.rows;
      for (const lV of kV)
        if (!lV.done) {
          !lV.item || GV && !Ci(lV) || FV.add(lV.item);
          for (const [VV, GV, kV] of null !== (iV = lV.chips) && void 0 !== iV ? iV : []) {
            var iV;
            GV < kV && FV.add(VV)
          }
        } return FV
    }

    function Ji(VV) {
      const GV = VV.findIndex((VV => !VV.done && !VV.away));
      return GV >= 0 ? GV : VV.findIndex((VV => !VV.done))
    }

    function Ei(VV, GV) {
      let [FV, kV, iV, lV, fV, KV, yV, IV, dV, XV] = VV;
      return {
        id: GV,
        key: FV,
        params: kV,
        item: iV,
        amount: lV,
        total: fV,
        done: KV,
        chips: null !== yV && void 0 !== yV ? yV : null,
        current: !1,
        away: !0 === IV,
        madeFor: null !== dV && void 0 !== dV ? dV : [],
        also: null !== XV && void 0 !== XV ? XV : [],
        justFinished: !1
      }
    }
    const ui = "baf2QuestItems",
      ri = new Set;
    let Zi = new Set,
      Wi = null;

    function vi(VV) {
      var GV;
      const FV = BV(VV.tutorial),
        kV = FV ? Ui(VV, !0) : ri;
      "inventory" === (null === (GV = Ki.f.topDialog()) || void 0 === GV ? void 0 : GV.menu) ? (Wi = null, (0, Oi.r)(kV)) : Wi = kV;
      const iV = FV ? Ui(VV, !1) : ri;
      (0, wi.d)(iV, Zi) || (Zi = iV, oi.i.wX(ui, Zi))
    }

    function Si() {
      const VV = oi.i.subscribe(qi, vi),
        GV = oi.i.subscribe("appManagerUpdated|menuStack", (VV => {
          "inventory" === (0, yi.x)(VV) && (() => {
            if (Wi) {
              const VV = Wi;
              Wi = null, (0, Oi.r)(VV)
            }
          })()
        }));
      return () => {
        oi.i.unsubscribe(VV), oi.i.unsubscribe(GV)
      }
    }

    function Pi() {
      return (0, Yi.d)(ui, (() => Zi))
    }
    var Hi = FV(65355);
    const ni = [{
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

    function xi(VV, GV) {
      return [`Deposit Seed (${VV})`, {
        item: zG[`${VV} Deposit`],
        amount: GV
      }]
    }
    const si = Object.fromEntries([xi("Coal", 8), xi("Iron", 8), xi("Copper", 8), xi("Gold", 6), xi("Voltite", 4), xi("Uranium", 4)]),
      Ni = "Relay Coil",
      zi = new Map;

    function bi(VV) {
      let GV = zi.get(VV);
      if (!GV) {
        const FV = Math.max(1, VV);
        GV = ni.filter((VV => {
          var GV;
          return FV >= VV.fromTier && FV <= (null !== (GV = VV.untilTier) && void 0 !== GV ? GV : 1 / 0)
        })).map((VV => VV.later && FV >= VV.later.tier ? {
          ...VV,
          weight: VV.later.weight
        } : VV)), zi.set(VV, GV)
      }
      return GV
    }

    function Qi(VV) {
      return bi(VV).some((VV => {
        let {
          item: GV
        } = VV;
        return GV === Ni
      }))
    }

    function Vl(VV, GV) {
      var FV, kV;
      const iV = null !== (FV = null === (kV = ni.find((GV => GV.item === VV))) || void 0 === kV ? void 0 : kV.amount) && void 0 !== FV ? FV : 1;
      return GV && VV === Ni ? 2 * iV : iV
    }

    function Gl(VV) {
      return VV.startsWith("Deposit Seed (")
    }

    function Fl(VV, GV) {
      const FV = bi(VV);
      return GV ? FV.filter((VV => GV(VV.item))) : FV
    }

    function kl(VV) {
      return VV.reduce(((VV, GV) => VV + GV.weight), 0)
    }

    function il(VV, GV) {
      const FV = Fl(VV, GV),
        kV = kl(FV);
      return FV.map((VV => ({
        find: VV,
        chance: VV.weight / kV
      })))
    }
    const ll = 6e4,
      fl = new Intl.NumberFormat("en-US");

    function Kl(VV, GV) {
      const FV = VV >= 10 ? Math.round(VV) : Math.round(10 * VV) / 10;
      return 0 === FV ? "0" : `${GV}${fl.format(FV)}`
    }

    function yl(VV) {
      return VV < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? fl.format(VV) : VV < 1e6 ? `${VV<1e5?Math.floor(VV/100)/10:Math.floor(VV/1e3)}k` : Math.floor(VV / 1e5) / 10 + "M"
    }

    function Il(VV) {
      return VV < 0 ? "\u2212" + -VV : String(VV)
    }

    function dl(VV, GV) {
      const FV = Math.max(1, Math.round(GV));
      if (FV < 60) return VV("buildAFactory2Game:durationSeconds", {
        seconds: String(FV)
      });
      const kV = Math.round(FV / 60);
      if (kV < 60) return VV("buildAFactory2Game:durationMinutes", {
        minutes: String(kV)
      });
      const iV = String(Math.floor(kV / 60));
      return kV % 60 === 0 ? VV("buildAFactory2Game:durationWholeHours", {
        hours: iV
      }) : VV("buildAFactory2Game:durationHours", {
        hours: iV,
        minutes: String(kV % 60)
      })
    }
    var Xl = FV(65357),
      Ml = FV(1444);

    function Ll(VV, GV) {
      return null !== VV && VV > GV + 1
    }

    function jl(VV) {
      const GV = 100 * VV;
      return String(GV <= 0 || GV >= 1 ? Math.round(GV) : Math.max(.1, Math.round(10 * GV) / 10))
    }

    function Rl(VV) {
      let {
        item: GV,
        amount: FV
      } = VV;
      return (0, Ml.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), FV > 1 && (0, Ml.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", FV]
        })]
      })
    }

    function el(VV) {
      let {
        label: GV,
        names: FV
      } = VV;
      const [iV, lV] = (0, kV.useState)(!1), fV = FV.join(" / ");
      return (0, Ml.jsxs)(Ml.Fragment, {
        children: [(0, Ml.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: fV,
          "aria-expanded": iV,
          onClick: () => {
            lV(!iV)
          },
          children: GV
        }), iV && (0, Ml.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: fV
        })]
      })
    }

    function gl(VV) {
      let {
        tier: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), {
        key: kV,
        params: iV
      } = LV(GV, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), lV = FV(`buildAFactory2Game:${kV}`, iV);
      return (0, Ml.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Ml.jsx)(Ri.e, {
          name: "lock"
        }), lV]
      })
    }
    const Yl = (0, kV.createContext)(null);

    function wl() {
      const {
        t: VV
      } = (0, ji.D)(), GV = (0, kV.useContext)(Yl);
      return (0, kV.useEffect)((() => null === GV || void 0 === GV ? void 0 : GV()), [GV]), (0, Ml.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: VV("buildAFactory2Game:recipeForQuest"),
        "aria-label": VV("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function ol(VV) {
      let {
        title: GV,
        count: FV,
        children: iV,
        startOpen: lV = !0
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), [KV, yV] = (0, kV.useState)((() => lV && !(0, Xl.c)())), [IV, dV] = (0, kV.useState)(0), XV = (0, kV.useCallback)((() => (dV((VV => VV + 1)), () => {
        dV((VV => VV - 1))
      })), []);
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2Recipes", {
          Open: KV
        }),
        children: [(0, Ml.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            yV(!KV)
          },
          "aria-expanded": KV,
          children: [fV("buildAFactory2Game:recipesToggle", {
            title: GV,
            count: String(FV)
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: KV ? "\u25be" : "\u25b8"
          })]
        }), KV && (0, Ml.jsxs)(Yl.Provider, {
          value: XV,
          children: [(0, Ml.jsx)("ul", {
            className: "Baf2RecipeList",
            children: iV
          }), IV > 0 && (0, Ml.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Ml.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), fV("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Ol = "buildAFactory2Game:",
      tl = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const ql = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Al = {
        "Uranium Grit": lV,
        "Raw Uranium": lV
      };

    function Tl(VV) {
      var GV;
      return null !== (GV = Al[VV]) && void 0 !== GV ? GV : Math.max(kG(VV), ql[VV] ? kG(ql[VV]) : 1, function(VV) {
        const GV = iV.findIndex((GV => GV.cost.some((GV => GV.item === VV))));
        return GV > lV ? GV : 1
      }(VV))
    }

    function cl(VV, GV) {
      return pl(GV) ? Tl(GV) : function(VV) {
        if (tl.has(VV)) return 1;
        const GV = iV.findIndex((GV => GV.newDeposits.some((GV => {
          let {
            block: FV
          } = GV;
          return FV === VV
        }))));
        return GV < 0 ? 1 : GV + 1
      }(VV)
    }

    function pl(VV) {
      return VV in Al || XV(Tl(VV)) > 0
    }

    function al(VV, GV) {
      return WG(VV, {
        coupled: !1,
        taught: null,
        atomic: KV() && GV >= 11
      }).recipes
    }

    function Bl(VV, GV) {
      const FV = MV(VV, GV, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XV(VV) > 0);
      return "open" === FV || "locked" === FV
    }

    function ml(VV, GV) {
      return VV.map(((VV, FV) => ({
        value: VV,
        idx: FV,
        tier: GV(VV)
      }))).sort(((VV, GV) => VV.tier - GV.tier || VV.idx - GV.idx)).map((VV => {
        let {
          value: GV
        } = VV;
        return GV
      }))
    }

    function Dl(VV, GV, FV) {
      const kV = MV(VV, GV);
      if ("hidden" === kV || "open" === kV) return null;
      if ("teaser" === kV) return {
        tag: {
          translationKey: `${Ol}${FV?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Ol}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const iV = LV(VV, {
          tier: FV ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        lV = LV(VV, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Ol}${iV.key}`,
          params: iV.params
        },
        reason: {
          translationKey: `${Ol}${lV.key}`,
          params: lV.params
        }
      }
    }

    function Cl(VV) {
      return !Gl(VV)
    }

    function Ul(VV) {
      let {
        seconds: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)();
      return (0, Ml.jsx)(ol, {
        title: FV("buildAFactory2Game:recipesCuts", {
          seconds: GV
        }),
        count: 1,
        children: (0, Ml.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ml.jsx)(Rl, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ml.jsx)(Rl, {
            item: "Maple Log",
            amount: 1
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipeName",
            children: FV("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Jl(VV) {
      let {
        fertilised: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)();
      return (0, Ml.jsxs)(ol, {
        title: FV("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Ml.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ml.jsx)(Rl, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ml.jsx)(Rl, {
            item: "Wheat",
            amount: 1
          }), (0, Ml.jsx)(Rl, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipeName",
            children: FV("buildAFactory2Game:recipeField")
          })]
        }), (0, Ml.jsxs)("li", {
          className: di()("Baf2Recipe", {
            InUse: GV
          }),
          children: [(0, Ml.jsx)(Rl, {
            item: "Fertiliser",
            amount: 1
          }), (0, Ml.jsx)("span", {
            className: "Baf2RecipeName",
            children: FV("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function El(VV) {
      let {
        tier: GV,
        seconds: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = function(VV) {
        return VV >= 5 ? LG : MG
      }(GV);
      return (0, Ml.jsx)(ol, {
        title: kV("buildAFactory2Game:recipesBringsUp", {
          seconds: FV
        }),
        count: iV.length,
        children: iV.map((VV => {
          let {
            item: GV,
            chance: FV
          } = VV;
          return (0, Ml.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ml.jsx)(Rl, {
              item: GV,
              amount: 1
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(kV, GV)
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: kV("buildAFactory2Game:recipeChance", {
                percent: jl(FV)
              })
            })]
          }, GV)
        }))
      })
    }

    function ul(VV) {
      let {
        tier: GV,
        seconds: FV,
        noSeeds: kV,
        doubleRelay: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), fV = Pi(), KV = il(GV, kV ? Cl : void 0), yV = kV && il(GV).length > KV.length, IV = Qi(GV);
      return (0, Ml.jsxs)(ol, {
        title: lV("buildAFactory2Game:recipesRecycles", {
          seconds: FV
        }),
        count: KV.length,
        children: [KV.map((VV => {
          let {
            find: GV,
            chance: FV
          } = VV;
          return (0, Ml.jsxs)("li", {
            className: "Baf2Recipe",
            children: [fV.has(GV.item) && (0, Ml.jsx)(wl, {}), (0, Ml.jsx)(Rl, {
              item: GV.item,
              amount: Vl(GV.item, iV)
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(lV, GV.item)
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: lV("buildAFactory2Game:recipeChance", {
                percent: jl(FV)
              })
            })]
          }, GV.item)
        })), yV && (0, Ml.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ml.jsx)("span", {
            className: "Baf2RecipeName",
            children: lV("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), IV && (0, Ml.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ml.jsx)("span", {
            className: "Baf2RecipeName",
            children: lV("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function rl(VV) {
      let {
        tier: GV,
        seconds: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = Object.entries(si).filter((VV => {
        let [, {
          item: FV
        }] = VV;
        return Bl(Tl(FV), GV, pl(FV))
      }));
      return (0, Ml.jsx)(ol, {
        title: kV("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: FV
        }),
        count: iV.length,
        children: iV.map((VV => {
          let [GV, {
            item: FV,
            amount: iV
          }] = VV;
          return (0, Ml.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ml.jsx)(Rl, {
              item: GV,
              amount: 1
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ml.jsx)(Rl, {
              item: FV,
              amount: iV
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(kV, FV)
            })]
          }, GV)
        }))
      })
    }

    function Zl(VV) {
      let {
        tier: GV,
        seconds: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = Pi(), lV = ml(Object.entries(zG).filter((VV => {
        let [FV, kV] = VV;
        return Bl(cl(FV, kV), GV, pl(kV))
      })), (VV => {
        let [GV, FV] = VV;
        return cl(GV, FV)
      }));
      return (0, Ml.jsx)(ol, {
        title: kV("buildAFactory2Game:recipesDigs", {
          seconds: FV
        }),
        count: lV.length,
        children: lV.map((VV => {
          let [FV, lV] = VV;
          const fV = cl(FV, lV),
            KV = fV > GV ? fV : null,
            yV = bG[FV],
            IV = null === KV && iV.has(lV);
          return (0, Ml.jsxs)("li", {
            className: di()("Baf2Recipe", {
              Locked: null !== KV,
              Far: Ll(KV, GV)
            }),
            children: [IV && (0, Ml.jsx)(wl, {}), (0, Ml.jsx)(Rl, {
              item: FV,
              amount: 1
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ml.jsx)(Rl, {
              item: lV,
              amount: 1
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(kV, lV)
            }), void 0 !== yV && (0, Ml.jsx)("span", {
              className: "Baf2RecipeMore",
              children: kV("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / yV)
              })
            }), null !== KV && (0, Ml.jsx)(gl, {
              tier: KV
            })]
          }, FV)
        }))
      })
    }

    function Wl(VV) {
      var GV;
      let {
        def: FV,
        seconds: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)();
      return (0, Ml.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ml.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (GV = FV.fuels) && void 0 !== GV ? GV : []).map((VV => (0, Ml.jsx)(Rl, {
            item: VV,
            amount: 1
          }, VV))), (0, Ml.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ml.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ml.jsx)(Ri.e, {
              name: "bolt"
            }), iV("buildAFactory2Game:recipePower", {
              power: iG(FV.powerMade),
              seconds: kV
            })]
          })]
        })
      })
    }

    function vl(VV) {
      let {
        def: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)();
      return (0, Ml.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ml.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ml.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ml.jsx)(Ri.e, {
              name: "bolt"
            }), FV("buildAFactory2Game:recipeMixer", {
              cryo: Kl((0, lG.D)(GV, GV.cryoMade), "")
            })]
          })
        })
      })
    }

    function Sl(VV) {
      let {
        def: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)();
      return (0, Ml.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ml.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ml.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ml.jsx)(Ri.e, {
              name: "bolt"
            }), FV("buildAFactory2Game:recipeCondenser", {
              power: Kl((0, lG.D)(GV, GV.powerPerOp), ""),
              water: Kl((0, lG.D)(GV, GV.fluidMade), "")
            })]
          })
        })
      })
    }

    function Pl(VV) {
      let {
        kind: GV,
        def: FV,
        input: kV,
        tier: iV,
        noSeeds: lV = !1,
        doubleRelay: fV = !1
      } = VV;
      const KV = String(FV.opMs / 1e3);
      return nG(FV) ? (0, Ml.jsx)(Ul, {
        seconds: KV
      }) : FV.field ? (0, Ml.jsx)(Jl, {
        fertilised: null !== kV
      }) : FV.table ? (0, Ml.jsx)(El, {
        tier: iV,
        seconds: KV
      }) : FV.recycles ? (0, Ml.jsxs)(Ml.Fragment, {
        children: [(0, Ml.jsx)(ul, {
          tier: iV,
          seconds: KV,
          noSeeds: lV,
          doubleRelay: fV
        }), (0, Ml.jsx)(rl, {
          tier: iV,
          seconds: KV
        })]
      }) : HG(FV) ? (0, Ml.jsx)(Zl, {
        tier: iV,
        seconds: KV
      }) : void 0 !== FV.fluidMade ? (0, Ml.jsx)(Sl, {
        def: FV
      }) : void 0 !== FV.cryoMade ? (0, Ml.jsx)(vl, {
        def: FV
      }) : void 0 !== FV.powerMade ? (0, Ml.jsx)(Wl, {
        def: FV,
        seconds: KV
      }) : (0, Ml.jsx)(Hl, {
        kind: GV,
        input: kV,
        tier: iV,
        seconds: KV
      })
    }

    function Hl(VV) {
      let {
        kind: GV,
        input: FV,
        tier: kV,
        seconds: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), fV = Pi(), KV = ml(function(VV) {
        const GV = new Map;
        for (const iV of VV) {
          var FV, kV;
          const VV = [iV.output, iV.outputAmount, iV.inputAmount, null === (FV = iV.bonus) || void 0 === FV ? void 0 : FV.item, null === (kV = iV.bonus) || void 0 === kV ? void 0 : kV.chance].join("|"),
            lV = GV.get(VV);
          lV ? lV.inputs.push(iV.input) : GV.set(VV, {
            inputs: [iV.input],
            inputAmount: iV.inputAmount,
            output: iV.output,
            outputAmount: iV.outputAmount,
            bonus: iV.bonus
          })
        }
        return [...GV.values()]
      }(al(GV, kV).filter(VF)), (VV => Tl(VV.output))).filter((VV => Bl(Tl(VV.output), kV, pl(VV.output))));
      return (0, Ml.jsx)(ol, {
        title: lV("buildAFactory2Game:recipesEach", {
          seconds: iV
        }),
        count: KV.length,
        children: KV.map((VV => {
          const GV = null !== FV && VV.inputs.includes(FV),
            iV = VV.inputs.length > 3 ? [GV ? FV : VV.inputs[0]] : VV.inputs,
            KV = Tl(VV.output) > kV ? Tl(VV.output) : null,
            yV = null === KV && fV.has(VV.output);
          return (0, Ml.jsxs)("li", {
            className: di()("Baf2Recipe", {
              InUse: GV,
              Locked: null !== KV,
              Far: Ll(KV, kV)
            }),
            children: [yV && (0, Ml.jsx)(wl, {}), iV.map(((GV, FV) => (0, Ml.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [FV > 0 && (0, Ml.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Ml.jsx)(Rl, {
                item: GV,
                amount: VV.inputAmount
              })]
            }, GV))), iV.length < VV.inputs.length && (0, Ml.jsx)(el, {
              label: lV("buildAFactory2Game:recipeMore", {
                count: String(VV.inputs.length - iV.length)
              }),
              names: VV.inputs.filter((VV => !iV.includes(VV))).map((VV => (0, Hi.f)(lV, VV)))
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ml.jsx)(Rl, {
              item: VV.output,
              amount: VV.outputAmount
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(lV, VV.output)
            }), VV.bonus && (0, Ml.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [lV("buildAFactory2Game:recipeBonus", {
                percent: jl(VV.bonus.chance)
              }), (0, Ml.jsx)(Rl, {
                item: VV.bonus.item,
                amount: 1
              })]
            }), null !== KV && (0, Ml.jsx)(gl, {
              tier: KV
            })]
          }, `${VV.output}|${VV.inputs[0]}`)
        }))
      })
    }

    function nl(VV) {
      let {
        taught: GV,
        tier: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = Pi(), lV = ml(Object.values(rG), (VV => VV.tier)).filter((VV => Bl(VV.tier, FV)));
      return (0, Ml.jsx)(ol, {
        title: kV("buildAFactory2Game:benchCanMake"),
        count: lV.length,
        startOpen: !1,
        children: lV.map((VV => {
          const lV = VV.tier > FV,
            fV = !lV && iV.has(VV.output);
          return (0, Ml.jsxs)("li", {
            className: di()("Baf2Recipe", {
              InUse: VV.output === GV,
              Locked: lV,
              Far: Ll(lV ? VV.tier : null, FV)
            }),
            children: [fV && (0, Ml.jsx)(wl, {}), (0, Ml.jsx)(Rl, {
              item: VV.output,
              amount: VV.outputAmount
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(kV, VV.output)
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), VV.inputs.map((VV => (0, Ml.jsx)(Rl, {
              item: VV.item,
              amount: VV.amount
            }, VV.item))), lV && (0, Ml.jsx)(gl, {
              tier: VV.tier
            })]
          }, VV.output)
        }))
      })
    }
    var xl, sl, Nl, zl, bl;
    const hl = qG.Generator,
      Ql = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Vf = 1e3 * (null !== (xl = hl.powerMade) && void 0 !== xl ? xl : 0) / hl.opMs,
      Gf = Math.min(...(null !== (sl = hl.fuels) && void 0 !== sl ? sl : []).map((VV => NG[VV]))) / 1e3,
      Ff = qG["Volt Engine"],
      kf = 1e3 * (null !== (Nl = Ff.powerMade) && void 0 !== Nl ? Nl : 0) / Ff.opMs,
      lf = NG[null !== (zl = null === (bl = Ff.fuels) || void 0 === bl ? void 0 : bl[0]) && void 0 !== zl ? zl : ""] / 1e3;

    function ff(VV) {
      let {
        item: GV,
        label: FV,
        value: kV,
        note: iV,
        dim: lV
      } = VV;
      return (0, Ml.jsxs)("li", {
        className: di()("Baf2PowerRow", {
          Dim: lV
        }),
        children: [(0, Ml.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Ml.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Ml.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: FV
          }), iV && (0, Ml.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: iV
          })]
        }), (0, Ml.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: kV
        })]
      })
    }

    function Kf(VV, GV, FV, kV) {
      var iV;
      const lV = void 0 === kV ? qG[VV] : function(VV, GV) {
          if (null === GV) return VV;
          let FV = VG.get(GV);
          return FV || (FV = {
            ...VV,
            powerPerOp: QV(VV, GV),
            farmMob: GV
          }, VG.set(GV, FV)), FV
        }(qG[VV], kV),
        fV = GV && lV.couplable ? DG(lV, FV) : lV;
      return 1e3 * (null !== (iV = fV.powerPerOp) && void 0 !== iV ? iV : 0) / fV.opMs
    }

    function yf(VV) {
      var GV, FV, kV, iV, lV, fV, KV, yV;
      let {
        message: IV
      } = VV;
      const {
        t: dV
      } = (0, ji.D)(), XV = (VV, GV) => dV("buildAFactory2Game:powerPerSecond", {
        rate: Kl(VV, GV)
      }), [MV, LV] = IV.baf2PowerGenerators, jV = IV.baf2PowerGeneratorFuel, RV = IV.baf2PowerSunPanels, eV = null !== (GV = IV.baf2PowerSunShare) && void 0 !== GV ? GV : 1, gV = IV.baf2PowerVaults, YV = IV.baf2PowerUsers, [wV, oV] = null !== (FV = IV.baf2PowerEngines) && void 0 !== FV ? FV : [0, 0], OV = null !== (kV = IV.baf2PowerEngineCells) && void 0 !== kV ? kV : 0, tV = null !== (iV = IV.baf2PowerPads) && void 0 !== iV ? iV : 0, qV = null !== (lV = IV.baf2PowerCharge) && void 0 !== lV ? lV : 0, [AV, TV] = null !== (fV = IV.baf2PowerReactors) && void 0 !== fV ? fV : [0, 0], [cV, pV] = null !== (KV = IV.baf2PowerBatteries) && void 0 !== KV ? KV : [0, 0];
      let aV = dV("buildAFactory2Game:powerEngineCells", {
        amount: String(OV)
      });
      OV > 0 && oV > 0 && (aV = dV("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(OV),
        time: dl(dV, OV * lf / oV)
      }));
      let BV = dV("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(jV)
      });
      jV > 0 && LV > 0 && (BV = dV("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(jV),
        time: dl(dV, jV * Gf / LV)
      }));
      const mV = MV + wV + RV + AV;
      return (0, Ml.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Ml.jsxs)("section", {
          children: [(0, Ml.jsxs)("h3", {
            children: [dV("buildAFactory2Game:powerMaking"), (0, Ml.jsx)("span", {
              children: XV(IV.baf2PowerMadePerS, "+")
            })]
          }), (0, Ml.jsxs)("ul", {
            children: [0 === mV && (0, Ml.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: dV("buildAFactory2Game:powerNoMakers")
            }), MV > 0 && (0, Ml.jsx)(ff, {
              item: "Generator",
              label: `${(0,Hi.f)(dV,"Generator")} \xd7${MV}`,
              note: `${dV("buildAFactory2Game:powerRunning",{amount:String(LV)})} \xb7 ${BV}`,
              value: XV(LV * Vf, "+"),
              dim: 0 === LV
            }), wV > 0 && (0, Ml.jsx)(ff, {
              item: "Volt Engine",
              label: `${(0,Hi.f)(dV,"Volt Engine")} \xd7${wV}`,
              note: `${dV("buildAFactory2Game:powerRunning",{amount:String(oV)})} \xb7 ${aV}`,
              value: XV(oV * kf, "+"),
              dim: 0 === oV
            }), RV > 0 && (0, Ml.jsx)(ff, {
              item: "Solar Panel",
              label: `${(0,Hi.f)(dV,"Solar Panel")} \xd7${RV}`,
              note: dV(eV < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: XV(4 * RV * eV, "+")
            }), AV > 0 && (0, Ml.jsx)(ff, {
              item: "Reactor Frame",
              label: `${dV("buildAFactory2Game:powerReactors")} \xd7${AV}`,
              note: dV("buildAFactory2Game:powerRunning", {
                amount: String(TV)
              }),
              value: XV(null !== (yV = IV.baf2PowerReactorPerS) && void 0 !== yV ? yV : 0, "+"),
              dim: 0 === TV
            })]
          })]
        }), (0, Ml.jsxs)("section", {
          children: [(0, Ml.jsxs)("h3", {
            children: [dV("buildAFactory2Game:powerStorage"), (0, Ml.jsx)("span", {
              children: iG(IV.baf2PowerCap)
            })]
          }), (gV > 0 || cV > 0) && (0, Ml.jsxs)("ul", {
            children: [gV > 0 && (0, Ml.jsx)(ff, {
              item: "Charge Vault",
              label: `${(0,Hi.f)(dV,"Charge Vault")} \xd7${gV}`,
              value: `+${iG(8e3*gV)}`
            }), cV > 0 && (0, Ml.jsx)(ff, {
              item: "Battery Cell",
              label: `${dV("buildAFactory2Game:powerBatteries")} \xd7${cV}`,
              value: `+${iG(pV)}`
            })]
          })]
        }), (0, Ml.jsxs)("section", {
          children: [(0, Ml.jsxs)("h3", {
            children: [dV("buildAFactory2Game:powerUsing"), (0, Ml.jsx)("span", {
              children: XV(IV.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Ml.jsxs)("ul", {
            children: [0 === YV.length && 0 === tV && 0 === qV && (0, Ml.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: dV("buildAFactory2Game:powerNoUsers")
            }), YV.map((VV => {
              let [GV, FV, kV, iV, lV = 1, fV] = VV, KV = FV ? dV(Ql[lV - 1], {
                name: (0, Hi.f)(dV, GV)
              }) : (0, Hi.f)(dV, GV);
              return void 0 !== fV && (KV = dV("buildAFactory2Game:powerFarmName", {
                name: KV,
                mob: dV(zV(fV))
              })), (0, Ml.jsx)(ff, {
                item: GV,
                label: `${KV} \xd7${kV}`,
                note: dV("buildAFactory2Game:powerRunning", {
                  amount: String(iV)
                }),
                value: iV > 0 ? XV(iV * Kf(GV, FV, lV, fV), "\u2212") : dV("buildAFactory2Game:powerIdle"),
                dim: 0 === iV
              }, `${GV}|${FV}|${lV}|${fV}`)
            })), tV > 0 && (0, Ml.jsx)(ff, {
              item: "Charging Pad",
              label: `${(0,Hi.f)(dV,"Charging Pad")} \xd7${tV}`,
              value: dV("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), qV > 0 && (0, Ml.jsx)(ff, {
              item: "Homestead Core",
              label: dV("buildAFactory2Game:powerCharge"),
              value: XV(qV, "\u2212")
            }), IV.baf2PowerStarved > 0 && (0, Ml.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Ml.jsx)(Ri.e, {
                name: "triangle-exclamation"
              }), dV("buildAFactory2Game:powerStarved", {
                amount: String(IV.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var If = FV(7017),
      df = FV(1979),
      Xf = FV(6679);
    class Mf extends Xf.b {}

    function Lf(VV, GV) {
      const FV = () => {
          const FV = VV.get();
          if (!FV || !GV) return FV;
          const [kV, iV, lV] = FV.baf2PowerAt;
          return kV === GV[0] && iV === GV[1] && lV === GV[2] ? FV : null
        },
        [iV, lV] = (0, kV.useState)(FV);
      return (0, kV.useEffect)((() => (lV(FV()), VV.subscribe((() => {
        lV(FV())
      })))), [VV, ...null !== GV && void 0 !== GV ? GV : []]), iV
    }

    function jf(VV) {
      return {
        stored: VV.baf2PowerStored,
        cap: VV.baf2PowerCap,
        madePerS: VV.baf2PowerMadePerS,
        usedPerS: VV.baf2PowerUsedPerS
      }
    }

    function Rf(VV) {
      let {
        stored: GV,
        cap: FV
      } = VV;
      return (0, Ml.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Ml.jsx)("div", {
          style: {
            width: `${Math.min(100,100*GV/Math.max(1,FV))}%`
          }
        })
      })
    }

    function ef(VV) {
      let {
        figures: GV,
        labelled: FV = !1
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = GV.madePerS - GV.usedPerS, {
        text: lV,
        draining: fV
      } = function(VV, GV) {
        let {
          stored: FV,
          cap: kV,
          madePerS: iV,
          usedPerS: lV
        } = GV;
        const fV = iV - lV;
        return FV >= kV ? {
          text: VV("buildAFactory2Game:powerFull"),
          draining: !1
        } : fV > .05 ? {
          text: VV("buildAFactory2Game:powerFullIn", {
            time: dl(VV, (kV - FV) / fV)
          }),
          draining: !1
        } : fV < -.05 ? {
          text: VV("buildAFactory2Game:powerEmptyIn", {
            time: dl(VV, FV / -fV)
          }),
          draining: !0
        } : {
          text: VV("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(kV, GV);
      return (0, Ml.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Ml.jsx)(Rf, {
          stored: GV.stored,
          cap: GV.cap
        }), (0, Ml.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Ml.jsx)("span", {
            children: kV(FV ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: iG(GV.stored),
              cap: iG(GV.cap)
            })
          }), (0, Ml.jsxs)("span", {
            className: di()("Baf2PowerNet", {
              Draining: fV
            }),
            children: [kV("buildAFactory2Game:powerPerSecond", {
              rate: Kl(Math.abs(iV), iV < 0 ? "\u2212" : "+")
            }), " \xb7 ", lV]
          })]
        })]
      })
    }

    function gf(VV) {
      let {
        stored: GV,
        cap: FV,
        rates: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)();
      return kV ? (0, Ml.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ml.jsx)(ef, {
          figures: {
            stored: GV,
            cap: FV,
            madePerS: kV[0],
            usedPerS: kV[1]
          },
          labelled: !0
        })
      }) : (0, Ml.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ml.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Ml.jsx)(Rf, {
            stored: GV,
            cap: FV
          }), (0, Ml.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Ml.jsx)("span", {
              children: iV("buildAFactory2Game:powerStoredLabelled", {
                stored: iG(GV),
                cap: iG(FV)
              })
            })
          })]
        })
      })
    }

    function Yf(VV) {
      let {
        store: GV,
        close: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = Lf(GV);
      return (0, Ml.jsx)(If.d, {
        close: FV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2PowerTitle",
                children: kV("buildAFactory2Game:powerTitle")
              }), (0, Ml.jsx)("p", {
                children: kV("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Ml.jsx)(df.g, {
              onClick: FV
            })]
          }), iV && (0, Ml.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Ml.jsx)(ef, {
              figures: jf(iV)
            }), (0, Ml.jsx)(yf, {
              message: iV
            })]
          })]
        })
      })
    }

    function wf(VV) {
      var GV;
      let {
        kind: FV,
        def: iV,
        PG: lV,
        power: fV,
        stored: KV,
        cap: yV
      } = VV;
      const {
        t: IV
      } = (0, ji.D)(), dV = Lf(fV, lV), [XV, MV] = (0, kV.useState)(!1);
      return (0, Ml.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Ml.jsx)(Pl, {
          kind: FV,
          def: iV,
          input: null,
          tier: null !== (GV = null === dV || void 0 === dV ? void 0 : dV.baf2PowerTier) && void 0 !== GV ? GV : 1
        }), (0, Ml.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: IV("buildAFactory2Game:powerTitle")
        }), dV && (0, Ml.jsx)(ef, {
          figures: jf(dV)
        }), !dV && (0, Ml.jsx)(gf, {
          stored: KV,
          cap: yV,
          rates: null
        }), dV && (0, Ml.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            MV(!XV)
          },
          "aria-expanded": XV,
          children: IV(XV ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), dV && XV && (0, Ml.jsx)(yf, {
          message: dV
        })]
      })
    }
    class of {
      constructor(VV) {
        this.sendMessageToServer = VV, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(VV, GV) {
        this.sendMessageToServer(VV, GV)
      }
      sendIslandEdit(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = FV, this.send(VV, GV), this.islandEdits.count
      }
      syncIslandEdits(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: FV
        } = this, kV = GV - FV.lastAtMs < ti.b;
        FV.count = kV ? Math.max(FV.count, VV) : VV
      }
    }
    const Of = (0, kV.createContext)(null);

    function tf() {
      const VV = (0, kV.useContext)(Of);
      if (!VV) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return VV
    }

    function qf(VV, GV) {
      return null !== GV && void 0 !== GV ? GV : 1 === VV
    }

    function Af(VV, GV) {
      return VV.every((VV => {
        var FV;
        let [kV, , iV] = VV;
        return !qf(iV, null === (FV = GV.get(kV)) || void 0 === FV ? void 0 : FV.tX)
      }))
    }

    function Tf(VV, GV, FV) {
      if (0 === VV.size) return VV;
      const kV = new Map(VV);
      for (const [iV, lV] of VV) {
        const VV = GV.find((VV => {
          let [GV] = VV;
          return GV === iV
        }));
        (!VV || lV.tX === (1 === VV[2]) || lV.atMs < FV) && kV.delete(iV)
      }
      return kV
    }

    function pf(VV) {
      var GV;
      let {
        PG: FV,
        input: iV,
        drops: lV,
        seconds: fV
      } = VV;
      const {
        t: KV
      } = (0, ji.D)(), yV = tf(), [IV, dV] = (0, kV.useState)(new Map);
      (0, kV.useEffect)((() => {
        lV && dV((VV => Tf(VV, lV, Date.now() - ti.b)))
      }), [lV]), (0, kV.useEffect)((() => {
        const VV = function(VV, GV) {
          let FV = null;
          for (const {
              atMs: kV
            }
            of VV.values()) FV = null === FV ? kV : Math.min(FV, kV);
          return null === FV ? null : FV + GV
        }(IV, ti.b);
        if (null === VV || !lV) return;
        const GV = setTimeout((() => {
          dV((VV => Tf(VV, lV, Date.now() - ti.b)))
        }), Math.max(0, VV - Date.now()) + 1);
        return () => {
          clearTimeout(GV)
        }
      }), [IV, lV]);
      const XV = bV(iV),
        MV = null !== XV && null !== lV && Af(lV, IV),
        LV = function(VV, GV, FV) {
          return null === VV || null === GV || Af(GV, FV) ? 0 : xV[HV[VV]]
        }(XV, lV, IV);
      return (0, Ml.jsxs)(ol, {
        title: KV("buildAFactory2Game:farmDropsTitle", {
          seconds: fV
        }),
        count: null !== (GV = null === lV || void 0 === lV ? void 0 : lV.length) && void 0 !== GV ? GV : 0,
        children: [LV > 0 && (0, Ml.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: KV("buildAFactory2Game:farmDropsPower", {
            power: String(LV)
          })
        }), (null === XV || !lV) && (0, Ml.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: KV("buildAFactory2Game:farmDropsEmpty")
        }), MV && (0, Ml.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: KV("buildAFactory2Game:farmDropsAllVoided")
        }), null !== XV && (null === lV || void 0 === lV ? void 0 : lV.map((VV => {
          var GV;
          let [kV, iV, lV] = VV;
          const fV = iV < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            XV = qf(lV, null === (GV = IV.get(kV)) || void 0 === GV ? void 0 : GV.tX);
          return (0, Ml.jsxs)("li", {
            className: di()("Baf2Recipe Baf2FarmDrop", {
              Voided: !XV
            }),
            children: [(0, Ml.jsx)(Rl, {
              item: kV,
              amount: 1
            }), (0, Ml.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Hi.f)(KV, kV)
            }), (0, Ml.jsx)("span", {
              className: "Baf2FarmRate",
              children: KV(fV, {
                amount: String(iV)
              })
            }), (0, Ml.jsx)("button", {
              type: "button",
              className: di()("Baf2FarmToggle SmallTextBold", {
                Kept: XV
              }),
              "aria-pressed": XV,
              onClick: () => {
                dV(new Map(IV).set(kV, {
                  tX: !XV,
                  atMs: Date.now()
                })), yV.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [FV[0], FV[1], FV[2]],
                  baf2FarmVoidItem: kV
                })
              },
              children: KV(XV ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, kV)
        })))]
      })
    }
    var af;
    const Bf = String(null !== (af = qG.Synthesizer.waterPerOp) && void 0 !== af ? af : 0);

    function mf(VV) {
      let {
        PG: GV,
        taught: FV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), lV = tf(), [fV, KV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        null !== fV && FV === fV && KV(null)
      }), [fV, FV]);
      const yV = null !== fV && void 0 !== fV ? fV : FV;
      let IV = iV("buildAFactory2Game:synthPick");
      return null !== yV && (IV = iV("buildAFactory2Game:synthGrows", {
        name: (0, Hi.f)(iV, yV),
        input: (0, Hi.f)(iV, jG),
        water: Bf
      })), (0, Ml.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Ml.jsx)("div", {
          className: di()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === yV
          }),
          children: IV
        }), (0, Ml.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: RG.map(((VV, FV) => {
            const kV = (0, Hi.f)(iV, VV),
              fV = VV === yV;
            return (0, Ml.jsx)("li", {
              children: (0, Ml.jsx)("button", {
                type: "button",
                className: di()("Baf2SynthTile", {
                  Selected: fV
                }),
                title: kV,
                "aria-label": kV,
                "aria-pressed": fV,
                onClick: () => {
                  fV || (KV(VV), lV.send("baf2Synth", {
                    baf2SynthAt: [GV[0], GV[1], GV[2]],
                    baf2SynthChoice: FV
                  }))
                },
                children: (0, Ml.jsx)(ei.e, {
                  itemName: VV,
                  amount: 0
                })
              })
            }, VV)
          }))
        })]
      })
    }
    const Df = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Cf(VV) {
      let {
        kind: GV,
        tier: FV,
        coupled: kV,
        level: iV,
        slot: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), yV = kG(TG);
      if (!kV && null !== FV && FV < yV) return (0, Ml.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Ml.jsx)(Ri.e, {
            name: "lock"
          })
        }), (0, Ml.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: fV("buildAFactory2Game:upgradeLocked")
        }), (0, Ml.jsx)("span", {
          className: "Baf2TierTag",
          children: fV("buildAFactory2Game:tierTag", {
            tier: String(yV)
          })
        })]
      });
      const IV = function(VV, GV) {
          if (KV() && "Crusher" !== VV && null !== GV) {
            if (Uf(pG, GV)) return {
              item: pG,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Uf(cG, GV)) return {
              item: cG,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: TG,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(GV, FV),
        dV = fV(kV ? Df[iV - 1] : IV.emptyKey),
        XV = null !== FV ? function(VV, GV, FV, kV) {
          if (!KV() || !FV || "Crusher" === VV || GV < 10) return null;
          const iV = kG(pG);
          if (kV < 3 && iV > 1 && (2 === kV || GV >= iV)) return {
            tier: iV,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const lV = kG(cG);
          if (1 === kV && lV > 1) return {
            tier: lV,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(GV, FV, kV, iV) : null;
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2UpgradeSocket", {
          Fitted: kV
        }),
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [kV && lV, !kV && (0, Ml.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Ml.jsx)(ei.e, {
              itemName: IV.item,
              amount: 0
            })
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Ml.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: fV("buildAFactory2Game:upgradeTitle")
          }), (0, Ml.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: dV
          }), kV && iV >= 2 && "Crusher" === GV && (0, Ml.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: fV("buildAFactory2Game:couplerCrusherHint")
          }), XV && null !== FV && FV < XV.tier && (0, Ml.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Ml.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Ml.jsx)(Ri.e, {
                name: "lock"
              })
            }), fV(XV.lockedKey), (0, Ml.jsx)("span", {
              className: "Baf2TierTag",
              children: fV("buildAFactory2Game:tierTag", {
                tier: String(XV.tier)
              })
            })]
          }), XV && null !== FV && FV >= XV.tier && (0, Ml.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: fV(XV.nextKey)
          })]
        })]
      })
    }

    function Uf(VV, GV) {
      const FV = kG(VV);
      return FV > 1 && GV >= FV
    }
    var Jf = FV(9791);
    const Ef = (0, lG.D)(qG.Condenser, qG.Condenser.fluidMade),
      uf = .05;
    class rf extends Xf.b {}

    function Zf(VV) {
      return Kl(VV, "")
    }

    function Wf(VV, GV, FV) {
      return VV(GV ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: FV
      })
    }

    function vf(VV, GV, FV, kV) {
      return FV <= uf && kV <= uf ? null : kV <= uf || FV <= uf ? Wf(VV, GV, kV <= uf ? Kl(FV, "+") : Kl(kV, "\u2212")) : VV(GV ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Zf(FV),
        used: Zf(kV)
      })
    }

    function Sf(VV, GV) {
      return Math.min(100, 100 * VV / Math.max(1, GV))
    }

    function Pf(VV) {
      let {
        stored: GV,
        cap: FV,
        netPerS: kV,
        rates: iV,
        cryo: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), KV = function(VV, GV, FV, kV) {
        return FV <= 0 ? VV("buildAFactory2Game:waterNoStorage") : GV >= FV ? VV("buildAFactory2Game:powerFull") : kV > uf ? VV("buildAFactory2Game:powerFullIn", {
          time: dl(VV, (FV - GV) / kV)
        }) : kV < -.05 ? GV <= 0 ? VV("buildAFactory2Game:waterEmpty") : VV("buildAFactory2Game:powerEmptyIn", {
          time: dl(VV, GV / -kV)
        }) : VV("buildAFactory2Game:powerSteady")
      }(fV, GV, FV, kV), yV = FV > 0 && GV < FV && Math.abs(kV) <= uf, IV = fV(lV ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), dV = null !== iV ? `${iV} \xb7 ${KV}` : yV ? IV : `${IV} \xb7 ${KV}`;
      return (0, Ml.jsxs)(Ml.Fragment, {
        children: [(0, Ml.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Ml.jsx)("div", {
            style: {
              width: `${Sf(GV,FV)}%`
            }
          })
        }), (0, Ml.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Ml.jsx)("span", {
            children: FV > 0 && fV("buildAFactory2Game:powerStored", {
              stored: (0, lG.M)(GV),
              cap: (0, lG.M)(FV)
            })
          }), (0, Ml.jsx)("span", {
            className: di()("Baf2WaterNet", {
              Draining: kV < -.05
            }),
            children: dV
          })]
        })]
      })
    }

    function Hf(VV) {
      let {
        water: GV,
        at: FV,
        side: kV = null
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), lV = tf(), [fV, KV, yV] = GV;
      return (0, Ml.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Ml.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: iV(null === kV ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${kV}`)
          }), (0, Ml.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              lV.send(lG.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [FV[0], FV[1], FV[2]],
                baf2WaterOpenCryo: "cryoOut" === kV
              })
            },
            children: iV("buildAFactory2Game:waterDetails")
          })]
        }), (0, Ml.jsx)(Pf, {
          stored: fV,
          cap: KV,
          netPerS: yV,
          rates: Wf(iV, "cryoOut" === kV, Kl(Math.abs(yV), yV < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === kV
        })]
      })
    }

    function nf(VV, GV) {
      var FV, kV, iV;
      const lV = !0 === GV.baf2WaterCryo,
        fV = null !== (FV = null === (kV = GV.baf2WaterMakers.find((VV => VV[0] === (lV ? lG.d : "Condenser")))) || void 0 === kV ? void 0 : kV[1]) && void 0 !== FV ? FV : 0,
        KV = [],
        yV = (GV, FV, kV) => {
          GV > 0 && KV.push(VV(1 === GV ? FV : kV, {
            count: String(GV)
          }))
        };
      return lV ? yV(fV, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : yV(fV, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), yV(null !== (iV = GV.baf2WaterPipes) && void 0 !== iV ? iV : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), yV(GV.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), KV.join(" \xb7 ")
    }

    function xf(VV, GV) {
      if (!0 === GV.baf2WaterCryo) return function(VV, GV) {
        const FV = qG[lG.d];
        switch (GV.baf2WaterThis) {
          case "pipe":
            return {
              text: VV("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: VV("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var kV;
            const [iV, lV] = null !== (kV = GV.baf2WaterThisRates) && void 0 !== kV ? kV : [(0, lG.D)(FV, FV.cryoMade), (0, lG.D)(FV, FV.powerPerOp)];
            return !0 === GV.baf2WaterDriven ? {
              text: VV("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Zf(iV)
              }),
              bad: !1
            } : {
              text: VV("buildAFactory2Game:cryoThisMixer", {
                rate: Zf(iV),
                power: Zf(lV)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: VV("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(VV, GV);
      const FV = !0 === GV.baf2WaterDriven,
        kV = qG.Condenser;
      switch (GV.baf2WaterThis) {
        case "pipe":
          return {
            text: VV("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: VV("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: VV("buildAFactory2Game:waterThisTank", {
              tank: (0, lG.M)(lG.t),
              cap: (0, lG.M)(GV.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var iV;
          const [lV, fV] = null !== (iV = GV.baf2WaterThisRates) && void 0 !== iV ? iV : [Ef, (0, lG.D)(kV, kV.powerPerOp)];
          return FV ? {
            text: VV("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Zf(lV)
            }),
            bad: !1
          } : {
            text: VV("buildAFactory2Game:waterThisCondenser", {
              rate: Zf(lV),
              power: Zf(fV)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: VV("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function sf(VV, GV) {
      const FV = GV.baf2WaterMakers.some((VV => !0 === VV[5]));
      if (!0 === GV.baf2WaterCryo) {
        const kV = GV.baf2WaterUsedPerS - GV.baf2WaterMadePerS,
          iV = FV || kV <= uf ? 0 : (0, lG.C)(kV);
        return 0 === iV ? null : iV > 1 ? VV("buildAFactory2Game:cryoNextMixers", {
          mixers: String(iV)
        }) : VV("buildAFactory2Game:cryoNextOne")
      }
      const kV = FV ? null : function(VV, GV) {
        const FV = GV - VV;
        return FV <= uf ? null : Math.ceil(FV / Ef)
      }(GV.baf2WaterMadePerS, GV.baf2WaterUsedPerS);
      return null === kV ? null : kV > 1 ? VV("buildAFactory2Game:waterNextCondensers", {
        condensers: String(kV)
      }) : VV("buildAFactory2Game:waterNextOne")
    }

    function Nf(VV) {
      let {
        item: GV,
        label: FV,
        note: kV,
        value: iV,
        dim: lV,
        bad: fV
      } = VV;
      return (0, Ml.jsxs)("li", {
        className: di()("Baf2WaterRow", {
          Dim: lV,
          Bad: fV
        }),
        children: [(0, Ml.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Ml.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Ml.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: FV
          }), kV && (0, Ml.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: kV
          })]
        }), (0, Ml.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: iV
        })]
      })
    }

    function zf(VV) {
      return Jf.m[VV] ? VV : "Reactor Port"
    }

    function bf(VV) {
      let {
        message: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), kV = !0 === GV.baf2WaterCryo, iV = (VV, GV) => Wf(FV, kV, Kl(VV, GV));
      return (0, Ml.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Ml.jsxs)("section", {
          children: [(0, Ml.jsxs)("h3", {
            children: [FV("buildAFactory2Game:waterMakes"), (0, Ml.jsx)("span", {
              children: iV(GV.baf2WaterMadePerS, "+")
            })]
          }), (0, Ml.jsxs)("ul", {
            children: [0 === GV.baf2WaterMakers.length && (0, Ml.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FV(kV ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), GV.baf2WaterMakers.map((VV => {
              let [GV, kV, lV, fV, KV, yV] = VV;
              const IV = FV("buildAFactory2Game:powerRunning", {
                amount: String(lV)
              });
              let dV = KV > 0 ? FV("buildAFactory2Game:waterMakerPower", {
                running: IV,
                power: Zf(KV)
              }) : IV;
              return yV && (dV = FV(0 === lV && fV <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Ml.jsx)(Nf, {
                item: GV,
                label: `${(0,Hi.f)(FV,GV)} \xd7${kV}`,
                note: dV,
                value: lV > 0 || yV && fV > 0 ? iV(fV, "+") : FV("buildAFactory2Game:powerIdle"),
                dim: 0 === lV && !yV,
                bad: yV
              }, GV)
            }))]
          })]
        }), (0, Ml.jsxs)("section", {
          children: [(0, Ml.jsxs)("h3", {
            children: [FV("buildAFactory2Game:waterUses"), (0, Ml.jsx)("span", {
              children: iV(GV.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Ml.jsxs)("ul", {
            children: [0 === GV.baf2WaterUsers.length && (0, Ml.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: FV(kV ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), GV.baf2WaterUsers.map((VV => {
              let [GV, kV, lV, fV] = VV;
              const KV = Jf.m[GV] ? (0, Hi.f)(FV, GV) : GV;
              return (0, Ml.jsx)(Nf, {
                item: zf(GV),
                label: kV > 1 ? `${KV} \xd7${kV}` : KV,
                note: fV ? FV("buildAFactory2Game:waterPortFirst") : void 0,
                value: lV > 0 ? iV(lV, "\u2212") : FV("buildAFactory2Game:powerIdle"),
                dim: 0 === lV
              }, GV)
            }))]
          })]
        })]
      })
    }

    function hf(VV) {
      var GV, FV, kV, iV, lV;
      let {
        store: fV,
        close: KV
      } = VV;
      const {
        t: yV
      } = (0, ji.D)(), IV = (0, Xf.f)(fV), dV = null !== (GV = null === IV || void 0 === IV ? void 0 : IV.baf2WaterStored) && void 0 !== GV ? GV : 0, XV = null !== (FV = null === IV || void 0 === IV ? void 0 : IV.baf2WaterCap) && void 0 !== FV ? FV : 0, MV = null !== (kV = null === IV || void 0 === IV ? void 0 : IV.baf2WaterMadePerS) && void 0 !== kV ? kV : 0, LV = null !== (iV = null === IV || void 0 === IV ? void 0 : IV.baf2WaterUsedPerS) && void 0 !== iV ? iV : 0, jV = null !== (lV = null === IV || void 0 === IV ? void 0 : IV.baf2WaterNetPerS) && void 0 !== lV ? lV : MV - LV, RV = IV && xf(yV, IV), eV = IV && sf(yV, IV), gV = !0 === (null === IV || void 0 === IV ? void 0 : IV.baf2WaterCryo);
      return (0, Ml.jsx)(If.d, {
        close: KV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== IV && XV <= 0 ? (0, Ml.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Ml.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Ml.jsx)(ei.e, {
                  itemName: gV ? iF.d : lG.o,
                  amount: 0
                })
              }), (0, Ml.jsxs)("div", {
                children: [(0, Ml.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: yV(gV ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), IV && (0, Ml.jsx)("p", {
                  children: nf(yV, IV)
                })]
              })]
            }), (0, Ml.jsx)(df.g, {
              onClick: KV
            })]
          }), IV && RV && (0, Ml.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Ml.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Ml.jsx)(Pf, {
                stored: dV,
                cap: XV,
                netPerS: jV,
                cryo: gV,
                rates: vf(yV, gV, MV, LV)
              })
            }), (0, Ml.jsx)("div", {
              className: di()("Baf2WaterThis", {
                Bad: RV.bad
              }),
              children: RV.text
            }), IV.baf2WaterDriven && (0, Ml.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Ml.jsx)(Ri.e, {
                name: "bolt"
              }), yV(gV ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), eV && (0, Ml.jsx)("p", {
              className: "Baf2WaterNext",
              children: eV
            }), (0, Ml.jsx)(bf, {
              message: IV
            })]
          })]
        })
      })
    }

    function Qf(VV) {
      let {
        requests: GV,
        children: FV
      } = VV;
      return (0, Ml.jsx)(Of.Provider, {
        value: GV,
        children: (0, Ml.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: VV => {
            VV.repeat && "Enter" === VV.key && (VV.preventDefault(), VV.stopPropagation())
          },
          children: FV
        })
      })
    }
    class VK {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(VV, GV) {
        const FV = this.get(VV);
        FV && null === GV.opLeftMs && null === GV.fuelLeftMs && GV.status === FV.status ? GV = {
          ...GV,
          opLeftMs: FV.opLeftMs,
          fuelLeftMs: FV.fuelLeftMs,
          burning: FV.burning
        } : this.updates++, this.pos = VV, this.view = GV;
        for (const kV of this.listeners) kV()
      }
      get(VV) {
        return null !== this.pos && this.pos[0] === VV[0] && this.pos[1] === VV[1] && this.pos[2] === VV[2] ? this.view : null
      }
      forget(VV) {
        null !== this.get(VV) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }

    function GK(VV, GV, FV, kV) {
      return "noFuel" === GV && kV && !sG(qG[VV]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === GV && !0 === (null === FV || void 0 === FV ? void 0 : FV.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === GV && !0 === (null === FV || void 0 === FV ? void 0 : FV.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === GV && !0 === (null === FV || void 0 === FV ? void 0 : FV.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === GV && !0 === (null === FV || void 0 === FV ? void 0 : FV.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : FK(GV, FV) ? "buildAFactory2Game:machineStatus_noInputShort" : function(VV, GV) {
        const FV = qG[VV];
        if ("noFuel" === GV && void 0 !== FV.fuels) return sG(FV) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (FV.mobFarm && ("noInput" === GV || "badInput" === GV)) return `buildAFactory2Game:machineStatus_${GV}MobFarm`;
        if ("outputFull" === GV && (void 0 !== FV.table || FV.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === GV && EG(FV)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== FV.cryoMade && ("noInput" === GV || "noOutlet" === GV || "fluidFull" === GV)) return `buildAFactory2Game:machineStatus_${GV}Mixer`;
        return `buildAFactory2Game:machineStatus_${GV}`
      }(VV, GV)
    }

    function FK(VV, GV) {
      return "noInput" === VV && null !== GV && void 0 !== GV && GV.input && GV.inputShort ? {
        input: GV.input,
        short: GV.inputShort
      } : null
    }

    function kK(VV) {
      return Xi(VV) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== VV.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function iK(VV) {
      const GV = (0, SV.cd)(VV);
      return `Baf2Pane Baf2Pane${GV.charAt(0).toUpperCase()}${GV.slice(1)}`
    }

    function lK(VV, GV) {
      const [FV, iV] = (0, kV.useState)((() => VV.get(GV)));
      return (0, kV.useEffect)((() => {
        iV(VV.get(GV));
        const FV = VV.subscribe((() => {
          iV(VV.get(GV))
        }));
        return () => {
          FV(), VV.forget(GV)
        }
      }), [VV, ...GV]), FV
    }

    function fK(VV, GV, FV, kV) {
      const iV = qG[VV],
        lV = GV && iV.couplable ? DG(iV, FV) : iV,
        fV = null !== kV && HG(lV) ? function(VV, GV) {
          var FV;
          return null !== (FV = null !== GV && HG(VV) ? bG[GV] : void 0) && void 0 !== FV ? FV : VV.opMs
        }(lV, hG(kV)) : lV.opMs;
      return fV === lV.opMs ? lV : {
        ...lV,
        opMs: fV
      }
    }

    function KK(VV) {
      let {
        running: GV,
        opMs: FV,
        opLeftMs: kV,
        updateCount: iV
      } = VV;
      return (0, Ml.jsx)("div", {
        className: di()("Baf2MachineProgress", {
          Running: GV
        }),
        children: (0, Ml.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: FV / 1e3 + "s",
            animationDelay: null === kV ? void 0 : (kV - FV) / 1e3 + "s"
          }
        }, iV)
      })
    }

    function yK(VV) {
      let {
        running: GV,
        leftMs: FV,
        periodMs: kV,
        updateCount: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), fV = Math.min(Math.max(null !== FV && void 0 !== FV ? FV : 0, 0), kV), KV = GV && fV > 0, yV = lV("buildAFactory2Game:machineBarFuel");
      return (0, Ml.jsx)("div", {
        className: di()("Baf2FuelBurn", {
          Draining: KV
        }),
        role: "img",
        title: yV,
        "aria-label": yV,
        children: (0, Ml.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: KV ? {
            animationDuration: kV / 1e3 + "s",
            animationDelay: (fV - kV) / 1e3 + "s"
          } : {
            transform: `scaleY(${fV/kV})`
          }
        }, iV)
      })
    }

    function IK(VV, GV, FV) {
      let [kV, iV] = FV;
      const lV = 1 !== kV ? Li(GV) : null;
      return {
        amount: kV,
        have: iV,
        item: VV(lV || (0, Hi.b)(GV))
      }
    }

    function dK(VV) {
      return HG(VV) ? "buildAFactory2Game:machineBarMining" : nG(VV) ? "buildAFactory2Game:machineBarCutting" : void 0 !== VV.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function XK(VV) {
      var GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV, LV, jV, RV, eV, gV, YV, wV;
      let {
        kind: oV,
        PG: OV,
        store: tV,
        power: qV,
        renderSlot: AV
      } = VV;
      const {
        t: TV
      } = (0, ji.D)(), cV = lK(tV, OV), pV = qG[oV], aV = null !== (GV = null === cV || void 0 === cV ? void 0 : cV.coupled) && void 0 !== GV && GV, BV = null !== (FV = null === cV || void 0 === cV ? void 0 : cV.couplerLevel) && void 0 !== FV ? FV : 1, mV = fK(oV, aV, BV, null !== (kV = null === cV || void 0 === cV || null === (iV = cV.dug) || void 0 === iV ? void 0 : iV.item) && void 0 !== kV ? kV : null), DV = null !== (lV = null === cV || void 0 === cV ? void 0 : cV.status) && void 0 !== lV ? lV : null, CV = null !== (fV = null === cV || void 0 === cV ? void 0 : cV.power) && void 0 !== fV ? fV : null, UV = null !== (KV = null === cV || void 0 === cV ? void 0 : cV.opLeftMs) && void 0 !== KV ? KV : null, JV = null !== (yV = null === cV || void 0 === cV ? void 0 : cV.dug) && void 0 !== yV ? yV : null, EV = null !== JV && HG(pV) ? bG[null !== (IV = hG(JV.item)) && void 0 !== IV ? IV : ""] : void 0, uV = void 0 === EV ? null : 6e4 / EV, rV = null !== (dV = null === cV || void 0 === cV ? void 0 : cV.powerCap) && void 0 !== dV ? dV : 4e3, ZV = null !== (XV = null === cV || void 0 === cV ? void 0 : cV.tier) && void 0 !== XV ? XV : null, WV = void 0 !== mV.powerMade, vV = null !== pV.fuelSlot ? AV(pV.fuelSlot) : null, SV = mG(pV), PV = !aV && !0 === (null === cV || void 0 === cV ? void 0 : cV.fuelFed), HV = !aV && !0 === (null === cV || void 0 === cV ? void 0 : cV.fuelFeeds), nV = null !== pV.fuelSlot && !aV, xV = null !== (MV = null === cV || void 0 === cV ? void 0 : cV.fuelLeftMs) && void 0 !== MV ? MV : null, sV = function(VV, GV, FV) {
        var kV;
        const iV = null === GV ? void 0 : NG[GV];
        return Math.max(null !== (kV = null !== iV && void 0 !== iV ? iV : FV) && void 0 !== kV ? kV : 0, VV.opMs)
      }(mV, null !== (LV = null === cV || void 0 === cV ? void 0 : cV.burning) && void 0 !== LV ? LV : null, xV), NV = null !== (jV = null === cV || void 0 === cV ? void 0 : cV.fuelKeep) && void 0 !== jV ? jV : null, zV = null === DV ? null : GK(oV, DV, cV, PV), bV = null === DV ? null : FK(DV, cV);
      return (0, Ml.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ml.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: TV((0, Hi.b)(oV))
          }), JV && (0, Ml.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [TV("Tree Cutter" === oV ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Ml.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ml.jsx)(ei.e, {
                itemName: JV.item,
                amount: 0
              })
            }), (0, Ml.jsx)(gi.c, {
              text: JV.name
            })]
          }), null !== uV && (0, Ml.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: TV("buildAFactory2Game:machineDigsFixed", {
              perMin: String(uV)
            })
          }), (null === cV || void 0 === cV ? void 0 : cV.field) && (0, Ml.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Ml.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ml.jsx)(ei.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), TV("buildAFactory2Game:machineField", {
              planted: String(cV.field[0]),
              ripe: String(cV.field[1])
            })]
          }), (0, Ml.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ml.jsxs)("div", {
              className: di()("Baf2MachineColumn", {
                Baf2Burns: nV
              }),
              children: [null !== mV.inputSlot && (0, Ml.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Ml.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: TV(kK(mV))
                }), AV(mV.inputSlot)]
              }), null !== pV.fuelSlot && !aV && (0, Ml.jsxs)("div", {
                className: di()("Baf2MachineSlot", {
                  Baf2FuelFed: PV
                }),
                children: [(0, Ml.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [PV && (0, Ml.jsx)(Ri.e, {
                    name: "fire"
                  }), TV("buildAFactory2Game:machineFuel")]
                }), (0, Ml.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Ml.jsx)(yK, {
                    running: "running" === DV,
                    leftMs: xV,
                    periodMs: sV,
                    updateCount: tV.updateCount
                  }), vV]
                })]
              }), null !== pV.fuelSlot && aV && (0, Ml.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Ml.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: TV("buildAFactory2Game:machineFuel")
                }), (0, Ml.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: TV("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": TV("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Ml.jsx)(Ri.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Ml.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Ml.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: TV(dK(mV))
              }), (0, Ml.jsx)(KK, {
                running: "running" === DV,
                opMs: mV.opMs,
                opLeftMs: UV,
                updateCount: tV.updateCount
              })]
            }), mV.outputSlots.length > 0 && (0, Ml.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ml.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: TV("buildAFactory2Game:machineOutput")
              }), (0, Ml.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: mV.outputSlots.map((VV => (0, Ml.jsx)("div", {
                  children: AV(VV)
                }, VV)))
              })]
            }), null !== CV && WV && (0, Ml.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Ml.jsx)("div", {
                style: {
                  height: 100 * CV / rV + "%"
                }
              })
            })]
          }), nV && null !== NV && (0, Ml.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ml.jsx)(Ri.e, {
              name: "arrows-rotate"
            }), TV(nG(mV) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(NV)
            })]
          }), (PV || HV) && (0, Ml.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ml.jsx)(Ri.e, {
              name: "fire"
            }), TV(PV ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), pV.couplable && (0, Ml.jsx)(Cf, {
            kind: oV,
            tier: ZV,
            coupled: aV,
            level: BV,
            slot: SV === pV.fuelSlot ? vV : null !== SV ? AV(SV) : null
          }), null !== CV && !WV && !0 === (null === cV || void 0 === cV ? void 0 : cV.reactorPowered) && (0, Ml.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: TV("buildAFactory2Game:machineReactorPowered")
          }), null !== CV && !WV && !0 !== (null === cV || void 0 === cV ? void 0 : cV.reactorPowered) && (0, Ml.jsx)(gf, {
            stored: CV,
            cap: rV,
            rates: null !== (RV = null === cV || void 0 === cV ? void 0 : cV.powerRates) && void 0 !== RV ? RV : null
          }), (null === cV || void 0 === cV ? void 0 : cV.water) && (0, Ml.jsx)(Hf, {
            water: cV.water,
            at: OV,
            side: cV.cryo ? "waterIn" : null
          }), (null === cV || void 0 === cV ? void 0 : cV.cryo) && (0, Ml.jsx)(Hf, {
            water: cV.cryo,
            at: OV,
            side: "cryoOut"
          }), null !== cV && void 0 !== cV && cV.inertCoupler ? (0, Ml.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: TV("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Hi.f)(TV, cV.inertCoupler)
            })
          }) : null !== zV && (0, Ml.jsx)("div", {
            className: di()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== DV
            }),
            children: TV(zV, bV ? IK(TV, bV.input, bV.short) : void 0)
          })]
        }), (0, Ml.jsxs)("div", {
          className: di()("Baf2MachineSide", {
            Baf2SynthSide: EG(pV)
          }),
          children: [EG(pV) && (0, Ml.jsx)(mf, {
            PG: OV,
            taught: null !== (eV = null === cV || void 0 === cV ? void 0 : cV.taught) && void 0 !== eV ? eV : null
          }, OV.join(",")), WV && (0, Ml.jsx)(wf, {
            kind: oV,
            def: mV,
            PG: OV,
            power: qV,
            stored: null !== CV && void 0 !== CV ? CV : 0,
            cap: rV
          }), hV(pV) && (0, Ml.jsx)(pf, {
            PG: OV,
            input: null !== (gV = null === cV || void 0 === cV ? void 0 : cV.input) && void 0 !== gV ? gV : null,
            drops: null !== (YV = null === cV || void 0 === cV ? void 0 : cV.farm) && void 0 !== YV ? YV : null,
            seconds: String(mV.opMs / 1e3)
          }), !WV && !hV(pV) && !EG(pV) && (0, Ml.jsx)(Pl, {
            kind: oV,
            def: mV,
            input: null !== (wV = null === cV || void 0 === cV ? void 0 : cV.input) && void 0 !== wV ? wV : null,
            tier: null !== ZV && void 0 !== ZV ? ZV : 1,
            noSeeds: !0 === (null === cV || void 0 === cV ? void 0 : cV.noSeeds),
            doubleRelay: !0 === (null === cV || void 0 === cV ? void 0 : cV.doubleRelay)
          })]
        })]
      })
    }

    function MK(VV, GV, FV, kV) {
      var iV;
      const lV = qG[VV],
        fV = [lV.inputSlot, lV.fuelSlot, ...null !== (iV = lV.inputSlots) && void 0 !== iV ? iV : []].filter((VV => null !== VV));
      return {
        render: iV => {
          let {
            PG: lV,
            renderSlot: fV
          } = iV;
          return (0, Ml.jsx)(Qf, {
            requests: kV,
            children: (0, Ml.jsx)(XK, {
              kind: VV,
              PG: lV,
              store: GV,
              power: FV,
              renderSlot: fV
            })
          })
        },
        quickMoveRange: fV.length > 0 ? [Math.min(...fV), Math.max(...fV) + 1] : [0, 0],
        className: iK(VV)
      }
    }
    const LK = "Assembler";

    function jK(VV) {
      var GV, FV, kV, iV, lV, fV, KV, yV, IV;
      let {
        PG: dV,
        store: XV,
        renderSlot: MV
      } = VV;
      const {
        t: LV
      } = (0, ji.D)(), jV = lK(XV, dV), RV = null !== (GV = null === jV || void 0 === jV ? void 0 : jV.tier) && void 0 !== GV ? GV : 1, eV = null !== (FV = null === jV || void 0 === jV ? void 0 : jV.taught) && void 0 !== FV ? FV : null, gV = WG(LK, {
        coupled: !1,
        taught: eV
      }), YV = null !== (kV = gV.bench) && void 0 !== kV ? kV : null, wV = null !== (iV = null === jV || void 0 === jV ? void 0 : jV.status) && void 0 !== iV ? iV : null, oV = null !== (lV = null === jV || void 0 === jV ? void 0 : jV.power) && void 0 !== lV ? lV : null, OV = null !== (fV = null === jV || void 0 === jV ? void 0 : jV.powerCap) && void 0 !== fV ? fV : 4e3;
      return (0, Ml.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ml.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: LV((0, Hi.b)(LK))
          }), YV && (0, Ml.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [LV("buildAFactory2Game:benchMakes"), (0, Ml.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Ml.jsx)(ei.e, {
                itemName: YV.output,
                amount: 0
              })
            }), (null === jV || void 0 === jV ? void 0 : jV.taughtName) && (0, Ml.jsx)(gi.c, {
              text: jV.taughtName
            }), YV.outputAmount > 1 && (0, Ml.jsxs)("span", {
              children: ["\xd7", YV.outputAmount]
            })]
          }), !YV && (0, Ml.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: LV("buildAFactory2Game:benchTeachHint")
          }), (0, Ml.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ml.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (KV = gV.inputSlots) && void 0 !== KV ? KV : []).map(((VV, GV) => {
                const FV = null === YV || void 0 === YV ? void 0 : YV.inputs[GV];
                return (0, Ml.jsxs)("div", {
                  className: di()("Baf2BenchInput", {
                    Spare: !FV
                  }),
                  children: [(0, Ml.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [MV(VV), FV && (0, Ml.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Ml.jsx)(ei.e, {
                        itemName: FV.item,
                        amount: 0
                      })
                    })]
                  }), (0, Ml.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: FV ? `\xd7${FV.amount}` : "\xa0"
                  })]
                }, VV)
              }))
            }), (0, Ml.jsx)(KK, {
              running: "running" === wV,
              opMs: gV.opMs,
              opLeftMs: null !== (yV = null === jV || void 0 === jV ? void 0 : jV.opLeftMs) && void 0 !== yV ? yV : null,
              updateCount: XV.updateCount
            }), (0, Ml.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ml.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: LV("buildAFactory2Game:machineOutput")
              }), (0, Ml.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: gV.outputSlots.map((VV => (0, Ml.jsx)("div", {
                  children: MV(VV)
                }, VV)))
              })]
            })]
          }), null !== oV && (0, Ml.jsx)(gf, {
            stored: oV,
            cap: OV,
            rates: null !== (IV = null === jV || void 0 === jV ? void 0 : jV.powerRates) && void 0 !== IV ? IV : null
          }), null !== wV && (0, Ml.jsx)("div", {
            className: di()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== wV
            }),
            children: LV(GK(LK, wV, jV, !1))
          }), YV && YV.inputs.length > 1 && (0, Ml.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: LV("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Ml.jsx)(nl, {
            taught: eV,
            tier: RV
          }), YV && (0, Ml.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: LV("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function RK(VV) {
      var GV;
      const FV = null !== (GV = qG[LK].inputSlots) && void 0 !== GV ? GV : [];
      return {
        render: GV => {
          let {
            PG: FV,
            renderSlot: kV
          } = GV;
          return (0, Ml.jsx)(jK, {
            PG: FV,
            store: VV,
            renderSlot: kV
          })
        },
        quickMoveRange: [Math.min(...FV), Math.max(...FV) + 1],
        className: iK(LK)
      }
    }
    var eK = FV(116),
      gK = FV(1472),
      YK = FV(3972);
    const wK = 600,
      oK = .5,
      OK = 4,
      tK = 1200,
      qK = 140,
      AK = 100,
      TK = 32,
      cK = 16,
      pK = 100.5,
      aK = 90,
      BK = 1.5,
      mK = 50;

    function DK(VV) {
      switch (oF(VV)) {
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
    const CK = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function UK(VV) {
      const GV = Math.ceil(60 * VV / AK);
      return {
        fuel: Math.max(TK, GV),
        waste: Math.max(cK, GV)
      }
    }

    function JK(VV, GV, FV) {
      const [kV, iV, lV] = [VV - 2, GV - 2, FV - 2];
      return 2 * (kV * iV + iV * lV + lV * kV) * qK
    }

    function EK(VV, GV, FV) {
      return Math.max(0, VV - 2) * Math.max(0, GV - 2) * Math.max(0, FV - 2)
    }

    function uK(VV, GV) {
      const [FV, kV, iV] = VV, lV = FV * kV * iV, fV = new Float32Array(lV);
      let KV = 0,
        yV = 0,
        IV = 0,
        dV = 0,
        XV = 0;
      const MV = (VV, lV, fV) => VV < 0 || VV >= FV || lV < 0 || lV >= kV || fV < 0 || fV >= iV ? 0 : GV[(lV * iV + fV) * FV + VV];
      for (let eV = 0; eV < kV; eV++)
        for (let VV = 0; VV < iV; VV++)
          for (let kV = 0; kV < FV; kV++) {
            const lV = (eV * iV + VV) * FV + kV,
              LV = GV[lV];
            if (1 === LV) {
              KV++;
              let GV = 0;
              for (const [FV, iV, lV] of CK) {
                const fV = MV(kV + FV, eV + iV, VV + lV);
                1 !== fV && 2 !== fV || GV++
              }
              fV[lV] = wK * (1 + oK * Math.min(GV, OK)), dV += fV[lV]
            } else if (2 === LV) yV++;
            else if (3 === LV) {
              IV++;
              CK.some((GV => {
                let [FV, iV, lV] = GV;
                return 1 === MV(kV + FV, eV + iV, VV + lV)
              })) && (XV += tK)
            }
          }
      const LV = JK(FV + 2, kV + 2, iV + 2),
        jV = Math.min(dV, XV, LV),
        RV = KV > 0 ? dV * AK / KV : 0;
      return {
        rods: KV,
        graphite: yV,
        channels: IV,
        fuelHeat: dV,
        cooling: XV,
        size: LV,
        max: jV,
        vol: lV,
        powerPerUnit: RV,
        pelletsPerMin: RV > 0 ? jV / RV * 60 : 0,
        waterPerS: jV * lG.q,
        rodHeat: fV
      }
    }
    const rK = 0,
      ZK = 1,
      WK = 6,
      vK = 7,
      SK = 8;

    function PK(VV, GV) {
      const [FV, kV, iV] = VV, lV = new Uint8Array(FV * kV * iV), fV = (VV, lV, fV) => VV < 0 || VV >= FV || lV < 0 || lV >= kV || fV < 0 || fV >= iV ? 0 : GV[(lV * iV + fV) * FV + VV];
      for (let KV = 0; KV < kV; KV++)
        for (let VV = 0; VV < iV; VV++)
          for (let kV = 0; kV < FV; kV++) {
            const yV = (KV * iV + VV) * FV + kV,
              IV = GV[yV];
            if (1 === IV) {
              let GV = 0;
              for (const [FV, iV, lV] of CK) {
                const yV = fV(kV + FV, KV + iV, VV + lV);
                GV += 1 === yV || 2 === yV ? 1 : 0
              }
              lV[yV] = ZK + Math.min(GV, OK)
            } else if (3 === IV) {
              const GV = CK.some((GV => {
                let [FV, iV, lV] = GV;
                return 1 === fV(kV + FV, KV + iV, VV + lV)
              }));
              lV[yV] = GV ? WK : vK
            } else 2 === IV && (lV[yV] = SK)
          }
      return lV
    }

    function HK(VV) {
      return VV.fuelHeat <= VV.cooling && VV.fuelHeat <= VV.size ? "fuel" : VV.cooling <= VV.size ? "cooling" : "size"
    }
    const nK = aK;

    function xK(VV, GV, FV) {
      return Math.round(VV * GV * FV * 25e3 * (1 + .25 * (Math.min(VV, GV, FV) - 2)))
    }

    function sK(VV) {
      return Math.max(0, Math.min(lG.h, VV))
    }

    function NK(VV, GV, FV) {
      const kV = GV * sK(FV);
      return VV <= 0 ? 0 : kV > 0 ? Math.min(200, 100 * VV / kV) : 200
    }

    function zK(VV, GV) {
      const FV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? BK : 1;
      return Math.min(VV.fuelHeat * FV, VV.cooling * sK(GV), VV.size * FV)
    }

    function bK(VV) {
      return 2 + VV / 10
    }
    const hK = "buildAFactory2Game:";

    function QK(VV) {
      var GV;
      return null !== (GV = VV.baf2RxMood) && void 0 !== GV ? GV : function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const FV = [
          ["calm", 50],
          ["warm", nK],
          ["hot", pK]
        ];
        for (const [kV, iV] of FV)
          if (VV < iV + (kV === GV ? 3 : 0)) return kV;
        return "alarm"
      }(VV.baf2RxHeat)
    }
    const Vy = 120;

    function Gy(VV) {
      const GV = VV.baf2RxState;
      if ("running" === GV && VV.baf2RxHeat > pK) return {
        label: `${hK}rxState_tooHot`,
        tone: "bad",
        fix: `${hK}rxFix_tooHot`
      };
      switch (GV) {
        case "running":
          return {
            label: `${hK}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${hK}rxState_idle`, tone: "off", fix: `${hK}rxFix_idle`
          };
        case "scram":
          return {
            label: `${hK}rxState_scram`, tone: "off", fix: VV.baf2RxHeat < mK ? `${hK}rxFix_scramCool` : `${hK}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${hK}rxState_${GV}`, tone: "off", fix: `${hK}rxFix_${GV}`
          };
        case "melted":
          return {
            label: `${hK}rxState_melted`, tone: "bad", fix: `${hK}rxFix_melted`
          };
        default:
          return {
            label: `${hK}rxState_${GV}`, tone: "warn", fix: `${hK}rxFix_${GV}`
          }
      }
    }

    function Fy(VV) {
      const [GV, FV, kV] = VV.baf2RxStats;
      return {
        fuelHeat: GV,
        cooling: FV * (VV.baf2RxCryo ? Math.max(1, sK(VV.baf2RxWater / 100)) : 1),
        size: kV
      }
    }

    function ky(VV) {
      var GV;
      const FV = "idle" === VV.baf2RxState || "running" === VV.baf2RxState && VV.baf2RxHeat <= pK || "scram" === VV.baf2RxState && VV.baf2RxHeat < mK;
      if (0 === (VV.baf2RxFlags & vV) || !VV.baf2RxFormed || !FV) return null;
      const {
        fuelHeat: kV,
        cooling: iV,
        size: lV
      } = Fy(VV), fV = Math.min(kV, iV, lV), KV = HK({
        fuelHeat: kV,
        cooling: iV,
        size: lV
      }), yV = "cooling" === KV && !0 === VV.baf2RxCryoOpen && !VV.baf2RxCryo, IV = null !== (GV = VV.baf2RxCells) && void 0 !== GV ? GV : "", dV = ("fuel" === KV || "cooling" === KV && !0 === VV.baf2RxCryo) && IV.length > 0 && !IV.includes(String(0)), XV = yV ? "Cryo" : "scram" === VV.baf2RxState ? "Off" : "";
      return fV < 12e3 ? {
        key: `${hK}rxGrow_${dV?"full":KV}${XV}`,
        amount: fV
      } : null
    }

    function iy(VV, GV) {
      return VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
    }

    function ly(VV) {
      return [...VV].sort(((VV, GV) => Number(GV[2] < GV[1]) - Number(VV[2] < VV[1])))
    }

    function fy(VV, GV) {
      return GV.some((GV => {
        let [FV, kV] = GV;
        return !(kV <= 0) && ["edge", "cap", "wall", "inside"].some((GV => FV === NF(VV, GV)))
      }))
    }

    function Ky(VV, GV, FV) {
      const kV = VV.baf2RxFuel - VV.baf2RxPu > 0 ? FV : 0;
      return {
        full: VV.baf2RxWaste > GV - 3,
        fullInS: kV > 0 ? Math.max(0, GV - VV.baf2RxWaste) / kV : null
      }
    }
    const yy = {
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

    function Iy(VV) {
      return dy[VV]
    }
    const dy = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Xy(VV) {
      let [GV, FV, kV] = VV;
      return Math.ceil(JK(GV, FV, kV) * lG.q)
    }

    function My(VV, GV) {
      return "battery" === VV ? GV[0] * GV[1] * GV[2] : function(VV) {
        let [GV, FV, kV] = VV;
        return GV * FV * kV - Math.max(0, GV - 2) * Math.max(0, FV - 2) * Math.max(0, kV - 2)
      }(GV) - 1
    }

    function Ly(VV) {
      const GV = Math.max(0, VV);
      if (GV < 10) return String(Math.round(10 * GV) / 10);
      if (GV < 1e4) return Math.round(GV).toLocaleString("en-US");
      if (GV < 1e6) return `${GV<1e5?(Math.floor(GV/100)/10).toFixed(1):Math.floor(GV/1e3)}k`;
      const FV = GV / 1e6;
      return `${FV<10?(Math.floor(100*FV)/100).toFixed(2):FV<100?(Math.floor(10*FV)/10).toFixed(1):Math.floor(FV)}M`
    }

    function jy(VV) {
      return VV <= 0 ? "0" : VV >= 10 ? String(Math.round(VV)) : VV.toFixed(VV >= 1 ? 1 : 2)
    }

    function Ry(VV) {
      const GV = vF(VV, 0),
        FV = vF(VV, uF(VV) - 1);
      return {
        lo: [Math.min(GV[0], FV[0]), Math.min(GV[1], FV[1]), Math.min(GV[2], FV[2])],
        hi: [Math.max(GV[0], FV[0]) + 1, Math.max(GV[1], FV[1]) + 1, Math.max(GV[2], FV[2]) + 1]
      }
    }
    const ey = "buildAFactory2Game:",
      gy = [`${ey}colNorth`, `${ey}colEast`, `${ey}colSouth`, `${ey}colWest`];

    function Yy(VV) {
      return function(VV) {
        if (!Number.isFinite(VV)) return "";
        const GV = Math.max(1, Math.round(VV));
        if (GV < 60) return `${GV}s`;
        const FV = GV % 60;
        return 0 === FV ? GV / 60 + "m" : `${Math.floor(GV/60)}m ${FV}s`
      }(function(VV) {
        const GV = zF.FOCUS_BY_LASERS[Math.max(0, Math.min(4, VV))];
        return GV > 0 ? zF.NOVA_FOCUS / GV : 1 / 0
      }(VV))
    }

    function wy(VV) {
      const GV = Math.abs(Math.round(VV));
      return GV < 1e3 ? Math.round(VV).toLocaleString("en-US") : GV < 1e6 ? `${GV<1e5?(VV/1e3).toFixed(1).replace(/\.0$/,""):Math.round(VV/1e3)}k` : `${(VV/1e6).toFixed(GV<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function oy(VV, GV, FV) {
      if (Fk(GV) >= 0) {
        const GV = function(VV, GV) {
          return VV.find((VV => {
            let {
              focus: FV
            } = VV;
            return FV[0] === GV[0] && FV[2] === GV[2] && (GV[1] === FV[1] || GV[1] === FV[1] - 1)
          }))
        }(VV, FV);
        if (!GV) return null;
        const iV = function(VV) {
          let GV = 0,
            FV = 0;
          for (let kV = 0; kV < 4; kV++) GV += VV.laser[kV] ? 1 : 0, FV += VV.live[kV] ? 1 : 0;
          return {
            lasers: GV,
            live: FV,
            focusPerS: zF.FOCUS_BY_LASERS[FV],
            drawPerS: zF.LASER_DRAW * FV
          }
        }({
          laser: GV.lasers,
          live: GV.live
        });
        if (0 === iV.lasers || "noLasers" === GV.state) return {
          key: `${ey}lookColNoLasers`
        };
        if (0 === iV.live) return {
          key: `${ey}lookColOff_blocked`
        };
        if (!(GV.on && iV.live > 0) && ("running" !== (kV = GV.state) && "slowed" !== kV)) return {
          key: `${ey}lookColOff_${GV.state}`
        };
        if (iV.live < iV.lasers) return {
          key: `${ey}lookColLasersSome`,
          params: {
            lasers: String(iV.lasers),
            live: String(iV.live)
          }
        };
        const lV = GV.open.filter(Boolean).length;
        return lV < 4 ? {
          key: `${ey}lookColLasersSpots`,
          params: {
            live: String(iV.live),
            spots: String(lV),
            time: Yy(iV.live)
          }
        } : {
          key: `${ey}lookColLasers`,
          params: {
            live: String(iV.live),
            time: Yy(iV.live)
          }
        }
      }
      var kV;
      if (!kk(GV)) return null;
      const iV = function(VV, GV) {
        for (const FV of VV) {
          const VV = Kk(FV.focus, [GV[0], GV[1], GV[2]]);
          if (VV && VV.By === zF.LASER_D && FV.lasers[VV.dir]) return {
            entry: FV,
            dir: VV.dir
          }
        }
        return null
      }(VV, FV);
      if (!iV) return {
        key: `${ey}lookLaserNoCollider`
      };
      const {
        entry: lV,
        dir: fV
      } = iV;
      return lV.open[fV] ? lV.live[fV] ? {
        key: lV.on ? `${ey}lookLaserFiring` : `${ey}lookLaserReady`
      } : {
        key: `${ey}lookLaserBlocked`
      } : {
        key: `${ey}lookLaserClosed`
      }
    }

    function Oy(VV, GV) {
      const FV = [];
      for (let kV = 1; kV < zF.LASER_D; kV++) VV & 1 << GV * (zF.LASER_D - 1) + kV - 1 && FV.push(kV);
      return FV
    }
    const ty = {
      firing: `${ey}colSlotFiring`,
      ready: `${ey}colSlotReady`,
      blocked: `${ey}colSlotBlocked`,
      empty: `${ey}colSlotEmpty`,
      closed: `${ey}colSlotClosed`
    };

    function qy(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const lV = IG(VV),
        fV = IG(GV),
        KV = IG(FV),
        yV = KV.filter(Boolean).length,
        IV = lV.filter(Boolean).length,
        dV = [0, 1, 2, 3].map((VV => fV[VV] ? lV[VV] ? KV[VV] ? kV ? "firing" : "ready" : "blocked" : (VV => Oy(iV, VV).length > 0)(VV) ? "blocked" : "empty" : "closed")),
        XV = dV.indexOf("blocked"),
        MV = XV < 0 && IV > 0 ? dV.indexOf("empty") : -1;
      return dV.map(((VV, GV) => {
        const FV = GV === XV ? {
          key: `${ey}colSlotClear`
        } : GV === MV ? {
          key: `${ey}colSlotAdd`,
          params: {
            time: Yy(Math.min(4, yV + 1))
          }
        } : null;
        return {
          dir: GV,
          tone: VV,
          title: {
            key: "blocked" !== VV || lV[GV] ? ty[VV] : `${ey}colSlotGap`,
            keys: {
              dir: gy[GV]
            }
          },
          hint: FV
        }
      }))
    }

    function Ay(VV) {
      var GV;
      return "noPower" === VV.baf2ColState && VV.baf2ColRxState ? Gy({
        baf2RxState: VV.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (GV = VV.baf2ColRxHeat) && void 0 !== GV ? GV : 0
      }) : null
    }

    function Ty(VV) {
      const GV = IG(VV.baf2ColSpots).filter(Boolean).length,
        FV = IG(VV.baf2ColLive);
      let kV = 0,
        iV = 0;
      return IG(VV.baf2ColLasers).forEach(((VV, GV) => {
        VV && (kV++, iV += FV[GV] ? 0 : 1)
      })), iV > 0 ? {
        key: `${ey}colSubSome`,
        params: {
          blocked: String(iV),
          lasers: String(kV)
        }
      } : GV < 4 ? {
        key: `${ey}colSubSpots`,
        params: {
          lasers: String(kV),
          spots: String(GV)
        }
      } : {
        key: `${ey}colSub`,
        params: {
          lasers: String(kV)
        }
      }
    }

    function cy(VV) {
      const GV = Ay(VV);
      if ("idle" === VV.baf2ColRxState && GV) return {
        key: `${ey}colState_noPowerIdle`
      };
      if (GV) return {
        key: `${ey}colState_noPowerReactor`,
        keys: {
          state: GV.label
        }
      };
      if ("noInput" !== VV.baf2ColState) return {
        key: `${ey}colState_${VV.baf2ColState}`
      };
      const FV = String(Math.max(0, zF.NOVA_SA - VV.baf2ColSa)),
        kV = String(Math.max(0, zF.NOVA_GD - VV.baf2ColGd));
      return "0" !== FV && "0" !== kV ? {
        key: `${ey}colState_noInput`,
        params: {
          sa: FV,
          gd: kV
        }
      } : "0" !== FV ? {
        key: `${ey}colState_noStarAlloy`,
        params: {
          sa: FV
        }
      } : "0" !== kV ? {
        key: `${ey}colState_noGlowDust`,
        params: {
          gd: kV
        }
      } : {
        key: `${ey}colState_running`
      }
    }

    function py(VV) {
      return VV.baf2ColP < 0 ? `${ey}colNext` : function(VV) {
        const GV = VV.baf2ColState;
        return VV.baf2ColP >= 0 && ("blocked" === GV || "noLasers" === GV || "noPower" === GV)
      }(VV) ? `${ey}colStalled` : null === ay(VV) ? `${ey}colMaking` : `${ey}colNovaIn`
    }

    function ay(VV) {
      if (VV.baf2ColP < 0 || VV.baf2ColWant <= 0) return null;
      const GV = VV.baf2ColFocusPerS * Math.min(1, VV.baf2ColDraw / VV.baf2ColWant);
      return GV > 0 ? Math.max(0, zF.NOVA_FOCUS - VV.baf2ColP) / GV : null
    }

    function By(VV, GV) {
      const FV = [];
      for (let kV = 1; kV <= 3; kV++) {
        const iV = [VV[0], VV[1] - kV, VV[2]];
        if (!GV(iV)) return FV;
        FV.push(iV)
      }
      return []
    }

    function my(VV, GV) {
      const FV = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let kV = 0; kV < 4; kV++) {
        const iV = kV,
          lV = fk(VV.focus, iV, zF.LASER_D);
        if (VV.lasers[kV] || !VV.open[kV] || !GV(lV)) continue;
        const fV = [];
        for (let FV = 1; FV < zF.LASER_D; FV++) {
          const kV = fk(VV.focus, iV, FV);
          GV(kV) || fV.push(kV)
        }
        FV.supports.push(...By(lV, GV)), 0 === fV.length ? FV.free.push(lV) : (FV.blocked.push(lV), FV.gaps.push(...fV))
      }
      return FV
    }
    const Dy = zF.LASER_D - .25,
      Cy = 4,
      Uy = 2,
      Jy = 16;
    const Ey = {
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
        blendMode: YK.b.Standard,
        soft: !0
      },
      uy = {
        green: Ey,
        pink: {
          ...Ey,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function ry(VV, GV) {
      const FV = {
        ...GV.params
      };
      for (const [iV, lV] of Object.entries(null !== (kV = GV.keys) && void 0 !== kV ? kV : {})) {
        var kV;
        FV[iV] = VV(lV)
      }
      return FV
    }
    const Zy = "buildAFactory2Game:",
      Wy = 2 * zF.LASER_D + 1,
      vy = zF.LASER_D;

    function Sy(VV) {
      return VV(`${Zy}colFocusTip`, {
        need: wy(zF.NOVA_FOCUS)
      })
    }

    function Py(VV, GV) {
      return VV(GV.key, ry(VV, GV))
    }

    function Hy(VV) {
      const GV = VV.getStatus();
      return {
        status: GV,
        entry: GV ? VV.entryAtRoot(GV.baf2ColAt) : void 0
      }
    }

    function ny(VV, GV) {
      return {
        left: 100 * (vy + VV) / Wy + "%",
        top: 100 * (vy + GV) / Wy + "%"
      }
    }

    function xy(VV) {
      let {
        status: GV,
        entry: FV
      } = VV;
      const kV = IG(GV.baf2ColLasers),
        iV = IG(GV.baf2ColSpots),
        lV = IG(GV.baf2ColLive),
        fV = !0 === (null === FV || void 0 === FV ? void 0 : FV.on),
        KV = zF.LASER_D,
        yV = [];
      for (let LV = 0; LV < 4; LV++) {
        const [VV, , GV] = lk[LV];
        if (lV[LV]) {
          const FV = 100 * (KV - 1) / Wy,
            kV = VV + GV > 0 ? 100 * (vy + 1) / Wy : 100 * (vy - (KV - 1)) / Wy,
            iV = 100 * (vy + .35) / Wy,
            lV = 30 / Wy,
            IV = 0 !== VV ? {
              left: `${kV}%`,
              width: `${FV}%`,
              top: `${iV}%`,
              height: `${lV}%`
            } : {
              top: `${kV}%`,
              height: `${FV}%`,
              left: `${iV}%`,
              width: `${lV}%`
            };
          yV.push((0, Ml.jsx)("i", {
            className: di()("Baf2ColDiagramBeam", {
              Off: !fV
            }),
            style: IV
          }, `beam${LV}`))
        }
        const FV = kV[LV] ? "Baf2ColDiagramLaser" : iV[LV] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        yV.push((0, Ml.jsx)("i", {
          className: FV,
          style: ny(VV * KV, GV * KV)
        }, `spot${LV}`))
      }
      for (let LV = 0; LV < 4; LV++) {
        if (kV[LV] || !iV[LV]) continue;
        const [VV, , FV] = lk[LV];
        for (const kV of Oy(null !== (IV = GV.baf2ColGaps) && void 0 !== IV ? IV : 0, LV)) {
          var IV;
          yV.push((0, Ml.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: ny(VV * kV, FV * kV)
          }, `gap${LV},${kV}`))
        }
      }
      for (const [LV, , jV] of null !== (dV = null === FV || void 0 === FV ? void 0 : FV.blockers) && void 0 !== dV ? dV : []) {
        var dV, XV, MV;
        const VV = LV - (null !== (XV = null === FV || void 0 === FV ? void 0 : FV.focus[0]) && void 0 !== XV ? XV : 0),
          GV = jV - (null !== (MV = null === FV || void 0 === FV ? void 0 : FV.focus[2]) && void 0 !== MV ? MV : 0);
        yV.push((0, Ml.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: ny(VV, GV)
        }, `block${VV},${GV}`))
      }
      return (0, Ml.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [yV, (0, Ml.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function sy(VV) {
      let {
        status: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), kV = IG(GV.baf2ColLive).filter(Boolean).length;
      return (0, Ml.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Sy(FV),
          children: FV(`${Zy}colLadder`)
        }), (0, Ml.jsx)("ul", {
          children: [1, 2, 3, 4].map((VV => (0, Ml.jsx)("li", {
            className: di()({
              On: VV === kV
            }),
            children: FV(`${Zy}colLadderChip`, {
              lasers: String(VV),
              time: Yy(VV)
            })
          }, VV)))
        })]
      })
    }

    function Ny(VV) {
      let {
        item: GV,
        held: FV,
        need: kV,
        cap: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), fV = Math.min(FV, kV);
      return (0, Ml.jsxs)("li", {
        className: di()("Baf2ColTile", {
          Short: FV < kV
        }),
        children: [(0, Ml.jsx)(zy, {
          item: GV
        }), (0, Ml.jsx)("b", {
          className: "Baf2ColTileValue",
          children: lV(`${Zy}colOutOf`, {
            amount: String(fV),
            cap: String(kV)
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Ml.jsx)("i", {
            style: {
              width: 100 * fV / kV + "%"
            }
          })
        }), FV > kV && (0, Ml.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: lV(`${Zy}colIntakeHeld`, {
            amount: String(FV),
            cap: String(iV)
          })
        })]
      })
    }

    function zy(VV) {
      let {
        item: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)();
      return (0, Ml.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Hi.f)(FV, GV)
        })]
      })
    }

    function by(VV) {
      switch (VV.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function hy(VV) {
      var GV, FV, iV;
      let {
        store: lV,
        close: fV
      } = VV;
      const {
        t: KV
      } = (0, ji.D)(), yV = tf(), {
        status: IV,
        entry: dV
      } = function(VV) {
        const [GV, FV] = (0, kV.useState)((() => Hy(VV)));
        return (0, kV.useEffect)((() => (FV(Hy(VV)), VV.subscribe((() => {
          FV(Hy(VV))
        })))), [VV]), GV
      }(lV), [XV, MV] = (0, kV.useState)(null), LV = null === IV || void 0 === IV ? void 0 : IV.baf2ColHold;
      (0, kV.useEffect)((() => {
        MV(null)
      }), [LV]);
      const jV = (0, kV.useRef)({
          p: -1,
          n: 0
        }),
        RV = null !== (GV = null === IV || void 0 === IV ? void 0 : IV.baf2ColP) && void 0 !== GV ? GV : -1;
      RV < jV.current.p && jV.current.n++, jV.current.p = RV;
      const eV = (0, kV.useRef)(null),
        [gV] = (0, kV.useState)((() => {
          return (VV = lV.heldAtOpen()) === QF || VV === Vk ? {
            key: `${ey}colBeltItIn`,
            item: VV
          } : null;
          var VV
        }));
      if (!IV) return null;
      const YV = IV.baf2ColMember,
        wV = IV.baf2ColP >= 0,
        oV = function(VV, GV) {
          if (VV.baf2ColP >= 0 && VV.baf2ColDraw > 0) {
            const GV = VV.baf2ColWant > 0 ? Math.min(1, VV.baf2ColDraw / VV.baf2ColWant) : 0;
            return {
              focus: VV.baf2ColFocusPerS * GV,
              draw: VV.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === VV.baf2ColState && GV && GV.draw > 0 ? {
            ...GV,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(IV, eV.current);
      eV.current = oV.draw > 0 ? oV : null;
      const OV = "slowed" === IV.baf2ColState || "noPower" === IV.baf2ColState,
        tV = ay(IV),
        qV = null !== XV && void 0 !== XV ? XV : IV.baf2ColHold,
        AV = function(VV) {
          var GV, FV;
          return "idle" === VV.baf2ColRxState ? null : null !== (GV = null === (FV = Ay(VV)) || void 0 === FV ? void 0 : FV.fix) && void 0 !== GV ? GV : null
        }(IV),
        TV = null === AV && null === gV ? function(VV) {
          var GV;
          const FV = VV.baf2ColSentTo;
          if (!FV) return null;
          const kV = null !== (GV = VV.baf2ColSentHeld) && void 0 !== GV ? GV : null;
          return {
            key: null === kV ? `${ey}colNovaSentToMachine` : `${ey}colNovaSentTo`,
            target: FV,
            held: kV
          }
        }(IV) : null,
        cV = wV ? KV(`${Zy}colFocusOf`, {
          focus: wy(IV.baf2ColP),
          need: wy(zF.NOVA_FOCUS)
        }) : null;
      return (0, Ml.jsx)(If.d, {
        close: fV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Ml.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ml.jsx)(ei.e, {
                  itemName: bF,
                  amount: 0
                })
              }), (0, Ml.jsxs)("div", {
                children: [(0, Ml.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Hi.f)(KV, bF)
                }), (0, Ml.jsx)("p", {
                  children: Py(KV, Ty(IV))
                })]
              })]
            }), (0, Ml.jsx)(df.g, {
              onClick: fV
            })]
          }), (0, Ml.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Ml.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Ml.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Ml.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: KV(py(IV), {
                    time: null === tV ? "" : dl(KV, tV)
                  })
                }), (0, Ml.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Ml.jsx)("i", {
                    style: {
                      width: (wV ? 100 * IV.baf2ColP / zF.NOVA_FOCUS : 0) + "%"
                    }
                  }, jV.current.n)
                }), (0, Ml.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Ml.jsxs)("span", {
                    title: Sy(KV),
                    children: [(0, Ml.jsx)("b", {
                      children: wy(oV.focus)
                    }), " ", KV(`${Zy}colFocusPerS`)]
                  }), (0, Ml.jsxs)("span", {
                    className: di()("Baf2ColDraw", {
                      Short: OV
                    }),
                    children: [(0, Ml.jsx)(Ri.e, {
                      name: "bolt"
                    }), OV ? KV(`${Zy}colDrawOf`, {
                      draw: wy(IV.baf2ColDraw),
                      want: wy(IV.baf2ColWant)
                    }) : KV(`${Zy}colPowerPerS`, {
                      rate: wy(oV.draw)
                    })]
                  }), null !== cV && (0, Ml.jsx)("span", {
                    className: "Soft",
                    children: cV
                  })]
                })]
              }), (0, Ml.jsx)("p", {
                className: di()("Baf2ColState", by(IV)),
                children: Py(KV, cy(IV))
              }), null !== AV && (0, Ml.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KV(AV)
              }), null === AV && null !== gV && (0, Ml.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KV(gV.key, {
                  item: (0, Hi.f)(KV, gV.item)
                })
              }), TV && (0, Ml.jsx)("p", {
                className: "Baf2ColStateFix",
                children: KV(TV.key, {
                  target: (0, Hi.f)(KV, TV.target),
                  amount: String(null !== (FV = TV.held) && void 0 !== FV ? FV : 0)
                })
              }), (0, Ml.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Ml.jsx)(Ny, {
                  item: QF,
                  held: IV.baf2ColSa,
                  need: zF.NOVA_SA,
                  cap: zF.SA_CAP
                }), (0, Ml.jsx)(Ny, {
                  item: Vk,
                  held: IV.baf2ColGd,
                  need: zF.NOVA_GD,
                  cap: zF.GD_CAP
                }), (0, Ml.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Ml.jsx)(zy, {
                    item: "Nova Matter"
                  }), (0, Ml.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: KV(`${Zy}colNovaHeld`, {
                      amount: String(IV.baf2ColOut),
                      cap: String(zF.OUT_CAP)
                    })
                  }), YV && (0, Ml.jsx)(df.h, {
                    className: "Baf2ColTake",
                    disabled: 0 === IV.baf2ColOut,
                    onClick: () => {
                      yV.send(XG, {
                        baf2ColAt: IV.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: KV(`${Zy}colTake`)
                  })]
                })]
              }), YV && (0, Ml.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": qV,
                className: di()("Baf2ColHold", {
                  On: qV
                }),
                onClick: VV => {
                  VV.detail > 0 && VV.currentTarget.blur(), MV(!qV), yV.send(XG, {
                    baf2ColAt: IV.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !qV
                  })
                },
                children: [(0, Ml.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Ml.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Ml.jsx)("b", {
                    children: KV(`${Zy}colHold`)
                  }), (0, Ml.jsx)("span", {
                    children: KV(`${Zy}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Ml.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Ml.jsx)(xy, {
                status: IV,
                entry: dV
              }), (0, Ml.jsx)("ul", {
                className: "Baf2ColSlots",
                children: qy(IV.baf2ColLasers, IV.baf2ColSpots, IV.baf2ColLive, oV.beamsOn, null !== (iV = IV.baf2ColGaps) && void 0 !== iV ? iV : 0).map((VV => (0, Ml.jsxs)("li", {
                  className: VV.tone,
                  children: [(0, Ml.jsx)("b", {
                    children: Py(KV, VV.title)
                  }), null !== VV.hint && (0, Ml.jsx)("span", {
                    children: Py(KV, VV.hint)
                  })]
                }, VV.dir)))
              }), (0, Ml.jsx)(sy, {
                status: IV
              })]
            })]
          })]
        })
      })
    }
    const Qy = "buildAFactory2Game:",
      VI = 36e5,
      GI = 864e5;

    function FI(VV, GV, FV) {
      return Math.max(0, Math.ceil((VV + GV - Math.max(FV, VV)) / 1e3))
    }

    function kI(VV) {
      return VV.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function iI(VV) {
      return "Homestead" === VV
    }

    function lI(VV) {
      return function(VV) {
        let GV = 0;
        for (const FV of VV) {
          const VV = /^Island ([1-9]\d{0,5})$/.exec(FV);
          VV && (GV = Math.max(GV, Number(VV[1])))
        }
        return `Island ${GV+1}`
      }(VV.map((VV => VV.baf2IslandName)))
    }

    function fI(VV, GV) {
      return function(VV) {
        return `${Qy}islandsBlocked${VV[0].toUpperCase()}${VV.slice(1)}`
      }("degraded" === VV && 0 === GV ? "stuck" : VV)
    }

    function KI(VV) {
      return VV.filter((VV => {
        var GV;
        return !VV.baf2IslandActive && void 0 === VV.baf2IslandUnreadable && void 0 === (null === (GV = VV.baf2IslandCoop) || void 0 === GV ? void 0 : GV.baf2CoopState)
      })).length
    }

    function yI(VV) {
      return "coopMoving" === VV || "coopUnreachable" === VV
    }

    function II(VV, GV) {
      const FV = GV > 0;
      return {
        change: null === VV && !FV,
        switch: (null === VV || "degraded" === VV || yI(VV)) && !FV,
        rename: "loading" !== VV && "degraded" !== VV && "stuck" !== VV
      }
    }

    function dI(VV, GV) {
      return void 0 === VV || "corrupt" === VV && GV
    }
    const XI = ti.b + 15e3;

    function MI(VV, GV, FV) {
      if (null !== VV && void 0 !== VV && VV.untilGone) {
        var kV;
        return !("dismiss" === VV.untilGone && void 0 === (null === (kV = GV.baf2IslandCoop) || void 0 === kV ? void 0 : kV.baf2CoopState)) && FV - VV.atMs < XI
      }
      return void 0 !== VV && FV - VV.atMs < ti.b && GV.baf2IslandName === VV.from
    }

    function LI(VV) {
      return "core" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.core : "islands" === (null === VV || void 0 === VV ? void 0 : VV.kind) ? VV.backToCore : void 0
    }

    function jI(VV) {
      return `\0${VV}\0`
    }

    function RI(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kV = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const lV of Object.keys(FV)) kV[lV] = jI(lV);
      let iV = Object.keys(kV).length > 0 ? VV(GV, kV) : VV(GV);
      for (const [lV, fV] of Object.entries(FV)) iV = iV.split(jI(lV)).join(fV);
      return iV
    }

    function eI(VV, GV) {
      return VV ? GV ? "enabled" : "disabled" : "hidden"
    }
    const gI = {
      removed: `${Qy}islandsCoopRemoved`,
      deleted: `${Qy}islandsCoopDeleted`,
      notReady: `${Qy}islandsCoopNotReady`,
      gone: `${Qy}islandsCoopGone`
    };

    function YI(VV) {
      var GV;
      return "member" !== (null === (GV = VV.baf2IslandCoop) || void 0 === GV ? void 0 : GV.baf2CoopRole) && "newer" !== VV.baf2IslandUnreadable
    }

    function wI(VV, GV, FV, kV, iV, lV) {
      const fV = VV.baf2IslandActive,
        KV = VV.baf2IslandUnreadable,
        yV = VV.baf2IslandCoop,
        IV = function(VV, GV, FV) {
          return {
            switch: VV.switch && void 0 === GV,
            delete: VV.change && dI(GV, FV)
          }
        }(GV, KV, kV),
        dV = fV && void 0 !== yV && void 0 === yV.baf2CoopState && "coopUnreachable" === lV,
        XV = {
          switch: eI((!fV || dV) && void 0 === KV, dV || IV.switch),
          switchLabel: dV ? "tryAgain" : "switch",
          rename: eI(!0, GV.rename),
          delete: eI(!fV, IV.delete),
          deleteWaits: !fV && dI(KV, kV),
          people: eI(void 0 !== VV.baf2IslandInvitable || iV && fV && void 0 === KV && void 0 === yV, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        MV = !fV && IV.delete;
      if (void 0 === yV) return FV ? {
        ...XV,
        delete: eI(!fV, !1),
        deleteWaits: !1,
        note: MV ? {
          key: `${Qy}islandsCoopKeepOwn`
        } : null
      } : XV;
      const LV = yV.baf2CoopState,
        jV = yV.baf2CoopMembers.length > 1,
        RV = {
          ...XV,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== LV && "member" === yV.baf2CoopRole) return {
        ...RV,
        dismiss: eI(!0, GV.rename),
        note: {
          key: gI[LV],
          names: {
            owner: yV.baf2CoopOwner
          }
        }
      };
      if (void 0 !== LV) {
        let VV = {
          key: `${Qy}islandsCoopOwnLost`
        };
        return MV && jV ? VV = {
          key: `${Qy}islandsCoopDeleteMembers`
        } : MV && FV && (VV = {
          key: `${Qy}islandsCoopKeepOwn`
        }), {
          ...RV,
          delete: eI(!fV, IV.delete && !jV && !FV),
          deleteWaits: XV.deleteWaits && !jV && !FV,
          note: VV
        }
      }
      if ("member" === yV.baf2CoopRole) return {
        ...XV,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: eI(!0, fV ? GV.switch : GV.rename)
      };
      const eV = yV.baf2CoopManageHere;
      let gV = null;
      var YV;
      eV || fV ? MV && jV ? gV = {
        key: `${Qy}islandsCoopDeleteMembers`
      } : MV && FV && (gV = {
        key: `${Qy}islandsCoopKeepOwn`
      }) : gV = {
        key: null !== (YV = yV.baf2CoopLeft) && void 0 !== YV && YV.length ? `${Qy}islandsCoopManageThereClaim` : `${Qy}islandsCoopManageThere`
      };
      return {
        ...XV,
        rename: eI(!0, GV.rename && eV),
        delete: eI(!fV, IV.delete && !jV && !FV),
        deleteWaits: XV.deleteWaits && !jV && !FV,
        people: "enabled",
        peopleLabel: "players",
        unshare: eI(eV && fV && !jV, GV.change),
        remove: eV,
        note: gV
      }
    }

    function oI(VV) {
      var GV;
      const FV = VV.baf2IslandCoop;
      if ("owner" !== (null === FV || void 0 === FV ? void 0 : FV.baf2CoopRole) || void 0 !== FV.baf2CoopState || null === (GV = FV.baf2CoopLeft) || void 0 === GV || !GV.length) return null;
      const kV = VV.baf2IslandActive && FV.baf2CoopManageHere;
      return {
        left: FV.baf2CoopLeft,
        claim: kV,
        goThere: !kV && FV.baf2CoopManageHere
      }
    }

    function OI(VV) {
      return VV.baf2CoopMembers.length >= VV.baf2CoopMax
    }

    function tI(VV, GV, FV) {
      return void 0 !== VV && GV < VV.answer && FV - VV.atMs < ti.b
    }
    const qI = "buildAFactory2Game:";

    function AI(VV, GV) {
      return {
        onKeyDown: FV => {
          FV.stopPropagation(), FV.nativeEvent.isComposing || 229 === FV.nativeEvent.keyCode || ("Enter" === FV.key ? (FV.preventDefault(), VV()) : "Escape" === FV.key && (FV.preventDefault(), GV()))
        }
      }
    }

    function TI(VV) {
      return {
        onKeyDown: GV => {
          "Escape" !== GV.key || GV.nativeEvent.isComposing || (GV.preventDefault(), GV.stopPropagation(), VV())
        }
      }
    }

    function cI(VV) {
      VV.currentTarget.select()
    }

    function pI(VV, GV) {
      (0, kV.useEffect)((() => {
        var FV;
        VV && (null === (FV = GV.current) || void 0 === FV || FV.scrollIntoView({
          block: "nearest"
        }))
      }), [VV, GV])
    }

    function aI(VV) {
      const [GV, FV] = (0, kV.useState)(null);
      return (0, kV.useEffect)((() => {
        const GV = document.querySelector(".UiRequests"),
          kV = VV.current;
        if (!GV || !kV || "undefined" === typeof ResizeObserver) return;
        const iV = () => {
          const VV = GV.getBoundingClientRect(),
            iV = kV.getBoundingClientRect(),
            lV = kV.parentElement,
            fV = lV && parseFloat(getComputedStyle(lV).paddingTop) || 0,
            KV = function(VV, GV, FV, kV) {
              if (!VV || VV.height <= 0 || VV.right <= GV.left || VV.left >= GV.right) return null;
              const iV = Math.max(kV, VV.bottom + 8);
              return {
                marginTop: Math.round(iV - kV),
                maxHeight: Math.max(0, Math.floor(FV - iV - kV))
              }
            }(VV, iV, window.innerHeight, fV);
          FV((VV => (null === VV || void 0 === VV ? void 0 : VV.marginTop) === (null === KV || void 0 === KV ? void 0 : KV.marginTop) && (null === VV || void 0 === VV ? void 0 : VV.maxHeight) === (null === KV || void 0 === KV ? void 0 : KV.maxHeight) ? VV : KV))
        };
        iV();
        const lV = new ResizeObserver(iV);
        return lV.observe(GV), window.addEventListener("resize", iV), () => {
          lV.disconnect(), window.removeEventListener("resize", iV)
        }
      }), [VV]), GV
    }

    function BI() {
      (0, kV.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function mI(VV) {
      (0, kV.useEffect)((() => {
        var GV;
        null === (GV = VV.current) || void 0 === GV || GV.focus()
      }), [VV])
    }

    function DI(VV) {
      const [GV, FV] = (0, kV.useState)(Date.now);
      return (0, kV.useEffect)((() => {
        const GV = window.setInterval((() => {
          FV(Date.now())
        }), VV);
        return () => {
          window.clearInterval(GV)
        }
      }), [VV]), GV
    }

    function CI(VV) {
      let {
        tier: GV,
        t: FV
      } = VV;
      const {
        kind: kV,
        short: iV
      } = eV(GV), lV = LV(GV, jV), fV = FV(`${qI}${lV.key}`, {
        ...lV.params,
        name: FV(`${qI}${gV(GV).nameKey}`)
      });
      return (0, Ml.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Ml.jsx)("span", {
          className: di()("Baf2IslandTierPip", {
            Stage: "tier" !== kV
          }),
          "aria-hidden": "true",
          children: iV
        }), fV]
      })
    }

    function UI(VV) {
      let {
        note: GV,
        className: FV,
        t: kV
      } = VV;
      return (0, Ml.jsx)("p", {
        className: di()("Baf2IslandNote", FV),
        children: RI(kV, GV.key, GV.names, GV.params)
      })
    }
    const JI = "buildAFactory2Game:";

    function EI(VV) {
      let {
        message: GV,
        arrivedAtMs: FV,
        close: iV,
        leave: lV
      } = VV;
      const fV = tf(),
        {
          t: KV
        } = (0, ji.D)(),
        yV = DI(1e3),
        IV = (0, kV.useRef)(null);
      BI(), (0, kV.useEffect)((() => {
        var VV;
        null === (VV = IV.current) || void 0 === VV || VV.focus()
      }), []);
      const dV = FI(FV, GV.baf2TransferInMs, yV),
        XV = FV + GV.baf2TransferInMs - 1e3,
        [MV, LV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        const VV = window.setTimeout((() => {
          LV(XV)
        }), Math.max(0, XV - Date.now()));
        return () => {
          window.clearTimeout(VV)
        }
      }), [XV]);
      const jV = MV === XV || yV >= XV,
        RV = GV.baf2TransferIsland,
        eV = GV.baf2TransferOwner;
      return (0, Ml.jsx)(If.d, {
        close: iV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ml.jsxs)("section", {
          ref: IV,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === eV ? RI(KV, `${JI}islandsTransferOwn`, {
                  island: RV
                }) : RI(KV, `${JI}islandsTransfer`, {
                  island: RV,
                  owner: eV
                })
              }), (0, Ml.jsx)("p", {
                children: jV ? KV(`${JI}islandsTransferNow`) : KV(`${JI}islandsTransferIn`, {
                  time: dl(KV, dV)
                })
              })]
            }), (0, Ml.jsx)(df.g, {
              ariaLabel: KV(`${JI}islandsClose`),
              onClick: iV
            })]
          }), !jV && (0, Ml.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Ml.jsx)("p", {
              className: "Baf2TransferNote",
              children: KV(`${JI}islandsTransferNote`)
            }), (0, Ml.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Ml.jsx)(df.d, {
                onClick: () => {
                  fV.send(FG, {
                    baf2CoopAction: "stay"
                  }), lV()
                },
                children: KV(`${JI}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var uI = FV(1966),
      rI = FV(1484),
      ZI = FV.n(rI);
    const WI = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const vI = "buildAFactory2Game:",
      SI = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function PI(VV, GV, FV) {
      return void 0 === GV ? FV : "string" === typeof GV ? GV : Array.isArray(GV) ? GV.map((GV => "string" === typeof GV ? GV : "translationKey" in GV ? VV(GV.translationKey) : "")).join("") : VV(GV.translationKey)
    }

    function HI(VV) {
      const GV = {};
      for (const [FV, kV] of Object.entries(null !== VV && void 0 !== VV ? VV : {})) GV[FV] = kV < 0 ? Il(kV) : kV.toLocaleString("en-US");
      return GV
    }

    function nI(VV, GV) {
      const FV = GV ? "touch" : "mouse";
      return {
        use: VV(`${vI}lookUse_${FV}`),
        Use: VV(`${vI}lookUseStart_${FV}`)
      }
    }
    const xI = (0, kV.memo)((function(VV) {
      let {
        item: GV
      } = VV;
      return (0, Ml.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ml.jsx)(ei.e, {
          itemName: GV,
          amount: 0
        })
      })
    }));

    function sI(VV) {
      let {
        label: GV,
        percent: FV,
        progress: kV
      } = VV;
      return (0, Ml.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${GV}: ${kV}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": FV,
          children: (0, Ml.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${FV}%`
            }
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: kV
        })]
      })
    }

    function NI(VV) {
      let {
        chips: GV
      } = VV;
      return (0, Ml.jsx)("span", {
        className: "Baf2QuestChips",
        children: GV.map((VV => {
          let [GV, FV, kV] = VV;
          const iV = FV >= kV;
          return (0, Ml.jsxs)("span", {
            className: di()("Baf2QuestChip", {
              Met: iV
            }),
            children: [(0, Ml.jsx)(xI, {
              item: GV
            }), (0, Ml.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: iV ? `\u2713${kV}` : `${FV}/${kV}`
            })]
          }, GV)
        }))
      })
    }

    function zI(VV, GV) {
      const {
        key: FV,
        params: kV
      } = LV(GV, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return VV(`${vI}${FV}`, {
        ...kV,
        name: VV(`${vI}${gV(GV).nameKey}`)
      })
    }

    function bI(VV) {
      let {
        core: GV,
        t: FV
      } = VV;
      const [kV, iV] = GV, lV = iV > 0 ? Math.floor(100 * kV / iV) : 100;
      return (0, Ml.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": FV(`${vI}questCoreLabel`, {
          have: String(kV),
          need: String(iV)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": lV,
        children: [(0, Ml.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: FV(`${vI}questCore`, {
            percent: String(lV)
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Ml.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${lV}%`
            }
          })
        })]
      })
    }

    function hI(VV) {
      let {
        rows: GV,
        t: FV
      } = VV;
      const kV = GV.filter((VV => VV.done)).length;
      return (0, Ml.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": FV(`${vI}questStepsProgress`, {
          done: String(kV),
          total: String(GV.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": GV.length,
        "aria-valuenow": kV,
        children: GV.map((VV => (0, Ml.jsx)("span", {
          className: di()("Baf2QuestSegment", {
            Done: VV.done,
            Current: VV.current
          })
        }, VV.id)))
      })
    }
    const QI = (0, kV.memo)(Gd, Vd);

    function Vd(VV, GV) {
      const FV = FV => VV.view.itemNames[FV] === GV.view.itemNames[FV];
      return VV.t === GV.t && VV.extra === GV.extra && (null === VV.row.item || FV(VV.row.item)) && VV.row.madeFor.every(FV) && VV.row.also.every(FV) && ZI()(VV.row, GV.row)
    }

    function Gd(VV) {
      let {
        row: GV,
        view: FV,
        t: kV,
        extra: iV
      } = VV;
      const {
        isTouchScreen: lV
      } = (0, li.l)(["isTouchScreen"]), fV = GV.item ? function(VV, GV, FV) {
        return 1 !== FV && WI.has(VV) ? Li(GV) : null
      }(GV.key, GV.item, GV.total) : null, KV = fV ? kV(fV) : GV.item ? PI(kV, FV.itemNames[GV.item], GV.item) : "", yV = GV.also.map((VV => PI(kV, FV.itemNames[VV], VV))), IV = yV.join(", "), dV = function(VV, GV) {
        var FV;
        return GV.length < 2 ? null !== (FV = GV[0]) && void 0 !== FV ? FV : "" : VV(`${vI}listAnd`, {
          rest: GV.slice(0, -1).join(VV(`${vI}listComma`)),
          last: GV[GV.length - 1]
        })
      }(kV, [KV, ...yV]), XV = kV(`${vI}${GV.key}`, {
        ...nI(kV, lV),
        ...HI(GV.params),
        item: KV,
        also: IV,
        itemList: dV,
        total: String(GV.total)
      }), [MV, ...LV] = XV.split("\n"), jV = GV.total > 1 && !GV.done && !GV.away;
      return (0, Ml.jsxs)("li", {
        className: di()("Baf2QuestStep", {
          Done: GV.done,
          Current: GV.current,
          JustFinished: GV.justFinished,
          Away: GV.away
        }),
        children: [!GV.done && null !== GV.item && (0, Ml.jsx)(xI, {
          item: GV.item
        }), (GV.done || null === GV.item) && (0, Ml.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: GV.done ? "\u2713" : "\u25cb"
        }), (0, Ml.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ml.jsx)("strong", {
            children: MV
          }), LV.length > 0 && (0, Ml.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: LV.join(" ")
          }), !GV.done && GV.madeFor.length > 0 && (0, Ml.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: kV("buildAFactory2Game:questRowFor", {
              items: GV.madeFor.map((VV => PI(kV, FV.itemNames[VV], VV))).join(" \u2192 ")
            })
          }), jV && (0, Ml.jsx)(sI, {
            label: MV,
            percent: Math.round(100 * GV.amount / GV.total),
            progress: `${GV.amount.toLocaleString("en-US")}/${GV.total.toLocaleString("en-US")}`
          }), !GV.done && !GV.away && GV.chips && GV.chips.length > 0 && (0, Ml.jsx)(NI, {
            chips: GV.chips
          }), iV]
        })]
      })
    }
    const Fd = "buildAFactory2Game:",
      kd = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      ld = {
        on: `${Fd}tutorialButtonOn`,
        hud: `${Fd}tutorialButtonHud`,
        off: `${Fd}tutorialButtonOff`
      },
      fd = {
        on: `${Fd}tutorialPickedOn`,
        hud: `${Fd}tutorialPickedHud`,
        off: `${Fd}tutorialPickedOff`
      };
    class Kd {
      constructor(VV, GV, FV) {
        this.requests = VV, this.quests = GV, this.toasts = FV
      }
      next() {
        const VV = function(VV) {
            return aV[(aV.indexOf(VV) + 1) % aV.length]
          }(this.quests.get().tutorial),
          GV = this.quests.setTutorial(VV);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: VV,
          baf2TutorialSeq: GV
        }), this.toasts.show({
          baf2ToastText: [(0, SV.Qc)({
            translationKey: fd[VV]
          }, SV.s.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function yd(VV, GV) {
      let [FV, kV] = GV;
      return VV(`${vI}${FV}`, HI(kV))
    }

    function Id(VV) {
      let [GV, FV] = VV;
      return GV + JSON.stringify(FV)
    }

    function dd(VV) {
      let {
        goal: GV,
        t: FV
      } = VV;
      return GV ? (0, Ml.jsx)("span", {
        className: "Baf2BookGoal",
        children: FV(`${vI}${GV}`)
      }) : null
    }

    function Xd(VV) {
      let {
        view: GV,
        t: FV
      } = VV;
      if (!GV.name) return null;
      const kV = Di(GV.rows);
      return (0, Ml.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: FV(`${vI}currentQuest`)
        }), (0, Ml.jsx)("strong", {
          className: "Baf2BookTitle",
          children: yd(FV, GV.name)
        }), (0, Ml.jsx)(dd, {
          goal: GV.goal,
          t: FV
        }), kV.length > 1 && (0, Ml.jsx)(hI, {
          rows: kV,
          t: FV
        }), (0, Ml.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: GV.rows.map((VV => (0, Ml.jsx)(QI, {
            row: VV,
            view: GV,
            t: FV
          }, VV.id)))
        }), GV.reward && (0, Ml.jsxs)("span", {
          className: "Baf2BookReward",
          children: [FV(`${vI}questReward`), (0, Ml.jsx)(xI, {
            item: GV.reward
          }), PI(FV, GV.itemNames[GV.reward], GV.reward)]
        })]
      })
    }

    function Md(VV) {
      let {
        quest: GV,
        upcoming: FV,
        t: kV
      } = VV;
      return (0, Ml.jsxs)("li", {
        className: di()("Baf2BookQuest", {
          Done: GV[3],
          Upcoming: FV
        }),
        children: [(0, Ml.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: GV[3] ? "\u2713" : "\u25cb"
        }), (0, Ml.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Ml.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yd(kV, GV)
          }), (0, Ml.jsx)(dd, {
            goal: GV[2],
            t: kV
          })]
        })]
      })
    }

    function Ld(VV) {
      let {
        done: GV,
        total: FV,
        t: kV
      } = VV;
      const iV = FV > 0 ? Math.round(100 * GV / FV) : 0,
        lV = kV(`${vI}questBookChapterProgress`, {
          done: String(GV),
          total: String(FV)
        });
      return (0, Ml.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": lV,
          "aria-valuemin": 0,
          "aria-valuemax": FV,
          "aria-valuenow": GV,
          children: (0, Ml.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${iV}%`
            }
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2BookProgressText",
          children: lV
        })]
      })
    }

    function jd(VV) {
      let {
        view: GV,
        tier: FV,
        quests: kV,
        t: iV
      } = VV;
      const lV = FV === GV.tier,
        fV = (null !== kV && void 0 !== kV ? kV : []).filter((VV => !VV[4])),
        KV = (null !== kV && void 0 !== kV ? kV : []).filter((VV => VV[4])),
        yV = fV.filter((VV => VV[3])).length,
        IV = lV && GV.name ? Id(GV.name) : null,
        dV = fV.findIndex((VV => !VV[3] && Id(VV) === IV));
      return (0, Ml.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Ml.jsx)("h3", {
            children: zI(iV, FV)
          }), fV.length > 0 && (0, Ml.jsx)(Ld, {
            done: yV,
            total: fV.length,
            t: iV
          }), lV && GV.core && (0, Ml.jsx)(bI, {
            core: GV.core,
            t: iV
          })]
        }), (0, Ml.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === kV && lV && (0, Ml.jsx)(Xd, {
            view: GV,
            t: iV
          }), fV.map(((VV, FV) => FV === dV ? (0, Ml.jsx)(Xd, {
            view: GV,
            t: iV
          }, Id(VV)) : (0, Ml.jsx)(Md, {
            quest: VV,
            upcoming: !VV[3],
            t: iV
          }, Id(VV))))]
        }), lV && GV.side && (0, Ml.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Ml.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: iV(`${vI}questSide`)
          }), (0, Ml.jsx)("strong", {
            className: "Baf2BookTitle",
            children: yd(iV, GV.side.name)
          }), (0, Ml.jsx)(dd, {
            goal: GV.side.goal,
            t: iV
          }), (0, Ml.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Ml.jsx)(QI, {
              row: GV.side.row,
              view: GV,
              t: iV
            })
          })]
        }), KV.length > 0 && (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: iV(`${vI}questBookSidesDone`)
          }), (0, Ml.jsx)("ol", {
            className: "Baf2BookQuests",
            children: KV.map((VV => (0, Ml.jsx)(Md, {
              quest: VV,
              upcoming: !1,
              t: iV
            }, Id(VV))))
          })]
        })]
      })
    }

    function Rd(VV) {
      var GV, FV, lV;
      let {
        store: fV,
        tutorial: KV,
        close: yV
      } = VV;
      const {
        t: IV
      } = (0, ji.D)(), XV = (0, uI.f)(qi, fV.get()), MV = null !== (GV = XV.tier) && void 0 !== GV ? GV : 1, [LV, jV] = (0, kV.useState)(null), gV = (null === LV || void 0 === LV ? void 0 : LV.at) === MV ? LV.tier : MV, YV = (0, kV.useRef)(null), wV = null !== XV.chapters;
      (0, kV.useEffect)((() => {
        var VV;
        YV.current && (YV.current.scrollTop = 0);
        const GV = null === (VV = YV.current) || void 0 === VV ? void 0 : VV.querySelector(".Baf2BookQuest.Current");
        if (YV.current && GV) {
          const VV = GV.getBoundingClientRect().bottom - YV.current.getBoundingClientRect().bottom;
          VV > 0 && (YV.current.scrollTop += Math.min(VV, GV.getBoundingClientRect().top - YV.current.getBoundingClientRect().top))
        }
      }), [gV, wV]);
      const oV = null === (FV = XV.chapters) || void 0 === FV ? void 0 : FV.find((VV => {
        let [GV] = VV;
        return GV === gV
      }));
      return (0, Ml.jsx)(If.d, {
        close: yV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: SI,
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: IV(`${vI}questBookTitle`)
            }), (0, Ml.jsx)(df.h, {
              className: "Baf2BookTutorialButton",
              disabled: !XV.tutorialKnown,
              ariaLabel: IV(ld[XV.tutorial]),
              title: IV(ld[XV.tutorial]),
              onClick: () => {
                KV.next()
              },
              children: (0, Ml.jsx)(Ri.e, {
                name: kd[XV.tutorial]
              })
            }), (0, Ml.jsx)(df.g, {
              onClick: yV
            })]
          }), (0, Ml.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": IV(`${vI}questBookChapters`),
            "data-pad-initial-area": !0,
            children: iV.slice(0, dV()).map(((VV, GV) => {
              const FV = GV + 1,
                {
                  kind: kV,
                  short: iV
                } = eV(FV),
                lV = RV(FV, MV),
                fV = lV ? IV(`${vI}coreAtomicHidden`) : zI(IV, FV);
              return (0, Ml.jsx)("li", {
                children: (0, Ml.jsx)("button", {
                  type: "button",
                  className: di()({
                    Stage: "tier" !== kV,
                    Atomic: "atomic" === kV,
                    Current: FV === MV,
                    Selected: FV === gV
                  }),
                  disabled: FV > MV,
                  "aria-pressed": FV === gV,
                  "aria-label": fV,
                  title: lV ? void 0 : fV,
                  onClick: () => {
                    jV({
                      tier: FV,
                      at: MV
                    })
                  },
                  children: lV ? "?" : iV
                })
              }, VV.nameKey)
            }))
          }), (0, Ml.jsxs)("div", {
            ref: YV,
            className: "Baf2BookBody",
            children: [Bi(XV) && gV === MV && (0, Ml.jsx)("p", {
              className: "Baf2BookEmpty",
              children: IV(`${vI}questBookAllDone`)
            }), (0, Ml.jsx)(jd, {
              view: XV,
              tier: gV,
              quests: null !== (lV = null === oV || void 0 === oV ? void 0 : oV[1]) && void 0 !== lV ? lV : null,
              t: IV
            })]
          })]
        })
      })
    }
    const ed = "buildAFactory2Game:";

    function gd(VV) {
      let {
        tiers: GV,
        from: FV,
        tier: kV,
        shown: iV,
        Rj: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), KV = GV.map(((VV, GV) => {
        const KV = FV + GV,
          {
            kind: yV,
            short: IV
          } = eV(KV),
          dV = RV(KV, kV);
        return (0, Ml.jsx)("li", {
          children: (0, Ml.jsx)("button", {
            type: "button",
            className: di()({
              Stage: "tier" !== yV,
              Silhouette: dV,
              Reached: KV <= kV,
              Current: KV === kV,
              Next: KV === kV + 1,
              Selected: KV === iV
            }),
            disabled: dV,
            "aria-pressed": KV === iV,
            "aria-label": dV ? fV(`${ed}coreAtomicHidden`) : void 0,
            title: dV ? void 0 : fV(`${ed}${VV.nameKey}`),
            onClick: () => {
              lV(KV)
            },
            children: dV ? "?" : IV
          })
        }, VV.nameKey)
      }));
      return (0, Ml.jsx)(Ml.Fragment, {
        children: KV
      })
    }

    function Yd(VV) {
      let {
        id: GV,
        label: FV,
        tiers: kV,
        from: iV,
        ...lV
      } = VV;
      return (0, Ml.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Ml.jsx)("span", {
          id: GV,
          className: "Baf2CoreLadderLabel",
          children: FV
        }), (0, Ml.jsx)("ol", {
          "aria-labelledby": GV,
          children: (0, Ml.jsx)(gd, {
            ...lV,
            tiers: kV,
            from: iV
          })
        })]
      })
    }

    function wd(VV) {
      const {
        t: GV
      } = (0, ji.D)(), FV = iV.findIndex((VV => void 0 !== VV.stage)), kV = iV.findIndex((VV => void 0 !== VV.reactorTier)), lV = FV < 0 ? iV : iV.slice(0, FV), fV = FV < 0 ? [] : iV.slice(FV, kV < 0 ? void 0 : kV), yV = kV < 0 || !KV() ? [] : iV.slice(kV);
      return (0, Ml.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Ml.jsx)(Yd, {
          ...VV,
          id: "baf2CoreTiersLabel",
          label: GV(`${ed}coreTiersLabel`),
          tiers: lV,
          from: 1
        }), fV.length > 0 && (0, Ml.jsx)(Yd, {
          ...VV,
          id: "baf2CoreStagesLabel",
          label: GV(`${ed}coreStagesLabel`),
          tiers: fV,
          from: FV + 1
        }), yV.length > 0 && (0, Ml.jsx)(Yd, {
          ...VV,
          id: "baf2CoreAtomicLabel",
          label: GV(`${ed}coreAtomicLabel`),
          tiers: yV,
          from: kV + 1
        })]
      })
    }
    const od = "buildAFactory2Game:";

    function Od(VV) {
      let {
        item: GV,
        itemNames: FV,
        children: kV
      } = VV;
      return (0, Ml.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Ml.jsx)(gi.c, {
          text: FV[GV]
        }), kV]
      })
    }

    function td(VV) {
      const GV = new Map;
      for (const {
          block: kV
        }
        of VV.newDeposits) {
        var FV;
        GV.set(kV, (null !== (FV = GV.get(kV)) && void 0 !== FV ? FV : 0) + 1)
      }
      return [...GV]
    }

    function qd(VV) {
      let {
        value: GV,
        label: FV,
        more: kV
      } = VV;
      return (0, Ml.jsxs)("li", {
        children: [(0, Ml.jsx)("strong", {
          children: GV
        }), (0, Ml.jsx)("span", {
          children: FV
        }), kV > 0 && (0, Ml.jsxs)("em", {
          children: ["+", kV]
        })]
      })
    }

    function Ad(VV) {
      let {
        items: GV,
        itemNames: FV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), [lV, fV] = (0, kV.useState)(null), KV = null !== lV && GV.includes(lV) ? lV : null;
      return (0, Ml.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Ml.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: iV(`${od}coreRewardUnlocks`)
        }), (0, Ml.jsx)("ul", {
          children: GV.map((VV => (0, Ml.jsx)("li", {
            children: (0, Ml.jsx)("button", {
              type: "button",
              className: di()("Baf2PanelIcon", {
                Picked: VV === KV
              }),
              title: (0, Hi.f)(iV, VV),
              "aria-label": (0, Hi.f)(iV, VV),
              "aria-pressed": VV === KV,
              onClick: () => {
                fV(VV === KV ? null : VV)
              },
              children: (0, Ml.jsx)(ei.e, {
                itemName: VV,
                amount: 0
              })
            })
          }, VV)))
        }), (0, Ml.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== KV && (0, Ml.jsxs)(Ml.Fragment, {
            children: [(0, Ml.jsx)(gi.c, {
              text: FV[KV]
            }), " \xb7 ", (0, Ml.jsx)(gi.c, {
              text: FV[cV(KV)]
            })]
          }), null === KV && iV(`${od}coreRecipeTap`)]
        })]
      })
    }

    function Td(VV) {
      var GV, FV;
      let {
        def: kV,
        tier: iV,
        itemNames: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), KV = iV > 1 ? gV(iV - 1) : void 0, yV = Math.round(2 * kV.islandRadius), IV = KV ? Math.round(2 * KV.islandRadius) : yV, dV = iV >= 3 ? Xk(iV) : null;
      return (0, Ml.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Ml.jsxs)("ul", {
          className: di()("Baf2CoreStats", {
            Four: null !== dV
          }),
          children: [(0, Ml.jsx)(qd, {
            value: `${yV}\xd7${yV}`,
            label: fV(`${od}coreStatIsland`),
            more: yV - IV
          }), (0, Ml.jsx)(qd, {
            value: String(kV.machineAllowance),
            label: fV(`${od}coreStatMachines`),
            more: kV.machineAllowance - (null !== (GV = null === KV || void 0 === KV ? void 0 : KV.machineAllowance) && void 0 !== GV ? GV : kV.machineAllowance)
          }), (0, Ml.jsx)(qd, {
            value: String(kV.beltAllowance),
            label: fV(`${od}coreStatBelts`),
            more: kV.beltAllowance - (null !== (FV = null === KV || void 0 === KV ? void 0 : KV.beltAllowance) && void 0 !== FV ? FV : kV.beltAllowance)
          }), null !== dV && (0, Ml.jsx)(qd, {
            value: String(dV),
            label: fV(`${od}coreStatStorage`),
            more: dV - (KV ? Xk(iV - 1) : dV)
          })]
        }), kV.reward && (0, Ml.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ml.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: fV(`${od}coreRewardItem`)
          }), (0, Ml.jsx)(Od, {
            item: kV.reward,
            itemNames: lV
          })]
        }), kV.newDeposits.length > 0 && (0, Ml.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ml.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: fV(kV.newDeposits.length > 1 ? `${od}coreRewardDeposits` : `${od}coreRewardDeposit`)
          }), td(kV).map((VV => {
            let [GV, FV] = VV;
            return (0, Ml.jsx)(Od, {
              item: GV,
              itemNames: lV,
              children: FV > 1 && ` \xd7${FV}`
            }, GV)
          }))]
        }), kV.unlocks.length > 0 && (0, Ml.jsx)(Ad, {
          items: kV.unlocks,
          itemNames: lV
        }), (0, Ml.jsx)(cd, {
          tier: iV
        })]
      })
    }

    function cd(VV) {
      let {
        tier: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), kV = Gi[GV];
      if (!kV) return null;
      const iV = Vi(GV, 0, 0).barrierMax !== Vi(GV - 1, 0, 0).barrierMax;
      return (0, Ml.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: iV ? sk.Chestplate : xk,
            amount: 0
          })
        }), FV(`${od}gearPerkLine`, {
          perk: FV(`${od}${kV}`)
        })]
      })
    }

    function pd(VV, GV) {
      return null === VV ? GV : VV.value
    }

    function Bd(VV, GV, FV, kV) {
      return null === VV || FV - VV.atMs >= kV ? null : Object.is(VV.value, GV) ? VV.armed ? null : VV : VV.armed ? VV : {
        ...VV,
        armed: !0
      }
    }

    function md(VV, GV) {
      const FV = GV.filter((GV => {
        var FV;
        return !1 !== (null === (FV = VV.get(GV)) || void 0 === FV ? void 0 : FV.value)
      }));
      for (const [kV, iV] of VV) iV.value && !GV.includes(kV) && FV.push(kV);
      return FV
    }

    function Dd(VV, GV) {
      const [FV, iV] = (0, kV.useState)((() => new Map)), lV = () => {
        iV((GV => function(VV, GV, FV, kV) {
          var iV;
          let lV = null;
          for (const [fV, KV] of VV) {
            const iV = Bd(KV, GV(fV), FV, kV);
            iV !== KV && (lV ??= new Map(VV), null === iV ? lV.delete(fV) : lV.set(fV, iV))
          }
          return null !== (iV = lV) && void 0 !== iV ? iV : VV
        }(GV, VV, Date.now(), ti.b)))
      };
      (0, kV.useEffect)((() => {
        lV()
      }), [GV]), (0, kV.useEffect)((() => {
        if (0 === FV.size) return;
        const VV = Math.min(...[...FV.values()].map((VV => VV.atMs))),
          GV = setTimeout(lV, Math.max(0, VV + ti.b - Date.now()) + 1);
        return () => {
          clearTimeout(GV)
        }
      }), [FV, GV]);
      return [FV, (GV, FV) => {
        iV((kV => {
          const iV = new Map(kV);
          return iV.set(GV, function(VV, GV, FV) {
            return {
              value: VV,
              atMs: FV,
              armed: !Object.is(VV, GV)
            }
          }(FV, VV(GV), Date.now())), iV
        }))
      }]
    }
    const Cd = "buildAFactory2Game:";

    function Ud(VV) {
      let {
        message: GV,
        itemNames: FV
      } = VV;
      const iV = tf(),
        {
          t: lV
        } = (0, ji.D)(),
        [fV, KV] = (0, kV.useState)(!1),
        [yV, IV] = function(VV) {
          const [GV, FV] = Dd((GV => VV.includes(GV)), VV);
          return [md(GV, VV), FV]
        }(GV.baf2CoreBankPaused),
        dV = new Set(yV),
        XV = [...GV.baf2CoreBanked];
      for (const kV of dV) XV.some((VV => {
        let [GV] = VV;
        return GV === kV
      })) || XV.push([kV, 0]);
      return 0 === XV.length ? null : (0, Ml.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Ml.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": fV,
          onClick: () => {
            KV(!fV)
          },
          children: [(0, Ml.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: lV(`${Cd}coreBankedLater`)
          }), (0, Ml.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: XV.map((VV => {
              let [GV, FV] = VV;
              const kV = dV.has(GV);
              return (0, Ml.jsxs)("span", {
                className: di()({
                  Paused: kV
                }),
                title: kV ? lV(`${Cd}coreBankPausedTag`) : void 0,
                children: [(0, Ml.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Ml.jsx)(ei.e, {
                    itemName: GV,
                    amount: 0
                  })
                }), FV, kV && (0, Ml.jsx)(Ri.e, {
                  name: "pause"
                })]
              }, GV)
            }))
          }), (0, Ml.jsx)(Ri.e, {
            name: fV ? "angle-up" : "angle-down"
          })]
        }), fV && (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)("ul", {
            children: XV.map((VV => {
              let [GV, kV] = VV;
              const fV = dV.has(GV);
              return (0, Ml.jsxs)("li", {
                children: [(0, Ml.jsxs)(Od, {
                  item: GV,
                  itemNames: FV,
                  children: [(0, Ml.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: kV
                  }), fV && (0, Ml.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: lV(`${Cd}coreBankPausedTag`)
                  })]
                }), (0, Ml.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Ml.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === kV,
                    onClick: () => {
                      iV.send(wV, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: GV,
                        baf2CoreAmount: kV
                      })
                    },
                    children: lV(`${Cd}coreTake`)
                  }), (0, Ml.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      iV.send(wV, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: GV
                      }), IV(GV, !fV)
                    },
                    children: lV(fV ? `${Cd}coreBankResume` : `${Cd}coreBankStop`)
                  })]
                })]
              }, GV)
            }))
          }), (0, Ml.jsx)("p", {
            className: "Baf2CoreHint",
            children: lV(`${Cd}coreBankNote`)
          })]
        })]
      })
    }
    const Jd = "buildAFactory2Game:";

    function Ed(VV) {
      const GV = Math.max(0, Math.floor(VV));
      return `${Math.floor(GV/60)}:${String(GV%60).padStart(2,"0")}`
    }

    function ud(VV) {
      let {
        item: GV
      } = VV;
      return (0, Ml.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Ml.jsx)(ei.e, {
          itemName: GV,
          amount: 0
        })
      })
    }

    function rd() {
      return (0, Ml.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Ml.jsx)(Ri.e, {
          name: "bolt"
        })
      })
    }

    function Zd(VV) {
      let {
        charge: GV,
        hint: FV,
        itemNames: kV
      } = VV;
      const iV = tf(),
        {
          t: lV
        } = (0, ji.D)(),
        [fV, KV, yV, IV, dV, XV, MV] = GV,
        [LV, jV] = function(VV) {
          var GV;
          const [FV, kV] = Dd((() => VV), VV);
          return [pd(null !== (GV = FV.get("")) && void 0 !== GV ? GV : null, VV), VV => {
            kV("", VV)
          }]
        }(MV),
        RV = LV === MV ? XV : !LV,
        eV = IV >= dV,
        gV = fV.find((VV => {
          let [, GV, FV] = VV;
          return FV < .9 * GV
        }));
      let YV = `${Jd}coreChargeWaiting`,
        oV = {};
      return eV ? YV = `${Jd}coreChargeDone` : LV ? YV = `${Jd}coreChargeStopped` : RV && FV ? (YV = `${Jd}${FV[0]}`, oV = {
        item: (0, Hi.f)(lV, FV[1])
      }) : RV && gV ? (YV = `${Jd}coreChargeShort`, oV = {
        item: (0, Hi.f)(lV, gV[0])
      }) : RV && KV > 0 && !yV ? YV = `${Jd}coreChargePower` : RV && (YV = `${Jd}coreChargeRunning`), (0, Ml.jsxs)("div", {
        className: di()("Baf2CoreCharge", {
          Waiting: !RV && !eV,
          Done: eV
        }),
        children: [(0, Ml.jsxs)("h4", {
          children: [lV(`${Jd}coreChargeTitle`), (0, Ml.jsx)("span", {
            children: lV(`${Jd}coreChargeProgress`, {
              done: Ed(IV),
              need: Ed(dV)
            })
          })]
        }), (0, Ml.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Ml.jsx)("div", {
            style: {
              width: 100 * Math.min(IV, dV) / dV + "%"
            }
          })
        }), (0, Ml.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [fV.map((VV => {
            var GV;
            let [FV, iV, fV] = VV;
            const KV = fV >= .9 * iV;
            return (0, Ml.jsxs)("li", {
              className: di()({
                Done: KV,
                Short: RV && !KV
              }),
              children: [(0, Ml.jsx)(ud, {
                item: FV
              }), (0, Ml.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Ml.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ml.jsx)(gi.c, {
                    text: null !== (GV = kV[FV]) && void 0 !== GV ? GV : FV
                  }), (0, Ml.jsx)("span", {
                    children: lV(`${Jd}coreChargeItem`, {
                      now: String(fV),
                      need: String(iV)
                    })
                  })]
                }), (0, Ml.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Ml.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*fV/iV)}%`
                    }
                  })
                })]
              })]
            }, FV)
          })), KV > 0 && (0, Ml.jsxs)("li", {
            className: di()("Baf2CoreChargePower", {
              Short: RV && !yV
            }),
            children: [(0, Ml.jsx)(rd, {}), (0, Ml.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ml.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ml.jsx)("span", {
                  children: lV(`${Jd}coreChargePowerRow`, {
                    power: iG(KV)
                  })
                })
              })
            })]
          })]
        }), (0, Ml.jsx)("p", {
          className: "Baf2CoreHint",
          children: lV(YV, oV)
        }), !eV && (RV || LV) && (0, Ml.jsx)("button", {
          type: "button",
          className: di()("Baf2CoreChargeToggle", {
            Stopped: LV
          }),
          onClick: () => {
            iV.send(wV, {
              baf2CoreAction: "chargePause"
            }), jV(!LV)
          },
          children: lV(LV ? `${Jd}coreChargeRestart` : `${Jd}coreChargeStop`)
        })]
      })
    }

    function Wd(VV) {
      let {
        charge: GV,
        reached: FV,
        itemNames: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)();
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2CoreCharge", {
          Done: FV
        }),
        children: [(0, Ml.jsxs)("h4", {
          children: [iV(`${Jd}coreChargeTitle`), (0, Ml.jsx)("span", {
            children: iV(`${Jd}coreChargeSpecTime`, {
              time: Ed(GV.seconds)
            })
          })]
        }), (0, Ml.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [GV.items.map((VV => {
            var GV;
            let {
              item: lV,
              amount: fV
            } = VV;
            return (0, Ml.jsxs)("li", {
              className: di()({
                Done: FV
              }),
              children: [(0, Ml.jsx)(ud, {
                item: lV
              }), (0, Ml.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Ml.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ml.jsx)(gi.c, {
                    text: null !== (GV = kV[lV]) && void 0 !== GV ? GV : lV
                  }), (0, Ml.jsx)("span", {
                    children: iV(`${Jd}coreChargeSpecItem`, {
                      need: String(fV)
                    })
                  })]
                })
              })]
            }, lV)
          })), GV.powerPerS > 0 && (0, Ml.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Ml.jsx)(rd, {}), (0, Ml.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ml.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ml.jsx)("span", {
                  children: iV(`${Jd}coreChargePowerRow`, {
                    power: iG(GV.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const vd = "buildAFactory2Game:";

    function Sd(VV) {
      let {
        def: GV,
        reached: FV,
        banked: kV,
        itemNames: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)();
      return (0, Ml.jsx)("ul", {
        className: "Baf2CoreCost",
        children: GV.cost.map((VV => {
          let {
            item: GV,
            amount: fV
          } = VV;
          const KV = FV ? 0 : kV(GV);
          return (0, Ml.jsx)("li", {
            children: (0, Ml.jsx)(Od, {
              item: GV,
              itemNames: iV,
              children: (0, Ml.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: KV > 0 ? lV(`${vd}coreBankedFor`, {
                  amount: String(KV),
                  total: String(fV)
                }) : `\xd7${fV}`
              })
            })
          }, GV)
        }))
      })
    }

    function Pd(VV, GV) {
      if (GV >= dV()) return VV(`${vd}coreMaxTier`);
      const FV = IV[GV + 1];
      return FV && !FV.startsWith("upgradeCore") ? VV(`${vd}coreGateQuest`, {
        quest: VV(`${vd}quest_${FV}`)
      }) : VV(`${vd}coreGateClosed`)
    }

    function Hd() {
      const {
        t: VV
      } = (0, ji.D)(), GV = tf(), FV = (0, kV.useRef)(null), iV = (0, kV.useRef)(Date.now());
      return pI(!0, FV), (0, Ml.jsx)("div", {
        ref: FV,
        className: "Baf2CoreGrow",
        children: (0, Ml.jsx)(df.h, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - iV.current >= 600 && GV.send(wV, {
              baf2CoreAction: "submit"
            })
          },
          children: VV(`${vd}coreGrow`)
        })
      })
    }

    function nd(VV) {
      let {
        message: GV,
        itemNames: FV,
        next: kV
      } = VV;
      const iV = tf(),
        {
          t: lV
        } = (0, ji.D)(),
        fV = GV.baf2CoreTier,
        KV = GV.baf2CoreReady,
        yV = GV.baf2CoreNeeds.filter((VV => {
          let [, GV, FV, kV] = VV;
          return kV > 0 && GV < FV
        })),
        IV = GV.baf2CoreNeeds.every((VV => {
          let [, GV, FV] = VV;
          return GV >= FV
        })),
        dV = GV.baf2CoreKeep;
      return (0, Ml.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [KV && (0, Ml.jsx)(Hd, {}), (0, Ml.jsx)("h3", {
            children: lV(`${vd}coreBring`)
          }), (0, Ml.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: GV.baf2CoreNeeds.map((VV => {
              let [GV, kV, fV, KV] = VV;
              return (0, Ml.jsxs)("li", {
                className: di()({
                  Done: kV >= fV
                }),
                children: [(0, Ml.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Ml.jsx)(ei.e, {
                    itemName: GV,
                    amount: 0
                  })
                }), (0, Ml.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Ml.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Ml.jsx)(gi.c, {
                      text: FV[GV]
                    }), (0, Ml.jsxs)("span", {
                      children: [kV, "/", fV]
                    })]
                  }), (0, Ml.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Ml.jsx)("div", {
                      style: {
                        width: 100 * kV / fV + "%"
                      }
                    }), KV > 0 && (0, Ml.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * KV / fV + "%"
                      }
                    })]
                  })]
                }), KV > 0 && kV < fV && (0, Ml.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    iV.send(wV, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: GV
                    })
                  },
                  children: lV(`${vd}coreDeposit`, {
                    amount: String(KV)
                  })
                })]
              }, GV)
            }))
          }), GV.baf2CoreCharge && (0, Ml.jsx)(Zd, {
            charge: GV.baf2CoreCharge,
            hint: GV.baf2CoreChargeHint,
            itemNames: FV
          }), !KV && yV.length > 1 && (0, Ml.jsx)(df.h, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              iV.send(wV, {
                baf2CoreAction: "submit"
              })
            },
            children: lV(`${vd}coreHandOver`)
          }), !KV && void 0 !== dV && (0, Ml.jsx)("p", {
            className: "Baf2CoreHint",
            children: lV(`${vd}coreKeepRest`, {
              item: (0, Hi.f)(lV, dV)
            })
          }), !KV && !IV && 0 === yV.length && void 0 === dV && (0, Ml.jsx)("p", {
            className: "Baf2CoreHint",
            children: lV(`${vd}coreNothingHeld`)
          }), (0, Ml.jsx)(Ud, {
            message: GV,
            itemNames: FV
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ml.jsx)("h3", {
            children: lV(`${vd}coreRewards`)
          }), (0, Ml.jsx)(Td, {
            def: kV,
            tier: fV + 1,
            itemNames: FV
          })]
        })]
      })
    }

    function xd(VV) {
      let {
        message: GV,
        itemNames: FV,
        shown: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), lV = GV.baf2CoreTier, fV = gV(kV), KV = kV <= lV, yV = new Map(GV.baf2CoreBanked), IV = !YV(lV, oV(GV)) && kV === lV;
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2CoreBody", {
          Locked: !KV
        }),
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ml.jsx)("h3", {
            children: iV(KV ? `${vd}coreItTook` : `${vd}coreItNeeds`)
          }), 0 === fV.cost.length && (0, Ml.jsx)("p", {
            className: "Baf2CoreHint",
            children: iV(`${vd}coreTierStart`)
          }), fV.cost.length > 0 && (0, Ml.jsx)(Sd, {
            def: fV,
            reached: KV,
            banked: VV => {
              var GV;
              return function(VV, GV, FV, kV) {
                let iV = VV;
                for (let fV = GV + 2; fV <= FV; fV++) {
                  var lV;
                  const VV = gV(fV).cost.find((VV => VV.item === kV)),
                    GV = Math.min(iV, null !== (lV = null === VV || void 0 === VV ? void 0 : VV.amount) && void 0 !== lV ? lV : 0);
                  if (fV === FV) return GV;
                  iV -= GV
                }
                return 0
              }(null !== (GV = yV.get(VV)) && void 0 !== GV ? GV : 0, lV, kV, VV)
            },
            itemNames: FV
          }), fV.charge && (0, Ml.jsx)(Wd, {
            charge: fV.charge,
            reached: KV,
            itemNames: FV
          }), IV && (0, Ml.jsxs)(Ml.Fragment, {
            children: [(0, Ml.jsx)("p", {
              className: "Baf2CoreHint",
              children: Pd(iV, lV)
            }), (0, Ml.jsx)(Ud, {
              message: GV,
              itemNames: FV
            })]
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ml.jsx)("h3", {
            children: iV(KV ? `${vd}coreGave` : `${vd}coreLockedRewards`)
          }), (0, Ml.jsx)(Td, {
            def: fV,
            tier: kV,
            itemNames: FV
          })]
        })]
      })
    }

    function sd(VV, GV) {
      const {
        key: FV,
        params: kV
      } = LV(GV - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return VV(`${vd}${FV}`, kV)
    }
    const Nd = "buildAFactory2Game:",
      zd = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      bd = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function hd(VV) {
      let {
        view: GV,
        close: FV,
        askIslands: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), [fV, KV] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        if (!fV) return;
        const VV = window.setTimeout((() => {
          KV(!1)
        }), ti.b);
        return () => {
          window.clearTimeout(VV)
        }
      }), [fV]);
      const {
        message: yV,
        itemNames: IV
      } = GV, dV = yV.baf2CoreTier, XV = gV(dV), MV = YV(dV, oV(yV)), [RV, eV] = yV.baf2CoreMachines, [wV, OV] = yV.baf2CoreBelts, tV = yV.baf2CoreStorage, qV = yV.baf2CoreReady, [AV, TV] = (0, kV.useState)(null), cV = (null === AV || void 0 === AV ? void 0 : AV.at) === dV && AV.ready === qV ? AV.tier : MV ? dV + 1 : dV;
      let pV = "coreTierLocked";
      cV <= dV ? pV = "coreTierReached" : cV === dV + 1 && (pV = "coreTierNext");
      const aV = lV(`${Nd}${gV(cV).nameKey}`),
        BV = cV === dV + 1 ? MV : null,
        mV = LV(cV, {
          tier: pV,
          stage: zd[pV],
          atomic: bd[pV]
        }),
        DV = lV(`${Nd}${mV.key}`, {
          ...mV.params,
          name: aV
        }),
        CV = LV(dV, jV),
        UV = lV(`${Nd}${CV.key}`, {
          ...CV.params,
          name: lV(`${Nd}${XV.nameKey}`)
        });
      return (0, Ml.jsx)(If.d, {
        close: FV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2CoreTitle",
                children: lV(`${Nd}coreTitle`)
              }), void 0 !== yV.baf2CoreIslandName && (0, Ml.jsx)("p", {
                className: "Baf2CoreIsland",
                children: yV.baf2CoreIslandName
              }), (0, Ml.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Ml.jsx)("span", {
                  children: UV
                }), (0, Ml.jsx)("span", {
                  className: di()({
                    Full: RV >= eV
                  }),
                  children: lV(`${Nd}coreMachineCount`, {
                    amount: String(RV),
                    total: String(eV)
                  })
                }), (0, Ml.jsx)("span", {
                  className: di()({
                    Full: wV >= OV
                  }),
                  children: lV(`${Nd}coreBeltCount`, {
                    amount: String(wV),
                    total: String(OV)
                  })
                }), void 0 !== tV && (0, Ml.jsx)("span", {
                  className: di()({
                    Full: tV[0] >= tV[1]
                  }),
                  children: lV(`${Nd}coreStorageCount`, {
                    amount: String(tV[0]),
                    total: String(tV[1])
                  })
                })]
              })]
            }), (0, Ml.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [yV.baf2CoreIslands && (0, Ml.jsx)(df.d, {
                className: "Baf2CoreIslandsButton",
                disabled: fV,
                onClick: () => {
                  KV(!0), iV()
                },
                children: lV(`${Nd}islandsOpenButton`)
              }), (0, Ml.jsx)(df.g, {
                onClick: FV
              })]
            })]
          }), (0, Ml.jsx)(wd, {
            tier: dV,
            shown: cV,
            Rj: VV => {
              TV({
                tier: VV,
                at: dV,
                ready: qV
              })
            }
          }), (0, Ml.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [DV, cV > dV + 1 && (0, Ml.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: sd(lV, cV)
            })]
          }), 6 === cV && cV > dV && (0, Ml.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: lV(`${Nd}coreStagesNote`)
          }), 11 === cV && cV > dV && (0, Ml.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: lV(`${Nd}coreAtomicNote`)
          }), BV && (0, Ml.jsx)(nd, {
            message: yV,
            itemNames: IV,
            next: BV
          }), !BV && (0, Ml.jsx)(xd, {
            message: yV,
            itemNames: IV,
            shown: cV
          })]
        })
      })
    }
    const Qd = {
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
    const VX = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Ni,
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

    function GX(VV) {
      return VV.baf2DropCometOreOnly ? "dropCometOre" : VV.baf2DropCometIsotope ? "seed" === VV.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function FX(VV) {
      let {
        message: GV,
        quests: FV,
        close: iV,
        leave: lV
      } = VV;
      const fV = tf(),
        {
          t: KV
        } = (0, ji.D)(),
        yV = (0, uI.f)(qi, FV.get()),
        IV = function(VV) {
          var GV;
          if (!BV(VV.tutorial)) return null;
          const FV = VV.rows.find((VV => VV.current)),
            kV = FV ? Qd[FV.key] : void 0;
          return null !== (GV = null !== kV && void 0 !== kV ? kV : VV.side ? Qd[VV.side.row.key] : void 0) && void 0 !== GV ? GV : null
        }(yV),
        dV = null === yV.tier || Qi(yV.tier),
        XV = dV ? VX : VX.filter((VV => {
          let {
            item: GV
          } = VV;
          return GV !== Ni
        })),
        [MV, LV] = (0, kV.useState)(null),
        jV = null !== MV && void 0 !== MV ? MV : !GV.baf2DropFoundSalvage && dV,
        RV = GV.baf2DropRuinDistance,
        eV = GV.baf2DropComet,
        gV = GV.baf2DropOldWorks,
        YV = GV.baf2DropGrove,
        wV = function(VV) {
          return 2 + Number(void 0 !== VV.baf2DropComet) + Number(!!VV.baf2DropOwedComet || void 0 !== VV.baf2DropOwedWaitMinutes) + Number(void 0 !== VV.baf2DropDigDistance) + Number(void 0 !== VV.baf2DropOldWorks) + Number(void 0 !== VV.baf2DropGrove)
        }(GV),
        oV = VV => {
          fV.send("baf2Drop", {
            baf2DropTo: VV
          }), lV()
        };
      let OV = KV("buildAFactory2Game:dropRuinNone");
      if (null !== RV) {
        let VV = GV.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        GV.baf2DropRuinOldWorks && (VV = "dropRuinOldWorks");
        const FV = void 0 === GV.baf2DropRuinCluster ? KV("buildAFactory2Game:dropRuinOpen") : KV("buildAFactory2Game:dropRuinCluster", {
          count: String(GV.baf2DropRuinCluster)
        });
        OV = `${KV(`buildAFactory2Game:${VV}`,{distance:String(RV)})} ${FV}`
      }
      let tV = KV("buildAFactory2Game:dropBelowDescription");
      void 0 !== GV.baf2DropBelowLook && (tV = KV("buildAFactory2Game:dropBelowLook", {
        look: KV(GV.baf2DropBelowLook)
      }));
      const qV = "buildAFactory2Game:wildsRegion_survivorGrove" === GV.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        AV = dl(KV, 60 * function(VV) {
          const [GV, FV] = (0, kV.useState)((() => Date.now())), [iV, lV] = (0, kV.useState)(GV);
          return (0, kV.useEffect)((() => {
            const VV = Date.now();
            FV(VV), lV(VV)
          }), [VV]), (0, kV.useEffect)((() => {
            const VV = window.setInterval((() => {
              lV(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(VV)
            }
          }), []), Math.max(1, VV.baf2DropRenewMinutes - Math.floor((iV - GV) / 6e4))
        }(GV)),
        TV = function(VV, GV, FV) {
          return "ruin" === VV && !FV || "owed" === VV && !GV.baf2DropOwedComet ? null : VV
        }(IV, GV, null !== RV),
        cV = function(VV) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          return di()("Baf2DropTile", ...FV, {
            Wanted: TV === VV
          })
        };
      return (0, Ml.jsx)(If.d, {
        close: iV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ml.jsxs)("section", {
          className: di()("Baf2Panel Baf2DropMap", {
            Many: wV >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: KV("buildAFactory2Game:dropMapTitle")
              }), (0, Ml.jsx)("p", {
                children: KV("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Ml.jsx)(df.g, {
              onClick: iV
            })]
          }), (0, Ml.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== eV && (0, Ml.jsxs)(df.z, {
              className: cV("comet", "Baf2DropComet"),
              onClick: () => {
                oV("comet")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropComet")
              }), (0, Ml.jsx)("span", {
                children: KV(`buildAFactory2Game:${GX(GV)}`, {
                  distance: String(eV)
                })
              })]
            }), GV.baf2DropOwedComet && (0, Ml.jsxs)(df.z, {
              className: cV("owed", "Baf2DropComet"),
              onClick: () => {
                oV("owed")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropOwedComet")
              }), (0, Ml.jsx)("span", {
                children: GV.baf2DropOwedIsotope ? KV("buildAFactory2Game:dropOwedIsotopeDescription") : KV("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== GV.baf2DropOwedWaitMinutes && (0, Ml.jsxs)(df.z, {
              className: cV("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropOwedComet")
              }), (0, Ml.jsx)("span", {
                children: KV("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(GV.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Ml.jsxs)(df.d, {
              className: cV("below"),
              onClick: () => {
                oV("below")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropBelow")
              }), (0, Ml.jsx)("span", {
                children: tV
              })]
            }), void 0 !== GV.baf2DropDigDistance && (0, Ml.jsxs)(df.l, {
              className: cV("dig"),
              onClick: () => {
                oV("dig")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropDig")
              }), (0, Ml.jsx)("span", {
                children: KV("buildAFactory2Game:dropDigDescription", {
                  distance: String(GV.baf2DropDigDistance),
                  y: Il(GV.baf2DropDigY)
                })
              })]
            }), void 0 !== YV && (0, Ml.jsxs)(df.l, {
              className: cV("grove", "Baf2DropGrove"),
              onClick: () => {
                oV("grove")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropGrove")
              }), (0, Ml.jsx)("span", {
                children: KV(`buildAFactory2Game:${qV}`, {
                  distance: String(YV)
                })
              })]
            }), (0, Ml.jsxs)(df.h, {
              className: cV("ruin"),
              disabled: null === RV,
              onClick: () => {
                oV("ruin")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropRuin")
              }), (0, Ml.jsx)("span", {
                children: OV
              })]
            }), void 0 !== gV && (0, Ml.jsxs)(df.N, {
              className: cV("works"),
              onClick: () => {
                oV("works")
              },
              children: [(0, Ml.jsx)("strong", {
                children: KV("buildAFactory2Game:dropOldWorks")
              }), (0, Ml.jsx)("span", {
                children: KV("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(gV)
                })
              })]
            })]
          }), (0, Ml.jsx)("p", {
            className: "Baf2DropRenew",
            children: KV("buildAFactory2Game:dropRenew", {
              time: AV
            })
          }), (0, Ml.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: jV,
            onToggle: VV => {
              VV.currentTarget.open !== jV && LV(VV.currentTarget.open)
            },
            children: [(0, Ml.jsx)("summary", {
              children: KV("buildAFactory2Game:dropSalvageWhat")
            }), (0, Ml.jsx)("p", {
              children: KV("buildAFactory2Game:dropSalvageIntro")
            }), (0, Ml.jsx)("ul", {
              children: XV.map((VV => {
                let {
                  item: GV,
                  nameKey: FV,
                  useKey: kV,
                  params: iV
                } = VV;
                return (0, Ml.jsxs)("li", {
                  children: [(0, Ml.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Ml.jsx)(ei.e, {
                      itemName: GV,
                      amount: 0
                    })
                  }), (0, Ml.jsxs)("span", {
                    children: [(0, Ml.jsx)("strong", {
                      children: KV(FV)
                    }), ": ", KV(kV, iV)]
                  })]
                }, GV)
              }))
            })]
          })]
        })
      })
    }
    const kX = "buildAFactory2Game:";

    function iX(VV, GV) {
      return VV.sendIslandEdit(FG, {
        baf2CoopAction: "leave",
        baf2IslandId: GV.baf2IslandId
      })
    }

    function lX(VV) {
      let {
        card: GV,
        canRename: FV,
        done: iV,
        t: lV
      } = VV;
      const fV = tf(),
        [KV, yV] = (0, kV.useState)(GV.baf2IslandName),
        IV = kI(KV),
        dV = "" === IV || iI(IV),
        XV = () => {
          !dV && FV && (IV !== GV.baf2IslandName ? iV(fV.sendIslandEdit(GG, {
            baf2IslandsAction: "rename",
            baf2IslandId: GV.baf2IslandId,
            baf2IslandName: IV
          })) : iV(null))
        },
        MV = () => {
          iV(null)
        };
      return (0, Ml.jsxs)("div", {
        className: "Baf2IslandForm",
        ...TI(MV),
        children: [(0, Ml.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [lV(`${kX}islandsRenameLabel`), (0, Ml.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KV,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cI,
            onChange: VV => {
              yV(VV.target.value)
            },
            ...AI(XV, MV)
          })]
        }), "" === IV && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: lV(`${kX}islandsRenameEmpty`)
        }), iI(IV) && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: lV(`${kX}islandsNameReserved`)
        }), (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ml.jsx)(df.l, {
            disabled: dV || !FV,
            onClick: XV,
            children: lV(`${kX}islandsRenameSave`)
          }), (0, Ml.jsx)(df.d, {
            onClick: MV,
            children: lV(`${kX}islandsCancel`)
          })]
        })]
      })
    }

    function fX(VV) {
      let {
        card: GV,
        canDelete: FV,
        done: iV,
        t: lV
      } = VV;
      const fV = tf(),
        [KV, yV] = (0, kV.useState)(""),
        IV = function(VV, GV) {
          return kI(VV).toLowerCase() === kI(GV).toLowerCase()
        }(KV, GV.baf2IslandName),
        dV = () => {
          IV && FV && iV(fV.sendIslandEdit(GG, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: GV.baf2IslandId
          }))
        },
        XV = () => {
          iV(null)
        },
        MV = jI("name"),
        [LV, jV = ""] = lV(`${kX}islandsDeleteConfirm`, {
          name: MV
        }).split(MV);
      return (0, Ml.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...TI(XV),
        children: [(0, Ml.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Ml.jsxs)("span", {
            children: [LV, (0, Ml.jsx)("strong", {
              children: GV.baf2IslandName
            }), jV]
          }), (0, Ml.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: KV,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: cI,
            onChange: VV => {
              yV(VV.target.value)
            },
            ...AI(dV, XV)
          })]
        }), oI(GV) && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: lV(`${kX}islandsDeleteLeftBack`)
        }), (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ml.jsx)(df.N, {
            disabled: !IV || !FV,
            onClick: dV,
            children: lV(`${kX}islandsDeleteForGood`)
          }), (0, Ml.jsx)(df.d, {
            onClick: XV,
            children: lV(`${kX}islandsCancel`)
          })]
        })]
      })
    }

    function KX(VV) {
      let {
        members: GV,
        t: FV
      } = VV;
      const kV = GV.length;
      return (0, Ml.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Ml.jsxs)("span", {
          children: [1 === kV ? FV(`${kX}islandsPlayersOne`) : FV(`${kX}islandsPlayers`, {
            count: String(kV)
          }), " "]
        }), GV.map(((VV, GV) => (0, Ml.jsxs)("span", {
          className: di()("Baf2IslandMember", {
            Here: VV.baf2MemberHere
          }),
          title: VV.baf2MemberHere ? FV(`${kX}islandsPlayerHere`) : void 0,
          children: [VV.baf2MemberName, GV < kV - 1 ? ", " : ""]
        }, VV.baf2MemberKey)))]
      })
    }

    function yX(VV) {
      let {
        card: GV,
        answered: FV,
        nowMs: iV,
        t: lV
      } = VV;
      const fV = tf(),
        [KV, yV] = (0, kV.useState)(new Map),
        IV = oI(GV);
      if (!IV) return null;
      return (0, Ml.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Ml.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: lV(`${kX}islandsLeftTitle`)
        }), (0, Ml.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: IV.left.map((VV => {
            const kV = VV.baf2LeftKey,
              dV = tI(KV.get(kV), FV, iV),
              XV = function(VV) {
                return 1 === VV ? [`${Qy}islandsLeftItemsOne`] : [`${Qy}islandsLeftItems`, {
                  count: String(VV)
                }]
              }(VV.baf2LeftItems);
            return (0, Ml.jsx)("li", {
              className: di()("Baf2IslandPerson", {
                Pending: dV
              }),
              children: (0, Ml.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ml.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: VV.baf2LeftName
                }), (0, Ml.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: lV(XV[0], XV[1])
                }), IV.claim && (0, Ml.jsx)(df.l, {
                  className: "Baf2IslandPersonButton",
                  disabled: dV,
                  onClick: () => {
                    (VV => {
                      const FV = fV.sendIslandEdit(FG, {
                        baf2CoopAction: "claim",
                        baf2IslandId: GV.baf2IslandId,
                        baf2LeftKey: VV
                      });
                      yV((GV => new Map(GV).set(VV, {
                        atMs: Date.now(),
                        answer: FV
                      })))
                    })(kV)
                  },
                  children: lV(`${kX}islandsClaim`)
                })]
              })
            }, kV)
          }))
        }), IV.goThere && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: lV(`${kX}islandsClaimGoThere`)
        })]
      })
    }

    function IX(VV) {
      let {
        card: GV,
        view: FV,
        blocked: iV,
        maxIslands: lV,
        answered: fV,
        nowMs: KV,
        done: yV,
        openSocial: IV,
        t: dV
      } = VV;
      const XV = tf(),
        [MV, LV] = (0, kV.useState)(new Map),
        [jV, RV] = (0, kV.useState)(new Map),
        [eV, gV] = (0, kV.useState)(null),
        YV = (0, kV.useRef)(null);
      mI(YV);
      const wV = GV.baf2IslandId,
        oV = GV.baf2IslandCoop,
        OV = null !== oV && void 0 !== oV && oV.baf2CoopMembers.some((VV => VV.baf2MemberKey === eV)) ? eV : null,
        tV = function(VV, GV) {
          const FV = VV.baf2IslandCoop;
          return FV && OI(FV) || null !== GV ? void 0 : VV.baf2IslandInvitable
        }(GV, iV),
        qV = function(VV, GV) {
          const FV = VV.baf2IslandCoop;
          return FV && OI(FV) ? {
            key: `${Qy}islandsCoopFull`,
            params: {
              max: String(FV.baf2CoopMax)
            }
          } : void 0 !== VV.baf2IslandInvitable && null === GV || FV && !FV.baf2CoopManageHere ? null : "degraded" === GV || "stuck" === GV ? {
            key: `${Qy}islandsInviteNotLoaded`
          } : null === GV || function(VV) {
            return "notHome" === VV || "wilds" === VV || "visiting" === VV
          }(GV) || yI(GV) ? {
            key: `${Qy}islandsInviteGoThere`
          } : {
            key: `${Qy}islandsInviteBusy`
          }
        }(GV, iV),
        AV = () => {
          var VV;
          gV(null), null === (VV = YV.current) || void 0 === VV || VV.focus()
        };
      return (0, Ml.jsxs)("div", {
        ref: YV,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...TI(null === OV ? yV : AV),
        children: [oV && (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: dV(`${kX}islandsPlayersTitle`, {
              count: String(oV.baf2CoopMembers.length),
              max: String(oV.baf2CoopMax)
            })
          }), (0, Ml.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: oV.baf2CoopMembers.map(((VV, GV) => {
              const kV = VV.baf2MemberKey,
                iV = tI(MV.get(kV), fV, KV);
              return (0, Ml.jsxs)("li", {
                className: di()("Baf2IslandPerson", {
                  Pending: iV
                }),
                children: [(0, Ml.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Ml.jsx)("span", {
                    className: di()("Baf2IslandPersonName", {
                      Here: VV.baf2MemberHere
                    }),
                    children: VV.baf2MemberName
                  }), VV.baf2MemberHere && (0, Ml.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: dV(`${kX}islandsPlayerHere`)
                  }), 0 === GV && (0, Ml.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: dV(`${kX}islandsPlayerOwner`)
                  }), FV.remove && GV > 0 && !iV && OV !== kV && (0, Ml.jsx)(df.P, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var VV;
                      gV(kV), null === (VV = YV.current) || void 0 === VV || VV.focus()
                    },
                    children: dV(`${kX}islandsRemove`)
                  })]
                }), OV === kV && (0, Ml.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Ml.jsx)("p", {
                    children: RI(dV, `${kX}islandsRemoveConfirm`, {
                      player: VV.baf2MemberName
                    })
                  }), (0, Ml.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Ml.jsx)(df.N, {
                      onClick: () => {
                        (VV => {
                          const GV = XV.sendIslandEdit(FG, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: wV,
                            baf2MemberKey: VV.baf2MemberKey
                          });
                          LV((FV => new Map(FV).set(VV.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: GV
                          }))), AV()
                        })(VV)
                      },
                      children: dV(`${kX}islandsRemoveYes`)
                    }), (0, Ml.jsx)(df.d, {
                      onClick: AV,
                      children: dV(`${kX}islandsCancel`)
                    })]
                  })]
                })]
              }, kV)
            }))
          })]
        }), (void 0 !== tV || null !== qV) && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: dV(`${kX}islandsInviteTitle`)
        }), !oV && (void 0 !== tV || null !== qV) && (0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: dV(`${kX}islandsInviteShareNote`)
        }), 0 === (null === tV || void 0 === tV ? void 0 : tV.length) && (0, Ml.jsx)(dX, {
          openSocial: IV,
          t: dV
        }), void 0 !== tV && tV.length > 0 && (0, Ml.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: tV.map((VV => {
            const GV = !0 === VV.baf2InvitableSent || tI(jV.get(VV.baf2InvitableId), fV, KV);
            return (0, Ml.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Ml.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ml.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: VV.baf2InvitableName
                }), VV.baf2InvitableFull && !GV && (0, Ml.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: dV(`${kX}islandsInviteTheirFull`, {
                    max: String(lV)
                  })
                }), (GV || !VV.baf2InvitableFull) && (0, Ml.jsx)(df.l, {
                  className: "Baf2IslandPersonButton",
                  disabled: GV,
                  onClick: () => {
                    (VV => {
                      const GV = XV.sendIslandEdit(FG, {
                        baf2CoopAction: "invite",
                        baf2IslandId: wV,
                        baf2InvitableId: VV
                      });
                      RV((FV => new Map(FV).set(VV, {
                        atMs: Date.now(),
                        answer: GV
                      })))
                    })(VV.baf2InvitableId)
                  },
                  children: dV(GV ? `${kX}islandsInvited` : `${kX}islandsInvite`)
                })]
              })
            }, VV.baf2InvitableId)
          }))
        }), qV && (0, Ml.jsx)(UI, {
          note: qV,
          t: dV
        }), (0, Ml.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ml.jsx)(df.d, {
            onClick: yV,
            children: dV(`${kX}islandsDone`)
          })
        })]
      })
    }

    function dX(VV) {
      let {
        openSocial: GV,
        t: FV
      } = VV;
      return (0, Ml.jsxs)(Ml.Fragment, {
        children: [(0, Ml.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: FV(GV ? `${kX}islandsInviteNobody` : `${kX}islandsInviteNobodyGuest`)
        }), GV && (0, Ml.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ml.jsx)(df.d, {
            onClick: GV,
            children: FV("socialBar:social")
          })
        })]
      })
    }

    function XX(VV) {
      let {
        className: GV,
        text: FV,
        ConfirmButton: iV,
        confirmLabel: lV,
        canConfirm: fV,
        send: KV,
        done: yV,
        t: IV
      } = VV;
      const dV = (0, kV.useRef)(null);
      mI(dV);
      const XV = () => {
        yV(null)
      };
      return (0, Ml.jsxs)("div", {
        ref: dV,
        tabIndex: -1,
        className: di()("Baf2IslandForm", GV),
        ...TI(XV),
        children: [(0, Ml.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: FV
        }), (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ml.jsx)(iV, {
            disabled: !fV,
            onClick: () => {
              fV && yV(KV())
            },
            children: lV
          }), (0, Ml.jsx)(df.d, {
            onClick: XV,
            children: IV(`${kX}islandsCancel`)
          })]
        })]
      })
    }

    function MX(VV) {
      return "hidden" !== VV
    }

    function LX(VV) {
      var GV, FV;
      let {
        card: iV,
        keepOwn: lV,
        blocked: fV,
        maxIslands: KV,
        serverNowMs: yV,
        nowMs: IV,
        actions: dV,
        full: XV,
        waits: MV,
        answered: LV,
        mode: jV,
        setMode: RV,
        pending: eV,
        onSent: gV,
        switchTo: YV,
        leave: wV,
        coopOn: oV,
        openSocial: OV,
        t: tV
      } = VV;
      const qV = tf(),
        AV = iV.baf2IslandActive,
        TV = AV ? null : function(VV, GV) {
          if (VV <= 0) return null;
          const FV = GV - VV;
          if (FV < ll) return [`${Qy}islandsPlayedJustNow`];
          if (FV < VI) return [`${Qy}islandsPlayedMinutes`, {
            minutes: String(Math.floor(FV / ll))
          }];
          if (FV < GI) return [`${Qy}islandsPlayedHours`, {
            hours: String(Math.floor(FV / VI))
          }];
          const kV = Math.floor(FV / GI);
          return 1 === kV ? [`${Qy}islandsPlayedDay`] : [`${Qy}islandsPlayedDays`, {
            days: String(kV)
          }]
        }(iV.baf2IslandLastPlayedMs, yV),
        cV = void 0 === (pV = iV.baf2IslandItems) ? null : 0 === pV ? [`${Qy}islandsItemsNone`] : 1 === pV ? [`${Qy}islandsItemsOne`] : [`${Qy}islandsItems`, {
          count: String(pV)
        }];
      var pV;
      const aV = function(VV) {
          return VV ? 1 === VV ? [`${Qy}islandsWaitingOne`] : [`${Qy}islandsWaiting`, {
            count: String(VV)
          }] : null
        }(iV.baf2IslandWaiting),
        BV = iV.baf2IslandUnreadable,
        mV = iV.baf2IslandCoop,
        DV = wI(iV, dV, lV, XV, oV, fV),
        CV = (0, kV.useRef)(null);
      pI(null !== jV, CV);
      const UV = () => {
          var VV;
          RV(null), null === (VV = CV.current) || void 0 === VV || VV.focus()
        },
        JV = (VV, GV) => {
          UV(), null !== VV && gV(VV, GV)
        },
        EV = (VV, GV) => tV(`${kX}${VV}`, {
          time: dl(tV, GV)
        });
      return (0, Ml.jsxs)("li", {
        ref: CV,
        tabIndex: -1,
        className: di()("Baf2IslandCard", {
          Active: AV,
          Pending: eV,
          Shared: void 0 !== mV
        }),
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Ml.jsx)("strong", {
            className: "Baf2IslandName",
            children: iV.baf2IslandName
          }), AV && (0, Ml.jsx)("span", {
            className: "Baf2IslandBadge",
            children: tV(`${kX}islandsOnThis`)
          }), mV && (0, Ml.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: tV(`${kX}islandsShared`)
          })]
        }), "member" === (null === mV || void 0 === mV ? void 0 : mV.baf2CoopRole) && (0, Ml.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: RI(tV, `${kX}islandsSharedBy`, {
            owner: mV.baf2CoopOwner
          })
        }), void 0 !== BV && (0, Ml.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: tV("newer" === BV ? `${kX}islandsUnreadable` : `${kX}islandsDamaged`)
        }), "corrupt" === BV && XV && (0, Ml.jsx)("p", {
          className: "Baf2IslandStats",
          children: tV(`${kX}islandsDamagedFull`)
        }), void 0 === BV && (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)(CI, {
            tier: iV.baf2IslandTier,
            t: tV
          }), (0, Ml.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Ml.jsx)("span", {
              children: 1 === iV.baf2IslandQuestsDone ? tV(`${kX}islandsQuestsDoneOne`) : tV(`${kX}islandsQuestsDone`, {
                count: String(iV.baf2IslandQuestsDone)
              })
            }), (0, Ml.jsx)("span", {
              children: 1 === iV.baf2IslandMachines ? tV(`${kX}islandsMachinesOne`) : tV(`${kX}islandsMachines`, {
                count: String(iV.baf2IslandMachines)
              })
            }), cV && (0, Ml.jsx)("span", {
              children: tV(cV[0], cV[1])
            }), aV && (0, Ml.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: tV(aV[0], aV[1])
            }), TV && (0, Ml.jsx)("span", {
              children: tV(TV[0], TV[1])
            })]
          })]
        }), mV && void 0 === mV.baf2CoopState && "people" !== jV && (0, Ml.jsx)(KX, {
          members: mV.baf2CoopMembers,
          t: tV
        }), null === jV && (0, Ml.jsx)(yX, {
          card: iV,
          answered: LV,
          nowMs: IV,
          t: tV
        }), DV.note && (0, Ml.jsx)(UI, {
          note: DV.note,
          className: di()({
            Unreachable: void 0 !== (null === mV || void 0 === mV ? void 0 : mV.baf2CoopState)
          }),
          t: tV
        }), "rename" === jV && (0, Ml.jsx)(lX, {
          card: iV,
          canRename: "enabled" === DV.rename,
          done: JV,
          t: tV
        }), "delete" === jV && (0, Ml.jsx)(fX, {
          card: iV,
          canDelete: "enabled" === DV.delete,
          done: VV => {
            JV(VV, mV ? "delete" : void 0)
          },
          t: tV
        }), "people" === jV && (0, Ml.jsx)(IX, {
          card: iV,
          view: DV,
          blocked: fV,
          maxIslands: KV,
          answered: LV,
          nowMs: IV,
          done: UV,
          openSocial: OV,
          t: tV
        }), "leave" === jV && (0, Ml.jsx)(XX, {
          className: "Leave",
          text: RI(tV, `${kX}islandsLeaveConfirm`, {
            island: iV.baf2IslandName,
            owner: null !== (GV = null === (FV = iV.baf2IslandCoop) || void 0 === FV ? void 0 : FV.baf2CoopOwner) && void 0 !== GV ? GV : ""
          }),
          ConfirmButton: df.N,
          confirmLabel: tV(`${kX}islandsLeaveYes`),
          canConfirm: "enabled" === DV.leave,
          send: () => iX(qV, iV),
          done: VV => {
            JV(VV, "leave"), null !== VV && AV && wV()
          },
          t: tV
        }), "unshare" === jV && (0, Ml.jsx)(XX, {
          className: "Unshare",
          text: RI(tV, `${kX}islandsStopSharingConfirm`, {
            island: iV.baf2IslandName
          }),
          ConfirmButton: df.l,
          confirmLabel: tV(`${kX}islandsStopSharing`),
          canConfirm: "enabled" === DV.unshare,
          send: () => qV.sendIslandEdit(FG, {
            baf2CoopAction: "unshare",
            baf2IslandId: iV.baf2IslandId
          }),
          done: VV => {
            JV(VV), null !== VV && wV()
          },
          t: tV
        }), null === jV && !eV && (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": iV.baf2IslandName,
          children: [MX(DV.switch) && (0, Ml.jsx)(df.l, {
            disabled: "enabled" !== DV.switch,
            onClick: YV,
            children: "tryAgain" === DV.switchLabel ? tV(`${kX}islandsTryAgain`) : MV.switch > 0 ? EV("islandsSwitchIn", MV.switch) : tV(`${kX}islandsSwitch`)
          }), MX(DV.rename) && (0, Ml.jsx)(df.d, {
            disabled: "enabled" !== DV.rename,
            onClick: () => {
              RV("rename")
            },
            children: tV(`${kX}islandsRename`)
          }), MX(DV.people) && (0, Ml.jsx)(df.d, {
            disabled: "enabled" !== DV.people,
            onClick: () => {
              RV("people")
            },
            children: tV("players" === DV.peopleLabel ? `${kX}islandsPlayersButton` : `${kX}islandsInviteButton`)
          }), MX(DV.unshare) && (0, Ml.jsx)(df.d, {
            disabled: "enabled" !== DV.unshare,
            onClick: () => {
              RV("unshare")
            },
            children: tV(`${kX}islandsStopSharing`)
          }), MX(DV.dismiss) && (0, Ml.jsx)(df.d, {
            disabled: "enabled" !== DV.dismiss,
            onClick: () => {
              gV(iX(qV, iV), "dismiss"), AV && wV()
            },
            children: tV(`${kX}islandsDismiss`)
          }), MX(DV.leave) && (0, Ml.jsx)(df.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== DV.leave,
            onClick: () => {
              RV("leave")
            },
            children: AV && MV.switch > 0 ? EV("islandsLeaveIn", MV.switch) : tV(`${kX}islandsLeave`)
          }), MX(DV.delete) && (0, Ml.jsx)(df.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== DV.delete,
            onClick: () => {
              RV("delete")
            },
            children: MV.change > 0 && DV.deleteWaits ? EV("islandsDeleteIn", MV.change) : tV(`${kX}islandsDelete`)
          })]
        })]
      })
    }
    const jX = "buildAFactory2Game:";

    function RX(VV) {
      let {
        invite: GV,
        actions: FV,
        full: iV,
        maxIslands: lV,
        waitSeconds: fV,
        focus: KV,
        focused: yV,
        join: IV,
        decline: dV,
        t: XV
      } = VV;
      const [MV, LV] = (0, kV.useState)(!1), jV = (0, kV.useRef)(null);
      pI(MV, jV), (0, kV.useEffect)((() => {
        var VV;
        KV && (LV(!0), null === (VV = jV.current) || void 0 === VV || VV.focus(), yV())
      }), [KV, yV]);
      const RV = function(VV, GV, FV, kV, iV) {
          return FV ? {
            join: !1,
            note: {
              key: `${Qy}islandsJoinTooMany`,
              params: {
                max: String(kV)
              }
            }
          } : VV.baf2InvitePlayers >= iV ? {
            join: !1,
            note: {
              key: `${Qy}islandsJoinFull`
            }
          } : {
            join: GV.switch,
            note: null
          }
        }(GV, FV, iV, lV, 10),
        eV = GV.baf2InviteIsland,
        gV = GV.baf2InvitePlayers,
        YV = () => {
          var VV;
          LV(!1), null === (VV = jV.current) || void 0 === VV || VV.focus()
        },
        wV = fV > 0 && null === RV.note ? XV(`${jX}islandsJoinIn`, {
          time: dl(XV, fV)
        }) : XV(`${jX}islandsJoin`);
      return (0, Ml.jsxs)("li", {
        ref: jV,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...MV ? TI(YV) : {},
        children: [(0, Ml.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Ml.jsx)("strong", {
            className: "Baf2IslandName",
            children: eV
          })
        }), (0, Ml.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: RI(XV, `${jX}islandsInvitedBy`, {
            owner: GV.baf2InviteOwner
          })
        }), (0, Ml.jsx)(CI, {
          tier: GV.baf2InviteTier,
          t: XV
        }), (0, Ml.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Ml.jsx)("span", {
            children: 1 === gV ? XV(`${jX}islandsPlayersCountOne`) : XV(`${jX}islandsPlayersCount`, {
              count: String(gV)
            })
          })
        }), RV.note && (0, Ml.jsx)(UI, {
          note: RV.note,
          t: XV
        }), MV && (0, Ml.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: RI(XV, `${jX}islandsJoinConfirm`, {
            island: eV
          })
        }), !MV && (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": eV,
          children: [(0, Ml.jsx)(df.l, {
            disabled: !RV.join,
            onClick: () => {
              var VV;
              LV(!0), null === (VV = jV.current) || void 0 === VV || VV.focus()
            },
            children: wV
          }), (0, Ml.jsx)(df.d, {
            onClick: dV,
            children: XV(`${jX}islandsDecline`)
          })]
        }), MV && (0, Ml.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ml.jsx)(df.l, {
            disabled: !RV.join,
            onClick: IV,
            children: XV(`${jX}islandsJoinYes`)
          }), (0, Ml.jsx)(df.d, {
            onClick: YV,
            children: XV(`${jX}islandsCancel`)
          })]
        })]
      })
    }

    function eX(VV) {
      let {
        invites: GV,
        actions: FV,
        full: kV,
        maxIslands: iV,
        waitSeconds: lV,
        focus: fV,
        focused: KV,
        leave: yV,
        declined: IV,
        t: dV
      } = VV;
      const XV = tf();
      return (0, Ml.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Ml.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: dV(`${jX}islandsInvitesTitle`)
        }), (0, Ml.jsx)("ul", {
          className: "Baf2IslandCards",
          children: GV.map((VV => {
            const GV = VV.baf2InviteId;
            return (0, Ml.jsx)(RX, {
              invite: VV,
              actions: FV,
              full: kV,
              maxIslands: iV,
              waitSeconds: lV,
              focus: fV === GV,
              focused: KV,
              join: () => {
                XV.send(FG, {
                  baf2CoopAction: "accept",
                  baf2InviteId: GV
                }), yV()
              },
              decline: () => {
                XV.send(FG, {
                  baf2CoopAction: "decline",
                  baf2InviteId: GV
                }), IV(GV)
              },
              t: dV
            }, GV)
          }))
        })]
      })
    }
    const gX = "buildAFactory2Game:";

    function YX(VV) {
      let {
        cards: GV,
        activeName: FV,
        canStart: iV,
        waitSeconds: lV,
        leave: fV,
        t: KV
      } = VV;
      const yV = tf(),
        [IV, dV] = (0, kV.useState)(!1),
        [XV, MV] = (0, kV.useState)(""),
        LV = (0, kV.useRef)(null);
      pI(IV, LV), (0, kV.useEffect)((() => {
        var VV;
        IV && (null === (VV = LV.current) || void 0 === VV || VV.focus())
      }), [IV]);
      const jV = lI(GV),
        RV = kI(XV),
        eV = iI(RV),
        gV = () => {
          iV && !eV && (yV.send(GG, {
            baf2IslandsAction: "new",
            baf2IslandName: RV === jV ? "" : RV
          }), fV())
        },
        YV = () => {
          var VV;
          dV(!1), null === (VV = LV.current) || void 0 === VV || VV.focus()
        };
      return (0, Ml.jsxs)("li", {
        ref: LV,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...IV ? TI(YV) : {},
        children: [(0, Ml.jsx)("strong", {
          className: "Baf2IslandName",
          children: KV(`${gX}islandsNewTitle`)
        }), !IV && (0, Ml.jsx)("p", {
          className: "Baf2IslandStats",
          children: KV(`${gX}islandsNewNote`)
        }), IV && (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: RI(KV, `${gX}islandsNewConfirm`, {
              name: FV
            })
          }), (0, Ml.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [KV(`${gX}islandsNewNameLabel`), (0, Ml.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: XV,
              placeholder: jV,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: cI,
              onChange: VV => {
                MV(VV.target.value)
              },
              ...AI(gV, YV)
            })]
          }), eV && (0, Ml.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: KV(`${gX}islandsNameReserved`)
          })]
        }), (0, Ml.jsxs)("div", {
          className: di()("Baf2IslandButtons", {
            Stacked: IV
          }),
          children: [(0, Ml.jsx)(df.l, {
            disabled: !iV || IV && eV,
            onClick: () => {
              if (!IV) return MV(jV), void dV(!0);
              gV()
            },
            children: lV > 0 ? KV(`${gX}islandsNewIn`, {
              time: dl(KV, lV)
            }) : KV(IV ? `${gX}islandsNewConfirmButton` : `${gX}islandsNew`)
          }), IV && (0, Ml.jsx)(df.d, {
            onClick: YV,
            children: KV(`${gX}islandsCancel`)
          })]
        })]
      })
    }

    function wX(VV) {
      var GV, FV;
      let {
        message: iV,
        arrivedAtMs: lV,
        close: fV,
        leave: KV,
        openSocial: yV
      } = VV;
      const IV = tf(),
        {
          t: dV
        } = (0, ji.D)(),
        XV = DI(1e3),
        [MV, LV] = (0, kV.useState)(null),
        [jV, RV] = (0, kV.useState)(new Map),
        [eV, gV] = (0, kV.useState)(new Set),
        YV = iV.baf2IslandCards,
        wV = function(VV, GV, FV, kV) {
          return (null !== VV && void 0 !== VV ? VV : []).filter((VV => GV + VV.baf2InviteLeftMs > FV && !kV.has(VV.baf2InviteId)))
        }(iV.baf2IslandsInvites, lV, XV, eV),
        oV = wV.map((VV => VV.baf2InviteId)).join(" "),
        OV = (0, kV.useRef)(null),
        tV = aI(OV);
      BI(), (0, kV.useEffect)((() => {
        var VV, GV;
        null !== (VV = OV.current) && void 0 !== VV && VV.contains(document.activeElement) || (null === (GV = OV.current) || void 0 === GV || GV.focus())
      }), [iV, oV]), (0, kV.useEffect)((() => {
        RV((VV => function(VV, GV, FV, kV) {
          const iV = new Map;
          for (const lV of GV) {
            const GV = VV.get(lV.baf2IslandId);
            GV && (void 0 !== GV.untilGone || kV < GV.answer) && MI(GV, lV, FV) && iV.set(lV.baf2IslandId, GV)
          }
          return iV.size === VV.size ? VV : iV
        }(VV, iV.baf2IslandCards, Date.now(), iV.baf2IslandsAnswered)))
      }), [iV]);
      const qV = FI(lV, iV.baf2IslandsWaitMs, XV),
        AV = iV.baf2IslandsBlocked,
        TV = II(AV, qV),
        cV = function(VV, GV) {
          const FV = II(VV, 0);
          return {
            switch: FV.switch ? GV : 0,
            change: FV.change ? GV : 0
          }
        }(AV, qV),
        pV = YV.length >= iV.baf2IslandsMax,
        aV = YV.length > 0,
        BV = function(VV, GV, FV) {
          return VV + Math.max(0, FV - GV)
        }(iV.baf2IslandsNowMs, lV, XV),
        mV = null !== (GV = null === (FV = YV.find((VV => VV.baf2IslandActive))) || void 0 === FV ? void 0 : FV.baf2IslandName) && void 0 !== GV ? GV : "",
        DV = function(VV) {
          const GV = VV.filter(YI).length;
          return GV <= 1 && GV < VV.length
        }(YV),
        CV = !0 === iV.baf2IslandsCoop,
        UV = function(VV, GV) {
          const FV = VV.find((VV => VV.baf2IslandActive)),
            kV = null === FV || void 0 === FV ? void 0 : FV.baf2IslandCoop;
          return FV && "member" === (null === kV || void 0 === kV ? void 0 : kV.baf2CoopRole) ? {
            key: `${Qy}islandsKeepOwnMember`,
            names: {
              owner: kV.baf2CoopOwner,
              island: FV.baf2IslandName
            }
          } : {
            key: GV ? `${Qy}islandsKeepOwn` : `${Qy}islandsKeepOwnSolo`
          }
        }(YV, CV),
        [JV, EV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        void 0 !== iV.baf2IslandsFocusInvite && EV(iV.baf2IslandsFocusInvite)
      }), [iV]);
      const uV = (0, kV.useCallback)((() => {
          EV(null)
        }), []),
        rV = MV ? YV.find((VV => VV.baf2IslandId === MV.id)) : void 0,
        ZV = MV && rV && "hidden" !== wI(rV, TV, DV, pV, CV, AV)[MV.mode] ? MV : null;
      return (0, Ml.jsx)(If.d, {
        close: fV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ml.jsxs)("section", {
          ref: OV,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: tV ? {
            marginTop: `${tV.marginTop}px`,
            maxHeight: `${tV.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: dV(`${gX}islandsTitle`)
              }), aV && (0, Ml.jsx)("p", {
                children: dV(`${gX}islandsSubtitle`, {
                  count: String(YV.length),
                  max: String(iV.baf2IslandsMax)
                })
              })]
            }), (0, Ml.jsx)(df.g, {
              ariaLabel: dV(`${gX}islandsClose`),
              onClick: fV
            })]
          }), (0, Ml.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== AV && (0, Ml.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: RI(dV, fI(AV, KI(YV)), {
                island: mV
              })
            }), aV && wV.length > 0 && (0, Ml.jsx)(eX, {
              invites: wV,
              actions: TV,
              full: pV,
              maxIslands: iV.baf2IslandsMax,
              waitSeconds: cV.switch,
              focus: JV,
              focused: uV,
              leave: KV,
              declined: VV => {
                gV((GV => new Set(GV).add(VV)))
              },
              t: dV
            }), aV && (0, Ml.jsxs)(Ml.Fragment, {
              children: [pV && (0, Ml.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: dV(`${gX}islandsFull`, {
                  max: String(iV.baf2IslandsMax)
                })
              }), (0, Ml.jsx)("p", {
                className: "Baf2IslandsNote",
                children: RI(dV, UV.key, UV.names)
              }), (0, Ml.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [YV.map((VV => {
                  const GV = VV.baf2IslandId;
                  return (0, Ml.jsx)(LX, {
                    card: VV,
                    keepOwn: DV,
                    coopOn: CV,
                    openSocial: yV,
                    blocked: AV,
                    maxIslands: iV.baf2IslandsMax,
                    serverNowMs: BV,
                    nowMs: XV,
                    actions: TV,
                    full: pV,
                    waits: cV,
                    answered: iV.baf2IslandsAnswered,
                    mode: (null === ZV || void 0 === ZV ? void 0 : ZV.id) === GV ? ZV.mode : null,
                    setMode: VV => {
                      LV(null === VV ? null : {
                        id: GV,
                        mode: VV
                      })
                    },
                    pending: MI(jV.get(GV), VV, XV),
                    onSent: (FV, kV) => {
                      RV((iV => {
                        const lV = {
                          atMs: Date.now(),
                          from: VV.baf2IslandName,
                          answer: FV
                        };
                        return new Map(iV).set(GV, kV ? {
                          ...lV,
                          untilGone: kV
                        } : lV)
                      }))
                    },
                    leave: KV,
                    switchTo: () => {
                      IV.send(GG, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: GV
                      }), KV()
                    },
                    t: dV
                  }, GV)
                })), !pV && (0, Ml.jsx)(YX, {
                  cards: YV,
                  activeName: mV,
                  canStart: TV.change,
                  waitSeconds: cV.change,
                  leave: KV,
                  t: dV
                })]
              })]
            })]
          })]
        })
      })
    }
    var oX = FV(5086);
    const OX = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        lk: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      tX = Object.keys(OX),
      qX = new Set([...Object.keys(rG), ...[...qG.Press.recipes, ...qG["Wire Mill"].recipes].map((VV => VV.output))]),
      AX = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      TX = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      cX = / Bar$|Alloy$/,
      pX = /Porkchop|Beef|Mutton|Venison|Steak/,
      aX = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const BX = (0, kV.memo)((function(VV) {
      let {
        item: GV,
        name: FV,
        amount: kV,
        selected: iV,
        small: lV,
        onPick: fV
      } = VV;
      return (0, Ml.jsxs)("button", {
        type: "button",
        className: di()("Baf2TermTile", {
          On: iV,
          Small: lV
        }),
        "aria-label": `${FV}: ${kV}`,
        "aria-pressed": iV,
        onClick: () => {
          fV(GV)
        },
        children: [(0, Ml.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2TermCount",
          children: yl(kV, 1e4)
        }), !lV && (0, Ml.jsx)("span", {
          className: "Baf2TermName",
          children: FV
        })]
      })
    }));

    function mX(VV) {
      let {
        store: GV,
        close: FV,
        send: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), {
        isTouchScreen: fV
      } = (0, li.l)(["isTouchScreen"]);
      ! function(VV) {
        const [GV, FV] = (0, kV.useState)(VV.version);
        (0, kV.useEffect)((() => (FV(VV.version), VV.subscribe((() => {
          FV(VV.version)
        })))), [VV])
      }(GV);
      const [KV, yV] = (0, kV.useState)("all"), [IV, dV] = (0, kV.useState)(!1), [XV, MV] = (0, kV.useState)(""), [LV, jV] = (0, kV.useState)(""), [RV, eV] = (0, kV.useState)(null), [gV, YV] = (0, kV.useState)(!1), [wV, oV, OV] = function() {
        const VV = (0, kV.useRef)(null),
          [GV, FV] = (0, kV.useState)(!1),
          iV = () => {
            const GV = VV.current;
            FV(null !== GV && GV.scrollLeft + GV.clientWidth < GV.scrollWidth - 1)
          };
        return (0, kV.useEffect)(iV), (0, kV.useEffect)((() => {
          const GV = VV.current;
          if (!GV) return;
          const FV = new ResizeObserver(iV);
          return FV.observe(GV), () => {
            FV.disconnect()
          }
        }), []), [VV, GV, iV]
      }(), tV = (0, kV.useMemo)((() => new Map), [lV]), qV = VV => {
        let GV = tV.get(VV);
        return void 0 === GV && (GV = function(VV, GV) {
          const FV = /^(.+) \((.+)\)$/.exec(VV);
          return FV ? GV(FV[2], FV[1]) : VV
        }((0, Hi.f)(lV, VV), ((VV, GV) => lV("buildAFactory2Game:terminalTileKind", {
          kind: VV,
          base: GV
        }))), tV.set(VV, GV)), GV
      }, AV = GV.isReadOnly(), TV = gV && !AV, cV = GV.recent(), pV = GV.items(), aV = LV.trim().toLowerCase(), BV = TV ? GV.heldItems(RV) : ("recent" === KV ? cV : pV).filter((VV => {
        const GV = qV(VV);
        return ("all" === KV || "recent" === KV || function(VV) {
          return Gl(VV) ? "farm" : AX.test(VV) ? "nuclear" : cX.test(VV) ? "bars" : pX.test(VV) ? "farm" : TX.test(VV) ? "lk" : qX.has(VV) ? "parts" : aX.test(VV) ? "farm" : "other"
        }(VV) === KV) && ("" === aV || GV.toLowerCase().includes(aV)) && ("" === XV || GV.toUpperCase().startsWith(XV))
      })), mV = new Set(pV.map((VV => qV(VV).charAt(0).toUpperCase()))), DV = VV => TV ? GV.heldAmount(VV) : GV.amount(VV), CV = !TV && "recent" !== KV && cV.length > 0, UV = function(VV, GV) {
        return null !== VV && GV.includes(VV) ? VV : null
      }(RV, CV ? [...BV, ...cV] : BV), JV = null === UV ? 0 : GV.amount(UV), EV = null === UV ? 0 : DV(UV), uV = (0, kV.useCallback)((VV => {
        eV((GV => GV === VV ? null : VV))
      }), []), rV = VV => EV > 0 || TV && null === UV && "fill" === VV && BV.length > 0, ZV = TV ? [
        ["one", lV("buildAFactory2Game:terminalStoreOne")],
        ["stack", lV("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", lV(null === UV ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", lV("buildAFactory2Game:terminalTakeOne")],
        ["stack", lV("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", lV("buildAFactory2Game:terminalFill")]
      ], WV = TV ? lV("buildAFactory2Game:terminalStoreEmpty") : "" !== XV ? lV("buildAFactory2Game:terminalEmptyLetter", {
        letter: XV
      }) : "" !== aV ? lV("buildAFactory2Game:terminalEmptySearch", {
        query: LV
      }) : lV("buildAFactory2Game:terminalEmpty");
      return (0, Ml.jsx)(If.d, {
        close: FV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              children: [(0, Ml.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: lV(GV.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Ml.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Ml.jsx)("span", {
                  className: di()({
                    Off: TV
                  }),
                  children: lV("buildAFactory2Game:terminalSubtitle", {
                    count: String(GV.siloCount())
                  })
                }), !AV && (0, Ml.jsx)("span", {
                  className: di()({
                    Off: !TV
                  }),
                  children: lV("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !AV && (0, Ml.jsx)(oX.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: lV("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: lV("buildAFactory2Game:terminalModeStore")
              }],
              value: TV ? "store" : "take",
              onChange: VV => {
                YV("store" === VV), eV(null)
              },
              ariaLabel: lV("buildAFactory2Game:terminalModes")
            }), (0, Ml.jsx)(df.g, {
              onClick: FV
            })]
          }), (0, Ml.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Ml.jsxs)("div", {
              className: di()("Baf2TermTools", {
                Hidden: TV
              }),
              children: [(0, Ml.jsx)("div", {
                ref: wV,
                className: di()("Baf2TermChips", {
                  MoreRight: oV
                }),
                onScroll: OV,
                children: IV ? (0, Ml.jsxs)(Ml.Fragment, {
                  children: [(0, Ml.jsx)("button", {
                    type: "button",
                    "aria-label": lV("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      dV(!1), MV("")
                    },
                    children: "\u2190"
                  }), [...mV].sort().map((VV => (0, Ml.jsx)("button", {
                    type: "button",
                    className: di()({
                      On: XV === VV
                    }),
                    onClick: () => {
                      MV(XV === VV ? "" : VV)
                    },
                    children: VV
                  }, VV)))]
                }) : (0, Ml.jsxs)(Ml.Fragment, {
                  children: [(0, Ml.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      dV(!0)
                    },
                    children: lV("buildAFactory2Game:terminalLetters")
                  }), tX.map((VV => (0, Ml.jsx)("button", {
                    type: "button",
                    className: di()({
                      On: KV === VV
                    }),
                    onClick: () => {
                      yV(VV)
                    },
                    children: lV(OX[VV])
                  }, VV)))]
                })
              }), !fV && (0, Ml.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: LV,
                placeholder: lV("buildAFactory2Game:terminalSearch"),
                "aria-label": lV("buildAFactory2Game:terminalSearch"),
                onChange: VV => {
                  jV(VV.target.value)
                },
                onKeyDown: VV => {
                  VV.stopPropagation()
                }
              }), (0, Ml.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": lV("buildAFactory2Game:terminalResort"),
                title: lV("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  GV.resort()
                },
                children: "\u21c5"
              })]
            }), CV && (0, Ml.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Ml.jsx)("span", {
                children: lV(OX.recent)
              }), cV.map((VV => (0, Ml.jsx)(BX, {
                item: VV,
                name: qV(VV),
                amount: GV.amount(VV),
                selected: UV === VV,
                small: !0,
                onPick: uV
              }, VV)))]
            }), (0, Ml.jsx)("div", {
              className: "Baf2TermTiles",
              children: BV.length > 0 ? BV.map((VV => (0, Ml.jsx)(BX, {
                item: VV,
                name: qV(VV),
                amount: DV(VV),
                selected: UV === VV,
                onPick: uV
              }, VV))) : (0, Ml.jsx)("p", {
                className: "Baf2TermEmpty",
                children: WV
              })
            }), (0, Ml.jsxs)("div", {
              className: di()("Baf2TermActions", {
                Hidden: TV && 0 === BV.length
              }),
              children: [(0, Ml.jsx)("span", {
                className: "Baf2TermPicked",
                children: AV ? (0, Ml.jsxs)(Ml.Fragment, {
                  children: [null !== UV && JV > 0 ? qV(UV) : lV("buildAFactory2Game:terminalVisiting"), (0, Ml.jsx)("small", {
                    children: lV("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== UV ? (0, Ml.jsxs)(Ml.Fragment, {
                  children: [qV(UV), (0, Ml.jsx)("small", {
                    children: lV("buildAFactory2Game:terminalStored", {
                      amount: JV.toLocaleString()
                    })
                  })]
                }) : lV(TV ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !AV && ZV.map((VV => {
                let [FV, kV] = VV;
                const lV = "fill" === FV ? df.h : df.d;
                return (0, Ml.jsx)(lV, {
                  className: "Baf2TermTake",
                  disabled: !rV(FV),
                  onClick: () => {
                    (VV => {
                      rV(VV) && iV(null === UV ? GV.putAll() : TV ? GV.put(VV, UV) : GV.take(VV, UV))
                    })(FV)
                  },
                  children: kV
                }, FV)
              }))]
            })]
          })]
        })
      })
    }

    function DX(VV) {
      let {
        kind: GV,
        icon: FV,
        label: kV,
        number: iV,
        preview: lV,
        note: fV,
        tone: KV = null,
        share: yV,
        onExplain: IV
      } = VV;
      return (0, Ml.jsxs)("button", {
        type: "button",
        className: di()("NxLane", GV, {
          Warn: "warn" === KV,
          Danger: "danger" === KV
        }),
        onClick: IV,
        children: [(0, Ml.jsxs)("span", {
          className: "NxLaneHead",
          children: [FV, (0, Ml.jsx)("span", {
            className: "NxLaneLabel",
            children: kV
          })]
        }), (0, Ml.jsxs)("span", {
          className: "NxLaneNum",
          children: [iV, lV && (0, Ml.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", lV]
          })]
        }), (0, Ml.jsx)("span", {
          className: "NxLaneNote",
          children: fV
        }), void 0 !== yV && (0, Ml.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, yV)) + "%"
          }
        })]
      })
    }

    function CX(VV) {
      let {
        kind: GV,
        step: FV,
        short: kV,
        planned: iV
      } = VV;
      return (0, Ml.jsx)("i", {
        className: di()("NxPipe", GV, `Step${FV}`, {
          Short: kV,
          Planned: iV
        }),
        "aria-hidden": "true"
      })
    }

    function UX(VV) {
      let {
        max: GV,
        bands: FV,
        ticks: kV,
        now: iV,
        settle: lV,
        settleTone: fV,
        onExplain: KV
      } = VV;
      const yV = VV => Math.max(0, Math.min(GV, VV)) / GV * 100 + "%";
      let IV = 0;
      return (0, Ml.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: KV,
        children: [(0, Ml.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [FV.map((VV => {
            const GV = {
              bottom: yV(IV),
              height: `calc(${yV(VV.upTo)} - ${yV(IV)})`
            };
            return IV = VV.upTo, (0, Ml.jsx)("i", {
              className: di()("NxGaugeBand", VV.kind),
              style: GV
            }, VV.kind)
          })), null !== iV && (0, Ml.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: yV(iV)
            }
          }), void 0 !== lV && null !== lV && (0, Ml.jsx)("i", {
            className: di()("NxGaugeSettle", {
              Bad: "bad" === fV
            }),
            style: {
              bottom: yV(lV)
            }
          })]
        }), (0, Ml.jsx)("span", {
          className: "NxGaugeTicks",
          children: kV.map((VV => (0, Ml.jsx)("small", {
            style: {
              bottom: yV(VV)
            },
            children: VV
          }, VV)))
        })]
      })
    }

    function JX(VV) {
      const [GV, FV] = (0, kV.useState)(null), [iV, lV] = (0, kV.useState)((() => {
        try {
          return null === window.localStorage.getItem(VV)
        } catch {
          return !1
        }
      })), fV = (0, kV.useRef)(null);
      (0, kV.useEffect)((() => () => {
        null !== fV.current && clearTimeout(fV.current)
      }), []);
      const KV = (0, kV.useCallback)((GV => {
          FV(GV), lV(!1);
          try {
            window.localStorage.setItem(VV, "1")
          } catch {}
          null !== fV.current && clearTimeout(fV.current), fV.current = setTimeout((() => {
            fV.current = null, FV(null)
          }), 5e3)
        }), [VV]),
        yV = (0, kV.useCallback)(((GV, FV) => {
          const kV = `${VV}:${GV}`;
          try {
            if (null !== window.localStorage.getItem(kV)) return;
            window.localStorage.setItem(kV, "1")
          } catch {
            return
          }
          KV(FV)
        }), [KV, VV]);
      return {
        explained: GV,
        hinting: iV,
        explain: KV,
        explainOnce: yV
      }
    }

    function EX(VV) {
      let {
        text: GV,
        tone: FV,
        explained: kV
      } = VV;
      return (0, Ml.jsxs)("p", {
        className: di()("NxStatus", null === kV ? FV : "Explain"),
        "aria-live": "polite",
        children: [null !== kV && (0, Ml.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== kV && void 0 !== kV ? kV : GV]
      })
    }
    const uX = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function rX(VV, GV) {
      const FV = Number(VV[GV]);
      return 1 === FV || 2 === FV || 3 === FV ? FV : 0
    }

    function ZX(VV) {
      return !!fy("reactor", VV.baf2RxNeed) || void 0 !== VV.baf2RxLayout && VV.baf2RxNeed.some((VV => {
        let [GV, FV] = VV;
        return FV > 0 && uX.includes(GV)
      }))
    }
    const WX = "buildAFactory2Game:";

    function vX(VV) {
      let {
        status: GV,
        store: FV,
        busy: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)();
      return function(VV) {
        return 0 !== (VV.baf2RxFlags & EV) && (!VV.baf2RxFormed || void 0 !== VV.baf2RxLayout)
      }(GV) ? (0, Ml.jsx)(df.h, {
        disabled: !ZX(GV) || kV,
        onClick: () => {
          FV.tap("fill", (() => {
            FV.send("fill")
          }))
        },
        children: iV(void 0 !== GV.baf2RxLayout ? `${WX}rxFillLayout` : `${WX}rxFill`)
      }) : null
    }

    function SX(VV) {
      let {
        status: GV,
        store: FV,
        readOnly: iV,
        bare: lV = !1
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), KV = GV.baf2RxLayout, [yV, IV, dV] = GV.baf2RxDims, XV = (0, kV.useMemo)((() => {
        if (void 0 === KV) return 0;
        const VV = Uint8Array.from(KV, ((VV, GV) => rX(KV, GV)));
        return uK([yV - 2, IV - 2, dV - 2], VV).max
      }), [KV, yV, IV, dV]);
      return void 0 === KV ? null : (0, Ml.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!lV && (0, Ml.jsx)("span", {
          className: "Baf2RxHint",
          children: fV(`${WX}rxLayoutLine`, {
            amount: Ly(XV)
          })
        }), !iV && (0, Ml.jsx)(df.d, {
          onClick: () => {
            FV.send("layout", 0)
          },
          children: fV(`${WX}rxLayoutHide`)
        })]
      })
    }
    const PX = "buildAFactory2Game:",
      HX = {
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

    function nX(VV) {
      let {
        id: GV,
        title: FV,
        body: kV,
        bodyParams: iV,
        yes: lV,
        cancel: fV,
        confirm: KV
      } = VV;
      const {
        t: yV
      } = (0, ji.D)();
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": GV,
        children: [(0, Ml.jsx)("h3", {
          id: GV,
          children: yV(FV)
        }), (0, Ml.jsx)("p", {
          children: yV(kV, iV)
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Ml.jsx)(df.e, {
            onClick: fV,
            children: yV(`${PX}rxCancel`)
          }), (0, Ml.jsx)(df.N, {
            onClick: KV,
            children: yV(lV)
          })]
        })]
      })
    }

    function xX(VV) {
      const [GV, FV] = (0, kV.useState)((() => VV.get()));
      return (0, kV.useEffect)((() => (FV(VV.get()), VV.subscribe((() => {
        FV(VV.get())
      })))), [VV]), GV
    }

    function sX(VV) {
      let {
        kind: GV,
        cap: FV,
        busy: iV = !1,
        whyNot: lV = null,
        apart: fV
      } = VV;
      const {
        t: KV
      } = (0, ji.D)(), [yV, IV] = (0, kV.useState)(!1), dV = null !== lV, XV = (0, kV.useRef)(null);
      if ((0, kV.useEffect)((() => {
          dV && IV(!1)
        }), [dV]), (0, kV.useLayoutEffect)((() => {
          var VV;
          const GV = null === (VV = XV.current) || void 0 === VV ? void 0 : VV.firstElementChild;
          dV ? null === GV || void 0 === GV || GV.setAttribute("aria-disabled", "true") : iV || null === GV || void 0 === GV || GV.removeAttribute("aria-disabled")
        })), !yV || dV) return (0, Ml.jsx)("span", {
        ref: XV,
        className: "Baf2RxApartWrap",
        children: (0, Ml.jsx)(df.e, {
          disabled: iV,
          className: di()({
            Baf2RxNotYet: dV
          }),
          onClick: () => {
            lV ? lV() : IV(!0)
          },
          children: KV(`${PX}rxApart`)
        })
      });
      const MV = "battery" === GV,
        LV = void 0 === FV ? `${PX}batApartConfirmBodyPlan` : `${PX}batApartConfirmBody`;
      return (0, Ml.jsx)(nX, {
        id: `baf2ApartTitle_${GV}`,
        title: MV ? `${PX}batApartConfirmTitle` : `${PX}rxApartConfirmTitle`,
        body: MV ? LV : `${PX}rxApartConfirmBody`,
        bodyParams: void 0 === FV ? void 0 : {
          cap: FV
        },
        yes: `${PX}rxApart`,
        cancel: () => {
          IV(!1)
        },
        confirm: () => {
          IV(!1), fV()
        }
      })
    }

    function NX(VV) {
      let {
        mood: GV,
        big: FV
      } = VV;
      const kV = HX[GV],
        iV = [];
      return kV.rows.forEach(((VV, GV) => {
        for (let FV = 0; FV < VV.length; FV++) "." !== VV[FV] && iV.push((0, Ml.jsx)("rect", {
          x: FV + 1,
          y: GV + 1,
          width: 1,
          height: 1,
          fill: "w" === VV[FV] ? "#8fd3ff" : kV.colour
        }, `${FV},${GV}`))
      })), (0, Ml.jsxs)("svg", {
        className: di()("Baf2RxFace", {
          Big: FV,
          Alarm: "alarm" === GV
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Ml.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Ml.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), iV]
      })
    }

    function zX(VV) {
      return Kl(VV, "+").replace("+", "")
    }

    function bX(VV) {
      let {
        kind: GV,
        dims: FV,
        cap: kV,
        disabled: iV,
        compact: lV,
        resize: fV
      } = VV;
      const {
        t: KV
      } = (0, ji.D)(), {
        min: yV,
        max: IV
      } = aF(GV), dV = Math.min(kV, IV), XV = [`${PX}rxWide`, `${PX}rxTall`, `${PX}rxDeep`], MV = {
        w: String(FV[0]),
        h: String(FV[1]),
        d: String(FV[2]),
        blocks: String(My(GV, FV))
      };
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Ml.jsx)("div", {
          className: "Baf2RxSteppers",
          children: FV.map(((VV, GV) => {
            const lV = kV => {
                const iV = [FV[0], FV[1], FV[2]];
                iV[GV] = VV + kV, fV(iV)
              },
              MV = VV >= dV;
            return (0, Ml.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Ml.jsx)("button", {
                type: "button",
                "aria-label": KV(`${PX}rxSmaller`),
                disabled: iV || VV <= yV,
                onClick: () => {
                  lV(-1)
                },
                children: "\u2212"
              }), (0, Ml.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [VV, (0, Ml.jsx)("small", {
                  children: KV(XV[GV])
                })]
              }), (0, Ml.jsx)("button", {
                type: "button",
                "aria-label": KV(`${PX}rxBigger`),
                disabled: iV || MV,
                onClick: () => {
                  lV(1)
                },
                children: MV && kV < IV ? "\ud83d\udd12" : "+"
              })]
            }, XV[GV])
          }))
        }), !lV && (0, Ml.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === GV ? KV(`${PX}rxSizeLine`, {
            ...MV,
            water: String(Xy(FV))
          }) : KV(`${PX}batSizeLine`, MV)
        })]
      })
    }

    function hX(VV) {
      let {
        on: GV,
        label: FV,
        disabled: kV,
        locked: iV,
        pending: lV,
        toggle: fV
      } = VV;
      return (0, Ml.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": GV,
        disabled: kV,
        "aria-disabled": iV || void 0,
        className: di()("Baf2RxSwitch", {
          On: GV,
          Locked: iV,
          Pending: lV
        }),
        onClick: fV,
        children: [(0, Ml.jsx)("span", {
          className: "Baf2RxKnob"
        }), FV]
      })
    }
    const QX = "buildAFactory2Game:",
      VM = .95;

    function GM(VV, GV) {
      return 0 !== (VV.baf2RxFlags & GV)
    }

    function FM(VV) {
      return "cryo" === VV ? lG.p : lG.q
    }

    function kM(VV) {
      var GV, FV, kV, iV, lV, fV, KV, yV, IV;
      return VV.baf2RxCryo ? {
        gM: "cryo",
        usePerS: null !== (iV = VV.baf2RxCryoUse) && void 0 !== iV ? iV : 0,
        needPerS: null !== (lV = VV.baf2RxCryoNeed) && void 0 !== lV ? lV : 0,
        inPerS: null !== (fV = VV.baf2RxCryoIn) && void 0 !== fV ? fV : 0,
        stored: null !== (KV = VV.baf2RxCryoStored) && void 0 !== KV ? KV : 0,
        makersShort: null !== (yV = VV.baf2RxMixersShort) && void 0 !== yV ? yV : 0,
        waterBeside: null !== (IV = VV.baf2RxWaterUse) && void 0 !== IV ? IV : 0,
        pct: VV.baf2RxWater
      } : {
        gM: "water",
        usePerS: null !== (GV = VV.baf2RxWaterUse) && void 0 !== GV ? GV : 0,
        needPerS: null !== (FV = VV.baf2RxWaterNeed) && void 0 !== FV ? FV : 0,
        inPerS: VV.baf2RxWaterIn,
        stored: VV.baf2RxWaterStored,
        makersShort: null !== (kV = VV.baf2RxCondensersShort) && void 0 !== kV ? kV : 0,
        waterBeside: 0,
        pct: VV.baf2RxWater
      }
    }

    function iM(VV) {
      const GV = "running" === VV.baf2RxState || "idle" === VV.baf2RxState;
      return VV.baf2RxFormed && VV.baf2RxTarget !== VV.baf2RxThrottle && GV ? lM(VV, VV.baf2RxTarget) : null
    }

    function lM(VV, GV) {
      const [FV, kV, iV, , , , lV, , fV] = VV.baf2RxStats, KV = GM(VV, UV), yV = kM(VV), IV = yV.pct / 100, {
        gen: dV,
        out: XV,
        load: MV
      } = function(VV, GV, FV, kV) {
        const iV = FV ? BK : 1,
          lV = Math.min(VV.fuelHeat * iV * Math.max(0, Math.min(1, GV)), VV.size * iV);
        return {
          gen: lV,
          out: lV,
          load: NK(lV, VV.cooling, kV)
        }
      }({
        fuelHeat: FV,
        cooling: kV,
        size: iV
      }, GV / 100, KV, IV), LV = bK(lV || EK(...VV.baf2RxDims)), jV = VV.baf2RxHeat, RV = Math.abs(MV - jV), eV = function(VV, GV, FV, kV) {
        let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lG.q;
        const lV = FV ? BK : 1,
          fV = Math.min(VV.fuelHeat * lV * GV / 100, VV.size * lV),
          KV = fV,
          yV = VV.fuelHeat * lV,
          IV = VV.cooling * sK(kV.pct / 100),
          dV = yV > 0 && IV < VV.size * lV ? Math.floor(100 * IV / yV) : 100,
          XV = fV * iV - kV.inPerS;
        return {
          out: KV,
          hotAbove: dV >= 100 ? null : Math.max(0, dV),
          waterSecs: kV.pct >= 100 && XV > 1e-6 ? Math.max(0, kV.stored) / XV : null
        }
      }({
        fuelHeat: FV,
        cooling: kV,
        size: iV
      }, GV, KV, {
        pct: yV.pct,
        inPerS: yV.inPerS,
        stored: yV.stored
      }, FM(yV.gM));
      return {
        pct: GV,
        out: XV,
        coolPerS: dV * FM(yV.gM),
        pelletsPerMin: fV > 0 ? XV / fV * 60 : 0,
        settle: MV,
        settleS: RV > 2 ? LV * Math.log(RV / 2) : 0,
        overheatS: MV > 100 && jV < 100 ? LV * Math.log((MV - jV) / (MV - 100)) : null,
        hotAbove: eV.hotAbove,
        coolantSecs: eV.waterSecs
      }
    }

    function fM(VV) {
      return VV.baf2RxThrottle <= 0 && "running" !== VV.baf2RxState ? 0 : lM(VV, VV.baf2RxTarget).pelletsPerMin / 60
    }

    function KM(VV, GV) {
      if (VV <= 0 || GV <= 0) return 0;
      const FV = VV / GV;
      return FV < .25 ? 1 : FV < .5 ? 2 : FV < .8 ? 3 : 4
    }

    function yM(VV, GV) {
      const FV = {};
      for (const [kV, iV] of Object.entries(GV.params)) FV[kV] = "time" === kV ? dl(VV, iV) : "amount" === kV ? Ly(iV) : String(Math.round(iV));
      return VV(GV.key, FV)
    }

    function IM(VV, GV) {
      return {
        key: `${QX}${VV}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: GV
      }
    }

    function dM(VV) {
      var GV;
      const FV = GM(VV, UV),
        kV = "running" === VV.baf2RxState,
        iV = Gy(VV),
        lV = VV.baf2RxHeat;
      var fV;
      if (kV && lV > pK) return {
        key: null !== (fV = iV.fix) && void 0 !== fV ? fV : `${QX}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const KV = kV ? lM(VV, VV.baf2RxTarget).coolantSecs : null,
        yV = "cryo" === kM(VV).gM;
      if (null !== KV && KV >= 1 && KV <= 30) return IM(yV ? "rxWarnCryo" : "rxWarnWater", "bad");
      const IV = UK(EK(...VV.baf2RxDims)).waste,
        dV = kV ? Ky(VV, IV, fM(VV)).fullInS : null;
      if (null !== dV && dV <= 120 && VV.baf2RxWaste >= .5 * IV) return IM("rxWarnWaste", "warn");
      if (null !== KV && KV >= 1) return IM(yV ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: KV
      });
      const XV = "noWater" === VV.baf2RxState && lV > pK;
      if (VV.baf2RxDamage >= 1 && !XV) return IM("rxDamagedHeals", "warn", {
        pct: VV.baf2RxDamage
      });
      if (VV.baf2RxCryoCut) return IM("rxFix_cryoCut", "warn");
      const MV = kM(VV);
      if ("noWater" === VV.baf2RxState && "cryo" === MV.gM) return IM("noWater" === VV.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const LV = iV.fix === `${QX}rxFix_scramCool` || "idle" === VV.baf2RxState && VV.baf2RxTarget <= 0;
      if (LV && VV.baf2RxFuel <= 0) return IM("rxFix_noFuel", "warn");
      if (LV && VV.baf2RxWaterIn <= 0 && (null !== (GV = VV.baf2RxCryoIn) && void 0 !== GV ? GV : 0) <= 0) return IM("rxFix_noWater", "warn");
      const jV = iV.fix === `${QX}rxFix_scramCool` ? ky(VV) : null;
      if (null !== jV) return {
        key: jV.key,
        params: {
          amount: jV.amount
        },
        tone: "info"
      };
      if ("running" !== VV.baf2RxState && "idle" !== VV.baf2RxState && null !== iV.fix) return {
        key: iV.fix,
        params: {},
        tone: "scram" === VV.baf2RxState ? "info" : XV ? "bad" : "warn"
      };
      var RV;
      if ("idle" === VV.baf2RxState && VV.baf2RxTarget <= 0) return {
        key: null !== (RV = iV.fix) && void 0 !== RV ? RV : `${QX}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const eV = VV.baf2RxCryoStarved;
      if ("cryo" === MV.gM && eV && MV.needPerS > 0 && MV.usePerS < VM * MV.needPerS) return IM("noWater" === eV ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const gV = "cryo" === MV.gM,
        YV = MV.needPerS > 0 && MV.usePerS < VM * MV.needPerS;
      if (gV ? YV || MV.makersShort > 0 && MV.pct < 100 : MV.pct < 100) {
        const GV = gV && YV ? Math.floor(100 * MV.usePerS / MV.needPerS) : Math.min(100, MV.pct);
        if (MV.makersShort > 0) {
          return IM(`${gV?"rxCryoShortLine":"rxWaterShortLine"}${1===MV.makersShort?"One":""}${!gV&&VV.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: GV,
            count: MV.makersShort
          })
        }
        return IM(gV ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: GV
        })
      }
      const wV = function(VV) {
        const [GV, FV, kV] = VV.baf2RxStats, iV = kM(VV), lV = zK({
          fuelHeat: GV,
          cooling: FV,
          size: kV
        }, "cryo" === iV.gM ? lG.h : 1, !0);
        return Math.max(0, lV * FM(iV.gM) - iV.inPerS)
      }(VV);
      if (FV && wV > 0) return IM("cryo" === MV.gM ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(wV)
      });
      if (lV >= nK) return IM("rxHotLine", "warn");
      const oV = lM(VV, VV.baf2RxTarget);
      var OV;
      if (null !== oV.overheatS) return IM("rxWillOverheat", "bad", {
        pct: VV.baf2RxTarget,
        time: oV.overheatS,
        safe: null !== (OV = oV.hotAbove) && void 0 !== OV ? OV : 100
      });
      if (Math.abs(oV.settle - lV) >= 3) return IM("rxSettling", "info", {
        pct: VV.baf2RxTarget,
        heat: Math.round(oV.settle),
        time: oV.settleS
      });
      const tV = ky(VV);
      if (null !== tV) return {
        key: tV.key,
        params: {
          amount: tV.amount
        },
        tone: "info"
      };
      const qV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== GV && ("running" !== GV || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === VV.rods ? `${hK}rxLimitNoRods` : `${hK}rxLimit_${HK(VV)}`
      }({
        rods: VV.baf2RxStats[3],
        ...Fy(VV)
      }, VV.baf2RxState, VV.baf2RxOut >= VM * VV.baf2RxMaxNow, !1);
      if (qV === `${QX}rxLimit_size`) {
        const [GV, , FV, kV] = VV.baf2RxStats, iV = kV > 0 && GV > 0 ? Math.ceil(FV / (GV / kV) - 1e-9) : kV, lV = VV.baf2RxDims.every((VV => VV >= aF("reactor").max));
        if (iV < kV) return IM(lV ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: iV,
          have: kV
        });
        if (lV) return IM("rxLimit_sizeMax", "info")
      }
      return null !== qV ? {
        key: qV,
        params: {},
        tone: "info"
      } : IM("rxSteady", "ok", {
        pct: VV.baf2RxTarget
      })
    }

    function XM(VV) {
      var GV;
      if (VV.melted) return IM("rxMeltedBody", "bad");
      if (-1 === VV.bad) return IM("rxFix_noRoom", "warn");
      if (VV.bad > 0) return IM(1 === VV.bad ? "rxBadOne" : "rxBad", "warn", {
        count: VV.bad
      });
      if (VV.left > 0) {
        const GV = 1 === VV.left ? "One" : "";
        return IM(VV.canFill ? `rxPlanLeft${GV}` : `rxPlanLeftNoFill${GV}`, "info", {
          count: VV.left
        })
      }
      if (0 === VV.rods) return IM("rxLimitNoRods", "warn");
      const FV = null !== (GV = VV.idle) && void 0 !== GV ? GV : 0;
      return FV > 0 ? IM(1 === FV ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: FV
      }) : IM("rxPlanReady", "ok")
    }

    function MM(VV) {
      return Math.floor(Math.max(0, VV[1] - 1) / 2)
    }

    function LM(VV) {
      if (VV >= ZK && VV < WK) {
        const GV = VV - ZK;
        return {
          key: 0 === GV ? `${QX}rxWhy_rodAlone` : 1 === GV ? `${QX}rxWhy_rodOne` : `${QX}rxWhy_rod`,
          params: {
            count: String(GV),
            heat: String(wK * (1 + oK * GV))
          }
        }
      }
      return VV === WK ? {
        key: `${QX}rxWhy_channel`,
        params: {
          amount: String(tK)
        }
      } : VV === vK ? {
        key: `${QX}rxWhy_deadChannel`,
        params: {}
      } : VV === SK ? {
        key: `${QX}rxWhy_graphite`,
        params: {}
      } : {
        key: `${QX}rxWhy_core`,
        params: {}
      }
    }
    const jM = "buildAFactory2Game:";

    function RM(VV, GV) {
      return 0 !== (VV.baf2RxFlags & GV)
    }

    function eM(VV) {
      let {
        status: GV,
        pending: FV,
        store: kV,
        explain: iV
      } = VV;
      const {
        t: lV
      } = (0, ji.D)(), fV = RM(GV, CV), KV = GV.baf2RxTarget, yV = GV.baf2RxThrottle, IV = function(VV) {
        return {
          press: () => {
            VV.throttlePress()
          },
          drag: GV => {
            VV.throttleDrag(GV)
          },
          release: () => {
            VV.throttleRelease()
          }
        }
      }(kV), dV = null === (XV = lM(GV, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, XV - 10),
        red: XV
      };
      var XV;
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2RxThrottle", {
          Off: fV
        }),
        onClick: () => {
          fV && iV(`${jM}rxWhy_startFirst`)
        },
        children: [(0, Ml.jsx)("span", {
          className: "HideNarrow",
          children: lV(`${jM}rxThrottle`)
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Ml.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: KV,
            disabled: fV,
            style: fV ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": lV(`${jM}rxThrottle`),
            onPointerDown: () => {
              IV.press();
              const VV = () => {
                window.removeEventListener("pointerup", VV), window.removeEventListener("pointercancel", VV), IV.release()
              };
              window.addEventListener("pointerup", VV), window.addEventListener("pointercancel", VV)
            },
            onKeyUp: IV.release,
            onChange: VV => {
              IV.drag(Number(VV.target.value))
            }
          }), (0, Ml.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${dV.amber}%, #ffb020 ${dV.amber}% ${dV.red}%, #ff3b30 ${dV.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Ml.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${yV}% + ${8*(1-yV/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Ml.jsxs)("b", {
          children: [`${KV}%`, (0, Ml.jsx)("i", {
            className: di()("Baf2RxPendingDot", {
              On: FV
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function gM(VV) {
      let {
        status: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), kV = lM(GV, GV.baf2RxTarget), iV = kM(GV).gM, lV = FV("cryo" === iV ? `${jM}rxRateCryo` : `${jM}rxRateWater`, {
        rate: zX(kV.coolPerS)
      }), fV = FV(`${jM}rxChain`, {
        pct: String(GV.baf2RxTarget),
        out: Ly(kV.out),
        heat: String(Math.round(kV.settle)),
        coolant: lV
      }), KV = null !== kV.coolantSecs ? kV.coolantSecs >= 1 ? FV("cryo" === iV ? `${jM}rxThrottleCryoOut` : `${jM}rxThrottleWaterOut`, {
        time: dl(FV, kV.coolantSecs)
      }) : FV("cryo" === iV ? `${jM}rxThrottleCryoDry` : `${jM}rxThrottleWaterDry`) : null;
      return (0, Ml.jsxs)("p", {
        className: "Baf2RxChain",
        children: [fV, null !== KV ? (0, Ml.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", KV]
        }) : (0, Ml.jsxs)("span", {
          children: [" \xb7 ", FV(`${jM}rxChainPellets`, {
            amount: jy(kV.pelletsPerMin)
          })]
        })]
      })
    }

    function YM(VV) {
      let {
        view: GV,
        store: FV,
        explain: iV,
        explainOnce: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), {
        status: KV
      } = GV, [yV, IV] = (0, kV.useState)(!1), dV = RM(KV, CV), MV = RM(KV, UV), LV = !RM(KV, uV), jV = KV.baf2RxHeat > 100;
      return (0, Ml.jsxs)(Ml.Fragment, {
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Ml.jsx)(eM, {
            status: KV,
            pending: GV.throttlePending,
            store: FV,
            explain: iV
          }), (0, Ml.jsx)(hX, {
            on: MV,
            label: MV ? fV(`${jM}rxOdLeft`, {
              time: dl(fV, KV.baf2RxOdLeft)
            }) : fV(`${jM}rxOverdrive`),
            locked: LV,
            pending: 0 !== (GV.pendingFlags & UV),
            toggle: () => {
              LV ? iV(`${jM}rxOverdriveTier`, {
                amount: String(XV(13))
              }) : MV ? FV.setFlag(UV, !1) : GV.odConfirmed ? FV.setFlag(UV, !0) : IV(!0)
            }
          }), dV || GV.startGuard ? (0, Ml.jsx)(df.l, {
            disabled: GV.busy.has("start") || GV.startGuard,
            onClick: () => {
              FV.tap("start", (() => {
                FV.setFlag(CV, !1)
              }))
            },
            children: fV(GV.startGuard ? `${jM}rxStarting` : `${jM}rxStart`)
          }) : (0, Ml.jsx)("span", {
            className: di()("Baf2RxScram", {
              Pulse: jV
            }),
            children: (0, Ml.jsx)(df.N, {
              onClick: () => {
                FV.shutDown()
              },
              children: fV(`${jM}rxScram`)
            })
          })]
        }), (0, Ml.jsx)(gM, {
          status: KV
        }), yV && (0, Ml.jsx)(nX, {
          id: "baf2RxOdTitle",
          title: `${jM}rxOdConfirmTitle`,
          body: `${jM}rxOdConfirmBody`,
          yes: `${jM}rxOdConfirm`,
          cancel: () => {
            IV(!1)
          },
          confirm: () => {
            IV(!1), FV.tap("odConfirm", (() => {
              FV.confirmOverdrive(), FV.setFlag(UV, !0)
            })), lV(`${jM}rxWhy_overdrive`)
          }
        })]
      })
    }

    function wM(VV) {
      let {
        view: GV,
        store: FV,
        keepSize: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), {
        status: lV
      } = GV;
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Ml.jsx)(bX, {
          kind: "reactor",
          dims: GV.dims,
          cap: lV.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: VV => {
            FV.resize(VV)
          }
        }), kV ? (0, Ml.jsx)(df.e, {
          onClick: kV,
          children: iV(`${jM}rxKeepSize`)
        }) : (0, Ml.jsxs)(Ml.Fragment, {
          children: [(0, Ml.jsx)(hX, {
            on: GV.guide,
            label: iV(`${jM}rxGuide`),
            toggle: () => {
              FV.toggleGuide()
            }
          }), RM(lV, ZV) && (0, Ml.jsx)(hX, {
            on: GV.starter,
            label: iV(`${jM}rxStarter`),
            toggle: () => {
              FV.toggleStarter()
            }
          }), (0, Ml.jsx)(vX, {
            status: lV,
            store: FV,
            busy: GV.busy.has("fill")
          })]
        })]
      })
    }

    function oM(VV) {
      let {
        need: GV,
        kind: FV = "reactor",
        explain: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), lV = GV.length <= 3, fV = GV.reduce(((VV, GV) => {
        let [, FV] = GV;
        return VV + FV
      }), 0);
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2RxParts", {
          Compact: !lV
        }),
        onClick: () => {
          kV("battery" === FV ? `${jM}batWhy_store` : `${jM}rxShellHint`)
        },
        children: [fV > 0 && (0, Ml.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === fV ? iV(`${jM}rxBlocksOne`) : iV(`${jM}rxBlocks`, {
            blocks: String(fV)
          })
        }), 0 === GV.length ? (0, Ml.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: iV("battery" === FV ? `${jM}batPartsDone` : `${jM}rxShellDone`)
        }) : ly(GV).map((VV => {
          let [GV, FV, kV] = VV;
          const fV = function(VV) {
            const GV = dy[VV];
            if (void 0 === GV) return null;
            const [FV, kV, iV] = yy[GV].colour.map((VV => Math.round(255 * VV)));
            return `rgb(${FV}, ${kV}, ${iV})`
          }(GV);
          return (0, Ml.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Hi.f)(iV, GV),
            children: [(0, Ml.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === fV ? {
                visibility: "hidden"
              } : {
                background: fV
              },
              title: iV(`${jM}rxShopGhost`)
            }), (0, Ml.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Ml.jsx)(ei.e, {
                itemName: GV,
                amount: 0
              })
            }), (0, Ml.jsx)("span", {
              className: "Baf2RxChipName",
              children: lV ? `${FV} ${KV=(0,Hi.f)(iV,GV),KV.replace(/^(Reactor|Battery) (?=\S)/,"")}` : FV
            }), kV >= FV ? (0, Ml.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Ml.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: lV ? iV(`${jM}rxShopShort`, {
                count: String(FV - kV)
              }) : "\u2212" + (FV - kV)
            })]
          }, GV);
          var KV
        }))]
      })
    }
    const OM = "buildAFactory2Game:";

    function tM(VV) {
      var GV, FV, iV, lV, fV, KV, yV;
      let {
        store: IV,
        close: dV
      } = VV;
      const {
        t: XV
      } = (0, ji.D)(), MV = tf(), LV = xX(IV), {
        explained: jV,
        explain: RV
      } = JX("baf2RxExplained"), eV = (0, kV.useCallback)(((VV, GV) => {
        RV(XV(VV, GV))
      }), [RV, XV]), gV = null === LV || void 0 === LV ? void 0 : LV.status, YV = !0 === (null === gV || void 0 === gV ? void 0 : gV.baf2BatReadOnly), wV = VV => {
        gV && MV.send(mV, DV(gV.baf2BatAt, VV))
      }, [oV, OV, tV] = null !== (GV = null === LV || void 0 === LV ? void 0 : LV.dims) && void 0 !== GV ? GV : [0, 0, 0], qV = Ly(null !== (FV = null === LV || void 0 === LV ? void 0 : LV.capacity) && void 0 !== FV ? FV : 0), AV = !0 === (null === gV || void 0 === gV ? void 0 : gV.baf2BatFormed), TV = null !== (iV = null === gV || void 0 === gV ? void 0 : gV.baf2BatStored) && void 0 !== iV ? iV : 0, cV = Math.max(1, null !== (lV = null === gV || void 0 === gV ? void 0 : gV.baf2BatIslandCap) && void 0 !== lV ? lV : 1), pV = Math.min(100, 100 * TV / cV), aV = null === gV || void 0 === gV ? void 0 : gV.baf2BatNetPerS, BV = function(VV, GV, FV) {
        return FV > 0 && GV >= FV ? "full" : void 0 !== VV && VV >= .05 ? "charging" : void 0 !== VV && VV <= -.05 && GV > 0 ? "draining" : "steady"
      }(aV, TV, null !== (fV = null === gV || void 0 === gV ? void 0 : gV.baf2BatIslandCap) && void 0 !== fV ? fV : 0), CV = null !== (KV = null === gV || void 0 === gV ? void 0 : gV.baf2BatMadePerS) && void 0 !== KV ? KV : 0, UV = null !== (yV = null === gV || void 0 === gV ? void 0 : gV.baf2BatUsedPerS) && void 0 !== yV ? yV : 0;
      let JV, EV = {},
        uV = "info";
      if (gV)
        if (AV) "charging" === BV ? (JV = `${OM}batLine_charging`, EV = {
          time: dl(XV, (cV - TV) / Math.max(.05, null !== aV && void 0 !== aV ? aV : 0))
        }, uV = "ok") : "draining" === BV ? (JV = `${OM}batLine_draining`, EV = {
          time: dl(XV, TV / Math.max(.05, -(null !== aV && void 0 !== aV ? aV : 0)))
        }, uV = "warn") : JV = "full" === BV ? `${OM}batLine_full` : TV <= 0 && UV > 0 ? `${OM}batLine_empty` : `${OM}batLine_steady`;
        else {
          var rV;
          const VV = XM({
            left: gV.baf2BatNeed.reduce(((VV, GV) => {
              let [, FV] = GV;
              return VV + FV
            }), 0),
            bad: gV.baf2BatBad,
            rods: 1,
            canFill: !0 === gV.baf2BatCanFill,
            melted: !1
          });
          JV = VV.key, EV = {
            count: String(null !== (rV = VV.params.count) && void 0 !== rV ? rV : 0)
          }, uV = VV.tone
        }
      else JV = `${OM}batLine_steady`;
      const ZV = Math.max(CV, UV, 1);
      return (0, Ml.jsx)(If.d, {
        close: dV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ml.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ml.jsx)(ei.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Ml.jsxs)("div", {
                children: [(0, Ml.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: XV(`${OM}batTitle`)
                }), gV && (0, Ml.jsxs)("p", {
                  className: di()("Baf2RxSubtitle", {
                    good: AV && "charging" === BV,
                    warn: AV && "draining" === BV
                  }),
                  children: [oV, "\xd7", OV, "\xd7", tV, " \xb7 ", XV(AV ? `${OM}batState_${BV}` : `${OM}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ml.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gV && !YV && (0, Ml.jsx)(sX, {
                kind: "battery",
                cap: AV ? qV : void 0,
                busy: null === LV || void 0 === LV ? void 0 : LV.busy.has("apart"),
                apart: () => {
                  IV.tap("apart", (() => {
                    wV("apart")
                  }))
                }
              }), (0, Ml.jsx)(df.g, {
                onClick: dV
              })]
            })]
          }), LV && gV && (0, Ml.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Ml.jsxs)("div", {
              className: di()("Baf2RxFlow Baf2BatFlow", {
                Plan: !AV
              }),
              children: [(0, Ml.jsx)(DX, {
                kind: "Power",
                label: XV(`${OM}batMade`),
                number: AV ? `\u26a1 ${Ly(CV)}/s` : "\u2014",
                note: XV(`${OM}batMadeNote`),
                share: AV ? CV / ZV : void 0,
                onExplain: () => {
                  eV(`${OM}batWhy_made`)
                }
              }), (0, Ml.jsx)(CX, {
                kind: "Power",
                step: AV ? KM(CV, ZV) : 0,
                planned: !AV
              }), (0, Ml.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  eV(`${OM}batWhy_store`)
                },
                children: [(0, Ml.jsx)(UX, {
                  max: 100,
                  bands: [{
                    upTo: AV ? pV : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Ml.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Ml.jsx)("b", {
                    className: "Baf2BatStored",
                    children: AV ? XV(`${OM}batStoredOf`, {
                      amount: Ly(TV),
                      cap: Ly(gV.baf2BatIslandCap)
                    }) : XV(`${OM}batWillHold`, {
                      cap: qV
                    })
                  }), (0, Ml.jsx)("span", {
                    children: XV(`${OM}batAdds`, {
                      cap: qV
                    })
                  }), AV && (0, Ml.jsx)("small", {
                    children: XV(`${OM}batBreakNote`, {
                      cap: qV
                    })
                  })]
                })]
              }), (0, Ml.jsx)(CX, {
                kind: "Power",
                step: AV ? KM(UV, ZV) : 0,
                planned: !AV
              }), (0, Ml.jsx)(DX, {
                kind: "Power",
                label: XV(`${OM}batUsed`),
                number: AV ? `\u26a1 ${Ly(UV)}/s` : "\u2014",
                note: XV(`${OM}batUsedNote`),
                share: AV ? UV / ZV : void 0,
                onExplain: () => {
                  eV(`${OM}batWhy_used`)
                }
              })]
            }), (0, Ml.jsx)(EX, {
              text: XV(JV, EV),
              tone: uV,
              explained: jV
            }), YV ? (0, Ml.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: XV(`${OM}rxNotYours`)
            }) : !AV && (0, Ml.jsxs)(Ml.Fragment, {
              children: [(0, Ml.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Ml.jsx)(bX, {
                  kind: "battery",
                  dims: LV.dims,
                  cap: gV.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: VV => {
                    IV.resize(VV)
                  }
                }), (0, Ml.jsx)(hX, {
                  on: LV.guide,
                  label: XV(`${OM}rxGuide`),
                  toggle: () => {
                    IV.toggleGuide()
                  }
                }), gV.baf2BatCanFill && (0, Ml.jsx)(df.h, {
                  disabled: !fy("battery", gV.baf2BatNeed) || LV.busy.has("fill"),
                  onClick: () => {
                    IV.tap("fill", (() => {
                      wV("fill")
                    }))
                  },
                  children: XV(`${OM}rxFill`)
                })]
              }), (0, Ml.jsx)(oM, {
                need: gV.baf2BatNeed,
                kind: "battery",
                explain: eV
              })]
            })]
          })]
        })
      })
    }
    const qM = "buildAFactory2Game:",
      AM = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function TM(VV, GV) {
      return VV === rK ? null : GV ? "#4a4440" : VV < WK ? AM[VV - ZK] : VV === WK ? "#3fd0f0" : VV === vK ? "#2c3e4c" : "#55585e"
    }

    function cM(VV) {
      let {
        inner: GV,
        looks: FV,
        layer: kV,
        setLayer: iV,
        glow: lV,
        melted: fV,
        explain: KV
      } = VV;
      const {
        t: yV
      } = (0, ji.D)(), [IV, dV, XV] = GV, MV = Math.max(0, Math.min(dV - 1, kV)), LV = [];
      for (let RV = 0; RV < XV; RV++)
        for (let VV = 0; VV < IV; VV++) {
          var jV;
          const GV = null !== (jV = FV[(MV * XV + RV) * IV + VV]) && void 0 !== jV ? jV : rK,
            kV = TM(GV, fV),
            iV = GV >= ZK && GV < WK;
          LV.push(null === kV ? (0, Ml.jsx)("circle", {
            cx: VV + .5,
            cy: RV + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${VV},${RV}`) : (0, Ml.jsx)("rect", {
            x: VV + .06,
            y: RV + .06,
            width: .88,
            height: .88,
            fill: kV,
            opacity: iV && !fV ? .5 + .5 * lV : 1,
            onClick: VV => {
              VV.stopPropagation();
              const FV = LM(GV);
              KV(FV.key, FV.params)
            }
          }, `${VV},${RV}`))
        }
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Ml.jsx)("svg", {
          className: di()("Baf2RxMapGrid", {
            Melted: fV
          }),
          viewBox: `0 0 ${Math.max(1,IV)} ${Math.max(1,XV)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": yV(`${qM}rxWhy_core`),
          onClick: () => {
            KV(`${qM}rxWhy_core`, {})
          },
          children: LV
        }), dV > 1 && (0, Ml.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Ml.jsx)("button", {
            type: "button",
            "aria-label": yV(`${qM}rxLayerDown`),
            disabled: MV <= 0,
            onClick: () => {
              iV(MV - 1)
            },
            children: "\u25bc"
          }), (0, Ml.jsxs)("span", {
            children: [(0, Ml.jsx)("span", {
              className: "HideNarrow",
              children: yV(`${qM}rxLayer`, {
                n: String(MV + 1),
                of: String(dV)
              })
            }), (0, Ml.jsx)("span", {
              className: "ShowNarrow",
              children: yV(`${qM}rxLayerShort`, {
                n: String(MV + 1),
                of: String(dV)
              })
            })]
          }), (0, Ml.jsx)("button", {
            type: "button",
            "aria-label": yV(`${qM}rxLayerUp`),
            disabled: MV >= dV - 1,
            onClick: () => {
              iV(MV + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const pM = "buildAFactory2Game:",
      aM = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: aK,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Vy,
        kind: "red"
      }],
      BM = [50, aK, 100];

    function mM(VV) {
      let {
        stats: GV,
        t: FV,
        explain: kV
      } = VV;
      const iV = HK(GV),
        lV = Math.max(1, GV.fuelHeat, GV.cooling, GV.size),
        fV = [
          ["fuel", `${pM}rxBarRods`, GV.fuelHeat],
          ["cooling", `${pM}rxBarCooling`, GV.cooling],
          ["size", `${pM}rxBarSize`, GV.size]
        ];
      return (0, Ml.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          kV(`${pM}rxWhy_bars`)
        },
        children: [(0, Ml.jsx)("span", {
          className: "Baf2RxMostLine",
          children: FV(`${pM}rxMost`, {
            amount: Ly(Math.min(GV.fuelHeat, GV.cooling, GV.size))
          })
        }), (0, Ml.jsx)("span", {
          className: "Baf2RxMostBars",
          children: fV.map((VV => {
            let [GV, kV, fV] = VV;
            return (0, Ml.jsxs)("span", {
              className: di()("Baf2RxMostBar", GV, {
                Low: GV === iV
              }),
              children: [(0, Ml.jsx)("small", {
                children: FV(kV)
              }), (0, Ml.jsx)("i", {
                children: (0, Ml.jsx)("b", {
                  style: {
                    width: 100 * fV / lV + "%"
                  }
                })
              })]
            }, GV)
          }))
        })]
      })
    }

    function DM(VV) {
      var GV;
      let {
        view: FV,
        heat: iV,
        settle: lV,
        settleLine: fV,
        settleBad: KV,
        explain: yV
      } = VV;
      const {
        t: IV
      } = (0, ji.D)(), {
        status: dV
      } = FV, XV = dV.baf2RxAt.join(","), [MV, LV] = (0, kV.useState)((() => MM(FV.inner)));
      (0, kV.useEffect)((() => {
        LV(MM(FV.inner))
      }), [XV, FV.inner[1]]);
      const jV = null !== (GV = FV.plan) && void 0 !== GV ? GV : Fy(dV),
        RV = FV.plan ? FV.plan.powerPerUnit : dV.baf2RxStats[8],
        eV = null === iV ? null : "alarm" === (gV = QK(dV)) ? "red" : "hot" === gV ? "hot" : "warm" === gV ? "warm" : "cold";
      var gV;
      const YV = !dV.baf2RxFormed && function(VV, GV) {
          return 0 !== (VV.baf2RxFlags & GV)
        }(dV, JV),
        wV = dV.baf2RxDamage,
        oV = dV.baf2RxDamageTrend;
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2RxCore", null !== eV && void 0 !== eV ? eV : "plan"),
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Ml.jsx)(cM, {
            inner: FV.inner,
            looks: FV.looks,
            layer: MV,
            setLayer: LV,
            glow: dV.baf2RxFormed ? dV.baf2RxThrottle / 100 : 1,
            melted: YV,
            explain: yV
          }), (0, Ml.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              yV(`${pM}rxWhy_heat`)
            },
            children: [null !== iV ? (0, Ml.jsxs)(Ml.Fragment, {
              children: [(0, Ml.jsx)("b", {
                children: IV(`${pM}rxHeatPct`, {
                  pct: String(iV)
                })
              }), (0, Ml.jsx)("span", {
                className: di()("Baf2RxBand", eV),
                children: IV(`${pM}rxBand_${eV}`)
              })]
            }) : (0, Ml.jsx)("b", {
              children: IV(`${pM}rxHeat`)
            }), null !== fV && (0, Ml.jsx)("span", {
              className: di()("Baf2RxSettle", {
                Bad: KV
              }),
              children: fV
            }), wV >= 1 && (0, Ml.jsxs)("span", {
              className: di()("Baf2RxDamage", oV),
              children: [IV(`${pM}rxDamageLine`, {
                pct: String(wV)
              }), " \xb7 ", IV(`${pM}rxDamage_${oV}`), (0, Ml.jsx)("i", {
                children: (0, Ml.jsx)("b", {
                  style: {
                    width: `${Math.min(100,wV)}%`
                  }
                })
              })]
            })]
          }), (0, Ml.jsx)(UX, {
            max: Vy,
            bands: aM,
            ticks: BM,
            now: iV,
            settle: lV,
            settleTone: KV ? "bad" : null,
            onExplain: () => {
              yV(`${pM}rxWhy_heat`)
            }
          })]
        }), (0, Ml.jsx)(mM, {
          stats: jV,
          t: IV,
          explain: yV
        }), RV > 0 && (0, Ml.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            yV(`${pM}rxWhy_perPellet`)
          },
          children: IV(`${pM}rxPerPellet`, {
            amount: Ly(RV)
          })
        })]
      })
    }

    function CM(VV, GV) {
      var FV;
      if (!VV.baf2RxStore) return {
        note: GV(`${pM}rxUpTo`, {
          amount: Ly(VV.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [kV, iV] = VV.baf2RxStore, lV = iV > 0 ? kV / iV : 0, fV = String(Math.floor(100 * lV)), KV = null !== (FV = VV.baf2RxStoreNetPerS) && void 0 !== FV ? FV : 0, yV = function(VV) {
        var GV, FV;
        const [kV, iV] = null !== (GV = VV.baf2RxStore) && void 0 !== GV ? GV : [0, 0], lV = null !== (FV = VV.baf2RxStoreNetPerS) && void 0 !== FV ? FV : 0;
        return iV > 0 && kV >= iV - 1 ? "running" === VV.baf2RxState ? `${QX}rxStoreFull` : `${QX}rxStoreFullOnly` : lV > .05 ? `${QX}rxStoreLine` : lV < -.05 ? "running" === VV.baf2RxState ? `${QX}rxStoreUsesMore` : `${QX}rxStoreDraining` : `${QX}rxStorePct`
      }(VV);
      return {
        note: GV(yV, yV === `${pM}rxStoreLine` ? {
          pct: fV,
          time: dl(GV, (iV - kV) / KV)
        } : {
          pct: fV
        }),
        share: lV
      }
    }

    function UM(VV) {
      let {
        view: GV,
        explain: FV,
        preview: kV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), {
        status: lV
      } = GV, fV = UK(EK(...GV.dims)), KV = fM(lV), yV = Math.min(Math.round(lV.baf2RxFuel), fV.fuel), IV = "running" === lV.baf2RxState, dV = IV ? KM(lV.baf2RxOut, lV.baf2RxMaxNow) : 0, XV = function(VV, GV, FV) {
        const kV = kM(VV),
          iV = "cryo" === kV.gM,
          lV = FV ? FV.coolantSecs : kV.pct >= 100 && VV.baf2RxOut >= 1 ? lM(VV, VV.baf2RxThrottle).coolantSecs : null;
        let fV, KV = !1;
        if (kV.pct < 100) {
          const FV = 1 === kV.makersShort,
            lV = !iV && VV.baf2RxCryoOpen ? "OrCryo" : "";
          fV = kV.makersShort > 0 ? GV(iV ? `${pM}rxCryoAddMixer${FV?"":"s"}` : `${pM}rxWaterAddCondenser${FV?"":"s"}${lV}`, {
            count: String(kV.makersShort)
          }) : GV(`${pM}rxWaterNeeds`, {
            rate: zX(kV.needPerS)
          })
        } else if (null !== lV) fV = GV(`${pM}rxWaterRunsOut`, {
          time: dl(GV, lV)
        });
        else if (kV.waterBeside > 0) fV = GV(`${pM}rxCryoPlusWater`, {
          rate: zX(kV.waterBeside)
        });
        else {
          const VV = function(VV) {
            return VV.inPerS <= 0 ? "rxWaterNoSupply" : VV.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(kV);
          KV = "rxWaterNoSupply" === VV, fV = GV(`${pM}${VV}`, {
            amount: Ly(kV.stored)
          })
        }
        return {
          kind: iV ? "Cryo" : "Water",
          label: GV(iV ? `${pM}rxCryo` : `${pM}rxWater`),
          number: `${zX(kV.usePerS)}/s`,
          preview: FV ? `${zX(FV.coolPerS)}/s` : null,
          note: fV,
          tone: "noWater" === VV.baf2RxState ? "danger" : KV ? "warn" : (yV = kV.pct, IV = lV, yV < 100 ? "danger" : null === IV ? null : IV < 300 ? "danger" : "warn"),
          share: kV.pct / 100,
          why: iV ? `${pM}rxWhy_cryo` : `${pM}rxWhy_water`,
          short: kV.pct < 100
        };
        var yV, IV
      }(lV, iV, kV), MV = Ky(lV, fV.waste, KV), LV = CM(lV, iV), jV = lM(lV, lV.baf2RxTarget), RV = IV && Math.abs(jV.settle - lV.baf2RxHeat) >= 3, eV = kV ? kV.pelletsPerMin / 60 : null;
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ml.jsx)(DX, {
            kind: "Fuel",
            label: iV(`${pM}rxFuel`),
            number: String(yV),
            preview: null !== eV && eV > 0 && lV.baf2RxFuel > 0 ? dl(iV, lV.baf2RxFuel / eV) : null,
            note: lV.baf2RxFuel <= 0 ? iV(`${pM}rxFuelEmpty`) : KV > 0 ? iV(`${pM}rxFuelLeft`, {
              time: dl(iV, lV.baf2RxFuel / KV)
            }) : iV(1 === yV ? `${pM}rxFuelPellet` : `${pM}rxFuelPellets`),
            tone: "noFuel" === lV.baf2RxState ? "danger" : lV.baf2RxFuel < 2 ? "warn" : null,
            share: lV.baf2RxFuel / fV.fuel,
            onExplain: () => {
              FV(`${pM}rxWhy_fuel`)
            }
          }), (0, Ml.jsx)(DX, {
            kind: XV.kind,
            label: XV.label,
            number: XV.number,
            preview: XV.preview,
            note: XV.note,
            tone: XV.tone,
            share: XV.share,
            onExplain: () => {
              FV(XV.why)
            }
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ml.jsx)(CX, {
            kind: "Fuel",
            step: dV,
            short: "noFuel" === lV.baf2RxState
          }), (0, Ml.jsx)(CX, {
            kind: XV.kind,
            step: dV,
            short: XV.short || "noWater" === lV.baf2RxState
          })]
        }), (0, Ml.jsx)(DM, {
          view: GV,
          heat: lV.baf2RxHeat,
          settle: Math.min(Vy, jV.settle),
          settleLine: RV ? iV(`${pM}rxHeatSettles`, {
            pct: String(Math.round(jV.settle)),
            time: dl(iV, jV.settleS)
          }) : null,
          settleBad: jV.settle > 100,
          explain: FV
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ml.jsx)(CX, {
            kind: "Power",
            step: dV
          }), (0, Ml.jsx)(CX, {
            kind: "Waste",
            step: IV && lV.baf2RxFuel - lV.baf2RxPu > 0 ? dV : 0,
            short: MV.full
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ml.jsx)(DX, {
            kind: "Power",
            label: iV(`${pM}rxPowerOut`),
            number: `\u26a1 ${Ly(lV.baf2RxOut)}/s`,
            preview: kV ? Ly(kV.out) : null,
            note: LV.note,
            share: LV.share,
            onExplain: () => {
              FV(`${pM}rxWhy_power`)
            }
          }), (0, Ml.jsx)(DX, {
            kind: "Waste",
            label: iV(`${pM}rxWaste`),
            number: `${Math.floor(lV.baf2RxWaste)}/${fV.waste}`,
            note: MV.full ? iV(`${pM}rxWasteFull`) : null !== MV.fullInS ? iV(`${pM}rxWasteFullIn`, {
              time: dl(iV, MV.fullInS)
            }) : iV(`${pM}rxWasteSpent`),
            tone: "wasteFull" === lV.baf2RxState ? "danger" : MV.full ? "warn" : null,
            share: lV.baf2RxWaste / fV.waste,
            onExplain: () => {
              FV(`${pM}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function JM(VV) {
      let {
        view: GV,
        explain: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = GV.plan;
      if (!iV) return null;
      const lV = iV.fuelHeat <= 0 ? null : iV.cooling > 0 ? Math.min(Vy, 100 * iV.fuelHeat / iV.cooling) : Vy,
        fV = kV(`${pM}rxPlanAtFull`);
      return (0, Ml.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Ml.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ml.jsx)(DX, {
            kind: "Fuel",
            label: kV(`${pM}rxFuel`),
            number: kV(`${pM}rxPlanPerMin`, {
              amount: jy(iV.pelletsPerMin)
            }),
            note: kV(`${pM}rxPlanPellets`),
            onExplain: () => {
              FV(`${pM}rxWhy_fuel`)
            }
          }), (0, Ml.jsx)(DX, {
            kind: "Water",
            label: kV(`${pM}rxWater`),
            number: `${zX(iV.waterPerS)}/s`,
            note: GV.status.baf2RxCryoOpen && iV.waterPerS > 0 ? kV(`${pM}rxPlanOrCryo`, {
              rate: zX(zK(iV, lG.h) * lG.p)
            }) : fV,
            onExplain: () => {
              FV(`${pM}rxWhy_water`)
            }
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ml.jsx)(CX, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Ml.jsx)(CX, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Ml.jsx)(DM, {
          view: GV,
          heat: null,
          settle: lV,
          settleLine: null === lV ? null : kV(`${pM}rxPlanHeat`, {
            pct: String(Math.round(lV))
          }),
          settleBad: null !== lV && lV > 100,
          explain: FV
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ml.jsx)(CX, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Ml.jsx)(CX, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Ml.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ml.jsx)(DX, {
            kind: "Power",
            label: kV(`${pM}rxPowerOut`),
            number: `\u26a1 ${Ly(iV.max)}/s`,
            note: fV,
            onExplain: () => {
              FV(`${pM}rxWhy_power`)
            }
          }), (0, Ml.jsx)(DX, {
            kind: "Waste",
            label: kV(`${pM}rxWaste`),
            number: kV(`${pM}rxPlanPerMin`, {
              amount: jy(iV.pelletsPerMin)
            }),
            note: kV(`${pM}rxWasteSpent`),
            onExplain: () => {
              FV(`${pM}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const EM = "buildAFactory2Game:";

    function uM(VV, GV) {
      return 0 !== (VV.baf2RxFlags & GV)
    }

    function rM(VV) {
      var GV, FV;
      let {
        store: iV,
        close: lV
      } = VV;
      const {
        t: fV
      } = (0, ji.D)(), KV = xX(iV), {
        explained: yV,
        hinting: IV,
        explain: dV,
        explainOnce: XV
      } = JX("baf2RxExplained"), MV = (0, kV.useCallback)(((VV, GV) => {
        dV(fV(VV, GV))
      }), [dV, fV]), LV = (0, kV.useCallback)(((VV, GV) => {
        XV(VV, fV(VV, GV))
      }), [XV, fV]), [jV, RV] = (0, kV.useState)(!1), [eV, gV] = (0, kV.useState)(!1), YV = null === KV || void 0 === KV ? void 0 : KV.status, wV = null === YV || void 0 === YV ? void 0 : YV.baf2RxAt.join(","), oV = !0 === (null === YV || void 0 === YV ? void 0 : YV.baf2RxFormed);
      (0, kV.useEffect)((() => {
        gV(!1), RV(!1)
      }), [wV, oV]), (0, kV.useEffect)((() => () => {
        iV.closed()
      }), [iV]);
      const OV = void 0 !== YV && uM(YV, rV),
        tV = YV ? oV ? QK(YV) : null !== KV && void 0 !== KV && KV.plan ? function(VV, GV) {
          if (VV <= 0) return "off";
          if (GV <= 0) return "alarm";
          const FV = 100 * VV / GV;
          return FV < 50 ? "calm" : FV < nK ? "warm" : FV <= 100 ? "hot" : "alarm"
        }(KV.plan.fuelHeat, KV.plan.cooling) : "off" : "off",
        qV = YV ? Gy(YV) : null,
        AV = KV ? oV ? dM(KV.status) : function(VV) {
          var GV, FV;
          const {
            status: kV
          } = VV;
          return XM({
            left: kV.baf2RxNeed.reduce(((VV, GV) => {
              let [, FV] = GV;
              return VV + FV
            }), 0),
            bad: kV.baf2RxBad,
            rods: null !== (GV = null === (FV = VV.plan) || void 0 === FV ? void 0 : FV.rods) && void 0 !== GV ? GV : 0,
            canFill: uM(kV, EV),
            melted: uM(kV, JV),
            idle: VV.looks.reduce(((VV, GV) => VV + (GV === vK ? 1 : 0)), 0)
          })
        }(KV) : null,
        TV = IV && null !== AV && ("ok" === AV.tone || "info" === AV.tone),
        cV = YV ? function(VV) {
          const GV = 0 !== (VV.baf2RxFlags & CV),
            FV = VV.baf2RxHeat < mK;
          return 0 !== (VV.baf2RxFlags & JV) || FV && (GV || !VV.baf2RxFormed) ? null : VV.baf2RxFormed && !GV ? {
            key: `${hK}rxApartScram`,
            params: {}
          } : {
            key: `${hK}rxApartCooling`,
            params: {
              pct: String(mK)
            }
          }
        }(YV) : null,
        [pV, aV, BV] = null !== (GV = null === KV || void 0 === KV ? void 0 : KV.dims) && void 0 !== GV ? GV : [0, 0, 0],
        mV = `${pV}\xd7${aV}\xd7${BV}`;
      return (0, Ml.jsx)(If.d, {
        close: lV,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ml.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Ml.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ml.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ml.jsx)(NX, {
                mood: tV
              }), (0, Ml.jsxs)("div", {
                children: [(0, Ml.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: fV(`${EM}rxTitle`)
                }), KV && (0, Ml.jsxs)("p", {
                  className: di()("Baf2RxSubtitle", oV && (null === qV || void 0 === qV ? void 0 : qV.tone)),
                  children: [oV && !OV ? (0, Ml.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": fV(`${EM}rxChangeSize`),
                    onClick: () => {
                      if (!YV) return;
                      const VV = uM(YV, CV);
                      var GV;
                      (GV = {
                        scram: VV,
                        heat: YV.baf2RxHeat
                      }).scram && GV.heat < mK ? RV(!0) : MV(VV ? `${EM}rxResizeCooling` : `${EM}rxResizeHot`, {
                        pct: String(mK)
                      })
                    },
                    children: [mV, " \u270e"]
                  }) : mV, " \xb7 ", fV(oV ? null !== (FV = null === qV || void 0 === qV ? void 0 : qV.label) && void 0 !== FV ? FV : `${EM}rxState_running` : `${EM}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ml.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [KV && !OV && (0, Ml.jsx)(sX, {
                kind: "reactor",
                busy: KV.busy.has("apart"),
                whyNot: cV ? () => {
                  MV(cV.key, cV.params)
                } : null,
                apart: () => {
                  iV.tap("apart", (() => {
                    iV.send("apart")
                  }))
                }
              }), (0, Ml.jsx)(df.g, {
                onClick: lV
              })]
            })]
          }), KV && AV && (0, Ml.jsxs)("div", {
            className: "Baf2RxBody",
            children: [oV ? (0, Ml.jsx)(UM, {
              view: KV,
              explain: MV,
              preview: iM(KV.status)
            }) : (0, Ml.jsx)(JM, {
              view: KV,
              explain: MV
            }), (0, Ml.jsx)(EX, {
              text: TV ? `${yM(fV,AV)} ${fV(`${EM}rxTapHint`)}` : yM(fV, AV),
              tone: AV.tone,
              explained: yV
            }), OV ? (0, Ml.jsxs)(Ml.Fragment, {
              children: [(0, Ml.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: fV(`${EM}rxNotYours`)
              }), (0, Ml.jsx)(SX, {
                status: KV.status,
                store: iV,
                readOnly: !0
              })]
            }) : oV && !eV ? (0, Ml.jsxs)(Ml.Fragment, {
              children: [(0, Ml.jsx)(YM, {
                view: KV,
                store: iV,
                explain: MV,
                explainOnce: LV
              }), void 0 !== KV.status.baf2RxLayout && ZX(KV.status) && (0, Ml.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Ml.jsx)(SX, {
                  status: KV.status,
                  store: iV,
                  readOnly: !1,
                  bare: !0
                }), (0, Ml.jsx)(vX, {
                  status: KV.status,
                  store: iV,
                  busy: KV.busy.has("fill")
                })]
              })]
            }) : (0, Ml.jsxs)(Ml.Fragment, {
              children: [(0, Ml.jsx)(wM, {
                view: KV,
                store: iV,
                keepSize: oV ? () => {
                  gV(!1)
                } : void 0
              }), iy(KV.dims, KV.status.baf2RxDims) && (0, Ml.jsx)(oM, {
                need: KV.status.baf2RxNeed,
                explain: MV
              }), (0, Ml.jsx)(SX, {
                status: KV.status,
                store: iV,
                readOnly: !1
              })]
            }), jV && (0, Ml.jsx)(nX, {
              id: "baf2ResizeTitle",
              title: `${EM}rxResizeConfirmTitle`,
              body: `${EM}rxResizeConfirmBody`,
              yes: `${EM}rxChangeSize`,
              cancel: () => {
                RV(!1)
              },
              confirm: () => {
                RV(!1), gV(!0)
              }
            })]
          })]
        })
      })
    }
    class ZM {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(VV) {
        this.view = VV;
        for (const GV of this.listeners) GV()
      }
      get() {
        return this.view
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
    }

    function WM(VV) {
      let {
        requests: GV,
        store: FV,
        power: iV,
        water: lV,
        reactor: fV,
        battery: KV,
        collider: yV,
        terminal: IV,
        quests: dV,
        tutorial: XV,
        close: MV,
        leave: LV,
        askIslands: jV,
        showCore: RV,
        openSocial: eV
      } = VV;
      const {
        userContext: gV
      } = (0, gK.e)(), YV = eK.featureFlags.useSocialFeatures && gV.isLoggedIn(), [wV, oV] = (0, kV.useState)((() => FV.get()));
      (0, kV.useEffect)((() => FV.subscribe((() => {
        oV(FV.get())
      }))), [FV]);
      const OV = "islands" === (null === wV || void 0 === wV ? void 0 : wV.kind) ? wV.backToCore : void 0;
      return (0, Ml.jsxs)(Qf, {
        requests: GV,
        children: ["core" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(hd, {
          view: wV.core,
          close: MV,
          askIslands: jV
        }), "dropMap" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(FX, {
          message: wV.dropMap,
          quests: dV,
          close: MV,
          leave: LV
        }), "islands" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(wX, {
          message: wV.islands,
          arrivedAtMs: wV.arrivedAtMs,
          close: OV ? () => {
            RV(OV)
          } : MV,
          leave: LV,
          openSocial: YV ? eV : null
        }), "quests" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(Rd, {
          store: dV,
          tutorial: XV,
          close: MV
        }), "transfer" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(EI, {
          message: wV.transfer,
          arrivedAtMs: wV.arrivedAtMs,
          close: MV,
          leave: LV
        }), "power" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(Yf, {
          store: iV,
          close: MV
        }), "water" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(hf, {
          store: lV,
          close: MV
        }), "reactor" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(rM, {
          store: fV,
          close: MV
        }), "battery" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(tM, {
          store: KV,
          close: MV
        }), "collider" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(hy, {
          store: yV,
          close: MV
        }), "terminal" === (null === wV || void 0 === wV ? void 0 : wV.kind) && (0, Ml.jsx)(mX, {
          store: IV,
          close: MV,
          send: VV => {
            GV.send(fG, VV)
          }
        })]
      })
    }
    var vM = FV(65374);

    function SM(VV, GV) {
      return VV.distSq - GV.distSq
    }
    class PM {
      constructor() {
        this.list = [], this.pool = []
      }
      add(VV, GV, FV, kV) {
        let iV = this.pool[this.list.length];
        iV || (iV = {
          x: 0,
          y: 0,
          distSq: 0,
          element: GV,
          liftRem: FV,
          dot: kV
        }, this.pool.push(iV)), iV.x = VV.x, iV.y = VV.y, iV.distSq = VV.distSq, iV.element = GV, iV.liftRem = FV, iV.dot = kV, this.list.push(iV)
      }
    }
    class HM {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = VV, this.sizes = new WeakMap, this.observer = new ResizeObserver((VV => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const GV of VV) {
            const VV = GV.borderBoxSize[0];
            "dot" !== GV.target.dataset.crowded && 0 !== VV.inlineSize && 0 !== VV.blockSize && this.sizes.set(GV.target, {
              width: VV.inlineSize,
              height: VV.blockSize
            })
          }
        })), this.remPx = 16, this.tX = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.vY = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.vY)
      }
      observe(VV) {
        this.observer.observe(VV)
      }
      unobserve(VV) {
        this.observer.unobserve(VV)
      }
      run(VV) {
        const GV = VV.list;
        GV.sort(SM);
        const FV = this.pxPerVw,
          kV = this.pxPerVh;
        this.tX.length = 0, this.hud && this.tX.push(...this.hud.boxes(performance.now()));
        for (const lV of GV) {
          var iV;
          const VV = this.sizes.get(lV.element);
          let GV = "no";
          if (VV && VV.width > 0) {
            const iV = lV.x * FV,
              fV = lV.y * kV - lV.liftRem * this.remPx;
            this.fit(iV, fV, VV.width, VV.height) || (GV = lV.dot && this.fit(iV, fV, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (iV = lV.element.dataset.crowded) && void 0 !== iV ? iV : "no") !== GV && ("no" === GV ? delete lV.element.dataset.crowded : lV.element.dataset.crowded = GV), "hidden" !== GV && (0, vM.e)(lV.element, lV.x, lV.y)
        }
        GV.length = 0
      }
      fit(VV, GV, FV, kV) {
        const iV = VV - FV / 2,
          lV = VV + FV / 2,
          fV = GV - kV,
          KV = this.tX;
        for (let yV = 0; yV < KV.length; yV += 4)
          if (iV < KV[yV + 1] - 2 && lV > KV[yV] + 2 && fV < KV[yV + 3] - 2 && GV > KV[yV + 2] + 2) return !1;
        return KV.push(iV, lV, fV, GV), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.vY)
      }
    }
    const nM = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class xM {
      constructor() {
        this.cards = nM.map((VV => document.getElementsByClassName(VV))), this.watched = nM.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(VV) {
        VV - this.refreshedAt > 1e3 && (this.refreshedAt = VV, this.stale = !0);
        for (let FV = 0; FV < this.cards.length; FV++) {
          var GV;
          const VV = null !== (GV = this.cards[FV][0]) && void 0 !== GV ? GV : null;
          VV !== this.watched[FV] && this.watch(FV, VV)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let VV = 0; VV < this.watched.length; VV++) this.watch(VV, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const VV = this.list;
        VV.length = 0;
        for (const GV of this.watched) {
          if (!GV || GV.closest(".NoRoom")) continue;
          const FV = GV.getBoundingClientRect();
          let kV = FV.top,
            iV = FV.bottom;
          if (GV === this.watched[0] && this.hud) {
            const VV = this.hud.getBoundingClientRect();
            kV = Math.max(kV, VV.top), iV = Math.min(iV, VV.bottom)
          }
          FV.width > 0 && iV > kV && VV.push(FV.left, FV.right, kV, iV)
        }
      }
      watch(VV, GV) {
        const FV = this.watched[VV];
        var kV, iV;
        (FV && this.sizes.unobserve(FV), this.watched[VV] = GV, this.stale = !0, GV && this.sizes.observe(GV), 0 === VV) && (null === (kV = this.hud) || void 0 === kV || kV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (iV = null === GV || void 0 === GV ? void 0 : GV.closest(".Baf2QuestHud")) && void 0 !== iV ? iV : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var sM = FV(65376);
    class NM {
      constructor(VV) {
        this.onElement = VV, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(VV) {
        const GV = [];
        for (let FV = 0; FV + 4 < VV.length; FV += 5) {
          const kV = [VV[FV], VV[FV + 1], VV[FV + 2]];
          GV.push({
            key: kV.join(","),
            pos: kV,
            status: nk[VV[FV + 3]],
            kind: gG[VV[FV + 4]]
          })
        }
        this.markers = GV, this.keys = new Set(GV.map((VV => {
          let {
            key: GV
          } = VV;
          return GV
        }))), this.notify()
      }
      covers(VV) {
        return this.keys.has(VV)
      }
      get() {
        return this.markers
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      bind(VV) {
        let GV = this.refs.get(VV);
        return GV || (GV = GV => {
          const FV = this.elements.get(VV);
          var kV, iV;
          FV && (null === (kV = this.onElement) || void 0 === kV || kV.call(this, FV, !1));
          GV ? (this.elements.set(VV, GV), null === (iV = this.onElement) || void 0 === iV || iV.call(this, GV, !0)) : (this.elements.delete(VV), this.refs.delete(VV))
        }, this.refs.set(VV, GV)), GV
      }
      onAfterRender(VV, GV, FV) {
        for (const kV of this.markers) {
          const iV = this.elements.get(kV.key);
          if (!iV) continue;
          const lV = (0, sM.e)(iV, VV, GV, kV.pos, 1.05, 24);
          lV && FV.add(lV, iV, .45, !0)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
    }
    const zM = {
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
    const bM = (0, kV.memo)((function(VV) {
        let {
          status: GV,
          kind: FV,
          bindRef: kV
        } = VV;
        const {
          t: iV
        } = (0, ji.D)(), lV = function(VV, GV) {
          var FV;
          if ("noFuel" === VV) {
            var kV, iV;
            const VV = null === (kV = qG[GV]) || void 0 === kV || null === (iV = kV.fuels) || void 0 === iV ? void 0 : iV.find((VV => xG.includes(VV)));
            return null !== VV && void 0 !== VV ? VV : zM.noFuel
          }
          return void 0 !== (null === (FV = qG[GV]) || void 0 === FV ? void 0 : FV.cryoMade) ? "noOutlet" === VV ? "Fluid Pipe" : "noInput" === VV ? "Biomass" : zM[VV] : zM[VV]
        }(GV, FV);
        return (0, Ml.jsxs)("div", {
          className: di()("Baf2StallMarker", GV),
          ref: kV,
          hidden: !0,
          children: [lV && (0, Ml.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Ml.jsx)(ei.e, {
              itemName: lV,
              amount: 0
            })
          }), (0, Ml.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === GV ? "?" : "!"
          }), (0, Ml.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: iV(`buildAFactory2Game:stallTag_${GV}`)
          })]
        })
      })),
      hM = (0, kV.memo)((function(VV) {
        let {
          controller: GV
        } = VV;
        const [FV, iV] = (0, kV.useState)((() => GV.get()));
        return (0, kV.useEffect)((() => (iV(GV.get()), GV.subscribe((() => {
          iV(GV.get())
        })))), [GV]), (0, Ml.jsx)("div", {
          className: "Baf2StallMarkers",
          children: FV.map((VV => (0, Ml.jsx)(bM, {
            status: VV.status,
            kind: VV.kind,
            bindRef: GV.bind(VV.key)
          }, VV.key)))
        })
      })),
      QM = lF.h + 150;
    class VL {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(VV, GV) {
        const FV = GV - VV;
        null === this.offset || FV < this.offset ? this.offset = FV : this.offset = Math.min(FV, this.offset + .02 * (GV - this.sampledAt)), this.sampledAt = GV
      }
      toLocal(VV) {
        var GV;
        return VV + (null !== (GV = this.offset) && void 0 !== GV ? GV : 0) + QM
      }
    }
    var GL = FV(65384);
    const FL = 15 * Math.PI / 180,
      kL = Math.SQRT2,
      iL = [4, 2];

    function lL(VV, GV) {
      const FV = [1 / 0, 1 / 0, 1 / 0],
        kV = [-1 / 0, -1 / 0, -1 / 0];
      for (const yV of VV)
        for (let VV = 0; VV < 3; VV++) FV[VV] = Math.min(FV[VV], yV[VV]), kV[VV] = Math.max(kV[VV], yV[VV]);
      const iV = (FV[0] + kV[0]) / 2,
        lV = (FV[1] + kV[1]) / 2,
        fV = (FV[2] + kV[2]) / 2;
      let KV = 0;
      for (const yV of VV) KV = Math.max(KV, Math.hypot(yV[0] - iV, yV[1] - lV, yV[2] - fV));
      return {
        x: iV,
        y: lV,
        z: fV,
        r: KV + GV
      }
    }

    function fL(VV, GV, FV) {
      const kV = GV.x - VV.x,
        iV = GV.y - VV.y,
        lV = GV.z - VV.z,
        fV = Math.sqrt(kV * kV + iV * iV + lV * lV);
      if (fV <= GV.r + 8) return 1;
      const KV = GV.r / fV,
        yV = Math.sqrt(1 - KV * KV),
        IV = yV < -VV.cosHalf,
        dV = (kV * VV.dx + iV * VV.dy + lV * VV.dz) / fV;
      if (!IV && dV < VV.cosHalf * yV - VV.sinHalf * KV) return 0;
      const XV = FV * kL * VV.frameMs * VV.pxPerBlock / (fV - GV.r);
      for (let MV = 0; MV < iL.length; MV++)
        if (XV * iL[MV] <= 1) return iL[MV];
      return 1
    }

    function KL(VV, GV) {
      return {
        name: VV,
        at: GV,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const yL = [0, 0, 0];

    function IL(VV, GV, FV) {
      let [, kV, iV, lV, fV, KV] = GV;
      const yV = lF.c * (null !== fV && void 0 !== fV ? fV : 1),
        IV = [];
      for (let LV = 0; LV < kV.length; LV += 3) IV.push([kV[LV] + .5, kV[LV + 1] + .65, kV[LV + 2] + .5]);
      const dV = [];
      for (let LV = 0; LV < IV.length - 1; LV++) {
        const [VV, GV] = [IV[LV], IV[LV + 1]];
        dV.push([(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2])
      }
      const XV = IV.slice(1, -1),
        MV = new Uint8Array(XV.length);
      for (const LV of null !== KV && void 0 !== KV ? KV : []) MV[LV >> 1] |= 1 & LV ? 2 : 1;
      return {
        island: VV,
        length: XV.length,
        loop: lV,
        cellsPerMs: yV,
        edges: dV,
        uC: XV,
        bounds: lL([...dV, ...XV], .3),
        changed: !0,
        culled: !1,
        hide: MV,
        items: iV.map((VV => {
          let [GV, kV] = VV;
          return KL(GV, (0, lF.w)(GV, kV, FV, yV).at)
        }))
      }
    }

    function dL(VV, GV) {
      const {
        items: FV
      } = VV;
      if (0 === FV.length) return;
      const kV = VV.length / VV.cellsPerMs,
        iV = Math.floor((GV - FV[0].at) / kV) - 1;
      if (iV > 0)
        for (const lV of FV) lV.at += iV * kV
    }

    function XL(VV, GV) {
      const FV = Math.min(Math.floor(GV), VV.length - 1),
        kV = VV.hide[FV];
      return 0 !== kV && 0 !== (kV & (GV - FV < .5 ? 1 : 2))
    }

    function ML(VV, GV) {
      const FV = Math.min(Math.floor(GV), VV.length - 1),
        kV = GV - FV,
        iV = kV < .5,
        lV = iV ? VV.edges[FV] : VV.uC[FV],
        fV = iV ? VV.uC[FV] : VV.edges[FV + 1],
        KV = iV ? 2 * kV : 2 * kV - 1;
      yL[0] = lV[0] + (fV[0] - lV[0]) * KV, yL[1] = lV[1] + (fV[1] - lV[1]) * KV, yL[2] = lV[2] + (fV[2] - lV[2]) * KV
    }
    const LL = Math.PI / 4;
    class jL {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new VL, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.vY = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(VV) {
        const GV = performance.now();
        this.clock.sample(VV.baf2BeltLinesAt, GV), this.queue(VV.baf2BeltLinesAt, VV, 0, null, null, 0), this.applyDue(GV)
      }
      onMoves(VV) {
        const GV = performance.now(),
          FV = VV.baf2BeltMovesAt;
        this.clock.sample(FV, GV);
        for (const [kV, iV, lV, fV] of VV.baf2BeltMoveList) null === iV ? this.queue(FV - lV, null, kV, null, null, null !== fV && void 0 !== fV ? fV : 0) : this.queue(FV - lV, null, kV, iV, null !== fV && void 0 !== fV ? fV : null, 0);
        this.applyDue(GV)
      }
      start(VV) {
        this.pool = new GL.c(VV, {
          scale: .3,
          yaw: LL
        }, 64), this.vY(), window.addEventListener("resize", this.vY)
      }
      onAfterRender(VV) {
        const {
          pool: GV
        } = this;
        if (!GV) return;
        const FV = performance.now(),
          kV = FV - this.lastRenderAt;
        this.lastRenderAt = FV, kV < 100 && (this.frameMs += .1 * (kV - this.frameMs));
        const iV = FV + this.frameMs;
        this.applyDue(iV);
        const lV = VV.cameraPosition,
          fV = GV.follow(lV);
        this.setView(VV, lV);
        const KV = this.frame++;
        for (let yV = 0; yV < this.shown.length; yV++) {
          const VV = this.shown[yV],
            FV = fL(this.view, VV.bounds, VV.cellsPerMs),
            kV = VV.culled && 0 !== FV;
          if (VV.culled = 0 === FV, !fV && !VV.changed && !kV && (0 === FV || (KV + yV) % FV !== 0)) continue;
          VV.changed = !1, VV.loop && (dL(VV, iV), (0, lF.p)(VV.items, VV.length, iV, VV.cellsPerMs));
          let lV = VV.length;
          for (let KV = 0; KV < VV.items.length; KV++) {
            const FV = VV.items[KV],
              kV = (0, lF.y)(FV.at, lV, iV, VV.cellsPerMs);
            if (lV = kV - lF.j, XL(VV, kV)) {
              null === FV.kind || FV.hidden || (FV.kind.hide(FV.slot), FV.hidden = !0);
              continue
            }
            let yV = FV.kind;
            if (null === yV) {
              if (yV = GV.kindOf(FV.name), null === yV) continue;
              FV.kind = yV, FV.slot = yV.take(), FV.hidden = !0, FV.drawn = NaN
            } else if (kV === FV.drawn && !FV.hidden && !fV) continue;
            ML(VV, kV), yV.write(FV.slot, yL[0], yL[1], yL[2]), FV.hidden = !1, FV.drawn = kV
          }
        }
        GV.commit()
      }
      dispose() {
        var VV;
        window.removeEventListener("resize", this.vY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (VV = this.pool) || void 0 === VV || VV.dispose(), this.pool = null
      }
      setView(VV, GV) {
        const {
          cameraDir: FV,
          lastDir: kV
        } = this, iV = VV.cameraDirection;
        for (let dV = 0; dV < 3; dV++) kV[dV] = FV[dV], FV[dV] = iV[dV];
        const lV = FV[0] * kV[0] + FV[1] * kV[1] + FV[2] * kV[2],
          fV = Number.isNaN(lV) ? 0 : Math.acos(Math.min(1, Math.max(-1, lV))),
          {
            width: KV,
            height: yV
          } = this,
          IV = VV.tanHalfFovX;
        ! function(VV, GV, FV, kV, iV, lV, fV) {
          let KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          VV.x = GV[0], VV.y = GV[1], VV.z = GV[2], VV.dx = FV[0], VV.dy = FV[1], VV.dz = FV[2];
          const yV = Math.min(Math.PI, Math.atan(Math.sqrt(kV * kV + iV * iV)) + FL + KV);
          VV.cosHalf = Math.cos(yV), VV.sinHalf = Math.sin(yV), VV.pxPerBlock = lV / (2 * iV), VV.frameMs = fV
        }(this.view, GV, FV, IV, IV * yV / KV, yV * window.devicePixelRatio, this.frameMs, fV)
      }
      queue(VV, GV, FV, kV, iV, lV) {
        const fV = Math.max(this.clock.toLocal(VV), this.lastPendingAt);
        this.lastPendingAt = fV, this.pending.push({
          at: fV,
          lines: GV,
          line: FV,
          name: kV,
          pos: iV,
          idx: lV
        })
      }
      applyDue(VV) {
        const {
          pending: GV
        } = this;
        for (; this.pendingHead < GV.length && GV[this.pendingHead].at <= VV;) {
          const VV = GV[this.pendingHead++];
          if (VV.lines) this.applyLines(VV.lines, VV.at), VV.lines = null;
          else {
            const GV = this.lines.get(VV.line);
            GV && this.applyMove(GV, VV, VV.at)
          }
        }
        this.pendingHead === GV.length ? (GV.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > GV.length && (GV.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(VV, GV) {
        this.clearIsland(VV.baf2BeltIsland);
        for (const FV of VV.baf2BeltLineList) this.lines.set(FV[0], IL(VV.baf2BeltIsland, FV, GV));
        this.shown = [...this.lines.values()]
      }
      applyMove(VV, GV, FV) {
        let {
          name: kV,
          pos: iV,
          idx: lV
        } = GV;
        VV.changed = !0, VV.loop && (dL(VV, FV), (0, lF.p)(VV.items, VV.length, FV, VV.cellsPerMs)), null !== kV && null !== iV ? (0, lF.s)(VV.items, VV.length, KL(kV, FV), iV, FV, VV.cellsPerMs) : null !== kV ? VV.items.push(KL(kV, FV)) : VV.items.length > lV && this.release((0, lF.z)(VV.items, VV.length, FV, VV.cellsPerMs, lV))
      }
      clearIsland(VV) {
        for (const [GV, FV] of this.lines)
          if (FV.island === VV) {
            for (const VV of FV.items) this.release(VV);
            this.lines.delete(GV)
          }
      }
      release(VV) {
        null !== VV.kind && (VV.kind.release(VV.slot), VV.kind = null, VV.slot = -1, VV.hidden = !0, VV.drawn = NaN)
      }
    }
    var RL = FV(42367),
      eL = FV(65386);

    function gL(VV) {
      let {
        depth: GV,
        store: FV,
        t: iV
      } = VV;
      const lV = function(VV) {
        const [GV, FV] = (0, kV.useState)(VV.lastPlayerY());
        return (0, uI.d)(Ai, FV), (0, kV.useEffect)((() => {
          FV(VV.lastPlayerY())
        }), [VV]), GV
      }(FV);
      if (null === lV) return null;
      const [fV, KV] = GV, yV = lV > fV ? fV : null !== KV && lV < KV ? KV : null, IV = {
        y: Il(lV),
        target: null === yV ? "" : Il(yV)
      };
      return (0, Ml.jsx)("span", {
        className: di()("Baf2QuestDepth", {
          Reached: null === yV
        }),
        children: iV(`${vI}${null===yV?"questDepthReached":"questDepth"}`, IV)
      })
    }

    function YL(VV) {
      let {
        also: GV,
        view: FV,
        t: kV
      } = VV;
      return (0, Ml.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Ml.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ml.jsx)("strong", {
            children: kV(`${vI}questAlsoDownHere`)
          }), (0, Ml.jsx)("span", {
            className: "Baf2QuestChips",
            children: GV.map((VV => {
              let [GV, iV, lV, fV] = VV;
              return (0, Ml.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": kV(`${vI}questAlsoItem`, {
                  item: PI(kV, FV.itemNames[GV], GV),
                  have: String(iV),
                  need: String(lV)
                }),
                children: [(0, Ml.jsx)(xI, {
                  item: GV
                }), (0, Ml.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${iV}/${lV}`
                }), null !== fV && (0, Ml.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: kV(`${vI}questAlsoDepth`, {
                    y: Il(fV)
                  })
                })]
              }, GV)
            }))
          })]
        })]
      })
    }

    function wL(VV) {
      const GV = VV.firstElementChild,
        FV = GV ? GV.scrollHeight - GV.clientHeight : 0;
      return VV.getBoundingClientRect().height + Math.max(0, FV)
    }

    function oL(VV, GV) {
      let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (GV.every((GV => GV.bottom <= VV))) return VV;
      let kV = 0;
      for (const {
          bottom: iV
        }
        of GV) {
        if (iV > VV + FV || iV <= kV) continue;
        GV.some((VV => VV.top < iV - .5 && VV.bottom > iV + .5)) || (kV = iV)
      }
      return kV > 0 ? kV : VV
    }

    function OL(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV;
      const FV = VV.getBoundingClientRect().top,
        kV = [],
        iV = document.createTreeWalker(GV, NodeFilter.SHOW_TEXT),
        lV = document.createRange(),
        fV = VV => {
          VV.height > 0 && kV.push({
            top: VV.top - FV,
            bottom: VV.bottom - FV
          })
        };
      for (let IV = iV.nextNode(); IV; IV = iV.nextNode()) {
        var KV, yV;
        if (null !== (KV = IV.textContent) && void 0 !== KV && KV.trim() && (null === (yV = IV.parentElement) || void 0 === yV || !yV.closest(".Baf2QuestStepMark"))) {
          lV.selectNodeContents(IV);
          for (const VV of lV.getClientRects()) fV(VV)
        }
      }
      for (const IV of GV.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) fV(IV.getBoundingClientRect());
      return kV
    }
    var tL = FV(6425),
      qL = FV(6920);

    function AL(VV) {
      let {
        expanded: GV,
        inventoryOpen: FV,
        children: iV
      } = VV;
      const lV = (0, kV.useRef)(null);
      return (0, kV.useEffect)((() => {
        const VV = lV.current,
          kV = null === VV || void 0 === VV ? void 0 : VV.closest(".RightElements"),
          iV = null === VV || void 0 === VV ? void 0 : VV.firstElementChild;
        if (!VV || !kV || !iV) return;
        const fV = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          KV = `${fV}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, eL.c)(KV, [kV, iV], (() => {
          const lV = [...document.querySelectorAll(fV)];
          if (0 === lV.length && !(0, qL.f)()) return;
          const KV = kV.getBoundingClientRect(),
            yV = 0 === lV.length ? KV.top : Math.max(...lV.map((VV => VV.getBoundingClientRect().bottom))),
            IV = FV ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (IV) {
            const GV = parseFloat(getComputedStyle(iV).marginLeft) + parseFloat(getComputedStyle(iV).marginRight),
              FV = KV.right - IV.getBoundingClientRect().right - 8 - GV;
            VV.style.setProperty("--baf2-quest-room", `${FV}px`), VV.classList.toggle("NoRoom", FV < 150)
          } else VV.style.removeProperty("--baf2-quest-room"), VV.classList.remove("NoRoom");
          const dV = yV - KV.top + 8,
            XV = function(VV, GV, FV) {
              const kV = GV.getBoundingClientRect(),
                iV = VV.getBoundingClientRect(),
                lV = (0, tL.l)(iV.left, iV.right, kV.top + FV);
              if (null !== lV && lV < kV.bottom) return lV - kV.top;
              return kV.height - (parseFloat(getComputedStyle(GV).paddingBottom) || 0)
            }(VV, kV, dV) - 8,
            MV = window.innerHeight / 2 - KV.top;
          VV.classList.remove("Tight");
          const LV = wL(iV),
            {
              top: jV,
              maxHeight: RV
            } = function(VV, GV, FV, kV, iV) {
              const lV = Math.min(FV, Math.max(0, GV - VV)),
                fV = iV ? VV : Math.max(VV, Math.min(kV - lV / 2, GV - lV));
              return {
                top: fV,
                maxHeight: Math.max(0, GV - fV)
              }
            }(dV, XV, LV, MV, (0, Xl.c)());
          let eV = RV;
          if (!GV && LV > RV) {
            eV = LV <= RV + 8 ? LV : oL(RV, OL(iV), 8);
            const GV = iV.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (GV && OL(iV, GV).some((VV => VV.bottom > eV))) {
              VV.classList.add("Tight");
              const GV = wL(iV);
              eV = GV <= RV + 8 ? GV : oL(RV, OL(iV), 8)
            }
          }
          VV.style.top = `${jV}px`, VV.style.maxHeight = `${eV}px`
        }))
      }), [FV, GV]), (0, Ml.jsx)("div", {
        ref: lV,
        className: di()("Baf2QuestHud", {
          Expanded: GV
        }),
        children: iV
      })
    }

    function TL(VV) {
      let {
        amount: GV,
        t: FV
      } = VV;
      return (0, Ml.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Ml.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Ml.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: FV(`${vI}questStepsDone`, {
            amount: String(GV)
          })
        })]
      })
    }

    function cL(VV) {
      let {
        pulse: GV
      } = VV;
      return 0 === GV ? null : (0, Ml.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, GV)
    }

    function pL(VV) {
      var GV;
      let {
        store: FV
      } = VV;
      const iV = (0, uI.f)(qi, FV.get()),
        [lV, fV] = (0, kV.useState)(!1),
        {
          t: KV
        } = (0, ji.D)(),
        yV = (0, Xl.f)(),
        IV = (0, Ki.k)(),
        dV = "inventory" === (0, yi.x)(IV),
        XV = IV.length > 0 && !dV;
      if (! function(VV) {
          return null !== VV.name || null !== VV.side
        }(iV) || XV || "off" === iV.tutorial) return null;
      const MV = Di(iV.rows),
        LV = MV.filter((VV => VV.done)).length,
        jV = function(VV, GV) {
          const FV = Ji(VV);
          let kV = 0;
          return VV.filter(((VV, iV) => !!VV.justFinished || !(VV.done || iV < FV || kV > GV) && (kV++, !0)))
        }(iV.rows, yV ? 0 : 2),
        RV = yV ? jV : function(VV, GV) {
          const FV = GV.filter((VV => !VV.justFinished));
          if (FV.length < 2) return [...GV];
          const kV = VV.indexOf(FV[0]),
            iV = VV.indexOf(FV[FV.length - 1]),
            lV = new Set(Di(VV));
          return VV.filter(((VV, FV) => GV.includes(VV) || VV.done && lV.has(VV) && FV > kV && FV < iV))
        }(iV.rows, jV),
        eV = lV ? iV.rows : RV,
        gV = lV || yV ? [] : function(VV, GV) {
          const FV = new Array(GV.length + 1).fill(0),
            kV = new Set(Di(VV));
          let iV = 0;
          for (const lV of VV) iV < GV.length && lV === GV[iV] ? iV++ : lV.done && kV.has(lV) && FV[iV]++;
          return FV
        }(iV.rows, RV),
        YV = lV || RV.length < iV.rows.length || null !== iV.reward,
        wV = mi(iV),
        oV = wV ? KV(`${vI}questLineComplete`) : iV.tier ? zI(KV, iV.tier) : KV(`${vI}currentQuest`),
        OV = function(VV) {
          var GV, FV;
          if (mi(VV)) return null;
          const kV = null === (GV = VV.chapters) || void 0 === GV ? void 0 : GV.find((GV => {
            let [FV] = GV;
            return FV === VV.tier
          }));
          if (!kV) return null;
          const iV = kV[1].filter((VV => !VV[4]));
          if (0 === iV.length) return null;
          const lV = null === (FV = VV.name) || void 0 === FV ? void 0 : FV[0],
            fV = VV => iV.findIndex((GV => GV[0] === lV && (!VV || !GV[3]))),
            KV = fV(!0),
            yV = KV >= 0 ? KV : fV(!1);
          if (yV >= 0) return [yV + 1, iV.length];
          const IV = iV.filter((VV => VV[3])).length;
          return [Math.min(IV + 1, iV.length), iV.length]
        }(iV);
      return (0, Ml.jsx)(RL.f, {
        placement: "topRight",
        children: (0, Ml.jsx)(AL, {
          expanded: lV,
          inventoryOpen: dV,
          children: (0, Ml.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: SI,
            children: [null !== iV.name && (0, Ml.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Ml.jsx)(cL, {
                pulse: iV.pulse
              }), (0, Ml.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Ml.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [oV, OV && (0, Ml.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": KV(`${vI}questPlaceLabel`, {
                      n: String(OV[0]),
                      total: String(OV[1])
                    }),
                    children: KV(`${vI}questPlace`, {
                      n: String(OV[0]),
                      total: String(OV[1])
                    })
                  }), iV.tier && iV.core && !wV && (0, Ml.jsx)(bI, {
                    core: iV.core,
                    t: KV
                  })]
                })
              }), (0, Ml.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KV(`${vI}${iV.name[0]}`, HI(iV.name[1]))
              }), (MV.length > 1 || YV) && (0, Ml.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [MV.length > 1 && (0, Ml.jsx)(hI, {
                  rows: MV,
                  t: KV
                }), YV && (0, Ml.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": lV,
                  onClick: () => {
                    fV(!lV)
                  },
                  children: [(0, Ml.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: KV(`${vI}questStepsToggle`, {
                      done: String(LV),
                      total: String(MV.length)
                    })
                  }), (0, Ml.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: lV ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Ml.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [eV.map(((VV, GV) => {
                  var lV;
                  const fV = VV.current && iV.depth;
                  return (0, Ml.jsxs)(kV.Fragment, {
                    children: [(null !== (lV = gV[GV]) && void 0 !== lV ? lV : 0) > 0 && (0, Ml.jsx)(TL, {
                      amount: gV[GV],
                      t: KV
                    }), (0, Ml.jsx)(QI, {
                      row: VV,
                      view: iV,
                      t: KV,
                      extra: fV && (0, Ml.jsx)(gL, {
                        depth: fV,
                        store: FV,
                        t: KV
                      })
                    })]
                  }, VV.id)
                })), (null !== (GV = gV[eV.length]) && void 0 !== GV ? GV : 0) > 0 && (0, Ml.jsx)(TL, {
                  amount: gV[eV.length],
                  t: KV
                }), iV.also.length > 0 && (0, Ml.jsx)(YL, {
                  also: iV.also,
                  view: iV,
                  t: KV
                })]
              }), lV && iV.reward && (0, Ml.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [KV(`${vI}questReward`), (0, Ml.jsx)(xI, {
                  item: iV.reward
                }), PI(KV, iV.itemNames[iV.reward], iV.reward)]
              })]
            }), iV.side && (0, Ml.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [ai(iV, Date.now()) && (0, Ml.jsx)(cL, {
                pulse: iV.sideCameUpAt
              }), (0, Ml.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: KV(`${vI}questSide`)
              }), (0, Ml.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: KV(`${vI}${iV.side.name[0]}`, HI(iV.side.name[1]))
              }), (0, Ml.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Ml.jsx)(QI, {
                  row: iV.side.row,
                  view: iV,
                  t: KV
                })
              })]
            })]
          })
        })
      })
    }
    const aL = "baf2ToastView";
    class BL {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = VV, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: VV,
          holdMs: GV
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const VV = this.dropCovered();
          VV && this.show(VV.message, VV.holdMs)
        }), 250));
        const FV = this.dropCovered();
        null !== FV && (FV.holdMs > 0 || "baf2ToastCelebrate" === FV.message.baf2ToastStyle) && "baf2ToastCelebrate" !== VV.baf2ToastStyle && this.show(FV.message, FV.holdMs);
        const kV = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== VV.baf2ToastStyle && kV > 0) return this.pending = {
          message: VV,
          holdMs: GV
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const VV = this.pending;
          this.pending = null, VV && this.present(VV.message, VV.holdMs)
        }), kV));
        this.present(VV, GV)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(VV, GV) {
        this.clearTimers(), this.pending = null;
        const FV = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: VV.baf2ToastText,
          style: VV.baf2ToastStyle,
          swapped: FV,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === VV.baf2ToastStyle ? 1500 : GV), this.wX();
        const kV = Math.min(8e3, Math.max(1e3, VV.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), kV)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.wX(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.wX()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const VV = this.covering;
        return this.covering = null, VV
      }
      wX() {
        oi.i.wX(aL, this.view, !0)
      }
    }
    var mL = FV(89);
    const DL = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function CL(VV) {
      let {
        store: GV
      } = VV;
      const FV = (0, uI.f)(aL, GV.get()),
        kV = null !== (0, Ki.q)(),
        iV = FV && (0, Ml.jsxs)("div", {
          className: di()("Baf2Toast", DL[FV.style], {
            Swapped: FV.swapped,
            Leaving: FV.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === FV.style && (0, Ml.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Ml.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Ml.jsx)(gi.c, {
              text: FV.text
            })
          })]
        }, FV.id);
      return kV ? (0, mL.createPortal)((0, Ml.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: iV
      }), document.body) : (0, Ml.jsx)(RL.f, {
        children: iV
      })
    }
    const UL = "baf2AreaView";
    class JL {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(VV, GV) {
        GV && function(VV) {
          return "home" === VV.baf2AreaPlace && void 0 !== VV.baf2AreaNameText
        }(VV) ? this.held = VV : this.show(VV)
      }
      release() {
        const VV = this.held;
        null !== VV && this.show(VV)
      }
      show(VV) {
        this.clearTimer(), this.held = null;
        const GV = void 0 === VV.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: VV,
          ms: GV
        }, this.wX(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.wX()
        }), GV)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      wX() {
        oi.i.wX(UL, this.view, !0)
      }
    }

    function EL(VV) {
      var GV;
      let {
        store: FV
      } = VV;
      const {
        t: kV
      } = (0, ji.D)(), iV = (0, uI.f)(UL, FV.get());
      if (!iV) return null;
      const {
        area: lV
      } = iV, fV = lV.baf2AreaResetMinutes;
      return (0, Ml.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": lV.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${iV.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ml.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), lV.baf2AreaHeading && (0, Ml.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: kV(lV.baf2AreaHeading)
        }), (0, Ml.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (GV = lV.baf2AreaNameText) && void 0 !== GV ? GV : kV(lV.baf2AreaName)
        }), lV.baf2AreaNote && (0, Ml.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: kV(lV.baf2AreaNote)
        }), void 0 !== fV && (0, Ml.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: kV("buildAFactory2Game:areaWildsReset", {
            time: dl(kV, 60 * fV)
          })
        })]
      }, iV.id)
    }
    const uL = "baf2GearGauge";
    class rL {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      YM(VV) {
        var GV;
        if (this.clearLinger(), null === VV.gearPowerKind) return void this.set(null);
        const FV = "jetpack" === VV.gearPowerKind && (kV = VV.gearChargeState, iV = VV.gearCharge, "flying" === kV || "charging" === kV || "outOfCharge" === kV || "ceiling" === kV || "offPlot" === kV || "noPower" === kV && iV <= 0);
        var kV, iV;
        const lV = !0 === (null === (GV = this.view) || void 0 === GV ? void 0 : GV.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          fV = FV || "jetpack" === VV.gearPowerKind && lV;
        this.set({
          gauge: VV,
          jetShown: fV
        }), fV && !FV && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(VV) {
        this.view = VV, oi.i.wX(uL, VV, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const ZL = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function WL(VV) {
      let {
        store: GV
      } = VV;
      const FV = (0, uI.f)(uL, GV.get());
      return FV ? "jetpack" === FV.gauge.gearPowerKind ? (0, Ml.jsx)(vL, {
        view: FV
      }) : (0, Ml.jsx)(SL, {
        gauge: FV.gauge
      }) : null
    }

    function vL(VV) {
      let {
        view: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), {
        gauge: kV
      } = GV, iV = kV.gearChargeMax > 0 ? Math.max(0, Math.min(1, kV.gearCharge / kV.gearChargeMax)) : 0, lV = ZL[kV.gearChargeState], fV = lV ? FV(lV) : null;
      return (0, Ml.jsxs)("div", {
        className: di()("Baf2JetArc", {
          Shown: GV.jetShown,
          Low: iV < .2,
          Warm: iV >= .2 && iV < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - iV)
        },
        "aria-hidden": !GV.jetShown,
        children: [(0, Ml.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Ml.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: PL,
            pathLength: 100
          }), (0, Ml.jsx)("path", {
            className: "Baf2JetArcFill",
            d: PL,
            pathLength: 100
          })]
        }), (0, Ml.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * iV), "%"]
        }), fV && (0, Ml.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: fV
        })]
      })
    }

    function SL(VV) {
      let {
        gauge: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), kV = function(VV, GV) {
        switch (GV.gearPowerKind) {
          case "skyPack":
            return VV("buildAFactory2Game:gearSkyPack", {
              charge: GV.gearCharge,
              max: GV.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return VV("buildAFactory2Game:gearIslandDraw", {
              power: iG(GV.gearIslandPower),
              cost: iG(GV.gearCostPerUse)
            });
          case "barrier":
            return VV("buildAFactory2Game:gearBarrier", {
              shield: Math.round(GV.gearCharge),
              max: GV.gearChargeMax,
              power: iG(GV.gearIslandPower)
            });
          default:
            return null
        }
      }(FV, GV);
      return null === kV ? null : (0, Ml.jsx)(RL.f, {
        children: (0, Ml.jsx)("div", {
          className: di()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === GV.gearChargeState || "outOfCharge" === GV.gearChargeState
          }),
          role: "status",
          children: kV
        })
      })
    }
    const PL = (() => {
      const VV = VV => {
        const GV = VV * Math.PI / 180;
        return `${(40*Math.cos(GV)).toFixed(2)} ${(40*Math.sin(GV)).toFixed(2)}`
      };
      return `M ${VV(160)} A 40 40 0 1 1 ${VV(380)}`
    })();
    class HL {
      constructor(VV) {
        this.onElement = VV, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      YM(VV) {
        let GV = VV.baf2LabelsReset || VV.baf2LabelsIsland !== this.island;
        GV && (this.labels.clear(), this.island = VV.baf2LabelsIsland);
        for (const [FV, kV, iV, lV, fV] of VV.baf2LabelsList) {
          const VV = `${FV},${kV},${iV}`,
            KV = this.labels.get(VV);
          null === lV ? GV = this.labels.delete(VV) || GV : KV && KV.item === lV && (KV.count === fV || KV.count >= 0 && fV >= 0) ? KV.count !== fV && (KV.count = fV, this.writeCount(VV, fV)) : (this.labels.set(VV, {
            key: VV,
            pos: [FV, kV, iV],
            item: lV,
            count: fV
          }), this.writeCount(VV, fV), GV = !0)
        }
        if (this.changes++, GV) {
          this.snapshot = [...this.labels.values()];
          for (const VV of this.listeners) VV()
        }
      }
      bindCount(VV) {
        const GV = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${VV}`;
        let FV = this.countRefs.get(GV);
        return FV || (FV = FV => {
          var kV, iV;
          FV ? (this.countElements.set(GV, FV), this.writeCount(VV, null !== (kV = null === (iV = this.labels.get(VV)) || void 0 === iV ? void 0 : iV.count) && void 0 !== kV ? kV : -1)) : (this.countElements.delete(GV), this.countRefs.delete(GV))
        }, this.countRefs.set(GV, FV)), FV
      }
      setCountWords(VV) {
        this.countWords = VV;
        for (const [GV, FV] of this.labels) this.writePart(`words|${GV}`, VV(FV.count), FV.count)
      }
      writeCount(VV, GV) {
        this.writePart(`bare|${VV}`, yl(GV), GV), this.countElements.has(`words|${VV}`) && this.writePart(`words|${VV}`, this.countWords(GV), GV)
      }
      writePart(VV, GV, FV) {
        const kV = this.countElements.get(VV);
        if (!kV || FV < 0) return;
        const iV = kV.firstChild;
        iV && 3 === iV.nodeType && !iV.nextSibling ? iV.nodeValue !== GV && (iV.nodeValue = GV) : kV.textContent !== GV && (kV.textContent = GV)
      }
      list() {
        return this.snapshot
      }
      at(VV) {
        return this.labels.get(`${VV[0]},${VV[1]},${VV[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      bind(VV) {
        let GV = this.refs.get(VV);
        return GV || (GV = GV => {
          const FV = this.elements.get(VV);
          var kV, iV;
          FV && (null === (kV = this.onElement) || void 0 === kV || kV.call(this, FV, !1));
          GV ? (this.elements.set(VV, GV), null === (iV = this.onElement) || void 0 === iV || iV.call(this, GV, !0)) : (this.elements.delete(VV), this.refs.delete(VV))
        }, this.refs.set(VV, GV)), GV
      }
      onAfterRender(VV, GV, FV, kV) {
        for (const iV of this.snapshot) {
          const lV = this.elements.get(iV.key);
          if (!lV) continue;
          if (kV(iV.key)) {
            (0, vM.f)(lV, !0);
            continue
          }
          const fV = (0, sM.e)(lV, VV, GV, iV.pos, 1.1, 24);
          fV && FV.add(fV, lV, 0, !1)
        }
      }
    }
    const nL = (0, kV.memo)((function(VV) {
        let {
          item: GV
        } = VV;
        return (0, Ml.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Ml.jsx)(ei.e, {
            itemName: GV,
            amount: 0
          })
        })
      })),
      xL = (0, kV.memo)((function(VV) {
        let {
          label: GV,
          bindRef: FV,
          countRef: kV,
          wordsRef: iV
        } = VV;
        return (0, Ml.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: FV,
          hidden: !0,
          children: [(0, Ml.jsx)(nL, {
            item: GV.item
          }), GV.count >= 0 && (0, Ml.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Ml.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: iV
            }), (0, Ml.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: kV
            })]
          })]
        })
      })),
      sL = (0, kV.memo)((function(VV) {
        let {
          store: GV
        } = VV;
        const {
          t: FV
        } = (0, ji.D)(), [iV, lV] = (0, kV.useState)((() => GV.list()));
        return (0, kV.useEffect)((() => (lV(GV.list()), GV.subscribe((() => {
          lV(GV.list())
        })))), [GV]), (0, kV.useEffect)((() => {
          GV.setCountWords((VV => FV("buildAFactory2Game:labelSiloCount", {
            count: yl(VV)
          })))
        }), [GV, FV]), (0, Ml.jsx)("div", {
          className: "Baf2IslandLabels",
          children: iV.map((VV => -2 === VV.count ? null : (0, Ml.jsx)(xL, {
            label: VV,
            bindRef: GV.bind(VV.key),
            countRef: GV.bindCount(VV.key),
            wordsRef: GV.bindCount(VV.key, "words")
          }, VV.key)))
        })
      })),
      NL = {
        read: () => !0,
        write: () => {}
      };

    function zL(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }

    function bL(VV) {
      let [GV, FV, kV, iV, lV, fV, KV, yV, IV, dV, XV, MV] = VV;
      const LV = void 0 === XV || void 0 === MV ? function(VV) {
        return [Math.floor((VV - 1) / 2), 0]
      }(lV) : [XV, MV];
      return {
        kind: 0 === yV ? "reactor" : "battery",
        box: DF([GV, FV, kV], iV, lV, fV, KV, LV),
        formed: 1 === IV,
        level: dV
      }
    }
    class hL {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : NL;
        this.guideSetting = VV, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = VV.read()
      }
      YM(VV) {
        var GV;
        const FV = new Map;
        for (const kV of VV.baf2RxPlanList) {
          const VV = bL(kV);
          FV.set(zL(VV.box.ctrl), VV)
        }
        this.plans = FV, this.layouts = new Map((null !== (GV = VV.baf2RxLayouts) && void 0 !== GV ? GV : []).map((VV => {
          let [GV, FV, kV, iV] = VV;
          return [zL([GV, FV, kV]), iV]
        }))), this.predicted.clear(), VV.baf2RxFormedAt && (this.formed = {
          ctrl: VV.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const kV of [...this.startersOff]) {
          const VV = FV.get(kV);
          VV && !VV.formed || this.startersOff.delete(kV)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((VV => this.planByKey(VV)))
      }
      planAt(VV) {
        return this.planByKey(zL(VV))
      }
      predictSize(VV, GV) {
        this.predicted.set(zL(VV), GV), this.changed()
      }
      unpredict(VV) {
        this.predicted.delete(zL(VV)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(VV) {
        var GV;
        const FV = zL(VV);
        return this.predicted.has(FV) ? null : null !== (GV = this.layouts.get(FV)) && void 0 !== GV ? GV : null
      }
      showsStarter(VV) {
        return !this.startersOff.has(zL(VV))
      }
      setStarter(VV, GV) {
        const FV = zL(VV);
        GV ? this.startersOff.delete(FV) : this.startersOff.add(FV), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(VV) {
        this.guide = VV, this.guideSetting.write(VV), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(VV) {
        const GV = this.plans.get(VV);
        if (!GV) return null;
        const FV = this.predicted.get(VV);
        return FV ? {
          ...GV,
          box: UF(GV.box, GV.kind, FV[0], FV[1], FV[2])
        } : GV
      }
      changed() {
        this.version++;
        for (const VV of this.listeners) VV()
      }
    }
    var QL = FV(948),
      Vj = FV(65217);

    function Gj(VV, GV) {
      const FV = VV.w - 2,
        kV = VV.d - 2;
      return 1 === function(VV, GV, FV, kV) {
        const [iV, lV, fV] = VV;
        if (Number(iV <= 2) + Number(lV <= 2) + Number(fV <= 2) >= 2) return function(VV, GV, FV) {
          return (VV + GV + FV) % 2 === 0 ? 1 : 3
        }(GV, FV, kV);
        const [KV, yV] = iV >= lV && iV >= fV ? [FV, kV] : lV >= fV ? [GV, kV] : [GV, FV];
        return KV % 2 === 0 && yV % 2 === 0 ? 1 : 3
      }([FV, VV.h - 2, kV], GV % FV, Math.floor(GV / (FV * kV)), Math.floor(GV / FV) % kV) ? "rod" : "channel"
    }

    function Fj(VV, GV, FV) {
      if ("reactor" !== VV.kind || VV.formed || !GV) return !1;
      const kV = uF(VV.box);
      for (let iV = 0; iV < kV; iV++) {
        const VV = FV(iV);
        if (null !== VV && wF(VV)) return !1
      }
      return !0
    }

    function kj(VV, GV, FV, kV, iV) {
      var lV;
      let fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const KV = PF(VV.box, GV),
        yV = sF(VV.kind, KV, FV);
      if ("wrong" === yV || "blocked" === yV) return "wrong";
      if (!iV) return null;
      if ("inside" === KV && "reactor" === VV.kind && "Air" === oF(FV)) {
        if (null !== fV) {
          var IV;
          const FV = uX[rX(fV, HF(VV.box, GV))];
          return FV && null !== (IV = Iy(FV)) && void 0 !== IV ? IV : null
        }
        if (kV) return Gj(VV.box, HF(VV.box, GV))
      }
      if ("missing" !== yV) return null;
      const dV = NF(VV.kind, KV);
      return null === dV ? null : null !== (lV = Iy(dV)) && void 0 !== lV ? lV : null
    }
    const ij = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function lj(VV, GV, FV) {
      const kV = FV => {
        const kV = GV(vF(VV.box, FV));
        return null !== kV && function(VV, GV) {
          return "reactor" !== VV.kind || GV !== ZF(VV.box) && "inside" !== PF(VV.box, GV)
        }(VV, FV) && "ok" !== sF(VV.kind, PF(VV.box, FV), kV)
      };
      if (FV) {
        const lV = SF(VV.box, [Math.floor(FV[0]), Math.floor(FV[1]), Math.floor(FV[2])]);
        if (lV >= 0 && (kV(lV) || (iV = lV, "reactor" === VV.kind && "inside" === PF(VV.box, iV) && "Air" === GV(vF(VV.box, iV))))) return lV
      }
      var iV;
      const lV = uF(VV.box);
      for (let fV = 0; fV < lV; fV++)
        if (kV(fV)) return fV;
      return -1
    }

    function fj(VV, GV) {
      return Math.floor(GV / (VV.w * VV.d))
    }

    function Kj(VV, GV, FV) {
      return FV >= 0 && fj(VV, GV) > fj(VV, FV)
    }

    function yj(VV, GV) {
      return GV >= 0 && VV.h >= 3 && fj(VV, GV) === VV.h - 1
    }

    function Ij(VV) {
      const GV = oF(VV);
      return GV === yF || "Collider" === GV || "Laser" === GV || GV.startsWith("_Collider ")
    }

    function dj(VV, GV, FV, kV) {
      if (kV(VV)) return null;
      if (!ij.every((GV => {
          let [kV, iV, lV] = GV;
          const fV = FV([VV[0] + kV, VV[1] + iV, VV[2] + lV]);
          return null !== fV && !pF("reactor", fV) && "reactor" !== OF(fV)
        }))) return null;
      const iV = aF("reactor").min,
        lV = DF([VV[0], VV[1], VV[2]], function(VV, GV) {
          const FV = GV[0] - (VV[0] + .5),
            kV = GV[2] - (VV[2] + .5);
          return Math.abs(FV) >= Math.abs(kV) ? FV >= 0 ? 2 : 4 : kV >= 0 ? 1 : 3
        }(VV, GV), iV, iV, iV, CF("reactor", iV)),
        fV = ZF(lV);
      let KV = !0;
      for (let yV = 0; yV < uF(lV) && KV; yV++) {
        if (yV === fV) continue;
        const VV = vF(lV, yV),
          GV = FV(VV);
        KV = !kV(VV) && (null === GV || !Ij(GV))
      }
      return {
        box: lV,
        fits: KV
      }
    }
    const Xj = yy,
      Mj = "baf2Goal",
      Lj = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      jj = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Rj = .4;

    function ej(VV, GV) {
      let [FV, kV, iV] = VV;
      const lV = (0, Vj.r)([FV - .02, kV - .02, iV - .02], [FV + 1.02, kV + 1.02, iV + 1.02], .07);
      return GV && (lV.push([
        [FV + .5, kV + 1 + .7, iV + .5],
        [.08, 1.4, .08]
      ]), lV.push([
        [FV + .5, kV + 1 + 1.4 + .2, iV + .5],
        [Rj, Rj, Rj]
      ])), lV
    }

    function gj(VV, GV) {
      let [FV, kV, iV] = GV;
      return VV.isBlockInLoadedChunk(FV, kV, iV) ? VV.blockIdToBlockName(VV.getBlockId(FV, kV, iV)) : null
    }
    let Yj = null;
    const wj = new Set;
    let oj = null;

    function Oj(VV) {
      Yj = VV;
      for (const GV of wj) GV(VV)
    }
    class tj {
      constructor(VV) {
        var GV;
        this.plans = VV, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (GV = VV => {
          var GV, FV;
          this.setGoal(null !== (GV = null === VV || void 0 === VV ? void 0 : VV.goal) && void 0 !== GV ? GV : null, null !== (FV = null === VV || void 0 === VV ? void 0 : VV.startsBattery) && void 0 !== FV && FV)
        }, oj ??= [oi.i.subscribe("setDirectionArrow", (VV => {
          let {
            id: GV,
            position: FV,
            text: kV
          } = VV;
          GV === Mj && Oj({
            goal: [Math.floor(FV[0]), Math.floor(FV[1]), Math.floor(FV[2])],
            startsBattery: JSON.stringify(null !== kV && void 0 !== kV ? kV : null).includes("arrowStartBattery")
          })
        })), oi.i.subscribe("clearDirectionArrow", (VV => {
          let {
            id: GV
          } = VV;
          null !== GV && GV !== Mj || Oj(null)
        }))], wj.add(GV), GV(Yj), () => {
          wj.delete(GV)
        })
      }
      onAfterRender(VV, GV) {
        const FV = performance.now();
        if (this.cues.length > 0) {
          const GV = .55 + .45 * Math.sin(FV / 1100 * Math.PI * 2);
          for (const FV of this.cues) VV.setGameMesh(FV, {
            visibility: GV
          })
        }
        if (FV - this.lastCheckMs < 150) return;
        this.lastCheckMs = FV;
        const kV = this.plans.all().filter((VV => {
            const [FV, kV, iV] = VV.box.ctrl;
            return (!VV.formed || null !== this.plans.layoutOf(VV.box.ctrl)) && (FV - GV[0]) ** 2 + (kV - GV[1]) ** 2 + (iV - GV[2]) ** 2 <= 2304
          })),
          iV = function(VV, GV) {
            const FV = QL.h.UX,
              kV = new Map;
            for (const lV of GV) {
              const GV = vF(lV.box, 0),
                fV = vF(lV.box, uF(lV.box) - 1),
                KV = [Math.min(GV[0], fV[0]), Math.min(GV[1], fV[1]), Math.min(GV[2], fV[2])].map((VV => Math.floor(VV / FV))),
                yV = [Math.max(GV[0], fV[0]), Math.max(GV[1], fV[1]), Math.max(GV[2], fV[2])].map((VV => Math.floor(VV / FV)));
              for (let FV = KV[0]; FV <= yV[0]; FV++)
                for (let GV = KV[1]; GV <= yV[1]; GV++)
                  for (let lV = KV[2]; lV <= yV[2]; lV++) {
                    var iV;
                    kV.set(`${FV},${GV},${lV}`, null !== (iV = VV.getChunkVersion(FV, GV, lV)) && void 0 !== iV ? iV : -1)
                  }
            }
            return kV
          }(VV, kV);
        this.plans.getVersion() === this.storeVersion && (function(VV, GV) {
          if (VV.size !== GV.size) return !1;
          for (const [FV, kV] of VV)
            if (GV.get(FV) !== kV) return !1;
          return !0
        }(iV, this.chunkVersions) || FV - this.lastRescanMs < 600) || (this.lastRescanMs = FV, this.storeVersion = this.plans.getVersion(), this.chunkVersions = iV, this.redraw(VV, kV))
      }
      dispose(VV) {
        this.unwatch(), Yj = null, this.clearMeshes(VV), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(VV, GV) {
        var FV;
        (null === VV || void 0 === VV ? void 0 : VV.join()) === (null === (FV = this.goal) || void 0 === FV ? void 0 : FV.join()) && GV === this.startsBattery || (this.goal = VV, this.startsBattery = GV, this.storeVersion = -1)
      }
      redraw(VV, GV) {
        const FV = GV => gj(VV, GV),
          kV = new Map,
          iV = [],
          lV = this.plans.guideOn();
        for (const IV of GV) {
          const VV = lV && Fj(IV, this.plans.showsStarter(IV.box.ctrl), (VV => FV(vF(IV.box, VV)))),
            GV = "reactor" === IV.kind ? this.plans.layoutOf(IV.box.ctrl) : null,
            fV = lV && !IV.formed ? lj(IV, FV, this.goal) : -1;
          fV >= 0 && iV.push([vF(IV.box, fV), yj(IV.box, fV)]);
          const KV = uF(IV.box);
          for (let iV = 0; iV < KV; iV++) {
            const KV = vF(IV.box, iV),
              yV = FV(KV),
              dV = null === yV ? null : kj(IV, iV, yV, VV, lV, GV);
            if (null !== dV) {
              const VV = "wrong" !== dV && Kj(IV.box, iV, fV),
                GV = VV ? `${dV}Dim` : dV;
              let FV = kV.get(GV);
              FV || (FV = {
                draw: {
                  ghost: dV,
                  dim: VV
                },
                list: []
              }, kV.set(GV, FV)), FV.list.push(KV)
            }
          }
        }
        if (lV && this.startsBattery && this.goal) {
          const [VV, GV, iV] = this.goal, lV = [];
          for (const [kV, fV, KV] of Lj) {
            const yV = [VV + kV, GV + fV, iV + KV];
            "Air" === FV(yV) && lV.push(yV)
          }
          if (lV.length > 0) {
            var fV;
            const VV = null !== (fV = kV.get("cell")) && void 0 !== fV ? fV : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            VV.list.push(...lV), kV.set("cell", VV)
          }
        }
        const KV = [...kV.keys()].sort(),
          yV = [...KV.map((VV => `${VV}:${kV.get(VV).list.join(";")}`)), `cue:${iV.join(";")}`].join("|");
        if (yV !== this.shownKey) {
          this.shownKey = yV, this.clearMeshes(VV);
          for (const GV of KV) {
            const {
              draw: FV,
              list: iV
            } = kV.get(GV);
            this.meshes.push(this.build(VV, FV, iV))
          }
          for (const [GV, FV] of iV) this.cues.push((0, Vj.m)(VV, ej(GV, FV), jj))
        }
      }
      build(VV, GV, FV) {
        let {
          ghost: kV,
          dim: iV
        } = GV;
        const {
          size: lV,
          colour: fV,
          alpha: KV
        } = Xj[kV], yV = FV[0], IV = [], dV = [];
        for (const [XV, MV, LV] of FV)(0, Vj.j)(IV, dV, [XV - yV[0] + .5, MV - yV[1] + .5, LV - yV[2] + .5], [lV, lV, lV]);
        return VV.createGameMesh({
          positions: IV,
          indices: dV
        }, {
          rgb: fV,
          alpha: KV * (iV ? .3 : 1)
        }, yV)
      }
      clearMeshes(VV) {
        for (const GV of [...this.meshes, ...this.cues]) VV.disposeGameMesh(GV);
        this.meshes = [], this.cues = []
      }
    }
    const qj = [.56, .83, 1],
      Aj = [1, .3, .25];
    class Tj {
      constructor(VV) {
        this.plans = VV, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(VV, GV, FV) {
        var kV;
        const iV = performance.now();
        if (iV - this.lastCheckMs < 150) return;
        this.lastCheckMs = iV;
        const lV = GV => gj(VV, GV),
          fV = null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name,
          KV = fV && "Reactor Frame" === oF(fV) ? VV.getTargetedBlock() : null,
          yV = KV ? [KV.YC[0], KV.YC[1], KV.YC[2]] : null,
          IV = null !== yV && "Air" === lV(yV) && yV.every(((VV, GV) => Math.abs(VV + .5 - FV[GV]) <= 8)) ? dj(yV, FV, lV, (VV => this.inPlan(VV))) : null,
          dV = IV ? `${IV.box.ctrl.join()}|${IV.box.rot}|${IV.fits}` : "";
        dV !== this.shownKey && this.show(VV, dV, IV)
      }
      dispose(VV) {
        this.clear(VV), this.shownKey = ""
      }
      inPlan(VV) {
        return this.plans.all().some((GV => SF(GV.box, VV) >= 0))
      }
      show(VV, GV, FV) {
        if (this.clear(VV), this.shownKey = GV, !FV) return;
        const {
          box: kV,
          fits: iV
        } = FV, lV = iV ? qj : Aj, {
          lo: fV,
          hi: KV
        } = Ry(kV);
        this.meshes.push((0, Vj.m)(VV, (0, Vj.r)(fV, KV, .05), {
          rgb: lV,
          alpha: 1
        }));
        const yV = [],
          IV = vF(kV, 0)[1];
        for (let dV = 0; dV < kV.w * kV.d; dV++) {
          const [VV, , GV] = vF(kV, dV);
          yV.push([
            [VV + .5, IV + .02 + .01, GV + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Vj.m)(VV, yV, {
          rgb: lV,
          alpha: .25
        }))
      }
      clear(VV) {
        for (const GV of this.meshes) VV.disposeGameMesh(GV);
        this.meshes = []
      }
    }
    const cj = "buildAFactory2Game:";

    function pj(VV, GV, FV) {
      const kV = VV => {
          const [FV, kV, iV] = VV.box.ctrl;
          return FV === GV[0] && kV === GV[1] && iV === GV[2]
        },
        iV = VV.find((VV => kV(VV) || SF(VV.box, GV) >= 0));
      if (!iV) return null;
      const lV = function(VV, GV, FV) {
        const {
          w: kV,
          h: iV,
          d: lV
        } = VV.box, fV = "reactor" === VV.kind ? `${cj}rxTitle` : `${cj}batTitle`;
        if (VV.formed) return {
          key: `${cj}lookPlanFormed`,
          kindKey: fV,
          w: kV,
          h: iV,
          d: lV,
          count: 0
        };
        let KV = 0,
          yV = 0;
        for (let dV = 0; dV < uF(VV.box); dV++) {
          const GV = FV(vF(VV.box, dV)),
            kV = null === GV ? "ok" : sF(VV.kind, PF(VV.box, dV), GV);
          KV += "missing" === kV ? 1 : 0, yV += "wrong" === kV || "blocked" === kV ? 1 : 0
        }
        const IV = function(VV, GV, FV) {
          if (GV < 0 || null === FV) return;
          const kV = PF(VV.box, GV),
            iV = sF(VV.kind, kV, FV);
          return "blocked" === iV ? `${cj}lookWhy_blocked` : "wrong" === iV ? "ctrl" === kV ? `${cj}lookWhy_ctrl` : `${cj}lookWhy_reactor_${kV}` : void 0
        }(VV, SF(VV.box, GV), FV([GV[0], GV[1], GV[2]]));
        if (KV > 0) return {
          key: `${cj}lookPlanToBuild`,
          kindKey: fV,
          w: kV,
          h: iV,
          d: lV,
          count: KV,
          why: IV
        };
        if (yV > 0) return {
          key: `${cj}lookPlanTakeOut`,
          kindKey: fV,
          w: kV,
          h: iV,
          d: lV,
          count: yV,
          why: IV
        };
        return {
          key: "reactor" === VV.kind ? `${cj}lookPlanNoRods` : `${cj}lookPlanDone`,
          kindKey: fV,
          w: kV,
          h: iV,
          d: lV,
          count: 0
        }
      }(iV, GV, FV);
      return "reactor" === iV.kind && kV(iV) ? {
        ...lV,
        ctrl: !0
      } : lV
    }

    function aj(VV, GV) {
      return VV === GV || null !== VV && null !== GV && VV.key === GV.key && VV.kindKey === GV.kindKey && VV.w === GV.w && VV.h === GV.h && VV.d === GV.d && VV.count === GV.count && VV.why === GV.why && VV.ctrl === GV.ctrl
    }

    function Bj() {
      return performance.now()
    }
    class mj {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bj;
        this.now = VV, this.sentAt = void 0, this.sentAt = VV()
      }
      answered() {
        return this.age() > ti.b
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Dj {
      constructor() {
        this.echoes = []
      }
      add(VV) {
        this.echoes = this.echoes.filter((VV => !VV.answered())), this.echoes.push(VV)
      }
      answered() {
        var VV, GV;
        return null === (VV = null === (GV = this.echoes.at(-1)) || void 0 === GV ? void 0 : GV.answered()) || void 0 === VV || VV
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((VV => VV.answered()))
      }
      age() {
        var VV, GV;
        return null !== (VV = null === (GV = this.echoes.at(-1)) || void 0 === GV ? void 0 : GV.age()) && void 0 !== VV ? VV : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Cj {
      constructor(VV) {
        this.send = VV, this.value = null, this.sent = null, this.echoes = new Dj, this.down = !1, this.timer = null
      }
      shown(VV) {
        return null === this.value ? VV : this.down || this.value !== this.sent ? this.value : VV === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), VV) : this.value
      }
      pendingFor(VV) {
        return null !== this.value && this.value === this.sent && VV !== this.value ? this.echoes.age() : null
      }
      assume(VV, GV) {
        this.disarm(), this.down = !1, this.value = VV, this.sent = VV, this.echoes.clear(), this.echoes.add(GV)
      }
      press() {
        this.down = !0
      }
      drag(VV) {
        this.value = VV, this.arm(this.down ? 1e3 : 400)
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
      arm(VV) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), VV)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Uj {
      constructor() {
        this.pending = new Map
      }
      set(VV, GV, FV) {
        var kV;
        const iV = null !== (kV = this.pending.get(VV)) && void 0 !== kV ? kV : {
          on: GV,
          echoes: new Dj
        };
        iV.on = GV, iV.echoes.add(FV), this.pending.set(VV, iV)
      }
      shown(VV) {
        let GV = VV;
        for (const [FV, {
            on: kV,
            echoes: iV
          }] of this.pending) 0 !== (VV & FV) === kV && iV.agreeCounts() || iV.answered() ? this.pending.delete(FV) : GV = kV ? GV | FV : GV & ~FV;
        return GV
      }
      pendingMask() {
        let VV = 0;
        for (const GV of this.pending.keys()) VV |= GV;
        return VV
      }
      pendingFor(VV) {
        let GV = null;
        for (const [kV, {
            on: iV,
            echoes: lV
          }] of this.pending) {
          if (void 0 !== VV && 0 !== (VV & kV) === iV) continue;
          const fV = lV.age();
          var FV;
          if (null !== fV) GV = Math.max(null !== (FV = GV) && void 0 !== FV ? FV : 0, fV)
        }
        return GV
      }
      clear() {
        this.pending.clear()
      }
    }
    class Jj {
      constructor() {
        this.dims = null, this.echoes = new Dj, this.unmet = null
      }
      shown(VV) {
        var GV;
        return this.dims && (Ej(this.dims, VV) && this.echoes.agreeCounts() || this.echoes.answered()) && (Ej(this.dims, VV) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (GV = this.dims) && void 0 !== GV ? GV : VV
      }
      takeUnmet() {
        const VV = this.unmet;
        return this.unmet = null, VV
      }
      set(VV, GV) {
        this.dims = VV, this.echoes.add(GV)
      }
      pendingFor(VV) {
        return null === this.dims || VV && Ej(this.dims, VV) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Ej(VV, GV) {
      return VV[0] === GV[0] && VV[1] === GV[1] && VV[2] === GV[2]
    }
    class uj {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bj;
        this.now = VV, this.taps = new Map
      }
      tap(VV, GV, FV) {
        return !this.busy(VV) && (this.taps.set(VV, {
          at: this.now(),
          done: GV
        }), FV(), !0)
      }
      settle(VV) {
        for (const [GV, FV] of [...this.taps]) FV.done(VV) && this.taps.delete(GV)
      }
      busy(VV) {
        const GV = this.taps.get(VV);
        return !!GV && (!(this.now() - GV.at >= ti.b) || (this.taps.delete(VV), !1))
      }
      busyIds() {
        const VV = new Set;
        for (const GV of [...this.taps.keys()]) this.busy(GV) && VV.add(GV);
        return VV
      }
      clear() {
        this.taps.clear()
      }
    }

    function rj() {
      return performance.now()
    }

    function Zj(VV) {
      const GV = VV.baf2RxNeed.map((VV => {
        let [GV, FV] = VV;
        return [GV, FV]
      }));
      return JSON.stringify([VV.baf2RxFormed, GV, VV.baf2RxBad, VV.baf2RxCells])
    }

    function Wj(VV, GV) {
      const FV = 0 !== (GV & CV),
        kV = 0 !== (VV.baf2RxFlags & CV);
      return !FV || kV || "running" !== VV.baf2RxState && "idle" !== VV.baf2RxState ? !FV && kV && "scram" === VV.baf2RxState && VV.baf2RxFuel > 0 ? "idle" : VV.baf2RxState : "scram"
    }

    function vj(VV) {
      return JSON.stringify([VV.baf2BatFormed, VV.baf2BatNeed, VV.baf2BatBad])
    }

    function Sj(VV) {
      return VV.join(",")
    }
    class Pj {
      constructor() {
        this.listeners = new Set
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      notify() {
        for (const VV of this.listeners) VV()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Hj {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(VV, GV) {
        this.lastAt = VV, this.lastUntil = VV + GV
      }
      answered(VV) {
        return this.lastAt >= VV || VV < this.lastUntil
      }
    }
    class nj {
      constructor(VV, GV) {
        this.send = VV, this.now = GV, this.hold = new Jj, this.picked = null, this.notTaken = null
      }
      shown(VV) {
        const GV = this.hold.shown(VV);
        if (this.hold.takeUnmet() && this.picked) {
          var FV;
          const {
            plans: GV,
            ctrl: kV,
            at: iV
          } = this.picked;
          this.picked = null, GV.unpredict(kV), null === (FV = this.notTaken) || void 0 === FV || FV.call(this, VV, iV)
        }
        return GV
      }
      pendingFor(VV) {
        return this.hold.pendingFor(VV)
      }
      Rj(VV, GV, FV) {
        VV.predictSize(GV, FV), this.picked = {
          plans: VV,
          ctrl: GV,
          at: this.now()
        }, this.send(DV(GV, "plan", ...FV)), this.hold.set(FV, new mj(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class xj {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rj;
        this.plans = VV, this.readInterior = GV, this.sendRequest = FV, this.now = kV, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Uj, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Pj, this.redraw = null, this.size = new nj(FV, kV), this.oneShots = new uj(kV), this.throttle = new Cj((VV => this.sendEchoed("throttle", VV)))
      }
      set(VV) {
        !VV.baf2RxOpen && this.raw && Sj(this.raw.baf2RxAt) === Sj(VV.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(VV), this.wX(VV)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(VV) {
        this.size.notTaken = VV
      }
      resize(VV) {
        this.raw && (this.size.Rj(this.plans, this.raw.baf2RxAt, VV), this.wX(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const VV = this.raw.baf2RxAt;
        this.plans.setStarter(VV, !this.plans.showsStarter(VV)), this.wX(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.wX(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.wX(this.raw)
      }
      send(VV) {
        if (this.raw) {
          for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
          this.sendRequest(DV(this.raw.baf2RxAt, VV, ...FV))
        }
      }
      tap(VV, GV) {
        this.raw && this.oneShots.tap(VV, function(VV, GV) {
          if ("start" === VV) return VV => 0 === (VV.baf2RxFlags & CV);
          if ("odConfirm" === VV) return VV => 0 !== (VV.baf2RxFlags & UV);
          const FV = Zj(GV);
          return VV => Zj(VV) !== FV
        }(VV, this.raw), GV) && ("start" === VV && (this.startedAt = this.now()), this.wX(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(CV, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(VV, GV) {
        if (!this.raw) return;
        const FV = VV === CV ? this.sendEchoed(GV ? "scram" : "start") : this.sendEchoed("od", GV ? 1 : 0);
        this.flags.set(VV, GV, FV), GV && VV === CV && this.throttle.assume(0, FV), this.wX(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(VV) {
        this.throttle.drag(VV), this.raw && this.wX(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.wX(this.raw)
      }
      subscribe(VV) {
        return this.listeners.subscribe(VV)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(VV) {
        for (var GV = arguments.length, FV = new Array(GV > 1 ? GV - 1 : 0), kV = 1; kV < GV; kV++) FV[kV - 1] = arguments[kV];
        return this.sendRequest(DV(this.raw.baf2RxAt, VV, ...FV)), new mj(this.now)
      }
      wX(VV) {
        var GV;
        this.raw = VV;
        const FV = this.flags.shown(VV.baf2RxFlags),
          kV = {
            ...VV,
            baf2RxFlags: FV,
            baf2RxTarget: this.throttle.shown(VV.baf2RxTarget),
            baf2RxState: Wj(VV, FV)
          },
          iV = this.size.shown(kV.baf2RxDims),
          lV = this.throttle.pendingFor(),
          fV = [this.throttle.pendingFor(VV.baf2RxTarget), this.flags.pendingFor(VV.baf2RxFlags), this.size.pendingFor(VV.baf2RxDims)].some((VV => null !== VV)),
          KV = this.oneShots.busyIds(),
          yV = kV.baf2RxAt;
        let IV, dV, XV = null,
          MV = [Math.max(0, iV[0] - 2), Math.max(0, iV[1] - 2), Math.max(0, iV[2] - 2)];
        if (kV.baf2RxFormed) {
          const [VV, GV, FV] = kV.baf2RxDims;
          MV = [Math.max(0, VV - 2), Math.max(0, GV - 2), Math.max(0, FV - 2)], IV = Array.from(kV.baf2RxCells, Number), dV = `${MV.join(",")}:${kV.baf2RxCells}`
        } else {
          var LV;
          const VV = null === (LV = this.plans.planAt(yV)) || void 0 === LV ? void 0 : LV.box,
            GV = VV ? UF(VV, "reactor", ...iV) : DF(yV, 1, ...iV, CF("reactor", iV[0])),
            FV = this.readInterior(GV);
          XV = uK(MV, FV), IV = FV, dV = `${MV.join(",")}:${FV.join("")}`
        }(null === (GV = this.looksOf) || void 0 === GV ? void 0 : GV.key) !== dV && (this.looksOf = {
          key: dV,
          looks: PK(MV, IV)
        }), this.view = {
          status: kV,
          dims: iV,
          plan: XV,
          inner: MV,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(yV),
          odConfirmed: this.odConfirmed || 0 !== (kV.baf2RxFlags & WV),
          guide: this.plans.guideOn(),
          throttlePending: null !== lV,
          pendingFlags: this.flags.pendingMask(),
          busy: KV,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (fV || KV.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.wX(this.raw)
        }), 250))
      }
    }
    class sj {
      constructor(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rj;
        this.plans = VV, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Pj, this.redraw = null, this.size = new nj(GV, FV), this.oneShots = new uj(FV)
      }
      set(VV) {
        !VV.baf2BatOpen && this.view && Sj(this.view.status.baf2BatAt) === Sj(VV.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(VV), this.wX(VV)
      }
      tap(VV, GV) {
        if (!this.view) return;
        const FV = vj(this.view.status);
        this.oneShots.tap(VV, (VV => vj(VV) !== FV), GV) && this.wX(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(VV) {
        this.size.notTaken = VV
      }
      resize(VV) {
        this.view && (this.size.Rj(this.plans, this.view.status.baf2BatAt, VV), this.wX(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.wX(this.view.status)
      }
      subscribe(VV) {
        return this.listeners.subscribe(VV)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      wX(VV) {
        const GV = this.size.shown(VV.baf2BatDims),
          FV = this.oneShots.busyIds();
        this.view = {
          status: VV,
          dims: GV,
          capacity: iy(GV, VV.baf2BatDims) ? VV.baf2BatCapacity : xK(...GV),
          guide: this.plans.guideOn(),
          busy: FV
        }, this.listeners.notify(), FV.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.wX(this.view.status)
        }), 250))
      }
    }
    const Nj = "buildAFactory2Game:";

    function zj() {
      var VV;
      const GV = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!GV) return null;
      const FV = GV.querySelector(".ExitButton");
      return function(VV, GV) {
        const FV = GV ? GV.left - 8 : VV.right;
        return {
          left: VV.left,
          top: VV.top,
          width: Math.max(0, FV - VV.left),
          height: VV.height
        }
      }(GV.getBoundingClientRect(), null !== (VV = null === FV || void 0 === FV ? void 0 : FV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
    }
    const bj = (0, kV.memo)((function(VV) {
      let {
        store: GV
      } = VV;
      const {
        t: FV
      } = (0, ji.D)(), [iV, lV] = (0, kV.useState)((() => GV.get())), [fV, KV] = (0, kV.useState)((() => performance.now()));
      (0, kV.useEffect)((() => (lV(GV.get()), GV.subscribe((() => {
        lV(GV.get()), KV(performance.now())
      })))), [GV]);
      const {
        alarm: yV,
        boomAt: IV
      } = iV, dV = null !== yV && null !== yV.secs, [XV, MV] = (0, kV.useState)(null);
      (0, kV.useEffect)((() => {
        if (!dV) return;
        MV(zj());
        const VV = setInterval((() => {
          KV(performance.now()), MV(zj())
        }), 250);
        return () => {
          clearInterval(VV)
        }
      }), [dV]);
      const [LV, jV] = (0, kV.useState)(!1);
      return (0, kV.useEffect)((() => {
        if (IV === -1 / 0) return;
        jV(!0);
        const VV = setTimeout((() => {
          jV(!1)
        }), 1300);
        return () => {
          clearTimeout(VV)
        }
      }), [IV]), (0, Ml.jsxs)(Ml.Fragment, {
        children: [null !== yV && (0, Ml.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: FV(yV.hot ? `${Nj}rxAlarmSiren` : `${Nj}rxAlarmDamaged`, {
            amount: String(yV.damage)
          })
        }), null !== yV && null !== yV.secs && (0, Ml.jsx)("div", {
          className: XV ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== XV && void 0 !== XV ? XV : void 0,
          "aria-live": "assertive",
          children: FV(`${Nj}rxAlarmCountdown`, {
            amount: String((RV = yV.secs, eV = fV - yV.receivedAt, Math.max(1, Math.ceil(RV - eV / 1e3))))
          })
        }), LV && (0, Ml.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var RV, eV
    }));
    class hj {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      YM(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const FV = VV.baf2RxAlarmAt.join(",");
        let kV = this.snapshot.boomAt;
        if (VV.baf2RxAlarmBoom) this.byReactor.delete(FV), kV = GV;
        else if (VV.baf2RxAlarmDamage <= 0) this.byReactor.delete(FV);
        else {
          var iV;
          this.byReactor.set(FV, {
            damage: VV.baf2RxAlarmDamage,
            secs: null !== (iV = VV.baf2RxAlarmSecs) && void 0 !== iV ? iV : null,
            hot: !0 === VV.baf2RxAlarmHot,
            receivedAt: GV
          })
        }
        this.wX(kV)
      }
      retain(VV) {
        let GV = !1;
        for (const FV of [...this.byReactor.keys()]) VV.has(FV) || (this.byReactor.delete(FV), GV = !0);
        GV && this.wX(this.snapshot.boomAt)
      }
      has(VV) {
        return this.byReactor.has(VV)
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      wX(VV) {
        let GV = null;
        for (const FV of this.byReactor.values())(!GV || FV.damage > GV.damage) && (GV = FV);
        this.snapshot = {
          alarm: GV,
          boomAt: VV
        };
        for (const FV of this.listeners) FV()
      }
    }
    const Qj = {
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

    function VR(VV) {
      return [VV[0], VV[1], VV[2]]
    }

    function GR(VV) {
      return `${VV[0]},${VV[1]},${VV[2]}`
    }
    class FR {
      constructor(VV) {
        if (this.plans = VV, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var VV;
            return {
              active: this.glows.flatMap((VV => {
                let {
                  record: GV
                } = VV;
                return GV ? [GV] : []
              })),
              log: [...null !== (VV = this.devLog) && void 0 !== VV ? VV : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var VV;
        return null !== (VV = this.devLog) && void 0 !== VV ? VV : []
      }
      check(VV, GV, FV) {
        const kV = new Set(GV.map((VV => GR(VV.box.ctrl))));
        for (const fV of function(VV, GV) {
            const FV = [],
              kV = new Map(VV);
            VV.clear();
            for (const iV of GV) {
              const GV = zL(iV.box.ctrl),
                lV = iV.formed ? iV.level : 0;
              VV.set(GV, lV), lV > 0 && 0 === kV.get(GV) && FV.push(iV)
            }
            return FV
          }(this.levels, this.plans.all())) kV.has(GR(fV.box.ctrl)) && this.show(VV, fV, "on", FV);
        const iV = this.plans.lastFormed();
        if (null === iV || iV.receivedAt <= this.flashedAt) return null;
        this.flashedAt = iV.receivedAt;
        const lV = function(VV, GV) {
          var FV;
          const kV = zL(VV);
          return null !== (FV = GV.find((VV => zL(VV.box.ctrl) === kV))) && void 0 !== FV ? FV : null
        }(iV.ctrl, GV);
        return lV && this.show(VV, lV, "formed", FV), lV
      }
      fade(VV, GV) {
        0 !== this.glows.length && (this.glows = this.glows.filter((FV => {
          let {
            mesh: kV,
            glow: iV,
            startMs: lV,
            record: fV
          } = FV;
          const KV = (GV - lV) / Qj[iV].ms;
          return KV >= 1 ? (VV.disposeGameMesh(kV), fV && (fV.endMs = GV), !1) : (VV.setGameMesh(kV, {
            visibility: "formed" === iV ? 1 - KV : Math.sin(Math.PI * KV)
          }), !0)
        })))
      }
      dispose(VV) {
        for (const {
            mesh: FV
          }
          of this.glows) VV.disposeGameMesh(FV);
        this.glows = [], this.levels.clear();
        const GV = "undefined" !== typeof window ? window : null;
        (null === GV || void 0 === GV ? void 0 : GV.baf2Glows) === this.devAccessor && delete GV.baf2Glows
      }
      show(VV, GV, FV, kV) {
        const {
          lo: iV,
          hi: lV
        } = Ry(GV.box);
        let fV = null;
        this.devLog && (fV = {
          glow: FV,
          ctrl: VR(GV.box.ctrl),
          lo: VR(iV),
          hi: VR(lV),
          startMs: kV,
          endMs: null
        }, this.devLog.push(fV), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(VV, FV, (0, Vj.r)(iV, lV, Qj[FV].thick)),
          glow: FV,
          startMs: kV,
          record: fV
        })
      }
      build(VV, GV, FV) {
        const kV = (0, Vj.m)(VV, FV, {
          rgb: Qj[GV].colour,
          alpha: 1
        });
        return VV.setGameMesh(kV, {
          visibility: 0
        }), kV
      }
    }
    const kR = 1 / .6,
      iR = {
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
        blendMode: YK.b.Standard,
        soft: !0
      },
      lR = {
        ...iR,
        size: [.25, .4],
        count: 2
      };

    function fR(VV) {
      return {
        colours: [VV, VV],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: YK.b.Add,
        soft: !1
      }
    }
    const KR = fR([150, 225, 255]),
      yR = fR([185, 145, 255]),
      IR = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function dR(VV) {
      const GV = qG[VV];
      return null === GV.fuelSlot || sG(GV) ? IR.includes(VV) ? yR : KR : iR
    }
    const XR = {
        kind: "smokePuff"
      },
      MR = [.2, .025, .2];

    function LR(VV, GV) {
      const [
        [FV, kV, iV],
        [lV, fV, KV]
      ] = VV.colours;
      return {
        texture: VV.soft ? XR : "square_particle",
        capacity: GV,
        minLifeTime: VV.life[0] / kR,
        maxLifeTime: VV.life[1] / kR,
        minEmitPower: VV.power[0] * kR,
        maxEmitPower: VV.power[1] * kR,
        minSize: VV.size[0],
        maxSize: VV.size[1],
        emitRate: 0,
        gravity: [0, VV.lift * kR * kR, 0],
        dir1: [-VV.spread, 1, -VV.spread],
        dir2: [VV.spread, 1, VV.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [FV, kV, iV, VV.alpha],
          maxColor: [lV, fV, KV, VV.alpha]
        }, {
          timeFraction: 1,
          minColor: [FV, kV, iV, 0],
          maxColor: [lV, fV, KV, 0]
        }],
        blendMode: VV.blendMode
      }
    }
    class jR {
      constructor(VV) {
        this.fixed = VV, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(VV, GV, FV) {
        var kV;
        if (FV === this.lastFrame) return !1;
        this.lastFrame = FV;
        const iV = this.at;
        iV[0] = GV[0] + .5, iV[1] = GV[1] + 1.025, iV[2] = GV[2] + .5;
        const lV = null !== (kV = this.fixed) && void 0 !== kV ? kV : KV() ? lR : iR;
        let fV = this.particles.get(lV);
        return fV || (fV = VV.createParticles(function(VV) {
          return LR(VV, Math.ceil(12 * VV.count * VV.life[1]) + VV.count)
        }(lV), {
          pos: iV,
          half: MR
        }), this.particles.set(lV, fV)), fV.moveTo(iV), fV.emit(lV.count), !0
      }
      dispose() {
        for (const VV of this.particles.values()) VV.stop();
        this.particles.clear()
      }
    }
    class RR {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(VV) {
        this.indexed = !0;
        for (const GV of gG) {
          const FV = dR(GV);
          for (let kV = 1; kV <= 4; kV++) {
            const iV = VV.blockNameToBlockId(`${GV}|meta|rot${kV}|Running`, !0);
            if (null === iV) continue;
            let lV = this.pufferIndexByStyle.get(FV);
            void 0 === lV && (lV = this.pufferList.push(new jR(FV === iR ? null : FV)) - 1, this.pufferIndexByStyle.set(FV, lV)), this.pufferIndexById[iV] = lV + 1
          }
        }
      }
      onAfterRender(VV, GV) {
        this.indexed || this.index(VV);
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
        this.lastMs = FV, this.frame++, VV.particlesEnabled() ? (this.scan(VV, GV), this.puff(VV, kV)) : this.sources = []
      }
      dispose() {
        for (const VV of this.pufferList) VV.dispose();
        this.sources = [], this.found = []
      }
      scan(VV, GV) {
        0 === this.scanRow && (this.origin = [Math.floor(GV[0]) - 12, Math.floor(GV[1]) - 6, Math.floor(GV[2]) - 12]);
        const FV = Math.min(this.scanRow + 16, 325),
          [kV, iV, lV] = this.origin,
          fV = this.hits;
        fV.length = 0;
        for (let KV = this.scanRow; KV < FV; KV++) {
          const GV = kV + KV % 25,
            FV = iV + Math.floor(KV / 25);
          VV.scanBlocks(GV, FV, lV, GV + 1, FV + 1, lV + 25, this.pufferIndexById, fV)
        }
        for (let KV = 0; KV < fV.length; KV += 4) {
          const VV = fV[KV + 3];
          this.found.push({
            pos: [fV[KV], fV[KV + 1], fV[KV + 2]],
            Af: VV,
            puffer: this.pufferList[this.pufferIndexById[VV] - 1]
          })
        }
        this.scanRow = FV, 325 === FV && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(VV, GV) {
        const FV = this.sources.length;
        if (0 !== FV) {
          this.budget = Math.min(this.budget + Math.min(FV / 1.2, 12) * GV, 2);
          for (let GV = 0; GV < FV && this.budget >= 1; GV++) {
            const GV = this.sources[this.cursor % FV];
            this.cursor = (this.cursor + 1) % FV, VV.getBlockId(GV.pos[0], GV.pos[1], GV.pos[2]) === GV.Af && (GV.puffer.puff(VV, GV.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const eR = {
        ...fR([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      gR = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function YR(VV) {
      return 0 === VV.spots.length ? 0 : Math.min(1 * VV.level, 4)
    }

    function wR(VV) {
      return 0 === VV.glass.length ? 0 : Math.min(.75 * VV.level, 3)
    }

    function oR(VV) {
      return `${VV.ctrl.join(",")}:${VV.rot}:${VV.cu},${VV.cv}:${VV.w},${VV.h},${VV.d}`
    }

    function OR(VV, GV) {
      const FV = GV.w - 2,
        kV = GV.h - 2,
        iV = GV.d - 2,
        lV = [];
      for (let fV = 0; fV < FV * kV * iV; fV++) {
        const KV = fV % FV,
          yV = Math.floor(fV / FV) % iV,
          IV = Math.floor(fV / (FV * iV));
        if (KV > 0 && KV < FV - 1 && yV > 0 && yV < iV - 1 && IV > 0 && IV < kV - 1) continue;
        const dV = vF(GV, nF(GV, fV)),
          XV = gj(VV, dV);
        if (null !== XV && "Fuel Rod" === oF(XV))
          for (const GV of gR) {
            const FV = [dV[0] + GV[0], dV[1] + GV[1], dV[2] + GV[2]];
            qR(VV, FV) && lV.push(AR(FV, GV))
          }
      }
      return lV
    }

    function tR(VV, GV) {
      const {
        lo: FV,
        hi: kV
      } = Ry(GV), iV = [];
      for (let lV = FV[0]; lV < kV[0]; lV++)
        for (let GV = FV[1]; GV < kV[1]; GV++) {
          const fV = lV === FV[0] || lV === kV[0] - 1 || GV === FV[1] || GV === kV[1] - 1 ? 1 : Math.max(1, kV[2] - 1 - FV[2]);
          for (let KV = FV[2]; KV < kV[2]; KV += fV) {
            const fV = [lV, GV, KV];
            if (!qR(VV, fV)) continue;
            const yV = lV === FV[0] ? gR[1] : lV === kV[0] - 1 ? gR[0] : KV === FV[2] ? gR[5] : KV === kV[2] - 1 ? gR[4] : GV === FV[1] ? gR[3] : gR[2];
            iV.push(AR(fV, yV))
          }
        }
      return iV
    }

    function qR(VV, GV) {
      const FV = gj(VV, GV);
      return null !== FV && "Reactor Glass" === oF(FV)
    }

    function AR(VV, GV) {
      return [
        [VV[0] + .5 + .55 * GV[0], VV[1] + .5 + .55 * GV[1], VV[2] + .5 + .55 * GV[2]],
        [0 === GV[0] ? .4 : .02, 0 === GV[1] ? .4 : .02, 0 === GV[2] ? .4 : .02]
      ]
    }
    class TR {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(VV, GV, FV, kV) {
        const iV = [],
          lV = new Set;
        for (const IV of GV) {
          var fV, KV, yV;
          const {
            box: GV
          } = IV;
          if ("reactor" !== IV.kind || IV.level <= 0 || (GV.ctrl[0] - FV[0]) ** 2 + (GV.ctrl[1] - FV[1]) ** 2 + (GV.ctrl[2] - FV[2]) ** 2 > 576) continue;
          const dV = oR(GV);
          lV.add(dV);
          let XV = this.spots.get(dV);
          if ((!XV || kV - XV.at > 3e3) && (XV = {
              at: kV,
              spots: OR(VV, GV),
              glass: tR(VV, GV)
            }, this.spots.set(dV, XV)), 0 === XV.spots.length && 0 === XV.glass.length) continue;
          const MV = this.sparking.find((VV => VV.key === dV));
          iV.push({
            key: dV,
            level: IV.level,
            spots: XV.spots,
            glass: XV.glass,
            budget: null !== (fV = null === MV || void 0 === MV ? void 0 : MV.budget) && void 0 !== fV ? fV : 0,
            cursor: null !== (KV = null === MV || void 0 === MV ? void 0 : MV.cursor) && void 0 !== KV ? KV : 0,
            glassBudget: null !== (yV = null === MV || void 0 === MV ? void 0 : MV.glassBudget) && void 0 !== yV ? yV : 0
          })
        }
        for (const IV of this.spots.keys()) lV.has(IV) || this.spots.delete(IV);
        this.sparking = iV
      }
      emit(VV, GV, FV) {
        var kV;
        if (0 === this.sparking.length || !VV.particlesEnabled() || FV === this.lastFrame) return;
        this.lastFrame = FV;
        let iV = 0,
          lV = 0;
        for (const jV of this.sparking) iV += YR(jV), lV += wR(jV);
        const fV = iV > 8 ? 8 / iV : 1,
          KV = lV > 6 ? 6 / lV : 1;
        let yV, IV = null,
          dV = null;
        for (const jV of this.sparking) jV.budget = Math.min(jV.budget + YR(jV) * fV * GV, 2), jV.budget >= 1 && (!IV || jV.budget > IV.budget) && (IV = jV), jV.glassBudget = Math.min(jV.glassBudget + wR(jV) * KV * GV, 2), jV.glassBudget >= 1 && (!dV || jV.glassBudget > dV.glassBudget) && (dV = jV);
        if (IV) IV.budget--, yV = IV.spots[IV.cursor++ % IV.spots.length];
        else {
          if (!dV) return;
          dV.glassBudget--, yV = dV.glass[Math.floor(Math.random() * dV.glass.length)]
        }
        const [XV, MV] = yV, LV = null !== (kV = this.emitter) && void 0 !== kV ? kV : this.create(VV, XV, MV);
        LV.moveTo(XV, MV), LV.emit(eR.count)
      }
      dispose() {
        var VV;
        null === (VV = this.emitter) || void 0 === VV || VV.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(VV, GV, FV) {
        const kV = Math.ceil(14 * eR.count * eR.life[1]) + eR.count;
        return this.emitter = VV.createParticles(LR(eR, kV), {
          pos: GV,
          half: FV
        }), this.emitter
      }
    }
    const cR = [2, 3.2],
      pR = 1 / 3,
      aR = 1 / .6,
      BR = {
        texture: XR,
        capacity: Math.ceil(18 * cR[1]) + 4,
        minLifeTime: cR[0] / aR,
        maxLifeTime: cR[1] / aR,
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
        blendMode: YK.b.Standard
      };
    class mR {
      constructor(VV) {
        this.plans = VV, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new TR, this.frame = 0, this.outline = new FR(VV)
      }
      onAfterRender(VV, GV, FV) {
        const kV = performance.now(),
          iV = 0 === this.lastMs ? 0 : Math.min(kV - this.lastMs, 250) / 1e3;
        if (this.lastMs = kV, this.outline.fade(VV, kV), this.puff(VV, iV, FV), this.sparks.emit(VV, iV, this.frame++), kV - this.lastCheckMs < 150) return;
        this.lastCheckMs = kV;
        const lV = this.plans.all().filter((VV => VV.formed && DR(VV.box.ctrl, FV) <= 4096));
        this.plumes = lV.filter((VV => "reactor" === VV.kind && VV.level > 0)).map((VV => ({
          box: VV.box,
          level: VV.level
        }))), this.updateHums(VV, GV, lV, FV), this.sparks.update(VV, lV, FV, kV), this.chimeFormed(VV, GV, lV, kV)
      }
      dispose(VV) {
        var GV;
        this.outline.dispose(VV), null === (GV = this.steam) || void 0 === GV || GV.dispose(), this.steam = null, this.sparks.dispose();
        for (const FV of this.hums.values()) FV.stop();
        this.hums.clear()
      }
      chimeFormed(VV, GV, FV, kV) {
        const iV = this.outline.check(VV, FV, kV);
        iV && VV.playSound(GV, "exp_levelup", .6, 1, {
          MG: [iV.box.ctrl[0] + .5, iV.box.ctrl[1], iV.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(VV, GV, FV) {
        const kV = this.plumes;
        if (0 === kV.length || !VV.particlesEnabled()) return void(this.plumeBudget = 0);
        const iV = kV.reduce(((VV, GV) => VV + 3 * GV.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + iV * GV, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let lV = this.plumeCursor % (iV / 3);
        this.plumeCursor++;
        let fV = kV[0];
        for (const XV of kV) {
          if (lV < XV.level) {
            fV = XV;
            break
          }
          lV -= XV.level
        }
        const {
          lo: KV,
          hi: yV
        } = Ry(fV.box);
        if (function(VV, GV, FV) {
            const kV = Math.max(VV[0] - FV[0], 0, FV[0] - GV[0]),
              iV = Math.max(VV[2] - FV[2], 0, FV[2] - GV[2]);
            return Math.hypot(kV, FV[1] - GV[1], iV)
          }(KV, yV, FV) < 6 && Math.random() > pR) return;
        const IV = [(KV[0] + yV[0]) / 2, yV[1] + .05, (KV[2] + yV[2]) / 2],
          dV = [(yV[0] - KV[0]) / 2 - .5, .05, (yV[2] - KV[2]) / 2 - .5];
        this.steam ??= VV.createParticles(BR, {
          pos: IV,
          half: dV
        }), this.steam.moveTo(IV, dV), this.steam.emit(1)
      }
      updateHums(VV, GV, FV, kV) {
        const iV = new Map;
        for (const fV of FV) "reactor" === fV.kind && fV.level > 0 && DR(fV.box.ctrl, kV) <= 576 && iV.set(`${lV=fV.box.ctrl,`${lV[0]},${lV[1]},${lV[2]}`}:${fV.level}`, fV);
        var lV;
        for (const [fV, KV] of this.hums) iV.has(fV) || (KV.stop(), this.hums.delete(fV));
        for (const [fV, KV] of iV) {
          if (this.hums.has(fV)) continue;
          const {
            lo: FV,
            hi: kV
          } = Ry(KV.box), iV = [(FV[0] + kV[0]) / 2, FV[1], (FV[2] + kV[2]) / 2], lV = VV.playSound(GV, "rocketEngineLoop", .08 + .06 * KV.level, .55, {
            MG: iV,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          lV && this.hums.set(fV, lV)
        }
      }
    }

    function DR(VV, GV) {
      return (VV[0] - GV[0]) ** 2 + (VV[1] - GV[1]) ** 2 + (VV[2] - GV[2]) ** 2
    }
    class CR {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      YM(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const kV = [VV.baf2BombAt[0], VV.baf2BombAt[1], VV.baf2BombAt[2]],
          iV = VV.baf2BombR;
        if (VV.baf2BombBoom) {
          const VV = Math.hypot(GV[0] - kV[0], GV[1] - kV[1], GV[2] - kV[2]);
          this.wX({
            fuse: null,
            blast: {
              at: kV,
              r: iV,
              receivedAt: FV,
              distance: VV,
              flash: VV <= 3 * iV
            }
          })
        } else this.wX({
          ...this.snapshot,
          fuse: VV.baf2BombMs > 0 ? {
            at: kV,
            r: iV,
            endsAt: FV + VV.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      wX(VV) {
        this.snapshot = VV;
        for (const GV of this.listeners) GV()
      }
    }
    const UR = (0, kV.memo)((function(VV) {
      var GV;
      let {
        store: FV
      } = VV;
      const {
        t: iV
      } = (0, ji.D)(), [lV, fV] = (0, kV.useState)((() => FV.get())), [KV, yV] = (0, kV.useState)((() => performance.now()));
      (0, kV.useEffect)((() => (fV(FV.get()), FV.subscribe((() => {
        fV(FV.get()), yV(performance.now())
      })))), [FV]);
      const {
        fuse: IV,
        blast: dV
      } = lV;
      (0, kV.useEffect)((() => {
        if (!IV) return;
        const VV = setInterval((() => {
          yV(performance.now())
        }), 250);
        return () => {
          clearInterval(VV)
        }
      }), [IV]);
      const [XV, MV] = (0, kV.useState)(!1);
      (0, kV.useEffect)((() => {
        if (null === dV || void 0 === dV || !dV.flash) return;
        MV(!0);
        const VV = setTimeout((() => {
          MV(!1)
        }), 2500);
        return () => {
          clearTimeout(VV)
        }
      }), [dV]);
      const LV = IV ? function(VV, GV) {
        return VV.endsAt <= GV ? 0 : Math.ceil((VV.endsAt - GV) / 1e3)
      }(IV, KV) : 0;
      return (0, Ml.jsxs)(Ml.Fragment, {
        children: [LV > 0 && (0, Ml.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: iV("buildAFactory2Game:bombCountdown", {
            amount: String(LV),
            radius: String(null !== (GV = null === IV || void 0 === IV ? void 0 : IV.r) && void 0 !== GV ? GV : 0)
          })
        }), XV && (0, Ml.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function JR(VV) {
      const GV = Math.min(4, Math.max(1, VV / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * VV / 4)),
        capSpread: Math.min(5 * VV / 8, 24 * GV),
        capThick: 6 * GV,
        stemHalfWidth: 3 * GV,
        puffScale: GV
      }
    }
    class ER {
      constructor() {
        this.held = !1
      }
      hold(VV) {
        VV.getCameraFar() < 1e3 && (VV.setCameraFar(1e3), this.held = !0)
      }
      release(VV) {
        this.held && (this.held = !1, VV.setCameraFar(null))
      }
    }
    const uR = 1 / .6,
      rR = [.2, .1, .2],
      ZR = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      WR = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: YK.b.Standard,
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
      vR = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: YK.b.Standard,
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
      SR = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: YK.b.Standard,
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
      PR = {
        texture: XR,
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
        blendMode: YK.b.Add
      };
    class HR {
      constructor(VV) {
        this.store = VV, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new ER, this.timers = []
      }
      onAfterRender(VV, GV) {
        const FV = performance.now(),
          kV = 0 === this.lastMs ? 0 : Math.min(FV - this.lastMs, 250) / 1e3;
        this.lastMs = FV;
        const {
          fuse: iV,
          blast: lV
        } = this.store.get();
        null !== lV && lV !== this.shownBlast && (this.shownBlast = lV, this.startBlast(VV, GV, lV, FV));
        const fV = VV.particlesEnabled();
        null !== iV && iV.endsAt > FV && fV ? this.emitBeacon(VV, iV, kV, FV) : this.beaconBudget = 0, null !== this.cloud && (FV - this.cloud.startMs > 33e3 ? this.disposeCloud(VV) : (this.far.hold(VV), fV && this.emitCloud(VV, kV, FV)))
      }
      dispose(VV) {
        var GV;
        null === (GV = this.beacon) || void 0 === GV || GV.dispose(), this.beacon = null, this.disposeCloud(VV);
        for (const FV of this.timers) clearTimeout(FV);
        this.timers.length = 0
      }
      emitBeacon(VV, GV, FV, kV) {
        const iV = GV.endsAt - kV < 5e3 ? 350 : 1e3,
          lV = .5 + .5 * Math.sin(2 * Math.PI * kV / iV);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * lV * FV, 4), this.beaconBudget < 1) return;
        const fV = Math.floor(this.beaconBudget);
        this.beaconBudget -= fV;
        const [KV, yV, IV] = GV.at, dV = [KV + .5, yV + 1.1, IV + .5];
        this.beacon ??= VV.createParticles(PR, {
          pos: dV,
          half: rR
        }), this.beacon.moveTo(dV), this.beacon.emit(fV)
      }
      startBlast(VV, GV, FV, kV) {
        var iV;
        null === (iV = this.beacon) || void 0 === iV || iV.dispose(), this.beacon = null, this.disposeCloud(VV);
        const lV = (0, eK.isMobile)() ? .5 : 1;
        this.streams = [WR, vR, SR].map((VV => {
          const GV = Math.round(VV.count * lV);
          return {
            spec: VV,
            particles: null,
            rate: GV / ((VV.toMs - VV.fromMs) / 1e3),
            budget: 0,
            left: GV
          }
        })), this.cloud = {
          blast: FV,
          startMs: kV
        };
        const fV = Math.max(.25, 1 - FV.distance / (6 * FV.r)),
          KV = FV.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [FV, kV, iV] of ZR) xR(VV, GV, FV, fV * kV, iV)
        }), KV))
      }
      emitCloud(VV, GV, FV) {
        const {
          blast: kV,
          startMs: iV
        } = this.cloud, lV = FV - iV, [fV, KV, yV] = kV.at, IV = JR(kV.r);
        for (const dV of this.streams) {
          const {
            spec: FV
          } = dV;
          if (dV.left <= 0 || lV < FV.fromMs) continue;
          dV.budget += dV.rate * GV;
          const iV = Math.min(Math.floor(dV.budget), dV.left);
          if (iV < 1) continue;
          dV.budget -= iV, dV.left -= iV;
          const XV = dV.particles ??= this.createStream(VV, FV, kV);
          if (FV === WR) {
            const VV = IV.stemHalfWidth;
            XV.moveTo([fV, KV + 1, yV], [VV, 1, VV])
          } else if (FV === vR) {
            const VV = IV.capSpread * Math.min(1, (lV - FV.fromMs) / 3e3),
              GV = Math.sqrt(Math.random()),
              kV = 2 * Math.random() * Math.PI,
              iV = Math.cos(kV) * GV,
              dV = Math.sin(kV) * GV,
              MV = fV + iV * VV,
              LV = yV + dV * VV,
              jV = IV.capThick,
              RV = KV + IV.capHeight + jV * (1 - GV * GV) * 2;
            XV.setDirections([.7 * iV, .05, .7 * dV], [iV, .2, dV]), XV.moveTo([MV, RV, LV], [jV, jV, jV])
          } else {
            this.ringAngle += 2.39996;
            const VV = Math.cos(this.ringAngle),
              GV = Math.sin(this.ringAngle);
            XV.setDirections([VV, .05, GV], [VV, .1, GV]), XV.moveTo([fV + 2 * VV, KV + .5, yV + 2 * GV], [0, .5, 0])
          }
          XV.emit(iV)
        }
      }
      createStream(VV, GV, FV) {
        const {
          r: kV
        } = FV, iV = Math.max(GV.life[0], kV / 25), lV = GV === SR ? [.9 * iV, iV] : GV.life, fV = JR(kV), KV = GV === SR ? 1 : fV.puffScale, yV = {
          texture: XR,
          capacity: GV.count + 4,
          minLifeTime: lV[0] / uR,
          maxLifeTime: lV[1] / uR,
          minSize: GV.size[0] * KV,
          maxSize: GV.size[1] * KV,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, GV.gravity * uR * uR, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: GV.from[0],
            maxColor: GV.from[1]
          }, {
            timeFraction: .6,
            minColor: nR(GV.from[0], GV.to[0]),
            maxColor: nR(GV.from[1], GV.to[1])
          }, {
            timeFraction: 1,
            minColor: GV.to[0],
            maxColor: GV.to[1]
          }],
          blendMode: GV.blend
        };
        if (GV === WR) {
          const VV = fV.capHeight / ((lV[0] + lV[1]) / 2);
          yV.minEmitPower = .9 * VV * uR, yV.maxEmitPower = 1.05 * VV * uR, yV.dir1 = [-.1, 1, -.1], yV.dir2 = [.1, 1, .1]
        } else GV === vR ? (yV.minEmitPower = 1.2, yV.maxEmitPower = 2, yV.dir1 = [-1, .05, -1], yV.dir2 = [1, .2, 1]) : (yV.minEmitPower = 39.583333333333336, yV.maxEmitPower = 41.66666666666667, yV.dir1 = [1, 0, 0], yV.dir2 = [1, 0, 0]);
        return VV.createParticles(yV, {
          pos: FV.at
        })
      }
      disposeCloud(VV) {
        for (const FV of this.streams) {
          var GV;
          null === (GV = FV.particles) || void 0 === GV || GV.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(VV)
      }
    }

    function nR(VV, GV) {
      return [(VV[0] + GV[0]) / 2, (VV[1] + GV[1]) / 2, (VV[2] + GV[2]) / 2, .75 * VV[3]]
    }

    function xR(VV, GV, FV, kV, iV) {
      try {
        VV.playSound(GV, FV, kV, iV)
      } catch (lV) {
        console.error(lV)
      }
    }
    const sR = {
        capacity: 720,
        perS: 100
      },
      NR = {
        capacity: 320,
        perS: 44
      };
    class zR {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(VV, GV) {
        this.zone = {
          centre: [...VV.centre],
          r: VV.r,
          band: VV.band ? [VV.band[0], VV.band[1]] : void 0
        }, this.endsAt = GV
      }
      stop() {
        this.zone = null
      }
      YM(VV, GV) {
        const {
          baf2FalloutMs: FV,
          baf2FalloutAt: kV,
          baf2FalloutR: iV,
          baf2FalloutY: lV
        } = VV;
        FV > 0 && kV && void 0 !== iV ? this.start({
          centre: kV,
          r: iV,
          band: lV
        }, GV + FV) : this.stop()
      }
      perS(VV, GV, FV) {
        const kV = this.zone;
        if (!kV) return 0;
        const iV = this.endsAt - VV;
        return iV <= 0 ? (this.zone = null, 0) : kV.band && (GV[1] < kV.band[0] || GV[1] > kV.band[1]) || Math.hypot(GV[0] - kV.centre[0], GV[2] - kV.centre[2]) > kV.r ? 0 : FV.perS * Math.min(1, iV / 5e3)
      }
    }
    const bR = [5, 7],
      hR = [24, 8, 24],
      QR = .5,
      Ve = 1 / .6,
      Ge = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Fe {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, eK.isMobile)();
        this.state = new zR, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(VV) {
          return VV ? NR : sR
        }(VV)
      }
      startFallout(VV, GV) {
        this.state.start(VV, GV)
      }
      stopFallout() {
        this.state.stop()
      }
      YM(VV) {
        this.state.YM(VV, performance.now())
      }
      onAfterRender(VV, GV) {
        var FV;
        const kV = performance.now(),
          iV = 0 === this.lastMs ? 0 : Math.min(kV - this.lastMs, 250) / 1e3;
        this.lastMs = kV;
        const lV = this.state.perS(kV, GV, this.tier);
        if (lV <= 0 || !VV.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + lV * iV, lV / 4);
        const fV = Math.floor(this.budget);
        if (fV < 1) return;
        this.budget -= fV;
        const KV = this.at;
        KV[0] = GV[0], KV[1] = GV[1] + 12, KV[2] = GV[2];
        const yV = null !== (FV = this.systems) && void 0 !== FV ? FV : this.create(VV, KV),
          IV = this.amounts;
        IV[0] = 0, IV[1] = 0;
        for (let dV = 0; dV < fV; dV++) IV[Math.random() < .3 ? 1 : 0]++;
        for (let dV = 0; dV < yV.length; dV++) IV[dV] > 0 && (yV[dV].moveTo(KV, hR), yV[dV].emit(IV[dV]))
      }
      dispose() {
        for (const GV of null !== (VV = this.systems) && void 0 !== VV ? VV : []) {
          var VV;
          GV.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(VV, GV) {
        return this.systems = Ge.map((FV => {
          let {
            rgba: [kV, iV, lV, fV],
            share: KV
          } = FV;
          const yV = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * KV),
            minLifeTime: bR[0] / Ve,
            maxLifeTime: bR[1] / Ve,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [QR, -1, QR],
            colorGradients: [{
              timeFraction: 0,
              minColor: [kV, iV, lV, 0]
            }, {
              timeFraction: .15,
              minColor: [kV, iV, lV, fV]
            }, {
              timeFraction: .8,
              minColor: [kV, iV, lV, fV]
            }, {
              timeFraction: 1,
              minColor: [kV, iV, lV, 0]
            }],
            blendMode: YK.b.Standard
          };
          return VV.createParticles(yV, {
            pos: GV,
            half: hR
          })
        })), this.systems
      }
    }
    const ke = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function ie(VV) {
      const GV = /\|rot(\d)/.exec(VV);
      return ke[GV ? Number(GV[1]) : 1]
    }
    var le = FV(463),
      fe = FV(65393);
    const Ke = new Set(le.m);

    function ye(VV) {
      if (-2 !== VV.count) return null;
      const GV = bV(VV.item);
      return null !== GV && Ke.has(GV) ? GV : null
    }

    function Ie(VV) {
      const {
        width: GV,
        height: FV
      } = (0, fe.b)(VV).hitBoxDimensions;
      return .55 / Math.max(GV, FV)
    }

    function de(VV, GV, FV) {
      if (!FV) return !1;
      const kV = VV[0] + .5 - GV[0],
        iV = VV[1] + .5 - GV[1],
        lV = VV[2] + .5 - GV[2];
      return kV * kV + iV * iV + lV * lV <= 576
    }

    function Xe(VV, GV) {
      return Math.atan2(VV[0], VV[2]) + Math.PI + GV
    }

    function Me(VV, GV) {
      const FV = 2 * Math.PI;
      return (VV + FV * GV / 1e4) % FV
    }
    class Le {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = VV, this.now = GV, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = VV.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(VV, GV) {
        if (0 === this.farms.size) return;
        const FV = this.now(),
          kV = Number.isNaN(this.frameMs) ? 0 : Math.min(FV - this.frameMs, 100);
        this.frameMs = FV, FV - this.checkedMs >= 1e3 && (this.checkedMs = FV, this.check(VV, GV));
        for (const iV of this.farms.values()) iV.shown && iV.running && null !== iV.model && kV > 0 && (iV.spin = Me(iV.spin, kV), iV.model.setPose(iV.feet, Xe(iV.front, iV.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const VV of this.farms.values()) this.drop(VV);
        this.farms.clear()
      }
      sync() {
        const VV = new Set;
        for (const GV of this.labels.list()) {
          const FV = ye(GV);
          if (null === FV) continue;
          VV.add(GV.key);
          const kV = this.farms.get(GV.key);
          if ((null === kV || void 0 === kV ? void 0 : kV.mob) === FV) continue;
          kV && this.drop(kV);
          const [iV, lV, fV] = GV.pos;
          this.farms.set(GV.key, {
            pos: GV.pos,
            feet: [iV + .5, lV + 1, fV + .5],
            mob: FV,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [GV, FV] of this.farms) VV.has(GV) || (this.drop(FV), this.farms.delete(GV));
        this.checkedMs = -1 / 0
      }
      check(VV, GV) {
        for (const FV of this.farms.values()) {
          const [kV, iV, lV] = FV.pos, fV = gj(VV, FV.pos);
          null !== fV && oF(fV) === PV && de(FV.pos, GV, "Air" === gj(VV, [kV, iV + 1, lV])) ? (FV.running = fV.endsWith("|Running"), FV.front = ie(fV), null === FV.model && (FV.model = VV.createMobModel(FV.mob, Ie(FV.mob)), null === FV.model) || (FV.model.setPose(FV.feet, Xe(FV.front, FV.spin)), FV.shown || (FV.model.setVisible(!0), FV.shown = !0))) : (FV.shown && null !== FV.model && FV.model.setVisible(!1), FV.shown = !1)
        }
      }
      drop(VV) {
        var GV;
        null === (GV = VV.model) || void 0 === GV || GV.dispose(), VV.model = null, VV.shown = !1
      }
    }
    class je {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(VV) {
        var GV;
        this.island = VV.baf2ColIsland, this.islandSite = (GV = VV.baf2ColSite) && 8 === GV.length ? {
          spawnXZ: [GV[0], GV[1]],
          coreXZ: [GV[2], GV[3]],
          minXZ: [GV[4], GV[5]],
          maxXZ: [GV[6], GV[7]]
        } : null, this.views = VV.baf2ColList.map((VV => ({
          entry: dG(VV)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(VV) {
        this.status = VV, this.emit()
      }
      onOpen(VV) {
        this.openHeld = VV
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
        return this.views.map((VV => VV.entry))
      }
      entryAtRoot(VV) {
        var GV;
        return null === (GV = this.views.find((GV => {
          let {
            entry: FV
          } = GV;
          return FV.focus[0] === VV[0] && FV.focus[1] === VV[1] + 1 && FV.focus[2] === VV[2]
        }))) || void 0 === GV ? void 0 : GV.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(VV, GV) {
        return oy(this.entries(), VV, GV)
      }
      lookSource() {
        return {
          handles: VV => Fk(VV) >= 0 || kk(VV),
          line: (VV, GV) => this.lookLine(VV, GV),
          version: () => this.beamsVersion
        }
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const VV of this.listeners) VV()
      }
    }
    const Re = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((VV => VV / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((VV => [VV, VV + 1, VV + 2, VV, VV + 2, VV + 3]))
    };

    function ee(VV, GV, FV, kV, iV, lV, fV) {
      let KV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const yV = Math.cos(KV),
        IV = Math.sin(KV),
        dV = VV.positions.length / 3,
        {
          positions: XV,
          indices: MV
        } = Re;
      for (let LV = 0; LV < XV.length; LV += 3) {
        const KV = XV[LV] * iV,
          dV = XV[LV + 2] * fV;
        VV.positions.push(GV + KV * yV + dV * IV, FV + XV[LV + 1] * lV, kV - KV * IV + dV * yV)
      }
      for (const LV of MV) VV.indices.push(dV + LV)
    }

    function ge(VV) {
      let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return GV < 1 ? {
        rgb: VV,
        alpha: GV
      } : {
        rgb: VV,
        alpha: 1,
        opaque: !0
      }
    }
    class Ye {
      constructor(VV, GV) {
        this.style = VV, this.perSource = GV, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(VV) {
        this.sources = VV, 0 === VV.length && (this.budget = 0)
      }
      PX(VV, GV, FV) {
        const kV = this.sources.length;
        if (0 !== kV) {
          var iV, lV;
          this.budget = Math.min(this.budget + (iV = kV, lV = this.perSource, Math.min(iV * lV, Jy) * GV), 2);
          for (let GV = 0; GV < kV && this.budget >= 1; GV++) {
            const GV = this.sources[this.cursor % kV];
            this.cursor = (this.cursor + 1) % kV;
            if (!(Math.max(Math.abs(GV.x - FV[0]), Math.abs(GV.y - FV[1]), Math.abs(GV.z - FV[2])) > 32)) return this.puff(VV, GV), void this.budget--
          }
        }
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.dispose(), this.particles = null, this.sources = []
      }
      puff(VV, GV) {
        let {
          x: FV,
          y: kV,
          z: iV,
          h: lV,
          faces: fV
        } = GV;
        const KV = function(VV, GV, FV, kV, iV) {
            const [lV, fV, KV] = iV[Math.floor(Math.random() * iV.length)], yV = .04, IV = (VV, GV, FV) => VV > 0 ? GV + FV + yV : VV < 0 ? GV - yV : GV + .1, dV = (VV, GV, FV) => VV > 0 ? GV + FV + yV : VV < 0 ? GV - yV : GV + FV - .1, XV = [IV(lV, VV, 1), IV(fV, GV, kV), IV(KV, FV, 1)], MV = [dV(lV, VV, 1), dV(fV, GV, kV), dV(KV, FV, 1)];
            return {
              pos: [(XV[0] + MV[0]) / 2, (XV[1] + MV[1]) / 2, (XV[2] + MV[2]) / 2],
              half: [(MV[0] - XV[0]) / 2, (MV[1] - XV[1]) / 2, (MV[2] - XV[2]) / 2],
              out: [lV, fV, KV]
            }
          }(FV, kV, iV, lV, fV),
          {
            style: yV
          } = this,
          IV = this.particles ??= VV.createParticles(LR(yV, Math.ceil(yV.count * Jy * yV.life[1]) + 4), KV);
        IV.moveTo(KV.pos, KV.half);
        const [dV, XV, MV] = KV.out, LV = yV.spread;
        IV.setDirections([dV - LV, .6 + XV, MV - LV], [dV + LV, 1 + XV, MV + LV]), IV.emit(yV.count)
      }
    }
    const we = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class oe {
      constructor() {
        this.green = new Ye(uy.green, Cy), this.pink = new Ye(uy.pink, Uy), this.colliders = [], this.lastMs = 0
      }
      setSources(VV) {
        this.colliders = VV;
        const GV = [],
          FV = [];
        for (const kV of VV) {
          const [VV, iV, lV] = kV.focus;
          GV.push({
            x: VV,
            y: iV - 1,
            z: lV,
            h: 2,
            faces: we
          });
          for (let GV = 0; GV < 4; GV++) {
            if (!kV.live[GV]) continue;
            const [VV, iV, lV] = fk(kV.focus, GV, zF.LASER_D), [fV, , KV] = lk[GV], yV = we.filter((VV => VV[0] !== fV || VV[2] !== KV || 0 !== VV[1]));
            FV.push({
              x: VV,
              y: iV,
              z: lV,
              h: 1,
              faces: yV
            })
          }
        }
        this.green.setSources(GV), this.pink.setSources(FV)
      }
      onAfterRender(VV) {
        const GV = performance.now(),
          FV = 0 === this.lastMs ? 0 : Math.min(GV - this.lastMs, 250) / 1e3;
        if (this.lastMs = GV, 0 === this.colliders.length || !VV.particlesEnabled()) return;
        const kV = VV.getCameraPosition();
        this.green.PX(VV, FV, kV), this.pink.PX(VV, FV, kV)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Oe = 1.04,
      te = ge([1, 120 / 255, 220 / 255]),
      qe = ge([1, .25, .25], .35);
    class Ae {
      constructor(VV) {
        this.store = VV, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new oe
      }
      onAfterRender(VV) {
        this.store.version() !== this.builtVersion && this.rebuild(VV);
        const GV = performance.now();
        for (const FV of this.beams) {
          const kV = 1 + .35 * Math.sin(GV / 700 * Math.PI * 2 + FV.phase);
          VV.setGameMesh(FV.mesh, {
            scale: [FV.alongX ? 1 : kV, kV, FV.alongX ? kV : 1]
          })
        }
        this.glow.onAfterRender(VV)
      }
      dispose(VV) {
        this.clear(VV), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(VV) {
        this.clear(VV), this.builtVersion = this.store.version();
        const GV = [];
        for (const {
            entry: FV
          }
          of this.store.colliders()) FV.on && FV.live.some(Boolean) && (this.addBeams(VV, FV), GV.push(FV)), FV.blockers.length > 0 && this.addMarkers(VV, FV);
        this.glow.setSources(GV)
      }
      addBeams(VV, GV) {
        const [FV, kV, iV] = GV.focus, lV = Dy - .25, fV = (.25 + Dy) / 2;
        for (let KV = 0; KV < 4; KV++) {
          if (!GV.live[KV]) continue;
          const [yV, , IV] = lk[KV], dV = 0 !== yV, XV = {
            positions: [],
            indices: []
          };
          ee(XV, 0, 0, 0, dV ? lV : .2, .2, dV ? .2 : lV);
          const MV = [FV + .5 + yV * fV, kV + .5, iV + .5 + IV * fV],
            LV = VV.createGameMesh(XV, te, MV);
          this.meshes.push(LV), this.beams.push({
            mesh: LV,
            alongX: dV,
            phase: KV * Math.PI / 2
          })
        }
      }
      addMarkers(VV, GV) {
        const FV = GV.blockers[0],
          kV = {
            positions: [],
            indices: []
          };
        for (const [iV, lV, fV] of GV.blockers) ee(kV, iV - FV[0] + .5, lV - FV[1] + .5, fV - FV[2] + .5, Oe, Oe, Oe);
        this.meshes.push(VV.createGameMesh(kV, qe, FV))
      }
      clear(VV) {
        for (const GV of this.meshes) VV.disposeGameMesh(GV);
        this.meshes = [], this.beams = []
      }
    }
    const Te = [.56, .83, 1],
      ce = [1, .73, .08],
      pe = [1, .25, .25],
      ae = [.85, .85, .85],
      Be = [.3, .45, .6];

    function me(VV, GV, FV, kV) {
      let iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        lV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const fV = iV / 2,
        KV = iV + lV;
      for (const yV of [-fV, fV])
        for (const iV of [-fV, fV]) ee(VV, GV, FV + yV, kV + iV, KV, lV, lV), ee(VV, GV + yV, FV, kV + iV, lV, KV, lV), ee(VV, GV + yV, FV + iV, kV, lV, lV, KV)
    }

    function De(VV) {
      return GV => VV.isBlockInLoadedChunk(GV[0], GV[1], GV[2]) && 0 === VV.getBlockId(GV[0], GV[1], GV[2])
    }

    function Ce(VV) {
      return VV.map((VV => {
        let {
          free: GV,
          blocked: FV,
          gaps: kV,
          supports: iV
        } = VV;
        return `${GV.join(";")}|${FV.join(";")}|${kV.join(";")}|${iV.join(";")}`
      })).join("/")
    }

    function Ue(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        iV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const lV = GV[0],
        fV = {
          positions: [],
          indices: []
        };
      for (const [KV, yV, IV] of GV) me(fV, KV - lV[0] + .5, yV - lV[1] + .5, IV - lV[2] + .5, kV, iV);
      return VV.createGameMesh(fV, FV, lV)
    }
    class Je {
      constructor(VV) {
        this.store = VV, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(VV, GV, FV) {
        var kV;
        const iV = null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name;
        if (iV !== hF && iV !== bF) return void("" !== this.shownKey && this.show(VV, "", []));
        const lV = performance.now();
        if (lV - this.lastCheckMs >= 200 && (this.lastCheckMs = lV, iV === hF ? this.check(VV, FV) : this.preview(VV, FV)), this.pulses.length > 0) {
          const GV = 1 + .12 * Math.sin(lV / 1e3 * 1.25 * Math.PI * 2),
            FV = [GV, GV, GV];
          for (const kV of this.pulses) VV.setGameMesh(kV, {
            scale: FV
          })
        }
      }
      dispose(VV) {
        this.clear(VV), this.shownKey = ""
      }
      check(VV, GV) {
        const FV = De(VV),
          kV = [];
        for (const {
            entry: lV
          }
          of this.store.colliders()) {
          lV.focus.every(((VV, FV) => Math.abs(VV + .5 - GV[FV]) <= zF.GHOST_REACH)) && kV.push(my(lV, FV))
        }
        const iV = Ce(kV);
        iV !== this.shownKey && this.show(VV, iV, kV)
      }
      preview(VV, GV) {
        const FV = VV.getTargetedBlock(),
          kV = FV ? [FV.YC[0], FV.YC[1], FV.YC[2]] : null,
          iV = null !== kV && kV.every(((VV, FV) => Math.abs(VV + .5 - GV[FV]) <= 8)),
          lV = this.store.site(),
          fV = iV && lV ? function(VV, GV, FV) {
            const kV = ik(VV);
            if (!kV.every(GV)) return null;
            const iV = Ik(VV, FV);
            return {
              column: kV,
              spots: my({
                focus: kV[1],
                lasers: [!1, !1, !1, !1],
                open: iV,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, GV),
              fits: iV.filter(Boolean).length >= zF.MIN_SPOTS
            }
          }(kV, De(VV), lV) : null,
          KV = fV ? [fV.spots] : [],
          yV = fV ? `preview ${kV.join(",")}|${fV.fits}|${Ce(KV)}` : "";
        var IV, dV;
        yV !== this.shownKey && this.show(VV, yV, KV, null !== (IV = null === fV || void 0 === fV ? void 0 : fV.column) && void 0 !== IV ? IV : [], null === (dV = null === fV || void 0 === fV ? void 0 : fV.fits) || void 0 === dV || dV)
      }
      show(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          iV = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(VV), this.shownKey = GV, kV.length > 0 && this.meshes.push(Ue(VV, kV, ge(iV ? ae : pe)));
        for (const {
            free: lV,
            blocked: fV,
            gaps: KV,
            supports: yV
          }
          of FV) {
          for (const [GV, FV, kV] of lV) {
            const iV = {
              positions: [],
              indices: []
            };
            me(iV, 0, 0, 0);
            const lV = VV.createGameMesh(iV, ge(Te), [GV + .5, FV + .5, kV + .5]);
            this.meshes.push(lV), this.pulses.push(lV)
          }
          fV.length > 0 && this.meshes.push(Ue(VV, fV, ge(ce))), KV.length > 0 && this.meshes.push(Ue(VV, KV, ge(pe), 1.06, .07)), yV.length > 0 && this.meshes.push(Ue(VV, yV, ge(Be)))
        }
      }
      clear(VV) {
        for (const GV of this.meshes) VV.disposeGameMesh(GV);
        this.meshes = [], this.pulses = []
      }
    }
    class Ee {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(VV) {
        if (!VV.baf2TermOpen) return !1;
        VV.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [GV, FV] of VV.baf2TermItems) FV > 0 ? this.stored.set(GV, FV) : this.stored.delete(GV);
        if (VV.baf2TermHeld && (this.held = new Map(VV.baf2TermHeld)), this.pending = this.pending.filter((GV => GV.seq > VV.baf2TermAcked)), this.silos = VV.baf2TermSilos, this.readOnly = VV.baf2TermReadOnly, this.pocket = !0 === VV.baf2TermPocket, VV.baf2TermReset) this.resort();
        else {
          const VV = new Set(this.order);
          for (const GV of this.stored.keys()) VV.has(GV) || this.order.push(GV)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((VV, GV) => this.amount(GV) - this.amount(VV) || VV.localeCompare(GV))), this.changed()
      }
      take(VV, GV) {
        const FV = KG(VV, this.amount(GV));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: GV,
          amount: FV,
          put: !1
        }), this.recents = [GV, ...this.recents.filter((VV => VV !== GV))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: VV,
          baf2TerminalItem: GV
        }
      }
      put(VV, GV) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: GV,
          amount: KG(VV, this.heldAmount(GV)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: VV,
          baf2TerminalItem: GV
        }
      }
      putAll() {
        this.seq++;
        for (const VV of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: VV,
          amount: this.heldAmount(VV),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(VV) {
        var GV;
        let FV = null !== (GV = this.stored.get(VV)) && void 0 !== GV ? GV : 0;
        for (const kV of this.pending) kV.item === VV && (FV += kV.put ? kV.amount : -kV.amount);
        return Math.max(0, FV)
      }
      heldAmount(VV) {
        var GV;
        let FV = null !== (GV = this.held.get(VV)) && void 0 !== GV ? GV : 0;
        for (const kV of this.pending) kV.put && kV.item === VV && (FV -= kV.amount);
        return Math.max(0, FV)
      }
      heldItems() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((GV => GV === VV || this.heldAmount(GV) > 0))
      }
      items() {
        return this.order.filter((VV => this.amount(VV) > 0))
      }
      recent() {
        return this.recents.filter((VV => this.amount(VV) > 0))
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
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      changed() {
        this.version++;
        for (const VV of this.listeners) VV()
      }
    }
    var ue = FV(65395);
    const re = {
      isBlock: VV => void 0 !== pV.l[VV],
      harvestType: VV => {
        var GV;
        return null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.harvestType
      },
      harvestLevel: VV => {
        var GV;
        return null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.harvestLevel
      },
      dropsNothing: VV => {
        var GV;
        return null === (null === (GV = pV.l[VV]) || void 0 === GV ? void 0 : GV.drops)
      },
      displayName: VV => {
        var GV;
        return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.displayName
      },
      description: VV => {
        var GV;
        return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.description
      },
      harvests: VV => {
        var GV;
        return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.harvests
      },
      level: VV => {
        var GV;
        return null === (GV = Jf.m[VV]) || void 0 === GV ? void 0 : GV.level
      }
    };

    function Ze(VV, GV, FV) {
      return function(VV, GV, FV, kV) {
        var iV, lV;
        const fV = GV.split("|")[0],
          KV = VV.isBlock(GV) ? GV : VV.isBlock(fV) ? fV : null;
        if (null === KV || "rock" !== VV.harvestType(KV) || VV.dropsNothing(KV) && !ck.has(fV)) return null;
        const yV = FV && "rock" === VV.harvests(FV) ? null !== (iV = VV.level(FV)) && void 0 !== iV ? iV : 0 : null,
          IV = null !== (lV = null !== kV && void 0 !== kV ? kV : VV.harvestLevel(KV)) && void 0 !== lV ? lV : 0;
        return (null !== yV ? IV <= yV : 0 === VV.harvestLevel(KV)) ? null : ek(VV, IV)
      }(re, VV, GV, FV)
    }

    function We(VV, GV) {
      return function(VV, GV, FV) {
        if (GV === Rk[0]) return [(0, SV.Qc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, SV.s.whiteUiText)];
        const kV = FV.split("|")[0],
          iV = VV.isBlock(kV) ? VV.displayName(kV) : void 0,
          lV = "string" === typeof iV ? iV : iV && "translationKey" in iV ? `$t(${iV.translationKey})` : kV;
        return [(0, SV.Qc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: lV
          }
        }, SV.s.whiteUiText), (0, SV.Qc)({
          translationKey: `item:${(0,SV.cd)(GV)}`
        }, SV.s.yellowUiText)]
      }(re, VV, GV)
    }
    const ve = "buildAFactory2Game:";
    const Se = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Pe(VV) {
      return VV.endsWith(" Ore")
    }
    const He = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      ne = [],
      xe = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: He,
        plan: null,
        atomic: ne
      },
      se = "buildAFactory2Game:",
      Ne = new Set(["Splitter", "Sorting Gate"]),
      ze = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class be {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = VV, this.planAt = GV, this.tierOf = FV, this.Af = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = xe, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(VV, GV, FV) {
        var kV, iV, lV;
        let fV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const KV = null !== (kV = null === (iV = VV.uE(GV)) || void 0 === iV ? void 0 : iV.name) && void 0 !== kV ? kV : null,
          yV = VV.isPlayerCrouching(GV),
          IV = 0 === FV ? null : this.resolve(VV, FV),
          dV = null !== IV && null !== fV && Ne.has(IV.rootName) && function(VV, GV) {
            return ze.some((FV => {
              let [kV, iV] = FV;
              const lV = VV.getBlockId(GV[0] + kV, GV[1], GV[2] + iV);
              return 0 !== lV && "Express Belt" === VV.getMetaInfo(lV).rootName
            }))
          }(VV, fV),
          XV = this.updatePlan(0 === FV ? null : fV),
          MV = this.tierOf(),
          LV = null === fV ? null : (0, ue.e)(FV),
          jV = null !== LV && null !== fV && (0, ue.h)(function(VV) {
            return (GV, FV, kV) => VV.getBlockId(GV, FV, kV)
          }(VV), fV[0], fV[1], fV[2], LV),
          RV = this.readAfloat(VV, FV, fV);
        if (FV === this.Af && jV === this.missesMaker && RV === this.afloat && KV === this.held && yV === this.crouching && dV === this.express && MV === this.tier && !XV && (!this.targetsLive || !this.liveMoved(fV))) return;
        this.Af = FV, this.missesMaker = jV, this.afloat = RV, this.held = KV, this.crouching = yV, this.express = dV;
        const eV = dV && IV ? function(VV) {
          if (null === VV.info) return null;
          return VV.express ??= {
            ...VV.info,
            detail: `${se}lookKeepsUpExpress`,
            detailItem: null
          }, VV.express
        }(IV) : null !== IV && jV && null !== LV ? this.besideMaker(IV, FV, LV) : null !== IV && RV ? this.hanging(IV) : null !== (lV = null === IV || void 0 === IV ? void 0 : IV.info) && void 0 !== lV ? lV : null;
        this.tier = MV;
        const gV = IV && eV ? function(VV, GV) {
          var FV, kV;
          const iV = pV.l[VV];
          if (!VV.endsWith(" Ore") || "rock" !== (null === iV || void 0 === iV ? void 0 : iV.harvestType) || 0 === iV.harvestLevel) return null;
          const lV = null !== (FV = iV.harvestLevel) && void 0 !== FV ? FV : 0,
            fV = GV ? Jf.m[GV] : void 0;
          if ("rock" === (null === fV || void 0 === fV ? void 0 : fV.harvests) && (null !== (kV = fV.level) && void 0 !== kV ? kV : 0) >= lV) return null;
          const KV = (yV = lV, ek(re, yV));
          var yV;
          if (null === KV) return null;
          const IV = (0, Hi.b)(KV),
            dV = /^[AEIOU]/.test(KV) ? "An" : "";
          if ("rock" === (null === fV || void 0 === fV ? void 0 : fV.harvests) && GV) return {
            key: `${se}lookToolTooWeak${dV}`,
            held: (0, Hi.b)(GV),
            needed: IV
          };
          return {
            key: KV === Rk[0] ? `${se}lookNeedAnyPickaxe` : `${se}lookNeedPickaxe${dV}`,
            held: null,
            needed: IV
          }
        }(IV.rootName, KV) : null;
        this.targetsLive = !0 === (null === IV || void 0 === IV ? void 0 : IV.live) && null !== fV;
        let YV = null;
        this.targetsLive && IV && fV && this.live && (this.livePos[0] = fV[0], this.livePos[1] = fV[1], this.livePos[2] = fV[2], this.liveVersion = this.live.version(), YV = this.live.line(IV.rootName, fV));
        const wV = null === eV ? He : function(VV, GV, FV) {
            const kV = function(VV, GV, FV) {
              const kV = tF(VV);
              if (null === kV) return null;
              const iV = `${ve}lookPortMode_${kV}`,
                lV = Bk(GV);
              if (lV && FV) return {
                mode: null,
                detail: iV,
                next: `${ve}lookWrenchPickUp`,
                nextState: null
              };
              const fV = qF(VV),
                KV = null === fV ? null : tF(fV);
              return null === KV ? {
                mode: null,
                detail: iV,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: iV,
                next: lV ? `${ve}lookWrenchNext` : `${ve}lookPortWrench`,
                nextState: `${ve}lookPortState_${KV}`
              }
            }(VV, GV, FV);
            if (null !== kV) return kV;
            const iV = Hk(VV, GV, FV);
            return null === iV.mode && null === iV.next ? He : iV
          }(VV.blockIdToBlockName(FV), KV, yV),
          oV = this.plan,
          OV = IV && eV ? this.rowsOf(IV.rootName, MV) : ne,
          tV = this.snapshot;
        if (!(null === eV ? !tV.visible : tV.visible && eV === tV.info && (qV = gV, AV = tV.tool, qV === AV || null !== qV && null !== AV && qV.key === AV.key && qV.held === AV.held && qV.needed === AV.needed) && function(VV, GV) {
            return VV === GV || null !== VV && null !== GV && VV.key === GV.key && JSON.stringify([VV.params, VV.keys]) === JSON.stringify([GV.params, GV.keys])
          }(YV, tV.live) && function(VV, GV) {
            return VV.mode === GV.mode && VV.detail === GV.detail && VV.next === GV.next && VV.nextState === GV.nextState
          }(wV, tV.wrench) && aj(oV, tV.plan) && OV === tV.atomic)) {
          var qV, AV;
          this.snapshot = null === eV ? {
            ...tV,
            visible: !1
          } : {
            info: eV,
            visible: !0,
            tool: gV,
            live: YV,
            wrench: wV,
            plan: oV,
            atomic: OV
          };
          for (const VV of this.listeners) VV()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = xe, this.Af = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(VV, GV, FV) {
        if (null === FV || 0 === GV || !KV() || !Pe(this.resolve(VV, GV).rootName)) return !1;
        const kV = `${FV[0]},${FV[1]},${FV[2]},${GV}`,
          iV = performance.now();
        return kV === this.afloatKey && iV - this.afloatAt < he ? this.afloat : (this.afloatKey = kV, this.afloatAt = iV, function(VV, GV) {
          for (const [FV, kV, iV] of Se) {
            const lV = GV(VV[0] + FV, VV[1] + kV, VV[2] + iV);
            if (void 0 === lV || null !== lV && !Pe(lV)) return !1
          }
          return !0
        }(FV, ((GV, FV, kV) => function(VV, GV, FV, kV) {
          if (!VV.isBlockInLoadedChunk(GV, FV, kV)) return;
          const iV = VV.getBlockId(GV, FV, kV);
          return 0 === iV ? null : VV.getMetaInfo(iV).rootName
        }(VV, GV, FV, kV))))
      }
      liveMoved(VV) {
        var GV;
        const {
          livePos: FV
        } = this;
        return null === VV || VV[0] !== FV[0] || VV[1] !== FV[1] || VV[2] !== FV[2] || (null === (GV = this.live) || void 0 === GV ? void 0 : GV.version()) !== this.liveVersion
      }
      updatePlan(VV) {
        const GV = null === VV ? "" : VV.join(","),
          FV = performance.now();
        if (GV === this.planPos && FV - this.planMs < 250) return !1;
        this.planPos = GV, this.planMs = FV;
        const kV = null === VV ? null : this.planAt([VV[0], VV[1], VV[2]]),
          iV = !aj(kV, this.plan);
        return this.plan = kV, iV
      }
      besideMaker(VV, GV, FV) {
        let {
          info: kV
        } = VV;
        if (null === kV) return null;
        let iV = this.besideMakerById.get(GV);
        if (void 0 === iV) {
          const VV = "cryo" === FV ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          iV = {
            ...kV,
            detail: `${se}${VV}`,
            detailItem: null
          }, this.besideMakerById.set(GV, iV)
        }
        return iV
      }
      hanging(VV) {
        let {
          info: GV,
          rootName: FV
        } = VV;
        if (null === GV) return null;
        let kV = this.afloatByRoot.get(FV);
        return void 0 === kV && (kV = {
          ...GV,
          detail: `${se}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(FV, kV)), kV
      }
      rowsOf(VV, GV) {
        if (null === GV) return ne;
        const FV = `${VV}|${GV}`;
        let kV = this.rowsByKey.get(FV);
        if (void 0 === kV) {
          const iV = function(VV, GV) {
            var FV;
            if (!(VV in qG)) return [];
            const kV = null !== (FV = AG[VV]) && void 0 !== FV ? FV : [],
              iV = new Map;
            for (const fV of al(VV, GV))
              if ((kV.includes(fV) || pl(fV.output) && Tl(fV.output) > kG(VV)) && Tl(fV.output) <= GV) {
                var lV;
                const VV = null !== (lV = iV.get(fV.output)) && void 0 !== lV ? lV : [];
                VV.push(fV.input), iV.set(fV.output, VV)
              } return ml([...iV], (VV => {
              let [GV] = VV;
              return -Tl(GV)
            })).map((VV => {
              let [GV, FV] = VV;
              return {
                output: GV,
                inputs: FV
              }
            }))
          }(VV, GV);
          kV = iV.length > 0 ? iV : ne, this.rowsByKey.set(FV, kV)
        }
        return kV
      }
      resolve(VV, GV) {
        const {
          rootId: FV,
          rootName: kV
        } = VV.getMetaInfo(GV), iV = (0, iF.g)(kV) ? GV : FV;
        let lV = this.byRootId.get(iV);
        const fV = KV();
        if (void 0 === lV || lV.nuclear !== fV) {
          var yV;
          const FV = function(VV) {
            return Ak(re, VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV)
          }(kV, VV.blockIdToBlockName(GV));
          lV = {
            info: FV,
            rootName: kV,
            live: null !== FV && !0 === (null === (yV = this.live) || void 0 === yV ? void 0 : yV.handles(kV)),
            nuclear: fV
          }, this.byRootId.set(iV, lV)
        }
        return lV
      }
    }
    const he = 500;
    var Qe = FV(6669);
    const Vg = (0, kV.memo)((function(VV) {
        var GV, FV;
        let {
          store: iV
        } = VV;
        const {
          t: lV
        } = (0, ji.D)(), [fV, KV] = (0, kV.useState)(null), {
          top: yV
        } = (0, Qe.J)(fV), [IV, dV] = (0, kV.useState)((() => iV.get()));
        (0, kV.useEffect)((() => (dV(iV.get()), iV.subscribe((() => {
          dV(iV.get())
        })))), [iV]);
        const XV = null !== IV.info;
        (0, kV.useEffect)((() => {
          if (null === yV || !XV) return;
          const VV = document.documentElement;
          return VV.style.setProperty("--baf2-look-target-top", `${yV}px`), () => {
            VV.style.removeProperty("--baf2-look-target-top")
          }
        }), [yV, XV]);
        const {
          isTouchScreen: MV
        } = (0, li.l)(["isTouchScreen"]), LV = (0, Ki.k)().length > 0, {
          info: jV,
          tool: RV,
          live: eV,
          wrench: gV,
          atomic: YV
        } = IV, wV = IV.visible && !LV;
        if (null === jV) return null;
        const oV = null !== gV.detail ? lV(gV.detail) : null !== (GV = IV.plan) && void 0 !== GV && GV.ctrl ? lV("buildAFactory2Game:lookPlanCtrl") : null !== jV.detail ? lV(jV.detail, null === jV.detailItem ? void 0 : {
          item: lV(jV.detailItem)
        }) : null;
        return (0, Ml.jsxs)("div", {
          ref: KV,
          className: di()("Baf2LookTarget", {
            Visible: wV
          }),
          style: null === yV ? void 0 : {
            top: yV
          },
          "aria-hidden": !wV,
          children: [(0, Ml.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: lV(jV.name)
          }), null !== IV.plan && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: lV(IV.plan.key, {
              kind: lV(IV.plan.kindKey),
              w: String(IV.plan.w),
              h: String(IV.plan.h),
              d: String(IV.plan.d),
              count: String(IV.plan.count)
            })
          }), void 0 !== (null === (FV = IV.plan) || void 0 === FV ? void 0 : FV.why) && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: lV(IV.plan.why)
          }), null !== gV.mode && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: lV(gV.mode)
          }), null !== RV ? (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: lV(RV.key, {
              item: lV(RV.needed),
              held: null === RV.held ? "" : lV(RV.held)
            })
          }) : null !== eV ? (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: lV(eV.key, ry(lV, eV))
          }) : null !== oV && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: oV
          }), YV.length > 0 && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: lV("buildAFactory2Game:lookAtomicRecipes", {
              list: YV.map((VV => {
                let {
                  output: GV,
                  inputs: FV
                } = VV;
                const kV = FV.length > 1 ? ` ${lV("buildAFactory2Game:recipeMore",{count:String(FV.length-1)})}` : "";
                return `${lV((0,Hi.b)(FV[0]))}${kV} \u2192 ${lV((0,Hi.b)(GV))}`
              })).join(", ")
            })
          }), null !== gV.next && (0, Ml.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: lV(gV.next, {
              state: null === gV.nextState ? "" : lV(gV.nextState),
              use: lV(MV ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      Gg = [],
      Fg = [
        [0, -1, 0]
      ];

    function kg(VV) {
      const GV = [VV];
      for (let FV = 1; FV <= 4; FV++) FV > 1 && GV.push(`${VV}|meta|rot${FV}`), GV.push(`${VV}|meta|rot${FV}|Running`);
      return GV
    }

    function ig(VV, GV) {
      return [Math.floor(VV[0] / GV), Math.floor(VV[1] / GV), Math.floor(VV[2] / GV)]
    }

    function lg(VV, GV, FV) {
      return `${VV},${GV},${FV}`
    }

    function fg(VV) {
      const GV = VV.split("|")[0];
      if (!QG(GV)) return Gg;
      const FV = qG[GV];
      if (HG(FV)) return Fg;
      const kV = ie(VV);
      return nG(FV) ? [
        [-kV[0], -kV[1], -kV[2]]
      ] : Xi(FV) ? function(VV, GV) {
        const FV = VV[0] - 2 * GV[0],
          kV = VV[2] - 2 * GV[2],
          iV = [];
        for (let lV = -1; lV <= 1; lV++)
          for (let GV = -1; GV <= 1; GV++) iV.push([FV + lV, VV[1], kV + GV]);
        return iV
      }([0, 0, 0], kV) : Gg
    }
    const Kg = [.5, .5, .5],
      yg = [.2, .8, .3],
      Ig = [.45, 1, .5];
    class dg {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(VV) {
        this.indexed = !0;
        for (const GV of gG)
          for (const FV of kg(GV)) {
            const GV = VV.blockNameToBlockId(FV, !0),
              kV = fg(FV);
            null !== GV && kV.length > 0 && (this.offsetsList.push(kV), this.offsetsIndexById[GV] = this.offsetsList.length)
          }
      }
      onAfterRender(VV, GV) {
        this.indexed || this.index(VV);
        const FV = performance.now();
        if (FV - this.lastCheckMs < 100) return;
        this.lastCheckMs = FV, this.checks++;
        const kV = QL.h.UX,
          [iV, lV, fV] = ig(GV, kV);
        let KV = !1;
        const yV = [];
        let IV = 0;
        for (let dV = iV - 2; dV <= iV + 2; dV++)
          for (let GV = lV - 1; GV <= lV + 1; GV++)
            for (let iV = fV - 2; iV <= fV + 2; iV++) {
              const lV = IV++,
                fV = lg(dV, GV, iV),
                XV = VV.getChunkVersion(dV, GV, iV);
              let MV = this.chunks.get(fV);
              null !== XV ? (MV || (MV = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(fV, MV)), MV.seenAt = this.checks, MV.checkedVersion !== XV && (MV.checkedVersion = XV, KV = !0), MV.scannedVersion !== XV && FV - MV.scannedAt >= 500 && yV.push({
                slot: lV,
                entry: MV,
                origin: [dV * kV, GV * kV, iV * kV]
              })) : (KV ||= void 0 !== MV, this.chunks.delete(fV))
            }
        this.scanDue(VV, yV) && (KV = !0);
        for (const [dV, XV] of this.chunks) XV.seenAt !== this.checks && (KV ||= XV.machines.length > 0, this.chunks.delete(dV));
        for (const dV of this.chunks.values())
          for (const [GV, FV, kV] of dV.cellChunks)(Math.abs(GV - iV) > 2 || Math.abs(FV - lV) > 1 || Math.abs(kV - fV) > 2) && this.watchCellChunk(VV, GV, FV, kV) && (KV = !0);
        for (const [dV, XV] of this.cellChunks) XV.seenAt !== this.checks && this.cellChunks.delete(dV);
        KV && this.refresh(VV)
      }
      dispose(VV) {
        this.clearMeshes(VV), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(VV, GV) {
        const FV = Math.max(GV.findIndex((VV => {
          let {
            slot: GV
          } = VV;
          return GV >= this.scanFrom
        })), 0);
        let kV = 96;
        for (let iV = 0; iV < GV.length; iV++) {
          const {
            slot: lV,
            entry: fV,
            origin: KV
          } = GV[(FV + iV) % GV.length];
          if (kV -= this.scan(VV, fV, KV), kV <= 0) {
            this.scanFrom = lV + 1;
            break
          }
        }
        return GV.length > 0
      }
      scan(VV, GV, FV) {
        let [kV, iV, lV] = FV;
        const fV = QL.h.UX,
          KV = this.hits;
        KV.length = 0;
        const yV = VV.scanBlocks(kV, iV, lV, kV + fV, iV + fV, lV + fV, this.offsetsIndexById, KV),
          IV = [];
        for (let dV = 0; dV < KV.length; dV += 4) IV.push({
          pos: [KV[dV], KV[dV + 1], KV[dV + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[KV[dV + 3]] - 1]
        });
        return GV.machines = IV, GV.cellChunks = function(VV, GV) {
          const FV = new Set,
            kV = [];
          for (const {
              pos: iV,
              offsets: lV
            }
            of VV)
            for (const [VV, fV, KV] of lV) {
              const lV = ig([iV[0] + VV, iV[1] + fV, iV[2] + KV], GV),
                yV = lg(...lV);
              FV.has(yV) || (FV.add(yV), kV.push(lV))
            }
          return kV
        }(IV, fV), GV.scannedVersion = GV.checkedVersion, GV.scannedAt = performance.now(), Math.max(yV, 1)
      }
      watchCellChunk(VV, GV, FV, kV) {
        const iV = lg(GV, FV, kV),
          lV = VV.getChunkVersion(GV, FV, kV),
          fV = this.cellChunks.get(iV);
        return null === lV ? this.cellChunks.delete(iV) : (null === fV || void 0 === fV ? void 0 : fV.version) === lV ? (fV.seenAt = this.checks, !1) : (this.cellChunks.set(iV, {
          version: lV,
          seenAt: this.checks
        }), !0)
      }
      refresh(VV) {
        const GV = function(VV, GV) {
            const FV = new Set,
              kV = [];
            for (const {
                pos: iV,
                offsets: lV
              }
              of VV)
              for (const [VV, fV, KV] of lV) {
                const lV = iV[0] + VV,
                  yV = iV[1] + fV,
                  IV = iV[2] + KV,
                  dV = `${lV},${yV},${IV}`;
                FV.has(dV) || (FV.add(dV), GV(lV, yV, IV) && kV.push([lV, yV, IV]))
              }
            return kV
          }([...this.chunks.values()].flatMap((VV => VV.machines)), ((GV, FV, kV) => VV.isBlockInLoadedChunk(GV, FV, kV) && 0 === VV.getBlockId(GV, FV, kV))),
          FV = GV.join(";");
        FV !== this.shownKey && (this.shownKey = FV, this.clearMeshes(VV), GV.length > 0 && (this.meshes = [this.build(VV, GV, !1), this.build(VV, GV, !0)]))
      }
      build(VV, GV, FV) {
        const kV = GV[0],
          iV = [],
          lV = [];
        for (const [fV, KV, yV] of GV)(0, Vj.g)(iV, lV, [fV - kV[0] + .5, KV - kV[1] + .5, yV - kV[2] + .5], Kg, FV);
        return VV.createGameMesh({
          positions: iV,
          indices: lV
        }, {
          rgb: FV ? Ig : yg,
          alpha: .4
        }, kV)
      }
      clearMeshes(VV) {
        for (const GV of this.meshes) VV.disposeGameMesh(GV);
        this.meshes = []
      }
    }
    const Xg = 1 / .6,
      Mg = 200,
      Lg = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      jg = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Rg = 2 * Math.PI / 3;
    class eg {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lg;
        this.style = VV, this.particles = null, this.points = new Float32Array(800), this.budget = Mg, this.lastMs = 0
      }
      static blade() {
        return new eg(jg)
      }
      YM(VV, GV) {
        const FV = Math.min(GV.arcStruck, GV.arcPoints.length);
        this.draw(VV, [GV.arcFrom, ...GV.arcPoints], GV.arcPoints.slice(0, FV))
      }
      onBlade(VV, GV) {
        const [FV, kV, iV] = GV.bladeCentre, [lV, fV] = GV.bladeFacing, KV = FV - 1.5 * lV, yV = iV - 1.5 * fV, IV = Math.atan2(fV, lV), dV = [];
        for (let XV = 0; XV <= 8; XV++) {
          const VV = IV - Rg / 2 + Rg * XV / 8;
          dV.push([KV + 2.5 * Math.cos(VV), kV, yV + 2.5 * Math.sin(VV)])
        }
        this.draw(VV, dV, GV.bladeStruck)
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null
      }
      draw(VV, GV, FV) {
        if (!VV.particlesEnabled() || GV.length < 2) return;
        const kV = performance.now();
        this.budget = Math.min(Mg, this.budget + (kV - this.lastMs) / 1e3 * Mg), this.lastMs = kV;
        const iV = [];
        let lV = 0,
          fV = GV[0];
        for (const gV of GV.slice(1)) {
          const VV = Math.min(48, Math.round(Math.hypot(gV[0] - fV[0], gV[1] - fV[1], gV[2] - fV[2]) * this.style.perBlock));
          iV.push([fV, gV, VV]), lV += VV, fV = gV
        }
        const KV = FV.length;
        lV += 10 * KV;
        const yV = lV > this.budget ? this.budget / lV : 1;
        if (0 === lV || yV * lV < 1) return;
        const IV = GV[0],
          [dV, XV, MV] = IV,
          LV = this.points;
        let jV = 0;
        const RV = (VV, GV, FV, kV) => {
          const iV = 4 * jV;
          LV[iV] = VV - dV, LV[iV + 1] = GV - XV, LV[iV + 2] = FV - MV, LV[iV + 3] = kV, jV++
        };
        iV.forEach(((VV, GV) => {
          let [FV, kV, iV] = VV;
          const lV = Math.min(Math.floor(iV * yV), Mg - jV),
            fV = Math.hypot(kV[0] - FV[0], kV[1] - FV[1], kV[2] - FV[2]),
            KV = 0 === GV && fV > 0 ? Math.min(.5, .1 * fV) / fV : 0;
          for (let yV = 0; yV < lV; yV++) {
            const VV = KV + (yV + .5) / lV * (1 - KV);
            RV(FV[0] + (kV[0] - FV[0]) * VV, FV[1] + (kV[1] - FV[1]) * VV, FV[2] + (kV[2] - FV[2]) * VV, .15)
          }
        }));
        const eV = Math.floor(10 * yV);
        for (let gV = 0; gV < KV; gV++) {
          const [VV, GV, kV] = FV[gV];
          for (let FV = 0; FV < eV && jV < Mg; FV++) RV(VV, GV, kV, 2.5)
        }
        this.budget -= jV, this.particles ??= VV.createParticles(function(VV) {
          const [GV, FV] = VV.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: VV.life[0] / Xg,
            maxLifeTime: VV.life[1] / Xg,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [GV[0], GV[1], GV[2], 1],
              maxColor: [FV[0], FV[1], FV[2], 1]
            }, {
              timeFraction: 1,
              minColor: [GV[0], GV[1], GV[2], 0],
              maxColor: [FV[0], FV[1], FV[2], 0]
            }],
            blendMode: YK.b.Add
          }
        }(this.style), {
          pos: IV
        }), this.particles.emitPoints(IV, LV, jV)
      }
    }
    const gg = new Set(["Sky Spring"]);

    function Yg(VV, GV, FV) {
      const kV = VV.split("|")[0];
      return "Air" !== GV || FV || ! function(VV) {
        const GV = VV.split("|")[0];
        return void 0 !== zG[GV] || gg.has(GV)
      }(kV) ? null : VV
    }
    class wg {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(VV) {
        const GV = VV - this.lastTapAt >= 300;
        return this.lastTapAt = VV, GV
      }
    }
    class og {
      constructor() {
        this.presses = new wg, this.predicted = null
      }
      tap(VV, GV) {
        const FV = this.presses.isNewPress(GV);
        return FV && (this.predicted = {
          station: VV,
          at: GV
        }), FV
      }
      consumeServerOpen(VV, GV) {
        const FV = this.predicted;
        return !(null === FV || FV.station !== VV || GV - FV.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Og {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(VV, GV) {
        return VV && (this.thrustAt = GV), GV - this.thrustAt < 200
      }
    }
    const tg = [.1, .05, .1],
      qg = {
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
        blendMode: YK.b.OneOne
      };
    class Ag {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Og, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      YM(VV, GV) {
        for (const [FV, kV] of GV.baf2JetFlames) VV.isLocalPlayer(FV) || (kV ? this.lit.add(FV) : this.lit.delete(FV))
      }
      onAfterRender(VV, GV) {
        const FV = performance.now(),
          kV = this.hold.lit(this.selfThrusting(VV, GV), FV);
        for (const [iV, lV] of this.flames)(iV === GV ? kV : this.lit.has(iV)) || this.setEmitting(lV, !1), iV === GV || VV.getPositionView(iV) ? !lV.emitting && FV - lV.offAt >= 1300 && (lV.particles.stop(), this.flames.delete(iV)) : (lV.particles.dispose(), this.flames.delete(iV), this.lit.delete(iV));
        kV && this.draw(VV, GV, GV);
        for (const iV of this.lit) this.draw(VV, GV, iV)
      }
      dispose() {
        for (const VV of this.flames.values()) VV.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(VV, GV) {
        var FV;
        const kV = VV.getLocalPlayerMovement();
        return !!kV && (null !== (iV = {
          option: null !== (FV = VV.getClientOption(GV, "jumpHoldThrust")) && void 0 !== FV ? FV : null,
          jumping: kV.jumpHeld,
          onGround: kV.onGround,
          alive: VV.isAlive(GV)
        }).option && iV.option.maxUpSpeed >= 0 && iV.jumping && !iV.onGround && iV.alive);
        var iV
      }
      draw(VV, GV, FV) {
        var kV, iV;
        const lV = this.pos;
        if (!VV.readDrawnPosition(FV, lV)) return;
        const fV = VV.readDrawnPosition(GV, this.camera) ? this.camera : lV;
        if (!((lV[0] - fV[0]) ** 2 + (lV[1] - fV[1]) ** 2 + (lV[2] - fV[2]) ** 2 < 1600) || !VV.particlesEnabled()) {
          const VV = this.flames.get(FV);
          return void(VV && this.setEmitting(VV, !1))
        }
        const KV = null !== (kV = this.flames.get(FV)) && void 0 !== kV ? kV : this.create(VV, FV, lV),
          yV = null !== (iV = VV.getDrawnHeading(FV)) && void 0 !== iV ? iV : 0,
          IV = this.at;
        IV[0] = lV[0] - .35 * Math.sin(yV), IV[1] = lV[1] + 1.05, IV[2] = lV[2] - .35 * Math.cos(yV), KV.particles.moveTo(IV), this.setEmitting(KV, !0)
      }
      setEmitting(VV, GV) {
        VV.emitting !== GV && (VV.emitting = GV, GV || (VV.offAt = performance.now()), VV.particles.setEmitRate(GV ? 60 : 0))
      }
      create(VV, GV, FV) {
        const kV = {
          particles: VV.createParticles(qg, {
            pos: FV,
            half: tg
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(GV, kV), kV
      }
    }

    function Tg(VV) {
      return "Reactor Frame" === xF("reactor", VV)
    }

    function cg(VV) {
      return pF("reactor", VV) && !Tg(VV) && (VV.startsWith("Reactor Glass") || VV.startsWith("Reactor Port"))
    }
    const pg = "baf2Goal";
    class ag {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [oi.i.subscribe("setDirectionArrow", (VV => {
          let {
            id: GV,
            position: FV
          } = VV;
          GV === pg && (this.goal = FV, this.checkedAt = -1 / 0)
        })), oi.i.subscribe("clearDirectionArrow", (VV => {
          let {
            id: GV
          } = VV;
          null !== GV && GV !== pg || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const VV of this.subs) oi.i.unsubscribe(VV)
      }
      sideOf(VV, GV, FV, kV) {
        const iV = this.goal;
        if (!iV) return 0;
        FV - this.checkedAt > 1e3 && (this.checkedAt = FV, this.open = function(VV, GV) {
          const [FV, kV, iV] = VV.map(Math.floor);
          if (!cg(GV(FV, kV, iV))) return null;
          for (const [lV, fV] of [
              [1, 0],
              [0, 1]
            ]) {
            const VV = GV(FV + lV, kV, iV + fV),
              KV = GV(FV - lV, kV, iV - fV);
            if (Tg(KV) && cg(VV)) return [lV, 0, fV];
            if (Tg(VV) && cg(KV)) return [0 - lV, 0, 0 - fV]
          }
          return null
        }(iV, ((GV, FV, kV) => VV.blockIdToBlockName(VV.getBlockId(GV, FV, kV)))));
        const lV = this.open;
        if (!lV) return 0;
        const fV = kV(iV);
        if (Math.abs(fV.x - GV.x) > .05 || Math.abs(fV.y - GV.y) > .05) return 0;
        const KV = kV([iV[0] + lV[0], iV[1], iV[2] + lV[2]]).x - fV.x;
        return Math.abs(KV) < .3 ? 0 : KV > 0 ? 1 : -1
      }
    }
    class Bg {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ag, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.jj = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.vY = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((VV => {
          for (const GV of VV) GV.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(GV.target, GV.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.jj || this.clear()
        }, window.addEventListener("resize", this.vY)
      }
      onAfterRender(VV, GV) {
        var FV;
        this.api = VV, this.project = null !== (FV = null === GV || void 0 === GV ? void 0 : GV.projectWorldPosToScreenPos) && void 0 !== FV ? FV : null, this.queued || this.jj || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.jj = !0;
        for (const VV of this.moved.keys()) VV.style.transform = "";
        this.moved.clear();
        for (const VV of this.sideLabels.keys()) VV.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.vY)
      }
      clear() {
        for (const lV of this.moved.keys()) lV.isConnected || this.moved.delete(lV);
        for (const lV of this.sideLabels.keys()) lV.isConnected || this.sideLabels.delete(lV);
        if (0 === this.arrows.length) return;
        const VV = performance.now(),
          GV = VV - this.refreshedAt > 1e3;
        GV && (this.refreshedAt = VV, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const FV = this.trackerBox(),
          kV = this.barsBox(),
          iV = this.toastBox(GV);
        (FV || kV || iV) && GV && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let lV = 0; lV < this.arrows.length; lV++) {
          const GV = this.arrows[lV];
          this.labelOffsets.set(GV, this.runLabelAside(GV, VV));
          const fV = (FV ? this.shiftLeftOf(GV, FV) : 0) || this.shiftOnScreen(GV),
            KV = Math.min(kV ? this.liftAbove(GV, kV, fV) : 0, iV ? this.liftAbove(GV, iV, fV) : 0),
            yV = this.moved.get(GV);
          if (0 !== fV || 0 !== KV) {
            const VV = 0 === KV ? `translateX(${fV}px)` : `translate(${fV}px, ${KV}px)`;
            yV !== VV && (GV.style.transform = VV, this.moved.set(GV, VV))
          } else void 0 !== yV && (GV.style.transform = "", this.moved.delete(GV))
        }
      }
      trackerBox() {
        var VV, GV;
        const FV = null !== (VV = this.tracker) && void 0 !== VV && VV.isConnected ? this.tracker : null !== (GV = this.trackers[0]) && void 0 !== GV ? GV : null;
        if (FV !== this.tracker && this.watch(FV), this.boxStale && FV) {
          var kV, iV, lV;
          this.boxStale = !1;
          const VV = FV.closest(".NoRoom") ? null : FV.getBoundingClientRect(),
            GV = VV && VV.width > 0 ? null === (kV = this.hud) || void 0 === kV ? void 0 : kV.getBoundingClientRect() : void 0,
            fV = VV && GV ? Math.max(VV.top, GV.top) : null !== (iV = null === VV || void 0 === VV ? void 0 : VV.top) && void 0 !== iV ? iV : 0,
            KV = VV && GV ? Math.min(VV.bottom, GV.bottom) : null !== (lV = null === VV || void 0 === VV ? void 0 : VV.bottom) && void 0 !== lV ? lV : 0;
          this.box = VV && VV.width > 0 && KV > fV ? {
            left: VV.left,
            top: fV,
            right: VV.right,
            bottom: KV
          } : null
        }
        return FV ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var VV;
          this.barsStale = !1;
          const GV = null === (VV = this.statBars[0]) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
          this.bars = GV && GV.width > 0 && GV.height > 0 ? {
            left: GV.left,
            top: GV.top,
            right: GV.right,
            bottom: GV.bottom
          } : null
        }
        return this.bars
      }
      toastBox(VV) {
        var GV;
        const FV = null !== (GV = this.toasts[0]) && void 0 !== GV ? GV : null;
        if (FV !== this.toastEl || VV && FV) {
          this.toastEl = FV;
          const VV = null === FV || void 0 === FV ? void 0 : FV.getBoundingClientRect();
          this.toast = VV && VV.width > 0 && VV.height > 0 ? {
            left: VV.left,
            top: VV.top,
            right: VV.right,
            bottom: VV.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(VV, GV, FV) {
        var kV;
        const iV = this.anchorOf(VV);
        if (!iV) return 0;
        const lV = iV.x + FV + (null !== (kV = this.labelOffsets.get(VV)) && void 0 !== kV ? kV : 0),
          {
            halfWidth: fV,
            labelled: KV
          } = this.extentOf(VV),
          yV = iV.y + this.em * (KV ? 6.2 : 3);
        return yV < GV.top - 6 || lV + fV < GV.left - 6 || lV - fV > GV.right + 6 ? 0 : GV.top - 6 - yV
      }
      watch(VV) {
        var GV, FV;
        this.tracker && this.sizes.unobserve(this.tracker), null === (GV = this.hud) || void 0 === GV || GV.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = VV, this.hud = null !== (FV = null === VV || void 0 === VV ? void 0 : VV.closest(".Baf2QuestHud")) && void 0 !== FV ? FV : null, this.box = null, this.boxStale = !0, VV && this.sizes.observe(VV), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(VV, GV) {
        var FV;
        const kV = this.anchorOf(VV);
        if (!kV) return 0;
        const {
          y: iV
        } = kV, lV = kV.x + (null !== (FV = this.labelOffsets.get(VV)) && void 0 !== FV ? FV : 0), fV = this.em, {
          halfWidth: KV,
          labelled: yV
        } = this.extentOf(VV), IV = iV - fV, dV = lV + KV;
        return iV + fV * (yV ? 6.2 : 3) < GV.top || IV > GV.bottom || dV < GV.left - 6 || lV - KV > GV.right ? 0 : Math.max(GV.left - 6 - dV, 6 - (lV - KV))
      }
      shiftOnScreen(VV) {
        var GV;
        const FV = this.anchorOf(VV);
        if (!FV) return 0;
        const {
          halfWidth: kV
        } = this.extentOf(VV), iV = FV.x + (null !== (GV = this.labelOffsets.get(VV)) && void 0 !== GV ? GV : 0), lV = iV + kV - (this.innerWidth - 6);
        return lV > 0 ? -lV : Math.max(0, 6 - (iV - kV))
      }
      runLabelAside(VV, GV) {
        var FV;
        let kV = null;
        for (let fV = 0; fV < VV.children.length; fV++) VV.children[fV].classList.contains("DirectionArrowLabel") && (kV = VV.children[fV]);
        if (!kV) return 0;
        const iV = VV.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(VV) : null,
          lV = (iV && this.api ? this.side.sideOf(this.api, {
            x: iV.x / this.innerWidth * 100,
            y: iV.y / this.innerHeight * 100
          }, GV, this.project) : 0) * this.halfWidthOf(kV);
        return lV !== (null !== (FV = this.sideLabels.get(kV)) && void 0 !== FV ? FV : 0) && (kV.style.transform = 0 === lV ? "" : `translateX(-50%) translateX(${lV}px)`, 0 === lV ? this.sideLabels.delete(kV) : this.sideLabels.set(kV, lV)), lV
      }
      extentOf(VV) {
        let GV = this.em,
          FV = !1;
        for (let kV = 0; kV < VV.children.length; kV++) {
          const iV = VV.children[kV],
            lV = iV.classList.contains("DirectionArrowLabel");
          FV ||= lV, (lV || iV.classList.contains("DirectionArrowDistance")) && (GV = Math.max(GV, this.halfWidthOf(iV)))
        }
        return {
          halfWidth: GV,
          labelled: FV
        }
      }
      halfWidthOf(VV) {
        let GV = this.halfWidths.get(VV);
        return void 0 === GV && (GV = VV.offsetWidth / 2, this.halfWidths.set(VV, GV), this.sizes.observe(VV), this.labels.add(VV)), GV
      }
      forgetGoneLabels() {
        for (const VV of this.labels) VV.isConnected || (this.sizes.unobserve(VV), this.halfWidths.delete(VV), this.labels.delete(VV))
      }
      anchorOf(VV) {
        const GV = VV.style.translate,
          FV = this.anchors.get(VV);
        if (FV && FV.translate === GV && FV.innerWidth === this.innerWidth && FV.innerHeight === this.innerHeight) return FV;
        const kV = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(GV);
        if (!kV) return null;
        const iV = {
          translate: GV,
          x: parseFloat(kV[1]) / 100 * this.innerWidth,
          y: parseFloat(kV[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(VV, iV), iV
      }
    }
    const mg = "Baf2ArrowText";

    function Dg(VV, GV) {
      const FV = VV.rows.find((VV => VV.current));
      return BV(VV.tutorial) && null !== FV && void 0 !== FV && FV.item && Ci(FV) && TV(FV.item).includes(GV) ? FV.item : null
    }
    const Cg = new class {
      constructor(VV) {
        this.select = VV, this.picks = new Map
      }
      open(VV, GV, FV) {
        const kV = Dg(GV, VV);
        null !== kV && this.Rj(VV, kV, FV)
      }
      follow(VV, GV) {
        if (KV())
          for (const [FV, {
              item: kV,
              had: iV
            }] of this.picks) {
            const lV = Dg(VV, FV);
            lV !== kV && (null !== lV && GV(kV) > iV ? this.Rj(FV, lV, GV) : this.picks.delete(FV))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Rj(VV, GV, FV) {
        this.picks.set(VV, {
          item: GV,
          had: FV(GV)
        }), this.select(VV, GV)
      }
    }(Oi.n);

    function Ug(VV) {
      return GV => {
        let FV = 0;
        for (const kV of VV.getInventoryItems())(null === kV || void 0 === kV ? void 0 : kV.name) === GV && (FV += null === kV.amount ? 1 : Math.max(kV.amount, 0));
        return FV
      }
    }

    function Jg(VV, GV, FV, kV) {
      var iV;
      VV.getClientOption(GV, "canCraft") && "inventory" !== (null === (iV = Ki.f.topDialog()) || void 0 === iV ? void 0 : iV.menu) && (Cg.open(FV, kV.get(), Ug(VV)), Ki.f.toggleDialog("inventory", FV))
    }
    let Eg = null,
      ug = !1;

    function rg(VV) {
      const GV = (0, Xl.c)();
      VV === Eg && GV === ug || (Eg = VV, ug = GV, (0, Oi.o)(function(VV, GV) {
        const FV = new Map;
        for (let kV = VV + 1; kV <= iV.length; kV++) {
          const iV = Dl(kV, VV, GV);
          if (iV)
            for (const GV of gV(kV).unlocks) FV.set(GV, {
              ...iV,
              stepsAway: kV - VV
            })
        }
        return FV
      }(VV, GV)))
    }

    function Zg() {
      return (0, Oi.u)(ml(Object.keys(AV), Tl)), () => {
        (0, Oi.u)([])
      }
    }

    function Wg(VV, GV, FV) {
      var kV, iV;
      const lV = VV.getTargetedBlock();
      if (!lV || ! function(VV, GV, FV) {
          if ("Chest" !== GV) return !1;
          const kV = VV.split("|")[0];
          if (!QG(kV) || 0 === qG[kV].outputSlots.length) return !1;
          const iV = ie(VV);
          return FV[0] === iV[0] && FV[1] === iV[1] && FV[2] === iV[2]
        }(FV, null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name, lV.normal)) return !1;
      const [fV, KV, yV] = lV.YC, IV = VV.getBlockId(fV, KV, yV);
      return 0 === IV || !0 === (null === (iV = pV.l[IV]) || void 0 === iV ? void 0 : iV.canBePlacedOver)
    }
    var vg = FV(13507);
    const Sg = new Set(lF.b);
    class Pg {
      constructor(VV) {
        this.toasts = VV, this.lastAt = -1 / 0
      }
      onAltAction(VV, GV, FV) {
        const kV = VV.getTargetedBlock();
        if (!kV || function(VV) {
            const GV = VV.split("|")[0];
            return QG(GV) || null !== Lk(GV) || tV(GV) || lF.b.includes(GV)
          }(FV) && !Sg.has(FV.split("|")[0])) return;
        const iV = VV.uE(GV);
        if (!iV || !Sg.has(iV.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const lV = iV.typeObj.id,
          [fV, KV, yV] = kV.YC,
          IV = VV.getBlockId(fV, KV, yV),
          dV = pV.l[IV];
        (0 === IV || null !== dV && void 0 !== dV && dV.gM || null !== dV && void 0 !== dV && dV.canBePlacedOver) && VV.isSolidToPlayerBlockId(lV) && VV.canModifyBlockAt(fV, KV, yV) && VV.wGV(fV, KV, yV, lV) && !VV.wGV(fV, KV, yV, lV, GV) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, SV.Qc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, SV.s.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Hg {
      constructor(VV) {
        this.show = VV, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(VV, GV, FV) {
        var kV;
        if (!GV) return this.started = null, void this.gatedThisHold.clear();
        if (!VV) return void(this.started = null);
        const iV = `${VV.x},${VV.y},${VV.z},${VV.held}`;
        if (iV === this.started) return;
        this.started = iV;
        const lV = Tk(VV.y) ? Ze(VV.block, VV.held, VV.level) : null;
        if (null === lV || this.gatedThisHold.has(iV)) return;
        this.gatedThisHold.add(iV);
        const fV = VV.block.split("|")[0];
        FV - (null !== (kV = this.hintedAt.get(fV)) && void 0 !== kV ? kV : -1 / 0) < 5e3 || (this.hintedAt.set(fV, FV), this.show({
          baf2ToastText: We(lV, VV.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var ng = FV(36);

    function xg(VV, GV) {
      const FV = [...VV.baf2CoreBankPaused];
      for (const [iV] of VV.baf2CoreBanked) FV.push(iV);
      for (const fV of iV) {
        for (const {
            item: VV
          }
          of fV.cost) FV.push(VV);
        for (const VV of fV.newDeposits) FV.push(VV.block);
        for (const VV of fV.unlocks) FV.push(VV, cV(VV));
        fV.reward && FV.push(fV.reward);
        for (const {
            item: VV
          }
          of null !== (kV = null === (lV = fV.charge) || void 0 === lV ? void 0 : lV.items) && void 0 !== kV ? kV : []) {
          var kV, lV;
          FV.push(VV)
        }
      }
      return {
        message: VV,
        itemNames: GV([...new Set(FV)])
      }
    }
    const sg = "baf2MultiblockGuide";
    const Ng = new Map;
    const zg = function(VV, GV, FV, iV) {
      let {
        localPlayerId: lV
      } = iV;
      const fV = new VK,
        KV = new ZM,
        IV = new xM,
        dV = new HM(IV),
        XV = (VV, GV) => {
          GV ? dV.observe(VV) : dV.unobserve(VV)
        },
        MV = new PM,
        LV = new NM(XV),
        jV = VV => LV.covers(VV),
        RV = new jL;
      let eV;
      const gV = new of(((VV, GV) => {
          eV.sendMessageToServer(VV, GV)
        })),
        YV = () => {
          gV.send("baf2QuestBookRequest", null)
        },
        oV = VV => {
          gV.send(mV, VV)
        },
        OV = VV => function(VV, GV, FV) {
          const kV = {};
          for (const iV of FV) {
            let FV = Ng.get(iV);
            void 0 === FV && (FV = VV.getItemStat(GV, iV, "displayName"), Ng.set(iV, FV)), kV[iV] = FV
          }
          return kV
        }(eV, lV, VV),
        qV = new ci(YV),
        AV = new BL((() => li.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        TV = new Kd(gV, qV, AV),
        cV = new JL,
        aV = new Pg(AV),
        BV = new Hg((VV => {
          AV.show(VV, VV.baf2ToastMs)
        })),
        CV = new HL(XV),
        UV = new Le(CV),
        JV = new Mf,
        EV = new Ee,
        uV = new rf,
        rV = new hL({
          read: () => !1 !== ng.j.getItem(sg),
          write: VV => {
            ng.j.setItem(sg, VV)
          }
        }),
        ZV = new tj(rV),
        WV = new Tj(rV),
        vV = new xj(rV, (VV => function(VV, GV) {
          const FV = EK(GV.w, GV.h, GV.d),
            kV = new Uint8Array(FV);
          for (let iV = 0; iV < FV; iV++) {
            const FV = gj(VV, vF(GV, nF(GV, iV)));
            kV[iV] = null === FV ? 0 : DK(FV)
          }
          return kV
        }(eV, VV)), oV),
        HV = new sj(rV, oV),
        nV = new Hj,
        xV = (VV, GV) => {
          let [FV, kV, iV] = VV;
          nV.answered(GV) || AV.show({
            baf2ToastText: [(0, SV.Qc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: FV,
                h: kV,
                d: iV
              }
            }, SV.s.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      vV.onSizeNotTaken(xV), HV.onSizeNotTaken(xV);
      const sV = new hj,
        NV = new mR(rV),
        hV = new CR,
        QV = new HR(hV),
        VG = new Fe,
        FG = new je,
        kG = new Ae(FG),
        iG = new Je(FG),
        KG = FG.lookSource(),
        yG = new be({
          handles: VV => KG.handles(VV) || VV === PV,
          line: (VV, GV) => VV === PV ? function(VV, GV, FV) {
            var kV;
            const iV = bV(null === (kV = GV.at(FV)) || void 0 === kV ? void 0 : kV.item);
            return null === iV ? {
              key: `${se}lookFarmEmpty`
            } : {
              key: VV.blockIdToBlockName(VV.getBlockId(FV[0], FV[1], FV[2])).endsWith("|Running") ? `${se}lookFarmRunning` : `${se}lookFarmWaiting`,
              keys: {
                mob: zV(iV)
              }
            }
          }(eV, CV, GV) : KG.line(VV, GV),
          version: () => KG.version() + CV.version()
        }, (VV => pj(rV.all(), VV, (VV => gj(eV, VV)))), (() => qV.get().tier)),
        IG = new RR,
        dG = new dg,
        MG = new eg,
        LG = eg.blade(),
        jG = new Ag,
        RG = new rL,
        eG = new Bg,
        YG = new og,
        wG = new wg;
      let oG = -1 / 0,
        OG = -1 / 0,
        tG = -1 / 0;
      const AG = () => {
          gV.send(GG, {
            baf2IslandsAction: "close"
          }), tG = Date.now()
        },
        TG = [];

      function cG(VV) {
        var GV, FV, kV, iV, lV, fV, yV;
        "core" === (null === (GV = KV.get()) || void 0 === GV ? void 0 : GV.kind) && "core" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && gV.send(wV, {
          baf2CoreAction: "close"
        }), "power" === (null === (FV = KV.get()) || void 0 === FV ? void 0 : FV.kind) && "power" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && gV.send("baf2PowerClose", null), "water" === (null === (kV = KV.get()) || void 0 === kV ? void 0 : kV.kind) && "water" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && gV.send(lG.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (iV = KV.get()) || void 0 === iV ? void 0 : iV.kind) && "terminal" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && gV.send(fG, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (lV = KV.get()) || void 0 === lV ? void 0 : lV.kind) && "islands" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && AG();
        const IV = FG.getStatus();
        "collider" === (null === (fV = KV.get()) || void 0 === fV ? void 0 : fV.kind) && "collider" !== (null === VV || void 0 === VV ? void 0 : VV.kind) && IV && gV.send(XG, {
          baf2ColAt: IV.baf2ColAt,
          baf2ColAction: "close"
        });
        const dV = VV => "reactor" === VV || "battery" === VV;
        if (dV(null === (yV = KV.get()) || void 0 === yV ? void 0 : yV.kind) && !dV(null === VV || void 0 === VV ? void 0 : VV.kind)) {
          var XV, MV, LV;
          const VV = "reactor" === (null === (XV = KV.get()) || void 0 === XV ? void 0 : XV.kind) ? null === (MV = vV.get()) || void 0 === MV ? void 0 : MV.status.baf2RxAt : null === (LV = HV.get()) || void 0 === LV ? void 0 : LV.status.baf2BatAt;
          VV && oV(DV(VV, "close"))
        }
        "quests" === (null === VV || void 0 === VV ? void 0 : VV.kind) && YV(), KV.set(VV), null === VV && cV.release()
      }

      function pG() {
        (0, ii.m)(), cG(null)
      }
      let aG = new Set,
        BG = !1;
      const mG = {
        onCreate: VV => {
          eV = VV, eV.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const GV of gG) {
            const VV = qG[GV].inputSlots ? RK(fV) : MK(GV, fV, JV, gV);
            TG.push((0, Fi.f)(GV, VV))
          }
          TG.push((0, ii.Q)((0, kV.createElement)(kV.Fragment, null, (0, kV.createElement)(hM, {
            controller: LV
          }), (0, kV.createElement)(sL, {
            store: CV
          }), (0, kV.createElement)(Vg, {
            store: yG
          }), (0, kV.createElement)(pL, {
            store: qV
          }), (0, kV.createElement)(CL, {
            store: AV
          }), (0, kV.createElement)(EL, {
            store: cV
          }), (0, kV.createElement)(WL, {
            store: RG
          }), (0, kV.createElement)(bj, {
            store: sV
          }), (0, kV.createElement)(UR, {
            store: hV
          })), {
            content: (0, kV.createElement)(WM, {
              requests: gV,
              store: KV,
              power: JV,
              water: uV,
              reactor: vV,
              battery: HV,
              collider: FG,
              terminal: EV,
              quests: qV,
              tutorial: TV,
              close: ii.o,
              leave: () => {
                cV.dropHeld(), (0, ii.m)()
              },
              askIslands: () => {
                tG = -1 / 0, oG = Date.now(), gV.send(GG, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, ii.m)(), Ki.f.openPage(GF.j.SOCIAL)
              },
              showCore: VV => {
                cG({
                  kind: "core",
                  core: VV
                }), gV.send(wV, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              cG(null)
            }
          })), TG.push((0, ki.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              cG({
                kind: "quests"
              }), (0, ii.C)()
            }
          })), TG.push(function(VV, GV) {
            let FV = null,
              kV = () => {};
            const iV = GV => {
              var iV;
              let {
                tutorial: lV,
                tutorialKnown: fV
              } = GV;
              (null === (iV = FV) || void 0 === iV ? void 0 : iV.tutorial) === lV && FV.tutorialKnown === fV || (FV = {
                tutorial: lV,
                tutorialKnown: fV
              }, kV = (0, ki.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: ld[lV],
                icon: {
                  kind: "icon",
                  name: kd[lV]
                },
                iconOnly: !0,
                disabled: !fV,
                className: "Baf2TutorialButton",
                onClick: () => {
                  VV.next()
                }
              }))
            };
            iV(GV.get());
            const lV = oi.i.subscribe(qi, iV);
            return () => {
              oi.i.unsubscribe(lV), kV()
            }
          }(TV, qV)), BG = !1, TG.push((0, Xl.i)((() => {
            null !== Eg && rg(Eg)
          }))), TG.push(Zg()), TG.push(Si()), TG.push(function(VV) {
            const GV = Ug(VV),
              FV = oi.i.subscribe(qi, (VV => {
                Cg.follow(VV, GV)
              }));
            return () => {
              oi.i.unsubscribe(FV), Cg.clear()
            }
          }(eV)), TG.push(function() {
            const VV = document.documentElement,
              GV = (0, eL.c)(".InvenBodyRight", [], (() => {
                const GV = document.querySelector(".InvenBodyRight");
                GV && VV.style.setProperty("--baf2-backpack-width", `${GV.offsetWidth}px`)
              }));
            return () => {
              GV(), VV.style.removeProperty("--baf2-backpack-width")
            }
          }()), TG.push(function() {
            const VV = document.documentElement;
            return VV.classList.add(mg), () => {
              VV.classList.remove(mg)
            }
          }()), TG.push((() => {
            dV.dispose(), IV.dispose()
          })), RV.start(eV), TG.push((() => {
            RV.dispose(), jG.dispose(), UV.dispose()
          }))
        },
        onClose: () => {
          (0, Oi.r)([]), Wi = null, Zi = new Set, Eg = null, (0, Oi.o)(new Map), Ng.clear();
          for (const VV of TG) VV();
          qV.dispose(), yG.dispose(), AV.dispose(), cV.dispose(), IG.dispose(), dG.dispose(eV), ZV.dispose(eV), WV.dispose(eV), NV.dispose(eV), QV.dispose(eV), hV.dispose(), VG.dispose(), rV.dispose(), vV.dispose(), HV.dispose(), sV.dispose(), MG.dispose(), LG.dispose(), RG.dispose(), kG.dispose(eV), iG.dispose(eV), FG.dispose(), eG.dispose()
        },
        onAfterRender: (VV, GV) => {
          var FV, kV, iV;
          try {
            RV.onAfterRender(GV)
          } catch (IV) {
            console.error("Error drawing BAF2 belt items", IV)
          }
          try {
            jG.onAfterRender(eV, lV)
          } catch (IV) {
            console.error("Error drawing BAF2 jet flames", IV)
          }
          BG || (BG = !0, gV.send("baf2ClientReady", null));
          const fV = eV.getPositionView(lV);
          LV.onAfterRender(GV, fV, MV), CV.onAfterRender(GV, fV, MV, jV), dV.run(MV), IG.onAfterRender(eV, fV), dG.onAfterRender(eV, fV), UV.onAfterRender(eV, fV), ZV.onAfterRender(eV, fV), WV.onAfterRender(eV, lV, fV), NV.onAfterRender(eV, lV, fV), QV.onAfterRender(eV, lV), VG.onAfterRender(eV, fV), qV.onPlayerY(fV[1]), kG.onAfterRender(eV), iG.onAfterRender(eV, lV, fV);
          const yV = eV.getTargetedBlock();
          yG.onAfterRender(eV, lV, null !== (FV = null === yV || void 0 === yV ? void 0 : yV.sZ) && void 0 !== FV ? FV : 0, null !== (kV = null === yV || void 0 === yV ? void 0 : yV.position) && void 0 !== kV ? kV : null), eG.onAfterRender(eV, GV), BV.onMining(function(VV, GV) {
            var FV, kV;
            const iV = VV.getMiningBlock();
            if (!iV) return null;
            const lV = (0, pV.j)(VV.getBlockId(iV[0], iV[1], iV[2])),
              fV = null !== (FV = null === (kV = VV.uE(GV)) || void 0 === kV ? void 0 : kV.name) && void 0 !== FV ? FV : null,
              KV = VV.getItemStat(GV, lV.split("|")[0], "harvestLevel");
            return {
              block: lV,
              x: iV[0],
              y: iV[1],
              z: iV[2],
              held: fV,
              level: KV
            }
          }(eV, lV), eV.isMining(), performance.now()), "dropMap" === (null === (iV = KV.get()) || void 0 === iV ? void 0 : iV.kind) && Tk(fV[1]) && pG()
        },
        onPlayerChangeBlock: (VV, GV, FV, kV, iV, fV) => {
          VV === lV && function(VV, GV, FV, kV, iV, lV, fV) {
            const KV = Yg(lV, fV, VV.isPlayerCrouching(GV));
            if (null === KV) return;
            if (VV.tM(FV, kV, iV, KV), !VV.getClientOption(GV, "canPickUpItems")) return;
            const yV = zG[KV.split("|")[0]];
            var IV, dV, XV;
            void 0 !== yV && (IV = VV.getInventoryItems(), dV = yV, XV = QL.h.maxItemStackSize, VV.getInventoryFreeSlotCount(GV) > 0 || IV.some((VV => null !== VV && VV.name === dV && null !== VV.amount && VV.amount < XV))) && VV.playSound(GV, (0, vg.h)("pickUp"), .5, 1)
          }(eV, VV, GV, FV, kV, iV, fV)
        },
        onPlayerAltAction: (VV, GV, FV, kV, iV) => {
          var fV, KV;
          if (!eV.getClientOption(lV, "canPickUpItems")) return;
          const yV = null !== (fV = null === (KV = eV.uE(lV)) || void 0 === KV ? void 0 : KV.name) && void 0 !== fV ? fV : null,
            IV = function(VV, GV) {
              const FV = VV.split("|")[0];
              return tV(FV) && GV !== xk && "Sky Pack" !== GV ? FV : null
            }(iV, yV);
          if (null !== IV) return void(YG.tap(IV, performance.now()) && Jg(eV, lV, IV, qV));
          if (!Bk(yV)) return;
          const dV = wG.isNewPress(performance.now()),
            XV = function(VV, GV, FV) {
              return !Bk(GV) || FV ? null : Zk(VV)
            }(iV, yV, eV.isPlayerCrouching(lV));
          null !== XV && dV && eV.tM(GV, FV, kV, XV)
        },
        onPlayerAttemptAltAction: (VV, GV, FV, kV, iV) => {
          if (function(VV, GV, FV, kV, iV) {
              "Workbench" === kV.split("|")[0] && VV.getClientOption(FV, "canCraft") && (Cg.open("Workbench", iV.get(), Ug(VV)), GV.send("baf2WorkbenchOpened", null))
            }(eV, gV, lV, iV, qV), Wg(eV, lV, iV)) return "preventAction";
          aV.onAltAction(eV, lV, iV)
        },
        onReceivedMessageFromServer: (VV, GV) => {
          if ("baf2MachineStatus" === VV) {
            var FV, kV, iV, IV, dV, XV, MV, jV, YV, wV, oV, tV, TV, pV, aV, BV;
            const VV = GV,
              lV = VV.baf2MachineTaught;
            fV.set(VV.baf2MachinePos, {
              status: VV.baf2MachineStatus,
              power: null !== (FV = VV.baf2MachinePower) && void 0 !== FV ? FV : null,
              opLeftMs: null !== (kV = VV.baf2MachineOpLeftMs) && void 0 !== kV ? kV : null,
              dug: VV.baf2MachineYield ? {
                item: VV.baf2MachineYield,
                name: OV([VV.baf2MachineYield])[VV.baf2MachineYield]
              } : null,
              powerCap: null !== (iV = VV.baf2MachinePowerCap) && void 0 !== iV ? iV : null,
              powerRates: null !== (IV = VV.baf2MachinePowerRates) && void 0 !== IV ? IV : null,
              coupled: !0 === VV.baf2MachineCoupled,
              couplerLevel: null !== (dV = VV.baf2MachineCoupler) && void 0 !== dV ? dV : 1,
              taught: lV,
              taughtName: lV ? OV([lV])[lV] : null,
              tier: null !== (XV = VV.baf2MachineTier) && void 0 !== XV ? XV : null,
              input: null !== (MV = VV.baf2MachineInput) && void 0 !== MV ? MV : null,
              inertCoupler: null !== (jV = VV.baf2MachineInertCoupler) && void 0 !== jV ? jV : null,
              inputShort: null !== (YV = VV.baf2MachineInputShort) && void 0 !== YV ? YV : null,
              field: null !== (wV = VV.baf2MachineField) && void 0 !== wV ? wV : null,
              noSeeds: !0 === VV.baf2MachineNoSeeds,
              doubleRelay: !0 === VV.baf2MachineDoubleRelay,
              fuelFed: !0 === VV.baf2MachineFuelFed,
              fuelFeeds: !0 === VV.baf2MachineFuelFeeds,
              coreFull: !0 === VV.baf2MachineCoreFull,
              waterUnpowered: !0 === VV.baf2MachineWaterUnpowered,
              powerShort: !0 === VV.baf2MachinePowerShort,
              powerWait: !0 === VV.baf2MachinePowerWait,
              reactorPowered: !0 === VV.baf2MachineReactorPowered,
              fuelLeftMs: null !== (oV = VV.baf2MachineFuelLeftMs) && void 0 !== oV ? oV : null,
              burning: null !== (tV = VV.baf2MachineBurning) && void 0 !== tV ? tV : null,
              fuelKeep: null !== (TV = VV.baf2MachineFuelKeep) && void 0 !== TV ? TV : null,
              water: null !== (pV = VV.baf2MachineWater) && void 0 !== pV ? pV : null,
              farm: null !== (aV = VV.baf2MachineFarm) && void 0 !== aV ? aV : null,
              cryo: null !== (BV = VV.baf2MachineCryo) && void 0 !== BV ? BV : null
            })
          } else if ("baf2StationOpen" === VV) {
            const VV = GV.baf2Station;
            YG.consumeServerOpen(VV, performance.now()) || Jg(eV, lV, VV, qV)
          } else if ("baf2Power" === VV) {
            const VV = GV;
            JV.set(VV), VV.baf2PowerOpen && (cG({
              kind: "power"
            }), (0, ii.C)())
          } else if (VV === lG.A) {
            const VV = GV;
            uV.set(VV), VV.baf2WaterOpen && (cG({
              kind: "water"
            }), (0, ii.C)())
          } else if ("baf2RxPlans" === VV) {
            var mV, DV, UV;
            const VV = GV;
            rV.YM(VV);
            const FV = new Set(VV.baf2RxPlanList.map((VV => {
              let [GV, FV, kV] = VV;
              return `${GV},${FV},${kV}`
            })));
            sV.retain(FV);
            const kV = null === (mV = KV.get()) || void 0 === mV ? void 0 : mV.kind,
              iV = "reactor" === kV ? null === (DV = vV.get()) || void 0 === DV ? void 0 : DV.status.baf2RxAt : "battery" === kV ? null === (UV = HV.get()) || void 0 === UV ? void 0 : UV.status.baf2BatAt : void 0;
            iV && aG.has(iV.join(",")) && !FV.has(iV.join(",")) && pG(), aG = FV
          } else if ("baf2RxStatus" === VV) {
            const VV = GV;
            vV.set(VV), VV.baf2RxOpen && (cG({
              kind: "reactor"
            }), (0, ii.C)())
          } else if ("baf2BatStatus" === VV) {
            const VV = GV;
            HV.set(VV), VV.baf2BatOpen && (cG({
              kind: "battery"
            }), (0, ii.C)())
          } else if ("baf2RxAlarm" === VV) sV.YM(GV);
          else if ("baf2Bomb" === VV) hV.YM(GV, eV.getPositionView(lV));
          else if ("baf2Fallout" === VV) VG.YM(GV);
          else if ("baf2ColBeams" === VV) FG.onBeams(GV);
          else if ("baf2ColStatus" === VV) {
            const VV = GV;
            var ZV, WV;
            if (FG.onStatus(VV), VV.baf2ColOpen) FG.onOpen(null !== (ZV = null === (WV = eV.uE(lV)) || void 0 === WV ? void 0 : WV.name) && void 0 !== ZV ? ZV : null), cG({
              kind: "collider"
            }), (0, ii.C)()
          } else if ("baf2Terminal" === VV) {
            const VV = GV;
            var SV;
            if (EV.apply(VV)) VV.baf2TermReset && (cG({
              kind: "terminal"
            }), (0, ii.C)());
            else "terminal" === (null === (SV = KV.get()) || void 0 === SV ? void 0 : SV.kind) && (KV.set(null), (0, ii.m)())
          } else if ("baf2Core" === VV) {
            var PV;
            const VV = GV;
            if (yV(!0 === VV.baf2CoreNuclear), function(VV, GV) {
                return "core" === (null === VV || void 0 === VV ? void 0 : VV.kind) && GV.baf2CoreTier > VV.core.message.baf2CoreTier
              }(KV.get(), VV)) return void(0, ii.m)();
            if (VV.baf2CoreRefresh && "core" !== (null === (PV = KV.get()) || void 0 === PV ? void 0 : PV.kind)) return;
            cG({
              kind: "core",
              core: xg(VV, OV)
            }), VV.baf2CoreRefresh || (0, ii.C)()
          } else if ("baf2WrenchUndo" === VV) {
            const {
              baf2WrenchPos: VV,
              baf2WrenchBlock: FV
            } = GV;
            eV.tM(VV[0], VV[1], VV[2], FV)
          } else if ("baf2Toast" === VV) {
            const VV = GV;
            nV.heard(performance.now(), VV.baf2ToastMs), AV.show(VV)
          } else if ("baf2Area" === VV) cV.arrive(GV, null !== KV.get());
          else if ("baf2Quest" === VV) {
            const VV = GV;
            yV(!0 === VV.baf2QuestNuclear), qV.set(VV, function(VV, GV) {
              var FV, kV, iV, lV, fV;
              const KV = [];
              for (const [, , dV, , , , , , XV, MV] of VV.baf2QuestSteps) null !== dV && KV.push(dV), KV.push(...null !== XV && void 0 !== XV ? XV : [], ...null !== MV && void 0 !== MV ? MV : []);
              VV.baf2QuestReward && KV.push(VV.baf2QuestReward);
              const yV = null === (FV = VV.baf2QuestSide) || void 0 === FV ? void 0 : FV[2][2];
              yV && KV.push(yV), KV.push(...null !== (kV = null === (iV = VV.baf2QuestSide) || void 0 === iV ? void 0 : iV[2][8]) && void 0 !== kV ? kV : [], ...null !== (lV = null === (fV = VV.baf2QuestSide) || void 0 === fV ? void 0 : fV[2][9]) && void 0 !== lV ? lV : []);
              for (const [dV] of null !== (IV = VV.baf2QuestAlso) && void 0 !== IV ? IV : []) {
                var IV;
                KV.push(dV)
              }
              return GV(KV)
            }(VV, OV)), rg(VV.baf2QuestTier)
          } else if ("baf2Route" === VV) ! function(VV, GV) {
            let {
              baf2RouteCells: FV,
              baf2RouteInto: kV
            } = GV;
            0 !== FV.length && kV ? VV.setRouteChevrons({
              cells: FV.map(((VV, GV) => {
                const [iV, , lV] = function(VV, GV, FV) {
                  const kV = FV + 1 < VV.length ? VV[FV + 1] : GV;
                  return [kV[0] - VV[FV][0], 0, kV[2] - VV[FV][2]]
                }(FV, kV, GV);
                return {
                  pos: VV,
                  way: [iV, lV]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : VV.setRouteChevrons(null)
          }(eV, GV);
          else if ("baf2QuestBook" === VV) qV.setBook(GV);
          else if ("baf2Stalls" === VV) LV.set(GV.baf2StallCells);
          else if (VV === lF.i) RV.onMoves(GV);
          else if (VV === lF.e) RV.onLines(GV);
          else if ("baf2Labels" === VV) CV.YM(GV);
          else if ("baf2DropMap" === VV) cG({
            kind: "dropMap",
            dropMap: GV
          }), (0, ii.C)();
          else if ("baf2Islands" === VV) {
            var xV, NV;
            const VV = GV;
            if (gV.syncIslandEdits(VV.baf2IslandsAnswered), !VV.baf2IslandsOpen && "islands" !== (null === (xV = KV.get()) || void 0 === xV ? void 0 : xV.kind)) return;
            if (VV.baf2IslandsOpen) {
              var zV, bV;
              const GV = Ki.f.stack(),
                FV = "other" !== (dG = {
                  askedAtMs: oG,
                  reaskedAtMs: OG,
                  nowMs: Date.now(),
                  panel: null !== (zV = null === (bV = KV.get()) || void 0 === bV ? void 0 : bV.kind) && void 0 !== zV ? zV : null,
                  inGameMenu: (0, yi.x)(GV),
                  everythingMenu: (0, yi.l)(GV, GF.j.SHOP) ? "shop" : (0, yi.i)(GV) ? "other" : null,
                  focusInvite: void 0 !== VV.baf2IslandsFocusInvite
                }).everythingMenu && (!!dG.focusInvite || "islands" === dG.panel && "clientGame" === dG.inGameMenu || !(dG.nowMs - dG.reaskedAtMs < ti.b) && (dG.nowMs - dG.askedAtMs < ti.b ? "core" === dG.panel && "clientGame" === dG.inGameMenu && null === dG.everythingMenu : "shop" === dG.everythingMenu || null === dG.inGameMenu));
              if (oG = -1 / 0, OG = -1 / 0, !FV) return void AG()
            }
            const FV = (fG = VV.baf2IslandsOpen, KG = "islands" === (null === (NV = KV.get()) || void 0 === NV ? void 0 : NV.kind), yG = tG, IG = Date.now(), fG && !KG && IG - yG < ti.b);
            var QV;
            if (cG({
                kind: "islands",
                islands: VV,
                arrivedAtMs: Date.now(),
                backToCore: LI(KV.get())
              }), FV && (tG = -1 / 0, OG = Date.now(), gV.send(GG, {
                baf2IslandsAction: "open"
              })), VV.baf2IslandsOpen) "clientGame" !== (null === (QV = Ki.f.topDialog()) || void 0 === QV ? void 0 : QV.menu) && (0, fi.g)(), (0, ii.C)()
          } else if ("baf2CoopTransfer" === VV) {
            var kG;
            const VV = GV;
            VV.baf2TransferOn ? (cG({
              kind: "transfer",
              transfer: VV,
              arrivedAtMs: Date.now()
            }), (0, ii.C)()) : "transfer" === (null === (kG = KV.get()) || void 0 === kG ? void 0 : kG.kind) && (0, ii.m)()
          } else if ("baf2IslandLeft" === VV) {
            var iG;
            cV.dropHeld(), null !== KV.get() && pG(), "inventory" === (null === (iG = Ki.f.topDialog()) || void 0 === iG ? void 0 : iG.menu) && (0, fi.g)()
          } else "baf2Arc" === VV ? MG.YM(eV, GV) : "baf2Blade" === VV ? LG.onBlade(eV, GV) : "baf2JetFlame" === VV ? jG.YM(eV, GV) : "baf2GearPower" === VV && RG.YM(GV);
          var fG, KG, yG, IG, dG
        }
      };
      return mG
    }
  },
  65355: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => fV,
      f: () => KV
    });
    var kV = FV(169),
      iV = FV(39271),
      lV = FV(6317);

    function fV(VV) {
      const GV = (0, lV.b)(VV);
      return (0, kV.Db)(VV, void 0 === GV ? void 0 : (0, iV.displayNameOf)(GV))
    }

    function KV(VV, GV) {
      return VV(fV(GV))
    }
  },
  65386: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      const kV = new Set,
        iV = new ResizeObserver(FV),
        lV = () => {
          const GV = new Set(document.querySelectorAll(VV));
          let lV = !1;
          for (const VV of kV) GV.has(VV) || (iV.unobserve(VV), kV.delete(VV), lV = !0);
          for (const VV of GV) kV.has(VV) || (iV.observe(VV), fV.observe(VV, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), kV.add(VV));
          lV && FV()
        },
        fV = new MutationObserver((GV => {
          GV.some((VV => "attributes" === VV.type)) && FV(), GV.some((GV => function(VV, GV, FV) {
            if ("childList" !== VV.type) return !1;
            for (const kV of VV.addedNodes)
              if (kV instanceof Element && (kV.matches(GV) || kV.querySelector(GV))) return !0;
            for (const kV of VV.removedNodes)
              if (kV instanceof Element)
                for (const VV of FV)
                  if (kV.contains(VV)) return !0;
            return !1
          }(GV, VV, kV))) && lV()
        }));
      fV.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const KV of GV) iV.observe(KV);
      return window.addEventListener("resize", FV), lV(), FV(), () => {
        iV.disconnect(), fV.disconnect(), window.removeEventListener("resize", FV)
      }
    }
    FV.d(GV, {
      c: () => kV
    })
  },
  65357: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => lV,
      f: () => KV,
      i: () => fV
    });
    var kV = FV(1199);
    const iV = "(max-height: 420px), (max-width: 650px)";

    function lV() {
      return (0, kV.c)(iV)
    }

    function fV(VV) {
      return (0, kV.j)(iV, VV)
    }

    function KV() {
      return (0, kV.f)(iV)
    }
  },
  65393: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => jV
    });
    var kV = FV(948),
      iV = FV(54005);
    const lV = 1.2,
      fV = {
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
        Yy: .5,
        OFV: !1
      },
      KV = {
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
        Yy: .5,
        OFV: !1
      },
      yV = {
        physicsBodyDimensions: {
          width: kV.h.yj,
          height: kV.h.Ij
        },
        hitBoxDimensions: {
          width: kV.h.yj + .4,
          height: kV.h.Ij + .6
        },
        eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
        rideHeight: kV.h.Ij - .3,
        Yy: .5,
        OFV: !1
      },
      IV = {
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
        Yy: .5,
        OFV: !1
      },
      dV = {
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
        Yy: .5,
        OFV: !1
      },
      XV = {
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
        Yy: .5,
        OFV: !1
      },
      MV = {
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
        Yy: .5,
        OFV: !1
      },
      LV = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: iV.b.Yy,
          OFV: !0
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        Camel: {
          modelScale: lV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Cave Golem": fV,
        "Draugr Zombie": {
          ...yV,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": yV,
        "Frost Golem": fV,
        "Frost Zombie": {
          ...yV,
          defaultPose: "zombie"
        },
        "Frost Skeleton": yV,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          Yy: .5,
          OFV: !1
        },
        Wolf: IV,
        Bear: dV,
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
          Yy: .5,
          OFV: !1
        },
        Stag: XV,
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
          Yy: .5,
          OFV: !1
        },
        Gorilla: MV,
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
          Yy: .5,
          OFV: !1
        },
        "Draugr Huntress": yV,
        "Magma Golem": fV,
        "Spirit Golem": fV,
        "Spirit Wolf": IV,
        "Spirit Bear": dV,
        "Spirit Stag": XV,
        "Spirit Gorilla": MV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: kV.h.yj,
            height: kV.h.Ij
          },
          hitBoxDimensions: {
            width: kV.h.yj + .4,
            height: kV.h.Ij + .6
          },
          eyeHeight: kV.h.Ij * kV.h.playerEyeToHeightRatio,
          rideHeight: kV.h.Ij - .1,
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        Zombie: {
          ...yV,
          defaultPose: "zombie"
        },
        Skeleton: yV,
        Mummy: {
          ...yV,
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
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
          Yy: .5,
          OFV: !1
        },
        "Iron Guardian": KV,
        "Gold Guardian": KV,
        "Diamond Guardian": KV,
        "Moonstone Guardian": KV,
        "Iron Goofy Golem": KV,
        "Gold Goofy Golem": KV,
        "Diamond Goofy Golem": KV,
        "Moonstone Goofy Golem": KV,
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
          Yy: .5,
          OFV: !1
        }
      };

    function jV(VV) {
      return LV[VV]
    }
  },
  9951: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV
    });
    const kV = {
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
for (const VV in modules) Object.freeze(modules[VV]);