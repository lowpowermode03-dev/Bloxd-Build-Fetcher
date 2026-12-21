export const id = 12;
export const ids = [12];
export const modules = {
  38831: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      f: () => pE
    });
    const uE = new Map;

    function OE(EE) {
      var mE;
      return null === EE ? null : null !== (mE = uE.get(EE)) && void 0 !== mE ? mE : null
    }

    function pE(EE, mE) {
      return uE.set(EE, mE), () => {
        uE.get(EE) === mE && uE.delete(EE)
      }
    }
  },
  64611: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE
    });
    var uE = XE(44823);
    const OE = [0, 0, 0];
    class pE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE;
        this.pool = EE, this.origin = mE, this.count = 0, this.free = []
      }
      take() {
        var EE;
        const mE = null !== (EE = this.free.pop()) && void 0 !== EE ? EE : this.count++;
        return mE >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, mE + 1)), this.hide(mE), mE
      }
      release(EE) {
        this.hide(EE), this.free.push(EE)
      }
      write(EE, mE, XE, OE) {
        const {
          records: pE
        } = this.pool, {
          origin: lE
        } = this, UE = EE * uE.e;
        pE[UE] = mE - lE[0], pE[UE + 1] = XE - lE[1], pE[UE + 2] = OE - lE[2], pE[UE + uE.h] = 0, this.pool.markDirty(EE)
      }
      hide(EE) {
        this.pool.records[EE * uE.e + uE.h] = 1, this.pool.markDirty(EE)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class lE {
      constructor(EE, mE, XE) {
        this.api = EE, this.model = mE, this.initialCapacity = XE, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(EE) {
        let mE = this.kinds.get(EE);
        if (void 0 === mE) {
          const XE = this.api.createInstancePool({
            ...this.model,
            item: EE
          }, this.initialCapacity);
          null === XE || void 0 === XE || XE.setOrigin(this.origin[0], this.origin[1], this.origin[2]), mE = XE && new pE(XE, this.origin), this.kinds.set(EE, mE)
        }
        return mE
      }
      follow(EE) {
        const {
          origin: mE
        } = this;
        if (Math.abs(EE[0] - mE[0]) <= 512 && Math.abs(EE[1] - mE[1]) <= 512 && Math.abs(EE[2] - mE[2]) <= 512) return !1;
        mE[0] = Math.floor(EE[0]), mE[1] = Math.floor(EE[1]), mE[2] = Math.floor(EE[2]);
        for (const XE of this.kinds.values()) null === XE || void 0 === XE || XE.pool.setOrigin(mE[0], mE[1], mE[2]);
        return !0
      }
      commit() {
        for (const EE of this.kinds.values()) null === EE || void 0 === EE || EE.commit()
      }
      dispose() {
        for (const EE of this.kinds.values()) null === EE || void 0 === EE || EE.dispose();
        this.kinds.clear()
      }
    }
  },
  64585: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      default: () => nP
    });
    var uE = XE(86);
    const OE = [{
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
      pE = 10;
    let lE = !0;

    function UE() {
      return lE
    }

    function DE(EE) {
      lE = EE
    }
    const qE = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function CE() {
      return lE ? OE.length : pE
    }

    function IE(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = OE[EE - 1]) || void 0 === XE ? void 0 : XE.reactorTier) && void 0 !== mE ? mE : 0
    }

    function cE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IE(EE) > 0;
      return XE && !lE ? "hidden" : EE <= mE ? "open" : XE ? mE < 5 ? "hidden" : mE < pE ? "teaser" : "locked" : "locked"
    }

    function LE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: uE,
        n: OE
      } = AE(EE);
      return {
        key: mE[uE],
        params: {
          [uE]: XE ? String(OE) : OE
        }
      }
    }
    const ME = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function eE(EE, mE) {
      return IE(EE) > 0 && mE < pE
    }

    function AE(EE) {
      const mE = IE(EE);
      if (mE > 0) return {
        kind: "atomic",
        n: mE,
        short: `A${mE}`
      };
      const XE = function(EE) {
        return EE >= 6 && EE <= 10 ? EE - 6 + 1 : 0
      }(EE);
      return XE > 0 ? {
        kind: "stage",
        n: XE,
        short: `S${XE}`
      } : {
        kind: "tier",
        n: EE,
        short: String(EE)
      }
    }

    function PE(EE) {
      return OE[Math.max(1, Math.min(EE, OE.length)) - 1]
    }

    function oE(EE, mE) {
      return EE < mE ? function(EE) {
        var mE;
        return null !== (mE = OE[EE]) && void 0 !== mE ? mE : null
      }(EE) : null
    }
    const JE = "baf2CoreRequest";

    function TE(EE) {
      var mE;
      return null !== (mE = EE.baf2CoreOpen) && void 0 !== mE ? mE : pE
    }
    const yE = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function bE(EE) {
      return yE.includes(EE)
    }
    const HE = (EE, mE) => mE.map((mE => [mE, [EE]])),
      hE = Object.fromEntries([...HE("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...HE("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...HE("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...HE("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...HE("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...HE("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...HE("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...HE("Parts Bench", ["Focus Lens"]), ...HE("Machine Bench", ["Laser", "Collider"]), ...HE("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...HE("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...HE("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...HE("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...HE("Tool Bench", ["Mob Cage"]), ...HE("Tool Bench", ["Pocket Terminal"]), ...HE("Tool Bench", ["Comet Beacon"]), ...HE("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function jE(EE) {
      var mE;
      return null !== (mE = hE[EE]) && void 0 !== mE ? mE : ["Workbench"]
    }

    function zE(EE) {
      return jE(EE)[0]
    }
    OE.slice(1).map(((EE, mE) => `Core Tier ${mE+2}`));
    var QE = XE(9704);
    const SE = ["on", "hud", "off"];

    function iE(EE) {
      return "on" === EE
    }
    const sE = "baf2RxRequest";

    function RE(EE, mE) {
      for (var XE = arguments.length, uE = new Array(XE > 2 ? XE - 2 : 0), OE = 2; OE < XE; OE++) uE[OE - 2] = arguments[OE];
      return {
        baf2RxAt: [EE[0], EE[1], EE[2]],
        baf2RxVerb: mE,
        baf2RxArgs: uE
      }
    }
    const BE = 2,
      fE = 4,
      KE = 8,
      gE = 16,
      WE = 32,
      xE = 64,
      NE = 128,
      FE = 256,
      wE = 512;
    var GE = XE(460);
    const vE = "Mob Farm",
      nE = {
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
      VE = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      YE = {
        1: 20,
        2: 60,
        3: 120
      },
      kE = "Caged ",
      rE = " Spawner Block";

    function ZE(EE) {
      return `lifeform:${(0,GE.ld)(EE)}`
    }

    function dE(EE) {
      if (!EE) return null;
      if (EE.startsWith(kE)) {
        const mE = EE.slice(6);
        return VE.includes(mE) ? mE : null
      }
      if (EE.endsWith(rE)) {
        const mE = EE.slice(0, -14);
        return void 0 !== nE[mE] ? mE : null
      }
      return null
    }

    function aE(EE) {
      return !0 === EE.mobFarm
    }

    function tE(EE, mE) {
      return YE[nE[mE]] * EE.opMs / 1e3
    }
    const Em = new Map;
    const mm = "baf2IslandsRequest",
      Xm = "baf2CoopRequest";

    function um(EE) {
      const mE = OE.findIndex((mE => mE.unlocks.includes(EE)));
      return mE < 0 ? 1 : mE + 1
    }

    function Om(EE) {
      return Math.floor(EE).toLocaleString("en-US")
    }
    var pm = XE(64596);
    const lm = "baf2TerminalRequest";

    function Um(EE, mE) {
      const XE = "number" === typeof EE ? EE : "one" === EE ? 1 : "stack" === EE ? 99 : mE;
      return Math.min(mE, XE)
    }
    const Dm = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function qm(EE) {
      return [0, 1, 2, 3].map((mE => 0 !== (EE & 1 << mE)))
    }

    function Cm(EE) {
      const mE = [];
      for (let XE = 8; XE + 2 < EE.length; XE += 3) mE.push([EE[XE], EE[XE + 1], EE[XE + 2]]);
      return {
        focus: [EE[0], EE[1], EE[2]],
        lasers: qm(EE[3]),
        open: qm(EE[4]),
        live: qm(EE[5]),
        on: 1 === EE[6],
        state: Dm[EE[7]],
        blockers: mE
      }
    }
    const Im = "baf2ColRequest",
      cm = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Lm = [{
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
    const Mm = "Biomass",
      em = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Am(EE) {
      return {
        input: Mm,
        inputAmount: 1,
        output: EE,
        outputAmount: 1
      }
    }
    const Pm = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      om = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Jm = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Tm = function(EE, mE) {
        return {
          input: EE,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: mE,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      ym = function(EE, mE) {
        return {
          ...Tm(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      bm = om.map((EE => ym(EE, "Biomass", 2))),
      Hm = {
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
          recipes: [Tm("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Tm("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Tm("Raw Gold", "Gold Grit", 2), Tm("Messy Stone", "Sand"), Tm("Gravel", "Sand"), Tm("Raw Voltite", "Voltite Dust", 2), Tm("Moonstone", "Moonstone Dust", 4), Tm("Wheat Seeds", "Fertiliser"), Tm("Raw Uranium", "Uranium Grit", 2), ym("Mossy Messy Stone", "Sand"), ...bm],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Tm("Iron Grit", "Iron Bar"), Tm("Copper Grit", "Copper Bar"), Tm("Gold Grit", "Gold Bar"), Tm("Raw Iron", "Iron Bar"), Tm("Raw Copper", "Copper Bar"), Tm("Raw Gold", "Gold Bar"), Tm("Sand", "Glass"), Tm("Messy Stone", "Stone"), ...GE.zc.map((EE => Tm(EE, "Charcoal", 1, 4))), Tm("Wheat", "Bread", 1, 2), ...om.map(((EE, mE) => ym(EE, Jm[mE])))],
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
          recipes: [Tm("Iron Bar", "Iron Plate"), Tm("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Tm("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Tm("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Tm("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Tm("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Tm("Raw Gold", "Gold Grit", 3), Tm("Raw Voltite", "Voltite Dust", 3), Tm("Messy Stone", "Sand", 2), Tm("Gravel", "Sand", 2), Tm("Moonstone", "Moonstone Dust", 6), Tm("Raw Uranium", "Uranium Grit", 3), ym("Mossy Messy Stone", "Sand", 2), ...bm],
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
          table: cm
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Tm("Coal", "Diamond", 1, 24), Tm("Voltite Dust", "Moonstone", 1, 12)],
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
        ...pm.i
      },
      hm = {
        Crusher: [Tm("Spent Pellet", "Glow Dust"), Tm("Wheat Seeds", "Biomass"), Tm("Wheat", "Biomass"), Tm("Dead Bush", "Biomass"), Tm("Dusk Moss", "Biomass"), Tm("Rotten Flesh", "Biomass"), Tm("Bone", "Biomass", 2)],
        "Shatter Mill": [Tm("Spent Pellet", "Glow Dust"), Tm("Wheat Seeds", "Biomass"), Tm("Wheat", "Biomass"), Tm("Dead Bush", "Biomass"), Tm("Dusk Moss", "Biomass"), Tm("Rotten Flesh", "Biomass"), Tm("Bone", "Biomass", 2), ...GE.zc.map((EE => Tm(EE, "Biomass")))],
        Smelter: [Tm("Biomass", "Fertiliser", 2)],
        Press: [Tm("Coal", "Graphite", 1, 4)]
      },
      jm = "Power Coupler",
      zm = "Advanced Coupler",
      Qm = "Nova Coupler",
      Sm = [{
        item: jm,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: zm,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Qm,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const im = new Map;

    function sm(EE) {
      var mE, XE;
      return null !== (mE = null !== (XE = EE.fuelSlot) && void 0 !== XE ? XE : EE.couplerSlot) && void 0 !== mE ? mE : null
    }

    function Rm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!EE.couplable) throw new Error(`${EE.kind} takes no Power Coupler`);
      let XE = im.get(EE);
      XE || (XE = [], im.set(EE, XE));
      let uE = XE[mE];
      if (!uE) {
        var OE;
        const {
          divisor: pE,
          powerPerS: lE
        } = Sm[mE - 1], UE = EE.opMs / pE, DE = void 0 !== EE.fluidMade || void 0 !== EE.cryoMade ? EE.powerPerOp : lE * UE / 1e3;
        uE = {
          ...EE,
          fuelSlot: null,
          couplerSlot: null !== (OE = sm(EE)) && void 0 !== OE ? OE : void 0,
          opMs: UE,
          powerPerOp: DE,
          coupled: !0
        }, mE > 1 && (uE = {
          ...uE,
          couplerLevel: mE
        }), XE[mE] = uE
      }
      return uE
    }
    const Bm = new Map;
    const fm = new Map;

    function Km(EE, mE) {
      if (null === mE || (XE = mE, !em.includes(XE))) return EE;
      var XE;
      let uE = fm.get(mE);
      return uE || (uE = {
        ...EE,
        recipes: [Am(mE)]
      }, fm.set(mE, uE)), uE
    }

    function gm(EE) {
      return !0 === EE.synth
    }
    const Wm = (EE, mE, XE, uE) => ({
        output: EE,
        outputAmount: mE,
        tier: XE,
        inputs: uE.map((EE => {
          let [mE, XE] = EE;
          return {
            item: mE,
            amount: XE
          }
        }))
      }),
      xm = Object.fromEntries([Wm("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Wm("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Wm("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Wm("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Wm("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Wm("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Wm("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Wm("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Wm("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Wm("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Wm("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Wm("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Wm("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Wm("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Wm("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Wm("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Wm("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Wm("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Wm("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Wm("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Wm("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Wm("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Wm("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Wm("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Wm("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Wm("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Wm("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Wm("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Wm("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Wm("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((EE => [EE.output, EE]))),
      Nm = new Map;

    function Fm(EE, mE) {
      let XE = Hm[EE];
      if (mE.atomic && (XE = function(EE) {
          const mE = hm[EE.kind];
          if (!mE) return EE;
          let XE = Bm.get(EE.kind);
          if (!XE) {
            const uE = new Set(mE.map((EE => EE.input))),
              OE = EE.recipes.filter((EE => !uE.has(EE.input)));
            XE = {
              ...EE,
              recipes: [...OE, ...mE]
            }, Bm.set(EE.kind, XE)
          }
          return XE
        }(XE)), XE.synth) return Km(XE, mE.taught);
      if (mE.coupled && XE.couplable) return Rm(XE, mE.level);
      const uE = XE.inputSlots && null !== mE.taught ? xm[mE.taught] : void 0;
      if (!uE) return XE;
      const OE = `${EE}|${uE.output}`;
      let pE = Nm.get(OE);
      return pE || (pE = {
        ...XE,
        bench: uE
      }, Nm.set(OE, pE)), pE
    }
    const wm = ["Diamond", "Moonstone"];

    function Gm(EE) {
      return new Set(EE.flatMap((EE => EE.bonus ? [EE.output, EE.bonus.item] : [EE.output])).filter((EE => !wm.includes(EE))))
    }
    const nm = Object.values(Hm).flatMap((EE => EE.recipes));
    Gm(nm.filter((EE => !0 !== EE.nuclear))), Gm([...nm.filter((EE => !0 === EE.nuclear)), ...Object.values(hm).flat()]);

    function Vm(EE) {
      return null === EE.inputSlot && void 0 === EE.inputSlots && void 0 === EE.powerMade && void 0 === EE.fluidMade && !EE.treeCutter && void 0 === EE.table
    }

    function Ym(EE) {
      return !0 === EE.treeCutter
    }
    const km = ["Voltite Cell"];

    function rm(EE) {
      var mE, XE;
      return null !== (mE = null === (XE = EE.fuels) || void 0 === XE ? void 0 : XE.some((EE => km.includes(EE)))) && void 0 !== mE && mE
    }
    const Zm = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(GE.zc.map((EE => [EE, 8e3]))),
        ...Object.fromEntries(GE.Pc.map((EE => [EE, 2e3]))),
        "Voltite Cell": 12e4
      },
      dm = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      am = {
        "Uranium Deposit": 4e3
      };

    function tm(EE) {
      var mE;
      return null !== (mE = Object.keys(dm).find((mE => dm[mE] === EE))) && void 0 !== mE ? mE : null
    }

    function EX(EE) {
      return Pm.includes(EE)
    }

    function mX(EE) {
      return !0 !== EE.nuclear || UE()
    }
    var XX = XE(452);
    var uX = XE(9775),
      OX = XE(9714),
      pX = XE(9784),
      lX = XE(9770);
    const UX = "Reactor Controller",
      DX = "Reactor Port",
      qX = "Battery Cell",
      CX = ["fuel", "water", "waste"],
      IX = {
        fuel: DX,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      cX = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      LX = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      MX = "Reactor Frame",
      eX = "Reactor Glass",
      AX = {
        edge: [MX],
        cap: [eX, DX],
        wall: [eX, DX],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [UX]
      },
      PX = {
        edge: [qX],
        cap: [qX],
        wall: [qX],
        inside: [qX],
        ctrl: [qX]
      },
      oX = ["edge", "cap", "wall", "inside"],
      JX = ["Reactor Slag"];

    function TX(EE) {
      return JX.includes(yX(EE))
    }

    function yX(EE) {
      const mE = EE.indexOf("|");
      return mE < 0 ? EE : EE.slice(0, mE)
    }

    function bX(EE) {
      return yX(EE) === UX ? "reactor" : null
    }

    function HX(EE) {
      return yX(EE) !== DX ? null : EE.endsWith("|Water") ? "water" : EE.endsWith("|Waste") ? "waste" : "fuel"
    }

    function hX(EE) {
      const mE = HX(EE);
      return null === mE ? null : QX(IX[CX[(CX.indexOf(mE) + 1) % CX.length]], function(EE) {
        return EE.includes(jX)
      }(EE))
    }
    const jX = "|meta|rot1|Formed",
      zX = new Set([MX, eX, DX]);

    function QX(EE, mE) {
      var XE;
      const uE = yX(EE);
      if (!zX.has(uE)) return EE;
      if (uE !== DX) return mE ? uE + jX : uE;
      const OE = null !== (XE = HX(EE)) && void 0 !== XE ? XE : "fuel";
      return mE ? "fuel" === OE ? uE + jX : `${uE}${jX}|${"water"===OE?"Water":"Waste"}` : IX[OE]
    }

    function SX(EE, mE) {
      const XE = kX(EE, mE);
      if ("Air" === XE) return !1;
      const uE = "reactor" === EE ? AX : PX;
      return oX.some((EE => uE[EE].includes(XE))) || "reactor" === EE && JX.includes(XE)
    }

    function iX(EE) {
      return LX[EE]
    }

    function sX(EE) {
      var mE;
      return null !== (mE = cX[EE]) && void 0 !== mE ? mE : cX[1]
    }

    function RX(EE) {
      const [mE, , XE] = sX(EE);
      return [XE, 0, -mE]
    }

    function BX(EE, mE, XE, uE, OE, pE) {
      return {
        ctrl: [EE[0], EE[1], EE[2]],
        rot: cX[mE] ? mE : 1,
        w: XE,
        h: uE,
        d: OE,
        cu: pE[0],
        cv: pE[1]
      }
    }

    function fX(EE, mE) {
      return "reactor" === EE ? [Math.floor((mE - 1) / 2), 0] : [0, 0]
    }

    function KX(EE, mE, XE, uE, OE) {
      let pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE.rot;
      if (XE === EE.w && uE === EE.h && OE === EE.d && pE === EE.rot) return EE;
      const [lE] = fX(mE, EE.w);
      if (EE.cu === lE && EE.cv <= 1) return BX(EE.ctrl, pE, XE, uE, OE, fX(mE, XE));
      const UE = (EE, mE) => Math.max(1, Math.min(mE, EE));
      return BX(EE.ctrl, pE, XE, uE, OE, [UE(EE.cu, XE - 2), 0 === EE.cv ? 0 : UE(EE.cv, uE - 2)])
    }
    const gX = 11,
      WX = 2 * gX + 1;
    new Uint8Array(WX * WX * WX);

    function xX(EE) {
      return EE.w * EE.h * EE.d
    }

    function NX(EE) {
      const mE = RX(EE.rot);
      return [EE.ctrl[0] - mE[0] * EE.cu, EE.ctrl[1] - EE.cv, EE.ctrl[2] - mE[2] * EE.cu]
    }

    function FX(EE) {
      return EE.cv * EE.d * EE.w + EE.cu
    }

    function wX(EE, mE) {
      const XE = mE % EE.w,
        uE = Math.floor(mE / EE.w) % EE.d;
      return [XE, Math.floor(mE / (EE.w * EE.d)), uE]
    }

    function GX(EE, mE) {
      const [XE, uE, OE] = wX(EE, mE), pE = NX(EE), lE = sX(EE.rot), UE = RX(EE.rot);
      return [pE[0] + UE[0] * XE - lE[0] * OE, pE[1] + uE, pE[2] + UE[2] * XE - lE[2] * OE]
    }

    function vX(EE, mE) {
      const XE = NX(EE),
        uE = sX(EE.rot),
        OE = RX(EE.rot),
        pE = mE[0] - XE[0],
        lE = mE[2] - XE[2],
        UE = pE * OE[0] + lE * OE[2],
        DE = -(pE * uE[0] + lE * uE[2]),
        qE = mE[1] - XE[1];
      return UE < 0 || UE >= EE.w || qE < 0 || qE >= EE.h || DE < 0 || DE >= EE.d ? -1 : (qE * EE.d + DE) * EE.w + UE
    }

    function nX(EE, mE) {
      if (mE === FX(EE)) return "ctrl";
      const [XE, uE, OE] = wX(EE, mE), pE = 0 === uE || uE === EE.h - 1, lE = Number(0 === XE || XE === EE.w - 1) + Number(pE) + Number(0 === OE || OE === EE.d - 1);
      return lE >= 2 ? "edge" : 1 === lE ? pE ? "cap" : "wall" : "inside"
    }

    function VX(EE, mE) {
      const [XE, uE, OE] = wX(EE, mE);
      return 0 === XE || XE === EE.w - 1 || 0 === uE || uE === EE.h - 1 || 0 === OE || OE === EE.d - 1 ? -1 : ((uE - 1) * (EE.d - 2) + (OE - 1)) * (EE.w - 2) + (XE - 1)
    }

    function YX(EE, mE) {
      const XE = EE.w - 2,
        uE = EE.d - 2,
        OE = mE % XE + 1,
        pE = Math.floor(mE / XE) % uE + 1;
      return ((Math.floor(mE / (XE * uE)) + 1) * EE.d + pE) * EE.w + OE
    }

    function kX(EE, mE) {
      const XE = yX(mE);
      return "reactor" === EE && XE === UX ? MX : XE
    }

    function rX(EE, mE, XE) {
      const uE = "ctrl" === mE ? yX(XE) : kX(EE, XE);
      return ("reactor" === EE ? AX : PX)[mE].includes(uE) ? "ok" : "Air" === uE ? "missing" : SX(EE, XE) ? "wrong" : "blocked"
    }

    function ZX(EE, mE) {
      return "battery" === EE ? qX : "inside" === mE ? null : function(EE, mE) {
        if ("inside" === mE || "ctrl" === mE || "battery" === EE) return null;
        return "edge" === mE ? MX : eX
      }(EE, mE)
    }
    const dX = {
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
      aX = "Collider",
      tX = "Laser",
      Eu = "Star Alloy",
      mu = "Glow Dust",
      Xu = [aX, "_Collider Focus"];

    function uu(EE) {
      return Xu.indexOf(yX(EE))
    }

    function Ou(EE) {
      return yX(EE) === tX
    }

    function pu(EE) {
      return [
        [EE[0], EE[1], EE[2]],
        [EE[0], EE[1] + 1, EE[2]]
      ]
    }
    const lu = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Uu(EE, mE, XE) {
      const uE = lu[mE];
      return [EE[0] + uE[0] * XE, EE[1], EE[2] + uE[2] * XE]
    }

    function Du(EE, mE) {
      if (mE[1] !== EE[1]) return null;
      const XE = mE[0] - EE[0],
        uE = mE[2] - EE[2];
      if (0 !== XE === (0 !== uE)) return null;
      const OE = Math.abs(XE + uE);
      if (OE > dX.LASER_D) return null;
      return {
        dir: uE < 0 ? 0 : XE > 0 ? 1 : uE > 0 ? 2 : 3,
        YD: OE
      }
    }

    function qu(EE, mE, XE) {
      const uE = mE => Math.abs(EE[0] - mE[0]) <= 1 && Math.abs(EE[1] - mE[1]) <= 1;
      return uE(mE) || uE(XE)
    }

    function Cu(EE, mE) {
      return function(EE, mE, XE, uE) {
        return [0, 1, 2, 3].map((OE => {
          for (let pE = 1; pE <= dX.LASER_D; pE++) {
            const lE = Uu(EE, OE, pE);
            if (qu([lE[0], lE[2]], mE, XE) || !uE(lE)) return !1
          }
          return !0
        }))
      }(pu(EE)[1], mE.spawnXZ, mE.coreXZ, (EE => EE[1] >= uX.p && EE[1] < uX.p + uX.r && EE[0] >= mE.minXZ[0] && EE[0] <= mE.maxXZ[0] && EE[2] >= mE.minXZ[1] && EE[2] <= mE.maxXZ[1]))
    }
    const Iu = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function cu(EE) {
      return Math.max(48 + 16 * EE, PE(EE).machineAllowance)
    }
    const Lu = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Mu(EE) {
      const mE = EE.split("|")[0];
      return Lu.includes(mE) ? "Solar Panel" : mE === pX.d ? "Fluid Pipe" : uu(mE) >= 0 ? "Collider" : (XE = mE, Iu.includes(XE) ? mE : null);
      var XE
    }
    const eu = "buildAFactory2Game:solarPanelDescription";
    const Au = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Pu(EE, mE) {
      var XE;
      return null !== (XE = Au.find((XE => {
        var uE;
        return (null !== (uE = EE.level(XE)) && void 0 !== uE ? uE : 0) >= mE
      }))) && void 0 !== XE ? XE : null
    }
    const ou = "buildAFactory2Game:";
    let Ju = null;
    const Tu = {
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
      yu = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      bu = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Hu = {
        "Loot Chest": `${ou}lookRuinChestName`
      };

    function hu(EE, mE) {
      var XE, uE, OE;
      let pE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE;
      if ("Solar Panel" === Mu(mE)) return {
        name: (0, GE.qd)(EE.displayName("Solar Panel")),
        detail: eu,
        detailItem: null
      };
      const lE = mE.endsWith(" Ore"),
        DE = (Ju ??= new Set([...Object.keys((0, OX.i)()), ...Object.keys((0, pX.q)())].map((EE => EE.split("|")[0]))), Ju).has(mE),
        qE = lE || DE ? null : function(EE) {
          var mE;
          return EE.endsWith(" Log") && !EE.startsWith("Barkless ") ? "lookLog" : EE.endsWith(" Sapling") ? "lookSapling" : EE.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (mE = Tu[EE]) && void 0 !== mE ? mE : null
        }(mE);
      if (!EE.isBlock(mE) || !lE && !DE && null === qE) return null;
      const CE = null !== (XE = Hu[mE]) && void 0 !== XE ? XE : (0, GE.Bb)(mE, null !== (uE = EE.displayName(pE)) && void 0 !== uE ? uE : EE.displayName(mE));
      if (null !== qE) return {
        name: CE,
        detail: `${ou}${qE}`,
        detailItem: null
      };
      const IE = null !== (OE = yu[mE]) && void 0 !== OE ? OE : UE() ? bu[mE] : void 0;
      if (DE && void 0 !== IE) return {
        name: CE,
        detail: `${ou}${IE}`,
        detailItem: null
      };
      const cE = dm[mE];
      if (void 0 !== cE) return {
        name: CE,
        detail: `${ou}lookDeposit`,
        detailItem: (0, GE.Bb)(cE, EE.displayName(cE))
      };
      const LE = EE.harvestLevel(mE);
      if (lE && "rock" === EE.harvestType(mE) && 0 !== LE) {
        const mE = Pu(EE, null !== LE && void 0 !== LE ? LE : 0);
        if (mE === Au[0]) return {
          name: CE,
          detail: `${ou}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== mE) return {
          name: CE,
          detail: `${ou}lookPickaxe`,
          detailItem: (0, GE.Bb)(mE, EE.displayName(mE))
        }
      }
      return {
        name: CE,
        detail: (0, GE.qd)(EE.description(mE)),
        detailItem: null
      }
    }

    function ju(EE) {
      return EE < uX.p - 24
    }
    const zu = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Qu = "Wrench",
      Su = "Nova Wrench";

    function iu(EE) {
      return EE === Qu || EE === Su
    }
    const su = [...uX.C, "Belt Lift", "Belt Drop"];
    const Ru = ["Belt Lift", "Belt Drop"],
      Bu = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function fu(EE) {
      return EE.split("|")[0]
    }

    function Ku(EE) {
      const mE = /\|rot(\d)/.exec(EE);
      return mE ? Number(mE[1]) : 1
    }

    function gu(EE) {
      return EE % 4 + 1
    }

    function Wu(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === mE && "" === XE ? EE : `${EE}|meta|rot${mE}${XE}`
    }

    function xu(EE) {
      return fu(EE) === uX.w ? (0, uX.G)(EE) ? "gateRight" : "gateLeft" : (0, uX.N)(EE)
    }

    function Nu(EE) {
      const mE = fu(EE),
        XE = Ku(EE);
      if (uX.C.includes(mE)) return (0, uX.E)(mE, gu(XE), null);
      if (mE === uX.i) return (0, uX.S)(gu(XE), (0, uX.J)(EE));
      if (mE === uX.x) {
        const uE = Bu[(0, uX.N)(EE)];
        return null === uE ? Wu(mE, gu(XE)) : Wu(mE, XE, uX.y[uE])
      }
      return mE === uX.w ? (0, uX.G)(EE) ? Wu(mE, gu(XE)) : Wu(mE, XE, uX.n) : lX.e.includes(mE) && !Ru.includes(mE) || EX(mE) ? Wu(mE, gu(XE)) : null
    }

    function Fu(EE) {
      return lX.e.includes(EE) || EX(EE) || null !== Mu(EE)
    }

    function wu(EE) {
      return "Solar Panel" === Mu(EE)
    }
    const Gu = "buildAFactory2Game:",
      vu = {
        leftFront: `${Gu}lookSplitDetail_leftFront`,
        frontRight: `${Gu}lookSplitDetail_frontRight`,
        gateRight: `${Gu}lookGateDetail_gateRight`
      };

    function nu(EE, mE) {
      var XE;
      let uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const OE = xu(EE),
        pE = null === OE ? null : `${Gu}${OE.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${OE}`,
        lE = null === OE ? null : null !== (XE = vu[OE]) && void 0 !== XE ? XE : null;
      if (iu(mE) && uE) {
        const XE = fu(EE);
        return mE === Su && UE() && function(EE) {
          return su.includes(fu(EE))
        }(EE) ? {
          mode: pE,
          detail: lE,
          next: `${Gu}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: pE,
          detail: lE,
          next: Fu(XE) && !wu(XE) ? `${Gu}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const DE = iu(mE) ? Nu(EE) : null;
      if (null === DE) return {
        mode: pE,
        detail: lE,
        next: null,
        nextState: null
      };
      const qE = xu(DE);
      return null === qE || Ku(DE) !== Ku(EE) ? {
        mode: pE,
        detail: lE,
        next: `${Gu}lookWrenchTurn`,
        nextState: null
      } : {
        mode: pE,
        detail: lE,
        next: `${Gu}lookWrenchNext`,
        nextState: `${Gu}lookWrenchState_${qE}`
      }
    }
    const Vu = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Yu = "Arc Caster",
      ku = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      ru = (Object.values(ku), "Jet Chestplate"),
      Zu = "Nova Jet Chestplate",
      du = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      au = Object.values(du);

    function tu(EE, mE, XE) {
      return Math.min(function(EE) {
        return UE() && IE(EE) >= 5 ? 20 : 10
      }(XE), Math.floor(function(EE, mE) {
        return Math.max(0, EE) + (UE() ? Math.max(0, mE) : 0)
      }(EE, mE) / 5))
    }

    function EO(EE, mE, XE) {
      const uE = tu(mE, XE, EE),
        OE = IE(EE),
        pE = (OE >= 3 ? 55 : OE >= 1 ? 50 : EE >= 8 ? 45 : 30) + uE,
        lE = Math.max(100 + uE, 2 * pE);
      return {
        arcDamage: pE,
        arcPierce: EE >= 7 ? 2 : 1,
        arcChain: EE >= 10,
        barrierMax: (OE >= 4 ? 100 : OE >= 2 ? 90 : EE >= 9 ? 80 : EE >= 6 ? 60 : 40) + 5 * uE,
        barrierRegenPerS: OE >= 5 ? 20 : EE >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * uE,
        novaShieldRegenPerS: 32,
        bladeDamage: lE,
        bladePunch: Math.round(.5 * lE),
        forgeRank: uE
      }
    }
    const mO = {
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
    var XO = XE(38831),
      uO = XE(4277),
      OO = XE(4274),
      pO = XE(25),
      lO = XE(2200),
      UO = XE(1394),
      DO = XE(1401),
      qO = XE(1392),
      CO = XE.n(qO);

    function IO(EE) {
      return !0 === EE.field
    }
    const cO = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function LO(EE) {
      return cO.has(EE) ? `buildAFactory2Game:itemPlural_${(0,GE.ld)(EE)}` : null
    }
    var MO = XE(1530),
      eO = XE(1897),
      AO = XE(2778),
      PO = XE(2599),
      oO = XE(1914),
      JO = XE(42072),
      TO = XE(33),
      yO = XE(42063),
      bO = XE(44831);
    const HO = "baf2QuestView",
      hO = "baf2PlayerY",
      jO = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class zO {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = EE, this.view = {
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
      set(EE, mE) {
        var XE, uE, OE, pE, lE, UE, DE, qE;
        const CE = JSON.stringify(EE.baf2QuestName) === JSON.stringify(this.view.name),
          IE = new Set(this.view.rows.filter((EE => EE.done)).map((EE => EE.id))),
          cE = new Set(this.view.rows.filter((EE => EE.justFinished)).map((EE => EE.id))),
          LE = EE.baf2QuestSide,
          ME = null !== LE && !0 === EE.baf2QuestSideFocus;
        let eE = !1,
          AE = 0;
        const PE = EE.baf2QuestSteps.map((EE => {
            const mE = KO(EE, jO.has(EE[0]) ? EE[0] : "" + AE++),
              XE = CE && mE.done && !IE.has(mE.id);
            return mE.justFinished = XE || CE && mE.done && cE.has(mE.id), eE ||= XE, mE
          })),
          oE = fO(PE);
        oE >= 0 && !ME && (PE[oE].current = !0);
        const JE = !CE && null !== EE.baf2QuestName,
          TE = JSON.stringify(LE && [LE[0], LE[1]]),
          yE = TE === JSON.stringify(null !== (XE = null === (uE = this.view.side) || void 0 === uE ? void 0 : uE.name) && void 0 !== XE ? XE : null),
          bE = null !== LE && !this.sidesSeen.has(TE);
        bE && this.sidesSeen.add(TE), this.serverTutorial = null !== (OE = EE.baf2QuestTutorial) && void 0 !== OE ? OE : "on", (null !== (pE = EE.baf2QuestTutorialSeq) && void 0 !== pE ? pE : 0) >= this.pickSeq && this.endPick();
        const HE = !CE || !yE || EE.baf2QuestTier !== this.view.tier;
        this.view = {
          name: EE.baf2QuestName,
          rows: PE,
          reward: EE.baf2QuestReward,
          goal: EE.baf2QuestGoal,
          pulse: this.view.pulse + (eE || JE ? 1 : 0),
          itemNames: mE,
          side: LE && {
            name: [LE[0], LE[1]],
            row: {
              ...KO(LE[2], "side"),
              current: ME
            },
            goal: null !== (lE = LE[3]) && void 0 !== lE ? lE : null
          },
          sideCameUpAt: bE ? Date.now() : this.view.sideCameUpAt,
          tier: EE.baf2QuestTier,
          core: EE.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (UE = EE.baf2QuestAlso) && void 0 !== UE ? UE : [],
          depth: null !== (DE = EE.baf2QuestDepth) && void 0 !== DE ? DE : null,
          tutorial: null !== (qE = this.pickedTutorial) && void 0 !== qE ? qE : this.serverTutorial,
          tutorialKnown: !0
        }, this.DI(), eE && this.scheduleClear(), HE && this.requestBook()
      }
      setTutorial(EE) {
        return this.endPick(), this.pickedTutorial = EE, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.DI()
        }), bO.d), this.view = {
          ...this.view,
          tutorial: EE
        }, this.DI(), this.pickSeq
      }
      onPlayerY(EE) {
        const mE = Math.floor(EE);
        mE !== this.playerY && (this.playerY = mE, this.view.depth && TO.n.DI(hO, mE))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(EE) {
        this.view = {
          ...this.view,
          chapters: EE.baf2BookChapters
        }, this.DI()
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
            rows: this.view.rows.map((EE => EE.justFinished ? {
              ...EE,
              justFinished: !1
            } : EE))
          }, this.DI()
        }), 2400)
      }
      DI() {
        TO.n.DI(HO, this.view, !0)
      }
    }

    function QO(EE, mE) {
      return EE.sideCameUpAt > 0 && mE - EE.sideCameUpAt < 2400
    }

    function SO(EE) {
      return (null === EE.name || iO(EE)) && null === EE.side && null !== EE.chapters
    }

    function iO(EE) {
      var mE;
      return "quest_forgeOngoing" === (null === (mE = EE.name) || void 0 === mE ? void 0 : mE[0])
    }

    function sO(EE) {
      return EE.filter((EE => !jO.has(EE.key)))
    }

    function RO(EE) {
      return EE.key.startsWith("stepCraft")
    }

    function BO(EE, mE) {
      const XE = new Set,
        uE = EE.side ? [...EE.rows, EE.side.row] : EE.rows;
      for (const pE of uE)
        if (!pE.done) {
          !pE.item || mE && !RO(pE) || XE.add(pE.item);
          for (const [EE, mE, uE] of null !== (OE = pE.chips) && void 0 !== OE ? OE : []) {
            var OE;
            mE < uE && XE.add(EE)
          }
        } return XE
    }

    function fO(EE) {
      const mE = EE.findIndex((EE => !EE.done && !EE.away));
      return mE >= 0 ? mE : EE.findIndex((EE => !EE.done))
    }

    function KO(EE, mE) {
      let [XE, uE, OE, pE, lE, UE, DE, qE, CE, IE] = EE;
      return {
        id: mE,
        key: XE,
        params: uE,
        item: OE,
        amount: pE,
        total: lE,
        done: UE,
        chips: null !== DE && void 0 !== DE ? DE : null,
        current: !1,
        away: !0 === qE,
        madeFor: null !== CE && void 0 !== CE ? CE : [],
        also: null !== IE && void 0 !== IE ? IE : [],
        justFinished: !1
      }
    }
    const gO = "baf2QuestItems",
      WO = new Set;
    let xO = new Set,
      NO = null;

    function FO(EE) {
      var mE;
      const XE = iE(EE.tutorial),
        uE = XE ? BO(EE, !0) : WO;
      "inventory" === (null === (mE = UO.f.topDialog()) || void 0 === mE ? void 0 : mE.menu) ? (NO = null, (0, yO.t)(uE)) : NO = uE;
      const OE = XE ? BO(EE, !1) : WO;
      (0, JO.d)(OE, xO) || (xO = OE, TO.n.DI(gO, xO))
    }

    function wO() {
      const EE = TO.n.subscribe(HO, FO),
        mE = TO.n.subscribe("appManagerUpdated|menuStack", (EE => {
          "inventory" === (0, DO.u)(EE) && (() => {
            if (NO) {
              const EE = NO;
              NO = null, (0, yO.t)(EE)
            }
          })()
        }));
      return () => {
        TO.n.unsubscribe(EE), TO.n.unsubscribe(mE)
      }
    }

    function GO() {
      return (0, oO.b)(gO, (() => xO))
    }
    var vO = XE(64587);
    const nO = [{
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

    function VO(EE, mE) {
      return [`Deposit Seed (${EE})`, {
        item: dm[`${EE} Deposit`],
        amount: mE
      }]
    }
    const YO = Object.fromEntries([VO("Coal", 8), VO("Iron", 8), VO("Copper", 8), VO("Gold", 6), VO("Voltite", 4), VO("Uranium", 4)]),
      kO = "Relay Coil",
      rO = new Map;

    function ZO(EE) {
      let mE = rO.get(EE);
      if (!mE) {
        const XE = Math.max(1, EE);
        mE = nO.filter((EE => {
          var mE;
          return XE >= EE.fromTier && XE <= (null !== (mE = EE.untilTier) && void 0 !== mE ? mE : 1 / 0)
        })).map((EE => EE.later && XE >= EE.later.tier ? {
          ...EE,
          weight: EE.later.weight
        } : EE)), rO.set(EE, mE)
      }
      return mE
    }

    function dO(EE) {
      return ZO(EE).some((EE => {
        let {
          item: mE
        } = EE;
        return mE === kO
      }))
    }

    function aO(EE, mE) {
      var XE, uE;
      const OE = null !== (XE = null === (uE = nO.find((mE => mE.item === EE))) || void 0 === uE ? void 0 : uE.amount) && void 0 !== XE ? XE : 1;
      return mE && EE === kO ? 2 * OE : OE
    }

    function tO(EE) {
      return EE.startsWith("Deposit Seed (")
    }

    function Ep(EE, mE) {
      const XE = ZO(EE);
      return mE ? XE.filter((EE => mE(EE.item))) : XE
    }

    function mp(EE) {
      return EE.reduce(((EE, mE) => EE + mE.weight), 0)
    }

    function Xp(EE, mE) {
      const XE = Ep(EE, mE),
        uE = mp(XE);
      return XE.map((EE => ({
        find: EE,
        chance: EE.weight / uE
      })))
    }
    const Op = 6e4,
      pp = new Intl.NumberFormat("en-US");

    function lp(EE, mE) {
      const XE = EE >= 10 ? Math.round(EE) : Math.round(10 * EE) / 10;
      return 0 === XE ? "0" : `${mE}${pp.format(XE)}`
    }

    function Up(EE) {
      return EE < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? pp.format(EE) : EE < 1e6 ? `${EE<1e5?Math.floor(EE/100)/10:Math.floor(EE/1e3)}k` : Math.floor(EE / 1e5) / 10 + "M"
    }

    function Dp(EE) {
      return EE < 0 ? "\u2212" + -EE : String(EE)
    }

    function qp(EE, mE) {
      const XE = Math.max(1, Math.round(mE));
      if (XE < 60) return EE("buildAFactory2Game:durationSeconds", {
        seconds: String(XE)
      });
      const uE = Math.round(XE / 60);
      if (uE < 60) return EE("buildAFactory2Game:durationMinutes", {
        minutes: String(uE)
      });
      const OE = String(Math.floor(uE / 60));
      return uE % 60 === 0 ? EE("buildAFactory2Game:durationWholeHours", {
        hours: OE
      }) : EE("buildAFactory2Game:durationHours", {
        hours: OE,
        minutes: String(uE % 60)
      })
    }
    var Cp = XE(64591),
      Ip = XE(1412);

    function cp(EE, mE) {
      return null !== EE && EE > mE + 1
    }

    function Lp(EE) {
      const mE = 100 * EE;
      return String(mE <= 0 || mE >= 1 ? Math.round(mE) : Math.max(.1, Math.round(10 * mE) / 10))
    }

    function Mp(EE) {
      let {
        item: mE,
        amount: XE
      } = EE;
      return (0, Ip.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), XE > 1 && (0, Ip.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", XE]
        })]
      })
    }

    function ep(EE) {
      let {
        label: mE,
        names: XE
      } = EE;
      const [OE, pE] = (0, uE.useState)(!1), lE = XE.join(" / ");
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: lE,
          "aria-expanded": OE,
          onClick: () => {
            pE(!OE)
          },
          children: mE
        }), OE && (0, Ip.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: lE
        })]
      })
    }

    function Ap(EE) {
      let {
        tier: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), {
        key: uE,
        params: OE
      } = LE(mE, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), pE = XE(`buildAFactory2Game:${uE}`, OE);
      return (0, Ip.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Ip.jsx)(eO.d, {
          name: "lock"
        }), pE]
      })
    }
    const Pp = (0, uE.createContext)(null);

    function op() {
      const {
        t: EE
      } = (0, MO.F)(), mE = (0, uE.useContext)(Pp);
      return (0, uE.useEffect)((() => null === mE || void 0 === mE ? void 0 : mE()), [mE]), (0, Ip.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: EE("buildAFactory2Game:recipeForQuest"),
        "aria-label": EE("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Jp(EE) {
      let {
        title: mE,
        count: XE,
        children: OE,
        startOpen: pE = !0
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), [UE, DE] = (0, uE.useState)((() => pE && !(0, Cp.b)())), [qE, CE] = (0, uE.useState)(0), IE = (0, uE.useCallback)((() => (CE((EE => EE + 1)), () => {
        CE((EE => EE - 1))
      })), []);
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2Recipes", {
          Open: UE
        }),
        children: [(0, Ip.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            DE(!UE)
          },
          "aria-expanded": UE,
          children: [lE("buildAFactory2Game:recipesToggle", {
            title: mE,
            count: String(XE)
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: UE ? "\u25be" : "\u25b8"
          })]
        }), UE && (0, Ip.jsxs)(Pp.Provider, {
          value: IE,
          children: [(0, Ip.jsx)("ul", {
            className: "Baf2RecipeList",
            children: OE
          }), qE > 0 && (0, Ip.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Ip.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), lE("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Tp = "buildAFactory2Game:",
      yp = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const bp = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Hp = {
        "Uranium Grit": pE,
        "Raw Uranium": pE
      };

    function hp(EE) {
      var mE;
      return null !== (mE = Hp[EE]) && void 0 !== mE ? mE : Math.max(um(EE), bp[EE] ? um(bp[EE]) : 1, function(EE) {
        const mE = OE.findIndex((mE => mE.cost.some((mE => mE.item === EE))));
        return mE > pE ? mE : 1
      }(EE))
    }

    function jp(EE, mE) {
      return zp(mE) ? hp(mE) : function(EE) {
        if (yp.has(EE)) return 1;
        const mE = OE.findIndex((mE => mE.newDeposits.some((mE => {
          let {
            block: XE
          } = mE;
          return XE === EE
        }))));
        return mE < 0 ? 1 : mE + 1
      }(EE)
    }

    function zp(EE) {
      return EE in Hp || IE(hp(EE)) > 0
    }

    function Qp(EE, mE) {
      return Fm(EE, {
        coupled: !1,
        taught: null,
        atomic: UE() && mE >= 11
      }).recipes
    }

    function Sp(EE, mE) {
      const XE = cE(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IE(EE) > 0);
      return "open" === XE || "locked" === XE
    }

    function ip(EE, mE) {
      return EE.map(((EE, XE) => ({
        value: EE,
        idx: XE,
        tier: mE(EE)
      }))).sort(((EE, mE) => EE.tier - mE.tier || EE.idx - mE.idx)).map((EE => {
        let {
          value: mE
        } = EE;
        return mE
      }))
    }

    function sp(EE, mE, XE) {
      const uE = cE(EE, mE);
      if ("hidden" === uE || "open" === uE) return null;
      if ("teaser" === uE) return {
        tag: {
          translationKey: `${Tp}${XE?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Tp}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const OE = LE(EE, {
          tier: XE ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        pE = LE(EE, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Tp}${OE.key}`,
          params: OE.params
        },
        reason: {
          translationKey: `${Tp}${pE.key}`,
          params: pE.params
        }
      }
    }

    function Rp(EE) {
      return !tO(EE)
    }

    function Bp(EE) {
      let {
        seconds: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)();
      return (0, Ip.jsx)(Jp, {
        title: XE("buildAFactory2Game:recipesCuts", {
          seconds: mE
        }),
        count: 1,
        children: (0, Ip.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ip.jsx)(Mp, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ip.jsx)(Mp, {
            item: "Maple Log",
            amount: 1
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipeName",
            children: XE("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function fp(EE) {
      let {
        fertilised: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)();
      return (0, Ip.jsxs)(Jp, {
        title: XE("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Ip.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Ip.jsx)(Mp, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ip.jsx)(Mp, {
            item: "Wheat",
            amount: 1
          }), (0, Ip.jsx)(Mp, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipeName",
            children: XE("buildAFactory2Game:recipeField")
          })]
        }), (0, Ip.jsxs)("li", {
          className: CO()("Baf2Recipe", {
            InUse: mE
          }),
          children: [(0, Ip.jsx)(Mp, {
            item: "Fertiliser",
            amount: 1
          }), (0, Ip.jsx)("span", {
            className: "Baf2RecipeName",
            children: XE("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function Kp(EE) {
      let {
        tier: mE,
        seconds: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = function(EE) {
        return EE >= 5 ? Lm : cm
      }(mE);
      return (0, Ip.jsx)(Jp, {
        title: uE("buildAFactory2Game:recipesBringsUp", {
          seconds: XE
        }),
        count: OE.length,
        children: OE.map((EE => {
          let {
            item: mE,
            chance: XE
          } = EE;
          return (0, Ip.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ip.jsx)(Mp, {
              item: mE,
              amount: 1
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(uE, mE)
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: uE("buildAFactory2Game:recipeChance", {
                percent: Lp(XE)
              })
            })]
          }, mE)
        }))
      })
    }

    function gp(EE) {
      let {
        tier: mE,
        seconds: XE,
        noSeeds: uE,
        doubleRelay: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), lE = GO(), UE = Xp(mE, uE ? Rp : void 0), DE = uE && Xp(mE).length > UE.length, qE = dO(mE);
      return (0, Ip.jsxs)(Jp, {
        title: pE("buildAFactory2Game:recipesRecycles", {
          seconds: XE
        }),
        count: UE.length,
        children: [UE.map((EE => {
          let {
            find: mE,
            chance: XE
          } = EE;
          return (0, Ip.jsxs)("li", {
            className: "Baf2Recipe",
            children: [lE.has(mE.item) && (0, Ip.jsx)(op, {}), (0, Ip.jsx)(Mp, {
              item: mE.item,
              amount: aO(mE.item, OE)
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(pE, mE.item)
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: pE("buildAFactory2Game:recipeChance", {
                percent: Lp(XE)
              })
            })]
          }, mE.item)
        })), DE && (0, Ip.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ip.jsx)("span", {
            className: "Baf2RecipeName",
            children: pE("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), qE && (0, Ip.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ip.jsx)("span", {
            className: "Baf2RecipeName",
            children: pE("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Wp(EE) {
      let {
        tier: mE,
        seconds: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = Object.entries(YO).filter((EE => {
        let [, {
          item: XE
        }] = EE;
        return Sp(hp(XE), mE, zp(XE))
      }));
      return (0, Ip.jsx)(Jp, {
        title: uE("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: XE
        }),
        count: OE.length,
        children: OE.map((EE => {
          let [mE, {
            item: XE,
            amount: OE
          }] = EE;
          return (0, Ip.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Ip.jsx)(Mp, {
              item: mE,
              amount: 1
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ip.jsx)(Mp, {
              item: XE,
              amount: OE
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(uE, XE)
            })]
          }, mE)
        }))
      })
    }

    function xp(EE) {
      let {
        tier: mE,
        seconds: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = GO(), pE = ip(Object.entries(dm).filter((EE => {
        let [XE, uE] = EE;
        return Sp(jp(XE, uE), mE, zp(uE))
      })), (EE => {
        let [mE, XE] = EE;
        return jp(mE, XE)
      }));
      return (0, Ip.jsx)(Jp, {
        title: uE("buildAFactory2Game:recipesDigs", {
          seconds: XE
        }),
        count: pE.length,
        children: pE.map((EE => {
          let [XE, pE] = EE;
          const lE = jp(XE, pE),
            UE = lE > mE ? lE : null,
            DE = am[XE],
            qE = null === UE && OE.has(pE);
          return (0, Ip.jsxs)("li", {
            className: CO()("Baf2Recipe", {
              Locked: null !== UE,
              Far: cp(UE, mE)
            }),
            children: [qE && (0, Ip.jsx)(op, {}), (0, Ip.jsx)(Mp, {
              item: XE,
              amount: 1
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ip.jsx)(Mp, {
              item: pE,
              amount: 1
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(uE, pE)
            }), void 0 !== DE && (0, Ip.jsx)("span", {
              className: "Baf2RecipeMore",
              children: uE("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / DE)
              })
            }), null !== UE && (0, Ip.jsx)(Ap, {
              tier: UE
            })]
          }, XE)
        }))
      })
    }

    function Np(EE) {
      var mE;
      let {
        def: XE,
        seconds: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)();
      return (0, Ip.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ip.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (mE = XE.fuels) && void 0 !== mE ? mE : []).map((EE => (0, Ip.jsx)(Mp, {
            item: EE,
            amount: 1
          }, EE))), (0, Ip.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Ip.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ip.jsx)(eO.d, {
              name: "bolt"
            }), OE("buildAFactory2Game:recipePower", {
              power: Om(XE.powerMade),
              seconds: uE
            })]
          })]
        })
      })
    }

    function Fp(EE) {
      let {
        def: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)();
      return (0, Ip.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ip.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ip.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ip.jsx)(eO.d, {
              name: "bolt"
            }), XE("buildAFactory2Game:recipeMixer", {
              cryo: lp((0, pm.y)(mE, mE.cryoMade), "")
            })]
          })
        })
      })
    }

    function wp(EE) {
      let {
        def: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)();
      return (0, Ip.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Ip.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Ip.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Ip.jsx)(eO.d, {
              name: "bolt"
            }), XE("buildAFactory2Game:recipeCondenser", {
              power: lp((0, pm.y)(mE, mE.powerPerOp), ""),
              water: lp((0, pm.y)(mE, mE.fluidMade), "")
            })]
          })
        })
      })
    }

    function Gp(EE) {
      let {
        kind: mE,
        def: XE,
        input: uE,
        tier: OE,
        noSeeds: pE = !1,
        doubleRelay: lE = !1
      } = EE;
      const UE = String(XE.opMs / 1e3);
      return Ym(XE) ? (0, Ip.jsx)(Bp, {
        seconds: UE
      }) : XE.field ? (0, Ip.jsx)(fp, {
        fertilised: null !== uE
      }) : XE.table ? (0, Ip.jsx)(Kp, {
        tier: OE,
        seconds: UE
      }) : XE.recycles ? (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsx)(gp, {
          tier: OE,
          seconds: UE,
          noSeeds: pE,
          doubleRelay: lE
        }), (0, Ip.jsx)(Wp, {
          tier: OE,
          seconds: UE
        })]
      }) : Vm(XE) ? (0, Ip.jsx)(xp, {
        tier: OE,
        seconds: UE
      }) : void 0 !== XE.fluidMade ? (0, Ip.jsx)(wp, {
        def: XE
      }) : void 0 !== XE.cryoMade ? (0, Ip.jsx)(Fp, {
        def: XE
      }) : void 0 !== XE.powerMade ? (0, Ip.jsx)(Np, {
        def: XE,
        seconds: UE
      }) : (0, Ip.jsx)(vp, {
        kind: mE,
        input: uE,
        tier: OE,
        seconds: UE
      })
    }

    function vp(EE) {
      let {
        kind: mE,
        input: XE,
        tier: uE,
        seconds: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), lE = GO(), UE = ip(function(EE) {
        const mE = new Map;
        for (const OE of EE) {
          var XE, uE;
          const EE = [OE.output, OE.outputAmount, OE.inputAmount, null === (XE = OE.bonus) || void 0 === XE ? void 0 : XE.item, null === (uE = OE.bonus) || void 0 === uE ? void 0 : uE.chance].join("|"),
            pE = mE.get(EE);
          pE ? pE.inputs.push(OE.input) : mE.set(EE, {
            inputs: [OE.input],
            inputAmount: OE.inputAmount,
            output: OE.output,
            outputAmount: OE.outputAmount,
            bonus: OE.bonus
          })
        }
        return [...mE.values()]
      }(Qp(mE, uE).filter(mX)), (EE => hp(EE.output))).filter((EE => Sp(hp(EE.output), uE, zp(EE.output))));
      return (0, Ip.jsx)(Jp, {
        title: pE("buildAFactory2Game:recipesEach", {
          seconds: OE
        }),
        count: UE.length,
        children: UE.map((EE => {
          const mE = null !== XE && EE.inputs.includes(XE),
            OE = EE.inputs.length > 3 ? [mE ? XE : EE.inputs[0]] : EE.inputs,
            UE = hp(EE.output) > uE ? hp(EE.output) : null,
            DE = null === UE && lE.has(EE.output);
          return (0, Ip.jsxs)("li", {
            className: CO()("Baf2Recipe", {
              InUse: mE,
              Locked: null !== UE,
              Far: cp(UE, uE)
            }),
            children: [DE && (0, Ip.jsx)(op, {}), OE.map(((mE, XE) => (0, Ip.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [XE > 0 && (0, Ip.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Ip.jsx)(Mp, {
                item: mE,
                amount: EE.inputAmount
              })]
            }, mE))), OE.length < EE.inputs.length && (0, Ip.jsx)(ep, {
              label: pE("buildAFactory2Game:recipeMore", {
                count: String(EE.inputs.length - OE.length)
              }),
              names: EE.inputs.filter((EE => !OE.includes(EE))).map((EE => (0, vO.h)(pE, EE)))
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Ip.jsx)(Mp, {
              item: EE.output,
              amount: EE.outputAmount
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(pE, EE.output)
            }), EE.bonus && (0, Ip.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [pE("buildAFactory2Game:recipeBonus", {
                percent: Lp(EE.bonus.chance)
              }), (0, Ip.jsx)(Mp, {
                item: EE.bonus.item,
                amount: 1
              })]
            }), null !== UE && (0, Ip.jsx)(Ap, {
              tier: UE
            })]
          }, `${EE.output}|${EE.inputs[0]}`)
        }))
      })
    }

    function np(EE) {
      let {
        taught: mE,
        tier: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = GO(), pE = ip(Object.values(xm), (EE => EE.tier)).filter((EE => Sp(EE.tier, XE)));
      return (0, Ip.jsx)(Jp, {
        title: uE("buildAFactory2Game:benchCanMake"),
        count: pE.length,
        startOpen: !1,
        children: pE.map((EE => {
          const pE = EE.tier > XE,
            lE = !pE && OE.has(EE.output);
          return (0, Ip.jsxs)("li", {
            className: CO()("Baf2Recipe", {
              InUse: EE.output === mE,
              Locked: pE,
              Far: cp(pE ? EE.tier : null, XE)
            }),
            children: [lE && (0, Ip.jsx)(op, {}), (0, Ip.jsx)(Mp, {
              item: EE.output,
              amount: EE.outputAmount
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(uE, EE.output)
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), EE.inputs.map((EE => (0, Ip.jsx)(Mp, {
              item: EE.item,
              amount: EE.amount
            }, EE.item))), pE && (0, Ip.jsx)(Ap, {
              tier: EE.tier
            })]
          }, EE.output)
        }))
      })
    }
    var Vp, Yp, kp, rp, Zp;
    const dp = Hm.Generator,
      ap = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      tp = 1e3 * (null !== (Vp = dp.powerMade) && void 0 !== Vp ? Vp : 0) / dp.opMs,
      El = Math.min(...(null !== (Yp = dp.fuels) && void 0 !== Yp ? Yp : []).map((EE => Zm[EE]))) / 1e3,
      ml = Hm["Volt Engine"],
      Xl = 1e3 * (null !== (kp = ml.powerMade) && void 0 !== kp ? kp : 0) / ml.opMs,
      ul = Zm[null !== (rp = null === (Zp = ml.fuels) || void 0 === Zp ? void 0 : Zp[0]) && void 0 !== rp ? rp : ""] / 1e3;

    function Ol(EE) {
      let {
        item: mE,
        label: XE,
        value: uE,
        note: OE,
        dim: pE
      } = EE;
      return (0, Ip.jsxs)("li", {
        className: CO()("Baf2PowerRow", {
          Dim: pE
        }),
        children: [(0, Ip.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, Ip.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Ip.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: XE
          }), OE && (0, Ip.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: OE
          })]
        }), (0, Ip.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: uE
        })]
      })
    }

    function pl(EE, mE, XE, uE) {
      var OE;
      const pE = void 0 === uE ? Hm[EE] : function(EE, mE) {
          if (null === mE) return EE;
          let XE = Em.get(mE);
          return XE || (XE = {
            ...EE,
            powerPerOp: tE(EE, mE),
            farmMob: mE
          }, Em.set(mE, XE)), XE
        }(Hm[EE], uE),
        lE = mE && pE.couplable ? Rm(pE, XE) : pE;
      return 1e3 * (null !== (OE = lE.powerPerOp) && void 0 !== OE ? OE : 0) / lE.opMs
    }

    function ll(EE) {
      var mE, XE, uE, OE, pE, lE, UE, DE;
      let {
        message: qE
      } = EE;
      const {
        t: CE
      } = (0, MO.F)(), IE = (EE, mE) => CE("buildAFactory2Game:powerPerSecond", {
        rate: lp(EE, mE)
      }), [cE, LE] = qE.baf2PowerGenerators, ME = qE.baf2PowerGeneratorFuel, eE = qE.baf2PowerSunPanels, AE = null !== (mE = qE.baf2PowerSunShare) && void 0 !== mE ? mE : 1, PE = qE.baf2PowerVaults, oE = qE.baf2PowerUsers, [JE, TE] = null !== (XE = qE.baf2PowerEngines) && void 0 !== XE ? XE : [0, 0], yE = null !== (uE = qE.baf2PowerEngineCells) && void 0 !== uE ? uE : 0, bE = null !== (OE = qE.baf2PowerPads) && void 0 !== OE ? OE : 0, HE = null !== (pE = qE.baf2PowerCharge) && void 0 !== pE ? pE : 0, [hE, jE] = null !== (lE = qE.baf2PowerReactors) && void 0 !== lE ? lE : [0, 0], [zE, QE] = null !== (UE = qE.baf2PowerBatteries) && void 0 !== UE ? UE : [0, 0];
      let SE = CE("buildAFactory2Game:powerEngineCells", {
        amount: String(yE)
      });
      yE > 0 && TE > 0 && (SE = CE("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(yE),
        time: qp(CE, yE * ul / TE)
      }));
      let iE = CE("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(ME)
      });
      ME > 0 && LE > 0 && (iE = CE("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(ME),
        time: qp(CE, ME * El / LE)
      }));
      const sE = cE + JE + eE + hE;
      return (0, Ip.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Ip.jsxs)("section", {
          children: [(0, Ip.jsxs)("h3", {
            children: [CE("buildAFactory2Game:powerMaking"), (0, Ip.jsx)("span", {
              children: IE(qE.baf2PowerMadePerS, "+")
            })]
          }), (0, Ip.jsxs)("ul", {
            children: [0 === sE && (0, Ip.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: CE("buildAFactory2Game:powerNoMakers")
            }), cE > 0 && (0, Ip.jsx)(Ol, {
              item: "Generator",
              label: `${(0,vO.h)(CE,"Generator")} \xd7${cE}`,
              note: `${CE("buildAFactory2Game:powerRunning",{amount:String(LE)})} \xb7 ${iE}`,
              value: IE(LE * tp, "+"),
              dim: 0 === LE
            }), JE > 0 && (0, Ip.jsx)(Ol, {
              item: "Volt Engine",
              label: `${(0,vO.h)(CE,"Volt Engine")} \xd7${JE}`,
              note: `${CE("buildAFactory2Game:powerRunning",{amount:String(TE)})} \xb7 ${SE}`,
              value: IE(TE * Xl, "+"),
              dim: 0 === TE
            }), eE > 0 && (0, Ip.jsx)(Ol, {
              item: "Solar Panel",
              label: `${(0,vO.h)(CE,"Solar Panel")} \xd7${eE}`,
              note: CE(AE < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: IE(4 * eE * AE, "+")
            }), hE > 0 && (0, Ip.jsx)(Ol, {
              item: "Reactor Frame",
              label: `${CE("buildAFactory2Game:powerReactors")} \xd7${hE}`,
              note: CE("buildAFactory2Game:powerRunning", {
                amount: String(jE)
              }),
              value: IE(null !== (DE = qE.baf2PowerReactorPerS) && void 0 !== DE ? DE : 0, "+"),
              dim: 0 === jE
            })]
          })]
        }), (0, Ip.jsxs)("section", {
          children: [(0, Ip.jsxs)("h3", {
            children: [CE("buildAFactory2Game:powerStorage"), (0, Ip.jsx)("span", {
              children: Om(qE.baf2PowerCap)
            })]
          }), (PE > 0 || zE > 0) && (0, Ip.jsxs)("ul", {
            children: [PE > 0 && (0, Ip.jsx)(Ol, {
              item: "Charge Vault",
              label: `${(0,vO.h)(CE,"Charge Vault")} \xd7${PE}`,
              value: `+${Om(8e3*PE)}`
            }), zE > 0 && (0, Ip.jsx)(Ol, {
              item: "Battery Cell",
              label: `${CE("buildAFactory2Game:powerBatteries")} \xd7${zE}`,
              value: `+${Om(QE)}`
            })]
          })]
        }), (0, Ip.jsxs)("section", {
          children: [(0, Ip.jsxs)("h3", {
            children: [CE("buildAFactory2Game:powerUsing"), (0, Ip.jsx)("span", {
              children: IE(qE.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Ip.jsxs)("ul", {
            children: [0 === oE.length && 0 === bE && 0 === HE && (0, Ip.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: CE("buildAFactory2Game:powerNoUsers")
            }), oE.map((EE => {
              let [mE, XE, uE, OE, pE = 1, lE] = EE, UE = XE ? CE(ap[pE - 1], {
                name: (0, vO.h)(CE, mE)
              }) : (0, vO.h)(CE, mE);
              return void 0 !== lE && (UE = CE("buildAFactory2Game:powerFarmName", {
                name: UE,
                mob: CE(ZE(lE))
              })), (0, Ip.jsx)(Ol, {
                item: mE,
                label: `${UE} \xd7${uE}`,
                note: CE("buildAFactory2Game:powerRunning", {
                  amount: String(OE)
                }),
                value: OE > 0 ? IE(OE * pl(mE, XE, pE, lE), "\u2212") : CE("buildAFactory2Game:powerIdle"),
                dim: 0 === OE
              }, `${mE}|${XE}|${pE}|${lE}`)
            })), bE > 0 && (0, Ip.jsx)(Ol, {
              item: "Charging Pad",
              label: `${(0,vO.h)(CE,"Charging Pad")} \xd7${bE}`,
              value: CE("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), HE > 0 && (0, Ip.jsx)(Ol, {
              item: "Homestead Core",
              label: CE("buildAFactory2Game:powerCharge"),
              value: IE(HE, "\u2212")
            }), qE.baf2PowerStarved > 0 && (0, Ip.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Ip.jsx)(eO.d, {
                name: "triangle-exclamation"
              }), CE("buildAFactory2Game:powerStarved", {
                amount: String(qE.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Ul = XE(7006),
      Dl = XE(1991),
      ql = XE(6676);
    class Cl extends ql.b {}

    function Il(EE, mE) {
      const XE = () => {
          const XE = EE.get();
          if (!XE || !mE) return XE;
          const [uE, OE, pE] = XE.baf2PowerAt;
          return uE === mE[0] && OE === mE[1] && pE === mE[2] ? XE : null
        },
        [OE, pE] = (0, uE.useState)(XE);
      return (0, uE.useEffect)((() => (pE(XE()), EE.subscribe((() => {
        pE(XE())
      })))), [EE, ...null !== mE && void 0 !== mE ? mE : []]), OE
    }

    function cl(EE) {
      return {
        stored: EE.baf2PowerStored,
        cap: EE.baf2PowerCap,
        madePerS: EE.baf2PowerMadePerS,
        usedPerS: EE.baf2PowerUsedPerS
      }
    }

    function Ll(EE) {
      let {
        stored: mE,
        cap: XE
      } = EE;
      return (0, Ip.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Ip.jsx)("div", {
          style: {
            width: `${Math.min(100,100*mE/Math.max(1,XE))}%`
          }
        })
      })
    }

    function Ml(EE) {
      let {
        figures: mE,
        labelled: XE = !1
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = mE.madePerS - mE.usedPerS, {
        text: pE,
        draining: lE
      } = function(EE, mE) {
        let {
          stored: XE,
          cap: uE,
          madePerS: OE,
          usedPerS: pE
        } = mE;
        const lE = OE - pE;
        return XE >= uE ? {
          text: EE("buildAFactory2Game:powerFull"),
          draining: !1
        } : lE > .05 ? {
          text: EE("buildAFactory2Game:powerFullIn", {
            time: qp(EE, (uE - XE) / lE)
          }),
          draining: !1
        } : lE < -.05 ? {
          text: EE("buildAFactory2Game:powerEmptyIn", {
            time: qp(EE, XE / -lE)
          }),
          draining: !0
        } : {
          text: EE("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(uE, mE);
      return (0, Ip.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Ip.jsx)(Ll, {
          stored: mE.stored,
          cap: mE.cap
        }), (0, Ip.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Ip.jsx)("span", {
            children: uE(XE ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Om(mE.stored),
              cap: Om(mE.cap)
            })
          }), (0, Ip.jsxs)("span", {
            className: CO()("Baf2PowerNet", {
              Draining: lE
            }),
            children: [uE("buildAFactory2Game:powerPerSecond", {
              rate: lp(Math.abs(OE), OE < 0 ? "\u2212" : "+")
            }), " \xb7 ", pE]
          })]
        })]
      })
    }

    function el(EE) {
      let {
        stored: mE,
        cap: XE,
        rates: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)();
      return uE ? (0, Ip.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ip.jsx)(Ml, {
          figures: {
            stored: mE,
            cap: XE,
            madePerS: uE[0],
            usedPerS: uE[1]
          },
          labelled: !0
        })
      }) : (0, Ip.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Ip.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Ip.jsx)(Ll, {
            stored: mE,
            cap: XE
          }), (0, Ip.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Ip.jsx)("span", {
              children: OE("buildAFactory2Game:powerStoredLabelled", {
                stored: Om(mE),
                cap: Om(XE)
              })
            })
          })]
        })
      })
    }

    function Al(EE) {
      let {
        store: mE,
        close: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = Il(mE);
      return (0, Ip.jsx)(Ul.b, {
        close: XE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2PowerTitle",
                children: uE("buildAFactory2Game:powerTitle")
              }), (0, Ip.jsx)("p", {
                children: uE("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Ip.jsx)(Dl.l, {
              onClick: XE
            })]
          }), OE && (0, Ip.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Ip.jsx)(Ml, {
              figures: cl(OE)
            }), (0, Ip.jsx)(ll, {
              message: OE
            })]
          })]
        })
      })
    }

    function Pl(EE) {
      var mE;
      let {
        kind: XE,
        def: OE,
        Km: pE,
        power: lE,
        stored: UE,
        cap: DE
      } = EE;
      const {
        t: qE
      } = (0, MO.F)(), CE = Il(lE, pE), [IE, cE] = (0, uE.useState)(!1);
      return (0, Ip.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Ip.jsx)(Gp, {
          kind: XE,
          def: OE,
          input: null,
          tier: null !== (mE = null === CE || void 0 === CE ? void 0 : CE.baf2PowerTier) && void 0 !== mE ? mE : 1
        }), (0, Ip.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: qE("buildAFactory2Game:powerTitle")
        }), CE && (0, Ip.jsx)(Ml, {
          figures: cl(CE)
        }), !CE && (0, Ip.jsx)(el, {
          stored: UE,
          cap: DE,
          rates: null
        }), CE && (0, Ip.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            cE(!IE)
          },
          "aria-expanded": IE,
          children: qE(IE ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), CE && IE && (0, Ip.jsx)(ll, {
          message: CE
        })]
      })
    }
    class ol {
      constructor(EE) {
        this.sendMessageToServer = EE, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(EE, mE) {
        this.sendMessageToServer(EE, mE)
      }
      sendIslandEdit(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = XE, this.send(EE, mE), this.islandEdits.count
      }
      syncIslandEdits(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: XE
        } = this, uE = mE - XE.lastAtMs < bO.d;
        XE.count = uE ? Math.max(XE.count, EE) : EE
      }
    }
    const Jl = (0, uE.createContext)(null);

    function Tl() {
      const EE = (0, uE.useContext)(Jl);
      if (!EE) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return EE
    }

    function yl(EE, mE) {
      return null !== mE && void 0 !== mE ? mE : 1 === EE
    }

    function bl(EE, mE) {
      return EE.every((EE => {
        var XE;
        let [uE, , OE] = EE;
        return !yl(OE, null === (XE = mE.get(uE)) || void 0 === XE ? void 0 : XE.II)
      }))
    }

    function Hl(EE, mE, XE) {
      if (0 === EE.size) return EE;
      const uE = new Map(EE);
      for (const [OE, pE] of EE) {
        const EE = mE.find((EE => {
          let [mE] = EE;
          return mE === OE
        }));
        (!EE || pE.II === (1 === EE[2]) || pE.atMs < XE) && uE.delete(OE)
      }
      return uE
    }

    function hl(EE) {
      var mE;
      let {
        Km: XE,
        input: OE,
        drops: pE,
        seconds: lE
      } = EE;
      const {
        t: UE
      } = (0, MO.F)(), DE = Tl(), [qE, CE] = (0, uE.useState)(new Map);
      (0, uE.useEffect)((() => {
        pE && CE((EE => Hl(EE, pE, Date.now() - bO.d)))
      }), [pE]), (0, uE.useEffect)((() => {
        const EE = function(EE, mE) {
          let XE = null;
          for (const {
              atMs: uE
            }
            of EE.values()) XE = null === XE ? uE : Math.min(XE, uE);
          return null === XE ? null : XE + mE
        }(qE, bO.d);
        if (null === EE || !pE) return;
        const mE = setTimeout((() => {
          CE((EE => Hl(EE, pE, Date.now() - bO.d)))
        }), Math.max(0, EE - Date.now()) + 1);
        return () => {
          clearTimeout(mE)
        }
      }), [qE, pE]);
      const IE = dE(OE),
        cE = null !== IE && null !== pE && bl(pE, qE),
        LE = function(EE, mE, XE) {
          return null === EE || null === mE || bl(mE, XE) ? 0 : YE[nE[EE]]
        }(IE, pE, qE);
      return (0, Ip.jsxs)(Jp, {
        title: UE("buildAFactory2Game:farmDropsTitle", {
          seconds: lE
        }),
        count: null !== (mE = null === pE || void 0 === pE ? void 0 : pE.length) && void 0 !== mE ? mE : 0,
        children: [LE > 0 && (0, Ip.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: UE("buildAFactory2Game:farmDropsPower", {
            power: String(LE)
          })
        }), (null === IE || !pE) && (0, Ip.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: UE("buildAFactory2Game:farmDropsEmpty")
        }), cE && (0, Ip.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: UE("buildAFactory2Game:farmDropsAllVoided")
        }), null !== IE && (null === pE || void 0 === pE ? void 0 : pE.map((EE => {
          var mE;
          let [uE, OE, pE] = EE;
          const lE = OE < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            IE = yl(pE, null === (mE = qE.get(uE)) || void 0 === mE ? void 0 : mE.II);
          return (0, Ip.jsxs)("li", {
            className: CO()("Baf2Recipe Baf2FarmDrop", {
              Voided: !IE
            }),
            children: [(0, Ip.jsx)(Mp, {
              item: uE,
              amount: 1
            }), (0, Ip.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, vO.h)(UE, uE)
            }), (0, Ip.jsx)("span", {
              className: "Baf2FarmRate",
              children: UE(lE, {
                amount: String(OE)
              })
            }), (0, Ip.jsx)("button", {
              type: "button",
              className: CO()("Baf2FarmToggle SmallTextBold", {
                Kept: IE
              }),
              "aria-pressed": IE,
              onClick: () => {
                CE(new Map(qE).set(uE, {
                  II: !IE,
                  atMs: Date.now()
                })), DE.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [XE[0], XE[1], XE[2]],
                  baf2FarmVoidItem: uE
                })
              },
              children: UE(IE ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, uE)
        })))]
      })
    }
    var jl;
    const zl = String(null !== (jl = Hm.Synthesizer.waterPerOp) && void 0 !== jl ? jl : 0);

    function Ql(EE) {
      let {
        Km: mE,
        taught: XE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), pE = Tl(), [lE, UE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        null !== lE && XE === lE && UE(null)
      }), [lE, XE]);
      const DE = null !== lE && void 0 !== lE ? lE : XE;
      let qE = OE("buildAFactory2Game:synthPick");
      return null !== DE && (qE = OE("buildAFactory2Game:synthGrows", {
        name: (0, vO.h)(OE, DE),
        input: (0, vO.h)(OE, Mm),
        water: zl
      })), (0, Ip.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Ip.jsx)("div", {
          className: CO()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === DE
          }),
          children: qE
        }), (0, Ip.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: em.map(((EE, XE) => {
            const uE = (0, vO.h)(OE, EE),
              lE = EE === DE;
            return (0, Ip.jsx)("li", {
              children: (0, Ip.jsx)("button", {
                type: "button",
                className: CO()("Baf2SynthTile", {
                  Selected: lE
                }),
                title: uE,
                "aria-label": uE,
                "aria-pressed": lE,
                onClick: () => {
                  lE || (UE(EE), pE.send("baf2Synth", {
                    baf2SynthAt: [mE[0], mE[1], mE[2]],
                    baf2SynthChoice: XE
                  }))
                },
                children: (0, Ip.jsx)(AO.e, {
                  itemName: EE,
                  amount: 0
                })
              })
            }, EE)
          }))
        })]
      })
    }
    const Sl = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function il(EE) {
      let {
        kind: mE,
        tier: XE,
        coupled: uE,
        level: OE,
        slot: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), DE = um(jm);
      if (!uE && null !== XE && XE < DE) return (0, Ip.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Ip.jsx)(eO.d, {
            name: "lock"
          })
        }), (0, Ip.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: lE("buildAFactory2Game:upgradeLocked")
        }), (0, Ip.jsx)("span", {
          className: "Baf2TierTag",
          children: lE("buildAFactory2Game:tierTag", {
            tier: String(DE)
          })
        })]
      });
      const qE = function(EE, mE) {
          if (UE() && "Crusher" !== EE && null !== mE) {
            if (sl(Qm, mE)) return {
              item: Qm,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (sl(zm, mE)) return {
              item: zm,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: jm,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(mE, XE),
        CE = lE(uE ? Sl[OE - 1] : qE.emptyKey),
        IE = null !== XE ? function(EE, mE, XE, uE) {
          if (!UE() || !XE || "Crusher" === EE || mE < 10) return null;
          const OE = um(Qm);
          if (uE < 3 && OE > 1 && (2 === uE || mE >= OE)) return {
            tier: OE,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const pE = um(zm);
          if (1 === uE && pE > 1) return {
            tier: pE,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(mE, XE, uE, OE) : null;
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2UpgradeSocket", {
          Fitted: uE
        }),
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [uE && pE, !uE && (0, Ip.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Ip.jsx)(AO.e, {
              itemName: qE.item,
              amount: 0
            })
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Ip.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: lE("buildAFactory2Game:upgradeTitle")
          }), (0, Ip.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: CE
          }), uE && OE >= 2 && "Crusher" === mE && (0, Ip.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: lE("buildAFactory2Game:couplerCrusherHint")
          }), IE && null !== XE && XE < IE.tier && (0, Ip.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Ip.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Ip.jsx)(eO.d, {
                name: "lock"
              })
            }), lE(IE.lockedKey), (0, Ip.jsx)("span", {
              className: "Baf2TierTag",
              children: lE("buildAFactory2Game:tierTag", {
                tier: String(IE.tier)
              })
            })]
          }), IE && null !== XE && XE >= IE.tier && (0, Ip.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: lE(IE.nextKey)
          })]
        })]
      })
    }

    function sl(EE, mE) {
      const XE = um(EE);
      return XE > 1 && mE >= XE
    }
    var Rl = XE(9701);
    const Bl = (0, pm.y)(Hm.Condenser, Hm.Condenser.fluidMade),
      fl = .05;
    class Kl extends ql.b {}

    function gl(EE) {
      return lp(EE, "")
    }

    function Wl(EE, mE, XE) {
      return EE(mE ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: XE
      })
    }

    function xl(EE, mE, XE, uE) {
      return XE <= fl && uE <= fl ? null : uE <= fl || XE <= fl ? Wl(EE, mE, uE <= fl ? lp(XE, "+") : lp(uE, "\u2212")) : EE(mE ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: gl(XE),
        used: gl(uE)
      })
    }

    function Nl(EE, mE) {
      return Math.min(100, 100 * EE / Math.max(1, mE))
    }

    function Fl(EE) {
      let {
        stored: mE,
        cap: XE,
        netPerS: uE,
        rates: OE,
        cryo: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), UE = function(EE, mE, XE, uE) {
        return XE <= 0 ? EE("buildAFactory2Game:waterNoStorage") : mE >= XE ? EE("buildAFactory2Game:powerFull") : uE > fl ? EE("buildAFactory2Game:powerFullIn", {
          time: qp(EE, (XE - mE) / uE)
        }) : uE < -.05 ? mE <= 0 ? EE("buildAFactory2Game:waterEmpty") : EE("buildAFactory2Game:powerEmptyIn", {
          time: qp(EE, mE / -uE)
        }) : EE("buildAFactory2Game:powerSteady")
      }(lE, mE, XE, uE), DE = XE > 0 && mE < XE && Math.abs(uE) <= fl, qE = lE(pE ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), CE = null !== OE ? `${OE} \xb7 ${UE}` : DE ? qE : `${qE} \xb7 ${UE}`;
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Ip.jsx)("div", {
            style: {
              width: `${Nl(mE,XE)}%`
            }
          })
        }), (0, Ip.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Ip.jsx)("span", {
            children: XE > 0 && lE("buildAFactory2Game:powerStored", {
              stored: (0, pm.K)(mE),
              cap: (0, pm.K)(XE)
            })
          }), (0, Ip.jsx)("span", {
            className: CO()("Baf2WaterNet", {
              Draining: uE < -.05
            }),
            children: CE
          })]
        })]
      })
    }

    function wl(EE) {
      let {
        water: mE,
        at: XE,
        side: uE = null
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), pE = Tl(), [lE, UE, DE] = mE;
      return (0, Ip.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Ip.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: OE(null === uE ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${uE}`)
          }), (0, Ip.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              pE.send(pm.u, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [XE[0], XE[1], XE[2]],
                baf2WaterOpenCryo: "cryoOut" === uE
              })
            },
            children: OE("buildAFactory2Game:waterDetails")
          })]
        }), (0, Ip.jsx)(Fl, {
          stored: lE,
          cap: UE,
          netPerS: DE,
          rates: Wl(OE, "cryoOut" === uE, lp(Math.abs(DE), DE < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === uE
        })]
      })
    }

    function Gl(EE, mE) {
      var XE, uE, OE;
      const pE = !0 === mE.baf2WaterCryo,
        lE = null !== (XE = null === (uE = mE.baf2WaterMakers.find((EE => EE[0] === (pE ? pm.e : "Condenser")))) || void 0 === uE ? void 0 : uE[1]) && void 0 !== XE ? XE : 0,
        UE = [],
        DE = (mE, XE, uE) => {
          mE > 0 && UE.push(EE(1 === mE ? XE : uE, {
            count: String(mE)
          }))
        };
      return pE ? DE(lE, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : DE(lE, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), DE(null !== (OE = mE.baf2WaterPipes) && void 0 !== OE ? OE : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), DE(mE.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), UE.join(" \xb7 ")
    }

    function vl(EE, mE) {
      if (!0 === mE.baf2WaterCryo) return function(EE, mE) {
        const XE = Hm[pm.e];
        switch (mE.baf2WaterThis) {
          case "pipe":
            return {
              text: EE("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: EE("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var uE;
            const [OE, pE] = null !== (uE = mE.baf2WaterThisRates) && void 0 !== uE ? uE : [(0, pm.y)(XE, XE.cryoMade), (0, pm.y)(XE, XE.powerPerOp)];
            return !0 === mE.baf2WaterDriven ? {
              text: EE("buildAFactory2Game:cryoThisMixerDriven", {
                rate: gl(OE)
              }),
              bad: !1
            } : {
              text: EE("buildAFactory2Game:cryoThisMixer", {
                rate: gl(OE),
                power: gl(pE)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: EE("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(EE, mE);
      const XE = !0 === mE.baf2WaterDriven,
        uE = Hm.Condenser;
      switch (mE.baf2WaterThis) {
        case "pipe":
          return {
            text: EE("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: EE("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: EE("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: EE("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: EE("buildAFactory2Game:waterThisTank", {
              tank: (0, pm.K)(pm.n),
              cap: (0, pm.K)(mE.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var OE;
          const [pE, lE] = null !== (OE = mE.baf2WaterThisRates) && void 0 !== OE ? OE : [Bl, (0, pm.y)(uE, uE.powerPerOp)];
          return XE ? {
            text: EE("buildAFactory2Game:waterThisCondenserDriven", {
              rate: gl(pE)
            }),
            bad: !1
          } : {
            text: EE("buildAFactory2Game:waterThisCondenser", {
              rate: gl(pE),
              power: gl(lE)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: EE("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function nl(EE, mE) {
      const XE = mE.baf2WaterMakers.some((EE => !0 === EE[5]));
      if (!0 === mE.baf2WaterCryo) {
        const uE = mE.baf2WaterUsedPerS - mE.baf2WaterMadePerS,
          OE = XE || uE <= fl ? 0 : (0, pm.w)(uE);
        return 0 === OE ? null : OE > 1 ? EE("buildAFactory2Game:cryoNextMixers", {
          mixers: String(OE)
        }) : EE("buildAFactory2Game:cryoNextOne")
      }
      const uE = XE ? null : function(EE, mE) {
        const XE = mE - EE;
        return XE <= fl ? null : Math.ceil(XE / Bl)
      }(mE.baf2WaterMadePerS, mE.baf2WaterUsedPerS);
      return null === uE ? null : uE > 1 ? EE("buildAFactory2Game:waterNextCondensers", {
        condensers: String(uE)
      }) : EE("buildAFactory2Game:waterNextOne")
    }

    function Vl(EE) {
      let {
        item: mE,
        label: XE,
        note: uE,
        value: OE,
        dim: pE,
        bad: lE
      } = EE;
      return (0, Ip.jsxs)("li", {
        className: CO()("Baf2WaterRow", {
          Dim: pE,
          Bad: lE
        }),
        children: [(0, Ip.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, Ip.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Ip.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: XE
          }), uE && (0, Ip.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: uE
          })]
        }), (0, Ip.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: OE
        })]
      })
    }

    function Yl(EE) {
      return Rl.f[EE] ? EE : "Reactor Port"
    }

    function kl(EE) {
      let {
        message: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), uE = !0 === mE.baf2WaterCryo, OE = (EE, mE) => Wl(XE, uE, lp(EE, mE));
      return (0, Ip.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Ip.jsxs)("section", {
          children: [(0, Ip.jsxs)("h3", {
            children: [XE("buildAFactory2Game:waterMakes"), (0, Ip.jsx)("span", {
              children: OE(mE.baf2WaterMadePerS, "+")
            })]
          }), (0, Ip.jsxs)("ul", {
            children: [0 === mE.baf2WaterMakers.length && (0, Ip.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: XE(uE ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), mE.baf2WaterMakers.map((EE => {
              let [mE, uE, pE, lE, UE, DE] = EE;
              const qE = XE("buildAFactory2Game:powerRunning", {
                amount: String(pE)
              });
              let CE = UE > 0 ? XE("buildAFactory2Game:waterMakerPower", {
                running: qE,
                power: gl(UE)
              }) : qE;
              return DE && (CE = XE(0 === pE && lE <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Ip.jsx)(Vl, {
                item: mE,
                label: `${(0,vO.h)(XE,mE)} \xd7${uE}`,
                note: CE,
                value: pE > 0 || DE && lE > 0 ? OE(lE, "+") : XE("buildAFactory2Game:powerIdle"),
                dim: 0 === pE && !DE,
                bad: DE
              }, mE)
            }))]
          })]
        }), (0, Ip.jsxs)("section", {
          children: [(0, Ip.jsxs)("h3", {
            children: [XE("buildAFactory2Game:waterUses"), (0, Ip.jsx)("span", {
              children: OE(mE.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Ip.jsxs)("ul", {
            children: [0 === mE.baf2WaterUsers.length && (0, Ip.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: XE(uE ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), mE.baf2WaterUsers.map((EE => {
              let [mE, uE, pE, lE] = EE;
              const UE = Rl.f[mE] ? (0, vO.h)(XE, mE) : mE;
              return (0, Ip.jsx)(Vl, {
                item: Yl(mE),
                label: uE > 1 ? `${UE} \xd7${uE}` : UE,
                note: lE ? XE("buildAFactory2Game:waterPortFirst") : void 0,
                value: pE > 0 ? OE(pE, "\u2212") : XE("buildAFactory2Game:powerIdle"),
                dim: 0 === pE
              }, mE)
            }))]
          })]
        })]
      })
    }

    function rl(EE) {
      var mE, XE, uE, OE, pE;
      let {
        store: lE,
        close: UE
      } = EE;
      const {
        t: DE
      } = (0, MO.F)(), qE = (0, ql.d)(lE), CE = null !== (mE = null === qE || void 0 === qE ? void 0 : qE.baf2WaterStored) && void 0 !== mE ? mE : 0, IE = null !== (XE = null === qE || void 0 === qE ? void 0 : qE.baf2WaterCap) && void 0 !== XE ? XE : 0, cE = null !== (uE = null === qE || void 0 === qE ? void 0 : qE.baf2WaterMadePerS) && void 0 !== uE ? uE : 0, LE = null !== (OE = null === qE || void 0 === qE ? void 0 : qE.baf2WaterUsedPerS) && void 0 !== OE ? OE : 0, ME = null !== (pE = null === qE || void 0 === qE ? void 0 : qE.baf2WaterNetPerS) && void 0 !== pE ? pE : cE - LE, eE = qE && vl(DE, qE), AE = qE && nl(DE, qE), PE = !0 === (null === qE || void 0 === qE ? void 0 : qE.baf2WaterCryo);
      return (0, Ip.jsx)(Ul.b, {
        close: UE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== qE && IE <= 0 ? (0, Ip.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Ip.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Ip.jsx)(AO.e, {
                  itemName: PE ? pX.f : pm.j,
                  amount: 0
                })
              }), (0, Ip.jsxs)("div", {
                children: [(0, Ip.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: DE(PE ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), qE && (0, Ip.jsx)("p", {
                  children: Gl(DE, qE)
                })]
              })]
            }), (0, Ip.jsx)(Dl.l, {
              onClick: UE
            })]
          }), qE && eE && (0, Ip.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Ip.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Ip.jsx)(Fl, {
                stored: CE,
                cap: IE,
                netPerS: ME,
                cryo: PE,
                rates: xl(DE, PE, cE, LE)
              })
            }), (0, Ip.jsx)("div", {
              className: CO()("Baf2WaterThis", {
                Bad: eE.bad
              }),
              children: eE.text
            }), qE.baf2WaterDriven && (0, Ip.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Ip.jsx)(eO.d, {
                name: "bolt"
              }), DE(PE ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), AE && (0, Ip.jsx)("p", {
              className: "Baf2WaterNext",
              children: AE
            }), (0, Ip.jsx)(kl, {
              message: qE
            })]
          })]
        })
      })
    }

    function Zl(EE) {
      let {
        requests: mE,
        children: XE
      } = EE;
      return (0, Ip.jsx)(Jl.Provider, {
        value: mE,
        children: (0, Ip.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: EE => {
            EE.repeat && "Enter" === EE.key && (EE.preventDefault(), EE.stopPropagation())
          },
          children: XE
        })
      })
    }
    class dl {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(EE, mE) {
        const XE = this.get(EE);
        XE && null === mE.opLeftMs && null === mE.fuelLeftMs && mE.status === XE.status ? mE = {
          ...mE,
          opLeftMs: XE.opLeftMs,
          fuelLeftMs: XE.fuelLeftMs,
          burning: XE.burning
        } : this.updates++, this.pos = EE, this.view = mE;
        for (const uE of this.listeners) uE()
      }
      get(EE) {
        return null !== this.pos && this.pos[0] === EE[0] && this.pos[1] === EE[1] && this.pos[2] === EE[2] ? this.view : null
      }
      forget(EE) {
        null !== this.get(EE) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
    }

    function al(EE, mE, XE, uE) {
      return "noFuel" === mE && uE && !rm(Hm[EE]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === mE && !0 === (null === XE || void 0 === XE ? void 0 : XE.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === mE && !0 === (null === XE || void 0 === XE ? void 0 : XE.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === mE && !0 === (null === XE || void 0 === XE ? void 0 : XE.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === mE && !0 === (null === XE || void 0 === XE ? void 0 : XE.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : tl(mE, XE) ? "buildAFactory2Game:machineStatus_noInputShort" : function(EE, mE) {
        const XE = Hm[EE];
        if ("noFuel" === mE && void 0 !== XE.fuels) return rm(XE) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (XE.mobFarm && ("noInput" === mE || "badInput" === mE)) return `buildAFactory2Game:machineStatus_${mE}MobFarm`;
        if ("outputFull" === mE && (void 0 !== XE.table || XE.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === mE && gm(XE)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== XE.cryoMade && ("noInput" === mE || "noOutlet" === mE || "fluidFull" === mE)) return `buildAFactory2Game:machineStatus_${mE}Mixer`;
        return `buildAFactory2Game:machineStatus_${mE}`
      }(EE, mE)
    }

    function tl(EE, mE) {
      return "noInput" === EE && null !== mE && void 0 !== mE && mE.input && mE.inputShort ? {
        input: mE.input,
        short: mE.inputShort
      } : null
    }

    function EU(EE) {
      return IO(EE) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== EE.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function mU(EE) {
      const mE = (0, GE.ld)(EE);
      return `Baf2Pane Baf2Pane${mE.charAt(0).toUpperCase()}${mE.slice(1)}`
    }

    function XU(EE, mE) {
      const [XE, OE] = (0, uE.useState)((() => EE.get(mE)));
      return (0, uE.useEffect)((() => {
        OE(EE.get(mE));
        const XE = EE.subscribe((() => {
          OE(EE.get(mE))
        }));
        return () => {
          XE(), EE.forget(mE)
        }
      }), [EE, ...mE]), XE
    }

    function uU(EE, mE, XE, uE) {
      const OE = Hm[EE],
        pE = mE && OE.couplable ? Rm(OE, XE) : OE,
        lE = null !== uE && Vm(pE) ? function(EE, mE) {
          var XE;
          return null !== (XE = null !== mE && Vm(EE) ? am[mE] : void 0) && void 0 !== XE ? XE : EE.opMs
        }(pE, tm(uE)) : pE.opMs;
      return lE === pE.opMs ? pE : {
        ...pE,
        opMs: lE
      }
    }

    function OU(EE) {
      let {
        running: mE,
        opMs: XE,
        opLeftMs: uE,
        updateCount: OE
      } = EE;
      return (0, Ip.jsx)("div", {
        className: CO()("Baf2MachineProgress", {
          Running: mE
        }),
        children: (0, Ip.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: XE / 1e3 + "s",
            animationDelay: null === uE ? void 0 : (uE - XE) / 1e3 + "s"
          }
        }, OE)
      })
    }

    function pU(EE) {
      let {
        running: mE,
        leftMs: XE,
        periodMs: uE,
        updateCount: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), lE = Math.min(Math.max(null !== XE && void 0 !== XE ? XE : 0, 0), uE), UE = mE && lE > 0, DE = pE("buildAFactory2Game:machineBarFuel");
      return (0, Ip.jsx)("div", {
        className: CO()("Baf2FuelBurn", {
          Draining: UE
        }),
        role: "img",
        title: DE,
        "aria-label": DE,
        children: (0, Ip.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: UE ? {
            animationDuration: uE / 1e3 + "s",
            animationDelay: (lE - uE) / 1e3 + "s"
          } : {
            transform: `scaleY(${lE/uE})`
          }
        }, OE)
      })
    }

    function lU(EE, mE, XE) {
      let [uE, OE] = XE;
      const pE = 1 !== uE ? LO(mE) : null;
      return {
        amount: uE,
        have: OE,
        item: EE(pE || (0, vO.e)(mE))
      }
    }

    function UU(EE) {
      return Vm(EE) ? "buildAFactory2Game:machineBarMining" : Ym(EE) ? "buildAFactory2Game:machineBarCutting" : void 0 !== EE.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function DU(EE) {
      var mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE, JE;
      let {
        kind: TE,
        Km: yE,
        store: bE,
        power: HE,
        renderSlot: hE
      } = EE;
      const {
        t: jE
      } = (0, MO.F)(), zE = XU(bE, yE), QE = Hm[TE], SE = null !== (mE = null === zE || void 0 === zE ? void 0 : zE.coupled) && void 0 !== mE && mE, iE = null !== (XE = null === zE || void 0 === zE ? void 0 : zE.couplerLevel) && void 0 !== XE ? XE : 1, sE = uU(TE, SE, iE, null !== (uE = null === zE || void 0 === zE || null === (OE = zE.dug) || void 0 === OE ? void 0 : OE.item) && void 0 !== uE ? uE : null), RE = null !== (pE = null === zE || void 0 === zE ? void 0 : zE.status) && void 0 !== pE ? pE : null, BE = null !== (lE = null === zE || void 0 === zE ? void 0 : zE.power) && void 0 !== lE ? lE : null, fE = null !== (UE = null === zE || void 0 === zE ? void 0 : zE.opLeftMs) && void 0 !== UE ? UE : null, KE = null !== (DE = null === zE || void 0 === zE ? void 0 : zE.dug) && void 0 !== DE ? DE : null, gE = null !== KE && Vm(QE) ? am[null !== (qE = tm(KE.item)) && void 0 !== qE ? qE : ""] : void 0, WE = void 0 === gE ? null : 6e4 / gE, xE = null !== (CE = null === zE || void 0 === zE ? void 0 : zE.powerCap) && void 0 !== CE ? CE : 4e3, NE = null !== (IE = null === zE || void 0 === zE ? void 0 : zE.tier) && void 0 !== IE ? IE : null, FE = void 0 !== sE.powerMade, wE = null !== QE.fuelSlot ? hE(QE.fuelSlot) : null, GE = sm(QE), vE = !SE && !0 === (null === zE || void 0 === zE ? void 0 : zE.fuelFed), nE = !SE && !0 === (null === zE || void 0 === zE ? void 0 : zE.fuelFeeds), VE = null !== QE.fuelSlot && !SE, YE = null !== (cE = null === zE || void 0 === zE ? void 0 : zE.fuelLeftMs) && void 0 !== cE ? cE : null, kE = function(EE, mE, XE) {
        var uE;
        const OE = null === mE ? void 0 : Zm[mE];
        return Math.max(null !== (uE = null !== OE && void 0 !== OE ? OE : XE) && void 0 !== uE ? uE : 0, EE.opMs)
      }(sE, null !== (LE = null === zE || void 0 === zE ? void 0 : zE.burning) && void 0 !== LE ? LE : null, YE), rE = null !== (ME = null === zE || void 0 === zE ? void 0 : zE.fuelKeep) && void 0 !== ME ? ME : null, ZE = null === RE ? null : al(TE, RE, zE, vE), dE = null === RE ? null : tl(RE, zE);
      return (0, Ip.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ip.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: jE((0, vO.e)(TE))
          }), KE && (0, Ip.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [jE("Tree Cutter" === TE ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Ip.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ip.jsx)(AO.e, {
                itemName: KE.item,
                amount: 0
              })
            }), (0, Ip.jsx)(PO.c, {
              text: KE.name
            })]
          }), null !== WE && (0, Ip.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: jE("buildAFactory2Game:machineDigsFixed", {
              perMin: String(WE)
            })
          }), (null === zE || void 0 === zE ? void 0 : zE.field) && (0, Ip.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Ip.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Ip.jsx)(AO.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), jE("buildAFactory2Game:machineField", {
              planted: String(zE.field[0]),
              ripe: String(zE.field[1])
            })]
          }), (0, Ip.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ip.jsxs)("div", {
              className: CO()("Baf2MachineColumn", {
                Baf2Burns: VE
              }),
              children: [null !== sE.inputSlot && (0, Ip.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Ip.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jE(EU(sE))
                }), hE(sE.inputSlot)]
              }), null !== QE.fuelSlot && !SE && (0, Ip.jsxs)("div", {
                className: CO()("Baf2MachineSlot", {
                  Baf2FuelFed: vE
                }),
                children: [(0, Ip.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [vE && (0, Ip.jsx)(eO.d, {
                    name: "fire"
                  }), jE("buildAFactory2Game:machineFuel")]
                }), (0, Ip.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Ip.jsx)(pU, {
                    running: "running" === RE,
                    leftMs: YE,
                    periodMs: kE,
                    updateCount: bE.updateCount
                  }), wE]
                })]
              }), null !== QE.fuelSlot && SE && (0, Ip.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Ip.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: jE("buildAFactory2Game:machineFuel")
                }), (0, Ip.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: jE("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": jE("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Ip.jsx)(eO.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Ip.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jE(UU(sE))
              }), (0, Ip.jsx)(OU, {
                running: "running" === RE,
                opMs: sE.opMs,
                opLeftMs: fE,
                updateCount: bE.updateCount
              })]
            }), sE.outputSlots.length > 0 && (0, Ip.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ip.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: jE("buildAFactory2Game:machineOutput")
              }), (0, Ip.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: sE.outputSlots.map((EE => (0, Ip.jsx)("div", {
                  children: hE(EE)
                }, EE)))
              })]
            }), null !== BE && FE && (0, Ip.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Ip.jsx)("div", {
                style: {
                  height: 100 * BE / xE + "%"
                }
              })
            })]
          }), VE && null !== rE && (0, Ip.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ip.jsx)(eO.d, {
              name: "arrows-rotate"
            }), jE(Ym(sE) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(rE)
            })]
          }), (vE || nE) && (0, Ip.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Ip.jsx)(eO.d, {
              name: "fire"
            }), jE(vE ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), QE.couplable && (0, Ip.jsx)(il, {
            kind: TE,
            tier: NE,
            coupled: SE,
            level: iE,
            slot: GE === QE.fuelSlot ? wE : null !== GE ? hE(GE) : null
          }), null !== BE && !FE && !0 === (null === zE || void 0 === zE ? void 0 : zE.reactorPowered) && (0, Ip.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: jE("buildAFactory2Game:machineReactorPowered")
          }), null !== BE && !FE && !0 !== (null === zE || void 0 === zE ? void 0 : zE.reactorPowered) && (0, Ip.jsx)(el, {
            stored: BE,
            cap: xE,
            rates: null !== (eE = null === zE || void 0 === zE ? void 0 : zE.powerRates) && void 0 !== eE ? eE : null
          }), (null === zE || void 0 === zE ? void 0 : zE.water) && (0, Ip.jsx)(wl, {
            water: zE.water,
            at: yE,
            side: zE.cryo ? "waterIn" : null
          }), (null === zE || void 0 === zE ? void 0 : zE.cryo) && (0, Ip.jsx)(wl, {
            water: zE.cryo,
            at: yE,
            side: "cryoOut"
          }), null !== zE && void 0 !== zE && zE.inertCoupler ? (0, Ip.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: jE("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, vO.h)(jE, zE.inertCoupler)
            })
          }) : null !== ZE && (0, Ip.jsx)("div", {
            className: CO()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== RE
            }),
            children: jE(ZE, dE ? lU(jE, dE.input, dE.short) : void 0)
          })]
        }), (0, Ip.jsxs)("div", {
          className: CO()("Baf2MachineSide", {
            Baf2SynthSide: gm(QE)
          }),
          children: [gm(QE) && (0, Ip.jsx)(Ql, {
            Km: yE,
            taught: null !== (AE = null === zE || void 0 === zE ? void 0 : zE.taught) && void 0 !== AE ? AE : null
          }, yE.join(",")), FE && (0, Ip.jsx)(Pl, {
            kind: TE,
            def: sE,
            Km: yE,
            power: HE,
            stored: null !== BE && void 0 !== BE ? BE : 0,
            cap: xE
          }), aE(QE) && (0, Ip.jsx)(hl, {
            Km: yE,
            input: null !== (PE = null === zE || void 0 === zE ? void 0 : zE.input) && void 0 !== PE ? PE : null,
            drops: null !== (oE = null === zE || void 0 === zE ? void 0 : zE.farm) && void 0 !== oE ? oE : null,
            seconds: String(sE.opMs / 1e3)
          }), !FE && !aE(QE) && !gm(QE) && (0, Ip.jsx)(Gp, {
            kind: TE,
            def: sE,
            input: null !== (JE = null === zE || void 0 === zE ? void 0 : zE.input) && void 0 !== JE ? JE : null,
            tier: null !== NE && void 0 !== NE ? NE : 1,
            noSeeds: !0 === (null === zE || void 0 === zE ? void 0 : zE.noSeeds),
            doubleRelay: !0 === (null === zE || void 0 === zE ? void 0 : zE.doubleRelay)
          })]
        })]
      })
    }

    function qU(EE, mE, XE, uE) {
      var OE;
      const pE = Hm[EE],
        lE = [pE.inputSlot, pE.fuelSlot, ...null !== (OE = pE.inputSlots) && void 0 !== OE ? OE : []].filter((EE => null !== EE));
      return {
        render: OE => {
          let {
            Km: pE,
            renderSlot: lE
          } = OE;
          return (0, Ip.jsx)(Zl, {
            requests: uE,
            children: (0, Ip.jsx)(DU, {
              kind: EE,
              Km: pE,
              store: mE,
              power: XE,
              renderSlot: lE
            })
          })
        },
        quickMoveRange: lE.length > 0 ? [Math.min(...lE), Math.max(...lE) + 1] : [0, 0],
        className: mU(EE)
      }
    }
    const CU = "Assembler";

    function IU(EE) {
      var mE, XE, uE, OE, pE, lE, UE, DE, qE;
      let {
        Km: CE,
        store: IE,
        renderSlot: cE
      } = EE;
      const {
        t: LE
      } = (0, MO.F)(), ME = XU(IE, CE), eE = null !== (mE = null === ME || void 0 === ME ? void 0 : ME.tier) && void 0 !== mE ? mE : 1, AE = null !== (XE = null === ME || void 0 === ME ? void 0 : ME.taught) && void 0 !== XE ? XE : null, PE = Fm(CU, {
        coupled: !1,
        taught: AE
      }), oE = null !== (uE = PE.bench) && void 0 !== uE ? uE : null, JE = null !== (OE = null === ME || void 0 === ME ? void 0 : ME.status) && void 0 !== OE ? OE : null, TE = null !== (pE = null === ME || void 0 === ME ? void 0 : ME.power) && void 0 !== pE ? pE : null, yE = null !== (lE = null === ME || void 0 === ME ? void 0 : ME.powerCap) && void 0 !== lE ? lE : 4e3;
      return (0, Ip.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Ip.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: LE((0, vO.e)(CU))
          }), oE && (0, Ip.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [LE("buildAFactory2Game:benchMakes"), (0, Ip.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Ip.jsx)(AO.e, {
                itemName: oE.output,
                amount: 0
              })
            }), (null === ME || void 0 === ME ? void 0 : ME.taughtName) && (0, Ip.jsx)(PO.c, {
              text: ME.taughtName
            }), oE.outputAmount > 1 && (0, Ip.jsxs)("span", {
              children: ["\xd7", oE.outputAmount]
            })]
          }), !oE && (0, Ip.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: LE("buildAFactory2Game:benchTeachHint")
          }), (0, Ip.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Ip.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (UE = PE.inputSlots) && void 0 !== UE ? UE : []).map(((EE, mE) => {
                const XE = null === oE || void 0 === oE ? void 0 : oE.inputs[mE];
                return (0, Ip.jsxs)("div", {
                  className: CO()("Baf2BenchInput", {
                    Spare: !XE
                  }),
                  children: [(0, Ip.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [cE(EE), XE && (0, Ip.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Ip.jsx)(AO.e, {
                        itemName: XE.item,
                        amount: 0
                      })
                    })]
                  }), (0, Ip.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: XE ? `\xd7${XE.amount}` : "\xa0"
                  })]
                }, EE)
              }))
            }), (0, Ip.jsx)(OU, {
              running: "running" === JE,
              opMs: PE.opMs,
              opLeftMs: null !== (DE = null === ME || void 0 === ME ? void 0 : ME.opLeftMs) && void 0 !== DE ? DE : null,
              updateCount: IE.updateCount
            }), (0, Ip.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Ip.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: LE("buildAFactory2Game:machineOutput")
              }), (0, Ip.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: PE.outputSlots.map((EE => (0, Ip.jsx)("div", {
                  children: cE(EE)
                }, EE)))
              })]
            })]
          }), null !== TE && (0, Ip.jsx)(el, {
            stored: TE,
            cap: yE,
            rates: null !== (qE = null === ME || void 0 === ME ? void 0 : ME.powerRates) && void 0 !== qE ? qE : null
          }), null !== JE && (0, Ip.jsx)("div", {
            className: CO()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== JE
            }),
            children: LE(al(CU, JE, ME, !1))
          }), oE && oE.inputs.length > 1 && (0, Ip.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: LE("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Ip.jsx)(np, {
            taught: AE,
            tier: eE
          }), oE && (0, Ip.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: LE("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function cU(EE) {
      var mE;
      const XE = null !== (mE = Hm[CU].inputSlots) && void 0 !== mE ? mE : [];
      return {
        render: mE => {
          let {
            Km: XE,
            renderSlot: uE
          } = mE;
          return (0, Ip.jsx)(IU, {
            Km: XE,
            store: EE,
            renderSlot: uE
          })
        },
        quickMoveRange: [Math.min(...XE), Math.max(...XE) + 1],
        className: mU(CU)
      }
    }
    var LU = XE(129),
      MU = XE(1441),
      eU = XE(3930);
    const AU = 600,
      PU = .5,
      oU = 4,
      JU = 1200,
      TU = 140,
      yU = 100,
      bU = 32,
      HU = 16,
      hU = 100.5,
      jU = 90,
      zU = 1.5,
      QU = 50;

    function SU(EE) {
      switch (yX(EE)) {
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
    const iU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function sU(EE) {
      const mE = Math.ceil(60 * EE / yU);
      return {
        fuel: Math.max(bU, mE),
        waste: Math.max(HU, mE)
      }
    }

    function RU(EE, mE, XE) {
      const [uE, OE, pE] = [EE - 2, mE - 2, XE - 2];
      return 2 * (uE * OE + OE * pE + pE * uE) * TU
    }

    function BU(EE, mE, XE) {
      return Math.max(0, EE - 2) * Math.max(0, mE - 2) * Math.max(0, XE - 2)
    }

    function fU(EE, mE) {
      const [XE, uE, OE] = EE, pE = XE * uE * OE, lE = new Float32Array(pE);
      let UE = 0,
        DE = 0,
        qE = 0,
        CE = 0,
        IE = 0;
      const cE = (EE, pE, lE) => EE < 0 || EE >= XE || pE < 0 || pE >= uE || lE < 0 || lE >= OE ? 0 : mE[(pE * OE + lE) * XE + EE];
      for (let AE = 0; AE < uE; AE++)
        for (let EE = 0; EE < OE; EE++)
          for (let uE = 0; uE < XE; uE++) {
            const pE = (AE * OE + EE) * XE + uE,
              LE = mE[pE];
            if (1 === LE) {
              UE++;
              let mE = 0;
              for (const [XE, OE, pE] of iU) {
                const lE = cE(uE + XE, AE + OE, EE + pE);
                1 !== lE && 2 !== lE || mE++
              }
              lE[pE] = AU * (1 + PU * Math.min(mE, oU)), CE += lE[pE]
            } else if (2 === LE) DE++;
            else if (3 === LE) {
              qE++;
              iU.some((mE => {
                let [XE, OE, pE] = mE;
                return 1 === cE(uE + XE, AE + OE, EE + pE)
              })) && (IE += JU)
            }
          }
      const LE = RU(XE + 2, uE + 2, OE + 2),
        ME = Math.min(CE, IE, LE),
        eE = UE > 0 ? CE * yU / UE : 0;
      return {
        rods: UE,
        graphite: DE,
        channels: qE,
        fuelHeat: CE,
        cooling: IE,
        size: LE,
        max: ME,
        vol: pE,
        powerPerUnit: eE,
        pelletsPerMin: eE > 0 ? ME / eE * 60 : 0,
        waterPerS: ME * pm.m,
        rodHeat: lE
      }
    }
    const KU = 0,
      gU = 1,
      WU = 6,
      xU = 7,
      NU = 8;

    function FU(EE, mE) {
      const [XE, uE, OE] = EE, pE = new Uint8Array(XE * uE * OE), lE = (EE, pE, lE) => EE < 0 || EE >= XE || pE < 0 || pE >= uE || lE < 0 || lE >= OE ? 0 : mE[(pE * OE + lE) * XE + EE];
      for (let UE = 0; UE < uE; UE++)
        for (let EE = 0; EE < OE; EE++)
          for (let uE = 0; uE < XE; uE++) {
            const DE = (UE * OE + EE) * XE + uE,
              qE = mE[DE];
            if (1 === qE) {
              let mE = 0;
              for (const [XE, OE, pE] of iU) {
                const DE = lE(uE + XE, UE + OE, EE + pE);
                mE += 1 === DE || 2 === DE ? 1 : 0
              }
              pE[DE] = gU + Math.min(mE, oU)
            } else if (3 === qE) {
              const mE = iU.some((mE => {
                let [XE, OE, pE] = mE;
                return 1 === lE(uE + XE, UE + OE, EE + pE)
              }));
              pE[DE] = mE ? WU : xU
            } else 2 === qE && (pE[DE] = NU)
          }
      return pE
    }

    function wU(EE) {
      return EE.fuelHeat <= EE.cooling && EE.fuelHeat <= EE.size ? "fuel" : EE.cooling <= EE.size ? "cooling" : "size"
    }
    const GU = jU;

    function vU(EE, mE, XE) {
      return Math.round(EE * mE * XE * 25e3 * (1 + .25 * (Math.min(EE, mE, XE) - 2)))
    }

    function nU(EE) {
      return Math.max(0, Math.min(pm.g, EE))
    }

    function VU(EE, mE, XE) {
      const uE = mE * nU(XE);
      return EE <= 0 ? 0 : uE > 0 ? Math.min(200, 100 * EE / uE) : 200
    }

    function YU(EE, mE) {
      const XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? zU : 1;
      return Math.min(EE.fuelHeat * XE, EE.cooling * nU(mE), EE.size * XE)
    }

    function kU(EE) {
      return 2 + EE / 10
    }
    const rU = "buildAFactory2Game:";

    function ZU(EE) {
      var mE;
      return null !== (mE = EE.baf2RxMood) && void 0 !== mE ? mE : function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const XE = [
          ["calm", 50],
          ["warm", GU],
          ["hot", hU]
        ];
        for (const [uE, OE] of XE)
          if (EE < OE + (uE === mE ? 3 : 0)) return uE;
        return "alarm"
      }(EE.baf2RxHeat)
    }
    const dU = 120;

    function aU(EE) {
      const mE = EE.baf2RxState;
      if ("running" === mE && EE.baf2RxHeat > hU) return {
        label: `${rU}rxState_tooHot`,
        tone: "bad",
        fix: `${rU}rxFix_tooHot`
      };
      switch (mE) {
        case "running":
          return {
            label: `${rU}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${rU}rxState_idle`, tone: "off", fix: `${rU}rxFix_idle`
          };
        case "scram":
          return {
            label: `${rU}rxState_scram`, tone: "off", fix: EE.baf2RxHeat < QU ? `${rU}rxFix_scramCool` : `${rU}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${rU}rxState_${mE}`, tone: "off", fix: `${rU}rxFix_${mE}`
          };
        case "melted":
          return {
            label: `${rU}rxState_melted`, tone: "bad", fix: `${rU}rxFix_melted`
          };
        default:
          return {
            label: `${rU}rxState_${mE}`, tone: "warn", fix: `${rU}rxFix_${mE}`
          }
      }
    }

    function tU(EE) {
      const [mE, XE, uE] = EE.baf2RxStats;
      return {
        fuelHeat: mE,
        cooling: XE * (EE.baf2RxCryo ? Math.max(1, nU(EE.baf2RxWater / 100)) : 1),
        size: uE
      }
    }

    function ED(EE) {
      var mE;
      const XE = "idle" === EE.baf2RxState || "running" === EE.baf2RxState && EE.baf2RxHeat <= hU || "scram" === EE.baf2RxState && EE.baf2RxHeat < QU;
      if (0 === (EE.baf2RxFlags & wE) || !EE.baf2RxFormed || !XE) return null;
      const {
        fuelHeat: uE,
        cooling: OE,
        size: pE
      } = tU(EE), lE = Math.min(uE, OE, pE), UE = wU({
        fuelHeat: uE,
        cooling: OE,
        size: pE
      }), DE = "cooling" === UE && !0 === EE.baf2RxCryoOpen && !EE.baf2RxCryo, qE = null !== (mE = EE.baf2RxCells) && void 0 !== mE ? mE : "", CE = ("fuel" === UE || "cooling" === UE && !0 === EE.baf2RxCryo) && qE.length > 0 && !qE.includes(String(0)), IE = DE ? "Cryo" : "scram" === EE.baf2RxState ? "Off" : "";
      return lE < 12e3 ? {
        key: `${rU}rxGrow_${CE?"full":UE}${IE}`,
        amount: lE
      } : null
    }

    function mD(EE, mE) {
      return EE[0] === mE[0] && EE[1] === mE[1] && EE[2] === mE[2]
    }

    function XD(EE) {
      return [...EE].sort(((EE, mE) => Number(mE[2] < mE[1]) - Number(EE[2] < EE[1])))
    }

    function uD(EE, mE) {
      return mE.some((mE => {
        let [XE, uE] = mE;
        return !(uE <= 0) && ["edge", "cap", "wall", "inside"].some((mE => XE === ZX(EE, mE)))
      }))
    }

    function OD(EE, mE, XE) {
      const uE = EE.baf2RxFuel - EE.baf2RxPu > 0 ? XE : 0;
      return {
        full: EE.baf2RxWaste > mE - 3,
        fullInS: uE > 0 ? Math.max(0, mE - EE.baf2RxWaste) / uE : null
      }
    }
    const pD = {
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

    function lD(EE) {
      return UD[EE]
    }
    const UD = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function DD(EE) {
      let [mE, XE, uE] = EE;
      return Math.ceil(RU(mE, XE, uE) * pm.m)
    }

    function qD(EE, mE) {
      return "battery" === EE ? mE[0] * mE[1] * mE[2] : function(EE) {
        let [mE, XE, uE] = EE;
        return mE * XE * uE - Math.max(0, mE - 2) * Math.max(0, XE - 2) * Math.max(0, uE - 2)
      }(mE) - 1
    }

    function CD(EE) {
      const mE = Math.max(0, EE);
      if (mE < 10) return String(Math.round(10 * mE) / 10);
      if (mE < 1e4) return Math.round(mE).toLocaleString("en-US");
      if (mE < 1e6) return `${mE<1e5?(Math.floor(mE/100)/10).toFixed(1):Math.floor(mE/1e3)}k`;
      const XE = mE / 1e6;
      return `${XE<10?(Math.floor(100*XE)/100).toFixed(2):XE<100?(Math.floor(10*XE)/10).toFixed(1):Math.floor(XE)}M`
    }

    function ID(EE) {
      return EE <= 0 ? "0" : EE >= 10 ? String(Math.round(EE)) : EE.toFixed(EE >= 1 ? 1 : 2)
    }

    function cD(EE) {
      const mE = GX(EE, 0),
        XE = GX(EE, xX(EE) - 1);
      return {
        lo: [Math.min(mE[0], XE[0]), Math.min(mE[1], XE[1]), Math.min(mE[2], XE[2])],
        hi: [Math.max(mE[0], XE[0]) + 1, Math.max(mE[1], XE[1]) + 1, Math.max(mE[2], XE[2]) + 1]
      }
    }
    const LD = "buildAFactory2Game:",
      MD = [`${LD}colNorth`, `${LD}colEast`, `${LD}colSouth`, `${LD}colWest`];

    function eD(EE) {
      return function(EE) {
        if (!Number.isFinite(EE)) return "";
        const mE = Math.max(1, Math.round(EE));
        if (mE < 60) return `${mE}s`;
        const XE = mE % 60;
        return 0 === XE ? mE / 60 + "m" : `${Math.floor(mE/60)}m ${XE}s`
      }(function(EE) {
        const mE = dX.FOCUS_BY_LASERS[Math.max(0, Math.min(4, EE))];
        return mE > 0 ? dX.NOVA_FOCUS / mE : 1 / 0
      }(EE))
    }

    function AD(EE) {
      const mE = Math.abs(Math.round(EE));
      return mE < 1e3 ? Math.round(EE).toLocaleString("en-US") : mE < 1e6 ? `${mE<1e5?(EE/1e3).toFixed(1).replace(/\.0$/,""):Math.round(EE/1e3)}k` : `${(EE/1e6).toFixed(mE<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function PD(EE, mE, XE) {
      if (uu(mE) >= 0) {
        const mE = function(EE, mE) {
          return EE.find((EE => {
            let {
              focus: XE
            } = EE;
            return XE[0] === mE[0] && XE[2] === mE[2] && (mE[1] === XE[1] || mE[1] === XE[1] - 1)
          }))
        }(EE, XE);
        if (!mE) return null;
        const OE = function(EE) {
          let mE = 0,
            XE = 0;
          for (let uE = 0; uE < 4; uE++) mE += EE.laser[uE] ? 1 : 0, XE += EE.live[uE] ? 1 : 0;
          return {
            lasers: mE,
            live: XE,
            focusPerS: dX.FOCUS_BY_LASERS[XE],
            drawPerS: dX.LASER_DRAW * XE
          }
        }({
          laser: mE.lasers,
          live: mE.live
        });
        if (0 === OE.lasers || "noLasers" === mE.state) return {
          key: `${LD}lookColNoLasers`
        };
        if (0 === OE.live) return {
          key: `${LD}lookColOff_blocked`
        };
        if (!(mE.on && OE.live > 0) && ("running" !== (uE = mE.state) && "slowed" !== uE)) return {
          key: `${LD}lookColOff_${mE.state}`
        };
        if (OE.live < OE.lasers) return {
          key: `${LD}lookColLasersSome`,
          params: {
            lasers: String(OE.lasers),
            live: String(OE.live)
          }
        };
        const pE = mE.open.filter(Boolean).length;
        return pE < 4 ? {
          key: `${LD}lookColLasersSpots`,
          params: {
            live: String(OE.live),
            spots: String(pE),
            time: eD(OE.live)
          }
        } : {
          key: `${LD}lookColLasers`,
          params: {
            live: String(OE.live),
            time: eD(OE.live)
          }
        }
      }
      var uE;
      if (!Ou(mE)) return null;
      const OE = function(EE, mE) {
        for (const XE of EE) {
          const EE = Du(XE.focus, [mE[0], mE[1], mE[2]]);
          if (EE && EE.YD === dX.LASER_D && XE.lasers[EE.dir]) return {
            entry: XE,
            dir: EE.dir
          }
        }
        return null
      }(EE, XE);
      if (!OE) return {
        key: `${LD}lookLaserNoCollider`
      };
      const {
        entry: pE,
        dir: lE
      } = OE;
      return pE.open[lE] ? pE.live[lE] ? {
        key: pE.on ? `${LD}lookLaserFiring` : `${LD}lookLaserReady`
      } : {
        key: `${LD}lookLaserBlocked`
      } : {
        key: `${LD}lookLaserClosed`
      }
    }

    function oD(EE, mE) {
      const XE = [];
      for (let uE = 1; uE < dX.LASER_D; uE++) EE & 1 << mE * (dX.LASER_D - 1) + uE - 1 && XE.push(uE);
      return XE
    }
    const JD = {
      firing: `${LD}colSlotFiring`,
      ready: `${LD}colSlotReady`,
      blocked: `${LD}colSlotBlocked`,
      empty: `${LD}colSlotEmpty`,
      closed: `${LD}colSlotClosed`
    };

    function TD(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const pE = qm(EE),
        lE = qm(mE),
        UE = qm(XE),
        DE = UE.filter(Boolean).length,
        qE = pE.filter(Boolean).length,
        CE = [0, 1, 2, 3].map((EE => lE[EE] ? pE[EE] ? UE[EE] ? uE ? "firing" : "ready" : "blocked" : (EE => oD(OE, EE).length > 0)(EE) ? "blocked" : "empty" : "closed")),
        IE = CE.indexOf("blocked"),
        cE = IE < 0 && qE > 0 ? CE.indexOf("empty") : -1;
      return CE.map(((EE, mE) => {
        const XE = mE === IE ? {
          key: `${LD}colSlotClear`
        } : mE === cE ? {
          key: `${LD}colSlotAdd`,
          params: {
            time: eD(Math.min(4, DE + 1))
          }
        } : null;
        return {
          dir: mE,
          tone: EE,
          title: {
            key: "blocked" !== EE || pE[mE] ? JD[EE] : `${LD}colSlotGap`,
            keys: {
              dir: MD[mE]
            }
          },
          hint: XE
        }
      }))
    }

    function yD(EE) {
      var mE;
      return "noPower" === EE.baf2ColState && EE.baf2ColRxState ? aU({
        baf2RxState: EE.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (mE = EE.baf2ColRxHeat) && void 0 !== mE ? mE : 0
      }) : null
    }

    function bD(EE) {
      const mE = qm(EE.baf2ColSpots).filter(Boolean).length,
        XE = qm(EE.baf2ColLive);
      let uE = 0,
        OE = 0;
      return qm(EE.baf2ColLasers).forEach(((EE, mE) => {
        EE && (uE++, OE += XE[mE] ? 0 : 1)
      })), OE > 0 ? {
        key: `${LD}colSubSome`,
        params: {
          blocked: String(OE),
          lasers: String(uE)
        }
      } : mE < 4 ? {
        key: `${LD}colSubSpots`,
        params: {
          lasers: String(uE),
          spots: String(mE)
        }
      } : {
        key: `${LD}colSub`,
        params: {
          lasers: String(uE)
        }
      }
    }

    function HD(EE) {
      const mE = yD(EE);
      if ("idle" === EE.baf2ColRxState && mE) return {
        key: `${LD}colState_noPowerIdle`
      };
      if (mE) return {
        key: `${LD}colState_noPowerReactor`,
        keys: {
          state: mE.label
        }
      };
      if ("noInput" !== EE.baf2ColState) return {
        key: `${LD}colState_${EE.baf2ColState}`
      };
      const XE = String(Math.max(0, dX.NOVA_SA - EE.baf2ColSa)),
        uE = String(Math.max(0, dX.NOVA_GD - EE.baf2ColGd));
      return "0" !== XE && "0" !== uE ? {
        key: `${LD}colState_noInput`,
        params: {
          sa: XE,
          gd: uE
        }
      } : "0" !== XE ? {
        key: `${LD}colState_noStarAlloy`,
        params: {
          sa: XE
        }
      } : "0" !== uE ? {
        key: `${LD}colState_noGlowDust`,
        params: {
          gd: uE
        }
      } : {
        key: `${LD}colState_running`
      }
    }

    function hD(EE) {
      return EE.baf2ColP < 0 ? `${LD}colNext` : function(EE) {
        const mE = EE.baf2ColState;
        return EE.baf2ColP >= 0 && ("blocked" === mE || "noLasers" === mE || "noPower" === mE)
      }(EE) ? `${LD}colStalled` : null === jD(EE) ? `${LD}colMaking` : `${LD}colNovaIn`
    }

    function jD(EE) {
      if (EE.baf2ColP < 0 || EE.baf2ColWant <= 0) return null;
      const mE = EE.baf2ColFocusPerS * Math.min(1, EE.baf2ColDraw / EE.baf2ColWant);
      return mE > 0 ? Math.max(0, dX.NOVA_FOCUS - EE.baf2ColP) / mE : null
    }

    function zD(EE, mE) {
      const XE = [];
      for (let uE = 1; uE <= 3; uE++) {
        const OE = [EE[0], EE[1] - uE, EE[2]];
        if (!mE(OE)) return XE;
        XE.push(OE)
      }
      return []
    }

    function QD(EE, mE) {
      const XE = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let uE = 0; uE < 4; uE++) {
        const OE = uE,
          pE = Uu(EE.focus, OE, dX.LASER_D);
        if (EE.lasers[uE] || !EE.open[uE] || !mE(pE)) continue;
        const lE = [];
        for (let XE = 1; XE < dX.LASER_D; XE++) {
          const uE = Uu(EE.focus, OE, XE);
          mE(uE) || lE.push(uE)
        }
        XE.supports.push(...zD(pE, mE)), 0 === lE.length ? XE.free.push(pE) : (XE.blocked.push(pE), XE.gaps.push(...lE))
      }
      return XE
    }
    const SD = dX.LASER_D - .25,
      iD = 4,
      sD = 2,
      RD = 16;
    const BD = {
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
        blendMode: eU.c.Standard,
        soft: !0
      },
      fD = {
        green: BD,
        pink: {
          ...BD,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function KD(EE, mE) {
      const XE = {
        ...mE.params
      };
      for (const [OE, pE] of Object.entries(null !== (uE = mE.keys) && void 0 !== uE ? uE : {})) {
        var uE;
        XE[OE] = EE(pE)
      }
      return XE
    }
    const gD = "buildAFactory2Game:",
      WD = 2 * dX.LASER_D + 1,
      xD = dX.LASER_D;

    function ND(EE) {
      return EE(`${gD}colFocusTip`, {
        need: AD(dX.NOVA_FOCUS)
      })
    }

    function FD(EE, mE) {
      return EE(mE.key, KD(EE, mE))
    }

    function wD(EE) {
      const mE = EE.getStatus();
      return {
        status: mE,
        entry: mE ? EE.entryAtRoot(mE.baf2ColAt) : void 0
      }
    }

    function GD(EE, mE) {
      return {
        left: 100 * (xD + EE) / WD + "%",
        top: 100 * (xD + mE) / WD + "%"
      }
    }

    function vD(EE) {
      let {
        status: mE,
        entry: XE
      } = EE;
      const uE = qm(mE.baf2ColLasers),
        OE = qm(mE.baf2ColSpots),
        pE = qm(mE.baf2ColLive),
        lE = !0 === (null === XE || void 0 === XE ? void 0 : XE.on),
        UE = dX.LASER_D,
        DE = [];
      for (let LE = 0; LE < 4; LE++) {
        const [EE, , mE] = lu[LE];
        if (pE[LE]) {
          const XE = 100 * (UE - 1) / WD,
            uE = EE + mE > 0 ? 100 * (xD + 1) / WD : 100 * (xD - (UE - 1)) / WD,
            OE = 100 * (xD + .35) / WD,
            pE = 30 / WD,
            qE = 0 !== EE ? {
              left: `${uE}%`,
              width: `${XE}%`,
              top: `${OE}%`,
              height: `${pE}%`
            } : {
              top: `${uE}%`,
              height: `${XE}%`,
              left: `${OE}%`,
              width: `${pE}%`
            };
          DE.push((0, Ip.jsx)("i", {
            className: CO()("Baf2ColDiagramBeam", {
              Off: !lE
            }),
            style: qE
          }, `beam${LE}`))
        }
        const XE = uE[LE] ? "Baf2ColDiagramLaser" : OE[LE] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        DE.push((0, Ip.jsx)("i", {
          className: XE,
          style: GD(EE * UE, mE * UE)
        }, `spot${LE}`))
      }
      for (let LE = 0; LE < 4; LE++) {
        if (uE[LE] || !OE[LE]) continue;
        const [EE, , XE] = lu[LE];
        for (const uE of oD(null !== (qE = mE.baf2ColGaps) && void 0 !== qE ? qE : 0, LE)) {
          var qE;
          DE.push((0, Ip.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: GD(EE * uE, XE * uE)
          }, `gap${LE},${uE}`))
        }
      }
      for (const [LE, , ME] of null !== (CE = null === XE || void 0 === XE ? void 0 : XE.blockers) && void 0 !== CE ? CE : []) {
        var CE, IE, cE;
        const EE = LE - (null !== (IE = null === XE || void 0 === XE ? void 0 : XE.focus[0]) && void 0 !== IE ? IE : 0),
          mE = ME - (null !== (cE = null === XE || void 0 === XE ? void 0 : XE.focus[2]) && void 0 !== cE ? cE : 0);
        DE.push((0, Ip.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: GD(EE, mE)
        }, `block${EE},${mE}`))
      }
      return (0, Ip.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [DE, (0, Ip.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function nD(EE) {
      let {
        status: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), uE = qm(mE.baf2ColLive).filter(Boolean).length;
      return (0, Ip.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: ND(XE),
          children: XE(`${gD}colLadder`)
        }), (0, Ip.jsx)("ul", {
          children: [1, 2, 3, 4].map((EE => (0, Ip.jsx)("li", {
            className: CO()({
              On: EE === uE
            }),
            children: XE(`${gD}colLadderChip`, {
              lasers: String(EE),
              time: eD(EE)
            })
          }, EE)))
        })]
      })
    }

    function VD(EE) {
      let {
        item: mE,
        held: XE,
        need: uE,
        cap: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), lE = Math.min(XE, uE);
      return (0, Ip.jsxs)("li", {
        className: CO()("Baf2ColTile", {
          Short: XE < uE
        }),
        children: [(0, Ip.jsx)(YD, {
          item: mE
        }), (0, Ip.jsx)("b", {
          className: "Baf2ColTileValue",
          children: pE(`${gD}colOutOf`, {
            amount: String(lE),
            cap: String(uE)
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Ip.jsx)("i", {
            style: {
              width: 100 * lE / uE + "%"
            }
          })
        }), XE > uE && (0, Ip.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: pE(`${gD}colIntakeHeld`, {
            amount: String(XE),
            cap: String(OE)
          })
        })]
      })
    }

    function YD(EE) {
      let {
        item: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)();
      return (0, Ip.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, vO.h)(XE, mE)
        })]
      })
    }

    function kD(EE) {
      switch (EE.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function rD(EE) {
      var mE, XE, OE;
      let {
        store: pE,
        close: lE
      } = EE;
      const {
        t: UE
      } = (0, MO.F)(), DE = Tl(), {
        status: qE,
        entry: CE
      } = function(EE) {
        const [mE, XE] = (0, uE.useState)((() => wD(EE)));
        return (0, uE.useEffect)((() => (XE(wD(EE)), EE.subscribe((() => {
          XE(wD(EE))
        })))), [EE]), mE
      }(pE), [IE, cE] = (0, uE.useState)(null), LE = null === qE || void 0 === qE ? void 0 : qE.baf2ColHold;
      (0, uE.useEffect)((() => {
        cE(null)
      }), [LE]);
      const ME = (0, uE.useRef)({
          p: -1,
          n: 0
        }),
        eE = null !== (mE = null === qE || void 0 === qE ? void 0 : qE.baf2ColP) && void 0 !== mE ? mE : -1;
      eE < ME.current.p && ME.current.n++, ME.current.p = eE;
      const AE = (0, uE.useRef)(null),
        [PE] = (0, uE.useState)((() => {
          return (EE = pE.heldAtOpen()) === Eu || EE === mu ? {
            key: `${LD}colBeltItIn`,
            item: EE
          } : null;
          var EE
        }));
      if (!qE) return null;
      const oE = qE.baf2ColMember,
        JE = qE.baf2ColP >= 0,
        TE = function(EE, mE) {
          if (EE.baf2ColP >= 0 && EE.baf2ColDraw > 0) {
            const mE = EE.baf2ColWant > 0 ? Math.min(1, EE.baf2ColDraw / EE.baf2ColWant) : 0;
            return {
              focus: EE.baf2ColFocusPerS * mE,
              draw: EE.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === EE.baf2ColState && mE && mE.draw > 0 ? {
            ...mE,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(qE, AE.current);
      AE.current = TE.draw > 0 ? TE : null;
      const yE = "slowed" === qE.baf2ColState || "noPower" === qE.baf2ColState,
        bE = jD(qE),
        HE = null !== IE && void 0 !== IE ? IE : qE.baf2ColHold,
        hE = function(EE) {
          var mE, XE;
          return "idle" === EE.baf2ColRxState ? null : null !== (mE = null === (XE = yD(EE)) || void 0 === XE ? void 0 : XE.fix) && void 0 !== mE ? mE : null
        }(qE),
        jE = null === hE && null === PE ? function(EE) {
          var mE;
          const XE = EE.baf2ColSentTo;
          if (!XE) return null;
          const uE = null !== (mE = EE.baf2ColSentHeld) && void 0 !== mE ? mE : null;
          return {
            key: null === uE ? `${LD}colNovaSentToMachine` : `${LD}colNovaSentTo`,
            target: XE,
            held: uE
          }
        }(qE) : null,
        zE = JE ? UE(`${gD}colFocusOf`, {
          focus: AD(qE.baf2ColP),
          need: AD(dX.NOVA_FOCUS)
        }) : null;
      return (0, Ip.jsx)(Ul.b, {
        close: lE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Ip.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ip.jsx)(AO.e, {
                  itemName: aX,
                  amount: 0
                })
              }), (0, Ip.jsxs)("div", {
                children: [(0, Ip.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, vO.h)(UE, aX)
                }), (0, Ip.jsx)("p", {
                  children: FD(UE, bD(qE))
                })]
              })]
            }), (0, Ip.jsx)(Dl.l, {
              onClick: lE
            })]
          }), (0, Ip.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Ip.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Ip.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Ip.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: UE(hD(qE), {
                    time: null === bE ? "" : qp(UE, bE)
                  })
                }), (0, Ip.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Ip.jsx)("i", {
                    style: {
                      width: (JE ? 100 * qE.baf2ColP / dX.NOVA_FOCUS : 0) + "%"
                    }
                  }, ME.current.n)
                }), (0, Ip.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Ip.jsxs)("span", {
                    title: ND(UE),
                    children: [(0, Ip.jsx)("b", {
                      children: AD(TE.focus)
                    }), " ", UE(`${gD}colFocusPerS`)]
                  }), (0, Ip.jsxs)("span", {
                    className: CO()("Baf2ColDraw", {
                      Short: yE
                    }),
                    children: [(0, Ip.jsx)(eO.d, {
                      name: "bolt"
                    }), yE ? UE(`${gD}colDrawOf`, {
                      draw: AD(qE.baf2ColDraw),
                      want: AD(qE.baf2ColWant)
                    }) : UE(`${gD}colPowerPerS`, {
                      rate: AD(TE.draw)
                    })]
                  }), null !== zE && (0, Ip.jsx)("span", {
                    className: "Soft",
                    children: zE
                  })]
                })]
              }), (0, Ip.jsx)("p", {
                className: CO()("Baf2ColState", kD(qE)),
                children: FD(UE, HD(qE))
              }), null !== hE && (0, Ip.jsx)("p", {
                className: "Baf2ColStateFix",
                children: UE(hE)
              }), null === hE && null !== PE && (0, Ip.jsx)("p", {
                className: "Baf2ColStateFix",
                children: UE(PE.key, {
                  item: (0, vO.h)(UE, PE.item)
                })
              }), jE && (0, Ip.jsx)("p", {
                className: "Baf2ColStateFix",
                children: UE(jE.key, {
                  target: (0, vO.h)(UE, jE.target),
                  amount: String(null !== (XE = jE.held) && void 0 !== XE ? XE : 0)
                })
              }), (0, Ip.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Ip.jsx)(VD, {
                  item: Eu,
                  held: qE.baf2ColSa,
                  need: dX.NOVA_SA,
                  cap: dX.SA_CAP
                }), (0, Ip.jsx)(VD, {
                  item: mu,
                  held: qE.baf2ColGd,
                  need: dX.NOVA_GD,
                  cap: dX.GD_CAP
                }), (0, Ip.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Ip.jsx)(YD, {
                    item: "Nova Matter"
                  }), (0, Ip.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: UE(`${gD}colNovaHeld`, {
                      amount: String(qE.baf2ColOut),
                      cap: String(dX.OUT_CAP)
                    })
                  }), oE && (0, Ip.jsx)(Dl.o, {
                    className: "Baf2ColTake",
                    disabled: 0 === qE.baf2ColOut,
                    onClick: () => {
                      DE.send(Im, {
                        baf2ColAt: qE.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: UE(`${gD}colTake`)
                  })]
                })]
              }), oE && (0, Ip.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": HE,
                className: CO()("Baf2ColHold", {
                  On: HE
                }),
                onClick: EE => {
                  EE.detail > 0 && EE.currentTarget.blur(), cE(!HE), DE.send(Im, {
                    baf2ColAt: qE.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !HE
                  })
                },
                children: [(0, Ip.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Ip.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Ip.jsx)("b", {
                    children: UE(`${gD}colHold`)
                  }), (0, Ip.jsx)("span", {
                    children: UE(`${gD}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Ip.jsx)(vD, {
                status: qE,
                entry: CE
              }), (0, Ip.jsx)("ul", {
                className: "Baf2ColSlots",
                children: TD(qE.baf2ColLasers, qE.baf2ColSpots, qE.baf2ColLive, TE.beamsOn, null !== (OE = qE.baf2ColGaps) && void 0 !== OE ? OE : 0).map((EE => (0, Ip.jsxs)("li", {
                  className: EE.tone,
                  children: [(0, Ip.jsx)("b", {
                    children: FD(UE, EE.title)
                  }), null !== EE.hint && (0, Ip.jsx)("span", {
                    children: FD(UE, EE.hint)
                  })]
                }, EE.dir)))
              }), (0, Ip.jsx)(nD, {
                status: qE
              })]
            })]
          })]
        })
      })
    }
    const ZD = "buildAFactory2Game:",
      dD = 36e5,
      aD = 864e5;

    function tD(EE, mE, XE) {
      return Math.max(0, Math.ceil((EE + mE - Math.max(XE, EE)) / 1e3))
    }

    function Eq(EE) {
      return EE.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function mq(EE) {
      return "Homestead" === EE
    }

    function Xq(EE) {
      return function(EE) {
        let mE = 0;
        for (const XE of EE) {
          const EE = /^Island ([1-9]\d{0,5})$/.exec(XE);
          EE && (mE = Math.max(mE, Number(EE[1])))
        }
        return `Island ${mE+1}`
      }(EE.map((EE => EE.baf2IslandName)))
    }

    function uq(EE, mE) {
      return function(EE) {
        return `${ZD}islandsBlocked${EE[0].toUpperCase()}${EE.slice(1)}`
      }("degraded" === EE && 0 === mE ? "stuck" : EE)
    }

    function Oq(EE) {
      return EE.filter((EE => {
        var mE;
        return !EE.baf2IslandActive && void 0 === EE.baf2IslandUnreadable && void 0 === (null === (mE = EE.baf2IslandCoop) || void 0 === mE ? void 0 : mE.baf2CoopState)
      })).length
    }

    function pq(EE) {
      return "coopMoving" === EE || "coopUnreachable" === EE
    }

    function lq(EE, mE) {
      const XE = mE > 0;
      return {
        change: null === EE && !XE,
        switch: (null === EE || "degraded" === EE || pq(EE)) && !XE,
        rename: "loading" !== EE && "degraded" !== EE && "stuck" !== EE
      }
    }

    function Uq(EE, mE) {
      return void 0 === EE || "corrupt" === EE && mE
    }
    const Dq = bO.d + 15e3;

    function qq(EE, mE, XE) {
      if (null !== EE && void 0 !== EE && EE.untilGone) {
        var uE;
        return !("dismiss" === EE.untilGone && void 0 === (null === (uE = mE.baf2IslandCoop) || void 0 === uE ? void 0 : uE.baf2CoopState)) && XE - EE.atMs < Dq
      }
      return void 0 !== EE && XE - EE.atMs < bO.d && mE.baf2IslandName === EE.from
    }

    function Cq(EE) {
      return "core" === (null === EE || void 0 === EE ? void 0 : EE.kind) ? EE.core : "islands" === (null === EE || void 0 === EE ? void 0 : EE.kind) ? EE.backToCore : void 0
    }

    function Iq(EE) {
      return `\0${EE}\0`
    }

    function cq(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uE = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const pE of Object.keys(XE)) uE[pE] = Iq(pE);
      let OE = Object.keys(uE).length > 0 ? EE(mE, uE) : EE(mE);
      for (const [pE, lE] of Object.entries(XE)) OE = OE.split(Iq(pE)).join(lE);
      return OE
    }

    function Lq(EE, mE) {
      return EE ? mE ? "enabled" : "disabled" : "hidden"
    }
    const Mq = {
      removed: `${ZD}islandsCoopRemoved`,
      deleted: `${ZD}islandsCoopDeleted`,
      notReady: `${ZD}islandsCoopNotReady`,
      gone: `${ZD}islandsCoopGone`
    };

    function eq(EE) {
      var mE;
      return "member" !== (null === (mE = EE.baf2IslandCoop) || void 0 === mE ? void 0 : mE.baf2CoopRole) && "newer" !== EE.baf2IslandUnreadable
    }

    function Aq(EE, mE, XE, uE, OE, pE) {
      const lE = EE.baf2IslandActive,
        UE = EE.baf2IslandUnreadable,
        DE = EE.baf2IslandCoop,
        qE = function(EE, mE, XE) {
          return {
            switch: EE.switch && void 0 === mE,
            delete: EE.change && Uq(mE, XE)
          }
        }(mE, UE, uE),
        CE = lE && void 0 !== DE && void 0 === DE.baf2CoopState && "coopUnreachable" === pE,
        IE = {
          switch: Lq((!lE || CE) && void 0 === UE, CE || qE.switch),
          switchLabel: CE ? "tryAgain" : "switch",
          rename: Lq(!0, mE.rename),
          delete: Lq(!lE, qE.delete),
          deleteWaits: !lE && Uq(UE, uE),
          people: Lq(void 0 !== EE.baf2IslandInvitable || OE && lE && void 0 === UE && void 0 === DE, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        cE = !lE && qE.delete;
      if (void 0 === DE) return XE ? {
        ...IE,
        delete: Lq(!lE, !1),
        deleteWaits: !1,
        note: cE ? {
          key: `${ZD}islandsCoopKeepOwn`
        } : null
      } : IE;
      const LE = DE.baf2CoopState,
        ME = DE.baf2CoopMembers.length > 1,
        eE = {
          ...IE,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== LE && "member" === DE.baf2CoopRole) return {
        ...eE,
        dismiss: Lq(!0, mE.rename),
        note: {
          key: Mq[LE],
          names: {
            owner: DE.baf2CoopOwner
          }
        }
      };
      if (void 0 !== LE) {
        let EE = {
          key: `${ZD}islandsCoopOwnLost`
        };
        return cE && ME ? EE = {
          key: `${ZD}islandsCoopDeleteMembers`
        } : cE && XE && (EE = {
          key: `${ZD}islandsCoopKeepOwn`
        }), {
          ...eE,
          delete: Lq(!lE, qE.delete && !ME && !XE),
          deleteWaits: IE.deleteWaits && !ME && !XE,
          note: EE
        }
      }
      if ("member" === DE.baf2CoopRole) return {
        ...IE,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Lq(!0, lE ? mE.switch : mE.rename)
      };
      const AE = DE.baf2CoopManageHere;
      let PE = null;
      var oE;
      AE || lE ? cE && ME ? PE = {
        key: `${ZD}islandsCoopDeleteMembers`
      } : cE && XE && (PE = {
        key: `${ZD}islandsCoopKeepOwn`
      }) : PE = {
        key: null !== (oE = DE.baf2CoopLeft) && void 0 !== oE && oE.length ? `${ZD}islandsCoopManageThereClaim` : `${ZD}islandsCoopManageThere`
      };
      return {
        ...IE,
        rename: Lq(!0, mE.rename && AE),
        delete: Lq(!lE, qE.delete && !ME && !XE),
        deleteWaits: IE.deleteWaits && !ME && !XE,
        people: "enabled",
        peopleLabel: "players",
        unshare: Lq(AE && lE && !ME, mE.change),
        remove: AE,
        note: PE
      }
    }

    function Pq(EE) {
      var mE;
      const XE = EE.baf2IslandCoop;
      if ("owner" !== (null === XE || void 0 === XE ? void 0 : XE.baf2CoopRole) || void 0 !== XE.baf2CoopState || null === (mE = XE.baf2CoopLeft) || void 0 === mE || !mE.length) return null;
      const uE = EE.baf2IslandActive && XE.baf2CoopManageHere;
      return {
        left: XE.baf2CoopLeft,
        claim: uE,
        goThere: !uE && XE.baf2CoopManageHere
      }
    }

    function oq(EE) {
      return EE.baf2CoopMembers.length >= EE.baf2CoopMax
    }

    function Jq(EE, mE, XE) {
      return void 0 !== EE && mE < EE.answer && XE - EE.atMs < bO.d
    }
    const Tq = "buildAFactory2Game:";

    function yq(EE, mE) {
      return {
        onKeyDown: XE => {
          XE.stopPropagation(), XE.nativeEvent.isComposing || 229 === XE.nativeEvent.keyCode || ("Enter" === XE.key ? (XE.preventDefault(), EE()) : "Escape" === XE.key && (XE.preventDefault(), mE()))
        }
      }
    }

    function bq(EE) {
      return {
        onKeyDown: mE => {
          "Escape" !== mE.key || mE.nativeEvent.isComposing || (mE.preventDefault(), mE.stopPropagation(), EE())
        }
      }
    }

    function Hq(EE) {
      EE.currentTarget.select()
    }

    function hq(EE, mE) {
      (0, uE.useEffect)((() => {
        var XE;
        EE && (null === (XE = mE.current) || void 0 === XE || XE.scrollIntoView({
          block: "nearest"
        }))
      }), [EE, mE])
    }

    function jq(EE) {
      const [mE, XE] = (0, uE.useState)(null);
      return (0, uE.useEffect)((() => {
        const mE = document.querySelector(".UiRequests"),
          uE = EE.current;
        if (!mE || !uE || "undefined" === typeof ResizeObserver) return;
        const OE = () => {
          const EE = mE.getBoundingClientRect(),
            OE = uE.getBoundingClientRect(),
            pE = uE.parentElement,
            lE = pE && parseFloat(getComputedStyle(pE).paddingTop) || 0,
            UE = function(EE, mE, XE, uE) {
              if (!EE || EE.height <= 0 || EE.right <= mE.left || EE.left >= mE.right) return null;
              const OE = Math.max(uE, EE.bottom + 8);
              return {
                marginTop: Math.round(OE - uE),
                maxHeight: Math.max(0, Math.floor(XE - OE - uE))
              }
            }(EE, OE, window.innerHeight, lE);
          XE((EE => (null === EE || void 0 === EE ? void 0 : EE.marginTop) === (null === UE || void 0 === UE ? void 0 : UE.marginTop) && (null === EE || void 0 === EE ? void 0 : EE.maxHeight) === (null === UE || void 0 === UE ? void 0 : UE.maxHeight) ? EE : UE))
        };
        OE();
        const pE = new ResizeObserver(OE);
        return pE.observe(mE), window.addEventListener("resize", OE), () => {
          pE.disconnect(), window.removeEventListener("resize", OE)
        }
      }), [EE]), mE
    }

    function zq() {
      (0, uE.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Qq(EE) {
      (0, uE.useEffect)((() => {
        var mE;
        null === (mE = EE.current) || void 0 === mE || mE.focus()
      }), [EE])
    }

    function Sq(EE) {
      const [mE, XE] = (0, uE.useState)(Date.now);
      return (0, uE.useEffect)((() => {
        const mE = window.setInterval((() => {
          XE(Date.now())
        }), EE);
        return () => {
          window.clearInterval(mE)
        }
      }), [EE]), mE
    }

    function iq(EE) {
      let {
        tier: mE,
        t: XE
      } = EE;
      const {
        kind: uE,
        short: OE
      } = AE(mE), pE = LE(mE, ME), lE = XE(`${Tq}${pE.key}`, {
        ...pE.params,
        name: XE(`${Tq}${PE(mE).nameKey}`)
      });
      return (0, Ip.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Ip.jsx)("span", {
          className: CO()("Baf2IslandTierPip", {
            Stage: "tier" !== uE
          }),
          "aria-hidden": "true",
          children: OE
        }), lE]
      })
    }

    function sq(EE) {
      let {
        note: mE,
        className: XE,
        t: uE
      } = EE;
      return (0, Ip.jsx)("p", {
        className: CO()("Baf2IslandNote", XE),
        children: cq(uE, mE.key, mE.names, mE.params)
      })
    }
    const Rq = "buildAFactory2Game:";

    function Bq(EE) {
      let {
        message: mE,
        arrivedAtMs: XE,
        close: OE,
        leave: pE
      } = EE;
      const lE = Tl(),
        {
          t: UE
        } = (0, MO.F)(),
        DE = Sq(1e3),
        qE = (0, uE.useRef)(null);
      zq(), (0, uE.useEffect)((() => {
        var EE;
        null === (EE = qE.current) || void 0 === EE || EE.focus()
      }), []);
      const CE = tD(XE, mE.baf2TransferInMs, DE),
        IE = XE + mE.baf2TransferInMs - 1e3,
        [cE, LE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        const EE = window.setTimeout((() => {
          LE(IE)
        }), Math.max(0, IE - Date.now()));
        return () => {
          window.clearTimeout(EE)
        }
      }), [IE]);
      const ME = cE === IE || DE >= IE,
        eE = mE.baf2TransferIsland,
        AE = mE.baf2TransferOwner;
      return (0, Ip.jsx)(Ul.b, {
        close: OE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ip.jsxs)("section", {
          ref: qE,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === AE ? cq(UE, `${Rq}islandsTransferOwn`, {
                  island: eE
                }) : cq(UE, `${Rq}islandsTransfer`, {
                  island: eE,
                  owner: AE
                })
              }), (0, Ip.jsx)("p", {
                children: ME ? UE(`${Rq}islandsTransferNow`) : UE(`${Rq}islandsTransferIn`, {
                  time: qp(UE, CE)
                })
              })]
            }), (0, Ip.jsx)(Dl.l, {
              ariaLabel: UE(`${Rq}islandsClose`),
              onClick: OE
            })]
          }), !ME && (0, Ip.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Ip.jsx)("p", {
              className: "Baf2TransferNote",
              children: UE(`${Rq}islandsTransferNote`)
            }), (0, Ip.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Ip.jsx)(Dl.f, {
                onClick: () => {
                  lE.send(Xm, {
                    baf2CoopAction: "stay"
                  }), pE()
                },
                children: UE(`${Rq}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var fq = XE(1979),
      Kq = XE(1455),
      gq = XE.n(Kq);
    const Wq = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const xq = "buildAFactory2Game:",
      Nq = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Fq(EE, mE, XE) {
      return void 0 === mE ? XE : "string" === typeof mE ? mE : Array.isArray(mE) ? mE.map((mE => "string" === typeof mE ? mE : "translationKey" in mE ? EE(mE.translationKey) : "")).join("") : EE(mE.translationKey)
    }

    function wq(EE) {
      const mE = {};
      for (const [XE, uE] of Object.entries(null !== EE && void 0 !== EE ? EE : {})) mE[XE] = uE < 0 ? Dp(uE) : uE.toLocaleString("en-US");
      return mE
    }

    function Gq(EE, mE) {
      const XE = mE ? "touch" : "mouse";
      return {
        use: EE(`${xq}lookUse_${XE}`),
        Use: EE(`${xq}lookUseStart_${XE}`)
      }
    }
    const vq = (0, uE.memo)((function(EE) {
      let {
        item: mE
      } = EE;
      return (0, Ip.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Ip.jsx)(AO.e, {
          itemName: mE,
          amount: 0
        })
      })
    }));

    function nq(EE) {
      let {
        label: mE,
        percent: XE,
        progress: uE
      } = EE;
      return (0, Ip.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${mE}: ${uE}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": XE,
          children: (0, Ip.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${XE}%`
            }
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: uE
        })]
      })
    }

    function Vq(EE) {
      let {
        chips: mE
      } = EE;
      return (0, Ip.jsx)("span", {
        className: "Baf2QuestChips",
        children: mE.map((EE => {
          let [mE, XE, uE] = EE;
          const OE = XE >= uE;
          return (0, Ip.jsxs)("span", {
            className: CO()("Baf2QuestChip", {
              Met: OE
            }),
            children: [(0, Ip.jsx)(vq, {
              item: mE
            }), (0, Ip.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: OE ? `\u2713${uE}` : `${XE}/${uE}`
            })]
          }, mE)
        }))
      })
    }

    function Yq(EE, mE) {
      const {
        key: XE,
        params: uE
      } = LE(mE, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return EE(`${xq}${XE}`, {
        ...uE,
        name: EE(`${xq}${PE(mE).nameKey}`)
      })
    }

    function kq(EE) {
      let {
        core: mE,
        t: XE
      } = EE;
      const [uE, OE] = mE, pE = OE > 0 ? Math.floor(100 * uE / OE) : 100;
      return (0, Ip.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": XE(`${xq}questCoreLabel`, {
          have: String(uE),
          need: String(OE)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": pE,
        children: [(0, Ip.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: XE(`${xq}questCore`, {
            percent: String(pE)
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Ip.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${pE}%`
            }
          })
        })]
      })
    }

    function rq(EE) {
      let {
        rows: mE,
        t: XE
      } = EE;
      const uE = mE.filter((EE => EE.done)).length;
      return (0, Ip.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": XE(`${xq}questStepsProgress`, {
          done: String(uE),
          total: String(mE.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": mE.length,
        "aria-valuenow": uE,
        children: mE.map((EE => (0, Ip.jsx)("span", {
          className: CO()("Baf2QuestSegment", {
            Done: EE.done,
            Current: EE.current
          })
        }, EE.id)))
      })
    }
    const Zq = (0, uE.memo)(aq, dq);

    function dq(EE, mE) {
      const XE = XE => EE.view.itemNames[XE] === mE.view.itemNames[XE];
      return EE.t === mE.t && EE.extra === mE.extra && (null === EE.row.item || XE(EE.row.item)) && EE.row.madeFor.every(XE) && EE.row.also.every(XE) && gq()(EE.row, mE.row)
    }

    function aq(EE) {
      let {
        row: mE,
        view: XE,
        t: uE,
        extra: OE
      } = EE;
      const {
        isTouchScreen: pE
      } = (0, pO.m)(["isTouchScreen"]), lE = mE.item ? function(EE, mE, XE) {
        return 1 !== XE && Wq.has(EE) ? LO(mE) : null
      }(mE.key, mE.item, mE.total) : null, UE = lE ? uE(lE) : mE.item ? Fq(uE, XE.itemNames[mE.item], mE.item) : "", DE = mE.also.map((EE => Fq(uE, XE.itemNames[EE], EE))), qE = DE.join(", "), CE = function(EE, mE) {
        var XE;
        return mE.length < 2 ? null !== (XE = mE[0]) && void 0 !== XE ? XE : "" : EE(`${xq}listAnd`, {
          rest: mE.slice(0, -1).join(EE(`${xq}listComma`)),
          last: mE[mE.length - 1]
        })
      }(uE, [UE, ...DE]), IE = uE(`${xq}${mE.key}`, {
        ...Gq(uE, pE),
        ...wq(mE.params),
        item: UE,
        also: qE,
        itemList: CE,
        total: String(mE.total)
      }), [cE, ...LE] = IE.split("\n"), ME = mE.total > 1 && !mE.done && !mE.away;
      return (0, Ip.jsxs)("li", {
        className: CO()("Baf2QuestStep", {
          Done: mE.done,
          Current: mE.current,
          JustFinished: mE.justFinished,
          Away: mE.away
        }),
        children: [!mE.done && null !== mE.item && (0, Ip.jsx)(vq, {
          item: mE.item
        }), (mE.done || null === mE.item) && (0, Ip.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: mE.done ? "\u2713" : "\u25cb"
        }), (0, Ip.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ip.jsx)("strong", {
            children: cE
          }), LE.length > 0 && (0, Ip.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: LE.join(" ")
          }), !mE.done && mE.madeFor.length > 0 && (0, Ip.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: uE("buildAFactory2Game:questRowFor", {
              items: mE.madeFor.map((EE => Fq(uE, XE.itemNames[EE], EE))).join(" \u2192 ")
            })
          }), ME && (0, Ip.jsx)(nq, {
            label: cE,
            percent: Math.round(100 * mE.amount / mE.total),
            progress: `${mE.amount.toLocaleString("en-US")}/${mE.total.toLocaleString("en-US")}`
          }), !mE.done && !mE.away && mE.chips && mE.chips.length > 0 && (0, Ip.jsx)(Vq, {
            chips: mE.chips
          }), OE]
        })]
      })
    }
    const tq = "buildAFactory2Game:",
      EC = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      mC = {
        on: `${tq}tutorialButtonOn`,
        hud: `${tq}tutorialButtonHud`,
        off: `${tq}tutorialButtonOff`
      },
      XC = {
        on: `${tq}tutorialPickedOn`,
        hud: `${tq}tutorialPickedHud`,
        off: `${tq}tutorialPickedOff`
      };
    class uC {
      constructor(EE, mE, XE) {
        this.requests = EE, this.quests = mE, this.toasts = XE
      }
      next() {
        const EE = function(EE) {
            return SE[(SE.indexOf(EE) + 1) % SE.length]
          }(this.quests.get().tutorial),
          mE = this.quests.setTutorial(EE);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: EE,
          baf2TutorialSeq: mE
        }), this.toasts.show({
          baf2ToastText: [(0, GE._c)({
            translationKey: XC[EE]
          }, GE.r.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function OC(EE, mE) {
      let [XE, uE] = mE;
      return EE(`${xq}${XE}`, wq(uE))
    }

    function pC(EE) {
      let [mE, XE] = EE;
      return mE + JSON.stringify(XE)
    }

    function lC(EE) {
      let {
        goal: mE,
        t: XE
      } = EE;
      return mE ? (0, Ip.jsx)("span", {
        className: "Baf2BookGoal",
        children: XE(`${xq}${mE}`)
      }) : null
    }

    function UC(EE) {
      let {
        view: mE,
        t: XE
      } = EE;
      if (!mE.name) return null;
      const uE = sO(mE.rows);
      return (0, Ip.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: XE(`${xq}currentQuest`)
        }), (0, Ip.jsx)("strong", {
          className: "Baf2BookTitle",
          children: OC(XE, mE.name)
        }), (0, Ip.jsx)(lC, {
          goal: mE.goal,
          t: XE
        }), uE.length > 1 && (0, Ip.jsx)(rq, {
          rows: uE,
          t: XE
        }), (0, Ip.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: mE.rows.map((EE => (0, Ip.jsx)(Zq, {
            row: EE,
            view: mE,
            t: XE
          }, EE.id)))
        }), mE.reward && (0, Ip.jsxs)("span", {
          className: "Baf2BookReward",
          children: [XE(`${xq}questReward`), (0, Ip.jsx)(vq, {
            item: mE.reward
          }), Fq(XE, mE.itemNames[mE.reward], mE.reward)]
        })]
      })
    }

    function DC(EE) {
      let {
        quest: mE,
        upcoming: XE,
        t: uE
      } = EE;
      return (0, Ip.jsxs)("li", {
        className: CO()("Baf2BookQuest", {
          Done: mE[3],
          Upcoming: XE
        }),
        children: [(0, Ip.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: mE[3] ? "\u2713" : "\u25cb"
        }), (0, Ip.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Ip.jsx)("strong", {
            className: "Baf2BookTitle",
            children: OC(uE, mE)
          }), (0, Ip.jsx)(lC, {
            goal: mE[2],
            t: uE
          })]
        })]
      })
    }

    function qC(EE) {
      let {
        done: mE,
        total: XE,
        t: uE
      } = EE;
      const OE = XE > 0 ? Math.round(100 * mE / XE) : 0,
        pE = uE(`${xq}questBookChapterProgress`, {
          done: String(mE),
          total: String(XE)
        });
      return (0, Ip.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": pE,
          "aria-valuemin": 0,
          "aria-valuemax": XE,
          "aria-valuenow": mE,
          children: (0, Ip.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${OE}%`
            }
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2BookProgressText",
          children: pE
        })]
      })
    }

    function CC(EE) {
      let {
        view: mE,
        tier: XE,
        quests: uE,
        t: OE
      } = EE;
      const pE = XE === mE.tier,
        lE = (null !== uE && void 0 !== uE ? uE : []).filter((EE => !EE[4])),
        UE = (null !== uE && void 0 !== uE ? uE : []).filter((EE => EE[4])),
        DE = lE.filter((EE => EE[3])).length,
        qE = pE && mE.name ? pC(mE.name) : null,
        CE = lE.findIndex((EE => !EE[3] && pC(EE) === qE));
      return (0, Ip.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Ip.jsx)("h3", {
            children: Yq(OE, XE)
          }), lE.length > 0 && (0, Ip.jsx)(qC, {
            done: DE,
            total: lE.length,
            t: OE
          }), pE && mE.core && (0, Ip.jsx)(kq, {
            core: mE.core,
            t: OE
          })]
        }), (0, Ip.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === uE && pE && (0, Ip.jsx)(UC, {
            view: mE,
            t: OE
          }), lE.map(((EE, XE) => XE === CE ? (0, Ip.jsx)(UC, {
            view: mE,
            t: OE
          }, pC(EE)) : (0, Ip.jsx)(DC, {
            quest: EE,
            upcoming: !EE[3],
            t: OE
          }, pC(EE))))]
        }), pE && mE.side && (0, Ip.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Ip.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: OE(`${xq}questSide`)
          }), (0, Ip.jsx)("strong", {
            className: "Baf2BookTitle",
            children: OC(OE, mE.side.name)
          }), (0, Ip.jsx)(lC, {
            goal: mE.side.goal,
            t: OE
          }), (0, Ip.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Ip.jsx)(Zq, {
              row: mE.side.row,
              view: mE,
              t: OE
            })
          })]
        }), UE.length > 0 && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: OE(`${xq}questBookSidesDone`)
          }), (0, Ip.jsx)("ol", {
            className: "Baf2BookQuests",
            children: UE.map((EE => (0, Ip.jsx)(DC, {
              quest: EE,
              upcoming: !1,
              t: OE
            }, pC(EE))))
          })]
        })]
      })
    }

    function IC(EE) {
      var mE, XE, pE;
      let {
        store: lE,
        tutorial: UE,
        close: DE
      } = EE;
      const {
        t: qE
      } = (0, MO.F)(), IE = (0, fq.f)(HO, lE.get()), cE = null !== (mE = IE.tier) && void 0 !== mE ? mE : 1, [LE, ME] = (0, uE.useState)(null), PE = (null === LE || void 0 === LE ? void 0 : LE.at) === cE ? LE.tier : cE, oE = (0, uE.useRef)(null), JE = null !== IE.chapters;
      (0, uE.useEffect)((() => {
        var EE;
        oE.current && (oE.current.scrollTop = 0);
        const mE = null === (EE = oE.current) || void 0 === EE ? void 0 : EE.querySelector(".Baf2BookQuest.Current");
        if (oE.current && mE) {
          const EE = mE.getBoundingClientRect().bottom - oE.current.getBoundingClientRect().bottom;
          EE > 0 && (oE.current.scrollTop += Math.min(EE, mE.getBoundingClientRect().top - oE.current.getBoundingClientRect().top))
        }
      }), [PE, JE]);
      const TE = null === (XE = IE.chapters) || void 0 === XE ? void 0 : XE.find((EE => {
        let [mE] = EE;
        return mE === PE
      }));
      return (0, Ip.jsx)(Ul.b, {
        close: DE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Nq,
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: qE(`${xq}questBookTitle`)
            }), (0, Ip.jsx)(Dl.o, {
              className: "Baf2BookTutorialButton",
              disabled: !IE.tutorialKnown,
              ariaLabel: qE(mC[IE.tutorial]),
              title: qE(mC[IE.tutorial]),
              onClick: () => {
                UE.next()
              },
              children: (0, Ip.jsx)(eO.d, {
                name: EC[IE.tutorial]
              })
            }), (0, Ip.jsx)(Dl.l, {
              onClick: DE
            })]
          }), (0, Ip.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": qE(`${xq}questBookChapters`),
            "data-pad-initial-area": !0,
            children: OE.slice(0, CE()).map(((EE, mE) => {
              const XE = mE + 1,
                {
                  kind: uE,
                  short: OE
                } = AE(XE),
                pE = eE(XE, cE),
                lE = pE ? qE(`${xq}coreAtomicHidden`) : Yq(qE, XE);
              return (0, Ip.jsx)("li", {
                children: (0, Ip.jsx)("button", {
                  type: "button",
                  className: CO()({
                    Stage: "tier" !== uE,
                    Atomic: "atomic" === uE,
                    Current: XE === cE,
                    Selected: XE === PE
                  }),
                  disabled: XE > cE,
                  "aria-pressed": XE === PE,
                  "aria-label": lE,
                  title: pE ? void 0 : lE,
                  onClick: () => {
                    ME({
                      tier: XE,
                      at: cE
                    })
                  },
                  children: pE ? "?" : OE
                })
              }, EE.nameKey)
            }))
          }), (0, Ip.jsxs)("div", {
            ref: oE,
            className: "Baf2BookBody",
            children: [SO(IE) && PE === cE && (0, Ip.jsx)("p", {
              className: "Baf2BookEmpty",
              children: qE(`${xq}questBookAllDone`)
            }), (0, Ip.jsx)(CC, {
              view: IE,
              tier: PE,
              quests: null !== (pE = null === TE || void 0 === TE ? void 0 : TE[1]) && void 0 !== pE ? pE : null,
              t: qE
            })]
          })]
        })
      })
    }
    const cC = "buildAFactory2Game:";

    function LC(EE) {
      let {
        tiers: mE,
        from: XE,
        tier: uE,
        shown: OE,
        gL: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), UE = mE.map(((EE, mE) => {
        const UE = XE + mE,
          {
            kind: DE,
            short: qE
          } = AE(UE),
          CE = eE(UE, uE);
        return (0, Ip.jsx)("li", {
          children: (0, Ip.jsx)("button", {
            type: "button",
            className: CO()({
              Stage: "tier" !== DE,
              Silhouette: CE,
              Reached: UE <= uE,
              Current: UE === uE,
              Next: UE === uE + 1,
              Selected: UE === OE
            }),
            disabled: CE,
            "aria-pressed": UE === OE,
            "aria-label": CE ? lE(`${cC}coreAtomicHidden`) : void 0,
            title: CE ? void 0 : lE(`${cC}${EE.nameKey}`),
            onClick: () => {
              pE(UE)
            },
            children: CE ? "?" : qE
          })
        }, EE.nameKey)
      }));
      return (0, Ip.jsx)(Ip.Fragment, {
        children: UE
      })
    }

    function MC(EE) {
      let {
        id: mE,
        label: XE,
        tiers: uE,
        from: OE,
        ...pE
      } = EE;
      return (0, Ip.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Ip.jsx)("span", {
          id: mE,
          className: "Baf2CoreLadderLabel",
          children: XE
        }), (0, Ip.jsx)("ol", {
          "aria-labelledby": mE,
          children: (0, Ip.jsx)(LC, {
            ...pE,
            tiers: uE,
            from: OE
          })
        })]
      })
    }

    function eC(EE) {
      const {
        t: mE
      } = (0, MO.F)(), XE = OE.findIndex((EE => void 0 !== EE.stage)), uE = OE.findIndex((EE => void 0 !== EE.reactorTier)), pE = XE < 0 ? OE : OE.slice(0, XE), lE = XE < 0 ? [] : OE.slice(XE, uE < 0 ? void 0 : uE), DE = uE < 0 || !UE() ? [] : OE.slice(uE);
      return (0, Ip.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Ip.jsx)(MC, {
          ...EE,
          id: "baf2CoreTiersLabel",
          label: mE(`${cC}coreTiersLabel`),
          tiers: pE,
          from: 1
        }), lE.length > 0 && (0, Ip.jsx)(MC, {
          ...EE,
          id: "baf2CoreStagesLabel",
          label: mE(`${cC}coreStagesLabel`),
          tiers: lE,
          from: XE + 1
        }), DE.length > 0 && (0, Ip.jsx)(MC, {
          ...EE,
          id: "baf2CoreAtomicLabel",
          label: mE(`${cC}coreAtomicLabel`),
          tiers: DE,
          from: uE + 1
        })]
      })
    }
    const AC = "buildAFactory2Game:";

    function PC(EE) {
      let {
        item: mE,
        itemNames: XE,
        children: uE
      } = EE;
      return (0, Ip.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, Ip.jsx)(PO.c, {
          text: XE[mE]
        }), uE]
      })
    }

    function oC(EE) {
      const mE = new Map;
      for (const {
          block: uE
        }
        of EE.newDeposits) {
        var XE;
        mE.set(uE, (null !== (XE = mE.get(uE)) && void 0 !== XE ? XE : 0) + 1)
      }
      return [...mE]
    }

    function JC(EE) {
      let {
        value: mE,
        label: XE,
        more: uE
      } = EE;
      return (0, Ip.jsxs)("li", {
        children: [(0, Ip.jsx)("strong", {
          children: mE
        }), (0, Ip.jsx)("span", {
          children: XE
        }), uE > 0 && (0, Ip.jsxs)("em", {
          children: ["+", uE]
        })]
      })
    }

    function TC(EE) {
      let {
        items: mE,
        itemNames: XE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), [pE, lE] = (0, uE.useState)(null), UE = null !== pE && mE.includes(pE) ? pE : null;
      return (0, Ip.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Ip.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: OE(`${AC}coreRewardUnlocks`)
        }), (0, Ip.jsx)("ul", {
          children: mE.map((EE => (0, Ip.jsx)("li", {
            children: (0, Ip.jsx)("button", {
              type: "button",
              className: CO()("Baf2PanelIcon", {
                Picked: EE === UE
              }),
              title: (0, vO.h)(OE, EE),
              "aria-label": (0, vO.h)(OE, EE),
              "aria-pressed": EE === UE,
              onClick: () => {
                lE(EE === UE ? null : EE)
              },
              children: (0, Ip.jsx)(AO.e, {
                itemName: EE,
                amount: 0
              })
            })
          }, EE)))
        }), (0, Ip.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== UE && (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsx)(PO.c, {
              text: XE[UE]
            }), " \xb7 ", (0, Ip.jsx)(PO.c, {
              text: XE[zE(UE)]
            })]
          }), null === UE && OE(`${AC}coreRecipeTap`)]
        })]
      })
    }

    function yC(EE) {
      var mE, XE;
      let {
        def: uE,
        tier: OE,
        itemNames: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), UE = OE > 1 ? PE(OE - 1) : void 0, DE = Math.round(2 * uE.islandRadius), qE = UE ? Math.round(2 * UE.islandRadius) : DE, CE = OE >= 3 ? cu(OE) : null;
      return (0, Ip.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Ip.jsxs)("ul", {
          className: CO()("Baf2CoreStats", {
            Four: null !== CE
          }),
          children: [(0, Ip.jsx)(JC, {
            value: `${DE}\xd7${DE}`,
            label: lE(`${AC}coreStatIsland`),
            more: DE - qE
          }), (0, Ip.jsx)(JC, {
            value: String(uE.machineAllowance),
            label: lE(`${AC}coreStatMachines`),
            more: uE.machineAllowance - (null !== (mE = null === UE || void 0 === UE ? void 0 : UE.machineAllowance) && void 0 !== mE ? mE : uE.machineAllowance)
          }), (0, Ip.jsx)(JC, {
            value: String(uE.beltAllowance),
            label: lE(`${AC}coreStatBelts`),
            more: uE.beltAllowance - (null !== (XE = null === UE || void 0 === UE ? void 0 : UE.beltAllowance) && void 0 !== XE ? XE : uE.beltAllowance)
          }), null !== CE && (0, Ip.jsx)(JC, {
            value: String(CE),
            label: lE(`${AC}coreStatStorage`),
            more: CE - (UE ? cu(OE - 1) : CE)
          })]
        }), uE.reward && (0, Ip.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ip.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: lE(`${AC}coreRewardItem`)
          }), (0, Ip.jsx)(PC, {
            item: uE.reward,
            itemNames: pE
          })]
        }), uE.newDeposits.length > 0 && (0, Ip.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Ip.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: lE(uE.newDeposits.length > 1 ? `${AC}coreRewardDeposits` : `${AC}coreRewardDeposit`)
          }), oC(uE).map((EE => {
            let [mE, XE] = EE;
            return (0, Ip.jsx)(PC, {
              item: mE,
              itemNames: pE,
              children: XE > 1 && ` \xd7${XE}`
            }, mE)
          }))]
        }), uE.unlocks.length > 0 && (0, Ip.jsx)(TC, {
          items: uE.unlocks,
          itemNames: pE
        }), (0, Ip.jsx)(bC, {
          tier: OE
        })]
      })
    }

    function bC(EE) {
      let {
        tier: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), uE = mO[mE];
      if (!uE) return null;
      const OE = EO(mE, 0, 0).barrierMax !== EO(mE - 1, 0, 0).barrierMax;
      return (0, Ip.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: OE ? ku.Chestplate : Yu,
            amount: 0
          })
        }), XE(`${AC}gearPerkLine`, {
          perk: XE(`${AC}${uE}`)
        })]
      })
    }

    function HC(EE, mE) {
      return null === EE ? mE : EE.value
    }

    function hC(EE, mE, XE, uE) {
      return null === EE || XE - EE.atMs >= uE ? null : Object.is(EE.value, mE) ? EE.armed ? null : EE : EE.armed ? EE : {
        ...EE,
        armed: !0
      }
    }

    function jC(EE, mE) {
      const XE = mE.filter((mE => {
        var XE;
        return !1 !== (null === (XE = EE.get(mE)) || void 0 === XE ? void 0 : XE.value)
      }));
      for (const [uE, OE] of EE) OE.value && !mE.includes(uE) && XE.push(uE);
      return XE
    }

    function zC(EE, mE) {
      const [XE, OE] = (0, uE.useState)((() => new Map)), pE = () => {
        OE((mE => function(EE, mE, XE, uE) {
          var OE;
          let pE = null;
          for (const [lE, UE] of EE) {
            const OE = hC(UE, mE(lE), XE, uE);
            OE !== UE && (pE ??= new Map(EE), null === OE ? pE.delete(lE) : pE.set(lE, OE))
          }
          return null !== (OE = pE) && void 0 !== OE ? OE : EE
        }(mE, EE, Date.now(), bO.d)))
      };
      (0, uE.useEffect)((() => {
        pE()
      }), [mE]), (0, uE.useEffect)((() => {
        if (0 === XE.size) return;
        const EE = Math.min(...[...XE.values()].map((EE => EE.atMs))),
          mE = setTimeout(pE, Math.max(0, EE + bO.d - Date.now()) + 1);
        return () => {
          clearTimeout(mE)
        }
      }), [XE, mE]);
      return [XE, (mE, XE) => {
        OE((uE => {
          const OE = new Map(uE);
          return OE.set(mE, function(EE, mE, XE) {
            return {
              value: EE,
              atMs: XE,
              armed: !Object.is(EE, mE)
            }
          }(XE, EE(mE), Date.now())), OE
        }))
      }]
    }
    const QC = "buildAFactory2Game:";

    function SC(EE) {
      let {
        message: mE,
        itemNames: XE
      } = EE;
      const OE = Tl(),
        {
          t: pE
        } = (0, MO.F)(),
        [lE, UE] = (0, uE.useState)(!1),
        [DE, qE] = function(EE) {
          const [mE, XE] = zC((mE => EE.includes(mE)), EE);
          return [jC(mE, EE), XE]
        }(mE.baf2CoreBankPaused),
        CE = new Set(DE),
        IE = [...mE.baf2CoreBanked];
      for (const uE of CE) IE.some((EE => {
        let [mE] = EE;
        return mE === uE
      })) || IE.push([uE, 0]);
      return 0 === IE.length ? null : (0, Ip.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Ip.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": lE,
          onClick: () => {
            UE(!lE)
          },
          children: [(0, Ip.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: pE(`${QC}coreBankedLater`)
          }), (0, Ip.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: IE.map((EE => {
              let [mE, XE] = EE;
              const uE = CE.has(mE);
              return (0, Ip.jsxs)("span", {
                className: CO()({
                  Paused: uE
                }),
                title: uE ? pE(`${QC}coreBankPausedTag`) : void 0,
                children: [(0, Ip.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Ip.jsx)(AO.e, {
                    itemName: mE,
                    amount: 0
                  })
                }), XE, uE && (0, Ip.jsx)(eO.d, {
                  name: "pause"
                })]
              }, mE)
            }))
          }), (0, Ip.jsx)(eO.d, {
            name: lE ? "angle-up" : "angle-down"
          })]
        }), lE && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("ul", {
            children: IE.map((EE => {
              let [mE, uE] = EE;
              const lE = CE.has(mE);
              return (0, Ip.jsxs)("li", {
                children: [(0, Ip.jsxs)(PC, {
                  item: mE,
                  itemNames: XE,
                  children: [(0, Ip.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: uE
                  }), lE && (0, Ip.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: pE(`${QC}coreBankPausedTag`)
                  })]
                }), (0, Ip.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Ip.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === uE,
                    onClick: () => {
                      OE.send(JE, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: mE,
                        baf2CoreAmount: uE
                      })
                    },
                    children: pE(`${QC}coreTake`)
                  }), (0, Ip.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      OE.send(JE, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: mE
                      }), qE(mE, !lE)
                    },
                    children: pE(lE ? `${QC}coreBankResume` : `${QC}coreBankStop`)
                  })]
                })]
              }, mE)
            }))
          }), (0, Ip.jsx)("p", {
            className: "Baf2CoreHint",
            children: pE(`${QC}coreBankNote`)
          })]
        })]
      })
    }
    const iC = "buildAFactory2Game:";

    function sC(EE) {
      const mE = Math.max(0, Math.floor(EE));
      return `${Math.floor(mE/60)}:${String(mE%60).padStart(2,"0")}`
    }

    function RC(EE) {
      let {
        item: mE
      } = EE;
      return (0, Ip.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Ip.jsx)(AO.e, {
          itemName: mE,
          amount: 0
        })
      })
    }

    function BC() {
      return (0, Ip.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Ip.jsx)(eO.d, {
          name: "bolt"
        })
      })
    }

    function fC(EE) {
      let {
        charge: mE,
        hint: XE,
        itemNames: uE
      } = EE;
      const OE = Tl(),
        {
          t: pE
        } = (0, MO.F)(),
        [lE, UE, DE, qE, CE, IE, cE] = mE,
        [LE, ME] = function(EE) {
          var mE;
          const [XE, uE] = zC((() => EE), EE);
          return [HC(null !== (mE = XE.get("")) && void 0 !== mE ? mE : null, EE), EE => {
            uE("", EE)
          }]
        }(cE),
        eE = LE === cE ? IE : !LE,
        AE = qE >= CE,
        PE = lE.find((EE => {
          let [, mE, XE] = EE;
          return XE < .9 * mE
        }));
      let oE = `${iC}coreChargeWaiting`,
        TE = {};
      return AE ? oE = `${iC}coreChargeDone` : LE ? oE = `${iC}coreChargeStopped` : eE && XE ? (oE = `${iC}${XE[0]}`, TE = {
        item: (0, vO.h)(pE, XE[1])
      }) : eE && PE ? (oE = `${iC}coreChargeShort`, TE = {
        item: (0, vO.h)(pE, PE[0])
      }) : eE && UE > 0 && !DE ? oE = `${iC}coreChargePower` : eE && (oE = `${iC}coreChargeRunning`), (0, Ip.jsxs)("div", {
        className: CO()("Baf2CoreCharge", {
          Waiting: !eE && !AE,
          Done: AE
        }),
        children: [(0, Ip.jsxs)("h4", {
          children: [pE(`${iC}coreChargeTitle`), (0, Ip.jsx)("span", {
            children: pE(`${iC}coreChargeProgress`, {
              done: sC(qE),
              need: sC(CE)
            })
          })]
        }), (0, Ip.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Ip.jsx)("div", {
            style: {
              width: 100 * Math.min(qE, CE) / CE + "%"
            }
          })
        }), (0, Ip.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [lE.map((EE => {
            var mE;
            let [XE, OE, lE] = EE;
            const UE = lE >= .9 * OE;
            return (0, Ip.jsxs)("li", {
              className: CO()({
                Done: UE,
                Short: eE && !UE
              }),
              children: [(0, Ip.jsx)(RC, {
                item: XE
              }), (0, Ip.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Ip.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ip.jsx)(PO.c, {
                    text: null !== (mE = uE[XE]) && void 0 !== mE ? mE : XE
                  }), (0, Ip.jsx)("span", {
                    children: pE(`${iC}coreChargeItem`, {
                      now: String(lE),
                      need: String(OE)
                    })
                  })]
                }), (0, Ip.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Ip.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*lE/OE)}%`
                    }
                  })
                })]
              })]
            }, XE)
          })), UE > 0 && (0, Ip.jsxs)("li", {
            className: CO()("Baf2CoreChargePower", {
              Short: eE && !DE
            }),
            children: [(0, Ip.jsx)(BC, {}), (0, Ip.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ip.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ip.jsx)("span", {
                  children: pE(`${iC}coreChargePowerRow`, {
                    power: Om(UE)
                  })
                })
              })
            })]
          })]
        }), (0, Ip.jsx)("p", {
          className: "Baf2CoreHint",
          children: pE(oE, TE)
        }), !AE && (eE || LE) && (0, Ip.jsx)("button", {
          type: "button",
          className: CO()("Baf2CoreChargeToggle", {
            Stopped: LE
          }),
          onClick: () => {
            OE.send(JE, {
              baf2CoreAction: "chargePause"
            }), ME(!LE)
          },
          children: pE(LE ? `${iC}coreChargeRestart` : `${iC}coreChargeStop`)
        })]
      })
    }

    function KC(EE) {
      let {
        charge: mE,
        reached: XE,
        itemNames: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)();
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2CoreCharge", {
          Done: XE
        }),
        children: [(0, Ip.jsxs)("h4", {
          children: [OE(`${iC}coreChargeTitle`), (0, Ip.jsx)("span", {
            children: OE(`${iC}coreChargeSpecTime`, {
              time: sC(mE.seconds)
            })
          })]
        }), (0, Ip.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [mE.items.map((EE => {
            var mE;
            let {
              item: pE,
              amount: lE
            } = EE;
            return (0, Ip.jsxs)("li", {
              className: CO()({
                Done: XE
              }),
              children: [(0, Ip.jsx)(RC, {
                item: pE
              }), (0, Ip.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Ip.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Ip.jsx)(PO.c, {
                    text: null !== (mE = uE[pE]) && void 0 !== mE ? mE : pE
                  }), (0, Ip.jsx)("span", {
                    children: OE(`${iC}coreChargeSpecItem`, {
                      need: String(lE)
                    })
                  })]
                })
              })]
            }, pE)
          })), mE.powerPerS > 0 && (0, Ip.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Ip.jsx)(BC, {}), (0, Ip.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Ip.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Ip.jsx)("span", {
                  children: OE(`${iC}coreChargePowerRow`, {
                    power: Om(mE.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const gC = "buildAFactory2Game:";

    function WC(EE) {
      let {
        def: mE,
        reached: XE,
        banked: uE,
        itemNames: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)();
      return (0, Ip.jsx)("ul", {
        className: "Baf2CoreCost",
        children: mE.cost.map((EE => {
          let {
            item: mE,
            amount: lE
          } = EE;
          const UE = XE ? 0 : uE(mE);
          return (0, Ip.jsx)("li", {
            children: (0, Ip.jsx)(PC, {
              item: mE,
              itemNames: OE,
              children: (0, Ip.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: UE > 0 ? pE(`${gC}coreBankedFor`, {
                  amount: String(UE),
                  total: String(lE)
                }) : `\xd7${lE}`
              })
            })
          }, mE)
        }))
      })
    }

    function xC(EE, mE) {
      if (mE >= CE()) return EE(`${gC}coreMaxTier`);
      const XE = qE[mE + 1];
      return XE && !XE.startsWith("upgradeCore") ? EE(`${gC}coreGateQuest`, {
        quest: EE(`${gC}quest_${XE}`)
      }) : EE(`${gC}coreGateClosed`)
    }

    function NC() {
      const {
        t: EE
      } = (0, MO.F)(), mE = Tl(), XE = (0, uE.useRef)(null), OE = (0, uE.useRef)(Date.now());
      return hq(!0, XE), (0, Ip.jsx)("div", {
        ref: XE,
        className: "Baf2CoreGrow",
        children: (0, Ip.jsx)(Dl.o, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - OE.current >= 600 && mE.send(JE, {
              baf2CoreAction: "submit"
            })
          },
          children: EE(`${gC}coreGrow`)
        })
      })
    }

    function FC(EE) {
      let {
        message: mE,
        itemNames: XE,
        next: uE
      } = EE;
      const OE = Tl(),
        {
          t: pE
        } = (0, MO.F)(),
        lE = mE.baf2CoreTier,
        UE = mE.baf2CoreReady,
        DE = mE.baf2CoreNeeds.filter((EE => {
          let [, mE, XE, uE] = EE;
          return uE > 0 && mE < XE
        })),
        qE = mE.baf2CoreNeeds.every((EE => {
          let [, mE, XE] = EE;
          return mE >= XE
        })),
        CE = mE.baf2CoreKeep;
      return (0, Ip.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [UE && (0, Ip.jsx)(NC, {}), (0, Ip.jsx)("h3", {
            children: pE(`${gC}coreBring`)
          }), (0, Ip.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: mE.baf2CoreNeeds.map((EE => {
              let [mE, uE, lE, UE] = EE;
              return (0, Ip.jsxs)("li", {
                className: CO()({
                  Done: uE >= lE
                }),
                children: [(0, Ip.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Ip.jsx)(AO.e, {
                    itemName: mE,
                    amount: 0
                  })
                }), (0, Ip.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Ip.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Ip.jsx)(PO.c, {
                      text: XE[mE]
                    }), (0, Ip.jsxs)("span", {
                      children: [uE, "/", lE]
                    })]
                  }), (0, Ip.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Ip.jsx)("div", {
                      style: {
                        width: 100 * uE / lE + "%"
                      }
                    }), UE > 0 && (0, Ip.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * UE / lE + "%"
                      }
                    })]
                  })]
                }), UE > 0 && uE < lE && (0, Ip.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    OE.send(JE, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: mE
                    })
                  },
                  children: pE(`${gC}coreDeposit`, {
                    amount: String(UE)
                  })
                })]
              }, mE)
            }))
          }), mE.baf2CoreCharge && (0, Ip.jsx)(fC, {
            charge: mE.baf2CoreCharge,
            hint: mE.baf2CoreChargeHint,
            itemNames: XE
          }), !UE && DE.length > 1 && (0, Ip.jsx)(Dl.o, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              OE.send(JE, {
                baf2CoreAction: "submit"
              })
            },
            children: pE(`${gC}coreHandOver`)
          }), !UE && void 0 !== CE && (0, Ip.jsx)("p", {
            className: "Baf2CoreHint",
            children: pE(`${gC}coreKeepRest`, {
              item: (0, vO.h)(pE, CE)
            })
          }), !UE && !qE && 0 === DE.length && void 0 === CE && (0, Ip.jsx)("p", {
            className: "Baf2CoreHint",
            children: pE(`${gC}coreNothingHeld`)
          }), (0, Ip.jsx)(SC, {
            message: mE,
            itemNames: XE
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ip.jsx)("h3", {
            children: pE(`${gC}coreRewards`)
          }), (0, Ip.jsx)(yC, {
            def: uE,
            tier: lE + 1,
            itemNames: XE
          })]
        })]
      })
    }

    function wC(EE) {
      let {
        message: mE,
        itemNames: XE,
        shown: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), pE = mE.baf2CoreTier, lE = PE(uE), UE = uE <= pE, DE = new Map(mE.baf2CoreBanked), qE = !oE(pE, TE(mE)) && uE === pE;
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2CoreBody", {
          Locked: !UE
        }),
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ip.jsx)("h3", {
            children: OE(UE ? `${gC}coreItTook` : `${gC}coreItNeeds`)
          }), 0 === lE.cost.length && (0, Ip.jsx)("p", {
            className: "Baf2CoreHint",
            children: OE(`${gC}coreTierStart`)
          }), lE.cost.length > 0 && (0, Ip.jsx)(WC, {
            def: lE,
            reached: UE,
            banked: EE => {
              var mE;
              return function(EE, mE, XE, uE) {
                let OE = EE;
                for (let lE = mE + 2; lE <= XE; lE++) {
                  var pE;
                  const EE = PE(lE).cost.find((EE => EE.item === uE)),
                    mE = Math.min(OE, null !== (pE = null === EE || void 0 === EE ? void 0 : EE.amount) && void 0 !== pE ? pE : 0);
                  if (lE === XE) return mE;
                  OE -= mE
                }
                return 0
              }(null !== (mE = DE.get(EE)) && void 0 !== mE ? mE : 0, pE, uE, EE)
            },
            itemNames: XE
          }), lE.charge && (0, Ip.jsx)(KC, {
            charge: lE.charge,
            reached: UE,
            itemNames: XE
          }), qE && (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsx)("p", {
              className: "Baf2CoreHint",
              children: xC(OE, pE)
            }), (0, Ip.jsx)(SC, {
              message: mE,
              itemNames: XE
            })]
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Ip.jsx)("h3", {
            children: OE(UE ? `${gC}coreGave` : `${gC}coreLockedRewards`)
          }), (0, Ip.jsx)(yC, {
            def: lE,
            tier: uE,
            itemNames: XE
          })]
        })]
      })
    }

    function GC(EE, mE) {
      const {
        key: XE,
        params: uE
      } = LE(mE - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return EE(`${gC}${XE}`, uE)
    }
    const vC = "buildAFactory2Game:",
      nC = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      VC = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function YC(EE) {
      let {
        view: mE,
        close: XE,
        askIslands: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), [lE, UE] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        if (!lE) return;
        const EE = window.setTimeout((() => {
          UE(!1)
        }), bO.d);
        return () => {
          window.clearTimeout(EE)
        }
      }), [lE]);
      const {
        message: DE,
        itemNames: qE
      } = mE, CE = DE.baf2CoreTier, IE = PE(CE), cE = oE(CE, TE(DE)), [eE, AE] = DE.baf2CoreMachines, [JE, yE] = DE.baf2CoreBelts, bE = DE.baf2CoreStorage, HE = DE.baf2CoreReady, [hE, jE] = (0, uE.useState)(null), zE = (null === hE || void 0 === hE ? void 0 : hE.at) === CE && hE.ready === HE ? hE.tier : cE ? CE + 1 : CE;
      let QE = "coreTierLocked";
      zE <= CE ? QE = "coreTierReached" : zE === CE + 1 && (QE = "coreTierNext");
      const SE = pE(`${vC}${PE(zE).nameKey}`),
        iE = zE === CE + 1 ? cE : null,
        sE = LE(zE, {
          tier: QE,
          stage: nC[QE],
          atomic: VC[QE]
        }),
        RE = pE(`${vC}${sE.key}`, {
          ...sE.params,
          name: SE
        }),
        BE = LE(CE, ME),
        fE = pE(`${vC}${BE.key}`, {
          ...BE.params,
          name: pE(`${vC}${IE.nameKey}`)
        });
      return (0, Ip.jsx)(Ul.b, {
        close: XE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2CoreTitle",
                children: pE(`${vC}coreTitle`)
              }), void 0 !== DE.baf2CoreIslandName && (0, Ip.jsx)("p", {
                className: "Baf2CoreIsland",
                children: DE.baf2CoreIslandName
              }), (0, Ip.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Ip.jsx)("span", {
                  children: fE
                }), (0, Ip.jsx)("span", {
                  className: CO()({
                    Full: eE >= AE
                  }),
                  children: pE(`${vC}coreMachineCount`, {
                    amount: String(eE),
                    total: String(AE)
                  })
                }), (0, Ip.jsx)("span", {
                  className: CO()({
                    Full: JE >= yE
                  }),
                  children: pE(`${vC}coreBeltCount`, {
                    amount: String(JE),
                    total: String(yE)
                  })
                }), void 0 !== bE && (0, Ip.jsx)("span", {
                  className: CO()({
                    Full: bE[0] >= bE[1]
                  }),
                  children: pE(`${vC}coreStorageCount`, {
                    amount: String(bE[0]),
                    total: String(bE[1])
                  })
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [DE.baf2CoreIslands && (0, Ip.jsx)(Dl.f, {
                className: "Baf2CoreIslandsButton",
                disabled: lE,
                onClick: () => {
                  UE(!0), OE()
                },
                children: pE(`${vC}islandsOpenButton`)
              }), (0, Ip.jsx)(Dl.l, {
                onClick: XE
              })]
            })]
          }), (0, Ip.jsx)(eC, {
            tier: CE,
            shown: zE,
            gL: EE => {
              jE({
                tier: EE,
                at: CE,
                ready: HE
              })
            }
          }), (0, Ip.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [RE, zE > CE + 1 && (0, Ip.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: GC(pE, zE)
            })]
          }), 6 === zE && zE > CE && (0, Ip.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: pE(`${vC}coreStagesNote`)
          }), 11 === zE && zE > CE && (0, Ip.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: pE(`${vC}coreAtomicNote`)
          }), iE && (0, Ip.jsx)(FC, {
            message: DE,
            itemNames: qE,
            next: iE
          }), !iE && (0, Ip.jsx)(wC, {
            message: DE,
            itemNames: qE,
            shown: zE
          })]
        })
      })
    }
    const kC = {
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
    const rC = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: kO,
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

    function ZC(EE) {
      return EE.baf2DropCometOreOnly ? "dropCometOre" : EE.baf2DropCometIsotope ? "seed" === EE.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function dC(EE) {
      let {
        message: mE,
        quests: XE,
        close: OE,
        leave: pE
      } = EE;
      const lE = Tl(),
        {
          t: UE
        } = (0, MO.F)(),
        DE = (0, fq.f)(HO, XE.get()),
        qE = function(EE) {
          var mE;
          if (!iE(EE.tutorial)) return null;
          const XE = EE.rows.find((EE => EE.current)),
            uE = XE ? kC[XE.key] : void 0;
          return null !== (mE = null !== uE && void 0 !== uE ? uE : EE.side ? kC[EE.side.row.key] : void 0) && void 0 !== mE ? mE : null
        }(DE),
        CE = null === DE.tier || dO(DE.tier),
        IE = CE ? rC : rC.filter((EE => {
          let {
            item: mE
          } = EE;
          return mE !== kO
        })),
        [cE, LE] = (0, uE.useState)(null),
        ME = null !== cE && void 0 !== cE ? cE : !mE.baf2DropFoundSalvage && CE,
        eE = mE.baf2DropRuinDistance,
        AE = mE.baf2DropComet,
        PE = mE.baf2DropOldWorks,
        oE = mE.baf2DropGrove,
        JE = function(EE) {
          return 2 + Number(void 0 !== EE.baf2DropComet) + Number(!!EE.baf2DropOwedComet || void 0 !== EE.baf2DropOwedWaitMinutes) + Number(void 0 !== EE.baf2DropDigDistance) + Number(void 0 !== EE.baf2DropOldWorks) + Number(void 0 !== EE.baf2DropGrove)
        }(mE),
        TE = EE => {
          lE.send("baf2Drop", {
            baf2DropTo: EE
          }), pE()
        };
      let yE = UE("buildAFactory2Game:dropRuinNone");
      if (null !== eE) {
        let EE = mE.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        mE.baf2DropRuinOldWorks && (EE = "dropRuinOldWorks");
        const XE = void 0 === mE.baf2DropRuinCluster ? UE("buildAFactory2Game:dropRuinOpen") : UE("buildAFactory2Game:dropRuinCluster", {
          count: String(mE.baf2DropRuinCluster)
        });
        yE = `${UE(`buildAFactory2Game:${EE}`,{distance:String(eE)})} ${XE}`
      }
      let bE = UE("buildAFactory2Game:dropBelowDescription");
      void 0 !== mE.baf2DropBelowLook && (bE = UE("buildAFactory2Game:dropBelowLook", {
        look: UE(mE.baf2DropBelowLook)
      }));
      const HE = "buildAFactory2Game:wildsRegion_survivorGrove" === mE.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        hE = qp(UE, 60 * function(EE) {
          const [mE, XE] = (0, uE.useState)((() => Date.now())), [OE, pE] = (0, uE.useState)(mE);
          return (0, uE.useEffect)((() => {
            const EE = Date.now();
            XE(EE), pE(EE)
          }), [EE]), (0, uE.useEffect)((() => {
            const EE = window.setInterval((() => {
              pE(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(EE)
            }
          }), []), Math.max(1, EE.baf2DropRenewMinutes - Math.floor((OE - mE) / 6e4))
        }(mE)),
        jE = function(EE, mE, XE) {
          return "ruin" === EE && !XE || "owed" === EE && !mE.baf2DropOwedComet ? null : EE
        }(qE, mE, null !== eE),
        zE = function(EE) {
          for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
          return CO()("Baf2DropTile", ...XE, {
            Wanted: jE === EE
          })
        };
      return (0, Ip.jsx)(Ul.b, {
        close: OE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Ip.jsxs)("section", {
          className: CO()("Baf2Panel Baf2DropMap", {
            Many: JE >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: UE("buildAFactory2Game:dropMapTitle")
              }), (0, Ip.jsx)("p", {
                children: UE("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Ip.jsx)(Dl.l, {
              onClick: OE
            })]
          }), (0, Ip.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== AE && (0, Ip.jsxs)(Dl.E, {
              className: zE("comet", "Baf2DropComet"),
              onClick: () => {
                TE("comet")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropComet")
              }), (0, Ip.jsx)("span", {
                children: UE(`buildAFactory2Game:${ZC(mE)}`, {
                  distance: String(AE)
                })
              })]
            }), mE.baf2DropOwedComet && (0, Ip.jsxs)(Dl.E, {
              className: zE("owed", "Baf2DropComet"),
              onClick: () => {
                TE("owed")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropOwedComet")
              }), (0, Ip.jsx)("span", {
                children: mE.baf2DropOwedIsotope ? UE("buildAFactory2Game:dropOwedIsotopeDescription") : UE("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== mE.baf2DropOwedWaitMinutes && (0, Ip.jsxs)(Dl.E, {
              className: zE("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropOwedComet")
              }), (0, Ip.jsx)("span", {
                children: UE("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(mE.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Ip.jsxs)(Dl.f, {
              className: zE("below"),
              onClick: () => {
                TE("below")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropBelow")
              }), (0, Ip.jsx)("span", {
                children: bE
              })]
            }), void 0 !== mE.baf2DropDigDistance && (0, Ip.jsxs)(Dl.r, {
              className: zE("dig"),
              onClick: () => {
                TE("dig")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropDig")
              }), (0, Ip.jsx)("span", {
                children: UE("buildAFactory2Game:dropDigDescription", {
                  distance: String(mE.baf2DropDigDistance),
                  y: Dp(mE.baf2DropDigY)
                })
              })]
            }), void 0 !== oE && (0, Ip.jsxs)(Dl.r, {
              className: zE("grove", "Baf2DropGrove"),
              onClick: () => {
                TE("grove")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropGrove")
              }), (0, Ip.jsx)("span", {
                children: UE(`buildAFactory2Game:${HE}`, {
                  distance: String(oE)
                })
              })]
            }), (0, Ip.jsxs)(Dl.o, {
              className: zE("ruin"),
              disabled: null === eE,
              onClick: () => {
                TE("ruin")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropRuin")
              }), (0, Ip.jsx)("span", {
                children: yE
              })]
            }), void 0 !== PE && (0, Ip.jsxs)(Dl.P, {
              className: zE("works"),
              onClick: () => {
                TE("works")
              },
              children: [(0, Ip.jsx)("strong", {
                children: UE("buildAFactory2Game:dropOldWorks")
              }), (0, Ip.jsx)("span", {
                children: UE("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(PE)
                })
              })]
            })]
          }), (0, Ip.jsx)("p", {
            className: "Baf2DropRenew",
            children: UE("buildAFactory2Game:dropRenew", {
              time: hE
            })
          }), (0, Ip.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: ME,
            onToggle: EE => {
              EE.currentTarget.open !== ME && LE(EE.currentTarget.open)
            },
            children: [(0, Ip.jsx)("summary", {
              children: UE("buildAFactory2Game:dropSalvageWhat")
            }), (0, Ip.jsx)("p", {
              children: UE("buildAFactory2Game:dropSalvageIntro")
            }), (0, Ip.jsx)("ul", {
              children: IE.map((EE => {
                let {
                  item: mE,
                  nameKey: XE,
                  useKey: uE,
                  params: OE
                } = EE;
                return (0, Ip.jsxs)("li", {
                  children: [(0, Ip.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Ip.jsx)(AO.e, {
                      itemName: mE,
                      amount: 0
                    })
                  }), (0, Ip.jsxs)("span", {
                    children: [(0, Ip.jsx)("strong", {
                      children: UE(XE)
                    }), ": ", UE(uE, OE)]
                  })]
                }, mE)
              }))
            })]
          })]
        })
      })
    }
    const aC = "buildAFactory2Game:";

    function tC(EE, mE) {
      return EE.sendIslandEdit(Xm, {
        baf2CoopAction: "leave",
        baf2IslandId: mE.baf2IslandId
      })
    }

    function EI(EE) {
      let {
        card: mE,
        canRename: XE,
        done: OE,
        t: pE
      } = EE;
      const lE = Tl(),
        [UE, DE] = (0, uE.useState)(mE.baf2IslandName),
        qE = Eq(UE),
        CE = "" === qE || mq(qE),
        IE = () => {
          !CE && XE && (qE !== mE.baf2IslandName ? OE(lE.sendIslandEdit(mm, {
            baf2IslandsAction: "rename",
            baf2IslandId: mE.baf2IslandId,
            baf2IslandName: qE
          })) : OE(null))
        },
        cE = () => {
          OE(null)
        };
      return (0, Ip.jsxs)("div", {
        className: "Baf2IslandForm",
        ...bq(cE),
        children: [(0, Ip.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [pE(`${aC}islandsRenameLabel`), (0, Ip.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: UE,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Hq,
            onChange: EE => {
              DE(EE.target.value)
            },
            ...yq(IE, cE)
          })]
        }), "" === qE && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: pE(`${aC}islandsRenameEmpty`)
        }), mq(qE) && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: pE(`${aC}islandsNameReserved`)
        }), (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ip.jsx)(Dl.r, {
            disabled: CE || !XE,
            onClick: IE,
            children: pE(`${aC}islandsRenameSave`)
          }), (0, Ip.jsx)(Dl.f, {
            onClick: cE,
            children: pE(`${aC}islandsCancel`)
          })]
        })]
      })
    }

    function mI(EE) {
      let {
        card: mE,
        canDelete: XE,
        done: OE,
        t: pE
      } = EE;
      const lE = Tl(),
        [UE, DE] = (0, uE.useState)(""),
        qE = function(EE, mE) {
          return Eq(EE).toLowerCase() === Eq(mE).toLowerCase()
        }(UE, mE.baf2IslandName),
        CE = () => {
          qE && XE && OE(lE.sendIslandEdit(mm, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: mE.baf2IslandId
          }))
        },
        IE = () => {
          OE(null)
        },
        cE = Iq("name"),
        [LE, ME = ""] = pE(`${aC}islandsDeleteConfirm`, {
          name: cE
        }).split(cE);
      return (0, Ip.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...bq(IE),
        children: [(0, Ip.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Ip.jsxs)("span", {
            children: [LE, (0, Ip.jsx)("strong", {
              children: mE.baf2IslandName
            }), ME]
          }), (0, Ip.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: UE,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Hq,
            onChange: EE => {
              DE(EE.target.value)
            },
            ...yq(CE, IE)
          })]
        }), Pq(mE) && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: pE(`${aC}islandsDeleteLeftBack`)
        }), (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Ip.jsx)(Dl.P, {
            disabled: !qE || !XE,
            onClick: CE,
            children: pE(`${aC}islandsDeleteForGood`)
          }), (0, Ip.jsx)(Dl.f, {
            onClick: IE,
            children: pE(`${aC}islandsCancel`)
          })]
        })]
      })
    }

    function XI(EE) {
      let {
        members: mE,
        t: XE
      } = EE;
      const uE = mE.length;
      return (0, Ip.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Ip.jsxs)("span", {
          children: [1 === uE ? XE(`${aC}islandsPlayersOne`) : XE(`${aC}islandsPlayers`, {
            count: String(uE)
          }), " "]
        }), mE.map(((EE, mE) => (0, Ip.jsxs)("span", {
          className: CO()("Baf2IslandMember", {
            Here: EE.baf2MemberHere
          }),
          title: EE.baf2MemberHere ? XE(`${aC}islandsPlayerHere`) : void 0,
          children: [EE.baf2MemberName, mE < uE - 1 ? ", " : ""]
        }, EE.baf2MemberKey)))]
      })
    }

    function uI(EE) {
      let {
        card: mE,
        answered: XE,
        nowMs: OE,
        t: pE
      } = EE;
      const lE = Tl(),
        [UE, DE] = (0, uE.useState)(new Map),
        qE = Pq(mE);
      if (!qE) return null;
      return (0, Ip.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Ip.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: pE(`${aC}islandsLeftTitle`)
        }), (0, Ip.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: qE.left.map((EE => {
            const uE = EE.baf2LeftKey,
              CE = Jq(UE.get(uE), XE, OE),
              IE = function(EE) {
                return 1 === EE ? [`${ZD}islandsLeftItemsOne`] : [`${ZD}islandsLeftItems`, {
                  count: String(EE)
                }]
              }(EE.baf2LeftItems);
            return (0, Ip.jsx)("li", {
              className: CO()("Baf2IslandPerson", {
                Pending: CE
              }),
              children: (0, Ip.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ip.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: EE.baf2LeftName
                }), (0, Ip.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: pE(IE[0], IE[1])
                }), qE.claim && (0, Ip.jsx)(Dl.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: CE,
                  onClick: () => {
                    (EE => {
                      const XE = lE.sendIslandEdit(Xm, {
                        baf2CoopAction: "claim",
                        baf2IslandId: mE.baf2IslandId,
                        baf2LeftKey: EE
                      });
                      DE((mE => new Map(mE).set(EE, {
                        atMs: Date.now(),
                        answer: XE
                      })))
                    })(uE)
                  },
                  children: pE(`${aC}islandsClaim`)
                })]
              })
            }, uE)
          }))
        }), qE.goThere && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: pE(`${aC}islandsClaimGoThere`)
        })]
      })
    }

    function OI(EE) {
      let {
        card: mE,
        view: XE,
        blocked: OE,
        maxIslands: pE,
        answered: lE,
        nowMs: UE,
        done: DE,
        openSocial: qE,
        t: CE
      } = EE;
      const IE = Tl(),
        [cE, LE] = (0, uE.useState)(new Map),
        [ME, eE] = (0, uE.useState)(new Map),
        [AE, PE] = (0, uE.useState)(null),
        oE = (0, uE.useRef)(null);
      Qq(oE);
      const JE = mE.baf2IslandId,
        TE = mE.baf2IslandCoop,
        yE = null !== TE && void 0 !== TE && TE.baf2CoopMembers.some((EE => EE.baf2MemberKey === AE)) ? AE : null,
        bE = function(EE, mE) {
          const XE = EE.baf2IslandCoop;
          return XE && oq(XE) || null !== mE ? void 0 : EE.baf2IslandInvitable
        }(mE, OE),
        HE = function(EE, mE) {
          const XE = EE.baf2IslandCoop;
          return XE && oq(XE) ? {
            key: `${ZD}islandsCoopFull`,
            params: {
              max: String(XE.baf2CoopMax)
            }
          } : void 0 !== EE.baf2IslandInvitable && null === mE || XE && !XE.baf2CoopManageHere ? null : "degraded" === mE || "stuck" === mE ? {
            key: `${ZD}islandsInviteNotLoaded`
          } : null === mE || function(EE) {
            return "notHome" === EE || "wilds" === EE || "visiting" === EE
          }(mE) || pq(mE) ? {
            key: `${ZD}islandsInviteGoThere`
          } : {
            key: `${ZD}islandsInviteBusy`
          }
        }(mE, OE),
        hE = () => {
          var EE;
          PE(null), null === (EE = oE.current) || void 0 === EE || EE.focus()
        };
      return (0, Ip.jsxs)("div", {
        ref: oE,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...bq(null === yE ? DE : hE),
        children: [TE && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: CE(`${aC}islandsPlayersTitle`, {
              count: String(TE.baf2CoopMembers.length),
              max: String(TE.baf2CoopMax)
            })
          }), (0, Ip.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: TE.baf2CoopMembers.map(((EE, mE) => {
              const uE = EE.baf2MemberKey,
                OE = Jq(cE.get(uE), lE, UE);
              return (0, Ip.jsxs)("li", {
                className: CO()("Baf2IslandPerson", {
                  Pending: OE
                }),
                children: [(0, Ip.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Ip.jsx)("span", {
                    className: CO()("Baf2IslandPersonName", {
                      Here: EE.baf2MemberHere
                    }),
                    children: EE.baf2MemberName
                  }), EE.baf2MemberHere && (0, Ip.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: CE(`${aC}islandsPlayerHere`)
                  }), 0 === mE && (0, Ip.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: CE(`${aC}islandsPlayerOwner`)
                  }), XE.remove && mE > 0 && !OE && yE !== uE && (0, Ip.jsx)(Dl.Q, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var EE;
                      PE(uE), null === (EE = oE.current) || void 0 === EE || EE.focus()
                    },
                    children: CE(`${aC}islandsRemove`)
                  })]
                }), yE === uE && (0, Ip.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Ip.jsx)("p", {
                    children: cq(CE, `${aC}islandsRemoveConfirm`, {
                      player: EE.baf2MemberName
                    })
                  }), (0, Ip.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Ip.jsx)(Dl.P, {
                      onClick: () => {
                        (EE => {
                          const mE = IE.sendIslandEdit(Xm, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: JE,
                            baf2MemberKey: EE.baf2MemberKey
                          });
                          LE((XE => new Map(XE).set(EE.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: mE
                          }))), hE()
                        })(EE)
                      },
                      children: CE(`${aC}islandsRemoveYes`)
                    }), (0, Ip.jsx)(Dl.f, {
                      onClick: hE,
                      children: CE(`${aC}islandsCancel`)
                    })]
                  })]
                })]
              }, uE)
            }))
          })]
        }), (void 0 !== bE || null !== HE) && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: CE(`${aC}islandsInviteTitle`)
        }), !TE && (void 0 !== bE || null !== HE) && (0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: CE(`${aC}islandsInviteShareNote`)
        }), 0 === (null === bE || void 0 === bE ? void 0 : bE.length) && (0, Ip.jsx)(pI, {
          openSocial: qE,
          t: CE
        }), void 0 !== bE && bE.length > 0 && (0, Ip.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: bE.map((EE => {
            const mE = !0 === EE.baf2InvitableSent || Jq(ME.get(EE.baf2InvitableId), lE, UE);
            return (0, Ip.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Ip.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Ip.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: EE.baf2InvitableName
                }), EE.baf2InvitableFull && !mE && (0, Ip.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: CE(`${aC}islandsInviteTheirFull`, {
                    max: String(pE)
                  })
                }), (mE || !EE.baf2InvitableFull) && (0, Ip.jsx)(Dl.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: mE,
                  onClick: () => {
                    (EE => {
                      const mE = IE.sendIslandEdit(Xm, {
                        baf2CoopAction: "invite",
                        baf2IslandId: JE,
                        baf2InvitableId: EE
                      });
                      eE((XE => new Map(XE).set(EE, {
                        atMs: Date.now(),
                        answer: mE
                      })))
                    })(EE.baf2InvitableId)
                  },
                  children: CE(mE ? `${aC}islandsInvited` : `${aC}islandsInvite`)
                })]
              })
            }, EE.baf2InvitableId)
          }))
        }), HE && (0, Ip.jsx)(sq, {
          note: HE,
          t: CE
        }), (0, Ip.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ip.jsx)(Dl.f, {
            onClick: DE,
            children: CE(`${aC}islandsDone`)
          })
        })]
      })
    }

    function pI(EE) {
      let {
        openSocial: mE,
        t: XE
      } = EE;
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: XE(mE ? `${aC}islandsInviteNobody` : `${aC}islandsInviteNobodyGuest`)
        }), mE && (0, Ip.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Ip.jsx)(Dl.f, {
            onClick: mE,
            children: XE("socialBar:social")
          })
        })]
      })
    }

    function lI(EE) {
      let {
        className: mE,
        text: XE,
        ConfirmButton: OE,
        confirmLabel: pE,
        canConfirm: lE,
        send: UE,
        done: DE,
        t: qE
      } = EE;
      const CE = (0, uE.useRef)(null);
      Qq(CE);
      const IE = () => {
        DE(null)
      };
      return (0, Ip.jsxs)("div", {
        ref: CE,
        tabIndex: -1,
        className: CO()("Baf2IslandForm", mE),
        ...bq(IE),
        children: [(0, Ip.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: XE
        }), (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ip.jsx)(OE, {
            disabled: !lE,
            onClick: () => {
              lE && DE(UE())
            },
            children: pE
          }), (0, Ip.jsx)(Dl.f, {
            onClick: IE,
            children: qE(`${aC}islandsCancel`)
          })]
        })]
      })
    }

    function UI(EE) {
      return "hidden" !== EE
    }

    function DI(EE) {
      var mE, XE;
      let {
        card: OE,
        keepOwn: pE,
        blocked: lE,
        maxIslands: UE,
        serverNowMs: DE,
        nowMs: qE,
        actions: CE,
        full: IE,
        waits: cE,
        answered: LE,
        mode: ME,
        setMode: eE,
        pending: AE,
        onSent: PE,
        switchTo: oE,
        leave: JE,
        coopOn: TE,
        openSocial: yE,
        t: bE
      } = EE;
      const HE = Tl(),
        hE = OE.baf2IslandActive,
        jE = hE ? null : function(EE, mE) {
          if (EE <= 0) return null;
          const XE = mE - EE;
          if (XE < Op) return [`${ZD}islandsPlayedJustNow`];
          if (XE < dD) return [`${ZD}islandsPlayedMinutes`, {
            minutes: String(Math.floor(XE / Op))
          }];
          if (XE < aD) return [`${ZD}islandsPlayedHours`, {
            hours: String(Math.floor(XE / dD))
          }];
          const uE = Math.floor(XE / aD);
          return 1 === uE ? [`${ZD}islandsPlayedDay`] : [`${ZD}islandsPlayedDays`, {
            days: String(uE)
          }]
        }(OE.baf2IslandLastPlayedMs, DE),
        zE = void 0 === (QE = OE.baf2IslandItems) ? null : 0 === QE ? [`${ZD}islandsItemsNone`] : 1 === QE ? [`${ZD}islandsItemsOne`] : [`${ZD}islandsItems`, {
          count: String(QE)
        }];
      var QE;
      const SE = function(EE) {
          return EE ? 1 === EE ? [`${ZD}islandsWaitingOne`] : [`${ZD}islandsWaiting`, {
            count: String(EE)
          }] : null
        }(OE.baf2IslandWaiting),
        iE = OE.baf2IslandUnreadable,
        sE = OE.baf2IslandCoop,
        RE = Aq(OE, CE, pE, IE, TE, lE),
        BE = (0, uE.useRef)(null);
      hq(null !== ME, BE);
      const fE = () => {
          var EE;
          eE(null), null === (EE = BE.current) || void 0 === EE || EE.focus()
        },
        KE = (EE, mE) => {
          fE(), null !== EE && PE(EE, mE)
        },
        gE = (EE, mE) => bE(`${aC}${EE}`, {
          time: qp(bE, mE)
        });
      return (0, Ip.jsxs)("li", {
        ref: BE,
        tabIndex: -1,
        className: CO()("Baf2IslandCard", {
          Active: hE,
          Pending: AE,
          Shared: void 0 !== sE
        }),
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Ip.jsx)("strong", {
            className: "Baf2IslandName",
            children: OE.baf2IslandName
          }), hE && (0, Ip.jsx)("span", {
            className: "Baf2IslandBadge",
            children: bE(`${aC}islandsOnThis`)
          }), sE && (0, Ip.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: bE(`${aC}islandsShared`)
          })]
        }), "member" === (null === sE || void 0 === sE ? void 0 : sE.baf2CoopRole) && (0, Ip.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cq(bE, `${aC}islandsSharedBy`, {
            owner: sE.baf2CoopOwner
          })
        }), void 0 !== iE && (0, Ip.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: bE("newer" === iE ? `${aC}islandsUnreadable` : `${aC}islandsDamaged`)
        }), "corrupt" === iE && IE && (0, Ip.jsx)("p", {
          className: "Baf2IslandStats",
          children: bE(`${aC}islandsDamagedFull`)
        }), void 0 === iE && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(iq, {
            tier: OE.baf2IslandTier,
            t: bE
          }), (0, Ip.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Ip.jsx)("span", {
              children: 1 === OE.baf2IslandQuestsDone ? bE(`${aC}islandsQuestsDoneOne`) : bE(`${aC}islandsQuestsDone`, {
                count: String(OE.baf2IslandQuestsDone)
              })
            }), (0, Ip.jsx)("span", {
              children: 1 === OE.baf2IslandMachines ? bE(`${aC}islandsMachinesOne`) : bE(`${aC}islandsMachines`, {
                count: String(OE.baf2IslandMachines)
              })
            }), zE && (0, Ip.jsx)("span", {
              children: bE(zE[0], zE[1])
            }), SE && (0, Ip.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: bE(SE[0], SE[1])
            }), jE && (0, Ip.jsx)("span", {
              children: bE(jE[0], jE[1])
            })]
          })]
        }), sE && void 0 === sE.baf2CoopState && "people" !== ME && (0, Ip.jsx)(XI, {
          members: sE.baf2CoopMembers,
          t: bE
        }), null === ME && (0, Ip.jsx)(uI, {
          card: OE,
          answered: LE,
          nowMs: qE,
          t: bE
        }), RE.note && (0, Ip.jsx)(sq, {
          note: RE.note,
          className: CO()({
            Unreachable: void 0 !== (null === sE || void 0 === sE ? void 0 : sE.baf2CoopState)
          }),
          t: bE
        }), "rename" === ME && (0, Ip.jsx)(EI, {
          card: OE,
          canRename: "enabled" === RE.rename,
          done: KE,
          t: bE
        }), "delete" === ME && (0, Ip.jsx)(mI, {
          card: OE,
          canDelete: "enabled" === RE.delete,
          done: EE => {
            KE(EE, sE ? "delete" : void 0)
          },
          t: bE
        }), "people" === ME && (0, Ip.jsx)(OI, {
          card: OE,
          view: RE,
          blocked: lE,
          maxIslands: UE,
          answered: LE,
          nowMs: qE,
          done: fE,
          openSocial: yE,
          t: bE
        }), "leave" === ME && (0, Ip.jsx)(lI, {
          className: "Leave",
          text: cq(bE, `${aC}islandsLeaveConfirm`, {
            island: OE.baf2IslandName,
            owner: null !== (mE = null === (XE = OE.baf2IslandCoop) || void 0 === XE ? void 0 : XE.baf2CoopOwner) && void 0 !== mE ? mE : ""
          }),
          ConfirmButton: Dl.P,
          confirmLabel: bE(`${aC}islandsLeaveYes`),
          canConfirm: "enabled" === RE.leave,
          send: () => tC(HE, OE),
          done: EE => {
            KE(EE, "leave"), null !== EE && hE && JE()
          },
          t: bE
        }), "unshare" === ME && (0, Ip.jsx)(lI, {
          className: "Unshare",
          text: cq(bE, `${aC}islandsStopSharingConfirm`, {
            island: OE.baf2IslandName
          }),
          ConfirmButton: Dl.r,
          confirmLabel: bE(`${aC}islandsStopSharing`),
          canConfirm: "enabled" === RE.unshare,
          send: () => HE.sendIslandEdit(Xm, {
            baf2CoopAction: "unshare",
            baf2IslandId: OE.baf2IslandId
          }),
          done: EE => {
            KE(EE), null !== EE && JE()
          },
          t: bE
        }), null === ME && !AE && (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": OE.baf2IslandName,
          children: [UI(RE.switch) && (0, Ip.jsx)(Dl.r, {
            disabled: "enabled" !== RE.switch,
            onClick: oE,
            children: "tryAgain" === RE.switchLabel ? bE(`${aC}islandsTryAgain`) : cE.switch > 0 ? gE("islandsSwitchIn", cE.switch) : bE(`${aC}islandsSwitch`)
          }), UI(RE.rename) && (0, Ip.jsx)(Dl.f, {
            disabled: "enabled" !== RE.rename,
            onClick: () => {
              eE("rename")
            },
            children: bE(`${aC}islandsRename`)
          }), UI(RE.people) && (0, Ip.jsx)(Dl.f, {
            disabled: "enabled" !== RE.people,
            onClick: () => {
              eE("people")
            },
            children: bE("players" === RE.peopleLabel ? `${aC}islandsPlayersButton` : `${aC}islandsInviteButton`)
          }), UI(RE.unshare) && (0, Ip.jsx)(Dl.f, {
            disabled: "enabled" !== RE.unshare,
            onClick: () => {
              eE("unshare")
            },
            children: bE(`${aC}islandsStopSharing`)
          }), UI(RE.dismiss) && (0, Ip.jsx)(Dl.f, {
            disabled: "enabled" !== RE.dismiss,
            onClick: () => {
              PE(tC(HE, OE), "dismiss"), hE && JE()
            },
            children: bE(`${aC}islandsDismiss`)
          }), UI(RE.leave) && (0, Ip.jsx)(Dl.Q, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== RE.leave,
            onClick: () => {
              eE("leave")
            },
            children: hE && cE.switch > 0 ? gE("islandsLeaveIn", cE.switch) : bE(`${aC}islandsLeave`)
          }), UI(RE.delete) && (0, Ip.jsx)(Dl.Q, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== RE.delete,
            onClick: () => {
              eE("delete")
            },
            children: cE.change > 0 && RE.deleteWaits ? gE("islandsDeleteIn", cE.change) : bE(`${aC}islandsDelete`)
          })]
        })]
      })
    }
    const qI = "buildAFactory2Game:";

    function CI(EE) {
      let {
        invite: mE,
        actions: XE,
        full: OE,
        maxIslands: pE,
        waitSeconds: lE,
        focus: UE,
        focused: DE,
        join: qE,
        decline: CE,
        t: IE
      } = EE;
      const [cE, LE] = (0, uE.useState)(!1), ME = (0, uE.useRef)(null);
      hq(cE, ME), (0, uE.useEffect)((() => {
        var EE;
        UE && (LE(!0), null === (EE = ME.current) || void 0 === EE || EE.focus(), DE())
      }), [UE, DE]);
      const eE = function(EE, mE, XE, uE, OE) {
          return XE ? {
            join: !1,
            note: {
              key: `${ZD}islandsJoinTooMany`,
              params: {
                max: String(uE)
              }
            }
          } : EE.baf2InvitePlayers >= OE ? {
            join: !1,
            note: {
              key: `${ZD}islandsJoinFull`
            }
          } : {
            join: mE.switch,
            note: null
          }
        }(mE, XE, OE, pE, 10),
        AE = mE.baf2InviteIsland,
        PE = mE.baf2InvitePlayers,
        oE = () => {
          var EE;
          LE(!1), null === (EE = ME.current) || void 0 === EE || EE.focus()
        },
        JE = lE > 0 && null === eE.note ? IE(`${qI}islandsJoinIn`, {
          time: qp(IE, lE)
        }) : IE(`${qI}islandsJoin`);
      return (0, Ip.jsxs)("li", {
        ref: ME,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...cE ? bq(oE) : {},
        children: [(0, Ip.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Ip.jsx)("strong", {
            className: "Baf2IslandName",
            children: AE
          })
        }), (0, Ip.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: cq(IE, `${qI}islandsInvitedBy`, {
            owner: mE.baf2InviteOwner
          })
        }), (0, Ip.jsx)(iq, {
          tier: mE.baf2InviteTier,
          t: IE
        }), (0, Ip.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Ip.jsx)("span", {
            children: 1 === PE ? IE(`${qI}islandsPlayersCountOne`) : IE(`${qI}islandsPlayersCount`, {
              count: String(PE)
            })
          })
        }), eE.note && (0, Ip.jsx)(sq, {
          note: eE.note,
          t: IE
        }), cE && (0, Ip.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: cq(IE, `${qI}islandsJoinConfirm`, {
            island: AE
          })
        }), !cE && (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": AE,
          children: [(0, Ip.jsx)(Dl.r, {
            disabled: !eE.join,
            onClick: () => {
              var EE;
              LE(!0), null === (EE = ME.current) || void 0 === EE || EE.focus()
            },
            children: JE
          }), (0, Ip.jsx)(Dl.f, {
            onClick: CE,
            children: IE(`${qI}islandsDecline`)
          })]
        }), cE && (0, Ip.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Ip.jsx)(Dl.r, {
            disabled: !eE.join,
            onClick: qE,
            children: IE(`${qI}islandsJoinYes`)
          }), (0, Ip.jsx)(Dl.f, {
            onClick: oE,
            children: IE(`${qI}islandsCancel`)
          })]
        })]
      })
    }

    function II(EE) {
      let {
        invites: mE,
        actions: XE,
        full: uE,
        maxIslands: OE,
        waitSeconds: pE,
        focus: lE,
        focused: UE,
        leave: DE,
        declined: qE,
        t: CE
      } = EE;
      const IE = Tl();
      return (0, Ip.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Ip.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: CE(`${qI}islandsInvitesTitle`)
        }), (0, Ip.jsx)("ul", {
          className: "Baf2IslandCards",
          children: mE.map((EE => {
            const mE = EE.baf2InviteId;
            return (0, Ip.jsx)(CI, {
              invite: EE,
              actions: XE,
              full: uE,
              maxIslands: OE,
              waitSeconds: pE,
              focus: lE === mE,
              focused: UE,
              join: () => {
                IE.send(Xm, {
                  baf2CoopAction: "accept",
                  baf2InviteId: mE
                }), DE()
              },
              decline: () => {
                IE.send(Xm, {
                  baf2CoopAction: "decline",
                  baf2InviteId: mE
                }), qE(mE)
              },
              t: CE
            }, mE)
          }))
        })]
      })
    }
    const cI = "buildAFactory2Game:";

    function LI(EE) {
      let {
        cards: mE,
        activeName: XE,
        canStart: OE,
        waitSeconds: pE,
        leave: lE,
        t: UE
      } = EE;
      const DE = Tl(),
        [qE, CE] = (0, uE.useState)(!1),
        [IE, cE] = (0, uE.useState)(""),
        LE = (0, uE.useRef)(null);
      hq(qE, LE), (0, uE.useEffect)((() => {
        var EE;
        qE && (null === (EE = LE.current) || void 0 === EE || EE.focus())
      }), [qE]);
      const ME = Xq(mE),
        eE = Eq(IE),
        AE = mq(eE),
        PE = () => {
          OE && !AE && (DE.send(mm, {
            baf2IslandsAction: "new",
            baf2IslandName: eE === ME ? "" : eE
          }), lE())
        },
        oE = () => {
          var EE;
          CE(!1), null === (EE = LE.current) || void 0 === EE || EE.focus()
        };
      return (0, Ip.jsxs)("li", {
        ref: LE,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...qE ? bq(oE) : {},
        children: [(0, Ip.jsx)("strong", {
          className: "Baf2IslandName",
          children: UE(`${cI}islandsNewTitle`)
        }), !qE && (0, Ip.jsx)("p", {
          className: "Baf2IslandStats",
          children: UE(`${cI}islandsNewNote`)
        }), qE && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: cq(UE, `${cI}islandsNewConfirm`, {
              name: XE
            })
          }), (0, Ip.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [UE(`${cI}islandsNewNameLabel`), (0, Ip.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: IE,
              placeholder: ME,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Hq,
              onChange: EE => {
                cE(EE.target.value)
              },
              ...yq(PE, oE)
            })]
          }), AE && (0, Ip.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: UE(`${cI}islandsNameReserved`)
          })]
        }), (0, Ip.jsxs)("div", {
          className: CO()("Baf2IslandButtons", {
            Stacked: qE
          }),
          children: [(0, Ip.jsx)(Dl.r, {
            disabled: !OE || qE && AE,
            onClick: () => {
              if (!qE) return cE(ME), void CE(!0);
              PE()
            },
            children: pE > 0 ? UE(`${cI}islandsNewIn`, {
              time: qp(UE, pE)
            }) : UE(qE ? `${cI}islandsNewConfirmButton` : `${cI}islandsNew`)
          }), qE && (0, Ip.jsx)(Dl.f, {
            onClick: oE,
            children: UE(`${cI}islandsCancel`)
          })]
        })]
      })
    }

    function MI(EE) {
      var mE, XE;
      let {
        message: OE,
        arrivedAtMs: pE,
        close: lE,
        leave: UE,
        openSocial: DE
      } = EE;
      const qE = Tl(),
        {
          t: CE
        } = (0, MO.F)(),
        IE = Sq(1e3),
        [cE, LE] = (0, uE.useState)(null),
        [ME, eE] = (0, uE.useState)(new Map),
        [AE, PE] = (0, uE.useState)(new Set),
        oE = OE.baf2IslandCards,
        JE = function(EE, mE, XE, uE) {
          return (null !== EE && void 0 !== EE ? EE : []).filter((EE => mE + EE.baf2InviteLeftMs > XE && !uE.has(EE.baf2InviteId)))
        }(OE.baf2IslandsInvites, pE, IE, AE),
        TE = JE.map((EE => EE.baf2InviteId)).join(" "),
        yE = (0, uE.useRef)(null),
        bE = jq(yE);
      zq(), (0, uE.useEffect)((() => {
        var EE, mE;
        null !== (EE = yE.current) && void 0 !== EE && EE.contains(document.activeElement) || (null === (mE = yE.current) || void 0 === mE || mE.focus())
      }), [OE, TE]), (0, uE.useEffect)((() => {
        eE((EE => function(EE, mE, XE, uE) {
          const OE = new Map;
          for (const pE of mE) {
            const mE = EE.get(pE.baf2IslandId);
            mE && (void 0 !== mE.untilGone || uE < mE.answer) && qq(mE, pE, XE) && OE.set(pE.baf2IslandId, mE)
          }
          return OE.size === EE.size ? EE : OE
        }(EE, OE.baf2IslandCards, Date.now(), OE.baf2IslandsAnswered)))
      }), [OE]);
      const HE = tD(pE, OE.baf2IslandsWaitMs, IE),
        hE = OE.baf2IslandsBlocked,
        jE = lq(hE, HE),
        zE = function(EE, mE) {
          const XE = lq(EE, 0);
          return {
            switch: XE.switch ? mE : 0,
            change: XE.change ? mE : 0
          }
        }(hE, HE),
        QE = oE.length >= OE.baf2IslandsMax,
        SE = oE.length > 0,
        iE = function(EE, mE, XE) {
          return EE + Math.max(0, XE - mE)
        }(OE.baf2IslandsNowMs, pE, IE),
        sE = null !== (mE = null === (XE = oE.find((EE => EE.baf2IslandActive))) || void 0 === XE ? void 0 : XE.baf2IslandName) && void 0 !== mE ? mE : "",
        RE = function(EE) {
          const mE = EE.filter(eq).length;
          return mE <= 1 && mE < EE.length
        }(oE),
        BE = !0 === OE.baf2IslandsCoop,
        fE = function(EE, mE) {
          const XE = EE.find((EE => EE.baf2IslandActive)),
            uE = null === XE || void 0 === XE ? void 0 : XE.baf2IslandCoop;
          return XE && "member" === (null === uE || void 0 === uE ? void 0 : uE.baf2CoopRole) ? {
            key: `${ZD}islandsKeepOwnMember`,
            names: {
              owner: uE.baf2CoopOwner,
              island: XE.baf2IslandName
            }
          } : {
            key: mE ? `${ZD}islandsKeepOwn` : `${ZD}islandsKeepOwnSolo`
          }
        }(oE, BE),
        [KE, gE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        void 0 !== OE.baf2IslandsFocusInvite && gE(OE.baf2IslandsFocusInvite)
      }), [OE]);
      const WE = (0, uE.useCallback)((() => {
          gE(null)
        }), []),
        xE = cE ? oE.find((EE => EE.baf2IslandId === cE.id)) : void 0,
        NE = cE && xE && "hidden" !== Aq(xE, jE, RE, QE, BE, hE)[cE.mode] ? cE : null;
      return (0, Ip.jsx)(Ul.b, {
        close: lE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Ip.jsxs)("section", {
          ref: yE,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: bE ? {
            marginTop: `${bE.marginTop}px`,
            maxHeight: `${bE.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: CE(`${cI}islandsTitle`)
              }), SE && (0, Ip.jsx)("p", {
                children: CE(`${cI}islandsSubtitle`, {
                  count: String(oE.length),
                  max: String(OE.baf2IslandsMax)
                })
              })]
            }), (0, Ip.jsx)(Dl.l, {
              ariaLabel: CE(`${cI}islandsClose`),
              onClick: lE
            })]
          }), (0, Ip.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== hE && (0, Ip.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: cq(CE, uq(hE, Oq(oE)), {
                island: sE
              })
            }), SE && JE.length > 0 && (0, Ip.jsx)(II, {
              invites: JE,
              actions: jE,
              full: QE,
              maxIslands: OE.baf2IslandsMax,
              waitSeconds: zE.switch,
              focus: KE,
              focused: WE,
              leave: UE,
              declined: EE => {
                PE((mE => new Set(mE).add(EE)))
              },
              t: CE
            }), SE && (0, Ip.jsxs)(Ip.Fragment, {
              children: [QE && (0, Ip.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: CE(`${cI}islandsFull`, {
                  max: String(OE.baf2IslandsMax)
                })
              }), (0, Ip.jsx)("p", {
                className: "Baf2IslandsNote",
                children: cq(CE, fE.key, fE.names)
              }), (0, Ip.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [oE.map((EE => {
                  const mE = EE.baf2IslandId;
                  return (0, Ip.jsx)(DI, {
                    card: EE,
                    keepOwn: RE,
                    coopOn: BE,
                    openSocial: DE,
                    blocked: hE,
                    maxIslands: OE.baf2IslandsMax,
                    serverNowMs: iE,
                    nowMs: IE,
                    actions: jE,
                    full: QE,
                    waits: zE,
                    answered: OE.baf2IslandsAnswered,
                    mode: (null === NE || void 0 === NE ? void 0 : NE.id) === mE ? NE.mode : null,
                    setMode: EE => {
                      LE(null === EE ? null : {
                        id: mE,
                        mode: EE
                      })
                    },
                    pending: qq(ME.get(mE), EE, IE),
                    onSent: (XE, uE) => {
                      eE((OE => {
                        const pE = {
                          atMs: Date.now(),
                          from: EE.baf2IslandName,
                          answer: XE
                        };
                        return new Map(OE).set(mE, uE ? {
                          ...pE,
                          untilGone: uE
                        } : pE)
                      }))
                    },
                    leave: UE,
                    switchTo: () => {
                      qE.send(mm, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: mE
                      }), UE()
                    },
                    t: CE
                  }, mE)
                })), !QE && (0, Ip.jsx)(LI, {
                  cards: oE,
                  activeName: sE,
                  canStart: jE.change,
                  waitSeconds: zE.change,
                  leave: UE,
                  t: CE
                })]
              })]
            })]
          })]
        })
      })
    }
    var eI = XE(5044);
    const AI = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        QX: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      PI = Object.keys(AI),
      oI = new Set([...Object.keys(xm), ...[...Hm.Press.recipes, ...Hm["Wire Mill"].recipes].map((EE => EE.output))]),
      JI = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      TI = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      yI = / Bar$|Alloy$/,
      bI = /Porkchop|Beef|Mutton|Venison|Steak/,
      HI = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const hI = (0, uE.memo)((function(EE) {
      let {
        item: mE,
        name: XE,
        amount: uE,
        selected: OE,
        small: pE,
        onPick: lE
      } = EE;
      return (0, Ip.jsxs)("button", {
        type: "button",
        className: CO()("Baf2TermTile", {
          On: OE,
          Small: pE
        }),
        "aria-label": `${XE}: ${uE}`,
        "aria-pressed": OE,
        onClick: () => {
          lE(mE)
        },
        children: [(0, Ip.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2TermCount",
          children: Up(uE, 1e4)
        }), !pE && (0, Ip.jsx)("span", {
          className: "Baf2TermName",
          children: XE
        })]
      })
    }));

    function jI(EE) {
      let {
        store: mE,
        close: XE,
        send: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), {
        isTouchScreen: lE
      } = (0, pO.m)(["isTouchScreen"]);
      ! function(EE) {
        const [mE, XE] = (0, uE.useState)(EE.version);
        (0, uE.useEffect)((() => (XE(EE.version), EE.subscribe((() => {
          XE(EE.version)
        })))), [EE])
      }(mE);
      const [UE, DE] = (0, uE.useState)("all"), [qE, CE] = (0, uE.useState)(!1), [IE, cE] = (0, uE.useState)(""), [LE, ME] = (0, uE.useState)(""), [eE, AE] = (0, uE.useState)(null), [PE, oE] = (0, uE.useState)(!1), [JE, TE, yE] = function() {
        const EE = (0, uE.useRef)(null),
          [mE, XE] = (0, uE.useState)(!1),
          OE = () => {
            const mE = EE.current;
            XE(null !== mE && mE.scrollLeft + mE.clientWidth < mE.scrollWidth - 1)
          };
        return (0, uE.useEffect)(OE), (0, uE.useEffect)((() => {
          const mE = EE.current;
          if (!mE) return;
          const XE = new ResizeObserver(OE);
          return XE.observe(mE), () => {
            XE.disconnect()
          }
        }), []), [EE, mE, OE]
      }(), bE = (0, uE.useMemo)((() => new Map), [pE]), HE = EE => {
        let mE = bE.get(EE);
        return void 0 === mE && (mE = function(EE, mE) {
          const XE = /^(.+) \((.+)\)$/.exec(EE);
          return XE ? mE(XE[2], XE[1]) : EE
        }((0, vO.h)(pE, EE), ((EE, mE) => pE("buildAFactory2Game:terminalTileKind", {
          kind: EE,
          base: mE
        }))), bE.set(EE, mE)), mE
      }, hE = mE.isReadOnly(), jE = PE && !hE, zE = mE.recent(), QE = mE.items(), SE = LE.trim().toLowerCase(), iE = jE ? mE.heldItems(eE) : ("recent" === UE ? zE : QE).filter((EE => {
        const mE = HE(EE);
        return ("all" === UE || "recent" === UE || function(EE) {
          return tO(EE) ? "farm" : JI.test(EE) ? "nuclear" : yI.test(EE) ? "bars" : bI.test(EE) ? "farm" : TI.test(EE) ? "QX" : oI.has(EE) ? "parts" : HI.test(EE) ? "farm" : "other"
        }(EE) === UE) && ("" === SE || mE.toLowerCase().includes(SE)) && ("" === IE || mE.toUpperCase().startsWith(IE))
      })), sE = new Set(QE.map((EE => HE(EE).charAt(0).toUpperCase()))), RE = EE => jE ? mE.heldAmount(EE) : mE.amount(EE), BE = !jE && "recent" !== UE && zE.length > 0, fE = function(EE, mE) {
        return null !== EE && mE.includes(EE) ? EE : null
      }(eE, BE ? [...iE, ...zE] : iE), KE = null === fE ? 0 : mE.amount(fE), gE = null === fE ? 0 : RE(fE), WE = (0, uE.useCallback)((EE => {
        AE((mE => mE === EE ? null : EE))
      }), []), xE = EE => gE > 0 || jE && null === fE && "fill" === EE && iE.length > 0, NE = jE ? [
        ["one", pE("buildAFactory2Game:terminalStoreOne")],
        ["stack", pE("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", pE(null === fE ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", pE("buildAFactory2Game:terminalTakeOne")],
        ["stack", pE("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", pE("buildAFactory2Game:terminalFill")]
      ], FE = jE ? pE("buildAFactory2Game:terminalStoreEmpty") : "" !== IE ? pE("buildAFactory2Game:terminalEmptyLetter", {
        letter: IE
      }) : "" !== SE ? pE("buildAFactory2Game:terminalEmptySearch", {
        query: LE
      }) : pE("buildAFactory2Game:terminalEmpty");
      return (0, Ip.jsx)(Ul.b, {
        close: XE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              children: [(0, Ip.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: pE(mE.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Ip.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Ip.jsx)("span", {
                  className: CO()({
                    Off: jE
                  }),
                  children: pE("buildAFactory2Game:terminalSubtitle", {
                    count: String(mE.siloCount())
                  })
                }), !hE && (0, Ip.jsx)("span", {
                  className: CO()({
                    Off: !jE
                  }),
                  children: pE("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !hE && (0, Ip.jsx)(eI.c, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: pE("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: pE("buildAFactory2Game:terminalModeStore")
              }],
              value: jE ? "store" : "take",
              onChange: EE => {
                oE("store" === EE), AE(null)
              },
              ariaLabel: pE("buildAFactory2Game:terminalModes")
            }), (0, Ip.jsx)(Dl.l, {
              onClick: XE
            })]
          }), (0, Ip.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Ip.jsxs)("div", {
              className: CO()("Baf2TermTools", {
                Hidden: jE
              }),
              children: [(0, Ip.jsx)("div", {
                ref: JE,
                className: CO()("Baf2TermChips", {
                  MoreRight: TE
                }),
                onScroll: yE,
                children: qE ? (0, Ip.jsxs)(Ip.Fragment, {
                  children: [(0, Ip.jsx)("button", {
                    type: "button",
                    "aria-label": pE("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      CE(!1), cE("")
                    },
                    children: "\u2190"
                  }), [...sE].sort().map((EE => (0, Ip.jsx)("button", {
                    type: "button",
                    className: CO()({
                      On: IE === EE
                    }),
                    onClick: () => {
                      cE(IE === EE ? "" : EE)
                    },
                    children: EE
                  }, EE)))]
                }) : (0, Ip.jsxs)(Ip.Fragment, {
                  children: [(0, Ip.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      CE(!0)
                    },
                    children: pE("buildAFactory2Game:terminalLetters")
                  }), PI.map((EE => (0, Ip.jsx)("button", {
                    type: "button",
                    className: CO()({
                      On: UE === EE
                    }),
                    onClick: () => {
                      DE(EE)
                    },
                    children: pE(AI[EE])
                  }, EE)))]
                })
              }), !lE && (0, Ip.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: LE,
                placeholder: pE("buildAFactory2Game:terminalSearch"),
                "aria-label": pE("buildAFactory2Game:terminalSearch"),
                onChange: EE => {
                  ME(EE.target.value)
                },
                onKeyDown: EE => {
                  EE.stopPropagation()
                }
              }), (0, Ip.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": pE("buildAFactory2Game:terminalResort"),
                title: pE("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  mE.resort()
                },
                children: "\u21c5"
              })]
            }), BE && (0, Ip.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Ip.jsx)("span", {
                children: pE(AI.recent)
              }), zE.map((EE => (0, Ip.jsx)(hI, {
                item: EE,
                name: HE(EE),
                amount: mE.amount(EE),
                selected: fE === EE,
                small: !0,
                onPick: WE
              }, EE)))]
            }), (0, Ip.jsx)("div", {
              className: "Baf2TermTiles",
              children: iE.length > 0 ? iE.map((EE => (0, Ip.jsx)(hI, {
                item: EE,
                name: HE(EE),
                amount: RE(EE),
                selected: fE === EE,
                onPick: WE
              }, EE))) : (0, Ip.jsx)("p", {
                className: "Baf2TermEmpty",
                children: FE
              })
            }), (0, Ip.jsxs)("div", {
              className: CO()("Baf2TermActions", {
                Hidden: jE && 0 === iE.length
              }),
              children: [(0, Ip.jsx)("span", {
                className: "Baf2TermPicked",
                children: hE ? (0, Ip.jsxs)(Ip.Fragment, {
                  children: [null !== fE && KE > 0 ? HE(fE) : pE("buildAFactory2Game:terminalVisiting"), (0, Ip.jsx)("small", {
                    children: pE("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== fE ? (0, Ip.jsxs)(Ip.Fragment, {
                  children: [HE(fE), (0, Ip.jsx)("small", {
                    children: pE("buildAFactory2Game:terminalStored", {
                      amount: KE.toLocaleString()
                    })
                  })]
                }) : pE(jE ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !hE && NE.map((EE => {
                let [XE, uE] = EE;
                const pE = "fill" === XE ? Dl.o : Dl.f;
                return (0, Ip.jsx)(pE, {
                  className: "Baf2TermTake",
                  disabled: !xE(XE),
                  onClick: () => {
                    (EE => {
                      xE(EE) && OE(null === fE ? mE.putAll() : jE ? mE.put(EE, fE) : mE.take(EE, fE))
                    })(XE)
                  },
                  children: uE
                }, XE)
              }))]
            })]
          })]
        })
      })
    }

    function zI(EE) {
      let {
        kind: mE,
        icon: XE,
        label: uE,
        number: OE,
        preview: pE,
        note: lE,
        tone: UE = null,
        share: DE,
        onExplain: qE
      } = EE;
      return (0, Ip.jsxs)("button", {
        type: "button",
        className: CO()("NxLane", mE, {
          Warn: "warn" === UE,
          Danger: "danger" === UE
        }),
        onClick: qE,
        children: [(0, Ip.jsxs)("span", {
          className: "NxLaneHead",
          children: [XE, (0, Ip.jsx)("span", {
            className: "NxLaneLabel",
            children: uE
          })]
        }), (0, Ip.jsxs)("span", {
          className: "NxLaneNum",
          children: [OE, pE && (0, Ip.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", pE]
          })]
        }), (0, Ip.jsx)("span", {
          className: "NxLaneNote",
          children: lE
        }), void 0 !== DE && (0, Ip.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, DE)) + "%"
          }
        })]
      })
    }

    function QI(EE) {
      let {
        kind: mE,
        step: XE,
        short: uE,
        planned: OE
      } = EE;
      return (0, Ip.jsx)("i", {
        className: CO()("NxPipe", mE, `Step${XE}`, {
          Short: uE,
          Planned: OE
        }),
        "aria-hidden": "true"
      })
    }

    function SI(EE) {
      let {
        max: mE,
        bands: XE,
        ticks: uE,
        now: OE,
        settle: pE,
        settleTone: lE,
        onExplain: UE
      } = EE;
      const DE = EE => Math.max(0, Math.min(mE, EE)) / mE * 100 + "%";
      let qE = 0;
      return (0, Ip.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: UE,
        children: [(0, Ip.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [XE.map((EE => {
            const mE = {
              bottom: DE(qE),
              height: `calc(${DE(EE.upTo)} - ${DE(qE)})`
            };
            return qE = EE.upTo, (0, Ip.jsx)("i", {
              className: CO()("NxGaugeBand", EE.kind),
              style: mE
            }, EE.kind)
          })), null !== OE && (0, Ip.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: DE(OE)
            }
          }), void 0 !== pE && null !== pE && (0, Ip.jsx)("i", {
            className: CO()("NxGaugeSettle", {
              Bad: "bad" === lE
            }),
            style: {
              bottom: DE(pE)
            }
          })]
        }), (0, Ip.jsx)("span", {
          className: "NxGaugeTicks",
          children: uE.map((EE => (0, Ip.jsx)("small", {
            style: {
              bottom: DE(EE)
            },
            children: EE
          }, EE)))
        })]
      })
    }

    function iI(EE) {
      const [mE, XE] = (0, uE.useState)(null), [OE, pE] = (0, uE.useState)((() => {
        try {
          return null === window.localStorage.getItem(EE)
        } catch {
          return !1
        }
      })), lE = (0, uE.useRef)(null);
      (0, uE.useEffect)((() => () => {
        null !== lE.current && clearTimeout(lE.current)
      }), []);
      const UE = (0, uE.useCallback)((mE => {
          XE(mE), pE(!1);
          try {
            window.localStorage.setItem(EE, "1")
          } catch {}
          null !== lE.current && clearTimeout(lE.current), lE.current = setTimeout((() => {
            lE.current = null, XE(null)
          }), 5e3)
        }), [EE]),
        DE = (0, uE.useCallback)(((mE, XE) => {
          const uE = `${EE}:${mE}`;
          try {
            if (null !== window.localStorage.getItem(uE)) return;
            window.localStorage.setItem(uE, "1")
          } catch {
            return
          }
          UE(XE)
        }), [UE, EE]);
      return {
        explained: mE,
        hinting: OE,
        explain: UE,
        explainOnce: DE
      }
    }

    function sI(EE) {
      let {
        text: mE,
        tone: XE,
        explained: uE
      } = EE;
      return (0, Ip.jsxs)("p", {
        className: CO()("NxStatus", null === uE ? XE : "Explain"),
        "aria-live": "polite",
        children: [null !== uE && (0, Ip.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== uE && void 0 !== uE ? uE : mE]
      })
    }
    const RI = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function BI(EE, mE) {
      const XE = Number(EE[mE]);
      return 1 === XE || 2 === XE || 3 === XE ? XE : 0
    }

    function fI(EE) {
      return !!uD("reactor", EE.baf2RxNeed) || void 0 !== EE.baf2RxLayout && EE.baf2RxNeed.some((EE => {
        let [mE, XE] = EE;
        return XE > 0 && RI.includes(mE)
      }))
    }
    const KI = "buildAFactory2Game:";

    function gI(EE) {
      let {
        status: mE,
        store: XE,
        busy: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)();
      return function(EE) {
        return 0 !== (EE.baf2RxFlags & gE) && (!EE.baf2RxFormed || void 0 !== EE.baf2RxLayout)
      }(mE) ? (0, Ip.jsx)(Dl.o, {
        disabled: !fI(mE) || uE,
        onClick: () => {
          XE.tap("fill", (() => {
            XE.send("fill")
          }))
        },
        children: OE(void 0 !== mE.baf2RxLayout ? `${KI}rxFillLayout` : `${KI}rxFill`)
      }) : null
    }

    function WI(EE) {
      let {
        status: mE,
        store: XE,
        readOnly: OE,
        bare: pE = !1
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), UE = mE.baf2RxLayout, [DE, qE, CE] = mE.baf2RxDims, IE = (0, uE.useMemo)((() => {
        if (void 0 === UE) return 0;
        const EE = Uint8Array.from(UE, ((EE, mE) => BI(UE, mE)));
        return fU([DE - 2, qE - 2, CE - 2], EE).max
      }), [UE, DE, qE, CE]);
      return void 0 === UE ? null : (0, Ip.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!pE && (0, Ip.jsx)("span", {
          className: "Baf2RxHint",
          children: lE(`${KI}rxLayoutLine`, {
            amount: CD(IE)
          })
        }), !OE && (0, Ip.jsx)(Dl.f, {
          onClick: () => {
            XE.send("layout", 0)
          },
          children: lE(`${KI}rxLayoutHide`)
        })]
      })
    }
    const xI = "buildAFactory2Game:",
      NI = {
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

    function FI(EE) {
      let {
        id: mE,
        title: XE,
        body: uE,
        bodyParams: OE,
        yes: pE,
        cancel: lE,
        confirm: UE
      } = EE;
      const {
        t: DE
      } = (0, MO.F)();
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": mE,
        children: [(0, Ip.jsx)("h3", {
          id: mE,
          children: DE(XE)
        }), (0, Ip.jsx)("p", {
          children: DE(uE, OE)
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Ip.jsx)(Dl.j, {
            onClick: lE,
            children: DE(`${xI}rxCancel`)
          }), (0, Ip.jsx)(Dl.P, {
            onClick: UE,
            children: DE(pE)
          })]
        })]
      })
    }

    function wI(EE) {
      const [mE, XE] = (0, uE.useState)((() => EE.get()));
      return (0, uE.useEffect)((() => (XE(EE.get()), EE.subscribe((() => {
        XE(EE.get())
      })))), [EE]), mE
    }

    function GI(EE) {
      let {
        kind: mE,
        cap: XE,
        busy: OE = !1,
        whyNot: pE = null,
        apart: lE
      } = EE;
      const {
        t: UE
      } = (0, MO.F)(), [DE, qE] = (0, uE.useState)(!1), CE = null !== pE, IE = (0, uE.useRef)(null);
      if ((0, uE.useEffect)((() => {
          CE && qE(!1)
        }), [CE]), (0, uE.useLayoutEffect)((() => {
          var EE;
          const mE = null === (EE = IE.current) || void 0 === EE ? void 0 : EE.firstElementChild;
          CE ? null === mE || void 0 === mE || mE.setAttribute("aria-disabled", "true") : OE || null === mE || void 0 === mE || mE.removeAttribute("aria-disabled")
        })), !DE || CE) return (0, Ip.jsx)("span", {
        ref: IE,
        className: "Baf2RxApartWrap",
        children: (0, Ip.jsx)(Dl.j, {
          disabled: OE,
          className: CO()({
            Baf2RxNotYet: CE
          }),
          onClick: () => {
            pE ? pE() : qE(!0)
          },
          children: UE(`${xI}rxApart`)
        })
      });
      const cE = "battery" === mE,
        LE = void 0 === XE ? `${xI}batApartConfirmBodyPlan` : `${xI}batApartConfirmBody`;
      return (0, Ip.jsx)(FI, {
        id: `baf2ApartTitle_${mE}`,
        title: cE ? `${xI}batApartConfirmTitle` : `${xI}rxApartConfirmTitle`,
        body: cE ? LE : `${xI}rxApartConfirmBody`,
        bodyParams: void 0 === XE ? void 0 : {
          cap: XE
        },
        yes: `${xI}rxApart`,
        cancel: () => {
          qE(!1)
        },
        confirm: () => {
          qE(!1), lE()
        }
      })
    }

    function vI(EE) {
      let {
        mood: mE,
        big: XE
      } = EE;
      const uE = NI[mE],
        OE = [];
      return uE.rows.forEach(((EE, mE) => {
        for (let XE = 0; XE < EE.length; XE++) "." !== EE[XE] && OE.push((0, Ip.jsx)("rect", {
          x: XE + 1,
          y: mE + 1,
          width: 1,
          height: 1,
          fill: "w" === EE[XE] ? "#8fd3ff" : uE.colour
        }, `${XE},${mE}`))
      })), (0, Ip.jsxs)("svg", {
        className: CO()("Baf2RxFace", {
          Big: XE,
          Alarm: "alarm" === mE
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Ip.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Ip.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), OE]
      })
    }

    function nI(EE) {
      return lp(EE, "+").replace("+", "")
    }

    function VI(EE) {
      let {
        kind: mE,
        dims: XE,
        cap: uE,
        disabled: OE,
        compact: pE,
        resize: lE
      } = EE;
      const {
        t: UE
      } = (0, MO.F)(), {
        min: DE,
        max: qE
      } = iX(mE), CE = Math.min(uE, qE), IE = [`${xI}rxWide`, `${xI}rxTall`, `${xI}rxDeep`], cE = {
        w: String(XE[0]),
        h: String(XE[1]),
        d: String(XE[2]),
        blocks: String(qD(mE, XE))
      };
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Ip.jsx)("div", {
          className: "Baf2RxSteppers",
          children: XE.map(((EE, mE) => {
            const pE = uE => {
                const OE = [XE[0], XE[1], XE[2]];
                OE[mE] = EE + uE, lE(OE)
              },
              cE = EE >= CE;
            return (0, Ip.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Ip.jsx)("button", {
                type: "button",
                "aria-label": UE(`${xI}rxSmaller`),
                disabled: OE || EE <= DE,
                onClick: () => {
                  pE(-1)
                },
                children: "\u2212"
              }), (0, Ip.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [EE, (0, Ip.jsx)("small", {
                  children: UE(IE[mE])
                })]
              }), (0, Ip.jsx)("button", {
                type: "button",
                "aria-label": UE(`${xI}rxBigger`),
                disabled: OE || cE,
                onClick: () => {
                  pE(1)
                },
                children: cE && uE < qE ? "\ud83d\udd12" : "+"
              })]
            }, IE[mE])
          }))
        }), !pE && (0, Ip.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === mE ? UE(`${xI}rxSizeLine`, {
            ...cE,
            water: String(DD(XE))
          }) : UE(`${xI}batSizeLine`, cE)
        })]
      })
    }

    function YI(EE) {
      let {
        on: mE,
        label: XE,
        disabled: uE,
        locked: OE,
        pending: pE,
        toggle: lE
      } = EE;
      return (0, Ip.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": mE,
        disabled: uE,
        "aria-disabled": OE || void 0,
        className: CO()("Baf2RxSwitch", {
          On: mE,
          Locked: OE,
          Pending: pE
        }),
        onClick: lE,
        children: [(0, Ip.jsx)("span", {
          className: "Baf2RxKnob"
        }), XE]
      })
    }
    const kI = "buildAFactory2Game:",
      rI = .95;

    function ZI(EE, mE) {
      return 0 !== (EE.baf2RxFlags & mE)
    }

    function dI(EE) {
      return "cryo" === EE ? pm.k : pm.m
    }

    function aI(EE) {
      var mE, XE, uE, OE, pE, lE, UE, DE, qE;
      return EE.baf2RxCryo ? {
        Oc: "cryo",
        usePerS: null !== (OE = EE.baf2RxCryoUse) && void 0 !== OE ? OE : 0,
        needPerS: null !== (pE = EE.baf2RxCryoNeed) && void 0 !== pE ? pE : 0,
        inPerS: null !== (lE = EE.baf2RxCryoIn) && void 0 !== lE ? lE : 0,
        stored: null !== (UE = EE.baf2RxCryoStored) && void 0 !== UE ? UE : 0,
        makersShort: null !== (DE = EE.baf2RxMixersShort) && void 0 !== DE ? DE : 0,
        waterBeside: null !== (qE = EE.baf2RxWaterUse) && void 0 !== qE ? qE : 0,
        pct: EE.baf2RxWater
      } : {
        Oc: "water",
        usePerS: null !== (mE = EE.baf2RxWaterUse) && void 0 !== mE ? mE : 0,
        needPerS: null !== (XE = EE.baf2RxWaterNeed) && void 0 !== XE ? XE : 0,
        inPerS: EE.baf2RxWaterIn,
        stored: EE.baf2RxWaterStored,
        makersShort: null !== (uE = EE.baf2RxCondensersShort) && void 0 !== uE ? uE : 0,
        waterBeside: 0,
        pct: EE.baf2RxWater
      }
    }

    function tI(EE) {
      const mE = "running" === EE.baf2RxState || "idle" === EE.baf2RxState;
      return EE.baf2RxFormed && EE.baf2RxTarget !== EE.baf2RxThrottle && mE ? Ec(EE, EE.baf2RxTarget) : null
    }

    function Ec(EE, mE) {
      const [XE, uE, OE, , , , pE, , lE] = EE.baf2RxStats, UE = ZI(EE, fE), DE = aI(EE), qE = DE.pct / 100, {
        gen: CE,
        out: IE,
        load: cE
      } = function(EE, mE, XE, uE) {
        const OE = XE ? zU : 1,
          pE = Math.min(EE.fuelHeat * OE * Math.max(0, Math.min(1, mE)), EE.size * OE);
        return {
          gen: pE,
          out: pE,
          load: VU(pE, EE.cooling, uE)
        }
      }({
        fuelHeat: XE,
        cooling: uE,
        size: OE
      }, mE / 100, UE, qE), LE = kU(pE || BU(...EE.baf2RxDims)), ME = EE.baf2RxHeat, eE = Math.abs(cE - ME), AE = function(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pm.m;
        const pE = XE ? zU : 1,
          lE = Math.min(EE.fuelHeat * pE * mE / 100, EE.size * pE),
          UE = lE,
          DE = EE.fuelHeat * pE,
          qE = EE.cooling * nU(uE.pct / 100),
          CE = DE > 0 && qE < EE.size * pE ? Math.floor(100 * qE / DE) : 100,
          IE = lE * OE - uE.inPerS;
        return {
          out: UE,
          hotAbove: CE >= 100 ? null : Math.max(0, CE),
          waterSecs: uE.pct >= 100 && IE > 1e-6 ? Math.max(0, uE.stored) / IE : null
        }
      }({
        fuelHeat: XE,
        cooling: uE,
        size: OE
      }, mE, UE, {
        pct: DE.pct,
        inPerS: DE.inPerS,
        stored: DE.stored
      }, dI(DE.Oc));
      return {
        pct: mE,
        out: IE,
        coolPerS: CE * dI(DE.Oc),
        pelletsPerMin: lE > 0 ? IE / lE * 60 : 0,
        settle: cE,
        settleS: eE > 2 ? LE * Math.log(eE / 2) : 0,
        overheatS: cE > 100 && ME < 100 ? LE * Math.log((cE - ME) / (cE - 100)) : null,
        hotAbove: AE.hotAbove,
        coolantSecs: AE.waterSecs
      }
    }

    function mc(EE) {
      return EE.baf2RxThrottle <= 0 && "running" !== EE.baf2RxState ? 0 : Ec(EE, EE.baf2RxTarget).pelletsPerMin / 60
    }

    function Xc(EE, mE) {
      if (EE <= 0 || mE <= 0) return 0;
      const XE = EE / mE;
      return XE < .25 ? 1 : XE < .5 ? 2 : XE < .8 ? 3 : 4
    }

    function uc(EE, mE) {
      const XE = {};
      for (const [uE, OE] of Object.entries(mE.params)) XE[uE] = "time" === uE ? qp(EE, OE) : "amount" === uE ? CD(OE) : String(Math.round(OE));
      return EE(mE.key, XE)
    }

    function Oc(EE, mE) {
      return {
        key: `${kI}${EE}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: mE
      }
    }

    function pc(EE) {
      var mE;
      const XE = ZI(EE, fE),
        uE = "running" === EE.baf2RxState,
        OE = aU(EE),
        pE = EE.baf2RxHeat;
      var lE;
      if (uE && pE > hU) return {
        key: null !== (lE = OE.fix) && void 0 !== lE ? lE : `${kI}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const UE = uE ? Ec(EE, EE.baf2RxTarget).coolantSecs : null,
        DE = "cryo" === aI(EE).Oc;
      if (null !== UE && UE >= 1 && UE <= 30) return Oc(DE ? "rxWarnCryo" : "rxWarnWater", "bad");
      const qE = sU(BU(...EE.baf2RxDims)).waste,
        CE = uE ? OD(EE, qE, mc(EE)).fullInS : null;
      if (null !== CE && CE <= 120 && EE.baf2RxWaste >= .5 * qE) return Oc("rxWarnWaste", "warn");
      if (null !== UE && UE >= 1) return Oc(DE ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: UE
      });
      const IE = "noWater" === EE.baf2RxState && pE > hU;
      if (EE.baf2RxDamage >= 1 && !IE) return Oc("rxDamagedHeals", "warn", {
        pct: EE.baf2RxDamage
      });
      if (EE.baf2RxCryoCut) return Oc("rxFix_cryoCut", "warn");
      const cE = aI(EE);
      if ("noWater" === EE.baf2RxState && "cryo" === cE.Oc) return Oc("noWater" === EE.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const LE = OE.fix === `${kI}rxFix_scramCool` || "idle" === EE.baf2RxState && EE.baf2RxTarget <= 0;
      if (LE && EE.baf2RxFuel <= 0) return Oc("rxFix_noFuel", "warn");
      if (LE && EE.baf2RxWaterIn <= 0 && (null !== (mE = EE.baf2RxCryoIn) && void 0 !== mE ? mE : 0) <= 0) return Oc("rxFix_noWater", "warn");
      const ME = OE.fix === `${kI}rxFix_scramCool` ? ED(EE) : null;
      if (null !== ME) return {
        key: ME.key,
        params: {
          amount: ME.amount
        },
        tone: "info"
      };
      if ("running" !== EE.baf2RxState && "idle" !== EE.baf2RxState && null !== OE.fix) return {
        key: OE.fix,
        params: {},
        tone: "scram" === EE.baf2RxState ? "info" : IE ? "bad" : "warn"
      };
      var eE;
      if ("idle" === EE.baf2RxState && EE.baf2RxTarget <= 0) return {
        key: null !== (eE = OE.fix) && void 0 !== eE ? eE : `${kI}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const AE = EE.baf2RxCryoStarved;
      if ("cryo" === cE.Oc && AE && cE.needPerS > 0 && cE.usePerS < rI * cE.needPerS) return Oc("noWater" === AE ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const PE = "cryo" === cE.Oc,
        oE = cE.needPerS > 0 && cE.usePerS < rI * cE.needPerS;
      if (PE ? oE || cE.makersShort > 0 && cE.pct < 100 : cE.pct < 100) {
        const mE = PE && oE ? Math.floor(100 * cE.usePerS / cE.needPerS) : Math.min(100, cE.pct);
        if (cE.makersShort > 0) {
          return Oc(`${PE?"rxCryoShortLine":"rxWaterShortLine"}${1===cE.makersShort?"One":""}${!PE&&EE.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: mE,
            count: cE.makersShort
          })
        }
        return Oc(PE ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: mE
        })
      }
      const JE = function(EE) {
        const [mE, XE, uE] = EE.baf2RxStats, OE = aI(EE), pE = YU({
          fuelHeat: mE,
          cooling: XE,
          size: uE
        }, "cryo" === OE.Oc ? pm.g : 1, !0);
        return Math.max(0, pE * dI(OE.Oc) - OE.inPerS)
      }(EE);
      if (XE && JE > 0) return Oc("cryo" === cE.Oc ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(JE)
      });
      if (pE >= GU) return Oc("rxHotLine", "warn");
      const TE = Ec(EE, EE.baf2RxTarget);
      var yE;
      if (null !== TE.overheatS) return Oc("rxWillOverheat", "bad", {
        pct: EE.baf2RxTarget,
        time: TE.overheatS,
        safe: null !== (yE = TE.hotAbove) && void 0 !== yE ? yE : 100
      });
      if (Math.abs(TE.settle - pE) >= 3) return Oc("rxSettling", "info", {
        pct: EE.baf2RxTarget,
        heat: Math.round(TE.settle),
        time: TE.settleS
      });
      const bE = ED(EE);
      if (null !== bE) return {
        key: bE.key,
        params: {
          amount: bE.amount
        },
        tone: "info"
      };
      const HE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== mE && ("running" !== mE || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === EE.rods ? `${rU}rxLimitNoRods` : `${rU}rxLimit_${wU(EE)}`
      }({
        rods: EE.baf2RxStats[3],
        ...tU(EE)
      }, EE.baf2RxState, EE.baf2RxOut >= rI * EE.baf2RxMaxNow, !1);
      if (HE === `${kI}rxLimit_size`) {
        const [mE, , XE, uE] = EE.baf2RxStats, OE = uE > 0 && mE > 0 ? Math.ceil(XE / (mE / uE) - 1e-9) : uE, pE = EE.baf2RxDims.every((EE => EE >= iX("reactor").max));
        if (OE < uE) return Oc(pE ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: OE,
          have: uE
        });
        if (pE) return Oc("rxLimit_sizeMax", "info")
      }
      return null !== HE ? {
        key: HE,
        params: {},
        tone: "info"
      } : Oc("rxSteady", "ok", {
        pct: EE.baf2RxTarget
      })
    }

    function lc(EE) {
      var mE;
      if (EE.melted) return Oc("rxMeltedBody", "bad");
      if (-1 === EE.bad) return Oc("rxFix_noRoom", "warn");
      if (EE.bad > 0) return Oc(1 === EE.bad ? "rxBadOne" : "rxBad", "warn", {
        count: EE.bad
      });
      if (EE.left > 0) {
        const mE = 1 === EE.left ? "One" : "";
        return Oc(EE.canFill ? `rxPlanLeft${mE}` : `rxPlanLeftNoFill${mE}`, "info", {
          count: EE.left
        })
      }
      if (0 === EE.rods) return Oc("rxLimitNoRods", "warn");
      const XE = null !== (mE = EE.idle) && void 0 !== mE ? mE : 0;
      return XE > 0 ? Oc(1 === XE ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: XE
      }) : Oc("rxPlanReady", "ok")
    }

    function Uc(EE) {
      return Math.floor(Math.max(0, EE[1] - 1) / 2)
    }

    function Dc(EE) {
      if (EE >= gU && EE < WU) {
        const mE = EE - gU;
        return {
          key: 0 === mE ? `${kI}rxWhy_rodAlone` : 1 === mE ? `${kI}rxWhy_rodOne` : `${kI}rxWhy_rod`,
          params: {
            count: String(mE),
            heat: String(AU * (1 + PU * mE))
          }
        }
      }
      return EE === WU ? {
        key: `${kI}rxWhy_channel`,
        params: {
          amount: String(JU)
        }
      } : EE === xU ? {
        key: `${kI}rxWhy_deadChannel`,
        params: {}
      } : EE === NU ? {
        key: `${kI}rxWhy_graphite`,
        params: {}
      } : {
        key: `${kI}rxWhy_core`,
        params: {}
      }
    }
    const qc = "buildAFactory2Game:";

    function Cc(EE, mE) {
      return 0 !== (EE.baf2RxFlags & mE)
    }

    function Ic(EE) {
      let {
        status: mE,
        pending: XE,
        store: uE,
        explain: OE
      } = EE;
      const {
        t: pE
      } = (0, MO.F)(), lE = Cc(mE, BE), UE = mE.baf2RxTarget, DE = mE.baf2RxThrottle, qE = function(EE) {
        return {
          press: () => {
            EE.throttlePress()
          },
          drag: mE => {
            EE.throttleDrag(mE)
          },
          release: () => {
            EE.throttleRelease()
          }
        }
      }(uE), CE = null === (IE = Ec(mE, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, IE - 10),
        red: IE
      };
      var IE;
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2RxThrottle", {
          Off: lE
        }),
        onClick: () => {
          lE && OE(`${qc}rxWhy_startFirst`)
        },
        children: [(0, Ip.jsx)("span", {
          className: "HideNarrow",
          children: pE(`${qc}rxThrottle`)
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Ip.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: UE,
            disabled: lE,
            style: lE ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": pE(`${qc}rxThrottle`),
            onPointerDown: () => {
              qE.press();
              const EE = () => {
                window.removeEventListener("pointerup", EE), window.removeEventListener("pointercancel", EE), qE.release()
              };
              window.addEventListener("pointerup", EE), window.addEventListener("pointercancel", EE)
            },
            onKeyUp: qE.release,
            onChange: EE => {
              qE.drag(Number(EE.target.value))
            }
          }), (0, Ip.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${CE.amber}%, #ffb020 ${CE.amber}% ${CE.red}%, #ff3b30 ${CE.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Ip.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${DE}% + ${8*(1-DE/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Ip.jsxs)("b", {
          children: [`${UE}%`, (0, Ip.jsx)("i", {
            className: CO()("Baf2RxPendingDot", {
              On: XE
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function cc(EE) {
      let {
        status: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), uE = Ec(mE, mE.baf2RxTarget), OE = aI(mE).Oc, pE = XE("cryo" === OE ? `${qc}rxRateCryo` : `${qc}rxRateWater`, {
        rate: nI(uE.coolPerS)
      }), lE = XE(`${qc}rxChain`, {
        pct: String(mE.baf2RxTarget),
        out: CD(uE.out),
        heat: String(Math.round(uE.settle)),
        coolant: pE
      }), UE = null !== uE.coolantSecs ? uE.coolantSecs >= 1 ? XE("cryo" === OE ? `${qc}rxThrottleCryoOut` : `${qc}rxThrottleWaterOut`, {
        time: qp(XE, uE.coolantSecs)
      }) : XE("cryo" === OE ? `${qc}rxThrottleCryoDry` : `${qc}rxThrottleWaterDry`) : null;
      return (0, Ip.jsxs)("p", {
        className: "Baf2RxChain",
        children: [lE, null !== UE ? (0, Ip.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", UE]
        }) : (0, Ip.jsxs)("span", {
          children: [" \xb7 ", XE(`${qc}rxChainPellets`, {
            amount: ID(uE.pelletsPerMin)
          })]
        })]
      })
    }

    function Lc(EE) {
      let {
        view: mE,
        store: XE,
        explain: OE,
        explainOnce: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), {
        status: UE
      } = mE, [DE, qE] = (0, uE.useState)(!1), CE = Cc(UE, BE), cE = Cc(UE, fE), LE = !Cc(UE, WE), ME = UE.baf2RxHeat > 100;
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Ip.jsx)(Ic, {
            status: UE,
            pending: mE.throttlePending,
            store: XE,
            explain: OE
          }), (0, Ip.jsx)(YI, {
            on: cE,
            label: cE ? lE(`${qc}rxOdLeft`, {
              time: qp(lE, UE.baf2RxOdLeft)
            }) : lE(`${qc}rxOverdrive`),
            locked: LE,
            pending: 0 !== (mE.pendingFlags & fE),
            toggle: () => {
              LE ? OE(`${qc}rxOverdriveTier`, {
                amount: String(IE(13))
              }) : cE ? XE.setFlag(fE, !1) : mE.odConfirmed ? XE.setFlag(fE, !0) : qE(!0)
            }
          }), CE || mE.startGuard ? (0, Ip.jsx)(Dl.r, {
            disabled: mE.busy.has("start") || mE.startGuard,
            onClick: () => {
              XE.tap("start", (() => {
                XE.setFlag(BE, !1)
              }))
            },
            children: lE(mE.startGuard ? `${qc}rxStarting` : `${qc}rxStart`)
          }) : (0, Ip.jsx)("span", {
            className: CO()("Baf2RxScram", {
              Pulse: ME
            }),
            children: (0, Ip.jsx)(Dl.P, {
              onClick: () => {
                XE.shutDown()
              },
              children: lE(`${qc}rxScram`)
            })
          })]
        }), (0, Ip.jsx)(cc, {
          status: UE
        }), DE && (0, Ip.jsx)(FI, {
          id: "baf2RxOdTitle",
          title: `${qc}rxOdConfirmTitle`,
          body: `${qc}rxOdConfirmBody`,
          yes: `${qc}rxOdConfirm`,
          cancel: () => {
            qE(!1)
          },
          confirm: () => {
            qE(!1), XE.tap("odConfirm", (() => {
              XE.confirmOverdrive(), XE.setFlag(fE, !0)
            })), pE(`${qc}rxWhy_overdrive`)
          }
        })]
      })
    }

    function Mc(EE) {
      let {
        view: mE,
        store: XE,
        keepSize: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), {
        status: pE
      } = mE;
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Ip.jsx)(VI, {
          kind: "reactor",
          dims: mE.dims,
          cap: pE.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: EE => {
            XE.resize(EE)
          }
        }), uE ? (0, Ip.jsx)(Dl.j, {
          onClick: uE,
          children: OE(`${qc}rxKeepSize`)
        }) : (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(YI, {
            on: mE.guide,
            label: OE(`${qc}rxGuide`),
            toggle: () => {
              XE.toggleGuide()
            }
          }), Cc(pE, NE) && (0, Ip.jsx)(YI, {
            on: mE.starter,
            label: OE(`${qc}rxStarter`),
            toggle: () => {
              XE.toggleStarter()
            }
          }), (0, Ip.jsx)(gI, {
            status: pE,
            store: XE,
            busy: mE.busy.has("fill")
          })]
        })]
      })
    }

    function ec(EE) {
      let {
        need: mE,
        kind: XE = "reactor",
        explain: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), pE = mE.length <= 3, lE = mE.reduce(((EE, mE) => {
        let [, XE] = mE;
        return EE + XE
      }), 0);
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2RxParts", {
          Compact: !pE
        }),
        onClick: () => {
          uE("battery" === XE ? `${qc}batWhy_store` : `${qc}rxShellHint`)
        },
        children: [lE > 0 && (0, Ip.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === lE ? OE(`${qc}rxBlocksOne`) : OE(`${qc}rxBlocks`, {
            blocks: String(lE)
          })
        }), 0 === mE.length ? (0, Ip.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: OE("battery" === XE ? `${qc}batPartsDone` : `${qc}rxShellDone`)
        }) : XD(mE).map((EE => {
          let [mE, XE, uE] = EE;
          const lE = function(EE) {
            const mE = UD[EE];
            if (void 0 === mE) return null;
            const [XE, uE, OE] = pD[mE].colour.map((EE => Math.round(255 * EE)));
            return `rgb(${XE}, ${uE}, ${OE})`
          }(mE);
          return (0, Ip.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, vO.h)(OE, mE),
            children: [(0, Ip.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === lE ? {
                visibility: "hidden"
              } : {
                background: lE
              },
              title: OE(`${qc}rxShopGhost`)
            }), (0, Ip.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Ip.jsx)(AO.e, {
                itemName: mE,
                amount: 0
              })
            }), (0, Ip.jsx)("span", {
              className: "Baf2RxChipName",
              children: pE ? `${XE} ${UE=(0,vO.h)(OE,mE),UE.replace(/^(Reactor|Battery) (?=\S)/,"")}` : XE
            }), uE >= XE ? (0, Ip.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Ip.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: pE ? OE(`${qc}rxShopShort`, {
                count: String(XE - uE)
              }) : "\u2212" + (XE - uE)
            })]
          }, mE);
          var UE
        }))]
      })
    }
    const Ac = "buildAFactory2Game:";

    function Pc(EE) {
      var mE, XE, OE, pE, lE, UE, DE;
      let {
        store: qE,
        close: CE
      } = EE;
      const {
        t: IE
      } = (0, MO.F)(), cE = Tl(), LE = wI(qE), {
        explained: ME,
        explain: eE
      } = iI("baf2RxExplained"), AE = (0, uE.useCallback)(((EE, mE) => {
        eE(IE(EE, mE))
      }), [eE, IE]), PE = null === LE || void 0 === LE ? void 0 : LE.status, oE = !0 === (null === PE || void 0 === PE ? void 0 : PE.baf2BatReadOnly), JE = EE => {
        PE && cE.send(sE, RE(PE.baf2BatAt, EE))
      }, [TE, yE, bE] = null !== (mE = null === LE || void 0 === LE ? void 0 : LE.dims) && void 0 !== mE ? mE : [0, 0, 0], HE = CD(null !== (XE = null === LE || void 0 === LE ? void 0 : LE.capacity) && void 0 !== XE ? XE : 0), hE = !0 === (null === PE || void 0 === PE ? void 0 : PE.baf2BatFormed), jE = null !== (OE = null === PE || void 0 === PE ? void 0 : PE.baf2BatStored) && void 0 !== OE ? OE : 0, zE = Math.max(1, null !== (pE = null === PE || void 0 === PE ? void 0 : PE.baf2BatIslandCap) && void 0 !== pE ? pE : 1), QE = Math.min(100, 100 * jE / zE), SE = null === PE || void 0 === PE ? void 0 : PE.baf2BatNetPerS, iE = function(EE, mE, XE) {
        return XE > 0 && mE >= XE ? "full" : void 0 !== EE && EE >= .05 ? "charging" : void 0 !== EE && EE <= -.05 && mE > 0 ? "draining" : "steady"
      }(SE, jE, null !== (lE = null === PE || void 0 === PE ? void 0 : PE.baf2BatIslandCap) && void 0 !== lE ? lE : 0), BE = null !== (UE = null === PE || void 0 === PE ? void 0 : PE.baf2BatMadePerS) && void 0 !== UE ? UE : 0, fE = null !== (DE = null === PE || void 0 === PE ? void 0 : PE.baf2BatUsedPerS) && void 0 !== DE ? DE : 0;
      let KE, gE = {},
        WE = "info";
      if (PE)
        if (hE) "charging" === iE ? (KE = `${Ac}batLine_charging`, gE = {
          time: qp(IE, (zE - jE) / Math.max(.05, null !== SE && void 0 !== SE ? SE : 0))
        }, WE = "ok") : "draining" === iE ? (KE = `${Ac}batLine_draining`, gE = {
          time: qp(IE, jE / Math.max(.05, -(null !== SE && void 0 !== SE ? SE : 0)))
        }, WE = "warn") : KE = "full" === iE ? `${Ac}batLine_full` : jE <= 0 && fE > 0 ? `${Ac}batLine_empty` : `${Ac}batLine_steady`;
        else {
          var xE;
          const EE = lc({
            left: PE.baf2BatNeed.reduce(((EE, mE) => {
              let [, XE] = mE;
              return EE + XE
            }), 0),
            bad: PE.baf2BatBad,
            rods: 1,
            canFill: !0 === PE.baf2BatCanFill,
            melted: !1
          });
          KE = EE.key, gE = {
            count: String(null !== (xE = EE.params.count) && void 0 !== xE ? xE : 0)
          }, WE = EE.tone
        }
      else KE = `${Ac}batLine_steady`;
      const NE = Math.max(BE, fE, 1);
      return (0, Ip.jsx)(Ul.b, {
        close: CE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ip.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Ip.jsx)(AO.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Ip.jsxs)("div", {
                children: [(0, Ip.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: IE(`${Ac}batTitle`)
                }), PE && (0, Ip.jsxs)("p", {
                  className: CO()("Baf2RxSubtitle", {
                    good: hE && "charging" === iE,
                    warn: hE && "draining" === iE
                  }),
                  children: [TE, "\xd7", yE, "\xd7", bE, " \xb7 ", IE(hE ? `${Ac}batState_${iE}` : `${Ac}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [PE && !oE && (0, Ip.jsx)(GI, {
                kind: "battery",
                cap: hE ? HE : void 0,
                busy: null === LE || void 0 === LE ? void 0 : LE.busy.has("apart"),
                apart: () => {
                  qE.tap("apart", (() => {
                    JE("apart")
                  }))
                }
              }), (0, Ip.jsx)(Dl.l, {
                onClick: CE
              })]
            })]
          }), LE && PE && (0, Ip.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Ip.jsxs)("div", {
              className: CO()("Baf2RxFlow Baf2BatFlow", {
                Plan: !hE
              }),
              children: [(0, Ip.jsx)(zI, {
                kind: "Power",
                label: IE(`${Ac}batMade`),
                number: hE ? `\u26a1 ${CD(BE)}/s` : "\u2014",
                note: IE(`${Ac}batMadeNote`),
                share: hE ? BE / NE : void 0,
                onExplain: () => {
                  AE(`${Ac}batWhy_made`)
                }
              }), (0, Ip.jsx)(QI, {
                kind: "Power",
                step: hE ? Xc(BE, NE) : 0,
                planned: !hE
              }), (0, Ip.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  AE(`${Ac}batWhy_store`)
                },
                children: [(0, Ip.jsx)(SI, {
                  max: 100,
                  bands: [{
                    upTo: hE ? QE : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Ip.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Ip.jsx)("b", {
                    className: "Baf2BatStored",
                    children: hE ? IE(`${Ac}batStoredOf`, {
                      amount: CD(jE),
                      cap: CD(PE.baf2BatIslandCap)
                    }) : IE(`${Ac}batWillHold`, {
                      cap: HE
                    })
                  }), (0, Ip.jsx)("span", {
                    children: IE(`${Ac}batAdds`, {
                      cap: HE
                    })
                  }), hE && (0, Ip.jsx)("small", {
                    children: IE(`${Ac}batBreakNote`, {
                      cap: HE
                    })
                  })]
                })]
              }), (0, Ip.jsx)(QI, {
                kind: "Power",
                step: hE ? Xc(fE, NE) : 0,
                planned: !hE
              }), (0, Ip.jsx)(zI, {
                kind: "Power",
                label: IE(`${Ac}batUsed`),
                number: hE ? `\u26a1 ${CD(fE)}/s` : "\u2014",
                note: IE(`${Ac}batUsedNote`),
                share: hE ? fE / NE : void 0,
                onExplain: () => {
                  AE(`${Ac}batWhy_used`)
                }
              })]
            }), (0, Ip.jsx)(sI, {
              text: IE(KE, gE),
              tone: WE,
              explained: ME
            }), oE ? (0, Ip.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: IE(`${Ac}rxNotYours`)
            }) : !hE && (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Ip.jsx)(VI, {
                  kind: "battery",
                  dims: LE.dims,
                  cap: PE.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: EE => {
                    qE.resize(EE)
                  }
                }), (0, Ip.jsx)(YI, {
                  on: LE.guide,
                  label: IE(`${Ac}rxGuide`),
                  toggle: () => {
                    qE.toggleGuide()
                  }
                }), PE.baf2BatCanFill && (0, Ip.jsx)(Dl.o, {
                  disabled: !uD("battery", PE.baf2BatNeed) || LE.busy.has("fill"),
                  onClick: () => {
                    qE.tap("fill", (() => {
                      JE("fill")
                    }))
                  },
                  children: IE(`${Ac}rxFill`)
                })]
              }), (0, Ip.jsx)(ec, {
                need: PE.baf2BatNeed,
                kind: "battery",
                explain: AE
              })]
            })]
          })]
        })
      })
    }
    const oc = "buildAFactory2Game:",
      Jc = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function Tc(EE, mE) {
      return EE === KU ? null : mE ? "#4a4440" : EE < WU ? Jc[EE - gU] : EE === WU ? "#3fd0f0" : EE === xU ? "#2c3e4c" : "#55585e"
    }

    function yc(EE) {
      let {
        inner: mE,
        looks: XE,
        layer: uE,
        setLayer: OE,
        glow: pE,
        melted: lE,
        explain: UE
      } = EE;
      const {
        t: DE
      } = (0, MO.F)(), [qE, CE, IE] = mE, cE = Math.max(0, Math.min(CE - 1, uE)), LE = [];
      for (let eE = 0; eE < IE; eE++)
        for (let EE = 0; EE < qE; EE++) {
          var ME;
          const mE = null !== (ME = XE[(cE * IE + eE) * qE + EE]) && void 0 !== ME ? ME : KU,
            uE = Tc(mE, lE),
            OE = mE >= gU && mE < WU;
          LE.push(null === uE ? (0, Ip.jsx)("circle", {
            cx: EE + .5,
            cy: eE + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${EE},${eE}`) : (0, Ip.jsx)("rect", {
            x: EE + .06,
            y: eE + .06,
            width: .88,
            height: .88,
            fill: uE,
            opacity: OE && !lE ? .5 + .5 * pE : 1,
            onClick: EE => {
              EE.stopPropagation();
              const XE = Dc(mE);
              UE(XE.key, XE.params)
            }
          }, `${EE},${eE}`))
        }
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Ip.jsx)("svg", {
          className: CO()("Baf2RxMapGrid", {
            Melted: lE
          }),
          viewBox: `0 0 ${Math.max(1,qE)} ${Math.max(1,IE)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": DE(`${oc}rxWhy_core`),
          onClick: () => {
            UE(`${oc}rxWhy_core`, {})
          },
          children: LE
        }), CE > 1 && (0, Ip.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Ip.jsx)("button", {
            type: "button",
            "aria-label": DE(`${oc}rxLayerDown`),
            disabled: cE <= 0,
            onClick: () => {
              OE(cE - 1)
            },
            children: "\u25bc"
          }), (0, Ip.jsxs)("span", {
            children: [(0, Ip.jsx)("span", {
              className: "HideNarrow",
              children: DE(`${oc}rxLayer`, {
                n: String(cE + 1),
                of: String(CE)
              })
            }), (0, Ip.jsx)("span", {
              className: "ShowNarrow",
              children: DE(`${oc}rxLayerShort`, {
                n: String(cE + 1),
                of: String(CE)
              })
            })]
          }), (0, Ip.jsx)("button", {
            type: "button",
            "aria-label": DE(`${oc}rxLayerUp`),
            disabled: cE >= CE - 1,
            onClick: () => {
              OE(cE + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const bc = "buildAFactory2Game:",
      Hc = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: jU,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: dU,
        kind: "red"
      }],
      hc = [50, jU, 100];

    function jc(EE) {
      let {
        stats: mE,
        t: XE,
        explain: uE
      } = EE;
      const OE = wU(mE),
        pE = Math.max(1, mE.fuelHeat, mE.cooling, mE.size),
        lE = [
          ["fuel", `${bc}rxBarRods`, mE.fuelHeat],
          ["cooling", `${bc}rxBarCooling`, mE.cooling],
          ["size", `${bc}rxBarSize`, mE.size]
        ];
      return (0, Ip.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          uE(`${bc}rxWhy_bars`)
        },
        children: [(0, Ip.jsx)("span", {
          className: "Baf2RxMostLine",
          children: XE(`${bc}rxMost`, {
            amount: CD(Math.min(mE.fuelHeat, mE.cooling, mE.size))
          })
        }), (0, Ip.jsx)("span", {
          className: "Baf2RxMostBars",
          children: lE.map((EE => {
            let [mE, uE, lE] = EE;
            return (0, Ip.jsxs)("span", {
              className: CO()("Baf2RxMostBar", mE, {
                Low: mE === OE
              }),
              children: [(0, Ip.jsx)("small", {
                children: XE(uE)
              }), (0, Ip.jsx)("i", {
                children: (0, Ip.jsx)("b", {
                  style: {
                    width: 100 * lE / pE + "%"
                  }
                })
              })]
            }, mE)
          }))
        })]
      })
    }

    function zc(EE) {
      var mE;
      let {
        view: XE,
        heat: OE,
        settle: pE,
        settleLine: lE,
        settleBad: UE,
        explain: DE
      } = EE;
      const {
        t: qE
      } = (0, MO.F)(), {
        status: CE
      } = XE, IE = CE.baf2RxAt.join(","), [cE, LE] = (0, uE.useState)((() => Uc(XE.inner)));
      (0, uE.useEffect)((() => {
        LE(Uc(XE.inner))
      }), [IE, XE.inner[1]]);
      const ME = null !== (mE = XE.plan) && void 0 !== mE ? mE : tU(CE),
        eE = XE.plan ? XE.plan.powerPerUnit : CE.baf2RxStats[8],
        AE = null === OE ? null : "alarm" === (PE = ZU(CE)) ? "red" : "hot" === PE ? "hot" : "warm" === PE ? "warm" : "cold";
      var PE;
      const oE = !CE.baf2RxFormed && function(EE, mE) {
          return 0 !== (EE.baf2RxFlags & mE)
        }(CE, KE),
        JE = CE.baf2RxDamage,
        TE = CE.baf2RxDamageTrend;
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2RxCore", null !== AE && void 0 !== AE ? AE : "plan"),
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Ip.jsx)(yc, {
            inner: XE.inner,
            looks: XE.looks,
            layer: cE,
            setLayer: LE,
            glow: CE.baf2RxFormed ? CE.baf2RxThrottle / 100 : 1,
            melted: oE,
            explain: DE
          }), (0, Ip.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              DE(`${bc}rxWhy_heat`)
            },
            children: [null !== OE ? (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)("b", {
                children: qE(`${bc}rxHeatPct`, {
                  pct: String(OE)
                })
              }), (0, Ip.jsx)("span", {
                className: CO()("Baf2RxBand", AE),
                children: qE(`${bc}rxBand_${AE}`)
              })]
            }) : (0, Ip.jsx)("b", {
              children: qE(`${bc}rxHeat`)
            }), null !== lE && (0, Ip.jsx)("span", {
              className: CO()("Baf2RxSettle", {
                Bad: UE
              }),
              children: lE
            }), JE >= 1 && (0, Ip.jsxs)("span", {
              className: CO()("Baf2RxDamage", TE),
              children: [qE(`${bc}rxDamageLine`, {
                pct: String(JE)
              }), " \xb7 ", qE(`${bc}rxDamage_${TE}`), (0, Ip.jsx)("i", {
                children: (0, Ip.jsx)("b", {
                  style: {
                    width: `${Math.min(100,JE)}%`
                  }
                })
              })]
            })]
          }), (0, Ip.jsx)(SI, {
            max: dU,
            bands: Hc,
            ticks: hc,
            now: OE,
            settle: pE,
            settleTone: UE ? "bad" : null,
            onExplain: () => {
              DE(`${bc}rxWhy_heat`)
            }
          })]
        }), (0, Ip.jsx)(jc, {
          stats: ME,
          t: qE,
          explain: DE
        }), eE > 0 && (0, Ip.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            DE(`${bc}rxWhy_perPellet`)
          },
          children: qE(`${bc}rxPerPellet`, {
            amount: CD(eE)
          })
        })]
      })
    }

    function Qc(EE, mE) {
      var XE;
      if (!EE.baf2RxStore) return {
        note: mE(`${bc}rxUpTo`, {
          amount: CD(EE.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [uE, OE] = EE.baf2RxStore, pE = OE > 0 ? uE / OE : 0, lE = String(Math.floor(100 * pE)), UE = null !== (XE = EE.baf2RxStoreNetPerS) && void 0 !== XE ? XE : 0, DE = function(EE) {
        var mE, XE;
        const [uE, OE] = null !== (mE = EE.baf2RxStore) && void 0 !== mE ? mE : [0, 0], pE = null !== (XE = EE.baf2RxStoreNetPerS) && void 0 !== XE ? XE : 0;
        return OE > 0 && uE >= OE - 1 ? "running" === EE.baf2RxState ? `${kI}rxStoreFull` : `${kI}rxStoreFullOnly` : pE > .05 ? `${kI}rxStoreLine` : pE < -.05 ? "running" === EE.baf2RxState ? `${kI}rxStoreUsesMore` : `${kI}rxStoreDraining` : `${kI}rxStorePct`
      }(EE);
      return {
        note: mE(DE, DE === `${bc}rxStoreLine` ? {
          pct: lE,
          time: qp(mE, (OE - uE) / UE)
        } : {
          pct: lE
        }),
        share: pE
      }
    }

    function Sc(EE) {
      let {
        view: mE,
        explain: XE,
        preview: uE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), {
        status: pE
      } = mE, lE = sU(BU(...mE.dims)), UE = mc(pE), DE = Math.min(Math.round(pE.baf2RxFuel), lE.fuel), qE = "running" === pE.baf2RxState, CE = qE ? Xc(pE.baf2RxOut, pE.baf2RxMaxNow) : 0, IE = function(EE, mE, XE) {
        const uE = aI(EE),
          OE = "cryo" === uE.Oc,
          pE = XE ? XE.coolantSecs : uE.pct >= 100 && EE.baf2RxOut >= 1 ? Ec(EE, EE.baf2RxThrottle).coolantSecs : null;
        let lE, UE = !1;
        if (uE.pct < 100) {
          const XE = 1 === uE.makersShort,
            pE = !OE && EE.baf2RxCryoOpen ? "OrCryo" : "";
          lE = uE.makersShort > 0 ? mE(OE ? `${bc}rxCryoAddMixer${XE?"":"s"}` : `${bc}rxWaterAddCondenser${XE?"":"s"}${pE}`, {
            count: String(uE.makersShort)
          }) : mE(`${bc}rxWaterNeeds`, {
            rate: nI(uE.needPerS)
          })
        } else if (null !== pE) lE = mE(`${bc}rxWaterRunsOut`, {
          time: qp(mE, pE)
        });
        else if (uE.waterBeside > 0) lE = mE(`${bc}rxCryoPlusWater`, {
          rate: nI(uE.waterBeside)
        });
        else {
          const EE = function(EE) {
            return EE.inPerS <= 0 ? "rxWaterNoSupply" : EE.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(uE);
          UE = "rxWaterNoSupply" === EE, lE = mE(`${bc}${EE}`, {
            amount: CD(uE.stored)
          })
        }
        return {
          kind: OE ? "Cryo" : "Water",
          label: mE(OE ? `${bc}rxCryo` : `${bc}rxWater`),
          number: `${nI(uE.usePerS)}/s`,
          preview: XE ? `${nI(XE.coolPerS)}/s` : null,
          note: lE,
          tone: "noWater" === EE.baf2RxState ? "danger" : UE ? "warn" : (DE = uE.pct, qE = pE, DE < 100 ? "danger" : null === qE ? null : qE < 300 ? "danger" : "warn"),
          share: uE.pct / 100,
          why: OE ? `${bc}rxWhy_cryo` : `${bc}rxWhy_water`,
          short: uE.pct < 100
        };
        var DE, qE
      }(pE, OE, uE), cE = OD(pE, lE.waste, UE), LE = Qc(pE, OE), ME = Ec(pE, pE.baf2RxTarget), eE = qE && Math.abs(ME.settle - pE.baf2RxHeat) >= 3, AE = uE ? uE.pelletsPerMin / 60 : null;
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ip.jsx)(zI, {
            kind: "Fuel",
            label: OE(`${bc}rxFuel`),
            number: String(DE),
            preview: null !== AE && AE > 0 && pE.baf2RxFuel > 0 ? qp(OE, pE.baf2RxFuel / AE) : null,
            note: pE.baf2RxFuel <= 0 ? OE(`${bc}rxFuelEmpty`) : UE > 0 ? OE(`${bc}rxFuelLeft`, {
              time: qp(OE, pE.baf2RxFuel / UE)
            }) : OE(1 === DE ? `${bc}rxFuelPellet` : `${bc}rxFuelPellets`),
            tone: "noFuel" === pE.baf2RxState ? "danger" : pE.baf2RxFuel < 2 ? "warn" : null,
            share: pE.baf2RxFuel / lE.fuel,
            onExplain: () => {
              XE(`${bc}rxWhy_fuel`)
            }
          }), (0, Ip.jsx)(zI, {
            kind: IE.kind,
            label: IE.label,
            number: IE.number,
            preview: IE.preview,
            note: IE.note,
            tone: IE.tone,
            share: IE.share,
            onExplain: () => {
              XE(IE.why)
            }
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ip.jsx)(QI, {
            kind: "Fuel",
            step: CE,
            short: "noFuel" === pE.baf2RxState
          }), (0, Ip.jsx)(QI, {
            kind: IE.kind,
            step: CE,
            short: IE.short || "noWater" === pE.baf2RxState
          })]
        }), (0, Ip.jsx)(zc, {
          view: mE,
          heat: pE.baf2RxHeat,
          settle: Math.min(dU, ME.settle),
          settleLine: eE ? OE(`${bc}rxHeatSettles`, {
            pct: String(Math.round(ME.settle)),
            time: qp(OE, ME.settleS)
          }) : null,
          settleBad: ME.settle > 100,
          explain: XE
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ip.jsx)(QI, {
            kind: "Power",
            step: CE
          }), (0, Ip.jsx)(QI, {
            kind: "Waste",
            step: qE && pE.baf2RxFuel - pE.baf2RxPu > 0 ? CE : 0,
            short: cE.full
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ip.jsx)(zI, {
            kind: "Power",
            label: OE(`${bc}rxPowerOut`),
            number: `\u26a1 ${CD(pE.baf2RxOut)}/s`,
            preview: uE ? CD(uE.out) : null,
            note: LE.note,
            share: LE.share,
            onExplain: () => {
              XE(`${bc}rxWhy_power`)
            }
          }), (0, Ip.jsx)(zI, {
            kind: "Waste",
            label: OE(`${bc}rxWaste`),
            number: `${Math.floor(pE.baf2RxWaste)}/${lE.waste}`,
            note: cE.full ? OE(`${bc}rxWasteFull`) : null !== cE.fullInS ? OE(`${bc}rxWasteFullIn`, {
              time: qp(OE, cE.fullInS)
            }) : OE(`${bc}rxWasteSpent`),
            tone: "wasteFull" === pE.baf2RxState ? "danger" : cE.full ? "warn" : null,
            share: pE.baf2RxWaste / lE.waste,
            onExplain: () => {
              XE(`${bc}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function ic(EE) {
      let {
        view: mE,
        explain: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = mE.plan;
      if (!OE) return null;
      const pE = OE.fuelHeat <= 0 ? null : OE.cooling > 0 ? Math.min(dU, 100 * OE.fuelHeat / OE.cooling) : dU,
        lE = uE(`${bc}rxPlanAtFull`);
      return (0, Ip.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Ip.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ip.jsx)(zI, {
            kind: "Fuel",
            label: uE(`${bc}rxFuel`),
            number: uE(`${bc}rxPlanPerMin`, {
              amount: ID(OE.pelletsPerMin)
            }),
            note: uE(`${bc}rxPlanPellets`),
            onExplain: () => {
              XE(`${bc}rxWhy_fuel`)
            }
          }), (0, Ip.jsx)(zI, {
            kind: "Water",
            label: uE(`${bc}rxWater`),
            number: `${nI(OE.waterPerS)}/s`,
            note: mE.status.baf2RxCryoOpen && OE.waterPerS > 0 ? uE(`${bc}rxPlanOrCryo`, {
              rate: nI(YU(OE, pm.g) * pm.k)
            }) : lE,
            onExplain: () => {
              XE(`${bc}rxWhy_water`)
            }
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ip.jsx)(QI, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Ip.jsx)(QI, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Ip.jsx)(zc, {
          view: mE,
          heat: null,
          settle: pE,
          settleLine: null === pE ? null : uE(`${bc}rxPlanHeat`, {
            pct: String(Math.round(pE))
          }),
          settleBad: null !== pE && pE > 100,
          explain: XE
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Ip.jsx)(QI, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Ip.jsx)(QI, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Ip.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Ip.jsx)(zI, {
            kind: "Power",
            label: uE(`${bc}rxPowerOut`),
            number: `\u26a1 ${CD(OE.max)}/s`,
            note: lE,
            onExplain: () => {
              XE(`${bc}rxWhy_power`)
            }
          }), (0, Ip.jsx)(zI, {
            kind: "Waste",
            label: uE(`${bc}rxWaste`),
            number: uE(`${bc}rxPlanPerMin`, {
              amount: ID(OE.pelletsPerMin)
            }),
            note: uE(`${bc}rxWasteSpent`),
            onExplain: () => {
              XE(`${bc}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const sc = "buildAFactory2Game:";

    function Rc(EE, mE) {
      return 0 !== (EE.baf2RxFlags & mE)
    }

    function Bc(EE) {
      var mE, XE;
      let {
        store: OE,
        close: pE
      } = EE;
      const {
        t: lE
      } = (0, MO.F)(), UE = wI(OE), {
        explained: DE,
        hinting: qE,
        explain: CE,
        explainOnce: IE
      } = iI("baf2RxExplained"), cE = (0, uE.useCallback)(((EE, mE) => {
        CE(lE(EE, mE))
      }), [CE, lE]), LE = (0, uE.useCallback)(((EE, mE) => {
        IE(EE, lE(EE, mE))
      }), [IE, lE]), [ME, eE] = (0, uE.useState)(!1), [AE, PE] = (0, uE.useState)(!1), oE = null === UE || void 0 === UE ? void 0 : UE.status, JE = null === oE || void 0 === oE ? void 0 : oE.baf2RxAt.join(","), TE = !0 === (null === oE || void 0 === oE ? void 0 : oE.baf2RxFormed);
      (0, uE.useEffect)((() => {
        PE(!1), eE(!1)
      }), [JE, TE]), (0, uE.useEffect)((() => () => {
        OE.closed()
      }), [OE]);
      const yE = void 0 !== oE && Rc(oE, xE),
        bE = oE ? TE ? ZU(oE) : null !== UE && void 0 !== UE && UE.plan ? function(EE, mE) {
          if (EE <= 0) return "off";
          if (mE <= 0) return "alarm";
          const XE = 100 * EE / mE;
          return XE < 50 ? "calm" : XE < GU ? "warm" : XE <= 100 ? "hot" : "alarm"
        }(UE.plan.fuelHeat, UE.plan.cooling) : "off" : "off",
        HE = oE ? aU(oE) : null,
        hE = UE ? TE ? pc(UE.status) : function(EE) {
          var mE, XE;
          const {
            status: uE
          } = EE;
          return lc({
            left: uE.baf2RxNeed.reduce(((EE, mE) => {
              let [, XE] = mE;
              return EE + XE
            }), 0),
            bad: uE.baf2RxBad,
            rods: null !== (mE = null === (XE = EE.plan) || void 0 === XE ? void 0 : XE.rods) && void 0 !== mE ? mE : 0,
            canFill: Rc(uE, gE),
            melted: Rc(uE, KE),
            idle: EE.looks.reduce(((EE, mE) => EE + (mE === xU ? 1 : 0)), 0)
          })
        }(UE) : null,
        jE = qE && null !== hE && ("ok" === hE.tone || "info" === hE.tone),
        zE = oE ? function(EE) {
          const mE = 0 !== (EE.baf2RxFlags & BE),
            XE = EE.baf2RxHeat < QU;
          return 0 !== (EE.baf2RxFlags & KE) || XE && (mE || !EE.baf2RxFormed) ? null : EE.baf2RxFormed && !mE ? {
            key: `${rU}rxApartScram`,
            params: {}
          } : {
            key: `${rU}rxApartCooling`,
            params: {
              pct: String(QU)
            }
          }
        }(oE) : null,
        [QE, SE, iE] = null !== (mE = null === UE || void 0 === UE ? void 0 : UE.dims) && void 0 !== mE ? mE : [0, 0, 0],
        sE = `${QE}\xd7${SE}\xd7${iE}`;
      return (0, Ip.jsx)(Ul.b, {
        close: pE,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Ip.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Ip.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Ip.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Ip.jsx)(vI, {
                mood: bE
              }), (0, Ip.jsxs)("div", {
                children: [(0, Ip.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: lE(`${sc}rxTitle`)
                }), UE && (0, Ip.jsxs)("p", {
                  className: CO()("Baf2RxSubtitle", TE && (null === HE || void 0 === HE ? void 0 : HE.tone)),
                  children: [TE && !yE ? (0, Ip.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": lE(`${sc}rxChangeSize`),
                    onClick: () => {
                      if (!oE) return;
                      const EE = Rc(oE, BE);
                      var mE;
                      (mE = {
                        scram: EE,
                        heat: oE.baf2RxHeat
                      }).scram && mE.heat < QU ? eE(!0) : cE(EE ? `${sc}rxResizeCooling` : `${sc}rxResizeHot`, {
                        pct: String(QU)
                      })
                    },
                    children: [sE, " \u270e"]
                  }) : sE, " \xb7 ", lE(TE ? null !== (XE = null === HE || void 0 === HE ? void 0 : HE.label) && void 0 !== XE ? XE : `${sc}rxState_running` : `${sc}rxSubPlanShort`)]
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [UE && !yE && (0, Ip.jsx)(GI, {
                kind: "reactor",
                busy: UE.busy.has("apart"),
                whyNot: zE ? () => {
                  cE(zE.key, zE.params)
                } : null,
                apart: () => {
                  OE.tap("apart", (() => {
                    OE.send("apart")
                  }))
                }
              }), (0, Ip.jsx)(Dl.l, {
                onClick: pE
              })]
            })]
          }), UE && hE && (0, Ip.jsxs)("div", {
            className: "Baf2RxBody",
            children: [TE ? (0, Ip.jsx)(Sc, {
              view: UE,
              explain: cE,
              preview: tI(UE.status)
            }) : (0, Ip.jsx)(ic, {
              view: UE,
              explain: cE
            }), (0, Ip.jsx)(sI, {
              text: jE ? `${uc(lE,hE)} ${lE(`${sc}rxTapHint`)}` : uc(lE, hE),
              tone: hE.tone,
              explained: DE
            }), yE ? (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: lE(`${sc}rxNotYours`)
              }), (0, Ip.jsx)(WI, {
                status: UE.status,
                store: OE,
                readOnly: !0
              })]
            }) : TE && !AE ? (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)(Lc, {
                view: UE,
                store: OE,
                explain: cE,
                explainOnce: LE
              }), void 0 !== UE.status.baf2RxLayout && fI(UE.status) && (0, Ip.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Ip.jsx)(WI, {
                  status: UE.status,
                  store: OE,
                  readOnly: !1,
                  bare: !0
                }), (0, Ip.jsx)(gI, {
                  status: UE.status,
                  store: OE,
                  busy: UE.busy.has("fill")
                })]
              })]
            }) : (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)(Mc, {
                view: UE,
                store: OE,
                keepSize: TE ? () => {
                  PE(!1)
                } : void 0
              }), mD(UE.dims, UE.status.baf2RxDims) && (0, Ip.jsx)(ec, {
                need: UE.status.baf2RxNeed,
                explain: cE
              }), (0, Ip.jsx)(WI, {
                status: UE.status,
                store: OE,
                readOnly: !1
              })]
            }), ME && (0, Ip.jsx)(FI, {
              id: "baf2ResizeTitle",
              title: `${sc}rxResizeConfirmTitle`,
              body: `${sc}rxResizeConfirmBody`,
              yes: `${sc}rxChangeSize`,
              cancel: () => {
                eE(!1)
              },
              confirm: () => {
                eE(!1), PE(!0)
              }
            })]
          })]
        })
      })
    }
    class fc {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(EE) {
        this.view = EE;
        for (const mE of this.listeners) mE()
      }
      get() {
        return this.view
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
    }

    function Kc(EE) {
      let {
        requests: mE,
        store: XE,
        power: OE,
        water: pE,
        reactor: lE,
        battery: UE,
        collider: DE,
        terminal: qE,
        quests: CE,
        tutorial: IE,
        close: cE,
        leave: LE,
        askIslands: ME,
        showCore: eE,
        openSocial: AE
      } = EE;
      const {
        userContext: PE
      } = (0, MU.d)(), oE = LU.featureFlags.useSocialFeatures && PE.isLoggedIn(), [JE, TE] = (0, uE.useState)((() => XE.get()));
      (0, uE.useEffect)((() => XE.subscribe((() => {
        TE(XE.get())
      }))), [XE]);
      const yE = "islands" === (null === JE || void 0 === JE ? void 0 : JE.kind) ? JE.backToCore : void 0;
      return (0, Ip.jsxs)(Zl, {
        requests: mE,
        children: ["core" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(YC, {
          view: JE.core,
          close: cE,
          askIslands: ME
        }), "dropMap" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(dC, {
          message: JE.dropMap,
          quests: CE,
          close: cE,
          leave: LE
        }), "islands" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(MI, {
          message: JE.islands,
          arrivedAtMs: JE.arrivedAtMs,
          close: yE ? () => {
            eE(yE)
          } : cE,
          leave: LE,
          openSocial: oE ? AE : null
        }), "quests" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(IC, {
          store: CE,
          tutorial: IE,
          close: cE
        }), "transfer" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(Bq, {
          message: JE.transfer,
          arrivedAtMs: JE.arrivedAtMs,
          close: cE,
          leave: LE
        }), "power" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(Al, {
          store: OE,
          close: cE
        }), "water" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(rl, {
          store: pE,
          close: cE
        }), "reactor" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(Bc, {
          store: lE,
          close: cE
        }), "battery" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(Pc, {
          store: UE,
          close: cE
        }), "collider" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(rD, {
          store: DE,
          close: cE
        }), "terminal" === (null === JE || void 0 === JE ? void 0 : JE.kind) && (0, Ip.jsx)(jI, {
          store: qE,
          close: cE,
          send: EE => {
            mE.send(lm, EE)
          }
        })]
      })
    }
    var gc = XE(64599);

    function Wc(EE, mE) {
      return EE.distSq - mE.distSq
    }
    class xc {
      constructor() {
        this.list = [], this.pool = []
      }
      add(EE, mE, XE, uE) {
        let OE = this.pool[this.list.length];
        OE || (OE = {
          x: 0,
          y: 0,
          distSq: 0,
          element: mE,
          liftRem: XE,
          dot: uE
        }, this.pool.push(OE)), OE.x = EE.x, OE.y = EE.y, OE.distSq = EE.distSq, OE.element = mE, OE.liftRem = XE, OE.dot = uE, this.list.push(OE)
      }
    }
    class Nc {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = EE, this.sizes = new WeakMap, this.observer = new ResizeObserver((EE => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const mE of EE) {
            const EE = mE.borderBoxSize[0];
            "dot" !== mE.target.dataset.crowded && 0 !== EE.inlineSize && 0 !== EE.blockSize && this.sizes.set(mE.target, {
              width: EE.inlineSize,
              height: EE.blockSize
            })
          }
        })), this.remPx = 16, this.II = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.aT = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.aT)
      }
      observe(EE) {
        this.observer.observe(EE)
      }
      unobserve(EE) {
        this.observer.unobserve(EE)
      }
      run(EE) {
        const mE = EE.list;
        mE.sort(Wc);
        const XE = this.pxPerVw,
          uE = this.pxPerVh;
        this.II.length = 0, this.hud && this.II.push(...this.hud.boxes(performance.now()));
        for (const pE of mE) {
          var OE;
          const EE = this.sizes.get(pE.element);
          let mE = "no";
          if (EE && EE.width > 0) {
            const OE = pE.x * XE,
              lE = pE.y * uE - pE.liftRem * this.remPx;
            this.fit(OE, lE, EE.width, EE.height) || (mE = pE.dot && this.fit(OE, lE, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (OE = pE.element.dataset.crowded) && void 0 !== OE ? OE : "no") !== mE && ("no" === mE ? delete pE.element.dataset.crowded : pE.element.dataset.crowded = mE), "hidden" !== mE && (0, gc.e)(pE.element, pE.x, pE.y)
        }
        mE.length = 0
      }
      fit(EE, mE, XE, uE) {
        const OE = EE - XE / 2,
          pE = EE + XE / 2,
          lE = mE - uE,
          UE = this.II;
        for (let DE = 0; DE < UE.length; DE += 4)
          if (OE < UE[DE + 1] - 2 && pE > UE[DE] + 2 && lE < UE[DE + 3] - 2 && mE > UE[DE + 2] + 2) return !1;
        return UE.push(OE, pE, lE, mE), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.aT)
      }
    }
    const Fc = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class wc {
      constructor() {
        this.cards = Fc.map((EE => document.getElementsByClassName(EE))), this.watched = Fc.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(EE) {
        EE - this.refreshedAt > 1e3 && (this.refreshedAt = EE, this.stale = !0);
        for (let XE = 0; XE < this.cards.length; XE++) {
          var mE;
          const EE = null !== (mE = this.cards[XE][0]) && void 0 !== mE ? mE : null;
          EE !== this.watched[XE] && this.watch(XE, EE)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let EE = 0; EE < this.watched.length; EE++) this.watch(EE, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const EE = this.list;
        EE.length = 0;
        for (const mE of this.watched) {
          if (!mE || mE.closest(".NoRoom")) continue;
          const XE = mE.getBoundingClientRect();
          let uE = XE.top,
            OE = XE.bottom;
          if (mE === this.watched[0] && this.hud) {
            const EE = this.hud.getBoundingClientRect();
            uE = Math.max(uE, EE.top), OE = Math.min(OE, EE.bottom)
          }
          XE.width > 0 && OE > uE && EE.push(XE.left, XE.right, uE, OE)
        }
      }
      watch(EE, mE) {
        const XE = this.watched[EE];
        var uE, OE;
        (XE && this.sizes.unobserve(XE), this.watched[EE] = mE, this.stale = !0, mE && this.sizes.observe(mE), 0 === EE) && (null === (uE = this.hud) || void 0 === uE || uE.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (OE = null === mE || void 0 === mE ? void 0 : mE.closest(".Baf2QuestHud")) && void 0 !== OE ? OE : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var Gc = XE(64604);
    class vc {
      constructor(EE) {
        this.onElement = EE, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(EE) {
        const mE = [];
        for (let XE = 0; XE + 4 < EE.length; XE += 5) {
          const uE = [EE[XE], EE[XE + 1], EE[XE + 2]];
          mE.push({
            key: uE.join(","),
            pos: uE,
            status: Vu[EE[XE + 3]],
            kind: Pm[EE[XE + 4]]
          })
        }
        this.markers = mE, this.keys = new Set(mE.map((EE => {
          let {
            key: mE
          } = EE;
          return mE
        }))), this.notify()
      }
      covers(EE) {
        return this.keys.has(EE)
      }
      get() {
        return this.markers
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      bind(EE) {
        let mE = this.refs.get(EE);
        return mE || (mE = mE => {
          const XE = this.elements.get(EE);
          var uE, OE;
          XE && (null === (uE = this.onElement) || void 0 === uE || uE.call(this, XE, !1));
          mE ? (this.elements.set(EE, mE), null === (OE = this.onElement) || void 0 === OE || OE.call(this, mE, !0)) : (this.elements.delete(EE), this.refs.delete(EE))
        }, this.refs.set(EE, mE)), mE
      }
      onAfterRender(EE, mE, XE) {
        for (const uE of this.markers) {
          const OE = this.elements.get(uE.key);
          if (!OE) continue;
          const pE = (0, Gc.c)(OE, EE, mE, uE.pos, 1.05, 24);
          pE && XE.add(pE, OE, .45, !0)
        }
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
    }
    const nc = {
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
    const Vc = (0, uE.memo)((function(EE) {
        let {
          status: mE,
          kind: XE,
          bindRef: uE
        } = EE;
        const {
          t: OE
        } = (0, MO.F)(), pE = function(EE, mE) {
          var XE;
          if ("noFuel" === EE) {
            var uE, OE;
            const EE = null === (uE = Hm[mE]) || void 0 === uE || null === (OE = uE.fuels) || void 0 === OE ? void 0 : OE.find((EE => km.includes(EE)));
            return null !== EE && void 0 !== EE ? EE : nc.noFuel
          }
          return void 0 !== (null === (XE = Hm[mE]) || void 0 === XE ? void 0 : XE.cryoMade) ? "noOutlet" === EE ? "Fluid Pipe" : "noInput" === EE ? "Biomass" : nc[EE] : nc[EE]
        }(mE, XE);
        return (0, Ip.jsxs)("div", {
          className: CO()("Baf2StallMarker", mE),
          ref: uE,
          hidden: !0,
          children: [pE && (0, Ip.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Ip.jsx)(AO.e, {
              itemName: pE,
              amount: 0
            })
          }), (0, Ip.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === mE ? "?" : "!"
          }), (0, Ip.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: OE(`buildAFactory2Game:stallTag_${mE}`)
          })]
        })
      })),
      Yc = (0, uE.memo)((function(EE) {
        let {
          controller: mE
        } = EE;
        const [XE, OE] = (0, uE.useState)((() => mE.get()));
        return (0, uE.useEffect)((() => (OE(mE.get()), mE.subscribe((() => {
          OE(mE.get())
        })))), [mE]), (0, Ip.jsx)("div", {
          className: "Baf2StallMarkers",
          children: XE.map((EE => (0, Ip.jsx)(Vc, {
            status: EE.status,
            kind: EE.kind,
            bindRef: mE.bind(EE.key)
          }, EE.key)))
        })
      })),
      kc = lX.m + 150;
    class rc {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(EE, mE) {
        const XE = mE - EE;
        null === this.offset || XE < this.offset ? this.offset = XE : this.offset = Math.min(XE, this.offset + .02 * (mE - this.sampledAt)), this.sampledAt = mE
      }
      toLocal(EE) {
        var mE;
        return EE + (null !== (mE = this.offset) && void 0 !== mE ? mE : 0) + kc
      }
    }
    var Zc = XE(64611);
    const dc = 15 * Math.PI / 180,
      ac = Math.SQRT2,
      tc = [4, 2];

    function EL(EE, mE) {
      const XE = [1 / 0, 1 / 0, 1 / 0],
        uE = [-1 / 0, -1 / 0, -1 / 0];
      for (const DE of EE)
        for (let EE = 0; EE < 3; EE++) XE[EE] = Math.min(XE[EE], DE[EE]), uE[EE] = Math.max(uE[EE], DE[EE]);
      const OE = (XE[0] + uE[0]) / 2,
        pE = (XE[1] + uE[1]) / 2,
        lE = (XE[2] + uE[2]) / 2;
      let UE = 0;
      for (const DE of EE) UE = Math.max(UE, Math.hypot(DE[0] - OE, DE[1] - pE, DE[2] - lE));
      return {
        x: OE,
        y: pE,
        z: lE,
        r: UE + mE
      }
    }

    function mL(EE, mE, XE) {
      const uE = mE.x - EE.x,
        OE = mE.y - EE.y,
        pE = mE.z - EE.z,
        lE = Math.sqrt(uE * uE + OE * OE + pE * pE);
      if (lE <= mE.r + 8) return 1;
      const UE = mE.r / lE,
        DE = Math.sqrt(1 - UE * UE),
        qE = DE < -EE.cosHalf,
        CE = (uE * EE.dx + OE * EE.dy + pE * EE.dz) / lE;
      if (!qE && CE < EE.cosHalf * DE - EE.sinHalf * UE) return 0;
      const IE = XE * ac * EE.frameMs * EE.pxPerBlock / (lE - mE.r);
      for (let cE = 0; cE < tc.length; cE++)
        if (IE * tc[cE] <= 1) return tc[cE];
      return 1
    }

    function XL(EE, mE) {
      return {
        name: EE,
        at: mE,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const uL = [0, 0, 0];

    function OL(EE, mE, XE) {
      let [, uE, OE, pE, lE, UE] = mE;
      const DE = lX.i * (null !== lE && void 0 !== lE ? lE : 1),
        qE = [];
      for (let LE = 0; LE < uE.length; LE += 3) qE.push([uE[LE] + .5, uE[LE + 1] + .65, uE[LE + 2] + .5]);
      const CE = [];
      for (let LE = 0; LE < qE.length - 1; LE++) {
        const [EE, mE] = [qE[LE], qE[LE + 1]];
        CE.push([(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2])
      }
      const IE = qE.slice(1, -1),
        cE = new Uint8Array(IE.length);
      for (const LE of null !== UE && void 0 !== UE ? UE : []) cE[LE >> 1] |= 1 & LE ? 2 : 1;
      return {
        island: EE,
        length: IE.length,
        loop: pE,
        cellsPerMs: DE,
        edges: CE,
        UW: IE,
        bounds: EL([...CE, ...IE], .3),
        changed: !0,
        culled: !1,
        hide: cE,
        items: OE.map((EE => {
          let [mE, uE] = EE;
          return XL(mE, (0, lX.B)(mE, uE, XE, DE).at)
        }))
      }
    }

    function pL(EE, mE) {
      const {
        items: XE
      } = EE;
      if (0 === XE.length) return;
      const uE = EE.length / EE.cellsPerMs,
        OE = Math.floor((mE - XE[0].at) / uE) - 1;
      if (OE > 0)
        for (const pE of XE) pE.at += OE * uE
    }

    function lL(EE, mE) {
      const XE = Math.min(Math.floor(mE), EE.length - 1),
        uE = EE.hide[XE];
      return 0 !== uE && 0 !== (uE & (mE - XE < .5 ? 1 : 2))
    }

    function UL(EE, mE) {
      const XE = Math.min(Math.floor(mE), EE.length - 1),
        uE = mE - XE,
        OE = uE < .5,
        pE = OE ? EE.edges[XE] : EE.UW[XE],
        lE = OE ? EE.UW[XE] : EE.edges[XE + 1],
        UE = OE ? 2 * uE : 2 * uE - 1;
      uL[0] = pE[0] + (lE[0] - pE[0]) * UE, uL[1] = pE[1] + (lE[1] - pE[1]) * UE, uL[2] = pE[2] + (lE[2] - pE[2]) * UE
    }
    const DL = Math.PI / 4;
    class qL {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new rc, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.aT = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(EE) {
        const mE = performance.now();
        this.clock.sample(EE.baf2BeltLinesAt, mE), this.queue(EE.baf2BeltLinesAt, EE, 0, null, null, 0), this.applyDue(mE)
      }
      onMoves(EE) {
        const mE = performance.now(),
          XE = EE.baf2BeltMovesAt;
        this.clock.sample(XE, mE);
        for (const [uE, OE, pE, lE] of EE.baf2BeltMoveList) null === OE ? this.queue(XE - pE, null, uE, null, null, null !== lE && void 0 !== lE ? lE : 0) : this.queue(XE - pE, null, uE, OE, null !== lE && void 0 !== lE ? lE : null, 0);
        this.applyDue(mE)
      }
      start(EE) {
        this.pool = new Zc.c(EE, {
          scale: .3,
          yaw: DL
        }, 64), this.aT(), window.addEventListener("resize", this.aT)
      }
      onAfterRender(EE) {
        const {
          pool: mE
        } = this;
        if (!mE) return;
        const XE = performance.now(),
          uE = XE - this.lastRenderAt;
        this.lastRenderAt = XE, uE < 100 && (this.frameMs += .1 * (uE - this.frameMs));
        const OE = XE + this.frameMs;
        this.applyDue(OE);
        const pE = EE.cameraPosition,
          lE = mE.follow(pE);
        this.setView(EE, pE);
        const UE = this.frame++;
        for (let DE = 0; DE < this.shown.length; DE++) {
          const EE = this.shown[DE],
            XE = mL(this.view, EE.bounds, EE.cellsPerMs),
            uE = EE.culled && 0 !== XE;
          if (EE.culled = 0 === XE, !lE && !EE.changed && !uE && (0 === XE || (UE + DE) % XE !== 0)) continue;
          EE.changed = !1, EE.loop && (pL(EE, OE), (0, lX.y)(EE.items, EE.length, OE, EE.cellsPerMs));
          let pE = EE.length;
          for (let UE = 0; UE < EE.items.length; UE++) {
            const XE = EE.items[UE],
              uE = (0, lX.E)(XE.at, pE, OE, EE.cellsPerMs);
            if (pE = uE - lX.r, lL(EE, uE)) {
              null === XE.kind || XE.hidden || (XE.kind.hide(XE.slot), XE.hidden = !0);
              continue
            }
            let DE = XE.kind;
            if (null === DE) {
              if (DE = mE.kindOf(XE.name), null === DE) continue;
              XE.kind = DE, XE.slot = DE.take(), XE.hidden = !0, XE.drawn = NaN
            } else if (uE === XE.drawn && !XE.hidden && !lE) continue;
            UL(EE, uE), DE.write(XE.slot, uL[0], uL[1], uL[2]), XE.hidden = !1, XE.drawn = uE
          }
        }
        mE.commit()
      }
      dispose() {
        var EE;
        window.removeEventListener("resize", this.aT), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (EE = this.pool) || void 0 === EE || EE.dispose(), this.pool = null
      }
      setView(EE, mE) {
        const {
          cameraDir: XE,
          lastDir: uE
        } = this, OE = EE.cameraDirection;
        for (let CE = 0; CE < 3; CE++) uE[CE] = XE[CE], XE[CE] = OE[CE];
        const pE = XE[0] * uE[0] + XE[1] * uE[1] + XE[2] * uE[2],
          lE = Number.isNaN(pE) ? 0 : Math.acos(Math.min(1, Math.max(-1, pE))),
          {
            width: UE,
            height: DE
          } = this,
          qE = EE.tanHalfFovX;
        ! function(EE, mE, XE, uE, OE, pE, lE) {
          let UE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          EE.x = mE[0], EE.y = mE[1], EE.z = mE[2], EE.dx = XE[0], EE.dy = XE[1], EE.dz = XE[2];
          const DE = Math.min(Math.PI, Math.atan(Math.sqrt(uE * uE + OE * OE)) + dc + UE);
          EE.cosHalf = Math.cos(DE), EE.sinHalf = Math.sin(DE), EE.pxPerBlock = pE / (2 * OE), EE.frameMs = lE
        }(this.view, mE, XE, qE, qE * DE / UE, DE * window.devicePixelRatio, this.frameMs, lE)
      }
      queue(EE, mE, XE, uE, OE, pE) {
        const lE = Math.max(this.clock.toLocal(EE), this.lastPendingAt);
        this.lastPendingAt = lE, this.pending.push({
          at: lE,
          lines: mE,
          line: XE,
          name: uE,
          pos: OE,
          idx: pE
        })
      }
      applyDue(EE) {
        const {
          pending: mE
        } = this;
        for (; this.pendingHead < mE.length && mE[this.pendingHead].at <= EE;) {
          const EE = mE[this.pendingHead++];
          if (EE.lines) this.applyLines(EE.lines, EE.at), EE.lines = null;
          else {
            const mE = this.lines.get(EE.line);
            mE && this.applyMove(mE, EE, EE.at)
          }
        }
        this.pendingHead === mE.length ? (mE.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > mE.length && (mE.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(EE, mE) {
        this.clearIsland(EE.baf2BeltIsland);
        for (const XE of EE.baf2BeltLineList) this.lines.set(XE[0], OL(EE.baf2BeltIsland, XE, mE));
        this.shown = [...this.lines.values()]
      }
      applyMove(EE, mE, XE) {
        let {
          name: uE,
          pos: OE,
          idx: pE
        } = mE;
        EE.changed = !0, EE.loop && (pL(EE, XE), (0, lX.y)(EE.items, EE.length, XE, EE.cellsPerMs)), null !== uE && null !== OE ? (0, lX.A)(EE.items, EE.length, XL(uE, XE), OE, XE, EE.cellsPerMs) : null !== uE ? EE.items.push(XL(uE, XE)) : EE.items.length > pE && this.release((0, lX.I)(EE.items, EE.length, XE, EE.cellsPerMs, pE))
      }
      clearIsland(EE) {
        for (const [mE, XE] of this.lines)
          if (XE.island === EE) {
            for (const EE of XE.items) this.release(EE);
            this.lines.delete(mE)
          }
      }
      release(EE) {
        null !== EE.kind && (EE.kind.release(EE.slot), EE.kind = null, EE.slot = -1, EE.hidden = !0, EE.drawn = NaN)
      }
    }
    var CL = XE(41932),
      IL = XE(64618);

    function cL(EE) {
      let {
        depth: mE,
        store: XE,
        t: OE
      } = EE;
      const pE = function(EE) {
        const [mE, XE] = (0, uE.useState)(EE.lastPlayerY());
        return (0, fq.c)(hO, XE), (0, uE.useEffect)((() => {
          XE(EE.lastPlayerY())
        }), [EE]), mE
      }(XE);
      if (null === pE) return null;
      const [lE, UE] = mE, DE = pE > lE ? lE : null !== UE && pE < UE ? UE : null, qE = {
        y: Dp(pE),
        target: null === DE ? "" : Dp(DE)
      };
      return (0, Ip.jsx)("span", {
        className: CO()("Baf2QuestDepth", {
          Reached: null === DE
        }),
        children: OE(`${xq}${null===DE?"questDepthReached":"questDepth"}`, qE)
      })
    }

    function LL(EE) {
      let {
        also: mE,
        view: XE,
        t: uE
      } = EE;
      return (0, Ip.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Ip.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Ip.jsx)("strong", {
            children: uE(`${xq}questAlsoDownHere`)
          }), (0, Ip.jsx)("span", {
            className: "Baf2QuestChips",
            children: mE.map((EE => {
              let [mE, OE, pE, lE] = EE;
              return (0, Ip.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": uE(`${xq}questAlsoItem`, {
                  item: Fq(uE, XE.itemNames[mE], mE),
                  have: String(OE),
                  need: String(pE)
                }),
                children: [(0, Ip.jsx)(vq, {
                  item: mE
                }), (0, Ip.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${OE}/${pE}`
                }), null !== lE && (0, Ip.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: uE(`${xq}questAlsoDepth`, {
                    y: Dp(lE)
                  })
                })]
              }, mE)
            }))
          })]
        })]
      })
    }

    function ML(EE) {
      const mE = EE.firstElementChild,
        XE = mE ? mE.scrollHeight - mE.clientHeight : 0;
      return EE.getBoundingClientRect().height + Math.max(0, XE)
    }

    function eL(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mE.every((mE => mE.bottom <= EE))) return EE;
      let uE = 0;
      for (const {
          bottom: OE
        }
        of mE) {
        if (OE > EE + XE || OE <= uE) continue;
        mE.some((EE => EE.top < OE - .5 && EE.bottom > OE + .5)) || (uE = OE)
      }
      return uE > 0 ? uE : EE
    }

    function AL(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
      const XE = EE.getBoundingClientRect().top,
        uE = [],
        OE = document.createTreeWalker(mE, NodeFilter.SHOW_TEXT),
        pE = document.createRange(),
        lE = EE => {
          EE.height > 0 && uE.push({
            top: EE.top - XE,
            bottom: EE.bottom - XE
          })
        };
      for (let qE = OE.nextNode(); qE; qE = OE.nextNode()) {
        var UE, DE;
        if (null !== (UE = qE.textContent) && void 0 !== UE && UE.trim() && (null === (DE = qE.parentElement) || void 0 === DE || !DE.closest(".Baf2QuestStepMark"))) {
          pE.selectNodeContents(qE);
          for (const EE of pE.getClientRects()) lE(EE)
        }
      }
      for (const qE of mE.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) lE(qE.getBoundingClientRect());
      return uE
    }
    var PL = XE(6448),
      oL = XE(6925);

    function JL(EE) {
      let {
        expanded: mE,
        inventoryOpen: XE,
        children: OE
      } = EE;
      const pE = (0, uE.useRef)(null);
      return (0, uE.useEffect)((() => {
        const EE = pE.current,
          uE = null === EE || void 0 === EE ? void 0 : EE.closest(".RightElements"),
          OE = null === EE || void 0 === EE ? void 0 : EE.firstElementChild;
        if (!EE || !uE || !OE) return;
        const lE = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          UE = `${lE}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, IL.e)(UE, [uE, OE], (() => {
          const pE = [...document.querySelectorAll(lE)];
          if (0 === pE.length && !(0, oL.g)()) return;
          const UE = uE.getBoundingClientRect(),
            DE = 0 === pE.length ? UE.top : Math.max(...pE.map((EE => EE.getBoundingClientRect().bottom))),
            qE = XE ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (qE) {
            const mE = parseFloat(getComputedStyle(OE).marginLeft) + parseFloat(getComputedStyle(OE).marginRight),
              XE = UE.right - qE.getBoundingClientRect().right - 8 - mE;
            EE.style.setProperty("--baf2-quest-room", `${XE}px`), EE.classList.toggle("NoRoom", XE < 150)
          } else EE.style.removeProperty("--baf2-quest-room"), EE.classList.remove("NoRoom");
          const CE = DE - UE.top + 8,
            IE = function(EE, mE, XE) {
              const uE = mE.getBoundingClientRect(),
                OE = EE.getBoundingClientRect(),
                pE = (0, PL.p)(OE.left, OE.right, uE.top + XE);
              if (null !== pE && pE < uE.bottom) return pE - uE.top;
              return uE.height - (parseFloat(getComputedStyle(mE).paddingBottom) || 0)
            }(EE, uE, CE) - 8,
            cE = window.innerHeight / 2 - UE.top;
          EE.classList.remove("Tight");
          const LE = ML(OE),
            {
              top: ME,
              maxHeight: eE
            } = function(EE, mE, XE, uE, OE) {
              const pE = Math.min(XE, Math.max(0, mE - EE)),
                lE = OE ? EE : Math.max(EE, Math.min(uE - pE / 2, mE - pE));
              return {
                top: lE,
                maxHeight: Math.max(0, mE - lE)
              }
            }(CE, IE, LE, cE, (0, Cp.b)());
          let AE = eE;
          if (!mE && LE > eE) {
            AE = LE <= eE + 8 ? LE : eL(eE, AL(OE), 8);
            const mE = OE.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (mE && AL(OE, mE).some((EE => EE.bottom > AE))) {
              EE.classList.add("Tight");
              const mE = ML(OE);
              AE = mE <= eE + 8 ? mE : eL(eE, AL(OE), 8)
            }
          }
          EE.style.top = `${ME}px`, EE.style.maxHeight = `${AE}px`
        }))
      }), [XE, mE]), (0, Ip.jsx)("div", {
        ref: pE,
        className: CO()("Baf2QuestHud", {
          Expanded: mE
        }),
        children: OE
      })
    }

    function TL(EE) {
      let {
        amount: mE,
        t: XE
      } = EE;
      return (0, Ip.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Ip.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Ip.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: XE(`${xq}questStepsDone`, {
            amount: String(mE)
          })
        })]
      })
    }

    function yL(EE) {
      let {
        pulse: mE
      } = EE;
      return 0 === mE ? null : (0, Ip.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, mE)
    }

    function bL(EE) {
      var mE;
      let {
        store: XE
      } = EE;
      const OE = (0, fq.f)(HO, XE.get()),
        [pE, lE] = (0, uE.useState)(!1),
        {
          t: UE
        } = (0, MO.F)(),
        DE = (0, Cp.e)(),
        qE = (0, UO.j)(),
        CE = "inventory" === (0, DO.u)(qE),
        IE = qE.length > 0 && !CE;
      if (! function(EE) {
          return null !== EE.name || null !== EE.side
        }(OE) || IE || "off" === OE.tutorial) return null;
      const cE = sO(OE.rows),
        LE = cE.filter((EE => EE.done)).length,
        ME = function(EE, mE) {
          const XE = fO(EE);
          let uE = 0;
          return EE.filter(((EE, OE) => !!EE.justFinished || !(EE.done || OE < XE || uE > mE) && (uE++, !0)))
        }(OE.rows, DE ? 0 : 2),
        eE = DE ? ME : function(EE, mE) {
          const XE = mE.filter((EE => !EE.justFinished));
          if (XE.length < 2) return [...mE];
          const uE = EE.indexOf(XE[0]),
            OE = EE.indexOf(XE[XE.length - 1]),
            pE = new Set(sO(EE));
          return EE.filter(((EE, XE) => mE.includes(EE) || EE.done && pE.has(EE) && XE > uE && XE < OE))
        }(OE.rows, ME),
        AE = pE ? OE.rows : eE,
        PE = pE || DE ? [] : function(EE, mE) {
          const XE = new Array(mE.length + 1).fill(0),
            uE = new Set(sO(EE));
          let OE = 0;
          for (const pE of EE) OE < mE.length && pE === mE[OE] ? OE++ : pE.done && uE.has(pE) && XE[OE]++;
          return XE
        }(OE.rows, eE),
        oE = pE || eE.length < OE.rows.length || null !== OE.reward,
        JE = iO(OE),
        TE = JE ? UE(`${xq}questLineComplete`) : OE.tier ? Yq(UE, OE.tier) : UE(`${xq}currentQuest`),
        yE = function(EE) {
          var mE, XE;
          if (iO(EE)) return null;
          const uE = null === (mE = EE.chapters) || void 0 === mE ? void 0 : mE.find((mE => {
            let [XE] = mE;
            return XE === EE.tier
          }));
          if (!uE) return null;
          const OE = uE[1].filter((EE => !EE[4]));
          if (0 === OE.length) return null;
          const pE = null === (XE = EE.name) || void 0 === XE ? void 0 : XE[0],
            lE = EE => OE.findIndex((mE => mE[0] === pE && (!EE || !mE[3]))),
            UE = lE(!0),
            DE = UE >= 0 ? UE : lE(!1);
          if (DE >= 0) return [DE + 1, OE.length];
          const qE = OE.filter((EE => EE[3])).length;
          return [Math.min(qE + 1, OE.length), OE.length]
        }(OE);
      return (0, Ip.jsx)(CL.g, {
        placement: "topRight",
        children: (0, Ip.jsx)(JL, {
          expanded: pE,
          inventoryOpen: CE,
          children: (0, Ip.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Nq,
            children: [null !== OE.name && (0, Ip.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Ip.jsx)(yL, {
                pulse: OE.pulse
              }), (0, Ip.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Ip.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [TE, yE && (0, Ip.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": UE(`${xq}questPlaceLabel`, {
                      n: String(yE[0]),
                      total: String(yE[1])
                    }),
                    children: UE(`${xq}questPlace`, {
                      n: String(yE[0]),
                      total: String(yE[1])
                    })
                  }), OE.tier && OE.core && !JE && (0, Ip.jsx)(kq, {
                    core: OE.core,
                    t: UE
                  })]
                })
              }), (0, Ip.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: UE(`${xq}${OE.name[0]}`, wq(OE.name[1]))
              }), (cE.length > 1 || oE) && (0, Ip.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [cE.length > 1 && (0, Ip.jsx)(rq, {
                  rows: cE,
                  t: UE
                }), oE && (0, Ip.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": pE,
                  onClick: () => {
                    lE(!pE)
                  },
                  children: [(0, Ip.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: UE(`${xq}questStepsToggle`, {
                      done: String(LE),
                      total: String(cE.length)
                    })
                  }), (0, Ip.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: pE ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Ip.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [AE.map(((EE, mE) => {
                  var pE;
                  const lE = EE.current && OE.depth;
                  return (0, Ip.jsxs)(uE.Fragment, {
                    children: [(null !== (pE = PE[mE]) && void 0 !== pE ? pE : 0) > 0 && (0, Ip.jsx)(TL, {
                      amount: PE[mE],
                      t: UE
                    }), (0, Ip.jsx)(Zq, {
                      row: EE,
                      view: OE,
                      t: UE,
                      extra: lE && (0, Ip.jsx)(cL, {
                        depth: lE,
                        store: XE,
                        t: UE
                      })
                    })]
                  }, EE.id)
                })), (null !== (mE = PE[AE.length]) && void 0 !== mE ? mE : 0) > 0 && (0, Ip.jsx)(TL, {
                  amount: PE[AE.length],
                  t: UE
                }), OE.also.length > 0 && (0, Ip.jsx)(LL, {
                  also: OE.also,
                  view: OE,
                  t: UE
                })]
              }), pE && OE.reward && (0, Ip.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [UE(`${xq}questReward`), (0, Ip.jsx)(vq, {
                  item: OE.reward
                }), Fq(UE, OE.itemNames[OE.reward], OE.reward)]
              })]
            }), OE.side && (0, Ip.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [QO(OE, Date.now()) && (0, Ip.jsx)(yL, {
                pulse: OE.sideCameUpAt
              }), (0, Ip.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: UE(`${xq}questSide`)
              }), (0, Ip.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: UE(`${xq}${OE.side.name[0]}`, wq(OE.side.name[1]))
              }), (0, Ip.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Ip.jsx)(Zq, {
                  row: OE.side.row,
                  view: OE,
                  t: UE
                })
              })]
            })]
          })
        })
      })
    }
    const HL = "baf2ToastView";
    class hL {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = EE, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: EE,
          holdMs: mE
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const EE = this.dropCovered();
          EE && this.show(EE.message, EE.holdMs)
        }), 250));
        const XE = this.dropCovered();
        null !== XE && (XE.holdMs > 0 || "baf2ToastCelebrate" === XE.message.baf2ToastStyle) && "baf2ToastCelebrate" !== EE.baf2ToastStyle && this.show(XE.message, XE.holdMs);
        const uE = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== EE.baf2ToastStyle && uE > 0) return this.pending = {
          message: EE,
          holdMs: mE
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const EE = this.pending;
          this.pending = null, EE && this.present(EE.message, EE.holdMs)
        }), uE));
        this.present(EE, mE)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(EE, mE) {
        this.clearTimers(), this.pending = null;
        const XE = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: EE.baf2ToastText,
          style: EE.baf2ToastStyle,
          swapped: XE,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === EE.baf2ToastStyle ? 1500 : mE), this.DI();
        const uE = Math.min(8e3, Math.max(1e3, EE.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), uE)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.DI(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.DI()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const EE = this.covering;
        return this.covering = null, EE
      }
      DI() {
        TO.n.DI(HL, this.view, !0)
      }
    }
    var jL = XE(105);
    const zL = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function QL(EE) {
      let {
        store: mE
      } = EE;
      const XE = (0, fq.f)(HL, mE.get()),
        uE = null !== (0, UO.n)(),
        OE = XE && (0, Ip.jsxs)("div", {
          className: CO()("Baf2Toast", zL[XE.style], {
            Swapped: XE.swapped,
            Leaving: XE.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === XE.style && (0, Ip.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Ip.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Ip.jsx)(PO.c, {
              text: XE.text
            })
          })]
        }, XE.id);
      return uE ? (0, jL.createPortal)((0, Ip.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: OE
      }), document.body) : (0, Ip.jsx)(CL.g, {
        children: OE
      })
    }
    const SL = "baf2AreaView";
    class iL {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(EE, mE) {
        mE && function(EE) {
          return "home" === EE.baf2AreaPlace && void 0 !== EE.baf2AreaNameText
        }(EE) ? this.held = EE : this.show(EE)
      }
      release() {
        const EE = this.held;
        null !== EE && this.show(EE)
      }
      show(EE) {
        this.clearTimer(), this.held = null;
        const mE = void 0 === EE.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: EE,
          ms: mE
        }, this.DI(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.DI()
        }), mE)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      DI() {
        TO.n.DI(SL, this.view, !0)
      }
    }

    function sL(EE) {
      var mE;
      let {
        store: XE
      } = EE;
      const {
        t: uE
      } = (0, MO.F)(), OE = (0, fq.f)(SL, XE.get());
      if (!OE) return null;
      const {
        area: pE
      } = OE, lE = pE.baf2AreaResetMinutes;
      return (0, Ip.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": pE.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${OE.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Ip.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), pE.baf2AreaHeading && (0, Ip.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: uE(pE.baf2AreaHeading)
        }), (0, Ip.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (mE = pE.baf2AreaNameText) && void 0 !== mE ? mE : uE(pE.baf2AreaName)
        }), pE.baf2AreaNote && (0, Ip.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: uE(pE.baf2AreaNote)
        }), void 0 !== lE && (0, Ip.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: uE("buildAFactory2Game:areaWildsReset", {
            time: qp(uE, 60 * lE)
          })
        })]
      }, OE.id)
    }
    const RL = "baf2GearGauge";
    class BL {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Uc(EE) {
        var mE;
        if (this.clearLinger(), null === EE.gearPowerKind) return void this.set(null);
        const XE = "jetpack" === EE.gearPowerKind && (uE = EE.gearChargeState, OE = EE.gearCharge, "flying" === uE || "charging" === uE || "outOfCharge" === uE || "ceiling" === uE || "offPlot" === uE || "noPower" === uE && OE <= 0);
        var uE, OE;
        const pE = !0 === (null === (mE = this.view) || void 0 === mE ? void 0 : mE.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          lE = XE || "jetpack" === EE.gearPowerKind && pE;
        this.set({
          gauge: EE,
          jetShown: lE
        }), lE && !XE && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(EE) {
        this.view = EE, TO.n.DI(RL, EE, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const fL = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function KL(EE) {
      let {
        store: mE
      } = EE;
      const XE = (0, fq.f)(RL, mE.get());
      return XE ? "jetpack" === XE.gauge.gearPowerKind ? (0, Ip.jsx)(gL, {
        view: XE
      }) : (0, Ip.jsx)(WL, {
        gauge: XE.gauge
      }) : null
    }

    function gL(EE) {
      let {
        view: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), {
        gauge: uE
      } = mE, OE = uE.gearChargeMax > 0 ? Math.max(0, Math.min(1, uE.gearCharge / uE.gearChargeMax)) : 0, pE = fL[uE.gearChargeState], lE = pE ? XE(pE) : null;
      return (0, Ip.jsxs)("div", {
        className: CO()("Baf2JetArc", {
          Shown: mE.jetShown,
          Low: OE < .2,
          Warm: OE >= .2 && OE < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - OE)
        },
        "aria-hidden": !mE.jetShown,
        children: [(0, Ip.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Ip.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: xL,
            pathLength: 100
          }), (0, Ip.jsx)("path", {
            className: "Baf2JetArcFill",
            d: xL,
            pathLength: 100
          })]
        }), (0, Ip.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * OE), "%"]
        }), lE && (0, Ip.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: lE
        })]
      })
    }

    function WL(EE) {
      let {
        gauge: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), uE = function(EE, mE) {
        switch (mE.gearPowerKind) {
          case "skyPack":
            return EE("buildAFactory2Game:gearSkyPack", {
              charge: mE.gearCharge,
              max: mE.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return EE("buildAFactory2Game:gearIslandDraw", {
              power: Om(mE.gearIslandPower),
              cost: Om(mE.gearCostPerUse)
            });
          case "barrier":
            return EE("buildAFactory2Game:gearBarrier", {
              shield: Math.round(mE.gearCharge),
              max: mE.gearChargeMax,
              power: Om(mE.gearIslandPower)
            });
          default:
            return null
        }
      }(XE, mE);
      return null === uE ? null : (0, Ip.jsx)(CL.g, {
        children: (0, Ip.jsx)("div", {
          className: CO()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === mE.gearChargeState || "outOfCharge" === mE.gearChargeState
          }),
          role: "status",
          children: uE
        })
      })
    }
    const xL = (() => {
      const EE = EE => {
        const mE = EE * Math.PI / 180;
        return `${(40*Math.cos(mE)).toFixed(2)} ${(40*Math.sin(mE)).toFixed(2)}`
      };
      return `M ${EE(160)} A 40 40 0 1 1 ${EE(380)}`
    })();
    class NL {
      constructor(EE) {
        this.onElement = EE, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Uc(EE) {
        let mE = EE.baf2LabelsReset || EE.baf2LabelsIsland !== this.island;
        mE && (this.labels.clear(), this.island = EE.baf2LabelsIsland);
        for (const [XE, uE, OE, pE, lE] of EE.baf2LabelsList) {
          const EE = `${XE},${uE},${OE}`,
            UE = this.labels.get(EE);
          null === pE ? mE = this.labels.delete(EE) || mE : UE && UE.item === pE && (UE.count === lE || UE.count >= 0 && lE >= 0) ? UE.count !== lE && (UE.count = lE, this.writeCount(EE, lE)) : (this.labels.set(EE, {
            key: EE,
            pos: [XE, uE, OE],
            item: pE,
            count: lE
          }), this.writeCount(EE, lE), mE = !0)
        }
        if (this.changes++, mE) {
          this.snapshot = [...this.labels.values()];
          for (const EE of this.listeners) EE()
        }
      }
      bindCount(EE) {
        const mE = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${EE}`;
        let XE = this.countRefs.get(mE);
        return XE || (XE = XE => {
          var uE, OE;
          XE ? (this.countElements.set(mE, XE), this.writeCount(EE, null !== (uE = null === (OE = this.labels.get(EE)) || void 0 === OE ? void 0 : OE.count) && void 0 !== uE ? uE : -1)) : (this.countElements.delete(mE), this.countRefs.delete(mE))
        }, this.countRefs.set(mE, XE)), XE
      }
      setCountWords(EE) {
        this.countWords = EE;
        for (const [mE, XE] of this.labels) this.writePart(`words|${mE}`, EE(XE.count), XE.count)
      }
      writeCount(EE, mE) {
        this.writePart(`bare|${EE}`, Up(mE), mE), this.countElements.has(`words|${EE}`) && this.writePart(`words|${EE}`, this.countWords(mE), mE)
      }
      writePart(EE, mE, XE) {
        const uE = this.countElements.get(EE);
        if (!uE || XE < 0) return;
        const OE = uE.firstChild;
        OE && 3 === OE.nodeType && !OE.nextSibling ? OE.nodeValue !== mE && (OE.nodeValue = mE) : uE.textContent !== mE && (uE.textContent = mE)
      }
      list() {
        return this.snapshot
      }
      at(EE) {
        return this.labels.get(`${EE[0]},${EE[1]},${EE[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      bind(EE) {
        let mE = this.refs.get(EE);
        return mE || (mE = mE => {
          const XE = this.elements.get(EE);
          var uE, OE;
          XE && (null === (uE = this.onElement) || void 0 === uE || uE.call(this, XE, !1));
          mE ? (this.elements.set(EE, mE), null === (OE = this.onElement) || void 0 === OE || OE.call(this, mE, !0)) : (this.elements.delete(EE), this.refs.delete(EE))
        }, this.refs.set(EE, mE)), mE
      }
      onAfterRender(EE, mE, XE, uE) {
        for (const OE of this.snapshot) {
          const pE = this.elements.get(OE.key);
          if (!pE) continue;
          if (uE(OE.key)) {
            (0, gc.h)(pE, !0);
            continue
          }
          const lE = (0, Gc.c)(pE, EE, mE, OE.pos, 1.1, 24);
          lE && XE.add(lE, pE, 0, !1)
        }
      }
    }
    const FL = (0, uE.memo)((function(EE) {
        let {
          item: mE
        } = EE;
        return (0, Ip.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Ip.jsx)(AO.e, {
            itemName: mE,
            amount: 0
          })
        })
      })),
      wL = (0, uE.memo)((function(EE) {
        let {
          label: mE,
          bindRef: XE,
          countRef: uE,
          wordsRef: OE
        } = EE;
        return (0, Ip.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: XE,
          hidden: !0,
          children: [(0, Ip.jsx)(FL, {
            item: mE.item
          }), mE.count >= 0 && (0, Ip.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Ip.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: OE
            }), (0, Ip.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: uE
            })]
          })]
        })
      })),
      GL = (0, uE.memo)((function(EE) {
        let {
          store: mE
        } = EE;
        const {
          t: XE
        } = (0, MO.F)(), [OE, pE] = (0, uE.useState)((() => mE.list()));
        return (0, uE.useEffect)((() => (pE(mE.list()), mE.subscribe((() => {
          pE(mE.list())
        })))), [mE]), (0, uE.useEffect)((() => {
          mE.setCountWords((EE => XE("buildAFactory2Game:labelSiloCount", {
            count: Up(EE)
          })))
        }), [mE, XE]), (0, Ip.jsx)("div", {
          className: "Baf2IslandLabels",
          children: OE.map((EE => -2 === EE.count ? null : (0, Ip.jsx)(wL, {
            label: EE,
            bindRef: mE.bind(EE.key),
            countRef: mE.bindCount(EE.key),
            wordsRef: mE.bindCount(EE.key, "words")
          }, EE.key)))
        })
      })),
      vL = {
        read: () => !0,
        write: () => {}
      };

    function nL(EE) {
      return `${EE[0]},${EE[1]},${EE[2]}`
    }

    function VL(EE) {
      let [mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE] = EE;
      const LE = void 0 === IE || void 0 === cE ? function(EE) {
        return [Math.floor((EE - 1) / 2), 0]
      }(pE) : [IE, cE];
      return {
        kind: 0 === DE ? "reactor" : "battery",
        box: BX([mE, XE, uE], OE, pE, lE, UE, LE),
        formed: 1 === qE,
        level: CE
      }
    }
    class YL {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vL;
        this.guideSetting = EE, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = EE.read()
      }
      Uc(EE) {
        var mE;
        const XE = new Map;
        for (const uE of EE.baf2RxPlanList) {
          const EE = VL(uE);
          XE.set(nL(EE.box.ctrl), EE)
        }
        this.plans = XE, this.layouts = new Map((null !== (mE = EE.baf2RxLayouts) && void 0 !== mE ? mE : []).map((EE => {
          let [mE, XE, uE, OE] = EE;
          return [nL([mE, XE, uE]), OE]
        }))), this.predicted.clear(), EE.baf2RxFormedAt && (this.formed = {
          ctrl: EE.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const uE of [...this.startersOff]) {
          const EE = XE.get(uE);
          EE && !EE.formed || this.startersOff.delete(uE)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((EE => this.planByKey(EE)))
      }
      planAt(EE) {
        return this.planByKey(nL(EE))
      }
      predictSize(EE, mE) {
        this.predicted.set(nL(EE), mE), this.changed()
      }
      unpredict(EE) {
        this.predicted.delete(nL(EE)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(EE) {
        var mE;
        const XE = nL(EE);
        return this.predicted.has(XE) ? null : null !== (mE = this.layouts.get(XE)) && void 0 !== mE ? mE : null
      }
      showsStarter(EE) {
        return !this.startersOff.has(nL(EE))
      }
      setStarter(EE, mE) {
        const XE = nL(EE);
        mE ? this.startersOff.delete(XE) : this.startersOff.add(XE), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(EE) {
        this.guide = EE, this.guideSetting.write(EE), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(EE) {
        const mE = this.plans.get(EE);
        if (!mE) return null;
        const XE = this.predicted.get(EE);
        return XE ? {
          ...mE,
          box: KX(mE.box, mE.kind, XE[0], XE[1], XE[2])
        } : mE
      }
      changed() {
        this.version++;
        for (const EE of this.listeners) EE()
      }
    }
    var kL = XE(939),
      rL = XE(64422);

    function ZL(EE, mE) {
      const XE = EE.w - 2,
        uE = EE.d - 2;
      return 1 === function(EE, mE, XE, uE) {
        const [OE, pE, lE] = EE;
        if (Number(OE <= 2) + Number(pE <= 2) + Number(lE <= 2) >= 2) return function(EE, mE, XE) {
          return (EE + mE + XE) % 2 === 0 ? 1 : 3
        }(mE, XE, uE);
        const [UE, DE] = OE >= pE && OE >= lE ? [XE, uE] : pE >= lE ? [mE, uE] : [mE, XE];
        return UE % 2 === 0 && DE % 2 === 0 ? 1 : 3
      }([XE, EE.h - 2, uE], mE % XE, Math.floor(mE / (XE * uE)), Math.floor(mE / XE) % uE) ? "rod" : "channel"
    }

    function dL(EE, mE, XE) {
      if ("reactor" !== EE.kind || EE.formed || !mE) return !1;
      const uE = xX(EE.box);
      for (let OE = 0; OE < uE; OE++) {
        const EE = XE(OE);
        if (null !== EE && TX(EE)) return !1
      }
      return !0
    }

    function aL(EE, mE, XE, uE, OE) {
      var pE;
      let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const UE = nX(EE.box, mE),
        DE = rX(EE.kind, UE, XE);
      if ("wrong" === DE || "blocked" === DE) return "wrong";
      if (!OE) return null;
      if ("inside" === UE && "reactor" === EE.kind && "Air" === yX(XE)) {
        if (null !== lE) {
          var qE;
          const XE = RI[BI(lE, VX(EE.box, mE))];
          return XE && null !== (qE = lD(XE)) && void 0 !== qE ? qE : null
        }
        if (uE) return ZL(EE.box, VX(EE.box, mE))
      }
      if ("missing" !== DE) return null;
      const CE = ZX(EE.kind, UE);
      return null === CE ? null : null !== (pE = lD(CE)) && void 0 !== pE ? pE : null
    }
    const tL = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function EM(EE, mE, XE) {
      const uE = XE => {
        const uE = mE(GX(EE.box, XE));
        return null !== uE && function(EE, mE) {
          return "reactor" !== EE.kind || mE !== FX(EE.box) && "inside" !== nX(EE.box, mE)
        }(EE, XE) && "ok" !== rX(EE.kind, nX(EE.box, XE), uE)
      };
      if (XE) {
        const pE = vX(EE.box, [Math.floor(XE[0]), Math.floor(XE[1]), Math.floor(XE[2])]);
        if (pE >= 0 && (uE(pE) || (OE = pE, "reactor" === EE.kind && "inside" === nX(EE.box, OE) && "Air" === mE(GX(EE.box, OE))))) return pE
      }
      var OE;
      const pE = xX(EE.box);
      for (let lE = 0; lE < pE; lE++)
        if (uE(lE)) return lE;
      return -1
    }

    function mM(EE, mE) {
      return Math.floor(mE / (EE.w * EE.d))
    }

    function XM(EE, mE, XE) {
      return XE >= 0 && mM(EE, mE) > mM(EE, XE)
    }

    function uM(EE, mE) {
      return mE >= 0 && EE.h >= 3 && mM(EE, mE) === EE.h - 1
    }

    function OM(EE) {
      const mE = yX(EE);
      return mE === qX || "Collider" === mE || "Laser" === mE || mE.startsWith("_Collider ")
    }

    function pM(EE, mE, XE, uE) {
      if (uE(EE)) return null;
      if (!tL.every((mE => {
          let [uE, OE, pE] = mE;
          const lE = XE([EE[0] + uE, EE[1] + OE, EE[2] + pE]);
          return null !== lE && !SX("reactor", lE) && "reactor" !== bX(lE)
        }))) return null;
      const OE = iX("reactor").min,
        pE = BX([EE[0], EE[1], EE[2]], function(EE, mE) {
          const XE = mE[0] - (EE[0] + .5),
            uE = mE[2] - (EE[2] + .5);
          return Math.abs(XE) >= Math.abs(uE) ? XE >= 0 ? 2 : 4 : uE >= 0 ? 1 : 3
        }(EE, mE), OE, OE, OE, fX("reactor", OE)),
        lE = FX(pE);
      let UE = !0;
      for (let DE = 0; DE < xX(pE) && UE; DE++) {
        if (DE === lE) continue;
        const EE = GX(pE, DE),
          mE = XE(EE);
        UE = !uE(EE) && (null === mE || !OM(mE))
      }
      return {
        box: pE,
        fits: UE
      }
    }
    const lM = pD,
      UM = "baf2Goal",
      DM = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      qM = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      CM = .4;

    function IM(EE, mE) {
      let [XE, uE, OE] = EE;
      const pE = (0, rL.s)([XE - .02, uE - .02, OE - .02], [XE + 1.02, uE + 1.02, OE + 1.02], .07);
      return mE && (pE.push([
        [XE + .5, uE + 1 + .7, OE + .5],
        [.08, 1.4, .08]
      ]), pE.push([
        [XE + .5, uE + 1 + 1.4 + .2, OE + .5],
        [CM, CM, CM]
      ])), pE
    }

    function cM(EE, mE) {
      let [XE, uE, OE] = mE;
      return EE.isBlockInLoadedChunk(XE, uE, OE) ? EE.blockIdToBlockName(EE.getBlockId(XE, uE, OE)) : null
    }
    let LM = null;
    const MM = new Set;
    let eM = null;

    function AM(EE) {
      LM = EE;
      for (const mE of MM) mE(EE)
    }
    class PM {
      constructor(EE) {
        var mE;
        this.plans = EE, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (mE = EE => {
          var mE, XE;
          this.setGoal(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.goal) && void 0 !== mE ? mE : null, null !== (XE = null === EE || void 0 === EE ? void 0 : EE.startsBattery) && void 0 !== XE && XE)
        }, eM ??= [TO.n.subscribe("setDirectionArrow", (EE => {
          let {
            id: mE,
            position: XE,
            text: uE
          } = EE;
          mE === UM && AM({
            goal: [Math.floor(XE[0]), Math.floor(XE[1]), Math.floor(XE[2])],
            startsBattery: JSON.stringify(null !== uE && void 0 !== uE ? uE : null).includes("arrowStartBattery")
          })
        })), TO.n.subscribe("clearDirectionArrow", (EE => {
          let {
            id: mE
          } = EE;
          null !== mE && mE !== UM || AM(null)
        }))], MM.add(mE), mE(LM), () => {
          MM.delete(mE)
        })
      }
      onAfterRender(EE, mE) {
        const XE = performance.now();
        if (this.cues.length > 0) {
          const mE = .55 + .45 * Math.sin(XE / 1100 * Math.PI * 2);
          for (const XE of this.cues) EE.setGameMesh(XE, {
            visibility: mE
          })
        }
        if (XE - this.lastCheckMs < 150) return;
        this.lastCheckMs = XE;
        const uE = this.plans.all().filter((EE => {
            const [XE, uE, OE] = EE.box.ctrl;
            return (!EE.formed || null !== this.plans.layoutOf(EE.box.ctrl)) && (XE - mE[0]) ** 2 + (uE - mE[1]) ** 2 + (OE - mE[2]) ** 2 <= 2304
          })),
          OE = function(EE, mE) {
            const XE = kL.f.hI,
              uE = new Map;
            for (const pE of mE) {
              const mE = GX(pE.box, 0),
                lE = GX(pE.box, xX(pE.box) - 1),
                UE = [Math.min(mE[0], lE[0]), Math.min(mE[1], lE[1]), Math.min(mE[2], lE[2])].map((EE => Math.floor(EE / XE))),
                DE = [Math.max(mE[0], lE[0]), Math.max(mE[1], lE[1]), Math.max(mE[2], lE[2])].map((EE => Math.floor(EE / XE)));
              for (let XE = UE[0]; XE <= DE[0]; XE++)
                for (let mE = UE[1]; mE <= DE[1]; mE++)
                  for (let pE = UE[2]; pE <= DE[2]; pE++) {
                    var OE;
                    uE.set(`${XE},${mE},${pE}`, null !== (OE = EE.getChunkVersion(XE, mE, pE)) && void 0 !== OE ? OE : -1)
                  }
            }
            return uE
          }(EE, uE);
        this.plans.getVersion() === this.storeVersion && (function(EE, mE) {
          if (EE.size !== mE.size) return !1;
          for (const [XE, uE] of EE)
            if (mE.get(XE) !== uE) return !1;
          return !0
        }(OE, this.chunkVersions) || XE - this.lastRescanMs < 600) || (this.lastRescanMs = XE, this.storeVersion = this.plans.getVersion(), this.chunkVersions = OE, this.redraw(EE, uE))
      }
      dispose(EE) {
        this.unwatch(), LM = null, this.clearMeshes(EE), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(EE, mE) {
        var XE;
        (null === EE || void 0 === EE ? void 0 : EE.join()) === (null === (XE = this.goal) || void 0 === XE ? void 0 : XE.join()) && mE === this.startsBattery || (this.goal = EE, this.startsBattery = mE, this.storeVersion = -1)
      }
      redraw(EE, mE) {
        const XE = mE => cM(EE, mE),
          uE = new Map,
          OE = [],
          pE = this.plans.guideOn();
        for (const qE of mE) {
          const EE = pE && dL(qE, this.plans.showsStarter(qE.box.ctrl), (EE => XE(GX(qE.box, EE)))),
            mE = "reactor" === qE.kind ? this.plans.layoutOf(qE.box.ctrl) : null,
            lE = pE && !qE.formed ? EM(qE, XE, this.goal) : -1;
          lE >= 0 && OE.push([GX(qE.box, lE), uM(qE.box, lE)]);
          const UE = xX(qE.box);
          for (let OE = 0; OE < UE; OE++) {
            const UE = GX(qE.box, OE),
              DE = XE(UE),
              CE = null === DE ? null : aL(qE, OE, DE, EE, pE, mE);
            if (null !== CE) {
              const EE = "wrong" !== CE && XM(qE.box, OE, lE),
                mE = EE ? `${CE}Dim` : CE;
              let XE = uE.get(mE);
              XE || (XE = {
                draw: {
                  ghost: CE,
                  dim: EE
                },
                list: []
              }, uE.set(mE, XE)), XE.list.push(UE)
            }
          }
        }
        if (pE && this.startsBattery && this.goal) {
          const [EE, mE, OE] = this.goal, pE = [];
          for (const [uE, lE, UE] of DM) {
            const DE = [EE + uE, mE + lE, OE + UE];
            "Air" === XE(DE) && pE.push(DE)
          }
          if (pE.length > 0) {
            var lE;
            const EE = null !== (lE = uE.get("cell")) && void 0 !== lE ? lE : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            EE.list.push(...pE), uE.set("cell", EE)
          }
        }
        const UE = [...uE.keys()].sort(),
          DE = [...UE.map((EE => `${EE}:${uE.get(EE).list.join(";")}`)), `cue:${OE.join(";")}`].join("|");
        if (DE !== this.shownKey) {
          this.shownKey = DE, this.clearMeshes(EE);
          for (const mE of UE) {
            const {
              draw: XE,
              list: OE
            } = uE.get(mE);
            this.meshes.push(this.build(EE, XE, OE))
          }
          for (const [mE, XE] of OE) this.cues.push((0, rL.l)(EE, IM(mE, XE), qM))
        }
      }
      build(EE, mE, XE) {
        let {
          ghost: uE,
          dim: OE
        } = mE;
        const {
          size: pE,
          colour: lE,
          alpha: UE
        } = lM[uE], DE = XE[0], qE = [], CE = [];
        for (const [IE, cE, LE] of XE)(0, rL.h)(qE, CE, [IE - DE[0] + .5, cE - DE[1] + .5, LE - DE[2] + .5], [pE, pE, pE]);
        return EE.createGameMesh({
          positions: qE,
          indices: CE
        }, {
          rgb: lE,
          alpha: UE * (OE ? .3 : 1)
        }, DE)
      }
      clearMeshes(EE) {
        for (const mE of [...this.meshes, ...this.cues]) EE.disposeGameMesh(mE);
        this.meshes = [], this.cues = []
      }
    }
    const oM = [.56, .83, 1],
      JM = [1, .3, .25];
    class TM {
      constructor(EE) {
        this.plans = EE, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(EE, mE, XE) {
        var uE;
        const OE = performance.now();
        if (OE - this.lastCheckMs < 150) return;
        this.lastCheckMs = OE;
        const pE = mE => cM(EE, mE),
          lE = null === (uE = EE.GV(mE)) || void 0 === uE ? void 0 : uE.name,
          UE = lE && "Reactor Frame" === yX(lE) ? EE.getTargetedBlock() : null,
          DE = UE ? [UE.GK[0], UE.GK[1], UE.GK[2]] : null,
          qE = null !== DE && "Air" === pE(DE) && DE.every(((EE, mE) => Math.abs(EE + .5 - XE[mE]) <= 8)) ? pM(DE, XE, pE, (EE => this.inPlan(EE))) : null,
          CE = qE ? `${qE.box.ctrl.join()}|${qE.box.rot}|${qE.fits}` : "";
        CE !== this.shownKey && this.show(EE, CE, qE)
      }
      dispose(EE) {
        this.clear(EE), this.shownKey = ""
      }
      inPlan(EE) {
        return this.plans.all().some((mE => vX(mE.box, EE) >= 0))
      }
      show(EE, mE, XE) {
        if (this.clear(EE), this.shownKey = mE, !XE) return;
        const {
          box: uE,
          fits: OE
        } = XE, pE = OE ? oM : JM, {
          lo: lE,
          hi: UE
        } = cD(uE);
        this.meshes.push((0, rL.l)(EE, (0, rL.s)(lE, UE, .05), {
          rgb: pE,
          alpha: 1
        }));
        const DE = [],
          qE = GX(uE, 0)[1];
        for (let CE = 0; CE < uE.w * uE.d; CE++) {
          const [EE, , mE] = GX(uE, CE);
          DE.push([
            [EE + .5, qE + .02 + .01, mE + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, rL.l)(EE, DE, {
          rgb: pE,
          alpha: .25
        }))
      }
      clear(EE) {
        for (const mE of this.meshes) EE.disposeGameMesh(mE);
        this.meshes = []
      }
    }
    const yM = "buildAFactory2Game:";

    function bM(EE, mE, XE) {
      const uE = EE => {
          const [XE, uE, OE] = EE.box.ctrl;
          return XE === mE[0] && uE === mE[1] && OE === mE[2]
        },
        OE = EE.find((EE => uE(EE) || vX(EE.box, mE) >= 0));
      if (!OE) return null;
      const pE = function(EE, mE, XE) {
        const {
          w: uE,
          h: OE,
          d: pE
        } = EE.box, lE = "reactor" === EE.kind ? `${yM}rxTitle` : `${yM}batTitle`;
        if (EE.formed) return {
          key: `${yM}lookPlanFormed`,
          kindKey: lE,
          w: uE,
          h: OE,
          d: pE,
          count: 0
        };
        let UE = 0,
          DE = 0;
        for (let CE = 0; CE < xX(EE.box); CE++) {
          const mE = XE(GX(EE.box, CE)),
            uE = null === mE ? "ok" : rX(EE.kind, nX(EE.box, CE), mE);
          UE += "missing" === uE ? 1 : 0, DE += "wrong" === uE || "blocked" === uE ? 1 : 0
        }
        const qE = function(EE, mE, XE) {
          if (mE < 0 || null === XE) return;
          const uE = nX(EE.box, mE),
            OE = rX(EE.kind, uE, XE);
          return "blocked" === OE ? `${yM}lookWhy_blocked` : "wrong" === OE ? "ctrl" === uE ? `${yM}lookWhy_ctrl` : `${yM}lookWhy_reactor_${uE}` : void 0
        }(EE, vX(EE.box, mE), XE([mE[0], mE[1], mE[2]]));
        if (UE > 0) return {
          key: `${yM}lookPlanToBuild`,
          kindKey: lE,
          w: uE,
          h: OE,
          d: pE,
          count: UE,
          why: qE
        };
        if (DE > 0) return {
          key: `${yM}lookPlanTakeOut`,
          kindKey: lE,
          w: uE,
          h: OE,
          d: pE,
          count: DE,
          why: qE
        };
        return {
          key: "reactor" === EE.kind ? `${yM}lookPlanNoRods` : `${yM}lookPlanDone`,
          kindKey: lE,
          w: uE,
          h: OE,
          d: pE,
          count: 0
        }
      }(OE, mE, XE);
      return "reactor" === OE.kind && uE(OE) ? {
        ...pE,
        ctrl: !0
      } : pE
    }

    function HM(EE, mE) {
      return EE === mE || null !== EE && null !== mE && EE.key === mE.key && EE.kindKey === mE.kindKey && EE.w === mE.w && EE.h === mE.h && EE.d === mE.d && EE.count === mE.count && EE.why === mE.why && EE.ctrl === mE.ctrl
    }

    function hM() {
      return performance.now()
    }
    class jM {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hM;
        this.now = EE, this.sentAt = void 0, this.sentAt = EE()
      }
      answered() {
        return this.age() > bO.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class zM {
      constructor() {
        this.echoes = []
      }
      add(EE) {
        this.echoes = this.echoes.filter((EE => !EE.answered())), this.echoes.push(EE)
      }
      answered() {
        var EE, mE;
        return null === (EE = null === (mE = this.echoes.at(-1)) || void 0 === mE ? void 0 : mE.answered()) || void 0 === EE || EE
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((EE => EE.answered()))
      }
      age() {
        var EE, mE;
        return null !== (EE = null === (mE = this.echoes.at(-1)) || void 0 === mE ? void 0 : mE.age()) && void 0 !== EE ? EE : null
      }
      clear() {
        this.echoes = []
      }
    }
    class QM {
      constructor(EE) {
        this.send = EE, this.value = null, this.sent = null, this.echoes = new zM, this.down = !1, this.timer = null
      }
      shown(EE) {
        return null === this.value ? EE : this.down || this.value !== this.sent ? this.value : EE === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), EE) : this.value
      }
      pendingFor(EE) {
        return null !== this.value && this.value === this.sent && EE !== this.value ? this.echoes.age() : null
      }
      assume(EE, mE) {
        this.disarm(), this.down = !1, this.value = EE, this.sent = EE, this.echoes.clear(), this.echoes.add(mE)
      }
      press() {
        this.down = !0
      }
      drag(EE) {
        this.value = EE, this.arm(this.down ? 1e3 : 400)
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
      arm(EE) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), EE)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class SM {
      constructor() {
        this.pending = new Map
      }
      set(EE, mE, XE) {
        var uE;
        const OE = null !== (uE = this.pending.get(EE)) && void 0 !== uE ? uE : {
          on: mE,
          echoes: new zM
        };
        OE.on = mE, OE.echoes.add(XE), this.pending.set(EE, OE)
      }
      shown(EE) {
        let mE = EE;
        for (const [XE, {
            on: uE,
            echoes: OE
          }] of this.pending) 0 !== (EE & XE) === uE && OE.agreeCounts() || OE.answered() ? this.pending.delete(XE) : mE = uE ? mE | XE : mE & ~XE;
        return mE
      }
      pendingMask() {
        let EE = 0;
        for (const mE of this.pending.keys()) EE |= mE;
        return EE
      }
      pendingFor(EE) {
        let mE = null;
        for (const [uE, {
            on: OE,
            echoes: pE
          }] of this.pending) {
          if (void 0 !== EE && 0 !== (EE & uE) === OE) continue;
          const lE = pE.age();
          var XE;
          if (null !== lE) mE = Math.max(null !== (XE = mE) && void 0 !== XE ? XE : 0, lE)
        }
        return mE
      }
      clear() {
        this.pending.clear()
      }
    }
    class iM {
      constructor() {
        this.dims = null, this.echoes = new zM, this.unmet = null
      }
      shown(EE) {
        var mE;
        return this.dims && (sM(this.dims, EE) && this.echoes.agreeCounts() || this.echoes.answered()) && (sM(this.dims, EE) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (mE = this.dims) && void 0 !== mE ? mE : EE
      }
      takeUnmet() {
        const EE = this.unmet;
        return this.unmet = null, EE
      }
      set(EE, mE) {
        this.dims = EE, this.echoes.add(mE)
      }
      pendingFor(EE) {
        return null === this.dims || EE && sM(this.dims, EE) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function sM(EE, mE) {
      return EE[0] === mE[0] && EE[1] === mE[1] && EE[2] === mE[2]
    }
    class RM {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hM;
        this.now = EE, this.taps = new Map
      }
      tap(EE, mE, XE) {
        return !this.busy(EE) && (this.taps.set(EE, {
          at: this.now(),
          done: mE
        }), XE(), !0)
      }
      settle(EE) {
        for (const [mE, XE] of [...this.taps]) XE.done(EE) && this.taps.delete(mE)
      }
      busy(EE) {
        const mE = this.taps.get(EE);
        return !!mE && (!(this.now() - mE.at >= bO.d) || (this.taps.delete(EE), !1))
      }
      busyIds() {
        const EE = new Set;
        for (const mE of [...this.taps.keys()]) this.busy(mE) && EE.add(mE);
        return EE
      }
      clear() {
        this.taps.clear()
      }
    }

    function BM() {
      return performance.now()
    }

    function fM(EE) {
      const mE = EE.baf2RxNeed.map((EE => {
        let [mE, XE] = EE;
        return [mE, XE]
      }));
      return JSON.stringify([EE.baf2RxFormed, mE, EE.baf2RxBad, EE.baf2RxCells])
    }

    function KM(EE, mE) {
      const XE = 0 !== (mE & BE),
        uE = 0 !== (EE.baf2RxFlags & BE);
      return !XE || uE || "running" !== EE.baf2RxState && "idle" !== EE.baf2RxState ? !XE && uE && "scram" === EE.baf2RxState && EE.baf2RxFuel > 0 ? "idle" : EE.baf2RxState : "scram"
    }

    function gM(EE) {
      return JSON.stringify([EE.baf2BatFormed, EE.baf2BatNeed, EE.baf2BatBad])
    }

    function WM(EE) {
      return EE.join(",")
    }
    class xM {
      constructor() {
        this.listeners = new Set
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      notify() {
        for (const EE of this.listeners) EE()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class NM {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(EE, mE) {
        this.lastAt = EE, this.lastUntil = EE + mE
      }
      answered(EE) {
        return this.lastAt >= EE || EE < this.lastUntil
      }
    }
    class FM {
      constructor(EE, mE) {
        this.send = EE, this.now = mE, this.hold = new iM, this.picked = null, this.notTaken = null
      }
      shown(EE) {
        const mE = this.hold.shown(EE);
        if (this.hold.takeUnmet() && this.picked) {
          var XE;
          const {
            plans: mE,
            ctrl: uE,
            at: OE
          } = this.picked;
          this.picked = null, mE.unpredict(uE), null === (XE = this.notTaken) || void 0 === XE || XE.call(this, EE, OE)
        }
        return mE
      }
      pendingFor(EE) {
        return this.hold.pendingFor(EE)
      }
      gL(EE, mE, XE) {
        EE.predictSize(mE, XE), this.picked = {
          plans: EE,
          ctrl: mE,
          at: this.now()
        }, this.send(RE(mE, "plan", ...XE)), this.hold.set(XE, new jM(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class wM {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : BM;
        this.plans = EE, this.readInterior = mE, this.sendRequest = XE, this.now = uE, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new SM, this.throttle = void 0, this.oneShots = void 0, this.listeners = new xM, this.redraw = null, this.size = new FM(XE, uE), this.oneShots = new RM(uE), this.throttle = new QM((EE => this.sendEchoed("throttle", EE)))
      }
      set(EE) {
        !EE.baf2RxOpen && this.raw && WM(this.raw.baf2RxAt) === WM(EE.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(EE), this.DI(EE)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(EE) {
        this.size.notTaken = EE
      }
      resize(EE) {
        this.raw && (this.size.gL(this.plans, this.raw.baf2RxAt, EE), this.DI(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const EE = this.raw.baf2RxAt;
        this.plans.setStarter(EE, !this.plans.showsStarter(EE)), this.DI(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.DI(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.DI(this.raw)
      }
      send(EE) {
        if (this.raw) {
          for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
          this.sendRequest(RE(this.raw.baf2RxAt, EE, ...XE))
        }
      }
      tap(EE, mE) {
        this.raw && this.oneShots.tap(EE, function(EE, mE) {
          if ("start" === EE) return EE => 0 === (EE.baf2RxFlags & BE);
          if ("odConfirm" === EE) return EE => 0 !== (EE.baf2RxFlags & fE);
          const XE = fM(mE);
          return EE => fM(EE) !== XE
        }(EE, this.raw), mE) && ("start" === EE && (this.startedAt = this.now()), this.DI(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(BE, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(EE, mE) {
        if (!this.raw) return;
        const XE = EE === BE ? this.sendEchoed(mE ? "scram" : "start") : this.sendEchoed("od", mE ? 1 : 0);
        this.flags.set(EE, mE, XE), mE && EE === BE && this.throttle.assume(0, XE), this.DI(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(EE) {
        this.throttle.drag(EE), this.raw && this.DI(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.DI(this.raw)
      }
      subscribe(EE) {
        return this.listeners.subscribe(EE)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(EE) {
        for (var mE = arguments.length, XE = new Array(mE > 1 ? mE - 1 : 0), uE = 1; uE < mE; uE++) XE[uE - 1] = arguments[uE];
        return this.sendRequest(RE(this.raw.baf2RxAt, EE, ...XE)), new jM(this.now)
      }
      DI(EE) {
        var mE;
        this.raw = EE;
        const XE = this.flags.shown(EE.baf2RxFlags),
          uE = {
            ...EE,
            baf2RxFlags: XE,
            baf2RxTarget: this.throttle.shown(EE.baf2RxTarget),
            baf2RxState: KM(EE, XE)
          },
          OE = this.size.shown(uE.baf2RxDims),
          pE = this.throttle.pendingFor(),
          lE = [this.throttle.pendingFor(EE.baf2RxTarget), this.flags.pendingFor(EE.baf2RxFlags), this.size.pendingFor(EE.baf2RxDims)].some((EE => null !== EE)),
          UE = this.oneShots.busyIds(),
          DE = uE.baf2RxAt;
        let qE, CE, IE = null,
          cE = [Math.max(0, OE[0] - 2), Math.max(0, OE[1] - 2), Math.max(0, OE[2] - 2)];
        if (uE.baf2RxFormed) {
          const [EE, mE, XE] = uE.baf2RxDims;
          cE = [Math.max(0, EE - 2), Math.max(0, mE - 2), Math.max(0, XE - 2)], qE = Array.from(uE.baf2RxCells, Number), CE = `${cE.join(",")}:${uE.baf2RxCells}`
        } else {
          var LE;
          const EE = null === (LE = this.plans.planAt(DE)) || void 0 === LE ? void 0 : LE.box,
            mE = EE ? KX(EE, "reactor", ...OE) : BX(DE, 1, ...OE, fX("reactor", OE[0])),
            XE = this.readInterior(mE);
          IE = fU(cE, XE), qE = XE, CE = `${cE.join(",")}:${XE.join("")}`
        }(null === (mE = this.looksOf) || void 0 === mE ? void 0 : mE.key) !== CE && (this.looksOf = {
          key: CE,
          looks: FU(cE, qE)
        }), this.view = {
          status: uE,
          dims: OE,
          plan: IE,
          inner: cE,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(DE),
          odConfirmed: this.odConfirmed || 0 !== (uE.baf2RxFlags & FE),
          guide: this.plans.guideOn(),
          throttlePending: null !== pE,
          pendingFlags: this.flags.pendingMask(),
          busy: UE,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (lE || UE.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.DI(this.raw)
        }), 250))
      }
    }
    class GM {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : BM;
        this.plans = EE, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new xM, this.redraw = null, this.size = new FM(mE, XE), this.oneShots = new RM(XE)
      }
      set(EE) {
        !EE.baf2BatOpen && this.view && WM(this.view.status.baf2BatAt) === WM(EE.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(EE), this.DI(EE)
      }
      tap(EE, mE) {
        if (!this.view) return;
        const XE = gM(this.view.status);
        this.oneShots.tap(EE, (EE => gM(EE) !== XE), mE) && this.DI(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(EE) {
        this.size.notTaken = EE
      }
      resize(EE) {
        this.view && (this.size.gL(this.plans, this.view.status.baf2BatAt, EE), this.DI(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.DI(this.view.status)
      }
      subscribe(EE) {
        return this.listeners.subscribe(EE)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      DI(EE) {
        const mE = this.size.shown(EE.baf2BatDims),
          XE = this.oneShots.busyIds();
        this.view = {
          status: EE,
          dims: mE,
          capacity: mD(mE, EE.baf2BatDims) ? EE.baf2BatCapacity : vU(...mE),
          guide: this.plans.guideOn(),
          busy: XE
        }, this.listeners.notify(), XE.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.DI(this.view.status)
        }), 250))
      }
    }
    const vM = "buildAFactory2Game:";

    function nM() {
      var EE;
      const mE = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!mE) return null;
      const XE = mE.querySelector(".ExitButton");
      return function(EE, mE) {
        const XE = mE ? mE.left - 8 : EE.right;
        return {
          left: EE.left,
          top: EE.top,
          width: Math.max(0, XE - EE.left),
          height: EE.height
        }
      }(mE.getBoundingClientRect(), null !== (EE = null === XE || void 0 === XE ? void 0 : XE.getBoundingClientRect()) && void 0 !== EE ? EE : null)
    }
    const VM = (0, uE.memo)((function(EE) {
      let {
        store: mE
      } = EE;
      const {
        t: XE
      } = (0, MO.F)(), [OE, pE] = (0, uE.useState)((() => mE.get())), [lE, UE] = (0, uE.useState)((() => performance.now()));
      (0, uE.useEffect)((() => (pE(mE.get()), mE.subscribe((() => {
        pE(mE.get()), UE(performance.now())
      })))), [mE]);
      const {
        alarm: DE,
        boomAt: qE
      } = OE, CE = null !== DE && null !== DE.secs, [IE, cE] = (0, uE.useState)(null);
      (0, uE.useEffect)((() => {
        if (!CE) return;
        cE(nM());
        const EE = setInterval((() => {
          UE(performance.now()), cE(nM())
        }), 250);
        return () => {
          clearInterval(EE)
        }
      }), [CE]);
      const [LE, ME] = (0, uE.useState)(!1);
      return (0, uE.useEffect)((() => {
        if (qE === -1 / 0) return;
        ME(!0);
        const EE = setTimeout((() => {
          ME(!1)
        }), 1300);
        return () => {
          clearTimeout(EE)
        }
      }), [qE]), (0, Ip.jsxs)(Ip.Fragment, {
        children: [null !== DE && (0, Ip.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: XE(DE.hot ? `${vM}rxAlarmSiren` : `${vM}rxAlarmDamaged`, {
            amount: String(DE.damage)
          })
        }), null !== DE && null !== DE.secs && (0, Ip.jsx)("div", {
          className: IE ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== IE && void 0 !== IE ? IE : void 0,
          "aria-live": "assertive",
          children: XE(`${vM}rxAlarmCountdown`, {
            amount: String((eE = DE.secs, AE = lE - DE.receivedAt, Math.max(1, Math.ceil(eE - AE / 1e3))))
          })
        }), LE && (0, Ip.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var eE, AE
    }));
    class YM {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Uc(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const XE = EE.baf2RxAlarmAt.join(",");
        let uE = this.snapshot.boomAt;
        if (EE.baf2RxAlarmBoom) this.byReactor.delete(XE), uE = mE;
        else if (EE.baf2RxAlarmDamage <= 0) this.byReactor.delete(XE);
        else {
          var OE;
          this.byReactor.set(XE, {
            damage: EE.baf2RxAlarmDamage,
            secs: null !== (OE = EE.baf2RxAlarmSecs) && void 0 !== OE ? OE : null,
            hot: !0 === EE.baf2RxAlarmHot,
            receivedAt: mE
          })
        }
        this.DI(uE)
      }
      retain(EE) {
        let mE = !1;
        for (const XE of [...this.byReactor.keys()]) EE.has(XE) || (this.byReactor.delete(XE), mE = !0);
        mE && this.DI(this.snapshot.boomAt)
      }
      has(EE) {
        return this.byReactor.has(EE)
      }
      get() {
        return this.snapshot
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      DI(EE) {
        let mE = null;
        for (const XE of this.byReactor.values())(!mE || XE.damage > mE.damage) && (mE = XE);
        this.snapshot = {
          alarm: mE,
          boomAt: EE
        };
        for (const XE of this.listeners) XE()
      }
    }
    const kM = {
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

    function rM(EE) {
      return [EE[0], EE[1], EE[2]]
    }

    function ZM(EE) {
      return `${EE[0]},${EE[1]},${EE[2]}`
    }
    class dM {
      constructor(EE) {
        if (this.plans = EE, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var EE;
            return {
              active: this.glows.flatMap((EE => {
                let {
                  record: mE
                } = EE;
                return mE ? [mE] : []
              })),
              log: [...null !== (EE = this.devLog) && void 0 !== EE ? EE : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var EE;
        return null !== (EE = this.devLog) && void 0 !== EE ? EE : []
      }
      check(EE, mE, XE) {
        const uE = new Set(mE.map((EE => ZM(EE.box.ctrl))));
        for (const lE of function(EE, mE) {
            const XE = [],
              uE = new Map(EE);
            EE.clear();
            for (const OE of mE) {
              const mE = nL(OE.box.ctrl),
                pE = OE.formed ? OE.level : 0;
              EE.set(mE, pE), pE > 0 && 0 === uE.get(mE) && XE.push(OE)
            }
            return XE
          }(this.levels, this.plans.all())) uE.has(ZM(lE.box.ctrl)) && this.show(EE, lE, "on", XE);
        const OE = this.plans.lastFormed();
        if (null === OE || OE.receivedAt <= this.flashedAt) return null;
        this.flashedAt = OE.receivedAt;
        const pE = function(EE, mE) {
          var XE;
          const uE = nL(EE);
          return null !== (XE = mE.find((EE => nL(EE.box.ctrl) === uE))) && void 0 !== XE ? XE : null
        }(OE.ctrl, mE);
        return pE && this.show(EE, pE, "formed", XE), pE
      }
      fade(EE, mE) {
        0 !== this.glows.length && (this.glows = this.glows.filter((XE => {
          let {
            mesh: uE,
            glow: OE,
            startMs: pE,
            record: lE
          } = XE;
          const UE = (mE - pE) / kM[OE].ms;
          return UE >= 1 ? (EE.disposeGameMesh(uE), lE && (lE.endMs = mE), !1) : (EE.setGameMesh(uE, {
            visibility: "formed" === OE ? 1 - UE : Math.sin(Math.PI * UE)
          }), !0)
        })))
      }
      dispose(EE) {
        for (const {
            mesh: XE
          }
          of this.glows) EE.disposeGameMesh(XE);
        this.glows = [], this.levels.clear();
        const mE = "undefined" !== typeof window ? window : null;
        (null === mE || void 0 === mE ? void 0 : mE.baf2Glows) === this.devAccessor && delete mE.baf2Glows
      }
      show(EE, mE, XE, uE) {
        const {
          lo: OE,
          hi: pE
        } = cD(mE.box);
        let lE = null;
        this.devLog && (lE = {
          glow: XE,
          ctrl: rM(mE.box.ctrl),
          lo: rM(OE),
          hi: rM(pE),
          startMs: uE,
          endMs: null
        }, this.devLog.push(lE), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(EE, XE, (0, rL.s)(OE, pE, kM[XE].thick)),
          glow: XE,
          startMs: uE,
          record: lE
        })
      }
      build(EE, mE, XE) {
        const uE = (0, rL.l)(EE, XE, {
          rgb: kM[mE].colour,
          alpha: 1
        });
        return EE.setGameMesh(uE, {
          visibility: 0
        }), uE
      }
    }
    const aM = 1 / .6,
      tM = {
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
        blendMode: eU.c.Standard,
        soft: !0
      },
      Ee = {
        ...tM,
        size: [.25, .4],
        count: 2
      };

    function me(EE) {
      return {
        colours: [EE, EE],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: eU.c.Add,
        soft: !1
      }
    }
    const Xe = me([150, 225, 255]),
      ue = me([185, 145, 255]),
      Oe = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function pe(EE) {
      const mE = Hm[EE];
      return null === mE.fuelSlot || rm(mE) ? Oe.includes(EE) ? ue : Xe : tM
    }
    const le = {
        kind: "smokePuff"
      },
      Ue = [.2, .025, .2];

    function De(EE, mE) {
      const [
        [XE, uE, OE],
        [pE, lE, UE]
      ] = EE.colours;
      return {
        texture: EE.soft ? le : "square_particle",
        capacity: mE,
        minLifeTime: EE.life[0] / aM,
        maxLifeTime: EE.life[1] / aM,
        minEmitPower: EE.power[0] * aM,
        maxEmitPower: EE.power[1] * aM,
        minSize: EE.size[0],
        maxSize: EE.size[1],
        emitRate: 0,
        gravity: [0, EE.lift * aM * aM, 0],
        dir1: [-EE.spread, 1, -EE.spread],
        dir2: [EE.spread, 1, EE.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [XE, uE, OE, EE.alpha],
          maxColor: [pE, lE, UE, EE.alpha]
        }, {
          timeFraction: 1,
          minColor: [XE, uE, OE, 0],
          maxColor: [pE, lE, UE, 0]
        }],
        blendMode: EE.blendMode
      }
    }
    class qe {
      constructor(EE) {
        this.fixed = EE, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(EE, mE, XE) {
        var uE;
        if (XE === this.lastFrame) return !1;
        this.lastFrame = XE;
        const OE = this.at;
        OE[0] = mE[0] + .5, OE[1] = mE[1] + 1.025, OE[2] = mE[2] + .5;
        const pE = null !== (uE = this.fixed) && void 0 !== uE ? uE : UE() ? Ee : tM;
        let lE = this.particles.get(pE);
        return lE || (lE = EE.createParticles(function(EE) {
          return De(EE, Math.ceil(12 * EE.count * EE.life[1]) + EE.count)
        }(pE), {
          pos: OE,
          half: Ue
        }), this.particles.set(pE, lE)), lE.moveTo(OE), lE.emit(pE.count), !0
      }
      dispose() {
        for (const EE of this.particles.values()) EE.stop();
        this.particles.clear()
      }
    }
    class Ce {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(EE) {
        this.indexed = !0;
        for (const mE of Pm) {
          const XE = pe(mE);
          for (let uE = 1; uE <= 4; uE++) {
            const OE = EE.blockNameToBlockId(`${mE}|meta|rot${uE}|Running`, !0);
            if (null === OE) continue;
            let pE = this.pufferIndexByStyle.get(XE);
            void 0 === pE && (pE = this.pufferList.push(new qe(XE === tM ? null : XE)) - 1, this.pufferIndexByStyle.set(XE, pE)), this.pufferIndexById[OE] = pE + 1
          }
        }
      }
      onAfterRender(EE, mE) {
        this.indexed || this.index(EE);
        const XE = performance.now(),
          uE = 0 === this.lastMs ? 0 : Math.min(XE - this.lastMs, 250) / 1e3;
        this.lastMs = XE, this.frame++, EE.particlesEnabled() ? (this.scan(EE, mE), this.puff(EE, uE)) : this.sources = []
      }
      dispose() {
        for (const EE of this.pufferList) EE.dispose();
        this.sources = [], this.found = []
      }
      scan(EE, mE) {
        0 === this.scanRow && (this.origin = [Math.floor(mE[0]) - 12, Math.floor(mE[1]) - 6, Math.floor(mE[2]) - 12]);
        const XE = Math.min(this.scanRow + 16, 325),
          [uE, OE, pE] = this.origin,
          lE = this.hits;
        lE.length = 0;
        for (let UE = this.scanRow; UE < XE; UE++) {
          const mE = uE + UE % 25,
            XE = OE + Math.floor(UE / 25);
          EE.scanBlocks(mE, XE, pE, mE + 1, XE + 1, pE + 25, this.pufferIndexById, lE)
        }
        for (let UE = 0; UE < lE.length; UE += 4) {
          const EE = lE[UE + 3];
          this.found.push({
            pos: [lE[UE], lE[UE + 1], lE[UE + 2]],
            TD: EE,
            puffer: this.pufferList[this.pufferIndexById[EE] - 1]
          })
        }
        this.scanRow = XE, 325 === XE && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(EE, mE) {
        const XE = this.sources.length;
        if (0 !== XE) {
          this.budget = Math.min(this.budget + Math.min(XE / 1.2, 12) * mE, 2);
          for (let mE = 0; mE < XE && this.budget >= 1; mE++) {
            const mE = this.sources[this.cursor % XE];
            this.cursor = (this.cursor + 1) % XE, EE.getBlockId(mE.pos[0], mE.pos[1], mE.pos[2]) === mE.TD && (mE.puffer.puff(EE, mE.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const Ie = {
        ...me([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ce = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Le(EE) {
      return 0 === EE.spots.length ? 0 : Math.min(1 * EE.level, 4)
    }

    function Me(EE) {
      return 0 === EE.glass.length ? 0 : Math.min(.75 * EE.level, 3)
    }

    function ee(EE) {
      return `${EE.ctrl.join(",")}:${EE.rot}:${EE.cu},${EE.cv}:${EE.w},${EE.h},${EE.d}`
    }

    function Ae(EE, mE) {
      const XE = mE.w - 2,
        uE = mE.h - 2,
        OE = mE.d - 2,
        pE = [];
      for (let lE = 0; lE < XE * uE * OE; lE++) {
        const UE = lE % XE,
          DE = Math.floor(lE / XE) % OE,
          qE = Math.floor(lE / (XE * OE));
        if (UE > 0 && UE < XE - 1 && DE > 0 && DE < OE - 1 && qE > 0 && qE < uE - 1) continue;
        const CE = GX(mE, YX(mE, lE)),
          IE = cM(EE, CE);
        if (null !== IE && "Fuel Rod" === yX(IE))
          for (const mE of ce) {
            const XE = [CE[0] + mE[0], CE[1] + mE[1], CE[2] + mE[2]];
            oe(EE, XE) && pE.push(Je(XE, mE))
          }
      }
      return pE
    }

    function Pe(EE, mE) {
      const {
        lo: XE,
        hi: uE
      } = cD(mE), OE = [];
      for (let pE = XE[0]; pE < uE[0]; pE++)
        for (let mE = XE[1]; mE < uE[1]; mE++) {
          const lE = pE === XE[0] || pE === uE[0] - 1 || mE === XE[1] || mE === uE[1] - 1 ? 1 : Math.max(1, uE[2] - 1 - XE[2]);
          for (let UE = XE[2]; UE < uE[2]; UE += lE) {
            const lE = [pE, mE, UE];
            if (!oe(EE, lE)) continue;
            const DE = pE === XE[0] ? ce[1] : pE === uE[0] - 1 ? ce[0] : UE === XE[2] ? ce[5] : UE === uE[2] - 1 ? ce[4] : mE === XE[1] ? ce[3] : ce[2];
            OE.push(Je(lE, DE))
          }
        }
      return OE
    }

    function oe(EE, mE) {
      const XE = cM(EE, mE);
      return null !== XE && "Reactor Glass" === yX(XE)
    }

    function Je(EE, mE) {
      return [
        [EE[0] + .5 + .55 * mE[0], EE[1] + .5 + .55 * mE[1], EE[2] + .5 + .55 * mE[2]],
        [0 === mE[0] ? .4 : .02, 0 === mE[1] ? .4 : .02, 0 === mE[2] ? .4 : .02]
      ]
    }
    class Te {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(EE, mE, XE, uE) {
        const OE = [],
          pE = new Set;
        for (const qE of mE) {
          var lE, UE, DE;
          const {
            box: mE
          } = qE;
          if ("reactor" !== qE.kind || qE.level <= 0 || (mE.ctrl[0] - XE[0]) ** 2 + (mE.ctrl[1] - XE[1]) ** 2 + (mE.ctrl[2] - XE[2]) ** 2 > 576) continue;
          const CE = ee(mE);
          pE.add(CE);
          let IE = this.spots.get(CE);
          if ((!IE || uE - IE.at > 3e3) && (IE = {
              at: uE,
              spots: Ae(EE, mE),
              glass: Pe(EE, mE)
            }, this.spots.set(CE, IE)), 0 === IE.spots.length && 0 === IE.glass.length) continue;
          const cE = this.sparking.find((EE => EE.key === CE));
          OE.push({
            key: CE,
            level: qE.level,
            spots: IE.spots,
            glass: IE.glass,
            budget: null !== (lE = null === cE || void 0 === cE ? void 0 : cE.budget) && void 0 !== lE ? lE : 0,
            cursor: null !== (UE = null === cE || void 0 === cE ? void 0 : cE.cursor) && void 0 !== UE ? UE : 0,
            glassBudget: null !== (DE = null === cE || void 0 === cE ? void 0 : cE.glassBudget) && void 0 !== DE ? DE : 0
          })
        }
        for (const qE of this.spots.keys()) pE.has(qE) || this.spots.delete(qE);
        this.sparking = OE
      }
      emit(EE, mE, XE) {
        var uE;
        if (0 === this.sparking.length || !EE.particlesEnabled() || XE === this.lastFrame) return;
        this.lastFrame = XE;
        let OE = 0,
          pE = 0;
        for (const ME of this.sparking) OE += Le(ME), pE += Me(ME);
        const lE = OE > 8 ? 8 / OE : 1,
          UE = pE > 6 ? 6 / pE : 1;
        let DE, qE = null,
          CE = null;
        for (const ME of this.sparking) ME.budget = Math.min(ME.budget + Le(ME) * lE * mE, 2), ME.budget >= 1 && (!qE || ME.budget > qE.budget) && (qE = ME), ME.glassBudget = Math.min(ME.glassBudget + Me(ME) * UE * mE, 2), ME.glassBudget >= 1 && (!CE || ME.glassBudget > CE.glassBudget) && (CE = ME);
        if (qE) qE.budget--, DE = qE.spots[qE.cursor++ % qE.spots.length];
        else {
          if (!CE) return;
          CE.glassBudget--, DE = CE.glass[Math.floor(Math.random() * CE.glass.length)]
        }
        const [IE, cE] = DE, LE = null !== (uE = this.emitter) && void 0 !== uE ? uE : this.create(EE, IE, cE);
        LE.moveTo(IE, cE), LE.emit(Ie.count)
      }
      dispose() {
        var EE;
        null === (EE = this.emitter) || void 0 === EE || EE.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(EE, mE, XE) {
        const uE = Math.ceil(14 * Ie.count * Ie.life[1]) + Ie.count;
        return this.emitter = EE.createParticles(De(Ie, uE), {
          pos: mE,
          half: XE
        }), this.emitter
      }
    }
    const ye = [2, 3.2],
      be = 1 / 3,
      He = 1 / .6,
      he = {
        texture: le,
        capacity: Math.ceil(18 * ye[1]) + 4,
        minLifeTime: ye[0] / He,
        maxLifeTime: ye[1] / He,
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
        blendMode: eU.c.Standard
      };
    class je {
      constructor(EE) {
        this.plans = EE, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Te, this.frame = 0, this.outline = new dM(EE)
      }
      onAfterRender(EE, mE, XE) {
        const uE = performance.now(),
          OE = 0 === this.lastMs ? 0 : Math.min(uE - this.lastMs, 250) / 1e3;
        if (this.lastMs = uE, this.outline.fade(EE, uE), this.puff(EE, OE, XE), this.sparks.emit(EE, OE, this.frame++), uE - this.lastCheckMs < 150) return;
        this.lastCheckMs = uE;
        const pE = this.plans.all().filter((EE => EE.formed && ze(EE.box.ctrl, XE) <= 4096));
        this.plumes = pE.filter((EE => "reactor" === EE.kind && EE.level > 0)).map((EE => ({
          box: EE.box,
          level: EE.level
        }))), this.updateHums(EE, mE, pE, XE), this.sparks.update(EE, pE, XE, uE), this.chimeFormed(EE, mE, pE, uE)
      }
      dispose(EE) {
        var mE;
        this.outline.dispose(EE), null === (mE = this.steam) || void 0 === mE || mE.dispose(), this.steam = null, this.sparks.dispose();
        for (const XE of this.hums.values()) XE.stop();
        this.hums.clear()
      }
      chimeFormed(EE, mE, XE, uE) {
        const OE = this.outline.check(EE, XE, uE);
        OE && EE.playSound(mE, "exp_levelup", .6, 1, {
          Sm: [OE.box.ctrl[0] + .5, OE.box.ctrl[1], OE.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(EE, mE, XE) {
        const uE = this.plumes;
        if (0 === uE.length || !EE.particlesEnabled()) return void(this.plumeBudget = 0);
        const OE = uE.reduce(((EE, mE) => EE + 3 * mE.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + OE * mE, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let pE = this.plumeCursor % (OE / 3);
        this.plumeCursor++;
        let lE = uE[0];
        for (const IE of uE) {
          if (pE < IE.level) {
            lE = IE;
            break
          }
          pE -= IE.level
        }
        const {
          lo: UE,
          hi: DE
        } = cD(lE.box);
        if (function(EE, mE, XE) {
            const uE = Math.max(EE[0] - XE[0], 0, XE[0] - mE[0]),
              OE = Math.max(EE[2] - XE[2], 0, XE[2] - mE[2]);
            return Math.hypot(uE, XE[1] - mE[1], OE)
          }(UE, DE, XE) < 6 && Math.random() > be) return;
        const qE = [(UE[0] + DE[0]) / 2, DE[1] + .05, (UE[2] + DE[2]) / 2],
          CE = [(DE[0] - UE[0]) / 2 - .5, .05, (DE[2] - UE[2]) / 2 - .5];
        this.steam ??= EE.createParticles(he, {
          pos: qE,
          half: CE
        }), this.steam.moveTo(qE, CE), this.steam.emit(1)
      }
      updateHums(EE, mE, XE, uE) {
        const OE = new Map;
        for (const lE of XE) "reactor" === lE.kind && lE.level > 0 && ze(lE.box.ctrl, uE) <= 576 && OE.set(`${pE=lE.box.ctrl,`${pE[0]},${pE[1]},${pE[2]}`}:${lE.level}`, lE);
        var pE;
        for (const [lE, UE] of this.hums) OE.has(lE) || (UE.stop(), this.hums.delete(lE));
        for (const [lE, UE] of OE) {
          if (this.hums.has(lE)) continue;
          const {
            lo: XE,
            hi: uE
          } = cD(UE.box), OE = [(XE[0] + uE[0]) / 2, XE[1], (XE[2] + uE[2]) / 2], pE = EE.playSound(mE, "rocketEngineLoop", .08 + .06 * UE.level, .55, {
            Sm: OE,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          pE && this.hums.set(lE, pE)
        }
      }
    }

    function ze(EE, mE) {
      return (EE[0] - mE[0]) ** 2 + (EE[1] - mE[1]) ** 2 + (EE[2] - mE[2]) ** 2
    }
    class Qe {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Uc(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const uE = [EE.baf2BombAt[0], EE.baf2BombAt[1], EE.baf2BombAt[2]],
          OE = EE.baf2BombR;
        if (EE.baf2BombBoom) {
          const EE = Math.hypot(mE[0] - uE[0], mE[1] - uE[1], mE[2] - uE[2]);
          this.DI({
            fuse: null,
            blast: {
              at: uE,
              r: OE,
              receivedAt: XE,
              distance: EE,
              flash: EE <= 3 * OE
            }
          })
        } else this.DI({
          ...this.snapshot,
          fuse: EE.baf2BombMs > 0 ? {
            at: uE,
            r: OE,
            endsAt: XE + EE.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      DI(EE) {
        this.snapshot = EE;
        for (const mE of this.listeners) mE()
      }
    }
    const Se = (0, uE.memo)((function(EE) {
      var mE;
      let {
        store: XE
      } = EE;
      const {
        t: OE
      } = (0, MO.F)(), [pE, lE] = (0, uE.useState)((() => XE.get())), [UE, DE] = (0, uE.useState)((() => performance.now()));
      (0, uE.useEffect)((() => (lE(XE.get()), XE.subscribe((() => {
        lE(XE.get()), DE(performance.now())
      })))), [XE]);
      const {
        fuse: qE,
        blast: CE
      } = pE;
      (0, uE.useEffect)((() => {
        if (!qE) return;
        const EE = setInterval((() => {
          DE(performance.now())
        }), 250);
        return () => {
          clearInterval(EE)
        }
      }), [qE]);
      const [IE, cE] = (0, uE.useState)(!1);
      (0, uE.useEffect)((() => {
        if (null === CE || void 0 === CE || !CE.flash) return;
        cE(!0);
        const EE = setTimeout((() => {
          cE(!1)
        }), 2500);
        return () => {
          clearTimeout(EE)
        }
      }), [CE]);
      const LE = qE ? function(EE, mE) {
        return EE.endsAt <= mE ? 0 : Math.ceil((EE.endsAt - mE) / 1e3)
      }(qE, UE) : 0;
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [LE > 0 && (0, Ip.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: OE("buildAFactory2Game:bombCountdown", {
            amount: String(LE),
            radius: String(null !== (mE = null === qE || void 0 === qE ? void 0 : qE.r) && void 0 !== mE ? mE : 0)
          })
        }), IE && (0, Ip.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function ie(EE) {
      const mE = Math.min(4, Math.max(1, EE / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * EE / 4)),
        capSpread: Math.min(5 * EE / 8, 24 * mE),
        capThick: 6 * mE,
        stemHalfWidth: 3 * mE,
        puffScale: mE
      }
    }
    class se {
      constructor() {
        this.held = !1
      }
      hold(EE) {
        EE.getCameraFar() < 1e3 && (EE.setCameraFar(1e3), this.held = !0)
      }
      release(EE) {
        this.held && (this.held = !1, EE.setCameraFar(null))
      }
    }
    const Re = 1 / .6,
      Be = [.2, .1, .2],
      fe = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Ke = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: eU.c.Standard,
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
      ge = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: eU.c.Standard,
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
      We = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: eU.c.Standard,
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
      xe = {
        texture: le,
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
        blendMode: eU.c.Add
      };
    class Ne {
      constructor(EE) {
        this.store = EE, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new se, this.timers = []
      }
      onAfterRender(EE, mE) {
        const XE = performance.now(),
          uE = 0 === this.lastMs ? 0 : Math.min(XE - this.lastMs, 250) / 1e3;
        this.lastMs = XE;
        const {
          fuse: OE,
          blast: pE
        } = this.store.get();
        null !== pE && pE !== this.shownBlast && (this.shownBlast = pE, this.startBlast(EE, mE, pE, XE));
        const lE = EE.particlesEnabled();
        null !== OE && OE.endsAt > XE && lE ? this.emitBeacon(EE, OE, uE, XE) : this.beaconBudget = 0, null !== this.cloud && (XE - this.cloud.startMs > 33e3 ? this.disposeCloud(EE) : (this.far.hold(EE), lE && this.emitCloud(EE, uE, XE)))
      }
      dispose(EE) {
        var mE;
        null === (mE = this.beacon) || void 0 === mE || mE.dispose(), this.beacon = null, this.disposeCloud(EE);
        for (const XE of this.timers) clearTimeout(XE);
        this.timers.length = 0
      }
      emitBeacon(EE, mE, XE, uE) {
        const OE = mE.endsAt - uE < 5e3 ? 350 : 1e3,
          pE = .5 + .5 * Math.sin(2 * Math.PI * uE / OE);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * pE * XE, 4), this.beaconBudget < 1) return;
        const lE = Math.floor(this.beaconBudget);
        this.beaconBudget -= lE;
        const [UE, DE, qE] = mE.at, CE = [UE + .5, DE + 1.1, qE + .5];
        this.beacon ??= EE.createParticles(xe, {
          pos: CE,
          half: Be
        }), this.beacon.moveTo(CE), this.beacon.emit(lE)
      }
      startBlast(EE, mE, XE, uE) {
        var OE;
        null === (OE = this.beacon) || void 0 === OE || OE.dispose(), this.beacon = null, this.disposeCloud(EE);
        const pE = (0, LU.isMobile)() ? .5 : 1;
        this.streams = [Ke, ge, We].map((EE => {
          const mE = Math.round(EE.count * pE);
          return {
            spec: EE,
            particles: null,
            rate: mE / ((EE.toMs - EE.fromMs) / 1e3),
            budget: 0,
            left: mE
          }
        })), this.cloud = {
          blast: XE,
          startMs: uE
        };
        const lE = Math.max(.25, 1 - XE.distance / (6 * XE.r)),
          UE = XE.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [XE, uE, OE] of fe) we(EE, mE, XE, lE * uE, OE)
        }), UE))
      }
      emitCloud(EE, mE, XE) {
        const {
          blast: uE,
          startMs: OE
        } = this.cloud, pE = XE - OE, [lE, UE, DE] = uE.at, qE = ie(uE.r);
        for (const CE of this.streams) {
          const {
            spec: XE
          } = CE;
          if (CE.left <= 0 || pE < XE.fromMs) continue;
          CE.budget += CE.rate * mE;
          const OE = Math.min(Math.floor(CE.budget), CE.left);
          if (OE < 1) continue;
          CE.budget -= OE, CE.left -= OE;
          const IE = CE.particles ??= this.createStream(EE, XE, uE);
          if (XE === Ke) {
            const EE = qE.stemHalfWidth;
            IE.moveTo([lE, UE + 1, DE], [EE, 1, EE])
          } else if (XE === ge) {
            const EE = qE.capSpread * Math.min(1, (pE - XE.fromMs) / 3e3),
              mE = Math.sqrt(Math.random()),
              uE = 2 * Math.random() * Math.PI,
              OE = Math.cos(uE) * mE,
              CE = Math.sin(uE) * mE,
              cE = lE + OE * EE,
              LE = DE + CE * EE,
              ME = qE.capThick,
              eE = UE + qE.capHeight + ME * (1 - mE * mE) * 2;
            IE.setDirections([.7 * OE, .05, .7 * CE], [OE, .2, CE]), IE.moveTo([cE, eE, LE], [ME, ME, ME])
          } else {
            this.ringAngle += 2.39996;
            const EE = Math.cos(this.ringAngle),
              mE = Math.sin(this.ringAngle);
            IE.setDirections([EE, .05, mE], [EE, .1, mE]), IE.moveTo([lE + 2 * EE, UE + .5, DE + 2 * mE], [0, .5, 0])
          }
          IE.emit(OE)
        }
      }
      createStream(EE, mE, XE) {
        const {
          r: uE
        } = XE, OE = Math.max(mE.life[0], uE / 25), pE = mE === We ? [.9 * OE, OE] : mE.life, lE = ie(uE), UE = mE === We ? 1 : lE.puffScale, DE = {
          texture: le,
          capacity: mE.count + 4,
          minLifeTime: pE[0] / Re,
          maxLifeTime: pE[1] / Re,
          minSize: mE.size[0] * UE,
          maxSize: mE.size[1] * UE,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, mE.gravity * Re * Re, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: mE.from[0],
            maxColor: mE.from[1]
          }, {
            timeFraction: .6,
            minColor: Fe(mE.from[0], mE.to[0]),
            maxColor: Fe(mE.from[1], mE.to[1])
          }, {
            timeFraction: 1,
            minColor: mE.to[0],
            maxColor: mE.to[1]
          }],
          blendMode: mE.blend
        };
        if (mE === Ke) {
          const EE = lE.capHeight / ((pE[0] + pE[1]) / 2);
          DE.minEmitPower = .9 * EE * Re, DE.maxEmitPower = 1.05 * EE * Re, DE.dir1 = [-.1, 1, -.1], DE.dir2 = [.1, 1, .1]
        } else mE === ge ? (DE.minEmitPower = 1.2, DE.maxEmitPower = 2, DE.dir1 = [-1, .05, -1], DE.dir2 = [1, .2, 1]) : (DE.minEmitPower = 39.583333333333336, DE.maxEmitPower = 41.66666666666667, DE.dir1 = [1, 0, 0], DE.dir2 = [1, 0, 0]);
        return EE.createParticles(DE, {
          pos: XE.at
        })
      }
      disposeCloud(EE) {
        for (const XE of this.streams) {
          var mE;
          null === (mE = XE.particles) || void 0 === mE || mE.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(EE)
      }
    }

    function Fe(EE, mE) {
      return [(EE[0] + mE[0]) / 2, (EE[1] + mE[1]) / 2, (EE[2] + mE[2]) / 2, .75 * EE[3]]
    }

    function we(EE, mE, XE, uE, OE) {
      try {
        EE.playSound(mE, XE, uE, OE)
      } catch (pE) {
        console.error(pE)
      }
    }
    const Ge = {
        capacity: 720,
        perS: 100
      },
      ve = {
        capacity: 320,
        perS: 44
      };
    class ne {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(EE, mE) {
        this.zone = {
          centre: [...EE.centre],
          r: EE.r,
          band: EE.band ? [EE.band[0], EE.band[1]] : void 0
        }, this.endsAt = mE
      }
      stop() {
        this.zone = null
      }
      Uc(EE, mE) {
        const {
          baf2FalloutMs: XE,
          baf2FalloutAt: uE,
          baf2FalloutR: OE,
          baf2FalloutY: pE
        } = EE;
        XE > 0 && uE && void 0 !== OE ? this.start({
          centre: uE,
          r: OE,
          band: pE
        }, mE + XE) : this.stop()
      }
      perS(EE, mE, XE) {
        const uE = this.zone;
        if (!uE) return 0;
        const OE = this.endsAt - EE;
        return OE <= 0 ? (this.zone = null, 0) : uE.band && (mE[1] < uE.band[0] || mE[1] > uE.band[1]) || Math.hypot(mE[0] - uE.centre[0], mE[2] - uE.centre[2]) > uE.r ? 0 : XE.perS * Math.min(1, OE / 5e3)
      }
    }
    const Ve = [5, 7],
      Ye = [24, 8, 24],
      ke = .5,
      re = 1 / .6,
      Ze = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class de {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, LU.isMobile)();
        this.state = new ne, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(EE) {
          return EE ? ve : Ge
        }(EE)
      }
      startFallout(EE, mE) {
        this.state.start(EE, mE)
      }
      stopFallout() {
        this.state.stop()
      }
      Uc(EE) {
        this.state.Uc(EE, performance.now())
      }
      onAfterRender(EE, mE) {
        var XE;
        const uE = performance.now(),
          OE = 0 === this.lastMs ? 0 : Math.min(uE - this.lastMs, 250) / 1e3;
        this.lastMs = uE;
        const pE = this.state.perS(uE, mE, this.tier);
        if (pE <= 0 || !EE.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + pE * OE, pE / 4);
        const lE = Math.floor(this.budget);
        if (lE < 1) return;
        this.budget -= lE;
        const UE = this.at;
        UE[0] = mE[0], UE[1] = mE[1] + 12, UE[2] = mE[2];
        const DE = null !== (XE = this.systems) && void 0 !== XE ? XE : this.create(EE, UE),
          qE = this.amounts;
        qE[0] = 0, qE[1] = 0;
        for (let CE = 0; CE < lE; CE++) qE[Math.random() < .3 ? 1 : 0]++;
        for (let CE = 0; CE < DE.length; CE++) qE[CE] > 0 && (DE[CE].moveTo(UE, Ye), DE[CE].emit(qE[CE]))
      }
      dispose() {
        for (const mE of null !== (EE = this.systems) && void 0 !== EE ? EE : []) {
          var EE;
          mE.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(EE, mE) {
        return this.systems = Ze.map((XE => {
          let {
            rgba: [uE, OE, pE, lE],
            share: UE
          } = XE;
          const DE = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * UE),
            minLifeTime: Ve[0] / re,
            maxLifeTime: Ve[1] / re,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [ke, -1, ke],
            colorGradients: [{
              timeFraction: 0,
              minColor: [uE, OE, pE, 0]
            }, {
              timeFraction: .15,
              minColor: [uE, OE, pE, lE]
            }, {
              timeFraction: .8,
              minColor: [uE, OE, pE, lE]
            }, {
              timeFraction: 1,
              minColor: [uE, OE, pE, 0]
            }],
            blendMode: eU.c.Standard
          };
          return EE.createParticles(DE, {
            pos: mE,
            half: Ye
          })
        })), this.systems
      }
    }
    const ae = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function te(EE) {
      const mE = /\|rot(\d)/.exec(EE);
      return ae[mE ? Number(mE[1]) : 1]
    }
    var EA = XE(751),
      mA = XE(64623);
    const XA = new Set(EA.i);

    function uA(EE) {
      if (-2 !== EE.count) return null;
      const mE = dE(EE.item);
      return null !== mE && XA.has(mE) ? mE : null
    }

    function OA(EE) {
      const {
        width: mE,
        height: XE
      } = (0, mA.b)(EE).hitBoxDimensions;
      return .55 / Math.max(mE, XE)
    }

    function pA(EE, mE, XE) {
      if (!XE) return !1;
      const uE = EE[0] + .5 - mE[0],
        OE = EE[1] + .5 - mE[1],
        pE = EE[2] + .5 - mE[2];
      return uE * uE + OE * OE + pE * pE <= 576
    }

    function lA(EE, mE) {
      return Math.atan2(EE[0], EE[2]) + Math.PI + mE
    }

    function UA(EE, mE) {
      const XE = 2 * Math.PI;
      return (EE + XE * mE / 1e4) % XE
    }
    class DA {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = EE, this.now = mE, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = EE.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(EE, mE) {
        if (0 === this.farms.size) return;
        const XE = this.now(),
          uE = Number.isNaN(this.frameMs) ? 0 : Math.min(XE - this.frameMs, 100);
        this.frameMs = XE, XE - this.checkedMs >= 1e3 && (this.checkedMs = XE, this.check(EE, mE));
        for (const OE of this.farms.values()) OE.shown && OE.running && null !== OE.model && uE > 0 && (OE.spin = UA(OE.spin, uE), OE.model.setPose(OE.feet, lA(OE.front, OE.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const EE of this.farms.values()) this.drop(EE);
        this.farms.clear()
      }
      sync() {
        const EE = new Set;
        for (const mE of this.labels.list()) {
          const XE = uA(mE);
          if (null === XE) continue;
          EE.add(mE.key);
          const uE = this.farms.get(mE.key);
          if ((null === uE || void 0 === uE ? void 0 : uE.mob) === XE) continue;
          uE && this.drop(uE);
          const [OE, pE, lE] = mE.pos;
          this.farms.set(mE.key, {
            pos: mE.pos,
            feet: [OE + .5, pE + 1, lE + .5],
            mob: XE,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [mE, XE] of this.farms) EE.has(mE) || (this.drop(XE), this.farms.delete(mE));
        this.checkedMs = -1 / 0
      }
      check(EE, mE) {
        for (const XE of this.farms.values()) {
          const [uE, OE, pE] = XE.pos, lE = cM(EE, XE.pos);
          null !== lE && yX(lE) === vE && pA(XE.pos, mE, "Air" === cM(EE, [uE, OE + 1, pE])) ? (XE.running = lE.endsWith("|Running"), XE.front = te(lE), null === XE.model && (XE.model = EE.createMobModel(XE.mob, OA(XE.mob)), null === XE.model) || (XE.model.setPose(XE.feet, lA(XE.front, XE.spin)), XE.shown || (XE.model.setVisible(!0), XE.shown = !0))) : (XE.shown && null !== XE.model && XE.model.setVisible(!1), XE.shown = !1)
        }
      }
      drop(EE) {
        var mE;
        null === (mE = EE.model) || void 0 === mE || mE.dispose(), EE.model = null, EE.shown = !1
      }
    }
    class qA {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(EE) {
        var mE;
        this.island = EE.baf2ColIsland, this.islandSite = (mE = EE.baf2ColSite) && 8 === mE.length ? {
          spawnXZ: [mE[0], mE[1]],
          coreXZ: [mE[2], mE[3]],
          minXZ: [mE[4], mE[5]],
          maxXZ: [mE[6], mE[7]]
        } : null, this.views = EE.baf2ColList.map((EE => ({
          entry: Cm(EE)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(EE) {
        this.status = EE, this.emit()
      }
      onOpen(EE) {
        this.openHeld = EE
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
        return this.views.map((EE => EE.entry))
      }
      entryAtRoot(EE) {
        var mE;
        return null === (mE = this.views.find((mE => {
          let {
            entry: XE
          } = mE;
          return XE.focus[0] === EE[0] && XE.focus[1] === EE[1] + 1 && XE.focus[2] === EE[2]
        }))) || void 0 === mE ? void 0 : mE.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(EE, mE) {
        return PD(this.entries(), EE, mE)
      }
      lookSource() {
        return {
          handles: EE => uu(EE) >= 0 || Ou(EE),
          line: (EE, mE) => this.lookLine(EE, mE),
          version: () => this.beamsVersion
        }
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const EE of this.listeners) EE()
      }
    }
    const CA = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((EE => EE / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((EE => [EE, EE + 1, EE + 2, EE, EE + 2, EE + 3]))
    };

    function IA(EE, mE, XE, uE, OE, pE, lE) {
      let UE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const DE = Math.cos(UE),
        qE = Math.sin(UE),
        CE = EE.positions.length / 3,
        {
          positions: IE,
          indices: cE
        } = CA;
      for (let LE = 0; LE < IE.length; LE += 3) {
        const UE = IE[LE] * OE,
          CE = IE[LE + 2] * lE;
        EE.positions.push(mE + UE * DE + CE * qE, XE + IE[LE + 1] * pE, uE - UE * qE + CE * DE)
      }
      for (const LE of cE) EE.indices.push(CE + LE)
    }

    function cA(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return mE < 1 ? {
        rgb: EE,
        alpha: mE
      } : {
        rgb: EE,
        alpha: 1,
        opaque: !0
      }
    }
    class LA {
      constructor(EE, mE) {
        this.style = EE, this.perSource = mE, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(EE) {
        this.sources = EE, 0 === EE.length && (this.budget = 0)
      }
      KI(EE, mE, XE) {
        const uE = this.sources.length;
        if (0 !== uE) {
          var OE, pE;
          this.budget = Math.min(this.budget + (OE = uE, pE = this.perSource, Math.min(OE * pE, RD) * mE), 2);
          for (let mE = 0; mE < uE && this.budget >= 1; mE++) {
            const mE = this.sources[this.cursor % uE];
            this.cursor = (this.cursor + 1) % uE;
            if (!(Math.max(Math.abs(mE.x - XE[0]), Math.abs(mE.y - XE[1]), Math.abs(mE.z - XE[2])) > 32)) return this.puff(EE, mE), void this.budget--
          }
        }
      }
      dispose() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.dispose(), this.particles = null, this.sources = []
      }
      puff(EE, mE) {
        let {
          x: XE,
          y: uE,
          z: OE,
          h: pE,
          faces: lE
        } = mE;
        const UE = function(EE, mE, XE, uE, OE) {
            const [pE, lE, UE] = OE[Math.floor(Math.random() * OE.length)], DE = .04, qE = (EE, mE, XE) => EE > 0 ? mE + XE + DE : EE < 0 ? mE - DE : mE + .1, CE = (EE, mE, XE) => EE > 0 ? mE + XE + DE : EE < 0 ? mE - DE : mE + XE - .1, IE = [qE(pE, EE, 1), qE(lE, mE, uE), qE(UE, XE, 1)], cE = [CE(pE, EE, 1), CE(lE, mE, uE), CE(UE, XE, 1)];
            return {
              pos: [(IE[0] + cE[0]) / 2, (IE[1] + cE[1]) / 2, (IE[2] + cE[2]) / 2],
              half: [(cE[0] - IE[0]) / 2, (cE[1] - IE[1]) / 2, (cE[2] - IE[2]) / 2],
              out: [pE, lE, UE]
            }
          }(XE, uE, OE, pE, lE),
          {
            style: DE
          } = this,
          qE = this.particles ??= EE.createParticles(De(DE, Math.ceil(DE.count * RD * DE.life[1]) + 4), UE);
        qE.moveTo(UE.pos, UE.half);
        const [CE, IE, cE] = UE.out, LE = DE.spread;
        qE.setDirections([CE - LE, .6 + IE, cE - LE], [CE + LE, 1 + IE, cE + LE]), qE.emit(DE.count)
      }
    }
    const MA = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class eA {
      constructor() {
        this.green = new LA(fD.green, iD), this.pink = new LA(fD.pink, sD), this.colliders = [], this.lastMs = 0
      }
      setSources(EE) {
        this.colliders = EE;
        const mE = [],
          XE = [];
        for (const uE of EE) {
          const [EE, OE, pE] = uE.focus;
          mE.push({
            x: EE,
            y: OE - 1,
            z: pE,
            h: 2,
            faces: MA
          });
          for (let mE = 0; mE < 4; mE++) {
            if (!uE.live[mE]) continue;
            const [EE, OE, pE] = Uu(uE.focus, mE, dX.LASER_D), [lE, , UE] = lu[mE], DE = MA.filter((EE => EE[0] !== lE || EE[2] !== UE || 0 !== EE[1]));
            XE.push({
              x: EE,
              y: OE,
              z: pE,
              h: 1,
              faces: DE
            })
          }
        }
        this.green.setSources(mE), this.pink.setSources(XE)
      }
      onAfterRender(EE) {
        const mE = performance.now(),
          XE = 0 === this.lastMs ? 0 : Math.min(mE - this.lastMs, 250) / 1e3;
        if (this.lastMs = mE, 0 === this.colliders.length || !EE.particlesEnabled()) return;
        const uE = EE.getCameraPosition();
        this.green.KI(EE, XE, uE), this.pink.KI(EE, XE, uE)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const AA = 1.04,
      PA = cA([1, 120 / 255, 220 / 255]),
      oA = cA([1, .25, .25], .35);
    class JA {
      constructor(EE) {
        this.store = EE, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new eA
      }
      onAfterRender(EE) {
        this.store.version() !== this.builtVersion && this.rebuild(EE);
        const mE = performance.now();
        for (const XE of this.beams) {
          const uE = 1 + .35 * Math.sin(mE / 700 * Math.PI * 2 + XE.phase);
          EE.setGameMesh(XE.mesh, {
            scale: [XE.alongX ? 1 : uE, uE, XE.alongX ? uE : 1]
          })
        }
        this.glow.onAfterRender(EE)
      }
      dispose(EE) {
        this.clear(EE), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(EE) {
        this.clear(EE), this.builtVersion = this.store.version();
        const mE = [];
        for (const {
            entry: XE
          }
          of this.store.colliders()) XE.on && XE.live.some(Boolean) && (this.addBeams(EE, XE), mE.push(XE)), XE.blockers.length > 0 && this.addMarkers(EE, XE);
        this.glow.setSources(mE)
      }
      addBeams(EE, mE) {
        const [XE, uE, OE] = mE.focus, pE = SD - .25, lE = (.25 + SD) / 2;
        for (let UE = 0; UE < 4; UE++) {
          if (!mE.live[UE]) continue;
          const [DE, , qE] = lu[UE], CE = 0 !== DE, IE = {
            positions: [],
            indices: []
          };
          IA(IE, 0, 0, 0, CE ? pE : .2, .2, CE ? .2 : pE);
          const cE = [XE + .5 + DE * lE, uE + .5, OE + .5 + qE * lE],
            LE = EE.createGameMesh(IE, PA, cE);
          this.meshes.push(LE), this.beams.push({
            mesh: LE,
            alongX: CE,
            phase: UE * Math.PI / 2
          })
        }
      }
      addMarkers(EE, mE) {
        const XE = mE.blockers[0],
          uE = {
            positions: [],
            indices: []
          };
        for (const [OE, pE, lE] of mE.blockers) IA(uE, OE - XE[0] + .5, pE - XE[1] + .5, lE - XE[2] + .5, AA, AA, AA);
        this.meshes.push(EE.createGameMesh(uE, oA, XE))
      }
      clear(EE) {
        for (const mE of this.meshes) EE.disposeGameMesh(mE);
        this.meshes = [], this.beams = []
      }
    }
    const TA = [.56, .83, 1],
      yA = [1, .73, .08],
      bA = [1, .25, .25],
      HA = [.85, .85, .85],
      hA = [.3, .45, .6];

    function jA(EE, mE, XE, uE) {
      let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        pE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const lE = OE / 2,
        UE = OE + pE;
      for (const DE of [-lE, lE])
        for (const OE of [-lE, lE]) IA(EE, mE, XE + DE, uE + OE, UE, pE, pE), IA(EE, mE + DE, XE, uE + OE, pE, UE, pE), IA(EE, mE + DE, XE + OE, uE, pE, pE, UE)
    }

    function zA(EE) {
      return mE => EE.isBlockInLoadedChunk(mE[0], mE[1], mE[2]) && 0 === EE.getBlockId(mE[0], mE[1], mE[2])
    }

    function QA(EE) {
      return EE.map((EE => {
        let {
          free: mE,
          blocked: XE,
          gaps: uE,
          supports: OE
        } = EE;
        return `${mE.join(";")}|${XE.join(";")}|${uE.join(";")}|${OE.join(";")}`
      })).join("/")
    }

    function SA(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const pE = mE[0],
        lE = {
          positions: [],
          indices: []
        };
      for (const [UE, DE, qE] of mE) jA(lE, UE - pE[0] + .5, DE - pE[1] + .5, qE - pE[2] + .5, uE, OE);
      return EE.createGameMesh(lE, XE, pE)
    }
    class iA {
      constructor(EE) {
        this.store = EE, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(EE, mE, XE) {
        var uE;
        const OE = null === (uE = EE.GV(mE)) || void 0 === uE ? void 0 : uE.name;
        if (OE !== tX && OE !== aX) return void("" !== this.shownKey && this.show(EE, "", []));
        const pE = performance.now();
        if (pE - this.lastCheckMs >= 200 && (this.lastCheckMs = pE, OE === tX ? this.check(EE, XE) : this.preview(EE, XE)), this.pulses.length > 0) {
          const mE = 1 + .12 * Math.sin(pE / 1e3 * 1.25 * Math.PI * 2),
            XE = [mE, mE, mE];
          for (const uE of this.pulses) EE.setGameMesh(uE, {
            scale: XE
          })
        }
      }
      dispose(EE) {
        this.clear(EE), this.shownKey = ""
      }
      check(EE, mE) {
        const XE = zA(EE),
          uE = [];
        for (const {
            entry: pE
          }
          of this.store.colliders()) {
          pE.focus.every(((EE, XE) => Math.abs(EE + .5 - mE[XE]) <= dX.GHOST_REACH)) && uE.push(QD(pE, XE))
        }
        const OE = QA(uE);
        OE !== this.shownKey && this.show(EE, OE, uE)
      }
      preview(EE, mE) {
        const XE = EE.getTargetedBlock(),
          uE = XE ? [XE.GK[0], XE.GK[1], XE.GK[2]] : null,
          OE = null !== uE && uE.every(((EE, XE) => Math.abs(EE + .5 - mE[XE]) <= 8)),
          pE = this.store.site(),
          lE = OE && pE ? function(EE, mE, XE) {
            const uE = pu(EE);
            if (!uE.every(mE)) return null;
            const OE = Cu(EE, XE);
            return {
              column: uE,
              spots: QD({
                focus: uE[1],
                lasers: [!1, !1, !1, !1],
                open: OE,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, mE),
              fits: OE.filter(Boolean).length >= dX.MIN_SPOTS
            }
          }(uE, zA(EE), pE) : null,
          UE = lE ? [lE.spots] : [],
          DE = lE ? `preview ${uE.join(",")}|${lE.fits}|${QA(UE)}` : "";
        var qE, CE;
        DE !== this.shownKey && this.show(EE, DE, UE, null !== (qE = null === lE || void 0 === lE ? void 0 : lE.column) && void 0 !== qE ? qE : [], null === (CE = null === lE || void 0 === lE ? void 0 : lE.fits) || void 0 === CE || CE)
      }
      show(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          OE = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(EE), this.shownKey = mE, uE.length > 0 && this.meshes.push(SA(EE, uE, cA(OE ? HA : bA)));
        for (const {
            free: pE,
            blocked: lE,
            gaps: UE,
            supports: DE
          }
          of XE) {
          for (const [mE, XE, uE] of pE) {
            const OE = {
              positions: [],
              indices: []
            };
            jA(OE, 0, 0, 0);
            const pE = EE.createGameMesh(OE, cA(TA), [mE + .5, XE + .5, uE + .5]);
            this.meshes.push(pE), this.pulses.push(pE)
          }
          lE.length > 0 && this.meshes.push(SA(EE, lE, cA(yA))), UE.length > 0 && this.meshes.push(SA(EE, UE, cA(bA), 1.06, .07)), DE.length > 0 && this.meshes.push(SA(EE, DE, cA(hA)))
        }
      }
      clear(EE) {
        for (const mE of this.meshes) EE.disposeGameMesh(mE);
        this.meshes = [], this.pulses = []
      }
    }
    class sA {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(EE) {
        if (!EE.baf2TermOpen) return !1;
        EE.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [mE, XE] of EE.baf2TermItems) XE > 0 ? this.stored.set(mE, XE) : this.stored.delete(mE);
        if (EE.baf2TermHeld && (this.held = new Map(EE.baf2TermHeld)), this.pending = this.pending.filter((mE => mE.seq > EE.baf2TermAcked)), this.silos = EE.baf2TermSilos, this.readOnly = EE.baf2TermReadOnly, this.pocket = !0 === EE.baf2TermPocket, EE.baf2TermReset) this.resort();
        else {
          const EE = new Set(this.order);
          for (const mE of this.stored.keys()) EE.has(mE) || this.order.push(mE)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((EE, mE) => this.amount(mE) - this.amount(EE) || EE.localeCompare(mE))), this.changed()
      }
      take(EE, mE) {
        const XE = Um(EE, this.amount(mE));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: mE,
          amount: XE,
          put: !1
        }), this.recents = [mE, ...this.recents.filter((EE => EE !== mE))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: EE,
          baf2TerminalItem: mE
        }
      }
      put(EE, mE) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: mE,
          amount: Um(EE, this.heldAmount(mE)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: EE,
          baf2TerminalItem: mE
        }
      }
      putAll() {
        this.seq++;
        for (const EE of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: EE,
          amount: this.heldAmount(EE),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(EE) {
        var mE;
        let XE = null !== (mE = this.stored.get(EE)) && void 0 !== mE ? mE : 0;
        for (const uE of this.pending) uE.item === EE && (XE += uE.put ? uE.amount : -uE.amount);
        return Math.max(0, XE)
      }
      heldAmount(EE) {
        var mE;
        let XE = null !== (mE = this.held.get(EE)) && void 0 !== mE ? mE : 0;
        for (const uE of this.pending) uE.put && uE.item === EE && (XE -= uE.amount);
        return Math.max(0, XE)
      }
      heldItems() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((mE => mE === EE || this.heldAmount(mE) > 0))
      }
      items() {
        return this.order.filter((EE => this.amount(EE) > 0))
      }
      recent() {
        return this.recents.filter((EE => this.amount(EE) > 0))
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
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      changed() {
        this.version++;
        for (const EE of this.listeners) EE()
      }
    }
    var RA = XE(64631);
    const BA = {
      isBlock: EE => void 0 !== QE.f[EE],
      harvestType: EE => {
        var mE;
        return null === (mE = QE.f[EE]) || void 0 === mE ? void 0 : mE.harvestType
      },
      harvestLevel: EE => {
        var mE;
        return null === (mE = QE.f[EE]) || void 0 === mE ? void 0 : mE.harvestLevel
      },
      dropsNothing: EE => {
        var mE;
        return null === (null === (mE = QE.f[EE]) || void 0 === mE ? void 0 : mE.drops)
      },
      displayName: EE => {
        var mE;
        return null === (mE = Rl.f[EE]) || void 0 === mE ? void 0 : mE.displayName
      },
      description: EE => {
        var mE;
        return null === (mE = Rl.f[EE]) || void 0 === mE ? void 0 : mE.description
      },
      harvests: EE => {
        var mE;
        return null === (mE = Rl.f[EE]) || void 0 === mE ? void 0 : mE.harvests
      },
      level: EE => {
        var mE;
        return null === (mE = Rl.f[EE]) || void 0 === mE ? void 0 : mE.level
      }
    };

    function fA(EE, mE, XE) {
      return function(EE, mE, XE, uE) {
        var OE, pE;
        const lE = mE.split("|")[0],
          UE = EE.isBlock(mE) ? mE : EE.isBlock(lE) ? lE : null;
        if (null === UE || "rock" !== EE.harvestType(UE) || EE.dropsNothing(UE) && !zu.has(lE)) return null;
        const DE = XE && "rock" === EE.harvests(XE) ? null !== (OE = EE.level(XE)) && void 0 !== OE ? OE : 0 : null,
          qE = null !== (pE = null !== uE && void 0 !== uE ? uE : EE.harvestLevel(UE)) && void 0 !== pE ? pE : 0;
        return (null !== DE ? qE <= DE : 0 === EE.harvestLevel(UE)) ? null : Pu(EE, qE)
      }(BA, EE, mE, XE)
    }

    function KA(EE, mE) {
      return function(EE, mE, XE) {
        if (mE === Au[0]) return [(0, GE._c)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, GE.r.whiteUiText)];
        const uE = XE.split("|")[0],
          OE = EE.isBlock(uE) ? EE.displayName(uE) : void 0,
          pE = "string" === typeof OE ? OE : OE && "translationKey" in OE ? `$t(${OE.translationKey})` : uE;
        return [(0, GE._c)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: pE
          }
        }, GE.r.whiteUiText), (0, GE._c)({
          translationKey: `item:${(0,GE.ld)(mE)}`
        }, GE.r.yellowUiText)]
      }(BA, EE, mE)
    }
    const gA = "buildAFactory2Game:";
    const WA = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function xA(EE) {
      return EE.endsWith(" Ore")
    }
    const NA = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      FA = [],
      wA = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: NA,
        plan: null,
        atomic: FA
      },
      GA = "buildAFactory2Game:",
      vA = new Set(["Splitter", "Sorting Gate"]),
      nA = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class VA {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = EE, this.planAt = mE, this.tierOf = XE, this.TD = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = wA, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(EE, mE, XE) {
        var uE, OE, pE;
        let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const UE = null !== (uE = null === (OE = EE.GV(mE)) || void 0 === OE ? void 0 : OE.name) && void 0 !== uE ? uE : null,
          DE = EE.isPlayerCrouching(mE),
          qE = 0 === XE ? null : this.resolve(EE, XE),
          CE = null !== qE && null !== lE && vA.has(qE.rootName) && function(EE, mE) {
            return nA.some((XE => {
              let [uE, OE] = XE;
              const pE = EE.getBlockId(mE[0] + uE, mE[1], mE[2] + OE);
              return 0 !== pE && "Express Belt" === EE.getMetaInfo(pE).rootName
            }))
          }(EE, lE),
          IE = this.updatePlan(0 === XE ? null : lE),
          cE = this.tierOf(),
          LE = null === lE ? null : (0, RA.f)(XE),
          ME = null !== LE && null !== lE && (0, RA.g)(function(EE) {
            return (mE, XE, uE) => EE.getBlockId(mE, XE, uE)
          }(EE), lE[0], lE[1], lE[2], LE),
          eE = this.readAfloat(EE, XE, lE);
        if (XE === this.TD && ME === this.missesMaker && eE === this.afloat && UE === this.held && DE === this.crouching && CE === this.express && cE === this.tier && !IE && (!this.targetsLive || !this.liveMoved(lE))) return;
        this.TD = XE, this.missesMaker = ME, this.afloat = eE, this.held = UE, this.crouching = DE, this.express = CE;
        const AE = CE && qE ? function(EE) {
          if (null === EE.info) return null;
          return EE.express ??= {
            ...EE.info,
            detail: `${GA}lookKeepsUpExpress`,
            detailItem: null
          }, EE.express
        }(qE) : null !== qE && ME && null !== LE ? this.besideMaker(qE, XE, LE) : null !== qE && eE ? this.hanging(qE) : null !== (pE = null === qE || void 0 === qE ? void 0 : qE.info) && void 0 !== pE ? pE : null;
        this.tier = cE;
        const PE = qE && AE ? function(EE, mE) {
          var XE, uE;
          const OE = QE.f[EE];
          if (!EE.endsWith(" Ore") || "rock" !== (null === OE || void 0 === OE ? void 0 : OE.harvestType) || 0 === OE.harvestLevel) return null;
          const pE = null !== (XE = OE.harvestLevel) && void 0 !== XE ? XE : 0,
            lE = mE ? Rl.f[mE] : void 0;
          if ("rock" === (null === lE || void 0 === lE ? void 0 : lE.harvests) && (null !== (uE = lE.level) && void 0 !== uE ? uE : 0) >= pE) return null;
          const UE = (DE = pE, Pu(BA, DE));
          var DE;
          if (null === UE) return null;
          const qE = (0, vO.e)(UE),
            CE = /^[AEIOU]/.test(UE) ? "An" : "";
          if ("rock" === (null === lE || void 0 === lE ? void 0 : lE.harvests) && mE) return {
            key: `${GA}lookToolTooWeak${CE}`,
            held: (0, vO.e)(mE),
            needed: qE
          };
          return {
            key: UE === Au[0] ? `${GA}lookNeedAnyPickaxe` : `${GA}lookNeedPickaxe${CE}`,
            held: null,
            needed: qE
          }
        }(qE.rootName, UE) : null;
        this.targetsLive = !0 === (null === qE || void 0 === qE ? void 0 : qE.live) && null !== lE;
        let oE = null;
        this.targetsLive && qE && lE && this.live && (this.livePos[0] = lE[0], this.livePos[1] = lE[1], this.livePos[2] = lE[2], this.liveVersion = this.live.version(), oE = this.live.line(qE.rootName, lE));
        const JE = null === AE ? NA : function(EE, mE, XE) {
            const uE = function(EE, mE, XE) {
              const uE = HX(EE);
              if (null === uE) return null;
              const OE = `${gA}lookPortMode_${uE}`,
                pE = iu(mE);
              if (pE && XE) return {
                mode: null,
                detail: OE,
                next: `${gA}lookWrenchPickUp`,
                nextState: null
              };
              const lE = hX(EE),
                UE = null === lE ? null : HX(lE);
              return null === UE ? {
                mode: null,
                detail: OE,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: OE,
                next: pE ? `${gA}lookWrenchNext` : `${gA}lookPortWrench`,
                nextState: `${gA}lookPortState_${UE}`
              }
            }(EE, mE, XE);
            if (null !== uE) return uE;
            const OE = nu(EE, mE, XE);
            return null === OE.mode && null === OE.next ? NA : OE
          }(EE.blockIdToBlockName(XE), UE, DE),
          TE = this.plan,
          yE = qE && AE ? this.rowsOf(qE.rootName, cE) : FA,
          bE = this.snapshot;
        if (!(null === AE ? !bE.visible : bE.visible && AE === bE.info && (HE = PE, hE = bE.tool, HE === hE || null !== HE && null !== hE && HE.key === hE.key && HE.held === hE.held && HE.needed === hE.needed) && function(EE, mE) {
            return EE === mE || null !== EE && null !== mE && EE.key === mE.key && JSON.stringify([EE.params, EE.keys]) === JSON.stringify([mE.params, mE.keys])
          }(oE, bE.live) && function(EE, mE) {
            return EE.mode === mE.mode && EE.detail === mE.detail && EE.next === mE.next && EE.nextState === mE.nextState
          }(JE, bE.wrench) && HM(TE, bE.plan) && yE === bE.atomic)) {
          var HE, hE;
          this.snapshot = null === AE ? {
            ...bE,
            visible: !1
          } : {
            info: AE,
            visible: !0,
            tool: PE,
            live: oE,
            wrench: JE,
            plan: TE,
            atomic: yE
          };
          for (const EE of this.listeners) EE()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = wA, this.TD = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(EE, mE, XE) {
        if (null === XE || 0 === mE || !UE() || !xA(this.resolve(EE, mE).rootName)) return !1;
        const uE = `${XE[0]},${XE[1]},${XE[2]},${mE}`,
          OE = performance.now();
        return uE === this.afloatKey && OE - this.afloatAt < YA ? this.afloat : (this.afloatKey = uE, this.afloatAt = OE, function(EE, mE) {
          for (const [XE, uE, OE] of WA) {
            const pE = mE(EE[0] + XE, EE[1] + uE, EE[2] + OE);
            if (void 0 === pE || null !== pE && !xA(pE)) return !1
          }
          return !0
        }(XE, ((mE, XE, uE) => function(EE, mE, XE, uE) {
          if (!EE.isBlockInLoadedChunk(mE, XE, uE)) return;
          const OE = EE.getBlockId(mE, XE, uE);
          return 0 === OE ? null : EE.getMetaInfo(OE).rootName
        }(EE, mE, XE, uE))))
      }
      liveMoved(EE) {
        var mE;
        const {
          livePos: XE
        } = this;
        return null === EE || EE[0] !== XE[0] || EE[1] !== XE[1] || EE[2] !== XE[2] || (null === (mE = this.live) || void 0 === mE ? void 0 : mE.version()) !== this.liveVersion
      }
      updatePlan(EE) {
        const mE = null === EE ? "" : EE.join(","),
          XE = performance.now();
        if (mE === this.planPos && XE - this.planMs < 250) return !1;
        this.planPos = mE, this.planMs = XE;
        const uE = null === EE ? null : this.planAt([EE[0], EE[1], EE[2]]),
          OE = !HM(uE, this.plan);
        return this.plan = uE, OE
      }
      besideMaker(EE, mE, XE) {
        let {
          info: uE
        } = EE;
        if (null === uE) return null;
        let OE = this.besideMakerById.get(mE);
        if (void 0 === OE) {
          const EE = "cryo" === XE ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          OE = {
            ...uE,
            detail: `${GA}${EE}`,
            detailItem: null
          }, this.besideMakerById.set(mE, OE)
        }
        return OE
      }
      hanging(EE) {
        let {
          info: mE,
          rootName: XE
        } = EE;
        if (null === mE) return null;
        let uE = this.afloatByRoot.get(XE);
        return void 0 === uE && (uE = {
          ...mE,
          detail: `${GA}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(XE, uE)), uE
      }
      rowsOf(EE, mE) {
        if (null === mE) return FA;
        const XE = `${EE}|${mE}`;
        let uE = this.rowsByKey.get(XE);
        if (void 0 === uE) {
          const OE = function(EE, mE) {
            var XE;
            if (!(EE in Hm)) return [];
            const uE = null !== (XE = hm[EE]) && void 0 !== XE ? XE : [],
              OE = new Map;
            for (const lE of Qp(EE, mE))
              if ((uE.includes(lE) || zp(lE.output) && hp(lE.output) > um(EE)) && hp(lE.output) <= mE) {
                var pE;
                const EE = null !== (pE = OE.get(lE.output)) && void 0 !== pE ? pE : [];
                EE.push(lE.input), OE.set(lE.output, EE)
              } return ip([...OE], (EE => {
              let [mE] = EE;
              return -hp(mE)
            })).map((EE => {
              let [mE, XE] = EE;
              return {
                output: mE,
                inputs: XE
              }
            }))
          }(EE, mE);
          uE = OE.length > 0 ? OE : FA, this.rowsByKey.set(XE, uE)
        }
        return uE
      }
      resolve(EE, mE) {
        const {
          rootId: XE,
          rootName: uE
        } = EE.getMetaInfo(mE), OE = (0, pX.h)(uE) ? mE : XE;
        let pE = this.byRootId.get(OE);
        const lE = UE();
        if (void 0 === pE || pE.nuclear !== lE) {
          var DE;
          const XE = function(EE) {
            return hu(BA, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE)
          }(uE, EE.blockIdToBlockName(mE));
          pE = {
            info: XE,
            rootName: uE,
            live: null !== XE && !0 === (null === (DE = this.live) || void 0 === DE ? void 0 : DE.handles(uE)),
            nuclear: lE
          }, this.byRootId.set(OE, pE)
        }
        return pE
      }
    }
    const YA = 500;
    var kA = XE(12805);
    const rA = (0, uE.memo)((function(EE) {
        var mE, XE;
        let {
          store: OE
        } = EE;
        const {
          t: pE
        } = (0, MO.F)(), [lE, UE] = (0, uE.useState)(null), {
          top: DE
        } = (0, kA.M)(lE), [qE, CE] = (0, uE.useState)((() => OE.get()));
        (0, uE.useEffect)((() => (CE(OE.get()), OE.subscribe((() => {
          CE(OE.get())
        })))), [OE]);
        const IE = null !== qE.info;
        (0, uE.useEffect)((() => {
          if (null === DE || !IE) return;
          const EE = document.documentElement;
          return EE.style.setProperty("--baf2-look-target-top", `${DE}px`), () => {
            EE.style.removeProperty("--baf2-look-target-top")
          }
        }), [DE, IE]);
        const {
          isTouchScreen: cE
        } = (0, pO.m)(["isTouchScreen"]), LE = (0, UO.j)().length > 0, {
          info: ME,
          tool: eE,
          live: AE,
          wrench: PE,
          atomic: oE
        } = qE, JE = qE.visible && !LE;
        if (null === ME) return null;
        const TE = null !== PE.detail ? pE(PE.detail) : null !== (mE = qE.plan) && void 0 !== mE && mE.ctrl ? pE("buildAFactory2Game:lookPlanCtrl") : null !== ME.detail ? pE(ME.detail, null === ME.detailItem ? void 0 : {
          item: pE(ME.detailItem)
        }) : null;
        return (0, Ip.jsxs)("div", {
          ref: UE,
          className: CO()("Baf2LookTarget", {
            Visible: JE
          }),
          style: null === DE ? void 0 : {
            top: DE
          },
          "aria-hidden": !JE,
          children: [(0, Ip.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: pE(ME.name)
          }), null !== qE.plan && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pE(qE.plan.key, {
              kind: pE(qE.plan.kindKey),
              w: String(qE.plan.w),
              h: String(qE.plan.h),
              d: String(qE.plan.d),
              count: String(qE.plan.count)
            })
          }), void 0 !== (null === (XE = qE.plan) || void 0 === XE ? void 0 : XE.why) && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: pE(qE.plan.why)
          }), null !== PE.mode && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pE(PE.mode)
          }), null !== eE ? (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: pE(eE.key, {
              item: pE(eE.needed),
              held: null === eE.held ? "" : pE(eE.held)
            })
          }) : null !== AE ? (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pE(AE.key, KD(pE, AE))
          }) : null !== TE && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: TE
          }), oE.length > 0 && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pE("buildAFactory2Game:lookAtomicRecipes", {
              list: oE.map((EE => {
                let {
                  output: mE,
                  inputs: XE
                } = EE;
                const uE = XE.length > 1 ? ` ${pE("buildAFactory2Game:recipeMore",{count:String(XE.length-1)})}` : "";
                return `${pE((0,vO.e)(XE[0]))}${uE} \u2192 ${pE((0,vO.e)(mE))}`
              })).join(", ")
            })
          }), null !== PE.next && (0, Ip.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: pE(PE.next, {
              state: null === PE.nextState ? "" : pE(PE.nextState),
              use: pE(cE ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      ZA = [],
      dA = [
        [0, -1, 0]
      ];

    function aA(EE) {
      const mE = [EE];
      for (let XE = 1; XE <= 4; XE++) XE > 1 && mE.push(`${EE}|meta|rot${XE}`), mE.push(`${EE}|meta|rot${XE}|Running`);
      return mE
    }

    function tA(EE, mE) {
      return [Math.floor(EE[0] / mE), Math.floor(EE[1] / mE), Math.floor(EE[2] / mE)]
    }

    function EP(EE, mE, XE) {
      return `${EE},${mE},${XE}`
    }

    function mP(EE) {
      const mE = EE.split("|")[0];
      if (!EX(mE)) return ZA;
      const XE = Hm[mE];
      if (Vm(XE)) return dA;
      const uE = te(EE);
      return Ym(XE) ? [
        [-uE[0], -uE[1], -uE[2]]
      ] : IO(XE) ? function(EE, mE) {
        const XE = EE[0] - 2 * mE[0],
          uE = EE[2] - 2 * mE[2],
          OE = [];
        for (let pE = -1; pE <= 1; pE++)
          for (let mE = -1; mE <= 1; mE++) OE.push([XE + pE, EE[1], uE + mE]);
        return OE
      }([0, 0, 0], uE) : ZA
    }
    const XP = [.5, .5, .5],
      uP = [.2, .8, .3],
      OP = [.45, 1, .5];
    class pP {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(EE) {
        this.indexed = !0;
        for (const mE of Pm)
          for (const XE of aA(mE)) {
            const mE = EE.blockNameToBlockId(XE, !0),
              uE = mP(XE);
            null !== mE && uE.length > 0 && (this.offsetsList.push(uE), this.offsetsIndexById[mE] = this.offsetsList.length)
          }
      }
      onAfterRender(EE, mE) {
        this.indexed || this.index(EE);
        const XE = performance.now();
        if (XE - this.lastCheckMs < 100) return;
        this.lastCheckMs = XE, this.checks++;
        const uE = kL.f.hI,
          [OE, pE, lE] = tA(mE, uE);
        let UE = !1;
        const DE = [];
        let qE = 0;
        for (let CE = OE - 2; CE <= OE + 2; CE++)
          for (let mE = pE - 1; mE <= pE + 1; mE++)
            for (let OE = lE - 2; OE <= lE + 2; OE++) {
              const pE = qE++,
                lE = EP(CE, mE, OE),
                IE = EE.getChunkVersion(CE, mE, OE);
              let cE = this.chunks.get(lE);
              null !== IE ? (cE || (cE = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(lE, cE)), cE.seenAt = this.checks, cE.checkedVersion !== IE && (cE.checkedVersion = IE, UE = !0), cE.scannedVersion !== IE && XE - cE.scannedAt >= 500 && DE.push({
                slot: pE,
                entry: cE,
                origin: [CE * uE, mE * uE, OE * uE]
              })) : (UE ||= void 0 !== cE, this.chunks.delete(lE))
            }
        this.scanDue(EE, DE) && (UE = !0);
        for (const [CE, IE] of this.chunks) IE.seenAt !== this.checks && (UE ||= IE.machines.length > 0, this.chunks.delete(CE));
        for (const CE of this.chunks.values())
          for (const [mE, XE, uE] of CE.cellChunks)(Math.abs(mE - OE) > 2 || Math.abs(XE - pE) > 1 || Math.abs(uE - lE) > 2) && this.watchCellChunk(EE, mE, XE, uE) && (UE = !0);
        for (const [CE, IE] of this.cellChunks) IE.seenAt !== this.checks && this.cellChunks.delete(CE);
        UE && this.refresh(EE)
      }
      dispose(EE) {
        this.clearMeshes(EE), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(EE, mE) {
        const XE = Math.max(mE.findIndex((EE => {
          let {
            slot: mE
          } = EE;
          return mE >= this.scanFrom
        })), 0);
        let uE = 96;
        for (let OE = 0; OE < mE.length; OE++) {
          const {
            slot: pE,
            entry: lE,
            origin: UE
          } = mE[(XE + OE) % mE.length];
          if (uE -= this.scan(EE, lE, UE), uE <= 0) {
            this.scanFrom = pE + 1;
            break
          }
        }
        return mE.length > 0
      }
      scan(EE, mE, XE) {
        let [uE, OE, pE] = XE;
        const lE = kL.f.hI,
          UE = this.hits;
        UE.length = 0;
        const DE = EE.scanBlocks(uE, OE, pE, uE + lE, OE + lE, pE + lE, this.offsetsIndexById, UE),
          qE = [];
        for (let CE = 0; CE < UE.length; CE += 4) qE.push({
          pos: [UE[CE], UE[CE + 1], UE[CE + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[UE[CE + 3]] - 1]
        });
        return mE.machines = qE, mE.cellChunks = function(EE, mE) {
          const XE = new Set,
            uE = [];
          for (const {
              pos: OE,
              offsets: pE
            }
            of EE)
            for (const [EE, lE, UE] of pE) {
              const pE = tA([OE[0] + EE, OE[1] + lE, OE[2] + UE], mE),
                DE = EP(...pE);
              XE.has(DE) || (XE.add(DE), uE.push(pE))
            }
          return uE
        }(qE, lE), mE.scannedVersion = mE.checkedVersion, mE.scannedAt = performance.now(), Math.max(DE, 1)
      }
      watchCellChunk(EE, mE, XE, uE) {
        const OE = EP(mE, XE, uE),
          pE = EE.getChunkVersion(mE, XE, uE),
          lE = this.cellChunks.get(OE);
        return null === pE ? this.cellChunks.delete(OE) : (null === lE || void 0 === lE ? void 0 : lE.version) === pE ? (lE.seenAt = this.checks, !1) : (this.cellChunks.set(OE, {
          version: pE,
          seenAt: this.checks
        }), !0)
      }
      refresh(EE) {
        const mE = function(EE, mE) {
            const XE = new Set,
              uE = [];
            for (const {
                pos: OE,
                offsets: pE
              }
              of EE)
              for (const [EE, lE, UE] of pE) {
                const pE = OE[0] + EE,
                  DE = OE[1] + lE,
                  qE = OE[2] + UE,
                  CE = `${pE},${DE},${qE}`;
                XE.has(CE) || (XE.add(CE), mE(pE, DE, qE) && uE.push([pE, DE, qE]))
              }
            return uE
          }([...this.chunks.values()].flatMap((EE => EE.machines)), ((mE, XE, uE) => EE.isBlockInLoadedChunk(mE, XE, uE) && 0 === EE.getBlockId(mE, XE, uE))),
          XE = mE.join(";");
        XE !== this.shownKey && (this.shownKey = XE, this.clearMeshes(EE), mE.length > 0 && (this.meshes = [this.build(EE, mE, !1), this.build(EE, mE, !0)]))
      }
      build(EE, mE, XE) {
        const uE = mE[0],
          OE = [],
          pE = [];
        for (const [lE, UE, DE] of mE)(0, rL.d)(OE, pE, [lE - uE[0] + .5, UE - uE[1] + .5, DE - uE[2] + .5], XP, XE);
        return EE.createGameMesh({
          positions: OE,
          indices: pE
        }, {
          rgb: XE ? OP : uP,
          alpha: .4
        }, uE)
      }
      clearMeshes(EE) {
        for (const mE of this.meshes) EE.disposeGameMesh(mE);
        this.meshes = []
      }
    }
    const lP = 1 / .6,
      UP = 200,
      DP = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      qP = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      CP = 2 * Math.PI / 3;
    class IP {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DP;
        this.style = EE, this.particles = null, this.points = new Float32Array(800), this.budget = UP, this.lastMs = 0
      }
      static blade() {
        return new IP(qP)
      }
      Uc(EE, mE) {
        const XE = Math.min(mE.arcStruck, mE.arcPoints.length);
        this.draw(EE, [mE.arcFrom, ...mE.arcPoints], mE.arcPoints.slice(0, XE))
      }
      onBlade(EE, mE) {
        const [XE, uE, OE] = mE.bladeCentre, [pE, lE] = mE.bladeFacing, UE = XE - 1.5 * pE, DE = OE - 1.5 * lE, qE = Math.atan2(lE, pE), CE = [];
        for (let IE = 0; IE <= 8; IE++) {
          const EE = qE - CP / 2 + CP * IE / 8;
          CE.push([UE + 2.5 * Math.cos(EE), uE, DE + 2.5 * Math.sin(EE)])
        }
        this.draw(EE, CE, mE.bladeStruck)
      }
      dispose() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.stop(), this.particles = null
      }
      draw(EE, mE, XE) {
        if (!EE.particlesEnabled() || mE.length < 2) return;
        const uE = performance.now();
        this.budget = Math.min(UP, this.budget + (uE - this.lastMs) / 1e3 * UP), this.lastMs = uE;
        const OE = [];
        let pE = 0,
          lE = mE[0];
        for (const PE of mE.slice(1)) {
          const EE = Math.min(48, Math.round(Math.hypot(PE[0] - lE[0], PE[1] - lE[1], PE[2] - lE[2]) * this.style.perBlock));
          OE.push([lE, PE, EE]), pE += EE, lE = PE
        }
        const UE = XE.length;
        pE += 10 * UE;
        const DE = pE > this.budget ? this.budget / pE : 1;
        if (0 === pE || DE * pE < 1) return;
        const qE = mE[0],
          [CE, IE, cE] = qE,
          LE = this.points;
        let ME = 0;
        const eE = (EE, mE, XE, uE) => {
          const OE = 4 * ME;
          LE[OE] = EE - CE, LE[OE + 1] = mE - IE, LE[OE + 2] = XE - cE, LE[OE + 3] = uE, ME++
        };
        OE.forEach(((EE, mE) => {
          let [XE, uE, OE] = EE;
          const pE = Math.min(Math.floor(OE * DE), UP - ME),
            lE = Math.hypot(uE[0] - XE[0], uE[1] - XE[1], uE[2] - XE[2]),
            UE = 0 === mE && lE > 0 ? Math.min(.5, .1 * lE) / lE : 0;
          for (let DE = 0; DE < pE; DE++) {
            const EE = UE + (DE + .5) / pE * (1 - UE);
            eE(XE[0] + (uE[0] - XE[0]) * EE, XE[1] + (uE[1] - XE[1]) * EE, XE[2] + (uE[2] - XE[2]) * EE, .15)
          }
        }));
        const AE = Math.floor(10 * DE);
        for (let PE = 0; PE < UE; PE++) {
          const [EE, mE, uE] = XE[PE];
          for (let XE = 0; XE < AE && ME < UP; XE++) eE(EE, mE, uE, 2.5)
        }
        this.budget -= ME, this.particles ??= EE.createParticles(function(EE) {
          const [mE, XE] = EE.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: EE.life[0] / lP,
            maxLifeTime: EE.life[1] / lP,
            minSize: EE.size[0],
            maxSize: EE.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [mE[0], mE[1], mE[2], 1],
              maxColor: [XE[0], XE[1], XE[2], 1]
            }, {
              timeFraction: 1,
              minColor: [mE[0], mE[1], mE[2], 0],
              maxColor: [XE[0], XE[1], XE[2], 0]
            }],
            blendMode: eU.c.Add
          }
        }(this.style), {
          pos: qE
        }), this.particles.emitPoints(qE, LE, ME)
      }
    }
    const cP = new Set(["Sky Spring"]);

    function LP(EE, mE, XE) {
      const uE = EE.split("|")[0];
      return "Air" !== mE || XE || ! function(EE) {
        const mE = EE.split("|")[0];
        return void 0 !== dm[mE] || cP.has(mE)
      }(uE) ? null : EE
    }
    class MP {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(EE) {
        const mE = EE - this.lastTapAt >= 300;
        return this.lastTapAt = EE, mE
      }
    }
    class eP {
      constructor() {
        this.presses = new MP, this.predicted = null
      }
      tap(EE, mE) {
        const XE = this.presses.isNewPress(mE);
        return XE && (this.predicted = {
          station: EE,
          at: mE
        }), XE
      }
      consumeServerOpen(EE, mE) {
        const XE = this.predicted;
        return !(null === XE || XE.station !== EE || mE - XE.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class AP {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(EE, mE) {
        return EE && (this.thrustAt = mE), mE - this.thrustAt < 200
      }
    }
    const PP = [.1, .05, .1],
      oP = {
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
        blendMode: eU.c.OneOne
      };
    class JP {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new AP, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Uc(EE, mE) {
        for (const [XE, uE] of mE.baf2JetFlames) EE.isLocalPlayer(XE) || (uE ? this.lit.add(XE) : this.lit.delete(XE))
      }
      onAfterRender(EE, mE) {
        const XE = performance.now(),
          uE = this.hold.lit(this.selfThrusting(EE, mE), XE);
        for (const [OE, pE] of this.flames)(OE === mE ? uE : this.lit.has(OE)) || this.setEmitting(pE, !1), OE === mE || EE.getPositionView(OE) ? !pE.emitting && XE - pE.offAt >= 1300 && (pE.particles.stop(), this.flames.delete(OE)) : (pE.particles.dispose(), this.flames.delete(OE), this.lit.delete(OE));
        uE && this.draw(EE, mE, mE);
        for (const OE of this.lit) this.draw(EE, mE, OE)
      }
      dispose() {
        for (const EE of this.flames.values()) EE.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(EE, mE) {
        var XE;
        const uE = EE.getLocalPlayerMovement();
        return !!uE && (null !== (OE = {
          option: null !== (XE = EE.getClientOption(mE, "jumpHoldThrust")) && void 0 !== XE ? XE : null,
          jumping: uE.jumpHeld,
          onGround: uE.onGround,
          alive: EE.isAlive(mE)
        }).option && OE.option.maxUpSpeed >= 0 && OE.jumping && !OE.onGround && OE.alive);
        var OE
      }
      draw(EE, mE, XE) {
        var uE, OE;
        const pE = this.pos;
        if (!EE.readDrawnPosition(XE, pE)) return;
        const lE = EE.readDrawnPosition(mE, this.camera) ? this.camera : pE;
        if (!((pE[0] - lE[0]) ** 2 + (pE[1] - lE[1]) ** 2 + (pE[2] - lE[2]) ** 2 < 1600) || !EE.particlesEnabled()) {
          const EE = this.flames.get(XE);
          return void(EE && this.setEmitting(EE, !1))
        }
        const UE = null !== (uE = this.flames.get(XE)) && void 0 !== uE ? uE : this.create(EE, XE, pE),
          DE = null !== (OE = EE.getDrawnHeading(XE)) && void 0 !== OE ? OE : 0,
          qE = this.at;
        qE[0] = pE[0] - .35 * Math.sin(DE), qE[1] = pE[1] + 1.05, qE[2] = pE[2] - .35 * Math.cos(DE), UE.particles.moveTo(qE), this.setEmitting(UE, !0)
      }
      setEmitting(EE, mE) {
        EE.emitting !== mE && (EE.emitting = mE, mE || (EE.offAt = performance.now()), EE.particles.setEmitRate(mE ? 60 : 0))
      }
      create(EE, mE, XE) {
        const uE = {
          particles: EE.createParticles(oP, {
            pos: XE,
            half: PP
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(mE, uE), uE
      }
    }

    function TP(EE) {
      return "Reactor Frame" === kX("reactor", EE)
    }

    function yP(EE) {
      return SX("reactor", EE) && !TP(EE) && (EE.startsWith("Reactor Glass") || EE.startsWith("Reactor Port"))
    }
    const bP = "baf2Goal";
    class HP {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [TO.n.subscribe("setDirectionArrow", (EE => {
          let {
            id: mE,
            position: XE
          } = EE;
          mE === bP && (this.goal = XE, this.checkedAt = -1 / 0)
        })), TO.n.subscribe("clearDirectionArrow", (EE => {
          let {
            id: mE
          } = EE;
          null !== mE && mE !== bP || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const EE of this.subs) TO.n.unsubscribe(EE)
      }
      sideOf(EE, mE, XE, uE) {
        const OE = this.goal;
        if (!OE) return 0;
        XE - this.checkedAt > 1e3 && (this.checkedAt = XE, this.open = function(EE, mE) {
          const [XE, uE, OE] = EE.map(Math.floor);
          if (!yP(mE(XE, uE, OE))) return null;
          for (const [pE, lE] of [
              [1, 0],
              [0, 1]
            ]) {
            const EE = mE(XE + pE, uE, OE + lE),
              UE = mE(XE - pE, uE, OE - lE);
            if (TP(UE) && yP(EE)) return [pE, 0, lE];
            if (TP(EE) && yP(UE)) return [0 - pE, 0, 0 - lE]
          }
          return null
        }(OE, ((mE, XE, uE) => EE.blockIdToBlockName(EE.getBlockId(mE, XE, uE)))));
        const pE = this.open;
        if (!pE) return 0;
        const lE = uE(OE);
        if (Math.abs(lE.x - mE.x) > .05 || Math.abs(lE.y - mE.y) > .05) return 0;
        const UE = uE([OE[0] + pE[0], OE[1], OE[2] + pE[2]]).x - lE.x;
        return Math.abs(UE) < .3 ? 0 : UE > 0 ? 1 : -1
      }
    }
    class hP {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new HP, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.KL = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.aT = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((EE => {
          for (const mE of EE) mE.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(mE.target, mE.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.KL || this.clear()
        }, window.addEventListener("resize", this.aT)
      }
      onAfterRender(EE, mE) {
        var XE;
        this.api = EE, this.project = null !== (XE = null === mE || void 0 === mE ? void 0 : mE.projectWorldPosToScreenPos) && void 0 !== XE ? XE : null, this.queued || this.KL || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.KL = !0;
        for (const EE of this.moved.keys()) EE.style.transform = "";
        this.moved.clear();
        for (const EE of this.sideLabels.keys()) EE.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.aT)
      }
      clear() {
        for (const pE of this.moved.keys()) pE.isConnected || this.moved.delete(pE);
        for (const pE of this.sideLabels.keys()) pE.isConnected || this.sideLabels.delete(pE);
        if (0 === this.arrows.length) return;
        const EE = performance.now(),
          mE = EE - this.refreshedAt > 1e3;
        mE && (this.refreshedAt = EE, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const XE = this.trackerBox(),
          uE = this.barsBox(),
          OE = this.toastBox(mE);
        (XE || uE || OE) && mE && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let pE = 0; pE < this.arrows.length; pE++) {
          const mE = this.arrows[pE];
          this.labelOffsets.set(mE, this.runLabelAside(mE, EE));
          const lE = (XE ? this.shiftLeftOf(mE, XE) : 0) || this.shiftOnScreen(mE),
            UE = Math.min(uE ? this.liftAbove(mE, uE, lE) : 0, OE ? this.liftAbove(mE, OE, lE) : 0),
            DE = this.moved.get(mE);
          if (0 !== lE || 0 !== UE) {
            const EE = 0 === UE ? `translateX(${lE}px)` : `translate(${lE}px, ${UE}px)`;
            DE !== EE && (mE.style.transform = EE, this.moved.set(mE, EE))
          } else void 0 !== DE && (mE.style.transform = "", this.moved.delete(mE))
        }
      }
      trackerBox() {
        var EE, mE;
        const XE = null !== (EE = this.tracker) && void 0 !== EE && EE.isConnected ? this.tracker : null !== (mE = this.trackers[0]) && void 0 !== mE ? mE : null;
        if (XE !== this.tracker && this.watch(XE), this.boxStale && XE) {
          var uE, OE, pE;
          this.boxStale = !1;
          const EE = XE.closest(".NoRoom") ? null : XE.getBoundingClientRect(),
            mE = EE && EE.width > 0 ? null === (uE = this.hud) || void 0 === uE ? void 0 : uE.getBoundingClientRect() : void 0,
            lE = EE && mE ? Math.max(EE.top, mE.top) : null !== (OE = null === EE || void 0 === EE ? void 0 : EE.top) && void 0 !== OE ? OE : 0,
            UE = EE && mE ? Math.min(EE.bottom, mE.bottom) : null !== (pE = null === EE || void 0 === EE ? void 0 : EE.bottom) && void 0 !== pE ? pE : 0;
          this.box = EE && EE.width > 0 && UE > lE ? {
            left: EE.left,
            top: lE,
            right: EE.right,
            bottom: UE
          } : null
        }
        return XE ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var EE;
          this.barsStale = !1;
          const mE = null === (EE = this.statBars[0]) || void 0 === EE ? void 0 : EE.getBoundingClientRect();
          this.bars = mE && mE.width > 0 && mE.height > 0 ? {
            left: mE.left,
            top: mE.top,
            right: mE.right,
            bottom: mE.bottom
          } : null
        }
        return this.bars
      }
      toastBox(EE) {
        var mE;
        const XE = null !== (mE = this.toasts[0]) && void 0 !== mE ? mE : null;
        if (XE !== this.toastEl || EE && XE) {
          this.toastEl = XE;
          const EE = null === XE || void 0 === XE ? void 0 : XE.getBoundingClientRect();
          this.toast = EE && EE.width > 0 && EE.height > 0 ? {
            left: EE.left,
            top: EE.top,
            right: EE.right,
            bottom: EE.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(EE, mE, XE) {
        var uE;
        const OE = this.anchorOf(EE);
        if (!OE) return 0;
        const pE = OE.x + XE + (null !== (uE = this.labelOffsets.get(EE)) && void 0 !== uE ? uE : 0),
          {
            halfWidth: lE,
            labelled: UE
          } = this.extentOf(EE),
          DE = OE.y + this.em * (UE ? 6.2 : 3);
        return DE < mE.top - 6 || pE + lE < mE.left - 6 || pE - lE > mE.right + 6 ? 0 : mE.top - 6 - DE
      }
      watch(EE) {
        var mE, XE;
        this.tracker && this.sizes.unobserve(this.tracker), null === (mE = this.hud) || void 0 === mE || mE.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = EE, this.hud = null !== (XE = null === EE || void 0 === EE ? void 0 : EE.closest(".Baf2QuestHud")) && void 0 !== XE ? XE : null, this.box = null, this.boxStale = !0, EE && this.sizes.observe(EE), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(EE, mE) {
        var XE;
        const uE = this.anchorOf(EE);
        if (!uE) return 0;
        const {
          y: OE
        } = uE, pE = uE.x + (null !== (XE = this.labelOffsets.get(EE)) && void 0 !== XE ? XE : 0), lE = this.em, {
          halfWidth: UE,
          labelled: DE
        } = this.extentOf(EE), qE = OE - lE, CE = pE + UE;
        return OE + lE * (DE ? 6.2 : 3) < mE.top || qE > mE.bottom || CE < mE.left - 6 || pE - UE > mE.right ? 0 : Math.max(mE.left - 6 - CE, 6 - (pE - UE))
      }
      shiftOnScreen(EE) {
        var mE;
        const XE = this.anchorOf(EE);
        if (!XE) return 0;
        const {
          halfWidth: uE
        } = this.extentOf(EE), OE = XE.x + (null !== (mE = this.labelOffsets.get(EE)) && void 0 !== mE ? mE : 0), pE = OE + uE - (this.innerWidth - 6);
        return pE > 0 ? -pE : Math.max(0, 6 - (OE - uE))
      }
      runLabelAside(EE, mE) {
        var XE;
        let uE = null;
        for (let lE = 0; lE < EE.children.length; lE++) EE.children[lE].classList.contains("DirectionArrowLabel") && (uE = EE.children[lE]);
        if (!uE) return 0;
        const OE = EE.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(EE) : null,
          pE = (OE && this.api ? this.side.sideOf(this.api, {
            x: OE.x / this.innerWidth * 100,
            y: OE.y / this.innerHeight * 100
          }, mE, this.project) : 0) * this.halfWidthOf(uE);
        return pE !== (null !== (XE = this.sideLabels.get(uE)) && void 0 !== XE ? XE : 0) && (uE.style.transform = 0 === pE ? "" : `translateX(-50%) translateX(${pE}px)`, 0 === pE ? this.sideLabels.delete(uE) : this.sideLabels.set(uE, pE)), pE
      }
      extentOf(EE) {
        let mE = this.em,
          XE = !1;
        for (let uE = 0; uE < EE.children.length; uE++) {
          const OE = EE.children[uE],
            pE = OE.classList.contains("DirectionArrowLabel");
          XE ||= pE, (pE || OE.classList.contains("DirectionArrowDistance")) && (mE = Math.max(mE, this.halfWidthOf(OE)))
        }
        return {
          halfWidth: mE,
          labelled: XE
        }
      }
      halfWidthOf(EE) {
        let mE = this.halfWidths.get(EE);
        return void 0 === mE && (mE = EE.offsetWidth / 2, this.halfWidths.set(EE, mE), this.sizes.observe(EE), this.labels.add(EE)), mE
      }
      forgetGoneLabels() {
        for (const EE of this.labels) EE.isConnected || (this.sizes.unobserve(EE), this.halfWidths.delete(EE), this.labels.delete(EE))
      }
      anchorOf(EE) {
        const mE = EE.style.translate,
          XE = this.anchors.get(EE);
        if (XE && XE.translate === mE && XE.innerWidth === this.innerWidth && XE.innerHeight === this.innerHeight) return XE;
        const uE = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(mE);
        if (!uE) return null;
        const OE = {
          translate: mE,
          x: parseFloat(uE[1]) / 100 * this.innerWidth,
          y: parseFloat(uE[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(EE, OE), OE
      }
    }
    const jP = "Baf2ArrowText";

    function zP(EE, mE) {
      const XE = EE.rows.find((EE => EE.current));
      return iE(EE.tutorial) && null !== XE && void 0 !== XE && XE.item && RO(XE) && jE(XE.item).includes(mE) ? XE.item : null
    }
    const QP = new class {
      constructor(EE) {
        this.select = EE, this.picks = new Map
      }
      open(EE, mE, XE) {
        const uE = zP(mE, EE);
        null !== uE && this.gL(EE, uE, XE)
      }
      follow(EE, mE) {
        if (UE())
          for (const [XE, {
              item: uE,
              had: OE
            }] of this.picks) {
            const pE = zP(EE, XE);
            pE !== uE && (null !== pE && mE(uE) > OE ? this.gL(XE, pE, mE) : this.picks.delete(XE))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      gL(EE, mE, XE) {
        this.picks.set(EE, {
          item: mE,
          had: XE(mE)
        }), this.select(EE, mE)
      }
    }(yO.r);

    function SP(EE) {
      return mE => {
        let XE = 0;
        for (const uE of EE.getInventoryItems())(null === uE || void 0 === uE ? void 0 : uE.name) === mE && (XE += null === uE.amount ? 1 : Math.max(uE.amount, 0));
        return XE
      }
    }

    function iP(EE, mE, XE, uE) {
      var OE;
      EE.getClientOption(mE, "canCraft") && "inventory" !== (null === (OE = UO.f.topDialog()) || void 0 === OE ? void 0 : OE.menu) && (QP.open(XE, uE.get(), SP(EE)), UO.f.toggleDialog("inventory", XE))
    }
    let sP = null,
      RP = !1;

    function BP(EE) {
      const mE = (0, Cp.b)();
      EE === sP && mE === RP || (sP = EE, RP = mE, (0, yO.s)(function(EE, mE) {
        const XE = new Map;
        for (let uE = EE + 1; uE <= OE.length; uE++) {
          const OE = sp(uE, EE, mE);
          if (OE)
            for (const mE of PE(uE).unlocks) XE.set(mE, {
              ...OE,
              stepsAway: uE - EE
            })
        }
        return XE
      }(EE, mE)))
    }

    function fP() {
      return (0, yO.w)(ip(Object.keys(hE), hp)), () => {
        (0, yO.w)([])
      }
    }

    function KP(EE, mE, XE) {
      var uE, OE;
      const pE = EE.getTargetedBlock();
      if (!pE || ! function(EE, mE, XE) {
          if ("Chest" !== mE) return !1;
          const uE = EE.split("|")[0];
          if (!EX(uE) || 0 === Hm[uE].outputSlots.length) return !1;
          const OE = te(EE);
          return XE[0] === OE[0] && XE[1] === OE[1] && XE[2] === OE[2]
        }(XE, null === (uE = EE.GV(mE)) || void 0 === uE ? void 0 : uE.name, pE.normal)) return !1;
      const [lE, UE, DE] = pE.GK, qE = EE.getBlockId(lE, UE, DE);
      return 0 === qE || !0 === (null === (OE = QE.f[qE]) || void 0 === OE ? void 0 : OE.canBePlacedOver)
    }
    var gP = XE(13259);
    const WP = new Set(lX.e);
    class xP {
      constructor(EE) {
        this.toasts = EE, this.lastAt = -1 / 0
      }
      onAltAction(EE, mE, XE) {
        const uE = EE.getTargetedBlock();
        if (!uE || function(EE) {
            const mE = EE.split("|")[0];
            return EX(mE) || null !== Mu(mE) || bE(mE) || lX.e.includes(mE)
          }(XE) && !WP.has(XE.split("|")[0])) return;
        const OE = EE.GV(mE);
        if (!OE || !WP.has(OE.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const pE = OE.typeObj.id,
          [lE, UE, DE] = uE.GK,
          qE = EE.getBlockId(lE, UE, DE),
          CE = QE.f[qE];
        (0 === qE || null !== CE && void 0 !== CE && CE.Oc || null !== CE && void 0 !== CE && CE.canBePlacedOver) && EE.isSolidToPlayerBlockId(pE) && EE.canModifyBlockAt(lE, UE, DE) && EE.wmE(lE, UE, DE, pE) && !EE.wmE(lE, UE, DE, pE, mE) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, GE._c)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, GE.r.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class NP {
      constructor(EE) {
        this.show = EE, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(EE, mE, XE) {
        var uE;
        if (!mE) return this.started = null, void this.gatedThisHold.clear();
        if (!EE) return void(this.started = null);
        const OE = `${EE.x},${EE.y},${EE.z},${EE.held}`;
        if (OE === this.started) return;
        this.started = OE;
        const pE = ju(EE.y) ? fA(EE.block, EE.held, EE.level) : null;
        if (null === pE || this.gatedThisHold.has(OE)) return;
        this.gatedThisHold.add(OE);
        const lE = EE.block.split("|")[0];
        XE - (null !== (uE = this.hintedAt.get(lE)) && void 0 !== uE ? uE : -1 / 0) < 5e3 || (this.hintedAt.set(lE, XE), this.show({
          baf2ToastText: KA(pE, EE.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var FP = XE(51);

    function wP(EE, mE) {
      const XE = [...EE.baf2CoreBankPaused];
      for (const [OE] of EE.baf2CoreBanked) XE.push(OE);
      for (const lE of OE) {
        for (const {
            item: EE
          }
          of lE.cost) XE.push(EE);
        for (const EE of lE.newDeposits) XE.push(EE.block);
        for (const EE of lE.unlocks) XE.push(EE, zE(EE));
        lE.reward && XE.push(lE.reward);
        for (const {
            item: EE
          }
          of null !== (uE = null === (pE = lE.charge) || void 0 === pE ? void 0 : pE.items) && void 0 !== uE ? uE : []) {
          var uE, pE;
          XE.push(EE)
        }
      }
      return {
        message: EE,
        itemNames: mE([...new Set(XE)])
      }
    }
    const GP = "baf2MultiblockGuide";
    const vP = new Map;
    const nP = function(EE, mE, XE, OE) {
      let {
        localPlayerId: pE
      } = OE;
      const lE = new dl,
        UE = new fc,
        qE = new wc,
        CE = new Nc(qE),
        IE = (EE, mE) => {
          mE ? CE.observe(EE) : CE.unobserve(EE)
        },
        cE = new xc,
        LE = new vc(IE),
        ME = EE => LE.covers(EE),
        eE = new qL;
      let AE;
      const PE = new ol(((EE, mE) => {
          AE.sendMessageToServer(EE, mE)
        })),
        oE = () => {
          PE.send("baf2QuestBookRequest", null)
        },
        TE = EE => {
          PE.send(sE, EE)
        },
        yE = EE => function(EE, mE, XE) {
          const uE = {};
          for (const OE of XE) {
            let XE = vP.get(OE);
            void 0 === XE && (XE = EE.getItemStat(mE, OE, "displayName"), vP.set(OE, XE)), uE[OE] = XE
          }
          return uE
        }(AE, pE, EE),
        HE = new zO(oE),
        hE = new hL((() => pO.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        jE = new uC(PE, HE, hE),
        zE = new iL,
        SE = new xP(hE),
        iE = new NP((EE => {
          hE.show(EE, EE.baf2ToastMs)
        })),
        BE = new NL(IE),
        fE = new DA(BE),
        KE = new Cl,
        gE = new sA,
        WE = new Kl,
        xE = new YL({
          read: () => !1 !== FP.f.getItem(GP),
          write: EE => {
            FP.f.setItem(GP, EE)
          }
        }),
        NE = new PM(xE),
        FE = new TM(xE),
        wE = new wM(xE, (EE => function(EE, mE) {
          const XE = BU(mE.w, mE.h, mE.d),
            uE = new Uint8Array(XE);
          for (let OE = 0; OE < XE; OE++) {
            const XE = cM(EE, GX(mE, YX(mE, OE)));
            uE[OE] = null === XE ? 0 : SU(XE)
          }
          return uE
        }(AE, EE)), TE),
        nE = new GM(xE, TE),
        VE = new NM,
        YE = (EE, mE) => {
          let [XE, uE, OE] = EE;
          VE.answered(mE) || hE.show({
            baf2ToastText: [(0, GE._c)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: XE,
                h: uE,
                d: OE
              }
            }, GE.r.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      wE.onSizeNotTaken(YE), nE.onSizeNotTaken(YE);
      const kE = new YM,
        rE = new je(xE),
        aE = new Qe,
        tE = new Ne(aE),
        Em = new de,
        Xm = new qA,
        um = new JA(Xm),
        Om = new iA(Xm),
        Um = Xm.lookSource(),
        Dm = new VA({
          handles: EE => Um.handles(EE) || EE === vE,
          line: (EE, mE) => EE === vE ? function(EE, mE, XE) {
            var uE;
            const OE = dE(null === (uE = mE.at(XE)) || void 0 === uE ? void 0 : uE.item);
            return null === OE ? {
              key: `${GA}lookFarmEmpty`
            } : {
              key: EE.blockIdToBlockName(EE.getBlockId(XE[0], XE[1], XE[2])).endsWith("|Running") ? `${GA}lookFarmRunning` : `${GA}lookFarmWaiting`,
              keys: {
                mob: ZE(OE)
              }
            }
          }(AE, BE, mE) : Um.line(EE, mE),
          version: () => Um.version() + BE.version()
        }, (EE => bM(xE.all(), EE, (EE => cM(AE, EE)))), (() => HE.get().tier)),
        qm = new Ce,
        Cm = new pP,
        cm = new IP,
        Lm = IP.blade(),
        Mm = new JP,
        em = new BL,
        Am = new hP,
        om = new eP,
        Jm = new MP;
      let Tm = -1 / 0,
        ym = -1 / 0,
        bm = -1 / 0;
      const hm = () => {
          PE.send(mm, {
            baf2IslandsAction: "close"
          }), bm = Date.now()
        },
        jm = [];

      function zm(EE) {
        var mE, XE, uE, OE, pE, lE, DE;
        "core" === (null === (mE = UE.get()) || void 0 === mE ? void 0 : mE.kind) && "core" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && PE.send(JE, {
          baf2CoreAction: "close"
        }), "power" === (null === (XE = UE.get()) || void 0 === XE ? void 0 : XE.kind) && "power" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && PE.send("baf2PowerClose", null), "water" === (null === (uE = UE.get()) || void 0 === uE ? void 0 : uE.kind) && "water" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && PE.send(pm.u, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (OE = UE.get()) || void 0 === OE ? void 0 : OE.kind) && "terminal" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && PE.send(lm, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (pE = UE.get()) || void 0 === pE ? void 0 : pE.kind) && "islands" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && hm();
        const qE = Xm.getStatus();
        "collider" === (null === (lE = UE.get()) || void 0 === lE ? void 0 : lE.kind) && "collider" !== (null === EE || void 0 === EE ? void 0 : EE.kind) && qE && PE.send(Im, {
          baf2ColAt: qE.baf2ColAt,
          baf2ColAction: "close"
        });
        const CE = EE => "reactor" === EE || "battery" === EE;
        if (CE(null === (DE = UE.get()) || void 0 === DE ? void 0 : DE.kind) && !CE(null === EE || void 0 === EE ? void 0 : EE.kind)) {
          var IE, cE, LE;
          const EE = "reactor" === (null === (IE = UE.get()) || void 0 === IE ? void 0 : IE.kind) ? null === (cE = wE.get()) || void 0 === cE ? void 0 : cE.status.baf2RxAt : null === (LE = nE.get()) || void 0 === LE ? void 0 : LE.status.baf2BatAt;
          EE && TE(RE(EE, "close"))
        }
        "quests" === (null === EE || void 0 === EE ? void 0 : EE.kind) && oE(), UE.set(EE), null === EE && zE.release()
      }

      function Qm() {
        (0, OO.q)(), zm(null)
      }
      let Sm = new Set,
        im = !1;
      const sm = {
        onCreate: EE => {
          AE = EE, AE.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const mE of Pm) {
            const EE = Hm[mE].inputSlots ? cU(lE) : qU(mE, lE, KE, PE);
            jm.push((0, XO.f)(mE, EE))
          }
          jm.push((0, OO.P)((0, uE.createElement)(uE.Fragment, null, (0, uE.createElement)(Yc, {
            controller: LE
          }), (0, uE.createElement)(GL, {
            store: BE
          }), (0, uE.createElement)(rA, {
            store: Dm
          }), (0, uE.createElement)(bL, {
            store: HE
          }), (0, uE.createElement)(QL, {
            store: hE
          }), (0, uE.createElement)(sL, {
            store: zE
          }), (0, uE.createElement)(KL, {
            store: em
          }), (0, uE.createElement)(VM, {
            store: kE
          }), (0, uE.createElement)(Se, {
            store: aE
          })), {
            content: (0, uE.createElement)(Kc, {
              requests: PE,
              store: UE,
              power: KE,
              water: WE,
              reactor: wE,
              battery: nE,
              collider: Xm,
              terminal: gE,
              quests: HE,
              tutorial: jE,
              close: OO.r,
              leave: () => {
                zE.dropHeld(), (0, OO.q)()
              },
              askIslands: () => {
                bm = -1 / 0, Tm = Date.now(), PE.send(mm, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, OO.q)(), UO.f.openPage(XX.o.SOCIAL)
              },
              showCore: EE => {
                zm({
                  kind: "core",
                  core: EE
                }), PE.send(JE, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              zm(null)
            }
          })), jm.push((0, uO.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              zm({
                kind: "quests"
              }), (0, OO.E)()
            }
          })), jm.push(function(EE, mE) {
            let XE = null,
              uE = () => {};
            const OE = mE => {
              var OE;
              let {
                tutorial: pE,
                tutorialKnown: lE
              } = mE;
              (null === (OE = XE) || void 0 === OE ? void 0 : OE.tutorial) === pE && XE.tutorialKnown === lE || (XE = {
                tutorial: pE,
                tutorialKnown: lE
              }, uE = (0, uO.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: mC[pE],
                icon: {
                  kind: "icon",
                  name: EC[pE]
                },
                iconOnly: !0,
                disabled: !lE,
                className: "Baf2TutorialButton",
                onClick: () => {
                  EE.next()
                }
              }))
            };
            OE(mE.get());
            const pE = TO.n.subscribe(HO, OE);
            return () => {
              TO.n.unsubscribe(pE), uE()
            }
          }(jE, HE)), im = !1, jm.push((0, Cp.h)((() => {
            null !== sP && BP(sP)
          }))), jm.push(fP()), jm.push(wO()), jm.push(function(EE) {
            const mE = SP(EE),
              XE = TO.n.subscribe(HO, (EE => {
                QP.follow(EE, mE)
              }));
            return () => {
              TO.n.unsubscribe(XE), QP.clear()
            }
          }(AE)), jm.push(function() {
            const EE = document.documentElement,
              mE = (0, IL.e)(".InvenBodyRight", [], (() => {
                const mE = document.querySelector(".InvenBodyRight");
                mE && EE.style.setProperty("--baf2-backpack-width", `${mE.offsetWidth}px`)
              }));
            return () => {
              mE(), EE.style.removeProperty("--baf2-backpack-width")
            }
          }()), jm.push(function() {
            const EE = document.documentElement;
            return EE.classList.add(jP), () => {
              EE.classList.remove(jP)
            }
          }()), jm.push((() => {
            CE.dispose(), qE.dispose()
          })), eE.start(AE), jm.push((() => {
            eE.dispose(), Mm.dispose(), fE.dispose()
          }))
        },
        onClose: () => {
          (0, yO.t)([]), NO = null, xO = new Set, sP = null, (0, yO.s)(new Map), vP.clear();
          for (const EE of jm) EE();
          HE.dispose(), Dm.dispose(), hE.dispose(), zE.dispose(), qm.dispose(), Cm.dispose(AE), NE.dispose(AE), FE.dispose(AE), rE.dispose(AE), tE.dispose(AE), aE.dispose(), Em.dispose(), xE.dispose(), wE.dispose(), nE.dispose(), kE.dispose(), cm.dispose(), Lm.dispose(), em.dispose(), um.dispose(AE), Om.dispose(AE), Xm.dispose(), Am.dispose()
        },
        onAfterRender: (EE, mE) => {
          var XE, uE, OE;
          try {
            eE.onAfterRender(mE)
          } catch (qE) {
            console.error("Error drawing BAF2 belt items", qE)
          }
          try {
            Mm.onAfterRender(AE, pE)
          } catch (qE) {
            console.error("Error drawing BAF2 jet flames", qE)
          }
          im || (im = !0, PE.send("baf2ClientReady", null));
          const lE = AE.getPositionView(pE);
          LE.onAfterRender(mE, lE, cE), BE.onAfterRender(mE, lE, cE, ME), CE.run(cE), qm.onAfterRender(AE, lE), Cm.onAfterRender(AE, lE), fE.onAfterRender(AE, lE), NE.onAfterRender(AE, lE), FE.onAfterRender(AE, pE, lE), rE.onAfterRender(AE, pE, lE), tE.onAfterRender(AE, pE), Em.onAfterRender(AE, lE), HE.onPlayerY(lE[1]), um.onAfterRender(AE), Om.onAfterRender(AE, pE, lE);
          const DE = AE.getTargetedBlock();
          Dm.onAfterRender(AE, pE, null !== (XE = null === DE || void 0 === DE ? void 0 : DE.TY) && void 0 !== XE ? XE : 0, null !== (uE = null === DE || void 0 === DE ? void 0 : DE.position) && void 0 !== uE ? uE : null), Am.onAfterRender(AE, mE), iE.onMining(function(EE, mE) {
            var XE, uE;
            const OE = EE.getMiningBlock();
            if (!OE) return null;
            const pE = (0, QE.d)(EE.getBlockId(OE[0], OE[1], OE[2])),
              lE = null !== (XE = null === (uE = EE.GV(mE)) || void 0 === uE ? void 0 : uE.name) && void 0 !== XE ? XE : null,
              UE = EE.getItemStat(mE, pE.split("|")[0], "harvestLevel");
            return {
              block: pE,
              x: OE[0],
              y: OE[1],
              z: OE[2],
              held: lE,
              level: UE
            }
          }(AE, pE), AE.isMining(), performance.now()), "dropMap" === (null === (OE = UE.get()) || void 0 === OE ? void 0 : OE.kind) && ju(lE[1]) && Qm()
        },
        onPlayerChangeBlock: (EE, mE, XE, uE, OE, lE) => {
          EE === pE && function(EE, mE, XE, uE, OE, pE, lE) {
            const UE = LP(pE, lE, EE.isPlayerCrouching(mE));
            if (null === UE) return;
            if (EE.cc(XE, uE, OE, UE), !EE.getClientOption(mE, "canPickUpItems")) return;
            const DE = dm[UE.split("|")[0]];
            var qE, CE, IE;
            void 0 !== DE && (qE = EE.getInventoryItems(), CE = DE, IE = kL.f.maxItemStackSize, EE.getInventoryFreeSlotCount(mE) > 0 || qE.some((EE => null !== EE && EE.name === CE && null !== EE.amount && EE.amount < IE))) && EE.playSound(mE, (0, gP.c)("pickUp"), .5, 1)
          }(AE, EE, mE, XE, uE, OE, lE)
        },
        onPlayerAltAction: (EE, mE, XE, uE, OE) => {
          var lE, UE;
          if (!AE.getClientOption(pE, "canPickUpItems")) return;
          const DE = null !== (lE = null === (UE = AE.GV(pE)) || void 0 === UE ? void 0 : UE.name) && void 0 !== lE ? lE : null,
            qE = function(EE, mE) {
              const XE = EE.split("|")[0];
              return bE(XE) && mE !== Yu && "Sky Pack" !== mE ? XE : null
            }(OE, DE);
          if (null !== qE) return void(om.tap(qE, performance.now()) && iP(AE, pE, qE, HE));
          if (!iu(DE)) return;
          const CE = Jm.isNewPress(performance.now()),
            IE = function(EE, mE, XE) {
              return !iu(mE) || XE ? null : Nu(EE)
            }(OE, DE, AE.isPlayerCrouching(pE));
          null !== IE && CE && AE.cc(mE, XE, uE, IE)
        },
        onPlayerAttemptAltAction: (EE, mE, XE, uE, OE) => {
          if (function(EE, mE, XE, uE, OE) {
              "Workbench" === uE.split("|")[0] && EE.getClientOption(XE, "canCraft") && (QP.open("Workbench", OE.get(), SP(EE)), mE.send("baf2WorkbenchOpened", null))
            }(AE, PE, pE, OE, HE), KP(AE, pE, OE)) return "preventAction";
          SE.onAltAction(AE, pE, OE)
        },
        onReceivedMessageFromServer: (EE, mE) => {
          if ("baf2MachineStatus" === EE) {
            var XE, uE, OE, qE, CE, IE, cE, ME, oE, JE, TE, bE, jE, QE, SE, iE;
            const EE = mE,
              pE = EE.baf2MachineTaught;
            lE.set(EE.baf2MachinePos, {
              status: EE.baf2MachineStatus,
              power: null !== (XE = EE.baf2MachinePower) && void 0 !== XE ? XE : null,
              opLeftMs: null !== (uE = EE.baf2MachineOpLeftMs) && void 0 !== uE ? uE : null,
              dug: EE.baf2MachineYield ? {
                item: EE.baf2MachineYield,
                name: yE([EE.baf2MachineYield])[EE.baf2MachineYield]
              } : null,
              powerCap: null !== (OE = EE.baf2MachinePowerCap) && void 0 !== OE ? OE : null,
              powerRates: null !== (qE = EE.baf2MachinePowerRates) && void 0 !== qE ? qE : null,
              coupled: !0 === EE.baf2MachineCoupled,
              couplerLevel: null !== (CE = EE.baf2MachineCoupler) && void 0 !== CE ? CE : 1,
              taught: pE,
              taughtName: pE ? yE([pE])[pE] : null,
              tier: null !== (IE = EE.baf2MachineTier) && void 0 !== IE ? IE : null,
              input: null !== (cE = EE.baf2MachineInput) && void 0 !== cE ? cE : null,
              inertCoupler: null !== (ME = EE.baf2MachineInertCoupler) && void 0 !== ME ? ME : null,
              inputShort: null !== (oE = EE.baf2MachineInputShort) && void 0 !== oE ? oE : null,
              field: null !== (JE = EE.baf2MachineField) && void 0 !== JE ? JE : null,
              noSeeds: !0 === EE.baf2MachineNoSeeds,
              doubleRelay: !0 === EE.baf2MachineDoubleRelay,
              fuelFed: !0 === EE.baf2MachineFuelFed,
              fuelFeeds: !0 === EE.baf2MachineFuelFeeds,
              coreFull: !0 === EE.baf2MachineCoreFull,
              waterUnpowered: !0 === EE.baf2MachineWaterUnpowered,
              powerShort: !0 === EE.baf2MachinePowerShort,
              powerWait: !0 === EE.baf2MachinePowerWait,
              reactorPowered: !0 === EE.baf2MachineReactorPowered,
              fuelLeftMs: null !== (TE = EE.baf2MachineFuelLeftMs) && void 0 !== TE ? TE : null,
              burning: null !== (bE = EE.baf2MachineBurning) && void 0 !== bE ? bE : null,
              fuelKeep: null !== (jE = EE.baf2MachineFuelKeep) && void 0 !== jE ? jE : null,
              water: null !== (QE = EE.baf2MachineWater) && void 0 !== QE ? QE : null,
              farm: null !== (SE = EE.baf2MachineFarm) && void 0 !== SE ? SE : null,
              cryo: null !== (iE = EE.baf2MachineCryo) && void 0 !== iE ? iE : null
            })
          } else if ("baf2StationOpen" === EE) {
            const EE = mE.baf2Station;
            om.consumeServerOpen(EE, performance.now()) || iP(AE, pE, EE, HE)
          } else if ("baf2Power" === EE) {
            const EE = mE;
            KE.set(EE), EE.baf2PowerOpen && (zm({
              kind: "power"
            }), (0, OO.E)())
          } else if (EE === pm.r) {
            const EE = mE;
            WE.set(EE), EE.baf2WaterOpen && (zm({
              kind: "water"
            }), (0, OO.E)())
          } else if ("baf2RxPlans" === EE) {
            var sE, RE, fE;
            const EE = mE;
            xE.Uc(EE);
            const XE = new Set(EE.baf2RxPlanList.map((EE => {
              let [mE, XE, uE] = EE;
              return `${mE},${XE},${uE}`
            })));
            kE.retain(XE);
            const uE = null === (sE = UE.get()) || void 0 === sE ? void 0 : sE.kind,
              OE = "reactor" === uE ? null === (RE = wE.get()) || void 0 === RE ? void 0 : RE.status.baf2RxAt : "battery" === uE ? null === (fE = nE.get()) || void 0 === fE ? void 0 : fE.status.baf2BatAt : void 0;
            OE && Sm.has(OE.join(",")) && !XE.has(OE.join(",")) && Qm(), Sm = XE
          } else if ("baf2RxStatus" === EE) {
            const EE = mE;
            wE.set(EE), EE.baf2RxOpen && (zm({
              kind: "reactor"
            }), (0, OO.E)())
          } else if ("baf2BatStatus" === EE) {
            const EE = mE;
            nE.set(EE), EE.baf2BatOpen && (zm({
              kind: "battery"
            }), (0, OO.E)())
          } else if ("baf2RxAlarm" === EE) kE.Uc(mE);
          else if ("baf2Bomb" === EE) aE.Uc(mE, AE.getPositionView(pE));
          else if ("baf2Fallout" === EE) Em.Uc(mE);
          else if ("baf2ColBeams" === EE) Xm.onBeams(mE);
          else if ("baf2ColStatus" === EE) {
            const EE = mE;
            var NE, FE;
            if (Xm.onStatus(EE), EE.baf2ColOpen) Xm.onOpen(null !== (NE = null === (FE = AE.GV(pE)) || void 0 === FE ? void 0 : FE.name) && void 0 !== NE ? NE : null), zm({
              kind: "collider"
            }), (0, OO.E)()
          } else if ("baf2Terminal" === EE) {
            const EE = mE;
            var GE;
            if (gE.apply(EE)) EE.baf2TermReset && (zm({
              kind: "terminal"
            }), (0, OO.E)());
            else "terminal" === (null === (GE = UE.get()) || void 0 === GE ? void 0 : GE.kind) && (UE.set(null), (0, OO.q)())
          } else if ("baf2Core" === EE) {
            var vE;
            const EE = mE;
            if (DE(!0 === EE.baf2CoreNuclear), function(EE, mE) {
                return "core" === (null === EE || void 0 === EE ? void 0 : EE.kind) && mE.baf2CoreTier > EE.core.message.baf2CoreTier
              }(UE.get(), EE)) return void(0, OO.q)();
            if (EE.baf2CoreRefresh && "core" !== (null === (vE = UE.get()) || void 0 === vE ? void 0 : vE.kind)) return;
            zm({
              kind: "core",
              core: wP(EE, yE)
            }), EE.baf2CoreRefresh || (0, OO.E)()
          } else if ("baf2WrenchUndo" === EE) {
            const {
              baf2WrenchPos: EE,
              baf2WrenchBlock: XE
            } = mE;
            AE.cc(EE[0], EE[1], EE[2], XE)
          } else if ("baf2Toast" === EE) {
            const EE = mE;
            VE.heard(performance.now(), EE.baf2ToastMs), hE.show(EE)
          } else if ("baf2Area" === EE) zE.arrive(mE, null !== UE.get());
          else if ("baf2Quest" === EE) {
            const EE = mE;
            DE(!0 === EE.baf2QuestNuclear), HE.set(EE, function(EE, mE) {
              var XE, uE, OE, pE, lE;
              const UE = [];
              for (const [, , CE, , , , , , IE, cE] of EE.baf2QuestSteps) null !== CE && UE.push(CE), UE.push(...null !== IE && void 0 !== IE ? IE : [], ...null !== cE && void 0 !== cE ? cE : []);
              EE.baf2QuestReward && UE.push(EE.baf2QuestReward);
              const DE = null === (XE = EE.baf2QuestSide) || void 0 === XE ? void 0 : XE[2][2];
              DE && UE.push(DE), UE.push(...null !== (uE = null === (OE = EE.baf2QuestSide) || void 0 === OE ? void 0 : OE[2][8]) && void 0 !== uE ? uE : [], ...null !== (pE = null === (lE = EE.baf2QuestSide) || void 0 === lE ? void 0 : lE[2][9]) && void 0 !== pE ? pE : []);
              for (const [CE] of null !== (qE = EE.baf2QuestAlso) && void 0 !== qE ? qE : []) {
                var qE;
                UE.push(CE)
              }
              return mE(UE)
            }(EE, yE)), BP(EE.baf2QuestTier)
          } else if ("baf2Route" === EE) ! function(EE, mE) {
            let {
              baf2RouteCells: XE,
              baf2RouteInto: uE
            } = mE;
            0 !== XE.length && uE ? EE.setRouteChevrons({
              cells: XE.map(((EE, mE) => {
                const [OE, , pE] = function(EE, mE, XE) {
                  const uE = XE + 1 < EE.length ? EE[XE + 1] : mE;
                  return [uE[0] - EE[XE][0], 0, uE[2] - EE[XE][2]]
                }(XE, uE, mE);
                return {
                  pos: EE,
                  way: [OE, pE]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : EE.setRouteChevrons(null)
          }(AE, mE);
          else if ("baf2QuestBook" === EE) HE.setBook(mE);
          else if ("baf2Stalls" === EE) LE.set(mE.baf2StallCells);
          else if (EE === lX.o) eE.onMoves(mE);
          else if (EE === lX.l) eE.onLines(mE);
          else if ("baf2Labels" === EE) BE.Uc(mE);
          else if ("baf2DropMap" === EE) zm({
            kind: "dropMap",
            dropMap: mE
          }), (0, OO.E)();
          else if ("baf2Islands" === EE) {
            var YE, rE;
            const EE = mE;
            if (PE.syncIslandEdits(EE.baf2IslandsAnswered), !EE.baf2IslandsOpen && "islands" !== (null === (YE = UE.get()) || void 0 === YE ? void 0 : YE.kind)) return;
            if (EE.baf2IslandsOpen) {
              var ZE, dE;
              const mE = UO.f.stack(),
                XE = "other" !== (Cm = {
                  askedAtMs: Tm,
                  reaskedAtMs: ym,
                  nowMs: Date.now(),
                  panel: null !== (ZE = null === (dE = UE.get()) || void 0 === dE ? void 0 : dE.kind) && void 0 !== ZE ? ZE : null,
                  inGameMenu: (0, DO.u)(mE),
                  everythingMenu: (0, DO.l)(mE, XX.o.SHOP) ? "shop" : (0, DO.h)(mE) ? "other" : null,
                  focusInvite: void 0 !== EE.baf2IslandsFocusInvite
                }).everythingMenu && (!!Cm.focusInvite || "islands" === Cm.panel && "clientGame" === Cm.inGameMenu || !(Cm.nowMs - Cm.reaskedAtMs < bO.d) && (Cm.nowMs - Cm.askedAtMs < bO.d ? "core" === Cm.panel && "clientGame" === Cm.inGameMenu && null === Cm.everythingMenu : "shop" === Cm.everythingMenu || null === Cm.inGameMenu));
              if (Tm = -1 / 0, ym = -1 / 0, !XE) return void hm()
            }
            const XE = (lm = EE.baf2IslandsOpen, Um = "islands" === (null === (rE = UE.get()) || void 0 === rE ? void 0 : rE.kind), Dm = bm, qm = Date.now(), lm && !Um && qm - Dm < bO.d);
            var tE;
            if (zm({
                kind: "islands",
                islands: EE,
                arrivedAtMs: Date.now(),
                backToCore: Cq(UE.get())
              }), XE && (bm = -1 / 0, ym = Date.now(), PE.send(mm, {
                baf2IslandsAction: "open"
              })), EE.baf2IslandsOpen) "clientGame" !== (null === (tE = UO.f.topDialog()) || void 0 === tE ? void 0 : tE.menu) && (0, lO.k)(), (0, OO.E)()
          } else if ("baf2CoopTransfer" === EE) {
            var um;
            const EE = mE;
            EE.baf2TransferOn ? (zm({
              kind: "transfer",
              transfer: EE,
              arrivedAtMs: Date.now()
            }), (0, OO.E)()) : "transfer" === (null === (um = UE.get()) || void 0 === um ? void 0 : um.kind) && (0, OO.q)()
          } else if ("baf2IslandLeft" === EE) {
            var Om;
            zE.dropHeld(), null !== UE.get() && Qm(), "inventory" === (null === (Om = UO.f.topDialog()) || void 0 === Om ? void 0 : Om.menu) && (0, lO.k)()
          } else "baf2Arc" === EE ? cm.Uc(AE, mE) : "baf2Blade" === EE ? Lm.onBlade(AE, mE) : "baf2JetFlame" === EE ? Mm.Uc(AE, mE) : "baf2GearPower" === EE && em.Uc(mE);
          var lm, Um, Dm, qm, Cm
        }
      };
      return sm
    }
  },
  64587: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(460),
      OE = XE(38848),
      pE = XE(6334);

    function lE(EE) {
      const mE = (0, pE.c)(EE);
      return (0, uE.Bb)(EE, void 0 === mE ? void 0 : (0, OE.displayNameOf)(mE))
    }

    function UE(EE, mE) {
      return EE(lE(mE))
    }
  },
  64618: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      const uE = new Set,
        OE = new ResizeObserver(XE),
        pE = () => {
          const mE = new Set(document.querySelectorAll(EE));
          let pE = !1;
          for (const EE of uE) mE.has(EE) || (OE.unobserve(EE), uE.delete(EE), pE = !0);
          for (const EE of mE) uE.has(EE) || (OE.observe(EE), lE.observe(EE, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), uE.add(EE));
          pE && XE()
        },
        lE = new MutationObserver((mE => {
          mE.some((EE => "attributes" === EE.type)) && XE(), mE.some((mE => function(EE, mE, XE) {
            if ("childList" !== EE.type) return !1;
            for (const uE of EE.addedNodes)
              if (uE instanceof Element && (uE.matches(mE) || uE.querySelector(mE))) return !0;
            for (const uE of EE.removedNodes)
              if (uE instanceof Element)
                for (const EE of XE)
                  if (uE.contains(EE)) return !0;
            return !1
          }(mE, EE, uE))) && pE()
        }));
      lE.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const UE of mE) OE.observe(UE);
      return window.addEventListener("resize", XE), pE(), XE(), () => {
        OE.disconnect(), lE.disconnect(), window.removeEventListener("resize", XE)
      }
    }
    XE.d(mE, {
      e: () => uE
    })
  },
  64591: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => pE,
      e: () => UE,
      h: () => lE
    });
    var uE = XE(1194);
    const OE = "(max-height: 420px), (max-width: 650px)";

    function pE() {
      return (0, uE.b)(OE)
    }

    function lE(EE) {
      return (0, uE.i)(OE, EE)
    }

    function UE() {
      return (0, uE.f)(OE)
    }
  },
  64623: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => ME
    });
    var uE = XE(939),
      OE = XE(53591);
    const pE = 1.2,
      lE = {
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
        oC: .5,
        NXE: !1
      },
      UE = {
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
        oC: .5,
        NXE: !1
      },
      DE = {
        physicsBodyDimensions: {
          width: uE.f.zL,
          height: uE.f.QL
        },
        hitBoxDimensions: {
          width: uE.f.zL + .4,
          height: uE.f.QL + .6
        },
        eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
        rideHeight: uE.f.QL - .3,
        oC: .5,
        NXE: !1
      },
      qE = {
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
        oC: .5,
        NXE: !1
      },
      CE = {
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
        oC: .5,
        NXE: !1
      },
      IE = {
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
        oC: .5,
        NXE: !1
      },
      cE = {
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
        oC: .5,
        NXE: !1
      },
      LE = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: OE.d.oC,
          NXE: !0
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        Camel: {
          modelScale: pE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Cave Golem": lE,
        "Draugr Zombie": {
          ...DE,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": DE,
        "Frost Golem": lE,
        "Frost Zombie": {
          ...DE,
          defaultPose: "zombie"
        },
        "Frost Skeleton": DE,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          oC: .5,
          NXE: !1
        },
        Wolf: qE,
        Bear: CE,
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
          oC: .5,
          NXE: !1
        },
        Stag: IE,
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
          oC: .5,
          NXE: !1
        },
        Gorilla: cE,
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
          oC: .5,
          NXE: !1
        },
        "Draugr Huntress": DE,
        "Magma Golem": lE,
        "Spirit Golem": lE,
        "Spirit Wolf": qE,
        "Spirit Bear": CE,
        "Spirit Stag": IE,
        "Spirit Gorilla": cE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: uE.f.zL,
            height: uE.f.QL
          },
          hitBoxDimensions: {
            width: uE.f.zL + .4,
            height: uE.f.QL + .6
          },
          eyeHeight: uE.f.QL * uE.f.playerEyeToHeightRatio,
          rideHeight: uE.f.QL - .1,
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        Zombie: {
          ...DE,
          defaultPose: "zombie"
        },
        Skeleton: DE,
        Mummy: {
          ...DE,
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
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
          oC: .5,
          NXE: !1
        },
        "Iron Guardian": UE,
        "Gold Guardian": UE,
        "Diamond Guardian": UE,
        "Moonstone Guardian": UE,
        "Iron Goofy Golem": UE,
        "Gold Goofy Golem": UE,
        "Diamond Goofy Golem": UE,
        "Moonstone Goofy Golem": UE,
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
          oC: .5,
          NXE: !1
        }
      };

    function ME(EE) {
      return LE[EE]
    }
  },
  9835: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = {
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
for (const EE in modules) Object.freeze(modules[EE]);