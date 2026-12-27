export const id = 12;
export const ids = [12];
export const modules = {
  39818: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      f: () => GZ
    });
    const aZ = new Map;

    function sZ(ZZ) {
      var fZ;
      return null === ZZ ? null : null !== (fZ = aZ.get(ZZ)) && void 0 !== fZ ? fZ : null
    }

    function GZ(ZZ, fZ) {
      return aZ.set(ZZ, fZ), () => {
        aZ.get(ZZ) === fZ && aZ.delete(ZZ)
      }
    }
  },
  66223: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    var aZ = QZ(45861);
    const sZ = [0, 0, 0];
    class GZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sZ;
        this.pool = ZZ, this.origin = fZ, this.count = 0, this.free = []
      }
      take() {
        var ZZ;
        const fZ = null !== (ZZ = this.free.pop()) && void 0 !== ZZ ? ZZ : this.count++;
        return fZ >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, fZ + 1)), this.hide(fZ), fZ
      }
      release(ZZ) {
        this.hide(ZZ), this.free.push(ZZ)
      }
      write(ZZ, fZ, QZ, sZ) {
        const {
          records: GZ
        } = this.pool, {
          origin: pZ
        } = this, yZ = ZZ * aZ.b;
        GZ[yZ] = fZ - pZ[0], GZ[yZ + 1] = QZ - pZ[1], GZ[yZ + 2] = sZ - pZ[2], GZ[yZ + aZ.e] = 0, this.pool.markDirty(ZZ)
      }
      hide(ZZ) {
        this.pool.records[ZZ * aZ.b + aZ.e] = 1, this.pool.markDirty(ZZ)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class pZ {
      constructor(ZZ, fZ, QZ) {
        this.api = ZZ, this.model = fZ, this.initialCapacity = QZ, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ZZ) {
        let fZ = this.kinds.get(ZZ);
        if (void 0 === fZ) {
          const QZ = this.api.createInstancePool({
            ...this.model,
            item: ZZ
          }, this.initialCapacity);
          null === QZ || void 0 === QZ || QZ.setOrigin(this.origin[0], this.origin[1], this.origin[2]), fZ = QZ && new GZ(QZ, this.origin), this.kinds.set(ZZ, fZ)
        }
        return fZ
      }
      follow(ZZ) {
        const {
          origin: fZ
        } = this;
        if (Math.abs(ZZ[0] - fZ[0]) <= 512 && Math.abs(ZZ[1] - fZ[1]) <= 512 && Math.abs(ZZ[2] - fZ[2]) <= 512) return !1;
        fZ[0] = Math.floor(ZZ[0]), fZ[1] = Math.floor(ZZ[1]), fZ[2] = Math.floor(ZZ[2]);
        for (const QZ of this.kinds.values()) null === QZ || void 0 === QZ || QZ.pool.setOrigin(fZ[0], fZ[1], fZ[2]);
        return !0
      }
      commit() {
        for (const ZZ of this.kinds.values()) null === ZZ || void 0 === ZZ || ZZ.commit()
      }
      dispose() {
        for (const ZZ of this.kinds.values()) null === ZZ || void 0 === ZZ || ZZ.dispose();
        this.kinds.clear()
      }
    }
  },
  66175: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      default: () => xz
    });
    var aZ = QZ(74);
    const sZ = [{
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
      GZ = 10;
    let pZ = !0;

    function yZ() {
      return pZ
    }

    function rZ(ZZ) {
      pZ = ZZ
    }
    const NZ = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function gZ() {
      return pZ ? sZ.length : GZ
    }

    function IZ(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = sZ[ZZ - 1]) || void 0 === QZ ? void 0 : QZ.reactorTier) && void 0 !== fZ ? fZ : 0
    }

    function CZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IZ(ZZ) > 0;
      return QZ && !pZ ? "hidden" : ZZ <= fZ ? "open" : QZ ? fZ < 5 ? "hidden" : fZ < GZ ? "teaser" : "locked" : "locked"
    }

    function KZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: aZ,
        n: sZ
      } = qZ(ZZ);
      return {
        key: fZ[aZ],
        params: {
          [aZ]: QZ ? String(sZ) : sZ
        }
      }
    }
    const vZ = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function uZ(ZZ, fZ) {
      return IZ(ZZ) > 0 && fZ < GZ
    }

    function qZ(ZZ) {
      const fZ = IZ(ZZ);
      if (fZ > 0) return {
        kind: "atomic",
        n: fZ,
        short: `A${fZ}`
      };
      const QZ = function(ZZ) {
        return ZZ >= 6 && ZZ <= 10 ? ZZ - 6 + 1 : 0
      }(ZZ);
      return QZ > 0 ? {
        kind: "stage",
        n: QZ,
        short: `S${QZ}`
      } : {
        kind: "tier",
        n: ZZ,
        short: String(ZZ)
      }
    }

    function zZ(ZZ) {
      return sZ[Math.max(1, Math.min(ZZ, sZ.length)) - 1]
    }

    function hZ(ZZ, fZ) {
      return ZZ < fZ ? function(ZZ) {
        var fZ;
        return null !== (fZ = sZ[ZZ]) && void 0 !== fZ ? fZ : null
      }(ZZ) : null
    }
    const oZ = "baf2CoreRequest";

    function nZ(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.baf2CoreOpen) && void 0 !== fZ ? fZ : GZ
    }
    const JZ = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function cZ(ZZ) {
      return JZ.includes(ZZ)
    }
    const bZ = (ZZ, fZ) => fZ.map((fZ => [fZ, [ZZ]])),
      AZ = Object.fromEntries([...bZ("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...bZ("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...bZ("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...bZ("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...bZ("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...bZ("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...bZ("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...bZ("Parts Bench", ["Focus Lens"]), ...bZ("Machine Bench", ["Laser", "Collider"]), ...bZ("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...bZ("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...bZ("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...bZ("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...bZ("Tool Bench", ["Mob Cage"]), ...bZ("Tool Bench", ["Pocket Terminal"]), ...bZ("Tool Bench", ["Comet Beacon"]), ...bZ("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function WZ(ZZ) {
      var fZ;
      return null !== (fZ = AZ[ZZ]) && void 0 !== fZ ? fZ : ["Workbench"]
    }

    function SZ(ZZ) {
      return WZ(ZZ)[0]
    }
    sZ.slice(1).map(((ZZ, fZ) => `Core Tier ${fZ+2}`));
    var LZ = QZ(10264);
    const eZ = ["on", "hud", "off"];

    function MZ(ZZ) {
      return "on" === ZZ
    }
    const XZ = "baf2RxRequest";

    function dZ(ZZ, fZ) {
      for (var QZ = arguments.length, aZ = new Array(QZ > 2 ? QZ - 2 : 0), sZ = 2; sZ < QZ; sZ++) aZ[sZ - 2] = arguments[sZ];
      return {
        baf2RxAt: [ZZ[0], ZZ[1], ZZ[2]],
        baf2RxVerb: fZ,
        baf2RxArgs: aZ
      }
    }
    const EZ = 2,
      tZ = 4,
      iZ = 8,
      HZ = 16,
      PZ = 32,
      UZ = 64,
      kZ = 128,
      VZ = 256,
      DZ = 512;
    var YZ = QZ(167);
    const OZ = "Mob Farm",
      FZ = {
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
      TZ = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      RZ = {
        1: 20,
        2: 60,
        3: 120
      },
      mZ = "Caged ",
      lZ = " Spawner Block";

    function xZ(ZZ) {
      return `lifeform:${(0,YZ.td)(ZZ)}`
    }

    function wZ(ZZ) {
      if (!ZZ) return null;
      if (ZZ.startsWith(mZ)) {
        const fZ = ZZ.slice(6);
        return TZ.includes(fZ) ? fZ : null
      }
      if (ZZ.endsWith(lZ)) {
        const fZ = ZZ.slice(0, -14);
        return void 0 !== FZ[fZ] ? fZ : null
      }
      return null
    }

    function jZ(ZZ) {
      return !0 === ZZ.mobFarm
    }

    function BZ(ZZ, fZ) {
      return RZ[FZ[fZ]] * ZZ.opMs / 1e3
    }
    const Zf = new Map;
    const ff = "baf2IslandsRequest",
      Qf = "baf2CoopRequest";

    function af(ZZ) {
      const fZ = sZ.findIndex((fZ => fZ.unlocks.includes(ZZ)));
      return fZ < 0 ? 1 : fZ + 1
    }

    function sf(ZZ) {
      return Math.floor(ZZ).toLocaleString("en-US")
    }
    var Gf = QZ(66198);
    const pf = "baf2TerminalRequest";

    function yf(ZZ, fZ) {
      const QZ = "number" === typeof ZZ ? ZZ : "one" === ZZ ? 1 : "stack" === ZZ ? 99 : fZ;
      return Math.min(fZ, QZ)
    }
    const rf = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Nf(ZZ) {
      return [0, 1, 2, 3].map((fZ => 0 !== (ZZ & 1 << fZ)))
    }

    function gf(ZZ) {
      const fZ = [];
      for (let QZ = 8; QZ + 2 < ZZ.length; QZ += 3) fZ.push([ZZ[QZ], ZZ[QZ + 1], ZZ[QZ + 2]]);
      return {
        focus: [ZZ[0], ZZ[1], ZZ[2]],
        lasers: Nf(ZZ[3]),
        open: Nf(ZZ[4]),
        live: Nf(ZZ[5]),
        on: 1 === ZZ[6],
        state: rf[ZZ[7]],
        blockers: fZ
      }
    }
    const If = "baf2ColRequest",
      Cf = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Kf = [{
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
    const vf = "Biomass",
      uf = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function qf(ZZ) {
      return {
        input: vf,
        inputAmount: 1,
        output: ZZ,
        outputAmount: 1
      }
    }
    const zf = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      hf = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      of = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      nf = function(ZZ, fZ) {
        return {
          input: ZZ,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: fZ,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Jf = function(ZZ, fZ) {
        return {
          ...nf(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      bf = hf.map((ZZ => Jf(ZZ, "Biomass", 2))),
      Af = {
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
          recipes: [nf("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), nf("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), nf("Raw Gold", "Gold Grit", 2), nf("Messy Stone", "Sand"), nf("Gravel", "Sand"), nf("Raw Voltite", "Voltite Dust", 2), nf("Moonstone", "Moonstone Dust", 4), nf("Wheat Seeds", "Fertiliser"), nf("Raw Uranium", "Uranium Grit", 2), Jf("Mossy Messy Stone", "Sand"), ...bf],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [nf("Iron Grit", "Iron Bar"), nf("Copper Grit", "Copper Bar"), nf("Gold Grit", "Gold Bar"), nf("Raw Iron", "Iron Bar"), nf("Raw Copper", "Copper Bar"), nf("Raw Gold", "Gold Bar"), nf("Sand", "Glass"), nf("Messy Stone", "Stone"), ...YZ.Ic.map((ZZ => nf(ZZ, "Charcoal", 1, 4))), nf("Wheat", "Bread", 1, 2), ...hf.map(((ZZ, fZ) => Jf(ZZ, of [fZ])))],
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
          recipes: [nf("Iron Bar", "Iron Plate"), nf("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [nf("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [nf("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [nf("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), nf("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), nf("Raw Gold", "Gold Grit", 3), nf("Raw Voltite", "Voltite Dust", 3), nf("Messy Stone", "Sand", 2), nf("Gravel", "Sand", 2), nf("Moonstone", "Moonstone Dust", 6), nf("Raw Uranium", "Uranium Grit", 3), Jf("Mossy Messy Stone", "Sand", 2), ...bf],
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
          table: Cf
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [nf("Coal", "Diamond", 1, 24), nf("Voltite Dust", "Moonstone", 1, 12)],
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
        ...Gf.j
      },
      Wf = {
        Crusher: [nf("Spent Pellet", "Glow Dust"), nf("Wheat Seeds", "Biomass"), nf("Wheat", "Biomass"), nf("Dead Bush", "Biomass"), nf("Dusk Moss", "Biomass"), nf("Rotten Flesh", "Biomass"), nf("Bone", "Biomass", 2)],
        "Shatter Mill": [nf("Spent Pellet", "Glow Dust"), nf("Wheat Seeds", "Biomass"), nf("Wheat", "Biomass"), nf("Dead Bush", "Biomass"), nf("Dusk Moss", "Biomass"), nf("Rotten Flesh", "Biomass"), nf("Bone", "Biomass", 2), ...YZ.Ic.map((ZZ => nf(ZZ, "Biomass")))],
        Smelter: [nf("Biomass", "Fertiliser", 2)],
        Press: [nf("Coal", "Graphite", 1, 4)]
      },
      Sf = "Power Coupler",
      Lf = "Advanced Coupler",
      ef = "Nova Coupler",
      Mf = [{
        item: Sf,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Lf,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: ef,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Xf = new Map;

    function df(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null !== (QZ = ZZ.fuelSlot) && void 0 !== QZ ? QZ : ZZ.couplerSlot) && void 0 !== fZ ? fZ : null
    }

    function Ef(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ZZ.couplable) throw new Error(`${ZZ.kind} takes no Power Coupler`);
      let QZ = Xf.get(ZZ);
      QZ || (QZ = [], Xf.set(ZZ, QZ));
      let aZ = QZ[fZ];
      if (!aZ) {
        var sZ;
        const {
          divisor: GZ,
          powerPerS: pZ
        } = Mf[fZ - 1], yZ = ZZ.opMs / GZ, rZ = void 0 !== ZZ.fluidMade || void 0 !== ZZ.cryoMade ? ZZ.powerPerOp : pZ * yZ / 1e3;
        aZ = {
          ...ZZ,
          fuelSlot: null,
          couplerSlot: null !== (sZ = df(ZZ)) && void 0 !== sZ ? sZ : void 0,
          opMs: yZ,
          powerPerOp: rZ,
          coupled: !0
        }, fZ > 1 && (aZ = {
          ...aZ,
          couplerLevel: fZ
        }), QZ[fZ] = aZ
      }
      return aZ
    }
    const tf = new Map;
    const Hf = new Map;

    function Pf(ZZ, fZ) {
      if (null === fZ || (QZ = fZ, !uf.includes(QZ))) return ZZ;
      var QZ;
      let aZ = Hf.get(fZ);
      return aZ || (aZ = {
        ...ZZ,
        recipes: [qf(fZ)]
      }, Hf.set(fZ, aZ)), aZ
    }

    function Uf(ZZ) {
      return !0 === ZZ.synth
    }
    const kf = (ZZ, fZ, QZ, aZ) => ({
        output: ZZ,
        outputAmount: fZ,
        tier: QZ,
        inputs: aZ.map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            item: fZ,
            amount: QZ
          }
        }))
      }),
      Vf = Object.fromEntries([kf("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), kf("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), kf("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), kf("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), kf("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), kf("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), kf("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), kf("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), kf("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), kf("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), kf("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), kf("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), kf("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), kf("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), kf("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), kf("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), kf("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), kf("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), kf("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), kf("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), kf("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), kf("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), kf("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), kf("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), kf("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), kf("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), kf("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), kf("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), kf("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), kf("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ZZ => [ZZ.output, ZZ]))),
      Df = new Map;

    function Yf(ZZ, fZ) {
      let QZ = Af[ZZ];
      if (fZ.atomic && (QZ = function(ZZ) {
          const fZ = Wf[ZZ.kind];
          if (!fZ) return ZZ;
          let QZ = tf.get(ZZ.kind);
          if (!QZ) {
            const aZ = new Set(fZ.map((ZZ => ZZ.input))),
              sZ = ZZ.recipes.filter((ZZ => !aZ.has(ZZ.input)));
            QZ = {
              ...ZZ,
              recipes: [...sZ, ...fZ]
            }, tf.set(ZZ.kind, QZ)
          }
          return QZ
        }(QZ)), QZ.synth) return Pf(QZ, fZ.taught);
      if (fZ.coupled && QZ.couplable) return Ef(QZ, fZ.level);
      const aZ = QZ.inputSlots && null !== fZ.taught ? Vf[fZ.taught] : void 0;
      if (!aZ) return QZ;
      const sZ = `${ZZ}|${aZ.output}`;
      let GZ = Df.get(sZ);
      return GZ || (GZ = {
        ...QZ,
        bench: aZ
      }, Df.set(sZ, GZ)), GZ
    }
    const Of = ["Diamond", "Moonstone"];

    function Ff(ZZ) {
      return new Set(ZZ.flatMap((ZZ => ZZ.bonus ? [ZZ.output, ZZ.bonus.item] : [ZZ.output])).filter((ZZ => !Of.includes(ZZ))))
    }
    const Tf = Object.values(Af).flatMap((ZZ => ZZ.recipes));
    Ff(Tf.filter((ZZ => !0 !== ZZ.nuclear))), Ff([...Tf.filter((ZZ => !0 === ZZ.nuclear)), ...Object.values(Wf).flat()]);

    function Rf(ZZ) {
      return null === ZZ.inputSlot && void 0 === ZZ.inputSlots && void 0 === ZZ.powerMade && void 0 === ZZ.fluidMade && !ZZ.treeCutter && void 0 === ZZ.table
    }

    function mf(ZZ) {
      return !0 === ZZ.treeCutter
    }
    const lf = ["Voltite Cell"];

    function xf(ZZ) {
      var fZ, QZ;
      return null !== (fZ = null === (QZ = ZZ.fuels) || void 0 === QZ ? void 0 : QZ.some((ZZ => lf.includes(ZZ)))) && void 0 !== fZ && fZ
    }
    const wf = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(YZ.Ic.map((ZZ => [ZZ, 8e3]))),
        ...Object.fromEntries(YZ.Xc.map((ZZ => [ZZ, 2e3]))),
        "Voltite Cell": 12e4
      },
      jf = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Bf = {
        "Uranium Deposit": 4e3
      };

    function ZQ(ZZ) {
      var fZ;
      return null !== (fZ = Object.keys(jf).find((fZ => jf[fZ] === ZZ))) && void 0 !== fZ ? fZ : null
    }

    function fQ(ZZ) {
      return zf.includes(ZZ)
    }

    function QQ(ZZ) {
      return !0 !== ZZ.nuclear || yZ()
    }
    var aQ = QZ(481);
    var sQ = QZ(10334),
      GQ = QZ(10274),
      pQ = QZ(10341),
      yQ = QZ(10332);
    const rQ = "Reactor Controller",
      NQ = "Reactor Port",
      gQ = "Battery Cell",
      IQ = ["fuel", "water", "waste"],
      CQ = {
        fuel: NQ,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      KQ = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      vQ = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      uQ = "Reactor Frame",
      qQ = "Reactor Glass",
      zQ = {
        edge: [uQ],
        cap: [qQ, NQ],
        wall: [qQ, NQ],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [rQ]
      },
      hQ = {
        edge: [gQ],
        cap: [gQ],
        wall: [gQ],
        inside: [gQ],
        ctrl: [gQ]
      },
      oQ = ["edge", "cap", "wall", "inside"],
      nQ = ["Reactor Slag"];

    function JQ(ZZ) {
      return nQ.includes(cQ(ZZ))
    }

    function cQ(ZZ) {
      const fZ = ZZ.indexOf("|");
      return fZ < 0 ? ZZ : ZZ.slice(0, fZ)
    }

    function bQ(ZZ) {
      return cQ(ZZ) === rQ ? "reactor" : null
    }

    function AQ(ZZ) {
      return cQ(ZZ) !== NQ ? null : ZZ.endsWith("|Water") ? "water" : ZZ.endsWith("|Waste") ? "waste" : "fuel"
    }

    function WQ(ZZ) {
      const fZ = AQ(ZZ);
      return null === fZ ? null : eQ(CQ[IQ[(IQ.indexOf(fZ) + 1) % IQ.length]], function(ZZ) {
        return ZZ.includes(SQ)
      }(ZZ))
    }
    const SQ = "|meta|rot1|Formed",
      LQ = new Set([uQ, qQ, NQ]);

    function eQ(ZZ, fZ) {
      var QZ;
      const aZ = cQ(ZZ);
      if (!LQ.has(aZ)) return ZZ;
      if (aZ !== NQ) return fZ ? aZ + SQ : aZ;
      const sZ = null !== (QZ = AQ(ZZ)) && void 0 !== QZ ? QZ : "fuel";
      return fZ ? "fuel" === sZ ? aZ + SQ : `${aZ}${SQ}|${"water"===sZ?"Water":"Waste"}` : CQ[sZ]
    }

    function MQ(ZZ, fZ) {
      const QZ = lQ(ZZ, fZ);
      if ("Air" === QZ) return !1;
      const aZ = "reactor" === ZZ ? zQ : hQ;
      return oQ.some((ZZ => aZ[ZZ].includes(QZ))) || "reactor" === ZZ && nQ.includes(QZ)
    }

    function XQ(ZZ) {
      return vQ[ZZ]
    }

    function dQ(ZZ) {
      var fZ;
      return null !== (fZ = KQ[ZZ]) && void 0 !== fZ ? fZ : KQ[1]
    }

    function EQ(ZZ) {
      const [fZ, , QZ] = dQ(ZZ);
      return [QZ, 0, -fZ]
    }

    function tQ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      return {
        ctrl: [ZZ[0], ZZ[1], ZZ[2]],
        rot: KQ[fZ] ? fZ : 1,
        w: QZ,
        h: aZ,
        d: sZ,
        cu: GZ[0],
        cv: GZ[1]
      }
    }

    function iQ(ZZ, fZ) {
      return "reactor" === ZZ ? [Math.floor((fZ - 1) / 2), 0] : [0, 0]
    }

    function HQ(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ZZ.rot;
      if (QZ === ZZ.w && aZ === ZZ.h && sZ === ZZ.d && GZ === ZZ.rot) return ZZ;
      const [pZ] = iQ(fZ, ZZ.w);
      if (ZZ.cu === pZ && ZZ.cv <= 1) return tQ(ZZ.ctrl, GZ, QZ, aZ, sZ, iQ(fZ, QZ));
      const yZ = (ZZ, fZ) => Math.max(1, Math.min(fZ, ZZ));
      return tQ(ZZ.ctrl, GZ, QZ, aZ, sZ, [yZ(ZZ.cu, QZ - 2), 0 === ZZ.cv ? 0 : yZ(ZZ.cv, aZ - 2)])
    }
    const PQ = 11,
      UQ = 2 * PQ + 1;
    new Uint8Array(UQ * UQ * UQ);

    function kQ(ZZ) {
      return ZZ.w * ZZ.h * ZZ.d
    }

    function VQ(ZZ) {
      const fZ = EQ(ZZ.rot);
      return [ZZ.ctrl[0] - fZ[0] * ZZ.cu, ZZ.ctrl[1] - ZZ.cv, ZZ.ctrl[2] - fZ[2] * ZZ.cu]
    }

    function DQ(ZZ) {
      return ZZ.cv * ZZ.d * ZZ.w + ZZ.cu
    }

    function YQ(ZZ, fZ) {
      const QZ = fZ % ZZ.w,
        aZ = Math.floor(fZ / ZZ.w) % ZZ.d;
      return [QZ, Math.floor(fZ / (ZZ.w * ZZ.d)), aZ]
    }

    function OQ(ZZ, fZ) {
      const [QZ, aZ, sZ] = YQ(ZZ, fZ), GZ = VQ(ZZ), pZ = dQ(ZZ.rot), yZ = EQ(ZZ.rot);
      return [GZ[0] + yZ[0] * QZ - pZ[0] * sZ, GZ[1] + aZ, GZ[2] + yZ[2] * QZ - pZ[2] * sZ]
    }

    function FQ(ZZ, fZ) {
      const QZ = VQ(ZZ),
        aZ = dQ(ZZ.rot),
        sZ = EQ(ZZ.rot),
        GZ = fZ[0] - QZ[0],
        pZ = fZ[2] - QZ[2],
        yZ = GZ * sZ[0] + pZ * sZ[2],
        rZ = -(GZ * aZ[0] + pZ * aZ[2]),
        NZ = fZ[1] - QZ[1];
      return yZ < 0 || yZ >= ZZ.w || NZ < 0 || NZ >= ZZ.h || rZ < 0 || rZ >= ZZ.d ? -1 : (NZ * ZZ.d + rZ) * ZZ.w + yZ
    }

    function TQ(ZZ, fZ) {
      if (fZ === DQ(ZZ)) return "ctrl";
      const [QZ, aZ, sZ] = YQ(ZZ, fZ), GZ = 0 === aZ || aZ === ZZ.h - 1, pZ = Number(0 === QZ || QZ === ZZ.w - 1) + Number(GZ) + Number(0 === sZ || sZ === ZZ.d - 1);
      return pZ >= 2 ? "edge" : 1 === pZ ? GZ ? "cap" : "wall" : "inside"
    }

    function RQ(ZZ, fZ) {
      const [QZ, aZ, sZ] = YQ(ZZ, fZ);
      return 0 === QZ || QZ === ZZ.w - 1 || 0 === aZ || aZ === ZZ.h - 1 || 0 === sZ || sZ === ZZ.d - 1 ? -1 : ((aZ - 1) * (ZZ.d - 2) + (sZ - 1)) * (ZZ.w - 2) + (QZ - 1)
    }

    function mQ(ZZ, fZ) {
      const QZ = ZZ.w - 2,
        aZ = ZZ.d - 2,
        sZ = fZ % QZ + 1,
        GZ = Math.floor(fZ / QZ) % aZ + 1;
      return ((Math.floor(fZ / (QZ * aZ)) + 1) * ZZ.d + GZ) * ZZ.w + sZ
    }

    function lQ(ZZ, fZ) {
      const QZ = cQ(fZ);
      return "reactor" === ZZ && QZ === rQ ? uQ : QZ
    }

    function xQ(ZZ, fZ, QZ) {
      const aZ = "ctrl" === fZ ? cQ(QZ) : lQ(ZZ, QZ);
      return ("reactor" === ZZ ? zQ : hQ)[fZ].includes(aZ) ? "ok" : "Air" === aZ ? "missing" : MQ(ZZ, QZ) ? "wrong" : "blocked"
    }

    function wQ(ZZ, fZ) {
      return "battery" === ZZ ? gQ : "inside" === fZ ? null : function(ZZ, fZ) {
        if ("inside" === fZ || "ctrl" === fZ || "battery" === ZZ) return null;
        return "edge" === fZ ? uQ : qQ
      }(ZZ, fZ)
    }
    const jQ = {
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
      BQ = "Collider",
      Za = "Laser",
      fa = "Star Alloy",
      Qa = "Glow Dust",
      aa = [BQ, "_Collider Focus"];

    function sa(ZZ) {
      return aa.indexOf(cQ(ZZ))
    }

    function Ga(ZZ) {
      return cQ(ZZ) === Za
    }

    function pa(ZZ) {
      return [
        [ZZ[0], ZZ[1], ZZ[2]],
        [ZZ[0], ZZ[1] + 1, ZZ[2]]
      ]
    }
    const ya = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function ra(ZZ, fZ, QZ) {
      const aZ = ya[fZ];
      return [ZZ[0] + aZ[0] * QZ, ZZ[1], ZZ[2] + aZ[2] * QZ]
    }

    function Na(ZZ, fZ) {
      if (fZ[1] !== ZZ[1]) return null;
      const QZ = fZ[0] - ZZ[0],
        aZ = fZ[2] - ZZ[2];
      if (0 !== QZ === (0 !== aZ)) return null;
      const sZ = Math.abs(QZ + aZ);
      if (sZ > jQ.LASER_D) return null;
      return {
        dir: aZ < 0 ? 0 : QZ > 0 ? 1 : aZ > 0 ? 2 : 3,
        lg: sZ
      }
    }

    function ga(ZZ, fZ, QZ) {
      const aZ = fZ => Math.abs(ZZ[0] - fZ[0]) <= 1 && Math.abs(ZZ[1] - fZ[1]) <= 1;
      return aZ(fZ) || aZ(QZ)
    }

    function Ia(ZZ, fZ) {
      return function(ZZ, fZ, QZ, aZ) {
        return [0, 1, 2, 3].map((sZ => {
          for (let GZ = 1; GZ <= jQ.LASER_D; GZ++) {
            const pZ = ra(ZZ, sZ, GZ);
            if (ga([pZ[0], pZ[2]], fZ, QZ) || !aZ(pZ)) return !1
          }
          return !0
        }))
      }(pa(ZZ)[1], fZ.spawnXZ, fZ.coreXZ, (ZZ => ZZ[1] >= sQ.r && ZZ[1] < sQ.r + sQ.u && ZZ[0] >= fZ.minXZ[0] && ZZ[0] <= fZ.maxXZ[0] && ZZ[2] >= fZ.minXZ[1] && ZZ[2] <= fZ.maxXZ[1]))
    }
    const Ca = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function Ka(ZZ) {
      return Math.max(48 + 16 * ZZ, zZ(ZZ).machineAllowance)
    }
    const va = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ua(ZZ) {
      const fZ = ZZ.split("|")[0];
      return va.includes(fZ) ? "Solar Panel" : fZ === pQ.c ? "Fluid Pipe" : sa(fZ) >= 0 ? "Collider" : (QZ = fZ, Ca.includes(QZ) ? fZ : null);
      var QZ
    }
    const qa = "buildAFactory2Game:solarPanelDescription";
    const za = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function ha(ZZ, fZ) {
      var QZ;
      return null !== (QZ = za.find((QZ => {
        var aZ;
        return (null !== (aZ = ZZ.level(QZ)) && void 0 !== aZ ? aZ : 0) >= fZ
      }))) && void 0 !== QZ ? QZ : null
    }
    const oa = "buildAFactory2Game:";
    let na = null;
    const Ja = {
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
      ca = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      ba = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Aa = {
        "Loot Chest": `${oa}lookRuinChestName`
      };

    function Wa(ZZ, fZ) {
      var QZ, aZ, sZ;
      let GZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ;
      if ("Solar Panel" === ua(fZ)) return {
        name: (0, YZ.zd)(ZZ.displayName("Solar Panel")),
        detail: qa,
        detailItem: null
      };
      const pZ = fZ.endsWith(" Ore"),
        rZ = (na ??= new Set([...Object.keys((0, GQ.k)()), ...Object.keys((0, pQ.v)())].map((ZZ => ZZ.split("|")[0]))), na).has(fZ),
        NZ = pZ || rZ ? null : function(ZZ) {
          var fZ;
          return ZZ.endsWith(" Log") && !ZZ.startsWith("Barkless ") ? "lookLog" : ZZ.endsWith(" Sapling") ? "lookSapling" : ZZ.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (fZ = Ja[ZZ]) && void 0 !== fZ ? fZ : null
        }(fZ);
      if (!ZZ.isBlock(fZ) || !pZ && !rZ && null === NZ) return null;
      const gZ = null !== (QZ = Aa[fZ]) && void 0 !== QZ ? QZ : (0, YZ.Mb)(fZ, null !== (aZ = ZZ.displayName(GZ)) && void 0 !== aZ ? aZ : ZZ.displayName(fZ));
      if (null !== NZ) return {
        name: gZ,
        detail: `${oa}${NZ}`,
        detailItem: null
      };
      const IZ = null !== (sZ = ca[fZ]) && void 0 !== sZ ? sZ : yZ() ? ba[fZ] : void 0;
      if (rZ && void 0 !== IZ) return {
        name: gZ,
        detail: `${oa}${IZ}`,
        detailItem: null
      };
      const CZ = jf[fZ];
      if (void 0 !== CZ) return {
        name: gZ,
        detail: `${oa}lookDeposit`,
        detailItem: (0, YZ.Mb)(CZ, ZZ.displayName(CZ))
      };
      const KZ = ZZ.harvestLevel(fZ);
      if (pZ && "rock" === ZZ.harvestType(fZ) && 0 !== KZ) {
        const fZ = ha(ZZ, null !== KZ && void 0 !== KZ ? KZ : 0);
        if (fZ === za[0]) return {
          name: gZ,
          detail: `${oa}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== fZ) return {
          name: gZ,
          detail: `${oa}lookPickaxe`,
          detailItem: (0, YZ.Mb)(fZ, ZZ.displayName(fZ))
        }
      }
      return {
        name: gZ,
        detail: (0, YZ.zd)(ZZ.description(fZ)),
        detailItem: null
      }
    }

    function Sa(ZZ) {
      return ZZ < sQ.r - 24
    }
    const La = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const ea = "Wrench",
      Ma = "Nova Wrench";

    function Xa(ZZ) {
      return ZZ === ea || ZZ === Ma
    }
    const da = [...sQ.P, "Belt Lift", "Belt Drop"];
    const Ea = ["Belt Lift", "Belt Drop"],
      ta = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ia(ZZ) {
      return ZZ.split("|")[0]
    }

    function Ha(ZZ) {
      const fZ = /\|rot(\d)/.exec(ZZ);
      return fZ ? Number(fZ[1]) : 1
    }

    function Pa(ZZ) {
      return ZZ % 4 + 1
    }

    function Ua(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === fZ && "" === QZ ? ZZ : `${ZZ}|meta|rot${fZ}${QZ}`
    }

    function ka(ZZ) {
      return ia(ZZ) === sQ.C ? (0, sQ.V)(ZZ) ? "gateRight" : "gateLeft" : (0, sQ.ab)(ZZ)
    }

    function Va(ZZ) {
      const fZ = ia(ZZ),
        QZ = Ha(ZZ);
      if (sQ.P.includes(fZ)) return (0, sQ.R)(fZ, Pa(QZ), null);
      if (fZ === sQ.i) return (0, sQ.eb)(Pa(QZ), (0, sQ.Z)(ZZ));
      if (fZ === sQ.F) {
        const aZ = ta[(0, sQ.ab)(ZZ)];
        return null === aZ ? Ua(fZ, Pa(QZ)) : Ua(fZ, QZ, sQ.I[aZ])
      }
      return fZ === sQ.C ? (0, sQ.V)(ZZ) ? Ua(fZ, Pa(QZ)) : Ua(fZ, QZ, sQ.o) : yQ.b.includes(fZ) && !Ea.includes(fZ) || fQ(fZ) ? Ua(fZ, Pa(QZ)) : null
    }

    function Da(ZZ) {
      return yQ.b.includes(ZZ) || fQ(ZZ) || null !== ua(ZZ)
    }

    function Ya(ZZ) {
      return "Solar Panel" === ua(ZZ)
    }
    const Oa = "buildAFactory2Game:",
      Fa = {
        leftFront: `${Oa}lookSplitDetail_leftFront`,
        frontRight: `${Oa}lookSplitDetail_frontRight`,
        gateRight: `${Oa}lookGateDetail_gateRight`
      };

    function Ta(ZZ, fZ) {
      var QZ;
      let aZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const sZ = ka(ZZ),
        GZ = null === sZ ? null : `${Oa}${sZ.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${sZ}`,
        pZ = null === sZ ? null : null !== (QZ = Fa[sZ]) && void 0 !== QZ ? QZ : null;
      if (Xa(fZ) && aZ) {
        const QZ = ia(ZZ);
        return fZ === Ma && yZ() && function(ZZ) {
          return da.includes(ia(ZZ))
        }(ZZ) ? {
          mode: GZ,
          detail: pZ,
          next: `${Oa}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: GZ,
          detail: pZ,
          next: Da(QZ) && !Ya(QZ) ? `${Oa}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const rZ = Xa(fZ) ? Va(ZZ) : null;
      if (null === rZ) return {
        mode: GZ,
        detail: pZ,
        next: null,
        nextState: null
      };
      const NZ = ka(rZ);
      return null === NZ || Ha(rZ) !== Ha(ZZ) ? {
        mode: GZ,
        detail: pZ,
        next: `${Oa}lookWrenchTurn`,
        nextState: null
      } : {
        mode: GZ,
        detail: pZ,
        next: `${Oa}lookWrenchNext`,
        nextState: `${Oa}lookWrenchState_${NZ}`
      }
    }
    const Ra = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const ma = "Arc Caster",
      la = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      xa = (Object.values(la), "Jet Chestplate"),
      wa = "Nova Jet Chestplate",
      ja = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ba = Object.values(ja);

    function Zs(ZZ, fZ, QZ) {
      return Math.min(function(ZZ) {
        return yZ() && IZ(ZZ) >= 5 ? 20 : 10
      }(QZ), Math.floor(function(ZZ, fZ) {
        return Math.max(0, ZZ) + (yZ() ? Math.max(0, fZ) : 0)
      }(ZZ, fZ) / 5))
    }

    function fs(ZZ, fZ, QZ) {
      const aZ = Zs(fZ, QZ, ZZ),
        sZ = IZ(ZZ),
        GZ = (sZ >= 3 ? 55 : sZ >= 1 ? 50 : ZZ >= 8 ? 45 : 30) + aZ,
        pZ = Math.max(100 + aZ, 2 * GZ);
      return {
        arcDamage: GZ,
        arcPierce: ZZ >= 7 ? 2 : 1,
        arcChain: ZZ >= 10,
        barrierMax: (sZ >= 4 ? 100 : sZ >= 2 ? 90 : ZZ >= 9 ? 80 : ZZ >= 6 ? 60 : 40) + 5 * aZ,
        barrierRegenPerS: sZ >= 5 ? 20 : ZZ >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * aZ,
        novaShieldRegenPerS: 32,
        bladeDamage: pZ,
        bladePunch: Math.round(.5 * pZ),
        forgeRank: aZ
      }
    }
    const Qs = {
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
    var as = QZ(39818),
      ss = QZ(4610),
      Gs = QZ(4607),
      ps = QZ(20),
      ys = QZ(2126),
      rs = QZ(1364),
      Ns = QZ(1381),
      gs = QZ(1360),
      Is = QZ.n(gs);

    function Cs(ZZ) {
      return !0 === ZZ.field
    }
    const Ks = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function vs(ZZ) {
      return Ks.has(ZZ) ? `buildAFactory2Game:itemPlural_${(0,YZ.td)(ZZ)}` : null
    }
    var us = QZ(1509),
      qs = QZ(1829),
      zs = QZ(2820),
      hs = QZ(2593),
      os = QZ(1850),
      ns = QZ(43005),
      cs = QZ(23),
      bs = QZ(43002),
      As = QZ(45866);
    const Ws = "baf2QuestView",
      Ss = "baf2PlayerY",
      Ls = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class es {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ZZ, this.view = {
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
      set(ZZ, fZ) {
        var QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
        const gZ = JSON.stringify(ZZ.baf2QuestName) === JSON.stringify(this.view.name),
          IZ = new Set(this.view.rows.filter((ZZ => ZZ.done)).map((ZZ => ZZ.id))),
          CZ = new Set(this.view.rows.filter((ZZ => ZZ.justFinished)).map((ZZ => ZZ.id))),
          KZ = ZZ.baf2QuestSide,
          vZ = null !== KZ && !0 === ZZ.baf2QuestSideFocus;
        let uZ = !1,
          qZ = 0;
        const zZ = ZZ.baf2QuestSteps.map((ZZ => {
            const fZ = Us(ZZ, Ls.has(ZZ[0]) ? ZZ[0] : "" + qZ++),
              QZ = gZ && fZ.done && !IZ.has(fZ.id);
            return fZ.justFinished = QZ || gZ && fZ.done && CZ.has(fZ.id), uZ ||= QZ, fZ
          })),
          hZ = Ps(zZ);
        hZ >= 0 && !vZ && (zZ[hZ].current = !0);
        const oZ = !gZ && null !== ZZ.baf2QuestName,
          nZ = JSON.stringify(KZ && [KZ[0], KZ[1]]),
          JZ = nZ === JSON.stringify(null !== (QZ = null === (aZ = this.view.side) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null),
          cZ = null !== KZ && !this.sidesSeen.has(nZ);
        cZ && this.sidesSeen.add(nZ), this.serverTutorial = null !== (sZ = ZZ.baf2QuestTutorial) && void 0 !== sZ ? sZ : "on", (null !== (GZ = ZZ.baf2QuestTutorialSeq) && void 0 !== GZ ? GZ : 0) >= this.pickSeq && this.endPick();
        const bZ = !gZ || !JZ || ZZ.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ZZ.baf2QuestName,
          rows: zZ,
          reward: ZZ.baf2QuestReward,
          goal: ZZ.baf2QuestGoal,
          pulse: this.view.pulse + (uZ || oZ ? 1 : 0),
          itemNames: fZ,
          side: KZ && {
            name: [KZ[0], KZ[1]],
            row: {
              ...Us(KZ[2], "side"),
              current: vZ
            },
            goal: null !== (pZ = KZ[3]) && void 0 !== pZ ? pZ : null
          },
          sideCameUpAt: cZ ? Date.now() : this.view.sideCameUpAt,
          tier: ZZ.baf2QuestTier,
          core: ZZ.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (yZ = ZZ.baf2QuestAlso) && void 0 !== yZ ? yZ : [],
          depth: null !== (rZ = ZZ.baf2QuestDepth) && void 0 !== rZ ? rZ : null,
          tutorial: null !== (NZ = this.pickedTutorial) && void 0 !== NZ ? NZ : this.serverTutorial,
          tutorialKnown: !0
        }, this.jI(), uZ && this.scheduleClear(), bZ && this.requestBook()
      }
      setTutorial(ZZ) {
        return this.endPick(), this.pickedTutorial = ZZ, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.jI()
        }), As.d), this.view = {
          ...this.view,
          tutorial: ZZ
        }, this.jI(), this.pickSeq
      }
      onPlayerY(ZZ) {
        const fZ = Math.floor(ZZ);
        fZ !== this.playerY && (this.playerY = fZ, this.view.depth && cs.l.jI(Ss, fZ))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ZZ) {
        this.view = {
          ...this.view,
          chapters: ZZ.baf2BookChapters
        }, this.jI()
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
            rows: this.view.rows.map((ZZ => ZZ.justFinished ? {
              ...ZZ,
              justFinished: !1
            } : ZZ))
          }, this.jI()
        }), 2400)
      }
      jI() {
        cs.l.jI(Ws, this.view, !0)
      }
    }

    function Ms(ZZ, fZ) {
      return ZZ.sideCameUpAt > 0 && fZ - ZZ.sideCameUpAt < 2400
    }

    function Xs(ZZ) {
      return (null === ZZ.name || ds(ZZ)) && null === ZZ.side && null !== ZZ.chapters
    }

    function ds(ZZ) {
      var fZ;
      return "quest_forgeOngoing" === (null === (fZ = ZZ.name) || void 0 === fZ ? void 0 : fZ[0])
    }

    function Es(ZZ) {
      return ZZ.filter((ZZ => !Ls.has(ZZ.key)))
    }

    function ts(ZZ) {
      return ZZ.key.startsWith("stepCraft")
    }

    function Hs(ZZ, fZ) {
      const QZ = new Set,
        aZ = ZZ.side ? [...ZZ.rows, ZZ.side.row] : ZZ.rows;
      for (const GZ of aZ)
        if (!GZ.done) {
          !GZ.item || fZ && !ts(GZ) || QZ.add(GZ.item);
          for (const [ZZ, fZ, aZ] of null !== (sZ = GZ.chips) && void 0 !== sZ ? sZ : []) {
            var sZ;
            fZ < aZ && QZ.add(ZZ)
          }
        } return QZ
    }

    function Ps(ZZ) {
      const fZ = ZZ.findIndex((ZZ => !ZZ.done && !ZZ.away));
      return fZ >= 0 ? fZ : ZZ.findIndex((ZZ => !ZZ.done))
    }

    function Us(ZZ, fZ) {
      let [QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ] = ZZ;
      return {
        id: fZ,
        key: QZ,
        params: aZ,
        item: sZ,
        amount: GZ,
        total: pZ,
        done: yZ,
        chips: null !== rZ && void 0 !== rZ ? rZ : null,
        current: !1,
        away: !0 === NZ,
        madeFor: null !== gZ && void 0 !== gZ ? gZ : [],
        also: null !== IZ && void 0 !== IZ ? IZ : [],
        justFinished: !1
      }
    }
    const ks = "baf2QuestItems",
      Vs = new Set;
    let Ds = new Set,
      Ys = null;

    function Os(ZZ) {
      var fZ;
      const QZ = MZ(ZZ.tutorial),
        aZ = QZ ? Hs(ZZ, !0) : Vs;
      "inventory" === (null === (fZ = rs.f.topDialog()) || void 0 === fZ ? void 0 : fZ.menu) ? (Ys = null, (0, bs.x)(aZ)) : Ys = aZ;
      const sZ = QZ ? Hs(ZZ, !1) : Vs;
      (0, ns.c)(sZ, Ds) || (Ds = sZ, cs.l.jI(ks, Ds))
    }

    function Fs() {
      const ZZ = cs.l.subscribe(Ws, Os),
        fZ = cs.l.subscribe("appManagerUpdated|menuStack", (ZZ => {
          "inventory" === (0, Ns.x)(ZZ) && (() => {
            if (Ys) {
              const ZZ = Ys;
              Ys = null, (0, bs.x)(ZZ)
            }
          })()
        }));
      return () => {
        cs.l.unsubscribe(ZZ), cs.l.unsubscribe(fZ)
      }
    }

    function Ts() {
      return (0, os.e)(ks, (() => Ds))
    }
    var Rs = QZ(66184);
    const ms = [{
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

    function ls(ZZ, fZ) {
      return [`Deposit Seed (${ZZ})`, {
        item: jf[`${ZZ} Deposit`],
        amount: fZ
      }]
    }
    const xs = Object.fromEntries([ls("Coal", 8), ls("Iron", 8), ls("Copper", 8), ls("Gold", 6), ls("Voltite", 4), ls("Uranium", 4)]),
      ws = "Relay Coil",
      Bs = new Map;

    function ZG(ZZ) {
      let fZ = Bs.get(ZZ);
      if (!fZ) {
        const QZ = Math.max(1, ZZ);
        fZ = ms.filter((ZZ => {
          var fZ;
          return QZ >= ZZ.fromTier && QZ <= (null !== (fZ = ZZ.untilTier) && void 0 !== fZ ? fZ : 1 / 0)
        })).map((ZZ => ZZ.later && QZ >= ZZ.later.tier ? {
          ...ZZ,
          weight: ZZ.later.weight
        } : ZZ)), Bs.set(ZZ, fZ)
      }
      return fZ
    }

    function fG(ZZ) {
      return ZG(ZZ).some((ZZ => {
        let {
          item: fZ
        } = ZZ;
        return fZ === ws
      }))
    }

    function QG(ZZ, fZ) {
      var QZ, aZ;
      const sZ = null !== (QZ = null === (aZ = ms.find((fZ => fZ.item === ZZ))) || void 0 === aZ ? void 0 : aZ.amount) && void 0 !== QZ ? QZ : 1;
      return fZ && ZZ === ws ? 2 * sZ : sZ
    }

    function aG(ZZ) {
      return ZZ.startsWith("Deposit Seed (")
    }

    function sG(ZZ, fZ) {
      const QZ = ZG(ZZ);
      return fZ ? QZ.filter((ZZ => fZ(ZZ.item))) : QZ
    }

    function GG(ZZ) {
      return ZZ.reduce(((ZZ, fZ) => ZZ + fZ.weight), 0)
    }

    function pG(ZZ, fZ) {
      const QZ = sG(ZZ, fZ),
        aZ = GG(QZ);
      return QZ.map((ZZ => ({
        find: ZZ,
        chance: ZZ.weight / aZ
      })))
    }
    const yG = 6e4,
      rG = new Intl.NumberFormat("en-US");

    function NG(ZZ, fZ) {
      const QZ = ZZ >= 10 ? Math.round(ZZ) : Math.round(10 * ZZ) / 10;
      return 0 === QZ ? "0" : `${fZ}${rG.format(QZ)}`
    }

    function gG(ZZ) {
      return ZZ < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? rG.format(ZZ) : ZZ < 1e6 ? `${ZZ<1e5?Math.floor(ZZ/100)/10:Math.floor(ZZ/1e3)}k` : Math.floor(ZZ / 1e5) / 10 + "M"
    }

    function IG(ZZ) {
      return ZZ < 0 ? "\u2212" + -ZZ : String(ZZ)
    }

    function CG(ZZ, fZ) {
      const QZ = Math.max(1, Math.round(fZ));
      if (QZ < 60) return ZZ("buildAFactory2Game:durationSeconds", {
        seconds: String(QZ)
      });
      const aZ = Math.round(QZ / 60);
      if (aZ < 60) return ZZ("buildAFactory2Game:durationMinutes", {
        minutes: String(aZ)
      });
      const sZ = String(Math.floor(aZ / 60));
      return aZ % 60 === 0 ? ZZ("buildAFactory2Game:durationWholeHours", {
        hours: sZ
      }) : ZZ("buildAFactory2Game:durationHours", {
        hours: sZ,
        minutes: String(aZ % 60)
      })
    }
    var KG = QZ(66193),
      vG = QZ(1395);

    function uG(ZZ, fZ) {
      return null !== ZZ && ZZ > fZ + 1
    }

    function qG(ZZ) {
      const fZ = 100 * ZZ;
      return String(fZ <= 0 || fZ >= 1 ? Math.round(fZ) : Math.max(.1, Math.round(10 * fZ) / 10))
    }

    function zG(ZZ) {
      let {
        item: fZ,
        amount: QZ
      } = ZZ;
      return (0, vG.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, vG.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), QZ > 1 && (0, vG.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", QZ]
        })]
      })
    }

    function hG(ZZ) {
      let {
        label: fZ,
        names: QZ
      } = ZZ;
      const [sZ, GZ] = (0, aZ.useState)(!1), pZ = QZ.join(" / ");
      return (0, vG.jsxs)(vG.Fragment, {
        children: [(0, vG.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: pZ,
          "aria-expanded": sZ,
          onClick: () => {
            GZ(!sZ)
          },
          children: fZ
        }), sZ && (0, vG.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: pZ
        })]
      })
    }

    function oG(ZZ) {
      let {
        tier: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), {
        key: aZ,
        params: sZ
      } = KZ(fZ, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), GZ = QZ(`buildAFactory2Game:${aZ}`, sZ);
      return (0, vG.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, vG.jsx)(qs.d, {
          name: "lock"
        }), GZ]
      })
    }
    const nG = (0, aZ.createContext)(null);

    function JG() {
      const {
        t: ZZ
      } = (0, us.J)(), fZ = (0, aZ.useContext)(nG);
      return (0, aZ.useEffect)((() => null === fZ || void 0 === fZ ? void 0 : fZ()), [fZ]), (0, vG.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ZZ("buildAFactory2Game:recipeForQuest"),
        "aria-label": ZZ("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function cG(ZZ) {
      let {
        title: fZ,
        count: QZ,
        children: sZ,
        startOpen: GZ = !0
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), [yZ, rZ] = (0, aZ.useState)((() => GZ && !(0, KG.c)())), [NZ, gZ] = (0, aZ.useState)(0), IZ = (0, aZ.useCallback)((() => (gZ((ZZ => ZZ + 1)), () => {
        gZ((ZZ => ZZ - 1))
      })), []);
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2Recipes", {
          Open: yZ
        }),
        children: [(0, vG.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            rZ(!yZ)
          },
          "aria-expanded": yZ,
          children: [pZ("buildAFactory2Game:recipesToggle", {
            title: fZ,
            count: String(QZ)
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: yZ ? "\u25be" : "\u25b8"
          })]
        }), yZ && (0, vG.jsxs)(nG.Provider, {
          value: IZ,
          children: [(0, vG.jsx)("ul", {
            className: "Baf2RecipeList",
            children: sZ
          }), NZ > 0 && (0, vG.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, vG.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), pZ("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const bG = "buildAFactory2Game:",
      AG = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const WG = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      SG = {
        "Uranium Grit": GZ,
        "Raw Uranium": GZ
      };

    function LG(ZZ) {
      var fZ;
      return null !== (fZ = SG[ZZ]) && void 0 !== fZ ? fZ : Math.max(af(ZZ), WG[ZZ] ? af(WG[ZZ]) : 1, function(ZZ) {
        const fZ = sZ.findIndex((fZ => fZ.cost.some((fZ => fZ.item === ZZ))));
        return fZ > GZ ? fZ : 1
      }(ZZ))
    }

    function eG(ZZ, fZ) {
      return MG(fZ) ? LG(fZ) : function(ZZ) {
        if (AG.has(ZZ)) return 1;
        const fZ = sZ.findIndex((fZ => fZ.newDeposits.some((fZ => {
          let {
            block: QZ
          } = fZ;
          return QZ === ZZ
        }))));
        return fZ < 0 ? 1 : fZ + 1
      }(ZZ)
    }

    function MG(ZZ) {
      return ZZ in SG || IZ(LG(ZZ)) > 0
    }

    function XG(ZZ, fZ) {
      return Yf(ZZ, {
        coupled: !1,
        taught: null,
        atomic: yZ() && fZ >= 11
      }).recipes
    }

    function dG(ZZ, fZ) {
      const QZ = CZ(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IZ(ZZ) > 0);
      return "open" === QZ || "locked" === QZ
    }

    function EG(ZZ, fZ) {
      return ZZ.map(((ZZ, QZ) => ({
        value: ZZ,
        idx: QZ,
        tier: fZ(ZZ)
      }))).sort(((ZZ, fZ) => ZZ.tier - fZ.tier || ZZ.idx - fZ.idx)).map((ZZ => {
        let {
          value: fZ
        } = ZZ;
        return fZ
      }))
    }

    function tG(ZZ, fZ, QZ) {
      const aZ = CZ(ZZ, fZ);
      if ("hidden" === aZ || "open" === aZ) return null;
      if ("teaser" === aZ) return {
        tag: {
          translationKey: `${bG}${QZ?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${bG}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const sZ = KZ(ZZ, {
          tier: QZ ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        GZ = KZ(ZZ, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${bG}${sZ.key}`,
          params: sZ.params
        },
        reason: {
          translationKey: `${bG}${GZ.key}`,
          params: GZ.params
        }
      }
    }

    function iG(ZZ) {
      return !aG(ZZ)
    }

    function HG(ZZ) {
      let {
        seconds: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)();
      return (0, vG.jsx)(cG, {
        title: QZ("buildAFactory2Game:recipesCuts", {
          seconds: fZ
        }),
        count: 1,
        children: (0, vG.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vG.jsx)(zG, {
            item: "Maple Sapling",
            amount: 1
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vG.jsx)(zG, {
            item: "Maple Log",
            amount: 1
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipeName",
            children: QZ("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function PG(ZZ) {
      let {
        fertilised: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)();
      return (0, vG.jsxs)(cG, {
        title: QZ("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, vG.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, vG.jsx)(zG, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vG.jsx)(zG, {
            item: "Wheat",
            amount: 1
          }), (0, vG.jsx)(zG, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipeName",
            children: QZ("buildAFactory2Game:recipeField")
          })]
        }), (0, vG.jsxs)("li", {
          className: Is()("Baf2Recipe", {
            InUse: fZ
          }),
          children: [(0, vG.jsx)(zG, {
            item: "Fertiliser",
            amount: 1
          }), (0, vG.jsx)("span", {
            className: "Baf2RecipeName",
            children: QZ("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function UG(ZZ) {
      let {
        tier: fZ,
        seconds: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = function(ZZ) {
        return ZZ >= 5 ? Kf : Cf
      }(fZ);
      return (0, vG.jsx)(cG, {
        title: aZ("buildAFactory2Game:recipesBringsUp", {
          seconds: QZ
        }),
        count: sZ.length,
        children: sZ.map((ZZ => {
          let {
            item: fZ,
            chance: QZ
          } = ZZ;
          return (0, vG.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vG.jsx)(zG, {
              item: fZ,
              amount: 1
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(aZ, fZ)
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: aZ("buildAFactory2Game:recipeChance", {
                percent: qG(QZ)
              })
            })]
          }, fZ)
        }))
      })
    }

    function kG(ZZ) {
      let {
        tier: fZ,
        seconds: QZ,
        noSeeds: aZ,
        doubleRelay: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), pZ = Ts(), yZ = pG(fZ, aZ ? iG : void 0), rZ = aZ && pG(fZ).length > yZ.length, NZ = fG(fZ);
      return (0, vG.jsxs)(cG, {
        title: GZ("buildAFactory2Game:recipesRecycles", {
          seconds: QZ
        }),
        count: yZ.length,
        children: [yZ.map((ZZ => {
          let {
            find: fZ,
            chance: QZ
          } = ZZ;
          return (0, vG.jsxs)("li", {
            className: "Baf2Recipe",
            children: [pZ.has(fZ.item) && (0, vG.jsx)(JG, {}), (0, vG.jsx)(zG, {
              item: fZ.item,
              amount: QG(fZ.item, sZ)
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(GZ, fZ.item)
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: GZ("buildAFactory2Game:recipeChance", {
                percent: qG(QZ)
              })
            })]
          }, fZ.item)
        })), rZ && (0, vG.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vG.jsx)("span", {
            className: "Baf2RecipeName",
            children: GZ("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), NZ && (0, vG.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vG.jsx)("span", {
            className: "Baf2RecipeName",
            children: GZ("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function VG(ZZ) {
      let {
        tier: fZ,
        seconds: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = Object.entries(xs).filter((ZZ => {
        let [, {
          item: QZ
        }] = ZZ;
        return dG(LG(QZ), fZ, MG(QZ))
      }));
      return (0, vG.jsx)(cG, {
        title: aZ("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: QZ
        }),
        count: sZ.length,
        children: sZ.map((ZZ => {
          let [fZ, {
            item: QZ,
            amount: sZ
          }] = ZZ;
          return (0, vG.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, vG.jsx)(zG, {
              item: fZ,
              amount: 1
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vG.jsx)(zG, {
              item: QZ,
              amount: sZ
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(aZ, QZ)
            })]
          }, fZ)
        }))
      })
    }

    function DG(ZZ) {
      let {
        tier: fZ,
        seconds: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = Ts(), GZ = EG(Object.entries(jf).filter((ZZ => {
        let [QZ, aZ] = ZZ;
        return dG(eG(QZ, aZ), fZ, MG(aZ))
      })), (ZZ => {
        let [fZ, QZ] = ZZ;
        return eG(fZ, QZ)
      }));
      return (0, vG.jsx)(cG, {
        title: aZ("buildAFactory2Game:recipesDigs", {
          seconds: QZ
        }),
        count: GZ.length,
        children: GZ.map((ZZ => {
          let [QZ, GZ] = ZZ;
          const pZ = eG(QZ, GZ),
            yZ = pZ > fZ ? pZ : null,
            rZ = Bf[QZ],
            NZ = null === yZ && sZ.has(GZ);
          return (0, vG.jsxs)("li", {
            className: Is()("Baf2Recipe", {
              Locked: null !== yZ,
              Far: uG(yZ, fZ)
            }),
            children: [NZ && (0, vG.jsx)(JG, {}), (0, vG.jsx)(zG, {
              item: QZ,
              amount: 1
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vG.jsx)(zG, {
              item: GZ,
              amount: 1
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(aZ, GZ)
            }), void 0 !== rZ && (0, vG.jsx)("span", {
              className: "Baf2RecipeMore",
              children: aZ("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / rZ)
              })
            }), null !== yZ && (0, vG.jsx)(oG, {
              tier: yZ
            })]
          }, QZ)
        }))
      })
    }

    function YG(ZZ) {
      var fZ;
      let {
        def: QZ,
        seconds: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)();
      return (0, vG.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vG.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (fZ = QZ.fuels) && void 0 !== fZ ? fZ : []).map((ZZ => (0, vG.jsx)(zG, {
            item: ZZ,
            amount: 1
          }, ZZ))), (0, vG.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, vG.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vG.jsx)(qs.d, {
              name: "bolt"
            }), sZ("buildAFactory2Game:recipePower", {
              power: sf(QZ.powerMade),
              seconds: aZ
            })]
          })]
        })
      })
    }

    function OG(ZZ) {
      let {
        def: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)();
      return (0, vG.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vG.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vG.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vG.jsx)(qs.d, {
              name: "bolt"
            }), QZ("buildAFactory2Game:recipeMixer", {
              cryo: NG((0, Gf.F)(fZ, fZ.cryoMade), "")
            })]
          })
        })
      })
    }

    function FG(ZZ) {
      let {
        def: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)();
      return (0, vG.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, vG.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, vG.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, vG.jsx)(qs.d, {
              name: "bolt"
            }), QZ("buildAFactory2Game:recipeCondenser", {
              power: NG((0, Gf.F)(fZ, fZ.powerPerOp), ""),
              water: NG((0, Gf.F)(fZ, fZ.fluidMade), "")
            })]
          })
        })
      })
    }

    function TG(ZZ) {
      let {
        kind: fZ,
        def: QZ,
        input: aZ,
        tier: sZ,
        noSeeds: GZ = !1,
        doubleRelay: pZ = !1
      } = ZZ;
      const yZ = String(QZ.opMs / 1e3);
      return mf(QZ) ? (0, vG.jsx)(HG, {
        seconds: yZ
      }) : QZ.field ? (0, vG.jsx)(PG, {
        fertilised: null !== aZ
      }) : QZ.table ? (0, vG.jsx)(UG, {
        tier: sZ,
        seconds: yZ
      }) : QZ.recycles ? (0, vG.jsxs)(vG.Fragment, {
        children: [(0, vG.jsx)(kG, {
          tier: sZ,
          seconds: yZ,
          noSeeds: GZ,
          doubleRelay: pZ
        }), (0, vG.jsx)(VG, {
          tier: sZ,
          seconds: yZ
        })]
      }) : Rf(QZ) ? (0, vG.jsx)(DG, {
        tier: sZ,
        seconds: yZ
      }) : void 0 !== QZ.fluidMade ? (0, vG.jsx)(FG, {
        def: QZ
      }) : void 0 !== QZ.cryoMade ? (0, vG.jsx)(OG, {
        def: QZ
      }) : void 0 !== QZ.powerMade ? (0, vG.jsx)(YG, {
        def: QZ,
        seconds: yZ
      }) : (0, vG.jsx)(RG, {
        kind: fZ,
        input: aZ,
        tier: sZ,
        seconds: yZ
      })
    }

    function RG(ZZ) {
      let {
        kind: fZ,
        input: QZ,
        tier: aZ,
        seconds: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), pZ = Ts(), yZ = EG(function(ZZ) {
        const fZ = new Map;
        for (const sZ of ZZ) {
          var QZ, aZ;
          const ZZ = [sZ.output, sZ.outputAmount, sZ.inputAmount, null === (QZ = sZ.bonus) || void 0 === QZ ? void 0 : QZ.item, null === (aZ = sZ.bonus) || void 0 === aZ ? void 0 : aZ.chance].join("|"),
            GZ = fZ.get(ZZ);
          GZ ? GZ.inputs.push(sZ.input) : fZ.set(ZZ, {
            inputs: [sZ.input],
            inputAmount: sZ.inputAmount,
            output: sZ.output,
            outputAmount: sZ.outputAmount,
            bonus: sZ.bonus
          })
        }
        return [...fZ.values()]
      }(XG(fZ, aZ).filter(QQ)), (ZZ => LG(ZZ.output))).filter((ZZ => dG(LG(ZZ.output), aZ, MG(ZZ.output))));
      return (0, vG.jsx)(cG, {
        title: GZ("buildAFactory2Game:recipesEach", {
          seconds: sZ
        }),
        count: yZ.length,
        children: yZ.map((ZZ => {
          const fZ = null !== QZ && ZZ.inputs.includes(QZ),
            sZ = ZZ.inputs.length > 3 ? [fZ ? QZ : ZZ.inputs[0]] : ZZ.inputs,
            yZ = LG(ZZ.output) > aZ ? LG(ZZ.output) : null,
            rZ = null === yZ && pZ.has(ZZ.output);
          return (0, vG.jsxs)("li", {
            className: Is()("Baf2Recipe", {
              InUse: fZ,
              Locked: null !== yZ,
              Far: uG(yZ, aZ)
            }),
            children: [rZ && (0, vG.jsx)(JG, {}), sZ.map(((fZ, QZ) => (0, vG.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [QZ > 0 && (0, vG.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, vG.jsx)(zG, {
                item: fZ,
                amount: ZZ.inputAmount
              })]
            }, fZ))), sZ.length < ZZ.inputs.length && (0, vG.jsx)(hG, {
              label: GZ("buildAFactory2Game:recipeMore", {
                count: String(ZZ.inputs.length - sZ.length)
              }),
              names: ZZ.inputs.filter((ZZ => !sZ.includes(ZZ))).map((ZZ => (0, Rs.g)(GZ, ZZ)))
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, vG.jsx)(zG, {
              item: ZZ.output,
              amount: ZZ.outputAmount
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(GZ, ZZ.output)
            }), ZZ.bonus && (0, vG.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [GZ("buildAFactory2Game:recipeBonus", {
                percent: qG(ZZ.bonus.chance)
              }), (0, vG.jsx)(zG, {
                item: ZZ.bonus.item,
                amount: 1
              })]
            }), null !== yZ && (0, vG.jsx)(oG, {
              tier: yZ
            })]
          }, `${ZZ.output}|${ZZ.inputs[0]}`)
        }))
      })
    }

    function mG(ZZ) {
      let {
        taught: fZ,
        tier: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = Ts(), GZ = EG(Object.values(Vf), (ZZ => ZZ.tier)).filter((ZZ => dG(ZZ.tier, QZ)));
      return (0, vG.jsx)(cG, {
        title: aZ("buildAFactory2Game:benchCanMake"),
        count: GZ.length,
        startOpen: !1,
        children: GZ.map((ZZ => {
          const GZ = ZZ.tier > QZ,
            pZ = !GZ && sZ.has(ZZ.output);
          return (0, vG.jsxs)("li", {
            className: Is()("Baf2Recipe", {
              InUse: ZZ.output === fZ,
              Locked: GZ,
              Far: uG(GZ ? ZZ.tier : null, QZ)
            }),
            children: [pZ && (0, vG.jsx)(JG, {}), (0, vG.jsx)(zG, {
              item: ZZ.output,
              amount: ZZ.outputAmount
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(aZ, ZZ.output)
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ZZ.inputs.map((ZZ => (0, vG.jsx)(zG, {
              item: ZZ.item,
              amount: ZZ.amount
            }, ZZ.item))), GZ && (0, vG.jsx)(oG, {
              tier: ZZ.tier
            })]
          }, ZZ.output)
        }))
      })
    }
    var lG, xG, wG, jG, BG;
    const Zp = Af.Generator,
      fp = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Qp = 1e3 * (null !== (lG = Zp.powerMade) && void 0 !== lG ? lG : 0) / Zp.opMs,
      ap = Math.min(...(null !== (xG = Zp.fuels) && void 0 !== xG ? xG : []).map((ZZ => wf[ZZ]))) / 1e3,
      sp = Af["Volt Engine"],
      Gp = 1e3 * (null !== (wG = sp.powerMade) && void 0 !== wG ? wG : 0) / sp.opMs,
      pp = wf[null !== (jG = null === (BG = sp.fuels) || void 0 === BG ? void 0 : BG[0]) && void 0 !== jG ? jG : ""] / 1e3;

    function yp(ZZ) {
      let {
        item: fZ,
        label: QZ,
        value: aZ,
        note: sZ,
        dim: GZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        className: Is()("Baf2PowerRow", {
          Dim: GZ
        }),
        children: [(0, vG.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vG.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, vG.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: QZ
          }), sZ && (0, vG.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: sZ
          })]
        }), (0, vG.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: aZ
        })]
      })
    }

    function rp(ZZ, fZ, QZ, aZ) {
      var sZ;
      const GZ = void 0 === aZ ? Af[ZZ] : function(ZZ, fZ) {
          if (null === fZ) return ZZ;
          let QZ = Zf.get(fZ);
          return QZ || (QZ = {
            ...ZZ,
            powerPerOp: BZ(ZZ, fZ),
            farmMob: fZ
          }, Zf.set(fZ, QZ)), QZ
        }(Af[ZZ], aZ),
        pZ = fZ && GZ.couplable ? Ef(GZ, QZ) : GZ;
      return 1e3 * (null !== (sZ = pZ.powerPerOp) && void 0 !== sZ ? sZ : 0) / pZ.opMs
    }

    function Np(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ;
      let {
        message: NZ
      } = ZZ;
      const {
        t: gZ
      } = (0, us.J)(), IZ = (ZZ, fZ) => gZ("buildAFactory2Game:powerPerSecond", {
        rate: NG(ZZ, fZ)
      }), [CZ, KZ] = NZ.baf2PowerGenerators, vZ = NZ.baf2PowerGeneratorFuel, uZ = NZ.baf2PowerSunPanels, qZ = null !== (fZ = NZ.baf2PowerSunShare) && void 0 !== fZ ? fZ : 1, zZ = NZ.baf2PowerVaults, hZ = NZ.baf2PowerUsers, [oZ, nZ] = null !== (QZ = NZ.baf2PowerEngines) && void 0 !== QZ ? QZ : [0, 0], JZ = null !== (aZ = NZ.baf2PowerEngineCells) && void 0 !== aZ ? aZ : 0, cZ = null !== (sZ = NZ.baf2PowerPads) && void 0 !== sZ ? sZ : 0, bZ = null !== (GZ = NZ.baf2PowerCharge) && void 0 !== GZ ? GZ : 0, [AZ, WZ] = null !== (pZ = NZ.baf2PowerReactors) && void 0 !== pZ ? pZ : [0, 0], [SZ, LZ] = null !== (yZ = NZ.baf2PowerBatteries) && void 0 !== yZ ? yZ : [0, 0];
      let eZ = gZ("buildAFactory2Game:powerEngineCells", {
        amount: String(JZ)
      });
      JZ > 0 && nZ > 0 && (eZ = gZ("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(JZ),
        time: CG(gZ, JZ * pp / nZ)
      }));
      let MZ = gZ("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(vZ)
      });
      vZ > 0 && KZ > 0 && (MZ = gZ("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(vZ),
        time: CG(gZ, vZ * ap / KZ)
      }));
      const XZ = CZ + oZ + uZ + AZ;
      return (0, vG.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, vG.jsxs)("section", {
          children: [(0, vG.jsxs)("h3", {
            children: [gZ("buildAFactory2Game:powerMaking"), (0, vG.jsx)("span", {
              children: IZ(NZ.baf2PowerMadePerS, "+")
            })]
          }), (0, vG.jsxs)("ul", {
            children: [0 === XZ && (0, vG.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: gZ("buildAFactory2Game:powerNoMakers")
            }), CZ > 0 && (0, vG.jsx)(yp, {
              item: "Generator",
              label: `${(0,Rs.g)(gZ,"Generator")} \xd7${CZ}`,
              note: `${gZ("buildAFactory2Game:powerRunning",{amount:String(KZ)})} \xb7 ${MZ}`,
              value: IZ(KZ * Qp, "+"),
              dim: 0 === KZ
            }), oZ > 0 && (0, vG.jsx)(yp, {
              item: "Volt Engine",
              label: `${(0,Rs.g)(gZ,"Volt Engine")} \xd7${oZ}`,
              note: `${gZ("buildAFactory2Game:powerRunning",{amount:String(nZ)})} \xb7 ${eZ}`,
              value: IZ(nZ * Gp, "+"),
              dim: 0 === nZ
            }), uZ > 0 && (0, vG.jsx)(yp, {
              item: "Solar Panel",
              label: `${(0,Rs.g)(gZ,"Solar Panel")} \xd7${uZ}`,
              note: gZ(qZ < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: IZ(4 * uZ * qZ, "+")
            }), AZ > 0 && (0, vG.jsx)(yp, {
              item: "Reactor Frame",
              label: `${gZ("buildAFactory2Game:powerReactors")} \xd7${AZ}`,
              note: gZ("buildAFactory2Game:powerRunning", {
                amount: String(WZ)
              }),
              value: IZ(null !== (rZ = NZ.baf2PowerReactorPerS) && void 0 !== rZ ? rZ : 0, "+"),
              dim: 0 === WZ
            })]
          })]
        }), (0, vG.jsxs)("section", {
          children: [(0, vG.jsxs)("h3", {
            children: [gZ("buildAFactory2Game:powerStorage"), (0, vG.jsx)("span", {
              children: sf(NZ.baf2PowerCap)
            })]
          }), (zZ > 0 || SZ > 0) && (0, vG.jsxs)("ul", {
            children: [zZ > 0 && (0, vG.jsx)(yp, {
              item: "Charge Vault",
              label: `${(0,Rs.g)(gZ,"Charge Vault")} \xd7${zZ}`,
              value: `+${sf(8e3*zZ)}`
            }), SZ > 0 && (0, vG.jsx)(yp, {
              item: "Battery Cell",
              label: `${gZ("buildAFactory2Game:powerBatteries")} \xd7${SZ}`,
              value: `+${sf(LZ)}`
            })]
          })]
        }), (0, vG.jsxs)("section", {
          children: [(0, vG.jsxs)("h3", {
            children: [gZ("buildAFactory2Game:powerUsing"), (0, vG.jsx)("span", {
              children: IZ(NZ.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, vG.jsxs)("ul", {
            children: [0 === hZ.length && 0 === cZ && 0 === bZ && (0, vG.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: gZ("buildAFactory2Game:powerNoUsers")
            }), hZ.map((ZZ => {
              let [fZ, QZ, aZ, sZ, GZ = 1, pZ] = ZZ, yZ = QZ ? gZ(fp[GZ - 1], {
                name: (0, Rs.g)(gZ, fZ)
              }) : (0, Rs.g)(gZ, fZ);
              return void 0 !== pZ && (yZ = gZ("buildAFactory2Game:powerFarmName", {
                name: yZ,
                mob: gZ(xZ(pZ))
              })), (0, vG.jsx)(yp, {
                item: fZ,
                label: `${yZ} \xd7${aZ}`,
                note: gZ("buildAFactory2Game:powerRunning", {
                  amount: String(sZ)
                }),
                value: sZ > 0 ? IZ(sZ * rp(fZ, QZ, GZ, pZ), "\u2212") : gZ("buildAFactory2Game:powerIdle"),
                dim: 0 === sZ
              }, `${fZ}|${QZ}|${GZ}|${pZ}`)
            })), cZ > 0 && (0, vG.jsx)(yp, {
              item: "Charging Pad",
              label: `${(0,Rs.g)(gZ,"Charging Pad")} \xd7${cZ}`,
              value: gZ("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), bZ > 0 && (0, vG.jsx)(yp, {
              item: "Homestead Core",
              label: gZ("buildAFactory2Game:powerCharge"),
              value: IZ(bZ, "\u2212")
            }), NZ.baf2PowerStarved > 0 && (0, vG.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, vG.jsx)(qs.d, {
                name: "triangle-exclamation"
              }), gZ("buildAFactory2Game:powerStarved", {
                amount: String(NZ.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var gp = QZ(7453),
      Ip = QZ(1909),
      Cp = QZ(7099);
    class Kp extends Cp.c {}

    function vp(ZZ, fZ) {
      const QZ = () => {
          const QZ = ZZ.get();
          if (!QZ || !fZ) return QZ;
          const [aZ, sZ, GZ] = QZ.baf2PowerAt;
          return aZ === fZ[0] && sZ === fZ[1] && GZ === fZ[2] ? QZ : null
        },
        [sZ, GZ] = (0, aZ.useState)(QZ);
      return (0, aZ.useEffect)((() => (GZ(QZ()), ZZ.subscribe((() => {
        GZ(QZ())
      })))), [ZZ, ...null !== fZ && void 0 !== fZ ? fZ : []]), sZ
    }

    function qp(ZZ) {
      return {
        stored: ZZ.baf2PowerStored,
        cap: ZZ.baf2PowerCap,
        madePerS: ZZ.baf2PowerMadePerS,
        usedPerS: ZZ.baf2PowerUsedPerS
      }
    }

    function zp(ZZ) {
      let {
        stored: fZ,
        cap: QZ
      } = ZZ;
      return (0, vG.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, vG.jsx)("div", {
          style: {
            width: `${Math.min(100,100*fZ/Math.max(1,QZ))}%`
          }
        })
      })
    }

    function hp(ZZ) {
      let {
        figures: fZ,
        labelled: QZ = !1
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = fZ.madePerS - fZ.usedPerS, {
        text: GZ,
        draining: pZ
      } = function(ZZ, fZ) {
        let {
          stored: QZ,
          cap: aZ,
          madePerS: sZ,
          usedPerS: GZ
        } = fZ;
        const pZ = sZ - GZ;
        return QZ >= aZ ? {
          text: ZZ("buildAFactory2Game:powerFull"),
          draining: !1
        } : pZ > .05 ? {
          text: ZZ("buildAFactory2Game:powerFullIn", {
            time: CG(ZZ, (aZ - QZ) / pZ)
          }),
          draining: !1
        } : pZ < -.05 ? {
          text: ZZ("buildAFactory2Game:powerEmptyIn", {
            time: CG(ZZ, QZ / -pZ)
          }),
          draining: !0
        } : {
          text: ZZ("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(aZ, fZ);
      return (0, vG.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, vG.jsx)(zp, {
          stored: fZ.stored,
          cap: fZ.cap
        }), (0, vG.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, vG.jsx)("span", {
            children: aZ(QZ ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: sf(fZ.stored),
              cap: sf(fZ.cap)
            })
          }), (0, vG.jsxs)("span", {
            className: Is()("Baf2PowerNet", {
              Draining: pZ
            }),
            children: [aZ("buildAFactory2Game:powerPerSecond", {
              rate: NG(Math.abs(sZ), sZ < 0 ? "\u2212" : "+")
            }), " \xb7 ", GZ]
          })]
        })]
      })
    }

    function op(ZZ) {
      let {
        stored: fZ,
        cap: QZ,
        rates: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)();
      return aZ ? (0, vG.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vG.jsx)(hp, {
          figures: {
            stored: fZ,
            cap: QZ,
            madePerS: aZ[0],
            usedPerS: aZ[1]
          },
          labelled: !0
        })
      }) : (0, vG.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, vG.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, vG.jsx)(zp, {
            stored: fZ,
            cap: QZ
          }), (0, vG.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, vG.jsx)("span", {
              children: sZ("buildAFactory2Game:powerStoredLabelled", {
                stored: sf(fZ),
                cap: sf(QZ)
              })
            })
          })]
        })
      })
    }

    function np(ZZ) {
      let {
        store: fZ,
        close: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = vp(fZ);
      return (0, vG.jsx)(gp.e, {
        close: QZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2PowerTitle",
                children: aZ("buildAFactory2Game:powerTitle")
              }), (0, vG.jsx)("p", {
                children: aZ("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, vG.jsx)(Ip.h, {
              onClick: QZ
            })]
          }), sZ && (0, vG.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, vG.jsx)(hp, {
              figures: qp(sZ)
            }), (0, vG.jsx)(Np, {
              message: sZ
            })]
          })]
        })
      })
    }

    function Jp(ZZ) {
      var fZ;
      let {
        kind: QZ,
        def: sZ,
        Ds: GZ,
        power: pZ,
        stored: yZ,
        cap: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, us.J)(), gZ = vp(pZ, GZ), [IZ, CZ] = (0, aZ.useState)(!1);
      return (0, vG.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, vG.jsx)(TG, {
          kind: QZ,
          def: sZ,
          input: null,
          tier: null !== (fZ = null === gZ || void 0 === gZ ? void 0 : gZ.baf2PowerTier) && void 0 !== fZ ? fZ : 1
        }), (0, vG.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: NZ("buildAFactory2Game:powerTitle")
        }), gZ && (0, vG.jsx)(hp, {
          figures: qp(gZ)
        }), !gZ && (0, vG.jsx)(op, {
          stored: yZ,
          cap: rZ,
          rates: null
        }), gZ && (0, vG.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            CZ(!IZ)
          },
          "aria-expanded": IZ,
          children: NZ(IZ ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), gZ && IZ && (0, vG.jsx)(Np, {
          message: gZ
        })]
      })
    }
    class cp {
      constructor(ZZ) {
        this.sendMessageToServer = ZZ, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ZZ, fZ) {
        this.sendMessageToServer(ZZ, fZ)
      }
      sendIslandEdit(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = QZ, this.send(ZZ, fZ), this.islandEdits.count
      }
      syncIslandEdits(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: QZ
        } = this, aZ = fZ - QZ.lastAtMs < As.d;
        QZ.count = aZ ? Math.max(QZ.count, ZZ) : ZZ
      }
    }
    const bp = (0, aZ.createContext)(null);

    function Ap() {
      const ZZ = (0, aZ.useContext)(bp);
      if (!ZZ) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ZZ
    }

    function Wp(ZZ, fZ) {
      return null !== fZ && void 0 !== fZ ? fZ : 1 === ZZ
    }

    function Sp(ZZ, fZ) {
      return ZZ.every((ZZ => {
        var QZ;
        let [aZ, , sZ] = ZZ;
        return !Wp(sZ, null === (QZ = fZ.get(aZ)) || void 0 === QZ ? void 0 : QZ.ZC)
      }))
    }

    function Lp(ZZ, fZ, QZ) {
      if (0 === ZZ.size) return ZZ;
      const aZ = new Map(ZZ);
      for (const [sZ, GZ] of ZZ) {
        const ZZ = fZ.find((ZZ => {
          let [fZ] = ZZ;
          return fZ === sZ
        }));
        (!ZZ || GZ.ZC === (1 === ZZ[2]) || GZ.atMs < QZ) && aZ.delete(sZ)
      }
      return aZ
    }

    function ep(ZZ) {
      var fZ;
      let {
        Ds: QZ,
        input: sZ,
        drops: GZ,
        seconds: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, us.J)(), rZ = Ap(), [NZ, gZ] = (0, aZ.useState)(new Map);
      (0, aZ.useEffect)((() => {
        GZ && gZ((ZZ => Lp(ZZ, GZ, Date.now() - As.d)))
      }), [GZ]), (0, aZ.useEffect)((() => {
        const ZZ = function(ZZ, fZ) {
          let QZ = null;
          for (const {
              atMs: aZ
            }
            of ZZ.values()) QZ = null === QZ ? aZ : Math.min(QZ, aZ);
          return null === QZ ? null : QZ + fZ
        }(NZ, As.d);
        if (null === ZZ || !GZ) return;
        const fZ = setTimeout((() => {
          gZ((ZZ => Lp(ZZ, GZ, Date.now() - As.d)))
        }), Math.max(0, ZZ - Date.now()) + 1);
        return () => {
          clearTimeout(fZ)
        }
      }), [NZ, GZ]);
      const IZ = wZ(sZ),
        CZ = null !== IZ && null !== GZ && Sp(GZ, NZ),
        KZ = function(ZZ, fZ, QZ) {
          return null === ZZ || null === fZ || Sp(fZ, QZ) ? 0 : RZ[FZ[ZZ]]
        }(IZ, GZ, NZ);
      return (0, vG.jsxs)(cG, {
        title: yZ("buildAFactory2Game:farmDropsTitle", {
          seconds: pZ
        }),
        count: null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.length) && void 0 !== fZ ? fZ : 0,
        children: [KZ > 0 && (0, vG.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: yZ("buildAFactory2Game:farmDropsPower", {
            power: String(KZ)
          })
        }), (null === IZ || !GZ) && (0, vG.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: yZ("buildAFactory2Game:farmDropsEmpty")
        }), CZ && (0, vG.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: yZ("buildAFactory2Game:farmDropsAllVoided")
        }), null !== IZ && (null === GZ || void 0 === GZ ? void 0 : GZ.map((ZZ => {
          var fZ;
          let [aZ, sZ, GZ] = ZZ;
          const pZ = sZ < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            IZ = Wp(GZ, null === (fZ = NZ.get(aZ)) || void 0 === fZ ? void 0 : fZ.ZC);
          return (0, vG.jsxs)("li", {
            className: Is()("Baf2Recipe Baf2FarmDrop", {
              Voided: !IZ
            }),
            children: [(0, vG.jsx)(zG, {
              item: aZ,
              amount: 1
            }), (0, vG.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Rs.g)(yZ, aZ)
            }), (0, vG.jsx)("span", {
              className: "Baf2FarmRate",
              children: yZ(pZ, {
                amount: String(sZ)
              })
            }), (0, vG.jsx)("button", {
              type: "button",
              className: Is()("Baf2FarmToggle SmallTextBold", {
                Kept: IZ
              }),
              "aria-pressed": IZ,
              onClick: () => {
                gZ(new Map(NZ).set(aZ, {
                  ZC: !IZ,
                  atMs: Date.now()
                })), rZ.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [QZ[0], QZ[1], QZ[2]],
                  baf2FarmVoidItem: aZ
                })
              },
              children: yZ(IZ ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, aZ)
        })))]
      })
    }
    var Mp;
    const Xp = String(null !== (Mp = Af.Synthesizer.waterPerOp) && void 0 !== Mp ? Mp : 0);

    function dp(ZZ) {
      let {
        Ds: fZ,
        taught: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), GZ = Ap(), [pZ, yZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        null !== pZ && QZ === pZ && yZ(null)
      }), [pZ, QZ]);
      const rZ = null !== pZ && void 0 !== pZ ? pZ : QZ;
      let NZ = sZ("buildAFactory2Game:synthPick");
      return null !== rZ && (NZ = sZ("buildAFactory2Game:synthGrows", {
        name: (0, Rs.g)(sZ, rZ),
        input: (0, Rs.g)(sZ, vf),
        water: Xp
      })), (0, vG.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, vG.jsx)("div", {
          className: Is()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === rZ
          }),
          children: NZ
        }), (0, vG.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: uf.map(((ZZ, QZ) => {
            const aZ = (0, Rs.g)(sZ, ZZ),
              pZ = ZZ === rZ;
            return (0, vG.jsx)("li", {
              children: (0, vG.jsx)("button", {
                type: "button",
                className: Is()("Baf2SynthTile", {
                  Selected: pZ
                }),
                title: aZ,
                "aria-label": aZ,
                "aria-pressed": pZ,
                onClick: () => {
                  pZ || (yZ(ZZ), GZ.send("baf2Synth", {
                    baf2SynthAt: [fZ[0], fZ[1], fZ[2]],
                    baf2SynthChoice: QZ
                  }))
                },
                children: (0, vG.jsx)(zs.d, {
                  itemName: ZZ,
                  amount: 0
                })
              })
            }, ZZ)
          }))
        })]
      })
    }
    const Ep = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function tp(ZZ) {
      let {
        kind: fZ,
        tier: QZ,
        coupled: aZ,
        level: sZ,
        slot: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), rZ = af(Sf);
      if (!aZ && null !== QZ && QZ < rZ) return (0, vG.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, vG.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, vG.jsx)(qs.d, {
            name: "lock"
          })
        }), (0, vG.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: pZ("buildAFactory2Game:upgradeLocked")
        }), (0, vG.jsx)("span", {
          className: "Baf2TierTag",
          children: pZ("buildAFactory2Game:tierTag", {
            tier: String(rZ)
          })
        })]
      });
      const NZ = function(ZZ, fZ) {
          if (yZ() && "Crusher" !== ZZ && null !== fZ) {
            if (ip(ef, fZ)) return {
              item: ef,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (ip(Lf, fZ)) return {
              item: Lf,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Sf,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(fZ, QZ),
        gZ = pZ(aZ ? Ep[sZ - 1] : NZ.emptyKey),
        IZ = null !== QZ ? function(ZZ, fZ, QZ, aZ) {
          if (!yZ() || !QZ || "Crusher" === ZZ || fZ < 10) return null;
          const sZ = af(ef);
          if (aZ < 3 && sZ > 1 && (2 === aZ || fZ >= sZ)) return {
            tier: sZ,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const GZ = af(Lf);
          if (1 === aZ && GZ > 1) return {
            tier: GZ,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(fZ, QZ, aZ, sZ) : null;
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2UpgradeSocket", {
          Fitted: aZ
        }),
        children: [(0, vG.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [aZ && GZ, !aZ && (0, vG.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, vG.jsx)(zs.d, {
              itemName: NZ.item,
              amount: 0
            })
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, vG.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: pZ("buildAFactory2Game:upgradeTitle")
          }), (0, vG.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: gZ
          }), aZ && sZ >= 2 && "Crusher" === fZ && (0, vG.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: pZ("buildAFactory2Game:couplerCrusherHint")
          }), IZ && null !== QZ && QZ < IZ.tier && (0, vG.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, vG.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, vG.jsx)(qs.d, {
                name: "lock"
              })
            }), pZ(IZ.lockedKey), (0, vG.jsx)("span", {
              className: "Baf2TierTag",
              children: pZ("buildAFactory2Game:tierTag", {
                tier: String(IZ.tier)
              })
            })]
          }), IZ && null !== QZ && QZ >= IZ.tier && (0, vG.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: pZ(IZ.nextKey)
          })]
        })]
      })
    }

    function ip(ZZ, fZ) {
      const QZ = af(ZZ);
      return QZ > 1 && fZ >= QZ
    }
    var Hp = QZ(10260);
    const Pp = (0, Gf.F)(Af.Condenser, Af.Condenser.fluidMade),
      Up = .05;
    class kp extends Cp.c {}

    function Vp(ZZ) {
      return NG(ZZ, "")
    }

    function Dp(ZZ, fZ, QZ) {
      return ZZ(fZ ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: QZ
      })
    }

    function Yp(ZZ, fZ, QZ, aZ) {
      return QZ <= Up && aZ <= Up ? null : aZ <= Up || QZ <= Up ? Dp(ZZ, fZ, aZ <= Up ? NG(QZ, "+") : NG(aZ, "\u2212")) : ZZ(fZ ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Vp(QZ),
        used: Vp(aZ)
      })
    }

    function Op(ZZ, fZ) {
      return Math.min(100, 100 * ZZ / Math.max(1, fZ))
    }

    function Fp(ZZ) {
      let {
        stored: fZ,
        cap: QZ,
        netPerS: aZ,
        rates: sZ,
        cryo: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), yZ = function(ZZ, fZ, QZ, aZ) {
        return QZ <= 0 ? ZZ("buildAFactory2Game:waterNoStorage") : fZ >= QZ ? ZZ("buildAFactory2Game:powerFull") : aZ > Up ? ZZ("buildAFactory2Game:powerFullIn", {
          time: CG(ZZ, (QZ - fZ) / aZ)
        }) : aZ < -.05 ? fZ <= 0 ? ZZ("buildAFactory2Game:waterEmpty") : ZZ("buildAFactory2Game:powerEmptyIn", {
          time: CG(ZZ, fZ / -aZ)
        }) : ZZ("buildAFactory2Game:powerSteady")
      }(pZ, fZ, QZ, aZ), rZ = QZ > 0 && fZ < QZ && Math.abs(aZ) <= Up, NZ = pZ(GZ ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), gZ = null !== sZ ? `${sZ} \xb7 ${yZ}` : rZ ? NZ : `${NZ} \xb7 ${yZ}`;
      return (0, vG.jsxs)(vG.Fragment, {
        children: [(0, vG.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, vG.jsx)("div", {
            style: {
              width: `${Op(fZ,QZ)}%`
            }
          })
        }), (0, vG.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, vG.jsx)("span", {
            children: QZ > 0 && pZ("buildAFactory2Game:powerStored", {
              stored: (0, Gf.M)(fZ),
              cap: (0, Gf.M)(QZ)
            })
          }), (0, vG.jsx)("span", {
            className: Is()("Baf2WaterNet", {
              Draining: aZ < -.05
            }),
            children: gZ
          })]
        })]
      })
    }

    function Tp(ZZ) {
      let {
        water: fZ,
        at: QZ,
        side: aZ = null
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), GZ = Ap(), [pZ, yZ, rZ] = fZ;
      return (0, vG.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, vG.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: sZ(null === aZ ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${aZ}`)
          }), (0, vG.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              GZ.send(Gf.C, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [QZ[0], QZ[1], QZ[2]],
                baf2WaterOpenCryo: "cryoOut" === aZ
              })
            },
            children: sZ("buildAFactory2Game:waterDetails")
          })]
        }), (0, vG.jsx)(Fp, {
          stored: pZ,
          cap: yZ,
          netPerS: rZ,
          rates: Dp(sZ, "cryoOut" === aZ, NG(Math.abs(rZ), rZ < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === aZ
        })]
      })
    }

    function Rp(ZZ, fZ) {
      var QZ, aZ, sZ;
      const GZ = !0 === fZ.baf2WaterCryo,
        pZ = null !== (QZ = null === (aZ = fZ.baf2WaterMakers.find((ZZ => ZZ[0] === (GZ ? Gf.b : "Condenser")))) || void 0 === aZ ? void 0 : aZ[1]) && void 0 !== QZ ? QZ : 0,
        yZ = [],
        rZ = (fZ, QZ, aZ) => {
          fZ > 0 && yZ.push(ZZ(1 === fZ ? QZ : aZ, {
            count: String(fZ)
          }))
        };
      return GZ ? rZ(pZ, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : rZ(pZ, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), rZ(null !== (sZ = fZ.baf2WaterPipes) && void 0 !== sZ ? sZ : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), rZ(fZ.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), yZ.join(" \xb7 ")
    }

    function mp(ZZ, fZ) {
      if (!0 === fZ.baf2WaterCryo) return function(ZZ, fZ) {
        const QZ = Af[Gf.b];
        switch (fZ.baf2WaterThis) {
          case "pipe":
            return {
              text: ZZ("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ZZ("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var aZ;
            const [sZ, GZ] = null !== (aZ = fZ.baf2WaterThisRates) && void 0 !== aZ ? aZ : [(0, Gf.F)(QZ, QZ.cryoMade), (0, Gf.F)(QZ, QZ.powerPerOp)];
            return !0 === fZ.baf2WaterDriven ? {
              text: ZZ("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Vp(sZ)
              }),
              bad: !1
            } : {
              text: ZZ("buildAFactory2Game:cryoThisMixer", {
                rate: Vp(sZ),
                power: Vp(GZ)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ZZ("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ZZ, fZ);
      const QZ = !0 === fZ.baf2WaterDriven,
        aZ = Af.Condenser;
      switch (fZ.baf2WaterThis) {
        case "pipe":
          return {
            text: ZZ("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ZZ("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ZZ("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ZZ("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ZZ("buildAFactory2Game:waterThisTank", {
              tank: (0, Gf.M)(Gf.t),
              cap: (0, Gf.M)(fZ.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var sZ;
          const [GZ, pZ] = null !== (sZ = fZ.baf2WaterThisRates) && void 0 !== sZ ? sZ : [Pp, (0, Gf.F)(aZ, aZ.powerPerOp)];
          return QZ ? {
            text: ZZ("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Vp(GZ)
            }),
            bad: !1
          } : {
            text: ZZ("buildAFactory2Game:waterThisCondenser", {
              rate: Vp(GZ),
              power: Vp(pZ)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ZZ("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function lp(ZZ, fZ) {
      const QZ = fZ.baf2WaterMakers.some((ZZ => !0 === ZZ[5]));
      if (!0 === fZ.baf2WaterCryo) {
        const aZ = fZ.baf2WaterUsedPerS - fZ.baf2WaterMadePerS,
          sZ = QZ || aZ <= Up ? 0 : (0, Gf.E)(aZ);
        return 0 === sZ ? null : sZ > 1 ? ZZ("buildAFactory2Game:cryoNextMixers", {
          mixers: String(sZ)
        }) : ZZ("buildAFactory2Game:cryoNextOne")
      }
      const aZ = QZ ? null : function(ZZ, fZ) {
        const QZ = fZ - ZZ;
        return QZ <= Up ? null : Math.ceil(QZ / Pp)
      }(fZ.baf2WaterMadePerS, fZ.baf2WaterUsedPerS);
      return null === aZ ? null : aZ > 1 ? ZZ("buildAFactory2Game:waterNextCondensers", {
        condensers: String(aZ)
      }) : ZZ("buildAFactory2Game:waterNextOne")
    }

    function xp(ZZ) {
      let {
        item: fZ,
        label: QZ,
        note: aZ,
        value: sZ,
        dim: GZ,
        bad: pZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        className: Is()("Baf2WaterRow", {
          Dim: GZ,
          Bad: pZ
        }),
        children: [(0, vG.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vG.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, vG.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: QZ
          }), aZ && (0, vG.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: aZ
          })]
        }), (0, vG.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: sZ
        })]
      })
    }

    function wp(ZZ) {
      return Hp.e[ZZ] ? ZZ : "Reactor Port"
    }

    function jp(ZZ) {
      let {
        message: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), aZ = !0 === fZ.baf2WaterCryo, sZ = (ZZ, fZ) => Dp(QZ, aZ, NG(ZZ, fZ));
      return (0, vG.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, vG.jsxs)("section", {
          children: [(0, vG.jsxs)("h3", {
            children: [QZ("buildAFactory2Game:waterMakes"), (0, vG.jsx)("span", {
              children: sZ(fZ.baf2WaterMadePerS, "+")
            })]
          }), (0, vG.jsxs)("ul", {
            children: [0 === fZ.baf2WaterMakers.length && (0, vG.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: QZ(aZ ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), fZ.baf2WaterMakers.map((ZZ => {
              let [fZ, aZ, GZ, pZ, yZ, rZ] = ZZ;
              const NZ = QZ("buildAFactory2Game:powerRunning", {
                amount: String(GZ)
              });
              let gZ = yZ > 0 ? QZ("buildAFactory2Game:waterMakerPower", {
                running: NZ,
                power: Vp(yZ)
              }) : NZ;
              return rZ && (gZ = QZ(0 === GZ && pZ <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, vG.jsx)(xp, {
                item: fZ,
                label: `${(0,Rs.g)(QZ,fZ)} \xd7${aZ}`,
                note: gZ,
                value: GZ > 0 || rZ && pZ > 0 ? sZ(pZ, "+") : QZ("buildAFactory2Game:powerIdle"),
                dim: 0 === GZ && !rZ,
                bad: rZ
              }, fZ)
            }))]
          })]
        }), (0, vG.jsxs)("section", {
          children: [(0, vG.jsxs)("h3", {
            children: [QZ("buildAFactory2Game:waterUses"), (0, vG.jsx)("span", {
              children: sZ(fZ.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, vG.jsxs)("ul", {
            children: [0 === fZ.baf2WaterUsers.length && (0, vG.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: QZ(aZ ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), fZ.baf2WaterUsers.map((ZZ => {
              let [fZ, aZ, GZ, pZ] = ZZ;
              const yZ = Hp.e[fZ] ? (0, Rs.g)(QZ, fZ) : fZ;
              return (0, vG.jsx)(xp, {
                item: wp(fZ),
                label: aZ > 1 ? `${yZ} \xd7${aZ}` : yZ,
                note: pZ ? QZ("buildAFactory2Game:waterPortFirst") : void 0,
                value: GZ > 0 ? sZ(GZ, "\u2212") : QZ("buildAFactory2Game:powerIdle"),
                dim: 0 === GZ
              }, fZ)
            }))]
          })]
        })]
      })
    }

    function Bp(ZZ) {
      var fZ, QZ, aZ, sZ, GZ;
      let {
        store: pZ,
        close: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, us.J)(), NZ = (0, Cp.d)(pZ), gZ = null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterStored) && void 0 !== fZ ? fZ : 0, IZ = null !== (QZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterCap) && void 0 !== QZ ? QZ : 0, CZ = null !== (aZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterMadePerS) && void 0 !== aZ ? aZ : 0, KZ = null !== (sZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterUsedPerS) && void 0 !== sZ ? sZ : 0, vZ = null !== (GZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterNetPerS) && void 0 !== GZ ? GZ : CZ - KZ, uZ = NZ && mp(rZ, NZ), qZ = NZ && lp(rZ, NZ), zZ = !0 === (null === NZ || void 0 === NZ ? void 0 : NZ.baf2WaterCryo);
      return (0, vG.jsx)(gp.e, {
        close: yZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== NZ && IZ <= 0 ? (0, vG.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, vG.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, vG.jsx)(zs.d, {
                  itemName: zZ ? pQ.f : Gf.n,
                  amount: 0
                })
              }), (0, vG.jsxs)("div", {
                children: [(0, vG.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: rZ(zZ ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), NZ && (0, vG.jsx)("p", {
                  children: Rp(rZ, NZ)
                })]
              })]
            }), (0, vG.jsx)(Ip.h, {
              onClick: yZ
            })]
          }), NZ && uZ && (0, vG.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, vG.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, vG.jsx)(Fp, {
                stored: gZ,
                cap: IZ,
                netPerS: vZ,
                cryo: zZ,
                rates: Yp(rZ, zZ, CZ, KZ)
              })
            }), (0, vG.jsx)("div", {
              className: Is()("Baf2WaterThis", {
                Bad: uZ.bad
              }),
              children: uZ.text
            }), NZ.baf2WaterDriven && (0, vG.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, vG.jsx)(qs.d, {
                name: "bolt"
              }), rZ(zZ ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), qZ && (0, vG.jsx)("p", {
              className: "Baf2WaterNext",
              children: qZ
            }), (0, vG.jsx)(jp, {
              message: NZ
            })]
          })]
        })
      })
    }

    function Zy(ZZ) {
      let {
        requests: fZ,
        children: QZ
      } = ZZ;
      return (0, vG.jsx)(bp.Provider, {
        value: fZ,
        children: (0, vG.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ZZ => {
            ZZ.repeat && "Enter" === ZZ.key && (ZZ.preventDefault(), ZZ.stopPropagation())
          },
          children: QZ
        })
      })
    }
    class fy {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ZZ, fZ) {
        const QZ = this.get(ZZ);
        QZ && null === fZ.opLeftMs && null === fZ.fuelLeftMs && fZ.status === QZ.status ? fZ = {
          ...fZ,
          opLeftMs: QZ.opLeftMs,
          fuelLeftMs: QZ.fuelLeftMs,
          burning: QZ.burning
        } : this.updates++, this.pos = ZZ, this.view = fZ;
        for (const aZ of this.listeners) aZ()
      }
      get(ZZ) {
        return null !== this.pos && this.pos[0] === ZZ[0] && this.pos[1] === ZZ[1] && this.pos[2] === ZZ[2] ? this.view : null
      }
      forget(ZZ) {
        null !== this.get(ZZ) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
    }

    function Qy(ZZ, fZ, QZ, aZ) {
      return "noFuel" === fZ && aZ && !xf(Af[ZZ]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === fZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === fZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === fZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === fZ && !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : ay(fZ, QZ) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ZZ, fZ) {
        const QZ = Af[ZZ];
        if ("noFuel" === fZ && void 0 !== QZ.fuels) return xf(QZ) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (QZ.mobFarm && ("noInput" === fZ || "badInput" === fZ)) return `buildAFactory2Game:machineStatus_${fZ}MobFarm`;
        if ("outputFull" === fZ && (void 0 !== QZ.table || QZ.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === fZ && Uf(QZ)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== QZ.cryoMade && ("noInput" === fZ || "noOutlet" === fZ || "fluidFull" === fZ)) return `buildAFactory2Game:machineStatus_${fZ}Mixer`;
        return `buildAFactory2Game:machineStatus_${fZ}`
      }(ZZ, fZ)
    }

    function ay(ZZ, fZ) {
      return "noInput" === ZZ && null !== fZ && void 0 !== fZ && fZ.input && fZ.inputShort ? {
        input: fZ.input,
        short: fZ.inputShort
      } : null
    }

    function sy(ZZ) {
      return Cs(ZZ) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ZZ.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Gy(ZZ) {
      const fZ = (0, YZ.td)(ZZ);
      return `Baf2Pane Baf2Pane${fZ.charAt(0).toUpperCase()}${fZ.slice(1)}`
    }

    function py(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)((() => ZZ.get(fZ)));
      return (0, aZ.useEffect)((() => {
        sZ(ZZ.get(fZ));
        const QZ = ZZ.subscribe((() => {
          sZ(ZZ.get(fZ))
        }));
        return () => {
          QZ(), ZZ.forget(fZ)
        }
      }), [ZZ, ...fZ]), QZ
    }

    function yy(ZZ, fZ, QZ, aZ) {
      const sZ = Af[ZZ],
        GZ = fZ && sZ.couplable ? Ef(sZ, QZ) : sZ,
        pZ = null !== aZ && Rf(GZ) ? function(ZZ, fZ) {
          var QZ;
          return null !== (QZ = null !== fZ && Rf(ZZ) ? Bf[fZ] : void 0) && void 0 !== QZ ? QZ : ZZ.opMs
        }(GZ, ZQ(aZ)) : GZ.opMs;
      return pZ === GZ.opMs ? GZ : {
        ...GZ,
        opMs: pZ
      }
    }

    function ry(ZZ) {
      let {
        running: fZ,
        opMs: QZ,
        opLeftMs: aZ,
        updateCount: sZ
      } = ZZ;
      return (0, vG.jsx)("div", {
        className: Is()("Baf2MachineProgress", {
          Running: fZ
        }),
        children: (0, vG.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: QZ / 1e3 + "s",
            animationDelay: null === aZ ? void 0 : (aZ - QZ) / 1e3 + "s"
          }
        }, sZ)
      })
    }

    function Ny(ZZ) {
      let {
        running: fZ,
        leftMs: QZ,
        periodMs: aZ,
        updateCount: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), pZ = Math.min(Math.max(null !== QZ && void 0 !== QZ ? QZ : 0, 0), aZ), yZ = fZ && pZ > 0, rZ = GZ("buildAFactory2Game:machineBarFuel");
      return (0, vG.jsx)("div", {
        className: Is()("Baf2FuelBurn", {
          Draining: yZ
        }),
        role: "img",
        title: rZ,
        "aria-label": rZ,
        children: (0, vG.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: yZ ? {
            animationDuration: aZ / 1e3 + "s",
            animationDelay: (pZ - aZ) / 1e3 + "s"
          } : {
            transform: `scaleY(${pZ/aZ})`
          }
        }, sZ)
      })
    }

    function gy(ZZ, fZ, QZ) {
      let [aZ, sZ] = QZ;
      const GZ = 1 !== aZ ? vs(fZ) : null;
      return {
        amount: aZ,
        have: sZ,
        item: ZZ(GZ || (0, Rs.e)(fZ))
      }
    }

    function Iy(ZZ) {
      return Rf(ZZ) ? "buildAFactory2Game:machineBarMining" : mf(ZZ) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ZZ.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Cy(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ;
      let {
        kind: nZ,
        Ds: JZ,
        store: cZ,
        power: bZ,
        renderSlot: AZ
      } = ZZ;
      const {
        t: WZ
      } = (0, us.J)(), SZ = py(cZ, JZ), LZ = Af[nZ], eZ = null !== (fZ = null === SZ || void 0 === SZ ? void 0 : SZ.coupled) && void 0 !== fZ && fZ, MZ = null !== (QZ = null === SZ || void 0 === SZ ? void 0 : SZ.couplerLevel) && void 0 !== QZ ? QZ : 1, XZ = yy(nZ, eZ, MZ, null !== (aZ = null === SZ || void 0 === SZ || null === (sZ = SZ.dug) || void 0 === sZ ? void 0 : sZ.item) && void 0 !== aZ ? aZ : null), dZ = null !== (GZ = null === SZ || void 0 === SZ ? void 0 : SZ.status) && void 0 !== GZ ? GZ : null, EZ = null !== (pZ = null === SZ || void 0 === SZ ? void 0 : SZ.power) && void 0 !== pZ ? pZ : null, tZ = null !== (yZ = null === SZ || void 0 === SZ ? void 0 : SZ.opLeftMs) && void 0 !== yZ ? yZ : null, iZ = null !== (rZ = null === SZ || void 0 === SZ ? void 0 : SZ.dug) && void 0 !== rZ ? rZ : null, HZ = null !== iZ && Rf(LZ) ? Bf[null !== (NZ = ZQ(iZ.item)) && void 0 !== NZ ? NZ : ""] : void 0, PZ = void 0 === HZ ? null : 6e4 / HZ, UZ = null !== (gZ = null === SZ || void 0 === SZ ? void 0 : SZ.powerCap) && void 0 !== gZ ? gZ : 4e3, kZ = null !== (IZ = null === SZ || void 0 === SZ ? void 0 : SZ.tier) && void 0 !== IZ ? IZ : null, VZ = void 0 !== XZ.powerMade, DZ = null !== LZ.fuelSlot ? AZ(LZ.fuelSlot) : null, YZ = df(LZ), OZ = !eZ && !0 === (null === SZ || void 0 === SZ ? void 0 : SZ.fuelFed), FZ = !eZ && !0 === (null === SZ || void 0 === SZ ? void 0 : SZ.fuelFeeds), TZ = null !== LZ.fuelSlot && !eZ, RZ = null !== (CZ = null === SZ || void 0 === SZ ? void 0 : SZ.fuelLeftMs) && void 0 !== CZ ? CZ : null, mZ = function(ZZ, fZ, QZ) {
        var aZ;
        const sZ = null === fZ ? void 0 : wf[fZ];
        return Math.max(null !== (aZ = null !== sZ && void 0 !== sZ ? sZ : QZ) && void 0 !== aZ ? aZ : 0, ZZ.opMs)
      }(XZ, null !== (KZ = null === SZ || void 0 === SZ ? void 0 : SZ.burning) && void 0 !== KZ ? KZ : null, RZ), lZ = null !== (vZ = null === SZ || void 0 === SZ ? void 0 : SZ.fuelKeep) && void 0 !== vZ ? vZ : null, xZ = null === dZ ? null : Qy(nZ, dZ, SZ, OZ), wZ = null === dZ ? null : ay(dZ, SZ);
      return (0, vG.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vG.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: WZ((0, Rs.e)(nZ))
          }), iZ && (0, vG.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [WZ("Tree Cutter" === nZ ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, vG.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vG.jsx)(zs.d, {
                itemName: iZ.item,
                amount: 0
              })
            }), (0, vG.jsx)(hs.c, {
              text: iZ.name
            })]
          }), null !== PZ && (0, vG.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: WZ("buildAFactory2Game:machineDigsFixed", {
              perMin: String(PZ)
            })
          }), (null === SZ || void 0 === SZ ? void 0 : SZ.field) && (0, vG.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, vG.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, vG.jsx)(zs.d, {
                itemName: "Wheat",
                amount: 0
              })
            }), WZ("buildAFactory2Game:machineField", {
              planted: String(SZ.field[0]),
              ripe: String(SZ.field[1])
            })]
          }), (0, vG.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vG.jsxs)("div", {
              className: Is()("Baf2MachineColumn", {
                Baf2Burns: TZ
              }),
              children: [null !== XZ.inputSlot && (0, vG.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, vG.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: WZ(sy(XZ))
                }), AZ(XZ.inputSlot)]
              }), null !== LZ.fuelSlot && !eZ && (0, vG.jsxs)("div", {
                className: Is()("Baf2MachineSlot", {
                  Baf2FuelFed: OZ
                }),
                children: [(0, vG.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [OZ && (0, vG.jsx)(qs.d, {
                    name: "fire"
                  }), WZ("buildAFactory2Game:machineFuel")]
                }), (0, vG.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, vG.jsx)(Ny, {
                    running: "running" === dZ,
                    leftMs: RZ,
                    periodMs: mZ,
                    updateCount: cZ.updateCount
                  }), DZ]
                })]
              }), null !== LZ.fuelSlot && eZ && (0, vG.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, vG.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: WZ("buildAFactory2Game:machineFuel")
                }), (0, vG.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: WZ("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": WZ("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, vG.jsx)(qs.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, vG.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, vG.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: WZ(Iy(XZ))
              }), (0, vG.jsx)(ry, {
                running: "running" === dZ,
                opMs: XZ.opMs,
                opLeftMs: tZ,
                updateCount: cZ.updateCount
              })]
            }), XZ.outputSlots.length > 0 && (0, vG.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vG.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: WZ("buildAFactory2Game:machineOutput")
              }), (0, vG.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: XZ.outputSlots.map((ZZ => (0, vG.jsx)("div", {
                  children: AZ(ZZ)
                }, ZZ)))
              })]
            }), null !== EZ && VZ && (0, vG.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, vG.jsx)("div", {
                style: {
                  height: 100 * EZ / UZ + "%"
                }
              })
            })]
          }), TZ && null !== lZ && (0, vG.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vG.jsx)(qs.d, {
              name: "arrows-rotate"
            }), WZ(mf(XZ) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(lZ)
            })]
          }), (OZ || FZ) && (0, vG.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, vG.jsx)(qs.d, {
              name: "fire"
            }), WZ(OZ ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), LZ.couplable && (0, vG.jsx)(tp, {
            kind: nZ,
            tier: kZ,
            coupled: eZ,
            level: MZ,
            slot: YZ === LZ.fuelSlot ? DZ : null !== YZ ? AZ(YZ) : null
          }), null !== EZ && !VZ && !0 === (null === SZ || void 0 === SZ ? void 0 : SZ.reactorPowered) && (0, vG.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: WZ("buildAFactory2Game:machineReactorPowered")
          }), null !== EZ && !VZ && !0 !== (null === SZ || void 0 === SZ ? void 0 : SZ.reactorPowered) && (0, vG.jsx)(op, {
            stored: EZ,
            cap: UZ,
            rates: null !== (uZ = null === SZ || void 0 === SZ ? void 0 : SZ.powerRates) && void 0 !== uZ ? uZ : null
          }), (null === SZ || void 0 === SZ ? void 0 : SZ.water) && (0, vG.jsx)(Tp, {
            water: SZ.water,
            at: JZ,
            side: SZ.cryo ? "waterIn" : null
          }), (null === SZ || void 0 === SZ ? void 0 : SZ.cryo) && (0, vG.jsx)(Tp, {
            water: SZ.cryo,
            at: JZ,
            side: "cryoOut"
          }), null !== SZ && void 0 !== SZ && SZ.inertCoupler ? (0, vG.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: WZ("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Rs.g)(WZ, SZ.inertCoupler)
            })
          }) : null !== xZ && (0, vG.jsx)("div", {
            className: Is()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== dZ
            }),
            children: WZ(xZ, wZ ? gy(WZ, wZ.input, wZ.short) : void 0)
          })]
        }), (0, vG.jsxs)("div", {
          className: Is()("Baf2MachineSide", {
            Baf2SynthSide: Uf(LZ)
          }),
          children: [Uf(LZ) && (0, vG.jsx)(dp, {
            Ds: JZ,
            taught: null !== (qZ = null === SZ || void 0 === SZ ? void 0 : SZ.taught) && void 0 !== qZ ? qZ : null
          }, JZ.join(",")), VZ && (0, vG.jsx)(Jp, {
            kind: nZ,
            def: XZ,
            Ds: JZ,
            power: bZ,
            stored: null !== EZ && void 0 !== EZ ? EZ : 0,
            cap: UZ
          }), jZ(LZ) && (0, vG.jsx)(ep, {
            Ds: JZ,
            input: null !== (zZ = null === SZ || void 0 === SZ ? void 0 : SZ.input) && void 0 !== zZ ? zZ : null,
            drops: null !== (hZ = null === SZ || void 0 === SZ ? void 0 : SZ.farm) && void 0 !== hZ ? hZ : null,
            seconds: String(XZ.opMs / 1e3)
          }), !VZ && !jZ(LZ) && !Uf(LZ) && (0, vG.jsx)(TG, {
            kind: nZ,
            def: XZ,
            input: null !== (oZ = null === SZ || void 0 === SZ ? void 0 : SZ.input) && void 0 !== oZ ? oZ : null,
            tier: null !== kZ && void 0 !== kZ ? kZ : 1,
            noSeeds: !0 === (null === SZ || void 0 === SZ ? void 0 : SZ.noSeeds),
            doubleRelay: !0 === (null === SZ || void 0 === SZ ? void 0 : SZ.doubleRelay)
          })]
        })]
      })
    }

    function Ky(ZZ, fZ, QZ, aZ) {
      var sZ;
      const GZ = Af[ZZ],
        pZ = [GZ.inputSlot, GZ.fuelSlot, ...null !== (sZ = GZ.inputSlots) && void 0 !== sZ ? sZ : []].filter((ZZ => null !== ZZ));
      return {
        render: sZ => {
          let {
            Ds: GZ,
            renderSlot: pZ
          } = sZ;
          return (0, vG.jsx)(Zy, {
            requests: aZ,
            children: (0, vG.jsx)(Cy, {
              kind: ZZ,
              Ds: GZ,
              store: fZ,
              power: QZ,
              renderSlot: pZ
            })
          })
        },
        quickMoveRange: pZ.length > 0 ? [Math.min(...pZ), Math.max(...pZ) + 1] : [0, 0],
        className: Gy(ZZ)
      }
    }
    const vy = "Assembler";

    function uy(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
      let {
        Ds: gZ,
        store: IZ,
        renderSlot: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, us.J)(), vZ = py(IZ, gZ), uZ = null !== (fZ = null === vZ || void 0 === vZ ? void 0 : vZ.tier) && void 0 !== fZ ? fZ : 1, qZ = null !== (QZ = null === vZ || void 0 === vZ ? void 0 : vZ.taught) && void 0 !== QZ ? QZ : null, zZ = Yf(vy, {
        coupled: !1,
        taught: qZ
      }), hZ = null !== (aZ = zZ.bench) && void 0 !== aZ ? aZ : null, oZ = null !== (sZ = null === vZ || void 0 === vZ ? void 0 : vZ.status) && void 0 !== sZ ? sZ : null, nZ = null !== (GZ = null === vZ || void 0 === vZ ? void 0 : vZ.power) && void 0 !== GZ ? GZ : null, JZ = null !== (pZ = null === vZ || void 0 === vZ ? void 0 : vZ.powerCap) && void 0 !== pZ ? pZ : 4e3;
      return (0, vG.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, vG.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: KZ((0, Rs.e)(vy))
          }), hZ && (0, vG.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [KZ("buildAFactory2Game:benchMakes"), (0, vG.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, vG.jsx)(zs.d, {
                itemName: hZ.output,
                amount: 0
              })
            }), (null === vZ || void 0 === vZ ? void 0 : vZ.taughtName) && (0, vG.jsx)(hs.c, {
              text: vZ.taughtName
            }), hZ.outputAmount > 1 && (0, vG.jsxs)("span", {
              children: ["\xd7", hZ.outputAmount]
            })]
          }), !hZ && (0, vG.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: KZ("buildAFactory2Game:benchTeachHint")
          }), (0, vG.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, vG.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (yZ = zZ.inputSlots) && void 0 !== yZ ? yZ : []).map(((ZZ, fZ) => {
                const QZ = null === hZ || void 0 === hZ ? void 0 : hZ.inputs[fZ];
                return (0, vG.jsxs)("div", {
                  className: Is()("Baf2BenchInput", {
                    Spare: !QZ
                  }),
                  children: [(0, vG.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [CZ(ZZ), QZ && (0, vG.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, vG.jsx)(zs.d, {
                        itemName: QZ.item,
                        amount: 0
                      })
                    })]
                  }), (0, vG.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: QZ ? `\xd7${QZ.amount}` : "\xa0"
                  })]
                }, ZZ)
              }))
            }), (0, vG.jsx)(ry, {
              running: "running" === oZ,
              opMs: zZ.opMs,
              opLeftMs: null !== (rZ = null === vZ || void 0 === vZ ? void 0 : vZ.opLeftMs) && void 0 !== rZ ? rZ : null,
              updateCount: IZ.updateCount
            }), (0, vG.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, vG.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: KZ("buildAFactory2Game:machineOutput")
              }), (0, vG.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: zZ.outputSlots.map((ZZ => (0, vG.jsx)("div", {
                  children: CZ(ZZ)
                }, ZZ)))
              })]
            })]
          }), null !== nZ && (0, vG.jsx)(op, {
            stored: nZ,
            cap: JZ,
            rates: null !== (NZ = null === vZ || void 0 === vZ ? void 0 : vZ.powerRates) && void 0 !== NZ ? NZ : null
          }), null !== oZ && (0, vG.jsx)("div", {
            className: Is()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== oZ
            }),
            children: KZ(Qy(vy, oZ, vZ, !1))
          }), hZ && hZ.inputs.length > 1 && (0, vG.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: KZ("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, vG.jsx)(mG, {
            taught: qZ,
            tier: uZ
          }), hZ && (0, vG.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: KZ("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function qy(ZZ) {
      var fZ;
      const QZ = null !== (fZ = Af[vy].inputSlots) && void 0 !== fZ ? fZ : [];
      return {
        render: fZ => {
          let {
            Ds: QZ,
            renderSlot: aZ
          } = fZ;
          return (0, vG.jsx)(uy, {
            Ds: QZ,
            store: ZZ,
            renderSlot: aZ
          })
        },
        quickMoveRange: [Math.min(...QZ), Math.max(...QZ) + 1],
        className: Gy(vy)
      }
    }
    var zy = QZ(116),
      hy = QZ(1422),
      oy = QZ(3988);
    const ny = 600,
      Jy = .5,
      cy = 4,
      by = 1200,
      Ay = 140,
      Wy = 100,
      Sy = 32,
      Ly = 16,
      ey = 100.5,
      My = 90,
      Xy = 1.5,
      dy = 50;

    function Ey(ZZ) {
      switch (cQ(ZZ)) {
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
    const ty = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function iy(ZZ) {
      const fZ = Math.ceil(60 * ZZ / Wy);
      return {
        fuel: Math.max(Sy, fZ),
        waste: Math.max(Ly, fZ)
      }
    }

    function Hy(ZZ, fZ, QZ) {
      const [aZ, sZ, GZ] = [ZZ - 2, fZ - 2, QZ - 2];
      return 2 * (aZ * sZ + sZ * GZ + GZ * aZ) * Ay
    }

    function Py(ZZ, fZ, QZ) {
      return Math.max(0, ZZ - 2) * Math.max(0, fZ - 2) * Math.max(0, QZ - 2)
    }

    function Uy(ZZ, fZ) {
      const [QZ, aZ, sZ] = ZZ, GZ = QZ * aZ * sZ, pZ = new Float32Array(GZ);
      let yZ = 0,
        rZ = 0,
        NZ = 0,
        gZ = 0,
        IZ = 0;
      const CZ = (ZZ, GZ, pZ) => ZZ < 0 || ZZ >= QZ || GZ < 0 || GZ >= aZ || pZ < 0 || pZ >= sZ ? 0 : fZ[(GZ * sZ + pZ) * QZ + ZZ];
      for (let qZ = 0; qZ < aZ; qZ++)
        for (let ZZ = 0; ZZ < sZ; ZZ++)
          for (let aZ = 0; aZ < QZ; aZ++) {
            const GZ = (qZ * sZ + ZZ) * QZ + aZ,
              KZ = fZ[GZ];
            if (1 === KZ) {
              yZ++;
              let fZ = 0;
              for (const [QZ, sZ, GZ] of ty) {
                const pZ = CZ(aZ + QZ, qZ + sZ, ZZ + GZ);
                1 !== pZ && 2 !== pZ || fZ++
              }
              pZ[GZ] = ny * (1 + Jy * Math.min(fZ, cy)), gZ += pZ[GZ]
            } else if (2 === KZ) rZ++;
            else if (3 === KZ) {
              NZ++;
              ty.some((fZ => {
                let [QZ, sZ, GZ] = fZ;
                return 1 === CZ(aZ + QZ, qZ + sZ, ZZ + GZ)
              })) && (IZ += by)
            }
          }
      const KZ = Hy(QZ + 2, aZ + 2, sZ + 2),
        vZ = Math.min(gZ, IZ, KZ),
        uZ = yZ > 0 ? gZ * Wy / yZ : 0;
      return {
        rods: yZ,
        graphite: rZ,
        channels: NZ,
        fuelHeat: gZ,
        cooling: IZ,
        size: KZ,
        max: vZ,
        vol: GZ,
        powerPerUnit: uZ,
        pelletsPerMin: uZ > 0 ? vZ / uZ * 60 : 0,
        waterPerS: vZ * Gf.r,
        rodHeat: pZ
      }
    }
    const ky = 0,
      Vy = 1,
      Dy = 6,
      Yy = 7,
      Oy = 8;

    function Fy(ZZ, fZ) {
      const [QZ, aZ, sZ] = ZZ, GZ = new Uint8Array(QZ * aZ * sZ), pZ = (ZZ, GZ, pZ) => ZZ < 0 || ZZ >= QZ || GZ < 0 || GZ >= aZ || pZ < 0 || pZ >= sZ ? 0 : fZ[(GZ * sZ + pZ) * QZ + ZZ];
      for (let yZ = 0; yZ < aZ; yZ++)
        for (let ZZ = 0; ZZ < sZ; ZZ++)
          for (let aZ = 0; aZ < QZ; aZ++) {
            const rZ = (yZ * sZ + ZZ) * QZ + aZ,
              NZ = fZ[rZ];
            if (1 === NZ) {
              let fZ = 0;
              for (const [QZ, sZ, GZ] of ty) {
                const rZ = pZ(aZ + QZ, yZ + sZ, ZZ + GZ);
                fZ += 1 === rZ || 2 === rZ ? 1 : 0
              }
              GZ[rZ] = Vy + Math.min(fZ, cy)
            } else if (3 === NZ) {
              const fZ = ty.some((fZ => {
                let [QZ, sZ, GZ] = fZ;
                return 1 === pZ(aZ + QZ, yZ + sZ, ZZ + GZ)
              }));
              GZ[rZ] = fZ ? Dy : Yy
            } else 2 === NZ && (GZ[rZ] = Oy)
          }
      return GZ
    }

    function Ty(ZZ) {
      return ZZ.fuelHeat <= ZZ.cooling && ZZ.fuelHeat <= ZZ.size ? "fuel" : ZZ.cooling <= ZZ.size ? "cooling" : "size"
    }
    const Ry = My;

    function my(ZZ, fZ, QZ) {
      return Math.round(ZZ * fZ * QZ * 25e3 * (1 + .25 * (Math.min(ZZ, fZ, QZ) - 2)))
    }

    function ly(ZZ) {
      return Math.max(0, Math.min(Gf.f, ZZ))
    }

    function xy(ZZ, fZ, QZ) {
      const aZ = fZ * ly(QZ);
      return ZZ <= 0 ? 0 : aZ > 0 ? Math.min(200, 100 * ZZ / aZ) : 200
    }

    function wy(ZZ, fZ) {
      const QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Xy : 1;
      return Math.min(ZZ.fuelHeat * QZ, ZZ.cooling * ly(fZ), ZZ.size * QZ)
    }

    function jy(ZZ) {
      return 2 + ZZ / 10
    }
    const By = "buildAFactory2Game:";

    function Zr(ZZ) {
      var fZ;
      return null !== (fZ = ZZ.baf2RxMood) && void 0 !== fZ ? fZ : function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const QZ = [
          ["calm", 50],
          ["warm", Ry],
          ["hot", ey]
        ];
        for (const [aZ, sZ] of QZ)
          if (ZZ < sZ + (aZ === fZ ? 3 : 0)) return aZ;
        return "alarm"
      }(ZZ.baf2RxHeat)
    }
    const fr = 120;

    function Qr(ZZ) {
      const fZ = ZZ.baf2RxState;
      if ("running" === fZ && ZZ.baf2RxHeat > ey) return {
        label: `${By}rxState_tooHot`,
        tone: "bad",
        fix: `${By}rxFix_tooHot`
      };
      switch (fZ) {
        case "running":
          return {
            label: `${By}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${By}rxState_idle`, tone: "off", fix: `${By}rxFix_idle`
          };
        case "scram":
          return {
            label: `${By}rxState_scram`, tone: "off", fix: ZZ.baf2RxHeat < dy ? `${By}rxFix_scramCool` : `${By}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${By}rxState_${fZ}`, tone: "off", fix: `${By}rxFix_${fZ}`
          };
        case "melted":
          return {
            label: `${By}rxState_melted`, tone: "bad", fix: `${By}rxFix_melted`
          };
        default:
          return {
            label: `${By}rxState_${fZ}`, tone: "warn", fix: `${By}rxFix_${fZ}`
          }
      }
    }

    function ar(ZZ) {
      const [fZ, QZ, aZ] = ZZ.baf2RxStats;
      return {
        fuelHeat: fZ,
        cooling: QZ * (ZZ.baf2RxCryo ? Math.max(1, ly(ZZ.baf2RxWater / 100)) : 1),
        size: aZ
      }
    }

    function sr(ZZ) {
      var fZ;
      const QZ = "idle" === ZZ.baf2RxState || "running" === ZZ.baf2RxState && ZZ.baf2RxHeat <= ey || "scram" === ZZ.baf2RxState && ZZ.baf2RxHeat < dy;
      if (0 === (ZZ.baf2RxFlags & DZ) || !ZZ.baf2RxFormed || !QZ) return null;
      const {
        fuelHeat: aZ,
        cooling: sZ,
        size: GZ
      } = ar(ZZ), pZ = Math.min(aZ, sZ, GZ), yZ = Ty({
        fuelHeat: aZ,
        cooling: sZ,
        size: GZ
      }), rZ = "cooling" === yZ && !0 === ZZ.baf2RxCryoOpen && !ZZ.baf2RxCryo, NZ = null !== (fZ = ZZ.baf2RxCells) && void 0 !== fZ ? fZ : "", gZ = ("fuel" === yZ || "cooling" === yZ && !0 === ZZ.baf2RxCryo) && NZ.length > 0 && !NZ.includes(String(0)), IZ = rZ ? "Cryo" : "scram" === ZZ.baf2RxState ? "Off" : "";
      return pZ < 12e3 ? {
        key: `${By}rxGrow_${gZ?"full":yZ}${IZ}`,
        amount: pZ
      } : null
    }

    function Gr(ZZ, fZ) {
      return ZZ[0] === fZ[0] && ZZ[1] === fZ[1] && ZZ[2] === fZ[2]
    }

    function pr(ZZ) {
      return [...ZZ].sort(((ZZ, fZ) => Number(fZ[2] < fZ[1]) - Number(ZZ[2] < ZZ[1])))
    }

    function yr(ZZ, fZ) {
      return fZ.some((fZ => {
        let [QZ, aZ] = fZ;
        return !(aZ <= 0) && ["edge", "cap", "wall", "inside"].some((fZ => QZ === wQ(ZZ, fZ)))
      }))
    }

    function rr(ZZ, fZ, QZ) {
      const aZ = ZZ.baf2RxFuel - ZZ.baf2RxPu > 0 ? QZ : 0;
      return {
        full: ZZ.baf2RxWaste > fZ - 3,
        fullInS: aZ > 0 ? Math.max(0, fZ - ZZ.baf2RxWaste) / aZ : null
      }
    }
    const Nr = {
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

    function gr(ZZ) {
      return Ir[ZZ]
    }
    const Ir = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function Cr(ZZ) {
      let [fZ, QZ, aZ] = ZZ;
      return Math.ceil(Hy(fZ, QZ, aZ) * Gf.r)
    }

    function Kr(ZZ, fZ) {
      return "battery" === ZZ ? fZ[0] * fZ[1] * fZ[2] : function(ZZ) {
        let [fZ, QZ, aZ] = ZZ;
        return fZ * QZ * aZ - Math.max(0, fZ - 2) * Math.max(0, QZ - 2) * Math.max(0, aZ - 2)
      }(fZ) - 1
    }

    function vr(ZZ) {
      const fZ = Math.max(0, ZZ);
      if (fZ < 10) return String(Math.round(10 * fZ) / 10);
      if (fZ < 1e4) return Math.round(fZ).toLocaleString("en-US");
      if (fZ < 1e6) return `${fZ<1e5?(Math.floor(fZ/100)/10).toFixed(1):Math.floor(fZ/1e3)}k`;
      const QZ = fZ / 1e6;
      return `${QZ<10?(Math.floor(100*QZ)/100).toFixed(2):QZ<100?(Math.floor(10*QZ)/10).toFixed(1):Math.floor(QZ)}M`
    }

    function ur(ZZ) {
      return ZZ <= 0 ? "0" : ZZ >= 10 ? String(Math.round(ZZ)) : ZZ.toFixed(ZZ >= 1 ? 1 : 2)
    }

    function qr(ZZ) {
      const fZ = OQ(ZZ, 0),
        QZ = OQ(ZZ, kQ(ZZ) - 1);
      return {
        lo: [Math.min(fZ[0], QZ[0]), Math.min(fZ[1], QZ[1]), Math.min(fZ[2], QZ[2])],
        hi: [Math.max(fZ[0], QZ[0]) + 1, Math.max(fZ[1], QZ[1]) + 1, Math.max(fZ[2], QZ[2]) + 1]
      }
    }
    const zr = "buildAFactory2Game:",
      hr = [`${zr}colNorth`, `${zr}colEast`, `${zr}colSouth`, `${zr}colWest`];

    function or(ZZ) {
      return function(ZZ) {
        if (!Number.isFinite(ZZ)) return "";
        const fZ = Math.max(1, Math.round(ZZ));
        if (fZ < 60) return `${fZ}s`;
        const QZ = fZ % 60;
        return 0 === QZ ? fZ / 60 + "m" : `${Math.floor(fZ/60)}m ${QZ}s`
      }(function(ZZ) {
        const fZ = jQ.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ZZ))];
        return fZ > 0 ? jQ.NOVA_FOCUS / fZ : 1 / 0
      }(ZZ))
    }

    function nr(ZZ) {
      const fZ = Math.abs(Math.round(ZZ));
      return fZ < 1e3 ? Math.round(ZZ).toLocaleString("en-US") : fZ < 1e6 ? `${fZ<1e5?(ZZ/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ZZ/1e3)}k` : `${(ZZ/1e6).toFixed(fZ<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function Jr(ZZ, fZ, QZ) {
      if (sa(fZ) >= 0) {
        const fZ = function(ZZ, fZ) {
          return ZZ.find((ZZ => {
            let {
              focus: QZ
            } = ZZ;
            return QZ[0] === fZ[0] && QZ[2] === fZ[2] && (fZ[1] === QZ[1] || fZ[1] === QZ[1] - 1)
          }))
        }(ZZ, QZ);
        if (!fZ) return null;
        const sZ = function(ZZ) {
          let fZ = 0,
            QZ = 0;
          for (let aZ = 0; aZ < 4; aZ++) fZ += ZZ.laser[aZ] ? 1 : 0, QZ += ZZ.live[aZ] ? 1 : 0;
          return {
            lasers: fZ,
            live: QZ,
            focusPerS: jQ.FOCUS_BY_LASERS[QZ],
            drawPerS: jQ.LASER_DRAW * QZ
          }
        }({
          laser: fZ.lasers,
          live: fZ.live
        });
        if (0 === sZ.lasers || "noLasers" === fZ.state) return {
          key: `${zr}lookColNoLasers`
        };
        if (0 === sZ.live) return {
          key: `${zr}lookColOff_blocked`
        };
        if (!(fZ.on && sZ.live > 0) && ("running" !== (aZ = fZ.state) && "slowed" !== aZ)) return {
          key: `${zr}lookColOff_${fZ.state}`
        };
        if (sZ.live < sZ.lasers) return {
          key: `${zr}lookColLasersSome`,
          params: {
            lasers: String(sZ.lasers),
            live: String(sZ.live)
          }
        };
        const GZ = fZ.open.filter(Boolean).length;
        return GZ < 4 ? {
          key: `${zr}lookColLasersSpots`,
          params: {
            live: String(sZ.live),
            spots: String(GZ),
            time: or(sZ.live)
          }
        } : {
          key: `${zr}lookColLasers`,
          params: {
            live: String(sZ.live),
            time: or(sZ.live)
          }
        }
      }
      var aZ;
      if (!Ga(fZ)) return null;
      const sZ = function(ZZ, fZ) {
        for (const QZ of ZZ) {
          const ZZ = Na(QZ.focus, [fZ[0], fZ[1], fZ[2]]);
          if (ZZ && ZZ.lg === jQ.LASER_D && QZ.lasers[ZZ.dir]) return {
            entry: QZ,
            dir: ZZ.dir
          }
        }
        return null
      }(ZZ, QZ);
      if (!sZ) return {
        key: `${zr}lookLaserNoCollider`
      };
      const {
        entry: GZ,
        dir: pZ
      } = sZ;
      return GZ.open[pZ] ? GZ.live[pZ] ? {
        key: GZ.on ? `${zr}lookLaserFiring` : `${zr}lookLaserReady`
      } : {
        key: `${zr}lookLaserBlocked`
      } : {
        key: `${zr}lookLaserClosed`
      }
    }

    function cr(ZZ, fZ) {
      const QZ = [];
      for (let aZ = 1; aZ < jQ.LASER_D; aZ++) ZZ & 1 << fZ * (jQ.LASER_D - 1) + aZ - 1 && QZ.push(aZ);
      return QZ
    }
    const br = {
      firing: `${zr}colSlotFiring`,
      ready: `${zr}colSlotReady`,
      blocked: `${zr}colSlotBlocked`,
      empty: `${zr}colSlotEmpty`,
      closed: `${zr}colSlotClosed`
    };

    function Ar(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const GZ = Nf(ZZ),
        pZ = Nf(fZ),
        yZ = Nf(QZ),
        rZ = yZ.filter(Boolean).length,
        NZ = GZ.filter(Boolean).length,
        gZ = [0, 1, 2, 3].map((ZZ => pZ[ZZ] ? GZ[ZZ] ? yZ[ZZ] ? aZ ? "firing" : "ready" : "blocked" : (ZZ => cr(sZ, ZZ).length > 0)(ZZ) ? "blocked" : "empty" : "closed")),
        IZ = gZ.indexOf("blocked"),
        CZ = IZ < 0 && NZ > 0 ? gZ.indexOf("empty") : -1;
      return gZ.map(((ZZ, fZ) => {
        const QZ = fZ === IZ ? {
          key: `${zr}colSlotClear`
        } : fZ === CZ ? {
          key: `${zr}colSlotAdd`,
          params: {
            time: or(Math.min(4, rZ + 1))
          }
        } : null;
        return {
          dir: fZ,
          tone: ZZ,
          title: {
            key: "blocked" !== ZZ || GZ[fZ] ? br[ZZ] : `${zr}colSlotGap`,
            keys: {
              dir: hr[fZ]
            }
          },
          hint: QZ
        }
      }))
    }

    function Wr(ZZ) {
      var fZ;
      return "noPower" === ZZ.baf2ColState && ZZ.baf2ColRxState ? Qr({
        baf2RxState: ZZ.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (fZ = ZZ.baf2ColRxHeat) && void 0 !== fZ ? fZ : 0
      }) : null
    }

    function Sr(ZZ) {
      const fZ = Nf(ZZ.baf2ColSpots).filter(Boolean).length,
        QZ = Nf(ZZ.baf2ColLive);
      let aZ = 0,
        sZ = 0;
      return Nf(ZZ.baf2ColLasers).forEach(((ZZ, fZ) => {
        ZZ && (aZ++, sZ += QZ[fZ] ? 0 : 1)
      })), sZ > 0 ? {
        key: `${zr}colSubSome`,
        params: {
          blocked: String(sZ),
          lasers: String(aZ)
        }
      } : fZ < 4 ? {
        key: `${zr}colSubSpots`,
        params: {
          lasers: String(aZ),
          spots: String(fZ)
        }
      } : {
        key: `${zr}colSub`,
        params: {
          lasers: String(aZ)
        }
      }
    }

    function Lr(ZZ) {
      const fZ = Wr(ZZ);
      if ("idle" === ZZ.baf2ColRxState && fZ) return {
        key: `${zr}colState_noPowerIdle`
      };
      if (fZ) return {
        key: `${zr}colState_noPowerReactor`,
        keys: {
          state: fZ.label
        }
      };
      if ("noInput" !== ZZ.baf2ColState) return {
        key: `${zr}colState_${ZZ.baf2ColState}`
      };
      const QZ = String(Math.max(0, jQ.NOVA_SA - ZZ.baf2ColSa)),
        aZ = String(Math.max(0, jQ.NOVA_GD - ZZ.baf2ColGd));
      return "0" !== QZ && "0" !== aZ ? {
        key: `${zr}colState_noInput`,
        params: {
          sa: QZ,
          gd: aZ
        }
      } : "0" !== QZ ? {
        key: `${zr}colState_noStarAlloy`,
        params: {
          sa: QZ
        }
      } : "0" !== aZ ? {
        key: `${zr}colState_noGlowDust`,
        params: {
          gd: aZ
        }
      } : {
        key: `${zr}colState_running`
      }
    }

    function er(ZZ) {
      return ZZ.baf2ColP < 0 ? `${zr}colNext` : function(ZZ) {
        const fZ = ZZ.baf2ColState;
        return ZZ.baf2ColP >= 0 && ("blocked" === fZ || "noLasers" === fZ || "noPower" === fZ)
      }(ZZ) ? `${zr}colStalled` : null === Mr(ZZ) ? `${zr}colMaking` : `${zr}colNovaIn`
    }

    function Mr(ZZ) {
      if (ZZ.baf2ColP < 0 || ZZ.baf2ColWant <= 0) return null;
      const fZ = ZZ.baf2ColFocusPerS * Math.min(1, ZZ.baf2ColDraw / ZZ.baf2ColWant);
      return fZ > 0 ? Math.max(0, jQ.NOVA_FOCUS - ZZ.baf2ColP) / fZ : null
    }

    function Xr(ZZ, fZ) {
      const QZ = [];
      for (let aZ = 1; aZ <= 3; aZ++) {
        const sZ = [ZZ[0], ZZ[1] - aZ, ZZ[2]];
        if (!fZ(sZ)) return QZ;
        QZ.push(sZ)
      }
      return []
    }

    function dr(ZZ, fZ) {
      const QZ = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let aZ = 0; aZ < 4; aZ++) {
        const sZ = aZ,
          GZ = ra(ZZ.focus, sZ, jQ.LASER_D);
        if (ZZ.lasers[aZ] || !ZZ.open[aZ] || !fZ(GZ)) continue;
        const pZ = [];
        for (let QZ = 1; QZ < jQ.LASER_D; QZ++) {
          const aZ = ra(ZZ.focus, sZ, QZ);
          fZ(aZ) || pZ.push(aZ)
        }
        QZ.supports.push(...Xr(GZ, fZ)), 0 === pZ.length ? QZ.free.push(GZ) : (QZ.blocked.push(GZ), QZ.gaps.push(...pZ))
      }
      return QZ
    }
    const Er = jQ.LASER_D - .25,
      tr = 4,
      ir = 2,
      Hr = 16;
    const Pr = {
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
        blendMode: oy.d.Standard,
        soft: !0
      },
      Ur = {
        green: Pr,
        pink: {
          ...Pr,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function kr(ZZ, fZ) {
      const QZ = {
        ...fZ.params
      };
      for (const [sZ, GZ] of Object.entries(null !== (aZ = fZ.keys) && void 0 !== aZ ? aZ : {})) {
        var aZ;
        QZ[sZ] = ZZ(GZ)
      }
      return QZ
    }
    const Vr = "buildAFactory2Game:",
      Dr = 2 * jQ.LASER_D + 1,
      Yr = jQ.LASER_D;

    function Or(ZZ) {
      return ZZ(`${Vr}colFocusTip`, {
        need: nr(jQ.NOVA_FOCUS)
      })
    }

    function Fr(ZZ, fZ) {
      return ZZ(fZ.key, kr(ZZ, fZ))
    }

    function Tr(ZZ) {
      const fZ = ZZ.getStatus();
      return {
        status: fZ,
        entry: fZ ? ZZ.entryAtRoot(fZ.baf2ColAt) : void 0
      }
    }

    function Rr(ZZ, fZ) {
      return {
        left: 100 * (Yr + ZZ) / Dr + "%",
        top: 100 * (Yr + fZ) / Dr + "%"
      }
    }

    function mr(ZZ) {
      let {
        status: fZ,
        entry: QZ
      } = ZZ;
      const aZ = Nf(fZ.baf2ColLasers),
        sZ = Nf(fZ.baf2ColSpots),
        GZ = Nf(fZ.baf2ColLive),
        pZ = !0 === (null === QZ || void 0 === QZ ? void 0 : QZ.on),
        yZ = jQ.LASER_D,
        rZ = [];
      for (let KZ = 0; KZ < 4; KZ++) {
        const [ZZ, , fZ] = ya[KZ];
        if (GZ[KZ]) {
          const QZ = 100 * (yZ - 1) / Dr,
            aZ = ZZ + fZ > 0 ? 100 * (Yr + 1) / Dr : 100 * (Yr - (yZ - 1)) / Dr,
            sZ = 100 * (Yr + .35) / Dr,
            GZ = 30 / Dr,
            NZ = 0 !== ZZ ? {
              left: `${aZ}%`,
              width: `${QZ}%`,
              top: `${sZ}%`,
              height: `${GZ}%`
            } : {
              top: `${aZ}%`,
              height: `${QZ}%`,
              left: `${sZ}%`,
              width: `${GZ}%`
            };
          rZ.push((0, vG.jsx)("i", {
            className: Is()("Baf2ColDiagramBeam", {
              Off: !pZ
            }),
            style: NZ
          }, `beam${KZ}`))
        }
        const QZ = aZ[KZ] ? "Baf2ColDiagramLaser" : sZ[KZ] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        rZ.push((0, vG.jsx)("i", {
          className: QZ,
          style: Rr(ZZ * yZ, fZ * yZ)
        }, `spot${KZ}`))
      }
      for (let KZ = 0; KZ < 4; KZ++) {
        if (aZ[KZ] || !sZ[KZ]) continue;
        const [ZZ, , QZ] = ya[KZ];
        for (const aZ of cr(null !== (NZ = fZ.baf2ColGaps) && void 0 !== NZ ? NZ : 0, KZ)) {
          var NZ;
          rZ.push((0, vG.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Rr(ZZ * aZ, QZ * aZ)
          }, `gap${KZ},${aZ}`))
        }
      }
      for (const [KZ, , vZ] of null !== (gZ = null === QZ || void 0 === QZ ? void 0 : QZ.blockers) && void 0 !== gZ ? gZ : []) {
        var gZ, IZ, CZ;
        const ZZ = KZ - (null !== (IZ = null === QZ || void 0 === QZ ? void 0 : QZ.focus[0]) && void 0 !== IZ ? IZ : 0),
          fZ = vZ - (null !== (CZ = null === QZ || void 0 === QZ ? void 0 : QZ.focus[2]) && void 0 !== CZ ? CZ : 0);
        rZ.push((0, vG.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Rr(ZZ, fZ)
        }, `block${ZZ},${fZ}`))
      }
      return (0, vG.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [rZ, (0, vG.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function lr(ZZ) {
      let {
        status: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), aZ = Nf(fZ.baf2ColLive).filter(Boolean).length;
      return (0, vG.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, vG.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: Or(QZ),
          children: QZ(`${Vr}colLadder`)
        }), (0, vG.jsx)("ul", {
          children: [1, 2, 3, 4].map((ZZ => (0, vG.jsx)("li", {
            className: Is()({
              On: ZZ === aZ
            }),
            children: QZ(`${Vr}colLadderChip`, {
              lasers: String(ZZ),
              time: or(ZZ)
            })
          }, ZZ)))
        })]
      })
    }

    function xr(ZZ) {
      let {
        item: fZ,
        held: QZ,
        need: aZ,
        cap: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), pZ = Math.min(QZ, aZ);
      return (0, vG.jsxs)("li", {
        className: Is()("Baf2ColTile", {
          Short: QZ < aZ
        }),
        children: [(0, vG.jsx)(wr, {
          item: fZ
        }), (0, vG.jsx)("b", {
          className: "Baf2ColTileValue",
          children: GZ(`${Vr}colOutOf`, {
            amount: String(pZ),
            cap: String(aZ)
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, vG.jsx)("i", {
            style: {
              width: 100 * pZ / aZ + "%"
            }
          })
        }), QZ > aZ && (0, vG.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: GZ(`${Vr}colIntakeHeld`, {
            amount: String(QZ),
            cap: String(sZ)
          })
        })]
      })
    }

    function wr(ZZ) {
      let {
        item: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)();
      return (0, vG.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, vG.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Rs.g)(QZ, fZ)
        })]
      })
    }

    function jr(ZZ) {
      switch (ZZ.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function Br(ZZ) {
      var fZ, QZ, sZ;
      let {
        store: GZ,
        close: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, us.J)(), rZ = Ap(), {
        status: NZ,
        entry: gZ
      } = function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)((() => Tr(ZZ)));
        return (0, aZ.useEffect)((() => (QZ(Tr(ZZ)), ZZ.subscribe((() => {
          QZ(Tr(ZZ))
        })))), [ZZ]), fZ
      }(GZ), [IZ, CZ] = (0, aZ.useState)(null), KZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2ColHold;
      (0, aZ.useEffect)((() => {
        CZ(null)
      }), [KZ]);
      const vZ = (0, aZ.useRef)({
          p: -1,
          n: 0
        }),
        uZ = null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.baf2ColP) && void 0 !== fZ ? fZ : -1;
      uZ < vZ.current.p && vZ.current.n++, vZ.current.p = uZ;
      const qZ = (0, aZ.useRef)(null),
        [zZ] = (0, aZ.useState)((() => {
          return (ZZ = GZ.heldAtOpen()) === fa || ZZ === Qa ? {
            key: `${zr}colBeltItIn`,
            item: ZZ
          } : null;
          var ZZ
        }));
      if (!NZ) return null;
      const hZ = NZ.baf2ColMember,
        oZ = NZ.baf2ColP >= 0,
        nZ = function(ZZ, fZ) {
          if (ZZ.baf2ColP >= 0 && ZZ.baf2ColDraw > 0) {
            const fZ = ZZ.baf2ColWant > 0 ? Math.min(1, ZZ.baf2ColDraw / ZZ.baf2ColWant) : 0;
            return {
              focus: ZZ.baf2ColFocusPerS * fZ,
              draw: ZZ.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ZZ.baf2ColState && fZ && fZ.draw > 0 ? {
            ...fZ,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(NZ, qZ.current);
      qZ.current = nZ.draw > 0 ? nZ : null;
      const JZ = "slowed" === NZ.baf2ColState || "noPower" === NZ.baf2ColState,
        cZ = Mr(NZ),
        bZ = null !== IZ && void 0 !== IZ ? IZ : NZ.baf2ColHold,
        AZ = function(ZZ) {
          var fZ, QZ;
          return "idle" === ZZ.baf2ColRxState ? null : null !== (fZ = null === (QZ = Wr(ZZ)) || void 0 === QZ ? void 0 : QZ.fix) && void 0 !== fZ ? fZ : null
        }(NZ),
        WZ = null === AZ && null === zZ ? function(ZZ) {
          var fZ;
          const QZ = ZZ.baf2ColSentTo;
          if (!QZ) return null;
          const aZ = null !== (fZ = ZZ.baf2ColSentHeld) && void 0 !== fZ ? fZ : null;
          return {
            key: null === aZ ? `${zr}colNovaSentToMachine` : `${zr}colNovaSentTo`,
            target: QZ,
            held: aZ
          }
        }(NZ) : null,
        SZ = oZ ? yZ(`${Vr}colFocusOf`, {
          focus: nr(NZ.baf2ColP),
          need: nr(jQ.NOVA_FOCUS)
        }) : null;
      return (0, vG.jsx)(gp.e, {
        close: pZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, vG.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vG.jsx)(zs.d, {
                  itemName: BQ,
                  amount: 0
                })
              }), (0, vG.jsxs)("div", {
                children: [(0, vG.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Rs.g)(yZ, BQ)
                }), (0, vG.jsx)("p", {
                  children: Fr(yZ, Sr(NZ))
                })]
              })]
            }), (0, vG.jsx)(Ip.h, {
              onClick: pZ
            })]
          }), (0, vG.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, vG.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, vG.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, vG.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: yZ(er(NZ), {
                    time: null === cZ ? "" : CG(yZ, cZ)
                  })
                }), (0, vG.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, vG.jsx)("i", {
                    style: {
                      width: (oZ ? 100 * NZ.baf2ColP / jQ.NOVA_FOCUS : 0) + "%"
                    }
                  }, vZ.current.n)
                }), (0, vG.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, vG.jsxs)("span", {
                    title: Or(yZ),
                    children: [(0, vG.jsx)("b", {
                      children: nr(nZ.focus)
                    }), " ", yZ(`${Vr}colFocusPerS`)]
                  }), (0, vG.jsxs)("span", {
                    className: Is()("Baf2ColDraw", {
                      Short: JZ
                    }),
                    children: [(0, vG.jsx)(qs.d, {
                      name: "bolt"
                    }), JZ ? yZ(`${Vr}colDrawOf`, {
                      draw: nr(NZ.baf2ColDraw),
                      want: nr(NZ.baf2ColWant)
                    }) : yZ(`${Vr}colPowerPerS`, {
                      rate: nr(nZ.draw)
                    })]
                  }), null !== SZ && (0, vG.jsx)("span", {
                    className: "Soft",
                    children: SZ
                  })]
                })]
              }), (0, vG.jsx)("p", {
                className: Is()("Baf2ColState", jr(NZ)),
                children: Fr(yZ, Lr(NZ))
              }), null !== AZ && (0, vG.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yZ(AZ)
              }), null === AZ && null !== zZ && (0, vG.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yZ(zZ.key, {
                  item: (0, Rs.g)(yZ, zZ.item)
                })
              }), WZ && (0, vG.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yZ(WZ.key, {
                  target: (0, Rs.g)(yZ, WZ.target),
                  amount: String(null !== (QZ = WZ.held) && void 0 !== QZ ? QZ : 0)
                })
              }), (0, vG.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, vG.jsx)(xr, {
                  item: fa,
                  held: NZ.baf2ColSa,
                  need: jQ.NOVA_SA,
                  cap: jQ.SA_CAP
                }), (0, vG.jsx)(xr, {
                  item: Qa,
                  held: NZ.baf2ColGd,
                  need: jQ.NOVA_GD,
                  cap: jQ.GD_CAP
                }), (0, vG.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, vG.jsx)(wr, {
                    item: "Nova Matter"
                  }), (0, vG.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: yZ(`${Vr}colNovaHeld`, {
                      amount: String(NZ.baf2ColOut),
                      cap: String(jQ.OUT_CAP)
                    })
                  }), hZ && (0, vG.jsx)(Ip.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === NZ.baf2ColOut,
                    onClick: () => {
                      rZ.send(If, {
                        baf2ColAt: NZ.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: yZ(`${Vr}colTake`)
                  })]
                })]
              }), hZ && (0, vG.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": bZ,
                className: Is()("Baf2ColHold", {
                  On: bZ
                }),
                onClick: ZZ => {
                  ZZ.detail > 0 && ZZ.currentTarget.blur(), CZ(!bZ), rZ.send(If, {
                    baf2ColAt: NZ.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !bZ
                  })
                },
                children: [(0, vG.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, vG.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, vG.jsx)("b", {
                    children: yZ(`${Vr}colHold`)
                  }), (0, vG.jsx)("span", {
                    children: yZ(`${Vr}colHoldNote`)
                  })]
                })]
              })]
            }), (0, vG.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, vG.jsx)(mr, {
                status: NZ,
                entry: gZ
              }), (0, vG.jsx)("ul", {
                className: "Baf2ColSlots",
                children: Ar(NZ.baf2ColLasers, NZ.baf2ColSpots, NZ.baf2ColLive, nZ.beamsOn, null !== (sZ = NZ.baf2ColGaps) && void 0 !== sZ ? sZ : 0).map((ZZ => (0, vG.jsxs)("li", {
                  className: ZZ.tone,
                  children: [(0, vG.jsx)("b", {
                    children: Fr(yZ, ZZ.title)
                  }), null !== ZZ.hint && (0, vG.jsx)("span", {
                    children: Fr(yZ, ZZ.hint)
                  })]
                }, ZZ.dir)))
              }), (0, vG.jsx)(lr, {
                status: NZ
              })]
            })]
          })]
        })
      })
    }
    const ZN = "buildAFactory2Game:",
      fN = 36e5,
      QN = 864e5;

    function aN(ZZ, fZ, QZ) {
      return Math.max(0, Math.ceil((ZZ + fZ - Math.max(QZ, ZZ)) / 1e3))
    }

    function sN(ZZ) {
      return ZZ.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function GN(ZZ) {
      return "Homestead" === ZZ
    }

    function pN(ZZ) {
      return function(ZZ) {
        let fZ = 0;
        for (const QZ of ZZ) {
          const ZZ = /^Island ([1-9]\d{0,5})$/.exec(QZ);
          ZZ && (fZ = Math.max(fZ, Number(ZZ[1])))
        }
        return `Island ${fZ+1}`
      }(ZZ.map((ZZ => ZZ.baf2IslandName)))
    }

    function yN(ZZ, fZ) {
      return function(ZZ) {
        return `${ZN}islandsBlocked${ZZ[0].toUpperCase()}${ZZ.slice(1)}`
      }("degraded" === ZZ && 0 === fZ ? "stuck" : ZZ)
    }

    function rN(ZZ) {
      return ZZ.filter((ZZ => {
        var fZ;
        return !ZZ.baf2IslandActive && void 0 === ZZ.baf2IslandUnreadable && void 0 === (null === (fZ = ZZ.baf2IslandCoop) || void 0 === fZ ? void 0 : fZ.baf2CoopState)
      })).length
    }

    function NN(ZZ) {
      return "coopMoving" === ZZ || "coopUnreachable" === ZZ
    }

    function gN(ZZ, fZ) {
      const QZ = fZ > 0;
      return {
        change: null === ZZ && !QZ,
        switch: (null === ZZ || "degraded" === ZZ || NN(ZZ)) && !QZ,
        rename: "loading" !== ZZ && "degraded" !== ZZ && "stuck" !== ZZ
      }
    }

    function IN(ZZ, fZ) {
      return void 0 === ZZ || "corrupt" === ZZ && fZ
    }
    const CN = As.d + 15e3;

    function KN(ZZ, fZ, QZ) {
      if (null !== ZZ && void 0 !== ZZ && ZZ.untilGone) {
        var aZ;
        return !("dismiss" === ZZ.untilGone && void 0 === (null === (aZ = fZ.baf2IslandCoop) || void 0 === aZ ? void 0 : aZ.baf2CoopState)) && QZ - ZZ.atMs < CN
      }
      return void 0 !== ZZ && QZ - ZZ.atMs < As.d && fZ.baf2IslandName === ZZ.from
    }

    function vN(ZZ) {
      return "core" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) ? ZZ.core : "islands" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) ? ZZ.backToCore : void 0
    }

    function uN(ZZ) {
      return `\0${ZZ}\0`
    }

    function qN(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const aZ = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const GZ of Object.keys(QZ)) aZ[GZ] = uN(GZ);
      let sZ = Object.keys(aZ).length > 0 ? ZZ(fZ, aZ) : ZZ(fZ);
      for (const [GZ, pZ] of Object.entries(QZ)) sZ = sZ.split(uN(GZ)).join(pZ);
      return sZ
    }

    function zN(ZZ, fZ) {
      return ZZ ? fZ ? "enabled" : "disabled" : "hidden"
    }
    const hN = {
      removed: `${ZN}islandsCoopRemoved`,
      deleted: `${ZN}islandsCoopDeleted`,
      notReady: `${ZN}islandsCoopNotReady`,
      gone: `${ZN}islandsCoopGone`
    };

    function oN(ZZ) {
      var fZ;
      return "member" !== (null === (fZ = ZZ.baf2IslandCoop) || void 0 === fZ ? void 0 : fZ.baf2CoopRole) && "newer" !== ZZ.baf2IslandUnreadable
    }

    function nN(ZZ, fZ, QZ, aZ, sZ, GZ) {
      const pZ = ZZ.baf2IslandActive,
        yZ = ZZ.baf2IslandUnreadable,
        rZ = ZZ.baf2IslandCoop,
        NZ = function(ZZ, fZ, QZ) {
          return {
            switch: ZZ.switch && void 0 === fZ,
            delete: ZZ.change && IN(fZ, QZ)
          }
        }(fZ, yZ, aZ),
        gZ = pZ && void 0 !== rZ && void 0 === rZ.baf2CoopState && "coopUnreachable" === GZ,
        IZ = {
          switch: zN((!pZ || gZ) && void 0 === yZ, gZ || NZ.switch),
          switchLabel: gZ ? "tryAgain" : "switch",
          rename: zN(!0, fZ.rename),
          delete: zN(!pZ, NZ.delete),
          deleteWaits: !pZ && IN(yZ, aZ),
          people: zN(void 0 !== ZZ.baf2IslandInvitable || sZ && pZ && void 0 === yZ && void 0 === rZ, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        CZ = !pZ && NZ.delete;
      if (void 0 === rZ) return QZ ? {
        ...IZ,
        delete: zN(!pZ, !1),
        deleteWaits: !1,
        note: CZ ? {
          key: `${ZN}islandsCoopKeepOwn`
        } : null
      } : IZ;
      const KZ = rZ.baf2CoopState,
        vZ = rZ.baf2CoopMembers.length > 1,
        uZ = {
          ...IZ,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== KZ && "member" === rZ.baf2CoopRole) return {
        ...uZ,
        dismiss: zN(!0, fZ.rename),
        note: {
          key: hN[KZ],
          names: {
            owner: rZ.baf2CoopOwner
          }
        }
      };
      if (void 0 !== KZ) {
        let ZZ = {
          key: `${ZN}islandsCoopOwnLost`
        };
        return CZ && vZ ? ZZ = {
          key: `${ZN}islandsCoopDeleteMembers`
        } : CZ && QZ && (ZZ = {
          key: `${ZN}islandsCoopKeepOwn`
        }), {
          ...uZ,
          delete: zN(!pZ, NZ.delete && !vZ && !QZ),
          deleteWaits: IZ.deleteWaits && !vZ && !QZ,
          note: ZZ
        }
      }
      if ("member" === rZ.baf2CoopRole) return {
        ...IZ,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: zN(!0, pZ ? fZ.switch : fZ.rename)
      };
      const qZ = rZ.baf2CoopManageHere;
      let zZ = null;
      var hZ;
      qZ || pZ ? CZ && vZ ? zZ = {
        key: `${ZN}islandsCoopDeleteMembers`
      } : CZ && QZ && (zZ = {
        key: `${ZN}islandsCoopKeepOwn`
      }) : zZ = {
        key: null !== (hZ = rZ.baf2CoopLeft) && void 0 !== hZ && hZ.length ? `${ZN}islandsCoopManageThereClaim` : `${ZN}islandsCoopManageThere`
      };
      return {
        ...IZ,
        rename: zN(!0, fZ.rename && qZ),
        delete: zN(!pZ, NZ.delete && !vZ && !QZ),
        deleteWaits: IZ.deleteWaits && !vZ && !QZ,
        people: "enabled",
        peopleLabel: "players",
        unshare: zN(qZ && pZ && !vZ, fZ.change),
        remove: qZ,
        note: zZ
      }
    }

    function JN(ZZ) {
      var fZ;
      const QZ = ZZ.baf2IslandCoop;
      if ("owner" !== (null === QZ || void 0 === QZ ? void 0 : QZ.baf2CoopRole) || void 0 !== QZ.baf2CoopState || null === (fZ = QZ.baf2CoopLeft) || void 0 === fZ || !fZ.length) return null;
      const aZ = ZZ.baf2IslandActive && QZ.baf2CoopManageHere;
      return {
        left: QZ.baf2CoopLeft,
        claim: aZ,
        goThere: !aZ && QZ.baf2CoopManageHere
      }
    }

    function cN(ZZ) {
      return ZZ.baf2CoopMembers.length >= ZZ.baf2CoopMax
    }

    function bN(ZZ, fZ, QZ) {
      return void 0 !== ZZ && fZ < ZZ.answer && QZ - ZZ.atMs < As.d
    }
    const AN = "buildAFactory2Game:";

    function WN(ZZ, fZ) {
      return {
        onKeyDown: QZ => {
          QZ.stopPropagation(), QZ.nativeEvent.isComposing || 229 === QZ.nativeEvent.keyCode || ("Enter" === QZ.key ? (QZ.preventDefault(), ZZ()) : "Escape" === QZ.key && (QZ.preventDefault(), fZ()))
        }
      }
    }

    function SN(ZZ) {
      return {
        onKeyDown: fZ => {
          "Escape" !== fZ.key || fZ.nativeEvent.isComposing || (fZ.preventDefault(), fZ.stopPropagation(), ZZ())
        }
      }
    }

    function LN(ZZ) {
      ZZ.currentTarget.select()
    }

    function eN(ZZ, fZ) {
      (0, aZ.useEffect)((() => {
        var QZ;
        ZZ && (null === (QZ = fZ.current) || void 0 === QZ || QZ.scrollIntoView({
          block: "nearest"
        }))
      }), [ZZ, fZ])
    }

    function MN(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null);
      return (0, aZ.useEffect)((() => {
        const fZ = document.querySelector(".UiRequests"),
          aZ = ZZ.current;
        if (!fZ || !aZ || "undefined" === typeof ResizeObserver) return;
        const sZ = () => {
          const ZZ = fZ.getBoundingClientRect(),
            sZ = aZ.getBoundingClientRect(),
            GZ = aZ.parentElement,
            pZ = GZ && parseFloat(getComputedStyle(GZ).paddingTop) || 0,
            yZ = function(ZZ, fZ, QZ, aZ) {
              if (!ZZ || ZZ.height <= 0 || ZZ.right <= fZ.left || ZZ.left >= fZ.right) return null;
              const sZ = Math.max(aZ, ZZ.bottom + 8);
              return {
                marginTop: Math.round(sZ - aZ),
                maxHeight: Math.max(0, Math.floor(QZ - sZ - aZ))
              }
            }(ZZ, sZ, window.innerHeight, pZ);
          QZ((ZZ => (null === ZZ || void 0 === ZZ ? void 0 : ZZ.marginTop) === (null === yZ || void 0 === yZ ? void 0 : yZ.marginTop) && (null === ZZ || void 0 === ZZ ? void 0 : ZZ.maxHeight) === (null === yZ || void 0 === yZ ? void 0 : yZ.maxHeight) ? ZZ : yZ))
        };
        sZ();
        const GZ = new ResizeObserver(sZ);
        return GZ.observe(fZ), window.addEventListener("resize", sZ), () => {
          GZ.disconnect(), window.removeEventListener("resize", sZ)
        }
      }), [ZZ]), fZ
    }

    function XN() {
      (0, aZ.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function dN(ZZ) {
      (0, aZ.useEffect)((() => {
        var fZ;
        null === (fZ = ZZ.current) || void 0 === fZ || fZ.focus()
      }), [ZZ])
    }

    function EN(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(Date.now);
      return (0, aZ.useEffect)((() => {
        const fZ = window.setInterval((() => {
          QZ(Date.now())
        }), ZZ);
        return () => {
          window.clearInterval(fZ)
        }
      }), [ZZ]), fZ
    }

    function tN(ZZ) {
      let {
        tier: fZ,
        t: QZ
      } = ZZ;
      const {
        kind: aZ,
        short: sZ
      } = qZ(fZ), GZ = KZ(fZ, vZ), pZ = QZ(`${AN}${GZ.key}`, {
        ...GZ.params,
        name: QZ(`${AN}${zZ(fZ).nameKey}`)
      });
      return (0, vG.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, vG.jsx)("span", {
          className: Is()("Baf2IslandTierPip", {
            Stage: "tier" !== aZ
          }),
          "aria-hidden": "true",
          children: sZ
        }), pZ]
      })
    }

    function iN(ZZ) {
      let {
        note: fZ,
        className: QZ,
        t: aZ
      } = ZZ;
      return (0, vG.jsx)("p", {
        className: Is()("Baf2IslandNote", QZ),
        children: qN(aZ, fZ.key, fZ.names, fZ.params)
      })
    }
    const HN = "buildAFactory2Game:";

    function PN(ZZ) {
      let {
        message: fZ,
        arrivedAtMs: QZ,
        close: sZ,
        leave: GZ
      } = ZZ;
      const pZ = Ap(),
        {
          t: yZ
        } = (0, us.J)(),
        rZ = EN(1e3),
        NZ = (0, aZ.useRef)(null);
      XN(), (0, aZ.useEffect)((() => {
        var ZZ;
        null === (ZZ = NZ.current) || void 0 === ZZ || ZZ.focus()
      }), []);
      const gZ = aN(QZ, fZ.baf2TransferInMs, rZ),
        IZ = QZ + fZ.baf2TransferInMs - 1e3,
        [CZ, KZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        const ZZ = window.setTimeout((() => {
          KZ(IZ)
        }), Math.max(0, IZ - Date.now()));
        return () => {
          window.clearTimeout(ZZ)
        }
      }), [IZ]);
      const vZ = CZ === IZ || rZ >= IZ,
        uZ = fZ.baf2TransferIsland,
        qZ = fZ.baf2TransferOwner;
      return (0, vG.jsx)(gp.e, {
        close: sZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vG.jsxs)("section", {
          ref: NZ,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === qZ ? qN(yZ, `${HN}islandsTransferOwn`, {
                  island: uZ
                }) : qN(yZ, `${HN}islandsTransfer`, {
                  island: uZ,
                  owner: qZ
                })
              }), (0, vG.jsx)("p", {
                children: vZ ? yZ(`${HN}islandsTransferNow`) : yZ(`${HN}islandsTransferIn`, {
                  time: CG(yZ, gZ)
                })
              })]
            }), (0, vG.jsx)(Ip.h, {
              ariaLabel: yZ(`${HN}islandsClose`),
              onClick: sZ
            })]
          }), !vZ && (0, vG.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, vG.jsx)("p", {
              className: "Baf2TransferNote",
              children: yZ(`${HN}islandsTransferNote`)
            }), (0, vG.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, vG.jsx)(Ip.d, {
                onClick: () => {
                  pZ.send(Qf, {
                    baf2CoopAction: "stay"
                  }), GZ()
                },
                children: yZ(`${HN}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var UN = QZ(1900),
      kN = QZ(1436),
      VN = QZ.n(kN);
    const DN = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const YN = "buildAFactory2Game:",
      ON = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function FN(ZZ, fZ, QZ) {
      return void 0 === fZ ? QZ : "string" === typeof fZ ? fZ : Array.isArray(fZ) ? fZ.map((fZ => "string" === typeof fZ ? fZ : "translationKey" in fZ ? ZZ(fZ.translationKey) : "")).join("") : ZZ(fZ.translationKey)
    }

    function TN(ZZ) {
      const fZ = {};
      for (const [QZ, aZ] of Object.entries(null !== ZZ && void 0 !== ZZ ? ZZ : {})) fZ[QZ] = aZ < 0 ? IG(aZ) : aZ.toLocaleString("en-US");
      return fZ
    }

    function RN(ZZ, fZ) {
      const QZ = fZ ? "touch" : "mouse";
      return {
        use: ZZ(`${YN}lookUse_${QZ}`),
        Use: ZZ(`${YN}lookUseStart_${QZ}`)
      }
    }
    const mN = (0, aZ.memo)((function(ZZ) {
      let {
        item: fZ
      } = ZZ;
      return (0, vG.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, vG.jsx)(zs.d, {
          itemName: fZ,
          amount: 0
        })
      })
    }));

    function lN(ZZ) {
      let {
        label: fZ,
        percent: QZ,
        progress: aZ
      } = ZZ;
      return (0, vG.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, vG.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${fZ}: ${aZ}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": QZ,
          children: (0, vG.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${QZ}%`
            }
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: aZ
        })]
      })
    }

    function xN(ZZ) {
      let {
        chips: fZ
      } = ZZ;
      return (0, vG.jsx)("span", {
        className: "Baf2QuestChips",
        children: fZ.map((ZZ => {
          let [fZ, QZ, aZ] = ZZ;
          const sZ = QZ >= aZ;
          return (0, vG.jsxs)("span", {
            className: Is()("Baf2QuestChip", {
              Met: sZ
            }),
            children: [(0, vG.jsx)(mN, {
              item: fZ
            }), (0, vG.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: sZ ? `\u2713${aZ}` : `${QZ}/${aZ}`
            })]
          }, fZ)
        }))
      })
    }

    function wN(ZZ, fZ) {
      const {
        key: QZ,
        params: aZ
      } = KZ(fZ, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ZZ(`${YN}${QZ}`, {
        ...aZ,
        name: ZZ(`${YN}${zZ(fZ).nameKey}`)
      })
    }

    function jN(ZZ) {
      let {
        core: fZ,
        t: QZ
      } = ZZ;
      const [aZ, sZ] = fZ, GZ = sZ > 0 ? Math.floor(100 * aZ / sZ) : 100;
      return (0, vG.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": QZ(`${YN}questCoreLabel`, {
          have: String(aZ),
          need: String(sZ)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": GZ,
        children: [(0, vG.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: QZ(`${YN}questCore`, {
            percent: String(GZ)
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, vG.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${GZ}%`
            }
          })
        })]
      })
    }

    function BN(ZZ) {
      let {
        rows: fZ,
        t: QZ
      } = ZZ;
      const aZ = fZ.filter((ZZ => ZZ.done)).length;
      return (0, vG.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": QZ(`${YN}questStepsProgress`, {
          done: String(aZ),
          total: String(fZ.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": fZ.length,
        "aria-valuenow": aZ,
        children: fZ.map((ZZ => (0, vG.jsx)("span", {
          className: Is()("Baf2QuestSegment", {
            Done: ZZ.done,
            Current: ZZ.current
          })
        }, ZZ.id)))
      })
    }
    const Zg = (0, aZ.memo)(Qg, fg);

    function fg(ZZ, fZ) {
      const QZ = QZ => ZZ.view.itemNames[QZ] === fZ.view.itemNames[QZ];
      return ZZ.t === fZ.t && ZZ.extra === fZ.extra && (null === ZZ.row.item || QZ(ZZ.row.item)) && ZZ.row.madeFor.every(QZ) && ZZ.row.also.every(QZ) && VN()(ZZ.row, fZ.row)
    }

    function Qg(ZZ) {
      let {
        row: fZ,
        view: QZ,
        t: aZ,
        extra: sZ
      } = ZZ;
      const {
        isTouchScreen: GZ
      } = (0, ps.p)(["isTouchScreen"]), pZ = fZ.item ? function(ZZ, fZ, QZ) {
        return 1 !== QZ && DN.has(ZZ) ? vs(fZ) : null
      }(fZ.key, fZ.item, fZ.total) : null, yZ = pZ ? aZ(pZ) : fZ.item ? FN(aZ, QZ.itemNames[fZ.item], fZ.item) : "", rZ = fZ.also.map((ZZ => FN(aZ, QZ.itemNames[ZZ], ZZ))), NZ = rZ.join(", "), gZ = function(ZZ, fZ) {
        var QZ;
        return fZ.length < 2 ? null !== (QZ = fZ[0]) && void 0 !== QZ ? QZ : "" : ZZ(`${YN}listAnd`, {
          rest: fZ.slice(0, -1).join(ZZ(`${YN}listComma`)),
          last: fZ[fZ.length - 1]
        })
      }(aZ, [yZ, ...rZ]), IZ = aZ(`${YN}${fZ.key}`, {
        ...RN(aZ, GZ),
        ...TN(fZ.params),
        item: yZ,
        also: NZ,
        itemList: gZ,
        total: String(fZ.total)
      }), [CZ, ...KZ] = IZ.split("\n"), vZ = fZ.total > 1 && !fZ.done && !fZ.away;
      return (0, vG.jsxs)("li", {
        className: Is()("Baf2QuestStep", {
          Done: fZ.done,
          Current: fZ.current,
          JustFinished: fZ.justFinished,
          Away: fZ.away
        }),
        children: [!fZ.done && null !== fZ.item && (0, vG.jsx)(mN, {
          item: fZ.item
        }), (fZ.done || null === fZ.item) && (0, vG.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: fZ.done ? "\u2713" : "\u25cb"
        }), (0, vG.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vG.jsx)("strong", {
            children: CZ
          }), KZ.length > 0 && (0, vG.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: KZ.join(" ")
          }), !fZ.done && fZ.madeFor.length > 0 && (0, vG.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: aZ("buildAFactory2Game:questRowFor", {
              items: fZ.madeFor.map((ZZ => FN(aZ, QZ.itemNames[ZZ], ZZ))).join(" \u2192 ")
            })
          }), vZ && (0, vG.jsx)(lN, {
            label: CZ,
            percent: Math.round(100 * fZ.amount / fZ.total),
            progress: `${fZ.amount.toLocaleString("en-US")}/${fZ.total.toLocaleString("en-US")}`
          }), !fZ.done && !fZ.away && fZ.chips && fZ.chips.length > 0 && (0, vG.jsx)(xN, {
            chips: fZ.chips
          }), sZ]
        })]
      })
    }
    const ag = "buildAFactory2Game:",
      sg = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Gg = {
        on: `${ag}tutorialButtonOn`,
        hud: `${ag}tutorialButtonHud`,
        off: `${ag}tutorialButtonOff`
      },
      pg = {
        on: `${ag}tutorialPickedOn`,
        hud: `${ag}tutorialPickedHud`,
        off: `${ag}tutorialPickedOff`
      };
    class yg {
      constructor(ZZ, fZ, QZ) {
        this.requests = ZZ, this.quests = fZ, this.toasts = QZ
      }
      next() {
        const ZZ = function(ZZ) {
            return eZ[(eZ.indexOf(ZZ) + 1) % eZ.length]
          }(this.quests.get().tutorial),
          fZ = this.quests.setTutorial(ZZ);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ZZ,
          baf2TutorialSeq: fZ
        }), this.toasts.show({
          baf2ToastText: [(0, YZ.ed)({
            translationKey: pg[ZZ]
          }, YZ.t.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function rg(ZZ, fZ) {
      let [QZ, aZ] = fZ;
      return ZZ(`${YN}${QZ}`, TN(aZ))
    }

    function Ng(ZZ) {
      let [fZ, QZ] = ZZ;
      return fZ + JSON.stringify(QZ)
    }

    function gg(ZZ) {
      let {
        goal: fZ,
        t: QZ
      } = ZZ;
      return fZ ? (0, vG.jsx)("span", {
        className: "Baf2BookGoal",
        children: QZ(`${YN}${fZ}`)
      }) : null
    }

    function Ig(ZZ) {
      let {
        view: fZ,
        t: QZ
      } = ZZ;
      if (!fZ.name) return null;
      const aZ = Es(fZ.rows);
      return (0, vG.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, vG.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: QZ(`${YN}currentQuest`)
        }), (0, vG.jsx)("strong", {
          className: "Baf2BookTitle",
          children: rg(QZ, fZ.name)
        }), (0, vG.jsx)(gg, {
          goal: fZ.goal,
          t: QZ
        }), aZ.length > 1 && (0, vG.jsx)(BN, {
          rows: aZ,
          t: QZ
        }), (0, vG.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: fZ.rows.map((ZZ => (0, vG.jsx)(Zg, {
            row: ZZ,
            view: fZ,
            t: QZ
          }, ZZ.id)))
        }), fZ.reward && (0, vG.jsxs)("span", {
          className: "Baf2BookReward",
          children: [QZ(`${YN}questReward`), (0, vG.jsx)(mN, {
            item: fZ.reward
          }), FN(QZ, fZ.itemNames[fZ.reward], fZ.reward)]
        })]
      })
    }

    function Cg(ZZ) {
      let {
        quest: fZ,
        upcoming: QZ,
        t: aZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        className: Is()("Baf2BookQuest", {
          Done: fZ[3],
          Upcoming: QZ
        }),
        children: [(0, vG.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: fZ[3] ? "\u2713" : "\u25cb"
        }), (0, vG.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, vG.jsx)("strong", {
            className: "Baf2BookTitle",
            children: rg(aZ, fZ)
          }), (0, vG.jsx)(gg, {
            goal: fZ[2],
            t: aZ
          })]
        })]
      })
    }

    function Kg(ZZ) {
      let {
        done: fZ,
        total: QZ,
        t: aZ
      } = ZZ;
      const sZ = QZ > 0 ? Math.round(100 * fZ / QZ) : 0,
        GZ = aZ(`${YN}questBookChapterProgress`, {
          done: String(fZ),
          total: String(QZ)
        });
      return (0, vG.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, vG.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": GZ,
          "aria-valuemin": 0,
          "aria-valuemax": QZ,
          "aria-valuenow": fZ,
          children: (0, vG.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${sZ}%`
            }
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2BookProgressText",
          children: GZ
        })]
      })
    }

    function vg(ZZ) {
      let {
        view: fZ,
        tier: QZ,
        quests: aZ,
        t: sZ
      } = ZZ;
      const GZ = QZ === fZ.tier,
        pZ = (null !== aZ && void 0 !== aZ ? aZ : []).filter((ZZ => !ZZ[4])),
        yZ = (null !== aZ && void 0 !== aZ ? aZ : []).filter((ZZ => ZZ[4])),
        rZ = pZ.filter((ZZ => ZZ[3])).length,
        NZ = GZ && fZ.name ? Ng(fZ.name) : null,
        gZ = pZ.findIndex((ZZ => !ZZ[3] && Ng(ZZ) === NZ));
      return (0, vG.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, vG.jsx)("h3", {
            children: wN(sZ, QZ)
          }), pZ.length > 0 && (0, vG.jsx)(Kg, {
            done: rZ,
            total: pZ.length,
            t: sZ
          }), GZ && fZ.core && (0, vG.jsx)(jN, {
            core: fZ.core,
            t: sZ
          })]
        }), (0, vG.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === aZ && GZ && (0, vG.jsx)(Ig, {
            view: fZ,
            t: sZ
          }), pZ.map(((ZZ, QZ) => QZ === gZ ? (0, vG.jsx)(Ig, {
            view: fZ,
            t: sZ
          }, Ng(ZZ)) : (0, vG.jsx)(Cg, {
            quest: ZZ,
            upcoming: !ZZ[3],
            t: sZ
          }, Ng(ZZ))))]
        }), GZ && fZ.side && (0, vG.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, vG.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: sZ(`${YN}questSide`)
          }), (0, vG.jsx)("strong", {
            className: "Baf2BookTitle",
            children: rg(sZ, fZ.side.name)
          }), (0, vG.jsx)(gg, {
            goal: fZ.side.goal,
            t: sZ
          }), (0, vG.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, vG.jsx)(Zg, {
              row: fZ.side.row,
              view: fZ,
              t: sZ
            })
          })]
        }), yZ.length > 0 && (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: sZ(`${YN}questBookSidesDone`)
          }), (0, vG.jsx)("ol", {
            className: "Baf2BookQuests",
            children: yZ.map((ZZ => (0, vG.jsx)(Cg, {
              quest: ZZ,
              upcoming: !1,
              t: sZ
            }, Ng(ZZ))))
          })]
        })]
      })
    }

    function ug(ZZ) {
      var fZ, QZ, GZ;
      let {
        store: pZ,
        tutorial: yZ,
        close: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, us.J)(), IZ = (0, UN.k)(Ws, pZ.get()), CZ = null !== (fZ = IZ.tier) && void 0 !== fZ ? fZ : 1, [KZ, vZ] = (0, aZ.useState)(null), zZ = (null === KZ || void 0 === KZ ? void 0 : KZ.at) === CZ ? KZ.tier : CZ, hZ = (0, aZ.useRef)(null), oZ = null !== IZ.chapters;
      (0, aZ.useEffect)((() => {
        var ZZ;
        hZ.current && (hZ.current.scrollTop = 0);
        const fZ = null === (ZZ = hZ.current) || void 0 === ZZ ? void 0 : ZZ.querySelector(".Baf2BookQuest.Current");
        if (hZ.current && fZ) {
          const ZZ = fZ.getBoundingClientRect().bottom - hZ.current.getBoundingClientRect().bottom;
          ZZ > 0 && (hZ.current.scrollTop += Math.min(ZZ, fZ.getBoundingClientRect().top - hZ.current.getBoundingClientRect().top))
        }
      }), [zZ, oZ]);
      const nZ = null === (QZ = IZ.chapters) || void 0 === QZ ? void 0 : QZ.find((ZZ => {
        let [fZ] = ZZ;
        return fZ === zZ
      }));
      return (0, vG.jsx)(gp.e, {
        close: rZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: ON,
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: NZ(`${YN}questBookTitle`)
            }), (0, vG.jsx)(Ip.k, {
              className: "Baf2BookTutorialButton",
              disabled: !IZ.tutorialKnown,
              ariaLabel: NZ(Gg[IZ.tutorial]),
              title: NZ(Gg[IZ.tutorial]),
              onClick: () => {
                yZ.next()
              },
              children: (0, vG.jsx)(qs.d, {
                name: sg[IZ.tutorial]
              })
            }), (0, vG.jsx)(Ip.h, {
              onClick: rZ
            })]
          }), (0, vG.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": NZ(`${YN}questBookChapters`),
            "data-pad-initial-area": !0,
            children: sZ.slice(0, gZ()).map(((ZZ, fZ) => {
              const QZ = fZ + 1,
                {
                  kind: aZ,
                  short: sZ
                } = qZ(QZ),
                GZ = uZ(QZ, CZ),
                pZ = GZ ? NZ(`${YN}coreAtomicHidden`) : wN(NZ, QZ);
              return (0, vG.jsx)("li", {
                children: (0, vG.jsx)("button", {
                  type: "button",
                  className: Is()({
                    Stage: "tier" !== aZ,
                    Atomic: "atomic" === aZ,
                    Current: QZ === CZ,
                    Selected: QZ === zZ
                  }),
                  disabled: QZ > CZ,
                  "aria-pressed": QZ === zZ,
                  "aria-label": pZ,
                  title: GZ ? void 0 : pZ,
                  onClick: () => {
                    vZ({
                      tier: QZ,
                      at: CZ
                    })
                  },
                  children: GZ ? "?" : sZ
                })
              }, ZZ.nameKey)
            }))
          }), (0, vG.jsxs)("div", {
            ref: hZ,
            className: "Baf2BookBody",
            children: [Xs(IZ) && zZ === CZ && (0, vG.jsx)("p", {
              className: "Baf2BookEmpty",
              children: NZ(`${YN}questBookAllDone`)
            }), (0, vG.jsx)(vg, {
              view: IZ,
              tier: zZ,
              quests: null !== (GZ = null === nZ || void 0 === nZ ? void 0 : nZ[1]) && void 0 !== GZ ? GZ : null,
              t: NZ
            })]
          })]
        })
      })
    }
    const qg = "buildAFactory2Game:";

    function zg(ZZ) {
      let {
        tiers: fZ,
        from: QZ,
        tier: aZ,
        shown: sZ,
        cv: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), yZ = fZ.map(((ZZ, fZ) => {
        const yZ = QZ + fZ,
          {
            kind: rZ,
            short: NZ
          } = qZ(yZ),
          gZ = uZ(yZ, aZ);
        return (0, vG.jsx)("li", {
          children: (0, vG.jsx)("button", {
            type: "button",
            className: Is()({
              Stage: "tier" !== rZ,
              Silhouette: gZ,
              Reached: yZ <= aZ,
              Current: yZ === aZ,
              Next: yZ === aZ + 1,
              Selected: yZ === sZ
            }),
            disabled: gZ,
            "aria-pressed": yZ === sZ,
            "aria-label": gZ ? pZ(`${qg}coreAtomicHidden`) : void 0,
            title: gZ ? void 0 : pZ(`${qg}${ZZ.nameKey}`),
            onClick: () => {
              GZ(yZ)
            },
            children: gZ ? "?" : NZ
          })
        }, ZZ.nameKey)
      }));
      return (0, vG.jsx)(vG.Fragment, {
        children: yZ
      })
    }

    function hg(ZZ) {
      let {
        id: fZ,
        label: QZ,
        tiers: aZ,
        from: sZ,
        ...GZ
      } = ZZ;
      return (0, vG.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, vG.jsx)("span", {
          id: fZ,
          className: "Baf2CoreLadderLabel",
          children: QZ
        }), (0, vG.jsx)("ol", {
          "aria-labelledby": fZ,
          children: (0, vG.jsx)(zg, {
            ...GZ,
            tiers: aZ,
            from: sZ
          })
        })]
      })
    }

    function og(ZZ) {
      const {
        t: fZ
      } = (0, us.J)(), QZ = sZ.findIndex((ZZ => void 0 !== ZZ.stage)), aZ = sZ.findIndex((ZZ => void 0 !== ZZ.reactorTier)), GZ = QZ < 0 ? sZ : sZ.slice(0, QZ), pZ = QZ < 0 ? [] : sZ.slice(QZ, aZ < 0 ? void 0 : aZ), rZ = aZ < 0 || !yZ() ? [] : sZ.slice(aZ);
      return (0, vG.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, vG.jsx)(hg, {
          ...ZZ,
          id: "baf2CoreTiersLabel",
          label: fZ(`${qg}coreTiersLabel`),
          tiers: GZ,
          from: 1
        }), pZ.length > 0 && (0, vG.jsx)(hg, {
          ...ZZ,
          id: "baf2CoreStagesLabel",
          label: fZ(`${qg}coreStagesLabel`),
          tiers: pZ,
          from: QZ + 1
        }), rZ.length > 0 && (0, vG.jsx)(hg, {
          ...ZZ,
          id: "baf2CoreAtomicLabel",
          label: fZ(`${qg}coreAtomicLabel`),
          tiers: rZ,
          from: aZ + 1
        })]
      })
    }
    const ng = "buildAFactory2Game:";

    function Jg(ZZ) {
      let {
        item: fZ,
        itemNames: QZ,
        children: aZ
      } = ZZ;
      return (0, vG.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vG.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vG.jsx)(hs.c, {
          text: QZ[fZ]
        }), aZ]
      })
    }

    function cg(ZZ) {
      const fZ = new Map;
      for (const {
          block: aZ
        }
        of ZZ.newDeposits) {
        var QZ;
        fZ.set(aZ, (null !== (QZ = fZ.get(aZ)) && void 0 !== QZ ? QZ : 0) + 1)
      }
      return [...fZ]
    }

    function bg(ZZ) {
      let {
        value: fZ,
        label: QZ,
        more: aZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        children: [(0, vG.jsx)("strong", {
          children: fZ
        }), (0, vG.jsx)("span", {
          children: QZ
        }), aZ > 0 && (0, vG.jsxs)("em", {
          children: ["+", aZ]
        })]
      })
    }

    function Ag(ZZ) {
      let {
        items: fZ,
        itemNames: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), [GZ, pZ] = (0, aZ.useState)(null), yZ = null !== GZ && fZ.includes(GZ) ? GZ : null;
      return (0, vG.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, vG.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: sZ(`${ng}coreRewardUnlocks`)
        }), (0, vG.jsx)("ul", {
          children: fZ.map((ZZ => (0, vG.jsx)("li", {
            children: (0, vG.jsx)("button", {
              type: "button",
              className: Is()("Baf2PanelIcon", {
                Picked: ZZ === yZ
              }),
              title: (0, Rs.g)(sZ, ZZ),
              "aria-label": (0, Rs.g)(sZ, ZZ),
              "aria-pressed": ZZ === yZ,
              onClick: () => {
                pZ(ZZ === yZ ? null : ZZ)
              },
              children: (0, vG.jsx)(zs.d, {
                itemName: ZZ,
                amount: 0
              })
            })
          }, ZZ)))
        }), (0, vG.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== yZ && (0, vG.jsxs)(vG.Fragment, {
            children: [(0, vG.jsx)(hs.c, {
              text: QZ[yZ]
            }), " \xb7 ", (0, vG.jsx)(hs.c, {
              text: QZ[SZ(yZ)]
            })]
          }), null === yZ && sZ(`${ng}coreRecipeTap`)]
        })]
      })
    }

    function Wg(ZZ) {
      var fZ, QZ;
      let {
        def: aZ,
        tier: sZ,
        itemNames: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), yZ = sZ > 1 ? zZ(sZ - 1) : void 0, rZ = Math.round(2 * aZ.islandRadius), NZ = yZ ? Math.round(2 * yZ.islandRadius) : rZ, gZ = sZ >= 3 ? Ka(sZ) : null;
      return (0, vG.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, vG.jsxs)("ul", {
          className: Is()("Baf2CoreStats", {
            Four: null !== gZ
          }),
          children: [(0, vG.jsx)(bg, {
            value: `${rZ}\xd7${rZ}`,
            label: pZ(`${ng}coreStatIsland`),
            more: rZ - NZ
          }), (0, vG.jsx)(bg, {
            value: String(aZ.machineAllowance),
            label: pZ(`${ng}coreStatMachines`),
            more: aZ.machineAllowance - (null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.machineAllowance) && void 0 !== fZ ? fZ : aZ.machineAllowance)
          }), (0, vG.jsx)(bg, {
            value: String(aZ.beltAllowance),
            label: pZ(`${ng}coreStatBelts`),
            more: aZ.beltAllowance - (null !== (QZ = null === yZ || void 0 === yZ ? void 0 : yZ.beltAllowance) && void 0 !== QZ ? QZ : aZ.beltAllowance)
          }), null !== gZ && (0, vG.jsx)(bg, {
            value: String(gZ),
            label: pZ(`${ng}coreStatStorage`),
            more: gZ - (yZ ? Ka(sZ - 1) : gZ)
          })]
        }), aZ.reward && (0, vG.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vG.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pZ(`${ng}coreRewardItem`)
          }), (0, vG.jsx)(Jg, {
            item: aZ.reward,
            itemNames: GZ
          })]
        }), aZ.newDeposits.length > 0 && (0, vG.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, vG.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: pZ(aZ.newDeposits.length > 1 ? `${ng}coreRewardDeposits` : `${ng}coreRewardDeposit`)
          }), cg(aZ).map((ZZ => {
            let [fZ, QZ] = ZZ;
            return (0, vG.jsx)(Jg, {
              item: fZ,
              itemNames: GZ,
              children: QZ > 1 && ` \xd7${QZ}`
            }, fZ)
          }))]
        }), aZ.unlocks.length > 0 && (0, vG.jsx)(Ag, {
          items: aZ.unlocks,
          itemNames: GZ
        }), (0, vG.jsx)(Sg, {
          tier: sZ
        })]
      })
    }

    function Sg(ZZ) {
      let {
        tier: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), aZ = Qs[fZ];
      if (!aZ) return null;
      const sZ = fs(fZ, 0, 0).barrierMax !== fs(fZ - 1, 0, 0).barrierMax;
      return (0, vG.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, vG.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: sZ ? la.Chestplate : ma,
            amount: 0
          })
        }), QZ(`${ng}gearPerkLine`, {
          perk: QZ(`${ng}${aZ}`)
        })]
      })
    }

    function Lg(ZZ, fZ) {
      return null === ZZ ? fZ : ZZ.value
    }

    function eg(ZZ, fZ, QZ, aZ) {
      return null === ZZ || QZ - ZZ.atMs >= aZ ? null : Object.is(ZZ.value, fZ) ? ZZ.armed ? null : ZZ : ZZ.armed ? ZZ : {
        ...ZZ,
        armed: !0
      }
    }

    function Mg(ZZ, fZ) {
      const QZ = fZ.filter((fZ => {
        var QZ;
        return !1 !== (null === (QZ = ZZ.get(fZ)) || void 0 === QZ ? void 0 : QZ.value)
      }));
      for (const [aZ, sZ] of ZZ) sZ.value && !fZ.includes(aZ) && QZ.push(aZ);
      return QZ
    }

    function Xg(ZZ, fZ) {
      const [QZ, sZ] = (0, aZ.useState)((() => new Map)), GZ = () => {
        sZ((fZ => function(ZZ, fZ, QZ, aZ) {
          var sZ;
          let GZ = null;
          for (const [pZ, yZ] of ZZ) {
            const sZ = eg(yZ, fZ(pZ), QZ, aZ);
            sZ !== yZ && (GZ ??= new Map(ZZ), null === sZ ? GZ.delete(pZ) : GZ.set(pZ, sZ))
          }
          return null !== (sZ = GZ) && void 0 !== sZ ? sZ : ZZ
        }(fZ, ZZ, Date.now(), As.d)))
      };
      (0, aZ.useEffect)((() => {
        GZ()
      }), [fZ]), (0, aZ.useEffect)((() => {
        if (0 === QZ.size) return;
        const ZZ = Math.min(...[...QZ.values()].map((ZZ => ZZ.atMs))),
          fZ = setTimeout(GZ, Math.max(0, ZZ + As.d - Date.now()) + 1);
        return () => {
          clearTimeout(fZ)
        }
      }), [QZ, fZ]);
      return [QZ, (fZ, QZ) => {
        sZ((aZ => {
          const sZ = new Map(aZ);
          return sZ.set(fZ, function(ZZ, fZ, QZ) {
            return {
              value: ZZ,
              atMs: QZ,
              armed: !Object.is(ZZ, fZ)
            }
          }(QZ, ZZ(fZ), Date.now())), sZ
        }))
      }]
    }
    const dg = "buildAFactory2Game:";

    function Eg(ZZ) {
      let {
        message: fZ,
        itemNames: QZ
      } = ZZ;
      const sZ = Ap(),
        {
          t: GZ
        } = (0, us.J)(),
        [pZ, yZ] = (0, aZ.useState)(!1),
        [rZ, NZ] = function(ZZ) {
          const [fZ, QZ] = Xg((fZ => ZZ.includes(fZ)), ZZ);
          return [Mg(fZ, ZZ), QZ]
        }(fZ.baf2CoreBankPaused),
        gZ = new Set(rZ),
        IZ = [...fZ.baf2CoreBanked];
      for (const aZ of gZ) IZ.some((ZZ => {
        let [fZ] = ZZ;
        return fZ === aZ
      })) || IZ.push([aZ, 0]);
      return 0 === IZ.length ? null : (0, vG.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, vG.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": pZ,
          onClick: () => {
            yZ(!pZ)
          },
          children: [(0, vG.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: GZ(`${dg}coreBankedLater`)
          }), (0, vG.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: IZ.map((ZZ => {
              let [fZ, QZ] = ZZ;
              const aZ = gZ.has(fZ);
              return (0, vG.jsxs)("span", {
                className: Is()({
                  Paused: aZ
                }),
                title: aZ ? GZ(`${dg}coreBankPausedTag`) : void 0,
                children: [(0, vG.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, vG.jsx)(zs.d, {
                    itemName: fZ,
                    amount: 0
                  })
                }), QZ, aZ && (0, vG.jsx)(qs.d, {
                  name: "pause"
                })]
              }, fZ)
            }))
          }), (0, vG.jsx)(qs.d, {
            name: pZ ? "angle-up" : "angle-down"
          })]
        }), pZ && (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)("ul", {
            children: IZ.map((ZZ => {
              let [fZ, aZ] = ZZ;
              const pZ = gZ.has(fZ);
              return (0, vG.jsxs)("li", {
                children: [(0, vG.jsxs)(Jg, {
                  item: fZ,
                  itemNames: QZ,
                  children: [(0, vG.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: aZ
                  }), pZ && (0, vG.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: GZ(`${dg}coreBankPausedTag`)
                  })]
                }), (0, vG.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, vG.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === aZ,
                    onClick: () => {
                      sZ.send(oZ, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: fZ,
                        baf2CoreAmount: aZ
                      })
                    },
                    children: GZ(`${dg}coreTake`)
                  }), (0, vG.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      sZ.send(oZ, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: fZ
                      }), NZ(fZ, !pZ)
                    },
                    children: GZ(pZ ? `${dg}coreBankResume` : `${dg}coreBankStop`)
                  })]
                })]
              }, fZ)
            }))
          }), (0, vG.jsx)("p", {
            className: "Baf2CoreHint",
            children: GZ(`${dg}coreBankNote`)
          })]
        })]
      })
    }
    const tg = "buildAFactory2Game:";

    function ig(ZZ) {
      const fZ = Math.max(0, Math.floor(ZZ));
      return `${Math.floor(fZ/60)}:${String(fZ%60).padStart(2,"0")}`
    }

    function Hg(ZZ) {
      let {
        item: fZ
      } = ZZ;
      return (0, vG.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, vG.jsx)(zs.d, {
          itemName: fZ,
          amount: 0
        })
      })
    }

    function Pg() {
      return (0, vG.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, vG.jsx)(qs.d, {
          name: "bolt"
        })
      })
    }

    function Ug(ZZ) {
      let {
        charge: fZ,
        hint: QZ,
        itemNames: aZ
      } = ZZ;
      const sZ = Ap(),
        {
          t: GZ
        } = (0, us.J)(),
        [pZ, yZ, rZ, NZ, gZ, IZ, CZ] = fZ,
        [KZ, vZ] = function(ZZ) {
          var fZ;
          const [QZ, aZ] = Xg((() => ZZ), ZZ);
          return [Lg(null !== (fZ = QZ.get("")) && void 0 !== fZ ? fZ : null, ZZ), ZZ => {
            aZ("", ZZ)
          }]
        }(CZ),
        uZ = KZ === CZ ? IZ : !KZ,
        qZ = NZ >= gZ,
        zZ = pZ.find((ZZ => {
          let [, fZ, QZ] = ZZ;
          return QZ < .9 * fZ
        }));
      let hZ = `${tg}coreChargeWaiting`,
        nZ = {};
      return qZ ? hZ = `${tg}coreChargeDone` : KZ ? hZ = `${tg}coreChargeStopped` : uZ && QZ ? (hZ = `${tg}${QZ[0]}`, nZ = {
        item: (0, Rs.g)(GZ, QZ[1])
      }) : uZ && zZ ? (hZ = `${tg}coreChargeShort`, nZ = {
        item: (0, Rs.g)(GZ, zZ[0])
      }) : uZ && yZ > 0 && !rZ ? hZ = `${tg}coreChargePower` : uZ && (hZ = `${tg}coreChargeRunning`), (0, vG.jsxs)("div", {
        className: Is()("Baf2CoreCharge", {
          Waiting: !uZ && !qZ,
          Done: qZ
        }),
        children: [(0, vG.jsxs)("h4", {
          children: [GZ(`${tg}coreChargeTitle`), (0, vG.jsx)("span", {
            children: GZ(`${tg}coreChargeProgress`, {
              done: ig(NZ),
              need: ig(gZ)
            })
          })]
        }), (0, vG.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, vG.jsx)("div", {
            style: {
              width: 100 * Math.min(NZ, gZ) / gZ + "%"
            }
          })
        }), (0, vG.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [pZ.map((ZZ => {
            var fZ;
            let [QZ, sZ, pZ] = ZZ;
            const yZ = pZ >= .9 * sZ;
            return (0, vG.jsxs)("li", {
              className: Is()({
                Done: yZ,
                Short: uZ && !yZ
              }),
              children: [(0, vG.jsx)(Hg, {
                item: QZ
              }), (0, vG.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, vG.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vG.jsx)(hs.c, {
                    text: null !== (fZ = aZ[QZ]) && void 0 !== fZ ? fZ : QZ
                  }), (0, vG.jsx)("span", {
                    children: GZ(`${tg}coreChargeItem`, {
                      now: String(pZ),
                      need: String(sZ)
                    })
                  })]
                }), (0, vG.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, vG.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*pZ/sZ)}%`
                    }
                  })
                })]
              })]
            }, QZ)
          })), yZ > 0 && (0, vG.jsxs)("li", {
            className: Is()("Baf2CoreChargePower", {
              Short: uZ && !rZ
            }),
            children: [(0, vG.jsx)(Pg, {}), (0, vG.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vG.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vG.jsx)("span", {
                  children: GZ(`${tg}coreChargePowerRow`, {
                    power: sf(yZ)
                  })
                })
              })
            })]
          })]
        }), (0, vG.jsx)("p", {
          className: "Baf2CoreHint",
          children: GZ(hZ, nZ)
        }), !qZ && (uZ || KZ) && (0, vG.jsx)("button", {
          type: "button",
          className: Is()("Baf2CoreChargeToggle", {
            Stopped: KZ
          }),
          onClick: () => {
            sZ.send(oZ, {
              baf2CoreAction: "chargePause"
            }), vZ(!KZ)
          },
          children: GZ(KZ ? `${tg}coreChargeRestart` : `${tg}coreChargeStop`)
        })]
      })
    }

    function kg(ZZ) {
      let {
        charge: fZ,
        reached: QZ,
        itemNames: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)();
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2CoreCharge", {
          Done: QZ
        }),
        children: [(0, vG.jsxs)("h4", {
          children: [sZ(`${tg}coreChargeTitle`), (0, vG.jsx)("span", {
            children: sZ(`${tg}coreChargeSpecTime`, {
              time: ig(fZ.seconds)
            })
          })]
        }), (0, vG.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [fZ.items.map((ZZ => {
            var fZ;
            let {
              item: GZ,
              amount: pZ
            } = ZZ;
            return (0, vG.jsxs)("li", {
              className: Is()({
                Done: QZ
              }),
              children: [(0, vG.jsx)(Hg, {
                item: GZ
              }), (0, vG.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, vG.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, vG.jsx)(hs.c, {
                    text: null !== (fZ = aZ[GZ]) && void 0 !== fZ ? fZ : GZ
                  }), (0, vG.jsx)("span", {
                    children: sZ(`${tg}coreChargeSpecItem`, {
                      need: String(pZ)
                    })
                  })]
                })
              })]
            }, GZ)
          })), fZ.powerPerS > 0 && (0, vG.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, vG.jsx)(Pg, {}), (0, vG.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, vG.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, vG.jsx)("span", {
                  children: sZ(`${tg}coreChargePowerRow`, {
                    power: sf(fZ.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Vg = "buildAFactory2Game:";

    function Dg(ZZ) {
      let {
        def: fZ,
        reached: QZ,
        banked: aZ,
        itemNames: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)();
      return (0, vG.jsx)("ul", {
        className: "Baf2CoreCost",
        children: fZ.cost.map((ZZ => {
          let {
            item: fZ,
            amount: pZ
          } = ZZ;
          const yZ = QZ ? 0 : aZ(fZ);
          return (0, vG.jsx)("li", {
            children: (0, vG.jsx)(Jg, {
              item: fZ,
              itemNames: sZ,
              children: (0, vG.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: yZ > 0 ? GZ(`${Vg}coreBankedFor`, {
                  amount: String(yZ),
                  total: String(pZ)
                }) : `\xd7${pZ}`
              })
            })
          }, fZ)
        }))
      })
    }

    function Yg(ZZ, fZ) {
      if (fZ >= gZ()) return ZZ(`${Vg}coreMaxTier`);
      const QZ = NZ[fZ + 1];
      return QZ && !QZ.startsWith("upgradeCore") ? ZZ(`${Vg}coreGateQuest`, {
        quest: ZZ(`${Vg}quest_${QZ}`)
      }) : ZZ(`${Vg}coreGateClosed`)
    }

    function Og() {
      const {
        t: ZZ
      } = (0, us.J)(), fZ = Ap(), QZ = (0, aZ.useRef)(null), sZ = (0, aZ.useRef)(Date.now());
      return eN(!0, QZ), (0, vG.jsx)("div", {
        ref: QZ,
        className: "Baf2CoreGrow",
        children: (0, vG.jsx)(Ip.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - sZ.current >= 600 && fZ.send(oZ, {
              baf2CoreAction: "submit"
            })
          },
          children: ZZ(`${Vg}coreGrow`)
        })
      })
    }

    function Fg(ZZ) {
      let {
        message: fZ,
        itemNames: QZ,
        next: aZ
      } = ZZ;
      const sZ = Ap(),
        {
          t: GZ
        } = (0, us.J)(),
        pZ = fZ.baf2CoreTier,
        yZ = fZ.baf2CoreReady,
        rZ = fZ.baf2CoreNeeds.filter((ZZ => {
          let [, fZ, QZ, aZ] = ZZ;
          return aZ > 0 && fZ < QZ
        })),
        NZ = fZ.baf2CoreNeeds.every((ZZ => {
          let [, fZ, QZ] = ZZ;
          return fZ >= QZ
        })),
        gZ = fZ.baf2CoreKeep;
      return (0, vG.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [yZ && (0, vG.jsx)(Og, {}), (0, vG.jsx)("h3", {
            children: GZ(`${Vg}coreBring`)
          }), (0, vG.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: fZ.baf2CoreNeeds.map((ZZ => {
              let [fZ, aZ, pZ, yZ] = ZZ;
              return (0, vG.jsxs)("li", {
                className: Is()({
                  Done: aZ >= pZ
                }),
                children: [(0, vG.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, vG.jsx)(zs.d, {
                    itemName: fZ,
                    amount: 0
                  })
                }), (0, vG.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, vG.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, vG.jsx)(hs.c, {
                      text: QZ[fZ]
                    }), (0, vG.jsxs)("span", {
                      children: [aZ, "/", pZ]
                    })]
                  }), (0, vG.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, vG.jsx)("div", {
                      style: {
                        width: 100 * aZ / pZ + "%"
                      }
                    }), yZ > 0 && (0, vG.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * yZ / pZ + "%"
                      }
                    })]
                  })]
                }), yZ > 0 && aZ < pZ && (0, vG.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    sZ.send(oZ, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: fZ
                    })
                  },
                  children: GZ(`${Vg}coreDeposit`, {
                    amount: String(yZ)
                  })
                })]
              }, fZ)
            }))
          }), fZ.baf2CoreCharge && (0, vG.jsx)(Ug, {
            charge: fZ.baf2CoreCharge,
            hint: fZ.baf2CoreChargeHint,
            itemNames: QZ
          }), !yZ && rZ.length > 1 && (0, vG.jsx)(Ip.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              sZ.send(oZ, {
                baf2CoreAction: "submit"
              })
            },
            children: GZ(`${Vg}coreHandOver`)
          }), !yZ && void 0 !== gZ && (0, vG.jsx)("p", {
            className: "Baf2CoreHint",
            children: GZ(`${Vg}coreKeepRest`, {
              item: (0, Rs.g)(GZ, gZ)
            })
          }), !yZ && !NZ && 0 === rZ.length && void 0 === gZ && (0, vG.jsx)("p", {
            className: "Baf2CoreHint",
            children: GZ(`${Vg}coreNothingHeld`)
          }), (0, vG.jsx)(Eg, {
            message: fZ,
            itemNames: QZ
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vG.jsx)("h3", {
            children: GZ(`${Vg}coreRewards`)
          }), (0, vG.jsx)(Wg, {
            def: aZ,
            tier: pZ + 1,
            itemNames: QZ
          })]
        })]
      })
    }

    function Tg(ZZ) {
      let {
        message: fZ,
        itemNames: QZ,
        shown: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), GZ = fZ.baf2CoreTier, pZ = zZ(aZ), yZ = aZ <= GZ, rZ = new Map(fZ.baf2CoreBanked), NZ = !hZ(GZ, nZ(fZ)) && aZ === GZ;
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2CoreBody", {
          Locked: !yZ
        }),
        children: [(0, vG.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vG.jsx)("h3", {
            children: sZ(yZ ? `${Vg}coreItTook` : `${Vg}coreItNeeds`)
          }), 0 === pZ.cost.length && (0, vG.jsx)("p", {
            className: "Baf2CoreHint",
            children: sZ(`${Vg}coreTierStart`)
          }), pZ.cost.length > 0 && (0, vG.jsx)(Dg, {
            def: pZ,
            reached: yZ,
            banked: ZZ => {
              var fZ;
              return function(ZZ, fZ, QZ, aZ) {
                let sZ = ZZ;
                for (let pZ = fZ + 2; pZ <= QZ; pZ++) {
                  var GZ;
                  const ZZ = zZ(pZ).cost.find((ZZ => ZZ.item === aZ)),
                    fZ = Math.min(sZ, null !== (GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.amount) && void 0 !== GZ ? GZ : 0);
                  if (pZ === QZ) return fZ;
                  sZ -= fZ
                }
                return 0
              }(null !== (fZ = rZ.get(ZZ)) && void 0 !== fZ ? fZ : 0, GZ, aZ, ZZ)
            },
            itemNames: QZ
          }), pZ.charge && (0, vG.jsx)(kg, {
            charge: pZ.charge,
            reached: yZ,
            itemNames: QZ
          }), NZ && (0, vG.jsxs)(vG.Fragment, {
            children: [(0, vG.jsx)("p", {
              className: "Baf2CoreHint",
              children: Yg(sZ, GZ)
            }), (0, vG.jsx)(Eg, {
              message: fZ,
              itemNames: QZ
            })]
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, vG.jsx)("h3", {
            children: sZ(yZ ? `${Vg}coreGave` : `${Vg}coreLockedRewards`)
          }), (0, vG.jsx)(Wg, {
            def: pZ,
            tier: aZ,
            itemNames: QZ
          })]
        })]
      })
    }

    function Rg(ZZ, fZ) {
      const {
        key: QZ,
        params: aZ
      } = KZ(fZ - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ZZ(`${Vg}${QZ}`, aZ)
    }
    const mg = "buildAFactory2Game:",
      lg = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      xg = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function wg(ZZ) {
      let {
        view: fZ,
        close: QZ,
        askIslands: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), [pZ, yZ] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        if (!pZ) return;
        const ZZ = window.setTimeout((() => {
          yZ(!1)
        }), As.d);
        return () => {
          window.clearTimeout(ZZ)
        }
      }), [pZ]);
      const {
        message: rZ,
        itemNames: NZ
      } = fZ, gZ = rZ.baf2CoreTier, IZ = zZ(gZ), CZ = hZ(gZ, nZ(rZ)), [uZ, qZ] = rZ.baf2CoreMachines, [oZ, JZ] = rZ.baf2CoreBelts, cZ = rZ.baf2CoreStorage, bZ = rZ.baf2CoreReady, [AZ, WZ] = (0, aZ.useState)(null), SZ = (null === AZ || void 0 === AZ ? void 0 : AZ.at) === gZ && AZ.ready === bZ ? AZ.tier : CZ ? gZ + 1 : gZ;
      let LZ = "coreTierLocked";
      SZ <= gZ ? LZ = "coreTierReached" : SZ === gZ + 1 && (LZ = "coreTierNext");
      const eZ = GZ(`${mg}${zZ(SZ).nameKey}`),
        MZ = SZ === gZ + 1 ? CZ : null,
        XZ = KZ(SZ, {
          tier: LZ,
          stage: lg[LZ],
          atomic: xg[LZ]
        }),
        dZ = GZ(`${mg}${XZ.key}`, {
          ...XZ.params,
          name: eZ
        }),
        EZ = KZ(gZ, vZ),
        tZ = GZ(`${mg}${EZ.key}`, {
          ...EZ.params,
          name: GZ(`${mg}${IZ.nameKey}`)
        });
      return (0, vG.jsx)(gp.e, {
        close: QZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2CoreTitle",
                children: GZ(`${mg}coreTitle`)
              }), void 0 !== rZ.baf2CoreIslandName && (0, vG.jsx)("p", {
                className: "Baf2CoreIsland",
                children: rZ.baf2CoreIslandName
              }), (0, vG.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, vG.jsx)("span", {
                  children: tZ
                }), (0, vG.jsx)("span", {
                  className: Is()({
                    Full: uZ >= qZ
                  }),
                  children: GZ(`${mg}coreMachineCount`, {
                    amount: String(uZ),
                    total: String(qZ)
                  })
                }), (0, vG.jsx)("span", {
                  className: Is()({
                    Full: oZ >= JZ
                  }),
                  children: GZ(`${mg}coreBeltCount`, {
                    amount: String(oZ),
                    total: String(JZ)
                  })
                }), void 0 !== cZ && (0, vG.jsx)("span", {
                  className: Is()({
                    Full: cZ[0] >= cZ[1]
                  }),
                  children: GZ(`${mg}coreStorageCount`, {
                    amount: String(cZ[0]),
                    total: String(cZ[1])
                  })
                })]
              })]
            }), (0, vG.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [rZ.baf2CoreIslands && (0, vG.jsx)(Ip.d, {
                className: "Baf2CoreIslandsButton",
                disabled: pZ,
                onClick: () => {
                  yZ(!0), sZ()
                },
                children: GZ(`${mg}islandsOpenButton`)
              }), (0, vG.jsx)(Ip.h, {
                onClick: QZ
              })]
            })]
          }), (0, vG.jsx)(og, {
            tier: gZ,
            shown: SZ,
            cv: ZZ => {
              WZ({
                tier: ZZ,
                at: gZ,
                ready: bZ
              })
            }
          }), (0, vG.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [dZ, SZ > gZ + 1 && (0, vG.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: Rg(GZ, SZ)
            })]
          }), 6 === SZ && SZ > gZ && (0, vG.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: GZ(`${mg}coreStagesNote`)
          }), 11 === SZ && SZ > gZ && (0, vG.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: GZ(`${mg}coreAtomicNote`)
          }), MZ && (0, vG.jsx)(Fg, {
            message: rZ,
            itemNames: NZ,
            next: MZ
          }), !MZ && (0, vG.jsx)(Tg, {
            message: rZ,
            itemNames: NZ,
            shown: SZ
          })]
        })
      })
    }
    const jg = {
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
    const Bg = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: ws,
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

    function ZI(ZZ) {
      return ZZ.baf2DropCometOreOnly ? "dropCometOre" : ZZ.baf2DropCometIsotope ? "seed" === ZZ.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function fI(ZZ) {
      let {
        message: fZ,
        quests: QZ,
        close: sZ,
        leave: GZ
      } = ZZ;
      const pZ = Ap(),
        {
          t: yZ
        } = (0, us.J)(),
        rZ = (0, UN.k)(Ws, QZ.get()),
        NZ = function(ZZ) {
          var fZ;
          if (!MZ(ZZ.tutorial)) return null;
          const QZ = ZZ.rows.find((ZZ => ZZ.current)),
            aZ = QZ ? jg[QZ.key] : void 0;
          return null !== (fZ = null !== aZ && void 0 !== aZ ? aZ : ZZ.side ? jg[ZZ.side.row.key] : void 0) && void 0 !== fZ ? fZ : null
        }(rZ),
        gZ = null === rZ.tier || fG(rZ.tier),
        IZ = gZ ? Bg : Bg.filter((ZZ => {
          let {
            item: fZ
          } = ZZ;
          return fZ !== ws
        })),
        [CZ, KZ] = (0, aZ.useState)(null),
        vZ = null !== CZ && void 0 !== CZ ? CZ : !fZ.baf2DropFoundSalvage && gZ,
        uZ = fZ.baf2DropRuinDistance,
        qZ = fZ.baf2DropComet,
        zZ = fZ.baf2DropOldWorks,
        hZ = fZ.baf2DropGrove,
        oZ = function(ZZ) {
          return 2 + Number(void 0 !== ZZ.baf2DropComet) + Number(!!ZZ.baf2DropOwedComet || void 0 !== ZZ.baf2DropOwedWaitMinutes) + Number(void 0 !== ZZ.baf2DropDigDistance) + Number(void 0 !== ZZ.baf2DropOldWorks) + Number(void 0 !== ZZ.baf2DropGrove)
        }(fZ),
        nZ = ZZ => {
          pZ.send("baf2Drop", {
            baf2DropTo: ZZ
          }), GZ()
        };
      let JZ = yZ("buildAFactory2Game:dropRuinNone");
      if (null !== uZ) {
        let ZZ = fZ.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        fZ.baf2DropRuinOldWorks && (ZZ = "dropRuinOldWorks");
        const QZ = void 0 === fZ.baf2DropRuinCluster ? yZ("buildAFactory2Game:dropRuinOpen") : yZ("buildAFactory2Game:dropRuinCluster", {
          count: String(fZ.baf2DropRuinCluster)
        });
        JZ = `${yZ(`buildAFactory2Game:${ZZ}`,{distance:String(uZ)})} ${QZ}`
      }
      let cZ = yZ("buildAFactory2Game:dropBelowDescription");
      void 0 !== fZ.baf2DropBelowLook && (cZ = yZ("buildAFactory2Game:dropBelowLook", {
        look: yZ(fZ.baf2DropBelowLook)
      }));
      const bZ = "buildAFactory2Game:wildsRegion_survivorGrove" === fZ.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        AZ = CG(yZ, 60 * function(ZZ) {
          const [fZ, QZ] = (0, aZ.useState)((() => Date.now())), [sZ, GZ] = (0, aZ.useState)(fZ);
          return (0, aZ.useEffect)((() => {
            const ZZ = Date.now();
            QZ(ZZ), GZ(ZZ)
          }), [ZZ]), (0, aZ.useEffect)((() => {
            const ZZ = window.setInterval((() => {
              GZ(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ZZ)
            }
          }), []), Math.max(1, ZZ.baf2DropRenewMinutes - Math.floor((sZ - fZ) / 6e4))
        }(fZ)),
        WZ = function(ZZ, fZ, QZ) {
          return "ruin" === ZZ && !QZ || "owed" === ZZ && !fZ.baf2DropOwedComet ? null : ZZ
        }(NZ, fZ, null !== uZ),
        SZ = function(ZZ) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          return Is()("Baf2DropTile", ...QZ, {
            Wanted: WZ === ZZ
          })
        };
      return (0, vG.jsx)(gp.e, {
        close: sZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, vG.jsxs)("section", {
          className: Is()("Baf2Panel Baf2DropMap", {
            Many: oZ >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: yZ("buildAFactory2Game:dropMapTitle")
              }), (0, vG.jsx)("p", {
                children: yZ("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, vG.jsx)(Ip.h, {
              onClick: sZ
            })]
          }), (0, vG.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== qZ && (0, vG.jsxs)(Ip.y, {
              className: SZ("comet", "Baf2DropComet"),
              onClick: () => {
                nZ("comet")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropComet")
              }), (0, vG.jsx)("span", {
                children: yZ(`buildAFactory2Game:${ZI(fZ)}`, {
                  distance: String(qZ)
                })
              })]
            }), fZ.baf2DropOwedComet && (0, vG.jsxs)(Ip.y, {
              className: SZ("owed", "Baf2DropComet"),
              onClick: () => {
                nZ("owed")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropOwedComet")
              }), (0, vG.jsx)("span", {
                children: fZ.baf2DropOwedIsotope ? yZ("buildAFactory2Game:dropOwedIsotopeDescription") : yZ("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== fZ.baf2DropOwedWaitMinutes && (0, vG.jsxs)(Ip.y, {
              className: SZ("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropOwedComet")
              }), (0, vG.jsx)("span", {
                children: yZ("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(fZ.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, vG.jsxs)(Ip.d, {
              className: SZ("below"),
              onClick: () => {
                nZ("below")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropBelow")
              }), (0, vG.jsx)("span", {
                children: cZ
              })]
            }), void 0 !== fZ.baf2DropDigDistance && (0, vG.jsxs)(Ip.o, {
              className: SZ("dig"),
              onClick: () => {
                nZ("dig")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropDig")
              }), (0, vG.jsx)("span", {
                children: yZ("buildAFactory2Game:dropDigDescription", {
                  distance: String(fZ.baf2DropDigDistance),
                  y: IG(fZ.baf2DropDigY)
                })
              })]
            }), void 0 !== hZ && (0, vG.jsxs)(Ip.o, {
              className: SZ("grove", "Baf2DropGrove"),
              onClick: () => {
                nZ("grove")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropGrove")
              }), (0, vG.jsx)("span", {
                children: yZ(`buildAFactory2Game:${bZ}`, {
                  distance: String(hZ)
                })
              })]
            }), (0, vG.jsxs)(Ip.k, {
              className: SZ("ruin"),
              disabled: null === uZ,
              onClick: () => {
                nZ("ruin")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropRuin")
              }), (0, vG.jsx)("span", {
                children: JZ
              })]
            }), void 0 !== zZ && (0, vG.jsxs)(Ip.M, {
              className: SZ("works"),
              onClick: () => {
                nZ("works")
              },
              children: [(0, vG.jsx)("strong", {
                children: yZ("buildAFactory2Game:dropOldWorks")
              }), (0, vG.jsx)("span", {
                children: yZ("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(zZ)
                })
              })]
            })]
          }), (0, vG.jsx)("p", {
            className: "Baf2DropRenew",
            children: yZ("buildAFactory2Game:dropRenew", {
              time: AZ
            })
          }), (0, vG.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: vZ,
            onToggle: ZZ => {
              ZZ.currentTarget.open !== vZ && KZ(ZZ.currentTarget.open)
            },
            children: [(0, vG.jsx)("summary", {
              children: yZ("buildAFactory2Game:dropSalvageWhat")
            }), (0, vG.jsx)("p", {
              children: yZ("buildAFactory2Game:dropSalvageIntro")
            }), (0, vG.jsx)("ul", {
              children: IZ.map((ZZ => {
                let {
                  item: fZ,
                  nameKey: QZ,
                  useKey: aZ,
                  params: sZ
                } = ZZ;
                return (0, vG.jsxs)("li", {
                  children: [(0, vG.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, vG.jsx)(zs.d, {
                      itemName: fZ,
                      amount: 0
                    })
                  }), (0, vG.jsxs)("span", {
                    children: [(0, vG.jsx)("strong", {
                      children: yZ(QZ)
                    }), ": ", yZ(aZ, sZ)]
                  })]
                }, fZ)
              }))
            })]
          })]
        })
      })
    }
    const QI = "buildAFactory2Game:";

    function aI(ZZ, fZ) {
      return ZZ.sendIslandEdit(Qf, {
        baf2CoopAction: "leave",
        baf2IslandId: fZ.baf2IslandId
      })
    }

    function sI(ZZ) {
      let {
        card: fZ,
        canRename: QZ,
        done: sZ,
        t: GZ
      } = ZZ;
      const pZ = Ap(),
        [yZ, rZ] = (0, aZ.useState)(fZ.baf2IslandName),
        NZ = sN(yZ),
        gZ = "" === NZ || GN(NZ),
        IZ = () => {
          !gZ && QZ && (NZ !== fZ.baf2IslandName ? sZ(pZ.sendIslandEdit(ff, {
            baf2IslandsAction: "rename",
            baf2IslandId: fZ.baf2IslandId,
            baf2IslandName: NZ
          })) : sZ(null))
        },
        CZ = () => {
          sZ(null)
        };
      return (0, vG.jsxs)("div", {
        className: "Baf2IslandForm",
        ...SN(CZ),
        children: [(0, vG.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [GZ(`${QI}islandsRenameLabel`), (0, vG.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: yZ,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: LN,
            onChange: ZZ => {
              rZ(ZZ.target.value)
            },
            ...WN(IZ, CZ)
          })]
        }), "" === NZ && (0, vG.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: GZ(`${QI}islandsRenameEmpty`)
        }), GN(NZ) && (0, vG.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: GZ(`${QI}islandsNameReserved`)
        }), (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vG.jsx)(Ip.o, {
            disabled: gZ || !QZ,
            onClick: IZ,
            children: GZ(`${QI}islandsRenameSave`)
          }), (0, vG.jsx)(Ip.d, {
            onClick: CZ,
            children: GZ(`${QI}islandsCancel`)
          })]
        })]
      })
    }

    function GI(ZZ) {
      let {
        card: fZ,
        canDelete: QZ,
        done: sZ,
        t: GZ
      } = ZZ;
      const pZ = Ap(),
        [yZ, rZ] = (0, aZ.useState)(""),
        NZ = function(ZZ, fZ) {
          return sN(ZZ).toLowerCase() === sN(fZ).toLowerCase()
        }(yZ, fZ.baf2IslandName),
        gZ = () => {
          NZ && QZ && sZ(pZ.sendIslandEdit(ff, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: fZ.baf2IslandId
          }))
        },
        IZ = () => {
          sZ(null)
        },
        CZ = uN("name"),
        [KZ, vZ = ""] = GZ(`${QI}islandsDeleteConfirm`, {
          name: CZ
        }).split(CZ);
      return (0, vG.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...SN(IZ),
        children: [(0, vG.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, vG.jsxs)("span", {
            children: [KZ, (0, vG.jsx)("strong", {
              children: fZ.baf2IslandName
            }), vZ]
          }), (0, vG.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: yZ,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: LN,
            onChange: ZZ => {
              rZ(ZZ.target.value)
            },
            ...WN(gZ, IZ)
          })]
        }), JN(fZ) && (0, vG.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: GZ(`${QI}islandsDeleteLeftBack`)
        }), (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, vG.jsx)(Ip.M, {
            disabled: !NZ || !QZ,
            onClick: gZ,
            children: GZ(`${QI}islandsDeleteForGood`)
          }), (0, vG.jsx)(Ip.d, {
            onClick: IZ,
            children: GZ(`${QI}islandsCancel`)
          })]
        })]
      })
    }

    function pI(ZZ) {
      let {
        members: fZ,
        t: QZ
      } = ZZ;
      const aZ = fZ.length;
      return (0, vG.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, vG.jsxs)("span", {
          children: [1 === aZ ? QZ(`${QI}islandsPlayersOne`) : QZ(`${QI}islandsPlayers`, {
            count: String(aZ)
          }), " "]
        }), fZ.map(((ZZ, fZ) => (0, vG.jsxs)("span", {
          className: Is()("Baf2IslandMember", {
            Here: ZZ.baf2MemberHere
          }),
          title: ZZ.baf2MemberHere ? QZ(`${QI}islandsPlayerHere`) : void 0,
          children: [ZZ.baf2MemberName, fZ < aZ - 1 ? ", " : ""]
        }, ZZ.baf2MemberKey)))]
      })
    }

    function yI(ZZ) {
      let {
        card: fZ,
        answered: QZ,
        nowMs: sZ,
        t: GZ
      } = ZZ;
      const pZ = Ap(),
        [yZ, rZ] = (0, aZ.useState)(new Map),
        NZ = JN(fZ);
      if (!NZ) return null;
      return (0, vG.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, vG.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: GZ(`${QI}islandsLeftTitle`)
        }), (0, vG.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: NZ.left.map((ZZ => {
            const aZ = ZZ.baf2LeftKey,
              gZ = bN(yZ.get(aZ), QZ, sZ),
              IZ = function(ZZ) {
                return 1 === ZZ ? [`${ZN}islandsLeftItemsOne`] : [`${ZN}islandsLeftItems`, {
                  count: String(ZZ)
                }]
              }(ZZ.baf2LeftItems);
            return (0, vG.jsx)("li", {
              className: Is()("Baf2IslandPerson", {
                Pending: gZ
              }),
              children: (0, vG.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vG.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ZZ.baf2LeftName
                }), (0, vG.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: GZ(IZ[0], IZ[1])
                }), NZ.claim && (0, vG.jsx)(Ip.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: gZ,
                  onClick: () => {
                    (ZZ => {
                      const QZ = pZ.sendIslandEdit(Qf, {
                        baf2CoopAction: "claim",
                        baf2IslandId: fZ.baf2IslandId,
                        baf2LeftKey: ZZ
                      });
                      rZ((fZ => new Map(fZ).set(ZZ, {
                        atMs: Date.now(),
                        answer: QZ
                      })))
                    })(aZ)
                  },
                  children: GZ(`${QI}islandsClaim`)
                })]
              })
            }, aZ)
          }))
        }), NZ.goThere && (0, vG.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: GZ(`${QI}islandsClaimGoThere`)
        })]
      })
    }

    function rI(ZZ) {
      let {
        card: fZ,
        view: QZ,
        blocked: sZ,
        maxIslands: GZ,
        answered: pZ,
        nowMs: yZ,
        done: rZ,
        openSocial: NZ,
        t: gZ
      } = ZZ;
      const IZ = Ap(),
        [CZ, KZ] = (0, aZ.useState)(new Map),
        [vZ, uZ] = (0, aZ.useState)(new Map),
        [qZ, zZ] = (0, aZ.useState)(null),
        hZ = (0, aZ.useRef)(null);
      dN(hZ);
      const oZ = fZ.baf2IslandId,
        nZ = fZ.baf2IslandCoop,
        JZ = null !== nZ && void 0 !== nZ && nZ.baf2CoopMembers.some((ZZ => ZZ.baf2MemberKey === qZ)) ? qZ : null,
        cZ = function(ZZ, fZ) {
          const QZ = ZZ.baf2IslandCoop;
          return QZ && cN(QZ) || null !== fZ ? void 0 : ZZ.baf2IslandInvitable
        }(fZ, sZ),
        bZ = function(ZZ, fZ) {
          const QZ = ZZ.baf2IslandCoop;
          return QZ && cN(QZ) ? {
            key: `${ZN}islandsCoopFull`,
            params: {
              max: String(QZ.baf2CoopMax)
            }
          } : void 0 !== ZZ.baf2IslandInvitable && null === fZ || QZ && !QZ.baf2CoopManageHere ? null : "degraded" === fZ || "stuck" === fZ ? {
            key: `${ZN}islandsInviteNotLoaded`
          } : null === fZ || function(ZZ) {
            return "notHome" === ZZ || "wilds" === ZZ || "visiting" === ZZ
          }(fZ) || NN(fZ) ? {
            key: `${ZN}islandsInviteGoThere`
          } : {
            key: `${ZN}islandsInviteBusy`
          }
        }(fZ, sZ),
        AZ = () => {
          var ZZ;
          zZ(null), null === (ZZ = hZ.current) || void 0 === ZZ || ZZ.focus()
        };
      return (0, vG.jsxs)("div", {
        ref: hZ,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...SN(null === JZ ? rZ : AZ),
        children: [nZ && (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: gZ(`${QI}islandsPlayersTitle`, {
              count: String(nZ.baf2CoopMembers.length),
              max: String(nZ.baf2CoopMax)
            })
          }), (0, vG.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: nZ.baf2CoopMembers.map(((ZZ, fZ) => {
              const aZ = ZZ.baf2MemberKey,
                sZ = bN(CZ.get(aZ), pZ, yZ);
              return (0, vG.jsxs)("li", {
                className: Is()("Baf2IslandPerson", {
                  Pending: sZ
                }),
                children: [(0, vG.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, vG.jsx)("span", {
                    className: Is()("Baf2IslandPersonName", {
                      Here: ZZ.baf2MemberHere
                    }),
                    children: ZZ.baf2MemberName
                  }), ZZ.baf2MemberHere && (0, vG.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: gZ(`${QI}islandsPlayerHere`)
                  }), 0 === fZ && (0, vG.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: gZ(`${QI}islandsPlayerOwner`)
                  }), QZ.remove && fZ > 0 && !sZ && JZ !== aZ && (0, vG.jsx)(Ip.P, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ZZ;
                      zZ(aZ), null === (ZZ = hZ.current) || void 0 === ZZ || ZZ.focus()
                    },
                    children: gZ(`${QI}islandsRemove`)
                  })]
                }), JZ === aZ && (0, vG.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, vG.jsx)("p", {
                    children: qN(gZ, `${QI}islandsRemoveConfirm`, {
                      player: ZZ.baf2MemberName
                    })
                  }), (0, vG.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, vG.jsx)(Ip.M, {
                      onClick: () => {
                        (ZZ => {
                          const fZ = IZ.sendIslandEdit(Qf, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: oZ,
                            baf2MemberKey: ZZ.baf2MemberKey
                          });
                          KZ((QZ => new Map(QZ).set(ZZ.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: fZ
                          }))), AZ()
                        })(ZZ)
                      },
                      children: gZ(`${QI}islandsRemoveYes`)
                    }), (0, vG.jsx)(Ip.d, {
                      onClick: AZ,
                      children: gZ(`${QI}islandsCancel`)
                    })]
                  })]
                })]
              }, aZ)
            }))
          })]
        }), (void 0 !== cZ || null !== bZ) && (0, vG.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: gZ(`${QI}islandsInviteTitle`)
        }), !nZ && (void 0 !== cZ || null !== bZ) && (0, vG.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: gZ(`${QI}islandsInviteShareNote`)
        }), 0 === (null === cZ || void 0 === cZ ? void 0 : cZ.length) && (0, vG.jsx)(NI, {
          openSocial: NZ,
          t: gZ
        }), void 0 !== cZ && cZ.length > 0 && (0, vG.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: cZ.map((ZZ => {
            const fZ = !0 === ZZ.baf2InvitableSent || bN(vZ.get(ZZ.baf2InvitableId), pZ, yZ);
            return (0, vG.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, vG.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, vG.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ZZ.baf2InvitableName
                }), ZZ.baf2InvitableFull && !fZ && (0, vG.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: gZ(`${QI}islandsInviteTheirFull`, {
                    max: String(GZ)
                  })
                }), (fZ || !ZZ.baf2InvitableFull) && (0, vG.jsx)(Ip.o, {
                  className: "Baf2IslandPersonButton",
                  disabled: fZ,
                  onClick: () => {
                    (ZZ => {
                      const fZ = IZ.sendIslandEdit(Qf, {
                        baf2CoopAction: "invite",
                        baf2IslandId: oZ,
                        baf2InvitableId: ZZ
                      });
                      uZ((QZ => new Map(QZ).set(ZZ, {
                        atMs: Date.now(),
                        answer: fZ
                      })))
                    })(ZZ.baf2InvitableId)
                  },
                  children: gZ(fZ ? `${QI}islandsInvited` : `${QI}islandsInvite`)
                })]
              })
            }, ZZ.baf2InvitableId)
          }))
        }), bZ && (0, vG.jsx)(iN, {
          note: bZ,
          t: gZ
        }), (0, vG.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vG.jsx)(Ip.d, {
            onClick: rZ,
            children: gZ(`${QI}islandsDone`)
          })
        })]
      })
    }

    function NI(ZZ) {
      let {
        openSocial: fZ,
        t: QZ
      } = ZZ;
      return (0, vG.jsxs)(vG.Fragment, {
        children: [(0, vG.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: QZ(fZ ? `${QI}islandsInviteNobody` : `${QI}islandsInviteNobodyGuest`)
        }), fZ && (0, vG.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, vG.jsx)(Ip.d, {
            onClick: fZ,
            children: QZ("socialBar:social")
          })
        })]
      })
    }

    function gI(ZZ) {
      let {
        className: fZ,
        text: QZ,
        ConfirmButton: sZ,
        confirmLabel: GZ,
        canConfirm: pZ,
        send: yZ,
        done: rZ,
        t: NZ
      } = ZZ;
      const gZ = (0, aZ.useRef)(null);
      dN(gZ);
      const IZ = () => {
        rZ(null)
      };
      return (0, vG.jsxs)("div", {
        ref: gZ,
        tabIndex: -1,
        className: Is()("Baf2IslandForm", fZ),
        ...SN(IZ),
        children: [(0, vG.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: QZ
        }), (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vG.jsx)(sZ, {
            disabled: !pZ,
            onClick: () => {
              pZ && rZ(yZ())
            },
            children: GZ
          }), (0, vG.jsx)(Ip.d, {
            onClick: IZ,
            children: NZ(`${QI}islandsCancel`)
          })]
        })]
      })
    }

    function II(ZZ) {
      return "hidden" !== ZZ
    }

    function CI(ZZ) {
      var fZ, QZ;
      let {
        card: sZ,
        keepOwn: GZ,
        blocked: pZ,
        maxIslands: yZ,
        serverNowMs: rZ,
        nowMs: NZ,
        actions: gZ,
        full: IZ,
        waits: CZ,
        answered: KZ,
        mode: vZ,
        setMode: uZ,
        pending: qZ,
        onSent: zZ,
        switchTo: hZ,
        leave: oZ,
        coopOn: nZ,
        openSocial: JZ,
        t: cZ
      } = ZZ;
      const bZ = Ap(),
        AZ = sZ.baf2IslandActive,
        WZ = AZ ? null : function(ZZ, fZ) {
          if (ZZ <= 0) return null;
          const QZ = fZ - ZZ;
          if (QZ < yG) return [`${ZN}islandsPlayedJustNow`];
          if (QZ < fN) return [`${ZN}islandsPlayedMinutes`, {
            minutes: String(Math.floor(QZ / yG))
          }];
          if (QZ < QN) return [`${ZN}islandsPlayedHours`, {
            hours: String(Math.floor(QZ / fN))
          }];
          const aZ = Math.floor(QZ / QN);
          return 1 === aZ ? [`${ZN}islandsPlayedDay`] : [`${ZN}islandsPlayedDays`, {
            days: String(aZ)
          }]
        }(sZ.baf2IslandLastPlayedMs, rZ),
        SZ = void 0 === (LZ = sZ.baf2IslandItems) ? null : 0 === LZ ? [`${ZN}islandsItemsNone`] : 1 === LZ ? [`${ZN}islandsItemsOne`] : [`${ZN}islandsItems`, {
          count: String(LZ)
        }];
      var LZ;
      const eZ = function(ZZ) {
          return ZZ ? 1 === ZZ ? [`${ZN}islandsWaitingOne`] : [`${ZN}islandsWaiting`, {
            count: String(ZZ)
          }] : null
        }(sZ.baf2IslandWaiting),
        MZ = sZ.baf2IslandUnreadable,
        XZ = sZ.baf2IslandCoop,
        dZ = nN(sZ, gZ, GZ, IZ, nZ, pZ),
        EZ = (0, aZ.useRef)(null);
      eN(null !== vZ, EZ);
      const tZ = () => {
          var ZZ;
          uZ(null), null === (ZZ = EZ.current) || void 0 === ZZ || ZZ.focus()
        },
        iZ = (ZZ, fZ) => {
          tZ(), null !== ZZ && zZ(ZZ, fZ)
        },
        HZ = (ZZ, fZ) => cZ(`${QI}${ZZ}`, {
          time: CG(cZ, fZ)
        });
      return (0, vG.jsxs)("li", {
        ref: EZ,
        tabIndex: -1,
        className: Is()("Baf2IslandCard", {
          Active: AZ,
          Pending: qZ,
          Shared: void 0 !== XZ
        }),
        children: [(0, vG.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, vG.jsx)("strong", {
            className: "Baf2IslandName",
            children: sZ.baf2IslandName
          }), AZ && (0, vG.jsx)("span", {
            className: "Baf2IslandBadge",
            children: cZ(`${QI}islandsOnThis`)
          }), XZ && (0, vG.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: cZ(`${QI}islandsShared`)
          })]
        }), "member" === (null === XZ || void 0 === XZ ? void 0 : XZ.baf2CoopRole) && (0, vG.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: qN(cZ, `${QI}islandsSharedBy`, {
            owner: XZ.baf2CoopOwner
          })
        }), void 0 !== MZ && (0, vG.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: cZ("newer" === MZ ? `${QI}islandsUnreadable` : `${QI}islandsDamaged`)
        }), "corrupt" === MZ && IZ && (0, vG.jsx)("p", {
          className: "Baf2IslandStats",
          children: cZ(`${QI}islandsDamagedFull`)
        }), void 0 === MZ && (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)(tN, {
            tier: sZ.baf2IslandTier,
            t: cZ
          }), (0, vG.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, vG.jsx)("span", {
              children: 1 === sZ.baf2IslandQuestsDone ? cZ(`${QI}islandsQuestsDoneOne`) : cZ(`${QI}islandsQuestsDone`, {
                count: String(sZ.baf2IslandQuestsDone)
              })
            }), (0, vG.jsx)("span", {
              children: 1 === sZ.baf2IslandMachines ? cZ(`${QI}islandsMachinesOne`) : cZ(`${QI}islandsMachines`, {
                count: String(sZ.baf2IslandMachines)
              })
            }), SZ && (0, vG.jsx)("span", {
              children: cZ(SZ[0], SZ[1])
            }), eZ && (0, vG.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: cZ(eZ[0], eZ[1])
            }), WZ && (0, vG.jsx)("span", {
              children: cZ(WZ[0], WZ[1])
            })]
          })]
        }), XZ && void 0 === XZ.baf2CoopState && "people" !== vZ && (0, vG.jsx)(pI, {
          members: XZ.baf2CoopMembers,
          t: cZ
        }), null === vZ && (0, vG.jsx)(yI, {
          card: sZ,
          answered: KZ,
          nowMs: NZ,
          t: cZ
        }), dZ.note && (0, vG.jsx)(iN, {
          note: dZ.note,
          className: Is()({
            Unreachable: void 0 !== (null === XZ || void 0 === XZ ? void 0 : XZ.baf2CoopState)
          }),
          t: cZ
        }), "rename" === vZ && (0, vG.jsx)(sI, {
          card: sZ,
          canRename: "enabled" === dZ.rename,
          done: iZ,
          t: cZ
        }), "delete" === vZ && (0, vG.jsx)(GI, {
          card: sZ,
          canDelete: "enabled" === dZ.delete,
          done: ZZ => {
            iZ(ZZ, XZ ? "delete" : void 0)
          },
          t: cZ
        }), "people" === vZ && (0, vG.jsx)(rI, {
          card: sZ,
          view: dZ,
          blocked: pZ,
          maxIslands: yZ,
          answered: KZ,
          nowMs: NZ,
          done: tZ,
          openSocial: JZ,
          t: cZ
        }), "leave" === vZ && (0, vG.jsx)(gI, {
          className: "Leave",
          text: qN(cZ, `${QI}islandsLeaveConfirm`, {
            island: sZ.baf2IslandName,
            owner: null !== (fZ = null === (QZ = sZ.baf2IslandCoop) || void 0 === QZ ? void 0 : QZ.baf2CoopOwner) && void 0 !== fZ ? fZ : ""
          }),
          ConfirmButton: Ip.M,
          confirmLabel: cZ(`${QI}islandsLeaveYes`),
          canConfirm: "enabled" === dZ.leave,
          send: () => aI(bZ, sZ),
          done: ZZ => {
            iZ(ZZ, "leave"), null !== ZZ && AZ && oZ()
          },
          t: cZ
        }), "unshare" === vZ && (0, vG.jsx)(gI, {
          className: "Unshare",
          text: qN(cZ, `${QI}islandsStopSharingConfirm`, {
            island: sZ.baf2IslandName
          }),
          ConfirmButton: Ip.o,
          confirmLabel: cZ(`${QI}islandsStopSharing`),
          canConfirm: "enabled" === dZ.unshare,
          send: () => bZ.sendIslandEdit(Qf, {
            baf2CoopAction: "unshare",
            baf2IslandId: sZ.baf2IslandId
          }),
          done: ZZ => {
            iZ(ZZ), null !== ZZ && oZ()
          },
          t: cZ
        }), null === vZ && !qZ && (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": sZ.baf2IslandName,
          children: [II(dZ.switch) && (0, vG.jsx)(Ip.o, {
            disabled: "enabled" !== dZ.switch,
            onClick: hZ,
            children: "tryAgain" === dZ.switchLabel ? cZ(`${QI}islandsTryAgain`) : CZ.switch > 0 ? HZ("islandsSwitchIn", CZ.switch) : cZ(`${QI}islandsSwitch`)
          }), II(dZ.rename) && (0, vG.jsx)(Ip.d, {
            disabled: "enabled" !== dZ.rename,
            onClick: () => {
              uZ("rename")
            },
            children: cZ(`${QI}islandsRename`)
          }), II(dZ.people) && (0, vG.jsx)(Ip.d, {
            disabled: "enabled" !== dZ.people,
            onClick: () => {
              uZ("people")
            },
            children: cZ("players" === dZ.peopleLabel ? `${QI}islandsPlayersButton` : `${QI}islandsInviteButton`)
          }), II(dZ.unshare) && (0, vG.jsx)(Ip.d, {
            disabled: "enabled" !== dZ.unshare,
            onClick: () => {
              uZ("unshare")
            },
            children: cZ(`${QI}islandsStopSharing`)
          }), II(dZ.dismiss) && (0, vG.jsx)(Ip.d, {
            disabled: "enabled" !== dZ.dismiss,
            onClick: () => {
              zZ(aI(bZ, sZ), "dismiss"), AZ && oZ()
            },
            children: cZ(`${QI}islandsDismiss`)
          }), II(dZ.leave) && (0, vG.jsx)(Ip.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== dZ.leave,
            onClick: () => {
              uZ("leave")
            },
            children: AZ && CZ.switch > 0 ? HZ("islandsLeaveIn", CZ.switch) : cZ(`${QI}islandsLeave`)
          }), II(dZ.delete) && (0, vG.jsx)(Ip.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== dZ.delete,
            onClick: () => {
              uZ("delete")
            },
            children: CZ.change > 0 && dZ.deleteWaits ? HZ("islandsDeleteIn", CZ.change) : cZ(`${QI}islandsDelete`)
          })]
        })]
      })
    }
    const KI = "buildAFactory2Game:";

    function vI(ZZ) {
      let {
        invite: fZ,
        actions: QZ,
        full: sZ,
        maxIslands: GZ,
        waitSeconds: pZ,
        focus: yZ,
        focused: rZ,
        join: NZ,
        decline: gZ,
        t: IZ
      } = ZZ;
      const [CZ, KZ] = (0, aZ.useState)(!1), vZ = (0, aZ.useRef)(null);
      eN(CZ, vZ), (0, aZ.useEffect)((() => {
        var ZZ;
        yZ && (KZ(!0), null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.focus(), rZ())
      }), [yZ, rZ]);
      const uZ = function(ZZ, fZ, QZ, aZ, sZ) {
          return QZ ? {
            join: !1,
            note: {
              key: `${ZN}islandsJoinTooMany`,
              params: {
                max: String(aZ)
              }
            }
          } : ZZ.baf2InvitePlayers >= sZ ? {
            join: !1,
            note: {
              key: `${ZN}islandsJoinFull`
            }
          } : {
            join: fZ.switch,
            note: null
          }
        }(fZ, QZ, sZ, GZ, 10),
        qZ = fZ.baf2InviteIsland,
        zZ = fZ.baf2InvitePlayers,
        hZ = () => {
          var ZZ;
          KZ(!1), null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.focus()
        },
        oZ = pZ > 0 && null === uZ.note ? IZ(`${KI}islandsJoinIn`, {
          time: CG(IZ, pZ)
        }) : IZ(`${KI}islandsJoin`);
      return (0, vG.jsxs)("li", {
        ref: vZ,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...CZ ? SN(hZ) : {},
        children: [(0, vG.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, vG.jsx)("strong", {
            className: "Baf2IslandName",
            children: qZ
          })
        }), (0, vG.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: qN(IZ, `${KI}islandsInvitedBy`, {
            owner: fZ.baf2InviteOwner
          })
        }), (0, vG.jsx)(tN, {
          tier: fZ.baf2InviteTier,
          t: IZ
        }), (0, vG.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, vG.jsx)("span", {
            children: 1 === zZ ? IZ(`${KI}islandsPlayersCountOne`) : IZ(`${KI}islandsPlayersCount`, {
              count: String(zZ)
            })
          })
        }), uZ.note && (0, vG.jsx)(iN, {
          note: uZ.note,
          t: IZ
        }), CZ && (0, vG.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: qN(IZ, `${KI}islandsJoinConfirm`, {
            island: qZ
          })
        }), !CZ && (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": qZ,
          children: [(0, vG.jsx)(Ip.o, {
            disabled: !uZ.join,
            onClick: () => {
              var ZZ;
              KZ(!0), null === (ZZ = vZ.current) || void 0 === ZZ || ZZ.focus()
            },
            children: oZ
          }), (0, vG.jsx)(Ip.d, {
            onClick: gZ,
            children: IZ(`${KI}islandsDecline`)
          })]
        }), CZ && (0, vG.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, vG.jsx)(Ip.o, {
            disabled: !uZ.join,
            onClick: NZ,
            children: IZ(`${KI}islandsJoinYes`)
          }), (0, vG.jsx)(Ip.d, {
            onClick: hZ,
            children: IZ(`${KI}islandsCancel`)
          })]
        })]
      })
    }

    function uI(ZZ) {
      let {
        invites: fZ,
        actions: QZ,
        full: aZ,
        maxIslands: sZ,
        waitSeconds: GZ,
        focus: pZ,
        focused: yZ,
        leave: rZ,
        declined: NZ,
        t: gZ
      } = ZZ;
      const IZ = Ap();
      return (0, vG.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, vG.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: gZ(`${KI}islandsInvitesTitle`)
        }), (0, vG.jsx)("ul", {
          className: "Baf2IslandCards",
          children: fZ.map((ZZ => {
            const fZ = ZZ.baf2InviteId;
            return (0, vG.jsx)(vI, {
              invite: ZZ,
              actions: QZ,
              full: aZ,
              maxIslands: sZ,
              waitSeconds: GZ,
              focus: pZ === fZ,
              focused: yZ,
              join: () => {
                IZ.send(Qf, {
                  baf2CoopAction: "accept",
                  baf2InviteId: fZ
                }), rZ()
              },
              decline: () => {
                IZ.send(Qf, {
                  baf2CoopAction: "decline",
                  baf2InviteId: fZ
                }), NZ(fZ)
              },
              t: gZ
            }, fZ)
          }))
        })]
      })
    }
    const qI = "buildAFactory2Game:";

    function zI(ZZ) {
      let {
        cards: fZ,
        activeName: QZ,
        canStart: sZ,
        waitSeconds: GZ,
        leave: pZ,
        t: yZ
      } = ZZ;
      const rZ = Ap(),
        [NZ, gZ] = (0, aZ.useState)(!1),
        [IZ, CZ] = (0, aZ.useState)(""),
        KZ = (0, aZ.useRef)(null);
      eN(NZ, KZ), (0, aZ.useEffect)((() => {
        var ZZ;
        NZ && (null === (ZZ = KZ.current) || void 0 === ZZ || ZZ.focus())
      }), [NZ]);
      const vZ = pN(fZ),
        uZ = sN(IZ),
        qZ = GN(uZ),
        zZ = () => {
          sZ && !qZ && (rZ.send(ff, {
            baf2IslandsAction: "new",
            baf2IslandName: uZ === vZ ? "" : uZ
          }), pZ())
        },
        hZ = () => {
          var ZZ;
          gZ(!1), null === (ZZ = KZ.current) || void 0 === ZZ || ZZ.focus()
        };
      return (0, vG.jsxs)("li", {
        ref: KZ,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...NZ ? SN(hZ) : {},
        children: [(0, vG.jsx)("strong", {
          className: "Baf2IslandName",
          children: yZ(`${qI}islandsNewTitle`)
        }), !NZ && (0, vG.jsx)("p", {
          className: "Baf2IslandStats",
          children: yZ(`${qI}islandsNewNote`)
        }), NZ && (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: qN(yZ, `${qI}islandsNewConfirm`, {
              name: QZ
            })
          }), (0, vG.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [yZ(`${qI}islandsNewNameLabel`), (0, vG.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: IZ,
              placeholder: vZ,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: LN,
              onChange: ZZ => {
                CZ(ZZ.target.value)
              },
              ...WN(zZ, hZ)
            })]
          }), qZ && (0, vG.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: yZ(`${qI}islandsNameReserved`)
          })]
        }), (0, vG.jsxs)("div", {
          className: Is()("Baf2IslandButtons", {
            Stacked: NZ
          }),
          children: [(0, vG.jsx)(Ip.o, {
            disabled: !sZ || NZ && qZ,
            onClick: () => {
              if (!NZ) return CZ(vZ), void gZ(!0);
              zZ()
            },
            children: GZ > 0 ? yZ(`${qI}islandsNewIn`, {
              time: CG(yZ, GZ)
            }) : yZ(NZ ? `${qI}islandsNewConfirmButton` : `${qI}islandsNew`)
          }), NZ && (0, vG.jsx)(Ip.d, {
            onClick: hZ,
            children: yZ(`${qI}islandsCancel`)
          })]
        })]
      })
    }

    function hI(ZZ) {
      var fZ, QZ;
      let {
        message: sZ,
        arrivedAtMs: GZ,
        close: pZ,
        leave: yZ,
        openSocial: rZ
      } = ZZ;
      const NZ = Ap(),
        {
          t: gZ
        } = (0, us.J)(),
        IZ = EN(1e3),
        [CZ, KZ] = (0, aZ.useState)(null),
        [vZ, uZ] = (0, aZ.useState)(new Map),
        [qZ, zZ] = (0, aZ.useState)(new Set),
        hZ = sZ.baf2IslandCards,
        oZ = function(ZZ, fZ, QZ, aZ) {
          return (null !== ZZ && void 0 !== ZZ ? ZZ : []).filter((ZZ => fZ + ZZ.baf2InviteLeftMs > QZ && !aZ.has(ZZ.baf2InviteId)))
        }(sZ.baf2IslandsInvites, GZ, IZ, qZ),
        nZ = oZ.map((ZZ => ZZ.baf2InviteId)).join(" "),
        JZ = (0, aZ.useRef)(null),
        cZ = MN(JZ);
      XN(), (0, aZ.useEffect)((() => {
        var ZZ, fZ;
        null !== (ZZ = JZ.current) && void 0 !== ZZ && ZZ.contains(document.activeElement) || (null === (fZ = JZ.current) || void 0 === fZ || fZ.focus())
      }), [sZ, nZ]), (0, aZ.useEffect)((() => {
        uZ((ZZ => function(ZZ, fZ, QZ, aZ) {
          const sZ = new Map;
          for (const GZ of fZ) {
            const fZ = ZZ.get(GZ.baf2IslandId);
            fZ && (void 0 !== fZ.untilGone || aZ < fZ.answer) && KN(fZ, GZ, QZ) && sZ.set(GZ.baf2IslandId, fZ)
          }
          return sZ.size === ZZ.size ? ZZ : sZ
        }(ZZ, sZ.baf2IslandCards, Date.now(), sZ.baf2IslandsAnswered)))
      }), [sZ]);
      const bZ = aN(GZ, sZ.baf2IslandsWaitMs, IZ),
        AZ = sZ.baf2IslandsBlocked,
        WZ = gN(AZ, bZ),
        SZ = function(ZZ, fZ) {
          const QZ = gN(ZZ, 0);
          return {
            switch: QZ.switch ? fZ : 0,
            change: QZ.change ? fZ : 0
          }
        }(AZ, bZ),
        LZ = hZ.length >= sZ.baf2IslandsMax,
        eZ = hZ.length > 0,
        MZ = function(ZZ, fZ, QZ) {
          return ZZ + Math.max(0, QZ - fZ)
        }(sZ.baf2IslandsNowMs, GZ, IZ),
        XZ = null !== (fZ = null === (QZ = hZ.find((ZZ => ZZ.baf2IslandActive))) || void 0 === QZ ? void 0 : QZ.baf2IslandName) && void 0 !== fZ ? fZ : "",
        dZ = function(ZZ) {
          const fZ = ZZ.filter(oN).length;
          return fZ <= 1 && fZ < ZZ.length
        }(hZ),
        EZ = !0 === sZ.baf2IslandsCoop,
        tZ = function(ZZ, fZ) {
          const QZ = ZZ.find((ZZ => ZZ.baf2IslandActive)),
            aZ = null === QZ || void 0 === QZ ? void 0 : QZ.baf2IslandCoop;
          return QZ && "member" === (null === aZ || void 0 === aZ ? void 0 : aZ.baf2CoopRole) ? {
            key: `${ZN}islandsKeepOwnMember`,
            names: {
              owner: aZ.baf2CoopOwner,
              island: QZ.baf2IslandName
            }
          } : {
            key: fZ ? `${ZN}islandsKeepOwn` : `${ZN}islandsKeepOwnSolo`
          }
        }(hZ, EZ),
        [iZ, HZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        void 0 !== sZ.baf2IslandsFocusInvite && HZ(sZ.baf2IslandsFocusInvite)
      }), [sZ]);
      const PZ = (0, aZ.useCallback)((() => {
          HZ(null)
        }), []),
        UZ = CZ ? hZ.find((ZZ => ZZ.baf2IslandId === CZ.id)) : void 0,
        kZ = CZ && UZ && "hidden" !== nN(UZ, WZ, dZ, LZ, EZ, AZ)[CZ.mode] ? CZ : null;
      return (0, vG.jsx)(gp.e, {
        close: pZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, vG.jsxs)("section", {
          ref: JZ,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: cZ ? {
            marginTop: `${cZ.marginTop}px`,
            maxHeight: `${cZ.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: gZ(`${qI}islandsTitle`)
              }), eZ && (0, vG.jsx)("p", {
                children: gZ(`${qI}islandsSubtitle`, {
                  count: String(hZ.length),
                  max: String(sZ.baf2IslandsMax)
                })
              })]
            }), (0, vG.jsx)(Ip.h, {
              ariaLabel: gZ(`${qI}islandsClose`),
              onClick: pZ
            })]
          }), (0, vG.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== AZ && (0, vG.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: qN(gZ, yN(AZ, rN(hZ)), {
                island: XZ
              })
            }), eZ && oZ.length > 0 && (0, vG.jsx)(uI, {
              invites: oZ,
              actions: WZ,
              full: LZ,
              maxIslands: sZ.baf2IslandsMax,
              waitSeconds: SZ.switch,
              focus: iZ,
              focused: PZ,
              leave: yZ,
              declined: ZZ => {
                zZ((fZ => new Set(fZ).add(ZZ)))
              },
              t: gZ
            }), eZ && (0, vG.jsxs)(vG.Fragment, {
              children: [LZ && (0, vG.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: gZ(`${qI}islandsFull`, {
                  max: String(sZ.baf2IslandsMax)
                })
              }), (0, vG.jsx)("p", {
                className: "Baf2IslandsNote",
                children: qN(gZ, tZ.key, tZ.names)
              }), (0, vG.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [hZ.map((ZZ => {
                  const fZ = ZZ.baf2IslandId;
                  return (0, vG.jsx)(CI, {
                    card: ZZ,
                    keepOwn: dZ,
                    coopOn: EZ,
                    openSocial: rZ,
                    blocked: AZ,
                    maxIslands: sZ.baf2IslandsMax,
                    serverNowMs: MZ,
                    nowMs: IZ,
                    actions: WZ,
                    full: LZ,
                    waits: SZ,
                    answered: sZ.baf2IslandsAnswered,
                    mode: (null === kZ || void 0 === kZ ? void 0 : kZ.id) === fZ ? kZ.mode : null,
                    setMode: ZZ => {
                      KZ(null === ZZ ? null : {
                        id: fZ,
                        mode: ZZ
                      })
                    },
                    pending: KN(vZ.get(fZ), ZZ, IZ),
                    onSent: (QZ, aZ) => {
                      uZ((sZ => {
                        const GZ = {
                          atMs: Date.now(),
                          from: ZZ.baf2IslandName,
                          answer: QZ
                        };
                        return new Map(sZ).set(fZ, aZ ? {
                          ...GZ,
                          untilGone: aZ
                        } : GZ)
                      }))
                    },
                    leave: yZ,
                    switchTo: () => {
                      NZ.send(ff, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: fZ
                      }), yZ()
                    },
                    t: gZ
                  }, fZ)
                })), !LZ && (0, vG.jsx)(zI, {
                  cards: hZ,
                  activeName: XZ,
                  canStart: WZ.change,
                  waitSeconds: SZ.change,
                  leave: yZ,
                  t: gZ
                })]
              })]
            })]
          })]
        })
      })
    }
    var oI = QZ(5467);
    const nI = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        qs: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      JI = Object.keys(nI),
      cI = new Set([...Object.keys(Vf), ...[...Af.Press.recipes, ...Af["Wire Mill"].recipes].map((ZZ => ZZ.output))]),
      bI = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      AI = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      WI = / Bar$|Alloy$/,
      SI = /Porkchop|Beef|Mutton|Venison|Steak/,
      LI = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const eI = (0, aZ.memo)((function(ZZ) {
      let {
        item: fZ,
        name: QZ,
        amount: aZ,
        selected: sZ,
        small: GZ,
        onPick: pZ
      } = ZZ;
      return (0, vG.jsxs)("button", {
        type: "button",
        className: Is()("Baf2TermTile", {
          On: sZ,
          Small: GZ
        }),
        "aria-label": `${QZ}: ${aZ}`,
        "aria-pressed": sZ,
        onClick: () => {
          pZ(fZ)
        },
        children: [(0, vG.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2TermCount",
          children: gG(aZ, 1e4)
        }), !GZ && (0, vG.jsx)("span", {
          className: "Baf2TermName",
          children: QZ
        })]
      })
    }));

    function MI(ZZ) {
      let {
        store: fZ,
        close: QZ,
        send: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), {
        isTouchScreen: pZ
      } = (0, ps.p)(["isTouchScreen"]);
      ! function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)(ZZ.version);
        (0, aZ.useEffect)((() => (QZ(ZZ.version), ZZ.subscribe((() => {
          QZ(ZZ.version)
        })))), [ZZ])
      }(fZ);
      const [yZ, rZ] = (0, aZ.useState)("all"), [NZ, gZ] = (0, aZ.useState)(!1), [IZ, CZ] = (0, aZ.useState)(""), [KZ, vZ] = (0, aZ.useState)(""), [uZ, qZ] = (0, aZ.useState)(null), [zZ, hZ] = (0, aZ.useState)(!1), [oZ, nZ, JZ] = function() {
        const ZZ = (0, aZ.useRef)(null),
          [fZ, QZ] = (0, aZ.useState)(!1),
          sZ = () => {
            const fZ = ZZ.current;
            QZ(null !== fZ && fZ.scrollLeft + fZ.clientWidth < fZ.scrollWidth - 1)
          };
        return (0, aZ.useEffect)(sZ), (0, aZ.useEffect)((() => {
          const fZ = ZZ.current;
          if (!fZ) return;
          const QZ = new ResizeObserver(sZ);
          return QZ.observe(fZ), () => {
            QZ.disconnect()
          }
        }), []), [ZZ, fZ, sZ]
      }(), cZ = (0, aZ.useMemo)((() => new Map), [GZ]), bZ = ZZ => {
        let fZ = cZ.get(ZZ);
        return void 0 === fZ && (fZ = function(ZZ, fZ) {
          const QZ = /^(.+) \((.+)\)$/.exec(ZZ);
          return QZ ? fZ(QZ[2], QZ[1]) : ZZ
        }((0, Rs.g)(GZ, ZZ), ((ZZ, fZ) => GZ("buildAFactory2Game:terminalTileKind", {
          kind: ZZ,
          base: fZ
        }))), cZ.set(ZZ, fZ)), fZ
      }, AZ = fZ.isReadOnly(), WZ = zZ && !AZ, SZ = fZ.recent(), LZ = fZ.items(), eZ = KZ.trim().toLowerCase(), MZ = WZ ? fZ.heldItems(uZ) : ("recent" === yZ ? SZ : LZ).filter((ZZ => {
        const fZ = bZ(ZZ);
        return ("all" === yZ || "recent" === yZ || function(ZZ) {
          return aG(ZZ) ? "farm" : bI.test(ZZ) ? "nuclear" : WI.test(ZZ) ? "bars" : SI.test(ZZ) ? "farm" : AI.test(ZZ) ? "qs" : cI.has(ZZ) ? "parts" : LI.test(ZZ) ? "farm" : "other"
        }(ZZ) === yZ) && ("" === eZ || fZ.toLowerCase().includes(eZ)) && ("" === IZ || fZ.toUpperCase().startsWith(IZ))
      })), XZ = new Set(LZ.map((ZZ => bZ(ZZ).charAt(0).toUpperCase()))), dZ = ZZ => WZ ? fZ.heldAmount(ZZ) : fZ.amount(ZZ), EZ = !WZ && "recent" !== yZ && SZ.length > 0, tZ = function(ZZ, fZ) {
        return null !== ZZ && fZ.includes(ZZ) ? ZZ : null
      }(uZ, EZ ? [...MZ, ...SZ] : MZ), iZ = null === tZ ? 0 : fZ.amount(tZ), HZ = null === tZ ? 0 : dZ(tZ), PZ = (0, aZ.useCallback)((ZZ => {
        qZ((fZ => fZ === ZZ ? null : ZZ))
      }), []), UZ = ZZ => HZ > 0 || WZ && null === tZ && "fill" === ZZ && MZ.length > 0, kZ = WZ ? [
        ["one", GZ("buildAFactory2Game:terminalStoreOne")],
        ["stack", GZ("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", GZ(null === tZ ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", GZ("buildAFactory2Game:terminalTakeOne")],
        ["stack", GZ("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", GZ("buildAFactory2Game:terminalFill")]
      ], VZ = WZ ? GZ("buildAFactory2Game:terminalStoreEmpty") : "" !== IZ ? GZ("buildAFactory2Game:terminalEmptyLetter", {
        letter: IZ
      }) : "" !== eZ ? GZ("buildAFactory2Game:terminalEmptySearch", {
        query: KZ
      }) : GZ("buildAFactory2Game:terminalEmpty");
      return (0, vG.jsx)(gp.e, {
        close: QZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              children: [(0, vG.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: GZ(fZ.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, vG.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, vG.jsx)("span", {
                  className: Is()({
                    Off: WZ
                  }),
                  children: GZ("buildAFactory2Game:terminalSubtitle", {
                    count: String(fZ.siloCount())
                  })
                }), !AZ && (0, vG.jsx)("span", {
                  className: Is()({
                    Off: !WZ
                  }),
                  children: GZ("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !AZ && (0, vG.jsx)(oI.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: GZ("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: GZ("buildAFactory2Game:terminalModeStore")
              }],
              value: WZ ? "store" : "take",
              onChange: ZZ => {
                hZ("store" === ZZ), qZ(null)
              },
              ariaLabel: GZ("buildAFactory2Game:terminalModes")
            }), (0, vG.jsx)(Ip.h, {
              onClick: QZ
            })]
          }), (0, vG.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, vG.jsxs)("div", {
              className: Is()("Baf2TermTools", {
                Hidden: WZ
              }),
              children: [(0, vG.jsx)("div", {
                ref: oZ,
                className: Is()("Baf2TermChips", {
                  MoreRight: nZ
                }),
                onScroll: JZ,
                children: NZ ? (0, vG.jsxs)(vG.Fragment, {
                  children: [(0, vG.jsx)("button", {
                    type: "button",
                    "aria-label": GZ("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      gZ(!1), CZ("")
                    },
                    children: "\u2190"
                  }), [...XZ].sort().map((ZZ => (0, vG.jsx)("button", {
                    type: "button",
                    className: Is()({
                      On: IZ === ZZ
                    }),
                    onClick: () => {
                      CZ(IZ === ZZ ? "" : ZZ)
                    },
                    children: ZZ
                  }, ZZ)))]
                }) : (0, vG.jsxs)(vG.Fragment, {
                  children: [(0, vG.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      gZ(!0)
                    },
                    children: GZ("buildAFactory2Game:terminalLetters")
                  }), JI.map((ZZ => (0, vG.jsx)("button", {
                    type: "button",
                    className: Is()({
                      On: yZ === ZZ
                    }),
                    onClick: () => {
                      rZ(ZZ)
                    },
                    children: GZ(nI[ZZ])
                  }, ZZ)))]
                })
              }), !pZ && (0, vG.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: KZ,
                placeholder: GZ("buildAFactory2Game:terminalSearch"),
                "aria-label": GZ("buildAFactory2Game:terminalSearch"),
                onChange: ZZ => {
                  vZ(ZZ.target.value)
                },
                onKeyDown: ZZ => {
                  ZZ.stopPropagation()
                }
              }), (0, vG.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": GZ("buildAFactory2Game:terminalResort"),
                title: GZ("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  fZ.resort()
                },
                children: "\u21c5"
              })]
            }), EZ && (0, vG.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, vG.jsx)("span", {
                children: GZ(nI.recent)
              }), SZ.map((ZZ => (0, vG.jsx)(eI, {
                item: ZZ,
                name: bZ(ZZ),
                amount: fZ.amount(ZZ),
                selected: tZ === ZZ,
                small: !0,
                onPick: PZ
              }, ZZ)))]
            }), (0, vG.jsx)("div", {
              className: "Baf2TermTiles",
              children: MZ.length > 0 ? MZ.map((ZZ => (0, vG.jsx)(eI, {
                item: ZZ,
                name: bZ(ZZ),
                amount: dZ(ZZ),
                selected: tZ === ZZ,
                onPick: PZ
              }, ZZ))) : (0, vG.jsx)("p", {
                className: "Baf2TermEmpty",
                children: VZ
              })
            }), (0, vG.jsxs)("div", {
              className: Is()("Baf2TermActions", {
                Hidden: WZ && 0 === MZ.length
              }),
              children: [(0, vG.jsx)("span", {
                className: "Baf2TermPicked",
                children: AZ ? (0, vG.jsxs)(vG.Fragment, {
                  children: [null !== tZ && iZ > 0 ? bZ(tZ) : GZ("buildAFactory2Game:terminalVisiting"), (0, vG.jsx)("small", {
                    children: GZ("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== tZ ? (0, vG.jsxs)(vG.Fragment, {
                  children: [bZ(tZ), (0, vG.jsx)("small", {
                    children: GZ("buildAFactory2Game:terminalStored", {
                      amount: iZ.toLocaleString()
                    })
                  })]
                }) : GZ(WZ ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !AZ && kZ.map((ZZ => {
                let [QZ, aZ] = ZZ;
                const GZ = "fill" === QZ ? Ip.k : Ip.d;
                return (0, vG.jsx)(GZ, {
                  className: "Baf2TermTake",
                  disabled: !UZ(QZ),
                  onClick: () => {
                    (ZZ => {
                      UZ(ZZ) && sZ(null === tZ ? fZ.putAll() : WZ ? fZ.put(ZZ, tZ) : fZ.take(ZZ, tZ))
                    })(QZ)
                  },
                  children: aZ
                }, QZ)
              }))]
            })]
          })]
        })
      })
    }

    function XI(ZZ) {
      let {
        kind: fZ,
        icon: QZ,
        label: aZ,
        number: sZ,
        preview: GZ,
        note: pZ,
        tone: yZ = null,
        share: rZ,
        onExplain: NZ
      } = ZZ;
      return (0, vG.jsxs)("button", {
        type: "button",
        className: Is()("NxLane", fZ, {
          Warn: "warn" === yZ,
          Danger: "danger" === yZ
        }),
        onClick: NZ,
        children: [(0, vG.jsxs)("span", {
          className: "NxLaneHead",
          children: [QZ, (0, vG.jsx)("span", {
            className: "NxLaneLabel",
            children: aZ
          })]
        }), (0, vG.jsxs)("span", {
          className: "NxLaneNum",
          children: [sZ, GZ && (0, vG.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", GZ]
          })]
        }), (0, vG.jsx)("span", {
          className: "NxLaneNote",
          children: pZ
        }), void 0 !== rZ && (0, vG.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, rZ)) + "%"
          }
        })]
      })
    }

    function dI(ZZ) {
      let {
        kind: fZ,
        step: QZ,
        short: aZ,
        planned: sZ
      } = ZZ;
      return (0, vG.jsx)("i", {
        className: Is()("NxPipe", fZ, `Step${QZ}`, {
          Short: aZ,
          Planned: sZ
        }),
        "aria-hidden": "true"
      })
    }

    function EI(ZZ) {
      let {
        max: fZ,
        bands: QZ,
        ticks: aZ,
        now: sZ,
        settle: GZ,
        settleTone: pZ,
        onExplain: yZ
      } = ZZ;
      const rZ = ZZ => Math.max(0, Math.min(fZ, ZZ)) / fZ * 100 + "%";
      let NZ = 0;
      return (0, vG.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: yZ,
        children: [(0, vG.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [QZ.map((ZZ => {
            const fZ = {
              bottom: rZ(NZ),
              height: `calc(${rZ(ZZ.upTo)} - ${rZ(NZ)})`
            };
            return NZ = ZZ.upTo, (0, vG.jsx)("i", {
              className: Is()("NxGaugeBand", ZZ.kind),
              style: fZ
            }, ZZ.kind)
          })), null !== sZ && (0, vG.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: rZ(sZ)
            }
          }), void 0 !== GZ && null !== GZ && (0, vG.jsx)("i", {
            className: Is()("NxGaugeSettle", {
              Bad: "bad" === pZ
            }),
            style: {
              bottom: rZ(GZ)
            }
          })]
        }), (0, vG.jsx)("span", {
          className: "NxGaugeTicks",
          children: aZ.map((ZZ => (0, vG.jsx)("small", {
            style: {
              bottom: rZ(ZZ)
            },
            children: ZZ
          }, ZZ)))
        })]
      })
    }

    function tI(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)(null), [sZ, GZ] = (0, aZ.useState)((() => {
        try {
          return null === window.localStorage.getItem(ZZ)
        } catch {
          return !1
        }
      })), pZ = (0, aZ.useRef)(null);
      (0, aZ.useEffect)((() => () => {
        null !== pZ.current && clearTimeout(pZ.current)
      }), []);
      const yZ = (0, aZ.useCallback)((fZ => {
          QZ(fZ), GZ(!1);
          try {
            window.localStorage.setItem(ZZ, "1")
          } catch {}
          null !== pZ.current && clearTimeout(pZ.current), pZ.current = setTimeout((() => {
            pZ.current = null, QZ(null)
          }), 5e3)
        }), [ZZ]),
        rZ = (0, aZ.useCallback)(((fZ, QZ) => {
          const aZ = `${ZZ}:${fZ}`;
          try {
            if (null !== window.localStorage.getItem(aZ)) return;
            window.localStorage.setItem(aZ, "1")
          } catch {
            return
          }
          yZ(QZ)
        }), [yZ, ZZ]);
      return {
        explained: fZ,
        hinting: sZ,
        explain: yZ,
        explainOnce: rZ
      }
    }

    function iI(ZZ) {
      let {
        text: fZ,
        tone: QZ,
        explained: aZ
      } = ZZ;
      return (0, vG.jsxs)("p", {
        className: Is()("NxStatus", null === aZ ? QZ : "Explain"),
        "aria-live": "polite",
        children: [null !== aZ && (0, vG.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== aZ && void 0 !== aZ ? aZ : fZ]
      })
    }
    const HI = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function PI(ZZ, fZ) {
      const QZ = Number(ZZ[fZ]);
      return 1 === QZ || 2 === QZ || 3 === QZ ? QZ : 0
    }

    function UI(ZZ) {
      return !!yr("reactor", ZZ.baf2RxNeed) || void 0 !== ZZ.baf2RxLayout && ZZ.baf2RxNeed.some((ZZ => {
        let [fZ, QZ] = ZZ;
        return QZ > 0 && HI.includes(fZ)
      }))
    }
    const kI = "buildAFactory2Game:";

    function VI(ZZ) {
      let {
        status: fZ,
        store: QZ,
        busy: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)();
      return function(ZZ) {
        return 0 !== (ZZ.baf2RxFlags & HZ) && (!ZZ.baf2RxFormed || void 0 !== ZZ.baf2RxLayout)
      }(fZ) ? (0, vG.jsx)(Ip.k, {
        disabled: !UI(fZ) || aZ,
        onClick: () => {
          QZ.tap("fill", (() => {
            QZ.send("fill")
          }))
        },
        children: sZ(void 0 !== fZ.baf2RxLayout ? `${kI}rxFillLayout` : `${kI}rxFill`)
      }) : null
    }

    function DI(ZZ) {
      let {
        status: fZ,
        store: QZ,
        readOnly: sZ,
        bare: GZ = !1
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), yZ = fZ.baf2RxLayout, [rZ, NZ, gZ] = fZ.baf2RxDims, IZ = (0, aZ.useMemo)((() => {
        if (void 0 === yZ) return 0;
        const ZZ = Uint8Array.from(yZ, ((ZZ, fZ) => PI(yZ, fZ)));
        return Uy([rZ - 2, NZ - 2, gZ - 2], ZZ).max
      }), [yZ, rZ, NZ, gZ]);
      return void 0 === yZ ? null : (0, vG.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!GZ && (0, vG.jsx)("span", {
          className: "Baf2RxHint",
          children: pZ(`${kI}rxLayoutLine`, {
            amount: vr(IZ)
          })
        }), !sZ && (0, vG.jsx)(Ip.d, {
          onClick: () => {
            QZ.send("layout", 0)
          },
          children: pZ(`${kI}rxLayoutHide`)
        })]
      })
    }
    const YI = "buildAFactory2Game:",
      OI = {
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

    function FI(ZZ) {
      let {
        id: fZ,
        title: QZ,
        body: aZ,
        bodyParams: sZ,
        yes: GZ,
        cancel: pZ,
        confirm: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, us.J)();
      return (0, vG.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": fZ,
        children: [(0, vG.jsx)("h3", {
          id: fZ,
          children: rZ(QZ)
        }), (0, vG.jsx)("p", {
          children: rZ(aZ, sZ)
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, vG.jsx)(Ip.g, {
            onClick: pZ,
            children: rZ(`${YI}rxCancel`)
          }), (0, vG.jsx)(Ip.M, {
            onClick: yZ,
            children: rZ(GZ)
          })]
        })]
      })
    }

    function TI(ZZ) {
      const [fZ, QZ] = (0, aZ.useState)((() => ZZ.get()));
      return (0, aZ.useEffect)((() => (QZ(ZZ.get()), ZZ.subscribe((() => {
        QZ(ZZ.get())
      })))), [ZZ]), fZ
    }

    function RI(ZZ) {
      let {
        kind: fZ,
        cap: QZ,
        busy: sZ = !1,
        whyNot: GZ = null,
        apart: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, us.J)(), [rZ, NZ] = (0, aZ.useState)(!1), gZ = null !== GZ, IZ = (0, aZ.useRef)(null);
      if ((0, aZ.useEffect)((() => {
          gZ && NZ(!1)
        }), [gZ]), (0, aZ.useLayoutEffect)((() => {
          var ZZ;
          const fZ = null === (ZZ = IZ.current) || void 0 === ZZ ? void 0 : ZZ.firstElementChild;
          gZ ? null === fZ || void 0 === fZ || fZ.setAttribute("aria-disabled", "true") : sZ || null === fZ || void 0 === fZ || fZ.removeAttribute("aria-disabled")
        })), !rZ || gZ) return (0, vG.jsx)("span", {
        ref: IZ,
        className: "Baf2RxApartWrap",
        children: (0, vG.jsx)(Ip.g, {
          disabled: sZ,
          className: Is()({
            Baf2RxNotYet: gZ
          }),
          onClick: () => {
            GZ ? GZ() : NZ(!0)
          },
          children: yZ(`${YI}rxApart`)
        })
      });
      const CZ = "battery" === fZ,
        KZ = void 0 === QZ ? `${YI}batApartConfirmBodyPlan` : `${YI}batApartConfirmBody`;
      return (0, vG.jsx)(FI, {
        id: `baf2ApartTitle_${fZ}`,
        title: CZ ? `${YI}batApartConfirmTitle` : `${YI}rxApartConfirmTitle`,
        body: CZ ? KZ : `${YI}rxApartConfirmBody`,
        bodyParams: void 0 === QZ ? void 0 : {
          cap: QZ
        },
        yes: `${YI}rxApart`,
        cancel: () => {
          NZ(!1)
        },
        confirm: () => {
          NZ(!1), pZ()
        }
      })
    }

    function mI(ZZ) {
      let {
        mood: fZ,
        big: QZ
      } = ZZ;
      const aZ = OI[fZ],
        sZ = [];
      return aZ.rows.forEach(((ZZ, fZ) => {
        for (let QZ = 0; QZ < ZZ.length; QZ++) "." !== ZZ[QZ] && sZ.push((0, vG.jsx)("rect", {
          x: QZ + 1,
          y: fZ + 1,
          width: 1,
          height: 1,
          fill: "w" === ZZ[QZ] ? "#8fd3ff" : aZ.colour
        }, `${QZ},${fZ}`))
      })), (0, vG.jsxs)("svg", {
        className: Is()("Baf2RxFace", {
          Big: QZ,
          Alarm: "alarm" === fZ
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, vG.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, vG.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), sZ]
      })
    }

    function lI(ZZ) {
      return NG(ZZ, "+").replace("+", "")
    }

    function xI(ZZ) {
      let {
        kind: fZ,
        dims: QZ,
        cap: aZ,
        disabled: sZ,
        compact: GZ,
        resize: pZ
      } = ZZ;
      const {
        t: yZ
      } = (0, us.J)(), {
        min: rZ,
        max: NZ
      } = XQ(fZ), gZ = Math.min(aZ, NZ), IZ = [`${YI}rxWide`, `${YI}rxTall`, `${YI}rxDeep`], CZ = {
        w: String(QZ[0]),
        h: String(QZ[1]),
        d: String(QZ[2]),
        blocks: String(Kr(fZ, QZ))
      };
      return (0, vG.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, vG.jsx)("div", {
          className: "Baf2RxSteppers",
          children: QZ.map(((ZZ, fZ) => {
            const GZ = aZ => {
                const sZ = [QZ[0], QZ[1], QZ[2]];
                sZ[fZ] = ZZ + aZ, pZ(sZ)
              },
              CZ = ZZ >= gZ;
            return (0, vG.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, vG.jsx)("button", {
                type: "button",
                "aria-label": yZ(`${YI}rxSmaller`),
                disabled: sZ || ZZ <= rZ,
                onClick: () => {
                  GZ(-1)
                },
                children: "\u2212"
              }), (0, vG.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ZZ, (0, vG.jsx)("small", {
                  children: yZ(IZ[fZ])
                })]
              }), (0, vG.jsx)("button", {
                type: "button",
                "aria-label": yZ(`${YI}rxBigger`),
                disabled: sZ || CZ,
                onClick: () => {
                  GZ(1)
                },
                children: CZ && aZ < NZ ? "\ud83d\udd12" : "+"
              })]
            }, IZ[fZ])
          }))
        }), !GZ && (0, vG.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === fZ ? yZ(`${YI}rxSizeLine`, {
            ...CZ,
            water: String(Cr(QZ))
          }) : yZ(`${YI}batSizeLine`, CZ)
        })]
      })
    }

    function wI(ZZ) {
      let {
        on: fZ,
        label: QZ,
        disabled: aZ,
        locked: sZ,
        pending: GZ,
        toggle: pZ
      } = ZZ;
      return (0, vG.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": fZ,
        disabled: aZ,
        "aria-disabled": sZ || void 0,
        className: Is()("Baf2RxSwitch", {
          On: fZ,
          Locked: sZ,
          Pending: GZ
        }),
        onClick: pZ,
        children: [(0, vG.jsx)("span", {
          className: "Baf2RxKnob"
        }), QZ]
      })
    }
    const jI = "buildAFactory2Game:",
      BI = .95;

    function ZC(ZZ, fZ) {
      return 0 !== (ZZ.baf2RxFlags & fZ)
    }

    function fC(ZZ) {
      return "cryo" === ZZ ? Gf.p : Gf.r
    }

    function QC(ZZ) {
      var fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ;
      return ZZ.baf2RxCryo ? {
        iC: "cryo",
        usePerS: null !== (sZ = ZZ.baf2RxCryoUse) && void 0 !== sZ ? sZ : 0,
        needPerS: null !== (GZ = ZZ.baf2RxCryoNeed) && void 0 !== GZ ? GZ : 0,
        inPerS: null !== (pZ = ZZ.baf2RxCryoIn) && void 0 !== pZ ? pZ : 0,
        stored: null !== (yZ = ZZ.baf2RxCryoStored) && void 0 !== yZ ? yZ : 0,
        makersShort: null !== (rZ = ZZ.baf2RxMixersShort) && void 0 !== rZ ? rZ : 0,
        waterBeside: null !== (NZ = ZZ.baf2RxWaterUse) && void 0 !== NZ ? NZ : 0,
        pct: ZZ.baf2RxWater
      } : {
        iC: "water",
        usePerS: null !== (fZ = ZZ.baf2RxWaterUse) && void 0 !== fZ ? fZ : 0,
        needPerS: null !== (QZ = ZZ.baf2RxWaterNeed) && void 0 !== QZ ? QZ : 0,
        inPerS: ZZ.baf2RxWaterIn,
        stored: ZZ.baf2RxWaterStored,
        makersShort: null !== (aZ = ZZ.baf2RxCondensersShort) && void 0 !== aZ ? aZ : 0,
        waterBeside: 0,
        pct: ZZ.baf2RxWater
      }
    }

    function aC(ZZ) {
      const fZ = "running" === ZZ.baf2RxState || "idle" === ZZ.baf2RxState;
      return ZZ.baf2RxFormed && ZZ.baf2RxTarget !== ZZ.baf2RxThrottle && fZ ? sC(ZZ, ZZ.baf2RxTarget) : null
    }

    function sC(ZZ, fZ) {
      const [QZ, aZ, sZ, , , , GZ, , pZ] = ZZ.baf2RxStats, yZ = ZC(ZZ, tZ), rZ = QC(ZZ), NZ = rZ.pct / 100, {
        gen: gZ,
        out: IZ,
        load: CZ
      } = function(ZZ, fZ, QZ, aZ) {
        const sZ = QZ ? Xy : 1,
          GZ = Math.min(ZZ.fuelHeat * sZ * Math.max(0, Math.min(1, fZ)), ZZ.size * sZ);
        return {
          gen: GZ,
          out: GZ,
          load: xy(GZ, ZZ.cooling, aZ)
        }
      }({
        fuelHeat: QZ,
        cooling: aZ,
        size: sZ
      }, fZ / 100, yZ, NZ), KZ = jy(GZ || Py(...ZZ.baf2RxDims)), vZ = ZZ.baf2RxHeat, uZ = Math.abs(CZ - vZ), qZ = function(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Gf.r;
        const GZ = QZ ? Xy : 1,
          pZ = Math.min(ZZ.fuelHeat * GZ * fZ / 100, ZZ.size * GZ),
          yZ = pZ,
          rZ = ZZ.fuelHeat * GZ,
          NZ = ZZ.cooling * ly(aZ.pct / 100),
          gZ = rZ > 0 && NZ < ZZ.size * GZ ? Math.floor(100 * NZ / rZ) : 100,
          IZ = pZ * sZ - aZ.inPerS;
        return {
          out: yZ,
          hotAbove: gZ >= 100 ? null : Math.max(0, gZ),
          waterSecs: aZ.pct >= 100 && IZ > 1e-6 ? Math.max(0, aZ.stored) / IZ : null
        }
      }({
        fuelHeat: QZ,
        cooling: aZ,
        size: sZ
      }, fZ, yZ, {
        pct: rZ.pct,
        inPerS: rZ.inPerS,
        stored: rZ.stored
      }, fC(rZ.iC));
      return {
        pct: fZ,
        out: IZ,
        coolPerS: gZ * fC(rZ.iC),
        pelletsPerMin: pZ > 0 ? IZ / pZ * 60 : 0,
        settle: CZ,
        settleS: uZ > 2 ? KZ * Math.log(uZ / 2) : 0,
        overheatS: CZ > 100 && vZ < 100 ? KZ * Math.log((CZ - vZ) / (CZ - 100)) : null,
        hotAbove: qZ.hotAbove,
        coolantSecs: qZ.waterSecs
      }
    }

    function GC(ZZ) {
      return ZZ.baf2RxThrottle <= 0 && "running" !== ZZ.baf2RxState ? 0 : sC(ZZ, ZZ.baf2RxTarget).pelletsPerMin / 60
    }

    function pC(ZZ, fZ) {
      if (ZZ <= 0 || fZ <= 0) return 0;
      const QZ = ZZ / fZ;
      return QZ < .25 ? 1 : QZ < .5 ? 2 : QZ < .8 ? 3 : 4
    }

    function yC(ZZ, fZ) {
      const QZ = {};
      for (const [aZ, sZ] of Object.entries(fZ.params)) QZ[aZ] = "time" === aZ ? CG(ZZ, sZ) : "amount" === aZ ? vr(sZ) : String(Math.round(sZ));
      return ZZ(fZ.key, QZ)
    }

    function rC(ZZ, fZ) {
      return {
        key: `${jI}${ZZ}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: fZ
      }
    }

    function NC(ZZ) {
      var fZ;
      const QZ = ZC(ZZ, tZ),
        aZ = "running" === ZZ.baf2RxState,
        sZ = Qr(ZZ),
        GZ = ZZ.baf2RxHeat;
      var pZ;
      if (aZ && GZ > ey) return {
        key: null !== (pZ = sZ.fix) && void 0 !== pZ ? pZ : `${jI}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const yZ = aZ ? sC(ZZ, ZZ.baf2RxTarget).coolantSecs : null,
        rZ = "cryo" === QC(ZZ).iC;
      if (null !== yZ && yZ >= 1 && yZ <= 30) return rC(rZ ? "rxWarnCryo" : "rxWarnWater", "bad");
      const NZ = iy(Py(...ZZ.baf2RxDims)).waste,
        gZ = aZ ? rr(ZZ, NZ, GC(ZZ)).fullInS : null;
      if (null !== gZ && gZ <= 120 && ZZ.baf2RxWaste >= .5 * NZ) return rC("rxWarnWaste", "warn");
      if (null !== yZ && yZ >= 1) return rC(rZ ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: yZ
      });
      const IZ = "noWater" === ZZ.baf2RxState && GZ > ey;
      if (ZZ.baf2RxDamage >= 1 && !IZ) return rC("rxDamagedHeals", "warn", {
        pct: ZZ.baf2RxDamage
      });
      if (ZZ.baf2RxCryoCut) return rC("rxFix_cryoCut", "warn");
      const CZ = QC(ZZ);
      if ("noWater" === ZZ.baf2RxState && "cryo" === CZ.iC) return rC("noWater" === ZZ.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const KZ = sZ.fix === `${jI}rxFix_scramCool` || "idle" === ZZ.baf2RxState && ZZ.baf2RxTarget <= 0;
      if (KZ && ZZ.baf2RxFuel <= 0) return rC("rxFix_noFuel", "warn");
      if (KZ && ZZ.baf2RxWaterIn <= 0 && (null !== (fZ = ZZ.baf2RxCryoIn) && void 0 !== fZ ? fZ : 0) <= 0) return rC("rxFix_noWater", "warn");
      const vZ = sZ.fix === `${jI}rxFix_scramCool` ? sr(ZZ) : null;
      if (null !== vZ) return {
        key: vZ.key,
        params: {
          amount: vZ.amount
        },
        tone: "info"
      };
      if ("running" !== ZZ.baf2RxState && "idle" !== ZZ.baf2RxState && null !== sZ.fix) return {
        key: sZ.fix,
        params: {},
        tone: "scram" === ZZ.baf2RxState ? "info" : IZ ? "bad" : "warn"
      };
      var uZ;
      if ("idle" === ZZ.baf2RxState && ZZ.baf2RxTarget <= 0) return {
        key: null !== (uZ = sZ.fix) && void 0 !== uZ ? uZ : `${jI}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const qZ = ZZ.baf2RxCryoStarved;
      if ("cryo" === CZ.iC && qZ && CZ.needPerS > 0 && CZ.usePerS < BI * CZ.needPerS) return rC("noWater" === qZ ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const zZ = "cryo" === CZ.iC,
        hZ = CZ.needPerS > 0 && CZ.usePerS < BI * CZ.needPerS;
      if (zZ ? hZ || CZ.makersShort > 0 && CZ.pct < 100 : CZ.pct < 100) {
        const fZ = zZ && hZ ? Math.floor(100 * CZ.usePerS / CZ.needPerS) : Math.min(100, CZ.pct);
        if (CZ.makersShort > 0) {
          return rC(`${zZ?"rxCryoShortLine":"rxWaterShortLine"}${1===CZ.makersShort?"One":""}${!zZ&&ZZ.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: fZ,
            count: CZ.makersShort
          })
        }
        return rC(zZ ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: fZ
        })
      }
      const oZ = function(ZZ) {
        const [fZ, QZ, aZ] = ZZ.baf2RxStats, sZ = QC(ZZ), GZ = wy({
          fuelHeat: fZ,
          cooling: QZ,
          size: aZ
        }, "cryo" === sZ.iC ? Gf.f : 1, !0);
        return Math.max(0, GZ * fC(sZ.iC) - sZ.inPerS)
      }(ZZ);
      if (QZ && oZ > 0) return rC("cryo" === CZ.iC ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(oZ)
      });
      if (GZ >= Ry) return rC("rxHotLine", "warn");
      const nZ = sC(ZZ, ZZ.baf2RxTarget);
      var JZ;
      if (null !== nZ.overheatS) return rC("rxWillOverheat", "bad", {
        pct: ZZ.baf2RxTarget,
        time: nZ.overheatS,
        safe: null !== (JZ = nZ.hotAbove) && void 0 !== JZ ? JZ : 100
      });
      if (Math.abs(nZ.settle - GZ) >= 3) return rC("rxSettling", "info", {
        pct: ZZ.baf2RxTarget,
        heat: Math.round(nZ.settle),
        time: nZ.settleS
      });
      const cZ = sr(ZZ);
      if (null !== cZ) return {
        key: cZ.key,
        params: {
          amount: cZ.amount
        },
        tone: "info"
      };
      const bZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== fZ && ("running" !== fZ || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ZZ.rods ? `${By}rxLimitNoRods` : `${By}rxLimit_${Ty(ZZ)}`
      }({
        rods: ZZ.baf2RxStats[3],
        ...ar(ZZ)
      }, ZZ.baf2RxState, ZZ.baf2RxOut >= BI * ZZ.baf2RxMaxNow, !1);
      if (bZ === `${jI}rxLimit_size`) {
        const [fZ, , QZ, aZ] = ZZ.baf2RxStats, sZ = aZ > 0 && fZ > 0 ? Math.ceil(QZ / (fZ / aZ) - 1e-9) : aZ, GZ = ZZ.baf2RxDims.every((ZZ => ZZ >= XQ("reactor").max));
        if (sZ < aZ) return rC(GZ ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: sZ,
          have: aZ
        });
        if (GZ) return rC("rxLimit_sizeMax", "info")
      }
      return null !== bZ ? {
        key: bZ,
        params: {},
        tone: "info"
      } : rC("rxSteady", "ok", {
        pct: ZZ.baf2RxTarget
      })
    }

    function gC(ZZ) {
      var fZ;
      if (ZZ.melted) return rC("rxMeltedBody", "bad");
      if (-1 === ZZ.bad) return rC("rxFix_noRoom", "warn");
      if (ZZ.bad > 0) return rC(1 === ZZ.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ZZ.bad
      });
      if (ZZ.left > 0) {
        const fZ = 1 === ZZ.left ? "One" : "";
        return rC(ZZ.canFill ? `rxPlanLeft${fZ}` : `rxPlanLeftNoFill${fZ}`, "info", {
          count: ZZ.left
        })
      }
      if (0 === ZZ.rods) return rC("rxLimitNoRods", "warn");
      const QZ = null !== (fZ = ZZ.idle) && void 0 !== fZ ? fZ : 0;
      return QZ > 0 ? rC(1 === QZ ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: QZ
      }) : rC("rxPlanReady", "ok")
    }

    function IC(ZZ) {
      return Math.floor(Math.max(0, ZZ[1] - 1) / 2)
    }

    function CC(ZZ) {
      if (ZZ >= Vy && ZZ < Dy) {
        const fZ = ZZ - Vy;
        return {
          key: 0 === fZ ? `${jI}rxWhy_rodAlone` : 1 === fZ ? `${jI}rxWhy_rodOne` : `${jI}rxWhy_rod`,
          params: {
            count: String(fZ),
            heat: String(ny * (1 + Jy * fZ))
          }
        }
      }
      return ZZ === Dy ? {
        key: `${jI}rxWhy_channel`,
        params: {
          amount: String(by)
        }
      } : ZZ === Yy ? {
        key: `${jI}rxWhy_deadChannel`,
        params: {}
      } : ZZ === Oy ? {
        key: `${jI}rxWhy_graphite`,
        params: {}
      } : {
        key: `${jI}rxWhy_core`,
        params: {}
      }
    }
    const KC = "buildAFactory2Game:";

    function vC(ZZ, fZ) {
      return 0 !== (ZZ.baf2RxFlags & fZ)
    }

    function uC(ZZ) {
      let {
        status: fZ,
        pending: QZ,
        store: aZ,
        explain: sZ
      } = ZZ;
      const {
        t: GZ
      } = (0, us.J)(), pZ = vC(fZ, EZ), yZ = fZ.baf2RxTarget, rZ = fZ.baf2RxThrottle, NZ = function(ZZ) {
        return {
          press: () => {
            ZZ.throttlePress()
          },
          drag: fZ => {
            ZZ.throttleDrag(fZ)
          },
          release: () => {
            ZZ.throttleRelease()
          }
        }
      }(aZ), gZ = null === (IZ = sC(fZ, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, IZ - 10),
        red: IZ
      };
      var IZ;
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2RxThrottle", {
          Off: pZ
        }),
        onClick: () => {
          pZ && sZ(`${KC}rxWhy_startFirst`)
        },
        children: [(0, vG.jsx)("span", {
          className: "HideNarrow",
          children: GZ(`${KC}rxThrottle`)
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, vG.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: yZ,
            disabled: pZ,
            style: pZ ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": GZ(`${KC}rxThrottle`),
            onPointerDown: () => {
              NZ.press();
              const ZZ = () => {
                window.removeEventListener("pointerup", ZZ), window.removeEventListener("pointercancel", ZZ), NZ.release()
              };
              window.addEventListener("pointerup", ZZ), window.addEventListener("pointercancel", ZZ)
            },
            onKeyUp: NZ.release,
            onChange: ZZ => {
              NZ.drag(Number(ZZ.target.value))
            }
          }), (0, vG.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${gZ.amber}%, #ffb020 ${gZ.amber}% ${gZ.red}%, #ff3b30 ${gZ.red}%)`
            },
            "aria-hidden": "true"
          }), (0, vG.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${rZ}% + ${8*(1-rZ/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, vG.jsxs)("b", {
          children: [`${yZ}%`, (0, vG.jsx)("i", {
            className: Is()("Baf2RxPendingDot", {
              On: QZ
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function qC(ZZ) {
      let {
        status: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), aZ = sC(fZ, fZ.baf2RxTarget), sZ = QC(fZ).iC, GZ = QZ("cryo" === sZ ? `${KC}rxRateCryo` : `${KC}rxRateWater`, {
        rate: lI(aZ.coolPerS)
      }), pZ = QZ(`${KC}rxChain`, {
        pct: String(fZ.baf2RxTarget),
        out: vr(aZ.out),
        heat: String(Math.round(aZ.settle)),
        coolant: GZ
      }), yZ = null !== aZ.coolantSecs ? aZ.coolantSecs >= 1 ? QZ("cryo" === sZ ? `${KC}rxThrottleCryoOut` : `${KC}rxThrottleWaterOut`, {
        time: CG(QZ, aZ.coolantSecs)
      }) : QZ("cryo" === sZ ? `${KC}rxThrottleCryoDry` : `${KC}rxThrottleWaterDry`) : null;
      return (0, vG.jsxs)("p", {
        className: "Baf2RxChain",
        children: [pZ, null !== yZ ? (0, vG.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", yZ]
        }) : (0, vG.jsxs)("span", {
          children: [" \xb7 ", QZ(`${KC}rxChainPellets`, {
            amount: ur(aZ.pelletsPerMin)
          })]
        })]
      })
    }

    function zC(ZZ) {
      let {
        view: fZ,
        store: QZ,
        explain: sZ,
        explainOnce: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), {
        status: yZ
      } = fZ, [rZ, NZ] = (0, aZ.useState)(!1), gZ = vC(yZ, EZ), CZ = vC(yZ, tZ), KZ = !vC(yZ, PZ), vZ = yZ.baf2RxHeat > 100;
      return (0, vG.jsxs)(vG.Fragment, {
        children: [(0, vG.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, vG.jsx)(uC, {
            status: yZ,
            pending: fZ.throttlePending,
            store: QZ,
            explain: sZ
          }), (0, vG.jsx)(wI, {
            on: CZ,
            label: CZ ? pZ(`${KC}rxOdLeft`, {
              time: CG(pZ, yZ.baf2RxOdLeft)
            }) : pZ(`${KC}rxOverdrive`),
            locked: KZ,
            pending: 0 !== (fZ.pendingFlags & tZ),
            toggle: () => {
              KZ ? sZ(`${KC}rxOverdriveTier`, {
                amount: String(IZ(13))
              }) : CZ ? QZ.setFlag(tZ, !1) : fZ.odConfirmed ? QZ.setFlag(tZ, !0) : NZ(!0)
            }
          }), gZ || fZ.startGuard ? (0, vG.jsx)(Ip.o, {
            disabled: fZ.busy.has("start") || fZ.startGuard,
            onClick: () => {
              QZ.tap("start", (() => {
                QZ.setFlag(EZ, !1)
              }))
            },
            children: pZ(fZ.startGuard ? `${KC}rxStarting` : `${KC}rxStart`)
          }) : (0, vG.jsx)("span", {
            className: Is()("Baf2RxScram", {
              Pulse: vZ
            }),
            children: (0, vG.jsx)(Ip.M, {
              onClick: () => {
                QZ.shutDown()
              },
              children: pZ(`${KC}rxScram`)
            })
          })]
        }), (0, vG.jsx)(qC, {
          status: yZ
        }), rZ && (0, vG.jsx)(FI, {
          id: "baf2RxOdTitle",
          title: `${KC}rxOdConfirmTitle`,
          body: `${KC}rxOdConfirmBody`,
          yes: `${KC}rxOdConfirm`,
          cancel: () => {
            NZ(!1)
          },
          confirm: () => {
            NZ(!1), QZ.tap("odConfirm", (() => {
              QZ.confirmOverdrive(), QZ.setFlag(tZ, !0)
            })), GZ(`${KC}rxWhy_overdrive`)
          }
        })]
      })
    }

    function hC(ZZ) {
      let {
        view: fZ,
        store: QZ,
        keepSize: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), {
        status: GZ
      } = fZ;
      return (0, vG.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, vG.jsx)(xI, {
          kind: "reactor",
          dims: fZ.dims,
          cap: GZ.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ZZ => {
            QZ.resize(ZZ)
          }
        }), aZ ? (0, vG.jsx)(Ip.g, {
          onClick: aZ,
          children: sZ(`${KC}rxKeepSize`)
        }) : (0, vG.jsxs)(vG.Fragment, {
          children: [(0, vG.jsx)(wI, {
            on: fZ.guide,
            label: sZ(`${KC}rxGuide`),
            toggle: () => {
              QZ.toggleGuide()
            }
          }), vC(GZ, kZ) && (0, vG.jsx)(wI, {
            on: fZ.starter,
            label: sZ(`${KC}rxStarter`),
            toggle: () => {
              QZ.toggleStarter()
            }
          }), (0, vG.jsx)(VI, {
            status: GZ,
            store: QZ,
            busy: fZ.busy.has("fill")
          })]
        })]
      })
    }

    function oC(ZZ) {
      let {
        need: fZ,
        kind: QZ = "reactor",
        explain: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), GZ = fZ.length <= 3, pZ = fZ.reduce(((ZZ, fZ) => {
        let [, QZ] = fZ;
        return ZZ + QZ
      }), 0);
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2RxParts", {
          Compact: !GZ
        }),
        onClick: () => {
          aZ("battery" === QZ ? `${KC}batWhy_store` : `${KC}rxShellHint`)
        },
        children: [pZ > 0 && (0, vG.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === pZ ? sZ(`${KC}rxBlocksOne`) : sZ(`${KC}rxBlocks`, {
            blocks: String(pZ)
          })
        }), 0 === fZ.length ? (0, vG.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: sZ("battery" === QZ ? `${KC}batPartsDone` : `${KC}rxShellDone`)
        }) : pr(fZ).map((ZZ => {
          let [fZ, QZ, aZ] = ZZ;
          const pZ = function(ZZ) {
            const fZ = Ir[ZZ];
            if (void 0 === fZ) return null;
            const [QZ, aZ, sZ] = Nr[fZ].colour.map((ZZ => Math.round(255 * ZZ)));
            return `rgb(${QZ}, ${aZ}, ${sZ})`
          }(fZ);
          return (0, vG.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Rs.g)(sZ, fZ),
            children: [(0, vG.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === pZ ? {
                visibility: "hidden"
              } : {
                background: pZ
              },
              title: sZ(`${KC}rxShopGhost`)
            }), (0, vG.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, vG.jsx)(zs.d, {
                itemName: fZ,
                amount: 0
              })
            }), (0, vG.jsx)("span", {
              className: "Baf2RxChipName",
              children: GZ ? `${QZ} ${yZ=(0,Rs.g)(sZ,fZ),yZ.replace(/^(Reactor|Battery) (?=\S)/,"")}` : QZ
            }), aZ >= QZ ? (0, vG.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, vG.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: GZ ? sZ(`${KC}rxShopShort`, {
                count: String(QZ - aZ)
              }) : "\u2212" + (QZ - aZ)
            })]
          }, fZ);
          var yZ
        }))]
      })
    }
    const nC = "buildAFactory2Game:";

    function JC(ZZ) {
      var fZ, QZ, sZ, GZ, pZ, yZ, rZ;
      let {
        store: NZ,
        close: gZ
      } = ZZ;
      const {
        t: IZ
      } = (0, us.J)(), CZ = Ap(), KZ = TI(NZ), {
        explained: vZ,
        explain: uZ
      } = tI("baf2RxExplained"), qZ = (0, aZ.useCallback)(((ZZ, fZ) => {
        uZ(IZ(ZZ, fZ))
      }), [uZ, IZ]), zZ = null === KZ || void 0 === KZ ? void 0 : KZ.status, hZ = !0 === (null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatReadOnly), oZ = ZZ => {
        zZ && CZ.send(XZ, dZ(zZ.baf2BatAt, ZZ))
      }, [nZ, JZ, cZ] = null !== (fZ = null === KZ || void 0 === KZ ? void 0 : KZ.dims) && void 0 !== fZ ? fZ : [0, 0, 0], bZ = vr(null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.capacity) && void 0 !== QZ ? QZ : 0), AZ = !0 === (null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatFormed), WZ = null !== (sZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatStored) && void 0 !== sZ ? sZ : 0, SZ = Math.max(1, null !== (GZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatIslandCap) && void 0 !== GZ ? GZ : 1), LZ = Math.min(100, 100 * WZ / SZ), eZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatNetPerS, MZ = function(ZZ, fZ, QZ) {
        return QZ > 0 && fZ >= QZ ? "full" : void 0 !== ZZ && ZZ >= .05 ? "charging" : void 0 !== ZZ && ZZ <= -.05 && fZ > 0 ? "draining" : "steady"
      }(eZ, WZ, null !== (pZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatIslandCap) && void 0 !== pZ ? pZ : 0), EZ = null !== (yZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatMadePerS) && void 0 !== yZ ? yZ : 0, tZ = null !== (rZ = null === zZ || void 0 === zZ ? void 0 : zZ.baf2BatUsedPerS) && void 0 !== rZ ? rZ : 0;
      let iZ, HZ = {},
        PZ = "info";
      if (zZ)
        if (AZ) "charging" === MZ ? (iZ = `${nC}batLine_charging`, HZ = {
          time: CG(IZ, (SZ - WZ) / Math.max(.05, null !== eZ && void 0 !== eZ ? eZ : 0))
        }, PZ = "ok") : "draining" === MZ ? (iZ = `${nC}batLine_draining`, HZ = {
          time: CG(IZ, WZ / Math.max(.05, -(null !== eZ && void 0 !== eZ ? eZ : 0)))
        }, PZ = "warn") : iZ = "full" === MZ ? `${nC}batLine_full` : WZ <= 0 && tZ > 0 ? `${nC}batLine_empty` : `${nC}batLine_steady`;
        else {
          var UZ;
          const ZZ = gC({
            left: zZ.baf2BatNeed.reduce(((ZZ, fZ) => {
              let [, QZ] = fZ;
              return ZZ + QZ
            }), 0),
            bad: zZ.baf2BatBad,
            rods: 1,
            canFill: !0 === zZ.baf2BatCanFill,
            melted: !1
          });
          iZ = ZZ.key, HZ = {
            count: String(null !== (UZ = ZZ.params.count) && void 0 !== UZ ? UZ : 0)
          }, PZ = ZZ.tone
        }
      else iZ = `${nC}batLine_steady`;
      const kZ = Math.max(EZ, tZ, 1);
      return (0, vG.jsx)(gp.e, {
        close: gZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vG.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, vG.jsx)(zs.d, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, vG.jsxs)("div", {
                children: [(0, vG.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: IZ(`${nC}batTitle`)
                }), zZ && (0, vG.jsxs)("p", {
                  className: Is()("Baf2RxSubtitle", {
                    good: AZ && "charging" === MZ,
                    warn: AZ && "draining" === MZ
                  }),
                  children: [nZ, "\xd7", JZ, "\xd7", cZ, " \xb7 ", IZ(AZ ? `${nC}batState_${MZ}` : `${nC}rxSubPlanShort`)]
                })]
              })]
            }), (0, vG.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [zZ && !hZ && (0, vG.jsx)(RI, {
                kind: "battery",
                cap: AZ ? bZ : void 0,
                busy: null === KZ || void 0 === KZ ? void 0 : KZ.busy.has("apart"),
                apart: () => {
                  NZ.tap("apart", (() => {
                    oZ("apart")
                  }))
                }
              }), (0, vG.jsx)(Ip.h, {
                onClick: gZ
              })]
            })]
          }), KZ && zZ && (0, vG.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, vG.jsxs)("div", {
              className: Is()("Baf2RxFlow Baf2BatFlow", {
                Plan: !AZ
              }),
              children: [(0, vG.jsx)(XI, {
                kind: "Power",
                label: IZ(`${nC}batMade`),
                number: AZ ? `\u26a1 ${vr(EZ)}/s` : "\u2014",
                note: IZ(`${nC}batMadeNote`),
                share: AZ ? EZ / kZ : void 0,
                onExplain: () => {
                  qZ(`${nC}batWhy_made`)
                }
              }), (0, vG.jsx)(dI, {
                kind: "Power",
                step: AZ ? pC(EZ, kZ) : 0,
                planned: !AZ
              }), (0, vG.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  qZ(`${nC}batWhy_store`)
                },
                children: [(0, vG.jsx)(EI, {
                  max: 100,
                  bands: [{
                    upTo: AZ ? LZ : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, vG.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, vG.jsx)("b", {
                    className: "Baf2BatStored",
                    children: AZ ? IZ(`${nC}batStoredOf`, {
                      amount: vr(WZ),
                      cap: vr(zZ.baf2BatIslandCap)
                    }) : IZ(`${nC}batWillHold`, {
                      cap: bZ
                    })
                  }), (0, vG.jsx)("span", {
                    children: IZ(`${nC}batAdds`, {
                      cap: bZ
                    })
                  }), AZ && (0, vG.jsx)("small", {
                    children: IZ(`${nC}batBreakNote`, {
                      cap: bZ
                    })
                  })]
                })]
              }), (0, vG.jsx)(dI, {
                kind: "Power",
                step: AZ ? pC(tZ, kZ) : 0,
                planned: !AZ
              }), (0, vG.jsx)(XI, {
                kind: "Power",
                label: IZ(`${nC}batUsed`),
                number: AZ ? `\u26a1 ${vr(tZ)}/s` : "\u2014",
                note: IZ(`${nC}batUsedNote`),
                share: AZ ? tZ / kZ : void 0,
                onExplain: () => {
                  qZ(`${nC}batWhy_used`)
                }
              })]
            }), (0, vG.jsx)(iI, {
              text: IZ(iZ, HZ),
              tone: PZ,
              explained: vZ
            }), hZ ? (0, vG.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: IZ(`${nC}rxNotYours`)
            }) : !AZ && (0, vG.jsxs)(vG.Fragment, {
              children: [(0, vG.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, vG.jsx)(xI, {
                  kind: "battery",
                  dims: KZ.dims,
                  cap: zZ.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ZZ => {
                    NZ.resize(ZZ)
                  }
                }), (0, vG.jsx)(wI, {
                  on: KZ.guide,
                  label: IZ(`${nC}rxGuide`),
                  toggle: () => {
                    NZ.toggleGuide()
                  }
                }), zZ.baf2BatCanFill && (0, vG.jsx)(Ip.k, {
                  disabled: !yr("battery", zZ.baf2BatNeed) || KZ.busy.has("fill"),
                  onClick: () => {
                    NZ.tap("fill", (() => {
                      oZ("fill")
                    }))
                  },
                  children: IZ(`${nC}rxFill`)
                })]
              }), (0, vG.jsx)(oC, {
                need: zZ.baf2BatNeed,
                kind: "battery",
                explain: qZ
              })]
            })]
          })]
        })
      })
    }
    const cC = "buildAFactory2Game:",
      bC = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function AC(ZZ, fZ) {
      return ZZ === ky ? null : fZ ? "#4a4440" : ZZ < Dy ? bC[ZZ - Vy] : ZZ === Dy ? "#3fd0f0" : ZZ === Yy ? "#2c3e4c" : "#55585e"
    }

    function WC(ZZ) {
      let {
        inner: fZ,
        looks: QZ,
        layer: aZ,
        setLayer: sZ,
        glow: GZ,
        melted: pZ,
        explain: yZ
      } = ZZ;
      const {
        t: rZ
      } = (0, us.J)(), [NZ, gZ, IZ] = fZ, CZ = Math.max(0, Math.min(gZ - 1, aZ)), KZ = [];
      for (let uZ = 0; uZ < IZ; uZ++)
        for (let ZZ = 0; ZZ < NZ; ZZ++) {
          var vZ;
          const fZ = null !== (vZ = QZ[(CZ * IZ + uZ) * NZ + ZZ]) && void 0 !== vZ ? vZ : ky,
            aZ = AC(fZ, pZ),
            sZ = fZ >= Vy && fZ < Dy;
          KZ.push(null === aZ ? (0, vG.jsx)("circle", {
            cx: ZZ + .5,
            cy: uZ + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ZZ},${uZ}`) : (0, vG.jsx)("rect", {
            x: ZZ + .06,
            y: uZ + .06,
            width: .88,
            height: .88,
            fill: aZ,
            opacity: sZ && !pZ ? .5 + .5 * GZ : 1,
            onClick: ZZ => {
              ZZ.stopPropagation();
              const QZ = CC(fZ);
              yZ(QZ.key, QZ.params)
            }
          }, `${ZZ},${uZ}`))
        }
      return (0, vG.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, vG.jsx)("svg", {
          className: Is()("Baf2RxMapGrid", {
            Melted: pZ
          }),
          viewBox: `0 0 ${Math.max(1,NZ)} ${Math.max(1,IZ)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": rZ(`${cC}rxWhy_core`),
          onClick: () => {
            yZ(`${cC}rxWhy_core`, {})
          },
          children: KZ
        }), gZ > 1 && (0, vG.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, vG.jsx)("button", {
            type: "button",
            "aria-label": rZ(`${cC}rxLayerDown`),
            disabled: CZ <= 0,
            onClick: () => {
              sZ(CZ - 1)
            },
            children: "\u25bc"
          }), (0, vG.jsxs)("span", {
            children: [(0, vG.jsx)("span", {
              className: "HideNarrow",
              children: rZ(`${cC}rxLayer`, {
                n: String(CZ + 1),
                of: String(gZ)
              })
            }), (0, vG.jsx)("span", {
              className: "ShowNarrow",
              children: rZ(`${cC}rxLayerShort`, {
                n: String(CZ + 1),
                of: String(gZ)
              })
            })]
          }), (0, vG.jsx)("button", {
            type: "button",
            "aria-label": rZ(`${cC}rxLayerUp`),
            disabled: CZ >= gZ - 1,
            onClick: () => {
              sZ(CZ + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const SC = "buildAFactory2Game:",
      LC = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: My,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: fr,
        kind: "red"
      }],
      eC = [50, My, 100];

    function MC(ZZ) {
      let {
        stats: fZ,
        t: QZ,
        explain: aZ
      } = ZZ;
      const sZ = Ty(fZ),
        GZ = Math.max(1, fZ.fuelHeat, fZ.cooling, fZ.size),
        pZ = [
          ["fuel", `${SC}rxBarRods`, fZ.fuelHeat],
          ["cooling", `${SC}rxBarCooling`, fZ.cooling],
          ["size", `${SC}rxBarSize`, fZ.size]
        ];
      return (0, vG.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          aZ(`${SC}rxWhy_bars`)
        },
        children: [(0, vG.jsx)("span", {
          className: "Baf2RxMostLine",
          children: QZ(`${SC}rxMost`, {
            amount: vr(Math.min(fZ.fuelHeat, fZ.cooling, fZ.size))
          })
        }), (0, vG.jsx)("span", {
          className: "Baf2RxMostBars",
          children: pZ.map((ZZ => {
            let [fZ, aZ, pZ] = ZZ;
            return (0, vG.jsxs)("span", {
              className: Is()("Baf2RxMostBar", fZ, {
                Low: fZ === sZ
              }),
              children: [(0, vG.jsx)("small", {
                children: QZ(aZ)
              }), (0, vG.jsx)("i", {
                children: (0, vG.jsx)("b", {
                  style: {
                    width: 100 * pZ / GZ + "%"
                  }
                })
              })]
            }, fZ)
          }))
        })]
      })
    }

    function XC(ZZ) {
      var fZ;
      let {
        view: QZ,
        heat: sZ,
        settle: GZ,
        settleLine: pZ,
        settleBad: yZ,
        explain: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, us.J)(), {
        status: gZ
      } = QZ, IZ = gZ.baf2RxAt.join(","), [CZ, KZ] = (0, aZ.useState)((() => IC(QZ.inner)));
      (0, aZ.useEffect)((() => {
        KZ(IC(QZ.inner))
      }), [IZ, QZ.inner[1]]);
      const vZ = null !== (fZ = QZ.plan) && void 0 !== fZ ? fZ : ar(gZ),
        uZ = QZ.plan ? QZ.plan.powerPerUnit : gZ.baf2RxStats[8],
        qZ = null === sZ ? null : "alarm" === (zZ = Zr(gZ)) ? "red" : "hot" === zZ ? "hot" : "warm" === zZ ? "warm" : "cold";
      var zZ;
      const hZ = !gZ.baf2RxFormed && function(ZZ, fZ) {
          return 0 !== (ZZ.baf2RxFlags & fZ)
        }(gZ, iZ),
        oZ = gZ.baf2RxDamage,
        nZ = gZ.baf2RxDamageTrend;
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2RxCore", null !== qZ && void 0 !== qZ ? qZ : "plan"),
        children: [(0, vG.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, vG.jsx)(WC, {
            inner: QZ.inner,
            looks: QZ.looks,
            layer: CZ,
            setLayer: KZ,
            glow: gZ.baf2RxFormed ? gZ.baf2RxThrottle / 100 : 1,
            melted: hZ,
            explain: rZ
          }), (0, vG.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              rZ(`${SC}rxWhy_heat`)
            },
            children: [null !== sZ ? (0, vG.jsxs)(vG.Fragment, {
              children: [(0, vG.jsx)("b", {
                children: NZ(`${SC}rxHeatPct`, {
                  pct: String(sZ)
                })
              }), (0, vG.jsx)("span", {
                className: Is()("Baf2RxBand", qZ),
                children: NZ(`${SC}rxBand_${qZ}`)
              })]
            }) : (0, vG.jsx)("b", {
              children: NZ(`${SC}rxHeat`)
            }), null !== pZ && (0, vG.jsx)("span", {
              className: Is()("Baf2RxSettle", {
                Bad: yZ
              }),
              children: pZ
            }), oZ >= 1 && (0, vG.jsxs)("span", {
              className: Is()("Baf2RxDamage", nZ),
              children: [NZ(`${SC}rxDamageLine`, {
                pct: String(oZ)
              }), " \xb7 ", NZ(`${SC}rxDamage_${nZ}`), (0, vG.jsx)("i", {
                children: (0, vG.jsx)("b", {
                  style: {
                    width: `${Math.min(100,oZ)}%`
                  }
                })
              })]
            })]
          }), (0, vG.jsx)(EI, {
            max: fr,
            bands: LC,
            ticks: eC,
            now: sZ,
            settle: GZ,
            settleTone: yZ ? "bad" : null,
            onExplain: () => {
              rZ(`${SC}rxWhy_heat`)
            }
          })]
        }), (0, vG.jsx)(MC, {
          stats: vZ,
          t: NZ,
          explain: rZ
        }), uZ > 0 && (0, vG.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            rZ(`${SC}rxWhy_perPellet`)
          },
          children: NZ(`${SC}rxPerPellet`, {
            amount: vr(uZ)
          })
        })]
      })
    }

    function dC(ZZ, fZ) {
      var QZ;
      if (!ZZ.baf2RxStore) return {
        note: fZ(`${SC}rxUpTo`, {
          amount: vr(ZZ.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [aZ, sZ] = ZZ.baf2RxStore, GZ = sZ > 0 ? aZ / sZ : 0, pZ = String(Math.floor(100 * GZ)), yZ = null !== (QZ = ZZ.baf2RxStoreNetPerS) && void 0 !== QZ ? QZ : 0, rZ = function(ZZ) {
        var fZ, QZ;
        const [aZ, sZ] = null !== (fZ = ZZ.baf2RxStore) && void 0 !== fZ ? fZ : [0, 0], GZ = null !== (QZ = ZZ.baf2RxStoreNetPerS) && void 0 !== QZ ? QZ : 0;
        return sZ > 0 && aZ >= sZ - 1 ? "running" === ZZ.baf2RxState ? `${jI}rxStoreFull` : `${jI}rxStoreFullOnly` : GZ > .05 ? `${jI}rxStoreLine` : GZ < -.05 ? "running" === ZZ.baf2RxState ? `${jI}rxStoreUsesMore` : `${jI}rxStoreDraining` : `${jI}rxStorePct`
      }(ZZ);
      return {
        note: fZ(rZ, rZ === `${SC}rxStoreLine` ? {
          pct: pZ,
          time: CG(fZ, (sZ - aZ) / yZ)
        } : {
          pct: pZ
        }),
        share: GZ
      }
    }

    function EC(ZZ) {
      let {
        view: fZ,
        explain: QZ,
        preview: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), {
        status: GZ
      } = fZ, pZ = iy(Py(...fZ.dims)), yZ = GC(GZ), rZ = Math.min(Math.round(GZ.baf2RxFuel), pZ.fuel), NZ = "running" === GZ.baf2RxState, gZ = NZ ? pC(GZ.baf2RxOut, GZ.baf2RxMaxNow) : 0, IZ = function(ZZ, fZ, QZ) {
        const aZ = QC(ZZ),
          sZ = "cryo" === aZ.iC,
          GZ = QZ ? QZ.coolantSecs : aZ.pct >= 100 && ZZ.baf2RxOut >= 1 ? sC(ZZ, ZZ.baf2RxThrottle).coolantSecs : null;
        let pZ, yZ = !1;
        if (aZ.pct < 100) {
          const QZ = 1 === aZ.makersShort,
            GZ = !sZ && ZZ.baf2RxCryoOpen ? "OrCryo" : "";
          pZ = aZ.makersShort > 0 ? fZ(sZ ? `${SC}rxCryoAddMixer${QZ?"":"s"}` : `${SC}rxWaterAddCondenser${QZ?"":"s"}${GZ}`, {
            count: String(aZ.makersShort)
          }) : fZ(`${SC}rxWaterNeeds`, {
            rate: lI(aZ.needPerS)
          })
        } else if (null !== GZ) pZ = fZ(`${SC}rxWaterRunsOut`, {
          time: CG(fZ, GZ)
        });
        else if (aZ.waterBeside > 0) pZ = fZ(`${SC}rxCryoPlusWater`, {
          rate: lI(aZ.waterBeside)
        });
        else {
          const ZZ = function(ZZ) {
            return ZZ.inPerS <= 0 ? "rxWaterNoSupply" : ZZ.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(aZ);
          yZ = "rxWaterNoSupply" === ZZ, pZ = fZ(`${SC}${ZZ}`, {
            amount: vr(aZ.stored)
          })
        }
        return {
          kind: sZ ? "Cryo" : "Water",
          label: fZ(sZ ? `${SC}rxCryo` : `${SC}rxWater`),
          number: `${lI(aZ.usePerS)}/s`,
          preview: QZ ? `${lI(QZ.coolPerS)}/s` : null,
          note: pZ,
          tone: "noWater" === ZZ.baf2RxState ? "danger" : yZ ? "warn" : (rZ = aZ.pct, NZ = GZ, rZ < 100 ? "danger" : null === NZ ? null : NZ < 300 ? "danger" : "warn"),
          share: aZ.pct / 100,
          why: sZ ? `${SC}rxWhy_cryo` : `${SC}rxWhy_water`,
          short: aZ.pct < 100
        };
        var rZ, NZ
      }(GZ, sZ, aZ), CZ = rr(GZ, pZ.waste, yZ), KZ = dC(GZ, sZ), vZ = sC(GZ, GZ.baf2RxTarget), uZ = NZ && Math.abs(vZ.settle - GZ.baf2RxHeat) >= 3, qZ = aZ ? aZ.pelletsPerMin / 60 : null;
      return (0, vG.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vG.jsx)(XI, {
            kind: "Fuel",
            label: sZ(`${SC}rxFuel`),
            number: String(rZ),
            preview: null !== qZ && qZ > 0 && GZ.baf2RxFuel > 0 ? CG(sZ, GZ.baf2RxFuel / qZ) : null,
            note: GZ.baf2RxFuel <= 0 ? sZ(`${SC}rxFuelEmpty`) : yZ > 0 ? sZ(`${SC}rxFuelLeft`, {
              time: CG(sZ, GZ.baf2RxFuel / yZ)
            }) : sZ(1 === rZ ? `${SC}rxFuelPellet` : `${SC}rxFuelPellets`),
            tone: "noFuel" === GZ.baf2RxState ? "danger" : GZ.baf2RxFuel < 2 ? "warn" : null,
            share: GZ.baf2RxFuel / pZ.fuel,
            onExplain: () => {
              QZ(`${SC}rxWhy_fuel`)
            }
          }), (0, vG.jsx)(XI, {
            kind: IZ.kind,
            label: IZ.label,
            number: IZ.number,
            preview: IZ.preview,
            note: IZ.note,
            tone: IZ.tone,
            share: IZ.share,
            onExplain: () => {
              QZ(IZ.why)
            }
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vG.jsx)(dI, {
            kind: "Fuel",
            step: gZ,
            short: "noFuel" === GZ.baf2RxState
          }), (0, vG.jsx)(dI, {
            kind: IZ.kind,
            step: gZ,
            short: IZ.short || "noWater" === GZ.baf2RxState
          })]
        }), (0, vG.jsx)(XC, {
          view: fZ,
          heat: GZ.baf2RxHeat,
          settle: Math.min(fr, vZ.settle),
          settleLine: uZ ? sZ(`${SC}rxHeatSettles`, {
            pct: String(Math.round(vZ.settle)),
            time: CG(sZ, vZ.settleS)
          }) : null,
          settleBad: vZ.settle > 100,
          explain: QZ
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vG.jsx)(dI, {
            kind: "Power",
            step: gZ
          }), (0, vG.jsx)(dI, {
            kind: "Waste",
            step: NZ && GZ.baf2RxFuel - GZ.baf2RxPu > 0 ? gZ : 0,
            short: CZ.full
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vG.jsx)(XI, {
            kind: "Power",
            label: sZ(`${SC}rxPowerOut`),
            number: `\u26a1 ${vr(GZ.baf2RxOut)}/s`,
            preview: aZ ? vr(aZ.out) : null,
            note: KZ.note,
            share: KZ.share,
            onExplain: () => {
              QZ(`${SC}rxWhy_power`)
            }
          }), (0, vG.jsx)(XI, {
            kind: "Waste",
            label: sZ(`${SC}rxWaste`),
            number: `${Math.floor(GZ.baf2RxWaste)}/${pZ.waste}`,
            note: CZ.full ? sZ(`${SC}rxWasteFull`) : null !== CZ.fullInS ? sZ(`${SC}rxWasteFullIn`, {
              time: CG(sZ, CZ.fullInS)
            }) : sZ(`${SC}rxWasteSpent`),
            tone: "wasteFull" === GZ.baf2RxState ? "danger" : CZ.full ? "warn" : null,
            share: GZ.baf2RxWaste / pZ.waste,
            onExplain: () => {
              QZ(`${SC}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function tC(ZZ) {
      let {
        view: fZ,
        explain: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = fZ.plan;
      if (!sZ) return null;
      const GZ = sZ.fuelHeat <= 0 ? null : sZ.cooling > 0 ? Math.min(fr, 100 * sZ.fuelHeat / sZ.cooling) : fr,
        pZ = aZ(`${SC}rxPlanAtFull`);
      return (0, vG.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, vG.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vG.jsx)(XI, {
            kind: "Fuel",
            label: aZ(`${SC}rxFuel`),
            number: aZ(`${SC}rxPlanPerMin`, {
              amount: ur(sZ.pelletsPerMin)
            }),
            note: aZ(`${SC}rxPlanPellets`),
            onExplain: () => {
              QZ(`${SC}rxWhy_fuel`)
            }
          }), (0, vG.jsx)(XI, {
            kind: "Water",
            label: aZ(`${SC}rxWater`),
            number: `${lI(sZ.waterPerS)}/s`,
            note: fZ.status.baf2RxCryoOpen && sZ.waterPerS > 0 ? aZ(`${SC}rxPlanOrCryo`, {
              rate: lI(wy(sZ, Gf.f) * Gf.p)
            }) : pZ,
            onExplain: () => {
              QZ(`${SC}rxWhy_water`)
            }
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vG.jsx)(dI, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, vG.jsx)(dI, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, vG.jsx)(XC, {
          view: fZ,
          heat: null,
          settle: GZ,
          settleLine: null === GZ ? null : aZ(`${SC}rxPlanHeat`, {
            pct: String(Math.round(GZ))
          }),
          settleBad: null !== GZ && GZ > 100,
          explain: QZ
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, vG.jsx)(dI, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, vG.jsx)(dI, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, vG.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, vG.jsx)(XI, {
            kind: "Power",
            label: aZ(`${SC}rxPowerOut`),
            number: `\u26a1 ${vr(sZ.max)}/s`,
            note: pZ,
            onExplain: () => {
              QZ(`${SC}rxWhy_power`)
            }
          }), (0, vG.jsx)(XI, {
            kind: "Waste",
            label: aZ(`${SC}rxWaste`),
            number: aZ(`${SC}rxPlanPerMin`, {
              amount: ur(sZ.pelletsPerMin)
            }),
            note: aZ(`${SC}rxWasteSpent`),
            onExplain: () => {
              QZ(`${SC}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const iC = "buildAFactory2Game:";

    function HC(ZZ, fZ) {
      return 0 !== (ZZ.baf2RxFlags & fZ)
    }

    function PC(ZZ) {
      var fZ, QZ;
      let {
        store: sZ,
        close: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, us.J)(), yZ = TI(sZ), {
        explained: rZ,
        hinting: NZ,
        explain: gZ,
        explainOnce: IZ
      } = tI("baf2RxExplained"), CZ = (0, aZ.useCallback)(((ZZ, fZ) => {
        gZ(pZ(ZZ, fZ))
      }), [gZ, pZ]), KZ = (0, aZ.useCallback)(((ZZ, fZ) => {
        IZ(ZZ, pZ(ZZ, fZ))
      }), [IZ, pZ]), [vZ, uZ] = (0, aZ.useState)(!1), [qZ, zZ] = (0, aZ.useState)(!1), hZ = null === yZ || void 0 === yZ ? void 0 : yZ.status, oZ = null === hZ || void 0 === hZ ? void 0 : hZ.baf2RxAt.join(","), nZ = !0 === (null === hZ || void 0 === hZ ? void 0 : hZ.baf2RxFormed);
      (0, aZ.useEffect)((() => {
        zZ(!1), uZ(!1)
      }), [oZ, nZ]), (0, aZ.useEffect)((() => () => {
        sZ.closed()
      }), [sZ]);
      const JZ = void 0 !== hZ && HC(hZ, UZ),
        cZ = hZ ? nZ ? Zr(hZ) : null !== yZ && void 0 !== yZ && yZ.plan ? function(ZZ, fZ) {
          if (ZZ <= 0) return "off";
          if (fZ <= 0) return "alarm";
          const QZ = 100 * ZZ / fZ;
          return QZ < 50 ? "calm" : QZ < Ry ? "warm" : QZ <= 100 ? "hot" : "alarm"
        }(yZ.plan.fuelHeat, yZ.plan.cooling) : "off" : "off",
        bZ = hZ ? Qr(hZ) : null,
        AZ = yZ ? nZ ? NC(yZ.status) : function(ZZ) {
          var fZ, QZ;
          const {
            status: aZ
          } = ZZ;
          return gC({
            left: aZ.baf2RxNeed.reduce(((ZZ, fZ) => {
              let [, QZ] = fZ;
              return ZZ + QZ
            }), 0),
            bad: aZ.baf2RxBad,
            rods: null !== (fZ = null === (QZ = ZZ.plan) || void 0 === QZ ? void 0 : QZ.rods) && void 0 !== fZ ? fZ : 0,
            canFill: HC(aZ, HZ),
            melted: HC(aZ, iZ),
            idle: ZZ.looks.reduce(((ZZ, fZ) => ZZ + (fZ === Yy ? 1 : 0)), 0)
          })
        }(yZ) : null,
        WZ = NZ && null !== AZ && ("ok" === AZ.tone || "info" === AZ.tone),
        SZ = hZ ? function(ZZ) {
          const fZ = 0 !== (ZZ.baf2RxFlags & EZ),
            QZ = ZZ.baf2RxHeat < dy;
          return 0 !== (ZZ.baf2RxFlags & iZ) || QZ && (fZ || !ZZ.baf2RxFormed) ? null : ZZ.baf2RxFormed && !fZ ? {
            key: `${By}rxApartScram`,
            params: {}
          } : {
            key: `${By}rxApartCooling`,
            params: {
              pct: String(dy)
            }
          }
        }(hZ) : null,
        [LZ, eZ, MZ] = null !== (fZ = null === yZ || void 0 === yZ ? void 0 : yZ.dims) && void 0 !== fZ ? fZ : [0, 0, 0],
        XZ = `${LZ}\xd7${eZ}\xd7${MZ}`;
      return (0, vG.jsx)(gp.e, {
        close: GZ,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, vG.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, vG.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, vG.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, vG.jsx)(mI, {
                mood: cZ
              }), (0, vG.jsxs)("div", {
                children: [(0, vG.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: pZ(`${iC}rxTitle`)
                }), yZ && (0, vG.jsxs)("p", {
                  className: Is()("Baf2RxSubtitle", nZ && (null === bZ || void 0 === bZ ? void 0 : bZ.tone)),
                  children: [nZ && !JZ ? (0, vG.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": pZ(`${iC}rxChangeSize`),
                    onClick: () => {
                      if (!hZ) return;
                      const ZZ = HC(hZ, EZ);
                      var fZ;
                      (fZ = {
                        scram: ZZ,
                        heat: hZ.baf2RxHeat
                      }).scram && fZ.heat < dy ? uZ(!0) : CZ(ZZ ? `${iC}rxResizeCooling` : `${iC}rxResizeHot`, {
                        pct: String(dy)
                      })
                    },
                    children: [XZ, " \u270e"]
                  }) : XZ, " \xb7 ", pZ(nZ ? null !== (QZ = null === bZ || void 0 === bZ ? void 0 : bZ.label) && void 0 !== QZ ? QZ : `${iC}rxState_running` : `${iC}rxSubPlanShort`)]
                })]
              })]
            }), (0, vG.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [yZ && !JZ && (0, vG.jsx)(RI, {
                kind: "reactor",
                busy: yZ.busy.has("apart"),
                whyNot: SZ ? () => {
                  CZ(SZ.key, SZ.params)
                } : null,
                apart: () => {
                  sZ.tap("apart", (() => {
                    sZ.send("apart")
                  }))
                }
              }), (0, vG.jsx)(Ip.h, {
                onClick: GZ
              })]
            })]
          }), yZ && AZ && (0, vG.jsxs)("div", {
            className: "Baf2RxBody",
            children: [nZ ? (0, vG.jsx)(EC, {
              view: yZ,
              explain: CZ,
              preview: aC(yZ.status)
            }) : (0, vG.jsx)(tC, {
              view: yZ,
              explain: CZ
            }), (0, vG.jsx)(iI, {
              text: WZ ? `${yC(pZ,AZ)} ${pZ(`${iC}rxTapHint`)}` : yC(pZ, AZ),
              tone: AZ.tone,
              explained: rZ
            }), JZ ? (0, vG.jsxs)(vG.Fragment, {
              children: [(0, vG.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: pZ(`${iC}rxNotYours`)
              }), (0, vG.jsx)(DI, {
                status: yZ.status,
                store: sZ,
                readOnly: !0
              })]
            }) : nZ && !qZ ? (0, vG.jsxs)(vG.Fragment, {
              children: [(0, vG.jsx)(zC, {
                view: yZ,
                store: sZ,
                explain: CZ,
                explainOnce: KZ
              }), void 0 !== yZ.status.baf2RxLayout && UI(yZ.status) && (0, vG.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, vG.jsx)(DI, {
                  status: yZ.status,
                  store: sZ,
                  readOnly: !1,
                  bare: !0
                }), (0, vG.jsx)(VI, {
                  status: yZ.status,
                  store: sZ,
                  busy: yZ.busy.has("fill")
                })]
              })]
            }) : (0, vG.jsxs)(vG.Fragment, {
              children: [(0, vG.jsx)(hC, {
                view: yZ,
                store: sZ,
                keepSize: nZ ? () => {
                  zZ(!1)
                } : void 0
              }), Gr(yZ.dims, yZ.status.baf2RxDims) && (0, vG.jsx)(oC, {
                need: yZ.status.baf2RxNeed,
                explain: CZ
              }), (0, vG.jsx)(DI, {
                status: yZ.status,
                store: sZ,
                readOnly: !1
              })]
            }), vZ && (0, vG.jsx)(FI, {
              id: "baf2ResizeTitle",
              title: `${iC}rxResizeConfirmTitle`,
              body: `${iC}rxResizeConfirmBody`,
              yes: `${iC}rxChangeSize`,
              cancel: () => {
                uZ(!1)
              },
              confirm: () => {
                uZ(!1), zZ(!0)
              }
            })]
          })]
        })
      })
    }
    class UC {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ZZ) {
        this.view = ZZ;
        for (const fZ of this.listeners) fZ()
      }
      get() {
        return this.view
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
    }

    function kC(ZZ) {
      let {
        requests: fZ,
        store: QZ,
        power: sZ,
        water: GZ,
        reactor: pZ,
        battery: yZ,
        collider: rZ,
        terminal: NZ,
        quests: gZ,
        tutorial: IZ,
        close: CZ,
        leave: KZ,
        askIslands: vZ,
        showCore: uZ,
        openSocial: qZ
      } = ZZ;
      const {
        userContext: zZ
      } = (0, hy.d)(), hZ = zy.featureFlags.useSocialFeatures && zZ.isLoggedIn(), [oZ, nZ] = (0, aZ.useState)((() => QZ.get()));
      (0, aZ.useEffect)((() => QZ.subscribe((() => {
        nZ(QZ.get())
      }))), [QZ]);
      const JZ = "islands" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) ? oZ.backToCore : void 0;
      return (0, vG.jsxs)(Zy, {
        requests: fZ,
        children: ["core" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(wg, {
          view: oZ.core,
          close: CZ,
          askIslands: vZ
        }), "dropMap" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(fI, {
          message: oZ.dropMap,
          quests: gZ,
          close: CZ,
          leave: KZ
        }), "islands" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(hI, {
          message: oZ.islands,
          arrivedAtMs: oZ.arrivedAtMs,
          close: JZ ? () => {
            uZ(JZ)
          } : CZ,
          leave: KZ,
          openSocial: hZ ? qZ : null
        }), "quests" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(ug, {
          store: gZ,
          tutorial: IZ,
          close: CZ
        }), "transfer" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(PN, {
          message: oZ.transfer,
          arrivedAtMs: oZ.arrivedAtMs,
          close: CZ,
          leave: KZ
        }), "power" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(np, {
          store: sZ,
          close: CZ
        }), "water" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(Bp, {
          store: GZ,
          close: CZ
        }), "reactor" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(PC, {
          store: pZ,
          close: CZ
        }), "battery" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(JC, {
          store: yZ,
          close: CZ
        }), "collider" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(Br, {
          store: rZ,
          close: CZ
        }), "terminal" === (null === oZ || void 0 === oZ ? void 0 : oZ.kind) && (0, vG.jsx)(MI, {
          store: NZ,
          close: CZ,
          send: ZZ => {
            fZ.send(pf, ZZ)
          }
        })]
      })
    }
    var VC = QZ(66207);

    function DC(ZZ, fZ) {
      return ZZ.distSq - fZ.distSq
    }
    class YC {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ZZ, fZ, QZ, aZ) {
        let sZ = this.pool[this.list.length];
        sZ || (sZ = {
          x: 0,
          y: 0,
          distSq: 0,
          element: fZ,
          liftRem: QZ,
          dot: aZ
        }, this.pool.push(sZ)), sZ.x = ZZ.x, sZ.y = ZZ.y, sZ.distSq = ZZ.distSq, sZ.element = fZ, sZ.liftRem = QZ, sZ.dot = aZ, this.list.push(sZ)
      }
    }
    class OC {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ZZ, this.sizes = new WeakMap, this.observer = new ResizeObserver((ZZ => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const fZ of ZZ) {
            const ZZ = fZ.borderBoxSize[0];
            "dot" !== fZ.target.dataset.crowded && 0 !== ZZ.inlineSize && 0 !== ZZ.blockSize && this.sizes.set(fZ.target, {
              width: ZZ.inlineSize,
              height: ZZ.blockSize
            })
          }
        })), this.remPx = 16, this.ZC = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.RJ = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.RJ)
      }
      observe(ZZ) {
        this.observer.observe(ZZ)
      }
      unobserve(ZZ) {
        this.observer.unobserve(ZZ)
      }
      run(ZZ) {
        const fZ = ZZ.list;
        fZ.sort(DC);
        const QZ = this.pxPerVw,
          aZ = this.pxPerVh;
        this.ZC.length = 0, this.hud && this.ZC.push(...this.hud.boxes(performance.now()));
        for (const GZ of fZ) {
          var sZ;
          const ZZ = this.sizes.get(GZ.element);
          let fZ = "no";
          if (ZZ && ZZ.width > 0) {
            const sZ = GZ.x * QZ,
              pZ = GZ.y * aZ - GZ.liftRem * this.remPx;
            this.fit(sZ, pZ, ZZ.width, ZZ.height) || (fZ = GZ.dot && this.fit(sZ, pZ, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (sZ = GZ.element.dataset.crowded) && void 0 !== sZ ? sZ : "no") !== fZ && ("no" === fZ ? delete GZ.element.dataset.crowded : GZ.element.dataset.crowded = fZ), "hidden" !== fZ && (0, VC.c)(GZ.element, GZ.x, GZ.y)
        }
        fZ.length = 0
      }
      fit(ZZ, fZ, QZ, aZ) {
        const sZ = ZZ - QZ / 2,
          GZ = ZZ + QZ / 2,
          pZ = fZ - aZ,
          yZ = this.ZC;
        for (let rZ = 0; rZ < yZ.length; rZ += 4)
          if (sZ < yZ[rZ + 1] - 2 && GZ > yZ[rZ] + 2 && pZ < yZ[rZ + 3] - 2 && fZ > yZ[rZ + 2] + 2) return !1;
        return yZ.push(sZ, GZ, pZ, fZ), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.RJ)
      }
    }
    const FC = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class TC {
      constructor() {
        this.cards = FC.map((ZZ => document.getElementsByClassName(ZZ))), this.watched = FC.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ZZ) {
        ZZ - this.refreshedAt > 1e3 && (this.refreshedAt = ZZ, this.stale = !0);
        for (let QZ = 0; QZ < this.cards.length; QZ++) {
          var fZ;
          const ZZ = null !== (fZ = this.cards[QZ][0]) && void 0 !== fZ ? fZ : null;
          ZZ !== this.watched[QZ] && this.watch(QZ, ZZ)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ZZ = 0; ZZ < this.watched.length; ZZ++) this.watch(ZZ, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ZZ = this.list;
        ZZ.length = 0;
        for (const fZ of this.watched) {
          if (!fZ || fZ.closest(".NoRoom")) continue;
          const QZ = fZ.getBoundingClientRect();
          let aZ = QZ.top,
            sZ = QZ.bottom;
          if (fZ === this.watched[0] && this.hud) {
            const ZZ = this.hud.getBoundingClientRect();
            aZ = Math.max(aZ, ZZ.top), sZ = Math.min(sZ, ZZ.bottom)
          }
          QZ.width > 0 && sZ > aZ && ZZ.push(QZ.left, QZ.right, aZ, sZ)
        }
      }
      watch(ZZ, fZ) {
        const QZ = this.watched[ZZ];
        var aZ, sZ;
        (QZ && this.sizes.unobserve(QZ), this.watched[ZZ] = fZ, this.stale = !0, fZ && this.sizes.observe(fZ), 0 === ZZ) && (null === (aZ = this.hud) || void 0 === aZ || aZ.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.closest(".Baf2QuestHud")) && void 0 !== sZ ? sZ : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var RC = QZ(66216);
    class mC {
      constructor(ZZ) {
        this.onElement = ZZ, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ZZ) {
        const fZ = [];
        for (let QZ = 0; QZ + 4 < ZZ.length; QZ += 5) {
          const aZ = [ZZ[QZ], ZZ[QZ + 1], ZZ[QZ + 2]];
          fZ.push({
            key: aZ.join(","),
            pos: aZ,
            status: Ra[ZZ[QZ + 3]],
            kind: zf[ZZ[QZ + 4]]
          })
        }
        this.markers = fZ, this.keys = new Set(fZ.map((ZZ => {
          let {
            key: fZ
          } = ZZ;
          return fZ
        }))), this.notify()
      }
      covers(ZZ) {
        return this.keys.has(ZZ)
      }
      get() {
        return this.markers
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      bind(ZZ) {
        let fZ = this.refs.get(ZZ);
        return fZ || (fZ = fZ => {
          const QZ = this.elements.get(ZZ);
          var aZ, sZ;
          QZ && (null === (aZ = this.onElement) || void 0 === aZ || aZ.call(this, QZ, !1));
          fZ ? (this.elements.set(ZZ, fZ), null === (sZ = this.onElement) || void 0 === sZ || sZ.call(this, fZ, !0)) : (this.elements.delete(ZZ), this.refs.delete(ZZ))
        }, this.refs.set(ZZ, fZ)), fZ
      }
      onAfterRender(ZZ, fZ, QZ) {
        for (const aZ of this.markers) {
          const sZ = this.elements.get(aZ.key);
          if (!sZ) continue;
          const GZ = (0, RC.c)(sZ, ZZ, fZ, aZ.pos, 1.05, 24);
          GZ && QZ.add(GZ, sZ, .45, !0)
        }
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
    }
    const lC = {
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
    const xC = (0, aZ.memo)((function(ZZ) {
        let {
          status: fZ,
          kind: QZ,
          bindRef: aZ
        } = ZZ;
        const {
          t: sZ
        } = (0, us.J)(), GZ = function(ZZ, fZ) {
          var QZ;
          if ("noFuel" === ZZ) {
            var aZ, sZ;
            const ZZ = null === (aZ = Af[fZ]) || void 0 === aZ || null === (sZ = aZ.fuels) || void 0 === sZ ? void 0 : sZ.find((ZZ => lf.includes(ZZ)));
            return null !== ZZ && void 0 !== ZZ ? ZZ : lC.noFuel
          }
          return void 0 !== (null === (QZ = Af[fZ]) || void 0 === QZ ? void 0 : QZ.cryoMade) ? "noOutlet" === ZZ ? "Fluid Pipe" : "noInput" === ZZ ? "Biomass" : lC[ZZ] : lC[ZZ]
        }(fZ, QZ);
        return (0, vG.jsxs)("div", {
          className: Is()("Baf2StallMarker", fZ),
          ref: aZ,
          hidden: !0,
          children: [GZ && (0, vG.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, vG.jsx)(zs.d, {
              itemName: GZ,
              amount: 0
            })
          }), (0, vG.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === fZ ? "?" : "!"
          }), (0, vG.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: sZ(`buildAFactory2Game:stallTag_${fZ}`)
          })]
        })
      })),
      wC = (0, aZ.memo)((function(ZZ) {
        let {
          controller: fZ
        } = ZZ;
        const [QZ, sZ] = (0, aZ.useState)((() => fZ.get()));
        return (0, aZ.useEffect)((() => (sZ(fZ.get()), fZ.subscribe((() => {
          sZ(fZ.get())
        })))), [fZ]), (0, vG.jsx)("div", {
          className: "Baf2StallMarkers",
          children: QZ.map((ZZ => (0, vG.jsx)(xC, {
            status: ZZ.status,
            kind: ZZ.kind,
            bindRef: fZ.bind(ZZ.key)
          }, ZZ.key)))
        })
      })),
      jC = yQ.j + 150;
    class BC {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ZZ, fZ) {
        const QZ = fZ - ZZ;
        null === this.offset || QZ < this.offset ? this.offset = QZ : this.offset = Math.min(QZ, this.offset + .02 * (fZ - this.sampledAt)), this.sampledAt = fZ
      }
      toLocal(ZZ) {
        var fZ;
        return ZZ + (null !== (fZ = this.offset) && void 0 !== fZ ? fZ : 0) + jC
      }
    }
    var ZK = QZ(66223);
    const fK = 15 * Math.PI / 180,
      QK = Math.SQRT2,
      aK = [4, 2];

    function sK(ZZ, fZ) {
      const QZ = [1 / 0, 1 / 0, 1 / 0],
        aZ = [-1 / 0, -1 / 0, -1 / 0];
      for (const rZ of ZZ)
        for (let ZZ = 0; ZZ < 3; ZZ++) QZ[ZZ] = Math.min(QZ[ZZ], rZ[ZZ]), aZ[ZZ] = Math.max(aZ[ZZ], rZ[ZZ]);
      const sZ = (QZ[0] + aZ[0]) / 2,
        GZ = (QZ[1] + aZ[1]) / 2,
        pZ = (QZ[2] + aZ[2]) / 2;
      let yZ = 0;
      for (const rZ of ZZ) yZ = Math.max(yZ, Math.hypot(rZ[0] - sZ, rZ[1] - GZ, rZ[2] - pZ));
      return {
        x: sZ,
        y: GZ,
        z: pZ,
        r: yZ + fZ
      }
    }

    function GK(ZZ, fZ, QZ) {
      const aZ = fZ.x - ZZ.x,
        sZ = fZ.y - ZZ.y,
        GZ = fZ.z - ZZ.z,
        pZ = Math.sqrt(aZ * aZ + sZ * sZ + GZ * GZ);
      if (pZ <= fZ.r + 8) return 1;
      const yZ = fZ.r / pZ,
        rZ = Math.sqrt(1 - yZ * yZ),
        NZ = rZ < -ZZ.cosHalf,
        gZ = (aZ * ZZ.dx + sZ * ZZ.dy + GZ * ZZ.dz) / pZ;
      if (!NZ && gZ < ZZ.cosHalf * rZ - ZZ.sinHalf * yZ) return 0;
      const IZ = QZ * QK * ZZ.frameMs * ZZ.pxPerBlock / (pZ - fZ.r);
      for (let CZ = 0; CZ < aK.length; CZ++)
        if (IZ * aK[CZ] <= 1) return aK[CZ];
      return 1
    }

    function pK(ZZ, fZ) {
      return {
        name: ZZ,
        at: fZ,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const yK = [0, 0, 0];

    function rK(ZZ, fZ, QZ) {
      let [, aZ, sZ, GZ, pZ, yZ] = fZ;
      const rZ = yQ.d * (null !== pZ && void 0 !== pZ ? pZ : 1),
        NZ = [];
      for (let KZ = 0; KZ < aZ.length; KZ += 3) NZ.push([aZ[KZ] + .5, aZ[KZ + 1] + .65, aZ[KZ + 2] + .5]);
      const gZ = [];
      for (let KZ = 0; KZ < NZ.length - 1; KZ++) {
        const [ZZ, fZ] = [NZ[KZ], NZ[KZ + 1]];
        gZ.push([(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2])
      }
      const IZ = NZ.slice(1, -1),
        CZ = new Uint8Array(IZ.length);
      for (const KZ of null !== yZ && void 0 !== yZ ? yZ : []) CZ[KZ >> 1] |= 1 & KZ ? 2 : 1;
      return {
        island: ZZ,
        length: IZ.length,
        loop: GZ,
        cellsPerMs: rZ,
        edges: gZ,
        RP: IZ,
        bounds: sK([...gZ, ...IZ], .3),
        changed: !0,
        culled: !1,
        hide: CZ,
        items: sZ.map((ZZ => {
          let [fZ, aZ] = ZZ;
          return pK(fZ, (0, yQ.D)(fZ, aZ, QZ, rZ).at)
        }))
      }
    }

    function NK(ZZ, fZ) {
      const {
        items: QZ
      } = ZZ;
      if (0 === QZ.length) return;
      const aZ = ZZ.length / ZZ.cellsPerMs,
        sZ = Math.floor((fZ - QZ[0].at) / aZ) - 1;
      if (sZ > 0)
        for (const GZ of QZ) GZ.at += sZ * aZ
    }

    function gK(ZZ, fZ) {
      const QZ = Math.min(Math.floor(fZ), ZZ.length - 1),
        aZ = ZZ.hide[QZ];
      return 0 !== aZ && 0 !== (aZ & (fZ - QZ < .5 ? 1 : 2))
    }

    function IK(ZZ, fZ) {
      const QZ = Math.min(Math.floor(fZ), ZZ.length - 1),
        aZ = fZ - QZ,
        sZ = aZ < .5,
        GZ = sZ ? ZZ.edges[QZ] : ZZ.RP[QZ],
        pZ = sZ ? ZZ.RP[QZ] : ZZ.edges[QZ + 1],
        yZ = sZ ? 2 * aZ : 2 * aZ - 1;
      yK[0] = GZ[0] + (pZ[0] - GZ[0]) * yZ, yK[1] = GZ[1] + (pZ[1] - GZ[1]) * yZ, yK[2] = GZ[2] + (pZ[2] - GZ[2]) * yZ
    }
    const CK = Math.PI / 4;
    class KK {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new BC, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.RJ = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(ZZ) {
        const fZ = performance.now();
        this.clock.sample(ZZ.baf2BeltLinesAt, fZ), this.queue(ZZ.baf2BeltLinesAt, ZZ, 0, null, null, 0), this.applyDue(fZ)
      }
      onMoves(ZZ) {
        const fZ = performance.now(),
          QZ = ZZ.baf2BeltMovesAt;
        this.clock.sample(QZ, fZ);
        for (const [aZ, sZ, GZ, pZ] of ZZ.baf2BeltMoveList) null === sZ ? this.queue(QZ - GZ, null, aZ, null, null, null !== pZ && void 0 !== pZ ? pZ : 0) : this.queue(QZ - GZ, null, aZ, sZ, null !== pZ && void 0 !== pZ ? pZ : null, 0);
        this.applyDue(fZ)
      }
      start(ZZ) {
        this.pool = new ZK.d(ZZ, {
          scale: .3,
          yaw: CK
        }, 64), this.RJ(), window.addEventListener("resize", this.RJ)
      }
      onAfterRender(ZZ) {
        const {
          pool: fZ
        } = this;
        if (!fZ) return;
        const QZ = performance.now(),
          aZ = QZ - this.lastRenderAt;
        this.lastRenderAt = QZ, aZ < 100 && (this.frameMs += .1 * (aZ - this.frameMs));
        const sZ = QZ + this.frameMs;
        this.applyDue(sZ);
        const GZ = ZZ.cameraPosition,
          pZ = fZ.follow(GZ);
        this.setView(ZZ, GZ);
        const yZ = this.frame++;
        for (let rZ = 0; rZ < this.shown.length; rZ++) {
          const ZZ = this.shown[rZ],
            QZ = GK(this.view, ZZ.bounds, ZZ.cellsPerMs),
            aZ = ZZ.culled && 0 !== QZ;
          if (ZZ.culled = 0 === QZ, !pZ && !ZZ.changed && !aZ && (0 === QZ || (yZ + rZ) % QZ !== 0)) continue;
          ZZ.changed = !1, ZZ.loop && (NK(ZZ, sZ), (0, yQ.y)(ZZ.items, ZZ.length, sZ, ZZ.cellsPerMs));
          let GZ = ZZ.length;
          for (let yZ = 0; yZ < ZZ.items.length; yZ++) {
            const QZ = ZZ.items[yZ],
              aZ = (0, yQ.E)(QZ.at, GZ, sZ, ZZ.cellsPerMs);
            if (GZ = aZ - yQ.p, gK(ZZ, aZ)) {
              null === QZ.kind || QZ.hidden || (QZ.kind.hide(QZ.slot), QZ.hidden = !0);
              continue
            }
            let rZ = QZ.kind;
            if (null === rZ) {
              if (rZ = fZ.kindOf(QZ.name), null === rZ) continue;
              QZ.kind = rZ, QZ.slot = rZ.take(), QZ.hidden = !0, QZ.drawn = NaN
            } else if (aZ === QZ.drawn && !QZ.hidden && !pZ) continue;
            IK(ZZ, aZ), rZ.write(QZ.slot, yK[0], yK[1], yK[2]), QZ.hidden = !1, QZ.drawn = aZ
          }
        }
        fZ.commit()
      }
      dispose() {
        var ZZ;
        window.removeEventListener("resize", this.RJ), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ZZ = this.pool) || void 0 === ZZ || ZZ.dispose(), this.pool = null
      }
      setView(ZZ, fZ) {
        const {
          cameraDir: QZ,
          lastDir: aZ
        } = this, sZ = ZZ.cameraDirection;
        for (let gZ = 0; gZ < 3; gZ++) aZ[gZ] = QZ[gZ], QZ[gZ] = sZ[gZ];
        const GZ = QZ[0] * aZ[0] + QZ[1] * aZ[1] + QZ[2] * aZ[2],
          pZ = Number.isNaN(GZ) ? 0 : Math.acos(Math.min(1, Math.max(-1, GZ))),
          {
            width: yZ,
            height: rZ
          } = this,
          NZ = ZZ.tanHalfFovX;
        ! function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
          let yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ZZ.x = fZ[0], ZZ.y = fZ[1], ZZ.z = fZ[2], ZZ.dx = QZ[0], ZZ.dy = QZ[1], ZZ.dz = QZ[2];
          const rZ = Math.min(Math.PI, Math.atan(Math.sqrt(aZ * aZ + sZ * sZ)) + fK + yZ);
          ZZ.cosHalf = Math.cos(rZ), ZZ.sinHalf = Math.sin(rZ), ZZ.pxPerBlock = GZ / (2 * sZ), ZZ.frameMs = pZ
        }(this.view, fZ, QZ, NZ, NZ * rZ / yZ, rZ * window.devicePixelRatio, this.frameMs, pZ)
      }
      queue(ZZ, fZ, QZ, aZ, sZ, GZ) {
        const pZ = Math.max(this.clock.toLocal(ZZ), this.lastPendingAt);
        this.lastPendingAt = pZ, this.pending.push({
          at: pZ,
          lines: fZ,
          line: QZ,
          name: aZ,
          pos: sZ,
          idx: GZ
        })
      }
      applyDue(ZZ) {
        const {
          pending: fZ
        } = this;
        for (; this.pendingHead < fZ.length && fZ[this.pendingHead].at <= ZZ;) {
          const ZZ = fZ[this.pendingHead++];
          if (ZZ.lines) this.applyLines(ZZ.lines, ZZ.at), ZZ.lines = null;
          else {
            const fZ = this.lines.get(ZZ.line);
            fZ && this.applyMove(fZ, ZZ, ZZ.at)
          }
        }
        this.pendingHead === fZ.length ? (fZ.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > fZ.length && (fZ.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ZZ, fZ) {
        this.clearIsland(ZZ.baf2BeltIsland);
        for (const QZ of ZZ.baf2BeltLineList) this.lines.set(QZ[0], rK(ZZ.baf2BeltIsland, QZ, fZ));
        this.shown = [...this.lines.values()]
      }
      applyMove(ZZ, fZ, QZ) {
        let {
          name: aZ,
          pos: sZ,
          idx: GZ
        } = fZ;
        ZZ.changed = !0, ZZ.loop && (NK(ZZ, QZ), (0, yQ.y)(ZZ.items, ZZ.length, QZ, ZZ.cellsPerMs)), null !== aZ && null !== sZ ? (0, yQ.A)(ZZ.items, ZZ.length, pK(aZ, QZ), sZ, QZ, ZZ.cellsPerMs) : null !== aZ ? ZZ.items.push(pK(aZ, QZ)) : ZZ.items.length > GZ && this.release((0, yQ.G)(ZZ.items, ZZ.length, QZ, ZZ.cellsPerMs, GZ))
      }
      clearIsland(ZZ) {
        for (const [fZ, QZ] of this.lines)
          if (QZ.island === ZZ) {
            for (const ZZ of QZ.items) this.release(ZZ);
            this.lines.delete(fZ)
          }
      }
      release(ZZ) {
        null !== ZZ.kind && (ZZ.kind.release(ZZ.slot), ZZ.kind = null, ZZ.slot = -1, ZZ.hidden = !0, ZZ.drawn = NaN)
      }
    }
    var vK = QZ(42900),
      uK = QZ(66228);

    function qK(ZZ) {
      let {
        depth: fZ,
        store: QZ,
        t: sZ
      } = ZZ;
      const GZ = function(ZZ) {
        const [fZ, QZ] = (0, aZ.useState)(ZZ.lastPlayerY());
        return (0, UN.i)(Ss, QZ), (0, aZ.useEffect)((() => {
          QZ(ZZ.lastPlayerY())
        }), [ZZ]), fZ
      }(QZ);
      if (null === GZ) return null;
      const [pZ, yZ] = fZ, rZ = GZ > pZ ? pZ : null !== yZ && GZ < yZ ? yZ : null, NZ = {
        y: IG(GZ),
        target: null === rZ ? "" : IG(rZ)
      };
      return (0, vG.jsx)("span", {
        className: Is()("Baf2QuestDepth", {
          Reached: null === rZ
        }),
        children: sZ(`${YN}${null===rZ?"questDepthReached":"questDepth"}`, NZ)
      })
    }

    function zK(ZZ) {
      let {
        also: fZ,
        view: QZ,
        t: aZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, vG.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, vG.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, vG.jsx)("strong", {
            children: aZ(`${YN}questAlsoDownHere`)
          }), (0, vG.jsx)("span", {
            className: "Baf2QuestChips",
            children: fZ.map((ZZ => {
              let [fZ, sZ, GZ, pZ] = ZZ;
              return (0, vG.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": aZ(`${YN}questAlsoItem`, {
                  item: FN(aZ, QZ.itemNames[fZ], fZ),
                  have: String(sZ),
                  need: String(GZ)
                }),
                children: [(0, vG.jsx)(mN, {
                  item: fZ
                }), (0, vG.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${sZ}/${GZ}`
                }), null !== pZ && (0, vG.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: aZ(`${YN}questAlsoDepth`, {
                    y: IG(pZ)
                  })
                })]
              }, fZ)
            }))
          })]
        })]
      })
    }

    function hK(ZZ) {
      const fZ = ZZ.firstElementChild,
        QZ = fZ ? fZ.scrollHeight - fZ.clientHeight : 0;
      return ZZ.getBoundingClientRect().height + Math.max(0, QZ)
    }

    function oK(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (fZ.every((fZ => fZ.bottom <= ZZ))) return ZZ;
      let aZ = 0;
      for (const {
          bottom: sZ
        }
        of fZ) {
        if (sZ > ZZ + QZ || sZ <= aZ) continue;
        fZ.some((ZZ => ZZ.top < sZ - .5 && ZZ.bottom > sZ + .5)) || (aZ = sZ)
      }
      return aZ > 0 ? aZ : ZZ
    }

    function nK(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
      const QZ = ZZ.getBoundingClientRect().top,
        aZ = [],
        sZ = document.createTreeWalker(fZ, NodeFilter.SHOW_TEXT),
        GZ = document.createRange(),
        pZ = ZZ => {
          ZZ.height > 0 && aZ.push({
            top: ZZ.top - QZ,
            bottom: ZZ.bottom - QZ
          })
        };
      for (let NZ = sZ.nextNode(); NZ; NZ = sZ.nextNode()) {
        var yZ, rZ;
        if (null !== (yZ = NZ.textContent) && void 0 !== yZ && yZ.trim() && (null === (rZ = NZ.parentElement) || void 0 === rZ || !rZ.closest(".Baf2QuestStepMark"))) {
          GZ.selectNodeContents(NZ);
          for (const ZZ of GZ.getClientRects()) pZ(ZZ)
        }
      }
      for (const NZ of fZ.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) pZ(NZ.getBoundingClientRect());
      return aZ
    }
    var JK = QZ(6829),
      cK = QZ(7358);

    function bK(ZZ) {
      let {
        expanded: fZ,
        inventoryOpen: QZ,
        children: sZ
      } = ZZ;
      const GZ = (0, aZ.useRef)(null);
      return (0, aZ.useEffect)((() => {
        const ZZ = GZ.current,
          aZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".RightElements"),
          sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.firstElementChild;
        if (!ZZ || !aZ || !sZ) return;
        const pZ = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          yZ = `${pZ}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, uK.c)(yZ, [aZ, sZ], (() => {
          const GZ = [...document.querySelectorAll(pZ)];
          if (0 === GZ.length && !(0, cK.f)()) return;
          const yZ = aZ.getBoundingClientRect(),
            rZ = 0 === GZ.length ? yZ.top : Math.max(...GZ.map((ZZ => ZZ.getBoundingClientRect().bottom))),
            NZ = QZ ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (NZ) {
            const fZ = parseFloat(getComputedStyle(sZ).marginLeft) + parseFloat(getComputedStyle(sZ).marginRight),
              QZ = yZ.right - NZ.getBoundingClientRect().right - 8 - fZ;
            ZZ.style.setProperty("--baf2-quest-room", `${QZ}px`), ZZ.classList.toggle("NoRoom", QZ < 150)
          } else ZZ.style.removeProperty("--baf2-quest-room"), ZZ.classList.remove("NoRoom");
          const gZ = rZ - yZ.top + 8,
            IZ = function(ZZ, fZ, QZ) {
              const aZ = fZ.getBoundingClientRect(),
                sZ = ZZ.getBoundingClientRect(),
                GZ = (0, JK.j)(sZ.left, sZ.right, aZ.top + QZ);
              if (null !== GZ && GZ < aZ.bottom) return GZ - aZ.top;
              return aZ.height - (parseFloat(getComputedStyle(fZ).paddingBottom) || 0)
            }(ZZ, aZ, gZ) - 8,
            CZ = window.innerHeight / 2 - yZ.top;
          ZZ.classList.remove("Tight");
          const KZ = hK(sZ),
            {
              top: vZ,
              maxHeight: uZ
            } = function(ZZ, fZ, QZ, aZ, sZ) {
              const GZ = Math.min(QZ, Math.max(0, fZ - ZZ)),
                pZ = sZ ? ZZ : Math.max(ZZ, Math.min(aZ - GZ / 2, fZ - GZ));
              return {
                top: pZ,
                maxHeight: Math.max(0, fZ - pZ)
              }
            }(gZ, IZ, KZ, CZ, (0, KG.c)());
          let qZ = uZ;
          if (!fZ && KZ > uZ) {
            qZ = KZ <= uZ + 8 ? KZ : oK(uZ, nK(sZ), 8);
            const fZ = sZ.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (fZ && nK(sZ, fZ).some((ZZ => ZZ.bottom > qZ))) {
              ZZ.classList.add("Tight");
              const fZ = hK(sZ);
              qZ = fZ <= uZ + 8 ? fZ : oK(uZ, nK(sZ), 8)
            }
          }
          ZZ.style.top = `${vZ}px`, ZZ.style.maxHeight = `${qZ}px`
        }))
      }), [QZ, fZ]), (0, vG.jsx)("div", {
        ref: GZ,
        className: Is()("Baf2QuestHud", {
          Expanded: fZ
        }),
        children: sZ
      })
    }

    function AK(ZZ) {
      let {
        amount: fZ,
        t: QZ
      } = ZZ;
      return (0, vG.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, vG.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, vG.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: QZ(`${YN}questStepsDone`, {
            amount: String(fZ)
          })
        })]
      })
    }

    function WK(ZZ) {
      let {
        pulse: fZ
      } = ZZ;
      return 0 === fZ ? null : (0, vG.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, fZ)
    }

    function SK(ZZ) {
      var fZ;
      let {
        store: QZ
      } = ZZ;
      const sZ = (0, UN.k)(Ws, QZ.get()),
        [GZ, pZ] = (0, aZ.useState)(!1),
        {
          t: yZ
        } = (0, us.J)(),
        rZ = (0, KG.f)(),
        NZ = (0, rs.p)(),
        gZ = "inventory" === (0, Ns.x)(NZ),
        IZ = NZ.length > 0 && !gZ;
      if (! function(ZZ) {
          return null !== ZZ.name || null !== ZZ.side
        }(sZ) || IZ || "off" === sZ.tutorial) return null;
      const CZ = Es(sZ.rows),
        KZ = CZ.filter((ZZ => ZZ.done)).length,
        vZ = function(ZZ, fZ) {
          const QZ = Ps(ZZ);
          let aZ = 0;
          return ZZ.filter(((ZZ, sZ) => !!ZZ.justFinished || !(ZZ.done || sZ < QZ || aZ > fZ) && (aZ++, !0)))
        }(sZ.rows, rZ ? 0 : 2),
        uZ = rZ ? vZ : function(ZZ, fZ) {
          const QZ = fZ.filter((ZZ => !ZZ.justFinished));
          if (QZ.length < 2) return [...fZ];
          const aZ = ZZ.indexOf(QZ[0]),
            sZ = ZZ.indexOf(QZ[QZ.length - 1]),
            GZ = new Set(Es(ZZ));
          return ZZ.filter(((ZZ, QZ) => fZ.includes(ZZ) || ZZ.done && GZ.has(ZZ) && QZ > aZ && QZ < sZ))
        }(sZ.rows, vZ),
        qZ = GZ ? sZ.rows : uZ,
        zZ = GZ || rZ ? [] : function(ZZ, fZ) {
          const QZ = new Array(fZ.length + 1).fill(0),
            aZ = new Set(Es(ZZ));
          let sZ = 0;
          for (const GZ of ZZ) sZ < fZ.length && GZ === fZ[sZ] ? sZ++ : GZ.done && aZ.has(GZ) && QZ[sZ]++;
          return QZ
        }(sZ.rows, uZ),
        hZ = GZ || uZ.length < sZ.rows.length || null !== sZ.reward,
        oZ = ds(sZ),
        nZ = oZ ? yZ(`${YN}questLineComplete`) : sZ.tier ? wN(yZ, sZ.tier) : yZ(`${YN}currentQuest`),
        JZ = function(ZZ) {
          var fZ, QZ;
          if (ds(ZZ)) return null;
          const aZ = null === (fZ = ZZ.chapters) || void 0 === fZ ? void 0 : fZ.find((fZ => {
            let [QZ] = fZ;
            return QZ === ZZ.tier
          }));
          if (!aZ) return null;
          const sZ = aZ[1].filter((ZZ => !ZZ[4]));
          if (0 === sZ.length) return null;
          const GZ = null === (QZ = ZZ.name) || void 0 === QZ ? void 0 : QZ[0],
            pZ = ZZ => sZ.findIndex((fZ => fZ[0] === GZ && (!ZZ || !fZ[3]))),
            yZ = pZ(!0),
            rZ = yZ >= 0 ? yZ : pZ(!1);
          if (rZ >= 0) return [rZ + 1, sZ.length];
          const NZ = sZ.filter((ZZ => ZZ[3])).length;
          return [Math.min(NZ + 1, sZ.length), sZ.length]
        }(sZ);
      return (0, vG.jsx)(vK.e, {
        placement: "topRight",
        children: (0, vG.jsx)(bK, {
          expanded: GZ,
          inventoryOpen: gZ,
          children: (0, vG.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: ON,
            children: [null !== sZ.name && (0, vG.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, vG.jsx)(WK, {
                pulse: sZ.pulse
              }), (0, vG.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, vG.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [nZ, JZ && (0, vG.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": yZ(`${YN}questPlaceLabel`, {
                      n: String(JZ[0]),
                      total: String(JZ[1])
                    }),
                    children: yZ(`${YN}questPlace`, {
                      n: String(JZ[0]),
                      total: String(JZ[1])
                    })
                  }), sZ.tier && sZ.core && !oZ && (0, vG.jsx)(jN, {
                    core: sZ.core,
                    t: yZ
                  })]
                })
              }), (0, vG.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: yZ(`${YN}${sZ.name[0]}`, TN(sZ.name[1]))
              }), (CZ.length > 1 || hZ) && (0, vG.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [CZ.length > 1 && (0, vG.jsx)(BN, {
                  rows: CZ,
                  t: yZ
                }), hZ && (0, vG.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": GZ,
                  onClick: () => {
                    pZ(!GZ)
                  },
                  children: [(0, vG.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: yZ(`${YN}questStepsToggle`, {
                      done: String(KZ),
                      total: String(CZ.length)
                    })
                  }), (0, vG.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: GZ ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, vG.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [qZ.map(((ZZ, fZ) => {
                  var GZ;
                  const pZ = ZZ.current && sZ.depth;
                  return (0, vG.jsxs)(aZ.Fragment, {
                    children: [(null !== (GZ = zZ[fZ]) && void 0 !== GZ ? GZ : 0) > 0 && (0, vG.jsx)(AK, {
                      amount: zZ[fZ],
                      t: yZ
                    }), (0, vG.jsx)(Zg, {
                      row: ZZ,
                      view: sZ,
                      t: yZ,
                      extra: pZ && (0, vG.jsx)(qK, {
                        depth: pZ,
                        store: QZ,
                        t: yZ
                      })
                    })]
                  }, ZZ.id)
                })), (null !== (fZ = zZ[qZ.length]) && void 0 !== fZ ? fZ : 0) > 0 && (0, vG.jsx)(AK, {
                  amount: zZ[qZ.length],
                  t: yZ
                }), sZ.also.length > 0 && (0, vG.jsx)(zK, {
                  also: sZ.also,
                  view: sZ,
                  t: yZ
                })]
              }), GZ && sZ.reward && (0, vG.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [yZ(`${YN}questReward`), (0, vG.jsx)(mN, {
                  item: sZ.reward
                }), FN(yZ, sZ.itemNames[sZ.reward], sZ.reward)]
              })]
            }), sZ.side && (0, vG.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Ms(sZ, Date.now()) && (0, vG.jsx)(WK, {
                pulse: sZ.sideCameUpAt
              }), (0, vG.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: yZ(`${YN}questSide`)
              }), (0, vG.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: yZ(`${YN}${sZ.side.name[0]}`, TN(sZ.side.name[1]))
              }), (0, vG.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, vG.jsx)(Zg, {
                  row: sZ.side.row,
                  view: sZ,
                  t: yZ
                })
              })]
            })]
          })
        })
      })
    }
    const LK = "baf2ToastView";
    class eK {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ZZ, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ZZ,
          holdMs: fZ
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ZZ = this.dropCovered();
          ZZ && this.show(ZZ.message, ZZ.holdMs)
        }), 250));
        const QZ = this.dropCovered();
        null !== QZ && (QZ.holdMs > 0 || "baf2ToastCelebrate" === QZ.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ZZ.baf2ToastStyle && this.show(QZ.message, QZ.holdMs);
        const aZ = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ZZ.baf2ToastStyle && aZ > 0) return this.pending = {
          message: ZZ,
          holdMs: fZ
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ZZ = this.pending;
          this.pending = null, ZZ && this.present(ZZ.message, ZZ.holdMs)
        }), aZ));
        this.present(ZZ, fZ)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ZZ, fZ) {
        this.clearTimers(), this.pending = null;
        const QZ = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ZZ.baf2ToastText,
          style: ZZ.baf2ToastStyle,
          swapped: QZ,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ZZ.baf2ToastStyle ? 1500 : fZ), this.jI();
        const aZ = Math.min(8e3, Math.max(1e3, ZZ.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), aZ)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.jI(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.jI()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ZZ = this.covering;
        return this.covering = null, ZZ
      }
      jI() {
        cs.l.jI(LK, this.view, !0)
      }
    }
    var MK = QZ(92),
      XK = QZ(1902);
    const dK = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function EK(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = (0, UN.k)(LK, fZ.get()),
        aZ = null !== (0, rs.u)(),
        sZ = QZ && (0, vG.jsxs)("div", {
          className: Is()("Baf2Toast", dK[QZ.style], {
            Swapped: QZ.swapped,
            Leaving: QZ.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === QZ.style && (0, vG.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, vG.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, vG.jsx)(hs.c, {
              text: QZ.text
            })
          })]
        }, QZ.id);
      return aZ ? (0, MK.createPortal)((0, vG.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: sZ
      }), (0, XK.f)()) : (0, vG.jsx)(vK.e, {
        children: sZ
      })
    }
    const tK = "baf2AreaView";
    class iK {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ZZ, fZ) {
        fZ && function(ZZ) {
          return "home" === ZZ.baf2AreaPlace && void 0 !== ZZ.baf2AreaNameText
        }(ZZ) ? this.held = ZZ : this.show(ZZ)
      }
      release() {
        const ZZ = this.held;
        null !== ZZ && this.show(ZZ)
      }
      show(ZZ) {
        this.clearTimer(), this.held = null;
        const fZ = void 0 === ZZ.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ZZ,
          ms: fZ
        }, this.jI(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.jI()
        }), fZ)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      jI() {
        cs.l.jI(tK, this.view, !0)
      }
    }

    function HK(ZZ) {
      var fZ;
      let {
        store: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, us.J)(), sZ = (0, UN.k)(tK, QZ.get());
      if (!sZ) return null;
      const {
        area: GZ
      } = sZ, pZ = GZ.baf2AreaResetMinutes;
      return (0, vG.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": GZ.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${sZ.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, vG.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), GZ.baf2AreaHeading && (0, vG.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: aZ(GZ.baf2AreaHeading)
        }), (0, vG.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (fZ = GZ.baf2AreaNameText) && void 0 !== fZ ? fZ : aZ(GZ.baf2AreaName)
        }), GZ.baf2AreaNote && (0, vG.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: aZ(GZ.baf2AreaNote)
        }), void 0 !== pZ && (0, vG.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: aZ("buildAFactory2Game:areaWildsReset", {
            time: CG(aZ, 60 * pZ)
          })
        })]
      }, sZ.id)
    }
    const PK = "baf2GearGauge";
    class UK {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      HC(ZZ) {
        var fZ;
        if (this.clearLinger(), null === ZZ.gearPowerKind) return void this.set(null);
        const QZ = "jetpack" === ZZ.gearPowerKind && (aZ = ZZ.gearChargeState, sZ = ZZ.gearCharge, "flying" === aZ || "charging" === aZ || "outOfCharge" === aZ || "ceiling" === aZ || "offPlot" === aZ || "noPower" === aZ && sZ <= 0);
        var aZ, sZ;
        const GZ = !0 === (null === (fZ = this.view) || void 0 === fZ ? void 0 : fZ.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          pZ = QZ || "jetpack" === ZZ.gearPowerKind && GZ;
        this.set({
          gauge: ZZ,
          jetShown: pZ
        }), pZ && !QZ && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ZZ) {
        this.view = ZZ, cs.l.jI(PK, ZZ, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const kK = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function VK(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const QZ = (0, UN.k)(PK, fZ.get());
      return QZ ? "jetpack" === QZ.gauge.gearPowerKind ? (0, vG.jsx)(DK, {
        view: QZ
      }) : (0, vG.jsx)(YK, {
        gauge: QZ.gauge
      }) : null
    }

    function DK(ZZ) {
      let {
        view: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), {
        gauge: aZ
      } = fZ, sZ = aZ.gearChargeMax > 0 ? Math.max(0, Math.min(1, aZ.gearCharge / aZ.gearChargeMax)) : 0, GZ = kK[aZ.gearChargeState], pZ = GZ ? QZ(GZ) : null;
      return (0, vG.jsxs)("div", {
        className: Is()("Baf2JetArc", {
          Shown: fZ.jetShown,
          Low: sZ < .2,
          Warm: sZ >= .2 && sZ < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - sZ)
        },
        "aria-hidden": !fZ.jetShown,
        children: [(0, vG.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, vG.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: OK,
            pathLength: 100
          }), (0, vG.jsx)("path", {
            className: "Baf2JetArcFill",
            d: OK,
            pathLength: 100
          })]
        }), (0, vG.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * sZ), "%"]
        }), pZ && (0, vG.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: pZ
        })]
      })
    }

    function YK(ZZ) {
      let {
        gauge: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), aZ = function(ZZ, fZ) {
        switch (fZ.gearPowerKind) {
          case "skyPack":
            return ZZ("buildAFactory2Game:gearSkyPack", {
              charge: fZ.gearCharge,
              max: fZ.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ZZ("buildAFactory2Game:gearIslandDraw", {
              power: sf(fZ.gearIslandPower),
              cost: sf(fZ.gearCostPerUse)
            });
          case "barrier":
            return ZZ("buildAFactory2Game:gearBarrier", {
              shield: Math.round(fZ.gearCharge),
              max: fZ.gearChargeMax,
              power: sf(fZ.gearIslandPower)
            });
          default:
            return null
        }
      }(QZ, fZ);
      return null === aZ ? null : (0, vG.jsx)(vK.e, {
        children: (0, vG.jsx)("div", {
          className: Is()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === fZ.gearChargeState || "outOfCharge" === fZ.gearChargeState
          }),
          role: "status",
          children: aZ
        })
      })
    }
    const OK = (() => {
      const ZZ = ZZ => {
        const fZ = ZZ * Math.PI / 180;
        return `${(40*Math.cos(fZ)).toFixed(2)} ${(40*Math.sin(fZ)).toFixed(2)}`
      };
      return `M ${ZZ(160)} A 40 40 0 1 1 ${ZZ(380)}`
    })();
    class FK {
      constructor(ZZ) {
        this.onElement = ZZ, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      HC(ZZ) {
        let fZ = ZZ.baf2LabelsReset || ZZ.baf2LabelsIsland !== this.island;
        fZ && (this.labels.clear(), this.island = ZZ.baf2LabelsIsland);
        for (const [QZ, aZ, sZ, GZ, pZ] of ZZ.baf2LabelsList) {
          const ZZ = `${QZ},${aZ},${sZ}`,
            yZ = this.labels.get(ZZ);
          null === GZ ? fZ = this.labels.delete(ZZ) || fZ : yZ && yZ.item === GZ && (yZ.count === pZ || yZ.count >= 0 && pZ >= 0) ? yZ.count !== pZ && (yZ.count = pZ, this.writeCount(ZZ, pZ)) : (this.labels.set(ZZ, {
            key: ZZ,
            pos: [QZ, aZ, sZ],
            item: GZ,
            count: pZ
          }), this.writeCount(ZZ, pZ), fZ = !0)
        }
        if (this.changes++, fZ) {
          this.snapshot = [...this.labels.values()];
          for (const ZZ of this.listeners) ZZ()
        }
      }
      bindCount(ZZ) {
        const fZ = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ZZ}`;
        let QZ = this.countRefs.get(fZ);
        return QZ || (QZ = QZ => {
          var aZ, sZ;
          QZ ? (this.countElements.set(fZ, QZ), this.writeCount(ZZ, null !== (aZ = null === (sZ = this.labels.get(ZZ)) || void 0 === sZ ? void 0 : sZ.count) && void 0 !== aZ ? aZ : -1)) : (this.countElements.delete(fZ), this.countRefs.delete(fZ))
        }, this.countRefs.set(fZ, QZ)), QZ
      }
      setCountWords(ZZ) {
        this.countWords = ZZ;
        for (const [fZ, QZ] of this.labels) this.writePart(`words|${fZ}`, ZZ(QZ.count), QZ.count)
      }
      writeCount(ZZ, fZ) {
        this.writePart(`bare|${ZZ}`, gG(fZ), fZ), this.countElements.has(`words|${ZZ}`) && this.writePart(`words|${ZZ}`, this.countWords(fZ), fZ)
      }
      writePart(ZZ, fZ, QZ) {
        const aZ = this.countElements.get(ZZ);
        if (!aZ || QZ < 0) return;
        const sZ = aZ.firstChild;
        sZ && 3 === sZ.nodeType && !sZ.nextSibling ? sZ.nodeValue !== fZ && (sZ.nodeValue = fZ) : aZ.textContent !== fZ && (aZ.textContent = fZ)
      }
      list() {
        return this.snapshot
      }
      at(ZZ) {
        return this.labels.get(`${ZZ[0]},${ZZ[1]},${ZZ[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      bind(ZZ) {
        let fZ = this.refs.get(ZZ);
        return fZ || (fZ = fZ => {
          const QZ = this.elements.get(ZZ);
          var aZ, sZ;
          QZ && (null === (aZ = this.onElement) || void 0 === aZ || aZ.call(this, QZ, !1));
          fZ ? (this.elements.set(ZZ, fZ), null === (sZ = this.onElement) || void 0 === sZ || sZ.call(this, fZ, !0)) : (this.elements.delete(ZZ), this.refs.delete(ZZ))
        }, this.refs.set(ZZ, fZ)), fZ
      }
      onAfterRender(ZZ, fZ, QZ, aZ) {
        for (const sZ of this.snapshot) {
          const GZ = this.elements.get(sZ.key);
          if (!GZ) continue;
          if (aZ(sZ.key)) {
            (0, VC.d)(GZ, !0);
            continue
          }
          const pZ = (0, RC.c)(GZ, ZZ, fZ, sZ.pos, 1.1, 24);
          pZ && QZ.add(pZ, GZ, 0, !1)
        }
      }
    }
    const TK = (0, aZ.memo)((function(ZZ) {
        let {
          item: fZ
        } = ZZ;
        return (0, vG.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, vG.jsx)(zs.d, {
            itemName: fZ,
            amount: 0
          })
        })
      })),
      RK = (0, aZ.memo)((function(ZZ) {
        let {
          label: fZ,
          bindRef: QZ,
          countRef: aZ,
          wordsRef: sZ
        } = ZZ;
        return (0, vG.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: QZ,
          hidden: !0,
          children: [(0, vG.jsx)(TK, {
            item: fZ.item
          }), fZ.count >= 0 && (0, vG.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, vG.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: sZ
            }), (0, vG.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: aZ
            })]
          })]
        })
      })),
      mK = (0, aZ.memo)((function(ZZ) {
        let {
          store: fZ
        } = ZZ;
        const {
          t: QZ
        } = (0, us.J)(), [sZ, GZ] = (0, aZ.useState)((() => fZ.list()));
        return (0, aZ.useEffect)((() => (GZ(fZ.list()), fZ.subscribe((() => {
          GZ(fZ.list())
        })))), [fZ]), (0, aZ.useEffect)((() => {
          fZ.setCountWords((ZZ => QZ("buildAFactory2Game:labelSiloCount", {
            count: gG(ZZ)
          })))
        }), [fZ, QZ]), (0, vG.jsx)("div", {
          className: "Baf2IslandLabels",
          children: sZ.map((ZZ => -2 === ZZ.count ? null : (0, vG.jsx)(RK, {
            label: ZZ,
            bindRef: fZ.bind(ZZ.key),
            countRef: fZ.bindCount(ZZ.key),
            wordsRef: fZ.bindCount(ZZ.key, "words")
          }, ZZ.key)))
        })
      })),
      lK = {
        read: () => !0,
        write: () => {}
      };

    function xK(ZZ) {
      return `${ZZ[0]},${ZZ[1]},${ZZ[2]}`
    }

    function wK(ZZ) {
      let [fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ, CZ] = ZZ;
      const KZ = void 0 === IZ || void 0 === CZ ? function(ZZ) {
        return [Math.floor((ZZ - 1) / 2), 0]
      }(GZ) : [IZ, CZ];
      return {
        kind: 0 === rZ ? "reactor" : "battery",
        box: tQ([fZ, QZ, aZ], sZ, GZ, pZ, yZ, KZ),
        formed: 1 === NZ,
        level: gZ
      }
    }
    class jK {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lK;
        this.guideSetting = ZZ, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ZZ.read()
      }
      HC(ZZ) {
        var fZ;
        const QZ = new Map;
        for (const aZ of ZZ.baf2RxPlanList) {
          const ZZ = wK(aZ);
          QZ.set(xK(ZZ.box.ctrl), ZZ)
        }
        this.plans = QZ, this.layouts = new Map((null !== (fZ = ZZ.baf2RxLayouts) && void 0 !== fZ ? fZ : []).map((ZZ => {
          let [fZ, QZ, aZ, sZ] = ZZ;
          return [xK([fZ, QZ, aZ]), sZ]
        }))), this.predicted.clear(), ZZ.baf2RxFormedAt && (this.formed = {
          ctrl: ZZ.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const aZ of [...this.startersOff]) {
          const ZZ = QZ.get(aZ);
          ZZ && !ZZ.formed || this.startersOff.delete(aZ)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ZZ => this.planByKey(ZZ)))
      }
      planAt(ZZ) {
        return this.planByKey(xK(ZZ))
      }
      predictSize(ZZ, fZ) {
        this.predicted.set(xK(ZZ), fZ), this.changed()
      }
      unpredict(ZZ) {
        this.predicted.delete(xK(ZZ)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ZZ) {
        var fZ;
        const QZ = xK(ZZ);
        return this.predicted.has(QZ) ? null : null !== (fZ = this.layouts.get(QZ)) && void 0 !== fZ ? fZ : null
      }
      showsStarter(ZZ) {
        return !this.startersOff.has(xK(ZZ))
      }
      setStarter(ZZ, fZ) {
        const QZ = xK(ZZ);
        fZ ? this.startersOff.delete(QZ) : this.startersOff.add(QZ), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ZZ) {
        this.guide = ZZ, this.guideSetting.write(ZZ), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ZZ) {
        const fZ = this.plans.get(ZZ);
        if (!fZ) return null;
        const QZ = this.predicted.get(ZZ);
        return QZ ? {
          ...fZ,
          box: HQ(fZ.box, fZ.kind, QZ[0], QZ[1], QZ[2])
        } : fZ
      }
      changed() {
        this.version++;
        for (const ZZ of this.listeners) ZZ()
      }
    }
    var BK = QZ(913),
      Zv = QZ(66001);

    function fv(ZZ, fZ) {
      const QZ = ZZ.w - 2,
        aZ = ZZ.d - 2;
      return 1 === function(ZZ, fZ, QZ, aZ) {
        const [sZ, GZ, pZ] = ZZ;
        if (Number(sZ <= 2) + Number(GZ <= 2) + Number(pZ <= 2) >= 2) return function(ZZ, fZ, QZ) {
          return (ZZ + fZ + QZ) % 2 === 0 ? 1 : 3
        }(fZ, QZ, aZ);
        const [yZ, rZ] = sZ >= GZ && sZ >= pZ ? [QZ, aZ] : GZ >= pZ ? [fZ, aZ] : [fZ, QZ];
        return yZ % 2 === 0 && rZ % 2 === 0 ? 1 : 3
      }([QZ, ZZ.h - 2, aZ], fZ % QZ, Math.floor(fZ / (QZ * aZ)), Math.floor(fZ / QZ) % aZ) ? "rod" : "channel"
    }

    function Qv(ZZ, fZ, QZ) {
      if ("reactor" !== ZZ.kind || ZZ.formed || !fZ) return !1;
      const aZ = kQ(ZZ.box);
      for (let sZ = 0; sZ < aZ; sZ++) {
        const ZZ = QZ(sZ);
        if (null !== ZZ && JQ(ZZ)) return !1
      }
      return !0
    }

    function av(ZZ, fZ, QZ, aZ, sZ) {
      var GZ;
      let pZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const yZ = TQ(ZZ.box, fZ),
        rZ = xQ(ZZ.kind, yZ, QZ);
      if ("wrong" === rZ || "blocked" === rZ) return "wrong";
      if (!sZ) return null;
      if ("inside" === yZ && "reactor" === ZZ.kind && "Air" === cQ(QZ)) {
        if (null !== pZ) {
          var NZ;
          const QZ = HI[PI(pZ, RQ(ZZ.box, fZ))];
          return QZ && null !== (NZ = gr(QZ)) && void 0 !== NZ ? NZ : null
        }
        if (aZ) return fv(ZZ.box, RQ(ZZ.box, fZ))
      }
      if ("missing" !== rZ) return null;
      const gZ = wQ(ZZ.kind, yZ);
      return null === gZ ? null : null !== (GZ = gr(gZ)) && void 0 !== GZ ? GZ : null
    }
    const sv = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gv(ZZ, fZ, QZ) {
      const aZ = QZ => {
        const aZ = fZ(OQ(ZZ.box, QZ));
        return null !== aZ && function(ZZ, fZ) {
          return "reactor" !== ZZ.kind || fZ !== DQ(ZZ.box) && "inside" !== TQ(ZZ.box, fZ)
        }(ZZ, QZ) && "ok" !== xQ(ZZ.kind, TQ(ZZ.box, QZ), aZ)
      };
      if (QZ) {
        const GZ = FQ(ZZ.box, [Math.floor(QZ[0]), Math.floor(QZ[1]), Math.floor(QZ[2])]);
        if (GZ >= 0 && (aZ(GZ) || (sZ = GZ, "reactor" === ZZ.kind && "inside" === TQ(ZZ.box, sZ) && "Air" === fZ(OQ(ZZ.box, sZ))))) return GZ
      }
      var sZ;
      const GZ = kQ(ZZ.box);
      for (let pZ = 0; pZ < GZ; pZ++)
        if (aZ(pZ)) return pZ;
      return -1
    }

    function pv(ZZ, fZ) {
      return Math.floor(fZ / (ZZ.w * ZZ.d))
    }

    function yv(ZZ, fZ, QZ) {
      return QZ >= 0 && pv(ZZ, fZ) > pv(ZZ, QZ)
    }

    function rv(ZZ, fZ) {
      return fZ >= 0 && ZZ.h >= 3 && pv(ZZ, fZ) === ZZ.h - 1
    }

    function Nv(ZZ) {
      const fZ = cQ(ZZ);
      return fZ === gQ || "Collider" === fZ || "Laser" === fZ || fZ.startsWith("_Collider ")
    }

    function gv(ZZ, fZ, QZ, aZ) {
      if (aZ(ZZ)) return null;
      if (!sv.every((fZ => {
          let [aZ, sZ, GZ] = fZ;
          const pZ = QZ([ZZ[0] + aZ, ZZ[1] + sZ, ZZ[2] + GZ]);
          return null !== pZ && !MQ("reactor", pZ) && "reactor" !== bQ(pZ)
        }))) return null;
      const sZ = XQ("reactor").min,
        GZ = tQ([ZZ[0], ZZ[1], ZZ[2]], function(ZZ, fZ) {
          const QZ = fZ[0] - (ZZ[0] + .5),
            aZ = fZ[2] - (ZZ[2] + .5);
          return Math.abs(QZ) >= Math.abs(aZ) ? QZ >= 0 ? 2 : 4 : aZ >= 0 ? 1 : 3
        }(ZZ, fZ), sZ, sZ, sZ, iQ("reactor", sZ)),
        pZ = DQ(GZ);
      let yZ = !0;
      for (let rZ = 0; rZ < kQ(GZ) && yZ; rZ++) {
        if (rZ === pZ) continue;
        const ZZ = OQ(GZ, rZ),
          fZ = QZ(ZZ);
        yZ = !aZ(ZZ) && (null === fZ || !Nv(fZ))
      }
      return {
        box: GZ,
        fits: yZ
      }
    }
    const Iv = Nr,
      Cv = "baf2Goal",
      Kv = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      vv = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      uv = .4;

    function qv(ZZ, fZ) {
      let [QZ, aZ, sZ] = ZZ;
      const GZ = (0, Zv.u)([QZ - .02, aZ - .02, sZ - .02], [QZ + 1.02, aZ + 1.02, sZ + 1.02], .07);
      return fZ && (GZ.push([
        [QZ + .5, aZ + 1 + .7, sZ + .5],
        [.08, 1.4, .08]
      ]), GZ.push([
        [QZ + .5, aZ + 1 + 1.4 + .2, sZ + .5],
        [uv, uv, uv]
      ])), GZ
    }

    function zv(ZZ, fZ) {
      let [QZ, aZ, sZ] = fZ;
      return ZZ.isBlockInLoadedChunk(QZ, aZ, sZ) ? ZZ.blockIdToBlockName(ZZ.getBlockId(QZ, aZ, sZ)) : null
    }
    let hv = null;
    const ov = new Set;
    let nv = null;

    function Jv(ZZ) {
      hv = ZZ;
      for (const fZ of ov) fZ(ZZ)
    }
    class cv {
      constructor(ZZ) {
        var fZ;
        this.plans = ZZ, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (fZ = ZZ => {
          var fZ, QZ;
          this.setGoal(null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.goal) && void 0 !== fZ ? fZ : null, null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.startsBattery) && void 0 !== QZ && QZ)
        }, nv ??= [cs.l.subscribe("setDirectionArrow", (ZZ => {
          let {
            id: fZ,
            position: QZ,
            text: aZ
          } = ZZ;
          fZ === Cv && Jv({
            goal: [Math.floor(QZ[0]), Math.floor(QZ[1]), Math.floor(QZ[2])],
            startsBattery: JSON.stringify(null !== aZ && void 0 !== aZ ? aZ : null).includes("arrowStartBattery")
          })
        })), cs.l.subscribe("clearDirectionArrow", (ZZ => {
          let {
            id: fZ
          } = ZZ;
          null !== fZ && fZ !== Cv || Jv(null)
        }))], ov.add(fZ), fZ(hv), () => {
          ov.delete(fZ)
        })
      }
      onAfterRender(ZZ, fZ) {
        const QZ = performance.now();
        if (this.cues.length > 0) {
          const fZ = .55 + .45 * Math.sin(QZ / 1100 * Math.PI * 2);
          for (const QZ of this.cues) ZZ.setGameMesh(QZ, {
            visibility: fZ
          })
        }
        if (QZ - this.lastCheckMs < 150) return;
        this.lastCheckMs = QZ;
        const aZ = this.plans.all().filter((ZZ => {
            const [QZ, aZ, sZ] = ZZ.box.ctrl;
            return (!ZZ.formed || null !== this.plans.layoutOf(ZZ.box.ctrl)) && (QZ - fZ[0]) ** 2 + (aZ - fZ[1]) ** 2 + (sZ - fZ[2]) ** 2 <= 2304
          })),
          sZ = function(ZZ, fZ) {
            const QZ = BK.h.IC,
              aZ = new Map;
            for (const GZ of fZ) {
              const fZ = OQ(GZ.box, 0),
                pZ = OQ(GZ.box, kQ(GZ.box) - 1),
                yZ = [Math.min(fZ[0], pZ[0]), Math.min(fZ[1], pZ[1]), Math.min(fZ[2], pZ[2])].map((ZZ => Math.floor(ZZ / QZ))),
                rZ = [Math.max(fZ[0], pZ[0]), Math.max(fZ[1], pZ[1]), Math.max(fZ[2], pZ[2])].map((ZZ => Math.floor(ZZ / QZ)));
              for (let QZ = yZ[0]; QZ <= rZ[0]; QZ++)
                for (let fZ = yZ[1]; fZ <= rZ[1]; fZ++)
                  for (let GZ = yZ[2]; GZ <= rZ[2]; GZ++) {
                    var sZ;
                    aZ.set(`${QZ},${fZ},${GZ}`, null !== (sZ = ZZ.getChunkVersion(QZ, fZ, GZ)) && void 0 !== sZ ? sZ : -1)
                  }
            }
            return aZ
          }(ZZ, aZ);
        this.plans.getVersion() === this.storeVersion && (function(ZZ, fZ) {
          if (ZZ.size !== fZ.size) return !1;
          for (const [QZ, aZ] of ZZ)
            if (fZ.get(QZ) !== aZ) return !1;
          return !0
        }(sZ, this.chunkVersions) || QZ - this.lastRescanMs < 600) || (this.lastRescanMs = QZ, this.storeVersion = this.plans.getVersion(), this.chunkVersions = sZ, this.redraw(ZZ, aZ))
      }
      dispose(ZZ) {
        this.unwatch(), hv = null, this.clearMeshes(ZZ), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ZZ, fZ) {
        var QZ;
        (null === ZZ || void 0 === ZZ ? void 0 : ZZ.join()) === (null === (QZ = this.goal) || void 0 === QZ ? void 0 : QZ.join()) && fZ === this.startsBattery || (this.goal = ZZ, this.startsBattery = fZ, this.storeVersion = -1)
      }
      redraw(ZZ, fZ) {
        const QZ = fZ => zv(ZZ, fZ),
          aZ = new Map,
          sZ = [],
          GZ = this.plans.guideOn();
        for (const NZ of fZ) {
          const ZZ = GZ && Qv(NZ, this.plans.showsStarter(NZ.box.ctrl), (ZZ => QZ(OQ(NZ.box, ZZ)))),
            fZ = "reactor" === NZ.kind ? this.plans.layoutOf(NZ.box.ctrl) : null,
            pZ = GZ && !NZ.formed ? Gv(NZ, QZ, this.goal) : -1;
          pZ >= 0 && sZ.push([OQ(NZ.box, pZ), rv(NZ.box, pZ)]);
          const yZ = kQ(NZ.box);
          for (let sZ = 0; sZ < yZ; sZ++) {
            const yZ = OQ(NZ.box, sZ),
              rZ = QZ(yZ),
              gZ = null === rZ ? null : av(NZ, sZ, rZ, ZZ, GZ, fZ);
            if (null !== gZ) {
              const ZZ = "wrong" !== gZ && yv(NZ.box, sZ, pZ),
                fZ = ZZ ? `${gZ}Dim` : gZ;
              let QZ = aZ.get(fZ);
              QZ || (QZ = {
                draw: {
                  ghost: gZ,
                  dim: ZZ
                },
                list: []
              }, aZ.set(fZ, QZ)), QZ.list.push(yZ)
            }
          }
        }
        if (GZ && this.startsBattery && this.goal) {
          const [ZZ, fZ, sZ] = this.goal, GZ = [];
          for (const [aZ, pZ, yZ] of Kv) {
            const rZ = [ZZ + aZ, fZ + pZ, sZ + yZ];
            "Air" === QZ(rZ) && GZ.push(rZ)
          }
          if (GZ.length > 0) {
            var pZ;
            const ZZ = null !== (pZ = aZ.get("cell")) && void 0 !== pZ ? pZ : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ZZ.list.push(...GZ), aZ.set("cell", ZZ)
          }
        }
        const yZ = [...aZ.keys()].sort(),
          rZ = [...yZ.map((ZZ => `${ZZ}:${aZ.get(ZZ).list.join(";")}`)), `cue:${sZ.join(";")}`].join("|");
        if (rZ !== this.shownKey) {
          this.shownKey = rZ, this.clearMeshes(ZZ);
          for (const fZ of yZ) {
            const {
              draw: QZ,
              list: sZ
            } = aZ.get(fZ);
            this.meshes.push(this.build(ZZ, QZ, sZ))
          }
          for (const [fZ, QZ] of sZ) this.cues.push((0, Zv.p)(ZZ, qv(fZ, QZ), vv))
        }
      }
      build(ZZ, fZ, QZ) {
        let {
          ghost: aZ,
          dim: sZ
        } = fZ;
        const {
          size: GZ,
          colour: pZ,
          alpha: yZ
        } = Iv[aZ], rZ = QZ[0], NZ = [], gZ = [];
        for (const [IZ, CZ, KZ] of QZ)(0, Zv.h)(NZ, gZ, [IZ - rZ[0] + .5, CZ - rZ[1] + .5, KZ - rZ[2] + .5], [GZ, GZ, GZ]);
        return ZZ.createGameMesh({
          positions: NZ,
          indices: gZ
        }, {
          rgb: pZ,
          alpha: yZ * (sZ ? .3 : 1)
        }, rZ)
      }
      clearMeshes(ZZ) {
        for (const fZ of [...this.meshes, ...this.cues]) ZZ.disposeGameMesh(fZ);
        this.meshes = [], this.cues = []
      }
    }
    const bv = [.56, .83, 1],
      Av = [1, .3, .25];
    class Wv {
      constructor(ZZ) {
        this.plans = ZZ, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ZZ, fZ, QZ) {
        var aZ;
        const sZ = performance.now();
        if (sZ - this.lastCheckMs < 150) return;
        this.lastCheckMs = sZ;
        const GZ = fZ => zv(ZZ, fZ),
          pZ = null === (aZ = ZZ.dD(fZ)) || void 0 === aZ ? void 0 : aZ.name,
          yZ = pZ && "Reactor Frame" === cQ(pZ) ? ZZ.getTargetedBlock() : null,
          rZ = yZ ? [yZ.jH[0], yZ.jH[1], yZ.jH[2]] : null,
          NZ = null !== rZ && "Air" === GZ(rZ) && rZ.every(((ZZ, fZ) => Math.abs(ZZ + .5 - QZ[fZ]) <= 8)) ? gv(rZ, QZ, GZ, (ZZ => this.inPlan(ZZ))) : null,
          gZ = NZ ? `${NZ.box.ctrl.join()}|${NZ.box.rot}|${NZ.fits}` : "";
        gZ !== this.shownKey && this.show(ZZ, gZ, NZ)
      }
      dispose(ZZ) {
        this.clear(ZZ), this.shownKey = ""
      }
      inPlan(ZZ) {
        return this.plans.all().some((fZ => FQ(fZ.box, ZZ) >= 0))
      }
      show(ZZ, fZ, QZ) {
        if (this.clear(ZZ), this.shownKey = fZ, !QZ) return;
        const {
          box: aZ,
          fits: sZ
        } = QZ, GZ = sZ ? bv : Av, {
          lo: pZ,
          hi: yZ
        } = qr(aZ);
        this.meshes.push((0, Zv.p)(ZZ, (0, Zv.u)(pZ, yZ, .05), {
          rgb: GZ,
          alpha: 1
        }));
        const rZ = [],
          NZ = OQ(aZ, 0)[1];
        for (let gZ = 0; gZ < aZ.w * aZ.d; gZ++) {
          const [ZZ, , fZ] = OQ(aZ, gZ);
          rZ.push([
            [ZZ + .5, NZ + .02 + .01, fZ + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, Zv.p)(ZZ, rZ, {
          rgb: GZ,
          alpha: .25
        }))
      }
      clear(ZZ) {
        for (const fZ of this.meshes) ZZ.disposeGameMesh(fZ);
        this.meshes = []
      }
    }
    const Sv = "buildAFactory2Game:";

    function Lv(ZZ, fZ, QZ) {
      const aZ = ZZ => {
          const [QZ, aZ, sZ] = ZZ.box.ctrl;
          return QZ === fZ[0] && aZ === fZ[1] && sZ === fZ[2]
        },
        sZ = ZZ.find((ZZ => aZ(ZZ) || FQ(ZZ.box, fZ) >= 0));
      if (!sZ) return null;
      const GZ = function(ZZ, fZ, QZ) {
        const {
          w: aZ,
          h: sZ,
          d: GZ
        } = ZZ.box, pZ = "reactor" === ZZ.kind ? `${Sv}rxTitle` : `${Sv}batTitle`;
        if (ZZ.formed) return {
          key: `${Sv}lookPlanFormed`,
          kindKey: pZ,
          w: aZ,
          h: sZ,
          d: GZ,
          count: 0
        };
        let yZ = 0,
          rZ = 0;
        for (let gZ = 0; gZ < kQ(ZZ.box); gZ++) {
          const fZ = QZ(OQ(ZZ.box, gZ)),
            aZ = null === fZ ? "ok" : xQ(ZZ.kind, TQ(ZZ.box, gZ), fZ);
          yZ += "missing" === aZ ? 1 : 0, rZ += "wrong" === aZ || "blocked" === aZ ? 1 : 0
        }
        const NZ = function(ZZ, fZ, QZ) {
          if (fZ < 0 || null === QZ) return;
          const aZ = TQ(ZZ.box, fZ),
            sZ = xQ(ZZ.kind, aZ, QZ);
          return "blocked" === sZ ? `${Sv}lookWhy_blocked` : "wrong" === sZ ? "ctrl" === aZ ? `${Sv}lookWhy_ctrl` : `${Sv}lookWhy_reactor_${aZ}` : void 0
        }(ZZ, FQ(ZZ.box, fZ), QZ([fZ[0], fZ[1], fZ[2]]));
        if (yZ > 0) return {
          key: `${Sv}lookPlanToBuild`,
          kindKey: pZ,
          w: aZ,
          h: sZ,
          d: GZ,
          count: yZ,
          why: NZ
        };
        if (rZ > 0) return {
          key: `${Sv}lookPlanTakeOut`,
          kindKey: pZ,
          w: aZ,
          h: sZ,
          d: GZ,
          count: rZ,
          why: NZ
        };
        return {
          key: "reactor" === ZZ.kind ? `${Sv}lookPlanNoRods` : `${Sv}lookPlanDone`,
          kindKey: pZ,
          w: aZ,
          h: sZ,
          d: GZ,
          count: 0
        }
      }(sZ, fZ, QZ);
      return "reactor" === sZ.kind && aZ(sZ) ? {
        ...GZ,
        ctrl: !0
      } : GZ
    }

    function ev(ZZ, fZ) {
      return ZZ === fZ || null !== ZZ && null !== fZ && ZZ.key === fZ.key && ZZ.kindKey === fZ.kindKey && ZZ.w === fZ.w && ZZ.h === fZ.h && ZZ.d === fZ.d && ZZ.count === fZ.count && ZZ.why === fZ.why && ZZ.ctrl === fZ.ctrl
    }

    function Mv() {
      return performance.now()
    }
    class Xv {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mv;
        this.now = ZZ, this.sentAt = void 0, this.sentAt = ZZ()
      }
      answered() {
        return this.age() > As.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class dv {
      constructor() {
        this.echoes = []
      }
      add(ZZ) {
        this.echoes = this.echoes.filter((ZZ => !ZZ.answered())), this.echoes.push(ZZ)
      }
      answered() {
        var ZZ, fZ;
        return null === (ZZ = null === (fZ = this.echoes.at(-1)) || void 0 === fZ ? void 0 : fZ.answered()) || void 0 === ZZ || ZZ
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ZZ => ZZ.answered()))
      }
      age() {
        var ZZ, fZ;
        return null !== (ZZ = null === (fZ = this.echoes.at(-1)) || void 0 === fZ ? void 0 : fZ.age()) && void 0 !== ZZ ? ZZ : null
      }
      clear() {
        this.echoes = []
      }
    }
    class Ev {
      constructor(ZZ) {
        this.send = ZZ, this.value = null, this.sent = null, this.echoes = new dv, this.down = !1, this.timer = null
      }
      shown(ZZ) {
        return null === this.value ? ZZ : this.down || this.value !== this.sent ? this.value : ZZ === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ZZ) : this.value
      }
      pendingFor(ZZ) {
        return null !== this.value && this.value === this.sent && ZZ !== this.value ? this.echoes.age() : null
      }
      assume(ZZ, fZ) {
        this.disarm(), this.down = !1, this.value = ZZ, this.sent = ZZ, this.echoes.clear(), this.echoes.add(fZ)
      }
      press() {
        this.down = !0
      }
      drag(ZZ) {
        this.value = ZZ, this.arm(this.down ? 1e3 : 400)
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
      arm(ZZ) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ZZ)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class tv {
      constructor() {
        this.pending = new Map
      }
      set(ZZ, fZ, QZ) {
        var aZ;
        const sZ = null !== (aZ = this.pending.get(ZZ)) && void 0 !== aZ ? aZ : {
          on: fZ,
          echoes: new dv
        };
        sZ.on = fZ, sZ.echoes.add(QZ), this.pending.set(ZZ, sZ)
      }
      shown(ZZ) {
        let fZ = ZZ;
        for (const [QZ, {
            on: aZ,
            echoes: sZ
          }] of this.pending) 0 !== (ZZ & QZ) === aZ && sZ.agreeCounts() || sZ.answered() ? this.pending.delete(QZ) : fZ = aZ ? fZ | QZ : fZ & ~QZ;
        return fZ
      }
      pendingMask() {
        let ZZ = 0;
        for (const fZ of this.pending.keys()) ZZ |= fZ;
        return ZZ
      }
      pendingFor(ZZ) {
        let fZ = null;
        for (const [aZ, {
            on: sZ,
            echoes: GZ
          }] of this.pending) {
          if (void 0 !== ZZ && 0 !== (ZZ & aZ) === sZ) continue;
          const pZ = GZ.age();
          var QZ;
          if (null !== pZ) fZ = Math.max(null !== (QZ = fZ) && void 0 !== QZ ? QZ : 0, pZ)
        }
        return fZ
      }
      clear() {
        this.pending.clear()
      }
    }
    class iv {
      constructor() {
        this.dims = null, this.echoes = new dv, this.unmet = null
      }
      shown(ZZ) {
        var fZ;
        return this.dims && (Hv(this.dims, ZZ) && this.echoes.agreeCounts() || this.echoes.answered()) && (Hv(this.dims, ZZ) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (fZ = this.dims) && void 0 !== fZ ? fZ : ZZ
      }
      takeUnmet() {
        const ZZ = this.unmet;
        return this.unmet = null, ZZ
      }
      set(ZZ, fZ) {
        this.dims = ZZ, this.echoes.add(fZ)
      }
      pendingFor(ZZ) {
        return null === this.dims || ZZ && Hv(this.dims, ZZ) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Hv(ZZ, fZ) {
      return ZZ[0] === fZ[0] && ZZ[1] === fZ[1] && ZZ[2] === fZ[2]
    }
    class Pv {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Mv;
        this.now = ZZ, this.taps = new Map
      }
      tap(ZZ, fZ, QZ) {
        return !this.busy(ZZ) && (this.taps.set(ZZ, {
          at: this.now(),
          done: fZ
        }), QZ(), !0)
      }
      settle(ZZ) {
        for (const [fZ, QZ] of [...this.taps]) QZ.done(ZZ) && this.taps.delete(fZ)
      }
      busy(ZZ) {
        const fZ = this.taps.get(ZZ);
        return !!fZ && (!(this.now() - fZ.at >= As.d) || (this.taps.delete(ZZ), !1))
      }
      busyIds() {
        const ZZ = new Set;
        for (const fZ of [...this.taps.keys()]) this.busy(fZ) && ZZ.add(fZ);
        return ZZ
      }
      clear() {
        this.taps.clear()
      }
    }

    function Uv() {
      return performance.now()
    }

    function kv(ZZ) {
      const fZ = ZZ.baf2RxNeed.map((ZZ => {
        let [fZ, QZ] = ZZ;
        return [fZ, QZ]
      }));
      return JSON.stringify([ZZ.baf2RxFormed, fZ, ZZ.baf2RxBad, ZZ.baf2RxCells])
    }

    function Vv(ZZ, fZ) {
      const QZ = 0 !== (fZ & EZ),
        aZ = 0 !== (ZZ.baf2RxFlags & EZ);
      return !QZ || aZ || "running" !== ZZ.baf2RxState && "idle" !== ZZ.baf2RxState ? !QZ && aZ && "scram" === ZZ.baf2RxState && ZZ.baf2RxFuel > 0 ? "idle" : ZZ.baf2RxState : "scram"
    }

    function Dv(ZZ) {
      return JSON.stringify([ZZ.baf2BatFormed, ZZ.baf2BatNeed, ZZ.baf2BatBad])
    }

    function Yv(ZZ) {
      return ZZ.join(",")
    }
    class Ov {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      notify() {
        for (const ZZ of this.listeners) ZZ()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class Fv {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ZZ, fZ) {
        this.lastAt = ZZ, this.lastUntil = ZZ + fZ
      }
      answered(ZZ) {
        return this.lastAt >= ZZ || ZZ < this.lastUntil
      }
    }
    class Tv {
      constructor(ZZ, fZ) {
        this.send = ZZ, this.now = fZ, this.hold = new iv, this.picked = null, this.notTaken = null
      }
      shown(ZZ) {
        const fZ = this.hold.shown(ZZ);
        if (this.hold.takeUnmet() && this.picked) {
          var QZ;
          const {
            plans: fZ,
            ctrl: aZ,
            at: sZ
          } = this.picked;
          this.picked = null, fZ.unpredict(aZ), null === (QZ = this.notTaken) || void 0 === QZ || QZ.call(this, ZZ, sZ)
        }
        return fZ
      }
      pendingFor(ZZ) {
        return this.hold.pendingFor(ZZ)
      }
      cv(ZZ, fZ, QZ) {
        ZZ.predictSize(fZ, QZ), this.picked = {
          plans: ZZ,
          ctrl: fZ,
          at: this.now()
        }, this.send(dZ(fZ, "plan", ...QZ)), this.hold.set(QZ, new Xv(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class Rv {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Uv;
        this.plans = ZZ, this.readInterior = fZ, this.sendRequest = QZ, this.now = aZ, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new tv, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ov, this.redraw = null, this.size = new Tv(QZ, aZ), this.oneShots = new Pv(aZ), this.throttle = new Ev((ZZ => this.sendEchoed("throttle", ZZ)))
      }
      set(ZZ) {
        !ZZ.baf2RxOpen && this.raw && Yv(this.raw.baf2RxAt) === Yv(ZZ.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ZZ), this.jI(ZZ)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ZZ) {
        this.size.notTaken = ZZ
      }
      resize(ZZ) {
        this.raw && (this.size.cv(this.plans, this.raw.baf2RxAt, ZZ), this.jI(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ZZ = this.raw.baf2RxAt;
        this.plans.setStarter(ZZ, !this.plans.showsStarter(ZZ)), this.jI(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.jI(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.jI(this.raw)
      }
      send(ZZ) {
        if (this.raw) {
          for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
          this.sendRequest(dZ(this.raw.baf2RxAt, ZZ, ...QZ))
        }
      }
      tap(ZZ, fZ) {
        this.raw && this.oneShots.tap(ZZ, function(ZZ, fZ) {
          if ("start" === ZZ) return ZZ => 0 === (ZZ.baf2RxFlags & EZ);
          if ("odConfirm" === ZZ) return ZZ => 0 !== (ZZ.baf2RxFlags & tZ);
          const QZ = kv(fZ);
          return ZZ => kv(ZZ) !== QZ
        }(ZZ, this.raw), fZ) && ("start" === ZZ && (this.startedAt = this.now()), this.jI(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(EZ, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ZZ, fZ) {
        if (!this.raw) return;
        const QZ = ZZ === EZ ? this.sendEchoed(fZ ? "scram" : "start") : this.sendEchoed("od", fZ ? 1 : 0);
        this.flags.set(ZZ, fZ, QZ), fZ && ZZ === EZ && this.throttle.assume(0, QZ), this.jI(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ZZ) {
        this.throttle.drag(ZZ), this.raw && this.jI(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.jI(this.raw)
      }
      subscribe(ZZ) {
        return this.listeners.subscribe(ZZ)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ZZ) {
        for (var fZ = arguments.length, QZ = new Array(fZ > 1 ? fZ - 1 : 0), aZ = 1; aZ < fZ; aZ++) QZ[aZ - 1] = arguments[aZ];
        return this.sendRequest(dZ(this.raw.baf2RxAt, ZZ, ...QZ)), new Xv(this.now)
      }
      jI(ZZ) {
        var fZ;
        this.raw = ZZ;
        const QZ = this.flags.shown(ZZ.baf2RxFlags),
          aZ = {
            ...ZZ,
            baf2RxFlags: QZ,
            baf2RxTarget: this.throttle.shown(ZZ.baf2RxTarget),
            baf2RxState: Vv(ZZ, QZ)
          },
          sZ = this.size.shown(aZ.baf2RxDims),
          GZ = this.throttle.pendingFor(),
          pZ = [this.throttle.pendingFor(ZZ.baf2RxTarget), this.flags.pendingFor(ZZ.baf2RxFlags), this.size.pendingFor(ZZ.baf2RxDims)].some((ZZ => null !== ZZ)),
          yZ = this.oneShots.busyIds(),
          rZ = aZ.baf2RxAt;
        let NZ, gZ, IZ = null,
          CZ = [Math.max(0, sZ[0] - 2), Math.max(0, sZ[1] - 2), Math.max(0, sZ[2] - 2)];
        if (aZ.baf2RxFormed) {
          const [ZZ, fZ, QZ] = aZ.baf2RxDims;
          CZ = [Math.max(0, ZZ - 2), Math.max(0, fZ - 2), Math.max(0, QZ - 2)], NZ = Array.from(aZ.baf2RxCells, Number), gZ = `${CZ.join(",")}:${aZ.baf2RxCells}`
        } else {
          var KZ;
          const ZZ = null === (KZ = this.plans.planAt(rZ)) || void 0 === KZ ? void 0 : KZ.box,
            fZ = ZZ ? HQ(ZZ, "reactor", ...sZ) : tQ(rZ, 1, ...sZ, iQ("reactor", sZ[0])),
            QZ = this.readInterior(fZ);
          IZ = Uy(CZ, QZ), NZ = QZ, gZ = `${CZ.join(",")}:${QZ.join("")}`
        }(null === (fZ = this.looksOf) || void 0 === fZ ? void 0 : fZ.key) !== gZ && (this.looksOf = {
          key: gZ,
          looks: Fy(CZ, NZ)
        }), this.view = {
          status: aZ,
          dims: sZ,
          plan: IZ,
          inner: CZ,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(rZ),
          odConfirmed: this.odConfirmed || 0 !== (aZ.baf2RxFlags & VZ),
          guide: this.plans.guideOn(),
          throttlePending: null !== GZ,
          pendingFlags: this.flags.pendingMask(),
          busy: yZ,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (pZ || yZ.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.jI(this.raw)
        }), 250))
      }
    }
    class mv {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Uv;
        this.plans = ZZ, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ov, this.redraw = null, this.size = new Tv(fZ, QZ), this.oneShots = new Pv(QZ)
      }
      set(ZZ) {
        !ZZ.baf2BatOpen && this.view && Yv(this.view.status.baf2BatAt) === Yv(ZZ.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ZZ), this.jI(ZZ)
      }
      tap(ZZ, fZ) {
        if (!this.view) return;
        const QZ = Dv(this.view.status);
        this.oneShots.tap(ZZ, (ZZ => Dv(ZZ) !== QZ), fZ) && this.jI(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ZZ) {
        this.size.notTaken = ZZ
      }
      resize(ZZ) {
        this.view && (this.size.cv(this.plans, this.view.status.baf2BatAt, ZZ), this.jI(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.jI(this.view.status)
      }
      subscribe(ZZ) {
        return this.listeners.subscribe(ZZ)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      jI(ZZ) {
        const fZ = this.size.shown(ZZ.baf2BatDims),
          QZ = this.oneShots.busyIds();
        this.view = {
          status: ZZ,
          dims: fZ,
          capacity: Gr(fZ, ZZ.baf2BatDims) ? ZZ.baf2BatCapacity : my(...fZ),
          guide: this.plans.guideOn(),
          busy: QZ
        }, this.listeners.notify(), QZ.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.jI(this.view.status)
        }), 250))
      }
    }
    const lv = "buildAFactory2Game:";

    function xv() {
      var ZZ;
      const fZ = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!fZ) return null;
      const QZ = fZ.querySelector(".ExitButton");
      return function(ZZ, fZ) {
        const QZ = fZ ? fZ.left - 8 : ZZ.right;
        return {
          left: ZZ.left,
          top: ZZ.top,
          width: Math.max(0, QZ - ZZ.left),
          height: ZZ.height
        }
      }(fZ.getBoundingClientRect(), null !== (ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect()) && void 0 !== ZZ ? ZZ : null)
    }
    const wv = (0, aZ.memo)((function(ZZ) {
      let {
        store: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, us.J)(), [sZ, GZ] = (0, aZ.useState)((() => fZ.get())), [pZ, yZ] = (0, aZ.useState)((() => performance.now()));
      (0, aZ.useEffect)((() => (GZ(fZ.get()), fZ.subscribe((() => {
        GZ(fZ.get()), yZ(performance.now())
      })))), [fZ]);
      const {
        alarm: rZ,
        boomAt: NZ
      } = sZ, gZ = null !== rZ && null !== rZ.secs, [IZ, CZ] = (0, aZ.useState)(null);
      (0, aZ.useEffect)((() => {
        if (!gZ) return;
        CZ(xv());
        const ZZ = setInterval((() => {
          yZ(performance.now()), CZ(xv())
        }), 250);
        return () => {
          clearInterval(ZZ)
        }
      }), [gZ]);
      const [KZ, vZ] = (0, aZ.useState)(!1);
      return (0, aZ.useEffect)((() => {
        if (NZ === -1 / 0) return;
        vZ(!0);
        const ZZ = setTimeout((() => {
          vZ(!1)
        }), 1300);
        return () => {
          clearTimeout(ZZ)
        }
      }), [NZ]), (0, vG.jsxs)(vG.Fragment, {
        children: [null !== rZ && (0, vG.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: QZ(rZ.hot ? `${lv}rxAlarmSiren` : `${lv}rxAlarmDamaged`, {
            amount: String(rZ.damage)
          })
        }), null !== rZ && null !== rZ.secs && (0, vG.jsx)("div", {
          className: IZ ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== IZ && void 0 !== IZ ? IZ : void 0,
          "aria-live": "assertive",
          children: QZ(`${lv}rxAlarmCountdown`, {
            amount: String((uZ = rZ.secs, qZ = pZ - rZ.receivedAt, Math.max(1, Math.ceil(uZ - qZ / 1e3))))
          })
        }), KZ && (0, vG.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var uZ, qZ
    }));
    class jv {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      HC(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const QZ = ZZ.baf2RxAlarmAt.join(",");
        let aZ = this.snapshot.boomAt;
        if (ZZ.baf2RxAlarmBoom) this.byReactor.delete(QZ), aZ = fZ;
        else if (ZZ.baf2RxAlarmDamage <= 0) this.byReactor.delete(QZ);
        else {
          var sZ;
          this.byReactor.set(QZ, {
            damage: ZZ.baf2RxAlarmDamage,
            secs: null !== (sZ = ZZ.baf2RxAlarmSecs) && void 0 !== sZ ? sZ : null,
            hot: !0 === ZZ.baf2RxAlarmHot,
            receivedAt: fZ
          })
        }
        this.jI(aZ)
      }
      retain(ZZ) {
        let fZ = !1;
        for (const QZ of [...this.byReactor.keys()]) ZZ.has(QZ) || (this.byReactor.delete(QZ), fZ = !0);
        fZ && this.jI(this.snapshot.boomAt)
      }
      has(ZZ) {
        return this.byReactor.has(ZZ)
      }
      get() {
        return this.snapshot
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      jI(ZZ) {
        let fZ = null;
        for (const QZ of this.byReactor.values())(!fZ || QZ.damage > fZ.damage) && (fZ = QZ);
        this.snapshot = {
          alarm: fZ,
          boomAt: ZZ
        };
        for (const QZ of this.listeners) QZ()
      }
    }
    const Bv = {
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

    function Zu(ZZ) {
      return [ZZ[0], ZZ[1], ZZ[2]]
    }

    function fu(ZZ) {
      return `${ZZ[0]},${ZZ[1]},${ZZ[2]}`
    }
    class Qu {
      constructor(ZZ) {
        if (this.plans = ZZ, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ZZ;
            return {
              active: this.glows.flatMap((ZZ => {
                let {
                  record: fZ
                } = ZZ;
                return fZ ? [fZ] : []
              })),
              log: [...null !== (ZZ = this.devLog) && void 0 !== ZZ ? ZZ : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ZZ;
        return null !== (ZZ = this.devLog) && void 0 !== ZZ ? ZZ : []
      }
      check(ZZ, fZ, QZ) {
        const aZ = new Set(fZ.map((ZZ => fu(ZZ.box.ctrl))));
        for (const pZ of function(ZZ, fZ) {
            const QZ = [],
              aZ = new Map(ZZ);
            ZZ.clear();
            for (const sZ of fZ) {
              const fZ = xK(sZ.box.ctrl),
                GZ = sZ.formed ? sZ.level : 0;
              ZZ.set(fZ, GZ), GZ > 0 && 0 === aZ.get(fZ) && QZ.push(sZ)
            }
            return QZ
          }(this.levels, this.plans.all())) aZ.has(fu(pZ.box.ctrl)) && this.show(ZZ, pZ, "on", QZ);
        const sZ = this.plans.lastFormed();
        if (null === sZ || sZ.receivedAt <= this.flashedAt) return null;
        this.flashedAt = sZ.receivedAt;
        const GZ = function(ZZ, fZ) {
          var QZ;
          const aZ = xK(ZZ);
          return null !== (QZ = fZ.find((ZZ => xK(ZZ.box.ctrl) === aZ))) && void 0 !== QZ ? QZ : null
        }(sZ.ctrl, fZ);
        return GZ && this.show(ZZ, GZ, "formed", QZ), GZ
      }
      fade(ZZ, fZ) {
        0 !== this.glows.length && (this.glows = this.glows.filter((QZ => {
          let {
            mesh: aZ,
            glow: sZ,
            startMs: GZ,
            record: pZ
          } = QZ;
          const yZ = (fZ - GZ) / Bv[sZ].ms;
          return yZ >= 1 ? (ZZ.disposeGameMesh(aZ), pZ && (pZ.endMs = fZ), !1) : (ZZ.setGameMesh(aZ, {
            visibility: "formed" === sZ ? 1 - yZ : Math.sin(Math.PI * yZ)
          }), !0)
        })))
      }
      dispose(ZZ) {
        for (const {
            mesh: QZ
          }
          of this.glows) ZZ.disposeGameMesh(QZ);
        this.glows = [], this.levels.clear();
        const fZ = "undefined" !== typeof window ? window : null;
        (null === fZ || void 0 === fZ ? void 0 : fZ.baf2Glows) === this.devAccessor && delete fZ.baf2Glows
      }
      show(ZZ, fZ, QZ, aZ) {
        const {
          lo: sZ,
          hi: GZ
        } = qr(fZ.box);
        let pZ = null;
        this.devLog && (pZ = {
          glow: QZ,
          ctrl: Zu(fZ.box.ctrl),
          lo: Zu(sZ),
          hi: Zu(GZ),
          startMs: aZ,
          endMs: null
        }, this.devLog.push(pZ), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ZZ, QZ, (0, Zv.u)(sZ, GZ, Bv[QZ].thick)),
          glow: QZ,
          startMs: aZ,
          record: pZ
        })
      }
      build(ZZ, fZ, QZ) {
        const aZ = (0, Zv.p)(ZZ, QZ, {
          rgb: Bv[fZ].colour,
          alpha: 1
        });
        return ZZ.setGameMesh(aZ, {
          visibility: 0
        }), aZ
      }
    }
    const au = 1 / .6,
      su = {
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
        blendMode: oy.d.Standard,
        soft: !0
      },
      Gu = {
        ...su,
        size: [.25, .4],
        count: 2
      };

    function pu(ZZ) {
      return {
        colours: [ZZ, ZZ],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: oy.d.Add,
        soft: !1
      }
    }
    const yu = pu([150, 225, 255]),
      ru = pu([185, 145, 255]),
      Nu = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function gu(ZZ) {
      const fZ = Af[ZZ];
      return null === fZ.fuelSlot || xf(fZ) ? Nu.includes(ZZ) ? ru : yu : su
    }
    const Iu = {
        kind: "smokePuff"
      },
      Cu = [.2, .025, .2];

    function Ku(ZZ, fZ) {
      const [
        [QZ, aZ, sZ],
        [GZ, pZ, yZ]
      ] = ZZ.colours;
      return {
        texture: ZZ.soft ? Iu : "square_particle",
        capacity: fZ,
        minLifeTime: ZZ.life[0] / au,
        maxLifeTime: ZZ.life[1] / au,
        minEmitPower: ZZ.power[0] * au,
        maxEmitPower: ZZ.power[1] * au,
        minSize: ZZ.size[0],
        maxSize: ZZ.size[1],
        emitRate: 0,
        gravity: [0, ZZ.lift * au * au, 0],
        dir1: [-ZZ.spread, 1, -ZZ.spread],
        dir2: [ZZ.spread, 1, ZZ.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [QZ, aZ, sZ, ZZ.alpha],
          maxColor: [GZ, pZ, yZ, ZZ.alpha]
        }, {
          timeFraction: 1,
          minColor: [QZ, aZ, sZ, 0],
          maxColor: [GZ, pZ, yZ, 0]
        }],
        blendMode: ZZ.blendMode
      }
    }
    class vu {
      constructor(ZZ) {
        this.fixed = ZZ, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ZZ, fZ, QZ) {
        var aZ;
        if (QZ === this.lastFrame) return !1;
        this.lastFrame = QZ;
        const sZ = this.at;
        sZ[0] = fZ[0] + .5, sZ[1] = fZ[1] + 1.025, sZ[2] = fZ[2] + .5;
        const GZ = null !== (aZ = this.fixed) && void 0 !== aZ ? aZ : yZ() ? Gu : su;
        let pZ = this.particles.get(GZ);
        return pZ || (pZ = ZZ.createParticles(function(ZZ) {
          return Ku(ZZ, Math.ceil(12 * ZZ.count * ZZ.life[1]) + ZZ.count)
        }(GZ), {
          pos: sZ,
          half: Cu
        }), this.particles.set(GZ, pZ)), pZ.moveTo(sZ), pZ.emit(GZ.count), !0
      }
      dispose() {
        for (const ZZ of this.particles.values()) ZZ.stop();
        this.particles.clear()
      }
    }
    class uu {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ZZ) {
        this.indexed = !0;
        for (const fZ of zf) {
          const QZ = gu(fZ);
          for (let aZ = 1; aZ <= 4; aZ++) {
            const sZ = ZZ.blockNameToBlockId(`${fZ}|meta|rot${aZ}|Running`, !0);
            if (null === sZ) continue;
            let GZ = this.pufferIndexByStyle.get(QZ);
            void 0 === GZ && (GZ = this.pufferList.push(new vu(QZ === su ? null : QZ)) - 1, this.pufferIndexByStyle.set(QZ, GZ)), this.pufferIndexById[sZ] = GZ + 1
          }
        }
      }
      onAfterRender(ZZ, fZ) {
        this.indexed || this.index(ZZ);
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250) / 1e3;
        this.lastMs = QZ, this.frame++, ZZ.particlesEnabled() ? (this.scan(ZZ, fZ), this.puff(ZZ, aZ)) : this.sources = []
      }
      dispose() {
        for (const ZZ of this.pufferList) ZZ.dispose();
        this.sources = [], this.found = []
      }
      scan(ZZ, fZ) {
        0 === this.scanRow && (this.origin = [Math.floor(fZ[0]) - 12, Math.floor(fZ[1]) - 6, Math.floor(fZ[2]) - 12]);
        const QZ = Math.min(this.scanRow + 16, 325),
          [aZ, sZ, GZ] = this.origin,
          pZ = this.hits;
        pZ.length = 0;
        for (let yZ = this.scanRow; yZ < QZ; yZ++) {
          const fZ = aZ + yZ % 25,
            QZ = sZ + Math.floor(yZ / 25);
          ZZ.scanBlocks(fZ, QZ, GZ, fZ + 1, QZ + 1, GZ + 25, this.pufferIndexById, pZ)
        }
        for (let yZ = 0; yZ < pZ.length; yZ += 4) {
          const ZZ = pZ[yZ + 3];
          this.found.push({
            pos: [pZ[yZ], pZ[yZ + 1], pZ[yZ + 2]],
            ZI: ZZ,
            puffer: this.pufferList[this.pufferIndexById[ZZ] - 1]
          })
        }
        this.scanRow = QZ, 325 === QZ && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ZZ, fZ) {
        const QZ = this.sources.length;
        if (0 !== QZ) {
          this.budget = Math.min(this.budget + Math.min(QZ / 1.2, 12) * fZ, 2);
          for (let fZ = 0; fZ < QZ && this.budget >= 1; fZ++) {
            const fZ = this.sources[this.cursor % QZ];
            this.cursor = (this.cursor + 1) % QZ, ZZ.getBlockId(fZ.pos[0], fZ.pos[1], fZ.pos[2]) === fZ.ZI && (fZ.puffer.puff(ZZ, fZ.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const qu = {
        ...pu([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      zu = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function hu(ZZ) {
      return 0 === ZZ.spots.length ? 0 : Math.min(1 * ZZ.level, 4)
    }

    function ou(ZZ) {
      return 0 === ZZ.glass.length ? 0 : Math.min(.75 * ZZ.level, 3)
    }

    function nu(ZZ) {
      return `${ZZ.ctrl.join(",")}:${ZZ.rot}:${ZZ.cu},${ZZ.cv}:${ZZ.w},${ZZ.h},${ZZ.d}`
    }

    function Ju(ZZ, fZ) {
      const QZ = fZ.w - 2,
        aZ = fZ.h - 2,
        sZ = fZ.d - 2,
        GZ = [];
      for (let pZ = 0; pZ < QZ * aZ * sZ; pZ++) {
        const yZ = pZ % QZ,
          rZ = Math.floor(pZ / QZ) % sZ,
          NZ = Math.floor(pZ / (QZ * sZ));
        if (yZ > 0 && yZ < QZ - 1 && rZ > 0 && rZ < sZ - 1 && NZ > 0 && NZ < aZ - 1) continue;
        const gZ = OQ(fZ, mQ(fZ, pZ)),
          IZ = zv(ZZ, gZ);
        if (null !== IZ && "Fuel Rod" === cQ(IZ))
          for (const fZ of zu) {
            const QZ = [gZ[0] + fZ[0], gZ[1] + fZ[1], gZ[2] + fZ[2]];
            bu(ZZ, QZ) && GZ.push(Au(QZ, fZ))
          }
      }
      return GZ
    }

    function cu(ZZ, fZ) {
      const {
        lo: QZ,
        hi: aZ
      } = qr(fZ), sZ = [];
      for (let GZ = QZ[0]; GZ < aZ[0]; GZ++)
        for (let fZ = QZ[1]; fZ < aZ[1]; fZ++) {
          const pZ = GZ === QZ[0] || GZ === aZ[0] - 1 || fZ === QZ[1] || fZ === aZ[1] - 1 ? 1 : Math.max(1, aZ[2] - 1 - QZ[2]);
          for (let yZ = QZ[2]; yZ < aZ[2]; yZ += pZ) {
            const pZ = [GZ, fZ, yZ];
            if (!bu(ZZ, pZ)) continue;
            const rZ = GZ === QZ[0] ? zu[1] : GZ === aZ[0] - 1 ? zu[0] : yZ === QZ[2] ? zu[5] : yZ === aZ[2] - 1 ? zu[4] : fZ === QZ[1] ? zu[3] : zu[2];
            sZ.push(Au(pZ, rZ))
          }
        }
      return sZ
    }

    function bu(ZZ, fZ) {
      const QZ = zv(ZZ, fZ);
      return null !== QZ && "Reactor Glass" === cQ(QZ)
    }

    function Au(ZZ, fZ) {
      return [
        [ZZ[0] + .5 + .55 * fZ[0], ZZ[1] + .5 + .55 * fZ[1], ZZ[2] + .5 + .55 * fZ[2]],
        [0 === fZ[0] ? .4 : .02, 0 === fZ[1] ? .4 : .02, 0 === fZ[2] ? .4 : .02]
      ]
    }
    class Wu {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ZZ, fZ, QZ, aZ) {
        const sZ = [],
          GZ = new Set;
        for (const NZ of fZ) {
          var pZ, yZ, rZ;
          const {
            box: fZ
          } = NZ;
          if ("reactor" !== NZ.kind || NZ.level <= 0 || (fZ.ctrl[0] - QZ[0]) ** 2 + (fZ.ctrl[1] - QZ[1]) ** 2 + (fZ.ctrl[2] - QZ[2]) ** 2 > 576) continue;
          const gZ = nu(fZ);
          GZ.add(gZ);
          let IZ = this.spots.get(gZ);
          if ((!IZ || aZ - IZ.at > 3e3) && (IZ = {
              at: aZ,
              spots: Ju(ZZ, fZ),
              glass: cu(ZZ, fZ)
            }, this.spots.set(gZ, IZ)), 0 === IZ.spots.length && 0 === IZ.glass.length) continue;
          const CZ = this.sparking.find((ZZ => ZZ.key === gZ));
          sZ.push({
            key: gZ,
            level: NZ.level,
            spots: IZ.spots,
            glass: IZ.glass,
            budget: null !== (pZ = null === CZ || void 0 === CZ ? void 0 : CZ.budget) && void 0 !== pZ ? pZ : 0,
            cursor: null !== (yZ = null === CZ || void 0 === CZ ? void 0 : CZ.cursor) && void 0 !== yZ ? yZ : 0,
            glassBudget: null !== (rZ = null === CZ || void 0 === CZ ? void 0 : CZ.glassBudget) && void 0 !== rZ ? rZ : 0
          })
        }
        for (const NZ of this.spots.keys()) GZ.has(NZ) || this.spots.delete(NZ);
        this.sparking = sZ
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        if (0 === this.sparking.length || !ZZ.particlesEnabled() || QZ === this.lastFrame) return;
        this.lastFrame = QZ;
        let sZ = 0,
          GZ = 0;
        for (const vZ of this.sparking) sZ += hu(vZ), GZ += ou(vZ);
        const pZ = sZ > 8 ? 8 / sZ : 1,
          yZ = GZ > 6 ? 6 / GZ : 1;
        let rZ, NZ = null,
          gZ = null;
        for (const vZ of this.sparking) vZ.budget = Math.min(vZ.budget + hu(vZ) * pZ * fZ, 2), vZ.budget >= 1 && (!NZ || vZ.budget > NZ.budget) && (NZ = vZ), vZ.glassBudget = Math.min(vZ.glassBudget + ou(vZ) * yZ * fZ, 2), vZ.glassBudget >= 1 && (!gZ || vZ.glassBudget > gZ.glassBudget) && (gZ = vZ);
        if (NZ) NZ.budget--, rZ = NZ.spots[NZ.cursor++ % NZ.spots.length];
        else {
          if (!gZ) return;
          gZ.glassBudget--, rZ = gZ.glass[Math.floor(Math.random() * gZ.glass.length)]
        }
        const [IZ, CZ] = rZ, KZ = null !== (aZ = this.emitter) && void 0 !== aZ ? aZ : this.create(ZZ, IZ, CZ);
        KZ.moveTo(IZ, CZ), KZ.emit(qu.count)
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.emitter) || void 0 === ZZ || ZZ.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ZZ, fZ, QZ) {
        const aZ = Math.ceil(14 * qu.count * qu.life[1]) + qu.count;
        return this.emitter = ZZ.createParticles(Ku(qu, aZ), {
          pos: fZ,
          half: QZ
        }), this.emitter
      }
    }
    const Su = [2, 3.2],
      Lu = 1 / 3,
      eu = 1 / .6,
      Mu = {
        texture: Iu,
        capacity: Math.ceil(18 * Su[1]) + 4,
        minLifeTime: Su[0] / eu,
        maxLifeTime: Su[1] / eu,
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
        blendMode: oy.d.Standard
      };
    class Xu {
      constructor(ZZ) {
        this.plans = ZZ, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Wu, this.frame = 0, this.outline = new Qu(ZZ)
      }
      onAfterRender(ZZ, fZ, QZ) {
        const aZ = performance.now(),
          sZ = 0 === this.lastMs ? 0 : Math.min(aZ - this.lastMs, 250) / 1e3;
        if (this.lastMs = aZ, this.outline.fade(ZZ, aZ), this.puff(ZZ, sZ, QZ), this.sparks.emit(ZZ, sZ, this.frame++), aZ - this.lastCheckMs < 150) return;
        this.lastCheckMs = aZ;
        const GZ = this.plans.all().filter((ZZ => ZZ.formed && du(ZZ.box.ctrl, QZ) <= 4096));
        this.plumes = GZ.filter((ZZ => "reactor" === ZZ.kind && ZZ.level > 0)).map((ZZ => ({
          box: ZZ.box,
          level: ZZ.level
        }))), this.updateHums(ZZ, fZ, GZ, QZ), this.sparks.update(ZZ, GZ, QZ, aZ), this.chimeFormed(ZZ, fZ, GZ, aZ)
      }
      dispose(ZZ) {
        var fZ;
        this.outline.dispose(ZZ), null === (fZ = this.steam) || void 0 === fZ || fZ.dispose(), this.steam = null, this.sparks.dispose();
        for (const QZ of this.hums.values()) QZ.stop();
        this.hums.clear()
      }
      chimeFormed(ZZ, fZ, QZ, aZ) {
        const sZ = this.outline.check(ZZ, QZ, aZ);
        sZ && ZZ.playSound(fZ, "exp_levelup", .6, 1, {
          Hf: [sZ.box.ctrl[0] + .5, sZ.box.ctrl[1], sZ.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ZZ, fZ, QZ) {
        const aZ = this.plumes;
        if (0 === aZ.length || !ZZ.particlesEnabled()) return void(this.plumeBudget = 0);
        const sZ = aZ.reduce(((ZZ, fZ) => ZZ + 3 * fZ.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + sZ * fZ, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let GZ = this.plumeCursor % (sZ / 3);
        this.plumeCursor++;
        let pZ = aZ[0];
        for (const IZ of aZ) {
          if (GZ < IZ.level) {
            pZ = IZ;
            break
          }
          GZ -= IZ.level
        }
        const {
          lo: yZ,
          hi: rZ
        } = qr(pZ.box);
        if (function(ZZ, fZ, QZ) {
            const aZ = Math.max(ZZ[0] - QZ[0], 0, QZ[0] - fZ[0]),
              sZ = Math.max(ZZ[2] - QZ[2], 0, QZ[2] - fZ[2]);
            return Math.hypot(aZ, QZ[1] - fZ[1], sZ)
          }(yZ, rZ, QZ) < 6 && Math.random() > Lu) return;
        const NZ = [(yZ[0] + rZ[0]) / 2, rZ[1] + .05, (yZ[2] + rZ[2]) / 2],
          gZ = [(rZ[0] - yZ[0]) / 2 - .5, .05, (rZ[2] - yZ[2]) / 2 - .5];
        this.steam ??= ZZ.createParticles(Mu, {
          pos: NZ,
          half: gZ
        }), this.steam.moveTo(NZ, gZ), this.steam.emit(1)
      }
      updateHums(ZZ, fZ, QZ, aZ) {
        const sZ = new Map;
        for (const pZ of QZ) "reactor" === pZ.kind && pZ.level > 0 && du(pZ.box.ctrl, aZ) <= 576 && sZ.set(`${GZ=pZ.box.ctrl,`${GZ[0]},${GZ[1]},${GZ[2]}`}:${pZ.level}`, pZ);
        var GZ;
        for (const [pZ, yZ] of this.hums) sZ.has(pZ) || (yZ.stop(), this.hums.delete(pZ));
        for (const [pZ, yZ] of sZ) {
          if (this.hums.has(pZ)) continue;
          const {
            lo: QZ,
            hi: aZ
          } = qr(yZ.box), sZ = [(QZ[0] + aZ[0]) / 2, QZ[1], (QZ[2] + aZ[2]) / 2], GZ = ZZ.playSound(fZ, "rocketEngineLoop", .08 + .06 * yZ.level, .55, {
            Hf: sZ,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          GZ && this.hums.set(pZ, GZ)
        }
      }
    }

    function du(ZZ, fZ) {
      return (ZZ[0] - fZ[0]) ** 2 + (ZZ[1] - fZ[1]) ** 2 + (ZZ[2] - fZ[2]) ** 2
    }
    class Eu {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      HC(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const aZ = [ZZ.baf2BombAt[0], ZZ.baf2BombAt[1], ZZ.baf2BombAt[2]],
          sZ = ZZ.baf2BombR;
        if (ZZ.baf2BombBoom) {
          const ZZ = Math.hypot(fZ[0] - aZ[0], fZ[1] - aZ[1], fZ[2] - aZ[2]);
          this.jI({
            fuse: null,
            blast: {
              at: aZ,
              r: sZ,
              receivedAt: QZ,
              distance: ZZ,
              flash: ZZ <= 3 * sZ
            }
          })
        } else this.jI({
          ...this.snapshot,
          fuse: ZZ.baf2BombMs > 0 ? {
            at: aZ,
            r: sZ,
            endsAt: QZ + ZZ.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      jI(ZZ) {
        this.snapshot = ZZ;
        for (const fZ of this.listeners) fZ()
      }
    }
    const tu = (0, aZ.memo)((function(ZZ) {
      var fZ;
      let {
        store: QZ
      } = ZZ;
      const {
        t: sZ
      } = (0, us.J)(), [GZ, pZ] = (0, aZ.useState)((() => QZ.get())), [yZ, rZ] = (0, aZ.useState)((() => performance.now()));
      (0, aZ.useEffect)((() => (pZ(QZ.get()), QZ.subscribe((() => {
        pZ(QZ.get()), rZ(performance.now())
      })))), [QZ]);
      const {
        fuse: NZ,
        blast: gZ
      } = GZ;
      (0, aZ.useEffect)((() => {
        if (!NZ) return;
        const ZZ = setInterval((() => {
          rZ(performance.now())
        }), 250);
        return () => {
          clearInterval(ZZ)
        }
      }), [NZ]);
      const [IZ, CZ] = (0, aZ.useState)(!1);
      (0, aZ.useEffect)((() => {
        if (null === gZ || void 0 === gZ || !gZ.flash) return;
        CZ(!0);
        const ZZ = setTimeout((() => {
          CZ(!1)
        }), 2500);
        return () => {
          clearTimeout(ZZ)
        }
      }), [gZ]);
      const KZ = NZ ? function(ZZ, fZ) {
        return ZZ.endsAt <= fZ ? 0 : Math.ceil((ZZ.endsAt - fZ) / 1e3)
      }(NZ, yZ) : 0;
      return (0, vG.jsxs)(vG.Fragment, {
        children: [KZ > 0 && (0, vG.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: sZ("buildAFactory2Game:bombCountdown", {
            amount: String(KZ),
            radius: String(null !== (fZ = null === NZ || void 0 === NZ ? void 0 : NZ.r) && void 0 !== fZ ? fZ : 0)
          })
        }), IZ && (0, vG.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function iu(ZZ) {
      const fZ = Math.min(4, Math.max(1, ZZ / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ZZ / 4)),
        capSpread: Math.min(5 * ZZ / 8, 24 * fZ),
        capThick: 6 * fZ,
        stemHalfWidth: 3 * fZ,
        puffScale: fZ
      }
    }
    class Hu {
      constructor() {
        this.held = !1
      }
      hold(ZZ) {
        ZZ.getCameraFar() < 1e3 && (ZZ.setCameraFar(1e3), this.held = !0)
      }
      release(ZZ) {
        this.held && (this.held = !1, ZZ.setCameraFar(null))
      }
    }
    const Pu = 1 / .6,
      Uu = [.2, .1, .2],
      ku = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      Vu = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: oy.d.Standard,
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
      Du = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: oy.d.Standard,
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
      Yu = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: oy.d.Standard,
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
      Ou = {
        texture: Iu,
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
        blendMode: oy.d.Add
      };
    class Fu {
      constructor(ZZ) {
        this.store = ZZ, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Hu, this.timers = []
      }
      onAfterRender(ZZ, fZ) {
        const QZ = performance.now(),
          aZ = 0 === this.lastMs ? 0 : Math.min(QZ - this.lastMs, 250) / 1e3;
        this.lastMs = QZ;
        const {
          fuse: sZ,
          blast: GZ
        } = this.store.get();
        null !== GZ && GZ !== this.shownBlast && (this.shownBlast = GZ, this.startBlast(ZZ, fZ, GZ, QZ));
        const pZ = ZZ.particlesEnabled();
        null !== sZ && sZ.endsAt > QZ && pZ ? this.emitBeacon(ZZ, sZ, aZ, QZ) : this.beaconBudget = 0, null !== this.cloud && (QZ - this.cloud.startMs > 33e3 ? this.disposeCloud(ZZ) : (this.far.hold(ZZ), pZ && this.emitCloud(ZZ, aZ, QZ)))
      }
      dispose(ZZ) {
        var fZ;
        null === (fZ = this.beacon) || void 0 === fZ || fZ.dispose(), this.beacon = null, this.disposeCloud(ZZ);
        for (const QZ of this.timers) clearTimeout(QZ);
        this.timers.length = 0
      }
      emitBeacon(ZZ, fZ, QZ, aZ) {
        const sZ = fZ.endsAt - aZ < 5e3 ? 350 : 1e3,
          GZ = .5 + .5 * Math.sin(2 * Math.PI * aZ / sZ);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * GZ * QZ, 4), this.beaconBudget < 1) return;
        const pZ = Math.floor(this.beaconBudget);
        this.beaconBudget -= pZ;
        const [yZ, rZ, NZ] = fZ.at, gZ = [yZ + .5, rZ + 1.1, NZ + .5];
        this.beacon ??= ZZ.createParticles(Ou, {
          pos: gZ,
          half: Uu
        }), this.beacon.moveTo(gZ), this.beacon.emit(pZ)
      }
      startBlast(ZZ, fZ, QZ, aZ) {
        var sZ;
        null === (sZ = this.beacon) || void 0 === sZ || sZ.dispose(), this.beacon = null, this.disposeCloud(ZZ);
        const GZ = (0, zy.isMobile)() ? .5 : 1;
        this.streams = [Vu, Du, Yu].map((ZZ => {
          const fZ = Math.round(ZZ.count * GZ);
          return {
            spec: ZZ,
            particles: null,
            rate: fZ / ((ZZ.toMs - ZZ.fromMs) / 1e3),
            budget: 0,
            left: fZ
          }
        })), this.cloud = {
          blast: QZ,
          startMs: aZ
        };
        const pZ = Math.max(.25, 1 - QZ.distance / (6 * QZ.r)),
          yZ = QZ.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [QZ, aZ, sZ] of ku) Ru(ZZ, fZ, QZ, pZ * aZ, sZ)
        }), yZ))
      }
      emitCloud(ZZ, fZ, QZ) {
        const {
          blast: aZ,
          startMs: sZ
        } = this.cloud, GZ = QZ - sZ, [pZ, yZ, rZ] = aZ.at, NZ = iu(aZ.r);
        for (const gZ of this.streams) {
          const {
            spec: QZ
          } = gZ;
          if (gZ.left <= 0 || GZ < QZ.fromMs) continue;
          gZ.budget += gZ.rate * fZ;
          const sZ = Math.min(Math.floor(gZ.budget), gZ.left);
          if (sZ < 1) continue;
          gZ.budget -= sZ, gZ.left -= sZ;
          const IZ = gZ.particles ??= this.createStream(ZZ, QZ, aZ);
          if (QZ === Vu) {
            const ZZ = NZ.stemHalfWidth;
            IZ.moveTo([pZ, yZ + 1, rZ], [ZZ, 1, ZZ])
          } else if (QZ === Du) {
            const ZZ = NZ.capSpread * Math.min(1, (GZ - QZ.fromMs) / 3e3),
              fZ = Math.sqrt(Math.random()),
              aZ = 2 * Math.random() * Math.PI,
              sZ = Math.cos(aZ) * fZ,
              gZ = Math.sin(aZ) * fZ,
              CZ = pZ + sZ * ZZ,
              KZ = rZ + gZ * ZZ,
              vZ = NZ.capThick,
              uZ = yZ + NZ.capHeight + vZ * (1 - fZ * fZ) * 2;
            IZ.setDirections([.7 * sZ, .05, .7 * gZ], [sZ, .2, gZ]), IZ.moveTo([CZ, uZ, KZ], [vZ, vZ, vZ])
          } else {
            this.ringAngle += 2.39996;
            const ZZ = Math.cos(this.ringAngle),
              fZ = Math.sin(this.ringAngle);
            IZ.setDirections([ZZ, .05, fZ], [ZZ, .1, fZ]), IZ.moveTo([pZ + 2 * ZZ, yZ + .5, rZ + 2 * fZ], [0, .5, 0])
          }
          IZ.emit(sZ)
        }
      }
      createStream(ZZ, fZ, QZ) {
        const {
          r: aZ
        } = QZ, sZ = Math.max(fZ.life[0], aZ / 25), GZ = fZ === Yu ? [.9 * sZ, sZ] : fZ.life, pZ = iu(aZ), yZ = fZ === Yu ? 1 : pZ.puffScale, rZ = {
          texture: Iu,
          capacity: fZ.count + 4,
          minLifeTime: GZ[0] / Pu,
          maxLifeTime: GZ[1] / Pu,
          minSize: fZ.size[0] * yZ,
          maxSize: fZ.size[1] * yZ,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, fZ.gravity * Pu * Pu, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: fZ.from[0],
            maxColor: fZ.from[1]
          }, {
            timeFraction: .6,
            minColor: Tu(fZ.from[0], fZ.to[0]),
            maxColor: Tu(fZ.from[1], fZ.to[1])
          }, {
            timeFraction: 1,
            minColor: fZ.to[0],
            maxColor: fZ.to[1]
          }],
          blendMode: fZ.blend
        };
        if (fZ === Vu) {
          const ZZ = pZ.capHeight / ((GZ[0] + GZ[1]) / 2);
          rZ.minEmitPower = .9 * ZZ * Pu, rZ.maxEmitPower = 1.05 * ZZ * Pu, rZ.dir1 = [-.1, 1, -.1], rZ.dir2 = [.1, 1, .1]
        } else fZ === Du ? (rZ.minEmitPower = 1.2, rZ.maxEmitPower = 2, rZ.dir1 = [-1, .05, -1], rZ.dir2 = [1, .2, 1]) : (rZ.minEmitPower = 39.583333333333336, rZ.maxEmitPower = 41.66666666666667, rZ.dir1 = [1, 0, 0], rZ.dir2 = [1, 0, 0]);
        return ZZ.createParticles(rZ, {
          pos: QZ.at
        })
      }
      disposeCloud(ZZ) {
        for (const QZ of this.streams) {
          var fZ;
          null === (fZ = QZ.particles) || void 0 === fZ || fZ.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ZZ)
      }
    }

    function Tu(ZZ, fZ) {
      return [(ZZ[0] + fZ[0]) / 2, (ZZ[1] + fZ[1]) / 2, (ZZ[2] + fZ[2]) / 2, .75 * ZZ[3]]
    }

    function Ru(ZZ, fZ, QZ, aZ, sZ) {
      try {
        ZZ.playSound(fZ, QZ, aZ, sZ)
      } catch (GZ) {
        console.error(GZ)
      }
    }
    const mu = {
        capacity: 720,
        perS: 100
      },
      lu = {
        capacity: 320,
        perS: 44
      };
    class xu {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ZZ, fZ) {
        this.zone = {
          centre: [...ZZ.centre],
          r: ZZ.r,
          band: ZZ.band ? [ZZ.band[0], ZZ.band[1]] : void 0
        }, this.endsAt = fZ
      }
      stop() {
        this.zone = null
      }
      HC(ZZ, fZ) {
        const {
          baf2FalloutMs: QZ,
          baf2FalloutAt: aZ,
          baf2FalloutR: sZ,
          baf2FalloutY: GZ
        } = ZZ;
        QZ > 0 && aZ && void 0 !== sZ ? this.start({
          centre: aZ,
          r: sZ,
          band: GZ
        }, fZ + QZ) : this.stop()
      }
      perS(ZZ, fZ, QZ) {
        const aZ = this.zone;
        if (!aZ) return 0;
        const sZ = this.endsAt - ZZ;
        return sZ <= 0 ? (this.zone = null, 0) : aZ.band && (fZ[1] < aZ.band[0] || fZ[1] > aZ.band[1]) || Math.hypot(fZ[0] - aZ.centre[0], fZ[2] - aZ.centre[2]) > aZ.r ? 0 : QZ.perS * Math.min(1, sZ / 5e3)
      }
    }
    const wu = [5, 7],
      ju = [24, 8, 24],
      Bu = .5,
      Zq = 1 / .6,
      fq = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Qq {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, zy.isMobile)();
        this.state = new xu, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ZZ) {
          return ZZ ? lu : mu
        }(ZZ)
      }
      startFallout(ZZ, fZ) {
        this.state.start(ZZ, fZ)
      }
      stopFallout() {
        this.state.stop()
      }
      HC(ZZ) {
        this.state.HC(ZZ, performance.now())
      }
      onAfterRender(ZZ, fZ) {
        var QZ;
        const aZ = performance.now(),
          sZ = 0 === this.lastMs ? 0 : Math.min(aZ - this.lastMs, 250) / 1e3;
        this.lastMs = aZ;
        const GZ = this.state.perS(aZ, fZ, this.tier);
        if (GZ <= 0 || !ZZ.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + GZ * sZ, GZ / 4);
        const pZ = Math.floor(this.budget);
        if (pZ < 1) return;
        this.budget -= pZ;
        const yZ = this.at;
        yZ[0] = fZ[0], yZ[1] = fZ[1] + 12, yZ[2] = fZ[2];
        const rZ = null !== (QZ = this.systems) && void 0 !== QZ ? QZ : this.create(ZZ, yZ),
          NZ = this.amounts;
        NZ[0] = 0, NZ[1] = 0;
        for (let gZ = 0; gZ < pZ; gZ++) NZ[Math.random() < .3 ? 1 : 0]++;
        for (let gZ = 0; gZ < rZ.length; gZ++) NZ[gZ] > 0 && (rZ[gZ].moveTo(yZ, ju), rZ[gZ].emit(NZ[gZ]))
      }
      dispose() {
        for (const fZ of null !== (ZZ = this.systems) && void 0 !== ZZ ? ZZ : []) {
          var ZZ;
          fZ.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ZZ, fZ) {
        return this.systems = fq.map((QZ => {
          let {
            rgba: [aZ, sZ, GZ, pZ],
            share: yZ
          } = QZ;
          const rZ = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * yZ),
            minLifeTime: wu[0] / Zq,
            maxLifeTime: wu[1] / Zq,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [Bu, -1, Bu],
            colorGradients: [{
              timeFraction: 0,
              minColor: [aZ, sZ, GZ, 0]
            }, {
              timeFraction: .15,
              minColor: [aZ, sZ, GZ, pZ]
            }, {
              timeFraction: .8,
              minColor: [aZ, sZ, GZ, pZ]
            }, {
              timeFraction: 1,
              minColor: [aZ, sZ, GZ, 0]
            }],
            blendMode: oy.d.Standard
          };
          return ZZ.createParticles(rZ, {
            pos: fZ,
            half: ju
          })
        })), this.systems
      }
    }
    const aq = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function sq(ZZ) {
      const fZ = /\|rot(\d)/.exec(ZZ);
      return aq[fZ ? Number(fZ[1]) : 1]
    }
    var Gq = QZ(467),
      pq = QZ(66234);
    const yq = new Set(Gq.i);

    function rq(ZZ) {
      if (-2 !== ZZ.count) return null;
      const fZ = wZ(ZZ.item);
      return null !== fZ && yq.has(fZ) ? fZ : null
    }

    function Nq(ZZ) {
      const {
        width: fZ,
        height: QZ
      } = (0, pq.b)(ZZ).hitBoxDimensions;
      return .55 / Math.max(fZ, QZ)
    }

    function gq(ZZ, fZ, QZ) {
      if (!QZ) return !1;
      const aZ = ZZ[0] + .5 - fZ[0],
        sZ = ZZ[1] + .5 - fZ[1],
        GZ = ZZ[2] + .5 - fZ[2];
      return aZ * aZ + sZ * sZ + GZ * GZ <= 576
    }

    function Iq(ZZ, fZ) {
      return Math.atan2(ZZ[0], ZZ[2]) + Math.PI + fZ
    }

    function Cq(ZZ, fZ) {
      const QZ = 2 * Math.PI;
      return (ZZ + QZ * fZ / 1e4) % QZ
    }
    class Kq {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ZZ, this.now = fZ, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ZZ.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ZZ, fZ) {
        if (0 === this.farms.size) return;
        const QZ = this.now(),
          aZ = Number.isNaN(this.frameMs) ? 0 : Math.min(QZ - this.frameMs, 100);
        this.frameMs = QZ, QZ - this.checkedMs >= 1e3 && (this.checkedMs = QZ, this.check(ZZ, fZ));
        for (const sZ of this.farms.values()) sZ.shown && sZ.running && null !== sZ.model && aZ > 0 && (sZ.spin = Cq(sZ.spin, aZ), sZ.model.setPose(sZ.feet, Iq(sZ.front, sZ.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ZZ of this.farms.values()) this.drop(ZZ);
        this.farms.clear()
      }
      sync() {
        const ZZ = new Set;
        for (const fZ of this.labels.list()) {
          const QZ = rq(fZ);
          if (null === QZ) continue;
          ZZ.add(fZ.key);
          const aZ = this.farms.get(fZ.key);
          if ((null === aZ || void 0 === aZ ? void 0 : aZ.mob) === QZ) continue;
          aZ && this.drop(aZ);
          const [sZ, GZ, pZ] = fZ.pos;
          this.farms.set(fZ.key, {
            pos: fZ.pos,
            feet: [sZ + .5, GZ + 1, pZ + .5],
            mob: QZ,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [fZ, QZ] of this.farms) ZZ.has(fZ) || (this.drop(QZ), this.farms.delete(fZ));
        this.checkedMs = -1 / 0
      }
      check(ZZ, fZ) {
        for (const QZ of this.farms.values()) {
          const [aZ, sZ, GZ] = QZ.pos, pZ = zv(ZZ, QZ.pos);
          null !== pZ && cQ(pZ) === OZ && gq(QZ.pos, fZ, "Air" === zv(ZZ, [aZ, sZ + 1, GZ])) ? (QZ.running = pZ.endsWith("|Running"), QZ.front = sq(pZ), null === QZ.model && (QZ.model = ZZ.createMobModel(QZ.mob, Nq(QZ.mob)), null === QZ.model) || (QZ.model.setPose(QZ.feet, Iq(QZ.front, QZ.spin)), QZ.shown || (QZ.model.setVisible(!0), QZ.shown = !0))) : (QZ.shown && null !== QZ.model && QZ.model.setVisible(!1), QZ.shown = !1)
        }
      }
      drop(ZZ) {
        var fZ;
        null === (fZ = ZZ.model) || void 0 === fZ || fZ.dispose(), ZZ.model = null, ZZ.shown = !1
      }
    }
    class vq {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ZZ) {
        var fZ;
        this.island = ZZ.baf2ColIsland, this.islandSite = (fZ = ZZ.baf2ColSite) && 8 === fZ.length ? {
          spawnXZ: [fZ[0], fZ[1]],
          coreXZ: [fZ[2], fZ[3]],
          minXZ: [fZ[4], fZ[5]],
          maxXZ: [fZ[6], fZ[7]]
        } : null, this.views = ZZ.baf2ColList.map((ZZ => ({
          entry: gf(ZZ)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ZZ) {
        this.status = ZZ, this.emit()
      }
      onOpen(ZZ) {
        this.openHeld = ZZ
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
        return this.views.map((ZZ => ZZ.entry))
      }
      entryAtRoot(ZZ) {
        var fZ;
        return null === (fZ = this.views.find((fZ => {
          let {
            entry: QZ
          } = fZ;
          return QZ.focus[0] === ZZ[0] && QZ.focus[1] === ZZ[1] + 1 && QZ.focus[2] === ZZ[2]
        }))) || void 0 === fZ ? void 0 : fZ.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ZZ, fZ) {
        return Jr(this.entries(), ZZ, fZ)
      }
      lookSource() {
        return {
          handles: ZZ => sa(ZZ) >= 0 || Ga(ZZ),
          line: (ZZ, fZ) => this.lookLine(ZZ, fZ),
          version: () => this.beamsVersion
        }
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ZZ of this.listeners) ZZ()
      }
    }
    const uq = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ZZ => ZZ / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ZZ => [ZZ, ZZ + 1, ZZ + 2, ZZ, ZZ + 2, ZZ + 3]))
    };

    function qq(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      let yZ = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const rZ = Math.cos(yZ),
        NZ = Math.sin(yZ),
        gZ = ZZ.positions.length / 3,
        {
          positions: IZ,
          indices: CZ
        } = uq;
      for (let KZ = 0; KZ < IZ.length; KZ += 3) {
        const yZ = IZ[KZ] * sZ,
          gZ = IZ[KZ + 2] * pZ;
        ZZ.positions.push(fZ + yZ * rZ + gZ * NZ, QZ + IZ[KZ + 1] * GZ, aZ - yZ * NZ + gZ * rZ)
      }
      for (const KZ of CZ) ZZ.indices.push(gZ + KZ)
    }

    function zq(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return fZ < 1 ? {
        rgb: ZZ,
        alpha: fZ
      } : {
        rgb: ZZ,
        alpha: 1,
        opaque: !0
      }
    }
    class hq {
      constructor(ZZ, fZ) {
        this.style = ZZ, this.perSource = fZ, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ZZ) {
        this.sources = ZZ, 0 === ZZ.length && (this.budget = 0)
      }
      oC(ZZ, fZ, QZ) {
        const aZ = this.sources.length;
        if (0 !== aZ) {
          var sZ, GZ;
          this.budget = Math.min(this.budget + (sZ = aZ, GZ = this.perSource, Math.min(sZ * GZ, Hr) * fZ), 2);
          for (let fZ = 0; fZ < aZ && this.budget >= 1; fZ++) {
            const fZ = this.sources[this.cursor % aZ];
            this.cursor = (this.cursor + 1) % aZ;
            if (!(Math.max(Math.abs(fZ.x - QZ[0]), Math.abs(fZ.y - QZ[1]), Math.abs(fZ.z - QZ[2])) > 32)) return this.puff(ZZ, fZ), void this.budget--
          }
        }
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.dispose(), this.particles = null, this.sources = []
      }
      puff(ZZ, fZ) {
        let {
          x: QZ,
          y: aZ,
          z: sZ,
          h: GZ,
          faces: pZ
        } = fZ;
        const yZ = function(ZZ, fZ, QZ, aZ, sZ) {
            const [GZ, pZ, yZ] = sZ[Math.floor(Math.random() * sZ.length)], rZ = .04, NZ = (ZZ, fZ, QZ) => ZZ > 0 ? fZ + QZ + rZ : ZZ < 0 ? fZ - rZ : fZ + .1, gZ = (ZZ, fZ, QZ) => ZZ > 0 ? fZ + QZ + rZ : ZZ < 0 ? fZ - rZ : fZ + QZ - .1, IZ = [NZ(GZ, ZZ, 1), NZ(pZ, fZ, aZ), NZ(yZ, QZ, 1)], CZ = [gZ(GZ, ZZ, 1), gZ(pZ, fZ, aZ), gZ(yZ, QZ, 1)];
            return {
              pos: [(IZ[0] + CZ[0]) / 2, (IZ[1] + CZ[1]) / 2, (IZ[2] + CZ[2]) / 2],
              half: [(CZ[0] - IZ[0]) / 2, (CZ[1] - IZ[1]) / 2, (CZ[2] - IZ[2]) / 2],
              out: [GZ, pZ, yZ]
            }
          }(QZ, aZ, sZ, GZ, pZ),
          {
            style: rZ
          } = this,
          NZ = this.particles ??= ZZ.createParticles(Ku(rZ, Math.ceil(rZ.count * Hr * rZ.life[1]) + 4), yZ);
        NZ.moveTo(yZ.pos, yZ.half);
        const [gZ, IZ, CZ] = yZ.out, KZ = rZ.spread;
        NZ.setDirections([gZ - KZ, .6 + IZ, CZ - KZ], [gZ + KZ, 1 + IZ, CZ + KZ]), NZ.emit(rZ.count)
      }
    }
    const oq = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class nq {
      constructor() {
        this.green = new hq(Ur.green, tr), this.pink = new hq(Ur.pink, ir), this.colliders = [], this.lastMs = 0
      }
      setSources(ZZ) {
        this.colliders = ZZ;
        const fZ = [],
          QZ = [];
        for (const aZ of ZZ) {
          const [ZZ, sZ, GZ] = aZ.focus;
          fZ.push({
            x: ZZ,
            y: sZ - 1,
            z: GZ,
            h: 2,
            faces: oq
          });
          for (let fZ = 0; fZ < 4; fZ++) {
            if (!aZ.live[fZ]) continue;
            const [ZZ, sZ, GZ] = ra(aZ.focus, fZ, jQ.LASER_D), [pZ, , yZ] = ya[fZ], rZ = oq.filter((ZZ => ZZ[0] !== pZ || ZZ[2] !== yZ || 0 !== ZZ[1]));
            QZ.push({
              x: ZZ,
              y: sZ,
              z: GZ,
              h: 1,
              faces: rZ
            })
          }
        }
        this.green.setSources(fZ), this.pink.setSources(QZ)
      }
      onAfterRender(ZZ) {
        const fZ = performance.now(),
          QZ = 0 === this.lastMs ? 0 : Math.min(fZ - this.lastMs, 250) / 1e3;
        if (this.lastMs = fZ, 0 === this.colliders.length || !ZZ.particlesEnabled()) return;
        const aZ = ZZ.getCameraPosition();
        this.green.oC(ZZ, QZ, aZ), this.pink.oC(ZZ, QZ, aZ)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const Jq = 1.04,
      cq = zq([1, 120 / 255, 220 / 255]),
      bq = zq([1, .25, .25], .35);
    class Aq {
      constructor(ZZ) {
        this.store = ZZ, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new nq
      }
      onAfterRender(ZZ) {
        this.store.version() !== this.builtVersion && this.rebuild(ZZ);
        const fZ = performance.now();
        for (const QZ of this.beams) {
          const aZ = 1 + .35 * Math.sin(fZ / 700 * Math.PI * 2 + QZ.phase);
          ZZ.setGameMesh(QZ.mesh, {
            scale: [QZ.alongX ? 1 : aZ, aZ, QZ.alongX ? aZ : 1]
          })
        }
        this.glow.onAfterRender(ZZ)
      }
      dispose(ZZ) {
        this.clear(ZZ), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ZZ) {
        this.clear(ZZ), this.builtVersion = this.store.version();
        const fZ = [];
        for (const {
            entry: QZ
          }
          of this.store.colliders()) QZ.on && QZ.live.some(Boolean) && (this.addBeams(ZZ, QZ), fZ.push(QZ)), QZ.blockers.length > 0 && this.addMarkers(ZZ, QZ);
        this.glow.setSources(fZ)
      }
      addBeams(ZZ, fZ) {
        const [QZ, aZ, sZ] = fZ.focus, GZ = Er - .25, pZ = (.25 + Er) / 2;
        for (let yZ = 0; yZ < 4; yZ++) {
          if (!fZ.live[yZ]) continue;
          const [rZ, , NZ] = ya[yZ], gZ = 0 !== rZ, IZ = {
            positions: [],
            indices: []
          };
          qq(IZ, 0, 0, 0, gZ ? GZ : .2, .2, gZ ? .2 : GZ);
          const CZ = [QZ + .5 + rZ * pZ, aZ + .5, sZ + .5 + NZ * pZ],
            KZ = ZZ.createGameMesh(IZ, cq, CZ);
          this.meshes.push(KZ), this.beams.push({
            mesh: KZ,
            alongX: gZ,
            phase: yZ * Math.PI / 2
          })
        }
      }
      addMarkers(ZZ, fZ) {
        const QZ = fZ.blockers[0],
          aZ = {
            positions: [],
            indices: []
          };
        for (const [sZ, GZ, pZ] of fZ.blockers) qq(aZ, sZ - QZ[0] + .5, GZ - QZ[1] + .5, pZ - QZ[2] + .5, Jq, Jq, Jq);
        this.meshes.push(ZZ.createGameMesh(aZ, bq, QZ))
      }
      clear(ZZ) {
        for (const fZ of this.meshes) ZZ.disposeGameMesh(fZ);
        this.meshes = [], this.beams = []
      }
    }
    const Wq = [.56, .83, 1],
      Sq = [1, .73, .08],
      Lq = [1, .25, .25],
      eq = [.85, .85, .85],
      Mq = [.3, .45, .6];

    function Xq(ZZ, fZ, QZ, aZ) {
      let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        GZ = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const pZ = sZ / 2,
        yZ = sZ + GZ;
      for (const rZ of [-pZ, pZ])
        for (const sZ of [-pZ, pZ]) qq(ZZ, fZ, QZ + rZ, aZ + sZ, yZ, GZ, GZ), qq(ZZ, fZ + rZ, QZ, aZ + sZ, GZ, yZ, GZ), qq(ZZ, fZ + rZ, QZ + sZ, aZ, GZ, GZ, yZ)
    }

    function dq(ZZ) {
      return fZ => ZZ.isBlockInLoadedChunk(fZ[0], fZ[1], fZ[2]) && 0 === ZZ.getBlockId(fZ[0], fZ[1], fZ[2])
    }

    function Eq(ZZ) {
      return ZZ.map((ZZ => {
        let {
          free: fZ,
          blocked: QZ,
          gaps: aZ,
          supports: sZ
        } = ZZ;
        return `${fZ.join(";")}|${QZ.join(";")}|${aZ.join(";")}|${sZ.join(";")}`
      })).join("/")
    }

    function tq(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const GZ = fZ[0],
        pZ = {
          positions: [],
          indices: []
        };
      for (const [yZ, rZ, NZ] of fZ) Xq(pZ, yZ - GZ[0] + .5, rZ - GZ[1] + .5, NZ - GZ[2] + .5, aZ, sZ);
      return ZZ.createGameMesh(pZ, QZ, GZ)
    }
    class iq {
      constructor(ZZ) {
        this.store = ZZ, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ZZ, fZ, QZ) {
        var aZ;
        const sZ = null === (aZ = ZZ.dD(fZ)) || void 0 === aZ ? void 0 : aZ.name;
        if (sZ !== Za && sZ !== BQ) return void("" !== this.shownKey && this.show(ZZ, "", []));
        const GZ = performance.now();
        if (GZ - this.lastCheckMs >= 200 && (this.lastCheckMs = GZ, sZ === Za ? this.check(ZZ, QZ) : this.preview(ZZ, QZ)), this.pulses.length > 0) {
          const fZ = 1 + .12 * Math.sin(GZ / 1e3 * 1.25 * Math.PI * 2),
            QZ = [fZ, fZ, fZ];
          for (const aZ of this.pulses) ZZ.setGameMesh(aZ, {
            scale: QZ
          })
        }
      }
      dispose(ZZ) {
        this.clear(ZZ), this.shownKey = ""
      }
      check(ZZ, fZ) {
        const QZ = dq(ZZ),
          aZ = [];
        for (const {
            entry: GZ
          }
          of this.store.colliders()) {
          GZ.focus.every(((ZZ, QZ) => Math.abs(ZZ + .5 - fZ[QZ]) <= jQ.GHOST_REACH)) && aZ.push(dr(GZ, QZ))
        }
        const sZ = Eq(aZ);
        sZ !== this.shownKey && this.show(ZZ, sZ, aZ)
      }
      preview(ZZ, fZ) {
        const QZ = ZZ.getTargetedBlock(),
          aZ = QZ ? [QZ.jH[0], QZ.jH[1], QZ.jH[2]] : null,
          sZ = null !== aZ && aZ.every(((ZZ, QZ) => Math.abs(ZZ + .5 - fZ[QZ]) <= 8)),
          GZ = this.store.site(),
          pZ = sZ && GZ ? function(ZZ, fZ, QZ) {
            const aZ = pa(ZZ);
            if (!aZ.every(fZ)) return null;
            const sZ = Ia(ZZ, QZ);
            return {
              column: aZ,
              spots: dr({
                focus: aZ[1],
                lasers: [!1, !1, !1, !1],
                open: sZ,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, fZ),
              fits: sZ.filter(Boolean).length >= jQ.MIN_SPOTS
            }
          }(aZ, dq(ZZ), GZ) : null,
          yZ = pZ ? [pZ.spots] : [],
          rZ = pZ ? `preview ${aZ.join(",")}|${pZ.fits}|${Eq(yZ)}` : "";
        var NZ, gZ;
        rZ !== this.shownKey && this.show(ZZ, rZ, yZ, null !== (NZ = null === pZ || void 0 === pZ ? void 0 : pZ.column) && void 0 !== NZ ? NZ : [], null === (gZ = null === pZ || void 0 === pZ ? void 0 : pZ.fits) || void 0 === gZ || gZ)
      }
      show(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          sZ = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ZZ), this.shownKey = fZ, aZ.length > 0 && this.meshes.push(tq(ZZ, aZ, zq(sZ ? eq : Lq)));
        for (const {
            free: GZ,
            blocked: pZ,
            gaps: yZ,
            supports: rZ
          }
          of QZ) {
          for (const [fZ, QZ, aZ] of GZ) {
            const sZ = {
              positions: [],
              indices: []
            };
            Xq(sZ, 0, 0, 0);
            const GZ = ZZ.createGameMesh(sZ, zq(Wq), [fZ + .5, QZ + .5, aZ + .5]);
            this.meshes.push(GZ), this.pulses.push(GZ)
          }
          pZ.length > 0 && this.meshes.push(tq(ZZ, pZ, zq(Sq))), yZ.length > 0 && this.meshes.push(tq(ZZ, yZ, zq(Lq), 1.06, .07)), rZ.length > 0 && this.meshes.push(tq(ZZ, rZ, zq(Mq)))
        }
      }
      clear(ZZ) {
        for (const fZ of this.meshes) ZZ.disposeGameMesh(fZ);
        this.meshes = [], this.pulses = []
      }
    }
    class Hq {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ZZ) {
        if (!ZZ.baf2TermOpen) return !1;
        ZZ.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [fZ, QZ] of ZZ.baf2TermItems) QZ > 0 ? this.stored.set(fZ, QZ) : this.stored.delete(fZ);
        if (ZZ.baf2TermHeld && (this.held = new Map(ZZ.baf2TermHeld)), this.pending = this.pending.filter((fZ => fZ.seq > ZZ.baf2TermAcked)), this.silos = ZZ.baf2TermSilos, this.readOnly = ZZ.baf2TermReadOnly, this.pocket = !0 === ZZ.baf2TermPocket, ZZ.baf2TermReset) this.resort();
        else {
          const ZZ = new Set(this.order);
          for (const fZ of this.stored.keys()) ZZ.has(fZ) || this.order.push(fZ)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ZZ, fZ) => this.amount(fZ) - this.amount(ZZ) || ZZ.localeCompare(fZ))), this.changed()
      }
      take(ZZ, fZ) {
        const QZ = yf(ZZ, this.amount(fZ));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: fZ,
          amount: QZ,
          put: !1
        }), this.recents = [fZ, ...this.recents.filter((ZZ => ZZ !== fZ))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ZZ,
          baf2TerminalItem: fZ
        }
      }
      put(ZZ, fZ) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: fZ,
          amount: yf(ZZ, this.heldAmount(fZ)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ZZ,
          baf2TerminalItem: fZ
        }
      }
      putAll() {
        this.seq++;
        for (const ZZ of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ZZ,
          amount: this.heldAmount(ZZ),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ZZ) {
        var fZ;
        let QZ = null !== (fZ = this.stored.get(ZZ)) && void 0 !== fZ ? fZ : 0;
        for (const aZ of this.pending) aZ.item === ZZ && (QZ += aZ.put ? aZ.amount : -aZ.amount);
        return Math.max(0, QZ)
      }
      heldAmount(ZZ) {
        var fZ;
        let QZ = null !== (fZ = this.held.get(ZZ)) && void 0 !== fZ ? fZ : 0;
        for (const aZ of this.pending) aZ.put && aZ.item === ZZ && (QZ -= aZ.amount);
        return Math.max(0, QZ)
      }
      heldItems() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((fZ => fZ === ZZ || this.heldAmount(fZ) > 0))
      }
      items() {
        return this.order.filter((ZZ => this.amount(ZZ) > 0))
      }
      recent() {
        return this.recents.filter((ZZ => this.amount(ZZ) > 0))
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
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      changed() {
        this.version++;
        for (const ZZ of this.listeners) ZZ()
      }
    }
    var Pq = QZ(66237);
    const Uq = {
      isBlock: ZZ => void 0 !== LZ.j[ZZ],
      harvestType: ZZ => {
        var fZ;
        return null === (fZ = LZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.harvestType
      },
      harvestLevel: ZZ => {
        var fZ;
        return null === (fZ = LZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.harvestLevel
      },
      dropsNothing: ZZ => {
        var fZ;
        return null === (null === (fZ = LZ.j[ZZ]) || void 0 === fZ ? void 0 : fZ.drops)
      },
      displayName: ZZ => {
        var fZ;
        return null === (fZ = Hp.e[ZZ]) || void 0 === fZ ? void 0 : fZ.displayName
      },
      description: ZZ => {
        var fZ;
        return null === (fZ = Hp.e[ZZ]) || void 0 === fZ ? void 0 : fZ.description
      },
      harvests: ZZ => {
        var fZ;
        return null === (fZ = Hp.e[ZZ]) || void 0 === fZ ? void 0 : fZ.harvests
      },
      level: ZZ => {
        var fZ;
        return null === (fZ = Hp.e[ZZ]) || void 0 === fZ ? void 0 : fZ.level
      }
    };

    function kq(ZZ, fZ, QZ) {
      return function(ZZ, fZ, QZ, aZ) {
        var sZ, GZ;
        const pZ = fZ.split("|")[0],
          yZ = ZZ.isBlock(fZ) ? fZ : ZZ.isBlock(pZ) ? pZ : null;
        if (null === yZ || "rock" !== ZZ.harvestType(yZ) || ZZ.dropsNothing(yZ) && !La.has(pZ)) return null;
        const rZ = QZ && "rock" === ZZ.harvests(QZ) ? null !== (sZ = ZZ.level(QZ)) && void 0 !== sZ ? sZ : 0 : null,
          NZ = null !== (GZ = null !== aZ && void 0 !== aZ ? aZ : ZZ.harvestLevel(yZ)) && void 0 !== GZ ? GZ : 0;
        return (null !== rZ ? NZ <= rZ : 0 === ZZ.harvestLevel(yZ)) ? null : ha(ZZ, NZ)
      }(Uq, ZZ, fZ, QZ)
    }

    function Vq(ZZ, fZ) {
      return function(ZZ, fZ, QZ) {
        if (fZ === za[0]) return [(0, YZ.ed)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, YZ.t.whiteUiText)];
        const aZ = QZ.split("|")[0],
          sZ = ZZ.isBlock(aZ) ? ZZ.displayName(aZ) : void 0,
          GZ = "string" === typeof sZ ? sZ : sZ && "translationKey" in sZ ? `$t(${sZ.translationKey})` : aZ;
        return [(0, YZ.ed)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: GZ
          }
        }, YZ.t.whiteUiText), (0, YZ.ed)({
          translationKey: `item:${(0,YZ.td)(fZ)}`
        }, YZ.t.yellowUiText)]
      }(Uq, ZZ, fZ)
    }
    const Dq = "buildAFactory2Game:";
    const Yq = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Oq(ZZ) {
      return ZZ.endsWith(" Ore")
    }
    const Fq = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      Tq = [],
      Rq = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Fq,
        plan: null,
        atomic: Tq
      },
      mq = "buildAFactory2Game:",
      lq = new Set(["Splitter", "Sorting Gate"]),
      xq = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class wq {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ZZ, this.planAt = fZ, this.tierOf = QZ, this.ZI = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Rq, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ZZ, fZ, QZ) {
        var aZ, sZ, GZ;
        let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const yZ = null !== (aZ = null === (sZ = ZZ.dD(fZ)) || void 0 === sZ ? void 0 : sZ.name) && void 0 !== aZ ? aZ : null,
          rZ = ZZ.isPlayerCrouching(fZ),
          NZ = 0 === QZ ? null : this.resolve(ZZ, QZ),
          gZ = null !== NZ && null !== pZ && lq.has(NZ.rootName) && function(ZZ, fZ) {
            return xq.some((QZ => {
              let [aZ, sZ] = QZ;
              const GZ = ZZ.getBlockId(fZ[0] + aZ, fZ[1], fZ[2] + sZ);
              return 0 !== GZ && "Express Belt" === ZZ.getMetaInfo(GZ).rootName
            }))
          }(ZZ, pZ),
          IZ = this.updatePlan(0 === QZ ? null : pZ),
          CZ = this.tierOf(),
          KZ = null === pZ ? null : (0, Pq.h)(QZ),
          vZ = null !== KZ && null !== pZ && (0, Pq.k)(function(ZZ) {
            return (fZ, QZ, aZ) => ZZ.getBlockId(fZ, QZ, aZ)
          }(ZZ), pZ[0], pZ[1], pZ[2], KZ),
          uZ = this.readAfloat(ZZ, QZ, pZ);
        if (QZ === this.ZI && vZ === this.missesMaker && uZ === this.afloat && yZ === this.held && rZ === this.crouching && gZ === this.express && CZ === this.tier && !IZ && (!this.targetsLive || !this.liveMoved(pZ))) return;
        this.ZI = QZ, this.missesMaker = vZ, this.afloat = uZ, this.held = yZ, this.crouching = rZ, this.express = gZ;
        const qZ = gZ && NZ ? function(ZZ) {
          if (null === ZZ.info) return null;
          return ZZ.express ??= {
            ...ZZ.info,
            detail: `${mq}lookKeepsUpExpress`,
            detailItem: null
          }, ZZ.express
        }(NZ) : null !== NZ && vZ && null !== KZ ? this.besideMaker(NZ, QZ, KZ) : null !== NZ && uZ ? this.hanging(NZ) : null !== (GZ = null === NZ || void 0 === NZ ? void 0 : NZ.info) && void 0 !== GZ ? GZ : null;
        this.tier = CZ;
        const zZ = NZ && qZ ? function(ZZ, fZ) {
          var QZ, aZ;
          const sZ = LZ.j[ZZ];
          if (!ZZ.endsWith(" Ore") || "rock" !== (null === sZ || void 0 === sZ ? void 0 : sZ.harvestType) || 0 === sZ.harvestLevel) return null;
          const GZ = null !== (QZ = sZ.harvestLevel) && void 0 !== QZ ? QZ : 0,
            pZ = fZ ? Hp.e[fZ] : void 0;
          if ("rock" === (null === pZ || void 0 === pZ ? void 0 : pZ.harvests) && (null !== (aZ = pZ.level) && void 0 !== aZ ? aZ : 0) >= GZ) return null;
          const yZ = (rZ = GZ, ha(Uq, rZ));
          var rZ;
          if (null === yZ) return null;
          const NZ = (0, Rs.e)(yZ),
            gZ = /^[AEIOU]/.test(yZ) ? "An" : "";
          if ("rock" === (null === pZ || void 0 === pZ ? void 0 : pZ.harvests) && fZ) return {
            key: `${mq}lookToolTooWeak${gZ}`,
            held: (0, Rs.e)(fZ),
            needed: NZ
          };
          return {
            key: yZ === za[0] ? `${mq}lookNeedAnyPickaxe` : `${mq}lookNeedPickaxe${gZ}`,
            held: null,
            needed: NZ
          }
        }(NZ.rootName, yZ) : null;
        this.targetsLive = !0 === (null === NZ || void 0 === NZ ? void 0 : NZ.live) && null !== pZ;
        let hZ = null;
        this.targetsLive && NZ && pZ && this.live && (this.livePos[0] = pZ[0], this.livePos[1] = pZ[1], this.livePos[2] = pZ[2], this.liveVersion = this.live.version(), hZ = this.live.line(NZ.rootName, pZ));
        const oZ = null === qZ ? Fq : function(ZZ, fZ, QZ) {
            const aZ = function(ZZ, fZ, QZ) {
              const aZ = AQ(ZZ);
              if (null === aZ) return null;
              const sZ = `${Dq}lookPortMode_${aZ}`,
                GZ = Xa(fZ);
              if (GZ && QZ) return {
                mode: null,
                detail: sZ,
                next: `${Dq}lookWrenchPickUp`,
                nextState: null
              };
              const pZ = WQ(ZZ),
                yZ = null === pZ ? null : AQ(pZ);
              return null === yZ ? {
                mode: null,
                detail: sZ,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: sZ,
                next: GZ ? `${Dq}lookWrenchNext` : `${Dq}lookPortWrench`,
                nextState: `${Dq}lookPortState_${yZ}`
              }
            }(ZZ, fZ, QZ);
            if (null !== aZ) return aZ;
            const sZ = Ta(ZZ, fZ, QZ);
            return null === sZ.mode && null === sZ.next ? Fq : sZ
          }(ZZ.blockIdToBlockName(QZ), yZ, rZ),
          nZ = this.plan,
          JZ = NZ && qZ ? this.rowsOf(NZ.rootName, CZ) : Tq,
          cZ = this.snapshot;
        if (!(null === qZ ? !cZ.visible : cZ.visible && qZ === cZ.info && (bZ = zZ, AZ = cZ.tool, bZ === AZ || null !== bZ && null !== AZ && bZ.key === AZ.key && bZ.held === AZ.held && bZ.needed === AZ.needed) && function(ZZ, fZ) {
            return ZZ === fZ || null !== ZZ && null !== fZ && ZZ.key === fZ.key && JSON.stringify([ZZ.params, ZZ.keys]) === JSON.stringify([fZ.params, fZ.keys])
          }(hZ, cZ.live) && function(ZZ, fZ) {
            return ZZ.mode === fZ.mode && ZZ.detail === fZ.detail && ZZ.next === fZ.next && ZZ.nextState === fZ.nextState
          }(oZ, cZ.wrench) && ev(nZ, cZ.plan) && JZ === cZ.atomic)) {
          var bZ, AZ;
          this.snapshot = null === qZ ? {
            ...cZ,
            visible: !1
          } : {
            info: qZ,
            visible: !0,
            tool: zZ,
            live: hZ,
            wrench: oZ,
            plan: nZ,
            atomic: JZ
          };
          for (const ZZ of this.listeners) ZZ()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Rq, this.ZI = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ZZ, fZ, QZ) {
        if (null === QZ || 0 === fZ || !yZ() || !Oq(this.resolve(ZZ, fZ).rootName)) return !1;
        const aZ = `${QZ[0]},${QZ[1]},${QZ[2]},${fZ}`,
          sZ = performance.now();
        return aZ === this.afloatKey && sZ - this.afloatAt < jq ? this.afloat : (this.afloatKey = aZ, this.afloatAt = sZ, function(ZZ, fZ) {
          for (const [QZ, aZ, sZ] of Yq) {
            const GZ = fZ(ZZ[0] + QZ, ZZ[1] + aZ, ZZ[2] + sZ);
            if (void 0 === GZ || null !== GZ && !Oq(GZ)) return !1
          }
          return !0
        }(QZ, ((fZ, QZ, aZ) => function(ZZ, fZ, QZ, aZ) {
          if (!ZZ.isBlockInLoadedChunk(fZ, QZ, aZ)) return;
          const sZ = ZZ.getBlockId(fZ, QZ, aZ);
          return 0 === sZ ? null : ZZ.getMetaInfo(sZ).rootName
        }(ZZ, fZ, QZ, aZ))))
      }
      liveMoved(ZZ) {
        var fZ;
        const {
          livePos: QZ
        } = this;
        return null === ZZ || ZZ[0] !== QZ[0] || ZZ[1] !== QZ[1] || ZZ[2] !== QZ[2] || (null === (fZ = this.live) || void 0 === fZ ? void 0 : fZ.version()) !== this.liveVersion
      }
      updatePlan(ZZ) {
        const fZ = null === ZZ ? "" : ZZ.join(","),
          QZ = performance.now();
        if (fZ === this.planPos && QZ - this.planMs < 250) return !1;
        this.planPos = fZ, this.planMs = QZ;
        const aZ = null === ZZ ? null : this.planAt([ZZ[0], ZZ[1], ZZ[2]]),
          sZ = !ev(aZ, this.plan);
        return this.plan = aZ, sZ
      }
      besideMaker(ZZ, fZ, QZ) {
        let {
          info: aZ
        } = ZZ;
        if (null === aZ) return null;
        let sZ = this.besideMakerById.get(fZ);
        if (void 0 === sZ) {
          const ZZ = "cryo" === QZ ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          sZ = {
            ...aZ,
            detail: `${mq}${ZZ}`,
            detailItem: null
          }, this.besideMakerById.set(fZ, sZ)
        }
        return sZ
      }
      hanging(ZZ) {
        let {
          info: fZ,
          rootName: QZ
        } = ZZ;
        if (null === fZ) return null;
        let aZ = this.afloatByRoot.get(QZ);
        return void 0 === aZ && (aZ = {
          ...fZ,
          detail: `${mq}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(QZ, aZ)), aZ
      }
      rowsOf(ZZ, fZ) {
        if (null === fZ) return Tq;
        const QZ = `${ZZ}|${fZ}`;
        let aZ = this.rowsByKey.get(QZ);
        if (void 0 === aZ) {
          const sZ = function(ZZ, fZ) {
            var QZ;
            if (!(ZZ in Af)) return [];
            const aZ = null !== (QZ = Wf[ZZ]) && void 0 !== QZ ? QZ : [],
              sZ = new Map;
            for (const pZ of XG(ZZ, fZ))
              if ((aZ.includes(pZ) || MG(pZ.output) && LG(pZ.output) > af(ZZ)) && LG(pZ.output) <= fZ) {
                var GZ;
                const ZZ = null !== (GZ = sZ.get(pZ.output)) && void 0 !== GZ ? GZ : [];
                ZZ.push(pZ.input), sZ.set(pZ.output, ZZ)
              } return EG([...sZ], (ZZ => {
              let [fZ] = ZZ;
              return -LG(fZ)
            })).map((ZZ => {
              let [fZ, QZ] = ZZ;
              return {
                output: fZ,
                inputs: QZ
              }
            }))
          }(ZZ, fZ);
          aZ = sZ.length > 0 ? sZ : Tq, this.rowsByKey.set(QZ, aZ)
        }
        return aZ
      }
      resolve(ZZ, fZ) {
        const {
          rootId: QZ,
          rootName: aZ
        } = ZZ.getMetaInfo(fZ), sZ = (0, pQ.n)(aZ) ? fZ : QZ;
        let GZ = this.byRootId.get(sZ);
        const pZ = yZ();
        if (void 0 === GZ || GZ.nuclear !== pZ) {
          var rZ;
          const QZ = function(ZZ) {
            return Wa(Uq, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ)
          }(aZ, ZZ.blockIdToBlockName(fZ));
          GZ = {
            info: QZ,
            rootName: aZ,
            live: null !== QZ && !0 === (null === (rZ = this.live) || void 0 === rZ ? void 0 : rZ.handles(aZ)),
            nuclear: pZ
          }, this.byRootId.set(sZ, GZ)
        }
        return GZ
      }
    }
    const jq = 500;
    var Bq = QZ(7076);
    const Zz = (0, aZ.memo)((function(ZZ) {
        var fZ, QZ;
        let {
          store: sZ
        } = ZZ;
        const {
          t: GZ
        } = (0, us.J)(), [pZ, yZ] = (0, aZ.useState)(null), {
          top: rZ
        } = (0, Bq.$)(pZ), [NZ, gZ] = (0, aZ.useState)((() => sZ.get()));
        (0, aZ.useEffect)((() => (gZ(sZ.get()), sZ.subscribe((() => {
          gZ(sZ.get())
        })))), [sZ]);
        const IZ = null !== NZ.info;
        (0, aZ.useEffect)((() => {
          if (null === rZ || !IZ) return;
          const ZZ = document.documentElement;
          return ZZ.style.setProperty("--baf2-look-target-top", `${rZ}px`), () => {
            ZZ.style.removeProperty("--baf2-look-target-top")
          }
        }), [rZ, IZ]);
        const {
          isTouchScreen: CZ
        } = (0, ps.p)(["isTouchScreen"]), KZ = (0, rs.p)().length > 0, {
          info: vZ,
          tool: uZ,
          live: qZ,
          wrench: zZ,
          atomic: hZ
        } = NZ, oZ = NZ.visible && !KZ;
        if (null === vZ) return null;
        const nZ = null !== zZ.detail ? GZ(zZ.detail) : null !== (fZ = NZ.plan) && void 0 !== fZ && fZ.ctrl ? GZ("buildAFactory2Game:lookPlanCtrl") : null !== vZ.detail ? GZ(vZ.detail, null === vZ.detailItem ? void 0 : {
          item: GZ(vZ.detailItem)
        }) : null;
        return (0, vG.jsxs)("div", {
          ref: yZ,
          className: Is()("Baf2LookTarget", {
            Visible: oZ
          }),
          style: null === rZ ? void 0 : {
            top: rZ
          },
          "aria-hidden": !oZ,
          children: [(0, vG.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: GZ(vZ.name)
          }), null !== NZ.plan && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GZ(NZ.plan.key, {
              kind: GZ(NZ.plan.kindKey),
              w: String(NZ.plan.w),
              h: String(NZ.plan.h),
              d: String(NZ.plan.d),
              count: String(NZ.plan.count)
            })
          }), void 0 !== (null === (QZ = NZ.plan) || void 0 === QZ ? void 0 : QZ.why) && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: GZ(NZ.plan.why)
          }), null !== zZ.mode && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GZ(zZ.mode)
          }), null !== uZ ? (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: GZ(uZ.key, {
              item: GZ(uZ.needed),
              held: null === uZ.held ? "" : GZ(uZ.held)
            })
          }) : null !== qZ ? (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GZ(qZ.key, kr(GZ, qZ))
          }) : null !== nZ && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: nZ
          }), hZ.length > 0 && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GZ("buildAFactory2Game:lookAtomicRecipes", {
              list: hZ.map((ZZ => {
                let {
                  output: fZ,
                  inputs: QZ
                } = ZZ;
                const aZ = QZ.length > 1 ? ` ${GZ("buildAFactory2Game:recipeMore",{count:String(QZ.length-1)})}` : "";
                return `${GZ((0,Rs.e)(QZ[0]))}${aZ} \u2192 ${GZ((0,Rs.e)(fZ))}`
              })).join(", ")
            })
          }), null !== zZ.next && (0, vG.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: GZ(zZ.next, {
              state: null === zZ.nextState ? "" : GZ(zZ.nextState),
              use: GZ(CZ ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      fz = [],
      Qz = [
        [0, -1, 0]
      ];

    function az(ZZ) {
      const fZ = [ZZ];
      for (let QZ = 1; QZ <= 4; QZ++) QZ > 1 && fZ.push(`${ZZ}|meta|rot${QZ}`), fZ.push(`${ZZ}|meta|rot${QZ}|Running`);
      return fZ
    }

    function sz(ZZ, fZ) {
      return [Math.floor(ZZ[0] / fZ), Math.floor(ZZ[1] / fZ), Math.floor(ZZ[2] / fZ)]
    }

    function Gz(ZZ, fZ, QZ) {
      return `${ZZ},${fZ},${QZ}`
    }

    function pz(ZZ) {
      const fZ = ZZ.split("|")[0];
      if (!fQ(fZ)) return fz;
      const QZ = Af[fZ];
      if (Rf(QZ)) return Qz;
      const aZ = sq(ZZ);
      return mf(QZ) ? [
        [-aZ[0], -aZ[1], -aZ[2]]
      ] : Cs(QZ) ? function(ZZ, fZ) {
        const QZ = ZZ[0] - 2 * fZ[0],
          aZ = ZZ[2] - 2 * fZ[2],
          sZ = [];
        for (let GZ = -1; GZ <= 1; GZ++)
          for (let fZ = -1; fZ <= 1; fZ++) sZ.push([QZ + GZ, ZZ[1], aZ + fZ]);
        return sZ
      }([0, 0, 0], aZ) : fz
    }
    const yz = [.5, .5, .5],
      rz = [.2, .8, .3],
      Nz = [.45, 1, .5];
    class gz {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ZZ) {
        this.indexed = !0;
        for (const fZ of zf)
          for (const QZ of az(fZ)) {
            const fZ = ZZ.blockNameToBlockId(QZ, !0),
              aZ = pz(QZ);
            null !== fZ && aZ.length > 0 && (this.offsetsList.push(aZ), this.offsetsIndexById[fZ] = this.offsetsList.length)
          }
      }
      onAfterRender(ZZ, fZ) {
        this.indexed || this.index(ZZ);
        const QZ = performance.now();
        if (QZ - this.lastCheckMs < 100) return;
        this.lastCheckMs = QZ, this.checks++;
        const aZ = BK.h.IC,
          [sZ, GZ, pZ] = sz(fZ, aZ);
        let yZ = !1;
        const rZ = [];
        let NZ = 0;
        for (let gZ = sZ - 2; gZ <= sZ + 2; gZ++)
          for (let fZ = GZ - 1; fZ <= GZ + 1; fZ++)
            for (let sZ = pZ - 2; sZ <= pZ + 2; sZ++) {
              const GZ = NZ++,
                pZ = Gz(gZ, fZ, sZ),
                IZ = ZZ.getChunkVersion(gZ, fZ, sZ);
              let CZ = this.chunks.get(pZ);
              null !== IZ ? (CZ || (CZ = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(pZ, CZ)), CZ.seenAt = this.checks, CZ.checkedVersion !== IZ && (CZ.checkedVersion = IZ, yZ = !0), CZ.scannedVersion !== IZ && QZ - CZ.scannedAt >= 500 && rZ.push({
                slot: GZ,
                entry: CZ,
                origin: [gZ * aZ, fZ * aZ, sZ * aZ]
              })) : (yZ ||= void 0 !== CZ, this.chunks.delete(pZ))
            }
        this.scanDue(ZZ, rZ) && (yZ = !0);
        for (const [gZ, IZ] of this.chunks) IZ.seenAt !== this.checks && (yZ ||= IZ.machines.length > 0, this.chunks.delete(gZ));
        for (const gZ of this.chunks.values())
          for (const [fZ, QZ, aZ] of gZ.cellChunks)(Math.abs(fZ - sZ) > 2 || Math.abs(QZ - GZ) > 1 || Math.abs(aZ - pZ) > 2) && this.watchCellChunk(ZZ, fZ, QZ, aZ) && (yZ = !0);
        for (const [gZ, IZ] of this.cellChunks) IZ.seenAt !== this.checks && this.cellChunks.delete(gZ);
        yZ && this.refresh(ZZ)
      }
      dispose(ZZ) {
        this.clearMeshes(ZZ), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ZZ, fZ) {
        const QZ = Math.max(fZ.findIndex((ZZ => {
          let {
            slot: fZ
          } = ZZ;
          return fZ >= this.scanFrom
        })), 0);
        let aZ = 96;
        for (let sZ = 0; sZ < fZ.length; sZ++) {
          const {
            slot: GZ,
            entry: pZ,
            origin: yZ
          } = fZ[(QZ + sZ) % fZ.length];
          if (aZ -= this.scan(ZZ, pZ, yZ), aZ <= 0) {
            this.scanFrom = GZ + 1;
            break
          }
        }
        return fZ.length > 0
      }
      scan(ZZ, fZ, QZ) {
        let [aZ, sZ, GZ] = QZ;
        const pZ = BK.h.IC,
          yZ = this.hits;
        yZ.length = 0;
        const rZ = ZZ.scanBlocks(aZ, sZ, GZ, aZ + pZ, sZ + pZ, GZ + pZ, this.offsetsIndexById, yZ),
          NZ = [];
        for (let gZ = 0; gZ < yZ.length; gZ += 4) NZ.push({
          pos: [yZ[gZ], yZ[gZ + 1], yZ[gZ + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[yZ[gZ + 3]] - 1]
        });
        return fZ.machines = NZ, fZ.cellChunks = function(ZZ, fZ) {
          const QZ = new Set,
            aZ = [];
          for (const {
              pos: sZ,
              offsets: GZ
            }
            of ZZ)
            for (const [ZZ, pZ, yZ] of GZ) {
              const GZ = sz([sZ[0] + ZZ, sZ[1] + pZ, sZ[2] + yZ], fZ),
                rZ = Gz(...GZ);
              QZ.has(rZ) || (QZ.add(rZ), aZ.push(GZ))
            }
          return aZ
        }(NZ, pZ), fZ.scannedVersion = fZ.checkedVersion, fZ.scannedAt = performance.now(), Math.max(rZ, 1)
      }
      watchCellChunk(ZZ, fZ, QZ, aZ) {
        const sZ = Gz(fZ, QZ, aZ),
          GZ = ZZ.getChunkVersion(fZ, QZ, aZ),
          pZ = this.cellChunks.get(sZ);
        return null === GZ ? this.cellChunks.delete(sZ) : (null === pZ || void 0 === pZ ? void 0 : pZ.version) === GZ ? (pZ.seenAt = this.checks, !1) : (this.cellChunks.set(sZ, {
          version: GZ,
          seenAt: this.checks
        }), !0)
      }
      refresh(ZZ) {
        const fZ = function(ZZ, fZ) {
            const QZ = new Set,
              aZ = [];
            for (const {
                pos: sZ,
                offsets: GZ
              }
              of ZZ)
              for (const [ZZ, pZ, yZ] of GZ) {
                const GZ = sZ[0] + ZZ,
                  rZ = sZ[1] + pZ,
                  NZ = sZ[2] + yZ,
                  gZ = `${GZ},${rZ},${NZ}`;
                QZ.has(gZ) || (QZ.add(gZ), fZ(GZ, rZ, NZ) && aZ.push([GZ, rZ, NZ]))
              }
            return aZ
          }([...this.chunks.values()].flatMap((ZZ => ZZ.machines)), ((fZ, QZ, aZ) => ZZ.isBlockInLoadedChunk(fZ, QZ, aZ) && 0 === ZZ.getBlockId(fZ, QZ, aZ))),
          QZ = fZ.join(";");
        QZ !== this.shownKey && (this.shownKey = QZ, this.clearMeshes(ZZ), fZ.length > 0 && (this.meshes = [this.build(ZZ, fZ, !1), this.build(ZZ, fZ, !0)]))
      }
      build(ZZ, fZ, QZ) {
        const aZ = fZ[0],
          sZ = [],
          GZ = [];
        for (const [pZ, yZ, rZ] of fZ)(0, Zv.f)(sZ, GZ, [pZ - aZ[0] + .5, yZ - aZ[1] + .5, rZ - aZ[2] + .5], yz, QZ);
        return ZZ.createGameMesh({
          positions: sZ,
          indices: GZ
        }, {
          rgb: QZ ? Nz : rz,
          alpha: .4
        }, aZ)
      }
      clearMeshes(ZZ) {
        for (const fZ of this.meshes) ZZ.disposeGameMesh(fZ);
        this.meshes = []
      }
    }
    const Iz = 1 / .6,
      Cz = 200,
      Kz = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      vz = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      uz = 2 * Math.PI / 3;
    class qz {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kz;
        this.style = ZZ, this.particles = null, this.points = new Float32Array(800), this.budget = Cz, this.lastMs = 0
      }
      static blade() {
        return new qz(vz)
      }
      HC(ZZ, fZ) {
        const QZ = Math.min(fZ.arcStruck, fZ.arcPoints.length);
        this.draw(ZZ, [fZ.arcFrom, ...fZ.arcPoints], fZ.arcPoints.slice(0, QZ))
      }
      onBlade(ZZ, fZ) {
        const [QZ, aZ, sZ] = fZ.bladeCentre, [GZ, pZ] = fZ.bladeFacing, yZ = QZ - 1.5 * GZ, rZ = sZ - 1.5 * pZ, NZ = Math.atan2(pZ, GZ), gZ = [];
        for (let IZ = 0; IZ <= 8; IZ++) {
          const ZZ = NZ - uz / 2 + uz * IZ / 8;
          gZ.push([yZ + 2.5 * Math.cos(ZZ), aZ, rZ + 2.5 * Math.sin(ZZ)])
        }
        this.draw(ZZ, gZ, fZ.bladeStruck)
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null
      }
      draw(ZZ, fZ, QZ) {
        if (!ZZ.particlesEnabled() || fZ.length < 2) return;
        const aZ = performance.now();
        this.budget = Math.min(Cz, this.budget + (aZ - this.lastMs) / 1e3 * Cz), this.lastMs = aZ;
        const sZ = [];
        let GZ = 0,
          pZ = fZ[0];
        for (const zZ of fZ.slice(1)) {
          const ZZ = Math.min(48, Math.round(Math.hypot(zZ[0] - pZ[0], zZ[1] - pZ[1], zZ[2] - pZ[2]) * this.style.perBlock));
          sZ.push([pZ, zZ, ZZ]), GZ += ZZ, pZ = zZ
        }
        const yZ = QZ.length;
        GZ += 10 * yZ;
        const rZ = GZ > this.budget ? this.budget / GZ : 1;
        if (0 === GZ || rZ * GZ < 1) return;
        const NZ = fZ[0],
          [gZ, IZ, CZ] = NZ,
          KZ = this.points;
        let vZ = 0;
        const uZ = (ZZ, fZ, QZ, aZ) => {
          const sZ = 4 * vZ;
          KZ[sZ] = ZZ - gZ, KZ[sZ + 1] = fZ - IZ, KZ[sZ + 2] = QZ - CZ, KZ[sZ + 3] = aZ, vZ++
        };
        sZ.forEach(((ZZ, fZ) => {
          let [QZ, aZ, sZ] = ZZ;
          const GZ = Math.min(Math.floor(sZ * rZ), Cz - vZ),
            pZ = Math.hypot(aZ[0] - QZ[0], aZ[1] - QZ[1], aZ[2] - QZ[2]),
            yZ = 0 === fZ && pZ > 0 ? Math.min(.5, .1 * pZ) / pZ : 0;
          for (let rZ = 0; rZ < GZ; rZ++) {
            const ZZ = yZ + (rZ + .5) / GZ * (1 - yZ);
            uZ(QZ[0] + (aZ[0] - QZ[0]) * ZZ, QZ[1] + (aZ[1] - QZ[1]) * ZZ, QZ[2] + (aZ[2] - QZ[2]) * ZZ, .15)
          }
        }));
        const qZ = Math.floor(10 * rZ);
        for (let zZ = 0; zZ < yZ; zZ++) {
          const [ZZ, fZ, aZ] = QZ[zZ];
          for (let QZ = 0; QZ < qZ && vZ < Cz; QZ++) uZ(ZZ, fZ, aZ, 2.5)
        }
        this.budget -= vZ, this.particles ??= ZZ.createParticles(function(ZZ) {
          const [fZ, QZ] = ZZ.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ZZ.life[0] / Iz,
            maxLifeTime: ZZ.life[1] / Iz,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [fZ[0], fZ[1], fZ[2], 1],
              maxColor: [QZ[0], QZ[1], QZ[2], 1]
            }, {
              timeFraction: 1,
              minColor: [fZ[0], fZ[1], fZ[2], 0],
              maxColor: [QZ[0], QZ[1], QZ[2], 0]
            }],
            blendMode: oy.d.Add
          }
        }(this.style), {
          pos: NZ
        }), this.particles.emitPoints(NZ, KZ, vZ)
      }
    }
    const zz = new Set(["Sky Spring"]);

    function hz(ZZ, fZ, QZ) {
      const aZ = ZZ.split("|")[0];
      return "Air" !== fZ || QZ || ! function(ZZ) {
        const fZ = ZZ.split("|")[0];
        return void 0 !== jf[fZ] || zz.has(fZ)
      }(aZ) ? null : ZZ
    }
    class oz {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ZZ) {
        const fZ = ZZ - this.lastTapAt >= 300;
        return this.lastTapAt = ZZ, fZ
      }
    }
    class nz {
      constructor() {
        this.presses = new oz, this.predicted = null
      }
      tap(ZZ, fZ) {
        const QZ = this.presses.isNewPress(fZ);
        return QZ && (this.predicted = {
          station: ZZ,
          at: fZ
        }), QZ
      }
      consumeServerOpen(ZZ, fZ) {
        const QZ = this.predicted;
        return !(null === QZ || QZ.station !== ZZ || fZ - QZ.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Jz {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ZZ, fZ) {
        return ZZ && (this.thrustAt = fZ), fZ - this.thrustAt < 200
      }
    }
    const cz = [.1, .05, .1],
      bz = {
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
        blendMode: oy.d.OneOne
      };
    class Az {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Jz, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      HC(ZZ, fZ) {
        for (const [QZ, aZ] of fZ.baf2JetFlames) ZZ.isLocalPlayer(QZ) || (aZ ? this.lit.add(QZ) : this.lit.delete(QZ))
      }
      onAfterRender(ZZ, fZ) {
        const QZ = performance.now(),
          aZ = this.hold.lit(this.selfThrusting(ZZ, fZ), QZ);
        for (const [sZ, GZ] of this.flames)(sZ === fZ ? aZ : this.lit.has(sZ)) || this.setEmitting(GZ, !1), sZ === fZ || ZZ.getPositionView(sZ) ? !GZ.emitting && QZ - GZ.offAt >= 1300 && (GZ.particles.stop(), this.flames.delete(sZ)) : (GZ.particles.dispose(), this.flames.delete(sZ), this.lit.delete(sZ));
        aZ && this.draw(ZZ, fZ, fZ);
        for (const sZ of this.lit) this.draw(ZZ, fZ, sZ)
      }
      dispose() {
        for (const ZZ of this.flames.values()) ZZ.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ZZ, fZ) {
        var QZ;
        const aZ = ZZ.getLocalPlayerMovement();
        return !!aZ && (null !== (sZ = {
          option: null !== (QZ = ZZ.getClientOption(fZ, "jumpHoldThrust")) && void 0 !== QZ ? QZ : null,
          jumping: aZ.jumpHeld,
          onGround: aZ.onGround,
          alive: ZZ.isAlive(fZ)
        }).option && sZ.option.maxUpSpeed >= 0 && sZ.jumping && !sZ.onGround && sZ.alive);
        var sZ
      }
      draw(ZZ, fZ, QZ) {
        var aZ, sZ;
        const GZ = this.pos;
        if (!ZZ.readDrawnPosition(QZ, GZ)) return;
        const pZ = ZZ.readDrawnPosition(fZ, this.camera) ? this.camera : GZ;
        if (!((GZ[0] - pZ[0]) ** 2 + (GZ[1] - pZ[1]) ** 2 + (GZ[2] - pZ[2]) ** 2 < 1600) || !ZZ.particlesEnabled()) {
          const ZZ = this.flames.get(QZ);
          return void(ZZ && this.setEmitting(ZZ, !1))
        }
        const yZ = null !== (aZ = this.flames.get(QZ)) && void 0 !== aZ ? aZ : this.create(ZZ, QZ, GZ),
          rZ = null !== (sZ = ZZ.getDrawnHeading(QZ)) && void 0 !== sZ ? sZ : 0,
          NZ = this.at;
        NZ[0] = GZ[0] - .35 * Math.sin(rZ), NZ[1] = GZ[1] + 1.05, NZ[2] = GZ[2] - .35 * Math.cos(rZ), yZ.particles.moveTo(NZ), this.setEmitting(yZ, !0)
      }
      setEmitting(ZZ, fZ) {
        ZZ.emitting !== fZ && (ZZ.emitting = fZ, fZ || (ZZ.offAt = performance.now()), ZZ.particles.setEmitRate(fZ ? 60 : 0))
      }
      create(ZZ, fZ, QZ) {
        const aZ = {
          particles: ZZ.createParticles(bz, {
            pos: QZ,
            half: cz
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(fZ, aZ), aZ
      }
    }

    function Wz(ZZ) {
      return "Reactor Frame" === lQ("reactor", ZZ)
    }

    function Sz(ZZ) {
      return MQ("reactor", ZZ) && !Wz(ZZ) && (ZZ.startsWith("Reactor Glass") || ZZ.startsWith("Reactor Port"))
    }
    const Lz = "baf2Goal";
    class ez {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [cs.l.subscribe("setDirectionArrow", (ZZ => {
          let {
            id: fZ,
            position: QZ
          } = ZZ;
          fZ === Lz && (this.goal = QZ, this.checkedAt = -1 / 0)
        })), cs.l.subscribe("clearDirectionArrow", (ZZ => {
          let {
            id: fZ
          } = ZZ;
          null !== fZ && fZ !== Lz || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ZZ of this.subs) cs.l.unsubscribe(ZZ)
      }
      sideOf(ZZ, fZ, QZ, aZ) {
        const sZ = this.goal;
        if (!sZ) return 0;
        QZ - this.checkedAt > 1e3 && (this.checkedAt = QZ, this.open = function(ZZ, fZ) {
          const [QZ, aZ, sZ] = ZZ.map(Math.floor);
          if (!Sz(fZ(QZ, aZ, sZ))) return null;
          for (const [GZ, pZ] of [
              [1, 0],
              [0, 1]
            ]) {
            const ZZ = fZ(QZ + GZ, aZ, sZ + pZ),
              yZ = fZ(QZ - GZ, aZ, sZ - pZ);
            if (Wz(yZ) && Sz(ZZ)) return [GZ, 0, pZ];
            if (Wz(ZZ) && Sz(yZ)) return [0 - GZ, 0, 0 - pZ]
          }
          return null
        }(sZ, ((fZ, QZ, aZ) => ZZ.blockIdToBlockName(ZZ.getBlockId(fZ, QZ, aZ)))));
        const GZ = this.open;
        if (!GZ) return 0;
        const pZ = aZ(sZ);
        if (Math.abs(pZ.x - fZ.x) > .05 || Math.abs(pZ.y - fZ.y) > .05) return 0;
        const yZ = aZ([sZ[0] + GZ[0], sZ[1], sZ[2] + GZ[2]]).x - pZ.x;
        return Math.abs(yZ) < .3 ? 0 : yZ > 0 ? 1 : -1
      }
    }
    class Mz {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new ez, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Jv = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.RJ = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ZZ => {
          for (const fZ of ZZ) fZ.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(fZ.target, fZ.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Jv || this.clear()
        }, window.addEventListener("resize", this.RJ)
      }
      onAfterRender(ZZ, fZ) {
        var QZ;
        this.api = ZZ, this.project = null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.projectWorldPosToScreenPos) && void 0 !== QZ ? QZ : null, this.queued || this.Jv || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Jv = !0;
        for (const ZZ of this.moved.keys()) ZZ.style.transform = "";
        this.moved.clear();
        for (const ZZ of this.sideLabels.keys()) ZZ.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.RJ)
      }
      clear() {
        for (const GZ of this.moved.keys()) GZ.isConnected || this.moved.delete(GZ);
        for (const GZ of this.sideLabels.keys()) GZ.isConnected || this.sideLabels.delete(GZ);
        if (0 === this.arrows.length) return;
        const ZZ = performance.now(),
          fZ = ZZ - this.refreshedAt > 1e3;
        fZ && (this.refreshedAt = ZZ, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const QZ = this.trackerBox(),
          aZ = this.barsBox(),
          sZ = this.toastBox(fZ);
        (QZ || aZ || sZ) && fZ && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let GZ = 0; GZ < this.arrows.length; GZ++) {
          const fZ = this.arrows[GZ];
          this.labelOffsets.set(fZ, this.runLabelAside(fZ, ZZ));
          const pZ = (QZ ? this.shiftLeftOf(fZ, QZ) : 0) || this.shiftOnScreen(fZ),
            yZ = Math.min(aZ ? this.liftAbove(fZ, aZ, pZ) : 0, sZ ? this.liftAbove(fZ, sZ, pZ) : 0),
            rZ = this.moved.get(fZ);
          if (0 !== pZ || 0 !== yZ) {
            const ZZ = 0 === yZ ? `translateX(${pZ}px)` : `translate(${pZ}px, ${yZ}px)`;
            rZ !== ZZ && (fZ.style.transform = ZZ, this.moved.set(fZ, ZZ))
          } else void 0 !== rZ && (fZ.style.transform = "", this.moved.delete(fZ))
        }
      }
      trackerBox() {
        var ZZ, fZ;
        const QZ = null !== (ZZ = this.tracker) && void 0 !== ZZ && ZZ.isConnected ? this.tracker : null !== (fZ = this.trackers[0]) && void 0 !== fZ ? fZ : null;
        if (QZ !== this.tracker && this.watch(QZ), this.boxStale && QZ) {
          var aZ, sZ, GZ;
          this.boxStale = !1;
          const ZZ = QZ.closest(".NoRoom") ? null : QZ.getBoundingClientRect(),
            fZ = ZZ && ZZ.width > 0 ? null === (aZ = this.hud) || void 0 === aZ ? void 0 : aZ.getBoundingClientRect() : void 0,
            pZ = ZZ && fZ ? Math.max(ZZ.top, fZ.top) : null !== (sZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.top) && void 0 !== sZ ? sZ : 0,
            yZ = ZZ && fZ ? Math.min(ZZ.bottom, fZ.bottom) : null !== (GZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.bottom) && void 0 !== GZ ? GZ : 0;
          this.box = ZZ && ZZ.width > 0 && yZ > pZ ? {
            left: ZZ.left,
            top: pZ,
            right: ZZ.right,
            bottom: yZ
          } : null
        }
        return QZ ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ZZ;
          this.barsStale = !1;
          const fZ = null === (ZZ = this.statBars[0]) || void 0 === ZZ ? void 0 : ZZ.getBoundingClientRect();
          this.bars = fZ && fZ.width > 0 && fZ.height > 0 ? {
            left: fZ.left,
            top: fZ.top,
            right: fZ.right,
            bottom: fZ.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ZZ) {
        var fZ;
        const QZ = null !== (fZ = this.toasts[0]) && void 0 !== fZ ? fZ : null;
        if (QZ !== this.toastEl || ZZ && QZ) {
          this.toastEl = QZ;
          const ZZ = null === QZ || void 0 === QZ ? void 0 : QZ.getBoundingClientRect();
          this.toast = ZZ && ZZ.width > 0 && ZZ.height > 0 ? {
            left: ZZ.left,
            top: ZZ.top,
            right: ZZ.right,
            bottom: ZZ.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ZZ, fZ, QZ) {
        var aZ;
        const sZ = this.anchorOf(ZZ);
        if (!sZ) return 0;
        const GZ = sZ.x + QZ + (null !== (aZ = this.labelOffsets.get(ZZ)) && void 0 !== aZ ? aZ : 0),
          {
            halfWidth: pZ,
            labelled: yZ
          } = this.extentOf(ZZ),
          rZ = sZ.y + this.em * (yZ ? 6.2 : 3);
        return rZ < fZ.top - 6 || GZ + pZ < fZ.left - 6 || GZ - pZ > fZ.right + 6 ? 0 : fZ.top - 6 - rZ
      }
      watch(ZZ) {
        var fZ, QZ;
        this.tracker && this.sizes.unobserve(this.tracker), null === (fZ = this.hud) || void 0 === fZ || fZ.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ZZ, this.hud = null !== (QZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.closest(".Baf2QuestHud")) && void 0 !== QZ ? QZ : null, this.box = null, this.boxStale = !0, ZZ && this.sizes.observe(ZZ), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ZZ, fZ) {
        var QZ;
        const aZ = this.anchorOf(ZZ);
        if (!aZ) return 0;
        const {
          y: sZ
        } = aZ, GZ = aZ.x + (null !== (QZ = this.labelOffsets.get(ZZ)) && void 0 !== QZ ? QZ : 0), pZ = this.em, {
          halfWidth: yZ,
          labelled: rZ
        } = this.extentOf(ZZ), NZ = sZ - pZ, gZ = GZ + yZ;
        return sZ + pZ * (rZ ? 6.2 : 3) < fZ.top || NZ > fZ.bottom || gZ < fZ.left - 6 || GZ - yZ > fZ.right ? 0 : Math.max(fZ.left - 6 - gZ, 6 - (GZ - yZ))
      }
      shiftOnScreen(ZZ) {
        var fZ;
        const QZ = this.anchorOf(ZZ);
        if (!QZ) return 0;
        const {
          halfWidth: aZ
        } = this.extentOf(ZZ), sZ = QZ.x + (null !== (fZ = this.labelOffsets.get(ZZ)) && void 0 !== fZ ? fZ : 0), GZ = sZ + aZ - (this.innerWidth - 6);
        return GZ > 0 ? -GZ : Math.max(0, 6 - (sZ - aZ))
      }
      runLabelAside(ZZ, fZ) {
        var QZ;
        let aZ = null;
        for (let pZ = 0; pZ < ZZ.children.length; pZ++) ZZ.children[pZ].classList.contains("DirectionArrowLabel") && (aZ = ZZ.children[pZ]);
        if (!aZ) return 0;
        const sZ = ZZ.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ZZ) : null,
          GZ = (sZ && this.api ? this.side.sideOf(this.api, {
            x: sZ.x / this.innerWidth * 100,
            y: sZ.y / this.innerHeight * 100
          }, fZ, this.project) : 0) * this.halfWidthOf(aZ);
        return GZ !== (null !== (QZ = this.sideLabels.get(aZ)) && void 0 !== QZ ? QZ : 0) && (aZ.style.transform = 0 === GZ ? "" : `translateX(-50%) translateX(${GZ}px)`, 0 === GZ ? this.sideLabels.delete(aZ) : this.sideLabels.set(aZ, GZ)), GZ
      }
      extentOf(ZZ) {
        let fZ = this.em,
          QZ = !1;
        for (let aZ = 0; aZ < ZZ.children.length; aZ++) {
          const sZ = ZZ.children[aZ],
            GZ = sZ.classList.contains("DirectionArrowLabel");
          QZ ||= GZ, (GZ || sZ.classList.contains("DirectionArrowDistance")) && (fZ = Math.max(fZ, this.halfWidthOf(sZ)))
        }
        return {
          halfWidth: fZ,
          labelled: QZ
        }
      }
      halfWidthOf(ZZ) {
        let fZ = this.halfWidths.get(ZZ);
        return void 0 === fZ && (fZ = ZZ.offsetWidth / 2, this.halfWidths.set(ZZ, fZ), this.sizes.observe(ZZ), this.labels.add(ZZ)), fZ
      }
      forgetGoneLabels() {
        for (const ZZ of this.labels) ZZ.isConnected || (this.sizes.unobserve(ZZ), this.halfWidths.delete(ZZ), this.labels.delete(ZZ))
      }
      anchorOf(ZZ) {
        const fZ = ZZ.style.translate,
          QZ = this.anchors.get(ZZ);
        if (QZ && QZ.translate === fZ && QZ.innerWidth === this.innerWidth && QZ.innerHeight === this.innerHeight) return QZ;
        const aZ = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(fZ);
        if (!aZ) return null;
        const sZ = {
          translate: fZ,
          x: parseFloat(aZ[1]) / 100 * this.innerWidth,
          y: parseFloat(aZ[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ZZ, sZ), sZ
      }
    }
    const Xz = "Baf2ArrowText";

    function dz(ZZ, fZ) {
      const QZ = ZZ.rows.find((ZZ => ZZ.current));
      return MZ(ZZ.tutorial) && null !== QZ && void 0 !== QZ && QZ.item && ts(QZ) && WZ(QZ.item).includes(fZ) ? QZ.item : null
    }
    const Ez = new class {
      constructor(ZZ) {
        this.select = ZZ, this.picks = new Map
      }
      open(ZZ, fZ, QZ) {
        const aZ = dz(fZ, ZZ);
        null !== aZ && this.cv(ZZ, aZ, QZ)
      }
      follow(ZZ, fZ) {
        if (yZ())
          for (const [QZ, {
              item: aZ,
              had: sZ
            }] of this.picks) {
            const GZ = dz(ZZ, QZ);
            GZ !== aZ && (null !== GZ && fZ(aZ) > sZ ? this.cv(QZ, GZ, fZ) : this.picks.delete(QZ))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      cv(ZZ, fZ, QZ) {
        this.picks.set(ZZ, {
          item: fZ,
          had: QZ(fZ)
        }), this.select(ZZ, fZ)
      }
    }(bs.s);

    function tz(ZZ) {
      return fZ => {
        let QZ = 0;
        for (const aZ of ZZ.getInventoryItems())(null === aZ || void 0 === aZ ? void 0 : aZ.name) === fZ && (QZ += null === aZ.amount ? 1 : Math.max(aZ.amount, 0));
        return QZ
      }
    }

    function iz(ZZ, fZ, QZ, aZ) {
      var sZ;
      ZZ.getClientOption(fZ, "canCraft") && "inventory" !== (null === (sZ = rs.f.topDialog()) || void 0 === sZ ? void 0 : sZ.menu) && (Ez.open(QZ, aZ.get(), tz(ZZ)), rs.f.toggleDialog("inventory", QZ))
    }
    let Hz = null,
      Pz = !1;

    function Uz(ZZ) {
      const fZ = (0, KG.c)();
      ZZ === Hz && fZ === Pz || (Hz = ZZ, Pz = fZ, (0, bs.v)(function(ZZ, fZ) {
        const QZ = new Map;
        for (let aZ = ZZ + 1; aZ <= sZ.length; aZ++) {
          const sZ = tG(aZ, ZZ, fZ);
          if (sZ)
            for (const fZ of zZ(aZ).unlocks) QZ.set(fZ, {
              ...sZ,
              stepsAway: aZ - ZZ
            })
        }
        return QZ
      }(ZZ, fZ)))
    }

    function kz() {
      return (0, bs.B)(EG(Object.keys(AZ), LG)), () => {
        (0, bs.B)([])
      }
    }

    function Vz(ZZ, fZ, QZ) {
      var aZ, sZ;
      const GZ = ZZ.getTargetedBlock();
      if (!GZ || ! function(ZZ, fZ, QZ) {
          if ("Chest" !== fZ) return !1;
          const aZ = ZZ.split("|")[0];
          if (!fQ(aZ) || 0 === Af[aZ].outputSlots.length) return !1;
          const sZ = sq(ZZ);
          return QZ[0] === sZ[0] && QZ[1] === sZ[1] && QZ[2] === sZ[2]
        }(QZ, null === (aZ = ZZ.dD(fZ)) || void 0 === aZ ? void 0 : aZ.name, GZ.normal)) return !1;
      const [pZ, yZ, rZ] = GZ.jH, NZ = ZZ.getBlockId(pZ, yZ, rZ);
      return 0 === NZ || !0 === (null === (sZ = LZ.j[NZ]) || void 0 === sZ ? void 0 : sZ.canBePlacedOver)
    }
    var Dz = QZ(13968);
    const Yz = new Set(yQ.b);
    class Oz {
      constructor(ZZ) {
        this.toasts = ZZ, this.lastAt = -1 / 0
      }
      onAltAction(ZZ, fZ, QZ) {
        const aZ = ZZ.getTargetedBlock();
        if (!aZ || function(ZZ) {
            const fZ = ZZ.split("|")[0];
            return fQ(fZ) || null !== ua(fZ) || cZ(fZ) || yQ.b.includes(fZ)
          }(QZ) && !Yz.has(QZ.split("|")[0])) return;
        const sZ = ZZ.dD(fZ);
        if (!sZ || !Yz.has(sZ.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const GZ = sZ.typeObj.id,
          [pZ, yZ, rZ] = aZ.jH,
          NZ = ZZ.getBlockId(pZ, yZ, rZ),
          gZ = LZ.j[NZ];
        (0 === NZ || null !== gZ && void 0 !== gZ && gZ.iC || null !== gZ && void 0 !== gZ && gZ.canBePlacedOver) && ZZ.isSolidToPlayerBlockId(GZ) && ZZ.canModifyBlockAt(pZ, yZ, rZ) && ZZ.iZZ(pZ, yZ, rZ, GZ) && !ZZ.iZZ(pZ, yZ, rZ, GZ, fZ) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, YZ.ed)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, YZ.t.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Fz {
      constructor(ZZ) {
        this.show = ZZ, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ZZ, fZ, QZ) {
        var aZ;
        if (!fZ) return this.started = null, void this.gatedThisHold.clear();
        if (!ZZ) return void(this.started = null);
        const sZ = `${ZZ.x},${ZZ.y},${ZZ.z},${ZZ.held}`;
        if (sZ === this.started) return;
        this.started = sZ;
        const GZ = Sa(ZZ.y) ? kq(ZZ.block, ZZ.held, ZZ.level) : null;
        if (null === GZ || this.gatedThisHold.has(sZ)) return;
        this.gatedThisHold.add(sZ);
        const pZ = ZZ.block.split("|")[0];
        QZ - (null !== (aZ = this.hintedAt.get(pZ)) && void 0 !== aZ ? aZ : -1 / 0) < 5e3 || (this.hintedAt.set(pZ, QZ), this.show({
          baf2ToastText: Vq(GZ, ZZ.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Tz = QZ(34);

    function Rz(ZZ, fZ) {
      const QZ = [...ZZ.baf2CoreBankPaused];
      for (const [sZ] of ZZ.baf2CoreBanked) QZ.push(sZ);
      for (const pZ of sZ) {
        for (const {
            item: ZZ
          }
          of pZ.cost) QZ.push(ZZ);
        for (const ZZ of pZ.newDeposits) QZ.push(ZZ.block);
        for (const ZZ of pZ.unlocks) QZ.push(ZZ, SZ(ZZ));
        pZ.reward && QZ.push(pZ.reward);
        for (const {
            item: ZZ
          }
          of null !== (aZ = null === (GZ = pZ.charge) || void 0 === GZ ? void 0 : GZ.items) && void 0 !== aZ ? aZ : []) {
          var aZ, GZ;
          QZ.push(ZZ)
        }
      }
      return {
        message: ZZ,
        itemNames: fZ([...new Set(QZ)])
      }
    }
    const mz = "baf2MultiblockGuide";
    const lz = new Map;
    const xz = function(ZZ, fZ, QZ, sZ) {
      let {
        localPlayerId: GZ
      } = sZ;
      const pZ = new fy,
        yZ = new UC,
        NZ = new TC,
        gZ = new OC(NZ),
        IZ = (ZZ, fZ) => {
          fZ ? gZ.observe(ZZ) : gZ.unobserve(ZZ)
        },
        CZ = new YC,
        KZ = new mC(IZ),
        vZ = ZZ => KZ.covers(ZZ),
        uZ = new KK;
      let qZ;
      const zZ = new cp(((ZZ, fZ) => {
          qZ.sendMessageToServer(ZZ, fZ)
        })),
        hZ = () => {
          zZ.send("baf2QuestBookRequest", null)
        },
        nZ = ZZ => {
          zZ.send(XZ, ZZ)
        },
        JZ = ZZ => function(ZZ, fZ, QZ) {
          const aZ = {};
          for (const sZ of QZ) {
            let QZ = lz.get(sZ);
            void 0 === QZ && (QZ = ZZ.getItemStat(fZ, sZ, "displayName"), lz.set(sZ, QZ)), aZ[sZ] = QZ
          }
          return aZ
        }(qZ, GZ, ZZ),
        bZ = new es(hZ),
        AZ = new eK((() => ps.e.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        WZ = new yg(zZ, bZ, AZ),
        SZ = new iK,
        eZ = new Oz(AZ),
        MZ = new Fz((ZZ => {
          AZ.show(ZZ, ZZ.baf2ToastMs)
        })),
        EZ = new FK(IZ),
        tZ = new Kq(EZ),
        iZ = new Kp,
        HZ = new Hq,
        PZ = new kp,
        UZ = new jK({
          read: () => !1 !== Tz.j.getItem(mz),
          write: ZZ => {
            Tz.j.setItem(mz, ZZ)
          }
        }),
        kZ = new cv(UZ),
        VZ = new Wv(UZ),
        DZ = new Rv(UZ, (ZZ => function(ZZ, fZ) {
          const QZ = Py(fZ.w, fZ.h, fZ.d),
            aZ = new Uint8Array(QZ);
          for (let sZ = 0; sZ < QZ; sZ++) {
            const QZ = zv(ZZ, OQ(fZ, mQ(fZ, sZ)));
            aZ[sZ] = null === QZ ? 0 : Ey(QZ)
          }
          return aZ
        }(qZ, ZZ)), nZ),
        FZ = new mv(UZ, nZ),
        TZ = new Fv,
        RZ = (ZZ, fZ) => {
          let [QZ, aZ, sZ] = ZZ;
          TZ.answered(fZ) || AZ.show({
            baf2ToastText: [(0, YZ.ed)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: QZ,
                h: aZ,
                d: sZ
              }
            }, YZ.t.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      DZ.onSizeNotTaken(RZ), FZ.onSizeNotTaken(RZ);
      const mZ = new jv,
        lZ = new Xu(UZ),
        jZ = new Eu,
        BZ = new Fu(jZ),
        Zf = new Qq,
        Qf = new vq,
        af = new Aq(Qf),
        sf = new iq(Qf),
        yf = Qf.lookSource(),
        rf = new wq({
          handles: ZZ => yf.handles(ZZ) || ZZ === OZ,
          line: (ZZ, fZ) => ZZ === OZ ? function(ZZ, fZ, QZ) {
            var aZ;
            const sZ = wZ(null === (aZ = fZ.at(QZ)) || void 0 === aZ ? void 0 : aZ.item);
            return null === sZ ? {
              key: `${mq}lookFarmEmpty`
            } : {
              key: ZZ.blockIdToBlockName(ZZ.getBlockId(QZ[0], QZ[1], QZ[2])).endsWith("|Running") ? `${mq}lookFarmRunning` : `${mq}lookFarmWaiting`,
              keys: {
                mob: xZ(sZ)
              }
            }
          }(qZ, EZ, fZ) : yf.line(ZZ, fZ),
          version: () => yf.version() + EZ.version()
        }, (ZZ => Lv(UZ.all(), ZZ, (ZZ => zv(qZ, ZZ)))), (() => bZ.get().tier)),
        Nf = new uu,
        gf = new gz,
        Cf = new qz,
        Kf = qz.blade(),
        vf = new Az,
        uf = new UK,
        qf = new Mz,
        hf = new nz,
        of = new oz;
      let nf = -1 / 0,
        Jf = -1 / 0,
        bf = -1 / 0;
      const Wf = () => {
          zZ.send(ff, {
            baf2IslandsAction: "close"
          }), bf = Date.now()
        },
        Sf = [];

      function Lf(ZZ) {
        var fZ, QZ, aZ, sZ, GZ, pZ, rZ;
        "core" === (null === (fZ = yZ.get()) || void 0 === fZ ? void 0 : fZ.kind) && "core" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && zZ.send(oZ, {
          baf2CoreAction: "close"
        }), "power" === (null === (QZ = yZ.get()) || void 0 === QZ ? void 0 : QZ.kind) && "power" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && zZ.send("baf2PowerClose", null), "water" === (null === (aZ = yZ.get()) || void 0 === aZ ? void 0 : aZ.kind) && "water" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && zZ.send(Gf.C, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (sZ = yZ.get()) || void 0 === sZ ? void 0 : sZ.kind) && "terminal" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && zZ.send(pf, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (GZ = yZ.get()) || void 0 === GZ ? void 0 : GZ.kind) && "islands" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && Wf();
        const NZ = Qf.getStatus();
        "collider" === (null === (pZ = yZ.get()) || void 0 === pZ ? void 0 : pZ.kind) && "collider" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && NZ && zZ.send(If, {
          baf2ColAt: NZ.baf2ColAt,
          baf2ColAction: "close"
        });
        const gZ = ZZ => "reactor" === ZZ || "battery" === ZZ;
        if (gZ(null === (rZ = yZ.get()) || void 0 === rZ ? void 0 : rZ.kind) && !gZ(null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind)) {
          var IZ, CZ, KZ;
          const ZZ = "reactor" === (null === (IZ = yZ.get()) || void 0 === IZ ? void 0 : IZ.kind) ? null === (CZ = DZ.get()) || void 0 === CZ ? void 0 : CZ.status.baf2RxAt : null === (KZ = FZ.get()) || void 0 === KZ ? void 0 : KZ.status.baf2BatAt;
          ZZ && nZ(dZ(ZZ, "close"))
        }
        "quests" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && hZ(), yZ.set(ZZ), null === ZZ && SZ.release()
      }

      function ef() {
        (0, Gs.i)(), Lf(null)
      }
      let Mf = new Set,
        Xf = !1;
      const df = {
        onCreate: ZZ => {
          qZ = ZZ, qZ.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const fZ of zf) {
            const ZZ = Af[fZ].inputSlots ? qy(pZ) : Ky(fZ, pZ, iZ, zZ);
            Sf.push((0, as.f)(fZ, ZZ))
          }
          Sf.push((0, Gs.J)((0, aZ.createElement)(aZ.Fragment, null, (0, aZ.createElement)(wC, {
            controller: KZ
          }), (0, aZ.createElement)(mK, {
            store: EZ
          }), (0, aZ.createElement)(Zz, {
            store: rf
          }), (0, aZ.createElement)(SK, {
            store: bZ
          }), (0, aZ.createElement)(EK, {
            store: AZ
          }), (0, aZ.createElement)(HK, {
            store: SZ
          }), (0, aZ.createElement)(VK, {
            store: uf
          }), (0, aZ.createElement)(wv, {
            store: mZ
          }), (0, aZ.createElement)(tu, {
            store: jZ
          })), {
            content: (0, aZ.createElement)(kC, {
              requests: zZ,
              store: yZ,
              power: iZ,
              water: PZ,
              reactor: DZ,
              battery: FZ,
              collider: Qf,
              terminal: HZ,
              quests: bZ,
              tutorial: WZ,
              close: Gs.k,
              leave: () => {
                SZ.dropHeld(), (0, Gs.i)()
              },
              askIslands: () => {
                bf = -1 / 0, nf = Date.now(), zZ.send(ff, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, Gs.i)(), rs.f.openPage(aQ.s.SOCIAL)
              },
              showCore: ZZ => {
                Lf({
                  kind: "core",
                  core: ZZ
                }), zZ.send(oZ, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Lf(null)
            }
          })), Sf.push((0, ss.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Lf({
                kind: "quests"
              }), (0, Gs.v)()
            }
          })), Sf.push(function(ZZ, fZ) {
            let QZ = null,
              aZ = () => {};
            const sZ = fZ => {
              var sZ;
              let {
                tutorial: GZ,
                tutorialKnown: pZ
              } = fZ;
              (null === (sZ = QZ) || void 0 === sZ ? void 0 : sZ.tutorial) === GZ && QZ.tutorialKnown === pZ || (QZ = {
                tutorial: GZ,
                tutorialKnown: pZ
              }, aZ = (0, ss.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Gg[GZ],
                icon: {
                  kind: "icon",
                  name: sg[GZ]
                },
                iconOnly: !0,
                disabled: !pZ,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ZZ.next()
                }
              }))
            };
            sZ(fZ.get());
            const GZ = cs.l.subscribe(Ws, sZ);
            return () => {
              cs.l.unsubscribe(GZ), aZ()
            }
          }(WZ, bZ)), Xf = !1, Sf.push((0, KG.j)((() => {
            null !== Hz && Uz(Hz)
          }))), Sf.push(kz()), Sf.push(Fs()), Sf.push(function(ZZ) {
            const fZ = tz(ZZ),
              QZ = cs.l.subscribe(Ws, (ZZ => {
                Ez.follow(ZZ, fZ)
              }));
            return () => {
              cs.l.unsubscribe(QZ), Ez.clear()
            }
          }(qZ)), Sf.push(function() {
            const ZZ = document.documentElement,
              fZ = (0, uK.c)(".InvenBodyRight", [], (() => {
                const fZ = document.querySelector(".InvenBodyRight");
                fZ && ZZ.style.setProperty("--baf2-backpack-width", `${fZ.offsetWidth}px`)
              }));
            return () => {
              fZ(), ZZ.style.removeProperty("--baf2-backpack-width")
            }
          }()), Sf.push(function() {
            const ZZ = document.documentElement;
            return ZZ.classList.add(Xz), () => {
              ZZ.classList.remove(Xz)
            }
          }()), Sf.push((() => {
            gZ.dispose(), NZ.dispose()
          })), uZ.start(qZ), Sf.push((() => {
            uZ.dispose(), vf.dispose(), tZ.dispose()
          }))
        },
        onClose: () => {
          (0, bs.x)([]), Ys = null, Ds = new Set, Hz = null, (0, bs.v)(new Map), lz.clear();
          for (const ZZ of Sf) ZZ();
          bZ.dispose(), rf.dispose(), AZ.dispose(), SZ.dispose(), Nf.dispose(), gf.dispose(qZ), kZ.dispose(qZ), VZ.dispose(qZ), lZ.dispose(qZ), BZ.dispose(qZ), jZ.dispose(), Zf.dispose(), UZ.dispose(), DZ.dispose(), FZ.dispose(), mZ.dispose(), Cf.dispose(), Kf.dispose(), uf.dispose(), af.dispose(qZ), sf.dispose(qZ), Qf.dispose(), qf.dispose()
        },
        onAfterRender: (ZZ, fZ) => {
          var QZ, aZ, sZ;
          try {
            uZ.onAfterRender(fZ)
          } catch (NZ) {
            console.error("Error drawing BAF2 belt items", NZ)
          }
          try {
            vf.onAfterRender(qZ, GZ)
          } catch (NZ) {
            console.error("Error drawing BAF2 jet flames", NZ)
          }
          Xf || (Xf = !0, zZ.send("baf2ClientReady", null));
          const pZ = qZ.getPositionView(GZ);
          KZ.onAfterRender(fZ, pZ, CZ), EZ.onAfterRender(fZ, pZ, CZ, vZ), gZ.run(CZ), Nf.onAfterRender(qZ, pZ), gf.onAfterRender(qZ, pZ), tZ.onAfterRender(qZ, pZ), kZ.onAfterRender(qZ, pZ), VZ.onAfterRender(qZ, GZ, pZ), lZ.onAfterRender(qZ, GZ, pZ), BZ.onAfterRender(qZ, GZ), Zf.onAfterRender(qZ, pZ), bZ.onPlayerY(pZ[1]), af.onAfterRender(qZ), sf.onAfterRender(qZ, GZ, pZ);
          const rZ = qZ.getTargetedBlock();
          rf.onAfterRender(qZ, GZ, null !== (QZ = null === rZ || void 0 === rZ ? void 0 : rZ.fY) && void 0 !== QZ ? QZ : 0, null !== (aZ = null === rZ || void 0 === rZ ? void 0 : rZ.position) && void 0 !== aZ ? aZ : null), qf.onAfterRender(qZ, fZ), MZ.onMining(function(ZZ, fZ) {
            var QZ, aZ;
            const sZ = ZZ.getMiningBlock();
            if (!sZ) return null;
            const GZ = (0, LZ.g)(ZZ.getBlockId(sZ[0], sZ[1], sZ[2])),
              pZ = null !== (QZ = null === (aZ = ZZ.dD(fZ)) || void 0 === aZ ? void 0 : aZ.name) && void 0 !== QZ ? QZ : null,
              yZ = ZZ.getItemStat(fZ, GZ.split("|")[0], "harvestLevel");
            return {
              block: GZ,
              x: sZ[0],
              y: sZ[1],
              z: sZ[2],
              held: pZ,
              level: yZ
            }
          }(qZ, GZ), qZ.isMining(), performance.now()), "dropMap" === (null === (sZ = yZ.get()) || void 0 === sZ ? void 0 : sZ.kind) && Sa(pZ[1]) && ef()
        },
        onPlayerChangeBlock: (ZZ, fZ, QZ, aZ, sZ, pZ) => {
          ZZ === GZ && function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
            const yZ = hz(GZ, pZ, ZZ.isPlayerCrouching(fZ));
            if (null === yZ) return;
            if (ZZ.DC(QZ, aZ, sZ, yZ), !ZZ.getClientOption(fZ, "canPickUpItems")) return;
            const rZ = jf[yZ.split("|")[0]];
            var NZ, gZ, IZ;
            void 0 !== rZ && (NZ = ZZ.getInventoryItems(), gZ = rZ, IZ = BK.h.maxItemStackSize, ZZ.getInventoryFreeSlotCount(fZ) > 0 || NZ.some((ZZ => null !== ZZ && ZZ.name === gZ && null !== ZZ.amount && ZZ.amount < IZ))) && ZZ.playSound(fZ, (0, Dz.g)("pickUp"), .5, 1)
          }(qZ, ZZ, fZ, QZ, aZ, sZ, pZ)
        },
        onPlayerAltAction: (ZZ, fZ, QZ, aZ, sZ) => {
          var pZ, yZ;
          if (!qZ.getClientOption(GZ, "canPickUpItems")) return;
          const rZ = null !== (pZ = null === (yZ = qZ.dD(GZ)) || void 0 === yZ ? void 0 : yZ.name) && void 0 !== pZ ? pZ : null,
            NZ = function(ZZ, fZ) {
              const QZ = ZZ.split("|")[0];
              return cZ(QZ) && fZ !== ma && "Sky Pack" !== fZ ? QZ : null
            }(sZ, rZ);
          if (null !== NZ) return void(hf.tap(NZ, performance.now()) && iz(qZ, GZ, NZ, bZ));
          if (!Xa(rZ)) return;
          const gZ = of.isNewPress(performance.now()),
            IZ = function(ZZ, fZ, QZ) {
              return !Xa(fZ) || QZ ? null : Va(ZZ)
            }(sZ, rZ, qZ.isPlayerCrouching(GZ));
          null !== IZ && gZ && qZ.DC(fZ, QZ, aZ, IZ)
        },
        onPlayerAttemptAltAction: (ZZ, fZ, QZ, aZ, sZ) => {
          if (function(ZZ, fZ, QZ, aZ, sZ) {
              "Workbench" === aZ.split("|")[0] && ZZ.getClientOption(QZ, "canCraft") && (Ez.open("Workbench", sZ.get(), tz(ZZ)), fZ.send("baf2WorkbenchOpened", null))
            }(qZ, zZ, GZ, sZ, bZ), Vz(qZ, GZ, sZ)) return "preventAction";
          eZ.onAltAction(qZ, GZ, sZ)
        },
        onReceivedMessageFromServer: (ZZ, fZ) => {
          if ("baf2MachineStatus" === ZZ) {
            var QZ, aZ, sZ, NZ, gZ, IZ, CZ, vZ, hZ, oZ, nZ, cZ, WZ, LZ, eZ, MZ;
            const ZZ = fZ,
              GZ = ZZ.baf2MachineTaught;
            pZ.set(ZZ.baf2MachinePos, {
              status: ZZ.baf2MachineStatus,
              power: null !== (QZ = ZZ.baf2MachinePower) && void 0 !== QZ ? QZ : null,
              opLeftMs: null !== (aZ = ZZ.baf2MachineOpLeftMs) && void 0 !== aZ ? aZ : null,
              dug: ZZ.baf2MachineYield ? {
                item: ZZ.baf2MachineYield,
                name: JZ([ZZ.baf2MachineYield])[ZZ.baf2MachineYield]
              } : null,
              powerCap: null !== (sZ = ZZ.baf2MachinePowerCap) && void 0 !== sZ ? sZ : null,
              powerRates: null !== (NZ = ZZ.baf2MachinePowerRates) && void 0 !== NZ ? NZ : null,
              coupled: !0 === ZZ.baf2MachineCoupled,
              couplerLevel: null !== (gZ = ZZ.baf2MachineCoupler) && void 0 !== gZ ? gZ : 1,
              taught: GZ,
              taughtName: GZ ? JZ([GZ])[GZ] : null,
              tier: null !== (IZ = ZZ.baf2MachineTier) && void 0 !== IZ ? IZ : null,
              input: null !== (CZ = ZZ.baf2MachineInput) && void 0 !== CZ ? CZ : null,
              inertCoupler: null !== (vZ = ZZ.baf2MachineInertCoupler) && void 0 !== vZ ? vZ : null,
              inputShort: null !== (hZ = ZZ.baf2MachineInputShort) && void 0 !== hZ ? hZ : null,
              field: null !== (oZ = ZZ.baf2MachineField) && void 0 !== oZ ? oZ : null,
              noSeeds: !0 === ZZ.baf2MachineNoSeeds,
              doubleRelay: !0 === ZZ.baf2MachineDoubleRelay,
              fuelFed: !0 === ZZ.baf2MachineFuelFed,
              fuelFeeds: !0 === ZZ.baf2MachineFuelFeeds,
              coreFull: !0 === ZZ.baf2MachineCoreFull,
              waterUnpowered: !0 === ZZ.baf2MachineWaterUnpowered,
              powerShort: !0 === ZZ.baf2MachinePowerShort,
              powerWait: !0 === ZZ.baf2MachinePowerWait,
              reactorPowered: !0 === ZZ.baf2MachineReactorPowered,
              fuelLeftMs: null !== (nZ = ZZ.baf2MachineFuelLeftMs) && void 0 !== nZ ? nZ : null,
              burning: null !== (cZ = ZZ.baf2MachineBurning) && void 0 !== cZ ? cZ : null,
              fuelKeep: null !== (WZ = ZZ.baf2MachineFuelKeep) && void 0 !== WZ ? WZ : null,
              water: null !== (LZ = ZZ.baf2MachineWater) && void 0 !== LZ ? LZ : null,
              farm: null !== (eZ = ZZ.baf2MachineFarm) && void 0 !== eZ ? eZ : null,
              cryo: null !== (MZ = ZZ.baf2MachineCryo) && void 0 !== MZ ? MZ : null
            })
          } else if ("baf2StationOpen" === ZZ) {
            const ZZ = fZ.baf2Station;
            hf.consumeServerOpen(ZZ, performance.now()) || iz(qZ, GZ, ZZ, bZ)
          } else if ("baf2Power" === ZZ) {
            const ZZ = fZ;
            iZ.set(ZZ), ZZ.baf2PowerOpen && (Lf({
              kind: "power"
            }), (0, Gs.v)())
          } else if (ZZ === Gf.z) {
            const ZZ = fZ;
            PZ.set(ZZ), ZZ.baf2WaterOpen && (Lf({
              kind: "water"
            }), (0, Gs.v)())
          } else if ("baf2RxPlans" === ZZ) {
            var XZ, dZ, tZ;
            const ZZ = fZ;
            UZ.HC(ZZ);
            const QZ = new Set(ZZ.baf2RxPlanList.map((ZZ => {
              let [fZ, QZ, aZ] = ZZ;
              return `${fZ},${QZ},${aZ}`
            })));
            mZ.retain(QZ);
            const aZ = null === (XZ = yZ.get()) || void 0 === XZ ? void 0 : XZ.kind,
              sZ = "reactor" === aZ ? null === (dZ = DZ.get()) || void 0 === dZ ? void 0 : dZ.status.baf2RxAt : "battery" === aZ ? null === (tZ = FZ.get()) || void 0 === tZ ? void 0 : tZ.status.baf2BatAt : void 0;
            sZ && Mf.has(sZ.join(",")) && !QZ.has(sZ.join(",")) && ef(), Mf = QZ
          } else if ("baf2RxStatus" === ZZ) {
            const ZZ = fZ;
            DZ.set(ZZ), ZZ.baf2RxOpen && (Lf({
              kind: "reactor"
            }), (0, Gs.v)())
          } else if ("baf2BatStatus" === ZZ) {
            const ZZ = fZ;
            FZ.set(ZZ), ZZ.baf2BatOpen && (Lf({
              kind: "battery"
            }), (0, Gs.v)())
          } else if ("baf2RxAlarm" === ZZ) mZ.HC(fZ);
          else if ("baf2Bomb" === ZZ) jZ.HC(fZ, qZ.getPositionView(GZ));
          else if ("baf2Fallout" === ZZ) Zf.HC(fZ);
          else if ("baf2ColBeams" === ZZ) Qf.onBeams(fZ);
          else if ("baf2ColStatus" === ZZ) {
            const ZZ = fZ;
            var kZ, VZ;
            if (Qf.onStatus(ZZ), ZZ.baf2ColOpen) Qf.onOpen(null !== (kZ = null === (VZ = qZ.dD(GZ)) || void 0 === VZ ? void 0 : VZ.name) && void 0 !== kZ ? kZ : null), Lf({
              kind: "collider"
            }), (0, Gs.v)()
          } else if ("baf2Terminal" === ZZ) {
            const ZZ = fZ;
            var YZ;
            if (HZ.apply(ZZ)) ZZ.baf2TermReset && (Lf({
              kind: "terminal"
            }), (0, Gs.v)());
            else "terminal" === (null === (YZ = yZ.get()) || void 0 === YZ ? void 0 : YZ.kind) && (yZ.set(null), (0, Gs.i)())
          } else if ("baf2Core" === ZZ) {
            var OZ;
            const ZZ = fZ;
            if (rZ(!0 === ZZ.baf2CoreNuclear), function(ZZ, fZ) {
                return "core" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) && fZ.baf2CoreTier > ZZ.core.message.baf2CoreTier
              }(yZ.get(), ZZ)) return void(0, Gs.i)();
            if (ZZ.baf2CoreRefresh && "core" !== (null === (OZ = yZ.get()) || void 0 === OZ ? void 0 : OZ.kind)) return;
            Lf({
              kind: "core",
              core: Rz(ZZ, JZ)
            }), ZZ.baf2CoreRefresh || (0, Gs.v)()
          } else if ("baf2WrenchUndo" === ZZ) {
            const {
              baf2WrenchPos: ZZ,
              baf2WrenchBlock: QZ
            } = fZ;
            qZ.DC(ZZ[0], ZZ[1], ZZ[2], QZ)
          } else if ("baf2Toast" === ZZ) {
            const ZZ = fZ;
            TZ.heard(performance.now(), ZZ.baf2ToastMs), AZ.show(ZZ)
          } else if ("baf2Area" === ZZ) SZ.arrive(fZ, null !== yZ.get());
          else if ("baf2Quest" === ZZ) {
            const ZZ = fZ;
            rZ(!0 === ZZ.baf2QuestNuclear), bZ.set(ZZ, function(ZZ, fZ) {
              var QZ, aZ, sZ, GZ, pZ;
              const yZ = [];
              for (const [, , gZ, , , , , , IZ, CZ] of ZZ.baf2QuestSteps) null !== gZ && yZ.push(gZ), yZ.push(...null !== IZ && void 0 !== IZ ? IZ : [], ...null !== CZ && void 0 !== CZ ? CZ : []);
              ZZ.baf2QuestReward && yZ.push(ZZ.baf2QuestReward);
              const rZ = null === (QZ = ZZ.baf2QuestSide) || void 0 === QZ ? void 0 : QZ[2][2];
              rZ && yZ.push(rZ), yZ.push(...null !== (aZ = null === (sZ = ZZ.baf2QuestSide) || void 0 === sZ ? void 0 : sZ[2][8]) && void 0 !== aZ ? aZ : [], ...null !== (GZ = null === (pZ = ZZ.baf2QuestSide) || void 0 === pZ ? void 0 : pZ[2][9]) && void 0 !== GZ ? GZ : []);
              for (const [gZ] of null !== (NZ = ZZ.baf2QuestAlso) && void 0 !== NZ ? NZ : []) {
                var NZ;
                yZ.push(gZ)
              }
              return fZ(yZ)
            }(ZZ, JZ)), Uz(ZZ.baf2QuestTier)
          } else if ("baf2Route" === ZZ) ! function(ZZ, fZ) {
            let {
              baf2RouteCells: QZ,
              baf2RouteInto: aZ
            } = fZ;
            0 !== QZ.length && aZ ? ZZ.setRouteChevrons({
              cells: QZ.map(((ZZ, fZ) => {
                const [sZ, , GZ] = function(ZZ, fZ, QZ) {
                  const aZ = QZ + 1 < ZZ.length ? ZZ[QZ + 1] : fZ;
                  return [aZ[0] - ZZ[QZ][0], 0, aZ[2] - ZZ[QZ][2]]
                }(QZ, aZ, fZ);
                return {
                  pos: ZZ,
                  way: [sZ, GZ]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ZZ.setRouteChevrons(null)
          }(qZ, fZ);
          else if ("baf2QuestBook" === ZZ) bZ.setBook(fZ);
          else if ("baf2Stalls" === ZZ) KZ.set(fZ.baf2StallCells);
          else if (ZZ === yQ.l) uZ.onMoves(fZ);
          else if (ZZ === yQ.h) uZ.onLines(fZ);
          else if ("baf2Labels" === ZZ) EZ.HC(fZ);
          else if ("baf2DropMap" === ZZ) Lf({
            kind: "dropMap",
            dropMap: fZ
          }), (0, Gs.v)();
          else if ("baf2Islands" === ZZ) {
            var RZ, lZ;
            const ZZ = fZ;
            if (zZ.syncIslandEdits(ZZ.baf2IslandsAnswered), !ZZ.baf2IslandsOpen && "islands" !== (null === (RZ = yZ.get()) || void 0 === RZ ? void 0 : RZ.kind)) return;
            if (ZZ.baf2IslandsOpen) {
              var xZ, wZ;
              const fZ = rs.f.stack(),
                QZ = "other" !== (gf = {
                  askedAtMs: nf,
                  reaskedAtMs: Jf,
                  nowMs: Date.now(),
                  panel: null !== (xZ = null === (wZ = yZ.get()) || void 0 === wZ ? void 0 : wZ.kind) && void 0 !== xZ ? xZ : null,
                  inGameMenu: (0, Ns.x)(fZ),
                  everythingMenu: (0, Ns.m)(fZ, aQ.s.SHOP) ? "shop" : (0, Ns.h)(fZ) ? "other" : null,
                  focusInvite: void 0 !== ZZ.baf2IslandsFocusInvite
                }).everythingMenu && (!!gf.focusInvite || "islands" === gf.panel && "clientGame" === gf.inGameMenu || !(gf.nowMs - gf.reaskedAtMs < As.d) && (gf.nowMs - gf.askedAtMs < As.d ? "core" === gf.panel && "clientGame" === gf.inGameMenu && null === gf.everythingMenu : "shop" === gf.everythingMenu || null === gf.inGameMenu));
              if (nf = -1 / 0, Jf = -1 / 0, !QZ) return void Wf()
            }
            const QZ = (pf = ZZ.baf2IslandsOpen, yf = "islands" === (null === (lZ = yZ.get()) || void 0 === lZ ? void 0 : lZ.kind), rf = bf, Nf = Date.now(), pf && !yf && Nf - rf < As.d);
            var BZ;
            if (Lf({
                kind: "islands",
                islands: ZZ,
                arrivedAtMs: Date.now(),
                backToCore: vN(yZ.get())
              }), QZ && (bf = -1 / 0, Jf = Date.now(), zZ.send(ff, {
                baf2IslandsAction: "open"
              })), ZZ.baf2IslandsOpen) "clientGame" !== (null === (BZ = rs.f.topDialog()) || void 0 === BZ ? void 0 : BZ.menu) && (0, ys.g)(), (0, Gs.v)()
          } else if ("baf2CoopTransfer" === ZZ) {
            var af;
            const ZZ = fZ;
            ZZ.baf2TransferOn ? (Lf({
              kind: "transfer",
              transfer: ZZ,
              arrivedAtMs: Date.now()
            }), (0, Gs.v)()) : "transfer" === (null === (af = yZ.get()) || void 0 === af ? void 0 : af.kind) && (0, Gs.i)()
          } else if ("baf2IslandLeft" === ZZ) {
            var sf;
            SZ.dropHeld(), null !== yZ.get() && ef(), "inventory" === (null === (sf = rs.f.topDialog()) || void 0 === sf ? void 0 : sf.menu) && (0, ys.g)()
          } else "baf2Arc" === ZZ ? Cf.HC(qZ, fZ) : "baf2Blade" === ZZ ? Kf.onBlade(qZ, fZ) : "baf2JetFlame" === ZZ ? vf.HC(qZ, fZ) : "baf2GearPower" === ZZ && uf.HC(fZ);
          var pf, yf, rf, Nf, gf
        }
      };
      return df
    }
  },
  66184: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      g: () => yZ
    });
    var aZ = QZ(167),
      sZ = QZ(39836),
      GZ = QZ(6709);

    function pZ(ZZ) {
      const fZ = (0, GZ.d)(ZZ);
      return (0, aZ.Mb)(ZZ, void 0 === fZ ? void 0 : (0, sZ.displayNameOf)(fZ))
    }

    function yZ(ZZ, fZ) {
      return ZZ(pZ(fZ))
    }
  },
  66228: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      const aZ = new Set,
        sZ = new ResizeObserver(QZ),
        GZ = () => {
          const fZ = new Set(document.querySelectorAll(ZZ));
          let GZ = !1;
          for (const ZZ of aZ) fZ.has(ZZ) || (sZ.unobserve(ZZ), aZ.delete(ZZ), GZ = !0);
          for (const ZZ of fZ) aZ.has(ZZ) || (sZ.observe(ZZ), pZ.observe(ZZ, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), aZ.add(ZZ));
          GZ && QZ()
        },
        pZ = new MutationObserver((fZ => {
          fZ.some((ZZ => "attributes" === ZZ.type)) && QZ(), fZ.some((fZ => function(ZZ, fZ, QZ) {
            if ("childList" !== ZZ.type) return !1;
            for (const aZ of ZZ.addedNodes)
              if (aZ instanceof Element && (aZ.matches(fZ) || aZ.querySelector(fZ))) return !0;
            for (const aZ of ZZ.removedNodes)
              if (aZ instanceof Element)
                for (const ZZ of QZ)
                  if (aZ.contains(ZZ)) return !0;
            return !1
          }(fZ, ZZ, aZ))) && GZ()
        }));
      pZ.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const yZ of fZ) sZ.observe(yZ);
      return window.addEventListener("resize", QZ), GZ(), QZ(), () => {
        sZ.disconnect(), pZ.disconnect(), window.removeEventListener("resize", QZ)
      }
    }
    QZ.d(fZ, {
      c: () => aZ
    })
  },
  66193: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => GZ,
      f: () => yZ,
      j: () => pZ
    });
    var aZ = QZ(1178);
    const sZ = "(max-height: 420px), (max-width: 650px)";

    function GZ() {
      return (0, aZ.c)(sZ)
    }

    function pZ(ZZ) {
      return (0, aZ.e)(sZ, ZZ)
    }

    function yZ() {
      return (0, aZ.d)(sZ)
    }
  },
  66234: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => vZ
    });
    var aZ = QZ(913),
      sZ = QZ(54682);
    const GZ = 1.2,
      pZ = {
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
        qI: .5,
        XfZ: !1
      },
      yZ = {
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
        qI: .5,
        XfZ: !1
      },
      rZ = {
        physicsBodyDimensions: {
          width: aZ.h.uv,
          height: aZ.h.qv
        },
        hitBoxDimensions: {
          width: aZ.h.uv + .4,
          height: aZ.h.qv + .6
        },
        eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
        rideHeight: aZ.h.qv - .3,
        qI: .5,
        XfZ: !1
      },
      NZ = {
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
        qI: .5,
        XfZ: !1
      },
      gZ = {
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
        qI: .5,
        XfZ: !1
      },
      IZ = {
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
        qI: .5,
        XfZ: !1
      },
      CZ = {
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
        qI: .5,
        XfZ: !1
      },
      KZ = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: sZ.d.qI,
          XfZ: !0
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        Camel: {
          modelScale: GZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Cave Golem": pZ,
        "Draugr Zombie": {
          ...rZ,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": rZ,
        "Frost Golem": pZ,
        "Frost Zombie": {
          ...rZ,
          defaultPose: "zombie"
        },
        "Frost Skeleton": rZ,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          qI: .5,
          XfZ: !1
        },
        Wolf: NZ,
        Bear: gZ,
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
          qI: .5,
          XfZ: !1
        },
        Stag: IZ,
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
          qI: .5,
          XfZ: !1
        },
        Gorilla: CZ,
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
          qI: .5,
          XfZ: !1
        },
        "Draugr Huntress": rZ,
        "Magma Golem": pZ,
        "Spirit Golem": pZ,
        "Spirit Wolf": NZ,
        "Spirit Bear": gZ,
        "Spirit Stag": IZ,
        "Spirit Gorilla": CZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: aZ.h.uv,
            height: aZ.h.qv
          },
          hitBoxDimensions: {
            width: aZ.h.uv + .4,
            height: aZ.h.qv + .6
          },
          eyeHeight: aZ.h.qv * aZ.h.playerEyeToHeightRatio,
          rideHeight: aZ.h.qv - .1,
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        Zombie: {
          ...rZ,
          defaultPose: "zombie"
        },
        Skeleton: rZ,
        Mummy: {
          ...rZ,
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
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
          qI: .5,
          XfZ: !1
        },
        "Iron Guardian": yZ,
        "Gold Guardian": yZ,
        "Diamond Guardian": yZ,
        "Moonstone Guardian": yZ,
        "Iron Goofy Golem": yZ,
        "Gold Goofy Golem": yZ,
        "Diamond Goofy Golem": yZ,
        "Moonstone Goofy Golem": yZ,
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
          qI: .5,
          XfZ: !1
        }
      };

    function vZ(ZZ) {
      return KZ[ZZ]
    }
  },
  10393: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ
    });
    const aZ = {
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
for (const ZZ in modules) Object.freeze(modules[ZZ]);