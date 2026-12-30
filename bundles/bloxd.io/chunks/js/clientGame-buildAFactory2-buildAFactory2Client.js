export const id = 12;
export const ids = [12];
export const modules = {
  39809: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK,
      c: () => AK
    });
    const pK = new Map;

    function aK(KK) {
      var wK;
      return null === KK ? null : null !== (wK = pK.get(KK)) && void 0 !== wK ? wK : null
    }

    function AK(KK, wK) {
      return pK.set(KK, wK), () => {
        pK.get(KK) === wK && pK.delete(KK)
      }
    }
  },
  66222: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK
    });
    var pK = iK(45790);
    const aK = [0, 0, 0];
    class AK {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aK;
        this.pool = KK, this.origin = wK, this.count = 0, this.free = []
      }
      take() {
        var KK;
        const wK = null !== (KK = this.free.pop()) && void 0 !== KK ? KK : this.count++;
        return wK >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, wK + 1)), this.hide(wK), wK
      }
      release(KK) {
        this.hide(KK), this.free.push(KK)
      }
      write(KK, wK, iK, aK) {
        const {
          records: AK
        } = this.pool, {
          origin: XK
        } = this, VK = KK * pK.b;
        AK[VK] = wK - XK[0], AK[VK + 1] = iK - XK[1], AK[VK + 2] = aK - XK[2], AK[VK + pK.e] = 0, this.pool.markDirty(KK)
      }
      hide(KK) {
        this.pool.records[KK * pK.b + pK.e] = 1, this.pool.markDirty(KK)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class XK {
      constructor(KK, wK, iK) {
        this.api = KK, this.model = wK, this.initialCapacity = iK, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(KK) {
        let wK = this.kinds.get(KK);
        if (void 0 === wK) {
          const iK = this.api.createInstancePool({
            ...this.model,
            item: KK
          }, this.initialCapacity);
          null === iK || void 0 === iK || iK.setOrigin(this.origin[0], this.origin[1], this.origin[2]), wK = iK && new AK(iK, this.origin), this.kinds.set(KK, wK)
        }
        return wK
      }
      follow(KK) {
        const {
          origin: wK
        } = this;
        if (Math.abs(KK[0] - wK[0]) <= 512 && Math.abs(KK[1] - wK[1]) <= 512 && Math.abs(KK[2] - wK[2]) <= 512) return !1;
        wK[0] = Math.floor(KK[0]), wK[1] = Math.floor(KK[1]), wK[2] = Math.floor(KK[2]);
        for (const iK of this.kinds.values()) null === iK || void 0 === iK || iK.pool.setOrigin(wK[0], wK[1], wK[2]);
        return !0
      }
      commit() {
        for (const KK of this.kinds.values()) null === KK || void 0 === KK || KK.commit()
      }
      dispose() {
        for (const KK of this.kinds.values()) null === KK || void 0 === KK || KK.dispose();
        this.kinds.clear()
      }
    }
  },
  66200: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      default: () => lc
    });
    var pK = iK(59);
    const aK = [{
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
      AK = 10;
    let XK = !0;

    function VK() {
      return XK
    }

    function rK(KK) {
      XK = KK
    }
    const QK = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function WK() {
      return XK ? aK.length : AK
    }

    function UK(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = aK[KK - 1]) || void 0 === iK ? void 0 : iK.reactorTier) && void 0 !== wK ? wK : 0
    }

    function vK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UK(KK) > 0;
      return iK && !XK ? "hidden" : KK <= wK ? "open" : iK ? wK < 5 ? "hidden" : wK < AK ? "teaser" : "locked" : "locked"
    }

    function sK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: pK,
        n: aK
      } = RK(KK);
      return {
        key: wK[pK],
        params: {
          [pK]: iK ? String(aK) : aK
        }
      }
    }
    const jK = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function tK(KK, wK) {
      return UK(KK) > 0 && wK < AK
    }

    function RK(KK) {
      const wK = UK(KK);
      if (wK > 0) return {
        kind: "atomic",
        n: wK,
        short: `A${wK}`
      };
      const iK = function(KK) {
        return KK >= 6 && KK <= 10 ? KK - 6 + 1 : 0
      }(KK);
      return iK > 0 ? {
        kind: "stage",
        n: iK,
        short: `S${iK}`
      } : {
        kind: "tier",
        n: KK,
        short: String(KK)
      }
    }

    function cK(KK) {
      return aK[Math.max(1, Math.min(KK, aK.length)) - 1]
    }

    function PK(KK, wK) {
      return KK < wK ? function(KK) {
        var wK;
        return null !== (wK = aK[KK]) && void 0 !== wK ? wK : null
      }(KK) : null
    }
    const uK = "baf2CoreRequest";

    function YK(KK) {
      var wK;
      return null !== (wK = KK.baf2CoreOpen) && void 0 !== wK ? wK : AK
    }
    const qK = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function gK(KK) {
      return qK.includes(KK)
    }
    const IK = (KK, wK) => wK.map((wK => [wK, [KK]])),
      LK = Object.fromEntries([...IK("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...IK("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...IK("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...IK("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...IK("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...IK("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...IK("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...IK("Parts Bench", ["Focus Lens"]), ...IK("Machine Bench", ["Laser", "Collider"]), ...IK("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...IK("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...IK("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...IK("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...IK("Tool Bench", ["Mob Cage"]), ...IK("Tool Bench", ["Pocket Terminal"]), ...IK("Tool Bench", ["Comet Beacon"]), ...IK("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function HK(KK) {
      var wK;
      return null !== (wK = LK[KK]) && void 0 !== wK ? wK : ["Workbench"]
    }

    function hK(KK) {
      return HK(KK)[0]
    }
    aK.slice(1).map(((KK, wK) => `Core Tier ${wK+2}`));
    var NK = iK(10591);
    const bK = ["on", "hud", "off"];

    function CK(KK) {
      return "on" === KK
    }
    const DK = "baf2RxRequest";

    function JK(KK, wK) {
      for (var iK = arguments.length, pK = new Array(iK > 2 ? iK - 2 : 0), aK = 2; aK < iK; aK++) pK[aK - 2] = arguments[aK];
      return {
        baf2RxAt: [KK[0], KK[1], KK[2]],
        baf2RxVerb: wK,
        baf2RxArgs: pK
      }
    }
    const MK = 2,
      OK = 4,
      dK = 8,
      fK = 16,
      eK = 32,
      oK = 64,
      FK = 128,
      ZK = 256,
      xK = 512;
    var yK = iK(146);
    const zK = "Mob Farm",
      SK = {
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
      mK = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      TK = {
        1: 20,
        2: 60,
        3: 120
      },
      GK = "Caged ",
      EK = " Spawner Block";

    function kK(KK) {
      return `lifeform:${(0,yK.id)(KK)}`
    }

    function lK(KK) {
      if (!KK) return null;
      if (KK.startsWith(GK)) {
        const wK = KK.slice(6);
        return mK.includes(wK) ? wK : null
      }
      if (KK.endsWith(EK)) {
        const wK = KK.slice(0, -14);
        return void 0 !== SK[wK] ? wK : null
      }
      return null
    }

    function nK(KK) {
      return !0 === KK.mobFarm
    }

    function BK(KK, wK) {
      return TK[SK[wK]] * KK.opMs / 1e3
    }
    const Kw = new Map;
    const ww = "baf2IslandsRequest",
      iw = "baf2CoopRequest";

    function pw(KK) {
      const wK = aK.findIndex((wK => wK.unlocks.includes(KK)));
      return wK < 0 ? 1 : wK + 1
    }

    function aw(KK) {
      return Math.floor(KK).toLocaleString("en-US")
    }
    var Aw = iK(66212);
    const Xw = "baf2TerminalRequest";

    function Vw(KK, wK) {
      const iK = "number" === typeof KK ? KK : "one" === KK ? 1 : "stack" === KK ? 99 : wK;
      return Math.min(wK, iK)
    }
    const rw = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Qw(KK) {
      return [0, 1, 2, 3].map((wK => 0 !== (KK & 1 << wK)))
    }

    function Ww(KK) {
      const wK = [];
      for (let iK = 8; iK + 2 < KK.length; iK += 3) wK.push([KK[iK], KK[iK + 1], KK[iK + 2]]);
      return {
        focus: [KK[0], KK[1], KK[2]],
        lasers: Qw(KK[3]),
        open: Qw(KK[4]),
        live: Qw(KK[5]),
        on: 1 === KK[6],
        state: rw[KK[7]],
        blockers: wK
      }
    }
    const Uw = "baf2ColRequest",
      vw = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      sw = [{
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
    const jw = "Biomass",
      tw = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Rw(KK) {
      return {
        input: jw,
        inputAmount: 1,
        output: KK,
        outputAmount: 1
      }
    }
    const Pw = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      uw = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Yw = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      qw = function(KK, wK) {
        return {
          input: KK,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: wK,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      gw = function(KK, wK) {
        return {
          ...qw(KK, wK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Iw = uw.map((KK => gw(KK, "Biomass", 2))),
      Lw = {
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
          recipes: [qw("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), qw("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), qw("Raw Gold", "Gold Grit", 2), qw("Messy Stone", "Sand"), qw("Gravel", "Sand"), qw("Raw Voltite", "Voltite Dust", 2), qw("Moonstone", "Moonstone Dust", 4), qw("Wheat Seeds", "Fertiliser"), qw("Raw Uranium", "Uranium Grit", 2), gw("Mossy Messy Stone", "Sand"), ...Iw],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [qw("Iron Grit", "Iron Bar"), qw("Copper Grit", "Copper Bar"), qw("Gold Grit", "Gold Bar"), qw("Raw Iron", "Iron Bar"), qw("Raw Copper", "Copper Bar"), qw("Raw Gold", "Gold Bar"), qw("Sand", "Glass"), qw("Messy Stone", "Stone"), ...yK.qc.map((KK => qw(KK, "Charcoal", 1, 4))), qw("Wheat", "Bread", 1, 2), ...uw.map(((KK, wK) => gw(KK, Yw[wK])))],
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
          recipes: [qw("Iron Bar", "Iron Plate"), qw("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [qw("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [qw("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [qw("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), qw("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), qw("Raw Gold", "Gold Grit", 3), qw("Raw Voltite", "Voltite Dust", 3), qw("Messy Stone", "Sand", 2), qw("Gravel", "Sand", 2), qw("Moonstone", "Moonstone Dust", 6), qw("Raw Uranium", "Uranium Grit", 3), gw("Mossy Messy Stone", "Sand", 2), ...Iw],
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
          table: vw
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [qw("Coal", "Diamond", 1, 24), qw("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Aw.m
      },
      Hw = {
        Crusher: [qw("Spent Pellet", "Glow Dust"), qw("Wheat Seeds", "Biomass"), qw("Wheat", "Biomass"), qw("Dead Bush", "Biomass"), qw("Dusk Moss", "Biomass"), qw("Rotten Flesh", "Biomass"), qw("Bone", "Biomass", 2)],
        "Shatter Mill": [qw("Spent Pellet", "Glow Dust"), qw("Wheat Seeds", "Biomass"), qw("Wheat", "Biomass"), qw("Dead Bush", "Biomass"), qw("Dusk Moss", "Biomass"), qw("Rotten Flesh", "Biomass"), qw("Bone", "Biomass", 2), ...yK.qc.map((KK => qw(KK, "Biomass")))],
        Smelter: [qw("Biomass", "Fertiliser", 2)],
        Press: [qw("Coal", "Graphite", 1, 4)]
      },
      hw = "Power Coupler",
      Nw = "Advanced Coupler",
      bw = "Nova Coupler",
      Cw = [{
        item: hw,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Nw,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: bw,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Dw = new Map;

    function Jw(KK) {
      var wK, iK;
      return null !== (wK = null !== (iK = KK.fuelSlot) && void 0 !== iK ? iK : KK.couplerSlot) && void 0 !== wK ? wK : null
    }

    function Mw(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!KK.couplable) throw new Error(`${KK.kind} takes no Power Coupler`);
      let iK = Dw.get(KK);
      iK || (iK = [], Dw.set(KK, iK));
      let pK = iK[wK];
      if (!pK) {
        var aK;
        const {
          divisor: AK,
          powerPerS: XK
        } = Cw[wK - 1], VK = KK.opMs / AK, rK = void 0 !== KK.fluidMade || void 0 !== KK.cryoMade ? KK.powerPerOp : XK * VK / 1e3;
        pK = {
          ...KK,
          fuelSlot: null,
          couplerSlot: null !== (aK = Jw(KK)) && void 0 !== aK ? aK : void 0,
          opMs: VK,
          powerPerOp: rK,
          coupled: !0
        }, wK > 1 && (pK = {
          ...pK,
          couplerLevel: wK
        }), iK[wK] = pK
      }
      return pK
    }
    const Ow = new Map;
    const dw = new Map;

    function fw(KK, wK) {
      if (null === wK || (iK = wK, !tw.includes(iK))) return KK;
      var iK;
      let pK = dw.get(wK);
      return pK || (pK = {
        ...KK,
        recipes: [Rw(wK)]
      }, dw.set(wK, pK)), pK
    }

    function ew(KK) {
      return !0 === KK.synth
    }
    const ow = (KK, wK, iK, pK) => ({
        output: KK,
        outputAmount: wK,
        tier: iK,
        inputs: pK.map((KK => {
          let [wK, iK] = KK;
          return {
            item: wK,
            amount: iK
          }
        }))
      }),
      Fw = Object.fromEntries([ow("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), ow("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), ow("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ow("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), ow("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), ow("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), ow("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), ow("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), ow("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), ow("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), ow("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), ow("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), ow("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), ow("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), ow("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), ow("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), ow("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ow("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), ow("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), ow("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), ow("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), ow("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), ow("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), ow("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), ow("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), ow("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), ow("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), ow("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), ow("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), ow("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((KK => [KK.output, KK]))),
      Zw = new Map;

    function xw(KK, wK) {
      let iK = Lw[KK];
      if (wK.atomic && (iK = function(KK) {
          const wK = Hw[KK.kind];
          if (!wK) return KK;
          let iK = Ow.get(KK.kind);
          if (!iK) {
            const pK = new Set(wK.map((KK => KK.input))),
              aK = KK.recipes.filter((KK => !pK.has(KK.input)));
            iK = {
              ...KK,
              recipes: [...aK, ...wK]
            }, Ow.set(KK.kind, iK)
          }
          return iK
        }(iK)), iK.synth) return fw(iK, wK.taught);
      if (wK.coupled && iK.couplable) return Mw(iK, wK.level);
      const pK = iK.inputSlots && null !== wK.taught ? Fw[wK.taught] : void 0;
      if (!pK) return iK;
      const aK = `${KK}|${pK.output}`;
      let AK = Zw.get(aK);
      return AK || (AK = {
        ...iK,
        bench: pK
      }, Zw.set(aK, AK)), AK
    }
    const yw = ["Diamond", "Moonstone"];

    function zw(KK) {
      return new Set(KK.flatMap((KK => KK.bonus ? [KK.output, KK.bonus.item] : [KK.output])).filter((KK => !yw.includes(KK))))
    }
    const Sw = Object.values(Lw).flatMap((KK => KK.recipes));
    zw(Sw.filter((KK => !0 !== KK.nuclear))), zw([...Sw.filter((KK => !0 === KK.nuclear)), ...Object.values(Hw).flat()]);

    function mw(KK) {
      return null === KK.inputSlot && void 0 === KK.inputSlots && void 0 === KK.powerMade && void 0 === KK.fluidMade && !KK.treeCutter && void 0 === KK.table
    }

    function Tw(KK) {
      return !0 === KK.treeCutter
    }
    const Gw = ["Voltite Cell"];

    function Ew(KK) {
      var wK, iK;
      return null !== (wK = null === (iK = KK.fuels) || void 0 === iK ? void 0 : iK.some((KK => Gw.includes(KK)))) && void 0 !== wK && wK
    }
    const kw = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(yK.qc.map((KK => [KK, 8e3]))),
        ...Object.fromEntries(yK.Hc.map((KK => [KK, 2e3]))),
        "Voltite Cell": 12e4
      },
      lw = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      nw = {
        "Uranium Deposit": 4e3
      };

    function Bw(KK) {
      var wK;
      return null !== (wK = Object.keys(lw).find((wK => lw[wK] === KK))) && void 0 !== wK ? wK : null
    }

    function Ki(KK) {
      return Pw.includes(KK)
    }

    function wi(KK) {
      return !0 !== KK.nuclear || VK()
    }
    var ii = iK(438);
    var ai = iK(10678),
      Ai = iK(10609),
      Xi = iK(10689),
      Vi = iK(10670);
    const ri = "Reactor Controller",
      Qi = "Reactor Port",
      Wi = "Battery Cell",
      Ui = ["fuel", "water", "waste"],
      vi = {
        fuel: Qi,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      si = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ji = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      ti = "Reactor Frame",
      Ri = "Reactor Glass",
      ci = {
        edge: [ti],
        cap: [Ri, Qi],
        wall: [Ri, Qi],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [ri]
      },
      Pi = {
        edge: [Wi],
        cap: [Wi],
        wall: [Wi],
        inside: [Wi],
        ctrl: [Wi]
      },
      ui = ["edge", "cap", "wall", "inside"],
      Yi = ["Reactor Slag"];

    function qi(KK) {
      return Yi.includes(gi(KK))
    }

    function gi(KK) {
      const wK = KK.indexOf("|");
      return wK < 0 ? KK : KK.slice(0, wK)
    }

    function Ii(KK) {
      return gi(KK) === ri ? "reactor" : null
    }

    function Li(KK) {
      return gi(KK) !== Qi ? null : KK.endsWith("|Water") ? "water" : KK.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Hi(KK) {
      const wK = Li(KK);
      return null === wK ? null : Ci(vi[Ui[(Ui.indexOf(wK) + 1) % Ui.length]], function(KK) {
        return KK.includes(Ni)
      }(KK))
    }
    const Ni = "|meta|rot1|Formed",
      bi = new Set([ti, Ri, Qi]);

    function Ci(KK, wK) {
      var iK;
      const pK = gi(KK);
      if (!bi.has(pK)) return KK;
      if (pK !== Qi) return wK ? pK + Ni : pK;
      const aK = null !== (iK = Li(KK)) && void 0 !== iK ? iK : "fuel";
      return wK ? "fuel" === aK ? pK + Ni : `${pK}${Ni}|${"water"===aK?"Water":"Waste"}` : vi[aK]
    }

    function Di(KK, wK) {
      const iK = ki(KK, wK);
      if ("Air" === iK) return !1;
      const pK = "reactor" === KK ? ci : Pi;
      return ui.some((KK => pK[KK].includes(iK))) || "reactor" === KK && Yi.includes(iK)
    }

    function Ji(KK) {
      return ji[KK]
    }

    function Mi(KK) {
      var wK;
      return null !== (wK = si[KK]) && void 0 !== wK ? wK : si[1]
    }

    function Oi(KK) {
      const [wK, , iK] = Mi(KK);
      return [iK, 0, -wK]
    }

    function di(KK, wK, iK, pK, aK, AK) {
      return {
        ctrl: [KK[0], KK[1], KK[2]],
        rot: si[wK] ? wK : 1,
        w: iK,
        h: pK,
        d: aK,
        cu: AK[0],
        cv: AK[1]
      }
    }

    function fi(KK, wK) {
      return "reactor" === KK ? [Math.floor((wK - 1) / 2), 0] : [0, 0]
    }

    function ei(KK, wK, iK, pK, aK) {
      let AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KK.rot;
      if (iK === KK.w && pK === KK.h && aK === KK.d && AK === KK.rot) return KK;
      const [XK] = fi(wK, KK.w);
      if (KK.cu === XK && KK.cv <= 1) return di(KK.ctrl, AK, iK, pK, aK, fi(wK, iK));
      const VK = (KK, wK) => Math.max(1, Math.min(wK, KK));
      return di(KK.ctrl, AK, iK, pK, aK, [VK(KK.cu, iK - 2), 0 === KK.cv ? 0 : VK(KK.cv, pK - 2)])
    }
    const oi = 11,
      Fi = 2 * oi + 1;
    new Uint8Array(Fi * Fi * Fi);

    function Zi(KK) {
      return KK.w * KK.h * KK.d
    }

    function xi(KK) {
      const wK = Oi(KK.rot);
      return [KK.ctrl[0] - wK[0] * KK.cu, KK.ctrl[1] - KK.cv, KK.ctrl[2] - wK[2] * KK.cu]
    }

    function yi(KK) {
      return KK.cv * KK.d * KK.w + KK.cu
    }

    function zi(KK, wK) {
      const iK = wK % KK.w,
        pK = Math.floor(wK / KK.w) % KK.d;
      return [iK, Math.floor(wK / (KK.w * KK.d)), pK]
    }

    function Si(KK, wK) {
      const [iK, pK, aK] = zi(KK, wK), AK = xi(KK), XK = Mi(KK.rot), VK = Oi(KK.rot);
      return [AK[0] + VK[0] * iK - XK[0] * aK, AK[1] + pK, AK[2] + VK[2] * iK - XK[2] * aK]
    }

    function mi(KK, wK) {
      const iK = xi(KK),
        pK = Mi(KK.rot),
        aK = Oi(KK.rot),
        AK = wK[0] - iK[0],
        XK = wK[2] - iK[2],
        VK = AK * aK[0] + XK * aK[2],
        rK = -(AK * pK[0] + XK * pK[2]),
        QK = wK[1] - iK[1];
      return VK < 0 || VK >= KK.w || QK < 0 || QK >= KK.h || rK < 0 || rK >= KK.d ? -1 : (QK * KK.d + rK) * KK.w + VK
    }

    function Ti(KK, wK) {
      if (wK === yi(KK)) return "ctrl";
      const [iK, pK, aK] = zi(KK, wK), AK = 0 === pK || pK === KK.h - 1, XK = Number(0 === iK || iK === KK.w - 1) + Number(AK) + Number(0 === aK || aK === KK.d - 1);
      return XK >= 2 ? "edge" : 1 === XK ? AK ? "cap" : "wall" : "inside"
    }

    function Gi(KK, wK) {
      const [iK, pK, aK] = zi(KK, wK);
      return 0 === iK || iK === KK.w - 1 || 0 === pK || pK === KK.h - 1 || 0 === aK || aK === KK.d - 1 ? -1 : ((pK - 1) * (KK.d - 2) + (aK - 1)) * (KK.w - 2) + (iK - 1)
    }

    function Ei(KK, wK) {
      const iK = KK.w - 2,
        pK = KK.d - 2,
        aK = wK % iK + 1,
        AK = Math.floor(wK / iK) % pK + 1;
      return ((Math.floor(wK / (iK * pK)) + 1) * KK.d + AK) * KK.w + aK
    }

    function ki(KK, wK) {
      const iK = gi(wK);
      return "reactor" === KK && iK === ri ? ti : iK
    }

    function li(KK, wK, iK) {
      const pK = "ctrl" === wK ? gi(iK) : ki(KK, iK);
      return ("reactor" === KK ? ci : Pi)[wK].includes(pK) ? "ok" : "Air" === pK ? "missing" : Di(KK, iK) ? "wrong" : "blocked"
    }

    function ni(KK, wK) {
      return "battery" === KK ? Wi : "inside" === wK ? null : function(KK, wK) {
        if ("inside" === wK || "ctrl" === wK || "battery" === KK) return null;
        return "edge" === wK ? ti : Ri
      }(KK, wK)
    }
    const Bi = {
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
      Kp = "Collider",
      wp = "Laser",
      ip = "Star Alloy",
      pp = "Glow Dust",
      ap = [Kp, "_Collider Focus"];

    function Ap(KK) {
      return ap.indexOf(gi(KK))
    }

    function Xp(KK) {
      return gi(KK) === wp
    }

    function Vp(KK) {
      return [
        [KK[0], KK[1], KK[2]],
        [KK[0], KK[1] + 1, KK[2]]
      ]
    }
    const rp = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Qp(KK, wK, iK) {
      const pK = rp[wK];
      return [KK[0] + pK[0] * iK, KK[1], KK[2] + pK[2] * iK]
    }

    function Wp(KK, wK) {
      if (wK[1] !== KK[1]) return null;
      const iK = wK[0] - KK[0],
        pK = wK[2] - KK[2];
      if (0 !== iK === (0 !== pK)) return null;
      const aK = Math.abs(iK + pK);
      if (aK > Bi.LASER_D) return null;
      return {
        dir: pK < 0 ? 0 : iK > 0 ? 1 : pK > 0 ? 2 : 3,
        DV: aK
      }
    }

    function Up(KK, wK, iK) {
      const pK = wK => Math.abs(KK[0] - wK[0]) <= 1 && Math.abs(KK[1] - wK[1]) <= 1;
      return pK(wK) || pK(iK)
    }

    function vp(KK, wK) {
      return function(KK, wK, iK, pK) {
        return [0, 1, 2, 3].map((aK => {
          for (let AK = 1; AK <= Bi.LASER_D; AK++) {
            const XK = Qp(KK, aK, AK);
            if (Up([XK[0], XK[2]], wK, iK) || !pK(XK)) return !1
          }
          return !0
        }))
      }(Vp(KK)[1], wK.spawnXZ, wK.coreXZ, (KK => KK[1] >= ai.i && KK[1] < ai.i + ai.l && KK[0] >= wK.minXZ[0] && KK[0] <= wK.maxXZ[0] && KK[2] >= wK.minXZ[1] && KK[2] <= wK.maxXZ[1]))
    }
    const sp = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function jp(KK) {
      return Math.max(48 + 16 * KK, cK(KK).machineAllowance)
    }
    const tp = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Rp(KK) {
      const wK = KK.split("|")[0];
      return tp.includes(wK) ? "Solar Panel" : wK === Xi.c ? "Fluid Pipe" : Ap(wK) >= 0 ? "Collider" : (iK = wK, sp.includes(iK) ? wK : null);
      var iK
    }
    const cp = "buildAFactory2Game:solarPanelDescription";
    const Pp = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Yp(KK, wK) {
      var iK;
      return null !== (iK = Pp.find((iK => {
        var pK;
        return (null !== (pK = KK.level(iK)) && void 0 !== pK ? pK : 0) >= wK
      }))) && void 0 !== iK ? iK : null
    }
    const qp = "buildAFactory2Game:";
    let gp = null;
    const Ip = {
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
      Lp = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Hp = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      hp = {
        "Loot Chest": `${qp}lookRuinChestName`
      };

    function Np(KK, wK) {
      var iK, pK, aK;
      let AK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : wK;
      if ("Solar Panel" === Rp(wK)) return {
        name: (0, yK.nd)(KK.displayName("Solar Panel")),
        detail: cp,
        detailItem: null
      };
      const XK = wK.endsWith(" Ore"),
        rK = (gp ??= new Set([...Object.keys((0, Ai.j)()), ...Object.keys((0, Xi.q)())].map((KK => KK.split("|")[0]))), gp).has(wK),
        QK = XK || rK ? null : function(KK) {
          var wK;
          return KK.endsWith(" Log") && !KK.startsWith("Barkless ") ? "lookLog" : KK.endsWith(" Sapling") ? "lookSapling" : KK.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (wK = Ip[KK]) && void 0 !== wK ? wK : null
        }(wK);
      if (!KK.isBlock(wK) || !XK && !rK && null === QK) return null;
      const WK = null !== (iK = hp[wK]) && void 0 !== iK ? iK : (0, yK.zb)(wK, null !== (pK = KK.displayName(AK)) && void 0 !== pK ? pK : KK.displayName(wK));
      if (null !== QK) return {
        name: WK,
        detail: `${qp}${QK}`,
        detailItem: null
      };
      const UK = null !== (aK = Lp[wK]) && void 0 !== aK ? aK : VK() ? Hp[wK] : void 0;
      if (rK && void 0 !== UK) return {
        name: WK,
        detail: `${qp}${UK}`,
        detailItem: null
      };
      const vK = lw[wK];
      if (void 0 !== vK) return {
        name: WK,
        detail: `${qp}lookDeposit`,
        detailItem: (0, yK.zb)(vK, KK.displayName(vK))
      };
      const sK = KK.harvestLevel(wK);
      if (XK && "rock" === KK.harvestType(wK) && 0 !== sK) {
        const wK = Yp(KK, null !== sK && void 0 !== sK ? sK : 0);
        if (wK === Pp[0]) return {
          name: WK,
          detail: `${qp}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== wK) return {
          name: WK,
          detail: `${qp}lookPickaxe`,
          detailItem: (0, yK.zb)(wK, KK.displayName(wK))
        }
      }
      return {
        name: WK,
        detail: (0, yK.nd)(KK.description(wK)),
        detailItem: null
      }
    }

    function bp(KK) {
      return KK < ai.i - 24
    }
    const Cp = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Dp = "Wrench",
      Jp = "Nova Wrench";

    function Mp(KK) {
      return KK === Dp || KK === Jp
    }
    const Op = [...ai.x, "Belt Lift", "Belt Drop"];
    const dp = ["Belt Lift", "Belt Drop"],
      fp = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ep(KK) {
      return KK.split("|")[0]
    }

    function op(KK) {
      const wK = /\|rot(\d)/.exec(KK);
      return wK ? Number(wK[1]) : 1
    }

    function Fp(KK) {
      return KK % 4 + 1
    }

    function Zp(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === wK && "" === iK ? KK : `${KK}|meta|rot${wK}${iK}`
    }

    function xp(KK) {
      return ep(KK) === ai.s ? (0, ai.D)(KK) ? "gateRight" : "gateLeft" : (0, ai.K)(KK)
    }

    function yp(KK) {
      const wK = ep(KK),
        iK = op(KK);
      if (ai.x.includes(wK)) return (0, ai.z)(wK, Fp(iK), null);
      if (wK === ai.e) return (0, ai.Q)(Fp(iK), (0, ai.H)(KK));
      if (wK === ai.t) {
        const pK = fp[(0, ai.K)(KK)];
        return null === pK ? Zp(wK, Fp(iK)) : Zp(wK, iK, ai.u[pK])
      }
      return wK === ai.s ? (0, ai.D)(KK) ? Zp(wK, Fp(iK)) : Zp(wK, iK, ai.h) : Vi.b.includes(wK) && !dp.includes(wK) || Ki(wK) ? Zp(wK, Fp(iK)) : null
    }

    function zp(KK) {
      return Vi.b.includes(KK) || Ki(KK) || null !== Rp(KK)
    }

    function Sp(KK) {
      return "Solar Panel" === Rp(KK)
    }
    const mp = "buildAFactory2Game:",
      Tp = {
        leftFront: `${mp}lookSplitDetail_leftFront`,
        frontRight: `${mp}lookSplitDetail_frontRight`,
        gateRight: `${mp}lookGateDetail_gateRight`
      };

    function Gp(KK, wK) {
      var iK;
      let pK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const aK = xp(KK),
        AK = null === aK ? null : `${mp}${aK.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${aK}`,
        XK = null === aK ? null : null !== (iK = Tp[aK]) && void 0 !== iK ? iK : null;
      if (Mp(wK) && pK) {
        const iK = ep(KK);
        return wK === Jp && VK() && function(KK) {
          return Op.includes(ep(KK))
        }(KK) ? {
          mode: AK,
          detail: XK,
          next: `${mp}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: AK,
          detail: XK,
          next: zp(iK) && !Sp(iK) ? `${mp}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const rK = Mp(wK) ? yp(KK) : null;
      if (null === rK) return {
        mode: AK,
        detail: XK,
        next: null,
        nextState: null
      };
      const QK = xp(rK);
      return null === QK || op(rK) !== op(KK) ? {
        mode: AK,
        detail: XK,
        next: `${mp}lookWrenchTurn`,
        nextState: null
      } : {
        mode: AK,
        detail: XK,
        next: `${mp}lookWrenchNext`,
        nextState: `${mp}lookWrenchState_${QK}`
      }
    }
    const Ep = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const kp = "Arc Caster",
      lp = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      np = (Object.values(lp), "Jet Chestplate"),
      Bp = "Nova Jet Chestplate",
      Ka = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      wa = Object.values(Ka);

    function ia(KK, wK, iK) {
      return Math.min(function(KK) {
        return VK() && UK(KK) >= 5 ? 20 : 10
      }(iK), Math.floor(function(KK, wK) {
        return Math.max(0, KK) + (VK() ? Math.max(0, wK) : 0)
      }(KK, wK) / 5))
    }

    function pa(KK, wK, iK) {
      const pK = ia(wK, iK, KK),
        aK = UK(KK),
        AK = (aK >= 3 ? 55 : aK >= 1 ? 50 : KK >= 8 ? 45 : 30) + pK,
        XK = Math.max(100 + pK, 2 * AK);
      return {
        arcDamage: AK,
        arcPierce: KK >= 7 ? 2 : 1,
        arcChain: KK >= 10,
        barrierMax: (aK >= 4 ? 100 : aK >= 2 ? 90 : KK >= 9 ? 80 : KK >= 6 ? 60 : 40) + 5 * pK,
        barrierRegenPerS: aK >= 5 ? 20 : KK >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * pK,
        novaShieldRegenPerS: 32,
        bladeDamage: XK,
        bladePunch: Math.round(.5 * XK),
        forgeRank: pK
      }
    }
    const aa = {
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
    var Aa = iK(39809),
      Xa = iK(5038),
      Va = iK(5036),
      ra = iK(26),
      Qa = iK(2190),
      Wa = iK(1342),
      Ua = iK(1353),
      va = iK(1340),
      sa = iK.n(va);

    function ja(KK) {
      return !0 === KK.field
    }
    const ta = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Ra(KK) {
      return ta.has(KK) ? `buildAFactory2Game:itemPlural_${(0,yK.id)(KK)}` : null
    }
    var ca = iK(1496),
      Pa = iK(1884),
      ua = iK(2908),
      Ya = iK(2713),
      qa = iK(1910),
      ga = iK(42923),
      Ia = iK(29),
      La = iK(42914),
      Ha = iK(45804);
    const ha = "baf2QuestView",
      Na = "baf2PlayerY",
      ba = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Ca {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = KK, this.view = {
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
      set(KK, wK) {
        var iK, pK, aK, AK, XK, VK, rK, QK;
        const WK = JSON.stringify(KK.baf2QuestName) === JSON.stringify(this.view.name),
          UK = new Set(this.view.rows.filter((KK => KK.done)).map((KK => KK.id))),
          vK = new Set(this.view.rows.filter((KK => KK.justFinished)).map((KK => KK.id))),
          sK = KK.baf2QuestSide,
          jK = null !== sK && !0 === KK.baf2QuestSideFocus;
        let tK = !1,
          RK = 0;
        const cK = KK.baf2QuestSteps.map((KK => {
            const wK = oa(KK, ba.has(KK[0]) ? KK[0] : "" + RK++),
              iK = WK && wK.done && !UK.has(wK.id);
            return wK.justFinished = iK || WK && wK.done && vK.has(wK.id), tK ||= iK, wK
          })),
          PK = ea(cK);
        PK >= 0 && !jK && (cK[PK].current = !0);
        const uK = !WK && null !== KK.baf2QuestName,
          YK = JSON.stringify(sK && [sK[0], sK[1]]),
          qK = YK === JSON.stringify(null !== (iK = null === (pK = this.view.side) || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : null),
          gK = null !== sK && !this.sidesSeen.has(YK);
        gK && this.sidesSeen.add(YK), this.serverTutorial = null !== (aK = KK.baf2QuestTutorial) && void 0 !== aK ? aK : "on", (null !== (AK = KK.baf2QuestTutorialSeq) && void 0 !== AK ? AK : 0) >= this.pickSeq && this.endPick();
        const IK = !WK || !qK || KK.baf2QuestTier !== this.view.tier;
        this.view = {
          name: KK.baf2QuestName,
          rows: cK,
          reward: KK.baf2QuestReward,
          goal: KK.baf2QuestGoal,
          pulse: this.view.pulse + (tK || uK ? 1 : 0),
          itemNames: wK,
          side: sK && {
            name: [sK[0], sK[1]],
            row: {
              ...oa(sK[2], "side"),
              current: jK
            },
            goal: null !== (XK = sK[3]) && void 0 !== XK ? XK : null
          },
          sideCameUpAt: gK ? Date.now() : this.view.sideCameUpAt,
          tier: KK.baf2QuestTier,
          core: KK.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (VK = KK.baf2QuestAlso) && void 0 !== VK ? VK : [],
          depth: null !== (rK = KK.baf2QuestDepth) && void 0 !== rK ? rK : null,
          tutorial: null !== (QK = this.pickedTutorial) && void 0 !== QK ? QK : this.serverTutorial,
          tutorialKnown: !0
        }, this.OU(), tK && this.scheduleClear(), IK && this.requestBook()
      }
      setTutorial(KK) {
        return this.endPick(), this.pickedTutorial = KK, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.OU()
        }), Ha.c), this.view = {
          ...this.view,
          tutorial: KK
        }, this.OU(), this.pickSeq
      }
      onPlayerY(KK) {
        const wK = Math.floor(KK);
        wK !== this.playerY && (this.playerY = wK, this.view.depth && Ia.m.OU(Na, wK))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(KK) {
        this.view = {
          ...this.view,
          chapters: KK.baf2BookChapters
        }, this.OU()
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
            rows: this.view.rows.map((KK => KK.justFinished ? {
              ...KK,
              justFinished: !1
            } : KK))
          }, this.OU()
        }), 2400)
      }
      OU() {
        Ia.m.OU(ha, this.view, !0)
      }
    }

    function Da(KK, wK) {
      return KK.sideCameUpAt > 0 && wK - KK.sideCameUpAt < 2400
    }

    function Ja(KK) {
      return (null === KK.name || Ma(KK)) && null === KK.side && null !== KK.chapters
    }

    function Ma(KK) {
      var wK;
      return "quest_forgeOngoing" === (null === (wK = KK.name) || void 0 === wK ? void 0 : wK[0])
    }

    function Oa(KK) {
      return KK.filter((KK => !ba.has(KK.key)))
    }

    function da(KK) {
      return KK.key.startsWith("stepCraft")
    }

    function fa(KK, wK) {
      const iK = new Set,
        pK = KK.side ? [...KK.rows, KK.side.row] : KK.rows;
      for (const AK of pK)
        if (!AK.done) {
          !AK.item || wK && !da(AK) || iK.add(AK.item);
          for (const [KK, wK, pK] of null !== (aK = AK.chips) && void 0 !== aK ? aK : []) {
            var aK;
            wK < pK && iK.add(KK)
          }
        } return iK
    }

    function ea(KK) {
      const wK = KK.findIndex((KK => !KK.done && !KK.away));
      return wK >= 0 ? wK : KK.findIndex((KK => !KK.done))
    }

    function oa(KK, wK) {
      let [iK, pK, aK, AK, XK, VK, rK, QK, WK, UK] = KK;
      return {
        id: wK,
        key: iK,
        params: pK,
        item: aK,
        amount: AK,
        total: XK,
        done: VK,
        chips: null !== rK && void 0 !== rK ? rK : null,
        current: !1,
        away: !0 === QK,
        madeFor: null !== WK && void 0 !== WK ? WK : [],
        also: null !== UK && void 0 !== UK ? UK : [],
        justFinished: !1
      }
    }
    const Fa = "baf2QuestItems",
      Za = new Set;
    let xa = new Set,
      ya = null;

    function za(KK) {
      var wK;
      const iK = CK(KK.tutorial),
        pK = iK ? fa(KK, !0) : Za;
      "inventory" === (null === (wK = Wa.h.topDialog()) || void 0 === wK ? void 0 : wK.menu) ? (ya = null, (0, La.u)(pK)) : ya = pK;
      const aK = iK ? fa(KK, !1) : Za;
      (0, ga.c)(aK, xa) || (xa = aK, Ia.m.OU(Fa, xa))
    }

    function Sa() {
      const KK = Ia.m.subscribe(ha, za),
        wK = Ia.m.subscribe("appManagerUpdated|menuStack", (KK => {
          "inventory" === (0, Ua.z)(KK) && (() => {
            if (ya) {
              const KK = ya;
              ya = null, (0, La.u)(KK)
            }
          })()
        }));
      return () => {
        Ia.m.unsubscribe(KK), Ia.m.unsubscribe(wK)
      }
    }

    function ma() {
      return (0, qa.d)(Fa, (() => xa))
    }
    var Ta = iK(66204);
    const Ga = [{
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

    function Ea(KK, wK) {
      return [`Deposit Seed (${KK})`, {
        item: lw[`${KK} Deposit`],
        amount: wK
      }]
    }
    const ka = Object.fromEntries([Ea("Coal", 8), Ea("Iron", 8), Ea("Copper", 8), Ea("Gold", 6), Ea("Voltite", 4), Ea("Uranium", 4)]),
      la = "Relay Coil",
      na = new Map;

    function Ba(KK) {
      let wK = na.get(KK);
      if (!wK) {
        const iK = Math.max(1, KK);
        wK = Ga.filter((KK => {
          var wK;
          return iK >= KK.fromTier && iK <= (null !== (wK = KK.untilTier) && void 0 !== wK ? wK : 1 / 0)
        })).map((KK => KK.later && iK >= KK.later.tier ? {
          ...KK,
          weight: KK.later.weight
        } : KK)), na.set(KK, wK)
      }
      return wK
    }

    function KA(KK) {
      return Ba(KK).some((KK => {
        let {
          item: wK
        } = KK;
        return wK === la
      }))
    }

    function wA(KK) {
      return KK.startsWith("Deposit Seed (")
    }

    function iA(KK, wK) {
      const iK = Ba(KK);
      return wK ? iK.filter((KK => wK(KK.item))) : iK
    }

    function pA(KK) {
      return KK.reduce(((KK, wK) => KK + wK.weight), 0)
    }

    function aA(KK, wK) {
      const iK = iA(KK, wK),
        pK = pA(iK);
      return iK.map((KK => ({
        find: KK,
        chance: KK.weight / pK
      })))
    }
    const AA = 6e4,
      XA = new Intl.NumberFormat("en-US");

    function VA(KK, wK) {
      const iK = KK >= 10 ? Math.round(KK) : Math.round(10 * KK) / 10;
      return 0 === iK ? "0" : `${wK}${XA.format(iK)}`
    }

    function rA(KK) {
      return KK < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? XA.format(KK) : KK < 1e6 ? `${KK<1e5?Math.floor(KK/100)/10:Math.floor(KK/1e3)}k` : Math.floor(KK / 1e5) / 10 + "M"
    }

    function QA(KK) {
      return KK < 0 ? "\u2212" + -KK : String(KK)
    }

    function WA(KK, wK) {
      const iK = Math.max(1, Math.round(wK));
      if (iK < 60) return KK("buildAFactory2Game:durationSeconds", {
        seconds: String(iK)
      });
      const pK = Math.round(iK / 60);
      if (pK < 60) return KK("buildAFactory2Game:durationMinutes", {
        minutes: String(pK)
      });
      const aK = String(Math.floor(pK / 60));
      return pK % 60 === 0 ? KK("buildAFactory2Game:durationWholeHours", {
        hours: aK
      }) : KK("buildAFactory2Game:durationHours", {
        hours: aK,
        minutes: String(pK % 60)
      })
    }
    var UA = iK(66206),
      vA = iK(1368);

    function sA(KK, wK) {
      return null !== KK && KK > wK + 1
    }

    function jA(KK) {
      const wK = 100 * KK;
      return String(wK <= 0 || wK >= 1 ? Math.round(wK) : Math.max(.1, Math.round(10 * wK) / 10))
    }

    function tA(KK) {
      let {
        item: wK,
        amount: iK
      } = KK;
      return (0, vA.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, vA.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), iK > 1 && (0, vA.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", iK]
        })]
      })
    }

    function RA(KK) {
      let {
        label: wK,
        names: iK
      } = KK;
      const [aK, AK] = (0, pK.useState)(!1), XK = iK.join(" / ");
      return (0, vA.jsxs)(vA.Fragment, {
        children: [(0, vA.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: XK,
          "aria-expanded": aK,
          onClick: () => {
            AK(!aK)
          },
          children: wK
        }), aK && (0, vA.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: XK
        })]
      })
    }

    function cA(KK) {
      let {
        tier: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), {
        key: pK,
        params: aK
      } = sK(wK, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), AK = iK(`buildAFactory2Game:${pK}`, aK);
      return (0, vA.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, vA.jsx)(Pa.b, {
          name: "lock"
        }), AK]
      })
    }
    const PA = (0, pK.createContext)(null);

    function uA() {
      const {
        t: KK
      } = (0, ca.C)(), wK = (0, pK.useContext)(PA);
      return (0, pK.useEffect)((() => null === wK || void 0 === wK ? void 0 : wK()), [wK]), (0, vA.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: KK("buildAFactory2Game:recipeForQuest"),
        "aria-label": KK("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function YA(KK) {
      let {
        title: wK,
        count: iK,
        children: aK,
        startOpen: AK = !0
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), [VK, rK] = (0, pK.useState)((() => AK && !(0, UA.e)())), [QK, WK] = (0, pK.useState)(0), UK = (0, pK.useCallback)((() => (WK((KK => KK + 1)), () => {
        WK((KK => KK - 1))
      })), []);
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2Recipes", {
          Open: VK
        }),
        children: [(0, vA.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            rK(!VK)
          },
          "aria-expanded": VK,
          children: [XK("buildAFactory2Game:recipesToggle", {
            title: wK,
            count: String(iK)
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: VK ? "\u25be" : "\u25b8"
          })]
        }), VK && (0, vA.jsxs)(PA.Provider, {
          value: UK,
          children: [(0, vA.jsx)("ul", {
            className: "Baf2RecipeList",
            children: aK
          }), QK > 0 && (0, vA.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, vA.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), XK("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const qA = "buildAFactory2Game:",
      gA = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const IA = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      LA = {
        "Uranium Grit": AK,
        "Raw Uranium": AK
      };

    function HA(KK) {
      var wK;
      return null !== (wK = LA[KK]) && void 0 !== wK ? wK : Math.max(pw(KK), IA[KK] ? pw(IA[KK]) : 1, function(KK) {
        const wK = aK.findIndex((wK => wK.cost.some((wK => wK.item === KK))));
        return wK > AK ? wK : 1
      }(KK))
    }

    function hA(KK, wK) {
      return NA(wK) ? HA(wK) : function(KK) {
        if (gA.has(KK)) return 1;
        const wK = aK.findIndex((wK => wK.newDeposits.some((wK => {
          let {
            block: iK
          } = wK;
          return iK === KK
        }))));
        return wK < 0 ? 1 : wK + 1
      }(KK)
    }

    function NA(KK) {
      return KK in LA || UK(HA(KK)) > 0
    }

    function bA(KK, wK) {
      return xw(KK, {
        coupled: !1,
        taught: null,
        atomic: VK() && wK >= 11
      }).recipes
    }

    function CA(KK, wK) {
      const iK = vK(KK, wK, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UK(KK) > 0);
      return "open" === iK || "locked" === iK
    }

    function DA(KK, wK) {
      return KK.map(((KK, iK) => ({
        value: KK,
        idx: iK,
        tier: wK(KK)
      }))).sort(((KK, wK) => KK.tier - wK.tier || KK.idx - wK.idx)).map((KK => {
        let {
          value: wK
        } = KK;
        return wK
      }))
    }

    function JA(KK, wK, iK) {
      const pK = vK(KK, wK);
      if ("hidden" === pK || "open" === pK) return null;
      if ("teaser" === pK) return {
        tag: {
          translationKey: `${qA}${iK?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${qA}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const aK = sK(KK, {
          tier: iK ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        AK = sK(KK, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${qA}${aK.key}`,
          params: aK.params
        },
        reason: {
          translationKey: `${qA}${AK.key}`,
          params: AK.params
        }
      }
    }

    function MA(KK) {
      return !wA(KK)
    }

    function OA(KK) {
      let {
        seconds: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)();
      return (0, vA.jsx)(YA, {
        title: iK("buildAFactory2Game:recipesCuts", {
          seconds: wK
        }),
        count: 1,
        children: (0, vA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vA.jsx)(tA, {
            item: "Maple Sapling",
            amount: 1
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vA.jsx)(tA, {
            item: "Maple Log",
            amount: 1
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipeName",
            children: iK("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function dA(KK) {
      let {
        fertilised: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)();
      return (0, vA.jsxs)(YA, {
        title: iK("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, vA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vA.jsx)(tA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vA.jsx)(tA, {
            item: "Wheat",
            amount: 1
          }), (0, vA.jsx)(tA, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipeName",
            children: iK("buildAFactory2Game:recipeField")
          })]
        }), (0, vA.jsxs)("li", {
          className: sa()("Baf2Recipe", {
            InUse: wK
          }),
          children: [(0, vA.jsx)(tA, {
            item: "Fertiliser",
            amount: 1
          }), (0, vA.jsx)("span", {
            className: "Baf2RecipeName",
            children: iK("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function fA(KK) {
      let {
        tier: wK,
        seconds: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = function(KK) {
        return KK >= 5 ? sw : vw
      }(wK);
      return (0, vA.jsx)(YA, {
        title: pK("buildAFactory2Game:recipesBringsUp", {
          seconds: iK
        }),
        count: aK.length,
        children: aK.map((KK => {
          let {
            item: wK,
            chance: iK
          } = KK;
          return (0, vA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vA.jsx)(tA, {
              item: wK,
              amount: 1
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(pK, wK)
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: pK("buildAFactory2Game:recipeChance", {
                percent: jA(iK)
              })
            })]
          }, wK)
        }))
      })
    }

    function eA(KK) {
      let {
        tier: wK,
        seconds: iK,
        noSeeds: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), AK = ma(), XK = aA(wK, pK ? MA : void 0), VK = pK && aA(wK).length > XK.length, rK = KA(wK);
      return (0, vA.jsxs)(YA, {
        title: aK("buildAFactory2Game:recipesRecycles", {
          seconds: iK
        }),
        count: XK.length,
        children: [XK.map((KK => {
          let {
            find: wK,
            chance: iK
          } = KK;
          return (0, vA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [AK.has(wK.item) && (0, vA.jsx)(uA, {}), (0, vA.jsx)(tA, {
              item: wK.item,
              amount: wK.amount
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(aK, wK.item)
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aK("buildAFactory2Game:recipeChance", {
                percent: jA(iK)
              })
            })]
          }, wK.item)
        })), VK && (0, vA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vA.jsx)("span", {
            className: "Baf2RecipeName",
            children: aK("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), rK && (0, vA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vA.jsx)("span", {
            className: "Baf2RecipeName",
            children: aK("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function oA(KK) {
      let {
        tier: wK,
        seconds: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = Object.entries(ka).filter((KK => {
        let [, {
          item: iK
        }] = KK;
        return CA(HA(iK), wK, NA(iK))
      }));
      return (0, vA.jsx)(YA, {
        title: pK("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: iK
        }),
        count: aK.length,
        children: aK.map((KK => {
          let [wK, {
            item: iK,
            amount: aK
          }] = KK;
          return (0, vA.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vA.jsx)(tA, {
              item: wK,
              amount: 1
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vA.jsx)(tA, {
              item: iK,
              amount: aK
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(pK, iK)
            })]
          }, wK)
        }))
      })
    }

    function FA(KK) {
      let {
        tier: wK,
        seconds: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = ma(), AK = DA(Object.entries(lw).filter((KK => {
        let [iK, pK] = KK;
        return CA(hA(iK, pK), wK, NA(pK))
      })), (KK => {
        let [wK, iK] = KK;
        return hA(wK, iK)
      }));
      return (0, vA.jsx)(YA, {
        title: pK("buildAFactory2Game:recipesDigs", {
          seconds: iK
        }),
        count: AK.length,
        children: AK.map((KK => {
          let [iK, AK] = KK;
          const XK = hA(iK, AK),
            VK = XK > wK ? XK : null,
            rK = nw[iK],
            QK = null === VK && aK.has(AK);
          return (0, vA.jsxs)("li", {
            className: sa()("Baf2Recipe", {
              Locked: null !== VK,
              Far: sA(VK, wK)
            }),
            children: [QK && (0, vA.jsx)(uA, {}), (0, vA.jsx)(tA, {
              item: iK,
              amount: 1
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vA.jsx)(tA, {
              item: AK,
              amount: 1
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(pK, AK)
            }), void 0 !== rK && (0, vA.jsx)("span", {
              className: "Baf2RecipeMore",
              children: pK("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / rK)
              })
            }), null !== VK && (0, vA.jsx)(cA, {
              tier: VK
            })]
          }, iK)
        }))
      })
    }

    function ZA(KK) {
      var wK;
      let {
        def: iK,
        seconds: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)();
      return (0, vA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vA.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (wK = iK.fuels) && void 0 !== wK ? wK : []).map((KK => (0, vA.jsx)(tA, {
            item: KK,
            amount: 1
          }, KK))), (0, vA.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vA.jsx)(Pa.b, {
              name: "bolt"
            }), aK("buildAFactory2Game:recipePower", {
              power: aw(iK.powerMade),
              seconds: pK
            })]
          })]
        })
      })
    }

    function xA(KK) {
      let {
        def: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)();
      return (0, vA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vA.jsx)(Pa.b, {
              name: "bolt"
            }), iK("buildAFactory2Game:recipeMixer", {
              cryo: VA((0, Aw.I)(wK, wK.cryoMade), "")
            })]
          })
        })
      })
    }

    function yA(KK) {
      let {
        def: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)();
      return (0, vA.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vA.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vA.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vA.jsx)(Pa.b, {
              name: "bolt"
            }), iK("buildAFactory2Game:recipeCondenser", {
              power: VA((0, Aw.I)(wK, wK.powerPerOp), ""),
              water: VA((0, Aw.I)(wK, wK.fluidMade), "")
            })]
          })
        })
      })
    }

    function zA(KK) {
      let {
        kind: wK,
        def: iK,
        input: pK,
        tier: aK,
        noSeeds: AK = !1
      } = KK;
      const XK = String(iK.opMs / 1e3);
      return Tw(iK) ? (0, vA.jsx)(OA, {
        seconds: XK
      }) : iK.field ? (0, vA.jsx)(dA, {
        fertilised: null !== pK
      }) : iK.table ? (0, vA.jsx)(fA, {
        tier: aK,
        seconds: XK
      }) : iK.recycles ? (0, vA.jsxs)(vA.Fragment, {
        children: [(0, vA.jsx)(eA, {
          tier: aK,
          seconds: XK,
          noSeeds: AK
        }), (0, vA.jsx)(oA, {
          tier: aK,
          seconds: XK
        })]
      }) : mw(iK) ? (0, vA.jsx)(FA, {
        tier: aK,
        seconds: XK
      }) : void 0 !== iK.fluidMade ? (0, vA.jsx)(yA, {
        def: iK
      }) : void 0 !== iK.cryoMade ? (0, vA.jsx)(xA, {
        def: iK
      }) : void 0 !== iK.powerMade ? (0, vA.jsx)(ZA, {
        def: iK,
        seconds: XK
      }) : (0, vA.jsx)(SA, {
        kind: wK,
        input: pK,
        tier: aK,
        seconds: XK
      })
    }

    function SA(KK) {
      let {
        kind: wK,
        input: iK,
        tier: pK,
        seconds: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), XK = ma(), VK = DA(function(KK) {
        const wK = new Map;
        for (const aK of KK) {
          var iK, pK;
          const KK = [aK.output, aK.outputAmount, aK.inputAmount, null === (iK = aK.bonus) || void 0 === iK ? void 0 : iK.item, null === (pK = aK.bonus) || void 0 === pK ? void 0 : pK.chance].join("|"),
            AK = wK.get(KK);
          AK ? AK.inputs.push(aK.input) : wK.set(KK, {
            inputs: [aK.input],
            inputAmount: aK.inputAmount,
            output: aK.output,
            outputAmount: aK.outputAmount,
            bonus: aK.bonus
          })
        }
        return [...wK.values()]
      }(bA(wK, pK).filter(wi)), (KK => HA(KK.output))).filter((KK => CA(HA(KK.output), pK, NA(KK.output))));
      return (0, vA.jsx)(YA, {
        title: AK("buildAFactory2Game:recipesEach", {
          seconds: aK
        }),
        count: VK.length,
        children: VK.map((KK => {
          const wK = null !== iK && KK.inputs.includes(iK),
            aK = KK.inputs.length > 3 ? [wK ? iK : KK.inputs[0]] : KK.inputs,
            VK = HA(KK.output) > pK ? HA(KK.output) : null,
            rK = null === VK && XK.has(KK.output);
          return (0, vA.jsxs)("li", {
            className: sa()("Baf2Recipe", {
              InUse: wK,
              Locked: null !== VK,
              Far: sA(VK, pK)
            }),
            children: [rK && (0, vA.jsx)(uA, {}), aK.map(((wK, iK) => (0, vA.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [iK > 0 && (0, vA.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, vA.jsx)(tA, {
                item: wK,
                amount: KK.inputAmount
              })]
            }, wK))), aK.length < KK.inputs.length && (0, vA.jsx)(RA, {
              label: AK("buildAFactory2Game:recipeMore", {
                count: String(KK.inputs.length - aK.length)
              }),
              names: KK.inputs.filter((KK => !aK.includes(KK))).map((KK => (0, Ta.g)(AK, KK)))
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vA.jsx)(tA, {
              item: KK.output,
              amount: KK.outputAmount
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(AK, KK.output)
            }), KK.bonus && (0, vA.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [AK("buildAFactory2Game:recipeBonus", {
                percent: jA(KK.bonus.chance)
              }), (0, vA.jsx)(tA, {
                item: KK.bonus.item,
                amount: 1
              })]
            }), null !== VK && (0, vA.jsx)(cA, {
              tier: VK
            })]
          }, `${KK.output}|${KK.inputs[0]}`)
        }))
      })
    }

    function mA(KK) {
      let {
        taught: wK,
        tier: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = ma(), AK = DA(Object.values(Fw), (KK => KK.tier)).filter((KK => CA(KK.tier, iK)));
      return (0, vA.jsx)(YA, {
        title: pK("buildAFactory2Game:benchCanMake"),
        count: AK.length,
        startOpen: !1,
        children: AK.map((KK => {
          const AK = KK.tier > iK,
            XK = !AK && aK.has(KK.output);
          return (0, vA.jsxs)("li", {
            className: sa()("Baf2Recipe", {
              InUse: KK.output === wK,
              Locked: AK,
              Far: sA(AK ? KK.tier : null, iK)
            }),
            children: [XK && (0, vA.jsx)(uA, {}), (0, vA.jsx)(tA, {
              item: KK.output,
              amount: KK.outputAmount
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(pK, KK.output)
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), KK.inputs.map((KK => (0, vA.jsx)(tA, {
              item: KK.item,
              amount: KK.amount
            }, KK.item))), AK && (0, vA.jsx)(cA, {
              tier: KK.tier
            })]
          }, KK.output)
        }))
      })
    }
    var TA, GA, EA, kA, lA;
    const nA = Lw.Generator,
      BA = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      KX = 1e3 * (null !== (TA = nA.powerMade) && void 0 !== TA ? TA : 0) / nA.opMs,
      wX = Math.min(...(null !== (GA = nA.fuels) && void 0 !== GA ? GA : []).map((KK => kw[KK]))) / 1e3,
      iX = Lw["Volt Engine"],
      pX = 1e3 * (null !== (EA = iX.powerMade) && void 0 !== EA ? EA : 0) / iX.opMs,
      aX = kw[null !== (kA = null === (lA = iX.fuels) || void 0 === lA ? void 0 : lA[0]) && void 0 !== kA ? kA : ""] / 1e3;

    function AX(KK) {
      let {
        item: wK,
        label: iK,
        value: pK,
        note: aK,
        dim: AK
      } = KK;
      return (0, vA.jsxs)("li", {
        className: sa()("Baf2PowerRow", {
          Dim: AK
        }),
        children: [(0, vA.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), (0, vA.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, vA.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: iK
          }), aK && (0, vA.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: aK
          })]
        }), (0, vA.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: pK
        })]
      })
    }

    function XX(KK, wK, iK, pK) {
      var aK;
      const AK = void 0 === pK ? Lw[KK] : function(KK, wK) {
          if (null === wK) return KK;
          let iK = Kw.get(wK);
          return iK || (iK = {
            ...KK,
            powerPerOp: BK(KK, wK),
            farmMob: wK
          }, Kw.set(wK, iK)), iK
        }(Lw[KK], pK),
        XK = wK && AK.couplable ? Mw(AK, iK) : AK;
      return 1e3 * (null !== (aK = XK.powerPerOp) && void 0 !== aK ? aK : 0) / XK.opMs
    }

    function VX(KK) {
      var wK, iK, pK, aK, AK, XK, VK, rK;
      let {
        message: QK
      } = KK;
      const {
        t: WK
      } = (0, ca.C)(), UK = (KK, wK) => WK("buildAFactory2Game:powerPerSecond", {
        rate: VA(KK, wK)
      }), [vK, sK] = QK.baf2PowerGenerators, jK = QK.baf2PowerGeneratorFuel, tK = QK.baf2PowerSunPanels, RK = null !== (wK = QK.baf2PowerSunShare) && void 0 !== wK ? wK : 1, cK = QK.baf2PowerVaults, PK = QK.baf2PowerUsers, [uK, YK] = null !== (iK = QK.baf2PowerEngines) && void 0 !== iK ? iK : [0, 0], qK = null !== (pK = QK.baf2PowerEngineCells) && void 0 !== pK ? pK : 0, gK = null !== (aK = QK.baf2PowerPads) && void 0 !== aK ? aK : 0, IK = null !== (AK = QK.baf2PowerCharge) && void 0 !== AK ? AK : 0, [LK, HK] = null !== (XK = QK.baf2PowerReactors) && void 0 !== XK ? XK : [0, 0], [hK, NK] = null !== (VK = QK.baf2PowerBatteries) && void 0 !== VK ? VK : [0, 0];
      let bK = WK("buildAFactory2Game:powerEngineCells", {
        amount: String(qK)
      });
      qK > 0 && YK > 0 && (bK = WK("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(qK),
        time: WA(WK, qK * aX / YK)
      }));
      let CK = WK("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(jK)
      });
      jK > 0 && sK > 0 && (CK = WK("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(jK),
        time: WA(WK, jK * wX / sK)
      }));
      const DK = vK + uK + tK + LK;
      return (0, vA.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, vA.jsxs)("section", {
          children: [(0, vA.jsxs)("h3", {
            children: [WK("buildAFactory2Game:powerMaking"), (0, vA.jsx)("span", {
              children: UK(QK.baf2PowerMadePerS, "+")
            })]
          }), (0, vA.jsxs)("ul", {
            children: [0 === DK && (0, vA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: WK("buildAFactory2Game:powerNoMakers")
            }), vK > 0 && (0, vA.jsx)(AX, {
              item: "Generator",
              label: `${(0,Ta.g)(WK,"Generator")} \xd7${vK}`,
              note: `${WK("buildAFactory2Game:powerRunning",{amount:String(sK)})} \xb7 ${CK}`,
              value: UK(sK * KX, "+"),
              dim: 0 === sK
            }), uK > 0 && (0, vA.jsx)(AX, {
              item: "Volt Engine",
              label: `${(0,Ta.g)(WK,"Volt Engine")} \xd7${uK}`,
              note: `${WK("buildAFactory2Game:powerRunning",{amount:String(YK)})} \xb7 ${bK}`,
              value: UK(YK * pX, "+"),
              dim: 0 === YK
            }), tK > 0 && (0, vA.jsx)(AX, {
              item: "Solar Panel",
              label: `${(0,Ta.g)(WK,"Solar Panel")} \xd7${tK}`,
              note: WK(RK < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: UK(4 * tK * RK, "+")
            }), LK > 0 && (0, vA.jsx)(AX, {
              item: "Reactor Frame",
              label: `${WK("buildAFactory2Game:powerReactors")} \xd7${LK}`,
              note: WK("buildAFactory2Game:powerRunning", {
                amount: String(HK)
              }),
              value: UK(null !== (rK = QK.baf2PowerReactorPerS) && void 0 !== rK ? rK : 0, "+"),
              dim: 0 === HK
            })]
          })]
        }), (0, vA.jsxs)("section", {
          children: [(0, vA.jsxs)("h3", {
            children: [WK("buildAFactory2Game:powerStorage"), (0, vA.jsx)("span", {
              children: aw(QK.baf2PowerCap)
            })]
          }), (cK > 0 || hK > 0) && (0, vA.jsxs)("ul", {
            children: [cK > 0 && (0, vA.jsx)(AX, {
              item: "Charge Vault",
              label: `${(0,Ta.g)(WK,"Charge Vault")} \xd7${cK}`,
              value: `+${aw(8e3*cK)}`
            }), hK > 0 && (0, vA.jsx)(AX, {
              item: "Battery Cell",
              label: `${WK("buildAFactory2Game:powerBatteries")} \xd7${hK}`,
              value: `+${aw(NK)}`
            })]
          })]
        }), (0, vA.jsxs)("section", {
          children: [(0, vA.jsxs)("h3", {
            children: [WK("buildAFactory2Game:powerUsing"), (0, vA.jsx)("span", {
              children: UK(QK.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, vA.jsxs)("ul", {
            children: [0 === PK.length && 0 === gK && 0 === IK && (0, vA.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: WK("buildAFactory2Game:powerNoUsers")
            }), PK.map((KK => {
              let [wK, iK, pK, aK, AK = 1, XK] = KK, VK = iK ? WK(BA[AK - 1], {
                name: (0, Ta.g)(WK, wK)
              }) : (0, Ta.g)(WK, wK);
              return void 0 !== XK && (VK = WK("buildAFactory2Game:powerFarmName", {
                name: VK,
                mob: WK(kK(XK))
              })), (0, vA.jsx)(AX, {
                item: wK,
                label: `${VK} \xd7${pK}`,
                note: WK("buildAFactory2Game:powerRunning", {
                  amount: String(aK)
                }),
                value: aK > 0 ? UK(aK * XX(wK, iK, AK, XK), "\u2212") : WK("buildAFactory2Game:powerIdle"),
                dim: 0 === aK
              }, `${wK}|${iK}|${AK}|${XK}`)
            })), gK > 0 && (0, vA.jsx)(AX, {
              item: "Charging Pad",
              label: `${(0,Ta.g)(WK,"Charging Pad")} \xd7${gK}`,
              value: WK("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), IK > 0 && (0, vA.jsx)(AX, {
              item: "Homestead Core",
              label: WK("buildAFactory2Game:powerCharge"),
              value: UK(IK, "\u2212")
            }), QK.baf2PowerStarved > 0 && (0, vA.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, vA.jsx)(Pa.b, {
                name: "triangle-exclamation"
              }), WK("buildAFactory2Game:powerStarved", {
                amount: String(QK.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var rX = iK(7700),
      QX = iK(1974),
      WX = iK(7344);
    class UX extends WX.b {}

    function vX(KK, wK) {
      const iK = () => {
          const iK = KK.get();
          if (!iK || !wK) return iK;
          const [pK, aK, AK] = iK.baf2PowerAt;
          return pK === wK[0] && aK === wK[1] && AK === wK[2] ? iK : null
        },
        [aK, AK] = (0, pK.useState)(iK);
      return (0, pK.useEffect)((() => (AK(iK()), KK.subscribe((() => {
        AK(iK())
      })))), [KK, ...null !== wK && void 0 !== wK ? wK : []]), aK
    }

    function sX(KK) {
      return {
        stored: KK.baf2PowerStored,
        cap: KK.baf2PowerCap,
        madePerS: KK.baf2PowerMadePerS,
        usedPerS: KK.baf2PowerUsedPerS
      }
    }

    function jX(KK) {
      let {
        stored: wK,
        cap: iK
      } = KK;
      return (0, vA.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, vA.jsx)("div", {
          style: {
            width: `${Math.min(100,100*wK/Math.max(1,iK))}%`
          }
        })
      })
    }

    function tX(KK) {
      let {
        figures: wK,
        labelled: iK = !1
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = wK.madePerS - wK.usedPerS, {
        text: AK,
        draining: XK
      } = function(KK, wK) {
        let {
          stored: iK,
          cap: pK,
          madePerS: aK,
          usedPerS: AK
        } = wK;
        const XK = aK - AK;
        return iK >= pK ? {
          text: KK("buildAFactory2Game:powerFull"),
          draining: !1
        } : XK > .05 ? {
          text: KK("buildAFactory2Game:powerFullIn", {
            time: WA(KK, (pK - iK) / XK)
          }),
          draining: !1
        } : XK < -.05 ? {
          text: KK("buildAFactory2Game:powerEmptyIn", {
            time: WA(KK, iK / -XK)
          }),
          draining: !0
        } : {
          text: KK("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(pK, wK);
      return (0, vA.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, vA.jsx)(jX, {
          stored: wK.stored,
          cap: wK.cap
        }), (0, vA.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, vA.jsx)("span", {
            children: pK(iK ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: aw(wK.stored),
              cap: aw(wK.cap)
            })
          }), (0, vA.jsxs)("span", {
            className: sa()("Baf2PowerNet", {
              Draining: XK
            }),
            children: [pK("buildAFactory2Game:powerPerSecond", {
              rate: VA(Math.abs(aK), aK < 0 ? "\u2212" : "+")
            }), " \xb7 ", AK]
          })]
        })]
      })
    }

    function RX(KK) {
      let {
        stored: wK,
        cap: iK,
        rates: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)();
      return pK ? (0, vA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vA.jsx)(tX, {
          figures: {
            stored: wK,
            cap: iK,
            madePerS: pK[0],
            usedPerS: pK[1]
          },
          labelled: !0
        })
      }) : (0, vA.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vA.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, vA.jsx)(jX, {
            stored: wK,
            cap: iK
          }), (0, vA.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, vA.jsx)("span", {
              children: aK("buildAFactory2Game:powerStoredLabelled", {
                stored: aw(wK),
                cap: aw(iK)
              })
            })
          })]
        })
      })
    }

    function cX(KK) {
      let {
        store: wK,
        close: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = vX(wK);
      return (0, vA.jsx)(rX.b, {
        close: iK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2PowerTitle",
                children: pK("buildAFactory2Game:powerTitle")
              }), (0, vA.jsx)("p", {
                children: pK("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, vA.jsx)(QX.j, {
              onClick: iK
            })]
          }), aK && (0, vA.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, vA.jsx)(tX, {
              figures: sX(aK)
            }), (0, vA.jsx)(VX, {
              message: aK
            })]
          })]
        })
      })
    }

    function PX(KK) {
      var wK;
      let {
        kind: iK,
        def: aK,
        eA: AK,
        power: XK,
        stored: VK,
        cap: rK
      } = KK;
      const {
        t: QK
      } = (0, ca.C)(), WK = vX(XK, AK), [UK, vK] = (0, pK.useState)(!1);
      return (0, vA.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, vA.jsx)(zA, {
          kind: iK,
          def: aK,
          input: null,
          tier: null !== (wK = null === WK || void 0 === WK ? void 0 : WK.baf2PowerTier) && void 0 !== wK ? wK : 1
        }), (0, vA.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: QK("buildAFactory2Game:powerTitle")
        }), WK && (0, vA.jsx)(tX, {
          figures: sX(WK)
        }), !WK && (0, vA.jsx)(RX, {
          stored: VK,
          cap: rK,
          rates: null
        }), WK && (0, vA.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            vK(!UK)
          },
          "aria-expanded": UK,
          children: QK(UK ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), WK && UK && (0, vA.jsx)(VX, {
          message: WK
        })]
      })
    }
    class uX {
      constructor(KK) {
        this.sendMessageToServer = KK, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(KK, wK) {
        this.sendMessageToServer(KK, wK)
      }
      sendIslandEdit(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = iK, this.send(KK, wK), this.islandEdits.count
      }
      syncIslandEdits(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: iK
        } = this, pK = wK - iK.lastAtMs < Ha.c;
        iK.count = pK ? Math.max(iK.count, KK) : KK
      }
    }
    const YX = (0, pK.createContext)(null);

    function qX() {
      const KK = (0, pK.useContext)(YX);
      if (!KK) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return KK
    }

    function gX(KK, wK) {
      return null !== wK && void 0 !== wK ? wK : 1 === KK
    }

    function IX(KK, wK) {
      return KK.every((KK => {
        var iK;
        let [pK, , aK] = KK;
        return !gX(aK, null === (iK = wK.get(pK)) || void 0 === iK ? void 0 : iK.fU)
      }))
    }

    function LX(KK, wK, iK) {
      if (0 === KK.size) return KK;
      const pK = new Map(KK);
      for (const [aK, AK] of KK) {
        const KK = wK.find((KK => {
          let [wK] = KK;
          return wK === aK
        }));
        (!KK || AK.fU === (1 === KK[2]) || AK.atMs < iK) && pK.delete(aK)
      }
      return pK
    }

    function HX(KK) {
      var wK;
      let {
        eA: iK,
        input: aK,
        drops: AK,
        seconds: XK
      } = KK;
      const {
        t: VK
      } = (0, ca.C)(), rK = qX(), [QK, WK] = (0, pK.useState)(new Map);
      (0, pK.useEffect)((() => {
        AK && WK((KK => LX(KK, AK, Date.now() - Ha.c)))
      }), [AK]), (0, pK.useEffect)((() => {
        const KK = function(KK, wK) {
          let iK = null;
          for (const {
              atMs: pK
            }
            of KK.values()) iK = null === iK ? pK : Math.min(iK, pK);
          return null === iK ? null : iK + wK
        }(QK, Ha.c);
        if (null === KK || !AK) return;
        const wK = setTimeout((() => {
          WK((KK => LX(KK, AK, Date.now() - Ha.c)))
        }), Math.max(0, KK - Date.now()) + 1);
        return () => {
          clearTimeout(wK)
        }
      }), [QK, AK]);
      const UK = lK(aK),
        vK = null !== UK && null !== AK && IX(AK, QK),
        sK = function(KK, wK, iK) {
          return null === KK || null === wK || IX(wK, iK) ? 0 : TK[SK[KK]]
        }(UK, AK, QK);
      return (0, vA.jsxs)(YA, {
        title: VK("buildAFactory2Game:farmDropsTitle", {
          seconds: XK
        }),
        count: null !== (wK = null === AK || void 0 === AK ? void 0 : AK.length) && void 0 !== wK ? wK : 0,
        children: [sK > 0 && (0, vA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: VK("buildAFactory2Game:farmDropsPower", {
            power: String(sK)
          })
        }), (null === UK || !AK) && (0, vA.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: VK("buildAFactory2Game:farmDropsEmpty")
        }), vK && (0, vA.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: VK("buildAFactory2Game:farmDropsAllVoided")
        }), null !== UK && (null === AK || void 0 === AK ? void 0 : AK.map((KK => {
          var wK;
          let [pK, aK, AK] = KK;
          const XK = aK < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            UK = gX(AK, null === (wK = QK.get(pK)) || void 0 === wK ? void 0 : wK.fU);
          return (0, vA.jsxs)("li", {
            className: sa()("Baf2Recipe Baf2FarmDrop", {
              Voided: !UK
            }),
            children: [(0, vA.jsx)(tA, {
              item: pK,
              amount: 1
            }), (0, vA.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Ta.g)(VK, pK)
            }), (0, vA.jsx)("span", {
              className: "Baf2FarmRate",
              children: VK(XK, {
                amount: String(aK)
              })
            }), (0, vA.jsx)("button", {
              type: "button",
              className: sa()("Baf2FarmToggle SmallTextBold", {
                Kept: UK
              }),
              "aria-pressed": UK,
              onClick: () => {
                WK(new Map(QK).set(pK, {
                  fU: !UK,
                  atMs: Date.now()
                })), rK.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [iK[0], iK[1], iK[2]],
                  baf2FarmVoidItem: pK
                })
              },
              children: VK(UK ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, pK)
        })))]
      })
    }
    var hX;
    const NX = String(null !== (hX = Lw.Synthesizer.waterPerOp) && void 0 !== hX ? hX : 0);

    function bX(KK) {
      let {
        eA: wK,
        taught: iK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), AK = qX(), [XK, VK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        null !== XK && iK === XK && VK(null)
      }), [XK, iK]);
      const rK = null !== XK && void 0 !== XK ? XK : iK;
      let QK = aK("buildAFactory2Game:synthPick");
      return null !== rK && (QK = aK("buildAFactory2Game:synthGrows", {
        name: (0, Ta.g)(aK, rK),
        input: (0, Ta.g)(aK, jw),
        water: NX
      })), (0, vA.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, vA.jsx)("div", {
          className: sa()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === rK
          }),
          children: QK
        }), (0, vA.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: tw.map(((KK, iK) => {
            const pK = (0, Ta.g)(aK, KK),
              XK = KK === rK;
            return (0, vA.jsx)("li", {
              children: (0, vA.jsx)("button", {
                type: "button",
                className: sa()("Baf2SynthTile", {
                  Selected: XK
                }),
                title: pK,
                "aria-label": pK,
                "aria-pressed": XK,
                onClick: () => {
                  XK || (VK(KK), AK.send("baf2Synth", {
                    baf2SynthAt: [wK[0], wK[1], wK[2]],
                    baf2SynthChoice: iK
                  }))
                },
                children: (0, vA.jsx)(ua.e, {
                  itemName: KK,
                  amount: 0
                })
              })
            }, KK)
          }))
        })]
      })
    }
    const CX = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function DX(KK) {
      let {
        kind: wK,
        tier: iK,
        coupled: pK,
        level: aK,
        slot: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), rK = pw(hw);
      if (!pK && null !== iK && iK < rK) return (0, vA.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, vA.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, vA.jsx)(Pa.b, {
            name: "lock"
          })
        }), (0, vA.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: XK("buildAFactory2Game:upgradeLocked")
        }), (0, vA.jsx)("span", {
          className: "Baf2TierTag",
          children: XK("buildAFactory2Game:tierTag", {
            tier: String(rK)
          })
        })]
      });
      const QK = function(KK, wK) {
          if (VK() && "Crusher" !== KK && null !== wK) {
            if (JX(bw, wK)) return {
              item: bw,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (JX(Nw, wK)) return {
              item: Nw,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: hw,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(wK, iK),
        WK = XK(pK ? CX[aK - 1] : QK.emptyKey),
        UK = null !== iK ? function(KK, wK, iK, pK) {
          if (!VK() || !iK || "Crusher" === KK || wK < 10) return null;
          const aK = pw(bw);
          if (pK < 3 && aK > 1 && (2 === pK || wK >= aK)) return {
            tier: aK,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const AK = pw(Nw);
          if (1 === pK && AK > 1) return {
            tier: AK,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(wK, iK, pK, aK) : null;
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2UpgradeSocket", {
          Fitted: pK
        }),
        children: [(0, vA.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [pK && AK, !pK && (0, vA.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, vA.jsx)(ua.e, {
              itemName: QK.item,
              amount: 0
            })
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, vA.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: XK("buildAFactory2Game:upgradeTitle")
          }), (0, vA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: WK
          }), pK && aK >= 2 && "Crusher" === wK && (0, vA.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: XK("buildAFactory2Game:couplerCrusherHint")
          }), UK && null !== iK && iK < UK.tier && (0, vA.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, vA.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, vA.jsx)(Pa.b, {
                name: "lock"
              })
            }), XK(UK.lockedKey), (0, vA.jsx)("span", {
              className: "Baf2TierTag",
              children: XK("buildAFactory2Game:tierTag", {
                tier: String(UK.tier)
              })
            })]
          }), UK && null !== iK && iK >= UK.tier && (0, vA.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: XK(UK.nextKey)
          })]
        })]
      })
    }

    function JX(KK, wK) {
      const iK = pw(KK);
      return iK > 1 && wK >= iK
    }
    var MX = iK(10583);
    const OX = (0, Aw.I)(Lw.Condenser, Lw.Condenser.fluidMade),
      dX = .05;
    class fX extends WX.b {}

    function eX(KK) {
      return VA(KK, "")
    }

    function oX(KK, wK, iK) {
      return KK(wK ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: iK
      })
    }

    function FX(KK, wK, iK, pK) {
      return iK <= dX && pK <= dX ? null : pK <= dX || iK <= dX ? oX(KK, wK, pK <= dX ? VA(iK, "+") : VA(pK, "\u2212")) : KK(wK ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: eX(iK),
        used: eX(pK)
      })
    }

    function ZX(KK, wK) {
      return Math.min(100, 100 * KK / Math.max(1, wK))
    }

    function xX(KK) {
      let {
        stored: wK,
        cap: iK,
        netPerS: pK,
        rates: aK,
        cryo: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), VK = function(KK, wK, iK, pK) {
        return iK <= 0 ? KK("buildAFactory2Game:waterNoStorage") : wK >= iK ? KK("buildAFactory2Game:powerFull") : pK > dX ? KK("buildAFactory2Game:powerFullIn", {
          time: WA(KK, (iK - wK) / pK)
        }) : pK < -.05 ? wK <= 0 ? KK("buildAFactory2Game:waterEmpty") : KK("buildAFactory2Game:powerEmptyIn", {
          time: WA(KK, wK / -pK)
        }) : KK("buildAFactory2Game:powerSteady")
      }(XK, wK, iK, pK), rK = iK > 0 && wK < iK && Math.abs(pK) <= dX, QK = XK(AK ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), WK = null !== aK ? `${aK} \xb7 ${VK}` : rK ? QK : `${QK} \xb7 ${VK}`;
      return (0, vA.jsxs)(vA.Fragment, {
        children: [(0, vA.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, vA.jsx)("div", {
            style: {
              width: `${ZX(wK,iK)}%`
            }
          })
        }), (0, vA.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, vA.jsx)("span", {
            children: iK > 0 && XK("buildAFactory2Game:powerStored", {
              stored: (0, Aw.U)(wK),
              cap: (0, Aw.U)(iK)
            })
          }), (0, vA.jsx)("span", {
            className: sa()("Baf2WaterNet", {
              Draining: pK < -.05
            }),
            children: WK
          })]
        })]
      })
    }

    function yX(KK) {
      let {
        water: wK,
        at: iK,
        side: pK = null
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), AK = qX(), [XK, VK, rK] = wK;
      return (0, vA.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, vA.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: aK(null === pK ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${pK}`)
          }), (0, vA.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              AK.send(Aw.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [iK[0], iK[1], iK[2]],
                baf2WaterOpenCryo: "cryoOut" === pK
              })
            },
            children: aK("buildAFactory2Game:waterDetails")
          })]
        }), (0, vA.jsx)(xX, {
          stored: XK,
          cap: VK,
          netPerS: rK,
          rates: oX(aK, "cryoOut" === pK, VA(Math.abs(rK), rK < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === pK
        })]
      })
    }

    function zX(KK, wK) {
      var iK, pK, aK;
      const AK = !0 === wK.baf2WaterCryo,
        XK = null !== (iK = null === (pK = wK.baf2WaterMakers.find((KK => KK[0] === (AK ? Aw.e : "Condenser")))) || void 0 === pK ? void 0 : pK[1]) && void 0 !== iK ? iK : 0,
        VK = [],
        rK = (wK, iK, pK) => {
          wK > 0 && VK.push(KK(1 === wK ? iK : pK, {
            count: String(wK)
          }))
        };
      return AK ? rK(XK, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : rK(XK, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), rK(null !== (aK = wK.baf2WaterPipes) && void 0 !== aK ? aK : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), rK(wK.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), VK.join(" \xb7 ")
    }

    function SX(KK, wK) {
      if (!0 === wK.baf2WaterCryo) return function(KK, wK) {
        const iK = Lw[Aw.e];
        switch (wK.baf2WaterThis) {
          case "pipe":
            return {
              text: KK("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: KK("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var pK;
            const [aK, AK] = null !== (pK = wK.baf2WaterThisRates) && void 0 !== pK ? pK : [(0, Aw.I)(iK, iK.cryoMade), (0, Aw.I)(iK, iK.powerPerOp)];
            return !0 === wK.baf2WaterDriven ? {
              text: KK("buildAFactory2Game:cryoThisMixerDriven", {
                rate: eX(aK)
              }),
              bad: !1
            } : {
              text: KK("buildAFactory2Game:cryoThisMixer", {
                rate: eX(aK),
                power: eX(AK)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: KK("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(KK, wK);
      const iK = !0 === wK.baf2WaterDriven,
        pK = Lw.Condenser;
      switch (wK.baf2WaterThis) {
        case "pipe":
          return {
            text: KK("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: KK("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: KK("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: KK("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: KK("buildAFactory2Game:waterThisTank", {
              tank: (0, Aw.U)(Aw.u),
              cap: (0, Aw.U)(wK.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var aK;
          const [AK, XK] = null !== (aK = wK.baf2WaterThisRates) && void 0 !== aK ? aK : [OX, (0, Aw.I)(pK, pK.powerPerOp)];
          return iK ? {
            text: KK("buildAFactory2Game:waterThisCondenserDriven", {
              rate: eX(AK)
            }),
            bad: !1
          } : {
            text: KK("buildAFactory2Game:waterThisCondenser", {
              rate: eX(AK),
              power: eX(XK)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: KK("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function mX(KK, wK) {
      const iK = wK.baf2WaterMakers.some((KK => !0 === KK[5]));
      if (!0 === wK.baf2WaterCryo) {
        const pK = wK.baf2WaterUsedPerS - wK.baf2WaterMadePerS,
          aK = iK || pK <= dX ? 0 : (0, Aw.E)(pK);
        return 0 === aK ? null : aK > 1 ? KK("buildAFactory2Game:cryoNextMixers", {
          mixers: String(aK)
        }) : KK("buildAFactory2Game:cryoNextOne")
      }
      const pK = iK ? null : function(KK, wK) {
        const iK = wK - KK;
        return iK <= dX ? null : Math.ceil(iK / OX)
      }(wK.baf2WaterMadePerS, wK.baf2WaterUsedPerS);
      return null === pK ? null : pK > 1 ? KK("buildAFactory2Game:waterNextCondensers", {
        condensers: String(pK)
      }) : KK("buildAFactory2Game:waterNextOne")
    }

    function TX(KK) {
      let {
        item: wK,
        label: iK,
        note: pK,
        value: aK,
        dim: AK,
        bad: XK
      } = KK;
      return (0, vA.jsxs)("li", {
        className: sa()("Baf2WaterRow", {
          Dim: AK,
          Bad: XK
        }),
        children: [(0, vA.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), (0, vA.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, vA.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: iK
          }), pK && (0, vA.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: pK
          })]
        }), (0, vA.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: aK
        })]
      })
    }

    function GX(KK) {
      return MX.g[KK] ? KK : "Reactor Port"
    }

    function EX(KK) {
      let {
        message: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), pK = !0 === wK.baf2WaterCryo, aK = (KK, wK) => oX(iK, pK, VA(KK, wK));
      return (0, vA.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, vA.jsxs)("section", {
          children: [(0, vA.jsxs)("h3", {
            children: [iK("buildAFactory2Game:waterMakes"), (0, vA.jsx)("span", {
              children: aK(wK.baf2WaterMadePerS, "+")
            })]
          }), (0, vA.jsxs)("ul", {
            children: [0 === wK.baf2WaterMakers.length && (0, vA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: iK(pK ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), wK.baf2WaterMakers.map((KK => {
              let [wK, pK, AK, XK, VK, rK] = KK;
              const QK = iK("buildAFactory2Game:powerRunning", {
                amount: String(AK)
              });
              let WK = VK > 0 ? iK("buildAFactory2Game:waterMakerPower", {
                running: QK,
                power: eX(VK)
              }) : QK;
              return rK && (WK = iK(0 === AK && XK <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, vA.jsx)(TX, {
                item: wK,
                label: `${(0,Ta.g)(iK,wK)} \xd7${pK}`,
                note: WK,
                value: AK > 0 || rK && XK > 0 ? aK(XK, "+") : iK("buildAFactory2Game:powerIdle"),
                dim: 0 === AK && !rK,
                bad: rK
              }, wK)
            }))]
          })]
        }), (0, vA.jsxs)("section", {
          children: [(0, vA.jsxs)("h3", {
            children: [iK("buildAFactory2Game:waterUses"), (0, vA.jsx)("span", {
              children: aK(wK.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, vA.jsxs)("ul", {
            children: [0 === wK.baf2WaterUsers.length && (0, vA.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: iK(pK ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), wK.baf2WaterUsers.map((KK => {
              let [wK, pK, AK, XK] = KK;
              const VK = MX.g[wK] ? (0, Ta.g)(iK, wK) : wK;
              return (0, vA.jsx)(TX, {
                item: GX(wK),
                label: pK > 1 ? `${VK} \xd7${pK}` : VK,
                note: XK ? iK("buildAFactory2Game:waterPortFirst") : void 0,
                value: AK > 0 ? aK(AK, "\u2212") : iK("buildAFactory2Game:powerIdle"),
                dim: 0 === AK
              }, wK)
            }))]
          })]
        })]
      })
    }

    function kX(KK) {
      var wK, iK, pK, aK, AK;
      let {
        store: XK,
        close: VK
      } = KK;
      const {
        t: rK
      } = (0, ca.C)(), QK = (0, WX.e)(XK), WK = null !== (wK = null === QK || void 0 === QK ? void 0 : QK.baf2WaterStored) && void 0 !== wK ? wK : 0, UK = null !== (iK = null === QK || void 0 === QK ? void 0 : QK.baf2WaterCap) && void 0 !== iK ? iK : 0, vK = null !== (pK = null === QK || void 0 === QK ? void 0 : QK.baf2WaterMadePerS) && void 0 !== pK ? pK : 0, sK = null !== (aK = null === QK || void 0 === QK ? void 0 : QK.baf2WaterUsedPerS) && void 0 !== aK ? aK : 0, jK = null !== (AK = null === QK || void 0 === QK ? void 0 : QK.baf2WaterNetPerS) && void 0 !== AK ? AK : vK - sK, tK = QK && SX(rK, QK), RK = QK && mX(rK, QK), cK = !0 === (null === QK || void 0 === QK ? void 0 : QK.baf2WaterCryo);
      return (0, vA.jsx)(rX.b, {
        close: VK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== QK && UK <= 0 ? (0, vA.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, vA.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, vA.jsx)(ua.e, {
                  itemName: cK ? Xi.e : Aw.p,
                  amount: 0
                })
              }), (0, vA.jsxs)("div", {
                children: [(0, vA.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: rK(cK ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), QK && (0, vA.jsx)("p", {
                  children: zX(rK, QK)
                })]
              })]
            }), (0, vA.jsx)(QX.j, {
              onClick: VK
            })]
          }), QK && tK && (0, vA.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, vA.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, vA.jsx)(xX, {
                stored: WK,
                cap: UK,
                netPerS: jK,
                cryo: cK,
                rates: FX(rK, cK, vK, sK)
              })
            }), (0, vA.jsx)("div", {
              className: sa()("Baf2WaterThis", {
                Bad: tK.bad
              }),
              children: tK.text
            }), QK.baf2WaterDriven && (0, vA.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, vA.jsx)(Pa.b, {
                name: "bolt"
              }), rK(cK ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), RK && (0, vA.jsx)("p", {
              className: "Baf2WaterNext",
              children: RK
            }), (0, vA.jsx)(EX, {
              message: QK
            })]
          })]
        })
      })
    }

    function lX(KK) {
      let {
        requests: wK,
        children: iK
      } = KK;
      return (0, vA.jsx)(YX.Provider, {
        value: wK,
        children: (0, vA.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: KK => {
            KK.repeat && "Enter" === KK.key && (KK.preventDefault(), KK.stopPropagation())
          },
          children: iK
        })
      })
    }
    class nX {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(KK, wK) {
        const iK = this.get(KK);
        iK && null === wK.opLeftMs && null === wK.fuelLeftMs && wK.status === iK.status ? wK = {
          ...wK,
          opLeftMs: iK.opLeftMs,
          fuelLeftMs: iK.fuelLeftMs,
          burning: iK.burning
        } : this.updates++, this.pos = KK, this.view = wK;
        for (const pK of this.listeners) pK()
      }
      get(KK) {
        return null !== this.pos && this.pos[0] === KK[0] && this.pos[1] === KK[1] && this.pos[2] === KK[2] ? this.view : null
      }
      forget(KK) {
        null !== this.get(KK) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
    }

    function BX(KK, wK, iK, pK) {
      return "noFuel" === wK && pK && !Ew(Lw[KK]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === wK && !0 === (null === iK || void 0 === iK ? void 0 : iK.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === wK && !0 === (null === iK || void 0 === iK ? void 0 : iK.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === wK && !0 === (null === iK || void 0 === iK ? void 0 : iK.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === wK && !0 === (null === iK || void 0 === iK ? void 0 : iK.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : KV(wK, iK) ? "buildAFactory2Game:machineStatus_noInputShort" : function(KK, wK) {
        const iK = Lw[KK];
        if ("noFuel" === wK && void 0 !== iK.fuels) return Ew(iK) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (iK.mobFarm && ("noInput" === wK || "badInput" === wK)) return `buildAFactory2Game:machineStatus_${wK}MobFarm`;
        if ("outputFull" === wK && (void 0 !== iK.table || iK.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === wK && ew(iK)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== iK.cryoMade && ("noInput" === wK || "noOutlet" === wK || "fluidFull" === wK)) return `buildAFactory2Game:machineStatus_${wK}Mixer`;
        return `buildAFactory2Game:machineStatus_${wK}`
      }(KK, wK)
    }

    function KV(KK, wK) {
      return "noInput" === KK && null !== wK && void 0 !== wK && wK.input && wK.inputShort ? {
        input: wK.input,
        short: wK.inputShort
      } : null
    }

    function wV(KK) {
      return ja(KK) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== KK.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function iV(KK) {
      const wK = (0, yK.id)(KK);
      return `Baf2Pane Baf2Pane${wK.charAt(0).toUpperCase()}${wK.slice(1)}`
    }

    function pV(KK, wK) {
      const [iK, aK] = (0, pK.useState)((() => KK.get(wK)));
      return (0, pK.useEffect)((() => {
        aK(KK.get(wK));
        const iK = KK.subscribe((() => {
          aK(KK.get(wK))
        }));
        return () => {
          iK(), KK.forget(wK)
        }
      }), [KK, ...wK]), iK
    }

    function aV(KK, wK, iK, pK) {
      const aK = Lw[KK],
        AK = wK && aK.couplable ? Mw(aK, iK) : aK,
        XK = null !== pK && mw(AK) ? function(KK, wK) {
          var iK;
          return null !== (iK = null !== wK && mw(KK) ? nw[wK] : void 0) && void 0 !== iK ? iK : KK.opMs
        }(AK, Bw(pK)) : AK.opMs;
      return XK === AK.opMs ? AK : {
        ...AK,
        opMs: XK
      }
    }

    function AV(KK) {
      let {
        running: wK,
        opMs: iK,
        opLeftMs: pK,
        updateCount: aK
      } = KK;
      return (0, vA.jsx)("div", {
        className: sa()("Baf2MachineProgress", {
          Running: wK
        }),
        children: (0, vA.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: iK / 1e3 + "s",
            animationDelay: null === pK ? void 0 : (pK - iK) / 1e3 + "s"
          }
        }, aK)
      })
    }

    function XV(KK) {
      let {
        running: wK,
        leftMs: iK,
        periodMs: pK,
        updateCount: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), XK = Math.min(Math.max(null !== iK && void 0 !== iK ? iK : 0, 0), pK), VK = wK && XK > 0, rK = AK("buildAFactory2Game:machineBarFuel");
      return (0, vA.jsx)("div", {
        className: sa()("Baf2FuelBurn", {
          Draining: VK
        }),
        role: "img",
        title: rK,
        "aria-label": rK,
        children: (0, vA.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: VK ? {
            animationDuration: pK / 1e3 + "s",
            animationDelay: (XK - pK) / 1e3 + "s"
          } : {
            transform: `scaleY(${XK/pK})`
          }
        }, aK)
      })
    }

    function VV(KK, wK, iK) {
      let [pK, aK] = iK;
      const AK = 1 !== pK ? Ra(wK) : null;
      return {
        amount: pK,
        have: aK,
        item: KK(AK || (0, Ta.c)(wK))
      }
    }

    function rV(KK) {
      return mw(KK) ? "buildAFactory2Game:machineBarMining" : Tw(KK) ? "buildAFactory2Game:machineBarCutting" : void 0 !== KK.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function QV(KK) {
      var wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK, sK, jK, tK, RK, cK, PK, uK;
      let {
        kind: YK,
        eA: qK,
        store: gK,
        power: IK,
        renderSlot: LK
      } = KK;
      const {
        t: HK
      } = (0, ca.C)(), hK = pV(gK, qK), NK = Lw[YK], bK = null !== (wK = null === hK || void 0 === hK ? void 0 : hK.coupled) && void 0 !== wK && wK, CK = null !== (iK = null === hK || void 0 === hK ? void 0 : hK.couplerLevel) && void 0 !== iK ? iK : 1, DK = aV(YK, bK, CK, null !== (pK = null === hK || void 0 === hK || null === (aK = hK.dug) || void 0 === aK ? void 0 : aK.item) && void 0 !== pK ? pK : null), JK = null !== (AK = null === hK || void 0 === hK ? void 0 : hK.status) && void 0 !== AK ? AK : null, MK = null !== (XK = null === hK || void 0 === hK ? void 0 : hK.power) && void 0 !== XK ? XK : null, OK = null !== (VK = null === hK || void 0 === hK ? void 0 : hK.opLeftMs) && void 0 !== VK ? VK : null, dK = null !== (rK = null === hK || void 0 === hK ? void 0 : hK.dug) && void 0 !== rK ? rK : null, fK = null !== dK && mw(NK) ? nw[null !== (QK = Bw(dK.item)) && void 0 !== QK ? QK : ""] : void 0, eK = void 0 === fK ? null : 6e4 / fK, oK = null !== (WK = null === hK || void 0 === hK ? void 0 : hK.powerCap) && void 0 !== WK ? WK : 4e3, FK = null !== (UK = null === hK || void 0 === hK ? void 0 : hK.tier) && void 0 !== UK ? UK : null, ZK = void 0 !== DK.powerMade, xK = null !== NK.fuelSlot ? LK(NK.fuelSlot) : null, yK = Jw(NK), zK = !bK && !0 === (null === hK || void 0 === hK ? void 0 : hK.fuelFed), SK = !bK && !0 === (null === hK || void 0 === hK ? void 0 : hK.fuelFeeds), mK = null !== NK.fuelSlot && !bK, TK = null !== (vK = null === hK || void 0 === hK ? void 0 : hK.fuelLeftMs) && void 0 !== vK ? vK : null, GK = function(KK, wK, iK) {
        var pK;
        const aK = null === wK ? void 0 : kw[wK];
        return Math.max(null !== (pK = null !== aK && void 0 !== aK ? aK : iK) && void 0 !== pK ? pK : 0, KK.opMs)
      }(DK, null !== (sK = null === hK || void 0 === hK ? void 0 : hK.burning) && void 0 !== sK ? sK : null, TK), EK = null !== (jK = null === hK || void 0 === hK ? void 0 : hK.fuelKeep) && void 0 !== jK ? jK : null, kK = null === JK ? null : BX(YK, JK, hK, zK), lK = null === JK ? null : KV(JK, hK);
      return (0, vA.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: HK((0, Ta.c)(YK))
          }), dK && (0, vA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [HK("Tree Cutter" === YK ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, vA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vA.jsx)(ua.e, {
                itemName: dK.item,
                amount: 0
              })
            }), (0, vA.jsx)(Ya.b, {
              text: dK.name
            })]
          }), null !== eK && (0, vA.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: HK("buildAFactory2Game:machineDigsFixed", {
              perMin: String(eK)
            })
          }), (null === hK || void 0 === hK ? void 0 : hK.field) && (0, vA.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, vA.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vA.jsx)(ua.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), HK("buildAFactory2Game:machineField", {
              planted: String(hK.field[0]),
              ripe: String(hK.field[1])
            })]
          }), (0, vA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vA.jsxs)("div", {
              className: sa()("Baf2MachineColumn", {
                Baf2Burns: mK
              }),
              children: [null !== DK.inputSlot && (0, vA.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, vA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: HK(wV(DK))
                }), LK(DK.inputSlot)]
              }), null !== NK.fuelSlot && !bK && (0, vA.jsxs)("div", {
                className: sa()("Baf2MachineSlot", {
                  Baf2FuelFed: zK
                }),
                children: [(0, vA.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [zK && (0, vA.jsx)(Pa.b, {
                    name: "fire"
                  }), HK("buildAFactory2Game:machineFuel")]
                }), (0, vA.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, vA.jsx)(XV, {
                    running: "running" === JK,
                    leftMs: TK,
                    periodMs: GK,
                    updateCount: gK.updateCount
                  }), xK]
                })]
              }), null !== NK.fuelSlot && bK && (0, vA.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, vA.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: HK("buildAFactory2Game:machineFuel")
                }), (0, vA.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: HK("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": HK("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, vA.jsx)(Pa.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, vA.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, vA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: HK(rV(DK))
              }), (0, vA.jsx)(AV, {
                running: "running" === JK,
                opMs: DK.opMs,
                opLeftMs: OK,
                updateCount: gK.updateCount
              })]
            }), DK.outputSlots.length > 0 && (0, vA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: HK("buildAFactory2Game:machineOutput")
              }), (0, vA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: DK.outputSlots.map((KK => (0, vA.jsx)("div", {
                  children: LK(KK)
                }, KK)))
              })]
            }), null !== MK && ZK && (0, vA.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, vA.jsx)("div", {
                style: {
                  height: 100 * MK / oK + "%"
                }
              })
            })]
          }), mK && null !== EK && (0, vA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vA.jsx)(Pa.b, {
              name: "arrows-rotate"
            }), HK(Tw(DK) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(EK)
            })]
          }), (zK || SK) && (0, vA.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vA.jsx)(Pa.b, {
              name: "fire"
            }), HK(zK ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), NK.couplable && (0, vA.jsx)(DX, {
            kind: YK,
            tier: FK,
            coupled: bK,
            level: CK,
            slot: yK === NK.fuelSlot ? xK : null !== yK ? LK(yK) : null
          }), null !== MK && !ZK && !0 === (null === hK || void 0 === hK ? void 0 : hK.reactorPowered) && (0, vA.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: HK("buildAFactory2Game:machineReactorPowered")
          }), null !== MK && !ZK && !0 !== (null === hK || void 0 === hK ? void 0 : hK.reactorPowered) && (0, vA.jsx)(RX, {
            stored: MK,
            cap: oK,
            rates: null !== (tK = null === hK || void 0 === hK ? void 0 : hK.powerRates) && void 0 !== tK ? tK : null
          }), (null === hK || void 0 === hK ? void 0 : hK.water) && (0, vA.jsx)(yX, {
            water: hK.water,
            at: qK,
            side: hK.cryo ? "waterIn" : null
          }), (null === hK || void 0 === hK ? void 0 : hK.cryo) && (0, vA.jsx)(yX, {
            water: hK.cryo,
            at: qK,
            side: "cryoOut"
          }), null !== hK && void 0 !== hK && hK.inertCoupler ? (0, vA.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: HK("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Ta.g)(HK, hK.inertCoupler)
            })
          }) : null !== kK && (0, vA.jsx)("div", {
            className: sa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== JK
            }),
            children: HK(kK, lK ? VV(HK, lK.input, lK.short) : void 0)
          })]
        }), (0, vA.jsxs)("div", {
          className: sa()("Baf2MachineSide", {
            Baf2SynthSide: ew(NK)
          }),
          children: [ew(NK) && (0, vA.jsx)(bX, {
            eA: qK,
            taught: null !== (RK = null === hK || void 0 === hK ? void 0 : hK.taught) && void 0 !== RK ? RK : null
          }, qK.join(",")), ZK && (0, vA.jsx)(PX, {
            kind: YK,
            def: DK,
            eA: qK,
            power: IK,
            stored: null !== MK && void 0 !== MK ? MK : 0,
            cap: oK
          }), nK(NK) && (0, vA.jsx)(HX, {
            eA: qK,
            input: null !== (cK = null === hK || void 0 === hK ? void 0 : hK.input) && void 0 !== cK ? cK : null,
            drops: null !== (PK = null === hK || void 0 === hK ? void 0 : hK.farm) && void 0 !== PK ? PK : null,
            seconds: String(DK.opMs / 1e3)
          }), !ZK && !nK(NK) && !ew(NK) && (0, vA.jsx)(zA, {
            kind: YK,
            def: DK,
            input: null !== (uK = null === hK || void 0 === hK ? void 0 : hK.input) && void 0 !== uK ? uK : null,
            tier: null !== FK && void 0 !== FK ? FK : 1,
            noSeeds: !0 === (null === hK || void 0 === hK ? void 0 : hK.noSeeds)
          })]
        })]
      })
    }

    function WV(KK, wK, iK, pK) {
      var aK;
      const AK = Lw[KK],
        XK = [AK.inputSlot, AK.fuelSlot, ...null !== (aK = AK.inputSlots) && void 0 !== aK ? aK : []].filter((KK => null !== KK));
      return {
        render: aK => {
          let {
            eA: AK,
            renderSlot: XK
          } = aK;
          return (0, vA.jsx)(lX, {
            requests: pK,
            children: (0, vA.jsx)(QV, {
              kind: KK,
              eA: AK,
              store: wK,
              power: iK,
              renderSlot: XK
            })
          })
        },
        quickMoveRange: XK.length > 0 ? [Math.min(...XK), Math.max(...XK) + 1] : [0, 0],
        className: iV(KK)
      }
    }
    const UV = "Assembler";

    function vV(KK) {
      var wK, iK, pK, aK, AK, XK, VK, rK, QK;
      let {
        eA: WK,
        store: UK,
        renderSlot: vK
      } = KK;
      const {
        t: sK
      } = (0, ca.C)(), jK = pV(UK, WK), tK = null !== (wK = null === jK || void 0 === jK ? void 0 : jK.tier) && void 0 !== wK ? wK : 1, RK = null !== (iK = null === jK || void 0 === jK ? void 0 : jK.taught) && void 0 !== iK ? iK : null, cK = xw(UV, {
        coupled: !1,
        taught: RK
      }), PK = null !== (pK = cK.bench) && void 0 !== pK ? pK : null, uK = null !== (aK = null === jK || void 0 === jK ? void 0 : jK.status) && void 0 !== aK ? aK : null, YK = null !== (AK = null === jK || void 0 === jK ? void 0 : jK.power) && void 0 !== AK ? AK : null, qK = null !== (XK = null === jK || void 0 === jK ? void 0 : jK.powerCap) && void 0 !== XK ? XK : 4e3;
      return (0, vA.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vA.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: sK((0, Ta.c)(UV))
          }), PK && (0, vA.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [sK("buildAFactory2Game:benchMakes"), (0, vA.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, vA.jsx)(ua.e, {
                itemName: PK.output,
                amount: 0
              })
            }), (null === jK || void 0 === jK ? void 0 : jK.taughtName) && (0, vA.jsx)(Ya.b, {
              text: jK.taughtName
            }), PK.outputAmount > 1 && (0, vA.jsxs)("span", {
              children: ["\xd7", PK.outputAmount]
            })]
          }), !PK && (0, vA.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: sK("buildAFactory2Game:benchTeachHint")
          }), (0, vA.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vA.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (VK = cK.inputSlots) && void 0 !== VK ? VK : []).map(((KK, wK) => {
                const iK = null === PK || void 0 === PK ? void 0 : PK.inputs[wK];
                return (0, vA.jsxs)("div", {
                  className: sa()("Baf2BenchInput", {
                    Spare: !iK
                  }),
                  children: [(0, vA.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [vK(KK), iK && (0, vA.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, vA.jsx)(ua.e, {
                        itemName: iK.item,
                        amount: 0
                      })
                    })]
                  }), (0, vA.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: iK ? `\xd7${iK.amount}` : "\xa0"
                  })]
                }, KK)
              }))
            }), (0, vA.jsx)(AV, {
              running: "running" === uK,
              opMs: cK.opMs,
              opLeftMs: null !== (rK = null === jK || void 0 === jK ? void 0 : jK.opLeftMs) && void 0 !== rK ? rK : null,
              updateCount: UK.updateCount
            }), (0, vA.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vA.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: sK("buildAFactory2Game:machineOutput")
              }), (0, vA.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: cK.outputSlots.map((KK => (0, vA.jsx)("div", {
                  children: vK(KK)
                }, KK)))
              })]
            })]
          }), null !== YK && (0, vA.jsx)(RX, {
            stored: YK,
            cap: qK,
            rates: null !== (QK = null === jK || void 0 === jK ? void 0 : jK.powerRates) && void 0 !== QK ? QK : null
          }), null !== uK && (0, vA.jsx)("div", {
            className: sa()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== uK
            }),
            children: sK(BX(UV, uK, jK, !1))
          }), PK && PK.inputs.length > 1 && (0, vA.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: sK("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, vA.jsx)(mA, {
            taught: RK,
            tier: tK
          }), PK && (0, vA.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: sK("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function sV(KK) {
      var wK;
      const iK = null !== (wK = Lw[UV].inputSlots) && void 0 !== wK ? wK : [];
      return {
        render: wK => {
          let {
            eA: iK,
            renderSlot: pK
          } = wK;
          return (0, vA.jsx)(vV, {
            eA: iK,
            store: KK,
            renderSlot: pK
          })
        },
        quickMoveRange: [Math.min(...iK), Math.max(...iK) + 1],
        className: iV(UV)
      }
    }
    var jV = iK(96),
      tV = iK(1397),
      RV = iK(4738);
    const cV = 600,
      PV = .5,
      uV = 4,
      YV = 1200,
      qV = 140,
      gV = 100,
      IV = 32,
      LV = 16,
      HV = 100.5,
      hV = 90,
      NV = 1.5,
      bV = 50;

    function CV(KK) {
      switch (gi(KK)) {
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
    const DV = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function JV(KK) {
      const wK = Math.ceil(60 * KK / gV);
      return {
        fuel: Math.max(IV, wK),
        waste: Math.max(LV, wK)
      }
    }

    function MV(KK, wK, iK) {
      const [pK, aK, AK] = [KK - 2, wK - 2, iK - 2];
      return 2 * (pK * aK + aK * AK + AK * pK) * qV
    }

    function OV(KK, wK, iK) {
      return Math.max(0, KK - 2) * Math.max(0, wK - 2) * Math.max(0, iK - 2)
    }

    function dV(KK, wK) {
      const [iK, pK, aK] = KK, AK = iK * pK * aK, XK = new Float32Array(AK);
      let VK = 0,
        rK = 0,
        QK = 0,
        WK = 0,
        UK = 0;
      const vK = (KK, AK, XK) => KK < 0 || KK >= iK || AK < 0 || AK >= pK || XK < 0 || XK >= aK ? 0 : wK[(AK * aK + XK) * iK + KK];
      for (let RK = 0; RK < pK; RK++)
        for (let KK = 0; KK < aK; KK++)
          for (let pK = 0; pK < iK; pK++) {
            const AK = (RK * aK + KK) * iK + pK,
              sK = wK[AK];
            if (1 === sK) {
              VK++;
              let wK = 0;
              for (const [iK, aK, AK] of DV) {
                const XK = vK(pK + iK, RK + aK, KK + AK);
                1 !== XK && 2 !== XK || wK++
              }
              XK[AK] = cV * (1 + PV * Math.min(wK, uV)), WK += XK[AK]
            } else if (2 === sK) rK++;
            else if (3 === sK) {
              QK++;
              DV.some((wK => {
                let [iK, aK, AK] = wK;
                return 1 === vK(pK + iK, RK + aK, KK + AK)
              })) && (UK += YV)
            }
          }
      const sK = MV(iK + 2, pK + 2, aK + 2),
        jK = Math.min(WK, UK, sK),
        tK = VK > 0 ? WK * gV / VK : 0;
      return {
        rods: VK,
        graphite: rK,
        channels: QK,
        fuelHeat: WK,
        cooling: UK,
        size: sK,
        max: jK,
        vol: AK,
        powerPerUnit: tK,
        pelletsPerMin: tK > 0 ? jK / tK * 60 : 0,
        waterPerS: jK * Aw.s,
        rodHeat: XK
      }
    }
    const fV = 0,
      eV = 1,
      oV = 6,
      FV = 7,
      ZV = 8;

    function xV(KK, wK) {
      const [iK, pK, aK] = KK, AK = new Uint8Array(iK * pK * aK), XK = (KK, AK, XK) => KK < 0 || KK >= iK || AK < 0 || AK >= pK || XK < 0 || XK >= aK ? 0 : wK[(AK * aK + XK) * iK + KK];
      for (let VK = 0; VK < pK; VK++)
        for (let KK = 0; KK < aK; KK++)
          for (let pK = 0; pK < iK; pK++) {
            const rK = (VK * aK + KK) * iK + pK,
              QK = wK[rK];
            if (1 === QK) {
              let wK = 0;
              for (const [iK, aK, AK] of DV) {
                const rK = XK(pK + iK, VK + aK, KK + AK);
                wK += 1 === rK || 2 === rK ? 1 : 0
              }
              AK[rK] = eV + Math.min(wK, uV)
            } else if (3 === QK) {
              const wK = DV.some((wK => {
                let [iK, aK, AK] = wK;
                return 1 === XK(pK + iK, VK + aK, KK + AK)
              }));
              AK[rK] = wK ? oV : FV
            } else 2 === QK && (AK[rK] = ZV)
          }
      return AK
    }

    function yV(KK) {
      return KK.fuelHeat <= KK.cooling && KK.fuelHeat <= KK.size ? "fuel" : KK.cooling <= KK.size ? "cooling" : "size"
    }
    const zV = hV;

    function SV(KK, wK, iK) {
      return Math.round(KK * wK * iK * 25e3 * (1 + .25 * (Math.min(KK, wK, iK) - 2)))
    }

    function mV(KK) {
      return Math.max(0, Math.min(Aw.i, KK))
    }

    function TV(KK, wK, iK) {
      const pK = wK * mV(iK);
      return KK <= 0 ? 0 : pK > 0 ? Math.min(200, 100 * KK / pK) : 200
    }

    function GV(KK, wK) {
      const iK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? NV : 1;
      return Math.min(KK.fuelHeat * iK, KK.cooling * mV(wK), KK.size * iK)
    }

    function EV(KK) {
      return 2 + KK / 10
    }
    const kV = "buildAFactory2Game:";

    function lV(KK) {
      var wK;
      return null !== (wK = KK.baf2RxMood) && void 0 !== wK ? wK : function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const iK = [
          ["calm", 50],
          ["warm", zV],
          ["hot", HV]
        ];
        for (const [pK, aK] of iK)
          if (KK < aK + (pK === wK ? 3 : 0)) return pK;
        return "alarm"
      }(KK.baf2RxHeat)
    }
    const nV = 120;

    function BV(KK) {
      const wK = KK.baf2RxState;
      if ("running" === wK && KK.baf2RxHeat > HV) return {
        label: `${kV}rxState_tooHot`,
        tone: "bad",
        fix: `${kV}rxFix_tooHot`
      };
      switch (wK) {
        case "running":
          return {
            label: `${kV}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${kV}rxState_idle`, tone: "off", fix: `${kV}rxFix_idle`
          };
        case "scram":
          return {
            label: `${kV}rxState_scram`, tone: "off", fix: KK.baf2RxHeat < bV ? `${kV}rxFix_scramCool` : `${kV}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${kV}rxState_${wK}`, tone: "off", fix: `${kV}rxFix_${wK}`
          };
        case "melted":
          return {
            label: `${kV}rxState_melted`, tone: "bad", fix: `${kV}rxFix_melted`
          };
        default:
          return {
            label: `${kV}rxState_${wK}`, tone: "warn", fix: `${kV}rxFix_${wK}`
          }
      }
    }

    function Kr(KK) {
      const [wK, iK, pK] = KK.baf2RxStats;
      return {
        fuelHeat: wK,
        cooling: iK * (KK.baf2RxCryo ? Math.max(1, mV(KK.baf2RxWater / 100)) : 1),
        size: pK
      }
    }

    function wr(KK) {
      var wK;
      const iK = "idle" === KK.baf2RxState || "running" === KK.baf2RxState && KK.baf2RxHeat <= HV || "scram" === KK.baf2RxState && KK.baf2RxHeat < bV;
      if (0 === (KK.baf2RxFlags & xK) || !KK.baf2RxFormed || !iK) return null;
      const {
        fuelHeat: pK,
        cooling: aK,
        size: AK
      } = Kr(KK), XK = Math.min(pK, aK, AK), VK = yV({
        fuelHeat: pK,
        cooling: aK,
        size: AK
      }), rK = "cooling" === VK && !0 === KK.baf2RxCryoOpen && !KK.baf2RxCryo, QK = null !== (wK = KK.baf2RxCells) && void 0 !== wK ? wK : "", WK = ("fuel" === VK || "cooling" === VK && !0 === KK.baf2RxCryo) && QK.length > 0 && !QK.includes(String(0)), UK = rK ? "Cryo" : "scram" === KK.baf2RxState ? "Off" : "";
      return XK < 12e3 ? {
        key: `${kV}rxGrow_${WK?"full":VK}${UK}`,
        amount: XK
      } : null
    }

    function ir(KK, wK) {
      return KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
    }

    function pr(KK) {
      return [...KK].sort(((KK, wK) => Number(wK[2] < wK[1]) - Number(KK[2] < KK[1])))
    }

    function ar(KK, wK) {
      return wK.some((wK => {
        let [iK, pK] = wK;
        return !(pK <= 0) && ["edge", "cap", "wall", "inside"].some((wK => iK === ni(KK, wK)))
      }))
    }

    function Ar(KK, wK, iK) {
      const pK = KK.baf2RxFuel - KK.baf2RxPu > 0 ? iK : 0;
      return {
        full: KK.baf2RxWaste > wK - 3,
        fullInS: pK > 0 ? Math.max(0, wK - KK.baf2RxWaste) / pK : null
      }
    }
    const Xr = {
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

    function Vr(KK) {
      return rr[KK]
    }
    const rr = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Qr(KK) {
      let [wK, iK, pK] = KK;
      return Math.ceil(MV(wK, iK, pK) * Aw.s)
    }

    function Wr(KK, wK) {
      return "battery" === KK ? wK[0] * wK[1] * wK[2] : function(KK) {
        let [wK, iK, pK] = KK;
        return wK * iK * pK - Math.max(0, wK - 2) * Math.max(0, iK - 2) * Math.max(0, pK - 2)
      }(wK) - 1
    }

    function Ur(KK) {
      const wK = Math.max(0, KK);
      if (wK < 10) return String(Math.round(10 * wK) / 10);
      if (wK < 1e4) return Math.round(wK).toLocaleString("en-US");
      if (wK < 1e6) return `${wK<1e5?(Math.floor(wK/100)/10).toFixed(1):Math.floor(wK/1e3)}k`;
      const iK = wK / 1e6;
      return `${iK<10?(Math.floor(100*iK)/100).toFixed(2):iK<100?(Math.floor(10*iK)/10).toFixed(1):Math.floor(iK)}M`
    }

    function vr(KK) {
      return KK <= 0 ? "0" : KK >= 10 ? String(Math.round(KK)) : KK.toFixed(KK >= 1 ? 1 : 2)
    }

    function sr(KK) {
      const wK = Si(KK, 0),
        iK = Si(KK, Zi(KK) - 1);
      return {
        lo: [Math.min(wK[0], iK[0]), Math.min(wK[1], iK[1]), Math.min(wK[2], iK[2])],
        hi: [Math.max(wK[0], iK[0]) + 1, Math.max(wK[1], iK[1]) + 1, Math.max(wK[2], iK[2]) + 1]
      }
    }
    const jr = "buildAFactory2Game:",
      tr = [`${jr}colNorth`, `${jr}colEast`, `${jr}colSouth`, `${jr}colWest`];

    function Rr(KK) {
      return function(KK) {
        if (!Number.isFinite(KK)) return "";
        const wK = Math.max(1, Math.round(KK));
        if (wK < 60) return `${wK}s`;
        const iK = wK % 60;
        return 0 === iK ? wK / 60 + "m" : `${Math.floor(wK/60)}m ${iK}s`
      }(function(KK) {
        const wK = Bi.FOCUS_BY_LASERS[Math.max(0, Math.min(4, KK))];
        return wK > 0 ? Bi.NOVA_FOCUS / wK : 1 / 0
      }(KK))
    }

    function cr(KK) {
      const wK = Math.abs(Math.round(KK));
      return wK < 1e3 ? Math.round(KK).toLocaleString("en-US") : wK < 1e6 ? `${wK<1e5?(KK/1e3).toFixed(1).replace(/\.0$/,""):Math.round(KK/1e3)}k` : `${(KK/1e6).toFixed(wK<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Pr(KK, wK, iK) {
      if (Ap(wK) >= 0) {
        const wK = function(KK, wK) {
          return KK.find((KK => {
            let {
              focus: iK
            } = KK;
            return iK[0] === wK[0] && iK[2] === wK[2] && (wK[1] === iK[1] || wK[1] === iK[1] - 1)
          }))
        }(KK, iK);
        if (!wK) return null;
        const aK = function(KK) {
          let wK = 0,
            iK = 0;
          for (let pK = 0; pK < 4; pK++) wK += KK.laser[pK] ? 1 : 0, iK += KK.live[pK] ? 1 : 0;
          return {
            lasers: wK,
            live: iK,
            focusPerS: Bi.FOCUS_BY_LASERS[iK],
            drawPerS: Bi.LASER_DRAW * iK
          }
        }({
          laser: wK.lasers,
          live: wK.live
        });
        if (0 === aK.lasers || "noLasers" === wK.state) return {
          key: `${jr}lookColNoLasers`
        };
        if (0 === aK.live) return {
          key: `${jr}lookColOff_blocked`
        };
        if (!(wK.on && aK.live > 0) && ("running" !== (pK = wK.state) && "slowed" !== pK)) return {
          key: `${jr}lookColOff_${wK.state}`
        };
        if (aK.live < aK.lasers) return {
          key: `${jr}lookColLasersSome`,
          params: {
            lasers: String(aK.lasers),
            live: String(aK.live)
          }
        };
        const AK = wK.open.filter(Boolean).length;
        return AK < 4 ? {
          key: `${jr}lookColLasersSpots`,
          params: {
            live: String(aK.live),
            spots: String(AK),
            time: Rr(aK.live)
          }
        } : {
          key: `${jr}lookColLasers`,
          params: {
            live: String(aK.live),
            time: Rr(aK.live)
          }
        }
      }
      var pK;
      if (!Xp(wK)) return null;
      const aK = function(KK, wK) {
        for (const iK of KK) {
          const KK = Wp(iK.focus, [wK[0], wK[1], wK[2]]);
          if (KK && KK.DV === Bi.LASER_D && iK.lasers[KK.dir]) return {
            entry: iK,
            dir: KK.dir
          }
        }
        return null
      }(KK, iK);
      if (!aK) return {
        key: `${jr}lookLaserNoCollider`
      };
      const {
        entry: AK,
        dir: XK
      } = aK;
      return AK.open[XK] ? AK.live[XK] ? {
        key: AK.on ? `${jr}lookLaserFiring` : `${jr}lookLaserReady`
      } : {
        key: `${jr}lookLaserBlocked`
      } : {
        key: `${jr}lookLaserClosed`
      }
    }

    function ur(KK, wK) {
      const iK = [];
      for (let pK = 1; pK < Bi.LASER_D; pK++) KK & 1 << wK * (Bi.LASER_D - 1) + pK - 1 && iK.push(pK);
      return iK
    }
    const Yr = {
      firing: `${jr}colSlotFiring`,
      ready: `${jr}colSlotReady`,
      blocked: `${jr}colSlotBlocked`,
      empty: `${jr}colSlotEmpty`,
      closed: `${jr}colSlotClosed`
    };

    function qr(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const AK = Qw(KK),
        XK = Qw(wK),
        VK = Qw(iK),
        rK = VK.filter(Boolean).length,
        QK = AK.filter(Boolean).length,
        WK = [0, 1, 2, 3].map((KK => XK[KK] ? AK[KK] ? VK[KK] ? pK ? "firing" : "ready" : "blocked" : (KK => ur(aK, KK).length > 0)(KK) ? "blocked" : "empty" : "closed")),
        UK = WK.indexOf("blocked"),
        vK = UK < 0 && QK > 0 ? WK.indexOf("empty") : -1;
      return WK.map(((KK, wK) => {
        const iK = wK === UK ? {
          key: `${jr}colSlotClear`
        } : wK === vK ? {
          key: `${jr}colSlotAdd`,
          params: {
            time: Rr(Math.min(4, rK + 1))
          }
        } : null;
        return {
          dir: wK,
          tone: KK,
          title: {
            key: "blocked" !== KK || AK[wK] ? Yr[KK] : `${jr}colSlotGap`,
            keys: {
              dir: tr[wK]
            }
          },
          hint: iK
        }
      }))
    }

    function gr(KK) {
      var wK;
      return "noPower" === KK.baf2ColState && KK.baf2ColRxState ? BV({
        baf2RxState: KK.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (wK = KK.baf2ColRxHeat) && void 0 !== wK ? wK : 0
      }) : null
    }

    function Ir(KK) {
      const wK = Qw(KK.baf2ColSpots).filter(Boolean).length,
        iK = Qw(KK.baf2ColLive);
      let pK = 0,
        aK = 0;
      return Qw(KK.baf2ColLasers).forEach(((KK, wK) => {
        KK && (pK++, aK += iK[wK] ? 0 : 1)
      })), aK > 0 ? {
        key: `${jr}colSubSome`,
        params: {
          blocked: String(aK),
          lasers: String(pK)
        }
      } : wK < 4 ? {
        key: `${jr}colSubSpots`,
        params: {
          lasers: String(pK),
          spots: String(wK)
        }
      } : {
        key: `${jr}colSub`,
        params: {
          lasers: String(pK)
        }
      }
    }

    function Lr(KK) {
      const wK = gr(KK);
      if ("idle" === KK.baf2ColRxState && wK) return {
        key: `${jr}colState_noPowerIdle`
      };
      if (wK) return {
        key: `${jr}colState_noPowerReactor`,
        keys: {
          state: wK.label
        }
      };
      if ("noInput" !== KK.baf2ColState) return {
        key: `${jr}colState_${KK.baf2ColState}`
      };
      const iK = String(Math.max(0, Bi.NOVA_SA - KK.baf2ColSa)),
        pK = String(Math.max(0, Bi.NOVA_GD - KK.baf2ColGd));
      return "0" !== iK && "0" !== pK ? {
        key: `${jr}colState_noInput`,
        params: {
          sa: iK,
          gd: pK
        }
      } : "0" !== iK ? {
        key: `${jr}colState_noStarAlloy`,
        params: {
          sa: iK
        }
      } : "0" !== pK ? {
        key: `${jr}colState_noGlowDust`,
        params: {
          gd: pK
        }
      } : {
        key: `${jr}colState_running`
      }
    }

    function Hr(KK) {
      return KK.baf2ColP < 0 ? `${jr}colNext` : function(KK) {
        const wK = KK.baf2ColState;
        return KK.baf2ColP >= 0 && ("blocked" === wK || "noLasers" === wK || "noPower" === wK)
      }(KK) ? `${jr}colStalled` : null === hr(KK) ? `${jr}colMaking` : `${jr}colNovaIn`
    }

    function hr(KK) {
      if (KK.baf2ColP < 0 || KK.baf2ColWant <= 0) return null;
      const wK = KK.baf2ColFocusPerS * Math.min(1, KK.baf2ColDraw / KK.baf2ColWant);
      return wK > 0 ? Math.max(0, Bi.NOVA_FOCUS - KK.baf2ColP) / wK : null
    }

    function Nr(KK, wK) {
      const iK = [];
      for (let pK = 1; pK <= 3; pK++) {
        const aK = [KK[0], KK[1] - pK, KK[2]];
        if (!wK(aK)) return iK;
        iK.push(aK)
      }
      return []
    }

    function br(KK, wK) {
      const iK = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let pK = 0; pK < 4; pK++) {
        const aK = pK,
          AK = Qp(KK.focus, aK, Bi.LASER_D);
        if (KK.lasers[pK] || !KK.open[pK] || !wK(AK)) continue;
        const XK = [];
        for (let iK = 1; iK < Bi.LASER_D; iK++) {
          const pK = Qp(KK.focus, aK, iK);
          wK(pK) || XK.push(pK)
        }
        iK.supports.push(...Nr(AK, wK)), 0 === XK.length ? iK.free.push(AK) : (iK.blocked.push(AK), iK.gaps.push(...XK))
      }
      return iK
    }
    const Cr = Bi.LASER_D - .25,
      Dr = 4,
      Jr = 2,
      Mr = 16;
    const Or = {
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
        blendMode: RV.d.Standard,
        soft: !0
      },
      dr = {
        green: Or,
        pink: {
          ...Or,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function fr(KK, wK) {
      const iK = {
        ...wK.params
      };
      for (const [aK, AK] of Object.entries(null !== (pK = wK.keys) && void 0 !== pK ? pK : {})) {
        var pK;
        iK[aK] = KK(AK)
      }
      return iK
    }
    const er = "buildAFactory2Game:",
      or = 2 * Bi.LASER_D + 1,
      Fr = Bi.LASER_D;

    function Zr(KK) {
      return KK(`${er}colFocusTip`, {
        need: cr(Bi.NOVA_FOCUS)
      })
    }

    function xr(KK, wK) {
      return KK(wK.key, fr(KK, wK))
    }

    function yr(KK) {
      const wK = KK.getStatus();
      return {
        status: wK,
        entry: wK ? KK.entryAtRoot(wK.baf2ColAt) : void 0
      }
    }

    function zr(KK, wK) {
      return {
        left: 100 * (Fr + KK) / or + "%",
        top: 100 * (Fr + wK) / or + "%"
      }
    }

    function Sr(KK) {
      let {
        status: wK,
        entry: iK
      } = KK;
      const pK = Qw(wK.baf2ColLasers),
        aK = Qw(wK.baf2ColSpots),
        AK = Qw(wK.baf2ColLive),
        XK = !0 === (null === iK || void 0 === iK ? void 0 : iK.on),
        VK = Bi.LASER_D,
        rK = [];
      for (let sK = 0; sK < 4; sK++) {
        const [KK, , wK] = rp[sK];
        if (AK[sK]) {
          const iK = 100 * (VK - 1) / or,
            pK = KK + wK > 0 ? 100 * (Fr + 1) / or : 100 * (Fr - (VK - 1)) / or,
            aK = 100 * (Fr + .35) / or,
            AK = 30 / or,
            QK = 0 !== KK ? {
              left: `${pK}%`,
              width: `${iK}%`,
              top: `${aK}%`,
              height: `${AK}%`
            } : {
              top: `${pK}%`,
              height: `${iK}%`,
              left: `${aK}%`,
              width: `${AK}%`
            };
          rK.push((0, vA.jsx)("i", {
            className: sa()("Baf2ColDiagramBeam", {
              Off: !XK
            }),
            style: QK
          }, `beam${sK}`))
        }
        const iK = pK[sK] ? "Baf2ColDiagramLaser" : aK[sK] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        rK.push((0, vA.jsx)("i", {
          className: iK,
          style: zr(KK * VK, wK * VK)
        }, `spot${sK}`))
      }
      for (let sK = 0; sK < 4; sK++) {
        if (pK[sK] || !aK[sK]) continue;
        const [KK, , iK] = rp[sK];
        for (const pK of ur(null !== (QK = wK.baf2ColGaps) && void 0 !== QK ? QK : 0, sK)) {
          var QK;
          rK.push((0, vA.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: zr(KK * pK, iK * pK)
          }, `gap${sK},${pK}`))
        }
      }
      for (const [sK, , jK] of null !== (WK = null === iK || void 0 === iK ? void 0 : iK.blockers) && void 0 !== WK ? WK : []) {
        var WK, UK, vK;
        const KK = sK - (null !== (UK = null === iK || void 0 === iK ? void 0 : iK.focus[0]) && void 0 !== UK ? UK : 0),
          wK = jK - (null !== (vK = null === iK || void 0 === iK ? void 0 : iK.focus[2]) && void 0 !== vK ? vK : 0);
        rK.push((0, vA.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: zr(KK, wK)
        }, `block${KK},${wK}`))
      }
      return (0, vA.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [rK, (0, vA.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function mr(KK) {
      let {
        status: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), pK = Qw(wK.baf2ColLive).filter(Boolean).length;
      return (0, vA.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, vA.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Zr(iK),
          children: iK(`${er}colLadder`)
        }), (0, vA.jsx)("ul", {
          children: [1, 2, 3, 4].map((KK => (0, vA.jsx)("li", {
            className: sa()({
              On: KK === pK
            }),
            children: iK(`${er}colLadderChip`, {
              lasers: String(KK),
              time: Rr(KK)
            })
          }, KK)))
        })]
      })
    }

    function Tr(KK) {
      let {
        item: wK,
        held: iK,
        need: pK,
        cap: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), XK = Math.min(iK, pK);
      return (0, vA.jsxs)("li", {
        className: sa()("Baf2ColTile", {
          Short: iK < pK
        }),
        children: [(0, vA.jsx)(Gr, {
          item: wK
        }), (0, vA.jsx)("b", {
          className: "Baf2ColTileValue",
          children: AK(`${er}colOutOf`, {
            amount: String(XK),
            cap: String(pK)
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, vA.jsx)("i", {
            style: {
              width: 100 * XK / pK + "%"
            }
          })
        }), iK > pK && (0, vA.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: AK(`${er}colIntakeHeld`, {
            amount: String(iK),
            cap: String(aK)
          })
        })]
      })
    }

    function Gr(KK) {
      let {
        item: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)();
      return (0, vA.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, vA.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Ta.g)(iK, wK)
        })]
      })
    }

    function Er(KK) {
      switch (KK.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function kr(KK) {
      var wK, iK, aK;
      let {
        store: AK,
        close: XK
      } = KK;
      const {
        t: VK
      } = (0, ca.C)(), rK = qX(), {
        status: QK,
        entry: WK
      } = function(KK) {
        const [wK, iK] = (0, pK.useState)((() => yr(KK)));
        return (0, pK.useEffect)((() => (iK(yr(KK)), KK.subscribe((() => {
          iK(yr(KK))
        })))), [KK]), wK
      }(AK), [UK, vK] = (0, pK.useState)(null), sK = null === QK || void 0 === QK ? void 0 : QK.baf2ColHold;
      (0, pK.useEffect)((() => {
        vK(null)
      }), [sK]);
      const jK = (0, pK.useRef)({
          p: -1,
          n: 0
        }),
        tK = null !== (wK = null === QK || void 0 === QK ? void 0 : QK.baf2ColP) && void 0 !== wK ? wK : -1;
      tK < jK.current.p && jK.current.n++, jK.current.p = tK;
      const RK = (0, pK.useRef)(null),
        [cK] = (0, pK.useState)((() => {
          return (KK = AK.heldAtOpen()) === ip || KK === pp ? {
            key: `${jr}colBeltItIn`,
            item: KK
          } : null;
          var KK
        }));
      if (!QK) return null;
      const PK = QK.baf2ColMember,
        uK = QK.baf2ColP >= 0,
        YK = function(KK, wK) {
          if (KK.baf2ColP >= 0 && KK.baf2ColDraw > 0) {
            const wK = KK.baf2ColWant > 0 ? Math.min(1, KK.baf2ColDraw / KK.baf2ColWant) : 0;
            return {
              focus: KK.baf2ColFocusPerS * wK,
              draw: KK.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === KK.baf2ColState && wK && wK.draw > 0 ? {
            ...wK,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(QK, RK.current);
      RK.current = YK.draw > 0 ? YK : null;
      const qK = "slowed" === QK.baf2ColState || "noPower" === QK.baf2ColState,
        gK = hr(QK),
        IK = null !== UK && void 0 !== UK ? UK : QK.baf2ColHold,
        LK = function(KK) {
          var wK, iK;
          return "idle" === KK.baf2ColRxState ? null : null !== (wK = null === (iK = gr(KK)) || void 0 === iK ? void 0 : iK.fix) && void 0 !== wK ? wK : null
        }(QK),
        HK = null === LK && null === cK ? function(KK) {
          var wK;
          const iK = KK.baf2ColSentTo;
          if (!iK) return null;
          const pK = null !== (wK = KK.baf2ColSentHeld) && void 0 !== wK ? wK : null;
          return {
            key: null === pK ? `${jr}colNovaSentToMachine` : `${jr}colNovaSentTo`,
            target: iK,
            held: pK
          }
        }(QK) : null,
        hK = uK ? VK(`${er}colFocusOf`, {
          focus: cr(QK.baf2ColP),
          need: cr(Bi.NOVA_FOCUS)
        }) : null;
      return (0, vA.jsx)(rX.b, {
        close: XK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, vA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vA.jsx)(ua.e, {
                  itemName: Kp,
                  amount: 0
                })
              }), (0, vA.jsxs)("div", {
                children: [(0, vA.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Ta.g)(VK, Kp)
                }), (0, vA.jsx)("p", {
                  children: xr(VK, Ir(QK))
                })]
              })]
            }), (0, vA.jsx)(QX.j, {
              onClick: XK
            })]
          }), (0, vA.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, vA.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, vA.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, vA.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: VK(Hr(QK), {
                    time: null === gK ? "" : WA(VK, gK)
                  })
                }), (0, vA.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, vA.jsx)("i", {
                    style: {
                      width: (uK ? 100 * QK.baf2ColP / Bi.NOVA_FOCUS : 0) + "%"
                    }
                  }, jK.current.n)
                }), (0, vA.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, vA.jsxs)("span", {
                    title: Zr(VK),
                    children: [(0, vA.jsx)("b", {
                      children: cr(YK.focus)
                    }), " ", VK(`${er}colFocusPerS`)]
                  }), (0, vA.jsxs)("span", {
                    className: sa()("Baf2ColDraw", {
                      Short: qK
                    }),
                    children: [(0, vA.jsx)(Pa.b, {
                      name: "bolt"
                    }), qK ? VK(`${er}colDrawOf`, {
                      draw: cr(QK.baf2ColDraw),
                      want: cr(QK.baf2ColWant)
                    }) : VK(`${er}colPowerPerS`, {
                      rate: cr(YK.draw)
                    })]
                  }), null !== hK && (0, vA.jsx)("span", {
                    className: "Soft",
                    children: hK
                  })]
                })]
              }), (0, vA.jsx)("p", {
                className: sa()("Baf2ColState", Er(QK)),
                children: xr(VK, Lr(QK))
              }), null !== LK && (0, vA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: VK(LK)
              }), null === LK && null !== cK && (0, vA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: VK(cK.key, {
                  item: (0, Ta.g)(VK, cK.item)
                })
              }), HK && (0, vA.jsx)("p", {
                className: "Baf2ColStateFix",
                children: VK(HK.key, {
                  target: (0, Ta.g)(VK, HK.target),
                  amount: String(null !== (iK = HK.held) && void 0 !== iK ? iK : 0)
                })
              }), (0, vA.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, vA.jsx)(Tr, {
                  item: ip,
                  held: QK.baf2ColSa,
                  need: Bi.NOVA_SA,
                  cap: Bi.SA_CAP
                }), (0, vA.jsx)(Tr, {
                  item: pp,
                  held: QK.baf2ColGd,
                  need: Bi.NOVA_GD,
                  cap: Bi.GD_CAP
                }), (0, vA.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, vA.jsx)(Gr, {
                    item: "Nova Matter"
                  }), (0, vA.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: VK(`${er}colNovaHeld`, {
                      amount: String(QK.baf2ColOut),
                      cap: String(Bi.OUT_CAP)
                    })
                  }), PK && (0, vA.jsx)(QX.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === QK.baf2ColOut,
                    onClick: () => {
                      rK.send(Uw, {
                        baf2ColAt: QK.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: VK(`${er}colTake`)
                  })]
                })]
              }), PK && (0, vA.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": IK,
                className: sa()("Baf2ColHold", {
                  On: IK
                }),
                onClick: KK => {
                  KK.detail > 0 && KK.currentTarget.blur(), vK(!IK), rK.send(Uw, {
                    baf2ColAt: QK.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !IK
                  })
                },
                children: [(0, vA.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, vA.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, vA.jsx)("b", {
                    children: VK(`${er}colHold`)
                  }), (0, vA.jsx)("span", {
                    children: VK(`${er}colHoldNote`)
                  })]
                })]
              })]
            }), (0, vA.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, vA.jsx)(Sr, {
                status: QK,
                entry: WK
              }), (0, vA.jsx)("ul", {
                className: "Baf2ColSlots",
                children: qr(QK.baf2ColLasers, QK.baf2ColSpots, QK.baf2ColLive, YK.beamsOn, null !== (aK = QK.baf2ColGaps) && void 0 !== aK ? aK : 0).map((KK => (0, vA.jsxs)("li", {
                  className: KK.tone,
                  children: [(0, vA.jsx)("b", {
                    children: xr(VK, KK.title)
                  }), null !== KK.hint && (0, vA.jsx)("span", {
                    children: xr(VK, KK.hint)
                  })]
                }, KK.dir)))
              }), (0, vA.jsx)(mr, {
                status: QK
              })]
            })]
          })]
        })
      })
    }
    const lr = "buildAFactory2Game:",
      nr = 36e5,
      Br = 864e5;

    function KQ(KK, wK, iK) {
      return Math.max(0, Math.ceil((KK + wK - Math.max(iK, KK)) / 1e3))
    }

    function wQ(KK) {
      return KK.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function iQ(KK) {
      return "Homestead" === KK
    }

    function pQ(KK) {
      return function(KK) {
        let wK = 0;
        for (const iK of KK) {
          const KK = /^Island ([1-9]\d{0,5})$/.exec(iK);
          KK && (wK = Math.max(wK, Number(KK[1])))
        }
        return `Island ${wK+1}`
      }(KK.map((KK => KK.baf2IslandName)))
    }

    function aQ(KK, wK) {
      return function(KK) {
        return `${lr}islandsBlocked${KK[0].toUpperCase()}${KK.slice(1)}`
      }("degraded" === KK && 0 === wK ? "stuck" : KK)
    }

    function AQ(KK) {
      return KK.filter((KK => {
        var wK;
        return !KK.baf2IslandActive && void 0 === KK.baf2IslandUnreadable && void 0 === (null === (wK = KK.baf2IslandCoop) || void 0 === wK ? void 0 : wK.baf2CoopState)
      })).length
    }

    function XQ(KK) {
      return "coopMoving" === KK || "coopUnreachable" === KK
    }

    function VQ(KK, wK) {
      const iK = wK > 0;
      return {
        change: null === KK && !iK,
        switch: (null === KK || "degraded" === KK || XQ(KK)) && !iK,
        rename: "loading" !== KK && "degraded" !== KK && "stuck" !== KK
      }
    }

    function rQ(KK, wK) {
      return void 0 === KK || "corrupt" === KK && wK
    }
    const QQ = Ha.c + 15e3;

    function WQ(KK, wK, iK) {
      if (null !== KK && void 0 !== KK && KK.untilGone) {
        var pK;
        return !("dismiss" === KK.untilGone && void 0 === (null === (pK = wK.baf2IslandCoop) || void 0 === pK ? void 0 : pK.baf2CoopState)) && iK - KK.atMs < QQ
      }
      return void 0 !== KK && iK - KK.atMs < Ha.c && wK.baf2IslandName === KK.from
    }

    function UQ(KK) {
      return "core" === (null === KK || void 0 === KK ? void 0 : KK.kind) ? KK.core : "islands" === (null === KK || void 0 === KK ? void 0 : KK.kind) ? KK.backToCore : void 0
    }

    function vQ(KK) {
      return `\0${KK}\0`
    }

    function sQ(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const AK of Object.keys(iK)) pK[AK] = vQ(AK);
      let aK = Object.keys(pK).length > 0 ? KK(wK, pK) : KK(wK);
      for (const [AK, XK] of Object.entries(iK)) aK = aK.split(vQ(AK)).join(XK);
      return aK
    }

    function jQ(KK, wK) {
      return KK ? wK ? "enabled" : "disabled" : "hidden"
    }
    const tQ = {
      removed: `${lr}islandsCoopRemoved`,
      deleted: `${lr}islandsCoopDeleted`,
      notReady: `${lr}islandsCoopNotReady`,
      gone: `${lr}islandsCoopGone`
    };

    function RQ(KK) {
      var wK;
      return "member" !== (null === (wK = KK.baf2IslandCoop) || void 0 === wK ? void 0 : wK.baf2CoopRole) && "newer" !== KK.baf2IslandUnreadable
    }

    function cQ(KK, wK, iK, pK, aK, AK) {
      const XK = KK.baf2IslandActive,
        VK = KK.baf2IslandUnreadable,
        rK = KK.baf2IslandCoop,
        QK = function(KK, wK, iK) {
          return {
            switch: KK.switch && void 0 === wK,
            delete: KK.change && rQ(wK, iK)
          }
        }(wK, VK, pK),
        WK = XK && void 0 !== rK && void 0 === rK.baf2CoopState && "coopUnreachable" === AK,
        UK = {
          switch: jQ((!XK || WK) && void 0 === VK, WK || QK.switch),
          switchLabel: WK ? "tryAgain" : "switch",
          rename: jQ(!0, wK.rename),
          delete: jQ(!XK, QK.delete),
          deleteWaits: !XK && rQ(VK, pK),
          people: jQ(void 0 !== KK.baf2IslandInvitable || aK && XK && void 0 === VK && void 0 === rK, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        vK = !XK && QK.delete;
      if (void 0 === rK) return iK ? {
        ...UK,
        delete: jQ(!XK, !1),
        deleteWaits: !1,
        note: vK ? {
          key: `${lr}islandsCoopKeepOwn`
        } : null
      } : UK;
      const sK = rK.baf2CoopState,
        jK = rK.baf2CoopMembers.length > 1,
        tK = {
          ...UK,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== sK && "member" === rK.baf2CoopRole) return {
        ...tK,
        dismiss: jQ(!0, wK.rename),
        note: {
          key: tQ[sK],
          names: {
            owner: rK.baf2CoopOwner
          }
        }
      };
      if (void 0 !== sK) {
        let KK = {
          key: `${lr}islandsCoopOwnLost`
        };
        return vK && jK ? KK = {
          key: `${lr}islandsCoopDeleteMembers`
        } : vK && iK && (KK = {
          key: `${lr}islandsCoopKeepOwn`
        }), {
          ...tK,
          delete: jQ(!XK, QK.delete && !jK && !iK),
          deleteWaits: UK.deleteWaits && !jK && !iK,
          note: KK
        }
      }
      if ("member" === rK.baf2CoopRole) return {
        ...UK,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: jQ(!0, XK ? wK.switch : wK.rename)
      };
      const RK = rK.baf2CoopManageHere;
      let cK = null;
      var PK;
      RK || XK ? vK && jK ? cK = {
        key: `${lr}islandsCoopDeleteMembers`
      } : vK && iK && (cK = {
        key: `${lr}islandsCoopKeepOwn`
      }) : cK = {
        key: null !== (PK = rK.baf2CoopLeft) && void 0 !== PK && PK.length ? `${lr}islandsCoopManageThereClaim` : `${lr}islandsCoopManageThere`
      };
      return {
        ...UK,
        rename: jQ(!0, wK.rename && RK),
        delete: jQ(!XK, QK.delete && !jK && !iK),
        deleteWaits: UK.deleteWaits && !jK && !iK,
        people: "enabled",
        peopleLabel: "players",
        unshare: jQ(RK && XK && !jK, wK.change),
        remove: RK,
        note: cK
      }
    }

    function PQ(KK) {
      var wK;
      const iK = KK.baf2IslandCoop;
      if ("owner" !== (null === iK || void 0 === iK ? void 0 : iK.baf2CoopRole) || void 0 !== iK.baf2CoopState || null === (wK = iK.baf2CoopLeft) || void 0 === wK || !wK.length) return null;
      const pK = KK.baf2IslandActive && iK.baf2CoopManageHere;
      return {
        left: iK.baf2CoopLeft,
        claim: pK,
        goThere: !pK && iK.baf2CoopManageHere
      }
    }

    function uQ(KK) {
      return KK.baf2CoopMembers.length >= KK.baf2CoopMax
    }

    function YQ(KK, wK, iK) {
      return void 0 !== KK && wK < KK.answer && iK - KK.atMs < Ha.c
    }
    const qQ = "buildAFactory2Game:";

    function gQ(KK, wK) {
      return {
        onKeyDown: iK => {
          iK.stopPropagation(), iK.nativeEvent.isComposing || 229 === iK.nativeEvent.keyCode || ("Enter" === iK.key ? (iK.preventDefault(), KK()) : "Escape" === iK.key && (iK.preventDefault(), wK()))
        }
      }
    }

    function IQ(KK) {
      return {
        onKeyDown: wK => {
          "Escape" !== wK.key || wK.nativeEvent.isComposing || (wK.preventDefault(), wK.stopPropagation(), KK())
        }
      }
    }

    function LQ(KK) {
      KK.currentTarget.select()
    }

    function HQ(KK, wK) {
      (0, pK.useEffect)((() => {
        var iK;
        KK && (null === (iK = wK.current) || void 0 === iK || iK.scrollIntoView({
          block: "nearest"
        }))
      }), [KK, wK])
    }

    function hQ(KK) {
      const [wK, iK] = (0, pK.useState)(null);
      return (0, pK.useEffect)((() => {
        const wK = document.querySelector(".UiRequests"),
          pK = KK.current;
        if (!wK || !pK || "undefined" === typeof ResizeObserver) return;
        const aK = () => {
          const KK = wK.getBoundingClientRect(),
            aK = pK.getBoundingClientRect(),
            AK = pK.parentElement,
            XK = AK && parseFloat(getComputedStyle(AK).paddingTop) || 0,
            VK = function(KK, wK, iK, pK) {
              if (!KK || KK.height <= 0 || KK.right <= wK.left || KK.left >= wK.right) return null;
              const aK = Math.max(pK, KK.bottom + 8);
              return {
                marginTop: Math.round(aK - pK),
                maxHeight: Math.max(0, Math.floor(iK - aK - pK))
              }
            }(KK, aK, window.innerHeight, XK);
          iK((KK => (null === KK || void 0 === KK ? void 0 : KK.marginTop) === (null === VK || void 0 === VK ? void 0 : VK.marginTop) && (null === KK || void 0 === KK ? void 0 : KK.maxHeight) === (null === VK || void 0 === VK ? void 0 : VK.maxHeight) ? KK : VK))
        };
        aK();
        const AK = new ResizeObserver(aK);
        return AK.observe(wK), window.addEventListener("resize", aK), () => {
          AK.disconnect(), window.removeEventListener("resize", aK)
        }
      }), [KK]), wK
    }

    function NQ() {
      (0, pK.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function bQ(KK) {
      (0, pK.useEffect)((() => {
        var wK;
        null === (wK = KK.current) || void 0 === wK || wK.focus()
      }), [KK])
    }

    function CQ(KK) {
      const [wK, iK] = (0, pK.useState)(Date.now);
      return (0, pK.useEffect)((() => {
        const wK = window.setInterval((() => {
          iK(Date.now())
        }), KK);
        return () => {
          window.clearInterval(wK)
        }
      }), [KK]), wK
    }

    function DQ(KK) {
      let {
        tier: wK,
        t: iK
      } = KK;
      const {
        kind: pK,
        short: aK
      } = RK(wK), AK = sK(wK, jK), XK = iK(`${qQ}${AK.key}`, {
        ...AK.params,
        name: iK(`${qQ}${cK(wK).nameKey}`)
      });
      return (0, vA.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, vA.jsx)("span", {
          className: sa()("Baf2IslandTierPip", {
            Stage: "tier" !== pK
          }),
          "aria-hidden": "true",
          children: aK
        }), XK]
      })
    }

    function JQ(KK) {
      let {
        note: wK,
        className: iK,
        t: pK
      } = KK;
      return (0, vA.jsx)("p", {
        className: sa()("Baf2IslandNote", iK),
        children: sQ(pK, wK.key, wK.names, wK.params)
      })
    }
    const MQ = "buildAFactory2Game:";

    function OQ(KK) {
      let {
        message: wK,
        arrivedAtMs: iK,
        close: aK,
        leave: AK
      } = KK;
      const XK = qX(),
        {
          t: VK
        } = (0, ca.C)(),
        rK = CQ(1e3),
        QK = (0, pK.useRef)(null);
      NQ(), (0, pK.useEffect)((() => {
        var KK;
        null === (KK = QK.current) || void 0 === KK || KK.focus()
      }), []);
      const WK = KQ(iK, wK.baf2TransferInMs, rK),
        UK = iK + wK.baf2TransferInMs - 1e3,
        [vK, sK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        const KK = window.setTimeout((() => {
          sK(UK)
        }), Math.max(0, UK - Date.now()));
        return () => {
          window.clearTimeout(KK)
        }
      }), [UK]);
      const jK = vK === UK || rK >= UK,
        tK = wK.baf2TransferIsland,
        RK = wK.baf2TransferOwner;
      return (0, vA.jsx)(rX.b, {
        close: aK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vA.jsxs)("section", {
          ref: QK,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === RK ? sQ(VK, `${MQ}islandsTransferOwn`, {
                  island: tK
                }) : sQ(VK, `${MQ}islandsTransfer`, {
                  island: tK,
                  owner: RK
                })
              }), (0, vA.jsx)("p", {
                children: jK ? VK(`${MQ}islandsTransferNow`) : VK(`${MQ}islandsTransferIn`, {
                  time: WA(VK, WK)
                })
              })]
            }), (0, vA.jsx)(QX.j, {
              ariaLabel: VK(`${MQ}islandsClose`),
              onClick: aK
            })]
          }), !jK && (0, vA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, vA.jsx)("p", {
              className: "Baf2TransferNote",
              children: VK(`${MQ}islandsTransferNote`)
            }), (0, vA.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, vA.jsx)(QX.f, {
                onClick: () => {
                  XK.send(iw, {
                    baf2CoopAction: "stay"
                  }), AK()
                },
                children: VK(`${MQ}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var dQ = iK(1966),
      fQ = iK(1409),
      eQ = iK.n(fQ);
    const oQ = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const FQ = "buildAFactory2Game:",
      ZQ = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function xQ(KK, wK, iK) {
      return void 0 === wK ? iK : "string" === typeof wK ? wK : Array.isArray(wK) ? wK.map((wK => "string" === typeof wK ? wK : "translationKey" in wK ? KK(wK.translationKey) : "")).join("") : KK(wK.translationKey)
    }

    function yQ(KK) {
      const wK = {};
      for (const [iK, pK] of Object.entries(null !== KK && void 0 !== KK ? KK : {})) wK[iK] = pK < 0 ? QA(pK) : pK.toLocaleString("en-US");
      return wK
    }

    function zQ(KK, wK) {
      const iK = wK ? "touch" : "mouse";
      return {
        use: KK(`${FQ}lookUse_${iK}`),
        Use: KK(`${FQ}lookUseStart_${iK}`)
      }
    }
    const SQ = (0, pK.memo)((function(KK) {
      let {
        item: wK
      } = KK;
      return (0, vA.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, vA.jsx)(ua.e, {
          itemName: wK,
          amount: 0
        })
      })
    }));

    function mQ(KK) {
      let {
        label: wK,
        percent: iK,
        progress: pK
      } = KK;
      return (0, vA.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, vA.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${wK}: ${pK}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": iK,
          children: (0, vA.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${iK}%`
            }
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: pK
        })]
      })
    }

    function TQ(KK) {
      let {
        chips: wK
      } = KK;
      return (0, vA.jsx)("span", {
        className: "Baf2QuestChips",
        children: wK.map((KK => {
          let [wK, iK, pK] = KK;
          const aK = iK >= pK;
          return (0, vA.jsxs)("span", {
            className: sa()("Baf2QuestChip", {
              Met: aK
            }),
            children: [(0, vA.jsx)(SQ, {
              item: wK
            }), (0, vA.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: aK ? `\u2713${pK}` : `${iK}/${pK}`
            })]
          }, wK)
        }))
      })
    }

    function GQ(KK, wK) {
      const {
        key: iK,
        params: pK
      } = sK(wK, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return KK(`${FQ}${iK}`, {
        ...pK,
        name: KK(`${FQ}${cK(wK).nameKey}`)
      })
    }

    function EQ(KK) {
      let {
        core: wK,
        t: iK
      } = KK;
      const [pK, aK] = wK, AK = aK > 0 ? Math.floor(100 * pK / aK) : 100;
      return (0, vA.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": iK(`${FQ}questCoreLabel`, {
          have: String(pK),
          need: String(aK)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": AK,
        children: [(0, vA.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: iK(`${FQ}questCore`, {
            percent: String(AK)
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, vA.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${AK}%`
            }
          })
        })]
      })
    }

    function kQ(KK) {
      let {
        rows: wK,
        t: iK
      } = KK;
      const pK = wK.filter((KK => KK.done)).length;
      return (0, vA.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": iK(`${FQ}questStepsProgress`, {
          done: String(pK),
          total: String(wK.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": wK.length,
        "aria-valuenow": pK,
        children: wK.map((KK => (0, vA.jsx)("span", {
          className: sa()("Baf2QuestSegment", {
            Done: KK.done,
            Current: KK.current
          })
        }, KK.id)))
      })
    }
    const lQ = (0, pK.memo)(BQ, nQ);

    function nQ(KK, wK) {
      const iK = iK => KK.view.itemNames[iK] === wK.view.itemNames[iK];
      return KK.t === wK.t && KK.extra === wK.extra && (null === KK.row.item || iK(KK.row.item)) && KK.row.madeFor.every(iK) && KK.row.also.every(iK) && eQ()(KK.row, wK.row)
    }

    function BQ(KK) {
      let {
        row: wK,
        view: iK,
        t: pK,
        extra: aK
      } = KK;
      const {
        isTouchScreen: AK
      } = (0, ra.t)(["isTouchScreen"]), XK = wK.item ? function(KK, wK, iK) {
        return 1 !== iK && oQ.has(KK) ? Ra(wK) : null
      }(wK.key, wK.item, wK.total) : null, VK = XK ? pK(XK) : wK.item ? xQ(pK, iK.itemNames[wK.item], wK.item) : "", rK = wK.also.map((KK => xQ(pK, iK.itemNames[KK], KK))), QK = rK.join(", "), WK = function(KK, wK) {
        var iK;
        return wK.length < 2 ? null !== (iK = wK[0]) && void 0 !== iK ? iK : "" : KK(`${FQ}listAnd`, {
          rest: wK.slice(0, -1).join(KK(`${FQ}listComma`)),
          last: wK[wK.length - 1]
        })
      }(pK, [VK, ...rK]), UK = pK(`${FQ}${wK.key}`, {
        ...zQ(pK, AK),
        ...yQ(wK.params),
        item: VK,
        also: QK,
        itemList: WK,
        total: String(wK.total)
      }), [vK, ...sK] = UK.split("\n"), jK = wK.total > 1 && !wK.done && !wK.away;
      return (0, vA.jsxs)("li", {
        className: sa()("Baf2QuestStep", {
          Done: wK.done,
          Current: wK.current,
          JustFinished: wK.justFinished,
          Away: wK.away
        }),
        children: [!wK.done && null !== wK.item && (0, vA.jsx)(SQ, {
          item: wK.item
        }), (wK.done || null === wK.item) && (0, vA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: wK.done ? "\u2713" : "\u25cb"
        }), (0, vA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vA.jsx)("strong", {
            children: vK
          }), sK.length > 0 && (0, vA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: sK.join(" ")
          }), !wK.done && wK.madeFor.length > 0 && (0, vA.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: pK("buildAFactory2Game:questRowFor", {
              items: wK.madeFor.map((KK => xQ(pK, iK.itemNames[KK], KK))).join(" \u2192 ")
            })
          }), jK && (0, vA.jsx)(mQ, {
            label: vK,
            percent: Math.round(100 * wK.amount / wK.total),
            progress: `${wK.amount.toLocaleString("en-US")}/${wK.total.toLocaleString("en-US")}`
          }), !wK.done && !wK.away && wK.chips && wK.chips.length > 0 && (0, vA.jsx)(TQ, {
            chips: wK.chips
          }), aK]
        })]
      })
    }
    const KW = "buildAFactory2Game:",
      wW = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      iW = {
        on: `${KW}tutorialButtonOn`,
        hud: `${KW}tutorialButtonHud`,
        off: `${KW}tutorialButtonOff`
      },
      pW = {
        on: `${KW}tutorialPickedOn`,
        hud: `${KW}tutorialPickedHud`,
        off: `${KW}tutorialPickedOff`
      };
    class aW {
      constructor(KK, wK, iK) {
        this.requests = KK, this.quests = wK, this.toasts = iK
      }
      next() {
        const KK = function(KK) {
            return bK[(bK.indexOf(KK) + 1) % bK.length]
          }(this.quests.get().tutorial),
          wK = this.quests.setTutorial(KK);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: KK,
          baf2TutorialSeq: wK
        }), this.toasts.show({
          baf2ToastText: [(0, yK.Sc)({
            translationKey: pW[KK]
          }, yK.r.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function AW(KK, wK) {
      let [iK, pK] = wK;
      return KK(`${FQ}${iK}`, yQ(pK))
    }

    function XW(KK) {
      let [wK, iK] = KK;
      return wK + JSON.stringify(iK)
    }

    function VW(KK) {
      let {
        goal: wK,
        t: iK
      } = KK;
      return wK ? (0, vA.jsx)("span", {
        className: "Baf2BookGoal",
        children: iK(`${FQ}${wK}`)
      }) : null
    }

    function rW(KK) {
      let {
        view: wK,
        t: iK
      } = KK;
      if (!wK.name) return null;
      const pK = Oa(wK.rows);
      return (0, vA.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, vA.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: iK(`${FQ}currentQuest`)
        }), (0, vA.jsx)("strong", {
          className: "Baf2BookTitle",
          children: AW(iK, wK.name)
        }), (0, vA.jsx)(VW, {
          goal: wK.goal,
          t: iK
        }), pK.length > 1 && (0, vA.jsx)(kQ, {
          rows: pK,
          t: iK
        }), (0, vA.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: wK.rows.map((KK => (0, vA.jsx)(lQ, {
            row: KK,
            view: wK,
            t: iK
          }, KK.id)))
        }), wK.reward && (0, vA.jsxs)("span", {
          className: "Baf2BookReward",
          children: [iK(`${FQ}questReward`), (0, vA.jsx)(SQ, {
            item: wK.reward
          }), xQ(iK, wK.itemNames[wK.reward], wK.reward)]
        })]
      })
    }

    function QW(KK) {
      let {
        quest: wK,
        upcoming: iK,
        t: pK
      } = KK;
      return (0, vA.jsxs)("li", {
        className: sa()("Baf2BookQuest", {
          Done: wK[3],
          Upcoming: iK
        }),
        children: [(0, vA.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: wK[3] ? "\u2713" : "\u25cb"
        }), (0, vA.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, vA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: AW(pK, wK)
          }), (0, vA.jsx)(VW, {
            goal: wK[2],
            t: pK
          })]
        })]
      })
    }

    function WW(KK) {
      let {
        done: wK,
        total: iK,
        t: pK
      } = KK;
      const aK = iK > 0 ? Math.round(100 * wK / iK) : 0,
        AK = pK(`${FQ}questBookChapterProgress`, {
          done: String(wK),
          total: String(iK)
        });
      return (0, vA.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, vA.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": AK,
          "aria-valuemin": 0,
          "aria-valuemax": iK,
          "aria-valuenow": wK,
          children: (0, vA.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${aK}%`
            }
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2BookProgressText",
          children: AK
        })]
      })
    }

    function UW(KK) {
      let {
        view: wK,
        tier: iK,
        quests: pK,
        t: aK
      } = KK;
      const AK = iK === wK.tier,
        XK = (null !== pK && void 0 !== pK ? pK : []).filter((KK => !KK[4])),
        VK = (null !== pK && void 0 !== pK ? pK : []).filter((KK => KK[4])),
        rK = XK.filter((KK => KK[3])).length,
        QK = AK && wK.name ? XW(wK.name) : null,
        WK = XK.findIndex((KK => !KK[3] && XW(KK) === QK));
      return (0, vA.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, vA.jsx)("h3", {
            children: GQ(aK, iK)
          }), XK.length > 0 && (0, vA.jsx)(WW, {
            done: rK,
            total: XK.length,
            t: aK
          }), AK && wK.core && (0, vA.jsx)(EQ, {
            core: wK.core,
            t: aK
          })]
        }), (0, vA.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === pK && AK && (0, vA.jsx)(rW, {
            view: wK,
            t: aK
          }), XK.map(((KK, iK) => iK === WK ? (0, vA.jsx)(rW, {
            view: wK,
            t: aK
          }, XW(KK)) : (0, vA.jsx)(QW, {
            quest: KK,
            upcoming: !KK[3],
            t: aK
          }, XW(KK))))]
        }), AK && wK.side && (0, vA.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, vA.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: aK(`${FQ}questSide`)
          }), (0, vA.jsx)("strong", {
            className: "Baf2BookTitle",
            children: AW(aK, wK.side.name)
          }), (0, vA.jsx)(VW, {
            goal: wK.side.goal,
            t: aK
          }), (0, vA.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, vA.jsx)(lQ, {
              row: wK.side.row,
              view: wK,
              t: aK
            })
          })]
        }), VK.length > 0 && (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: aK(`${FQ}questBookSidesDone`)
          }), (0, vA.jsx)("ol", {
            className: "Baf2BookQuests",
            children: VK.map((KK => (0, vA.jsx)(QW, {
              quest: KK,
              upcoming: !1,
              t: aK
            }, XW(KK))))
          })]
        })]
      })
    }

    function vW(KK) {
      var wK, iK, AK;
      let {
        store: XK,
        tutorial: VK,
        close: rK
      } = KK;
      const {
        t: QK
      } = (0, ca.C)(), UK = (0, dQ.i)(ha, XK.get()), vK = null !== (wK = UK.tier) && void 0 !== wK ? wK : 1, [sK, jK] = (0, pK.useState)(null), cK = (null === sK || void 0 === sK ? void 0 : sK.at) === vK ? sK.tier : vK, PK = (0, pK.useRef)(null), uK = null !== UK.chapters;
      (0, pK.useEffect)((() => {
        var KK;
        PK.current && (PK.current.scrollTop = 0);
        const wK = null === (KK = PK.current) || void 0 === KK ? void 0 : KK.querySelector(".Baf2BookQuest.Current");
        if (PK.current && wK) {
          const KK = wK.getBoundingClientRect().bottom - PK.current.getBoundingClientRect().bottom;
          KK > 0 && (PK.current.scrollTop += Math.min(KK, wK.getBoundingClientRect().top - PK.current.getBoundingClientRect().top))
        }
      }), [cK, uK]);
      const YK = null === (iK = UK.chapters) || void 0 === iK ? void 0 : iK.find((KK => {
        let [wK] = KK;
        return wK === cK
      }));
      return (0, vA.jsx)(rX.b, {
        close: rK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: ZQ,
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: QK(`${FQ}questBookTitle`)
            }), (0, vA.jsx)(QX.k, {
              className: "Baf2BookTutorialButton",
              disabled: !UK.tutorialKnown,
              ariaLabel: QK(iW[UK.tutorial]),
              title: QK(iW[UK.tutorial]),
              onClick: () => {
                VK.next()
              },
              children: (0, vA.jsx)(Pa.b, {
                name: wW[UK.tutorial]
              })
            }), (0, vA.jsx)(QX.j, {
              onClick: rK
            })]
          }), (0, vA.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": QK(`${FQ}questBookChapters`),
            "data-pad-initial-area": !0,
            children: aK.slice(0, WK()).map(((KK, wK) => {
              const iK = wK + 1,
                {
                  kind: pK,
                  short: aK
                } = RK(iK),
                AK = tK(iK, vK),
                XK = AK ? QK(`${FQ}coreAtomicHidden`) : GQ(QK, iK);
              return (0, vA.jsx)("li", {
                children: (0, vA.jsx)("button", {
                  type: "button",
                  className: sa()({
                    Stage: "tier" !== pK,
                    Atomic: "atomic" === pK,
                    Current: iK === vK,
                    Selected: iK === cK
                  }),
                  disabled: iK > vK,
                  "aria-pressed": iK === cK,
                  "aria-label": XK,
                  title: AK ? void 0 : XK,
                  onClick: () => {
                    jK({
                      tier: iK,
                      at: vK
                    })
                  },
                  children: AK ? "?" : aK
                })
              }, KK.nameKey)
            }))
          }), (0, vA.jsxs)("div", {
            ref: PK,
            className: "Baf2BookBody",
            children: [Ja(UK) && cK === vK && (0, vA.jsx)("p", {
              className: "Baf2BookEmpty",
              children: QK(`${FQ}questBookAllDone`)
            }), (0, vA.jsx)(UW, {
              view: UK,
              tier: cK,
              quests: null !== (AK = null === YK || void 0 === YK ? void 0 : YK[1]) && void 0 !== AK ? AK : null,
              t: QK
            })]
          })]
        })
      })
    }
    const sW = "buildAFactory2Game:";

    function jW(KK) {
      let {
        tiers: wK,
        from: iK,
        tier: pK,
        shown: aK,
        Lj: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), VK = wK.map(((KK, wK) => {
        const VK = iK + wK,
          {
            kind: rK,
            short: QK
          } = RK(VK),
          WK = tK(VK, pK);
        return (0, vA.jsx)("li", {
          children: (0, vA.jsx)("button", {
            type: "button",
            className: sa()({
              Stage: "tier" !== rK,
              Silhouette: WK,
              Reached: VK <= pK,
              Current: VK === pK,
              Next: VK === pK + 1,
              Selected: VK === aK
            }),
            disabled: WK,
            "aria-pressed": VK === aK,
            "aria-label": WK ? XK(`${sW}coreAtomicHidden`) : void 0,
            title: WK ? void 0 : XK(`${sW}${KK.nameKey}`),
            onClick: () => {
              AK(VK)
            },
            children: WK ? "?" : QK
          })
        }, KK.nameKey)
      }));
      return (0, vA.jsx)(vA.Fragment, {
        children: VK
      })
    }

    function tW(KK) {
      let {
        id: wK,
        label: iK,
        tiers: pK,
        from: aK,
        ...AK
      } = KK;
      return (0, vA.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, vA.jsx)("span", {
          id: wK,
          className: "Baf2CoreLadderLabel",
          children: iK
        }), (0, vA.jsx)("ol", {
          "aria-labelledby": wK,
          children: (0, vA.jsx)(jW, {
            ...AK,
            tiers: pK,
            from: aK
          })
        })]
      })
    }

    function RW(KK) {
      const {
        t: wK
      } = (0, ca.C)(), iK = aK.findIndex((KK => void 0 !== KK.stage)), pK = aK.findIndex((KK => void 0 !== KK.reactorTier)), AK = iK < 0 ? aK : aK.slice(0, iK), XK = iK < 0 ? [] : aK.slice(iK, pK < 0 ? void 0 : pK), rK = pK < 0 || !VK() ? [] : aK.slice(pK);
      return (0, vA.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, vA.jsx)(tW, {
          ...KK,
          id: "baf2CoreTiersLabel",
          label: wK(`${sW}coreTiersLabel`),
          tiers: AK,
          from: 1
        }), XK.length > 0 && (0, vA.jsx)(tW, {
          ...KK,
          id: "baf2CoreStagesLabel",
          label: wK(`${sW}coreStagesLabel`),
          tiers: XK,
          from: iK + 1
        }), rK.length > 0 && (0, vA.jsx)(tW, {
          ...KK,
          id: "baf2CoreAtomicLabel",
          label: wK(`${sW}coreAtomicLabel`),
          tiers: rK,
          from: pK + 1
        })]
      })
    }
    const cW = "buildAFactory2Game:";

    function PW(KK) {
      let {
        item: wK,
        itemNames: iK,
        children: pK
      } = KK;
      return (0, vA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), (0, vA.jsx)(Ya.b, {
          text: iK[wK]
        }), pK]
      })
    }

    function uW(KK) {
      const wK = new Map;
      for (const {
          block: pK
        }
        of KK.newDeposits) {
        var iK;
        wK.set(pK, (null !== (iK = wK.get(pK)) && void 0 !== iK ? iK : 0) + 1)
      }
      return [...wK]
    }

    function YW(KK) {
      let {
        value: wK,
        label: iK,
        more: pK
      } = KK;
      return (0, vA.jsxs)("li", {
        children: [(0, vA.jsx)("strong", {
          children: wK
        }), (0, vA.jsx)("span", {
          children: iK
        }), pK > 0 && (0, vA.jsxs)("em", {
          children: ["+", pK]
        })]
      })
    }

    function qW(KK) {
      let {
        items: wK,
        itemNames: iK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), [AK, XK] = (0, pK.useState)(null), VK = null !== AK && wK.includes(AK) ? AK : null;
      return (0, vA.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, vA.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: aK(`${cW}coreRewardUnlocks`)
        }), (0, vA.jsx)("ul", {
          children: wK.map((KK => (0, vA.jsx)("li", {
            children: (0, vA.jsx)("button", {
              type: "button",
              className: sa()("Baf2PanelIcon", {
                Picked: KK === VK
              }),
              title: (0, Ta.g)(aK, KK),
              "aria-label": (0, Ta.g)(aK, KK),
              "aria-pressed": KK === VK,
              onClick: () => {
                XK(KK === VK ? null : KK)
              },
              children: (0, vA.jsx)(ua.e, {
                itemName: KK,
                amount: 0
              })
            })
          }, KK)))
        }), (0, vA.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== VK && (0, vA.jsxs)(vA.Fragment, {
            children: [(0, vA.jsx)(Ya.b, {
              text: iK[VK]
            }), " \xb7 ", (0, vA.jsx)(Ya.b, {
              text: iK[hK(VK)]
            })]
          }), null === VK && aK(`${cW}coreRecipeTap`)]
        })]
      })
    }

    function gW(KK) {
      var wK, iK;
      let {
        def: pK,
        tier: aK,
        itemNames: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), VK = aK > 1 ? cK(aK - 1) : void 0, rK = Math.round(2 * pK.islandRadius), QK = VK ? Math.round(2 * VK.islandRadius) : rK, WK = aK >= 3 ? jp(aK) : null;
      return (0, vA.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, vA.jsxs)("ul", {
          className: sa()("Baf2CoreStats", {
            Four: null !== WK
          }),
          children: [(0, vA.jsx)(YW, {
            value: `${rK}\xd7${rK}`,
            label: XK(`${cW}coreStatIsland`),
            more: rK - QK
          }), (0, vA.jsx)(YW, {
            value: String(pK.machineAllowance),
            label: XK(`${cW}coreStatMachines`),
            more: pK.machineAllowance - (null !== (wK = null === VK || void 0 === VK ? void 0 : VK.machineAllowance) && void 0 !== wK ? wK : pK.machineAllowance)
          }), (0, vA.jsx)(YW, {
            value: String(pK.beltAllowance),
            label: XK(`${cW}coreStatBelts`),
            more: pK.beltAllowance - (null !== (iK = null === VK || void 0 === VK ? void 0 : VK.beltAllowance) && void 0 !== iK ? iK : pK.beltAllowance)
          }), null !== WK && (0, vA.jsx)(YW, {
            value: String(WK),
            label: XK(`${cW}coreStatStorage`),
            more: WK - (VK ? jp(aK - 1) : WK)
          })]
        }), pK.reward && (0, vA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: XK(`${cW}coreRewardItem`)
          }), (0, vA.jsx)(PW, {
            item: pK.reward,
            itemNames: AK
          })]
        }), pK.newDeposits.length > 0 && (0, vA.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vA.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: XK(pK.newDeposits.length > 1 ? `${cW}coreRewardDeposits` : `${cW}coreRewardDeposit`)
          }), uW(pK).map((KK => {
            let [wK, iK] = KK;
            return (0, vA.jsx)(PW, {
              item: wK,
              itemNames: AK,
              children: iK > 1 && ` \xd7${iK}`
            }, wK)
          }))]
        }), pK.unlocks.length > 0 && (0, vA.jsx)(qW, {
          items: pK.unlocks,
          itemNames: AK
        }), (0, vA.jsx)(IW, {
          tier: aK
        })]
      })
    }

    function IW(KK) {
      let {
        tier: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), pK = aa[wK];
      if (!pK) return null;
      const aK = pa(wK, 0, 0).barrierMax !== pa(wK - 1, 0, 0).barrierMax;
      return (0, vA.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vA.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: aK ? lp.Chestplate : kp,
            amount: 0
          })
        }), iK(`${cW}gearPerkLine`, {
          perk: iK(`${cW}${pK}`)
        })]
      })
    }

    function LW(KK, wK) {
      return null === KK ? wK : KK.value
    }

    function HW(KK, wK, iK, pK) {
      return null === KK || iK - KK.atMs >= pK ? null : Object.is(KK.value, wK) ? KK.armed ? null : KK : KK.armed ? KK : {
        ...KK,
        armed: !0
      }
    }

    function hW(KK, wK) {
      const iK = wK.filter((wK => {
        var iK;
        return !1 !== (null === (iK = KK.get(wK)) || void 0 === iK ? void 0 : iK.value)
      }));
      for (const [pK, aK] of KK) aK.value && !wK.includes(pK) && iK.push(pK);
      return iK
    }

    function NW(KK, wK) {
      const [iK, aK] = (0, pK.useState)((() => new Map)), AK = () => {
        aK((wK => function(KK, wK, iK, pK) {
          var aK;
          let AK = null;
          for (const [XK, VK] of KK) {
            const aK = HW(VK, wK(XK), iK, pK);
            aK !== VK && (AK ??= new Map(KK), null === aK ? AK.delete(XK) : AK.set(XK, aK))
          }
          return null !== (aK = AK) && void 0 !== aK ? aK : KK
        }(wK, KK, Date.now(), Ha.c)))
      };
      (0, pK.useEffect)((() => {
        AK()
      }), [wK]), (0, pK.useEffect)((() => {
        if (0 === iK.size) return;
        const KK = Math.min(...[...iK.values()].map((KK => KK.atMs))),
          wK = setTimeout(AK, Math.max(0, KK + Ha.c - Date.now()) + 1);
        return () => {
          clearTimeout(wK)
        }
      }), [iK, wK]);
      return [iK, (wK, iK) => {
        aK((pK => {
          const aK = new Map(pK);
          return aK.set(wK, function(KK, wK, iK) {
            return {
              value: KK,
              atMs: iK,
              armed: !Object.is(KK, wK)
            }
          }(iK, KK(wK), Date.now())), aK
        }))
      }]
    }
    const bW = "buildAFactory2Game:";

    function CW(KK) {
      let {
        message: wK,
        itemNames: iK
      } = KK;
      const aK = qX(),
        {
          t: AK
        } = (0, ca.C)(),
        [XK, VK] = (0, pK.useState)(!1),
        [rK, QK] = function(KK) {
          const [wK, iK] = NW((wK => KK.includes(wK)), KK);
          return [hW(wK, KK), iK]
        }(wK.baf2CoreBankPaused),
        WK = new Set(rK),
        UK = [...wK.baf2CoreBanked];
      for (const pK of WK) UK.some((KK => {
        let [wK] = KK;
        return wK === pK
      })) || UK.push([pK, 0]);
      return 0 === UK.length ? null : (0, vA.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, vA.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": XK,
          onClick: () => {
            VK(!XK)
          },
          children: [(0, vA.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: AK(`${bW}coreBankedLater`)
          }), (0, vA.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: UK.map((KK => {
              let [wK, iK] = KK;
              const pK = WK.has(wK);
              return (0, vA.jsxs)("span", {
                className: sa()({
                  Paused: pK
                }),
                title: pK ? AK(`${bW}coreBankPausedTag`) : void 0,
                children: [(0, vA.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, vA.jsx)(ua.e, {
                    itemName: wK,
                    amount: 0
                  })
                }), iK, pK && (0, vA.jsx)(Pa.b, {
                  name: "pause"
                })]
              }, wK)
            }))
          }), (0, vA.jsx)(Pa.b, {
            name: XK ? "angle-up" : "angle-down"
          })]
        }), XK && (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)("ul", {
            children: UK.map((KK => {
              let [wK, pK] = KK;
              const XK = WK.has(wK);
              return (0, vA.jsxs)("li", {
                children: [(0, vA.jsxs)(PW, {
                  item: wK,
                  itemNames: iK,
                  children: [(0, vA.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: pK
                  }), XK && (0, vA.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: AK(`${bW}coreBankPausedTag`)
                  })]
                }), (0, vA.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, vA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === pK,
                    onClick: () => {
                      aK.send(uK, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: wK,
                        baf2CoreAmount: pK
                      })
                    },
                    children: AK(`${bW}coreTake`)
                  }), (0, vA.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      aK.send(uK, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: wK
                      }), QK(wK, !XK)
                    },
                    children: AK(XK ? `${bW}coreBankResume` : `${bW}coreBankStop`)
                  })]
                })]
              }, wK)
            }))
          }), (0, vA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AK(`${bW}coreBankNote`)
          })]
        })]
      })
    }
    const DW = "buildAFactory2Game:";

    function JW(KK) {
      const wK = Math.max(0, Math.floor(KK));
      return `${Math.floor(wK/60)}:${String(wK%60).padStart(2,"0")}`
    }

    function MW(KK) {
      let {
        item: wK
      } = KK;
      return (0, vA.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, vA.jsx)(ua.e, {
          itemName: wK,
          amount: 0
        })
      })
    }

    function OW() {
      return (0, vA.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, vA.jsx)(Pa.b, {
          name: "bolt"
        })
      })
    }

    function dW(KK) {
      let {
        charge: wK,
        hint: iK,
        itemNames: pK
      } = KK;
      const aK = qX(),
        {
          t: AK
        } = (0, ca.C)(),
        [XK, VK, rK, QK, WK, UK, vK] = wK,
        [sK, jK] = function(KK) {
          var wK;
          const [iK, pK] = NW((() => KK), KK);
          return [LW(null !== (wK = iK.get("")) && void 0 !== wK ? wK : null, KK), KK => {
            pK("", KK)
          }]
        }(vK),
        tK = sK === vK ? UK : !sK,
        RK = QK >= WK,
        cK = XK.find((KK => {
          let [, wK, iK] = KK;
          return iK < .9 * wK
        }));
      let PK = `${DW}coreChargeWaiting`,
        YK = {};
      return RK ? PK = `${DW}coreChargeDone` : sK ? PK = `${DW}coreChargeStopped` : tK && iK ? (PK = `${DW}${iK[0]}`, YK = {
        item: (0, Ta.g)(AK, iK[1])
      }) : tK && cK ? (PK = `${DW}coreChargeShort`, YK = {
        item: (0, Ta.g)(AK, cK[0])
      }) : tK && VK > 0 && !rK ? PK = `${DW}coreChargePower` : tK && (PK = `${DW}coreChargeRunning`), (0, vA.jsxs)("div", {
        className: sa()("Baf2CoreCharge", {
          Waiting: !tK && !RK,
          Done: RK
        }),
        children: [(0, vA.jsxs)("h4", {
          children: [AK(`${DW}coreChargeTitle`), (0, vA.jsx)("span", {
            children: AK(`${DW}coreChargeProgress`, {
              done: JW(QK),
              need: JW(WK)
            })
          })]
        }), (0, vA.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, vA.jsx)("div", {
            style: {
              width: 100 * Math.min(QK, WK) / WK + "%"
            }
          })
        }), (0, vA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [XK.map((KK => {
            var wK;
            let [iK, aK, XK] = KK;
            const VK = XK >= .9 * aK;
            return (0, vA.jsxs)("li", {
              className: sa()({
                Done: VK,
                Short: tK && !VK
              }),
              children: [(0, vA.jsx)(MW, {
                item: iK
              }), (0, vA.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, vA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vA.jsx)(Ya.b, {
                    text: null !== (wK = pK[iK]) && void 0 !== wK ? wK : iK
                  }), (0, vA.jsx)("span", {
                    children: AK(`${DW}coreChargeItem`, {
                      now: String(XK),
                      need: String(aK)
                    })
                  })]
                }), (0, vA.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, vA.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*XK/aK)}%`
                    }
                  })
                })]
              })]
            }, iK)
          })), VK > 0 && (0, vA.jsxs)("li", {
            className: sa()("Baf2CoreChargePower", {
              Short: tK && !rK
            }),
            children: [(0, vA.jsx)(OW, {}), (0, vA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vA.jsx)("span", {
                  children: AK(`${DW}coreChargePowerRow`, {
                    power: aw(VK)
                  })
                })
              })
            })]
          })]
        }), (0, vA.jsx)("p", {
          className: "Baf2CoreHint",
          children: AK(PK, YK)
        }), !RK && (tK || sK) && (0, vA.jsx)("button", {
          type: "button",
          className: sa()("Baf2CoreChargeToggle", {
            Stopped: sK
          }),
          onClick: () => {
            aK.send(uK, {
              baf2CoreAction: "chargePause"
            }), jK(!sK)
          },
          children: AK(sK ? `${DW}coreChargeRestart` : `${DW}coreChargeStop`)
        })]
      })
    }

    function fW(KK) {
      let {
        charge: wK,
        reached: iK,
        itemNames: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)();
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2CoreCharge", {
          Done: iK
        }),
        children: [(0, vA.jsxs)("h4", {
          children: [aK(`${DW}coreChargeTitle`), (0, vA.jsx)("span", {
            children: aK(`${DW}coreChargeSpecTime`, {
              time: JW(wK.seconds)
            })
          })]
        }), (0, vA.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [wK.items.map((KK => {
            var wK;
            let {
              item: AK,
              amount: XK
            } = KK;
            return (0, vA.jsxs)("li", {
              className: sa()({
                Done: iK
              }),
              children: [(0, vA.jsx)(MW, {
                item: AK
              }), (0, vA.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, vA.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vA.jsx)(Ya.b, {
                    text: null !== (wK = pK[AK]) && void 0 !== wK ? wK : AK
                  }), (0, vA.jsx)("span", {
                    children: aK(`${DW}coreChargeSpecItem`, {
                      need: String(XK)
                    })
                  })]
                })
              })]
            }, AK)
          })), wK.powerPerS > 0 && (0, vA.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, vA.jsx)(OW, {}), (0, vA.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vA.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vA.jsx)("span", {
                  children: aK(`${DW}coreChargePowerRow`, {
                    power: aw(wK.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const eW = "buildAFactory2Game:";

    function oW(KK) {
      let {
        def: wK,
        reached: iK,
        banked: pK,
        itemNames: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)();
      return (0, vA.jsx)("ul", {
        className: "Baf2CoreCost",
        children: wK.cost.map((KK => {
          let {
            item: wK,
            amount: XK
          } = KK;
          const VK = iK ? 0 : pK(wK);
          return (0, vA.jsx)("li", {
            children: (0, vA.jsx)(PW, {
              item: wK,
              itemNames: aK,
              children: (0, vA.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: VK > 0 ? AK(`${eW}coreBankedFor`, {
                  amount: String(VK),
                  total: String(XK)
                }) : `\xd7${XK}`
              })
            })
          }, wK)
        }))
      })
    }

    function FW(KK, wK) {
      if (wK >= WK()) return KK(`${eW}coreMaxTier`);
      const iK = QK[wK + 1];
      return iK && !iK.startsWith("upgradeCore") ? KK(`${eW}coreGateQuest`, {
        quest: KK(`${eW}quest_${iK}`)
      }) : KK(`${eW}coreGateClosed`)
    }

    function ZW() {
      const {
        t: KK
      } = (0, ca.C)(), wK = qX(), iK = (0, pK.useRef)(null), aK = (0, pK.useRef)(Date.now());
      return HQ(!0, iK), (0, vA.jsx)("div", {
        ref: iK,
        className: "Baf2CoreGrow",
        children: (0, vA.jsx)(QX.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - aK.current >= 600 && wK.send(uK, {
              baf2CoreAction: "submit"
            })
          },
          children: KK(`${eW}coreGrow`)
        })
      })
    }

    function xW(KK) {
      let {
        message: wK,
        itemNames: iK,
        next: pK
      } = KK;
      const aK = qX(),
        {
          t: AK
        } = (0, ca.C)(),
        XK = wK.baf2CoreTier,
        VK = wK.baf2CoreReady,
        rK = wK.baf2CoreNeeds.filter((KK => {
          let [, wK, iK, pK] = KK;
          return pK > 0 && wK < iK
        })),
        QK = wK.baf2CoreNeeds.every((KK => {
          let [, wK, iK] = KK;
          return wK >= iK
        })),
        WK = wK.baf2CoreKeep;
      return (0, vA.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [VK && (0, vA.jsx)(ZW, {}), (0, vA.jsx)("h3", {
            children: AK(`${eW}coreBring`)
          }), (0, vA.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: wK.baf2CoreNeeds.map((KK => {
              let [wK, pK, XK, VK] = KK;
              return (0, vA.jsxs)("li", {
                className: sa()({
                  Done: pK >= XK
                }),
                children: [(0, vA.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, vA.jsx)(ua.e, {
                    itemName: wK,
                    amount: 0
                  })
                }), (0, vA.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, vA.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, vA.jsx)(Ya.b, {
                      text: iK[wK]
                    }), (0, vA.jsxs)("span", {
                      children: [pK, "/", XK]
                    })]
                  }), (0, vA.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, vA.jsx)("div", {
                      style: {
                        width: 100 * pK / XK + "%"
                      }
                    }), VK > 0 && (0, vA.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * VK / XK + "%"
                      }
                    })]
                  })]
                }), VK > 0 && pK < XK && (0, vA.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    aK.send(uK, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: wK
                    })
                  },
                  children: AK(`${eW}coreDeposit`, {
                    amount: String(VK)
                  })
                })]
              }, wK)
            }))
          }), wK.baf2CoreCharge && (0, vA.jsx)(dW, {
            charge: wK.baf2CoreCharge,
            hint: wK.baf2CoreChargeHint,
            itemNames: iK
          }), !VK && rK.length > 1 && (0, vA.jsx)(QX.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              aK.send(uK, {
                baf2CoreAction: "submit"
              })
            },
            children: AK(`${eW}coreHandOver`)
          }), !VK && void 0 !== WK && (0, vA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AK(`${eW}coreKeepRest`, {
              item: (0, Ta.g)(AK, WK)
            })
          }), !VK && !QK && 0 === rK.length && void 0 === WK && (0, vA.jsx)("p", {
            className: "Baf2CoreHint",
            children: AK(`${eW}coreNothingHeld`)
          }), (0, vA.jsx)(CW, {
            message: wK,
            itemNames: iK
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vA.jsx)("h3", {
            children: AK(`${eW}coreRewards`)
          }), (0, vA.jsx)(gW, {
            def: pK,
            tier: XK + 1,
            itemNames: iK
          })]
        })]
      })
    }

    function yW(KK) {
      let {
        message: wK,
        itemNames: iK,
        shown: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), AK = wK.baf2CoreTier, XK = cK(pK), VK = pK <= AK, rK = new Map(wK.baf2CoreBanked), QK = !PK(AK, YK(wK)) && pK === AK;
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2CoreBody", {
          Locked: !VK
        }),
        children: [(0, vA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vA.jsx)("h3", {
            children: aK(VK ? `${eW}coreItTook` : `${eW}coreItNeeds`)
          }), 0 === XK.cost.length && (0, vA.jsx)("p", {
            className: "Baf2CoreHint",
            children: aK(`${eW}coreTierStart`)
          }), XK.cost.length > 0 && (0, vA.jsx)(oW, {
            def: XK,
            reached: VK,
            banked: KK => {
              var wK;
              return function(KK, wK, iK, pK) {
                let aK = KK;
                for (let XK = wK + 2; XK <= iK; XK++) {
                  var AK;
                  const KK = cK(XK).cost.find((KK => KK.item === pK)),
                    wK = Math.min(aK, null !== (AK = null === KK || void 0 === KK ? void 0 : KK.amount) && void 0 !== AK ? AK : 0);
                  if (XK === iK) return wK;
                  aK -= wK
                }
                return 0
              }(null !== (wK = rK.get(KK)) && void 0 !== wK ? wK : 0, AK, pK, KK)
            },
            itemNames: iK
          }), XK.charge && (0, vA.jsx)(fW, {
            charge: XK.charge,
            reached: VK,
            itemNames: iK
          }), QK && (0, vA.jsxs)(vA.Fragment, {
            children: [(0, vA.jsx)("p", {
              className: "Baf2CoreHint",
              children: FW(aK, AK)
            }), (0, vA.jsx)(CW, {
              message: wK,
              itemNames: iK
            })]
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vA.jsx)("h3", {
            children: aK(VK ? `${eW}coreGave` : `${eW}coreLockedRewards`)
          }), (0, vA.jsx)(gW, {
            def: XK,
            tier: pK,
            itemNames: iK
          })]
        })]
      })
    }

    function zW(KK, wK) {
      const {
        key: iK,
        params: pK
      } = sK(wK - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return KK(`${eW}${iK}`, pK)
    }
    const SW = "buildAFactory2Game:",
      mW = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      TW = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function GW(KK) {
      let {
        view: wK,
        close: iK,
        askIslands: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), [XK, VK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        if (!XK) return;
        const KK = window.setTimeout((() => {
          VK(!1)
        }), Ha.c);
        return () => {
          window.clearTimeout(KK)
        }
      }), [XK]);
      const {
        message: rK,
        itemNames: QK
      } = wK, WK = rK.baf2CoreTier, UK = cK(WK), vK = PK(WK, YK(rK)), [tK, RK] = rK.baf2CoreMachines, [uK, qK] = rK.baf2CoreBelts, gK = rK.baf2CoreStorage, IK = rK.baf2CoreReady, [LK, HK] = (0, pK.useState)(null), hK = (null === LK || void 0 === LK ? void 0 : LK.at) === WK && LK.ready === IK ? LK.tier : vK ? WK + 1 : WK;
      let NK = "coreTierLocked";
      hK <= WK ? NK = "coreTierReached" : hK === WK + 1 && (NK = "coreTierNext");
      const bK = AK(`${SW}${cK(hK).nameKey}`),
        CK = hK === WK + 1 ? vK : null,
        DK = sK(hK, {
          tier: NK,
          stage: mW[NK],
          atomic: TW[NK]
        }),
        JK = AK(`${SW}${DK.key}`, {
          ...DK.params,
          name: bK
        }),
        MK = sK(WK, jK),
        OK = AK(`${SW}${MK.key}`, {
          ...MK.params,
          name: AK(`${SW}${UK.nameKey}`)
        });
      return (0, vA.jsx)(rX.b, {
        close: iK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2CoreTitle",
                children: AK(`${SW}coreTitle`)
              }), void 0 !== rK.baf2CoreIslandName && (0, vA.jsx)("p", {
                className: "Baf2CoreIsland",
                children: rK.baf2CoreIslandName
              }), (0, vA.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, vA.jsx)("span", {
                  children: OK
                }), (0, vA.jsx)("span", {
                  className: sa()({
                    Full: tK >= RK
                  }),
                  children: AK(`${SW}coreMachineCount`, {
                    amount: String(tK),
                    total: String(RK)
                  })
                }), (0, vA.jsx)("span", {
                  className: sa()({
                    Full: uK >= qK
                  }),
                  children: AK(`${SW}coreBeltCount`, {
                    amount: String(uK),
                    total: String(qK)
                  })
                }), void 0 !== gK && (0, vA.jsx)("span", {
                  className: sa()({
                    Full: gK[0] >= gK[1]
                  }),
                  children: AK(`${SW}coreStorageCount`, {
                    amount: String(gK[0]),
                    total: String(gK[1])
                  })
                })]
              })]
            }), (0, vA.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [rK.baf2CoreIslands && (0, vA.jsx)(QX.f, {
                className: "Baf2CoreIslandsButton",
                disabled: XK,
                onClick: () => {
                  VK(!0), aK()
                },
                children: AK(`${SW}islandsOpenButton`)
              }), (0, vA.jsx)(QX.j, {
                onClick: iK
              })]
            })]
          }), (0, vA.jsx)(RW, {
            tier: WK,
            shown: hK,
            Lj: KK => {
              HK({
                tier: KK,
                at: WK,
                ready: IK
              })
            }
          }), (0, vA.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [JK, hK > WK + 1 && (0, vA.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: zW(AK, hK)
            })]
          }), 6 === hK && hK > WK && (0, vA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: AK(`${SW}coreStagesNote`)
          }), 11 === hK && hK > WK && (0, vA.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: AK(`${SW}coreAtomicNote`)
          }), CK && (0, vA.jsx)(xW, {
            message: rK,
            itemNames: QK,
            next: CK
          }), !CK && (0, vA.jsx)(yW, {
            message: rK,
            itemNames: QK,
            shown: hK
          })]
        })
      })
    }
    const EW = {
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
    const kW = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: la,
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

    function lW(KK) {
      return KK.baf2DropCometOreOnly ? "dropCometOre" : KK.baf2DropCometIsotope ? "seed" === KK.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function nW(KK) {
      let {
        message: wK,
        quests: iK,
        close: aK,
        leave: AK
      } = KK;
      const XK = qX(),
        {
          t: VK
        } = (0, ca.C)(),
        rK = (0, dQ.i)(ha, iK.get()),
        QK = function(KK) {
          var wK;
          if (!CK(KK.tutorial)) return null;
          const iK = KK.rows.find((KK => KK.current)),
            pK = iK ? EW[iK.key] : void 0;
          return null !== (wK = null !== pK && void 0 !== pK ? pK : KK.side ? EW[KK.side.row.key] : void 0) && void 0 !== wK ? wK : null
        }(rK),
        WK = null === rK.tier || KA(rK.tier),
        UK = WK ? kW : kW.filter((KK => {
          let {
            item: wK
          } = KK;
          return wK !== la
        })),
        [vK, sK] = (0, pK.useState)(null),
        jK = null !== vK && void 0 !== vK ? vK : !wK.baf2DropFoundSalvage && WK,
        tK = wK.baf2DropRuinDistance,
        RK = wK.baf2DropComet,
        cK = wK.baf2DropOldWorks,
        PK = wK.baf2DropGrove,
        uK = function(KK) {
          return 2 + Number(void 0 !== KK.baf2DropComet) + Number(!!KK.baf2DropOwedComet || void 0 !== KK.baf2DropOwedWaitMinutes) + Number(void 0 !== KK.baf2DropDigDistance) + Number(void 0 !== KK.baf2DropOldWorks) + Number(void 0 !== KK.baf2DropGrove)
        }(wK),
        YK = KK => {
          XK.send("baf2Drop", {
            baf2DropTo: KK
          }), AK()
        };
      let qK = VK("buildAFactory2Game:dropRuinNone");
      if (null !== tK) {
        let KK = wK.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        wK.baf2DropRuinOldWorks && (KK = "dropRuinOldWorks");
        const iK = void 0 === wK.baf2DropRuinCluster ? VK("buildAFactory2Game:dropRuinOpen") : VK("buildAFactory2Game:dropRuinCluster", {
          count: String(wK.baf2DropRuinCluster)
        });
        qK = `${VK(`buildAFactory2Game:${KK}`,{distance:String(tK)})} ${iK}`
      }
      let gK = VK("buildAFactory2Game:dropBelowDescription");
      void 0 !== wK.baf2DropBelowLook && (gK = VK("buildAFactory2Game:dropBelowLook", {
        look: VK(wK.baf2DropBelowLook)
      }));
      const IK = "buildAFactory2Game:wildsRegion_survivorGrove" === wK.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        LK = WA(VK, 60 * function(KK) {
          const [wK, iK] = (0, pK.useState)((() => Date.now())), [aK, AK] = (0, pK.useState)(wK);
          return (0, pK.useEffect)((() => {
            const KK = Date.now();
            iK(KK), AK(KK)
          }), [KK]), (0, pK.useEffect)((() => {
            const KK = window.setInterval((() => {
              AK(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(KK)
            }
          }), []), Math.max(1, KK.baf2DropRenewMinutes - Math.floor((aK - wK) / 6e4))
        }(wK)),
        HK = function(KK, wK, iK) {
          return "ruin" === KK && !iK || "owed" === KK && !wK.baf2DropOwedComet ? null : KK
        }(QK, wK, null !== tK),
        hK = function(KK) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          return sa()("Baf2DropTile", ...iK, {
            Wanted: HK === KK
          })
        };
      return (0, vA.jsx)(rX.b, {
        close: aK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vA.jsxs)("section", {
          className: sa()("Baf2Panel Baf2DropMap", {
            Many: uK >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: VK("buildAFactory2Game:dropMapTitle")
              }), (0, vA.jsx)("p", {
                children: VK("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, vA.jsx)(QX.j, {
              onClick: aK
            })]
          }), (0, vA.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== RK && (0, vA.jsxs)(QX.C, {
              className: hK("comet", "Baf2DropComet"),
              onClick: () => {
                YK("comet")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropComet")
              }), (0, vA.jsx)("span", {
                children: VK(`buildAFactory2Game:${lW(wK)}`, {
                  distance: String(RK)
                })
              })]
            }), wK.baf2DropOwedComet && (0, vA.jsxs)(QX.C, {
              className: hK("owed", "Baf2DropComet"),
              onClick: () => {
                YK("owed")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropOwedComet")
              }), (0, vA.jsx)("span", {
                children: wK.baf2DropOwedIsotope ? VK("buildAFactory2Game:dropOwedIsotopeDescription") : VK("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== wK.baf2DropOwedWaitMinutes && (0, vA.jsxs)(QX.C, {
              className: hK("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropOwedComet")
              }), (0, vA.jsx)("span", {
                children: VK("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(wK.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, vA.jsxs)(QX.f, {
              className: hK("below"),
              onClick: () => {
                YK("below")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropBelow")
              }), (0, vA.jsx)("span", {
                children: gK
              })]
            }), void 0 !== wK.baf2DropDigDistance && (0, vA.jsxs)(QX.q, {
              className: hK("dig"),
              onClick: () => {
                YK("dig")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropDig")
              }), (0, vA.jsx)("span", {
                children: VK("buildAFactory2Game:dropDigDescription", {
                  distance: String(wK.baf2DropDigDistance),
                  y: QA(wK.baf2DropDigY)
                })
              })]
            }), void 0 !== PK && (0, vA.jsxs)(QX.q, {
              className: hK("grove", "Baf2DropGrove"),
              onClick: () => {
                YK("grove")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropGrove")
              }), (0, vA.jsx)("span", {
                children: VK(`buildAFactory2Game:${IK}`, {
                  distance: String(PK)
                })
              })]
            }), (0, vA.jsxs)(QX.k, {
              className: hK("ruin"),
              disabled: null === tK,
              onClick: () => {
                YK("ruin")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropRuin")
              }), (0, vA.jsx)("span", {
                children: qK
              })]
            }), void 0 !== cK && (0, vA.jsxs)(QX.R, {
              className: hK("works"),
              onClick: () => {
                YK("works")
              },
              children: [(0, vA.jsx)("strong", {
                children: VK("buildAFactory2Game:dropOldWorks")
              }), (0, vA.jsx)("span", {
                children: VK("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(cK)
                })
              })]
            })]
          }), (0, vA.jsx)("p", {
            className: "Baf2DropRenew",
            children: VK("buildAFactory2Game:dropRenew", {
              time: LK
            })
          }), (0, vA.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: jK,
            onToggle: KK => {
              KK.currentTarget.open !== jK && sK(KK.currentTarget.open)
            },
            children: [(0, vA.jsx)("summary", {
              children: VK("buildAFactory2Game:dropSalvageWhat")
            }), (0, vA.jsx)("p", {
              children: VK("buildAFactory2Game:dropSalvageIntro")
            }), (0, vA.jsx)("ul", {
              children: UK.map((KK => {
                let {
                  item: wK,
                  nameKey: iK,
                  useKey: pK,
                  params: aK
                } = KK;
                return (0, vA.jsxs)("li", {
                  children: [(0, vA.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, vA.jsx)(ua.e, {
                      itemName: wK,
                      amount: 0
                    })
                  }), (0, vA.jsxs)("span", {
                    children: [(0, vA.jsx)("strong", {
                      children: VK(iK)
                    }), ": ", VK(pK, aK)]
                  })]
                }, wK)
              }))
            })]
          })]
        })
      })
    }
    const BW = "buildAFactory2Game:";

    function KU(KK, wK) {
      return KK.sendIslandEdit(iw, {
        baf2CoopAction: "leave",
        baf2IslandId: wK.baf2IslandId
      })
    }

    function wU(KK) {
      let {
        card: wK,
        canRename: iK,
        done: aK,
        t: AK
      } = KK;
      const XK = qX(),
        [VK, rK] = (0, pK.useState)(wK.baf2IslandName),
        QK = wQ(VK),
        WK = "" === QK || iQ(QK),
        UK = () => {
          !WK && iK && (QK !== wK.baf2IslandName ? aK(XK.sendIslandEdit(ww, {
            baf2IslandsAction: "rename",
            baf2IslandId: wK.baf2IslandId,
            baf2IslandName: QK
          })) : aK(null))
        },
        vK = () => {
          aK(null)
        };
      return (0, vA.jsxs)("div", {
        className: "Baf2IslandForm",
        ...IQ(vK),
        children: [(0, vA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [AK(`${BW}islandsRenameLabel`), (0, vA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: VK,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: LQ,
            onChange: KK => {
              rK(KK.target.value)
            },
            ...gQ(UK, vK)
          })]
        }), "" === QK && (0, vA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: AK(`${BW}islandsRenameEmpty`)
        }), iQ(QK) && (0, vA.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: AK(`${BW}islandsNameReserved`)
        }), (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vA.jsx)(QX.q, {
            disabled: WK || !iK,
            onClick: UK,
            children: AK(`${BW}islandsRenameSave`)
          }), (0, vA.jsx)(QX.f, {
            onClick: vK,
            children: AK(`${BW}islandsCancel`)
          })]
        })]
      })
    }

    function iU(KK) {
      let {
        card: wK,
        canDelete: iK,
        done: aK,
        t: AK
      } = KK;
      const XK = qX(),
        [VK, rK] = (0, pK.useState)(""),
        QK = function(KK, wK) {
          return wQ(KK).toLowerCase() === wQ(wK).toLowerCase()
        }(VK, wK.baf2IslandName),
        WK = () => {
          QK && iK && aK(XK.sendIslandEdit(ww, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: wK.baf2IslandId
          }))
        },
        UK = () => {
          aK(null)
        },
        vK = vQ("name"),
        [sK, jK = ""] = AK(`${BW}islandsDeleteConfirm`, {
          name: vK
        }).split(vK);
      return (0, vA.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...IQ(UK),
        children: [(0, vA.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, vA.jsxs)("span", {
            children: [sK, (0, vA.jsx)("strong", {
              children: wK.baf2IslandName
            }), jK]
          }), (0, vA.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: VK,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: LQ,
            onChange: KK => {
              rK(KK.target.value)
            },
            ...gQ(WK, UK)
          })]
        }), PQ(wK) && (0, vA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: AK(`${BW}islandsDeleteLeftBack`)
        }), (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vA.jsx)(QX.R, {
            disabled: !QK || !iK,
            onClick: WK,
            children: AK(`${BW}islandsDeleteForGood`)
          }), (0, vA.jsx)(QX.f, {
            onClick: UK,
            children: AK(`${BW}islandsCancel`)
          })]
        })]
      })
    }

    function pU(KK) {
      let {
        members: wK,
        t: iK
      } = KK;
      const pK = wK.length;
      return (0, vA.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, vA.jsxs)("span", {
          children: [1 === pK ? iK(`${BW}islandsPlayersOne`) : iK(`${BW}islandsPlayers`, {
            count: String(pK)
          }), " "]
        }), wK.map(((KK, wK) => (0, vA.jsxs)("span", {
          className: sa()("Baf2IslandMember", {
            Here: KK.baf2MemberHere
          }),
          title: KK.baf2MemberHere ? iK(`${BW}islandsPlayerHere`) : void 0,
          children: [KK.baf2MemberName, wK < pK - 1 ? ", " : ""]
        }, KK.baf2MemberKey)))]
      })
    }

    function aU(KK) {
      let {
        card: wK,
        answered: iK,
        nowMs: aK,
        t: AK
      } = KK;
      const XK = qX(),
        [VK, rK] = (0, pK.useState)(new Map),
        QK = PQ(wK);
      if (!QK) return null;
      return (0, vA.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, vA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: AK(`${BW}islandsLeftTitle`)
        }), (0, vA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: QK.left.map((KK => {
            const pK = KK.baf2LeftKey,
              WK = YQ(VK.get(pK), iK, aK),
              UK = function(KK) {
                return 1 === KK ? [`${lr}islandsLeftItemsOne`] : [`${lr}islandsLeftItems`, {
                  count: String(KK)
                }]
              }(KK.baf2LeftItems);
            return (0, vA.jsx)("li", {
              className: sa()("Baf2IslandPerson", {
                Pending: WK
              }),
              children: (0, vA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: KK.baf2LeftName
                }), (0, vA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: AK(UK[0], UK[1])
                }), QK.claim && (0, vA.jsx)(QX.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: WK,
                  onClick: () => {
                    (KK => {
                      const iK = XK.sendIslandEdit(iw, {
                        baf2CoopAction: "claim",
                        baf2IslandId: wK.baf2IslandId,
                        baf2LeftKey: KK
                      });
                      rK((wK => new Map(wK).set(KK, {
                        atMs: Date.now(),
                        answer: iK
                      })))
                    })(pK)
                  },
                  children: AK(`${BW}islandsClaim`)
                })]
              })
            }, pK)
          }))
        }), QK.goThere && (0, vA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: AK(`${BW}islandsClaimGoThere`)
        })]
      })
    }

    function AU(KK) {
      let {
        card: wK,
        view: iK,
        blocked: aK,
        maxIslands: AK,
        answered: XK,
        nowMs: VK,
        done: rK,
        openSocial: QK,
        t: WK
      } = KK;
      const UK = qX(),
        [vK, sK] = (0, pK.useState)(new Map),
        [jK, tK] = (0, pK.useState)(new Map),
        [RK, cK] = (0, pK.useState)(null),
        PK = (0, pK.useRef)(null);
      bQ(PK);
      const uK = wK.baf2IslandId,
        YK = wK.baf2IslandCoop,
        qK = null !== YK && void 0 !== YK && YK.baf2CoopMembers.some((KK => KK.baf2MemberKey === RK)) ? RK : null,
        gK = function(KK, wK) {
          const iK = KK.baf2IslandCoop;
          return iK && uQ(iK) || null !== wK ? void 0 : KK.baf2IslandInvitable
        }(wK, aK),
        IK = function(KK, wK) {
          const iK = KK.baf2IslandCoop;
          return iK && uQ(iK) ? {
            key: `${lr}islandsCoopFull`,
            params: {
              max: String(iK.baf2CoopMax)
            }
          } : void 0 !== KK.baf2IslandInvitable && null === wK || iK && !iK.baf2CoopManageHere ? null : "degraded" === wK || "stuck" === wK ? {
            key: `${lr}islandsInviteNotLoaded`
          } : null === wK || function(KK) {
            return "notHome" === KK || "wilds" === KK || "visiting" === KK
          }(wK) || XQ(wK) ? {
            key: `${lr}islandsInviteGoThere`
          } : {
            key: `${lr}islandsInviteBusy`
          }
        }(wK, aK),
        LK = () => {
          var KK;
          cK(null), null === (KK = PK.current) || void 0 === KK || KK.focus()
        };
      return (0, vA.jsxs)("div", {
        ref: PK,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...IQ(null === qK ? rK : LK),
        children: [YK && (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: WK(`${BW}islandsPlayersTitle`, {
              count: String(YK.baf2CoopMembers.length),
              max: String(YK.baf2CoopMax)
            })
          }), (0, vA.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: YK.baf2CoopMembers.map(((KK, wK) => {
              const pK = KK.baf2MemberKey,
                aK = YQ(vK.get(pK), XK, VK);
              return (0, vA.jsxs)("li", {
                className: sa()("Baf2IslandPerson", {
                  Pending: aK
                }),
                children: [(0, vA.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, vA.jsx)("span", {
                    className: sa()("Baf2IslandPersonName", {
                      Here: KK.baf2MemberHere
                    }),
                    children: KK.baf2MemberName
                  }), KK.baf2MemberHere && (0, vA.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: WK(`${BW}islandsPlayerHere`)
                  }), 0 === wK && (0, vA.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: WK(`${BW}islandsPlayerOwner`)
                  }), iK.remove && wK > 0 && !aK && qK !== pK && (0, vA.jsx)(QX.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var KK;
                      cK(pK), null === (KK = PK.current) || void 0 === KK || KK.focus()
                    },
                    children: WK(`${BW}islandsRemove`)
                  })]
                }), qK === pK && (0, vA.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, vA.jsx)("p", {
                    children: sQ(WK, `${BW}islandsRemoveConfirm`, {
                      player: KK.baf2MemberName
                    })
                  }), (0, vA.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, vA.jsx)(QX.R, {
                      onClick: () => {
                        (KK => {
                          const wK = UK.sendIslandEdit(iw, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: uK,
                            baf2MemberKey: KK.baf2MemberKey
                          });
                          sK((iK => new Map(iK).set(KK.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: wK
                          }))), LK()
                        })(KK)
                      },
                      children: WK(`${BW}islandsRemoveYes`)
                    }), (0, vA.jsx)(QX.f, {
                      onClick: LK,
                      children: WK(`${BW}islandsCancel`)
                    })]
                  })]
                })]
              }, pK)
            }))
          })]
        }), (void 0 !== gK || null !== IK) && (0, vA.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: WK(`${BW}islandsInviteTitle`)
        }), !YK && (void 0 !== gK || null !== IK) && (0, vA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: WK(`${BW}islandsInviteShareNote`)
        }), 0 === (null === gK || void 0 === gK ? void 0 : gK.length) && (0, vA.jsx)(XU, {
          openSocial: QK,
          t: WK
        }), void 0 !== gK && gK.length > 0 && (0, vA.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: gK.map((KK => {
            const wK = !0 === KK.baf2InvitableSent || YQ(jK.get(KK.baf2InvitableId), XK, VK);
            return (0, vA.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, vA.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vA.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: KK.baf2InvitableName
                }), KK.baf2InvitableFull && !wK && (0, vA.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: WK(`${BW}islandsInviteTheirFull`, {
                    max: String(AK)
                  })
                }), (wK || !KK.baf2InvitableFull) && (0, vA.jsx)(QX.q, {
                  className: "Baf2IslandPersonButton",
                  disabled: wK,
                  onClick: () => {
                    (KK => {
                      const wK = UK.sendIslandEdit(iw, {
                        baf2CoopAction: "invite",
                        baf2IslandId: uK,
                        baf2InvitableId: KK
                      });
                      tK((iK => new Map(iK).set(KK, {
                        atMs: Date.now(),
                        answer: wK
                      })))
                    })(KK.baf2InvitableId)
                  },
                  children: WK(wK ? `${BW}islandsInvited` : `${BW}islandsInvite`)
                })]
              })
            }, KK.baf2InvitableId)
          }))
        }), IK && (0, vA.jsx)(JQ, {
          note: IK,
          t: WK
        }), (0, vA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vA.jsx)(QX.f, {
            onClick: rK,
            children: WK(`${BW}islandsDone`)
          })
        })]
      })
    }

    function XU(KK) {
      let {
        openSocial: wK,
        t: iK
      } = KK;
      return (0, vA.jsxs)(vA.Fragment, {
        children: [(0, vA.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: iK(wK ? `${BW}islandsInviteNobody` : `${BW}islandsInviteNobodyGuest`)
        }), wK && (0, vA.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vA.jsx)(QX.f, {
            onClick: wK,
            children: iK("socialBar:social")
          })
        })]
      })
    }

    function VU(KK) {
      let {
        className: wK,
        text: iK,
        ConfirmButton: aK,
        confirmLabel: AK,
        canConfirm: XK,
        send: VK,
        done: rK,
        t: QK
      } = KK;
      const WK = (0, pK.useRef)(null);
      bQ(WK);
      const UK = () => {
        rK(null)
      };
      return (0, vA.jsxs)("div", {
        ref: WK,
        tabIndex: -1,
        className: sa()("Baf2IslandForm", wK),
        ...IQ(UK),
        children: [(0, vA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: iK
        }), (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vA.jsx)(aK, {
            disabled: !XK,
            onClick: () => {
              XK && rK(VK())
            },
            children: AK
          }), (0, vA.jsx)(QX.f, {
            onClick: UK,
            children: QK(`${BW}islandsCancel`)
          })]
        })]
      })
    }

    function rU(KK) {
      return "hidden" !== KK
    }

    function QU(KK) {
      var wK, iK;
      let {
        card: aK,
        keepOwn: AK,
        blocked: XK,
        maxIslands: VK,
        serverNowMs: rK,
        nowMs: QK,
        actions: WK,
        full: UK,
        waits: vK,
        answered: sK,
        mode: jK,
        setMode: tK,
        pending: RK,
        onSent: cK,
        switchTo: PK,
        leave: uK,
        coopOn: YK,
        openSocial: qK,
        t: gK
      } = KK;
      const IK = qX(),
        LK = aK.baf2IslandActive,
        HK = LK ? null : function(KK, wK) {
          if (KK <= 0) return null;
          const iK = wK - KK;
          if (iK < AA) return [`${lr}islandsPlayedJustNow`];
          if (iK < nr) return [`${lr}islandsPlayedMinutes`, {
            minutes: String(Math.floor(iK / AA))
          }];
          if (iK < Br) return [`${lr}islandsPlayedHours`, {
            hours: String(Math.floor(iK / nr))
          }];
          const pK = Math.floor(iK / Br);
          return 1 === pK ? [`${lr}islandsPlayedDay`] : [`${lr}islandsPlayedDays`, {
            days: String(pK)
          }]
        }(aK.baf2IslandLastPlayedMs, rK),
        hK = void 0 === (NK = aK.baf2IslandItems) ? null : 0 === NK ? [`${lr}islandsItemsNone`] : 1 === NK ? [`${lr}islandsItemsOne`] : [`${lr}islandsItems`, {
          count: String(NK)
        }];
      var NK;
      const bK = function(KK) {
          return KK ? 1 === KK ? [`${lr}islandsWaitingOne`] : [`${lr}islandsWaiting`, {
            count: String(KK)
          }] : null
        }(aK.baf2IslandWaiting),
        CK = aK.baf2IslandUnreadable,
        DK = aK.baf2IslandCoop,
        JK = cQ(aK, WK, AK, UK, YK, XK),
        MK = (0, pK.useRef)(null);
      HQ(null !== jK, MK);
      const OK = () => {
          var KK;
          tK(null), null === (KK = MK.current) || void 0 === KK || KK.focus()
        },
        dK = (KK, wK) => {
          OK(), null !== KK && cK(KK, wK)
        },
        fK = (KK, wK) => gK(`${BW}${KK}`, {
          time: WA(gK, wK)
        });
      return (0, vA.jsxs)("li", {
        ref: MK,
        tabIndex: -1,
        className: sa()("Baf2IslandCard", {
          Active: LK,
          Pending: RK,
          Shared: void 0 !== DK
        }),
        children: [(0, vA.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, vA.jsx)("strong", {
            className: "Baf2IslandName",
            children: aK.baf2IslandName
          }), LK && (0, vA.jsx)("span", {
            className: "Baf2IslandBadge",
            children: gK(`${BW}islandsOnThis`)
          }), DK && (0, vA.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: gK(`${BW}islandsShared`)
          })]
        }), "member" === (null === DK || void 0 === DK ? void 0 : DK.baf2CoopRole) && (0, vA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: sQ(gK, `${BW}islandsSharedBy`, {
            owner: DK.baf2CoopOwner
          })
        }), void 0 !== CK && (0, vA.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: gK("newer" === CK ? `${BW}islandsUnreadable` : `${BW}islandsDamaged`)
        }), "corrupt" === CK && UK && (0, vA.jsx)("p", {
          className: "Baf2IslandStats",
          children: gK(`${BW}islandsDamagedFull`)
        }), void 0 === CK && (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)(DQ, {
            tier: aK.baf2IslandTier,
            t: gK
          }), (0, vA.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, vA.jsx)("span", {
              children: 1 === aK.baf2IslandQuestsDone ? gK(`${BW}islandsQuestsDoneOne`) : gK(`${BW}islandsQuestsDone`, {
                count: String(aK.baf2IslandQuestsDone)
              })
            }), (0, vA.jsx)("span", {
              children: 1 === aK.baf2IslandMachines ? gK(`${BW}islandsMachinesOne`) : gK(`${BW}islandsMachines`, {
                count: String(aK.baf2IslandMachines)
              })
            }), hK && (0, vA.jsx)("span", {
              children: gK(hK[0], hK[1])
            }), bK && (0, vA.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: gK(bK[0], bK[1])
            }), HK && (0, vA.jsx)("span", {
              children: gK(HK[0], HK[1])
            })]
          })]
        }), DK && void 0 === DK.baf2CoopState && "people" !== jK && (0, vA.jsx)(pU, {
          members: DK.baf2CoopMembers,
          t: gK
        }), null === jK && (0, vA.jsx)(aU, {
          card: aK,
          answered: sK,
          nowMs: QK,
          t: gK
        }), JK.note && (0, vA.jsx)(JQ, {
          note: JK.note,
          className: sa()({
            Unreachable: void 0 !== (null === DK || void 0 === DK ? void 0 : DK.baf2CoopState)
          }),
          t: gK
        }), "rename" === jK && (0, vA.jsx)(wU, {
          card: aK,
          canRename: "enabled" === JK.rename,
          done: dK,
          t: gK
        }), "delete" === jK && (0, vA.jsx)(iU, {
          card: aK,
          canDelete: "enabled" === JK.delete,
          done: KK => {
            dK(KK, DK ? "delete" : void 0)
          },
          t: gK
        }), "people" === jK && (0, vA.jsx)(AU, {
          card: aK,
          view: JK,
          blocked: XK,
          maxIslands: VK,
          answered: sK,
          nowMs: QK,
          done: OK,
          openSocial: qK,
          t: gK
        }), "leave" === jK && (0, vA.jsx)(VU, {
          className: "Leave",
          text: sQ(gK, `${BW}islandsLeaveConfirm`, {
            island: aK.baf2IslandName,
            owner: null !== (wK = null === (iK = aK.baf2IslandCoop) || void 0 === iK ? void 0 : iK.baf2CoopOwner) && void 0 !== wK ? wK : ""
          }),
          ConfirmButton: QX.R,
          confirmLabel: gK(`${BW}islandsLeaveYes`),
          canConfirm: "enabled" === JK.leave,
          send: () => KU(IK, aK),
          done: KK => {
            dK(KK, "leave"), null !== KK && LK && uK()
          },
          t: gK
        }), "unshare" === jK && (0, vA.jsx)(VU, {
          className: "Unshare",
          text: sQ(gK, `${BW}islandsStopSharingConfirm`, {
            island: aK.baf2IslandName
          }),
          ConfirmButton: QX.q,
          confirmLabel: gK(`${BW}islandsStopSharing`),
          canConfirm: "enabled" === JK.unshare,
          send: () => IK.sendIslandEdit(iw, {
            baf2CoopAction: "unshare",
            baf2IslandId: aK.baf2IslandId
          }),
          done: KK => {
            dK(KK), null !== KK && uK()
          },
          t: gK
        }), null === jK && !RK && (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": aK.baf2IslandName,
          children: [rU(JK.switch) && (0, vA.jsx)(QX.q, {
            disabled: "enabled" !== JK.switch,
            onClick: PK,
            children: "tryAgain" === JK.switchLabel ? gK(`${BW}islandsTryAgain`) : vK.switch > 0 ? fK("islandsSwitchIn", vK.switch) : gK(`${BW}islandsSwitch`)
          }), rU(JK.rename) && (0, vA.jsx)(QX.f, {
            disabled: "enabled" !== JK.rename,
            onClick: () => {
              tK("rename")
            },
            children: gK(`${BW}islandsRename`)
          }), rU(JK.people) && (0, vA.jsx)(QX.f, {
            disabled: "enabled" !== JK.people,
            onClick: () => {
              tK("people")
            },
            children: gK("players" === JK.peopleLabel ? `${BW}islandsPlayersButton` : `${BW}islandsInviteButton`)
          }), rU(JK.unshare) && (0, vA.jsx)(QX.f, {
            disabled: "enabled" !== JK.unshare,
            onClick: () => {
              tK("unshare")
            },
            children: gK(`${BW}islandsStopSharing`)
          }), rU(JK.dismiss) && (0, vA.jsx)(QX.f, {
            disabled: "enabled" !== JK.dismiss,
            onClick: () => {
              cK(KU(IK, aK), "dismiss"), LK && uK()
            },
            children: gK(`${BW}islandsDismiss`)
          }), rU(JK.leave) && (0, vA.jsx)(QX.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== JK.leave,
            onClick: () => {
              tK("leave")
            },
            children: LK && vK.switch > 0 ? fK("islandsLeaveIn", vK.switch) : gK(`${BW}islandsLeave`)
          }), rU(JK.delete) && (0, vA.jsx)(QX.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== JK.delete,
            onClick: () => {
              tK("delete")
            },
            children: vK.change > 0 && JK.deleteWaits ? fK("islandsDeleteIn", vK.change) : gK(`${BW}islandsDelete`)
          })]
        })]
      })
    }
    const WU = "buildAFactory2Game:";

    function UU(KK) {
      let {
        invite: wK,
        actions: iK,
        full: aK,
        maxIslands: AK,
        waitSeconds: XK,
        focus: VK,
        focused: rK,
        join: QK,
        decline: WK,
        t: UK
      } = KK;
      const [vK, sK] = (0, pK.useState)(!1), jK = (0, pK.useRef)(null);
      HQ(vK, jK), (0, pK.useEffect)((() => {
        var KK;
        VK && (sK(!0), null === (KK = jK.current) || void 0 === KK || KK.focus(), rK())
      }), [VK, rK]);
      const tK = function(KK, wK, iK, pK, aK) {
          return iK ? {
            join: !1,
            note: {
              key: `${lr}islandsJoinTooMany`,
              params: {
                max: String(pK)
              }
            }
          } : KK.baf2InvitePlayers >= aK ? {
            join: !1,
            note: {
              key: `${lr}islandsJoinFull`
            }
          } : {
            join: wK.switch,
            note: null
          }
        }(wK, iK, aK, AK, 10),
        RK = wK.baf2InviteIsland,
        cK = wK.baf2InvitePlayers,
        PK = () => {
          var KK;
          sK(!1), null === (KK = jK.current) || void 0 === KK || KK.focus()
        },
        uK = XK > 0 && null === tK.note ? UK(`${WU}islandsJoinIn`, {
          time: WA(UK, XK)
        }) : UK(`${WU}islandsJoin`);
      return (0, vA.jsxs)("li", {
        ref: jK,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...vK ? IQ(PK) : {},
        children: [(0, vA.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, vA.jsx)("strong", {
            className: "Baf2IslandName",
            children: RK
          })
        }), (0, vA.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: sQ(UK, `${WU}islandsInvitedBy`, {
            owner: wK.baf2InviteOwner
          })
        }), (0, vA.jsx)(DQ, {
          tier: wK.baf2InviteTier,
          t: UK
        }), (0, vA.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, vA.jsx)("span", {
            children: 1 === cK ? UK(`${WU}islandsPlayersCountOne`) : UK(`${WU}islandsPlayersCount`, {
              count: String(cK)
            })
          })
        }), tK.note && (0, vA.jsx)(JQ, {
          note: tK.note,
          t: UK
        }), vK && (0, vA.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: sQ(UK, `${WU}islandsJoinConfirm`, {
            island: RK
          })
        }), !vK && (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": RK,
          children: [(0, vA.jsx)(QX.q, {
            disabled: !tK.join,
            onClick: () => {
              var KK;
              sK(!0), null === (KK = jK.current) || void 0 === KK || KK.focus()
            },
            children: uK
          }), (0, vA.jsx)(QX.f, {
            onClick: WK,
            children: UK(`${WU}islandsDecline`)
          })]
        }), vK && (0, vA.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vA.jsx)(QX.q, {
            disabled: !tK.join,
            onClick: QK,
            children: UK(`${WU}islandsJoinYes`)
          }), (0, vA.jsx)(QX.f, {
            onClick: PK,
            children: UK(`${WU}islandsCancel`)
          })]
        })]
      })
    }

    function vU(KK) {
      let {
        invites: wK,
        actions: iK,
        full: pK,
        maxIslands: aK,
        waitSeconds: AK,
        focus: XK,
        focused: VK,
        leave: rK,
        declined: QK,
        t: WK
      } = KK;
      const UK = qX();
      return (0, vA.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, vA.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: WK(`${WU}islandsInvitesTitle`)
        }), (0, vA.jsx)("ul", {
          className: "Baf2IslandCards",
          children: wK.map((KK => {
            const wK = KK.baf2InviteId;
            return (0, vA.jsx)(UU, {
              invite: KK,
              actions: iK,
              full: pK,
              maxIslands: aK,
              waitSeconds: AK,
              focus: XK === wK,
              focused: VK,
              join: () => {
                UK.send(iw, {
                  baf2CoopAction: "accept",
                  baf2InviteId: wK
                }), rK()
              },
              decline: () => {
                UK.send(iw, {
                  baf2CoopAction: "decline",
                  baf2InviteId: wK
                }), QK(wK)
              },
              t: WK
            }, wK)
          }))
        })]
      })
    }
    const sU = "buildAFactory2Game:";

    function jU(KK) {
      let {
        cards: wK,
        activeName: iK,
        canStart: aK,
        waitSeconds: AK,
        leave: XK,
        t: VK
      } = KK;
      const rK = qX(),
        [QK, WK] = (0, pK.useState)(!1),
        [UK, vK] = (0, pK.useState)(""),
        sK = (0, pK.useRef)(null);
      HQ(QK, sK), (0, pK.useEffect)((() => {
        var KK;
        QK && (null === (KK = sK.current) || void 0 === KK || KK.focus())
      }), [QK]);
      const jK = pQ(wK),
        tK = wQ(UK),
        RK = iQ(tK),
        cK = () => {
          aK && !RK && (rK.send(ww, {
            baf2IslandsAction: "new",
            baf2IslandName: tK === jK ? "" : tK
          }), XK())
        },
        PK = () => {
          var KK;
          WK(!1), null === (KK = sK.current) || void 0 === KK || KK.focus()
        };
      return (0, vA.jsxs)("li", {
        ref: sK,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...QK ? IQ(PK) : {},
        children: [(0, vA.jsx)("strong", {
          className: "Baf2IslandName",
          children: VK(`${sU}islandsNewTitle`)
        }), !QK && (0, vA.jsx)("p", {
          className: "Baf2IslandStats",
          children: VK(`${sU}islandsNewNote`)
        }), QK && (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: sQ(VK, `${sU}islandsNewConfirm`, {
              name: iK
            })
          }), (0, vA.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [VK(`${sU}islandsNewNameLabel`), (0, vA.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: UK,
              placeholder: jK,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: LQ,
              onChange: KK => {
                vK(KK.target.value)
              },
              ...gQ(cK, PK)
            })]
          }), RK && (0, vA.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: VK(`${sU}islandsNameReserved`)
          })]
        }), (0, vA.jsxs)("div", {
          className: sa()("Baf2IslandButtons", {
            Stacked: QK
          }),
          children: [(0, vA.jsx)(QX.q, {
            disabled: !aK || QK && RK,
            onClick: () => {
              if (!QK) return vK(jK), void WK(!0);
              cK()
            },
            children: AK > 0 ? VK(`${sU}islandsNewIn`, {
              time: WA(VK, AK)
            }) : VK(QK ? `${sU}islandsNewConfirmButton` : `${sU}islandsNew`)
          }), QK && (0, vA.jsx)(QX.f, {
            onClick: PK,
            children: VK(`${sU}islandsCancel`)
          })]
        })]
      })
    }

    function tU(KK) {
      var wK, iK;
      let {
        message: aK,
        arrivedAtMs: AK,
        close: XK,
        leave: VK,
        openSocial: rK
      } = KK;
      const QK = qX(),
        {
          t: WK
        } = (0, ca.C)(),
        UK = CQ(1e3),
        [vK, sK] = (0, pK.useState)(null),
        [jK, tK] = (0, pK.useState)(new Map),
        [RK, cK] = (0, pK.useState)(new Set),
        PK = aK.baf2IslandCards,
        uK = function(KK, wK, iK, pK) {
          return (null !== KK && void 0 !== KK ? KK : []).filter((KK => wK + KK.baf2InviteLeftMs > iK && !pK.has(KK.baf2InviteId)))
        }(aK.baf2IslandsInvites, AK, UK, RK),
        YK = uK.map((KK => KK.baf2InviteId)).join(" "),
        qK = (0, pK.useRef)(null),
        gK = hQ(qK);
      NQ(), (0, pK.useEffect)((() => {
        var KK, wK;
        null !== (KK = qK.current) && void 0 !== KK && KK.contains(document.activeElement) || (null === (wK = qK.current) || void 0 === wK || wK.focus())
      }), [aK, YK]), (0, pK.useEffect)((() => {
        tK((KK => function(KK, wK, iK, pK) {
          const aK = new Map;
          for (const AK of wK) {
            const wK = KK.get(AK.baf2IslandId);
            wK && (void 0 !== wK.untilGone || pK < wK.answer) && WQ(wK, AK, iK) && aK.set(AK.baf2IslandId, wK)
          }
          return aK.size === KK.size ? KK : aK
        }(KK, aK.baf2IslandCards, Date.now(), aK.baf2IslandsAnswered)))
      }), [aK]);
      const IK = KQ(AK, aK.baf2IslandsWaitMs, UK),
        LK = aK.baf2IslandsBlocked,
        HK = VQ(LK, IK),
        hK = function(KK, wK) {
          const iK = VQ(KK, 0);
          return {
            switch: iK.switch ? wK : 0,
            change: iK.change ? wK : 0
          }
        }(LK, IK),
        NK = PK.length >= aK.baf2IslandsMax,
        bK = PK.length > 0,
        CK = function(KK, wK, iK) {
          return KK + Math.max(0, iK - wK)
        }(aK.baf2IslandsNowMs, AK, UK),
        DK = null !== (wK = null === (iK = PK.find((KK => KK.baf2IslandActive))) || void 0 === iK ? void 0 : iK.baf2IslandName) && void 0 !== wK ? wK : "",
        JK = function(KK) {
          const wK = KK.filter(RQ).length;
          return wK <= 1 && wK < KK.length
        }(PK),
        MK = !0 === aK.baf2IslandsCoop,
        OK = function(KK, wK) {
          const iK = KK.find((KK => KK.baf2IslandActive)),
            pK = null === iK || void 0 === iK ? void 0 : iK.baf2IslandCoop;
          return iK && "member" === (null === pK || void 0 === pK ? void 0 : pK.baf2CoopRole) ? {
            key: `${lr}islandsKeepOwnMember`,
            names: {
              owner: pK.baf2CoopOwner,
              island: iK.baf2IslandName
            }
          } : {
            key: wK ? `${lr}islandsKeepOwn` : `${lr}islandsKeepOwnSolo`
          }
        }(PK, MK),
        [dK, fK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        void 0 !== aK.baf2IslandsFocusInvite && fK(aK.baf2IslandsFocusInvite)
      }), [aK]);
      const eK = (0, pK.useCallback)((() => {
          fK(null)
        }), []),
        oK = vK ? PK.find((KK => KK.baf2IslandId === vK.id)) : void 0,
        FK = vK && oK && "hidden" !== cQ(oK, HK, JK, NK, MK, LK)[vK.mode] ? vK : null;
      return (0, vA.jsx)(rX.b, {
        close: XK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vA.jsxs)("section", {
          ref: qK,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: gK ? {
            marginTop: `${gK.marginTop}px`,
            maxHeight: `${gK.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: WK(`${sU}islandsTitle`)
              }), bK && (0, vA.jsx)("p", {
                children: WK(`${sU}islandsSubtitle`, {
                  count: String(PK.length),
                  max: String(aK.baf2IslandsMax)
                })
              })]
            }), (0, vA.jsx)(QX.j, {
              ariaLabel: WK(`${sU}islandsClose`),
              onClick: XK
            })]
          }), (0, vA.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== LK && (0, vA.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: sQ(WK, aQ(LK, AQ(PK)), {
                island: DK
              })
            }), bK && uK.length > 0 && (0, vA.jsx)(vU, {
              invites: uK,
              actions: HK,
              full: NK,
              maxIslands: aK.baf2IslandsMax,
              waitSeconds: hK.switch,
              focus: dK,
              focused: eK,
              leave: VK,
              declined: KK => {
                cK((wK => new Set(wK).add(KK)))
              },
              t: WK
            }), bK && (0, vA.jsxs)(vA.Fragment, {
              children: [NK && (0, vA.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: WK(`${sU}islandsFull`, {
                  max: String(aK.baf2IslandsMax)
                })
              }), (0, vA.jsx)("p", {
                className: "Baf2IslandsNote",
                children: sQ(WK, OK.key, OK.names)
              }), (0, vA.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [PK.map((KK => {
                  const wK = KK.baf2IslandId;
                  return (0, vA.jsx)(QU, {
                    card: KK,
                    keepOwn: JK,
                    coopOn: MK,
                    openSocial: rK,
                    blocked: LK,
                    maxIslands: aK.baf2IslandsMax,
                    serverNowMs: CK,
                    nowMs: UK,
                    actions: HK,
                    full: NK,
                    waits: hK,
                    answered: aK.baf2IslandsAnswered,
                    mode: (null === FK || void 0 === FK ? void 0 : FK.id) === wK ? FK.mode : null,
                    setMode: KK => {
                      sK(null === KK ? null : {
                        id: wK,
                        mode: KK
                      })
                    },
                    pending: WQ(jK.get(wK), KK, UK),
                    onSent: (iK, pK) => {
                      tK((aK => {
                        const AK = {
                          atMs: Date.now(),
                          from: KK.baf2IslandName,
                          answer: iK
                        };
                        return new Map(aK).set(wK, pK ? {
                          ...AK,
                          untilGone: pK
                        } : AK)
                      }))
                    },
                    leave: VK,
                    switchTo: () => {
                      QK.send(ww, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: wK
                      }), VK()
                    },
                    t: WK
                  }, wK)
                })), !NK && (0, vA.jsx)(jU, {
                  cards: PK,
                  activeName: DK,
                  canStart: HK.change,
                  waitSeconds: hK.change,
                  leave: VK,
                  t: WK
                })]
              })]
            })]
          })]
        })
      })
    }
    var RU = iK(5819);
    const cU = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        Zw: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      PU = Object.keys(cU),
      uU = new Set([...Object.keys(Fw), ...[...Lw.Press.recipes, ...Lw["Wire Mill"].recipes].map((KK => KK.output))]),
      YU = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      qU = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      gU = / Bar$|Alloy$/,
      IU = /Porkchop|Beef|Mutton|Venison|Steak/,
      LU = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const HU = (0, pK.memo)((function(KK) {
      let {
        item: wK,
        name: iK,
        amount: pK,
        selected: aK,
        small: AK,
        onPick: XK
      } = KK;
      return (0, vA.jsxs)("button", {
        type: "button",
        className: sa()("Baf2TermTile", {
          On: aK,
          Small: AK
        }),
        "aria-label": `${iK}: ${pK}`,
        "aria-pressed": aK,
        onClick: () => {
          XK(wK)
        },
        children: [(0, vA.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2TermCount",
          children: rA(pK, 1e4)
        }), !AK && (0, vA.jsx)("span", {
          className: "Baf2TermName",
          children: iK
        })]
      })
    }));

    function hU(KK) {
      let {
        store: wK,
        close: iK,
        send: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), {
        isTouchScreen: XK
      } = (0, ra.t)(["isTouchScreen"]);
      ! function(KK) {
        const [wK, iK] = (0, pK.useState)(KK.version);
        (0, pK.useEffect)((() => (iK(KK.version), KK.subscribe((() => {
          iK(KK.version)
        })))), [KK])
      }(wK);
      const [VK, rK] = (0, pK.useState)("all"), [QK, WK] = (0, pK.useState)(!1), [UK, vK] = (0, pK.useState)(""), [sK, jK] = (0, pK.useState)(""), [tK, RK] = (0, pK.useState)(null), [cK, PK] = (0, pK.useState)(!1), [uK, YK, qK] = function() {
        const KK = (0, pK.useRef)(null),
          [wK, iK] = (0, pK.useState)(!1),
          aK = () => {
            const wK = KK.current;
            iK(null !== wK && wK.scrollLeft + wK.clientWidth < wK.scrollWidth - 1)
          };
        return (0, pK.useEffect)(aK), (0, pK.useEffect)((() => {
          const wK = KK.current;
          if (!wK) return;
          const iK = new ResizeObserver(aK);
          return iK.observe(wK), () => {
            iK.disconnect()
          }
        }), []), [KK, wK, aK]
      }(), gK = (0, pK.useMemo)((() => new Map), [AK]), IK = KK => {
        let wK = gK.get(KK);
        return void 0 === wK && (wK = function(KK, wK) {
          const iK = /^(.+) \((.+)\)$/.exec(KK);
          return iK ? wK(iK[2], iK[1]) : KK
        }((0, Ta.g)(AK, KK), ((KK, wK) => AK("buildAFactory2Game:terminalTileKind", {
          kind: KK,
          base: wK
        }))), gK.set(KK, wK)), wK
      }, LK = wK.isReadOnly(), HK = cK && !LK, hK = wK.recent(), NK = wK.items(), bK = sK.trim().toLowerCase(), CK = HK ? wK.heldItems(tK) : ("recent" === VK ? hK : NK).filter((KK => {
        const wK = IK(KK);
        return ("all" === VK || "recent" === VK || function(KK) {
          return wA(KK) ? "farm" : YU.test(KK) ? "nuclear" : gU.test(KK) ? "bars" : IU.test(KK) ? "farm" : qU.test(KK) ? "Zw" : uU.has(KK) ? "parts" : LU.test(KK) ? "farm" : "other"
        }(KK) === VK) && ("" === bK || wK.toLowerCase().includes(bK)) && ("" === UK || wK.toUpperCase().startsWith(UK))
      })), DK = new Set(NK.map((KK => IK(KK).charAt(0).toUpperCase()))), JK = KK => HK ? wK.heldAmount(KK) : wK.amount(KK), MK = !HK && "recent" !== VK && hK.length > 0, OK = function(KK, wK) {
        return null !== KK && wK.includes(KK) ? KK : null
      }(tK, MK ? [...CK, ...hK] : CK), dK = null === OK ? 0 : wK.amount(OK), fK = null === OK ? 0 : JK(OK), eK = (0, pK.useCallback)((KK => {
        RK((wK => wK === KK ? null : KK))
      }), []), oK = KK => fK > 0 || HK && null === OK && "fill" === KK && CK.length > 0, FK = HK ? [
        ["one", AK("buildAFactory2Game:terminalStoreOne")],
        ["stack", AK("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", AK(null === OK ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", AK("buildAFactory2Game:terminalTakeOne")],
        ["stack", AK("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", AK("buildAFactory2Game:terminalFill")]
      ], ZK = HK ? AK("buildAFactory2Game:terminalStoreEmpty") : "" !== UK ? AK("buildAFactory2Game:terminalEmptyLetter", {
        letter: UK
      }) : "" !== bK ? AK("buildAFactory2Game:terminalEmptySearch", {
        query: sK
      }) : AK("buildAFactory2Game:terminalEmpty");
      return (0, vA.jsx)(rX.b, {
        close: iK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              children: [(0, vA.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: AK(wK.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, vA.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, vA.jsx)("span", {
                  className: sa()({
                    Off: HK
                  }),
                  children: AK("buildAFactory2Game:terminalSubtitle", {
                    count: String(wK.siloCount())
                  })
                }), !LK && (0, vA.jsx)("span", {
                  className: sa()({
                    Off: !HK
                  }),
                  children: AK("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !LK && (0, vA.jsx)(RU.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: AK("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: AK("buildAFactory2Game:terminalModeStore")
              }],
              value: HK ? "store" : "take",
              onChange: KK => {
                PK("store" === KK), RK(null)
              },
              ariaLabel: AK("buildAFactory2Game:terminalModes")
            }), (0, vA.jsx)(QX.j, {
              onClick: iK
            })]
          }), (0, vA.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, vA.jsxs)("div", {
              className: sa()("Baf2TermTools", {
                Hidden: HK
              }),
              children: [(0, vA.jsx)("div", {
                ref: uK,
                className: sa()("Baf2TermChips", {
                  MoreRight: YK
                }),
                onScroll: qK,
                children: QK ? (0, vA.jsxs)(vA.Fragment, {
                  children: [(0, vA.jsx)("button", {
                    type: "button",
                    "aria-label": AK("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      WK(!1), vK("")
                    },
                    children: "\u2190"
                  }), [...DK].sort().map((KK => (0, vA.jsx)("button", {
                    type: "button",
                    className: sa()({
                      On: UK === KK
                    }),
                    onClick: () => {
                      vK(UK === KK ? "" : KK)
                    },
                    children: KK
                  }, KK)))]
                }) : (0, vA.jsxs)(vA.Fragment, {
                  children: [(0, vA.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      WK(!0)
                    },
                    children: AK("buildAFactory2Game:terminalLetters")
                  }), PU.map((KK => (0, vA.jsx)("button", {
                    type: "button",
                    className: sa()({
                      On: VK === KK
                    }),
                    onClick: () => {
                      rK(KK)
                    },
                    children: AK(cU[KK])
                  }, KK)))]
                })
              }), !XK && (0, vA.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: sK,
                placeholder: AK("buildAFactory2Game:terminalSearch"),
                "aria-label": AK("buildAFactory2Game:terminalSearch"),
                onChange: KK => {
                  jK(KK.target.value)
                },
                onKeyDown: KK => {
                  KK.stopPropagation()
                }
              }), (0, vA.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": AK("buildAFactory2Game:terminalResort"),
                title: AK("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  wK.resort()
                },
                children: "\u21c5"
              })]
            }), MK && (0, vA.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, vA.jsx)("span", {
                children: AK(cU.recent)
              }), hK.map((KK => (0, vA.jsx)(HU, {
                item: KK,
                name: IK(KK),
                amount: wK.amount(KK),
                selected: OK === KK,
                small: !0,
                onPick: eK
              }, KK)))]
            }), (0, vA.jsx)("div", {
              className: "Baf2TermTiles",
              children: CK.length > 0 ? CK.map((KK => (0, vA.jsx)(HU, {
                item: KK,
                name: IK(KK),
                amount: JK(KK),
                selected: OK === KK,
                onPick: eK
              }, KK))) : (0, vA.jsx)("p", {
                className: "Baf2TermEmpty",
                children: ZK
              })
            }), (0, vA.jsxs)("div", {
              className: sa()("Baf2TermActions", {
                Hidden: HK && 0 === CK.length
              }),
              children: [(0, vA.jsx)("span", {
                className: "Baf2TermPicked",
                children: LK ? (0, vA.jsxs)(vA.Fragment, {
                  children: [null !== OK && dK > 0 ? IK(OK) : AK("buildAFactory2Game:terminalVisiting"), (0, vA.jsx)("small", {
                    children: AK("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== OK ? (0, vA.jsxs)(vA.Fragment, {
                  children: [IK(OK), (0, vA.jsx)("small", {
                    children: AK("buildAFactory2Game:terminalStored", {
                      amount: dK.toLocaleString()
                    })
                  })]
                }) : AK(HK ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !LK && FK.map((KK => {
                let [iK, pK] = KK;
                const AK = "fill" === iK ? QX.k : QX.f;
                return (0, vA.jsx)(AK, {
                  className: "Baf2TermTake",
                  disabled: !oK(iK),
                  onClick: () => {
                    (KK => {
                      oK(KK) && aK(null === OK ? wK.putAll() : HK ? wK.put(KK, OK) : wK.take(KK, OK))
                    })(iK)
                  },
                  children: pK
                }, iK)
              }))]
            })]
          })]
        })
      })
    }

    function NU(KK) {
      let {
        kind: wK,
        icon: iK,
        label: pK,
        number: aK,
        preview: AK,
        note: XK,
        tone: VK = null,
        share: rK,
        onExplain: QK
      } = KK;
      return (0, vA.jsxs)("button", {
        type: "button",
        className: sa()("NxLane", wK, {
          Warn: "warn" === VK,
          Danger: "danger" === VK
        }),
        onClick: QK,
        children: [(0, vA.jsxs)("span", {
          className: "NxLaneHead",
          children: [iK, (0, vA.jsx)("span", {
            className: "NxLaneLabel",
            children: pK
          })]
        }), (0, vA.jsxs)("span", {
          className: "NxLaneNum",
          children: [aK, AK && (0, vA.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", AK]
          })]
        }), (0, vA.jsx)("span", {
          className: "NxLaneNote",
          children: XK
        }), void 0 !== rK && (0, vA.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, rK)) + "%"
          }
        })]
      })
    }

    function bU(KK) {
      let {
        kind: wK,
        step: iK,
        short: pK,
        planned: aK
      } = KK;
      return (0, vA.jsx)("i", {
        className: sa()("NxPipe", wK, `Step${iK}`, {
          Short: pK,
          Planned: aK
        }),
        "aria-hidden": "true"
      })
    }

    function CU(KK) {
      let {
        max: wK,
        bands: iK,
        ticks: pK,
        now: aK,
        settle: AK,
        settleTone: XK,
        onExplain: VK
      } = KK;
      const rK = KK => Math.max(0, Math.min(wK, KK)) / wK * 100 + "%";
      let QK = 0;
      return (0, vA.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: VK,
        children: [(0, vA.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [iK.map((KK => {
            const wK = {
              bottom: rK(QK),
              height: `calc(${rK(KK.upTo)} - ${rK(QK)})`
            };
            return QK = KK.upTo, (0, vA.jsx)("i", {
              className: sa()("NxGaugeBand", KK.kind),
              style: wK
            }, KK.kind)
          })), null !== aK && (0, vA.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: rK(aK)
            }
          }), void 0 !== AK && null !== AK && (0, vA.jsx)("i", {
            className: sa()("NxGaugeSettle", {
              Bad: "bad" === XK
            }),
            style: {
              bottom: rK(AK)
            }
          })]
        }), (0, vA.jsx)("span", {
          className: "NxGaugeTicks",
          children: pK.map((KK => (0, vA.jsx)("small", {
            style: {
              bottom: rK(KK)
            },
            children: KK
          }, KK)))
        })]
      })
    }

    function DU(KK) {
      const [wK, iK] = (0, pK.useState)(null), [aK, AK] = (0, pK.useState)((() => {
        try {
          return null === window.localStorage.getItem(KK)
        } catch {
          return !1
        }
      })), XK = (0, pK.useRef)(null);
      (0, pK.useEffect)((() => () => {
        null !== XK.current && clearTimeout(XK.current)
      }), []);
      const VK = (0, pK.useCallback)((wK => {
          iK(wK), AK(!1);
          try {
            window.localStorage.setItem(KK, "1")
          } catch {}
          null !== XK.current && clearTimeout(XK.current), XK.current = setTimeout((() => {
            XK.current = null, iK(null)
          }), 5e3)
        }), [KK]),
        rK = (0, pK.useCallback)(((wK, iK) => {
          const pK = `${KK}:${wK}`;
          try {
            if (null !== window.localStorage.getItem(pK)) return;
            window.localStorage.setItem(pK, "1")
          } catch {
            return
          }
          VK(iK)
        }), [VK, KK]);
      return {
        explained: wK,
        hinting: aK,
        explain: VK,
        explainOnce: rK
      }
    }

    function JU(KK) {
      let {
        text: wK,
        tone: iK,
        explained: pK
      } = KK;
      return (0, vA.jsxs)("p", {
        className: sa()("NxStatus", null === pK ? iK : "Explain"),
        "aria-live": "polite",
        children: [null !== pK && (0, vA.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== pK && void 0 !== pK ? pK : wK]
      })
    }
    const MU = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function OU(KK, wK) {
      const iK = Number(KK[wK]);
      return 1 === iK || 2 === iK || 3 === iK ? iK : 0
    }

    function dU(KK) {
      return !!ar("reactor", KK.baf2RxNeed) || void 0 !== KK.baf2RxLayout && KK.baf2RxNeed.some((KK => {
        let [wK, iK] = KK;
        return iK > 0 && MU.includes(wK)
      }))
    }
    const fU = "buildAFactory2Game:";

    function eU(KK) {
      let {
        status: wK,
        store: iK,
        busy: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)();
      return function(KK) {
        return 0 !== (KK.baf2RxFlags & fK) && (!KK.baf2RxFormed || void 0 !== KK.baf2RxLayout)
      }(wK) ? (0, vA.jsx)(QX.k, {
        disabled: !dU(wK) || pK,
        onClick: () => {
          iK.tap("fill", (() => {
            iK.send("fill")
          }))
        },
        children: aK(void 0 !== wK.baf2RxLayout ? `${fU}rxFillLayout` : `${fU}rxFill`)
      }) : null
    }

    function oU(KK) {
      let {
        status: wK,
        store: iK,
        readOnly: aK,
        bare: AK = !1
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), VK = wK.baf2RxLayout, [rK, QK, WK] = wK.baf2RxDims, UK = (0, pK.useMemo)((() => {
        if (void 0 === VK) return 0;
        const KK = Uint8Array.from(VK, ((KK, wK) => OU(VK, wK)));
        return dV([rK - 2, QK - 2, WK - 2], KK).max
      }), [VK, rK, QK, WK]);
      return void 0 === VK ? null : (0, vA.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!AK && (0, vA.jsx)("span", {
          className: "Baf2RxHint",
          children: XK(`${fU}rxLayoutLine`, {
            amount: Ur(UK)
          })
        }), !aK && (0, vA.jsx)(QX.f, {
          onClick: () => {
            iK.send("layout", 0)
          },
          children: XK(`${fU}rxLayoutHide`)
        })]
      })
    }
    const FU = "buildAFactory2Game:",
      ZU = {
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

    function xU(KK) {
      let {
        id: wK,
        title: iK,
        body: pK,
        bodyParams: aK,
        yes: AK,
        cancel: XK,
        confirm: VK
      } = KK;
      const {
        t: rK
      } = (0, ca.C)();
      return (0, vA.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": wK,
        children: [(0, vA.jsx)("h3", {
          id: wK,
          children: rK(iK)
        }), (0, vA.jsx)("p", {
          children: rK(pK, aK)
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, vA.jsx)(QX.h, {
            onClick: XK,
            children: rK(`${FU}rxCancel`)
          }), (0, vA.jsx)(QX.R, {
            onClick: VK,
            children: rK(AK)
          })]
        })]
      })
    }

    function yU(KK) {
      const [wK, iK] = (0, pK.useState)((() => KK.get()));
      return (0, pK.useEffect)((() => (iK(KK.get()), KK.subscribe((() => {
        iK(KK.get())
      })))), [KK]), wK
    }

    function zU(KK) {
      let {
        kind: wK,
        cap: iK,
        busy: aK = !1,
        whyNot: AK = null,
        apart: XK
      } = KK;
      const {
        t: VK
      } = (0, ca.C)(), [rK, QK] = (0, pK.useState)(!1), WK = null !== AK, UK = (0, pK.useRef)(null);
      if ((0, pK.useEffect)((() => {
          WK && QK(!1)
        }), [WK]), (0, pK.useLayoutEffect)((() => {
          var KK;
          const wK = null === (KK = UK.current) || void 0 === KK ? void 0 : KK.firstElementChild;
          WK ? null === wK || void 0 === wK || wK.setAttribute("aria-disabled", "true") : aK || null === wK || void 0 === wK || wK.removeAttribute("aria-disabled")
        })), !rK || WK) return (0, vA.jsx)("span", {
        ref: UK,
        className: "Baf2RxApartWrap",
        children: (0, vA.jsx)(QX.h, {
          disabled: aK,
          className: sa()({
            Baf2RxNotYet: WK
          }),
          onClick: () => {
            AK ? AK() : QK(!0)
          },
          children: VK(`${FU}rxApart`)
        })
      });
      const vK = "battery" === wK,
        sK = void 0 === iK ? `${FU}batApartConfirmBodyPlan` : `${FU}batApartConfirmBody`;
      return (0, vA.jsx)(xU, {
        id: `baf2ApartTitle_${wK}`,
        title: vK ? `${FU}batApartConfirmTitle` : `${FU}rxApartConfirmTitle`,
        body: vK ? sK : `${FU}rxApartConfirmBody`,
        bodyParams: void 0 === iK ? void 0 : {
          cap: iK
        },
        yes: `${FU}rxApart`,
        cancel: () => {
          QK(!1)
        },
        confirm: () => {
          QK(!1), XK()
        }
      })
    }

    function SU(KK) {
      let {
        mood: wK,
        big: iK
      } = KK;
      const pK = ZU[wK],
        aK = [];
      return pK.rows.forEach(((KK, wK) => {
        for (let iK = 0; iK < KK.length; iK++) "." !== KK[iK] && aK.push((0, vA.jsx)("rect", {
          x: iK + 1,
          y: wK + 1,
          width: 1,
          height: 1,
          fill: "w" === KK[iK] ? "#8fd3ff" : pK.colour
        }, `${iK},${wK}`))
      })), (0, vA.jsxs)("svg", {
        className: sa()("Baf2RxFace", {
          Big: iK,
          Alarm: "alarm" === wK
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, vA.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, vA.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), aK]
      })
    }

    function mU(KK) {
      return VA(KK, "+").replace("+", "")
    }

    function TU(KK) {
      let {
        kind: wK,
        dims: iK,
        cap: pK,
        disabled: aK,
        compact: AK,
        resize: XK
      } = KK;
      const {
        t: VK
      } = (0, ca.C)(), {
        min: rK,
        max: QK
      } = Ji(wK), WK = Math.min(pK, QK), UK = [`${FU}rxWide`, `${FU}rxTall`, `${FU}rxDeep`], vK = {
        w: String(iK[0]),
        h: String(iK[1]),
        d: String(iK[2]),
        blocks: String(Wr(wK, iK))
      };
      return (0, vA.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, vA.jsx)("div", {
          className: "Baf2RxSteppers",
          children: iK.map(((KK, wK) => {
            const AK = pK => {
                const aK = [iK[0], iK[1], iK[2]];
                aK[wK] = KK + pK, XK(aK)
              },
              vK = KK >= WK;
            return (0, vA.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, vA.jsx)("button", {
                type: "button",
                "aria-label": VK(`${FU}rxSmaller`),
                disabled: aK || KK <= rK,
                onClick: () => {
                  AK(-1)
                },
                children: "\u2212"
              }), (0, vA.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [KK, (0, vA.jsx)("small", {
                  children: VK(UK[wK])
                })]
              }), (0, vA.jsx)("button", {
                type: "button",
                "aria-label": VK(`${FU}rxBigger`),
                disabled: aK || vK,
                onClick: () => {
                  AK(1)
                },
                children: vK && pK < QK ? "\ud83d\udd12" : "+"
              })]
            }, UK[wK])
          }))
        }), !AK && (0, vA.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === wK ? VK(`${FU}rxSizeLine`, {
            ...vK,
            water: String(Qr(iK))
          }) : VK(`${FU}batSizeLine`, vK)
        })]
      })
    }

    function GU(KK) {
      let {
        on: wK,
        label: iK,
        disabled: pK,
        locked: aK,
        pending: AK,
        toggle: XK
      } = KK;
      return (0, vA.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": wK,
        disabled: pK,
        "aria-disabled": aK || void 0,
        className: sa()("Baf2RxSwitch", {
          On: wK,
          Locked: aK,
          Pending: AK
        }),
        onClick: XK,
        children: [(0, vA.jsx)("span", {
          className: "Baf2RxKnob"
        }), iK]
      })
    }
    const EU = "buildAFactory2Game:",
      kU = .95;

    function lU(KK, wK) {
      return 0 !== (KK.baf2RxFlags & wK)
    }

    function nU(KK) {
      return "cryo" === KK ? Aw.q : Aw.s
    }

    function BU(KK) {
      var wK, iK, pK, aK, AK, XK, VK, rK, QK;
      return KK.baf2RxCryo ? {
        hv: "cryo",
        usePerS: null !== (aK = KK.baf2RxCryoUse) && void 0 !== aK ? aK : 0,
        needPerS: null !== (AK = KK.baf2RxCryoNeed) && void 0 !== AK ? AK : 0,
        inPerS: null !== (XK = KK.baf2RxCryoIn) && void 0 !== XK ? XK : 0,
        stored: null !== (VK = KK.baf2RxCryoStored) && void 0 !== VK ? VK : 0,
        makersShort: null !== (rK = KK.baf2RxMixersShort) && void 0 !== rK ? rK : 0,
        waterBeside: null !== (QK = KK.baf2RxWaterUse) && void 0 !== QK ? QK : 0,
        pct: KK.baf2RxWater
      } : {
        hv: "water",
        usePerS: null !== (wK = KK.baf2RxWaterUse) && void 0 !== wK ? wK : 0,
        needPerS: null !== (iK = KK.baf2RxWaterNeed) && void 0 !== iK ? iK : 0,
        inPerS: KK.baf2RxWaterIn,
        stored: KK.baf2RxWaterStored,
        makersShort: null !== (pK = KK.baf2RxCondensersShort) && void 0 !== pK ? pK : 0,
        waterBeside: 0,
        pct: KK.baf2RxWater
      }
    }

    function Kv(KK) {
      const wK = "running" === KK.baf2RxState || "idle" === KK.baf2RxState;
      return KK.baf2RxFormed && KK.baf2RxTarget !== KK.baf2RxThrottle && wK ? wv(KK, KK.baf2RxTarget) : null
    }

    function wv(KK, wK) {
      const [iK, pK, aK, , , , AK, , XK] = KK.baf2RxStats, VK = lU(KK, OK), rK = BU(KK), QK = rK.pct / 100, {
        gen: WK,
        out: UK,
        load: vK
      } = function(KK, wK, iK, pK) {
        const aK = iK ? NV : 1,
          AK = Math.min(KK.fuelHeat * aK * Math.max(0, Math.min(1, wK)), KK.size * aK);
        return {
          gen: AK,
          out: AK,
          load: TV(AK, KK.cooling, pK)
        }
      }({
        fuelHeat: iK,
        cooling: pK,
        size: aK
      }, wK / 100, VK, QK), sK = EV(AK || OV(...KK.baf2RxDims)), jK = KK.baf2RxHeat, tK = Math.abs(vK - jK), RK = function(KK, wK, iK, pK) {
        let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Aw.s;
        const AK = iK ? NV : 1,
          XK = Math.min(KK.fuelHeat * AK * wK / 100, KK.size * AK),
          VK = XK,
          rK = KK.fuelHeat * AK,
          QK = KK.cooling * mV(pK.pct / 100),
          WK = rK > 0 && QK < KK.size * AK ? Math.floor(100 * QK / rK) : 100,
          UK = XK * aK - pK.inPerS;
        return {
          out: VK,
          hotAbove: WK >= 100 ? null : Math.max(0, WK),
          waterSecs: pK.pct >= 100 && UK > 1e-6 ? Math.max(0, pK.stored) / UK : null
        }
      }({
        fuelHeat: iK,
        cooling: pK,
        size: aK
      }, wK, VK, {
        pct: rK.pct,
        inPerS: rK.inPerS,
        stored: rK.stored
      }, nU(rK.hv));
      return {
        pct: wK,
        out: UK,
        coolPerS: WK * nU(rK.hv),
        pelletsPerMin: XK > 0 ? UK / XK * 60 : 0,
        settle: vK,
        settleS: tK > 2 ? sK * Math.log(tK / 2) : 0,
        overheatS: vK > 100 && jK < 100 ? sK * Math.log((vK - jK) / (vK - 100)) : null,
        hotAbove: RK.hotAbove,
        coolantSecs: RK.waterSecs
      }
    }

    function iv(KK) {
      return KK.baf2RxThrottle <= 0 && "running" !== KK.baf2RxState ? 0 : wv(KK, KK.baf2RxTarget).pelletsPerMin / 60
    }

    function pv(KK, wK) {
      if (KK <= 0 || wK <= 0) return 0;
      const iK = KK / wK;
      return iK < .25 ? 1 : iK < .5 ? 2 : iK < .8 ? 3 : 4
    }

    function av(KK, wK) {
      const iK = {};
      for (const [pK, aK] of Object.entries(wK.params)) iK[pK] = "time" === pK ? WA(KK, aK) : "amount" === pK ? Ur(aK) : String(Math.round(aK));
      return KK(wK.key, iK)
    }

    function Av(KK, wK) {
      return {
        key: `${EU}${KK}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: wK
      }
    }

    function Xv(KK) {
      var wK;
      const iK = lU(KK, OK),
        pK = "running" === KK.baf2RxState,
        aK = BV(KK),
        AK = KK.baf2RxHeat;
      var XK;
      if (pK && AK > HV) return {
        key: null !== (XK = aK.fix) && void 0 !== XK ? XK : `${EU}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const VK = pK ? wv(KK, KK.baf2RxTarget).coolantSecs : null,
        rK = "cryo" === BU(KK).hv;
      if (null !== VK && VK >= 1 && VK <= 30) return Av(rK ? "rxWarnCryo" : "rxWarnWater", "bad");
      const QK = JV(OV(...KK.baf2RxDims)).waste,
        WK = pK ? Ar(KK, QK, iv(KK)).fullInS : null;
      if (null !== WK && WK <= 120 && KK.baf2RxWaste >= .5 * QK) return Av("rxWarnWaste", "warn");
      if (null !== VK && VK >= 1) return Av(rK ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: VK
      });
      const UK = "noWater" === KK.baf2RxState && AK > HV;
      if (KK.baf2RxDamage >= 1 && !UK) return Av("rxDamagedHeals", "warn", {
        pct: KK.baf2RxDamage
      });
      if (KK.baf2RxCryoCut) return Av("rxFix_cryoCut", "warn");
      const vK = BU(KK);
      if ("noWater" === KK.baf2RxState && "cryo" === vK.hv) return Av("noWater" === KK.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const sK = aK.fix === `${EU}rxFix_scramCool` || "idle" === KK.baf2RxState && KK.baf2RxTarget <= 0;
      if (sK && KK.baf2RxFuel <= 0) return Av("rxFix_noFuel", "warn");
      if (sK && KK.baf2RxWaterIn <= 0 && (null !== (wK = KK.baf2RxCryoIn) && void 0 !== wK ? wK : 0) <= 0) return Av("rxFix_noWater", "warn");
      const jK = aK.fix === `${EU}rxFix_scramCool` ? wr(KK) : null;
      if (null !== jK) return {
        key: jK.key,
        params: {
          amount: jK.amount
        },
        tone: "info"
      };
      if ("running" !== KK.baf2RxState && "idle" !== KK.baf2RxState && null !== aK.fix) return {
        key: aK.fix,
        params: {},
        tone: "scram" === KK.baf2RxState ? "info" : UK ? "bad" : "warn"
      };
      var tK;
      if ("idle" === KK.baf2RxState && KK.baf2RxTarget <= 0) return {
        key: null !== (tK = aK.fix) && void 0 !== tK ? tK : `${EU}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const RK = KK.baf2RxCryoStarved;
      if ("cryo" === vK.hv && RK && vK.needPerS > 0 && vK.usePerS < kU * vK.needPerS) return Av("noWater" === RK ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const cK = "cryo" === vK.hv,
        PK = vK.needPerS > 0 && vK.usePerS < kU * vK.needPerS;
      if (cK ? PK || vK.makersShort > 0 && vK.pct < 100 : vK.pct < 100) {
        const wK = cK && PK ? Math.floor(100 * vK.usePerS / vK.needPerS) : Math.min(100, vK.pct);
        if (vK.makersShort > 0) {
          return Av(`${cK?"rxCryoShortLine":"rxWaterShortLine"}${1===vK.makersShort?"One":""}${!cK&&KK.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: wK,
            count: vK.makersShort
          })
        }
        return Av(cK ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: wK
        })
      }
      const uK = function(KK) {
        const [wK, iK, pK] = KK.baf2RxStats, aK = BU(KK), AK = GV({
          fuelHeat: wK,
          cooling: iK,
          size: pK
        }, "cryo" === aK.hv ? Aw.i : 1, !0);
        return Math.max(0, AK * nU(aK.hv) - aK.inPerS)
      }(KK);
      if (iK && uK > 0) return Av("cryo" === vK.hv ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(uK)
      });
      if (AK >= zV) return Av("rxHotLine", "warn");
      const YK = wv(KK, KK.baf2RxTarget);
      var qK;
      if (null !== YK.overheatS) return Av("rxWillOverheat", "bad", {
        pct: KK.baf2RxTarget,
        time: YK.overheatS,
        safe: null !== (qK = YK.hotAbove) && void 0 !== qK ? qK : 100
      });
      if (Math.abs(YK.settle - AK) >= 3) return Av("rxSettling", "info", {
        pct: KK.baf2RxTarget,
        heat: Math.round(YK.settle),
        time: YK.settleS
      });
      const gK = wr(KK);
      if (null !== gK) return {
        key: gK.key,
        params: {
          amount: gK.amount
        },
        tone: "info"
      };
      const IK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== wK && ("running" !== wK || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === KK.rods ? `${kV}rxLimitNoRods` : `${kV}rxLimit_${yV(KK)}`
      }({
        rods: KK.baf2RxStats[3],
        ...Kr(KK)
      }, KK.baf2RxState, KK.baf2RxOut >= kU * KK.baf2RxMaxNow, !1);
      if (IK === `${EU}rxLimit_size`) {
        const [wK, , iK, pK] = KK.baf2RxStats, aK = pK > 0 && wK > 0 ? Math.ceil(iK / (wK / pK) - 1e-9) : pK, AK = KK.baf2RxDims.every((KK => KK >= Ji("reactor").max));
        if (aK < pK) return Av(AK ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: aK,
          have: pK
        });
        if (AK) return Av("rxLimit_sizeMax", "info")
      }
      return null !== IK ? {
        key: IK,
        params: {},
        tone: "info"
      } : Av("rxSteady", "ok", {
        pct: KK.baf2RxTarget
      })
    }

    function Vv(KK) {
      var wK;
      if (KK.melted) return Av("rxMeltedBody", "bad");
      if (-1 === KK.bad) return Av("rxFix_noRoom", "warn");
      if (KK.bad > 0) return Av(1 === KK.bad ? "rxBadOne" : "rxBad", "warn", {
        count: KK.bad
      });
      if (KK.left > 0) {
        const wK = 1 === KK.left ? "One" : "";
        return Av(KK.canFill ? `rxPlanLeft${wK}` : `rxPlanLeftNoFill${wK}`, "info", {
          count: KK.left
        })
      }
      if (0 === KK.rods) return Av("rxLimitNoRods", "warn");
      const iK = null !== (wK = KK.idle) && void 0 !== wK ? wK : 0;
      return iK > 0 ? Av(1 === iK ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: iK
      }) : Av("rxPlanReady", "ok")
    }

    function rv(KK) {
      return Math.floor(Math.max(0, KK[1] - 1) / 2)
    }

    function Qv(KK) {
      if (KK >= eV && KK < oV) {
        const wK = KK - eV;
        return {
          key: 0 === wK ? `${EU}rxWhy_rodAlone` : 1 === wK ? `${EU}rxWhy_rodOne` : `${EU}rxWhy_rod`,
          params: {
            count: String(wK),
            heat: String(cV * (1 + PV * wK))
          }
        }
      }
      return KK === oV ? {
        key: `${EU}rxWhy_channel`,
        params: {
          amount: String(YV)
        }
      } : KK === FV ? {
        key: `${EU}rxWhy_deadChannel`,
        params: {}
      } : KK === ZV ? {
        key: `${EU}rxWhy_graphite`,
        params: {}
      } : {
        key: `${EU}rxWhy_core`,
        params: {}
      }
    }
    const Wv = "buildAFactory2Game:";

    function Uv(KK, wK) {
      return 0 !== (KK.baf2RxFlags & wK)
    }

    function vv(KK) {
      let {
        status: wK,
        pending: iK,
        store: pK,
        explain: aK
      } = KK;
      const {
        t: AK
      } = (0, ca.C)(), XK = Uv(wK, MK), VK = wK.baf2RxTarget, rK = wK.baf2RxThrottle, QK = function(KK) {
        return {
          press: () => {
            KK.throttlePress()
          },
          drag: wK => {
            KK.throttleDrag(wK)
          },
          release: () => {
            KK.throttleRelease()
          }
        }
      }(pK), WK = null === (UK = wv(wK, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, UK - 10),
        red: UK
      };
      var UK;
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2RxThrottle", {
          Off: XK
        }),
        "data-click-sound": XK ? "on" : void 0,
        onClick: () => {
          XK && aK(`${Wv}rxWhy_startFirst`)
        },
        children: [(0, vA.jsx)("span", {
          className: "HideNarrow",
          children: AK(`${Wv}rxThrottle`)
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, vA.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: VK,
            disabled: XK,
            style: XK ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": AK(`${Wv}rxThrottle`),
            onPointerDown: () => {
              QK.press();
              const KK = () => {
                window.removeEventListener("pointerup", KK), window.removeEventListener("pointercancel", KK), QK.release()
              };
              window.addEventListener("pointerup", KK), window.addEventListener("pointercancel", KK)
            },
            onKeyUp: QK.release,
            onChange: KK => {
              QK.drag(Number(KK.target.value))
            }
          }), (0, vA.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${WK.amber}%, #ffb020 ${WK.amber}% ${WK.red}%, #ff3b30 ${WK.red}%)`
            },
            "aria-hidden": "true"
          }), (0, vA.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${rK}% + ${8*(1-rK/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, vA.jsxs)("b", {
          children: [`${VK}%`, (0, vA.jsx)("i", {
            className: sa()("Baf2RxPendingDot", {
              On: iK
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function sv(KK) {
      let {
        status: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), pK = wv(wK, wK.baf2RxTarget), aK = BU(wK).hv, AK = iK("cryo" === aK ? `${Wv}rxRateCryo` : `${Wv}rxRateWater`, {
        rate: mU(pK.coolPerS)
      }), XK = iK(`${Wv}rxChain`, {
        pct: String(wK.baf2RxTarget),
        out: Ur(pK.out),
        heat: String(Math.round(pK.settle)),
        coolant: AK
      }), VK = null !== pK.coolantSecs ? pK.coolantSecs >= 1 ? iK("cryo" === aK ? `${Wv}rxThrottleCryoOut` : `${Wv}rxThrottleWaterOut`, {
        time: WA(iK, pK.coolantSecs)
      }) : iK("cryo" === aK ? `${Wv}rxThrottleCryoDry` : `${Wv}rxThrottleWaterDry`) : null;
      return (0, vA.jsxs)("p", {
        className: "Baf2RxChain",
        children: [XK, null !== VK ? (0, vA.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", VK]
        }) : (0, vA.jsxs)("span", {
          children: [" \xb7 ", iK(`${Wv}rxChainPellets`, {
            amount: vr(pK.pelletsPerMin)
          })]
        })]
      })
    }

    function jv(KK) {
      let {
        view: wK,
        store: iK,
        explain: aK,
        explainOnce: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), {
        status: VK
      } = wK, [rK, QK] = (0, pK.useState)(!1), WK = Uv(VK, MK), vK = Uv(VK, OK), sK = !Uv(VK, eK), jK = VK.baf2RxHeat > 100;
      return (0, vA.jsxs)(vA.Fragment, {
        children: [(0, vA.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, vA.jsx)(vv, {
            status: VK,
            pending: wK.throttlePending,
            store: iK,
            explain: aK
          }), (0, vA.jsx)(GU, {
            on: vK,
            label: vK ? XK(`${Wv}rxOdLeft`, {
              time: WA(XK, VK.baf2RxOdLeft)
            }) : XK(`${Wv}rxOverdrive`),
            locked: sK,
            pending: 0 !== (wK.pendingFlags & OK),
            toggle: () => {
              sK ? aK(`${Wv}rxOverdriveTier`, {
                amount: String(UK(13))
              }) : vK ? iK.setFlag(OK, !1) : wK.odConfirmed ? iK.setFlag(OK, !0) : QK(!0)
            }
          }), WK || wK.startGuard ? (0, vA.jsx)(QX.q, {
            disabled: wK.busy.has("start") || wK.startGuard,
            onClick: () => {
              iK.tap("start", (() => {
                iK.setFlag(MK, !1)
              }))
            },
            children: XK(wK.startGuard ? `${Wv}rxStarting` : `${Wv}rxStart`)
          }) : (0, vA.jsx)("span", {
            className: sa()("Baf2RxScram", {
              Pulse: jK
            }),
            children: (0, vA.jsx)(QX.R, {
              onClick: () => {
                iK.shutDown()
              },
              children: XK(`${Wv}rxScram`)
            })
          })]
        }), (0, vA.jsx)(sv, {
          status: VK
        }), rK && (0, vA.jsx)(xU, {
          id: "baf2RxOdTitle",
          title: `${Wv}rxOdConfirmTitle`,
          body: `${Wv}rxOdConfirmBody`,
          yes: `${Wv}rxOdConfirm`,
          cancel: () => {
            QK(!1)
          },
          confirm: () => {
            QK(!1), iK.tap("odConfirm", (() => {
              iK.confirmOverdrive(), iK.setFlag(OK, !0)
            })), AK(`${Wv}rxWhy_overdrive`)
          }
        })]
      })
    }

    function tv(KK) {
      let {
        view: wK,
        store: iK,
        keepSize: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), {
        status: AK
      } = wK;
      return (0, vA.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, vA.jsx)(TU, {
          kind: "reactor",
          dims: wK.dims,
          cap: AK.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: KK => {
            iK.resize(KK)
          }
        }), pK ? (0, vA.jsx)(QX.h, {
          onClick: pK,
          children: aK(`${Wv}rxKeepSize`)
        }) : (0, vA.jsxs)(vA.Fragment, {
          children: [(0, vA.jsx)(GU, {
            on: wK.guide,
            label: aK(`${Wv}rxGuide`),
            toggle: () => {
              iK.toggleGuide()
            }
          }), Uv(AK, FK) && (0, vA.jsx)(GU, {
            on: wK.starter,
            label: aK(`${Wv}rxStarter`),
            toggle: () => {
              iK.toggleStarter()
            }
          }), (0, vA.jsx)(eU, {
            status: AK,
            store: iK,
            busy: wK.busy.has("fill")
          })]
        })]
      })
    }

    function Rv(KK) {
      let {
        need: wK,
        kind: iK = "reactor",
        explain: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), AK = wK.length <= 3, XK = wK.reduce(((KK, wK) => {
        let [, iK] = wK;
        return KK + iK
      }), 0);
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2RxParts", {
          Compact: !AK
        }),
        "data-click-sound": "on",
        onClick: () => {
          pK("battery" === iK ? `${Wv}batWhy_store` : `${Wv}rxShellHint`)
        },
        children: [XK > 0 && (0, vA.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === XK ? aK(`${Wv}rxBlocksOne`) : aK(`${Wv}rxBlocks`, {
            blocks: String(XK)
          })
        }), 0 === wK.length ? (0, vA.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: aK("battery" === iK ? `${Wv}batPartsDone` : `${Wv}rxShellDone`)
        }) : pr(wK).map((KK => {
          let [wK, iK, pK] = KK;
          const XK = function(KK) {
            const wK = rr[KK];
            if (void 0 === wK) return null;
            const [iK, pK, aK] = Xr[wK].colour.map((KK => Math.round(255 * KK)));
            return `rgb(${iK}, ${pK}, ${aK})`
          }(wK);
          return (0, vA.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Ta.g)(aK, wK),
            children: [(0, vA.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === XK ? {
                visibility: "hidden"
              } : {
                background: XK
              },
              title: aK(`${Wv}rxShopGhost`)
            }), (0, vA.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, vA.jsx)(ua.e, {
                itemName: wK,
                amount: 0
              })
            }), (0, vA.jsx)("span", {
              className: "Baf2RxChipName",
              children: AK ? `${iK} ${VK=(0,Ta.g)(aK,wK),VK.replace(/^(Reactor|Battery) (?=\S)/,"")}` : iK
            }), pK >= iK ? (0, vA.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, vA.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: AK ? aK(`${Wv}rxShopShort`, {
                count: String(iK - pK)
              }) : "\u2212" + (iK - pK)
            })]
          }, wK);
          var VK
        }))]
      })
    }
    const cv = "buildAFactory2Game:";

    function Pv(KK) {
      var wK, iK, aK, AK, XK, VK, rK;
      let {
        store: QK,
        close: WK
      } = KK;
      const {
        t: UK
      } = (0, ca.C)(), vK = qX(), sK = yU(QK), {
        explained: jK,
        explain: tK
      } = DU("baf2RxExplained"), RK = (0, pK.useCallback)(((KK, wK) => {
        tK(UK(KK, wK))
      }), [tK, UK]), cK = null === sK || void 0 === sK ? void 0 : sK.status, PK = !0 === (null === cK || void 0 === cK ? void 0 : cK.baf2BatReadOnly), uK = KK => {
        cK && vK.send(DK, JK(cK.baf2BatAt, KK))
      }, [YK, qK, gK] = null !== (wK = null === sK || void 0 === sK ? void 0 : sK.dims) && void 0 !== wK ? wK : [0, 0, 0], IK = Ur(null !== (iK = null === sK || void 0 === sK ? void 0 : sK.capacity) && void 0 !== iK ? iK : 0), LK = !0 === (null === cK || void 0 === cK ? void 0 : cK.baf2BatFormed), HK = null !== (aK = null === cK || void 0 === cK ? void 0 : cK.baf2BatStored) && void 0 !== aK ? aK : 0, hK = Math.max(1, null !== (AK = null === cK || void 0 === cK ? void 0 : cK.baf2BatIslandCap) && void 0 !== AK ? AK : 1), NK = Math.min(100, 100 * HK / hK), bK = null === cK || void 0 === cK ? void 0 : cK.baf2BatNetPerS, CK = function(KK, wK, iK) {
        return iK > 0 && wK >= iK ? "full" : void 0 !== KK && KK >= .05 ? "charging" : void 0 !== KK && KK <= -.05 && wK > 0 ? "draining" : "steady"
      }(bK, HK, null !== (XK = null === cK || void 0 === cK ? void 0 : cK.baf2BatIslandCap) && void 0 !== XK ? XK : 0), MK = null !== (VK = null === cK || void 0 === cK ? void 0 : cK.baf2BatMadePerS) && void 0 !== VK ? VK : 0, OK = null !== (rK = null === cK || void 0 === cK ? void 0 : cK.baf2BatUsedPerS) && void 0 !== rK ? rK : 0;
      let dK, fK = {},
        eK = "info";
      if (cK)
        if (LK) "charging" === CK ? (dK = `${cv}batLine_charging`, fK = {
          time: WA(UK, (hK - HK) / Math.max(.05, null !== bK && void 0 !== bK ? bK : 0))
        }, eK = "ok") : "draining" === CK ? (dK = `${cv}batLine_draining`, fK = {
          time: WA(UK, HK / Math.max(.05, -(null !== bK && void 0 !== bK ? bK : 0)))
        }, eK = "warn") : dK = "full" === CK ? `${cv}batLine_full` : HK <= 0 && OK > 0 ? `${cv}batLine_empty` : `${cv}batLine_steady`;
        else {
          var oK;
          const KK = Vv({
            left: cK.baf2BatNeed.reduce(((KK, wK) => {
              let [, iK] = wK;
              return KK + iK
            }), 0),
            bad: cK.baf2BatBad,
            rods: 1,
            canFill: !0 === cK.baf2BatCanFill,
            melted: !1
          });
          dK = KK.key, fK = {
            count: String(null !== (oK = KK.params.count) && void 0 !== oK ? oK : 0)
          }, eK = KK.tone
        }
      else dK = `${cv}batLine_steady`;
      const FK = Math.max(MK, OK, 1);
      return (0, vA.jsx)(rX.b, {
        close: WK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vA.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vA.jsx)(ua.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, vA.jsxs)("div", {
                children: [(0, vA.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: UK(`${cv}batTitle`)
                }), cK && (0, vA.jsxs)("p", {
                  className: sa()("Baf2RxSubtitle", {
                    good: LK && "charging" === CK,
                    warn: LK && "draining" === CK
                  }),
                  children: [YK, "\xd7", qK, "\xd7", gK, " \xb7 ", UK(LK ? `${cv}batState_${CK}` : `${cv}rxSubPlanShort`)]
                })]
              })]
            }), (0, vA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [cK && !PK && (0, vA.jsx)(zU, {
                kind: "battery",
                cap: LK ? IK : void 0,
                busy: null === sK || void 0 === sK ? void 0 : sK.busy.has("apart"),
                apart: () => {
                  QK.tap("apart", (() => {
                    uK("apart")
                  }))
                }
              }), (0, vA.jsx)(QX.j, {
                onClick: WK
              })]
            })]
          }), sK && cK && (0, vA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, vA.jsxs)("div", {
              className: sa()("Baf2RxFlow Baf2BatFlow", {
                Plan: !LK
              }),
              children: [(0, vA.jsx)(NU, {
                kind: "Power",
                label: UK(`${cv}batMade`),
                number: LK ? `\u26a1 ${Ur(MK)}/s` : "\u2014",
                note: UK(`${cv}batMadeNote`),
                share: LK ? MK / FK : void 0,
                onExplain: () => {
                  RK(`${cv}batWhy_made`)
                }
              }), (0, vA.jsx)(bU, {
                kind: "Power",
                step: LK ? pv(MK, FK) : 0,
                planned: !LK
              }), (0, vA.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  RK(`${cv}batWhy_store`)
                },
                children: [(0, vA.jsx)(CU, {
                  max: 100,
                  bands: [{
                    upTo: LK ? NK : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, vA.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, vA.jsx)("b", {
                    className: "Baf2BatStored",
                    children: LK ? UK(`${cv}batStoredOf`, {
                      amount: Ur(HK),
                      cap: Ur(cK.baf2BatIslandCap)
                    }) : UK(`${cv}batWillHold`, {
                      cap: IK
                    })
                  }), (0, vA.jsx)("span", {
                    children: UK(`${cv}batAdds`, {
                      cap: IK
                    })
                  }), LK && (0, vA.jsx)("small", {
                    children: UK(`${cv}batBreakNote`, {
                      cap: IK
                    })
                  })]
                })]
              }), (0, vA.jsx)(bU, {
                kind: "Power",
                step: LK ? pv(OK, FK) : 0,
                planned: !LK
              }), (0, vA.jsx)(NU, {
                kind: "Power",
                label: UK(`${cv}batUsed`),
                number: LK ? `\u26a1 ${Ur(OK)}/s` : "\u2014",
                note: UK(`${cv}batUsedNote`),
                share: LK ? OK / FK : void 0,
                onExplain: () => {
                  RK(`${cv}batWhy_used`)
                }
              })]
            }), (0, vA.jsx)(JU, {
              text: UK(dK, fK),
              tone: eK,
              explained: jK
            }), PK ? (0, vA.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: UK(`${cv}rxNotYours`)
            }) : !LK && (0, vA.jsxs)(vA.Fragment, {
              children: [(0, vA.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, vA.jsx)(TU, {
                  kind: "battery",
                  dims: sK.dims,
                  cap: cK.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: KK => {
                    QK.resize(KK)
                  }
                }), (0, vA.jsx)(GU, {
                  on: sK.guide,
                  label: UK(`${cv}rxGuide`),
                  toggle: () => {
                    QK.toggleGuide()
                  }
                }), cK.baf2BatCanFill && (0, vA.jsx)(QX.k, {
                  disabled: !ar("battery", cK.baf2BatNeed) || sK.busy.has("fill"),
                  onClick: () => {
                    QK.tap("fill", (() => {
                      uK("fill")
                    }))
                  },
                  children: UK(`${cv}rxFill`)
                })]
              }), (0, vA.jsx)(Rv, {
                need: cK.baf2BatNeed,
                kind: "battery",
                explain: RK
              })]
            })]
          })]
        })
      })
    }
    const uv = "buildAFactory2Game:",
      Yv = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function qv(KK, wK) {
      return KK === fV ? null : wK ? "#4a4440" : KK < oV ? Yv[KK - eV] : KK === oV ? "#3fd0f0" : KK === FV ? "#2c3e4c" : "#55585e"
    }

    function gv(KK) {
      let {
        inner: wK,
        looks: iK,
        layer: pK,
        setLayer: aK,
        glow: AK,
        melted: XK,
        explain: VK
      } = KK;
      const {
        t: rK
      } = (0, ca.C)(), [QK, WK, UK] = wK, vK = Math.max(0, Math.min(WK - 1, pK)), sK = [];
      for (let tK = 0; tK < UK; tK++)
        for (let KK = 0; KK < QK; KK++) {
          var jK;
          const wK = null !== (jK = iK[(vK * UK + tK) * QK + KK]) && void 0 !== jK ? jK : fV,
            pK = qv(wK, XK),
            aK = wK >= eV && wK < oV;
          sK.push(null === pK ? (0, vA.jsx)("circle", {
            cx: KK + .5,
            cy: tK + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${KK},${tK}`) : (0, vA.jsx)("rect", {
            x: KK + .06,
            y: tK + .06,
            width: .88,
            height: .88,
            fill: pK,
            opacity: aK && !XK ? .5 + .5 * AK : 1,
            "data-click-sound": "on",
            onClick: KK => {
              KK.stopPropagation();
              const iK = Qv(wK);
              VK(iK.key, iK.params)
            }
          }, `${KK},${tK}`))
        }
      return (0, vA.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, vA.jsx)("svg", {
          className: sa()("Baf2RxMapGrid", {
            Melted: XK
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,QK)} ${Math.max(1,UK)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": rK(`${uv}rxWhy_core`),
          onClick: () => {
            VK(`${uv}rxWhy_core`, {})
          },
          children: sK
        }), WK > 1 && (0, vA.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, vA.jsx)("button", {
            type: "button",
            "aria-label": rK(`${uv}rxLayerDown`),
            disabled: vK <= 0,
            onClick: () => {
              aK(vK - 1)
            },
            children: "\u25bc"
          }), (0, vA.jsxs)("span", {
            children: [(0, vA.jsx)("span", {
              className: "HideNarrow",
              children: rK(`${uv}rxLayer`, {
                n: String(vK + 1),
                of: String(WK)
              })
            }), (0, vA.jsx)("span", {
              className: "ShowNarrow",
              children: rK(`${uv}rxLayerShort`, {
                n: String(vK + 1),
                of: String(WK)
              })
            })]
          }), (0, vA.jsx)("button", {
            type: "button",
            "aria-label": rK(`${uv}rxLayerUp`),
            disabled: vK >= WK - 1,
            onClick: () => {
              aK(vK + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const Iv = "buildAFactory2Game:",
      Lv = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: hV,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: nV,
        kind: "red"
      }],
      Hv = [50, hV, 100];

    function hv(KK) {
      let {
        stats: wK,
        t: iK,
        explain: pK
      } = KK;
      const aK = yV(wK),
        AK = Math.max(1, wK.fuelHeat, wK.cooling, wK.size),
        XK = [
          ["fuel", `${Iv}rxBarRods`, wK.fuelHeat],
          ["cooling", `${Iv}rxBarCooling`, wK.cooling],
          ["size", `${Iv}rxBarSize`, wK.size]
        ];
      return (0, vA.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          pK(`${Iv}rxWhy_bars`)
        },
        children: [(0, vA.jsx)("span", {
          className: "Baf2RxMostLine",
          children: iK(`${Iv}rxMost`, {
            amount: Ur(Math.min(wK.fuelHeat, wK.cooling, wK.size))
          })
        }), (0, vA.jsx)("span", {
          className: "Baf2RxMostBars",
          children: XK.map((KK => {
            let [wK, pK, XK] = KK;
            return (0, vA.jsxs)("span", {
              className: sa()("Baf2RxMostBar", wK, {
                Low: wK === aK
              }),
              children: [(0, vA.jsx)("small", {
                children: iK(pK)
              }), (0, vA.jsx)("i", {
                children: (0, vA.jsx)("b", {
                  style: {
                    width: 100 * XK / AK + "%"
                  }
                })
              })]
            }, wK)
          }))
        })]
      })
    }

    function Nv(KK) {
      var wK;
      let {
        view: iK,
        heat: aK,
        settle: AK,
        settleLine: XK,
        settleBad: VK,
        explain: rK
      } = KK;
      const {
        t: QK
      } = (0, ca.C)(), {
        status: WK
      } = iK, UK = WK.baf2RxAt.join(","), [vK, sK] = (0, pK.useState)((() => rv(iK.inner)));
      (0, pK.useEffect)((() => {
        sK(rv(iK.inner))
      }), [UK, iK.inner[1]]);
      const jK = null !== (wK = iK.plan) && void 0 !== wK ? wK : Kr(WK),
        tK = iK.plan ? iK.plan.powerPerUnit : WK.baf2RxStats[8],
        RK = null === aK ? null : "alarm" === (cK = lV(WK)) ? "red" : "hot" === cK ? "hot" : "warm" === cK ? "warm" : "cold";
      var cK;
      const PK = !WK.baf2RxFormed && function(KK, wK) {
          return 0 !== (KK.baf2RxFlags & wK)
        }(WK, dK),
        uK = WK.baf2RxDamage,
        YK = WK.baf2RxDamageTrend;
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2RxCore", null !== RK && void 0 !== RK ? RK : "plan"),
        children: [(0, vA.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, vA.jsx)(gv, {
            inner: iK.inner,
            looks: iK.looks,
            layer: vK,
            setLayer: sK,
            glow: WK.baf2RxFormed ? WK.baf2RxThrottle / 100 : 1,
            melted: PK,
            explain: rK
          }), (0, vA.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              rK(`${Iv}rxWhy_heat`)
            },
            children: [null !== aK ? (0, vA.jsxs)(vA.Fragment, {
              children: [(0, vA.jsx)("b", {
                children: QK(`${Iv}rxHeatPct`, {
                  pct: String(aK)
                })
              }), (0, vA.jsx)("span", {
                className: sa()("Baf2RxBand", RK),
                children: QK(`${Iv}rxBand_${RK}`)
              })]
            }) : (0, vA.jsx)("b", {
              children: QK(`${Iv}rxHeat`)
            }), null !== XK && (0, vA.jsx)("span", {
              className: sa()("Baf2RxSettle", {
                Bad: VK
              }),
              children: XK
            }), uK >= 1 && (0, vA.jsxs)("span", {
              className: sa()("Baf2RxDamage", YK),
              children: [QK(`${Iv}rxDamageLine`, {
                pct: String(uK)
              }), " \xb7 ", QK(`${Iv}rxDamage_${YK}`), (0, vA.jsx)("i", {
                children: (0, vA.jsx)("b", {
                  style: {
                    width: `${Math.min(100,uK)}%`
                  }
                })
              })]
            })]
          }), (0, vA.jsx)(CU, {
            max: nV,
            bands: Lv,
            ticks: Hv,
            now: aK,
            settle: AK,
            settleTone: VK ? "bad" : null,
            onExplain: () => {
              rK(`${Iv}rxWhy_heat`)
            }
          })]
        }), (0, vA.jsx)(hv, {
          stats: jK,
          t: QK,
          explain: rK
        }), tK > 0 && (0, vA.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            rK(`${Iv}rxWhy_perPellet`)
          },
          children: QK(`${Iv}rxPerPellet`, {
            amount: Ur(tK)
          })
        })]
      })
    }

    function bv(KK, wK) {
      var iK;
      if (!KK.baf2RxStore) return {
        note: wK(`${Iv}rxUpTo`, {
          amount: Ur(KK.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [pK, aK] = KK.baf2RxStore, AK = aK > 0 ? pK / aK : 0, XK = String(Math.floor(100 * AK)), VK = null !== (iK = KK.baf2RxStoreNetPerS) && void 0 !== iK ? iK : 0, rK = function(KK) {
        var wK, iK;
        const [pK, aK] = null !== (wK = KK.baf2RxStore) && void 0 !== wK ? wK : [0, 0], AK = null !== (iK = KK.baf2RxStoreNetPerS) && void 0 !== iK ? iK : 0;
        return aK > 0 && pK >= aK - 1 ? "running" === KK.baf2RxState ? `${EU}rxStoreFull` : `${EU}rxStoreFullOnly` : AK > .05 ? `${EU}rxStoreLine` : AK < -.05 ? "running" === KK.baf2RxState ? `${EU}rxStoreUsesMore` : `${EU}rxStoreDraining` : `${EU}rxStorePct`
      }(KK);
      return {
        note: wK(rK, rK === `${Iv}rxStoreLine` ? {
          pct: XK,
          time: WA(wK, (aK - pK) / VK)
        } : {
          pct: XK
        }),
        share: AK
      }
    }

    function Cv(KK) {
      let {
        view: wK,
        explain: iK,
        preview: pK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), {
        status: AK
      } = wK, XK = JV(OV(...wK.dims)), VK = iv(AK), rK = Math.min(Math.round(AK.baf2RxFuel), XK.fuel), QK = "running" === AK.baf2RxState, WK = QK ? pv(AK.baf2RxOut, AK.baf2RxMaxNow) : 0, UK = function(KK, wK, iK) {
        const pK = BU(KK),
          aK = "cryo" === pK.hv,
          AK = iK ? iK.coolantSecs : pK.pct >= 100 && KK.baf2RxOut >= 1 ? wv(KK, KK.baf2RxThrottle).coolantSecs : null;
        let XK, VK = !1;
        if (pK.pct < 100) {
          const iK = 1 === pK.makersShort,
            AK = !aK && KK.baf2RxCryoOpen ? "OrCryo" : "";
          XK = pK.makersShort > 0 ? wK(aK ? `${Iv}rxCryoAddMixer${iK?"":"s"}` : `${Iv}rxWaterAddCondenser${iK?"":"s"}${AK}`, {
            count: String(pK.makersShort)
          }) : wK(`${Iv}rxWaterNeeds`, {
            rate: mU(pK.needPerS)
          })
        } else if (null !== AK) XK = wK(`${Iv}rxWaterRunsOut`, {
          time: WA(wK, AK)
        });
        else if (pK.waterBeside > 0) XK = wK(`${Iv}rxCryoPlusWater`, {
          rate: mU(pK.waterBeside)
        });
        else {
          const KK = function(KK) {
            return KK.inPerS <= 0 ? "rxWaterNoSupply" : KK.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(pK);
          VK = "rxWaterNoSupply" === KK, XK = wK(`${Iv}${KK}`, {
            amount: Ur(pK.stored)
          })
        }
        return {
          kind: aK ? "Cryo" : "Water",
          label: wK(aK ? `${Iv}rxCryo` : `${Iv}rxWater`),
          number: `${mU(pK.usePerS)}/s`,
          preview: iK ? `${mU(iK.coolPerS)}/s` : null,
          note: XK,
          tone: "noWater" === KK.baf2RxState ? "danger" : VK ? "warn" : (rK = pK.pct, QK = AK, rK < 100 ? "danger" : null === QK ? null : QK < 300 ? "danger" : "warn"),
          share: pK.pct / 100,
          why: aK ? `${Iv}rxWhy_cryo` : `${Iv}rxWhy_water`,
          short: pK.pct < 100
        };
        var rK, QK
      }(AK, aK, pK), vK = Ar(AK, XK.waste, VK), sK = bv(AK, aK), jK = wv(AK, AK.baf2RxTarget), tK = QK && Math.abs(jK.settle - AK.baf2RxHeat) >= 3, RK = pK ? pK.pelletsPerMin / 60 : null;
      return (0, vA.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vA.jsx)(NU, {
            kind: "Fuel",
            label: aK(`${Iv}rxFuel`),
            number: String(rK),
            preview: null !== RK && RK > 0 && AK.baf2RxFuel > 0 ? WA(aK, AK.baf2RxFuel / RK) : null,
            note: AK.baf2RxFuel <= 0 ? aK(`${Iv}rxFuelEmpty`) : VK > 0 ? aK(`${Iv}rxFuelLeft`, {
              time: WA(aK, AK.baf2RxFuel / VK)
            }) : aK(1 === rK ? `${Iv}rxFuelPellet` : `${Iv}rxFuelPellets`),
            tone: "noFuel" === AK.baf2RxState ? "danger" : AK.baf2RxFuel < 2 ? "warn" : null,
            share: AK.baf2RxFuel / XK.fuel,
            onExplain: () => {
              iK(`${Iv}rxWhy_fuel`)
            }
          }), (0, vA.jsx)(NU, {
            kind: UK.kind,
            label: UK.label,
            number: UK.number,
            preview: UK.preview,
            note: UK.note,
            tone: UK.tone,
            share: UK.share,
            onExplain: () => {
              iK(UK.why)
            }
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vA.jsx)(bU, {
            kind: "Fuel",
            step: WK,
            short: "noFuel" === AK.baf2RxState
          }), (0, vA.jsx)(bU, {
            kind: UK.kind,
            step: WK,
            short: UK.short || "noWater" === AK.baf2RxState
          })]
        }), (0, vA.jsx)(Nv, {
          view: wK,
          heat: AK.baf2RxHeat,
          settle: Math.min(nV, jK.settle),
          settleLine: tK ? aK(`${Iv}rxHeatSettles`, {
            pct: String(Math.round(jK.settle)),
            time: WA(aK, jK.settleS)
          }) : null,
          settleBad: jK.settle > 100,
          explain: iK
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vA.jsx)(bU, {
            kind: "Power",
            step: WK
          }), (0, vA.jsx)(bU, {
            kind: "Waste",
            step: QK && AK.baf2RxFuel - AK.baf2RxPu > 0 ? WK : 0,
            short: vK.full
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vA.jsx)(NU, {
            kind: "Power",
            label: aK(`${Iv}rxPowerOut`),
            number: `\u26a1 ${Ur(AK.baf2RxOut)}/s`,
            preview: pK ? Ur(pK.out) : null,
            note: sK.note,
            share: sK.share,
            onExplain: () => {
              iK(`${Iv}rxWhy_power`)
            }
          }), (0, vA.jsx)(NU, {
            kind: "Waste",
            label: aK(`${Iv}rxWaste`),
            number: `${Math.floor(AK.baf2RxWaste)}/${XK.waste}`,
            note: vK.full ? aK(`${Iv}rxWasteFull`) : null !== vK.fullInS ? aK(`${Iv}rxWasteFullIn`, {
              time: WA(aK, vK.fullInS)
            }) : aK(`${Iv}rxWasteSpent`),
            tone: "wasteFull" === AK.baf2RxState ? "danger" : vK.full ? "warn" : null,
            share: AK.baf2RxWaste / XK.waste,
            onExplain: () => {
              iK(`${Iv}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function Dv(KK) {
      let {
        view: wK,
        explain: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = wK.plan;
      if (!aK) return null;
      const AK = aK.fuelHeat <= 0 ? null : aK.cooling > 0 ? Math.min(nV, 100 * aK.fuelHeat / aK.cooling) : nV,
        XK = pK(`${Iv}rxPlanAtFull`);
      return (0, vA.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, vA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vA.jsx)(NU, {
            kind: "Fuel",
            label: pK(`${Iv}rxFuel`),
            number: pK(`${Iv}rxPlanPerMin`, {
              amount: vr(aK.pelletsPerMin)
            }),
            note: pK(`${Iv}rxPlanPellets`),
            onExplain: () => {
              iK(`${Iv}rxWhy_fuel`)
            }
          }), (0, vA.jsx)(NU, {
            kind: "Water",
            label: pK(`${Iv}rxWater`),
            number: `${mU(aK.waterPerS)}/s`,
            note: wK.status.baf2RxCryoOpen && aK.waterPerS > 0 ? pK(`${Iv}rxPlanOrCryo`, {
              rate: mU(GV(aK, Aw.i) * Aw.q)
            }) : XK,
            onExplain: () => {
              iK(`${Iv}rxWhy_water`)
            }
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vA.jsx)(bU, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, vA.jsx)(bU, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, vA.jsx)(Nv, {
          view: wK,
          heat: null,
          settle: AK,
          settleLine: null === AK ? null : pK(`${Iv}rxPlanHeat`, {
            pct: String(Math.round(AK))
          }),
          settleBad: null !== AK && AK > 100,
          explain: iK
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vA.jsx)(bU, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, vA.jsx)(bU, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, vA.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vA.jsx)(NU, {
            kind: "Power",
            label: pK(`${Iv}rxPowerOut`),
            number: `\u26a1 ${Ur(aK.max)}/s`,
            note: XK,
            onExplain: () => {
              iK(`${Iv}rxWhy_power`)
            }
          }), (0, vA.jsx)(NU, {
            kind: "Waste",
            label: pK(`${Iv}rxWaste`),
            number: pK(`${Iv}rxPlanPerMin`, {
              amount: vr(aK.pelletsPerMin)
            }),
            note: pK(`${Iv}rxWasteSpent`),
            onExplain: () => {
              iK(`${Iv}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const Jv = "buildAFactory2Game:";

    function Mv(KK, wK) {
      return 0 !== (KK.baf2RxFlags & wK)
    }

    function Ov(KK) {
      var wK, iK;
      let {
        store: aK,
        close: AK
      } = KK;
      const {
        t: XK
      } = (0, ca.C)(), VK = yU(aK), {
        explained: rK,
        hinting: QK,
        explain: WK,
        explainOnce: UK
      } = DU("baf2RxExplained"), vK = (0, pK.useCallback)(((KK, wK) => {
        WK(XK(KK, wK))
      }), [WK, XK]), sK = (0, pK.useCallback)(((KK, wK) => {
        UK(KK, XK(KK, wK))
      }), [UK, XK]), [jK, tK] = (0, pK.useState)(!1), [RK, cK] = (0, pK.useState)(!1), PK = null === VK || void 0 === VK ? void 0 : VK.status, uK = null === PK || void 0 === PK ? void 0 : PK.baf2RxAt.join(","), YK = !0 === (null === PK || void 0 === PK ? void 0 : PK.baf2RxFormed);
      (0, pK.useEffect)((() => {
        cK(!1), tK(!1)
      }), [uK, YK]), (0, pK.useEffect)((() => () => {
        aK.closed()
      }), [aK]);
      const qK = void 0 !== PK && Mv(PK, oK),
        gK = PK ? YK ? lV(PK) : null !== VK && void 0 !== VK && VK.plan ? function(KK, wK) {
          if (KK <= 0) return "off";
          if (wK <= 0) return "alarm";
          const iK = 100 * KK / wK;
          return iK < 50 ? "calm" : iK < zV ? "warm" : iK <= 100 ? "hot" : "alarm"
        }(VK.plan.fuelHeat, VK.plan.cooling) : "off" : "off",
        IK = PK ? BV(PK) : null,
        LK = VK ? YK ? Xv(VK.status) : function(KK) {
          var wK, iK;
          const {
            status: pK
          } = KK;
          return Vv({
            left: pK.baf2RxNeed.reduce(((KK, wK) => {
              let [, iK] = wK;
              return KK + iK
            }), 0),
            bad: pK.baf2RxBad,
            rods: null !== (wK = null === (iK = KK.plan) || void 0 === iK ? void 0 : iK.rods) && void 0 !== wK ? wK : 0,
            canFill: Mv(pK, fK),
            melted: Mv(pK, dK),
            idle: KK.looks.reduce(((KK, wK) => KK + (wK === FV ? 1 : 0)), 0)
          })
        }(VK) : null,
        HK = QK && null !== LK && ("ok" === LK.tone || "info" === LK.tone),
        hK = PK ? function(KK) {
          const wK = 0 !== (KK.baf2RxFlags & MK),
            iK = KK.baf2RxHeat < bV;
          return 0 !== (KK.baf2RxFlags & dK) || iK && (wK || !KK.baf2RxFormed) ? null : KK.baf2RxFormed && !wK ? {
            key: `${kV}rxApartScram`,
            params: {}
          } : {
            key: `${kV}rxApartCooling`,
            params: {
              pct: String(bV)
            }
          }
        }(PK) : null,
        [NK, bK, CK] = null !== (wK = null === VK || void 0 === VK ? void 0 : VK.dims) && void 0 !== wK ? wK : [0, 0, 0],
        DK = `${NK}\xd7${bK}\xd7${CK}`;
      return (0, vA.jsx)(rX.b, {
        close: AK,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vA.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, vA.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vA.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vA.jsx)(SU, {
                mood: gK
              }), (0, vA.jsxs)("div", {
                children: [(0, vA.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: XK(`${Jv}rxTitle`)
                }), VK && (0, vA.jsxs)("p", {
                  className: sa()("Baf2RxSubtitle", YK && (null === IK || void 0 === IK ? void 0 : IK.tone)),
                  children: [YK && !qK ? (0, vA.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": XK(`${Jv}rxChangeSize`),
                    onClick: () => {
                      if (!PK) return;
                      const KK = Mv(PK, MK);
                      var wK;
                      (wK = {
                        scram: KK,
                        heat: PK.baf2RxHeat
                      }).scram && wK.heat < bV ? tK(!0) : vK(KK ? `${Jv}rxResizeCooling` : `${Jv}rxResizeHot`, {
                        pct: String(bV)
                      })
                    },
                    children: [DK, " \u270e"]
                  }) : DK, " \xb7 ", XK(YK ? null !== (iK = null === IK || void 0 === IK ? void 0 : IK.label) && void 0 !== iK ? iK : `${Jv}rxState_running` : `${Jv}rxSubPlanShort`)]
                })]
              })]
            }), (0, vA.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [VK && !qK && (0, vA.jsx)(zU, {
                kind: "reactor",
                busy: VK.busy.has("apart"),
                whyNot: hK ? () => {
                  vK(hK.key, hK.params)
                } : null,
                apart: () => {
                  aK.tap("apart", (() => {
                    aK.send("apart")
                  }))
                }
              }), (0, vA.jsx)(QX.j, {
                onClick: AK
              })]
            })]
          }), VK && LK && (0, vA.jsxs)("div", {
            className: "Baf2RxBody",
            children: [YK ? (0, vA.jsx)(Cv, {
              view: VK,
              explain: vK,
              preview: Kv(VK.status)
            }) : (0, vA.jsx)(Dv, {
              view: VK,
              explain: vK
            }), (0, vA.jsx)(JU, {
              text: HK ? `${av(XK,LK)} ${XK(`${Jv}rxTapHint`)}` : av(XK, LK),
              tone: LK.tone,
              explained: rK
            }), qK ? (0, vA.jsxs)(vA.Fragment, {
              children: [(0, vA.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: XK(`${Jv}rxNotYours`)
              }), (0, vA.jsx)(oU, {
                status: VK.status,
                store: aK,
                readOnly: !0
              })]
            }) : YK && !RK ? (0, vA.jsxs)(vA.Fragment, {
              children: [(0, vA.jsx)(jv, {
                view: VK,
                store: aK,
                explain: vK,
                explainOnce: sK
              }), void 0 !== VK.status.baf2RxLayout && dU(VK.status) && (0, vA.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, vA.jsx)(oU, {
                  status: VK.status,
                  store: aK,
                  readOnly: !1,
                  bare: !0
                }), (0, vA.jsx)(eU, {
                  status: VK.status,
                  store: aK,
                  busy: VK.busy.has("fill")
                })]
              })]
            }) : (0, vA.jsxs)(vA.Fragment, {
              children: [(0, vA.jsx)(tv, {
                view: VK,
                store: aK,
                keepSize: YK ? () => {
                  cK(!1)
                } : void 0
              }), ir(VK.dims, VK.status.baf2RxDims) && (0, vA.jsx)(Rv, {
                need: VK.status.baf2RxNeed,
                explain: vK
              }), (0, vA.jsx)(oU, {
                status: VK.status,
                store: aK,
                readOnly: !1
              })]
            }), jK && (0, vA.jsx)(xU, {
              id: "baf2ResizeTitle",
              title: `${Jv}rxResizeConfirmTitle`,
              body: `${Jv}rxResizeConfirmBody`,
              yes: `${Jv}rxChangeSize`,
              cancel: () => {
                tK(!1)
              },
              confirm: () => {
                tK(!1), cK(!0)
              }
            })]
          })]
        })
      })
    }
    class dv {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(KK) {
        this.view = KK;
        for (const wK of this.listeners) wK()
      }
      get() {
        return this.view
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
    }

    function fv(KK) {
      let {
        requests: wK,
        store: iK,
        power: aK,
        water: AK,
        reactor: XK,
        battery: VK,
        collider: rK,
        terminal: QK,
        quests: WK,
        tutorial: UK,
        close: vK,
        leave: sK,
        askIslands: jK,
        showCore: tK,
        openSocial: RK
      } = KK;
      const {
        userContext: cK
      } = (0, tV.c)(), PK = jV.featureFlags.useSocialFeatures && cK.isLoggedIn(), [uK, YK] = (0, pK.useState)((() => iK.get()));
      (0, pK.useEffect)((() => iK.subscribe((() => {
        YK(iK.get())
      }))), [iK]);
      const qK = "islands" === (null === uK || void 0 === uK ? void 0 : uK.kind) ? uK.backToCore : void 0;
      return (0, vA.jsxs)(lX, {
        requests: wK,
        children: ["core" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(GW, {
          view: uK.core,
          close: vK,
          askIslands: jK
        }), "dropMap" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(nW, {
          message: uK.dropMap,
          quests: WK,
          close: vK,
          leave: sK
        }), "islands" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(tU, {
          message: uK.islands,
          arrivedAtMs: uK.arrivedAtMs,
          close: qK ? () => {
            tK(qK)
          } : vK,
          leave: sK,
          openSocial: PK ? RK : null
        }), "quests" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(vW, {
          store: WK,
          tutorial: UK,
          close: vK
        }), "transfer" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(OQ, {
          message: uK.transfer,
          arrivedAtMs: uK.arrivedAtMs,
          close: vK,
          leave: sK
        }), "power" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(cX, {
          store: aK,
          close: vK
        }), "water" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(kX, {
          store: AK,
          close: vK
        }), "reactor" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(Ov, {
          store: XK,
          close: vK
        }), "battery" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(Pv, {
          store: VK,
          close: vK
        }), "collider" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(kr, {
          store: rK,
          close: vK
        }), "terminal" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (0, vA.jsx)(hU, {
          store: QK,
          close: vK,
          send: KK => {
            wK.send(Xw, KK)
          }
        })]
      })
    }
    var ev = iK(66215);

    function ov(KK, wK) {
      return KK.distSq - wK.distSq
    }
    class Fv {
      constructor() {
        this.list = [], this.pool = []
      }
      add(KK, wK, iK, pK) {
        let aK = this.pool[this.list.length];
        aK || (aK = {
          x: 0,
          y: 0,
          distSq: 0,
          element: wK,
          liftRem: iK,
          dot: pK
        }, this.pool.push(aK)), aK.x = KK.x, aK.y = KK.y, aK.distSq = KK.distSq, aK.element = wK, aK.liftRem = iK, aK.dot = pK, this.list.push(aK)
      }
    }
    class Zv {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = KK, this.sizes = new WeakMap, this.observer = new ResizeObserver((KK => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const wK of KK) {
            const KK = wK.borderBoxSize[0];
            "dot" !== wK.target.dataset.crowded && 0 !== KK.inlineSize && 0 !== KK.blockSize && this.sizes.set(wK.target, {
              width: KK.inlineSize,
              height: KK.blockSize
            })
          }
        })), this.remPx = 16, this.fU = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Mq = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Mq)
      }
      observe(KK) {
        this.observer.observe(KK)
      }
      unobserve(KK) {
        this.observer.unobserve(KK)
      }
      run(KK) {
        const wK = KK.list;
        wK.sort(ov);
        const iK = this.pxPerVw,
          pK = this.pxPerVh;
        this.fU.length = 0, this.hud && this.fU.push(...this.hud.boxes(performance.now()));
        for (const AK of wK) {
          var aK;
          const KK = this.sizes.get(AK.element);
          let wK = "no";
          if (KK && KK.width > 0) {
            const aK = AK.x * iK,
              XK = AK.y * pK - AK.liftRem * this.remPx;
            this.fit(aK, XK, KK.width, KK.height) || (wK = AK.dot && this.fit(aK, XK, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (aK = AK.element.dataset.crowded) && void 0 !== aK ? aK : "no") !== wK && ("no" === wK ? delete AK.element.dataset.crowded : AK.element.dataset.crowded = wK), "hidden" !== wK && (0, ev.c)(AK.element, AK.x, AK.y)
        }
        wK.length = 0
      }
      fit(KK, wK, iK, pK) {
        const aK = KK - iK / 2,
          AK = KK + iK / 2,
          XK = wK - pK,
          VK = this.fU;
        for (let rK = 0; rK < VK.length; rK += 4)
          if (aK < VK[rK + 1] - 2 && AK > VK[rK] + 2 && XK < VK[rK + 3] - 2 && wK > VK[rK + 2] + 2) return !1;
        return VK.push(aK, AK, XK, wK), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Mq)
      }
    }
    const xv = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class yv {
      constructor() {
        this.cards = xv.map((KK => document.getElementsByClassName(KK))), this.watched = xv.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(KK) {
        KK - this.refreshedAt > 1e3 && (this.refreshedAt = KK, this.stale = !0);
        for (let iK = 0; iK < this.cards.length; iK++) {
          var wK;
          const KK = null !== (wK = this.cards[iK][0]) && void 0 !== wK ? wK : null;
          KK !== this.watched[iK] && this.watch(iK, KK)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let KK = 0; KK < this.watched.length; KK++) this.watch(KK, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const KK = this.list;
        KK.length = 0;
        for (const wK of this.watched) {
          if (!wK || wK.closest(".NoRoom")) continue;
          const iK = wK.getBoundingClientRect();
          let pK = iK.top,
            aK = iK.bottom;
          if (wK === this.watched[0] && this.hud) {
            const KK = this.hud.getBoundingClientRect();
            pK = Math.max(pK, KK.top), aK = Math.min(aK, KK.bottom)
          }
          iK.width > 0 && aK > pK && KK.push(iK.left, iK.right, pK, aK)
        }
      }
      watch(KK, wK) {
        const iK = this.watched[KK];
        var pK, aK;
        (iK && this.sizes.unobserve(iK), this.watched[KK] = wK, this.stale = !0, wK && this.sizes.observe(wK), 0 === KK) && (null === (pK = this.hud) || void 0 === pK || pK.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (aK = null === wK || void 0 === wK ? void 0 : wK.closest(".Baf2QuestHud")) && void 0 !== aK ? aK : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var zv = iK(66218);
    class Sv {
      constructor(KK) {
        this.onElement = KK, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(KK) {
        const wK = [];
        for (let iK = 0; iK + 4 < KK.length; iK += 5) {
          const pK = [KK[iK], KK[iK + 1], KK[iK + 2]];
          wK.push({
            key: pK.join(","),
            pos: pK,
            status: Ep[KK[iK + 3]],
            kind: Pw[KK[iK + 4]]
          })
        }
        this.markers = wK, this.keys = new Set(wK.map((KK => {
          let {
            key: wK
          } = KK;
          return wK
        }))), this.notify()
      }
      covers(KK) {
        return this.keys.has(KK)
      }
      get() {
        return this.markers
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      bind(KK) {
        let wK = this.refs.get(KK);
        return wK || (wK = wK => {
          const iK = this.elements.get(KK);
          var pK, aK;
          iK && (null === (pK = this.onElement) || void 0 === pK || pK.call(this, iK, !1));
          wK ? (this.elements.set(KK, wK), null === (aK = this.onElement) || void 0 === aK || aK.call(this, wK, !0)) : (this.elements.delete(KK), this.refs.delete(KK))
        }, this.refs.set(KK, wK)), wK
      }
      onAfterRender(KK, wK, iK) {
        for (const pK of this.markers) {
          const aK = this.elements.get(pK.key);
          if (!aK) continue;
          const AK = (0, zv.b)(aK, KK, wK, pK.pos, 1.05, 24);
          AK && iK.add(AK, aK, .45, !0)
        }
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
    }
    const mv = {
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
    const Tv = (0, pK.memo)((function(KK) {
        let {
          status: wK,
          kind: iK,
          bindRef: pK
        } = KK;
        const {
          t: aK
        } = (0, ca.C)(), AK = function(KK, wK) {
          var iK;
          if ("noFuel" === KK) {
            var pK, aK;
            const KK = null === (pK = Lw[wK]) || void 0 === pK || null === (aK = pK.fuels) || void 0 === aK ? void 0 : aK.find((KK => Gw.includes(KK)));
            return null !== KK && void 0 !== KK ? KK : mv.noFuel
          }
          return void 0 !== (null === (iK = Lw[wK]) || void 0 === iK ? void 0 : iK.cryoMade) ? "noOutlet" === KK ? "Fluid Pipe" : "noInput" === KK ? "Biomass" : mv[KK] : mv[KK]
        }(wK, iK);
        return (0, vA.jsxs)("div", {
          className: sa()("Baf2StallMarker", wK),
          ref: pK,
          hidden: !0,
          children: [AK && (0, vA.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, vA.jsx)(ua.e, {
              itemName: AK,
              amount: 0
            })
          }), (0, vA.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === wK ? "?" : "!"
          }), (0, vA.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: aK(`buildAFactory2Game:stallTag_${wK}`)
          })]
        })
      })),
      Gv = (0, pK.memo)((function(KK) {
        let {
          controller: wK
        } = KK;
        const [iK, aK] = (0, pK.useState)((() => wK.get()));
        return (0, pK.useEffect)((() => (aK(wK.get()), wK.subscribe((() => {
          aK(wK.get())
        })))), [wK]), (0, vA.jsx)("div", {
          className: "Baf2StallMarkers",
          children: iK.map((KK => (0, vA.jsx)(Tv, {
            status: KK.status,
            kind: KK.kind,
            bindRef: wK.bind(KK.key)
          }, KK.key)))
        })
      })),
      Ev = Vi.m + 150;
    class kv {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(KK, wK) {
        const iK = wK - KK;
        null === this.offset || iK < this.offset ? this.offset = iK : this.offset = Math.min(iK, this.offset + .02 * (wK - this.sampledAt)), this.sampledAt = wK
      }
      toLocal(KK) {
        var wK;
        return KK + (null !== (wK = this.offset) && void 0 !== wK ? wK : 0) + Ev
      }
    }
    var lv = iK(66222);
    const nv = 15 * Math.PI / 180,
      Bv = Math.SQRT2,
      Ks = [4, 2];

    function ws(KK, wK) {
      const iK = [1 / 0, 1 / 0, 1 / 0],
        pK = [-1 / 0, -1 / 0, -1 / 0];
      for (const rK of KK)
        for (let KK = 0; KK < 3; KK++) iK[KK] = Math.min(iK[KK], rK[KK]), pK[KK] = Math.max(pK[KK], rK[KK]);
      const aK = (iK[0] + pK[0]) / 2,
        AK = (iK[1] + pK[1]) / 2,
        XK = (iK[2] + pK[2]) / 2;
      let VK = 0;
      for (const rK of KK) VK = Math.max(VK, Math.hypot(rK[0] - aK, rK[1] - AK, rK[2] - XK));
      return {
        x: aK,
        y: AK,
        z: XK,
        r: VK + wK
      }
    }

    function ps(KK, wK, iK) {
      const pK = wK.x - KK.x,
        aK = wK.y - KK.y,
        AK = wK.z - KK.z,
        XK = Math.sqrt(pK * pK + aK * aK + AK * AK);
      if (XK <= wK.r + 8) return 1;
      const VK = wK.r / XK,
        rK = Math.sqrt(1 - VK * VK),
        QK = rK < -KK.cosHalf,
        WK = (pK * KK.dx + aK * KK.dy + AK * KK.dz) / XK;
      if (!QK && WK < KK.cosHalf * rK - KK.sinHalf * VK) return 0;
      const UK = iK * Bv * KK.frameMs * KK.pxPerBlock / (XK - wK.r);
      for (let vK = 0; vK < Ks.length; vK++)
        if (UK * Ks[vK] <= 1) return Ks[vK];
      return 1
    }

    function as(KK, wK) {
      return {
        name: KK,
        at: wK,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const As = [0, 0, 0];

    function Xs(KK, wK, iK) {
      let [, pK, aK, AK, XK, VK] = wK;
      const rK = Vi.e * (null !== XK && void 0 !== XK ? XK : 1),
        QK = [];
      for (let sK = 0; sK < pK.length; sK += 3) QK.push([pK[sK] + .5, pK[sK + 1] + .65, pK[sK + 2] + .5]);
      const WK = [];
      for (let sK = 0; sK < QK.length - 1; sK++) {
        const [KK, wK] = [QK[sK], QK[sK + 1]];
        WK.push([(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2])
      }
      const UK = QK.slice(1, -1),
        vK = new Uint8Array(UK.length);
      for (const sK of null !== VK && void 0 !== VK ? VK : []) vK[sK >> 1] |= 1 & sK ? 2 : 1;
      return {
        island: KK,
        length: UK.length,
        loop: AK,
        cellsPerMs: rK,
        edges: WK,
        PD: UK,
        bounds: ws([...WK, ...UK], .3),
        changed: !0,
        culled: !1,
        hide: vK,
        items: aK.map((KK => {
          let [wK, pK] = KK;
          return as(wK, (0, Vi.E)(wK, pK, iK, rK).at)
        }))
      }
    }

    function Vs(KK, wK) {
      const {
        items: iK
      } = KK;
      if (0 === iK.length) return;
      const pK = KK.length / KK.cellsPerMs,
        aK = Math.floor((wK - iK[0].at) / pK) - 1;
      if (aK > 0)
        for (const AK of iK) AK.at += aK * pK
    }

    function rs(KK, wK) {
      const iK = Math.min(Math.floor(wK), KK.length - 1),
        pK = KK.hide[iK];
      return 0 !== pK && 0 !== (pK & (wK - iK < .5 ? 1 : 2))
    }

    function Qs(KK, wK) {
      const iK = Math.min(Math.floor(wK), KK.length - 1),
        pK = wK - iK,
        aK = pK < .5,
        AK = aK ? KK.edges[iK] : KK.PD[iK],
        XK = aK ? KK.PD[iK] : KK.edges[iK + 1],
        VK = aK ? 2 * pK : 2 * pK - 1;
      As[0] = AK[0] + (XK[0] - AK[0]) * VK, As[1] = AK[1] + (XK[1] - AK[1]) * VK, As[2] = AK[2] + (XK[2] - AK[2]) * VK
    }
    const Ws = Math.PI / 4;
    class Us {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new kv, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Mq = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(KK) {
        const wK = performance.now();
        this.clock.sample(KK.baf2BeltLinesAt, wK), this.queue(KK.baf2BeltLinesAt, KK, 0, null, null, 0), this.applyDue(wK)
      }
      onMoves(KK) {
        const wK = performance.now(),
          iK = KK.baf2BeltMovesAt;
        this.clock.sample(iK, wK);
        for (const [pK, aK, AK, XK] of KK.baf2BeltMoveList) null === aK ? this.queue(iK - AK, null, pK, null, null, null !== XK && void 0 !== XK ? XK : 0) : this.queue(iK - AK, null, pK, aK, null !== XK && void 0 !== XK ? XK : null, 0);
        this.applyDue(wK)
      }
      start(KK) {
        this.pool = new lv.b(KK, {
          scale: .3,
          yaw: Ws
        }, 64), this.Mq(), window.addEventListener("resize", this.Mq)
      }
      onAfterRender(KK) {
        const {
          pool: wK
        } = this;
        if (!wK) return;
        const iK = performance.now(),
          pK = iK - this.lastRenderAt;
        this.lastRenderAt = iK, pK < 100 && (this.frameMs += .1 * (pK - this.frameMs));
        const aK = iK + this.frameMs;
        this.applyDue(aK);
        const AK = KK.cameraPosition,
          XK = wK.follow(AK);
        this.setView(KK, AK);
        const VK = this.frame++;
        for (let rK = 0; rK < this.shown.length; rK++) {
          const KK = this.shown[rK],
            iK = ps(this.view, KK.bounds, KK.cellsPerMs),
            pK = KK.culled && 0 !== iK;
          if (KK.culled = 0 === iK, !XK && !KK.changed && !pK && (0 === iK || (VK + rK) % iK !== 0)) continue;
          KK.changed = !1, KK.loop && (Vs(KK, aK), (0, Vi.A)(KK.items, KK.length, aK, KK.cellsPerMs));
          let AK = KK.length;
          for (let VK = 0; VK < KK.items.length; VK++) {
            const iK = KK.items[VK],
              pK = (0, Vi.I)(iK.at, AK, aK, KK.cellsPerMs);
            if (AK = pK - Vi.r, rs(KK, pK)) {
              null === iK.kind || iK.hidden || (iK.kind.hide(iK.slot), iK.hidden = !0);
              continue
            }
            let rK = iK.kind;
            if (null === rK) {
              if (rK = wK.kindOf(iK.name), null === rK) continue;
              iK.kind = rK, iK.slot = rK.take(), iK.hidden = !0, iK.drawn = NaN
            } else if (pK === iK.drawn && !iK.hidden && !XK) continue;
            Qs(KK, pK), rK.write(iK.slot, As[0], As[1], As[2]), iK.hidden = !1, iK.drawn = pK
          }
        }
        wK.commit()
      }
      dispose() {
        var KK;
        window.removeEventListener("resize", this.Mq), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (KK = this.pool) || void 0 === KK || KK.dispose(), this.pool = null
      }
      setView(KK, wK) {
        const {
          cameraDir: iK,
          lastDir: pK
        } = this, aK = KK.cameraDirection;
        for (let WK = 0; WK < 3; WK++) pK[WK] = iK[WK], iK[WK] = aK[WK];
        const AK = iK[0] * pK[0] + iK[1] * pK[1] + iK[2] * pK[2],
          XK = Number.isNaN(AK) ? 0 : Math.acos(Math.min(1, Math.max(-1, AK))),
          {
            width: VK,
            height: rK
          } = this,
          QK = KK.tanHalfFovX;
        ! function(KK, wK, iK, pK, aK, AK, XK) {
          let VK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          KK.x = wK[0], KK.y = wK[1], KK.z = wK[2], KK.dx = iK[0], KK.dy = iK[1], KK.dz = iK[2];
          const rK = Math.min(Math.PI, Math.atan(Math.sqrt(pK * pK + aK * aK)) + nv + VK);
          KK.cosHalf = Math.cos(rK), KK.sinHalf = Math.sin(rK), KK.pxPerBlock = AK / (2 * aK), KK.frameMs = XK
        }(this.view, wK, iK, QK, QK * rK / VK, rK * window.devicePixelRatio, this.frameMs, XK)
      }
      queue(KK, wK, iK, pK, aK, AK) {
        const XK = Math.max(this.clock.toLocal(KK), this.lastPendingAt);
        this.lastPendingAt = XK, this.pending.push({
          at: XK,
          lines: wK,
          line: iK,
          name: pK,
          pos: aK,
          idx: AK
        })
      }
      applyDue(KK) {
        const {
          pending: wK
        } = this;
        for (; this.pendingHead < wK.length && wK[this.pendingHead].at <= KK;) {
          const KK = wK[this.pendingHead++];
          if (KK.lines) this.applyLines(KK.lines, KK.at), KK.lines = null;
          else {
            const wK = this.lines.get(KK.line);
            wK && this.applyMove(wK, KK, KK.at)
          }
        }
        this.pendingHead === wK.length ? (wK.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > wK.length && (wK.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(KK, wK) {
        this.clearIsland(KK.baf2BeltIsland);
        for (const iK of KK.baf2BeltLineList) this.lines.set(iK[0], Xs(KK.baf2BeltIsland, iK, wK));
        this.shown = [...this.lines.values()]
      }
      applyMove(KK, wK, iK) {
        let {
          name: pK,
          pos: aK,
          idx: AK
        } = wK;
        KK.changed = !0, KK.loop && (Vs(KK, iK), (0, Vi.A)(KK.items, KK.length, iK, KK.cellsPerMs)), null !== pK && null !== aK ? (0, Vi.D)(KK.items, KK.length, as(pK, iK), aK, iK, KK.cellsPerMs) : null !== pK ? KK.items.push(as(pK, iK)) : KK.items.length > AK && this.release((0, Vi.L)(KK.items, KK.length, iK, KK.cellsPerMs, AK))
      }
      clearIsland(KK) {
        for (const [wK, iK] of this.lines)
          if (iK.island === KK) {
            for (const KK of iK.items) this.release(KK);
            this.lines.delete(wK)
          }
      }
      release(KK) {
        null !== KK.kind && (KK.kind.release(KK.slot), KK.kind = null, KK.slot = -1, KK.hidden = !0, KK.drawn = NaN)
      }
    }
    var vs = iK(42830),
      ss = iK(66224);

    function ts(KK) {
      let {
        depth: wK,
        store: iK,
        t: aK
      } = KK;
      const AK = function(KK) {
        const [wK, iK] = (0, pK.useState)(KK.lastPlayerY());
        return (0, dQ.f)(Na, iK), (0, pK.useEffect)((() => {
          iK(KK.lastPlayerY())
        }), [KK]), wK
      }(iK);
      if (null === AK) return null;
      const [XK, VK] = wK, rK = AK > XK ? XK : null !== VK && AK < VK ? VK : null, QK = {
        y: QA(AK),
        target: null === rK ? "" : QA(rK)
      };
      return (0, vA.jsx)("span", {
        className: sa()("Baf2QuestDepth", {
          Reached: null === rK
        }),
        children: aK(`${FQ}${null===rK?"questDepthReached":"questDepth"}`, QK)
      })
    }

    function Rs(KK) {
      let {
        also: wK,
        view: iK,
        t: pK
      } = KK;
      return (0, vA.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, vA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, vA.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vA.jsx)("strong", {
            children: pK(`${FQ}questAlsoDownHere`)
          }), (0, vA.jsx)("span", {
            className: "Baf2QuestChips",
            children: wK.map((KK => {
              let [wK, aK, AK, XK] = KK;
              return (0, vA.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": pK(`${FQ}questAlsoItem`, {
                  item: xQ(pK, iK.itemNames[wK], wK),
                  have: String(aK),
                  need: String(AK)
                }),
                children: [(0, vA.jsx)(SQ, {
                  item: wK
                }), (0, vA.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${aK}/${AK}`
                }), null !== XK && (0, vA.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: pK(`${FQ}questAlsoDepth`, {
                    y: QA(XK)
                  })
                })]
              }, wK)
            }))
          })]
        })]
      })
    }

    function cs(KK) {
      const wK = KK.firstElementChild,
        iK = wK ? wK.scrollHeight - wK.clientHeight : 0;
      return KK.getBoundingClientRect().height + Math.max(0, iK)
    }

    function Ps(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (wK.every((wK => wK.bottom <= KK))) return KK;
      let pK = 0;
      for (const {
          bottom: aK
        }
        of wK) {
        if (aK > KK + iK || aK <= pK) continue;
        wK.some((KK => KK.top < aK - .5 && KK.bottom > aK + .5)) || (pK = aK)
      }
      return pK > 0 ? pK : KK
    }

    function us(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK;
      const iK = KK.getBoundingClientRect().top,
        pK = [],
        aK = document.createTreeWalker(wK, NodeFilter.SHOW_TEXT),
        AK = document.createRange(),
        XK = KK => {
          KK.height > 0 && pK.push({
            top: KK.top - iK,
            bottom: KK.bottom - iK
          })
        };
      for (let QK = aK.nextNode(); QK; QK = aK.nextNode()) {
        var VK, rK;
        if (null !== (VK = QK.textContent) && void 0 !== VK && VK.trim() && (null === (rK = QK.parentElement) || void 0 === rK || !rK.closest(".Baf2QuestStepMark"))) {
          AK.selectNodeContents(QK);
          for (const KK of AK.getClientRects()) XK(KK)
        }
      }
      for (const QK of wK.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) XK(QK.getBoundingClientRect());
      return pK
    }
    var Ys = iK(7061),
      qs = iK(7595);

    function gs(KK) {
      let {
        expanded: wK,
        inventoryOpen: iK,
        children: aK
      } = KK;
      const AK = (0, pK.useRef)(null);
      return (0, pK.useEffect)((() => {
        const KK = AK.current,
          pK = null === KK || void 0 === KK ? void 0 : KK.closest(".RightElements"),
          aK = null === KK || void 0 === KK ? void 0 : KK.firstElementChild;
        if (!KK || !pK || !aK) return;
        const XK = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          VK = `${XK}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, ss.e)(VK, [pK, aK], (() => {
          const AK = [...document.querySelectorAll(XK)];
          if (0 === AK.length && !(0, qs.e)()) return;
          const VK = pK.getBoundingClientRect(),
            rK = 0 === AK.length ? VK.top : Math.max(...AK.map((KK => KK.getBoundingClientRect().bottom))),
            QK = iK ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (QK) {
            const wK = parseFloat(getComputedStyle(aK).marginLeft) + parseFloat(getComputedStyle(aK).marginRight),
              iK = VK.right - QK.getBoundingClientRect().right - 8 - wK;
            KK.style.setProperty("--baf2-quest-room", `${iK}px`), KK.classList.toggle("NoRoom", iK < 150)
          } else KK.style.removeProperty("--baf2-quest-room"), KK.classList.remove("NoRoom");
          const WK = rK - VK.top + 8,
            UK = function(KK, wK, iK) {
              const pK = wK.getBoundingClientRect(),
                aK = KK.getBoundingClientRect(),
                AK = (0, Ys.n)(aK.left, aK.right, pK.top + iK);
              if (null !== AK && AK < pK.bottom) return AK - pK.top;
              return pK.height - (parseFloat(getComputedStyle(wK).paddingBottom) || 0)
            }(KK, pK, WK) - 8,
            vK = window.innerHeight / 2 - VK.top;
          KK.classList.remove("Tight");
          const sK = cs(aK),
            {
              top: jK,
              maxHeight: tK
            } = function(KK, wK, iK, pK, aK) {
              const AK = Math.min(iK, Math.max(0, wK - KK)),
                XK = aK ? KK : Math.max(KK, Math.min(pK - AK / 2, wK - AK));
              return {
                top: XK,
                maxHeight: Math.max(0, wK - XK)
              }
            }(WK, UK, sK, vK, (0, UA.e)());
          let RK = tK;
          if (!wK && sK > tK) {
            RK = sK <= tK + 8 ? sK : Ps(tK, us(aK), 8);
            const wK = aK.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (wK && us(aK, wK).some((KK => KK.bottom > RK))) {
              KK.classList.add("Tight");
              const wK = cs(aK);
              RK = wK <= tK + 8 ? wK : Ps(tK, us(aK), 8)
            }
          }
          KK.style.top = `${jK}px`, KK.style.maxHeight = `${RK}px`
        }))
      }), [iK, wK]), (0, vA.jsx)("div", {
        ref: AK,
        className: sa()("Baf2QuestHud", {
          Expanded: wK
        }),
        children: aK
      })
    }

    function Is(KK) {
      let {
        amount: wK,
        t: iK
      } = KK;
      return (0, vA.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, vA.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, vA.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: iK(`${FQ}questStepsDone`, {
            amount: String(wK)
          })
        })]
      })
    }

    function Ls(KK) {
      let {
        pulse: wK
      } = KK;
      return 0 === wK ? null : (0, vA.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, wK)
    }

    function Hs(KK) {
      var wK;
      let {
        store: iK
      } = KK;
      const aK = (0, dQ.i)(ha, iK.get()),
        [AK, XK] = (0, pK.useState)(!1),
        {
          t: VK
        } = (0, ca.C)(),
        rK = (0, UA.i)(),
        QK = (0, Wa.o)(),
        WK = "inventory" === (0, Ua.z)(QK),
        UK = QK.length > 0 && !WK;
      if (! function(KK) {
          return null !== KK.name || null !== KK.side
        }(aK) || UK || "off" === aK.tutorial) return null;
      const vK = Oa(aK.rows),
        sK = vK.filter((KK => KK.done)).length,
        jK = function(KK, wK) {
          const iK = ea(KK);
          let pK = 0;
          return KK.filter(((KK, aK) => !!KK.justFinished || !(KK.done || aK < iK || pK > wK) && (pK++, !0)))
        }(aK.rows, rK ? 0 : 2),
        tK = rK ? jK : function(KK, wK) {
          const iK = wK.filter((KK => !KK.justFinished));
          if (iK.length < 2) return [...wK];
          const pK = KK.indexOf(iK[0]),
            aK = KK.indexOf(iK[iK.length - 1]),
            AK = new Set(Oa(KK));
          return KK.filter(((KK, iK) => wK.includes(KK) || KK.done && AK.has(KK) && iK > pK && iK < aK))
        }(aK.rows, jK),
        RK = AK ? aK.rows : tK,
        cK = AK || rK ? [] : function(KK, wK) {
          const iK = new Array(wK.length + 1).fill(0),
            pK = new Set(Oa(KK));
          let aK = 0;
          for (const AK of KK) aK < wK.length && AK === wK[aK] ? aK++ : AK.done && pK.has(AK) && iK[aK]++;
          return iK
        }(aK.rows, tK),
        PK = AK || tK.length < aK.rows.length || null !== aK.reward,
        uK = Ma(aK),
        YK = uK ? VK(`${FQ}questLineComplete`) : aK.tier ? GQ(VK, aK.tier) : VK(`${FQ}currentQuest`),
        qK = function(KK) {
          var wK, iK;
          if (Ma(KK)) return null;
          const pK = null === (wK = KK.chapters) || void 0 === wK ? void 0 : wK.find((wK => {
            let [iK] = wK;
            return iK === KK.tier
          }));
          if (!pK) return null;
          const aK = pK[1].filter((KK => !KK[4]));
          if (0 === aK.length) return null;
          const AK = null === (iK = KK.name) || void 0 === iK ? void 0 : iK[0],
            XK = KK => aK.findIndex((wK => wK[0] === AK && (!KK || !wK[3]))),
            VK = XK(!0),
            rK = VK >= 0 ? VK : XK(!1);
          if (rK >= 0) return [rK + 1, aK.length];
          const QK = aK.filter((KK => KK[3])).length;
          return [Math.min(QK + 1, aK.length), aK.length]
        }(aK);
      return (0, vA.jsx)(vs.g, {
        placement: "topRight",
        children: (0, vA.jsx)(gs, {
          expanded: AK,
          inventoryOpen: WK,
          children: (0, vA.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: ZQ,
            children: [null !== aK.name && (0, vA.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, vA.jsx)(Ls, {
                pulse: aK.pulse
              }), (0, vA.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, vA.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [YK, qK && (0, vA.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": VK(`${FQ}questPlaceLabel`, {
                      n: String(qK[0]),
                      total: String(qK[1])
                    }),
                    children: VK(`${FQ}questPlace`, {
                      n: String(qK[0]),
                      total: String(qK[1])
                    })
                  }), aK.tier && aK.core && !uK && (0, vA.jsx)(EQ, {
                    core: aK.core,
                    t: VK
                  })]
                })
              }), (0, vA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: VK(`${FQ}${aK.name[0]}`, yQ(aK.name[1]))
              }), (vK.length > 1 || PK) && (0, vA.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [vK.length > 1 && (0, vA.jsx)(kQ, {
                  rows: vK,
                  t: VK
                }), PK && (0, vA.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": AK,
                  onClick: () => {
                    XK(!AK)
                  },
                  children: [(0, vA.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: VK(`${FQ}questStepsToggle`, {
                      done: String(sK),
                      total: String(vK.length)
                    })
                  }), (0, vA.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: AK ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, vA.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [RK.map(((KK, wK) => {
                  var AK;
                  const XK = KK.current && aK.depth;
                  return (0, vA.jsxs)(pK.Fragment, {
                    children: [(null !== (AK = cK[wK]) && void 0 !== AK ? AK : 0) > 0 && (0, vA.jsx)(Is, {
                      amount: cK[wK],
                      t: VK
                    }), (0, vA.jsx)(lQ, {
                      row: KK,
                      view: aK,
                      t: VK,
                      extra: XK && (0, vA.jsx)(ts, {
                        depth: XK,
                        store: iK,
                        t: VK
                      })
                    })]
                  }, KK.id)
                })), (null !== (wK = cK[RK.length]) && void 0 !== wK ? wK : 0) > 0 && (0, vA.jsx)(Is, {
                  amount: cK[RK.length],
                  t: VK
                }), aK.also.length > 0 && (0, vA.jsx)(Rs, {
                  also: aK.also,
                  view: aK,
                  t: VK
                })]
              }), AK && aK.reward && (0, vA.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [VK(`${FQ}questReward`), (0, vA.jsx)(SQ, {
                  item: aK.reward
                }), xQ(VK, aK.itemNames[aK.reward], aK.reward)]
              })]
            }), aK.side && (0, vA.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Da(aK, Date.now()) && (0, vA.jsx)(Ls, {
                pulse: aK.sideCameUpAt
              }), (0, vA.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: VK(`${FQ}questSide`)
              }), (0, vA.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: VK(`${FQ}${aK.side.name[0]}`, yQ(aK.side.name[1]))
              }), (0, vA.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, vA.jsx)(lQ, {
                  row: aK.side.row,
                  view: aK,
                  t: VK
                })
              })]
            })]
          })
        })
      })
    }
    const hs = "baf2ToastView";
    class Ns {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = KK, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: KK,
          holdMs: wK
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const KK = this.dropCovered();
          KK && this.show(KK.message, KK.holdMs)
        }), 250));
        const iK = this.dropCovered();
        null !== iK && (iK.holdMs > 0 || "baf2ToastCelebrate" === iK.message.baf2ToastStyle) && "baf2ToastCelebrate" !== KK.baf2ToastStyle && this.show(iK.message, iK.holdMs);
        const pK = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== KK.baf2ToastStyle && pK > 0) return this.pending = {
          message: KK,
          holdMs: wK
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const KK = this.pending;
          this.pending = null, KK && this.present(KK.message, KK.holdMs)
        }), pK));
        this.present(KK, wK)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(KK, wK) {
        this.clearTimers(), this.pending = null;
        const iK = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: KK.baf2ToastText,
          style: KK.baf2ToastStyle,
          swapped: iK,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === KK.baf2ToastStyle ? 1500 : wK), this.OU();
        const pK = Math.min(8e3, Math.max(1e3, KK.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), pK)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.OU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.OU()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const KK = this.covering;
        return this.covering = null, KK
      }
      OU() {
        Ia.m.OU(hs, this.view, !0)
      }
    }
    var bs = iK(78),
      Cs = iK(1969);
    const Ds = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Ms(KK) {
      let {
        store: wK
      } = KK;
      const iK = (0, dQ.i)(hs, wK.get()),
        pK = null !== (0, Wa.q)(),
        aK = iK && (0, vA.jsxs)("div", {
          className: sa()("Baf2Toast", Ds[iK.style], {
            Swapped: iK.swapped,
            Leaving: iK.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === iK.style && (0, vA.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, vA.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, vA.jsx)(Ya.b, {
              text: iK.text
            })
          })]
        }, iK.id);
      return pK ? (0, bs.createPortal)((0, vA.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: aK
      }), (0, Cs.f)()) : (0, vA.jsx)(vs.g, {
        children: aK
      })
    }
    const Os = "baf2AreaView";
    class ds {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(KK, wK) {
        wK && function(KK) {
          return "home" === KK.baf2AreaPlace && void 0 !== KK.baf2AreaNameText
        }(KK) ? this.held = KK : this.show(KK)
      }
      release() {
        const KK = this.held;
        null !== KK && this.show(KK)
      }
      show(KK) {
        this.clearTimer(), this.held = null;
        const wK = void 0 === KK.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: KK,
          ms: wK
        }, this.OU(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.OU()
        }), wK)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      OU() {
        Ia.m.OU(Os, this.view, !0)
      }
    }

    function fs(KK) {
      var wK;
      let {
        store: iK
      } = KK;
      const {
        t: pK
      } = (0, ca.C)(), aK = (0, dQ.i)(Os, iK.get());
      if (!aK) return null;
      const {
        area: AK
      } = aK, XK = AK.baf2AreaResetMinutes;
      return (0, vA.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": AK.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${aK.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vA.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), AK.baf2AreaHeading && (0, vA.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: pK(AK.baf2AreaHeading)
        }), (0, vA.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (wK = AK.baf2AreaNameText) && void 0 !== wK ? wK : pK(AK.baf2AreaName)
        }), AK.baf2AreaNote && (0, vA.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: pK(AK.baf2AreaNote)
        }), void 0 !== XK && (0, vA.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: pK("buildAFactory2Game:areaWildsReset", {
            time: WA(pK, 60 * XK)
          })
        })]
      }, aK.id)
    }
    const es = "baf2GearGauge";
    class os {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      Nv(KK) {
        var wK;
        if (this.clearLinger(), null === KK.gearPowerKind) return void this.set(null);
        const iK = "jetpack" === KK.gearPowerKind && (pK = KK.gearChargeState, aK = KK.gearCharge, "flying" === pK || "charging" === pK || "outOfCharge" === pK || "ceiling" === pK || "offPlot" === pK || "noPower" === pK && aK <= 0);
        var pK, aK;
        const AK = !0 === (null === (wK = this.view) || void 0 === wK ? void 0 : wK.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          XK = iK || "jetpack" === KK.gearPowerKind && AK;
        this.set({
          gauge: KK,
          jetShown: XK
        }), XK && !iK && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(KK) {
        this.view = KK, Ia.m.OU(es, KK, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Fs = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function Zs(KK) {
      let {
        store: wK
      } = KK;
      const iK = (0, dQ.i)(es, wK.get());
      return iK ? "jetpack" === iK.gauge.gearPowerKind ? (0, vA.jsx)(xs, {
        view: iK
      }) : (0, vA.jsx)(ys, {
        gauge: iK.gauge
      }) : null
    }

    function xs(KK) {
      let {
        view: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), {
        gauge: pK
      } = wK, aK = pK.gearChargeMax > 0 ? Math.max(0, Math.min(1, pK.gearCharge / pK.gearChargeMax)) : 0, AK = Fs[pK.gearChargeState], XK = AK ? iK(AK) : null;
      return (0, vA.jsxs)("div", {
        className: sa()("Baf2JetArc", {
          Shown: wK.jetShown,
          Low: aK < .2,
          Warm: aK >= .2 && aK < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - aK)
        },
        "aria-hidden": !wK.jetShown,
        children: [(0, vA.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, vA.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: zs,
            pathLength: 100
          }), (0, vA.jsx)("path", {
            className: "Baf2JetArcFill",
            d: zs,
            pathLength: 100
          })]
        }), (0, vA.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * aK), "%"]
        }), XK && (0, vA.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: XK
        })]
      })
    }

    function ys(KK) {
      let {
        gauge: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), pK = function(KK, wK) {
        switch (wK.gearPowerKind) {
          case "skyPack":
            return KK("buildAFactory2Game:gearSkyPack", {
              charge: wK.gearCharge,
              max: wK.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return KK("buildAFactory2Game:gearIslandDraw", {
              power: aw(wK.gearIslandPower),
              cost: aw(wK.gearCostPerUse)
            });
          case "barrier":
            return KK("buildAFactory2Game:gearBarrier", {
              shield: Math.round(wK.gearCharge),
              max: wK.gearChargeMax,
              power: aw(wK.gearIslandPower)
            });
          default:
            return null
        }
      }(iK, wK);
      return null === pK ? null : (0, vA.jsx)(vs.g, {
        children: (0, vA.jsx)("div", {
          className: sa()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === wK.gearChargeState || "outOfCharge" === wK.gearChargeState
          }),
          role: "status",
          children: pK
        })
      })
    }
    const zs = (() => {
      const KK = KK => {
        const wK = KK * Math.PI / 180;
        return `${(40*Math.cos(wK)).toFixed(2)} ${(40*Math.sin(wK)).toFixed(2)}`
      };
      return `M ${KK(160)} A 40 40 0 1 1 ${KK(380)}`
    })();
    class Ss {
      constructor(KK) {
        this.onElement = KK, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      Nv(KK) {
        let wK = KK.baf2LabelsReset || KK.baf2LabelsIsland !== this.island;
        wK && (this.labels.clear(), this.island = KK.baf2LabelsIsland);
        for (const [iK, pK, aK, AK, XK] of KK.baf2LabelsList) {
          const KK = `${iK},${pK},${aK}`,
            VK = this.labels.get(KK);
          null === AK ? wK = this.labels.delete(KK) || wK : VK && VK.item === AK && (VK.count === XK || VK.count >= 0 && XK >= 0) ? VK.count !== XK && (VK.count = XK, this.writeCount(KK, XK)) : (this.labels.set(KK, {
            key: KK,
            pos: [iK, pK, aK],
            item: AK,
            count: XK
          }), this.writeCount(KK, XK), wK = !0)
        }
        if (this.changes++, wK) {
          this.snapshot = [...this.labels.values()];
          for (const KK of this.listeners) KK()
        }
      }
      bindCount(KK) {
        const wK = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${KK}`;
        let iK = this.countRefs.get(wK);
        return iK || (iK = iK => {
          var pK, aK;
          iK ? (this.countElements.set(wK, iK), this.writeCount(KK, null !== (pK = null === (aK = this.labels.get(KK)) || void 0 === aK ? void 0 : aK.count) && void 0 !== pK ? pK : -1)) : (this.countElements.delete(wK), this.countRefs.delete(wK))
        }, this.countRefs.set(wK, iK)), iK
      }
      setCountWords(KK) {
        this.countWords = KK;
        for (const [wK, iK] of this.labels) this.writePart(`words|${wK}`, KK(iK.count), iK.count)
      }
      writeCount(KK, wK) {
        this.writePart(`bare|${KK}`, rA(wK), wK), this.countElements.has(`words|${KK}`) && this.writePart(`words|${KK}`, this.countWords(wK), wK)
      }
      writePart(KK, wK, iK) {
        const pK = this.countElements.get(KK);
        if (!pK || iK < 0) return;
        const aK = pK.firstChild;
        aK && 3 === aK.nodeType && !aK.nextSibling ? aK.nodeValue !== wK && (aK.nodeValue = wK) : pK.textContent !== wK && (pK.textContent = wK)
      }
      list() {
        return this.snapshot
      }
      at(KK) {
        return this.labels.get(`${KK[0]},${KK[1]},${KK[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      bind(KK) {
        let wK = this.refs.get(KK);
        return wK || (wK = wK => {
          const iK = this.elements.get(KK);
          var pK, aK;
          iK && (null === (pK = this.onElement) || void 0 === pK || pK.call(this, iK, !1));
          wK ? (this.elements.set(KK, wK), null === (aK = this.onElement) || void 0 === aK || aK.call(this, wK, !0)) : (this.elements.delete(KK), this.refs.delete(KK))
        }, this.refs.set(KK, wK)), wK
      }
      onAfterRender(KK, wK, iK, pK) {
        for (const aK of this.snapshot) {
          const AK = this.elements.get(aK.key);
          if (!AK) continue;
          if (pK(aK.key)) {
            (0, ev.f)(AK, !0);
            continue
          }
          const XK = (0, zv.b)(AK, KK, wK, aK.pos, 1.1, 24);
          XK && iK.add(XK, AK, 0, !1)
        }
      }
    }
    const ms = (0, pK.memo)((function(KK) {
        let {
          item: wK
        } = KK;
        return (0, vA.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, vA.jsx)(ua.e, {
            itemName: wK,
            amount: 0
          })
        })
      })),
      Ts = (0, pK.memo)((function(KK) {
        let {
          label: wK,
          bindRef: iK,
          countRef: pK,
          wordsRef: aK
        } = KK;
        return (0, vA.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: iK,
          hidden: !0,
          children: [(0, vA.jsx)(ms, {
            item: wK.item
          }), wK.count >= 0 && (0, vA.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, vA.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: aK
            }), (0, vA.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: pK
            })]
          })]
        })
      })),
      Gs = (0, pK.memo)((function(KK) {
        let {
          store: wK
        } = KK;
        const {
          t: iK
        } = (0, ca.C)(), [aK, AK] = (0, pK.useState)((() => wK.list()));
        return (0, pK.useEffect)((() => (AK(wK.list()), wK.subscribe((() => {
          AK(wK.list())
        })))), [wK]), (0, pK.useEffect)((() => {
          wK.setCountWords((KK => iK("buildAFactory2Game:labelSiloCount", {
            count: rA(KK)
          })))
        }), [wK, iK]), (0, vA.jsx)("div", {
          className: "Baf2IslandLabels",
          children: aK.map((KK => -2 === KK.count ? null : (0, vA.jsx)(Ts, {
            label: KK,
            bindRef: wK.bind(KK.key),
            countRef: wK.bindCount(KK.key),
            wordsRef: wK.bindCount(KK.key, "words")
          }, KK.key)))
        })
      })),
      Es = {
        read: () => !0,
        write: () => {}
      };

    function ks(KK) {
      return `${KK[0]},${KK[1]},${KK[2]}`
    }

    function ls(KK) {
      let [wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK] = KK;
      const sK = void 0 === UK || void 0 === vK ? function(KK) {
        return [Math.floor((KK - 1) / 2), 0]
      }(AK) : [UK, vK];
      return {
        kind: 0 === rK ? "reactor" : "battery",
        box: di([wK, iK, pK], aK, AK, XK, VK, sK),
        formed: 1 === QK,
        level: WK
      }
    }
    class ns {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Es;
        this.guideSetting = KK, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = KK.read()
      }
      Nv(KK) {
        var wK;
        const iK = new Map;
        for (const pK of KK.baf2RxPlanList) {
          const KK = ls(pK);
          iK.set(ks(KK.box.ctrl), KK)
        }
        this.plans = iK, this.layouts = new Map((null !== (wK = KK.baf2RxLayouts) && void 0 !== wK ? wK : []).map((KK => {
          let [wK, iK, pK, aK] = KK;
          return [ks([wK, iK, pK]), aK]
        }))), this.predicted.clear(), KK.baf2RxFormedAt && (this.formed = {
          ctrl: KK.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const pK of [...this.startersOff]) {
          const KK = iK.get(pK);
          KK && !KK.formed || this.startersOff.delete(pK)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((KK => this.planByKey(KK)))
      }
      planAt(KK) {
        return this.planByKey(ks(KK))
      }
      predictSize(KK, wK) {
        this.predicted.set(ks(KK), wK), this.changed()
      }
      unpredict(KK) {
        this.predicted.delete(ks(KK)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(KK) {
        var wK;
        const iK = ks(KK);
        return this.predicted.has(iK) ? null : null !== (wK = this.layouts.get(iK)) && void 0 !== wK ? wK : null
      }
      showsStarter(KK) {
        return !this.startersOff.has(ks(KK))
      }
      setStarter(KK, wK) {
        const iK = ks(KK);
        wK ? this.startersOff.delete(iK) : this.startersOff.add(iK), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(KK) {
        this.guide = KK, this.guideSetting.write(KK), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(KK) {
        const wK = this.plans.get(KK);
        if (!wK) return null;
        const iK = this.predicted.get(KK);
        return iK ? {
          ...wK,
          box: ei(wK.box, wK.kind, iK[0], iK[1], iK[2])
        } : wK
      }
      changed() {
        this.version++;
        for (const KK of this.listeners) KK()
      }
    }
    var Bs = iK(866),
      Kj = iK(66034);

    function wj(KK, wK) {
      const iK = KK.w - 2,
        pK = KK.d - 2;
      return 1 === function(KK, wK, iK, pK) {
        const [aK, AK, XK] = KK;
        if (Number(aK <= 2) + Number(AK <= 2) + Number(XK <= 2) >= 2) return function(KK, wK, iK) {
          return (KK + wK + iK) % 2 === 0 ? 1 : 3
        }(wK, iK, pK);
        const [VK, rK] = aK >= AK && aK >= XK ? [iK, pK] : AK >= XK ? [wK, pK] : [wK, iK];
        return VK % 2 === 0 && rK % 2 === 0 ? 1 : 3
      }([iK, KK.h - 2, pK], wK % iK, Math.floor(wK / (iK * pK)), Math.floor(wK / iK) % pK) ? "rod" : "channel"
    }

    function ij(KK, wK, iK) {
      if ("reactor" !== KK.kind || KK.formed || !wK) return !1;
      const pK = Zi(KK.box);
      for (let aK = 0; aK < pK; aK++) {
        const KK = iK(aK);
        if (null !== KK && qi(KK)) return !1
      }
      return !0
    }

    function pj(KK, wK, iK, pK, aK) {
      var AK;
      let XK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const VK = Ti(KK.box, wK),
        rK = li(KK.kind, VK, iK);
      if ("wrong" === rK || "blocked" === rK) return "wrong";
      if (!aK) return null;
      if ("inside" === VK && "reactor" === KK.kind && "Air" === gi(iK)) {
        if (null !== XK) {
          var QK;
          const iK = MU[OU(XK, Gi(KK.box, wK))];
          return iK && null !== (QK = Vr(iK)) && void 0 !== QK ? QK : null
        }
        if (pK) return wj(KK.box, Gi(KK.box, wK))
      }
      if ("missing" !== rK) return null;
      const WK = ni(KK.kind, VK);
      return null === WK ? null : null !== (AK = Vr(WK)) && void 0 !== AK ? AK : null
    }
    const aj = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Aj(KK, wK, iK) {
      const pK = iK => {
        const pK = wK(Si(KK.box, iK));
        return null !== pK && function(KK, wK) {
          return "reactor" !== KK.kind || wK !== yi(KK.box) && "inside" !== Ti(KK.box, wK)
        }(KK, iK) && "ok" !== li(KK.kind, Ti(KK.box, iK), pK)
      };
      if (iK) {
        const AK = mi(KK.box, [Math.floor(iK[0]), Math.floor(iK[1]), Math.floor(iK[2])]);
        if (AK >= 0 && (pK(AK) || (aK = AK, "reactor" === KK.kind && "inside" === Ti(KK.box, aK) && "Air" === wK(Si(KK.box, aK))))) return AK
      }
      var aK;
      const AK = Zi(KK.box);
      for (let XK = 0; XK < AK; XK++)
        if (pK(XK)) return XK;
      return -1
    }

    function Xj(KK, wK) {
      return Math.floor(wK / (KK.w * KK.d))
    }

    function Vj(KK, wK, iK) {
      return iK >= 0 && Xj(KK, wK) > Xj(KK, iK)
    }

    function rj(KK, wK) {
      return wK >= 0 && KK.h >= 3 && Xj(KK, wK) === KK.h - 1
    }

    function Qj(KK) {
      const wK = gi(KK);
      return wK === Wi || "Collider" === wK || "Laser" === wK || wK.startsWith("_Collider ")
    }

    function Wj(KK, wK, iK, pK) {
      if (pK(KK)) return null;
      if (!aj.every((wK => {
          let [pK, aK, AK] = wK;
          const XK = iK([KK[0] + pK, KK[1] + aK, KK[2] + AK]);
          return null !== XK && !Di("reactor", XK) && "reactor" !== Ii(XK)
        }))) return null;
      const aK = Ji("reactor").min,
        AK = di([KK[0], KK[1], KK[2]], function(KK, wK) {
          const iK = wK[0] - (KK[0] + .5),
            pK = wK[2] - (KK[2] + .5);
          return Math.abs(iK) >= Math.abs(pK) ? iK >= 0 ? 2 : 4 : pK >= 0 ? 1 : 3
        }(KK, wK), aK, aK, aK, fi("reactor", aK)),
        XK = yi(AK);
      let VK = !0;
      for (let rK = 0; rK < Zi(AK) && VK; rK++) {
        if (rK === XK) continue;
        const KK = Si(AK, rK),
          wK = iK(KK);
        VK = !pK(KK) && (null === wK || !Qj(wK))
      }
      return {
        box: AK,
        fits: VK
      }
    }
    const Uj = Xr,
      vj = "baf2Goal",
      sj = [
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
      tj = .4;

    function Rj(KK, wK) {
      let [iK, pK, aK] = KK;
      const AK = (0, Kj.p)([iK - .02, pK - .02, aK - .02], [iK + 1.02, pK + 1.02, aK + 1.02], .07);
      return wK && (AK.push([
        [iK + .5, pK + 1 + .7, aK + .5],
        [.08, 1.4, .08]
      ]), AK.push([
        [iK + .5, pK + 1 + 1.4 + .2, aK + .5],
        [tj, tj, tj]
      ])), AK
    }

    function cj(KK, wK) {
      let [iK, pK, aK] = wK;
      return KK.isBlockInLoadedChunk(iK, pK, aK) ? KK.blockIdToBlockName(KK.getBlockId(iK, pK, aK)) : null
    }
    let Pj = null;
    const uj = new Set;
    let Yj = null;

    function qj(KK) {
      Pj = KK;
      for (const wK of uj) wK(KK)
    }
    class gj {
      constructor(KK) {
        var wK;
        this.plans = KK, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (wK = KK => {
          var wK, iK;
          this.setGoal(null !== (wK = null === KK || void 0 === KK ? void 0 : KK.goal) && void 0 !== wK ? wK : null, null !== (iK = null === KK || void 0 === KK ? void 0 : KK.startsBattery) && void 0 !== iK && iK)
        }, Yj ??= [Ia.m.subscribe("setDirectionArrow", (KK => {
          let {
            id: wK,
            position: iK,
            text: pK
          } = KK;
          wK === vj && qj({
            goal: [Math.floor(iK[0]), Math.floor(iK[1]), Math.floor(iK[2])],
            startsBattery: JSON.stringify(null !== pK && void 0 !== pK ? pK : null).includes("arrowStartBattery")
          })
        })), Ia.m.subscribe("clearDirectionArrow", (KK => {
          let {
            id: wK
          } = KK;
          null !== wK && wK !== vj || qj(null)
        }))], uj.add(wK), wK(Pj), () => {
          uj.delete(wK)
        })
      }
      onAfterRender(KK, wK) {
        const iK = performance.now();
        if (this.cues.length > 0) {
          const wK = .55 + .45 * Math.sin(iK / 1100 * Math.PI * 2);
          for (const iK of this.cues) KK.setGameMesh(iK, {
            visibility: wK
          })
        }
        if (iK - this.lastCheckMs < 150) return;
        this.lastCheckMs = iK;
        const pK = this.plans.all().filter((KK => {
            const [iK, pK, aK] = KK.box.ctrl;
            return (!KK.formed || null !== this.plans.layoutOf(KK.box.ctrl)) && (iK - wK[0]) ** 2 + (pK - wK[1]) ** 2 + (aK - wK[2]) ** 2 <= 2304
          })),
          aK = function(KK, wK) {
            const iK = Bs.k.TU,
              pK = new Map;
            for (const AK of wK) {
              const wK = Si(AK.box, 0),
                XK = Si(AK.box, Zi(AK.box) - 1),
                VK = [Math.min(wK[0], XK[0]), Math.min(wK[1], XK[1]), Math.min(wK[2], XK[2])].map((KK => Math.floor(KK / iK))),
                rK = [Math.max(wK[0], XK[0]), Math.max(wK[1], XK[1]), Math.max(wK[2], XK[2])].map((KK => Math.floor(KK / iK)));
              for (let iK = VK[0]; iK <= rK[0]; iK++)
                for (let wK = VK[1]; wK <= rK[1]; wK++)
                  for (let AK = VK[2]; AK <= rK[2]; AK++) {
                    var aK;
                    pK.set(`${iK},${wK},${AK}`, null !== (aK = KK.getChunkVersion(iK, wK, AK)) && void 0 !== aK ? aK : -1)
                  }
            }
            return pK
          }(KK, pK);
        this.plans.getVersion() === this.storeVersion && (function(KK, wK) {
          if (KK.size !== wK.size) return !1;
          for (const [iK, pK] of KK)
            if (wK.get(iK) !== pK) return !1;
          return !0
        }(aK, this.chunkVersions) || iK - this.lastRescanMs < 600) || (this.lastRescanMs = iK, this.storeVersion = this.plans.getVersion(), this.chunkVersions = aK, this.redraw(KK, pK))
      }
      dispose(KK) {
        this.unwatch(), Pj = null, this.clearMeshes(KK), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(KK, wK) {
        var iK;
        (null === KK || void 0 === KK ? void 0 : KK.join()) === (null === (iK = this.goal) || void 0 === iK ? void 0 : iK.join()) && wK === this.startsBattery || (this.goal = KK, this.startsBattery = wK, this.storeVersion = -1)
      }
      redraw(KK, wK) {
        const iK = wK => cj(KK, wK),
          pK = new Map,
          aK = [],
          AK = this.plans.guideOn();
        for (const QK of wK) {
          const KK = AK && ij(QK, this.plans.showsStarter(QK.box.ctrl), (KK => iK(Si(QK.box, KK)))),
            wK = "reactor" === QK.kind ? this.plans.layoutOf(QK.box.ctrl) : null,
            XK = AK && !QK.formed ? Aj(QK, iK, this.goal) : -1;
          XK >= 0 && aK.push([Si(QK.box, XK), rj(QK.box, XK)]);
          const VK = Zi(QK.box);
          for (let aK = 0; aK < VK; aK++) {
            const VK = Si(QK.box, aK),
              rK = iK(VK),
              WK = null === rK ? null : pj(QK, aK, rK, KK, AK, wK);
            if (null !== WK) {
              const KK = "wrong" !== WK && Vj(QK.box, aK, XK),
                wK = KK ? `${WK}Dim` : WK;
              let iK = pK.get(wK);
              iK || (iK = {
                draw: {
                  ghost: WK,
                  dim: KK
                },
                list: []
              }, pK.set(wK, iK)), iK.list.push(VK)
            }
          }
        }
        if (AK && this.startsBattery && this.goal) {
          const [KK, wK, aK] = this.goal, AK = [];
          for (const [pK, XK, VK] of sj) {
            const rK = [KK + pK, wK + XK, aK + VK];
            "Air" === iK(rK) && AK.push(rK)
          }
          if (AK.length > 0) {
            var XK;
            const KK = null !== (XK = pK.get("cell")) && void 0 !== XK ? XK : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            KK.list.push(...AK), pK.set("cell", KK)
          }
        }
        const VK = [...pK.keys()].sort(),
          rK = [...VK.map((KK => `${KK}:${pK.get(KK).list.join(";")}`)), `cue:${aK.join(";")}`].join("|");
        if (rK !== this.shownKey) {
          this.shownKey = rK, this.clearMeshes(KK);
          for (const wK of VK) {
            const {
              draw: iK,
              list: aK
            } = pK.get(wK);
            this.meshes.push(this.build(KK, iK, aK))
          }
          for (const [wK, iK] of aK) this.cues.push((0, Kj.l)(KK, Rj(wK, iK), jj))
        }
      }
      build(KK, wK, iK) {
        let {
          ghost: pK,
          dim: aK
        } = wK;
        const {
          size: AK,
          colour: XK,
          alpha: VK
        } = Uj[pK], rK = iK[0], QK = [], WK = [];
        for (const [UK, vK, sK] of iK)(0, Kj.g)(QK, WK, [UK - rK[0] + .5, vK - rK[1] + .5, sK - rK[2] + .5], [AK, AK, AK]);
        return KK.createGameMesh({
          positions: QK,
          indices: WK
        }, {
          rgb: XK,
          alpha: VK * (aK ? .3 : 1)
        }, rK)
      }
      clearMeshes(KK) {
        for (const wK of [...this.meshes, ...this.cues]) KK.disposeGameMesh(wK);
        this.meshes = [], this.cues = []
      }
    }
    const Ij = [.56, .83, 1],
      Lj = [1, .3, .25];
    class Hj {
      constructor(KK) {
        this.plans = KK, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(KK, wK, iK) {
        var pK;
        const aK = performance.now();
        if (aK - this.lastCheckMs < 150) return;
        this.lastCheckMs = aK;
        const AK = wK => cj(KK, wK),
          XK = null === (pK = KK.vy(wK)) || void 0 === pK ? void 0 : pK.name,
          VK = XK && "Reactor Frame" === gi(XK) ? KK.getTargetedBlock() : null,
          rK = VK ? [VK.RD[0], VK.RD[1], VK.RD[2]] : null,
          QK = null !== rK && "Air" === AK(rK) && rK.every(((KK, wK) => Math.abs(KK + .5 - iK[wK]) <= 8)) ? Wj(rK, iK, AK, (KK => this.inPlan(KK))) : null,
          WK = QK ? `${QK.box.ctrl.join()}|${QK.box.rot}|${QK.fits}` : "";
        WK !== this.shownKey && this.show(KK, WK, QK)
      }
      dispose(KK) {
        this.clear(KK), this.shownKey = ""
      }
      inPlan(KK) {
        return this.plans.all().some((wK => mi(wK.box, KK) >= 0))
      }
      show(KK, wK, iK) {
        if (this.clear(KK), this.shownKey = wK, !iK) return;
        const {
          box: pK,
          fits: aK
        } = iK, AK = aK ? Ij : Lj, {
          lo: XK,
          hi: VK
        } = sr(pK);
        this.meshes.push((0, Kj.l)(KK, (0, Kj.p)(XK, VK, .05), {
          rgb: AK,
          alpha: 1
        }));
        const rK = [],
          QK = Si(pK, 0)[1];
        for (let WK = 0; WK < pK.w * pK.d; WK++) {
          const [KK, , wK] = Si(pK, WK);
          rK.push([
            [KK + .5, QK + .02 + .01, wK + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Kj.l)(KK, rK, {
          rgb: AK,
          alpha: .25
        }))
      }
      clear(KK) {
        for (const wK of this.meshes) KK.disposeGameMesh(wK);
        this.meshes = []
      }
    }
    const hj = "buildAFactory2Game:";

    function Nj(KK, wK, iK) {
      const pK = KK => {
          const [iK, pK, aK] = KK.box.ctrl;
          return iK === wK[0] && pK === wK[1] && aK === wK[2]
        },
        aK = KK.find((KK => pK(KK) || mi(KK.box, wK) >= 0));
      if (!aK) return null;
      const AK = function(KK, wK, iK) {
        const {
          w: pK,
          h: aK,
          d: AK
        } = KK.box, XK = "reactor" === KK.kind ? `${hj}rxTitle` : `${hj}batTitle`;
        if (KK.formed) return {
          key: `${hj}lookPlanFormed`,
          kindKey: XK,
          w: pK,
          h: aK,
          d: AK,
          count: 0
        };
        let VK = 0,
          rK = 0;
        for (let WK = 0; WK < Zi(KK.box); WK++) {
          const wK = iK(Si(KK.box, WK)),
            pK = null === wK ? "ok" : li(KK.kind, Ti(KK.box, WK), wK);
          VK += "missing" === pK ? 1 : 0, rK += "wrong" === pK || "blocked" === pK ? 1 : 0
        }
        const QK = function(KK, wK, iK) {
          if (wK < 0 || null === iK) return;
          const pK = Ti(KK.box, wK),
            aK = li(KK.kind, pK, iK);
          return "blocked" === aK ? `${hj}lookWhy_blocked` : "wrong" === aK ? "ctrl" === pK ? `${hj}lookWhy_ctrl` : `${hj}lookWhy_reactor_${pK}` : void 0
        }(KK, mi(KK.box, wK), iK([wK[0], wK[1], wK[2]]));
        if (VK > 0) return {
          key: `${hj}lookPlanToBuild`,
          kindKey: XK,
          w: pK,
          h: aK,
          d: AK,
          count: VK,
          why: QK
        };
        if (rK > 0) return {
          key: `${hj}lookPlanTakeOut`,
          kindKey: XK,
          w: pK,
          h: aK,
          d: AK,
          count: rK,
          why: QK
        };
        return {
          key: "reactor" === KK.kind ? `${hj}lookPlanNoRods` : `${hj}lookPlanDone`,
          kindKey: XK,
          w: pK,
          h: aK,
          d: AK,
          count: 0
        }
      }(aK, wK, iK);
      return "reactor" === aK.kind && pK(aK) ? {
        ...AK,
        ctrl: !0
      } : AK
    }

    function bj(KK, wK) {
      return KK === wK || null !== KK && null !== wK && KK.key === wK.key && KK.kindKey === wK.kindKey && KK.w === wK.w && KK.h === wK.h && KK.d === wK.d && KK.count === wK.count && KK.why === wK.why && KK.ctrl === wK.ctrl
    }

    function Cj() {
      return performance.now()
    }
    class Dj {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cj;
        this.now = KK, this.sentAt = void 0, this.sentAt = KK()
      }
      answered() {
        return this.age() > Ha.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class Jj {
      constructor() {
        this.echoes = []
      }
      add(KK) {
        this.echoes = this.echoes.filter((KK => !KK.answered())), this.echoes.push(KK)
      }
      answered() {
        var KK, wK;
        return null === (KK = null === (wK = this.echoes.at(-1)) || void 0 === wK ? void 0 : wK.answered()) || void 0 === KK || KK
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((KK => KK.answered()))
      }
      age() {
        var KK, wK;
        return null !== (KK = null === (wK = this.echoes.at(-1)) || void 0 === wK ? void 0 : wK.age()) && void 0 !== KK ? KK : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Mj {
      constructor(KK) {
        this.send = KK, this.value = null, this.sent = null, this.echoes = new Jj, this.down = !1, this.timer = null
      }
      shown(KK) {
        return null === this.value ? KK : this.down || this.value !== this.sent ? this.value : KK === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), KK) : this.value
      }
      pendingFor(KK) {
        return null !== this.value && this.value === this.sent && KK !== this.value ? this.echoes.age() : null
      }
      assume(KK, wK) {
        this.disarm(), this.down = !1, this.value = KK, this.sent = KK, this.echoes.clear(), this.echoes.add(wK)
      }
      press() {
        this.down = !0
      }
      drag(KK) {
        this.value = KK, this.arm(this.down ? 1e3 : 400)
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
      arm(KK) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), KK)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Oj {
      constructor() {
        this.pending = new Map
      }
      set(KK, wK, iK) {
        var pK;
        const aK = null !== (pK = this.pending.get(KK)) && void 0 !== pK ? pK : {
          on: wK,
          echoes: new Jj
        };
        aK.on = wK, aK.echoes.add(iK), this.pending.set(KK, aK)
      }
      shown(KK) {
        let wK = KK;
        for (const [iK, {
            on: pK,
            echoes: aK
          }] of this.pending) 0 !== (KK & iK) === pK && aK.agreeCounts() || aK.answered() ? this.pending.delete(iK) : wK = pK ? wK | iK : wK & ~iK;
        return wK
      }
      pendingMask() {
        let KK = 0;
        for (const wK of this.pending.keys()) KK |= wK;
        return KK
      }
      pendingFor(KK) {
        let wK = null;
        for (const [pK, {
            on: aK,
            echoes: AK
          }] of this.pending) {
          if (void 0 !== KK && 0 !== (KK & pK) === aK) continue;
          const XK = AK.age();
          var iK;
          if (null !== XK) wK = Math.max(null !== (iK = wK) && void 0 !== iK ? iK : 0, XK)
        }
        return wK
      }
      clear() {
        this.pending.clear()
      }
    }
    class dj {
      constructor() {
        this.dims = null, this.echoes = new Jj, this.unmet = null
      }
      shown(KK) {
        var wK;
        return this.dims && (fj(this.dims, KK) && this.echoes.agreeCounts() || this.echoes.answered()) && (fj(this.dims, KK) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (wK = this.dims) && void 0 !== wK ? wK : KK
      }
      takeUnmet() {
        const KK = this.unmet;
        return this.unmet = null, KK
      }
      set(KK, wK) {
        this.dims = KK, this.echoes.add(wK)
      }
      pendingFor(KK) {
        return null === this.dims || KK && fj(this.dims, KK) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function fj(KK, wK) {
      return KK[0] === wK[0] && KK[1] === wK[1] && KK[2] === wK[2]
    }
    class ej {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cj;
        this.now = KK, this.taps = new Map
      }
      tap(KK, wK, iK) {
        return !this.busy(KK) && (this.taps.set(KK, {
          at: this.now(),
          done: wK
        }), iK(), !0)
      }
      settle(KK) {
        for (const [wK, iK] of [...this.taps]) iK.done(KK) && this.taps.delete(wK)
      }
      busy(KK) {
        const wK = this.taps.get(KK);
        return !!wK && (!(this.now() - wK.at >= Ha.c) || (this.taps.delete(KK), !1))
      }
      busyIds() {
        const KK = new Set;
        for (const wK of [...this.taps.keys()]) this.busy(wK) && KK.add(wK);
        return KK
      }
      clear() {
        this.taps.clear()
      }
    }

    function oj() {
      return performance.now()
    }

    function Fj(KK) {
      const wK = KK.baf2RxNeed.map((KK => {
        let [wK, iK] = KK;
        return [wK, iK]
      }));
      return JSON.stringify([KK.baf2RxFormed, wK, KK.baf2RxBad, KK.baf2RxCells])
    }

    function Zj(KK, wK) {
      const iK = 0 !== (wK & MK),
        pK = 0 !== (KK.baf2RxFlags & MK);
      return !iK || pK || "running" !== KK.baf2RxState && "idle" !== KK.baf2RxState ? !iK && pK && "scram" === KK.baf2RxState && KK.baf2RxFuel > 0 ? "idle" : KK.baf2RxState : "scram"
    }

    function xj(KK) {
      return JSON.stringify([KK.baf2BatFormed, KK.baf2BatNeed, KK.baf2BatBad])
    }

    function yj(KK) {
      return KK.join(",")
    }
    class zj {
      constructor() {
        this.listeners = new Set
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      notify() {
        for (const KK of this.listeners) KK()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Sj {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(KK, wK) {
        this.lastAt = KK, this.lastUntil = KK + wK
      }
      answered(KK) {
        return this.lastAt >= KK || KK < this.lastUntil
      }
    }
    class mj {
      constructor(KK, wK) {
        this.send = KK, this.now = wK, this.hold = new dj, this.picked = null, this.notTaken = null
      }
      shown(KK) {
        const wK = this.hold.shown(KK);
        if (this.hold.takeUnmet() && this.picked) {
          var iK;
          const {
            plans: wK,
            ctrl: pK,
            at: aK
          } = this.picked;
          this.picked = null, wK.unpredict(pK), null === (iK = this.notTaken) || void 0 === iK || iK.call(this, KK, aK)
        }
        return wK
      }
      pendingFor(KK) {
        return this.hold.pendingFor(KK)
      }
      Lj(KK, wK, iK) {
        KK.predictSize(wK, iK), this.picked = {
          plans: KK,
          ctrl: wK,
          at: this.now()
        }, this.send(JK(wK, "plan", ...iK)), this.hold.set(iK, new Dj(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Tj {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oj;
        this.plans = KK, this.readInterior = wK, this.sendRequest = iK, this.now = pK, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new Oj, this.throttle = void 0, this.oneShots = void 0, this.listeners = new zj, this.redraw = null, this.size = new mj(iK, pK), this.oneShots = new ej(pK), this.throttle = new Mj((KK => this.sendEchoed("throttle", KK)))
      }
      set(KK) {
        !KK.baf2RxOpen && this.raw && yj(this.raw.baf2RxAt) === yj(KK.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(KK), this.OU(KK)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(KK) {
        this.size.notTaken = KK
      }
      resize(KK) {
        this.raw && (this.size.Lj(this.plans, this.raw.baf2RxAt, KK), this.OU(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const KK = this.raw.baf2RxAt;
        this.plans.setStarter(KK, !this.plans.showsStarter(KK)), this.OU(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.OU(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.OU(this.raw)
      }
      send(KK) {
        if (this.raw) {
          for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
          this.sendRequest(JK(this.raw.baf2RxAt, KK, ...iK))
        }
      }
      tap(KK, wK) {
        this.raw && this.oneShots.tap(KK, function(KK, wK) {
          if ("start" === KK) return KK => 0 === (KK.baf2RxFlags & MK);
          if ("odConfirm" === KK) return KK => 0 !== (KK.baf2RxFlags & OK);
          const iK = Fj(wK);
          return KK => Fj(KK) !== iK
        }(KK, this.raw), wK) && ("start" === KK && (this.startedAt = this.now()), this.OU(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(MK, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(KK, wK) {
        if (!this.raw) return;
        const iK = KK === MK ? this.sendEchoed(wK ? "scram" : "start") : this.sendEchoed("od", wK ? 1 : 0);
        this.flags.set(KK, wK, iK), wK && KK === MK && this.throttle.assume(0, iK), this.OU(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(KK) {
        this.throttle.drag(KK), this.raw && this.OU(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.OU(this.raw)
      }
      subscribe(KK) {
        return this.listeners.subscribe(KK)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(KK) {
        for (var wK = arguments.length, iK = new Array(wK > 1 ? wK - 1 : 0), pK = 1; pK < wK; pK++) iK[pK - 1] = arguments[pK];
        return this.sendRequest(JK(this.raw.baf2RxAt, KK, ...iK)), new Dj(this.now)
      }
      OU(KK) {
        var wK;
        this.raw = KK;
        const iK = this.flags.shown(KK.baf2RxFlags),
          pK = {
            ...KK,
            baf2RxFlags: iK,
            baf2RxTarget: this.throttle.shown(KK.baf2RxTarget),
            baf2RxState: Zj(KK, iK)
          },
          aK = this.size.shown(pK.baf2RxDims),
          AK = this.throttle.pendingFor(),
          XK = [this.throttle.pendingFor(KK.baf2RxTarget), this.flags.pendingFor(KK.baf2RxFlags), this.size.pendingFor(KK.baf2RxDims)].some((KK => null !== KK)),
          VK = this.oneShots.busyIds(),
          rK = pK.baf2RxAt;
        let QK, WK, UK = null,
          vK = [Math.max(0, aK[0] - 2), Math.max(0, aK[1] - 2), Math.max(0, aK[2] - 2)];
        if (pK.baf2RxFormed) {
          const [KK, wK, iK] = pK.baf2RxDims;
          vK = [Math.max(0, KK - 2), Math.max(0, wK - 2), Math.max(0, iK - 2)], QK = Array.from(pK.baf2RxCells, Number), WK = `${vK.join(",")}:${pK.baf2RxCells}`
        } else {
          var sK;
          const KK = null === (sK = this.plans.planAt(rK)) || void 0 === sK ? void 0 : sK.box,
            wK = KK ? ei(KK, "reactor", ...aK) : di(rK, 1, ...aK, fi("reactor", aK[0])),
            iK = this.readInterior(wK);
          UK = dV(vK, iK), QK = iK, WK = `${vK.join(",")}:${iK.join("")}`
        }(null === (wK = this.looksOf) || void 0 === wK ? void 0 : wK.key) !== WK && (this.looksOf = {
          key: WK,
          looks: xV(vK, QK)
        }), this.view = {
          status: pK,
          dims: aK,
          plan: UK,
          inner: vK,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(rK),
          odConfirmed: this.odConfirmed || 0 !== (pK.baf2RxFlags & ZK),
          guide: this.plans.guideOn(),
          throttlePending: null !== AK,
          pendingFlags: this.flags.pendingMask(),
          busy: VK,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (XK || VK.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.OU(this.raw)
        }), 250))
      }
    }
    class Gj {
      constructor(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oj;
        this.plans = KK, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new zj, this.redraw = null, this.size = new mj(wK, iK), this.oneShots = new ej(iK)
      }
      set(KK) {
        !KK.baf2BatOpen && this.view && yj(this.view.status.baf2BatAt) === yj(KK.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(KK), this.OU(KK)
      }
      tap(KK, wK) {
        if (!this.view) return;
        const iK = xj(this.view.status);
        this.oneShots.tap(KK, (KK => xj(KK) !== iK), wK) && this.OU(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(KK) {
        this.size.notTaken = KK
      }
      resize(KK) {
        this.view && (this.size.Lj(this.plans, this.view.status.baf2BatAt, KK), this.OU(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.OU(this.view.status)
      }
      subscribe(KK) {
        return this.listeners.subscribe(KK)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      OU(KK) {
        const wK = this.size.shown(KK.baf2BatDims),
          iK = this.oneShots.busyIds();
        this.view = {
          status: KK,
          dims: wK,
          capacity: ir(wK, KK.baf2BatDims) ? KK.baf2BatCapacity : SV(...wK),
          guide: this.plans.guideOn(),
          busy: iK
        }, this.listeners.notify(), iK.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.OU(this.view.status)
        }), 250))
      }
    }
    const Ej = "buildAFactory2Game:";

    function kj() {
      var KK;
      const wK = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!wK) return null;
      const iK = wK.querySelector(".ExitButton");
      return function(KK, wK) {
        const iK = wK ? wK.left - 8 : KK.right;
        return {
          left: KK.left,
          top: KK.top,
          width: Math.max(0, iK - KK.left),
          height: KK.height
        }
      }(wK.getBoundingClientRect(), null !== (KK = null === iK || void 0 === iK ? void 0 : iK.getBoundingClientRect()) && void 0 !== KK ? KK : null)
    }
    const lj = (0, pK.memo)((function(KK) {
      let {
        store: wK
      } = KK;
      const {
        t: iK
      } = (0, ca.C)(), [aK, AK] = (0, pK.useState)((() => wK.get())), [XK, VK] = (0, pK.useState)((() => performance.now()));
      (0, pK.useEffect)((() => (AK(wK.get()), wK.subscribe((() => {
        AK(wK.get()), VK(performance.now())
      })))), [wK]);
      const {
        alarm: rK,
        boomAt: QK
      } = aK, WK = null !== rK && null !== rK.secs, [UK, vK] = (0, pK.useState)(null);
      (0, pK.useEffect)((() => {
        if (!WK) return;
        vK(kj());
        const KK = setInterval((() => {
          VK(performance.now()), vK(kj())
        }), 250);
        return () => {
          clearInterval(KK)
        }
      }), [WK]);
      const [sK, jK] = (0, pK.useState)(!1);
      return (0, pK.useEffect)((() => {
        if (QK === -1 / 0) return;
        jK(!0);
        const KK = setTimeout((() => {
          jK(!1)
        }), 1300);
        return () => {
          clearTimeout(KK)
        }
      }), [QK]), (0, vA.jsxs)(vA.Fragment, {
        children: [null !== rK && (0, vA.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: iK(rK.hot ? `${Ej}rxAlarmSiren` : `${Ej}rxAlarmDamaged`, {
            amount: String(rK.damage)
          })
        }), null !== rK && null !== rK.secs && (0, vA.jsx)("div", {
          className: UK ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== UK && void 0 !== UK ? UK : void 0,
          "aria-live": "assertive",
          children: iK(`${Ej}rxAlarmCountdown`, {
            amount: String((tK = rK.secs, RK = XK - rK.receivedAt, Math.max(1, Math.ceil(tK - RK / 1e3))))
          })
        }), sK && (0, vA.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var tK, RK
    }));
    class nj {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      Nv(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const iK = KK.baf2RxAlarmAt.join(",");
        let pK = this.snapshot.boomAt;
        if (KK.baf2RxAlarmBoom) this.byReactor.delete(iK), pK = wK;
        else if (KK.baf2RxAlarmDamage <= 0) this.byReactor.delete(iK);
        else {
          var aK;
          this.byReactor.set(iK, {
            damage: KK.baf2RxAlarmDamage,
            secs: null !== (aK = KK.baf2RxAlarmSecs) && void 0 !== aK ? aK : null,
            hot: !0 === KK.baf2RxAlarmHot,
            receivedAt: wK
          })
        }
        this.OU(pK)
      }
      retain(KK) {
        let wK = !1;
        for (const iK of [...this.byReactor.keys()]) KK.has(iK) || (this.byReactor.delete(iK), wK = !0);
        wK && this.OU(this.snapshot.boomAt)
      }
      has(KK) {
        return this.byReactor.has(KK)
      }
      get() {
        return this.snapshot
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      OU(KK) {
        let wK = null;
        for (const iK of this.byReactor.values())(!wK || iK.damage > wK.damage) && (wK = iK);
        this.snapshot = {
          alarm: wK,
          boomAt: KK
        };
        for (const iK of this.listeners) iK()
      }
    }
    const Bj = {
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

    function Kt(KK) {
      return [KK[0], KK[1], KK[2]]
    }

    function wt(KK) {
      return `${KK[0]},${KK[1]},${KK[2]}`
    }
    class it {
      constructor(KK) {
        if (this.plans = KK, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var KK;
            return {
              active: this.glows.flatMap((KK => {
                let {
                  record: wK
                } = KK;
                return wK ? [wK] : []
              })),
              log: [...null !== (KK = this.devLog) && void 0 !== KK ? KK : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var KK;
        return null !== (KK = this.devLog) && void 0 !== KK ? KK : []
      }
      check(KK, wK, iK) {
        const pK = new Set(wK.map((KK => wt(KK.box.ctrl))));
        for (const XK of function(KK, wK) {
            const iK = [],
              pK = new Map(KK);
            KK.clear();
            for (const aK of wK) {
              const wK = ks(aK.box.ctrl),
                AK = aK.formed ? aK.level : 0;
              KK.set(wK, AK), AK > 0 && 0 === pK.get(wK) && iK.push(aK)
            }
            return iK
          }(this.levels, this.plans.all())) pK.has(wt(XK.box.ctrl)) && this.show(KK, XK, "on", iK);
        const aK = this.plans.lastFormed();
        if (null === aK || aK.receivedAt <= this.flashedAt) return null;
        this.flashedAt = aK.receivedAt;
        const AK = function(KK, wK) {
          var iK;
          const pK = ks(KK);
          return null !== (iK = wK.find((KK => ks(KK.box.ctrl) === pK))) && void 0 !== iK ? iK : null
        }(aK.ctrl, wK);
        return AK && this.show(KK, AK, "formed", iK), AK
      }
      fade(KK, wK) {
        0 !== this.glows.length && (this.glows = this.glows.filter((iK => {
          let {
            mesh: pK,
            glow: aK,
            startMs: AK,
            record: XK
          } = iK;
          const VK = (wK - AK) / Bj[aK].ms;
          return VK >= 1 ? (KK.disposeGameMesh(pK), XK && (XK.endMs = wK), !1) : (KK.setGameMesh(pK, {
            visibility: "formed" === aK ? 1 - VK : Math.sin(Math.PI * VK)
          }), !0)
        })))
      }
      dispose(KK) {
        for (const {
            mesh: iK
          }
          of this.glows) KK.disposeGameMesh(iK);
        this.glows = [], this.levels.clear();
        const wK = "undefined" !== typeof window ? window : null;
        (null === wK || void 0 === wK ? void 0 : wK.baf2Glows) === this.devAccessor && delete wK.baf2Glows
      }
      show(KK, wK, iK, pK) {
        const {
          lo: aK,
          hi: AK
        } = sr(wK.box);
        let XK = null;
        this.devLog && (XK = {
          glow: iK,
          ctrl: Kt(wK.box.ctrl),
          lo: Kt(aK),
          hi: Kt(AK),
          startMs: pK,
          endMs: null
        }, this.devLog.push(XK), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(KK, iK, (0, Kj.p)(aK, AK, Bj[iK].thick)),
          glow: iK,
          startMs: pK,
          record: XK
        })
      }
      build(KK, wK, iK) {
        const pK = (0, Kj.l)(KK, iK, {
          rgb: Bj[wK].colour,
          alpha: 1
        });
        return KK.setGameMesh(pK, {
          visibility: 0
        }), pK
      }
    }
    const pt = 1 / .6,
      At = {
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
        blendMode: RV.d.Standard,
        soft: !0
      },
      Xt = {
        ...At,
        size: [.25, .4],
        count: 2
      };

    function Vt(KK) {
      return {
        colours: [KK, KK],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: RV.d.Add,
        soft: !1
      }
    }
    const rt = Vt([150, 225, 255]),
      Qt = Vt([185, 145, 255]),
      Wt = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Ut(KK) {
      const wK = Lw[KK];
      return null === wK.fuelSlot || Ew(wK) ? Wt.includes(KK) ? Qt : rt : At
    }
    const vt = {
        kind: "smokePuff"
      },
      st = [.2, .025, .2];

    function jt(KK, wK) {
      const [
        [iK, pK, aK],
        [AK, XK, VK]
      ] = KK.colours;
      return {
        texture: KK.soft ? vt : "square_particle",
        capacity: wK,
        minLifeTime: KK.life[0] / pt,
        maxLifeTime: KK.life[1] / pt,
        minEmitPower: KK.power[0] * pt,
        maxEmitPower: KK.power[1] * pt,
        minSize: KK.size[0],
        maxSize: KK.size[1],
        emitRate: 0,
        gravity: [0, KK.lift * pt * pt, 0],
        dir1: [-KK.spread, 1, -KK.spread],
        dir2: [KK.spread, 1, KK.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [iK, pK, aK, KK.alpha],
          maxColor: [AK, XK, VK, KK.alpha]
        }, {
          timeFraction: 1,
          minColor: [iK, pK, aK, 0],
          maxColor: [AK, XK, VK, 0]
        }],
        blendMode: KK.blendMode
      }
    }
    class tt {
      constructor(KK) {
        this.fixed = KK, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(KK, wK, iK) {
        var pK;
        if (iK === this.lastFrame) return !1;
        this.lastFrame = iK;
        const aK = this.at;
        aK[0] = wK[0] + .5, aK[1] = wK[1] + 1.025, aK[2] = wK[2] + .5;
        const AK = null !== (pK = this.fixed) && void 0 !== pK ? pK : VK() ? Xt : At;
        let XK = this.particles.get(AK);
        return XK || (XK = KK.createParticles(function(KK) {
          return jt(KK, Math.ceil(12 * KK.count * KK.life[1]) + KK.count)
        }(AK), {
          pos: aK,
          half: st
        }), this.particles.set(AK, XK)), XK.moveTo(aK), XK.emit(AK.count), !0
      }
      dispose() {
        for (const KK of this.particles.values()) KK.stop();
        this.particles.clear()
      }
    }
    class Rt {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(KK) {
        this.indexed = !0;
        for (const wK of Pw) {
          const iK = Ut(wK);
          for (let pK = 1; pK <= 4; pK++) {
            const aK = KK.blockNameToBlockId(`${wK}|meta|rot${pK}|Running`, !0);
            if (null === aK) continue;
            let AK = this.pufferIndexByStyle.get(iK);
            void 0 === AK && (AK = this.pufferList.push(new tt(iK === At ? null : iK)) - 1, this.pufferIndexByStyle.set(iK, AK)), this.pufferIndexById[aK] = AK + 1
          }
        }
      }
      onAfterRender(KK, wK) {
        this.indexed || this.index(KK);
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250) / 1e3;
        this.lastMs = iK, this.frame++, KK.particlesEnabled() ? (this.scan(KK, wK), this.puff(KK, pK)) : this.sources = []
      }
      dispose() {
        for (const KK of this.pufferList) KK.dispose();
        this.sources = [], this.found = []
      }
      scan(KK, wK) {
        0 === this.scanRow && (this.origin = [Math.floor(wK[0]) - 12, Math.floor(wK[1]) - 6, Math.floor(wK[2]) - 12]);
        const iK = Math.min(this.scanRow + 16, 325),
          [pK, aK, AK] = this.origin,
          XK = this.hits;
        XK.length = 0;
        for (let VK = this.scanRow; VK < iK; VK++) {
          const wK = pK + VK % 25,
            iK = aK + Math.floor(VK / 25);
          KK.scanBlocks(wK, iK, AK, wK + 1, iK + 1, AK + 25, this.pufferIndexById, XK)
        }
        for (let VK = 0; VK < XK.length; VK += 4) {
          const KK = XK[VK + 3];
          this.found.push({
            pos: [XK[VK], XK[VK + 1], XK[VK + 2]],
            jr: KK,
            puffer: this.pufferList[this.pufferIndexById[KK] - 1]
          })
        }
        this.scanRow = iK, 325 === iK && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(KK, wK) {
        const iK = this.sources.length;
        if (0 !== iK) {
          this.budget = Math.min(this.budget + Math.min(iK / 1.2, 12) * wK, 2);
          for (let wK = 0; wK < iK && this.budget >= 1; wK++) {
            const wK = this.sources[this.cursor % iK];
            this.cursor = (this.cursor + 1) % iK, KK.getBlockId(wK.pos[0], wK.pos[1], wK.pos[2]) === wK.jr && (wK.puffer.puff(KK, wK.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const ct = {
        ...Vt([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      Pt = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function ut(KK) {
      return 0 === KK.spots.length ? 0 : Math.min(1 * KK.level, 4)
    }

    function Yt(KK) {
      return 0 === KK.glass.length ? 0 : Math.min(.75 * KK.level, 3)
    }

    function qt(KK) {
      return `${KK.ctrl.join(",")}:${KK.rot}:${KK.cu},${KK.cv}:${KK.w},${KK.h},${KK.d}`
    }

    function gt(KK, wK) {
      const iK = wK.w - 2,
        pK = wK.h - 2,
        aK = wK.d - 2,
        AK = [];
      for (let XK = 0; XK < iK * pK * aK; XK++) {
        const VK = XK % iK,
          rK = Math.floor(XK / iK) % aK,
          QK = Math.floor(XK / (iK * aK));
        if (VK > 0 && VK < iK - 1 && rK > 0 && rK < aK - 1 && QK > 0 && QK < pK - 1) continue;
        const WK = Si(wK, Ei(wK, XK)),
          UK = cj(KK, WK);
        if (null !== UK && "Fuel Rod" === gi(UK))
          for (const wK of Pt) {
            const iK = [WK[0] + wK[0], WK[1] + wK[1], WK[2] + wK[2]];
            Lt(KK, iK) && AK.push(Ht(iK, wK))
          }
      }
      return AK
    }

    function It(KK, wK) {
      const {
        lo: iK,
        hi: pK
      } = sr(wK), aK = [];
      for (let AK = iK[0]; AK < pK[0]; AK++)
        for (let wK = iK[1]; wK < pK[1]; wK++) {
          const XK = AK === iK[0] || AK === pK[0] - 1 || wK === iK[1] || wK === pK[1] - 1 ? 1 : Math.max(1, pK[2] - 1 - iK[2]);
          for (let VK = iK[2]; VK < pK[2]; VK += XK) {
            const XK = [AK, wK, VK];
            if (!Lt(KK, XK)) continue;
            const rK = AK === iK[0] ? Pt[1] : AK === pK[0] - 1 ? Pt[0] : VK === iK[2] ? Pt[5] : VK === pK[2] - 1 ? Pt[4] : wK === iK[1] ? Pt[3] : Pt[2];
            aK.push(Ht(XK, rK))
          }
        }
      return aK
    }

    function Lt(KK, wK) {
      const iK = cj(KK, wK);
      return null !== iK && "Reactor Glass" === gi(iK)
    }

    function Ht(KK, wK) {
      return [
        [KK[0] + .5 + .55 * wK[0], KK[1] + .5 + .55 * wK[1], KK[2] + .5 + .55 * wK[2]],
        [0 === wK[0] ? .4 : .02, 0 === wK[1] ? .4 : .02, 0 === wK[2] ? .4 : .02]
      ]
    }
    class ht {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(KK, wK, iK, pK) {
        const aK = [],
          AK = new Set;
        for (const QK of wK) {
          var XK, VK, rK;
          const {
            box: wK
          } = QK;
          if ("reactor" !== QK.kind || QK.level <= 0 || (wK.ctrl[0] - iK[0]) ** 2 + (wK.ctrl[1] - iK[1]) ** 2 + (wK.ctrl[2] - iK[2]) ** 2 > 576) continue;
          const WK = qt(wK);
          AK.add(WK);
          let UK = this.spots.get(WK);
          if ((!UK || pK - UK.at > 3e3) && (UK = {
              at: pK,
              spots: gt(KK, wK),
              glass: It(KK, wK)
            }, this.spots.set(WK, UK)), 0 === UK.spots.length && 0 === UK.glass.length) continue;
          const vK = this.sparking.find((KK => KK.key === WK));
          aK.push({
            key: WK,
            level: QK.level,
            spots: UK.spots,
            glass: UK.glass,
            budget: null !== (XK = null === vK || void 0 === vK ? void 0 : vK.budget) && void 0 !== XK ? XK : 0,
            cursor: null !== (VK = null === vK || void 0 === vK ? void 0 : vK.cursor) && void 0 !== VK ? VK : 0,
            glassBudget: null !== (rK = null === vK || void 0 === vK ? void 0 : vK.glassBudget) && void 0 !== rK ? rK : 0
          })
        }
        for (const QK of this.spots.keys()) AK.has(QK) || this.spots.delete(QK);
        this.sparking = aK
      }
      emit(KK, wK, iK) {
        var pK;
        if (0 === this.sparking.length || !KK.particlesEnabled() || iK === this.lastFrame) return;
        this.lastFrame = iK;
        let aK = 0,
          AK = 0;
        for (const jK of this.sparking) aK += ut(jK), AK += Yt(jK);
        const XK = aK > 8 ? 8 / aK : 1,
          VK = AK > 6 ? 6 / AK : 1;
        let rK, QK = null,
          WK = null;
        for (const jK of this.sparking) jK.budget = Math.min(jK.budget + ut(jK) * XK * wK, 2), jK.budget >= 1 && (!QK || jK.budget > QK.budget) && (QK = jK), jK.glassBudget = Math.min(jK.glassBudget + Yt(jK) * VK * wK, 2), jK.glassBudget >= 1 && (!WK || jK.glassBudget > WK.glassBudget) && (WK = jK);
        if (QK) QK.budget--, rK = QK.spots[QK.cursor++ % QK.spots.length];
        else {
          if (!WK) return;
          WK.glassBudget--, rK = WK.glass[Math.floor(Math.random() * WK.glass.length)]
        }
        const [UK, vK] = rK, sK = null !== (pK = this.emitter) && void 0 !== pK ? pK : this.create(KK, UK, vK);
        sK.moveTo(UK, vK), sK.emit(ct.count)
      }
      dispose() {
        var KK;
        null === (KK = this.emitter) || void 0 === KK || KK.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(KK, wK, iK) {
        const pK = Math.ceil(14 * ct.count * ct.life[1]) + ct.count;
        return this.emitter = KK.createParticles(jt(ct, pK), {
          pos: wK,
          half: iK
        }), this.emitter
      }
    }
    const Nt = [2, 3.2],
      bt = 1 / 3,
      Ct = 1 / .6,
      Dt = {
        texture: vt,
        capacity: Math.ceil(18 * Nt[1]) + 4,
        minLifeTime: Nt[0] / Ct,
        maxLifeTime: Nt[1] / Ct,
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
        blendMode: RV.d.Standard
      };
    class Jt {
      constructor(KK) {
        this.plans = KK, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new ht, this.frame = 0, this.outline = new it(KK)
      }
      onAfterRender(KK, wK, iK) {
        const pK = performance.now(),
          aK = 0 === this.lastMs ? 0 : Math.min(pK - this.lastMs, 250) / 1e3;
        if (this.lastMs = pK, this.outline.fade(KK, pK), this.puff(KK, aK, iK), this.sparks.emit(KK, aK, this.frame++), pK - this.lastCheckMs < 150) return;
        this.lastCheckMs = pK;
        const AK = this.plans.all().filter((KK => KK.formed && Mt(KK.box.ctrl, iK) <= 4096));
        this.plumes = AK.filter((KK => "reactor" === KK.kind && KK.level > 0)).map((KK => ({
          box: KK.box,
          level: KK.level
        }))), this.updateHums(KK, wK, AK, iK), this.sparks.update(KK, AK, iK, pK), this.chimeFormed(KK, wK, AK, pK)
      }
      dispose(KK) {
        var wK;
        this.outline.dispose(KK), null === (wK = this.steam) || void 0 === wK || wK.dispose(), this.steam = null, this.sparks.dispose();
        for (const iK of this.hums.values()) iK.stop();
        this.hums.clear()
      }
      chimeFormed(KK, wK, iK, pK) {
        const aK = this.outline.check(KK, iK, pK);
        aK && KK.playSound(wK, "exp_levelup", .6, 1, {
          ki: [aK.box.ctrl[0] + .5, aK.box.ctrl[1], aK.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(KK, wK, iK) {
        const pK = this.plumes;
        if (0 === pK.length || !KK.particlesEnabled()) return void(this.plumeBudget = 0);
        const aK = pK.reduce(((KK, wK) => KK + 3 * wK.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + aK * wK, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let AK = this.plumeCursor % (aK / 3);
        this.plumeCursor++;
        let XK = pK[0];
        for (const UK of pK) {
          if (AK < UK.level) {
            XK = UK;
            break
          }
          AK -= UK.level
        }
        const {
          lo: VK,
          hi: rK
        } = sr(XK.box);
        if (function(KK, wK, iK) {
            const pK = Math.max(KK[0] - iK[0], 0, iK[0] - wK[0]),
              aK = Math.max(KK[2] - iK[2], 0, iK[2] - wK[2]);
            return Math.hypot(pK, iK[1] - wK[1], aK)
          }(VK, rK, iK) < 6 && Math.random() > bt) return;
        const QK = [(VK[0] + rK[0]) / 2, rK[1] + .05, (VK[2] + rK[2]) / 2],
          WK = [(rK[0] - VK[0]) / 2 - .5, .05, (rK[2] - VK[2]) / 2 - .5];
        this.steam ??= KK.createParticles(Dt, {
          pos: QK,
          half: WK
        }), this.steam.moveTo(QK, WK), this.steam.emit(1)
      }
      updateHums(KK, wK, iK, pK) {
        const aK = new Map;
        for (const XK of iK) "reactor" === XK.kind && XK.level > 0 && Mt(XK.box.ctrl, pK) <= 576 && aK.set(`${AK=XK.box.ctrl,`${AK[0]},${AK[1]},${AK[2]}`}:${XK.level}`, XK);
        var AK;
        for (const [XK, VK] of this.hums) aK.has(XK) || (VK.stop(), this.hums.delete(XK));
        for (const [XK, VK] of aK) {
          if (this.hums.has(XK)) continue;
          const {
            lo: iK,
            hi: pK
          } = sr(VK.box), aK = [(iK[0] + pK[0]) / 2, iK[1], (iK[2] + pK[2]) / 2], AK = KK.playSound(wK, "rocketEngineLoop", .08 + .06 * VK.level, .55, {
            ki: aK,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          AK && this.hums.set(XK, AK)
        }
      }
    }

    function Mt(KK, wK) {
      return (KK[0] - wK[0]) ** 2 + (KK[1] - wK[1]) ** 2 + (KK[2] - wK[2]) ** 2
    }
    class Ot {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      Nv(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const pK = [KK.baf2BombAt[0], KK.baf2BombAt[1], KK.baf2BombAt[2]],
          aK = KK.baf2BombR;
        if (KK.baf2BombBoom) {
          const KK = Math.hypot(wK[0] - pK[0], wK[1] - pK[1], wK[2] - pK[2]);
          this.OU({
            fuse: null,
            blast: {
              at: pK,
              r: aK,
              receivedAt: iK,
              distance: KK,
              flash: KK <= 3 * aK
            }
          })
        } else this.OU({
          ...this.snapshot,
          fuse: KK.baf2BombMs > 0 ? {
            at: pK,
            r: aK,
            endsAt: iK + KK.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      OU(KK) {
        this.snapshot = KK;
        for (const wK of this.listeners) wK()
      }
    }
    const dt = (0, pK.memo)((function(KK) {
      var wK;
      let {
        store: iK
      } = KK;
      const {
        t: aK
      } = (0, ca.C)(), [AK, XK] = (0, pK.useState)((() => iK.get())), [VK, rK] = (0, pK.useState)((() => performance.now()));
      (0, pK.useEffect)((() => (XK(iK.get()), iK.subscribe((() => {
        XK(iK.get()), rK(performance.now())
      })))), [iK]);
      const {
        fuse: QK,
        blast: WK
      } = AK;
      (0, pK.useEffect)((() => {
        if (!QK) return;
        const KK = setInterval((() => {
          rK(performance.now())
        }), 250);
        return () => {
          clearInterval(KK)
        }
      }), [QK]);
      const [UK, vK] = (0, pK.useState)(!1);
      (0, pK.useEffect)((() => {
        if (null === WK || void 0 === WK || !WK.flash) return;
        vK(!0);
        const KK = setTimeout((() => {
          vK(!1)
        }), 2500);
        return () => {
          clearTimeout(KK)
        }
      }), [WK]);
      const sK = QK ? function(KK, wK) {
        return KK.endsAt <= wK ? 0 : Math.ceil((KK.endsAt - wK) / 1e3)
      }(QK, VK) : 0;
      return (0, vA.jsxs)(vA.Fragment, {
        children: [sK > 0 && (0, vA.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: aK("buildAFactory2Game:bombCountdown", {
            amount: String(sK),
            radius: String(null !== (wK = null === QK || void 0 === QK ? void 0 : QK.r) && void 0 !== wK ? wK : 0)
          })
        }), UK && (0, vA.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function ft(KK) {
      const wK = Math.min(4, Math.max(1, KK / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * KK / 4)),
        capSpread: Math.min(5 * KK / 8, 24 * wK),
        capThick: 6 * wK,
        stemHalfWidth: 3 * wK,
        puffScale: wK
      }
    }
    class et {
      constructor() {
        this.held = !1
      }
      hold(KK) {
        KK.getCameraFar() < 1e3 && (KK.setCameraFar(1e3), this.held = !0)
      }
      release(KK) {
        this.held && (this.held = !1, KK.setCameraFar(null))
      }
    }
    const ot = 1 / .6,
      Ft = [.2, .1, .2],
      Zt = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      xt = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: RV.d.Standard,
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
      yt = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: RV.d.Standard,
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
      zt = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: RV.d.Standard,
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
      St = {
        texture: vt,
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
        blendMode: RV.d.Add
      };
    class mt {
      constructor(KK) {
        this.store = KK, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new et, this.timers = []
      }
      onAfterRender(KK, wK) {
        const iK = performance.now(),
          pK = 0 === this.lastMs ? 0 : Math.min(iK - this.lastMs, 250) / 1e3;
        this.lastMs = iK;
        const {
          fuse: aK,
          blast: AK
        } = this.store.get();
        null !== AK && AK !== this.shownBlast && (this.shownBlast = AK, this.startBlast(KK, wK, AK, iK));
        const XK = KK.particlesEnabled();
        null !== aK && aK.endsAt > iK && XK ? this.emitBeacon(KK, aK, pK, iK) : this.beaconBudget = 0, null !== this.cloud && (iK - this.cloud.startMs > 33e3 ? this.disposeCloud(KK) : (this.far.hold(KK), XK && this.emitCloud(KK, pK, iK)))
      }
      dispose(KK) {
        var wK;
        null === (wK = this.beacon) || void 0 === wK || wK.dispose(), this.beacon = null, this.disposeCloud(KK);
        for (const iK of this.timers) clearTimeout(iK);
        this.timers.length = 0
      }
      emitBeacon(KK, wK, iK, pK) {
        const aK = wK.endsAt - pK < 5e3 ? 350 : 1e3,
          AK = .5 + .5 * Math.sin(2 * Math.PI * pK / aK);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * AK * iK, 4), this.beaconBudget < 1) return;
        const XK = Math.floor(this.beaconBudget);
        this.beaconBudget -= XK;
        const [VK, rK, QK] = wK.at, WK = [VK + .5, rK + 1.1, QK + .5];
        this.beacon ??= KK.createParticles(St, {
          pos: WK,
          half: Ft
        }), this.beacon.moveTo(WK), this.beacon.emit(XK)
      }
      startBlast(KK, wK, iK, pK) {
        var aK;
        null === (aK = this.beacon) || void 0 === aK || aK.dispose(), this.beacon = null, this.disposeCloud(KK);
        const AK = (0, jV.isMobile)() ? .5 : 1;
        this.streams = [xt, yt, zt].map((KK => {
          const wK = Math.round(KK.count * AK);
          return {
            spec: KK,
            particles: null,
            rate: wK / ((KK.toMs - KK.fromMs) / 1e3),
            budget: 0,
            left: wK
          }
        })), this.cloud = {
          blast: iK,
          startMs: pK
        };
        const XK = Math.max(.25, 1 - iK.distance / (6 * iK.r)),
          VK = iK.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [iK, pK, aK] of Zt) Gt(KK, wK, iK, XK * pK, aK)
        }), VK))
      }
      emitCloud(KK, wK, iK) {
        const {
          blast: pK,
          startMs: aK
        } = this.cloud, AK = iK - aK, [XK, VK, rK] = pK.at, QK = ft(pK.r);
        for (const WK of this.streams) {
          const {
            spec: iK
          } = WK;
          if (WK.left <= 0 || AK < iK.fromMs) continue;
          WK.budget += WK.rate * wK;
          const aK = Math.min(Math.floor(WK.budget), WK.left);
          if (aK < 1) continue;
          WK.budget -= aK, WK.left -= aK;
          const UK = WK.particles ??= this.createStream(KK, iK, pK);
          if (iK === xt) {
            const KK = QK.stemHalfWidth;
            UK.moveTo([XK, VK + 1, rK], [KK, 1, KK])
          } else if (iK === yt) {
            const KK = QK.capSpread * Math.min(1, (AK - iK.fromMs) / 3e3),
              wK = Math.sqrt(Math.random()),
              pK = 2 * Math.random() * Math.PI,
              aK = Math.cos(pK) * wK,
              WK = Math.sin(pK) * wK,
              vK = XK + aK * KK,
              sK = rK + WK * KK,
              jK = QK.capThick,
              tK = VK + QK.capHeight + jK * (1 - wK * wK) * 2;
            UK.setDirections([.7 * aK, .05, .7 * WK], [aK, .2, WK]), UK.moveTo([vK, tK, sK], [jK, jK, jK])
          } else {
            this.ringAngle += 2.39996;
            const KK = Math.cos(this.ringAngle),
              wK = Math.sin(this.ringAngle);
            UK.setDirections([KK, .05, wK], [KK, .1, wK]), UK.moveTo([XK + 2 * KK, VK + .5, rK + 2 * wK], [0, .5, 0])
          }
          UK.emit(aK)
        }
      }
      createStream(KK, wK, iK) {
        const {
          r: pK
        } = iK, aK = Math.max(wK.life[0], pK / 25), AK = wK === zt ? [.9 * aK, aK] : wK.life, XK = ft(pK), VK = wK === zt ? 1 : XK.puffScale, rK = {
          texture: vt,
          capacity: wK.count + 4,
          minLifeTime: AK[0] / ot,
          maxLifeTime: AK[1] / ot,
          minSize: wK.size[0] * VK,
          maxSize: wK.size[1] * VK,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, wK.gravity * ot * ot, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: wK.from[0],
            maxColor: wK.from[1]
          }, {
            timeFraction: .6,
            minColor: Tt(wK.from[0], wK.to[0]),
            maxColor: Tt(wK.from[1], wK.to[1])
          }, {
            timeFraction: 1,
            minColor: wK.to[0],
            maxColor: wK.to[1]
          }],
          blendMode: wK.blend
        };
        if (wK === xt) {
          const KK = XK.capHeight / ((AK[0] + AK[1]) / 2);
          rK.minEmitPower = .9 * KK * ot, rK.maxEmitPower = 1.05 * KK * ot, rK.dir1 = [-.1, 1, -.1], rK.dir2 = [.1, 1, .1]
        } else wK === yt ? (rK.minEmitPower = 1.2, rK.maxEmitPower = 2, rK.dir1 = [-1, .05, -1], rK.dir2 = [1, .2, 1]) : (rK.minEmitPower = 39.583333333333336, rK.maxEmitPower = 41.66666666666667, rK.dir1 = [1, 0, 0], rK.dir2 = [1, 0, 0]);
        return KK.createParticles(rK, {
          pos: iK.at
        })
      }
      disposeCloud(KK) {
        for (const iK of this.streams) {
          var wK;
          null === (wK = iK.particles) || void 0 === wK || wK.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(KK)
      }
    }

    function Tt(KK, wK) {
      return [(KK[0] + wK[0]) / 2, (KK[1] + wK[1]) / 2, (KK[2] + wK[2]) / 2, .75 * KK[3]]
    }

    function Gt(KK, wK, iK, pK, aK) {
      try {
        KK.playSound(wK, iK, pK, aK)
      } catch (AK) {
        console.error(AK)
      }
    }
    const Et = {
        capacity: 720,
        perS: 100
      },
      kt = {
        capacity: 320,
        perS: 44
      };
    class lt {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(KK, wK) {
        this.zone = {
          centre: [...KK.centre],
          r: KK.r,
          band: KK.band ? [KK.band[0], KK.band[1]] : void 0
        }, this.endsAt = wK
      }
      stop() {
        this.zone = null
      }
      Nv(KK, wK) {
        const {
          baf2FalloutMs: iK,
          baf2FalloutAt: pK,
          baf2FalloutR: aK,
          baf2FalloutY: AK
        } = KK;
        iK > 0 && pK && void 0 !== aK ? this.start({
          centre: pK,
          r: aK,
          band: AK
        }, wK + iK) : this.stop()
      }
      perS(KK, wK, iK) {
        const pK = this.zone;
        if (!pK) return 0;
        const aK = this.endsAt - KK;
        return aK <= 0 ? (this.zone = null, 0) : pK.band && (wK[1] < pK.band[0] || wK[1] > pK.band[1]) || Math.hypot(wK[0] - pK.centre[0], wK[2] - pK.centre[2]) > pK.r ? 0 : iK.perS * Math.min(1, aK / 5e3)
      }
    }
    const nt = [5, 7],
      Bt = [24, 8, 24],
      KR = .5,
      wR = 1 / .6,
      iR = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class pR {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, jV.isMobile)();
        this.state = new lt, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(KK) {
          return KK ? kt : Et
        }(KK)
      }
      startFallout(KK, wK) {
        this.state.start(KK, wK)
      }
      stopFallout() {
        this.state.stop()
      }
      Nv(KK) {
        this.state.Nv(KK, performance.now())
      }
      onAfterRender(KK, wK) {
        var iK;
        const pK = performance.now(),
          aK = 0 === this.lastMs ? 0 : Math.min(pK - this.lastMs, 250) / 1e3;
        this.lastMs = pK;
        const AK = this.state.perS(pK, wK, this.tier);
        if (AK <= 0 || !KK.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + AK * aK, AK / 4);
        const XK = Math.floor(this.budget);
        if (XK < 1) return;
        this.budget -= XK;
        const VK = this.at;
        VK[0] = wK[0], VK[1] = wK[1] + 12, VK[2] = wK[2];
        const rK = null !== (iK = this.systems) && void 0 !== iK ? iK : this.create(KK, VK),
          QK = this.amounts;
        QK[0] = 0, QK[1] = 0;
        for (let WK = 0; WK < XK; WK++) QK[Math.random() < .3 ? 1 : 0]++;
        for (let WK = 0; WK < rK.length; WK++) QK[WK] > 0 && (rK[WK].moveTo(VK, Bt), rK[WK].emit(QK[WK]))
      }
      dispose() {
        for (const wK of null !== (KK = this.systems) && void 0 !== KK ? KK : []) {
          var KK;
          wK.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(KK, wK) {
        return this.systems = iR.map((iK => {
          let {
            rgba: [pK, aK, AK, XK],
            share: VK
          } = iK;
          const rK = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * VK),
            minLifeTime: nt[0] / wR,
            maxLifeTime: nt[1] / wR,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [KR, -1, KR],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pK, aK, AK, 0]
            }, {
              timeFraction: .15,
              minColor: [pK, aK, AK, XK]
            }, {
              timeFraction: .8,
              minColor: [pK, aK, AK, XK]
            }, {
              timeFraction: 1,
              minColor: [pK, aK, AK, 0]
            }],
            blendMode: RV.d.Standard
          };
          return KK.createParticles(rK, {
            pos: wK,
            half: Bt
          })
        })), this.systems
      }
    }
    const aR = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function AR(KK) {
      const wK = /\|rot(\d)/.exec(KK);
      return aR[wK ? Number(wK[1]) : 1]
    }
    var XR = iK(425),
      VR = iK(66232);
    const rR = new Set(XR.i);

    function QR(KK) {
      if (-2 !== KK.count) return null;
      const wK = lK(KK.item);
      return null !== wK && rR.has(wK) ? wK : null
    }

    function WR(KK) {
      const {
        width: wK,
        height: iK
      } = (0, VR.d)(KK).hitBoxDimensions;
      return .55 / Math.max(wK, iK)
    }

    function UR(KK, wK, iK) {
      if (!iK) return !1;
      const pK = KK[0] + .5 - wK[0],
        aK = KK[1] + .5 - wK[1],
        AK = KK[2] + .5 - wK[2];
      return pK * pK + aK * aK + AK * AK <= 576
    }

    function vR(KK, wK) {
      return Math.atan2(KK[0], KK[2]) + Math.PI + wK
    }

    function sR(KK, wK) {
      const iK = 2 * Math.PI;
      return (KK + iK * wK / 1e4) % iK
    }
    class jR {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = KK, this.now = wK, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = KK.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(KK, wK) {
        if (0 === this.farms.size) return;
        const iK = this.now(),
          pK = Number.isNaN(this.frameMs) ? 0 : Math.min(iK - this.frameMs, 100);
        this.frameMs = iK, iK - this.checkedMs >= 1e3 && (this.checkedMs = iK, this.check(KK, wK));
        for (const aK of this.farms.values()) aK.shown && aK.running && null !== aK.model && pK > 0 && (aK.spin = sR(aK.spin, pK), aK.model.setPose(aK.feet, vR(aK.front, aK.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const KK of this.farms.values()) this.drop(KK);
        this.farms.clear()
      }
      sync() {
        const KK = new Set;
        for (const wK of this.labels.list()) {
          const iK = QR(wK);
          if (null === iK) continue;
          KK.add(wK.key);
          const pK = this.farms.get(wK.key);
          if ((null === pK || void 0 === pK ? void 0 : pK.mob) === iK) continue;
          pK && this.drop(pK);
          const [aK, AK, XK] = wK.pos;
          this.farms.set(wK.key, {
            pos: wK.pos,
            feet: [aK + .5, AK + 1, XK + .5],
            mob: iK,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [wK, iK] of this.farms) KK.has(wK) || (this.drop(iK), this.farms.delete(wK));
        this.checkedMs = -1 / 0
      }
      check(KK, wK) {
        for (const iK of this.farms.values()) {
          const [pK, aK, AK] = iK.pos, XK = cj(KK, iK.pos);
          null !== XK && gi(XK) === zK && UR(iK.pos, wK, "Air" === cj(KK, [pK, aK + 1, AK])) ? (iK.running = XK.endsWith("|Running"), iK.front = AR(XK), null === iK.model && (iK.model = KK.createMobModel(iK.mob, WR(iK.mob)), null === iK.model) || (iK.model.setPose(iK.feet, vR(iK.front, iK.spin)), iK.shown || (iK.model.setVisible(!0), iK.shown = !0))) : (iK.shown && null !== iK.model && iK.model.setVisible(!1), iK.shown = !1)
        }
      }
      drop(KK) {
        var wK;
        null === (wK = KK.model) || void 0 === wK || wK.dispose(), KK.model = null, KK.shown = !1
      }
    }
    class tR {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(KK) {
        var wK;
        this.island = KK.baf2ColIsland, this.islandSite = (wK = KK.baf2ColSite) && 8 === wK.length ? {
          spawnXZ: [wK[0], wK[1]],
          coreXZ: [wK[2], wK[3]],
          minXZ: [wK[4], wK[5]],
          maxXZ: [wK[6], wK[7]]
        } : null, this.views = KK.baf2ColList.map((KK => ({
          entry: Ww(KK)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(KK) {
        this.status = KK, this.emit()
      }
      onOpen(KK) {
        this.openHeld = KK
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
        return this.views.map((KK => KK.entry))
      }
      entryAtRoot(KK) {
        var wK;
        return null === (wK = this.views.find((wK => {
          let {
            entry: iK
          } = wK;
          return iK.focus[0] === KK[0] && iK.focus[1] === KK[1] + 1 && iK.focus[2] === KK[2]
        }))) || void 0 === wK ? void 0 : wK.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(KK, wK) {
        return Pr(this.entries(), KK, wK)
      }
      lookSource() {
        return {
          handles: KK => Ap(KK) >= 0 || Xp(KK),
          line: (KK, wK) => this.lookLine(KK, wK),
          version: () => this.beamsVersion
        }
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const KK of this.listeners) KK()
      }
    }
    const RR = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((KK => KK / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((KK => [KK, KK + 1, KK + 2, KK, KK + 2, KK + 3]))
    };

    function cR(KK, wK, iK, pK, aK, AK, XK) {
      let VK = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const rK = Math.cos(VK),
        QK = Math.sin(VK),
        WK = KK.positions.length / 3,
        {
          positions: UK,
          indices: vK
        } = RR;
      for (let sK = 0; sK < UK.length; sK += 3) {
        const VK = UK[sK] * aK,
          WK = UK[sK + 2] * XK;
        KK.positions.push(wK + VK * rK + WK * QK, iK + UK[sK + 1] * AK, pK - VK * QK + WK * rK)
      }
      for (const sK of vK) KK.indices.push(WK + sK)
    }

    function PR(KK) {
      let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return wK < 1 ? {
        rgb: KK,
        alpha: wK
      } : {
        rgb: KK,
        alpha: 1,
        opaque: !0
      }
    }
    class uR {
      constructor(KK, wK) {
        this.style = KK, this.perSource = wK, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(KK) {
        this.sources = KK, 0 === KK.length && (this.budget = 0)
      }
      wv(KK, wK, iK) {
        const pK = this.sources.length;
        if (0 !== pK) {
          var aK, AK;
          this.budget = Math.min(this.budget + (aK = pK, AK = this.perSource, Math.min(aK * AK, Mr) * wK), 2);
          for (let wK = 0; wK < pK && this.budget >= 1; wK++) {
            const wK = this.sources[this.cursor % pK];
            this.cursor = (this.cursor + 1) % pK;
            if (!(Math.max(Math.abs(wK.x - iK[0]), Math.abs(wK.y - iK[1]), Math.abs(wK.z - iK[2])) > 32)) return this.puff(KK, wK), void this.budget--
          }
        }
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.dispose(), this.particles = null, this.sources = []
      }
      puff(KK, wK) {
        let {
          x: iK,
          y: pK,
          z: aK,
          h: AK,
          faces: XK
        } = wK;
        const VK = function(KK, wK, iK, pK, aK) {
            const [AK, XK, VK] = aK[Math.floor(Math.random() * aK.length)], rK = .04, QK = (KK, wK, iK) => KK > 0 ? wK + iK + rK : KK < 0 ? wK - rK : wK + .1, WK = (KK, wK, iK) => KK > 0 ? wK + iK + rK : KK < 0 ? wK - rK : wK + iK - .1, UK = [QK(AK, KK, 1), QK(XK, wK, pK), QK(VK, iK, 1)], vK = [WK(AK, KK, 1), WK(XK, wK, pK), WK(VK, iK, 1)];
            return {
              pos: [(UK[0] + vK[0]) / 2, (UK[1] + vK[1]) / 2, (UK[2] + vK[2]) / 2],
              half: [(vK[0] - UK[0]) / 2, (vK[1] - UK[1]) / 2, (vK[2] - UK[2]) / 2],
              out: [AK, XK, VK]
            }
          }(iK, pK, aK, AK, XK),
          {
            style: rK
          } = this,
          QK = this.particles ??= KK.createParticles(jt(rK, Math.ceil(rK.count * Mr * rK.life[1]) + 4), VK);
        QK.moveTo(VK.pos, VK.half);
        const [WK, UK, vK] = VK.out, sK = rK.spread;
        QK.setDirections([WK - sK, .6 + UK, vK - sK], [WK + sK, 1 + UK, vK + sK]), QK.emit(rK.count)
      }
    }
    const YR = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class qR {
      constructor() {
        this.green = new uR(dr.green, Dr), this.pink = new uR(dr.pink, Jr), this.colliders = [], this.lastMs = 0
      }
      setSources(KK) {
        this.colliders = KK;
        const wK = [],
          iK = [];
        for (const pK of KK) {
          const [KK, aK, AK] = pK.focus;
          wK.push({
            x: KK,
            y: aK - 1,
            z: AK,
            h: 2,
            faces: YR
          });
          for (let wK = 0; wK < 4; wK++) {
            if (!pK.live[wK]) continue;
            const [KK, aK, AK] = Qp(pK.focus, wK, Bi.LASER_D), [XK, , VK] = rp[wK], rK = YR.filter((KK => KK[0] !== XK || KK[2] !== VK || 0 !== KK[1]));
            iK.push({
              x: KK,
              y: aK,
              z: AK,
              h: 1,
              faces: rK
            })
          }
        }
        this.green.setSources(wK), this.pink.setSources(iK)
      }
      onAfterRender(KK) {
        const wK = performance.now(),
          iK = 0 === this.lastMs ? 0 : Math.min(wK - this.lastMs, 250) / 1e3;
        if (this.lastMs = wK, 0 === this.colliders.length || !KK.particlesEnabled()) return;
        const pK = KK.getCameraPosition();
        this.green.wv(KK, iK, pK), this.pink.wv(KK, iK, pK)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const gR = 1.04,
      IR = PR([1, 120 / 255, 220 / 255]),
      LR = PR([1, .25, .25], .35);
    class HR {
      constructor(KK) {
        this.store = KK, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new qR
      }
      onAfterRender(KK) {
        this.store.version() !== this.builtVersion && this.rebuild(KK);
        const wK = performance.now();
        for (const iK of this.beams) {
          const pK = 1 + .35 * Math.sin(wK / 700 * Math.PI * 2 + iK.phase);
          KK.setGameMesh(iK.mesh, {
            scale: [iK.alongX ? 1 : pK, pK, iK.alongX ? pK : 1]
          })
        }
        this.glow.onAfterRender(KK)
      }
      dispose(KK) {
        this.clear(KK), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(KK) {
        this.clear(KK), this.builtVersion = this.store.version();
        const wK = [];
        for (const {
            entry: iK
          }
          of this.store.colliders()) iK.on && iK.live.some(Boolean) && (this.addBeams(KK, iK), wK.push(iK)), iK.blockers.length > 0 && this.addMarkers(KK, iK);
        this.glow.setSources(wK)
      }
      addBeams(KK, wK) {
        const [iK, pK, aK] = wK.focus, AK = Cr - .25, XK = (.25 + Cr) / 2;
        for (let VK = 0; VK < 4; VK++) {
          if (!wK.live[VK]) continue;
          const [rK, , QK] = rp[VK], WK = 0 !== rK, UK = {
            positions: [],
            indices: []
          };
          cR(UK, 0, 0, 0, WK ? AK : .2, .2, WK ? .2 : AK);
          const vK = [iK + .5 + rK * XK, pK + .5, aK + .5 + QK * XK],
            sK = KK.createGameMesh(UK, IR, vK);
          this.meshes.push(sK), this.beams.push({
            mesh: sK,
            alongX: WK,
            phase: VK * Math.PI / 2
          })
        }
      }
      addMarkers(KK, wK) {
        const iK = wK.blockers[0],
          pK = {
            positions: [],
            indices: []
          };
        for (const [aK, AK, XK] of wK.blockers) cR(pK, aK - iK[0] + .5, AK - iK[1] + .5, XK - iK[2] + .5, gR, gR, gR);
        this.meshes.push(KK.createGameMesh(pK, LR, iK))
      }
      clear(KK) {
        for (const wK of this.meshes) KK.disposeGameMesh(wK);
        this.meshes = [], this.beams = []
      }
    }
    const hR = [.56, .83, 1],
      NR = [1, .73, .08],
      bR = [1, .25, .25],
      CR = [.85, .85, .85],
      DR = [.3, .45, .6];

    function JR(KK, wK, iK, pK) {
      let aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        AK = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const XK = aK / 2,
        VK = aK + AK;
      for (const rK of [-XK, XK])
        for (const aK of [-XK, XK]) cR(KK, wK, iK + rK, pK + aK, VK, AK, AK), cR(KK, wK + rK, iK, pK + aK, AK, VK, AK), cR(KK, wK + rK, iK + aK, pK, AK, AK, VK)
    }

    function MR(KK) {
      return wK => KK.isBlockInLoadedChunk(wK[0], wK[1], wK[2]) && 0 === KK.getBlockId(wK[0], wK[1], wK[2])
    }

    function OR(KK) {
      return KK.map((KK => {
        let {
          free: wK,
          blocked: iK,
          gaps: pK,
          supports: aK
        } = KK;
        return `${wK.join(";")}|${iK.join(";")}|${pK.join(";")}|${aK.join(";")}`
      })).join("/")
    }

    function dR(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        aK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const AK = wK[0],
        XK = {
          positions: [],
          indices: []
        };
      for (const [VK, rK, QK] of wK) JR(XK, VK - AK[0] + .5, rK - AK[1] + .5, QK - AK[2] + .5, pK, aK);
      return KK.createGameMesh(XK, iK, AK)
    }
    class fR {
      constructor(KK) {
        this.store = KK, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(KK, wK, iK) {
        var pK;
        const aK = null === (pK = KK.vy(wK)) || void 0 === pK ? void 0 : pK.name;
        if (aK !== wp && aK !== Kp) return void("" !== this.shownKey && this.show(KK, "", []));
        const AK = performance.now();
        if (AK - this.lastCheckMs >= 200 && (this.lastCheckMs = AK, aK === wp ? this.check(KK, iK) : this.preview(KK, iK)), this.pulses.length > 0) {
          const wK = 1 + .12 * Math.sin(AK / 1e3 * 1.25 * Math.PI * 2),
            iK = [wK, wK, wK];
          for (const pK of this.pulses) KK.setGameMesh(pK, {
            scale: iK
          })
        }
      }
      dispose(KK) {
        this.clear(KK), this.shownKey = ""
      }
      check(KK, wK) {
        const iK = MR(KK),
          pK = [];
        for (const {
            entry: AK
          }
          of this.store.colliders()) {
          AK.focus.every(((KK, iK) => Math.abs(KK + .5 - wK[iK]) <= Bi.GHOST_REACH)) && pK.push(br(AK, iK))
        }
        const aK = OR(pK);
        aK !== this.shownKey && this.show(KK, aK, pK)
      }
      preview(KK, wK) {
        const iK = KK.getTargetedBlock(),
          pK = iK ? [iK.RD[0], iK.RD[1], iK.RD[2]] : null,
          aK = null !== pK && pK.every(((KK, iK) => Math.abs(KK + .5 - wK[iK]) <= 8)),
          AK = this.store.site(),
          XK = aK && AK ? function(KK, wK, iK) {
            const pK = Vp(KK);
            if (!pK.every(wK)) return null;
            const aK = vp(KK, iK);
            return {
              column: pK,
              spots: br({
                focus: pK[1],
                lasers: [!1, !1, !1, !1],
                open: aK,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, wK),
              fits: aK.filter(Boolean).length >= Bi.MIN_SPOTS
            }
          }(pK, MR(KK), AK) : null,
          VK = XK ? [XK.spots] : [],
          rK = XK ? `preview ${pK.join(",")}|${XK.fits}|${OR(VK)}` : "";
        var QK, WK;
        rK !== this.shownKey && this.show(KK, rK, VK, null !== (QK = null === XK || void 0 === XK ? void 0 : XK.column) && void 0 !== QK ? QK : [], null === (WK = null === XK || void 0 === XK ? void 0 : XK.fits) || void 0 === WK || WK)
      }
      show(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          aK = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(KK), this.shownKey = wK, pK.length > 0 && this.meshes.push(dR(KK, pK, PR(aK ? CR : bR)));
        for (const {
            free: AK,
            blocked: XK,
            gaps: VK,
            supports: rK
          }
          of iK) {
          for (const [wK, iK, pK] of AK) {
            const aK = {
              positions: [],
              indices: []
            };
            JR(aK, 0, 0, 0);
            const AK = KK.createGameMesh(aK, PR(hR), [wK + .5, iK + .5, pK + .5]);
            this.meshes.push(AK), this.pulses.push(AK)
          }
          XK.length > 0 && this.meshes.push(dR(KK, XK, PR(NR))), VK.length > 0 && this.meshes.push(dR(KK, VK, PR(bR), 1.06, .07)), rK.length > 0 && this.meshes.push(dR(KK, rK, PR(DR)))
        }
      }
      clear(KK) {
        for (const wK of this.meshes) KK.disposeGameMesh(wK);
        this.meshes = [], this.pulses = []
      }
    }
    class eR {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(KK) {
        if (!KK.baf2TermOpen) return !1;
        KK.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [wK, iK] of KK.baf2TermItems) iK > 0 ? this.stored.set(wK, iK) : this.stored.delete(wK);
        if (KK.baf2TermHeld && (this.held = new Map(KK.baf2TermHeld)), this.pending = this.pending.filter((wK => wK.seq > KK.baf2TermAcked)), this.silos = KK.baf2TermSilos, this.readOnly = KK.baf2TermReadOnly, this.pocket = !0 === KK.baf2TermPocket, KK.baf2TermReset) this.resort();
        else {
          const KK = new Set(this.order);
          for (const wK of this.stored.keys()) KK.has(wK) || this.order.push(wK)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((KK, wK) => this.amount(wK) - this.amount(KK) || KK.localeCompare(wK))), this.changed()
      }
      take(KK, wK) {
        const iK = Vw(KK, this.amount(wK));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: wK,
          amount: iK,
          put: !1
        }), this.recents = [wK, ...this.recents.filter((KK => KK !== wK))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: KK,
          baf2TerminalItem: wK
        }
      }
      put(KK, wK) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: wK,
          amount: Vw(KK, this.heldAmount(wK)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: KK,
          baf2TerminalItem: wK
        }
      }
      putAll() {
        this.seq++;
        for (const KK of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: KK,
          amount: this.heldAmount(KK),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(KK) {
        var wK;
        let iK = null !== (wK = this.stored.get(KK)) && void 0 !== wK ? wK : 0;
        for (const pK of this.pending) pK.item === KK && (iK += pK.put ? pK.amount : -pK.amount);
        return Math.max(0, iK)
      }
      heldAmount(KK) {
        var wK;
        let iK = null !== (wK = this.held.get(KK)) && void 0 !== wK ? wK : 0;
        for (const pK of this.pending) pK.put && pK.item === KK && (iK -= pK.amount);
        return Math.max(0, iK)
      }
      heldItems() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((wK => wK === KK || this.heldAmount(wK) > 0))
      }
      items() {
        return this.order.filter((KK => this.amount(KK) > 0))
      }
      recent() {
        return this.recents.filter((KK => this.amount(KK) > 0))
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
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      changed() {
        this.version++;
        for (const KK of this.listeners) KK()
      }
    }
    var oR = iK(66235);
    const FR = {
      isBlock: KK => void 0 !== NK.k[KK],
      harvestType: KK => {
        var wK;
        return null === (wK = NK.k[KK]) || void 0 === wK ? void 0 : wK.harvestType
      },
      harvestLevel: KK => {
        var wK;
        return null === (wK = NK.k[KK]) || void 0 === wK ? void 0 : wK.harvestLevel
      },
      dropsNothing: KK => {
        var wK;
        return null === (null === (wK = NK.k[KK]) || void 0 === wK ? void 0 : wK.drops)
      },
      displayName: KK => {
        var wK;
        return null === (wK = MX.g[KK]) || void 0 === wK ? void 0 : wK.displayName
      },
      description: KK => {
        var wK;
        return null === (wK = MX.g[KK]) || void 0 === wK ? void 0 : wK.description
      },
      harvests: KK => {
        var wK;
        return null === (wK = MX.g[KK]) || void 0 === wK ? void 0 : wK.harvests
      },
      level: KK => {
        var wK;
        return null === (wK = MX.g[KK]) || void 0 === wK ? void 0 : wK.level
      }
    };

    function ZR(KK, wK, iK) {
      return function(KK, wK, iK, pK) {
        var aK, AK;
        const XK = wK.split("|")[0],
          VK = KK.isBlock(wK) ? wK : KK.isBlock(XK) ? XK : null;
        if (null === VK || "rock" !== KK.harvestType(VK) || KK.dropsNothing(VK) && !Cp.has(XK)) return null;
        const rK = iK && "rock" === KK.harvests(iK) ? null !== (aK = KK.level(iK)) && void 0 !== aK ? aK : 0 : null,
          QK = null !== (AK = null !== pK && void 0 !== pK ? pK : KK.harvestLevel(VK)) && void 0 !== AK ? AK : 0;
        return (null !== rK ? QK <= rK : 0 === KK.harvestLevel(VK)) ? null : Yp(KK, QK)
      }(FR, KK, wK, iK)
    }

    function xR(KK, wK) {
      return function(KK, wK, iK) {
        if (wK === Pp[0]) return [(0, yK.Sc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, yK.r.whiteUiText)];
        const pK = iK.split("|")[0],
          aK = KK.isBlock(pK) ? KK.displayName(pK) : void 0,
          AK = "string" === typeof aK ? aK : aK && "translationKey" in aK ? `$t(${aK.translationKey})` : pK;
        return [(0, yK.Sc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: AK
          }
        }, yK.r.whiteUiText), (0, yK.Sc)({
          translationKey: `item:${(0,yK.id)(wK)}`
        }, yK.r.yellowUiText)]
      }(FR, KK, wK)
    }
    const yR = "buildAFactory2Game:";
    const zR = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function SR(KK) {
      return KK.endsWith(" Ore")
    }
    const mR = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      TR = [],
      GR = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: mR,
        plan: null,
        atomic: TR
      },
      ER = "buildAFactory2Game:",
      kR = new Set(["Splitter", "Sorting Gate"]),
      lR = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class nR {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = KK, this.planAt = wK, this.tierOf = iK, this.jr = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = GR, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(KK, wK, iK) {
        var pK, aK, AK;
        let XK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const VK = null !== (pK = null === (aK = KK.vy(wK)) || void 0 === aK ? void 0 : aK.name) && void 0 !== pK ? pK : null,
          rK = KK.isPlayerCrouching(wK),
          QK = 0 === iK ? null : this.resolve(KK, iK),
          WK = null !== QK && null !== XK && kR.has(QK.rootName) && function(KK, wK) {
            return lR.some((iK => {
              let [pK, aK] = iK;
              const AK = KK.getBlockId(wK[0] + pK, wK[1], wK[2] + aK);
              return 0 !== AK && "Express Belt" === KK.getMetaInfo(AK).rootName
            }))
          }(KK, XK),
          UK = this.updatePlan(0 === iK ? null : XK),
          vK = this.tierOf(),
          sK = null === XK ? null : (0, oR.d)(iK),
          jK = null !== sK && null !== XK && (0, oR.h)(function(KK) {
            return (wK, iK, pK) => KK.getBlockId(wK, iK, pK)
          }(KK), XK[0], XK[1], XK[2], sK),
          tK = this.readAfloat(KK, iK, XK);
        if (iK === this.jr && jK === this.missesMaker && tK === this.afloat && VK === this.held && rK === this.crouching && WK === this.express && vK === this.tier && !UK && (!this.targetsLive || !this.liveMoved(XK))) return;
        this.jr = iK, this.missesMaker = jK, this.afloat = tK, this.held = VK, this.crouching = rK, this.express = WK;
        const RK = WK && QK ? function(KK) {
          if (null === KK.info) return null;
          return KK.express ??= {
            ...KK.info,
            detail: `${ER}lookKeepsUpExpress`,
            detailItem: null
          }, KK.express
        }(QK) : null !== QK && jK && null !== sK ? this.besideMaker(QK, iK, sK) : null !== QK && tK ? this.hanging(QK) : null !== (AK = null === QK || void 0 === QK ? void 0 : QK.info) && void 0 !== AK ? AK : null;
        this.tier = vK;
        const cK = QK && RK ? function(KK, wK) {
          var iK, pK;
          const aK = NK.k[KK];
          if (!KK.endsWith(" Ore") || "rock" !== (null === aK || void 0 === aK ? void 0 : aK.harvestType) || 0 === aK.harvestLevel) return null;
          const AK = null !== (iK = aK.harvestLevel) && void 0 !== iK ? iK : 0,
            XK = wK ? MX.g[wK] : void 0;
          if ("rock" === (null === XK || void 0 === XK ? void 0 : XK.harvests) && (null !== (pK = XK.level) && void 0 !== pK ? pK : 0) >= AK) return null;
          const VK = (rK = AK, Yp(FR, rK));
          var rK;
          if (null === VK) return null;
          const QK = (0, Ta.c)(VK),
            WK = /^[AEIOU]/.test(VK) ? "An" : "";
          if ("rock" === (null === XK || void 0 === XK ? void 0 : XK.harvests) && wK) return {
            key: `${ER}lookToolTooWeak${WK}`,
            held: (0, Ta.c)(wK),
            needed: QK
          };
          return {
            key: VK === Pp[0] ? `${ER}lookNeedAnyPickaxe` : `${ER}lookNeedPickaxe${WK}`,
            held: null,
            needed: QK
          }
        }(QK.rootName, VK) : null;
        this.targetsLive = !0 === (null === QK || void 0 === QK ? void 0 : QK.live) && null !== XK;
        let PK = null;
        this.targetsLive && QK && XK && this.live && (this.livePos[0] = XK[0], this.livePos[1] = XK[1], this.livePos[2] = XK[2], this.liveVersion = this.live.version(), PK = this.live.line(QK.rootName, XK));
        const uK = null === RK ? mR : function(KK, wK, iK) {
            const pK = function(KK, wK, iK) {
              const pK = Li(KK);
              if (null === pK) return null;
              const aK = `${yR}lookPortMode_${pK}`,
                AK = Mp(wK);
              if (AK && iK) return {
                mode: null,
                detail: aK,
                next: `${yR}lookWrenchPickUp`,
                nextState: null
              };
              const XK = Hi(KK),
                VK = null === XK ? null : Li(XK);
              return null === VK ? {
                mode: null,
                detail: aK,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: aK,
                next: AK ? `${yR}lookWrenchNext` : `${yR}lookPortWrench`,
                nextState: `${yR}lookPortState_${VK}`
              }
            }(KK, wK, iK);
            if (null !== pK) return pK;
            const aK = Gp(KK, wK, iK);
            return null === aK.mode && null === aK.next ? mR : aK
          }(KK.blockIdToBlockName(iK), VK, rK),
          YK = this.plan,
          qK = QK && RK ? this.rowsOf(QK.rootName, vK) : TR,
          gK = this.snapshot;
        if (!(null === RK ? !gK.visible : gK.visible && RK === gK.info && (IK = cK, LK = gK.tool, IK === LK || null !== IK && null !== LK && IK.key === LK.key && IK.held === LK.held && IK.needed === LK.needed) && function(KK, wK) {
            return KK === wK || null !== KK && null !== wK && KK.key === wK.key && JSON.stringify([KK.params, KK.keys]) === JSON.stringify([wK.params, wK.keys])
          }(PK, gK.live) && function(KK, wK) {
            return KK.mode === wK.mode && KK.detail === wK.detail && KK.next === wK.next && KK.nextState === wK.nextState
          }(uK, gK.wrench) && bj(YK, gK.plan) && qK === gK.atomic)) {
          var IK, LK;
          this.snapshot = null === RK ? {
            ...gK,
            visible: !1
          } : {
            info: RK,
            visible: !0,
            tool: cK,
            live: PK,
            wrench: uK,
            plan: YK,
            atomic: qK
          };
          for (const KK of this.listeners) KK()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = GR, this.jr = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(KK, wK, iK) {
        if (null === iK || 0 === wK || !VK() || !SR(this.resolve(KK, wK).rootName)) return !1;
        const pK = `${iK[0]},${iK[1]},${iK[2]},${wK}`,
          aK = performance.now();
        return pK === this.afloatKey && aK - this.afloatAt < BR ? this.afloat : (this.afloatKey = pK, this.afloatAt = aK, function(KK, wK) {
          for (const [iK, pK, aK] of zR) {
            const AK = wK(KK[0] + iK, KK[1] + pK, KK[2] + aK);
            if (void 0 === AK || null !== AK && !SR(AK)) return !1
          }
          return !0
        }(iK, ((wK, iK, pK) => function(KK, wK, iK, pK) {
          if (!KK.isBlockInLoadedChunk(wK, iK, pK)) return;
          const aK = KK.getBlockId(wK, iK, pK);
          return 0 === aK ? null : KK.getMetaInfo(aK).rootName
        }(KK, wK, iK, pK))))
      }
      liveMoved(KK) {
        var wK;
        const {
          livePos: iK
        } = this;
        return null === KK || KK[0] !== iK[0] || KK[1] !== iK[1] || KK[2] !== iK[2] || (null === (wK = this.live) || void 0 === wK ? void 0 : wK.version()) !== this.liveVersion
      }
      updatePlan(KK) {
        const wK = null === KK ? "" : KK.join(","),
          iK = performance.now();
        if (wK === this.planPos && iK - this.planMs < 250) return !1;
        this.planPos = wK, this.planMs = iK;
        const pK = null === KK ? null : this.planAt([KK[0], KK[1], KK[2]]),
          aK = !bj(pK, this.plan);
        return this.plan = pK, aK
      }
      besideMaker(KK, wK, iK) {
        let {
          info: pK
        } = KK;
        if (null === pK) return null;
        let aK = this.besideMakerById.get(wK);
        if (void 0 === aK) {
          const KK = "cryo" === iK ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          aK = {
            ...pK,
            detail: `${ER}${KK}`,
            detailItem: null
          }, this.besideMakerById.set(wK, aK)
        }
        return aK
      }
      hanging(KK) {
        let {
          info: wK,
          rootName: iK
        } = KK;
        if (null === wK) return null;
        let pK = this.afloatByRoot.get(iK);
        return void 0 === pK && (pK = {
          ...wK,
          detail: `${ER}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(iK, pK)), pK
      }
      rowsOf(KK, wK) {
        if (null === wK) return TR;
        const iK = `${KK}|${wK}`;
        let pK = this.rowsByKey.get(iK);
        if (void 0 === pK) {
          const aK = function(KK, wK) {
            var iK;
            if (!(KK in Lw)) return [];
            const pK = null !== (iK = Hw[KK]) && void 0 !== iK ? iK : [],
              aK = new Map;
            for (const XK of bA(KK, wK))
              if ((pK.includes(XK) || NA(XK.output) && HA(XK.output) > pw(KK)) && HA(XK.output) <= wK) {
                var AK;
                const KK = null !== (AK = aK.get(XK.output)) && void 0 !== AK ? AK : [];
                KK.push(XK.input), aK.set(XK.output, KK)
              } return DA([...aK], (KK => {
              let [wK] = KK;
              return -HA(wK)
            })).map((KK => {
              let [wK, iK] = KK;
              return {
                output: wK,
                inputs: iK
              }
            }))
          }(KK, wK);
          pK = aK.length > 0 ? aK : TR, this.rowsByKey.set(iK, pK)
        }
        return pK
      }
      resolve(KK, wK) {
        const {
          rootId: iK,
          rootName: pK
        } = KK.getMetaInfo(wK), aK = (0, Xi.k)(pK) ? wK : iK;
        let AK = this.byRootId.get(aK);
        const XK = VK();
        if (void 0 === AK || AK.nuclear !== XK) {
          var rK;
          const iK = function(KK) {
            return Np(FR, KK, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KK)
          }(pK, KK.blockIdToBlockName(wK));
          AK = {
            info: iK,
            rootName: pK,
            live: null !== iK && !0 === (null === (rK = this.live) || void 0 === rK ? void 0 : rK.handles(pK)),
            nuclear: XK
          }, this.byRootId.set(aK, AK)
        }
        return AK
      }
    }
    const BR = 500;
    var Kc = iK(7335);
    const wc = (0, pK.memo)((function(KK) {
        var wK, iK;
        let {
          store: aK
        } = KK;
        const {
          t: AK
        } = (0, ca.C)(), [XK, VK] = (0, pK.useState)(null), {
          top: rK
        } = (0, Kc.ab)(XK), [QK, WK] = (0, pK.useState)((() => aK.get()));
        (0, pK.useEffect)((() => (WK(aK.get()), aK.subscribe((() => {
          WK(aK.get())
        })))), [aK]);
        const UK = null !== QK.info;
        (0, pK.useEffect)((() => {
          if (null === rK || !UK) return;
          const KK = document.documentElement;
          return KK.style.setProperty("--baf2-look-target-top", `${rK}px`), () => {
            KK.style.removeProperty("--baf2-look-target-top")
          }
        }), [rK, UK]);
        const {
          isTouchScreen: vK
        } = (0, ra.t)(["isTouchScreen"]), sK = (0, Wa.o)().length > 0, {
          info: jK,
          tool: tK,
          live: RK,
          wrench: cK,
          atomic: PK
        } = QK, uK = QK.visible && !sK;
        if (null === jK) return null;
        const YK = null !== cK.detail ? AK(cK.detail) : null !== (wK = QK.plan) && void 0 !== wK && wK.ctrl ? AK("buildAFactory2Game:lookPlanCtrl") : null !== jK.detail ? AK(jK.detail, null === jK.detailItem ? void 0 : {
          item: AK(jK.detailItem)
        }) : null;
        return (0, vA.jsxs)("div", {
          ref: VK,
          className: sa()("Baf2LookTarget", {
            Visible: uK
          }),
          style: null === rK ? void 0 : {
            top: rK
          },
          "aria-hidden": !uK,
          children: [(0, vA.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: AK(jK.name)
          }), null !== QK.plan && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AK(QK.plan.key, {
              kind: AK(QK.plan.kindKey),
              w: String(QK.plan.w),
              h: String(QK.plan.h),
              d: String(QK.plan.d),
              count: String(QK.plan.count)
            })
          }), void 0 !== (null === (iK = QK.plan) || void 0 === iK ? void 0 : iK.why) && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: AK(QK.plan.why)
          }), null !== cK.mode && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AK(cK.mode)
          }), null !== tK ? (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: AK(tK.key, {
              item: AK(tK.needed),
              held: null === tK.held ? "" : AK(tK.held)
            })
          }) : null !== RK ? (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AK(RK.key, fr(AK, RK))
          }) : null !== YK && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: YK
          }), PK.length > 0 && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AK("buildAFactory2Game:lookAtomicRecipes", {
              list: PK.map((KK => {
                let {
                  output: wK,
                  inputs: iK
                } = KK;
                const pK = iK.length > 1 ? ` ${AK("buildAFactory2Game:recipeMore",{count:String(iK.length-1)})}` : "";
                return `${AK((0,Ta.c)(iK[0]))}${pK} \u2192 ${AK((0,Ta.c)(wK))}`
              })).join(", ")
            })
          }), null !== cK.next && (0, vA.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: AK(cK.next, {
              state: null === cK.nextState ? "" : AK(cK.nextState),
              use: AK(vK ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      ic = [],
      pc = [
        [0, -1, 0]
      ];

    function ac(KK) {
      const wK = [KK];
      for (let iK = 1; iK <= 4; iK++) iK > 1 && wK.push(`${KK}|meta|rot${iK}`), wK.push(`${KK}|meta|rot${iK}|Running`);
      return wK
    }

    function Ac(KK, wK) {
      return [Math.floor(KK[0] / wK), Math.floor(KK[1] / wK), Math.floor(KK[2] / wK)]
    }

    function Xc(KK, wK, iK) {
      return `${KK},${wK},${iK}`
    }

    function Vc(KK) {
      const wK = KK.split("|")[0];
      if (!Ki(wK)) return ic;
      const iK = Lw[wK];
      if (mw(iK)) return pc;
      const pK = AR(KK);
      return Tw(iK) ? [
        [-pK[0], -pK[1], -pK[2]]
      ] : ja(iK) ? function(KK, wK) {
        const iK = KK[0] - 2 * wK[0],
          pK = KK[2] - 2 * wK[2],
          aK = [];
        for (let AK = -1; AK <= 1; AK++)
          for (let wK = -1; wK <= 1; wK++) aK.push([iK + AK, KK[1], pK + wK]);
        return aK
      }([0, 0, 0], pK) : ic
    }
    const rc = [.5, .5, .5],
      Qc = [.2, .8, .3],
      Wc = [.45, 1, .5];
    class Uc {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(KK) {
        this.indexed = !0;
        for (const wK of Pw)
          for (const iK of ac(wK)) {
            const wK = KK.blockNameToBlockId(iK, !0),
              pK = Vc(iK);
            null !== wK && pK.length > 0 && (this.offsetsList.push(pK), this.offsetsIndexById[wK] = this.offsetsList.length)
          }
      }
      onAfterRender(KK, wK) {
        this.indexed || this.index(KK);
        const iK = performance.now();
        if (iK - this.lastCheckMs < 100) return;
        this.lastCheckMs = iK, this.checks++;
        const pK = Bs.k.TU,
          [aK, AK, XK] = Ac(wK, pK);
        let VK = !1;
        const rK = [];
        let QK = 0;
        for (let WK = aK - 2; WK <= aK + 2; WK++)
          for (let wK = AK - 1; wK <= AK + 1; wK++)
            for (let aK = XK - 2; aK <= XK + 2; aK++) {
              const AK = QK++,
                XK = Xc(WK, wK, aK),
                UK = KK.getChunkVersion(WK, wK, aK);
              let vK = this.chunks.get(XK);
              null !== UK ? (vK || (vK = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(XK, vK)), vK.seenAt = this.checks, vK.checkedVersion !== UK && (vK.checkedVersion = UK, VK = !0), vK.scannedVersion !== UK && iK - vK.scannedAt >= 500 && rK.push({
                slot: AK,
                entry: vK,
                origin: [WK * pK, wK * pK, aK * pK]
              })) : (VK ||= void 0 !== vK, this.chunks.delete(XK))
            }
        this.scanDue(KK, rK) && (VK = !0);
        for (const [WK, UK] of this.chunks) UK.seenAt !== this.checks && (VK ||= UK.machines.length > 0, this.chunks.delete(WK));
        for (const WK of this.chunks.values())
          for (const [wK, iK, pK] of WK.cellChunks)(Math.abs(wK - aK) > 2 || Math.abs(iK - AK) > 1 || Math.abs(pK - XK) > 2) && this.watchCellChunk(KK, wK, iK, pK) && (VK = !0);
        for (const [WK, UK] of this.cellChunks) UK.seenAt !== this.checks && this.cellChunks.delete(WK);
        VK && this.refresh(KK)
      }
      dispose(KK) {
        this.clearMeshes(KK), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(KK, wK) {
        const iK = Math.max(wK.findIndex((KK => {
          let {
            slot: wK
          } = KK;
          return wK >= this.scanFrom
        })), 0);
        let pK = 96;
        for (let aK = 0; aK < wK.length; aK++) {
          const {
            slot: AK,
            entry: XK,
            origin: VK
          } = wK[(iK + aK) % wK.length];
          if (pK -= this.scan(KK, XK, VK), pK <= 0) {
            this.scanFrom = AK + 1;
            break
          }
        }
        return wK.length > 0
      }
      scan(KK, wK, iK) {
        let [pK, aK, AK] = iK;
        const XK = Bs.k.TU,
          VK = this.hits;
        VK.length = 0;
        const rK = KK.scanBlocks(pK, aK, AK, pK + XK, aK + XK, AK + XK, this.offsetsIndexById, VK),
          QK = [];
        for (let WK = 0; WK < VK.length; WK += 4) QK.push({
          pos: [VK[WK], VK[WK + 1], VK[WK + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[VK[WK + 3]] - 1]
        });
        return wK.machines = QK, wK.cellChunks = function(KK, wK) {
          const iK = new Set,
            pK = [];
          for (const {
              pos: aK,
              offsets: AK
            }
            of KK)
            for (const [KK, XK, VK] of AK) {
              const AK = Ac([aK[0] + KK, aK[1] + XK, aK[2] + VK], wK),
                rK = Xc(...AK);
              iK.has(rK) || (iK.add(rK), pK.push(AK))
            }
          return pK
        }(QK, XK), wK.scannedVersion = wK.checkedVersion, wK.scannedAt = performance.now(), Math.max(rK, 1)
      }
      watchCellChunk(KK, wK, iK, pK) {
        const aK = Xc(wK, iK, pK),
          AK = KK.getChunkVersion(wK, iK, pK),
          XK = this.cellChunks.get(aK);
        return null === AK ? this.cellChunks.delete(aK) : (null === XK || void 0 === XK ? void 0 : XK.version) === AK ? (XK.seenAt = this.checks, !1) : (this.cellChunks.set(aK, {
          version: AK,
          seenAt: this.checks
        }), !0)
      }
      refresh(KK) {
        const wK = function(KK, wK) {
            const iK = new Set,
              pK = [];
            for (const {
                pos: aK,
                offsets: AK
              }
              of KK)
              for (const [KK, XK, VK] of AK) {
                const AK = aK[0] + KK,
                  rK = aK[1] + XK,
                  QK = aK[2] + VK,
                  WK = `${AK},${rK},${QK}`;
                iK.has(WK) || (iK.add(WK), wK(AK, rK, QK) && pK.push([AK, rK, QK]))
              }
            return pK
          }([...this.chunks.values()].flatMap((KK => KK.machines)), ((wK, iK, pK) => KK.isBlockInLoadedChunk(wK, iK, pK) && 0 === KK.getBlockId(wK, iK, pK))),
          iK = wK.join(";");
        iK !== this.shownKey && (this.shownKey = iK, this.clearMeshes(KK), wK.length > 0 && (this.meshes = [this.build(KK, wK, !1), this.build(KK, wK, !0)]))
      }
      build(KK, wK, iK) {
        const pK = wK[0],
          aK = [],
          AK = [];
        for (const [XK, VK, rK] of wK)(0, Kj.c)(aK, AK, [XK - pK[0] + .5, VK - pK[1] + .5, rK - pK[2] + .5], rc, iK);
        return KK.createGameMesh({
          positions: aK,
          indices: AK
        }, {
          rgb: iK ? Wc : Qc,
          alpha: .4
        }, pK)
      }
      clearMeshes(KK) {
        for (const wK of this.meshes) KK.disposeGameMesh(wK);
        this.meshes = []
      }
    }
    const vc = 1 / .6,
      sc = 200,
      jc = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      tc = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Rc = 2 * Math.PI / 3;
    class cc {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jc;
        this.style = KK, this.particles = null, this.points = new Float32Array(800), this.budget = sc, this.lastMs = 0
      }
      static blade() {
        return new cc(tc)
      }
      Nv(KK, wK) {
        const iK = Math.min(wK.arcStruck, wK.arcPoints.length);
        this.draw(KK, [wK.arcFrom, ...wK.arcPoints], wK.arcPoints.slice(0, iK))
      }
      onBlade(KK, wK) {
        const [iK, pK, aK] = wK.bladeCentre, [AK, XK] = wK.bladeFacing, VK = iK - 1.5 * AK, rK = aK - 1.5 * XK, QK = Math.atan2(XK, AK), WK = [];
        for (let UK = 0; UK <= 8; UK++) {
          const KK = QK - Rc / 2 + Rc * UK / 8;
          WK.push([VK + 2.5 * Math.cos(KK), pK, rK + 2.5 * Math.sin(KK)])
        }
        this.draw(KK, WK, wK.bladeStruck)
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null
      }
      draw(KK, wK, iK) {
        if (!KK.particlesEnabled() || wK.length < 2) return;
        const pK = performance.now();
        this.budget = Math.min(sc, this.budget + (pK - this.lastMs) / 1e3 * sc), this.lastMs = pK;
        const aK = [];
        let AK = 0,
          XK = wK[0];
        for (const cK of wK.slice(1)) {
          const KK = Math.min(48, Math.round(Math.hypot(cK[0] - XK[0], cK[1] - XK[1], cK[2] - XK[2]) * this.style.perBlock));
          aK.push([XK, cK, KK]), AK += KK, XK = cK
        }
        const VK = iK.length;
        AK += 10 * VK;
        const rK = AK > this.budget ? this.budget / AK : 1;
        if (0 === AK || rK * AK < 1) return;
        const QK = wK[0],
          [WK, UK, vK] = QK,
          sK = this.points;
        let jK = 0;
        const tK = (KK, wK, iK, pK) => {
          const aK = 4 * jK;
          sK[aK] = KK - WK, sK[aK + 1] = wK - UK, sK[aK + 2] = iK - vK, sK[aK + 3] = pK, jK++
        };
        aK.forEach(((KK, wK) => {
          let [iK, pK, aK] = KK;
          const AK = Math.min(Math.floor(aK * rK), sc - jK),
            XK = Math.hypot(pK[0] - iK[0], pK[1] - iK[1], pK[2] - iK[2]),
            VK = 0 === wK && XK > 0 ? Math.min(.5, .1 * XK) / XK : 0;
          for (let rK = 0; rK < AK; rK++) {
            const KK = VK + (rK + .5) / AK * (1 - VK);
            tK(iK[0] + (pK[0] - iK[0]) * KK, iK[1] + (pK[1] - iK[1]) * KK, iK[2] + (pK[2] - iK[2]) * KK, .15)
          }
        }));
        const RK = Math.floor(10 * rK);
        for (let cK = 0; cK < VK; cK++) {
          const [KK, wK, pK] = iK[cK];
          for (let iK = 0; iK < RK && jK < sc; iK++) tK(KK, wK, pK, 2.5)
        }
        this.budget -= jK, this.particles ??= KK.createParticles(function(KK) {
          const [wK, iK] = KK.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: KK.life[0] / vc,
            maxLifeTime: KK.life[1] / vc,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [wK[0], wK[1], wK[2], 1],
              maxColor: [iK[0], iK[1], iK[2], 1]
            }, {
              timeFraction: 1,
              minColor: [wK[0], wK[1], wK[2], 0],
              maxColor: [iK[0], iK[1], iK[2], 0]
            }],
            blendMode: RV.d.Add
          }
        }(this.style), {
          pos: QK
        }), this.particles.emitPoints(QK, sK, jK)
      }
    }
    const Pc = new Set(["Sky Spring"]);

    function uc(KK, wK, iK) {
      const pK = KK.split("|")[0];
      return "Air" !== wK || iK || ! function(KK) {
        const wK = KK.split("|")[0];
        return void 0 !== lw[wK] || Pc.has(wK)
      }(pK) ? null : KK
    }
    class Yc {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(KK) {
        const wK = KK - this.lastTapAt >= 300;
        return this.lastTapAt = KK, wK
      }
    }
    class qc {
      constructor() {
        this.presses = new Yc, this.predicted = null
      }
      tap(KK, wK) {
        const iK = this.presses.isNewPress(wK);
        return iK && (this.predicted = {
          station: KK,
          at: wK
        }), iK
      }
      consumeServerOpen(KK, wK) {
        const iK = this.predicted;
        return !(null === iK || iK.station !== KK || wK - iK.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class gc {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(KK, wK) {
        return KK && (this.thrustAt = wK), wK - this.thrustAt < 200
      }
    }
    const Ic = [.1, .05, .1],
      Lc = {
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
        blendMode: RV.d.OneOne
      };
    class Hc {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new gc, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      Nv(KK, wK) {
        for (const [iK, pK] of wK.baf2JetFlames) KK.isLocalPlayer(iK) || (pK ? this.lit.add(iK) : this.lit.delete(iK))
      }
      onAfterRender(KK, wK) {
        const iK = performance.now(),
          pK = this.hold.lit(this.selfThrusting(KK, wK), iK);
        for (const [aK, AK] of this.flames)(aK === wK ? pK : this.lit.has(aK)) || this.setEmitting(AK, !1), aK === wK || KK.getPositionView(aK) ? !AK.emitting && iK - AK.offAt >= 1300 && (AK.particles.stop(), this.flames.delete(aK)) : (AK.particles.dispose(), this.flames.delete(aK), this.lit.delete(aK));
        pK && this.draw(KK, wK, wK);
        for (const aK of this.lit) this.draw(KK, wK, aK)
      }
      dispose() {
        for (const KK of this.flames.values()) KK.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(KK, wK) {
        var iK;
        const pK = KK.getLocalPlayerMovement();
        return !!pK && (null !== (aK = {
          option: null !== (iK = KK.getClientOption(wK, "jumpHoldThrust")) && void 0 !== iK ? iK : null,
          jumping: pK.jumpHeld,
          onGround: pK.onGround,
          alive: KK.isAlive(wK)
        }).option && aK.option.maxUpSpeed >= 0 && aK.jumping && !aK.onGround && aK.alive);
        var aK
      }
      draw(KK, wK, iK) {
        var pK, aK;
        const AK = this.pos;
        if (!KK.readDrawnPosition(iK, AK)) return;
        const XK = KK.readDrawnPosition(wK, this.camera) ? this.camera : AK;
        if (!((AK[0] - XK[0]) ** 2 + (AK[1] - XK[1]) ** 2 + (AK[2] - XK[2]) ** 2 < 1600) || !KK.particlesEnabled()) {
          const KK = this.flames.get(iK);
          return void(KK && this.setEmitting(KK, !1))
        }
        const VK = null !== (pK = this.flames.get(iK)) && void 0 !== pK ? pK : this.create(KK, iK, AK),
          rK = null !== (aK = KK.getDrawnHeading(iK)) && void 0 !== aK ? aK : 0,
          QK = this.at;
        QK[0] = AK[0] - .35 * Math.sin(rK), QK[1] = AK[1] + 1.05, QK[2] = AK[2] - .35 * Math.cos(rK), VK.particles.moveTo(QK), this.setEmitting(VK, !0)
      }
      setEmitting(KK, wK) {
        KK.emitting !== wK && (KK.emitting = wK, wK || (KK.offAt = performance.now()), KK.particles.setEmitRate(wK ? 60 : 0))
      }
      create(KK, wK, iK) {
        const pK = {
          particles: KK.createParticles(Lc, {
            pos: iK,
            half: Ic
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(wK, pK), pK
      }
    }

    function hc(KK) {
      return "Reactor Frame" === ki("reactor", KK)
    }

    function Nc(KK) {
      return Di("reactor", KK) && !hc(KK) && (KK.startsWith("Reactor Glass") || KK.startsWith("Reactor Port"))
    }
    const bc = "baf2Goal";
    class Cc {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ia.m.subscribe("setDirectionArrow", (KK => {
          let {
            id: wK,
            position: iK
          } = KK;
          wK === bc && (this.goal = iK, this.checkedAt = -1 / 0)
        })), Ia.m.subscribe("clearDirectionArrow", (KK => {
          let {
            id: wK
          } = KK;
          null !== wK && wK !== bc || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const KK of this.subs) Ia.m.unsubscribe(KK)
      }
      sideOf(KK, wK, iK, pK) {
        const aK = this.goal;
        if (!aK) return 0;
        iK - this.checkedAt > 1e3 && (this.checkedAt = iK, this.open = function(KK, wK) {
          const [iK, pK, aK] = KK.map(Math.floor);
          if (!Nc(wK(iK, pK, aK))) return null;
          for (const [AK, XK] of [
              [1, 0],
              [0, 1]
            ]) {
            const KK = wK(iK + AK, pK, aK + XK),
              VK = wK(iK - AK, pK, aK - XK);
            if (hc(VK) && Nc(KK)) return [AK, 0, XK];
            if (hc(KK) && Nc(VK)) return [0 - AK, 0, 0 - XK]
          }
          return null
        }(aK, ((wK, iK, pK) => KK.blockIdToBlockName(KK.getBlockId(wK, iK, pK)))));
        const AK = this.open;
        if (!AK) return 0;
        const XK = pK(aK);
        if (Math.abs(XK.x - wK.x) > .05 || Math.abs(XK.y - wK.y) > .05) return 0;
        const VK = pK([aK[0] + AK[0], aK[1], aK[2] + AK[2]]).x - XK.x;
        return Math.abs(VK) < .3 ? 0 : VK > 0 ? 1 : -1
      }
    }
    class Dc {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Cc, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Ij = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Mq = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((KK => {
          for (const wK of KK) wK.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(wK.target, wK.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Ij || this.clear()
        }, window.addEventListener("resize", this.Mq)
      }
      onAfterRender(KK, wK) {
        var iK;
        this.api = KK, this.project = null !== (iK = null === wK || void 0 === wK ? void 0 : wK.projectWorldPosToScreenPos) && void 0 !== iK ? iK : null, this.queued || this.Ij || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Ij = !0;
        for (const KK of this.moved.keys()) KK.style.transform = "";
        this.moved.clear();
        for (const KK of this.sideLabels.keys()) KK.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Mq)
      }
      clear() {
        for (const AK of this.moved.keys()) AK.isConnected || this.moved.delete(AK);
        for (const AK of this.sideLabels.keys()) AK.isConnected || this.sideLabels.delete(AK);
        if (0 === this.arrows.length) return;
        const KK = performance.now(),
          wK = KK - this.refreshedAt > 1e3;
        wK && (this.refreshedAt = KK, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const iK = this.trackerBox(),
          pK = this.barsBox(),
          aK = this.toastBox(wK);
        (iK || pK || aK) && wK && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let AK = 0; AK < this.arrows.length; AK++) {
          const wK = this.arrows[AK];
          this.labelOffsets.set(wK, this.runLabelAside(wK, KK));
          const XK = (iK ? this.shiftLeftOf(wK, iK) : 0) || this.shiftOnScreen(wK),
            VK = Math.min(pK ? this.liftAbove(wK, pK, XK) : 0, aK ? this.liftAbove(wK, aK, XK) : 0),
            rK = this.moved.get(wK);
          if (0 !== XK || 0 !== VK) {
            const KK = 0 === VK ? `translateX(${XK}px)` : `translate(${XK}px, ${VK}px)`;
            rK !== KK && (wK.style.transform = KK, this.moved.set(wK, KK))
          } else void 0 !== rK && (wK.style.transform = "", this.moved.delete(wK))
        }
      }
      trackerBox() {
        var KK, wK;
        const iK = null !== (KK = this.tracker) && void 0 !== KK && KK.isConnected ? this.tracker : null !== (wK = this.trackers[0]) && void 0 !== wK ? wK : null;
        if (iK !== this.tracker && this.watch(iK), this.boxStale && iK) {
          var pK, aK, AK;
          this.boxStale = !1;
          const KK = iK.closest(".NoRoom") ? null : iK.getBoundingClientRect(),
            wK = KK && KK.width > 0 ? null === (pK = this.hud) || void 0 === pK ? void 0 : pK.getBoundingClientRect() : void 0,
            XK = KK && wK ? Math.max(KK.top, wK.top) : null !== (aK = null === KK || void 0 === KK ? void 0 : KK.top) && void 0 !== aK ? aK : 0,
            VK = KK && wK ? Math.min(KK.bottom, wK.bottom) : null !== (AK = null === KK || void 0 === KK ? void 0 : KK.bottom) && void 0 !== AK ? AK : 0;
          this.box = KK && KK.width > 0 && VK > XK ? {
            left: KK.left,
            top: XK,
            right: KK.right,
            bottom: VK
          } : null
        }
        return iK ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var KK;
          this.barsStale = !1;
          const wK = null === (KK = this.statBars[0]) || void 0 === KK ? void 0 : KK.getBoundingClientRect();
          this.bars = wK && wK.width > 0 && wK.height > 0 ? {
            left: wK.left,
            top: wK.top,
            right: wK.right,
            bottom: wK.bottom
          } : null
        }
        return this.bars
      }
      toastBox(KK) {
        var wK;
        const iK = null !== (wK = this.toasts[0]) && void 0 !== wK ? wK : null;
        if (iK !== this.toastEl || KK && iK) {
          this.toastEl = iK;
          const KK = null === iK || void 0 === iK ? void 0 : iK.getBoundingClientRect();
          this.toast = KK && KK.width > 0 && KK.height > 0 ? {
            left: KK.left,
            top: KK.top,
            right: KK.right,
            bottom: KK.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(KK, wK, iK) {
        var pK;
        const aK = this.anchorOf(KK);
        if (!aK) return 0;
        const AK = aK.x + iK + (null !== (pK = this.labelOffsets.get(KK)) && void 0 !== pK ? pK : 0),
          {
            halfWidth: XK,
            labelled: VK
          } = this.extentOf(KK),
          rK = aK.y + this.em * (VK ? 6.2 : 3);
        return rK < wK.top - 6 || AK + XK < wK.left - 6 || AK - XK > wK.right + 6 ? 0 : wK.top - 6 - rK
      }
      watch(KK) {
        var wK, iK;
        this.tracker && this.sizes.unobserve(this.tracker), null === (wK = this.hud) || void 0 === wK || wK.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = KK, this.hud = null !== (iK = null === KK || void 0 === KK ? void 0 : KK.closest(".Baf2QuestHud")) && void 0 !== iK ? iK : null, this.box = null, this.boxStale = !0, KK && this.sizes.observe(KK), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(KK, wK) {
        var iK;
        const pK = this.anchorOf(KK);
        if (!pK) return 0;
        const {
          y: aK
        } = pK, AK = pK.x + (null !== (iK = this.labelOffsets.get(KK)) && void 0 !== iK ? iK : 0), XK = this.em, {
          halfWidth: VK,
          labelled: rK
        } = this.extentOf(KK), QK = aK - XK, WK = AK + VK;
        return aK + XK * (rK ? 6.2 : 3) < wK.top || QK > wK.bottom || WK < wK.left - 6 || AK - VK > wK.right ? 0 : Math.max(wK.left - 6 - WK, 6 - (AK - VK))
      }
      shiftOnScreen(KK) {
        var wK;
        const iK = this.anchorOf(KK);
        if (!iK) return 0;
        const {
          halfWidth: pK
        } = this.extentOf(KK), aK = iK.x + (null !== (wK = this.labelOffsets.get(KK)) && void 0 !== wK ? wK : 0), AK = aK + pK - (this.innerWidth - 6);
        return AK > 0 ? -AK : Math.max(0, 6 - (aK - pK))
      }
      runLabelAside(KK, wK) {
        var iK;
        let pK = null;
        for (let XK = 0; XK < KK.children.length; XK++) KK.children[XK].classList.contains("DirectionArrowLabel") && (pK = KK.children[XK]);
        if (!pK) return 0;
        const aK = KK.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(KK) : null,
          AK = (aK && this.api ? this.side.sideOf(this.api, {
            x: aK.x / this.innerWidth * 100,
            y: aK.y / this.innerHeight * 100
          }, wK, this.project) : 0) * this.halfWidthOf(pK);
        return AK !== (null !== (iK = this.sideLabels.get(pK)) && void 0 !== iK ? iK : 0) && (pK.style.transform = 0 === AK ? "" : `translateX(-50%) translateX(${AK}px)`, 0 === AK ? this.sideLabels.delete(pK) : this.sideLabels.set(pK, AK)), AK
      }
      extentOf(KK) {
        let wK = this.em,
          iK = !1;
        for (let pK = 0; pK < KK.children.length; pK++) {
          const aK = KK.children[pK],
            AK = aK.classList.contains("DirectionArrowLabel");
          iK ||= AK, (AK || aK.classList.contains("DirectionArrowDistance")) && (wK = Math.max(wK, this.halfWidthOf(aK)))
        }
        return {
          halfWidth: wK,
          labelled: iK
        }
      }
      halfWidthOf(KK) {
        let wK = this.halfWidths.get(KK);
        return void 0 === wK && (wK = KK.offsetWidth / 2, this.halfWidths.set(KK, wK), this.sizes.observe(KK), this.labels.add(KK)), wK
      }
      forgetGoneLabels() {
        for (const KK of this.labels) KK.isConnected || (this.sizes.unobserve(KK), this.halfWidths.delete(KK), this.labels.delete(KK))
      }
      anchorOf(KK) {
        const wK = KK.style.translate,
          iK = this.anchors.get(KK);
        if (iK && iK.translate === wK && iK.innerWidth === this.innerWidth && iK.innerHeight === this.innerHeight) return iK;
        const pK = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(wK);
        if (!pK) return null;
        const aK = {
          translate: wK,
          x: parseFloat(pK[1]) / 100 * this.innerWidth,
          y: parseFloat(pK[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(KK, aK), aK
      }
    }
    const Jc = "Baf2ArrowText";

    function Mc(KK, wK) {
      const iK = KK.rows.find((KK => KK.current));
      return CK(KK.tutorial) && null !== iK && void 0 !== iK && iK.item && da(iK) && HK(iK.item).includes(wK) ? iK.item : null
    }
    const Oc = new class {
      constructor(KK) {
        this.select = KK, this.picks = new Map
      }
      open(KK, wK, iK) {
        const pK = Mc(wK, KK);
        null !== pK && this.Lj(KK, pK, iK)
      }
      follow(KK, wK) {
        if (VK())
          for (const [iK, {
              item: pK,
              had: aK
            }] of this.picks) {
            const AK = Mc(KK, iK);
            AK !== pK && (null !== AK && wK(pK) > aK ? this.Lj(iK, AK, wK) : this.picks.delete(iK))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Lj(KK, wK, iK) {
        this.picks.set(KK, {
          item: wK,
          had: iK(wK)
        }), this.select(KK, wK)
      }
    }(La.r);

    function dc(KK) {
      return wK => {
        let iK = 0;
        for (const pK of KK.getInventoryItems())(null === pK || void 0 === pK ? void 0 : pK.name) === wK && (iK += null === pK.amount ? 1 : Math.max(pK.amount, 0));
        return iK
      }
    }

    function fc(KK, wK, iK, pK) {
      var aK;
      KK.getClientOption(wK, "canCraft") && "inventory" !== (null === (aK = Wa.h.topDialog()) || void 0 === aK ? void 0 : aK.menu) && (Oc.open(iK, pK.get(), dc(KK)), Wa.h.toggleDialog("inventory", iK))
    }
    let ec = null,
      oc = !1;

    function Fc(KK) {
      const wK = (0, UA.e)();
      KK === ec && wK === oc || (ec = KK, oc = wK, (0, La.s)(function(KK, wK) {
        const iK = new Map;
        for (let pK = KK + 1; pK <= aK.length; pK++) {
          const aK = JA(pK, KK, wK);
          if (aK)
            for (const wK of cK(pK).unlocks) iK.set(wK, {
              ...aK,
              stepsAway: pK - KK
            })
        }
        return iK
      }(KK, wK)))
    }

    function Zc() {
      return (0, La.w)(DA(Object.keys(LK), HA)), () => {
        (0, La.w)([])
      }
    }

    function xc(KK, wK, iK) {
      var pK, aK;
      const AK = KK.getTargetedBlock();
      if (!AK || ! function(KK, wK, iK) {
          if ("Chest" !== wK) return !1;
          const pK = KK.split("|")[0];
          if (!Ki(pK) || 0 === Lw[pK].outputSlots.length) return !1;
          const aK = AR(KK);
          return iK[0] === aK[0] && iK[1] === aK[1] && iK[2] === aK[2]
        }(iK, null === (pK = KK.vy(wK)) || void 0 === pK ? void 0 : pK.name, AK.normal)) return !1;
      const [XK, VK, rK] = AK.RD, QK = KK.getBlockId(XK, VK, rK);
      return 0 === QK || !0 === (null === (aK = NK.k[QK]) || void 0 === aK ? void 0 : aK.canBePlacedOver)
    }
    var yc = iK(14391);
    const zc = new Set(Vi.b);
    class Sc {
      constructor(KK) {
        this.toasts = KK, this.lastAt = -1 / 0
      }
      onAltAction(KK, wK, iK) {
        const pK = KK.getTargetedBlock();
        if (!pK || function(KK) {
            const wK = KK.split("|")[0];
            return Ki(wK) || null !== Rp(wK) || gK(wK) || Vi.b.includes(wK)
          }(iK) && !zc.has(iK.split("|")[0])) return;
        const aK = KK.vy(wK);
        if (!aK || !zc.has(aK.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const AK = aK.typeObj.id,
          [XK, VK, rK] = pK.RD,
          QK = KK.getBlockId(XK, VK, rK),
          WK = NK.k[QK];
        (0 === QK || null !== WK && void 0 !== WK && WK.hv || null !== WK && void 0 !== WK && WK.canBePlacedOver) && KK.isSolidToPlayerBlockId(AK) && KK.canModifyBlockAt(XK, VK, rK) && KK.UwK(XK, VK, rK, AK) && !KK.UwK(XK, VK, rK, AK, wK) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, yK.Sc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, yK.r.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class mc {
      constructor(KK) {
        this.show = KK, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(KK, wK, iK) {
        var pK;
        if (!wK) return this.started = null, void this.gatedThisHold.clear();
        if (!KK) return void(this.started = null);
        const aK = `${KK.x},${KK.y},${KK.z},${KK.held}`;
        if (aK === this.started) return;
        this.started = aK;
        const AK = bp(KK.y) ? ZR(KK.block, KK.held, KK.level) : null;
        if (null === AK || this.gatedThisHold.has(aK)) return;
        this.gatedThisHold.add(aK);
        const XK = KK.block.split("|")[0];
        iK - (null !== (pK = this.hintedAt.get(XK)) && void 0 !== pK ? pK : -1 / 0) < 5e3 || (this.hintedAt.set(XK, iK), this.show({
          baf2ToastText: xR(AK, KK.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Tc = iK(36);

    function Gc(KK, wK) {
      const iK = [...KK.baf2CoreBankPaused];
      for (const [aK] of KK.baf2CoreBanked) iK.push(aK);
      for (const XK of aK) {
        for (const {
            item: KK
          }
          of XK.cost) iK.push(KK);
        for (const KK of XK.newDeposits) iK.push(KK.block);
        for (const KK of XK.unlocks) iK.push(KK, hK(KK));
        XK.reward && iK.push(XK.reward);
        for (const {
            item: KK
          }
          of null !== (pK = null === (AK = XK.charge) || void 0 === AK ? void 0 : AK.items) && void 0 !== pK ? pK : []) {
          var pK, AK;
          iK.push(KK)
        }
      }
      return {
        message: KK,
        itemNames: wK([...new Set(iK)])
      }
    }
    const Ec = "baf2MultiblockGuide";
    const kc = new Map;
    const lc = function(KK, wK, iK, aK) {
      let {
        localPlayerId: AK
      } = aK;
      const XK = new nX,
        VK = new dv,
        QK = new yv,
        WK = new Zv(QK),
        UK = (KK, wK) => {
          wK ? WK.observe(KK) : WK.unobserve(KK)
        },
        vK = new Fv,
        sK = new Sv(UK),
        jK = KK => sK.covers(KK),
        tK = new Us;
      let RK;
      const cK = new uX(((KK, wK) => {
          RK.sendMessageToServer(KK, wK)
        })),
        PK = () => {
          cK.send("baf2QuestBookRequest", null)
        },
        YK = KK => {
          cK.send(DK, KK)
        },
        qK = KK => function(KK, wK, iK) {
          const pK = {};
          for (const aK of iK) {
            let iK = kc.get(aK);
            void 0 === iK && (iK = KK.getItemStat(wK, aK, "displayName"), kc.set(aK, iK)), pK[aK] = iK
          }
          return pK
        }(RK, AK, KK),
        IK = new Ca(PK),
        LK = new Ns((() => ra.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        HK = new aW(cK, IK, LK),
        hK = new ds,
        bK = new Sc(LK),
        CK = new mc((KK => {
          LK.show(KK, KK.baf2ToastMs)
        })),
        MK = new Ss(UK),
        OK = new jR(MK),
        dK = new UX,
        fK = new eR,
        eK = new fX,
        oK = new ns({
          read: () => !1 !== Tc.f.getItem(Ec),
          write: KK => {
            Tc.f.setItem(Ec, KK)
          }
        }),
        FK = new gj(oK),
        ZK = new Hj(oK),
        xK = new Tj(oK, (KK => function(KK, wK) {
          const iK = OV(wK.w, wK.h, wK.d),
            pK = new Uint8Array(iK);
          for (let aK = 0; aK < iK; aK++) {
            const iK = cj(KK, Si(wK, Ei(wK, aK)));
            pK[aK] = null === iK ? 0 : CV(iK)
          }
          return pK
        }(RK, KK)), YK),
        SK = new Gj(oK, YK),
        mK = new Sj,
        TK = (KK, wK) => {
          let [iK, pK, aK] = KK;
          mK.answered(wK) || LK.show({
            baf2ToastText: [(0, yK.Sc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: iK,
                h: pK,
                d: aK
              }
            }, yK.r.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      xK.onSizeNotTaken(TK), SK.onSizeNotTaken(TK);
      const GK = new nj,
        EK = new Jt(oK),
        nK = new Ot,
        BK = new mt(nK),
        Kw = new pR,
        iw = new tR,
        pw = new HR(iw),
        aw = new fR(iw),
        Vw = iw.lookSource(),
        rw = new nR({
          handles: KK => Vw.handles(KK) || KK === zK,
          line: (KK, wK) => KK === zK ? function(KK, wK, iK) {
            var pK;
            const aK = lK(null === (pK = wK.at(iK)) || void 0 === pK ? void 0 : pK.item);
            return null === aK ? {
              key: `${ER}lookFarmEmpty`
            } : {
              key: KK.blockIdToBlockName(KK.getBlockId(iK[0], iK[1], iK[2])).endsWith("|Running") ? `${ER}lookFarmRunning` : `${ER}lookFarmWaiting`,
              keys: {
                mob: kK(aK)
              }
            }
          }(RK, MK, wK) : Vw.line(KK, wK),
          version: () => Vw.version() + MK.version()
        }, (KK => Nj(oK.all(), KK, (KK => cj(RK, KK)))), (() => IK.get().tier)),
        Qw = new Rt,
        Ww = new Uc,
        vw = new cc,
        sw = cc.blade(),
        jw = new Hc,
        tw = new os,
        Rw = new Dc,
        uw = new qc,
        Yw = new Yc;
      let qw = -1 / 0,
        gw = -1 / 0,
        Iw = -1 / 0;
      const Hw = () => {
          cK.send(ww, {
            baf2IslandsAction: "close"
          }), Iw = Date.now()
        },
        hw = [];

      function Nw(KK) {
        var wK, iK, pK, aK, AK, XK, rK;
        "core" === (null === (wK = VK.get()) || void 0 === wK ? void 0 : wK.kind) && "core" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && cK.send(uK, {
          baf2CoreAction: "close"
        }), "power" === (null === (iK = VK.get()) || void 0 === iK ? void 0 : iK.kind) && "power" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && cK.send("baf2PowerClose", null), "water" === (null === (pK = VK.get()) || void 0 === pK ? void 0 : pK.kind) && "water" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && cK.send(Aw.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (aK = VK.get()) || void 0 === aK ? void 0 : aK.kind) && "terminal" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && cK.send(Xw, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (AK = VK.get()) || void 0 === AK ? void 0 : AK.kind) && "islands" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && Hw();
        const QK = iw.getStatus();
        "collider" === (null === (XK = VK.get()) || void 0 === XK ? void 0 : XK.kind) && "collider" !== (null === KK || void 0 === KK ? void 0 : KK.kind) && QK && cK.send(Uw, {
          baf2ColAt: QK.baf2ColAt,
          baf2ColAction: "close"
        });
        const WK = KK => "reactor" === KK || "battery" === KK;
        if (WK(null === (rK = VK.get()) || void 0 === rK ? void 0 : rK.kind) && !WK(null === KK || void 0 === KK ? void 0 : KK.kind)) {
          var UK, vK, sK;
          const KK = "reactor" === (null === (UK = VK.get()) || void 0 === UK ? void 0 : UK.kind) ? null === (vK = xK.get()) || void 0 === vK ? void 0 : vK.status.baf2RxAt : null === (sK = SK.get()) || void 0 === sK ? void 0 : sK.status.baf2BatAt;
          KK && YK(JK(KK, "close"))
        }
        "quests" === (null === KK || void 0 === KK ? void 0 : KK.kind) && PK(), VK.set(KK), null === KK && hK.release()
      }

      function bw() {
        (0, Va.k)(), Nw(null)
      }
      let Cw = new Set,
        Dw = !1;
      const Jw = {
        onCreate: KK => {
          RK = KK, RK.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const wK of Pw) {
            const KK = Lw[wK].inputSlots ? sV(XK) : WV(wK, XK, dK, cK);
            hw.push((0, Aa.c)(wK, KK))
          }
          hw.push((0, Va.R)((0, pK.createElement)(pK.Fragment, null, (0, pK.createElement)(Gv, {
            controller: sK
          }), (0, pK.createElement)(Gs, {
            store: MK
          }), (0, pK.createElement)(wc, {
            store: rw
          }), (0, pK.createElement)(Hs, {
            store: IK
          }), (0, pK.createElement)(Ms, {
            store: LK
          }), (0, pK.createElement)(fs, {
            store: hK
          }), (0, pK.createElement)(Zs, {
            store: tw
          }), (0, pK.createElement)(lj, {
            store: GK
          }), (0, pK.createElement)(dt, {
            store: nK
          })), {
            content: (0, pK.createElement)(fv, {
              requests: cK,
              store: VK,
              power: dK,
              water: eK,
              reactor: xK,
              battery: SK,
              collider: iw,
              terminal: fK,
              quests: IK,
              tutorial: HK,
              close: Va.l,
              leave: () => {
                hK.dropHeld(), (0, Va.k)()
              },
              askIslands: () => {
                Iw = -1 / 0, qw = Date.now(), cK.send(ww, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Va.k)(), Wa.h.openPage(ii.q.SOCIAL)
              },
              showCore: KK => {
                Nw({
                  kind: "core",
                  core: KK
                }), cK.send(uK, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Nw(null)
            }
          })), hw.push((0, Xa.k)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Nw({
                kind: "quests"
              }), (0, Va.B)()
            }
          })), hw.push(function(KK, wK) {
            let iK = null,
              pK = () => {};
            const aK = wK => {
              var aK;
              let {
                tutorial: AK,
                tutorialKnown: XK
              } = wK;
              (null === (aK = iK) || void 0 === aK ? void 0 : aK.tutorial) === AK && iK.tutorialKnown === XK || (iK = {
                tutorial: AK,
                tutorialKnown: XK
              }, pK = (0, Xa.k)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: iW[AK],
                icon: {
                  kind: "icon",
                  name: wW[AK]
                },
                iconOnly: !0,
                disabled: !XK,
                className: "Baf2TutorialButton",
                onClick: () => {
                  KK.next()
                }
              }))
            };
            aK(wK.get());
            const AK = Ia.m.subscribe(ha, aK);
            return () => {
              Ia.m.unsubscribe(AK), pK()
            }
          }(HK, IK)), Dw = !1, hw.push((0, UA.m)((() => {
            null !== ec && Fc(ec)
          }))), hw.push(Zc()), hw.push(Sa()), hw.push(function(KK) {
            const wK = dc(KK),
              iK = Ia.m.subscribe(ha, (KK => {
                Oc.follow(KK, wK)
              }));
            return () => {
              Ia.m.unsubscribe(iK), Oc.clear()
            }
          }(RK)), hw.push(function() {
            const KK = document.documentElement,
              wK = (0, ss.e)(".InvenBodyRight", [], (() => {
                const wK = document.querySelector(".InvenBodyRight");
                wK && KK.style.setProperty("--baf2-backpack-width", `${wK.offsetWidth}px`)
              }));
            return () => {
              wK(), KK.style.removeProperty("--baf2-backpack-width")
            }
          }()), hw.push(function() {
            const KK = document.documentElement;
            return KK.classList.add(Jc), () => {
              KK.classList.remove(Jc)
            }
          }()), hw.push((() => {
            WK.dispose(), QK.dispose()
          })), tK.start(RK), hw.push((() => {
            tK.dispose(), jw.dispose(), OK.dispose()
          }))
        },
        onClose: () => {
          (0, La.u)([]), ya = null, xa = new Set, ec = null, (0, La.s)(new Map), kc.clear();
          for (const KK of hw) KK();
          IK.dispose(), rw.dispose(), LK.dispose(), hK.dispose(), Qw.dispose(), Ww.dispose(RK), FK.dispose(RK), ZK.dispose(RK), EK.dispose(RK), BK.dispose(RK), nK.dispose(), Kw.dispose(), oK.dispose(), xK.dispose(), SK.dispose(), GK.dispose(), vw.dispose(), sw.dispose(), tw.dispose(), pw.dispose(RK), aw.dispose(RK), iw.dispose(), Rw.dispose()
        },
        onAfterRender: (KK, wK) => {
          var iK, pK, aK;
          try {
            tK.onAfterRender(wK)
          } catch (QK) {
            console.error("Error drawing BAF2 belt items", QK)
          }
          try {
            jw.onAfterRender(RK, AK)
          } catch (QK) {
            console.error("Error drawing BAF2 jet flames", QK)
          }
          Dw || (Dw = !0, cK.send("baf2ClientReady", null));
          const XK = RK.getPositionView(AK);
          sK.onAfterRender(wK, XK, vK), MK.onAfterRender(wK, XK, vK, jK), WK.run(vK), Qw.onAfterRender(RK, XK), Ww.onAfterRender(RK, XK), OK.onAfterRender(RK, XK), FK.onAfterRender(RK, XK), ZK.onAfterRender(RK, AK, XK), EK.onAfterRender(RK, AK, XK), BK.onAfterRender(RK, AK), Kw.onAfterRender(RK, XK), IK.onPlayerY(XK[1]), pw.onAfterRender(RK), aw.onAfterRender(RK, AK, XK);
          const rK = RK.getTargetedBlock();
          rw.onAfterRender(RK, AK, null !== (iK = null === rK || void 0 === rK ? void 0 : rK.bS) && void 0 !== iK ? iK : 0, null !== (pK = null === rK || void 0 === rK ? void 0 : rK.position) && void 0 !== pK ? pK : null), Rw.onAfterRender(RK, wK), CK.onMining(function(KK, wK) {
            var iK, pK;
            const aK = KK.getMiningBlock();
            if (!aK) return null;
            const AK = (0, NK.h)(KK.getBlockId(aK[0], aK[1], aK[2])),
              XK = null !== (iK = null === (pK = KK.vy(wK)) || void 0 === pK ? void 0 : pK.name) && void 0 !== iK ? iK : null,
              VK = KK.getItemStat(wK, AK.split("|")[0], "harvestLevel");
            return {
              block: AK,
              x: aK[0],
              y: aK[1],
              z: aK[2],
              held: XK,
              level: VK
            }
          }(RK, AK), RK.isMining(), performance.now()), "dropMap" === (null === (aK = VK.get()) || void 0 === aK ? void 0 : aK.kind) && bp(XK[1]) && bw()
        },
        onPlayerChangeBlock: (KK, wK, iK, pK, aK, XK) => {
          KK === AK && function(KK, wK, iK, pK, aK, AK, XK) {
            const VK = uc(AK, XK, KK.isPlayerCrouching(wK));
            if (null === VK) return;
            if (KK.Mv(iK, pK, aK, VK), !KK.getClientOption(wK, "canPickUpItems")) return;
            const rK = lw[VK.split("|")[0]];
            var QK, WK, UK;
            void 0 !== rK && (QK = KK.getInventoryItems(), WK = rK, UK = Bs.k.maxItemStackSize, KK.getInventoryFreeSlotCount(wK) > 0 || QK.some((KK => null !== KK && KK.name === WK && null !== KK.amount && KK.amount < UK))) && KK.playSound(wK, (0, yc.f)("pickUp"), .5, 1)
          }(RK, KK, wK, iK, pK, aK, XK)
        },
        onPlayerAltAction: (KK, wK, iK, pK, aK) => {
          var XK, VK;
          if (!RK.getClientOption(AK, "canPickUpItems")) return;
          const rK = null !== (XK = null === (VK = RK.vy(AK)) || void 0 === VK ? void 0 : VK.name) && void 0 !== XK ? XK : null,
            QK = function(KK, wK) {
              const iK = KK.split("|")[0];
              return gK(iK) && wK !== kp && "Sky Pack" !== wK ? iK : null
            }(aK, rK);
          if (null !== QK) return void(uw.tap(QK, performance.now()) && fc(RK, AK, QK, IK));
          if (!Mp(rK)) return;
          const WK = Yw.isNewPress(performance.now()),
            UK = function(KK, wK, iK) {
              return !Mp(wK) || iK ? null : yp(KK)
            }(aK, rK, RK.isPlayerCrouching(AK));
          null !== UK && WK && RK.Mv(wK, iK, pK, UK)
        },
        onPlayerAttemptAltAction: (KK, wK, iK, pK, aK) => {
          if (function(KK, wK, iK, pK, aK) {
              "Workbench" === pK.split("|")[0] && KK.getClientOption(iK, "canCraft") && (Oc.open("Workbench", aK.get(), dc(KK)), wK.send("baf2WorkbenchOpened", null))
            }(RK, cK, AK, aK, IK), xc(RK, AK, aK)) return "preventAction";
          bK.onAltAction(RK, AK, aK)
        },
        onReceivedMessageFromServer: (KK, wK) => {
          if ("baf2MachineStatus" === KK) {
            var iK, pK, aK, QK, WK, UK, vK, jK, PK, uK, YK, gK, HK, NK, bK, CK;
            const KK = wK,
              AK = KK.baf2MachineTaught;
            XK.set(KK.baf2MachinePos, {
              status: KK.baf2MachineStatus,
              power: null !== (iK = KK.baf2MachinePower) && void 0 !== iK ? iK : null,
              opLeftMs: null !== (pK = KK.baf2MachineOpLeftMs) && void 0 !== pK ? pK : null,
              dug: KK.baf2MachineYield ? {
                item: KK.baf2MachineYield,
                name: qK([KK.baf2MachineYield])[KK.baf2MachineYield]
              } : null,
              powerCap: null !== (aK = KK.baf2MachinePowerCap) && void 0 !== aK ? aK : null,
              powerRates: null !== (QK = KK.baf2MachinePowerRates) && void 0 !== QK ? QK : null,
              coupled: !0 === KK.baf2MachineCoupled,
              couplerLevel: null !== (WK = KK.baf2MachineCoupler) && void 0 !== WK ? WK : 1,
              taught: AK,
              taughtName: AK ? qK([AK])[AK] : null,
              tier: null !== (UK = KK.baf2MachineTier) && void 0 !== UK ? UK : null,
              input: null !== (vK = KK.baf2MachineInput) && void 0 !== vK ? vK : null,
              inertCoupler: null !== (jK = KK.baf2MachineInertCoupler) && void 0 !== jK ? jK : null,
              inputShort: null !== (PK = KK.baf2MachineInputShort) && void 0 !== PK ? PK : null,
              field: null !== (uK = KK.baf2MachineField) && void 0 !== uK ? uK : null,
              noSeeds: !0 === KK.baf2MachineNoSeeds,
              fuelFed: !0 === KK.baf2MachineFuelFed,
              fuelFeeds: !0 === KK.baf2MachineFuelFeeds,
              coreFull: !0 === KK.baf2MachineCoreFull,
              waterUnpowered: !0 === KK.baf2MachineWaterUnpowered,
              powerShort: !0 === KK.baf2MachinePowerShort,
              powerWait: !0 === KK.baf2MachinePowerWait,
              reactorPowered: !0 === KK.baf2MachineReactorPowered,
              fuelLeftMs: null !== (YK = KK.baf2MachineFuelLeftMs) && void 0 !== YK ? YK : null,
              burning: null !== (gK = KK.baf2MachineBurning) && void 0 !== gK ? gK : null,
              fuelKeep: null !== (HK = KK.baf2MachineFuelKeep) && void 0 !== HK ? HK : null,
              water: null !== (NK = KK.baf2MachineWater) && void 0 !== NK ? NK : null,
              farm: null !== (bK = KK.baf2MachineFarm) && void 0 !== bK ? bK : null,
              cryo: null !== (CK = KK.baf2MachineCryo) && void 0 !== CK ? CK : null
            })
          } else if ("baf2StationOpen" === KK) {
            const KK = wK.baf2Station;
            uw.consumeServerOpen(KK, performance.now()) || fc(RK, AK, KK, IK)
          } else if ("baf2Power" === KK) {
            const KK = wK;
            dK.set(KK), KK.baf2PowerOpen && (Nw({
              kind: "power"
            }), (0, Va.B)())
          } else if (KK === Aw.y) {
            const KK = wK;
            eK.set(KK), KK.baf2WaterOpen && (Nw({
              kind: "water"
            }), (0, Va.B)())
          } else if ("baf2RxPlans" === KK) {
            var DK, JK, OK;
            const KK = wK;
            oK.Nv(KK);
            const iK = new Set(KK.baf2RxPlanList.map((KK => {
              let [wK, iK, pK] = KK;
              return `${wK},${iK},${pK}`
            })));
            GK.retain(iK);
            const pK = null === (DK = VK.get()) || void 0 === DK ? void 0 : DK.kind,
              aK = "reactor" === pK ? null === (JK = xK.get()) || void 0 === JK ? void 0 : JK.status.baf2RxAt : "battery" === pK ? null === (OK = SK.get()) || void 0 === OK ? void 0 : OK.status.baf2BatAt : void 0;
            aK && Cw.has(aK.join(",")) && !iK.has(aK.join(",")) && bw(), Cw = iK
          } else if ("baf2RxStatus" === KK) {
            const KK = wK;
            xK.set(KK), KK.baf2RxOpen && (Nw({
              kind: "reactor"
            }), (0, Va.B)())
          } else if ("baf2BatStatus" === KK) {
            const KK = wK;
            SK.set(KK), KK.baf2BatOpen && (Nw({
              kind: "battery"
            }), (0, Va.B)())
          } else if ("baf2RxAlarm" === KK) GK.Nv(wK);
          else if ("baf2Bomb" === KK) nK.Nv(wK, RK.getPositionView(AK));
          else if ("baf2Fallout" === KK) Kw.Nv(wK);
          else if ("baf2ColBeams" === KK) iw.onBeams(wK);
          else if ("baf2ColStatus" === KK) {
            const KK = wK;
            var FK, ZK;
            if (iw.onStatus(KK), KK.baf2ColOpen) iw.onOpen(null !== (FK = null === (ZK = RK.vy(AK)) || void 0 === ZK ? void 0 : ZK.name) && void 0 !== FK ? FK : null), Nw({
              kind: "collider"
            }), (0, Va.B)()
          } else if ("baf2Terminal" === KK) {
            const KK = wK;
            var yK;
            if (fK.apply(KK)) KK.baf2TermReset && (Nw({
              kind: "terminal"
            }), (0, Va.B)());
            else "terminal" === (null === (yK = VK.get()) || void 0 === yK ? void 0 : yK.kind) && (VK.set(null), (0, Va.k)())
          } else if ("baf2Core" === KK) {
            var zK;
            const KK = wK;
            if (rK(!0 === KK.baf2CoreNuclear), function(KK, wK) {
                return "core" === (null === KK || void 0 === KK ? void 0 : KK.kind) && wK.baf2CoreTier > KK.core.message.baf2CoreTier
              }(VK.get(), KK)) return void(0, Va.k)();
            if (KK.baf2CoreRefresh && "core" !== (null === (zK = VK.get()) || void 0 === zK ? void 0 : zK.kind)) return;
            Nw({
              kind: "core",
              core: Gc(KK, qK)
            }), KK.baf2CoreRefresh || (0, Va.B)()
          } else if ("baf2WrenchUndo" === KK) {
            const {
              baf2WrenchPos: KK,
              baf2WrenchBlock: iK
            } = wK;
            RK.Mv(KK[0], KK[1], KK[2], iK)
          } else if ("baf2Toast" === KK) {
            const KK = wK;
            mK.heard(performance.now(), KK.baf2ToastMs), LK.show(KK)
          } else if ("baf2Area" === KK) hK.arrive(wK, null !== VK.get());
          else if ("baf2Quest" === KK) {
            const KK = wK;
            rK(!0 === KK.baf2QuestNuclear), IK.set(KK, function(KK, wK) {
              var iK, pK, aK, AK, XK;
              const VK = [];
              for (const [, , WK, , , , , , UK, vK] of KK.baf2QuestSteps) null !== WK && VK.push(WK), VK.push(...null !== UK && void 0 !== UK ? UK : [], ...null !== vK && void 0 !== vK ? vK : []);
              KK.baf2QuestReward && VK.push(KK.baf2QuestReward);
              const rK = null === (iK = KK.baf2QuestSide) || void 0 === iK ? void 0 : iK[2][2];
              rK && VK.push(rK), VK.push(...null !== (pK = null === (aK = KK.baf2QuestSide) || void 0 === aK ? void 0 : aK[2][8]) && void 0 !== pK ? pK : [], ...null !== (AK = null === (XK = KK.baf2QuestSide) || void 0 === XK ? void 0 : XK[2][9]) && void 0 !== AK ? AK : []);
              for (const [WK] of null !== (QK = KK.baf2QuestAlso) && void 0 !== QK ? QK : []) {
                var QK;
                VK.push(WK)
              }
              return wK(VK)
            }(KK, qK)), Fc(KK.baf2QuestTier)
          } else if ("baf2Route" === KK) ! function(KK, wK) {
            let {
              baf2RouteCells: iK,
              baf2RouteInto: pK
            } = wK;
            0 !== iK.length && pK ? KK.setRouteChevrons({
              cells: iK.map(((KK, wK) => {
                const [aK, , AK] = function(KK, wK, iK) {
                  const pK = iK + 1 < KK.length ? KK[iK + 1] : wK;
                  return [pK[0] - KK[iK][0], 0, pK[2] - KK[iK][2]]
                }(iK, pK, wK);
                return {
                  pos: KK,
                  way: [aK, AK]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : KK.setRouteChevrons(null)
          }(RK, wK);
          else if ("baf2QuestBook" === KK) IK.setBook(wK);
          else if ("baf2Stalls" === KK) sK.set(wK.baf2StallCells);
          else if (KK === Vi.o) tK.onMoves(wK);
          else if (KK === Vi.i) tK.onLines(wK);
          else if ("baf2Labels" === KK) MK.Nv(wK);
          else if ("baf2DropMap" === KK) Nw({
            kind: "dropMap",
            dropMap: wK
          }), (0, Va.B)();
          else if ("baf2Islands" === KK) {
            var TK, EK;
            const KK = wK;
            if (cK.syncIslandEdits(KK.baf2IslandsAnswered), !KK.baf2IslandsOpen && "islands" !== (null === (TK = VK.get()) || void 0 === TK ? void 0 : TK.kind)) return;
            if (KK.baf2IslandsOpen) {
              var kK, lK;
              const wK = Wa.h.stack(),
                iK = "other" !== (Ww = {
                  askedAtMs: qw,
                  reaskedAtMs: gw,
                  nowMs: Date.now(),
                  panel: null !== (kK = null === (lK = VK.get()) || void 0 === lK ? void 0 : lK.kind) && void 0 !== kK ? kK : null,
                  inGameMenu: (0, Ua.z)(wK),
                  everythingMenu: (0, Ua.k)(wK, ii.q.SHOP) ? "shop" : (0, Ua.f)(wK) ? "other" : null,
                  focusInvite: void 0 !== KK.baf2IslandsFocusInvite
                }).everythingMenu && (!!Ww.focusInvite || "islands" === Ww.panel && "clientGame" === Ww.inGameMenu || !(Ww.nowMs - Ww.reaskedAtMs < Ha.c) && (Ww.nowMs - Ww.askedAtMs < Ha.c ? "core" === Ww.panel && "clientGame" === Ww.inGameMenu && null === Ww.everythingMenu : "shop" === Ww.everythingMenu || null === Ww.inGameMenu));
              if (qw = -1 / 0, gw = -1 / 0, !iK) return void Hw()
            }
            const iK = (Xw = KK.baf2IslandsOpen, Vw = "islands" === (null === (EK = VK.get()) || void 0 === EK ? void 0 : EK.kind), rw = Iw, Qw = Date.now(), Xw && !Vw && Qw - rw < Ha.c);
            var BK;
            if (Nw({
                kind: "islands",
                islands: KK,
                arrivedAtMs: Date.now(),
                backToCore: UQ(VK.get())
              }), iK && (Iw = -1 / 0, gw = Date.now(), cK.send(ww, {
                baf2IslandsAction: "open"
              })), KK.baf2IslandsOpen) "clientGame" !== (null === (BK = Wa.h.topDialog()) || void 0 === BK ? void 0 : BK.menu) && (0, Qa.g)(), (0, Va.B)()
          } else if ("baf2CoopTransfer" === KK) {
            var pw;
            const KK = wK;
            KK.baf2TransferOn ? (Nw({
              kind: "transfer",
              transfer: KK,
              arrivedAtMs: Date.now()
            }), (0, Va.B)()) : "transfer" === (null === (pw = VK.get()) || void 0 === pw ? void 0 : pw.kind) && (0, Va.k)()
          } else if ("baf2IslandLeft" === KK) {
            var aw;
            hK.dropHeld(), null !== VK.get() && bw(), "inventory" === (null === (aw = Wa.h.topDialog()) || void 0 === aw ? void 0 : aw.menu) && (0, Qa.g)()
          } else "baf2Arc" === KK ? vw.Nv(RK, wK) : "baf2Blade" === KK ? sw.onBlade(RK, wK) : "baf2JetFlame" === KK ? jw.Nv(RK, wK) : "baf2GearPower" === KK && tw.Nv(wK);
          var Xw, Vw, rw, Qw, Ww
        }
      };
      return Jw
    }
  },
  66204: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => XK,
      g: () => VK
    });
    var pK = iK(146),
      aK = iK(39822),
      AK = iK(6918);

    function XK(KK) {
      const wK = (0, AK.b)(KK);
      return (0, pK.zb)(KK, void 0 === wK ? void 0 : (0, aK.displayNameOf)(wK))
    }

    function VK(KK, wK) {
      return KK(XK(wK))
    }
  },
  66224: (KK, wK, iK) => {
    function pK(KK, wK, iK) {
      const pK = new Set,
        aK = new ResizeObserver(iK),
        AK = () => {
          const wK = new Set(document.querySelectorAll(KK));
          let AK = !1;
          for (const KK of pK) wK.has(KK) || (aK.unobserve(KK), pK.delete(KK), AK = !0);
          for (const KK of wK) pK.has(KK) || (aK.observe(KK), XK.observe(KK, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), pK.add(KK));
          AK && iK()
        },
        XK = new MutationObserver((wK => {
          wK.some((KK => "attributes" === KK.type)) && iK(), wK.some((wK => function(KK, wK, iK) {
            if ("childList" !== KK.type) return !1;
            for (const pK of KK.addedNodes)
              if (pK instanceof Element && (pK.matches(wK) || pK.querySelector(wK))) return !0;
            for (const pK of KK.removedNodes)
              if (pK instanceof Element)
                for (const KK of iK)
                  if (pK.contains(KK)) return !0;
            return !1
          }(wK, KK, pK))) && AK()
        }));
      XK.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const VK of wK) aK.observe(VK);
      return window.addEventListener("resize", iK), AK(), iK(), () => {
        aK.disconnect(), XK.disconnect(), window.removeEventListener("resize", iK)
      }
    }
    iK.d(wK, {
      e: () => pK
    })
  },
  66206: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => AK,
      i: () => VK,
      m: () => XK
    });
    var pK = iK(1146);
    const aK = "(max-height: 420px), (max-width: 650px)";

    function AK() {
      return (0, pK.d)(aK)
    }

    function XK(KK) {
      return (0, pK.g)(aK, KK)
    }

    function VK() {
      return (0, pK.f)(aK)
    }
  },
  66232: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => jK
    });
    var pK = iK(866),
      aK = iK(54832);
    const AK = 1.2,
      XK = {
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
        RQ: .5,
        XiK: !1
      },
      VK = {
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
        RQ: .5,
        XiK: !1
      },
      rK = {
        physicsBodyDimensions: {
          width: pK.k.cj,
          height: pK.k.Pj
        },
        hitBoxDimensions: {
          width: pK.k.cj + .4,
          height: pK.k.Pj + .6
        },
        eyeHeight: pK.k.Pj * pK.k.playerEyeToHeightRatio,
        rideHeight: pK.k.Pj - .3,
        RQ: .5,
        XiK: !1
      },
      QK = {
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
        RQ: .5,
        XiK: !1
      },
      WK = {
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
        RQ: .5,
        XiK: !1
      },
      UK = {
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
        RQ: .5,
        XiK: !1
      },
      vK = {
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
        RQ: .5,
        XiK: !1
      },
      sK = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: pK.k.cj,
            height: pK.k.Pj
          },
          hitBoxDimensions: {
            width: pK.k.cj + .4,
            height: pK.k.Pj + .6
          },
          eyeHeight: pK.k.Pj * pK.k.playerEyeToHeightRatio,
          rideHeight: pK.k.Pj - .1,
          RQ: aK.b.RQ,
          XiK: !0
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        Camel: {
          modelScale: AK,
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        "Cave Golem": XK,
        "Draugr Zombie": {
          ...rK,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": rK,
        "Frost Golem": XK,
        "Frost Zombie": {
          ...rK,
          defaultPose: "zombie"
        },
        "Frost Skeleton": rK,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: pK.k.cj,
            height: pK.k.Pj
          },
          hitBoxDimensions: {
            width: pK.k.cj + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          RQ: .5,
          XiK: !1
        },
        Wolf: QK,
        Bear: WK,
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
          RQ: .5,
          XiK: !1
        },
        Stag: UK,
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
          RQ: .5,
          XiK: !1
        },
        Gorilla: vK,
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
          RQ: .5,
          XiK: !1
        },
        "Draugr Huntress": rK,
        "Magma Golem": XK,
        "Spirit Golem": XK,
        "Spirit Wolf": QK,
        "Spirit Bear": WK,
        "Spirit Stag": UK,
        "Spirit Gorilla": vK,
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: pK.k.cj,
            height: pK.k.Pj
          },
          hitBoxDimensions: {
            width: pK.k.cj + .4,
            height: pK.k.Pj + .6
          },
          eyeHeight: pK.k.Pj * pK.k.playerEyeToHeightRatio,
          rideHeight: pK.k.Pj - .1,
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: pK.k.cj,
            height: pK.k.Pj
          },
          hitBoxDimensions: {
            width: pK.k.cj + .4,
            height: pK.k.Pj + .6
          },
          eyeHeight: pK.k.Pj * pK.k.playerEyeToHeightRatio,
          rideHeight: pK.k.Pj - .1,
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        Zombie: {
          ...rK,
          defaultPose: "zombie"
        },
        Skeleton: rK,
        Mummy: {
          ...rK,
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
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
          RQ: .5,
          XiK: !1
        },
        "Iron Guardian": VK,
        "Gold Guardian": VK,
        "Diamond Guardian": VK,
        "Moonstone Guardian": VK,
        "Iron Goofy Golem": VK,
        "Gold Goofy Golem": VK,
        "Diamond Goofy Golem": VK,
        "Moonstone Goofy Golem": VK,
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
          RQ: .5,
          XiK: !1
        }
      };

    function jK(KK) {
      return sK[KK]
    }
  },
  10752: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK
    });
    const pK = {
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
for (const KK in modules) Object.freeze(modules[KK]);