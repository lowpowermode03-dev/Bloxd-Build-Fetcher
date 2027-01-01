export const id = 12;
export const ids = [12];
export const modules = {
  40055: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      c: () => cC
    });
    const IC = new Map;

    function wC(CC) {
      var FC;
      return null === CC ? null : null !== (FC = IC.get(CC)) && void 0 !== FC ? FC : null
    }

    function cC(CC, FC) {
      return IC.set(CC, FC), () => {
        IC.get(CC) === FC && IC.delete(CC)
      }
    }
  },
  66154: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC
    });
    var IC = zC(46016);
    const wC = [0, 0, 0];
    class cC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wC;
        this.pool = CC, this.origin = FC, this.count = 0, this.free = []
      }
      take() {
        var CC;
        const FC = null !== (CC = this.free.pop()) && void 0 !== CC ? CC : this.count++;
        return FC >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, FC + 1)), this.hide(FC), FC
      }
      release(CC) {
        this.hide(CC), this.free.push(CC)
      }
      write(CC, FC, zC, wC) {
        const {
          records: cC
        } = this.pool, {
          origin: gC
        } = this, yC = CC * IC.c;
        cC[yC] = FC - gC[0], cC[yC + 1] = zC - gC[1], cC[yC + 2] = wC - gC[2], cC[yC + IC.g] = 0, this.pool.markDirty(CC)
      }
      hide(CC) {
        this.pool.records[CC * IC.c + IC.g] = 1, this.pool.markDirty(CC)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class gC {
      constructor(CC, FC, zC) {
        this.api = CC, this.model = FC, this.initialCapacity = zC, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(CC) {
        let FC = this.kinds.get(CC);
        if (void 0 === FC) {
          const zC = this.api.createInstancePool({
            ...this.model,
            item: CC
          }, this.initialCapacity);
          null === zC || void 0 === zC || zC.setOrigin(this.origin[0], this.origin[1], this.origin[2]), FC = zC && new cC(zC, this.origin), this.kinds.set(CC, FC)
        }
        return FC
      }
      follow(CC) {
        const {
          origin: FC
        } = this;
        if (Math.abs(CC[0] - FC[0]) <= 512 && Math.abs(CC[1] - FC[1]) <= 512 && Math.abs(CC[2] - FC[2]) <= 512) return !1;
        FC[0] = Math.floor(CC[0]), FC[1] = Math.floor(CC[1]), FC[2] = Math.floor(CC[2]);
        for (const zC of this.kinds.values()) null === zC || void 0 === zC || zC.pool.setOrigin(FC[0], FC[1], FC[2]);
        return !0
      }
      commit() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.commit()
      }
      dispose() {
        for (const CC of this.kinds.values()) null === CC || void 0 === CC || CC.dispose();
        this.kinds.clear()
      }
    }
  },
  66118: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      default: () => zP
    });
    var IC = zC(81);
    const wC = [{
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
      cC = 10;
    let gC = !0;

    function yC() {
      return gC
    }

    function kC(CC) {
      gC = CC
    }
    const GC = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function vC() {
      return gC ? wC.length : cC
    }

    function pC(CC) {
      return CC >= 6 && CC <= 10 ? CC - 6 + 1 : 0
    }

    function nC(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = wC[CC - 1]) || void 0 === zC ? void 0 : zC.reactorTier) && void 0 !== FC ? FC : 0
    }

    function MC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nC(CC) > 0;
      return zC && !gC ? "hidden" : CC <= FC ? "open" : zC ? FC < 5 ? "hidden" : FC < cC ? "teaser" : "locked" : "locked"
    }

    function NC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: IC,
        n: wC
      } = JC(CC);
      return {
        key: FC[IC],
        params: {
          [IC]: zC ? String(wC) : wC
        }
      }
    }
    const iC = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function tC(CC, FC) {
      return nC(CC) > 0 && FC < cC
    }

    function JC(CC) {
      const FC = nC(CC);
      if (FC > 0) return {
        kind: "atomic",
        n: FC,
        short: `A${FC}`
      };
      const zC = pC(CC);
      return zC > 0 ? {
        kind: "stage",
        n: zC,
        short: `S${zC}`
      } : {
        kind: "tier",
        n: CC,
        short: String(CC)
      }
    }

    function fC(CC) {
      return wC[Math.max(1, Math.min(CC, wC.length)) - 1]
    }

    function UC(CC) {
      var FC;
      return null !== (FC = wC[CC]) && void 0 !== FC ? FC : null
    }

    function SC(CC, FC) {
      return CC < FC ? UC(CC) : null
    }
    const PC = "baf2CoreRequest";

    function WC(CC) {
      var FC;
      return null !== (FC = CC.baf2CoreOpen) && void 0 !== FC ? FC : cC
    }
    const VC = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function aC(CC) {
      return VC.includes(CC)
    }
    const HC = (CC, FC) => FC.map((FC => [FC, [CC]])),
      RC = Object.fromEntries([...HC("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...HC("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...HC("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...HC("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...HC("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...HC("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...HC("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...HC("Parts Bench", ["Focus Lens"]), ...HC("Machine Bench", ["Laser", "Collider"]), ...HC("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...HC("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...HC("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...HC("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...HC("Tool Bench", ["Mob Cage"]), ...HC("Tool Bench", ["Pocket Terminal"]), ...HC("Tool Bench", ["Comet Beacon"]), ...HC("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function OC(CC) {
      var FC;
      return null !== (FC = RC[CC]) && void 0 !== FC ? FC : ["Workbench"]
    }

    function bC(CC) {
      return OC(CC)[0]
    }
    wC.slice(1).map(((CC, FC) => `Core Tier ${FC+2}`));
    var xC = zC(10683);
    const ZC = ["on", "hud", "off"];

    function EC(CC) {
      return "on" === CC
    }

    function QC(CC) {
      return ZC[(ZC.indexOf(CC) + 1) % ZC.length]
    }

    function DC(CC, FC, zC) {
      const IC = zC + 1 < CC.length ? CC[zC + 1] : FC;
      return [IC[0] - CC[zC][0], 0, IC[2] - CC[zC][2]]
    }
    const uC = "baf2RxRequest";

    function qC(CC, FC) {
      for (var zC = arguments.length, IC = new Array(zC > 2 ? zC - 2 : 0), wC = 2; wC < zC; wC++) IC[wC - 2] = arguments[wC];
      return {
        baf2RxAt: [CC[0], CC[1], CC[2]],
        baf2RxVerb: FC,
        baf2RxArgs: IC
      }
    }
    const dC = 2,
      hC = 4,
      TC = 8,
      BC = 16,
      XC = 32,
      mC = 64,
      LC = 128,
      lC = 256,
      eC = 512;
    var sC = zC(169);
    const jC = "Mob Farm",
      KC = {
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
      YC = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      rC = {
        1: 20,
        2: 60,
        3: 120
      },
      AC = "Caged ",
      oC = " Spawner Block";

    function CF(CC) {
      return `lifeform:${(0,sC.jd)(CC)}`
    }

    function FF(CC) {
      if (!CC) return null;
      if (CC.startsWith(AC)) {
        const FC = CC.slice(6);
        return YC.includes(FC) ? FC : null
      }
      if (CC.endsWith(oC)) {
        const FC = CC.slice(0, -14);
        return void 0 !== KC[FC] ? FC : null
      }
      return null
    }

    function zF(CC) {
      return !0 === CC.mobFarm
    }

    function IF(CC, FC) {
      return rC[KC[FC]] * CC.opMs / 1e3
    }
    const wF = new Map;

    function cF(CC, FC) {
      if (null === FC) return CC;
      let zC = wF.get(FC);
      return zC || (zC = {
        ...CC,
        powerPerOp: IF(CC, FC),
        farmMob: FC
      }, wF.set(FC, zC)), zC
    }

    function gF(CC) {
      let FC = 0;
      for (const zC of CC) {
        const CC = /^Island ([1-9]\d{0,5})$/.exec(zC);
        CC && (FC = Math.max(FC, Number(CC[1])))
      }
      return `Island ${FC+1}`
    }
    const yF = "baf2IslandsRequest",
      kF = "baf2CoopRequest";

    function GF(CC) {
      return "notHome" === CC || "wilds" === CC || "visiting" === CC
    }

    function vF(CC) {
      const FC = wC.findIndex((FC => FC.unlocks.includes(CC)));
      return FC < 0 ? 1 : FC + 1
    }

    function pF(CC) {
      return Math.floor(CC).toLocaleString("en-US")
    }
    var nF = zC(66139);
    const MF = "baf2TerminalRequest";

    function NF(CC, FC) {
      const zC = "number" === typeof CC ? CC : "one" === CC ? 1 : "stack" === CC ? 99 : FC;
      return Math.min(FC, zC)
    }
    const iF = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function tF(CC) {
      return [0, 1, 2, 3].map((FC => 0 !== (CC & 1 << FC)))
    }

    function JF(CC) {
      const FC = [];
      for (let zC = 8; zC + 2 < CC.length; zC += 3) FC.push([CC[zC], CC[zC + 1], CC[zC + 2]]);
      return {
        focus: [CC[0], CC[1], CC[2]],
        lasers: tF(CC[3]),
        open: tF(CC[4]),
        live: tF(CC[5]),
        on: 1 === CC[6],
        state: iF[CC[7]],
        blockers: FC
      }
    }
    const fF = "baf2ColRequest",
      UF = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      SF = [{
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

    function PF(CC) {
      return CC >= 5 ? SF : UF
    }
    const WF = "Biomass",
      VF = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function aF(CC) {
      return {
        input: WF,
        inputAmount: 1,
        output: CC,
        outputAmount: 1
      }
    }
    const HF = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      RF = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      OF = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      bF = function(CC, FC) {
        return {
          input: CC,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: FC,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      xF = function(CC, FC) {
        return {
          ...bF(CC, FC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      ZF = RF.map((CC => xF(CC, "Biomass", 2))),
      EF = {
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
          recipes: [bF("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), bF("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), bF("Raw Gold", "Gold Grit", 2), bF("Messy Stone", "Sand"), bF("Gravel", "Sand"), bF("Raw Voltite", "Voltite Dust", 2), bF("Moonstone", "Moonstone Dust", 4), bF("Wheat Seeds", "Fertiliser"), bF("Raw Uranium", "Uranium Grit", 2), xF("Mossy Messy Stone", "Sand"), ...ZF],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [bF("Iron Grit", "Iron Bar"), bF("Copper Grit", "Copper Bar"), bF("Gold Grit", "Gold Bar"), bF("Raw Iron", "Iron Bar"), bF("Raw Copper", "Copper Bar"), bF("Raw Gold", "Gold Bar"), bF("Sand", "Glass"), bF("Messy Stone", "Stone"), ...sC.Ac.map((CC => bF(CC, "Charcoal", 1, 4))), bF("Wheat", "Bread", 1, 2), ...RF.map(((CC, FC) => xF(CC, OF[FC])))],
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
          recipes: [bF("Iron Bar", "Iron Plate"), bF("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [bF("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [bF("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [bF("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), bF("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), bF("Raw Gold", "Gold Grit", 3), bF("Raw Voltite", "Voltite Dust", 3), bF("Messy Stone", "Sand", 2), bF("Gravel", "Sand", 2), bF("Moonstone", "Moonstone Dust", 6), bF("Raw Uranium", "Uranium Grit", 3), xF("Mossy Messy Stone", "Sand", 2), ...ZF],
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
          table: UF
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [bF("Coal", "Diamond", 1, 24), bF("Voltite Dust", "Moonstone", 1, 12)],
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
        ...nF.l
      },
      QF = {
        Crusher: [bF("Spent Pellet", "Glow Dust"), bF("Wheat Seeds", "Biomass"), bF("Wheat", "Biomass"), bF("Dead Bush", "Biomass"), bF("Dusk Moss", "Biomass"), bF("Rotten Flesh", "Biomass"), bF("Bone", "Biomass", 2)],
        "Shatter Mill": [bF("Spent Pellet", "Glow Dust"), bF("Wheat Seeds", "Biomass"), bF("Wheat", "Biomass"), bF("Dead Bush", "Biomass"), bF("Dusk Moss", "Biomass"), bF("Rotten Flesh", "Biomass"), bF("Bone", "Biomass", 2), ...sC.Ac.map((CC => bF(CC, "Biomass")))],
        Smelter: [bF("Biomass", "Fertiliser", 2)],
        Press: [bF("Coal", "Graphite", 1, 4)]
      },
      DF = "Power Coupler",
      uF = "Advanced Coupler",
      qF = "Nova Coupler",
      dF = [{
        item: DF,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: uF,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: qF,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const hF = new Map;

    function TF(CC) {
      var FC, zC;
      return null !== (FC = null !== (zC = CC.fuelSlot) && void 0 !== zC ? zC : CC.couplerSlot) && void 0 !== FC ? FC : null
    }

    function BF(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!CC.couplable) throw new Error(`${CC.kind} takes no Power Coupler`);
      let zC = hF.get(CC);
      zC || (zC = [], hF.set(CC, zC));
      let IC = zC[FC];
      if (!IC) {
        var wC;
        const {
          divisor: cC,
          powerPerS: gC
        } = dF[FC - 1], yC = CC.opMs / cC, kC = void 0 !== CC.fluidMade || void 0 !== CC.cryoMade ? CC.powerPerOp : gC * yC / 1e3;
        IC = {
          ...CC,
          fuelSlot: null,
          couplerSlot: null !== (wC = TF(CC)) && void 0 !== wC ? wC : void 0,
          opMs: yC,
          powerPerOp: kC,
          coupled: !0
        }, FC > 1 && (IC = {
          ...IC,
          couplerLevel: FC
        }), zC[FC] = IC
      }
      return IC
    }
    const XF = new Map;

    function mF(CC) {
      const FC = QF[CC.kind];
      if (!FC) return CC;
      let zC = XF.get(CC.kind);
      if (!zC) {
        const IC = new Set(FC.map((CC => CC.input))),
          wC = CC.recipes.filter((CC => !IC.has(CC.input)));
        zC = {
          ...CC,
          recipes: [...wC, ...FC]
        }, XF.set(CC.kind, zC)
      }
      return zC
    }
    const LF = new Map;

    function lF(CC, FC) {
      if (null === FC || (zC = FC, !VF.includes(zC))) return CC;
      var zC;
      let IC = LF.get(FC);
      return IC || (IC = {
        ...CC,
        recipes: [aF(FC)]
      }, LF.set(FC, IC)), IC
    }

    function eF(CC) {
      return !0 === CC.synth
    }
    const sF = (CC, FC, zC, IC) => ({
        output: CC,
        outputAmount: FC,
        tier: zC,
        inputs: IC.map((CC => {
          let [FC, zC] = CC;
          return {
            item: FC,
            amount: zC
          }
        }))
      }),
      jF = Object.fromEntries([sF("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), sF("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), sF("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sF("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), sF("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), sF("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), sF("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), sF("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), sF("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), sF("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), sF("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), sF("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), sF("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), sF("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), sF("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sF("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), sF("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sF("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), sF("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sF("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), sF("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), sF("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), sF("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), sF("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), sF("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), sF("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), sF("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), sF("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), sF("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), sF("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((CC => [CC.output, CC]))),
      KF = new Map;

    function YF(CC, FC) {
      let zC = EF[CC];
      if (FC.atomic && (zC = mF(zC)), zC.synth) return lF(zC, FC.taught);
      if (FC.coupled && zC.couplable) return BF(zC, FC.level);
      const IC = zC.inputSlots && null !== FC.taught ? jF[FC.taught] : void 0;
      if (!IC) return zC;
      const wC = `${CC}|${IC.output}`;
      let cC = KF.get(wC);
      return cC || (cC = {
        ...zC,
        bench: IC
      }, KF.set(wC, cC)), cC
    }
    const rF = ["Diamond", "Moonstone"];

    function AF(CC) {
      return new Set(CC.flatMap((CC => CC.bonus ? [CC.output, CC.bonus.item] : [CC.output])).filter((CC => !rF.includes(CC))))
    }
    const oF = Object.values(EF).flatMap((CC => CC.recipes));
    AF(oF.filter((CC => !0 !== CC.nuclear))), AF([...oF.filter((CC => !0 === CC.nuclear)), ...Object.values(QF).flat()]);

    function Cz(CC) {
      return null === CC.inputSlot && void 0 === CC.inputSlots && void 0 === CC.powerMade && void 0 === CC.fluidMade && !CC.treeCutter && void 0 === CC.table
    }

    function Fz(CC) {
      return !0 === CC.treeCutter
    }
    const zz = ["Voltite Cell"];

    function Iz(CC) {
      var FC, zC;
      return null !== (FC = null === (zC = CC.fuels) || void 0 === zC ? void 0 : zC.some((CC => zz.includes(CC)))) && void 0 !== FC && FC
    }
    const wz = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(sC.Ac.map((CC => [CC, 8e3]))),
        ...Object.fromEntries(sC.Lc.map((CC => [CC, 2e3]))),
        "Voltite Cell": 12e4
      },
      cz = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      gz = {
        "Uranium Deposit": 4e3
      };

    function yz(CC, FC) {
      var zC;
      return null !== (zC = null !== FC && Cz(CC) ? gz[FC] : void 0) && void 0 !== zC ? zC : CC.opMs
    }

    function kz(CC) {
      var FC;
      return null !== (FC = Object.keys(cz).find((FC => cz[FC] === CC))) && void 0 !== FC ? FC : null
    }

    function Gz(CC) {
      return HF.includes(CC)
    }

    function vz(CC) {
      return !0 !== CC.nuclear || yC()
    }
    var pz = zC(481);
    var nz = zC(10768),
      Mz = zC(10691),
      Nz = zC(10784),
      iz = zC(10763);
    const tz = "Reactor Controller",
      Jz = "Reactor Port",
      fz = "Battery Cell",
      Uz = ["fuel", "water", "waste"],
      Sz = {
        fuel: Jz,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      Pz = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      Wz = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      Vz = "Reactor Frame",
      az = "Reactor Glass",
      Hz = {
        edge: [Vz],
        cap: [az, Jz],
        wall: [az, Jz],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [tz]
      },
      Rz = {
        edge: [fz],
        cap: [fz],
        wall: [fz],
        inside: [fz],
        ctrl: [fz]
      },
      Oz = ["edge", "cap", "wall", "inside"],
      bz = ["Reactor Slag"];

    function xz(CC) {
      return bz.includes(Zz(CC))
    }

    function Zz(CC) {
      const FC = CC.indexOf("|");
      return FC < 0 ? CC : CC.slice(0, FC)
    }

    function Ez(CC) {
      return Zz(CC) === tz ? "reactor" : null
    }

    function Qz(CC) {
      return Zz(CC) !== Jz ? null : CC.endsWith("|Water") ? "water" : CC.endsWith("|Waste") ? "waste" : "fuel"
    }

    function Dz(CC) {
      const FC = Qz(CC);
      return null === FC ? null : dz(Sz[Uz[(Uz.indexOf(FC) + 1) % Uz.length]], hz(CC))
    }
    const uz = "|meta|rot1|Formed",
      qz = new Set([Vz, az, Jz]);

    function dz(CC, FC) {
      var zC;
      const IC = Zz(CC);
      if (!qz.has(IC)) return CC;
      if (IC !== Jz) return FC ? IC + uz : IC;
      const wC = null !== (zC = Qz(CC)) && void 0 !== zC ? zC : "fuel";
      return FC ? "fuel" === wC ? IC + uz : `${IC}${uz}|${"water"===wC?"Water":"Waste"}` : Sz[wC]
    }

    function hz(CC) {
      return CC.includes(uz)
    }

    function Tz(CC, FC) {
      const zC = cI(CC, FC);
      if ("Air" === zC) return !1;
      const IC = "reactor" === CC ? Hz : Rz;
      return Oz.some((CC => IC[CC].includes(zC))) || "reactor" === CC && bz.includes(zC)
    }

    function Bz(CC) {
      return Wz[CC]
    }

    function Xz(CC) {
      var FC;
      return null !== (FC = Pz[CC]) && void 0 !== FC ? FC : Pz[1]
    }

    function mz(CC) {
      const [FC, , zC] = Xz(CC);
      return [zC, 0, -FC]
    }

    function Lz(CC, FC, zC, IC, wC, cC) {
      return {
        ctrl: [CC[0], CC[1], CC[2]],
        rot: Pz[FC] ? FC : 1,
        w: zC,
        h: IC,
        d: wC,
        cu: cC[0],
        cv: cC[1]
      }
    }

    function lz(CC, FC) {
      return "reactor" === CC ? [Math.floor((FC - 1) / 2), 0] : [0, 0]
    }

    function ez(CC) {
      return [Math.floor((CC - 1) / 2), 0]
    }

    function sz(CC, FC, zC, IC, wC) {
      let cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : CC.rot;
      if (zC === CC.w && IC === CC.h && wC === CC.d && cC === CC.rot) return CC;
      const [gC] = lz(FC, CC.w);
      if (CC.cu === gC && CC.cv <= 1) return Lz(CC.ctrl, cC, zC, IC, wC, lz(FC, zC));
      const yC = (CC, FC) => Math.max(1, Math.min(FC, CC));
      return Lz(CC.ctrl, cC, zC, IC, wC, [yC(CC.cu, zC - 2), 0 === CC.cv ? 0 : yC(CC.cv, IC - 2)])
    }
    const jz = 11,
      Kz = 2 * jz + 1;
    new Uint8Array(Kz * Kz * Kz);

    function Yz(CC) {
      return CC.w * CC.h * CC.d
    }

    function rz(CC) {
      const FC = mz(CC.rot);
      return [CC.ctrl[0] - FC[0] * CC.cu, CC.ctrl[1] - CC.cv, CC.ctrl[2] - FC[2] * CC.cu]
    }

    function Az(CC) {
      return CC.cv * CC.d * CC.w + CC.cu
    }

    function oz(CC, FC) {
      const zC = FC % CC.w,
        IC = Math.floor(FC / CC.w) % CC.d;
      return [zC, Math.floor(FC / (CC.w * CC.d)), IC]
    }

    function CI(CC, FC) {
      const [zC, IC, wC] = oz(CC, FC), cC = rz(CC), gC = Xz(CC.rot), yC = mz(CC.rot);
      return [cC[0] + yC[0] * zC - gC[0] * wC, cC[1] + IC, cC[2] + yC[2] * zC - gC[2] * wC]
    }

    function FI(CC, FC) {
      const zC = rz(CC),
        IC = Xz(CC.rot),
        wC = mz(CC.rot),
        cC = FC[0] - zC[0],
        gC = FC[2] - zC[2],
        yC = cC * wC[0] + gC * wC[2],
        kC = -(cC * IC[0] + gC * IC[2]),
        GC = FC[1] - zC[1];
      return yC < 0 || yC >= CC.w || GC < 0 || GC >= CC.h || kC < 0 || kC >= CC.d ? -1 : (GC * CC.d + kC) * CC.w + yC
    }

    function zI(CC, FC) {
      if (FC === Az(CC)) return "ctrl";
      const [zC, IC, wC] = oz(CC, FC), cC = 0 === IC || IC === CC.h - 1, gC = Number(0 === zC || zC === CC.w - 1) + Number(cC) + Number(0 === wC || wC === CC.d - 1);
      return gC >= 2 ? "edge" : 1 === gC ? cC ? "cap" : "wall" : "inside"
    }

    function II(CC, FC) {
      const [zC, IC, wC] = oz(CC, FC);
      return 0 === zC || zC === CC.w - 1 || 0 === IC || IC === CC.h - 1 || 0 === wC || wC === CC.d - 1 ? -1 : ((IC - 1) * (CC.d - 2) + (wC - 1)) * (CC.w - 2) + (zC - 1)
    }

    function wI(CC, FC) {
      const zC = CC.w - 2,
        IC = CC.d - 2,
        wC = FC % zC + 1,
        cC = Math.floor(FC / zC) % IC + 1;
      return ((Math.floor(FC / (zC * IC)) + 1) * CC.d + cC) * CC.w + wC
    }

    function cI(CC, FC) {
      const zC = Zz(FC);
      return "reactor" === CC && zC === tz ? Vz : zC
    }

    function gI(CC, FC, zC) {
      const IC = "ctrl" === FC ? Zz(zC) : cI(CC, zC);
      return ("reactor" === CC ? Hz : Rz)[FC].includes(IC) ? "ok" : "Air" === IC ? "missing" : Tz(CC, zC) ? "wrong" : "blocked"
    }

    function yI(CC, FC) {
      return "battery" === CC ? fz : "inside" === FC ? null : kI(CC, FC)
    }

    function kI(CC, FC) {
      return "inside" === FC || "ctrl" === FC || "battery" === CC ? null : "edge" === FC ? Vz : az
    }
    const GI = {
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
      vI = "Collider",
      pI = "Laser",
      nI = "Star Alloy",
      MI = "Glow Dust",
      NI = [vI, "_Collider Focus"];

    function iI(CC) {
      return NI.indexOf(Zz(CC))
    }

    function tI(CC) {
      return Zz(CC) === pI
    }

    function JI(CC) {
      return [
        [CC[0], CC[1], CC[2]],
        [CC[0], CC[1] + 1, CC[2]]
      ]
    }
    const fI = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function UI(CC, FC, zC) {
      const IC = fI[FC];
      return [CC[0] + IC[0] * zC, CC[1], CC[2] + IC[2] * zC]
    }

    function SI(CC, FC) {
      if (FC[1] !== CC[1]) return null;
      const zC = FC[0] - CC[0],
        IC = FC[2] - CC[2];
      if (0 !== zC === (0 !== IC)) return null;
      const wC = Math.abs(zC + IC);
      if (wC > GI.LASER_D) return null;
      return {
        dir: IC < 0 ? 0 : zC > 0 ? 1 : IC > 0 ? 2 : 3,
        Sk: wC
      }
    }

    function PI(CC) {
      let FC = 0,
        zC = 0;
      for (let IC = 0; IC < 4; IC++) FC += CC.laser[IC] ? 1 : 0, zC += CC.live[IC] ? 1 : 0;
      return {
        lasers: FC,
        live: zC,
        focusPerS: GI.FOCUS_BY_LASERS[zC],
        drawPerS: GI.LASER_DRAW * zC
      }
    }

    function WI(CC) {
      const FC = GI.FOCUS_BY_LASERS[Math.max(0, Math.min(4, CC))];
      return FC > 0 ? GI.NOVA_FOCUS / FC : 1 / 0
    }

    function VI(CC) {
      if (!Number.isFinite(CC)) return "";
      const FC = Math.max(1, Math.round(CC));
      if (FC < 60) return `${FC}s`;
      const zC = FC % 60;
      return 0 === zC ? FC / 60 + "m" : `${Math.floor(FC/60)}m ${zC}s`
    }

    function aI(CC, FC, zC) {
      const IC = FC => Math.abs(CC[0] - FC[0]) <= 1 && Math.abs(CC[1] - FC[1]) <= 1;
      return IC(FC) || IC(zC)
    }

    function HI(CC, FC, zC, IC) {
      return [0, 1, 2, 3].map((wC => {
        for (let cC = 1; cC <= GI.LASER_D; cC++) {
          const gC = UI(CC, wC, cC);
          if (aI([gC[0], gC[2]], FC, zC) || !IC(gC)) return !1
        }
        return !0
      }))
    }

    function RI(CC, FC) {
      return HI(JI(CC)[1], FC.spawnXZ, FC.coreXZ, (CC => CC[1] >= nz.l && CC[1] < nz.l + nz.p && CC[0] >= FC.minXZ[0] && CC[0] <= FC.maxXZ[0] && CC[2] >= FC.minXZ[1] && CC[2] <= FC.maxXZ[1]))
    }
    const OI = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function bI(CC) {
      return Math.max(48 + 16 * CC, fC(CC).machineAllowance)
    }
    const xI = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function ZI(CC) {
      const FC = CC.split("|")[0];
      return xI.includes(FC) ? "Solar Panel" : FC === Nz.c ? "Fluid Pipe" : iI(FC) >= 0 ? "Collider" : (zC = FC, OI.includes(zC) ? FC : null);
      var zC
    }
    const EI = "buildAFactory2Game:solarPanelDescription";

    function QI(CC) {
      const FC = CC.split("|")[0];
      return Gz(FC) || null !== ZI(FC) || aC(FC) || iz.c.includes(FC)
    }
    const DI = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function uI(CC, FC) {
      var zC;
      return null !== (zC = DI.find((zC => {
        var IC;
        return (null !== (IC = CC.level(zC)) && void 0 !== IC ? IC : 0) >= FC
      }))) && void 0 !== zC ? zC : null
    }
    const qI = "buildAFactory2Game:";
    let dI = null;
    const hI = {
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
      TI = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      BI = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      XI = {
        "Loot Chest": `${qI}lookRuinChestName`
      };

    function mI(CC) {
      var FC;
      return CC.endsWith(" Log") && !CC.startsWith("Barkless ") ? "lookLog" : CC.endsWith(" Sapling") ? "lookSapling" : CC.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (FC = hI[CC]) && void 0 !== FC ? FC : null
    }

    function LI(CC, FC) {
      var zC, IC, wC;
      let cC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FC;
      if ("Solar Panel" === ZI(FC)) return {
        name: (0, sC.od)(CC.displayName("Solar Panel")),
        detail: EI,
        detailItem: null
      };
      const gC = FC.endsWith(" Ore"),
        kC = (dI ??= new Set([...Object.keys((0, Mz.i)()), ...Object.keys((0, Nz.t)())].map((CC => CC.split("|")[0]))), dI).has(FC),
        GC = gC || kC ? null : mI(FC);
      if (!CC.isBlock(FC) || !gC && !kC && null === GC) return null;
      const vC = null !== (zC = XI[FC]) && void 0 !== zC ? zC : (0, sC.Bb)(FC, null !== (IC = CC.displayName(cC)) && void 0 !== IC ? IC : CC.displayName(FC));
      if (null !== GC) return {
        name: vC,
        detail: `${qI}${GC}`,
        detailItem: null
      };
      const pC = null !== (wC = TI[FC]) && void 0 !== wC ? wC : yC() ? BI[FC] : void 0;
      if (kC && void 0 !== pC) return {
        name: vC,
        detail: `${qI}${pC}`,
        detailItem: null
      };
      const nC = cz[FC];
      if (void 0 !== nC) return {
        name: vC,
        detail: `${qI}lookDeposit`,
        detailItem: (0, sC.Bb)(nC, CC.displayName(nC))
      };
      const MC = CC.harvestLevel(FC);
      if (gC && "rock" === CC.harvestType(FC) && 0 !== MC) {
        const FC = uI(CC, null !== MC && void 0 !== MC ? MC : 0);
        if (FC === DI[0]) return {
          name: vC,
          detail: `${qI}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== FC) return {
          name: vC,
          detail: `${qI}lookPickaxe`,
          detailItem: (0, sC.Bb)(FC, CC.displayName(FC))
        }
      }
      return {
        name: vC,
        detail: (0, sC.od)(CC.description(FC)),
        detailItem: null
      }
    }

    function lI(CC) {
      return CC < nz.l - 24
    }
    const eI = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);

    function sI(CC, FC, zC, IC) {
      var wC, cC;
      const gC = FC.split("|")[0],
        yC = CC.isBlock(FC) ? FC : CC.isBlock(gC) ? gC : null;
      if (null === yC || "rock" !== CC.harvestType(yC) || CC.dropsNothing(yC) && !eI.has(gC)) return null;
      const kC = zC && "rock" === CC.harvests(zC) ? null !== (wC = CC.level(zC)) && void 0 !== wC ? wC : 0 : null,
        GC = null !== (cC = null !== IC && void 0 !== IC ? IC : CC.harvestLevel(yC)) && void 0 !== cC ? cC : 0;
      return (null !== kC ? GC <= kC : 0 === CC.harvestLevel(yC)) ? null : uI(CC, GC)
    }

    function jI(CC, FC, zC) {
      if (FC === DI[0]) return [(0, sC.Xc)({
        translationKey: "buildAFactory2Game:toolNeededAny"
      }, sC.x.whiteUiText)];
      const IC = zC.split("|")[0],
        wC = CC.isBlock(IC) ? CC.displayName(IC) : void 0,
        cC = "string" === typeof wC ? wC : wC && "translationKey" in wC ? `$t(${wC.translationKey})` : IC;
      return [(0, sC.Xc)({
        translationKey: "buildAFactory2Game:toolNeeded",
        params: {
          block: cC
        }
      }, sC.x.whiteUiText), (0, sC.Xc)({
        translationKey: `item:${(0,sC.jd)(FC)}`
      }, sC.x.yellowUiText)]
    }
    const KI = "Wrench",
      YI = "Nova Wrench";

    function rI(CC) {
      return CC === KI || CC === YI
    }
    const AI = [...nz.G, "Belt Lift", "Belt Drop"];

    function oI(CC) {
      return AI.includes(zw(CC))
    }
    const Cw = ["Belt Lift", "Belt Drop"],
      Fw = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function zw(CC) {
      return CC.split("|")[0]
    }

    function Iw(CC) {
      const FC = /\|rot(\d)/.exec(CC);
      return FC ? Number(FC[1]) : 1
    }

    function ww(CC) {
      return CC % 4 + 1
    }

    function gw(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === FC && "" === zC ? CC : `${CC}|meta|rot${FC}${zC}`
    }

    function yw(CC) {
      return zw(CC) === nz.w ? (0, nz.M)(CC) ? "gateRight" : "gateLeft" : (0, nz.R)(CC)
    }

    function kw(CC) {
      const FC = zw(CC),
        zC = Iw(CC);
      if (nz.G.includes(FC)) return (0, nz.I)(FC, ww(zC), null);
      if (FC === nz.e) return (0, nz.Y)(ww(zC), (0, nz.O)(CC));
      if (FC === nz.y) {
        const IC = Fw[(0, nz.R)(CC)];
        return null === IC ? gw(FC, ww(zC)) : gw(FC, zC, nz.B[IC])
      }
      return FC === nz.w ? (0, nz.M)(CC) ? gw(FC, ww(zC)) : gw(FC, zC, nz.j) : iz.c.includes(FC) && !Cw.includes(FC) || Gz(FC) ? gw(FC, ww(zC)) : null
    }

    function Gw(CC) {
      return iz.c.includes(CC) || Gz(CC) || null !== ZI(CC)
    }

    function vw(CC) {
      return "Solar Panel" === ZI(CC)
    }
    const pw = "buildAFactory2Game:",
      nw = {
        leftFront: `${pw}lookSplitDetail_leftFront`,
        frontRight: `${pw}lookSplitDetail_frontRight`,
        gateRight: `${pw}lookGateDetail_gateRight`
      };

    function Mw(CC, FC) {
      var zC;
      let IC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const wC = yw(CC),
        cC = null === wC ? null : `${pw}${wC.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${wC}`,
        gC = null === wC ? null : null !== (zC = nw[wC]) && void 0 !== zC ? zC : null;
      if (rI(FC) && IC) {
        const zC = zw(CC);
        return FC === YI && yC() && oI(CC) ? {
          mode: cC,
          detail: gC,
          next: `${pw}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: cC,
          detail: gC,
          next: Gw(zC) && !vw(zC) ? `${pw}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const kC = rI(FC) ? kw(CC) : null;
      if (null === kC) return {
        mode: cC,
        detail: gC,
        next: null,
        nextState: null
      };
      const GC = yw(kC);
      return null === GC || Iw(kC) !== Iw(CC) ? {
        mode: cC,
        detail: gC,
        next: `${pw}lookWrenchTurn`,
        nextState: null
      } : {
        mode: cC,
        detail: gC,
        next: `${pw}lookWrenchNext`,
        nextState: `${pw}lookWrenchState_${GC}`
      }
    }
    const Nw = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];

    function iw(CC) {
      return 2 + Number(void 0 !== CC.baf2DropComet) + Number(!!CC.baf2DropOwedComet || void 0 !== CC.baf2DropOwedWaitMinutes) + Number(void 0 !== CC.baf2DropDigDistance) + Number(void 0 !== CC.baf2DropOldWorks) + Number(void 0 !== CC.baf2DropGrove)
    }
    const tw = "Arc Caster",
      Jw = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      fw = (Object.values(Jw), "Jet Chestplate"),
      Uw = "Nova Jet Chestplate",
      Sw = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Pw = Object.values(Sw);

    function Ww(CC) {
      return yC() && nC(CC) >= 5 ? 20 : 10
    }

    function Vw(CC, FC) {
      return Math.max(0, CC) + (yC() ? Math.max(0, FC) : 0)
    }

    function aw(CC, FC, zC) {
      return Math.min(Ww(zC), Math.floor(Vw(CC, FC) / 5))
    }

    function Hw(CC, FC, zC) {
      const IC = aw(FC, zC, CC),
        wC = nC(CC),
        cC = (wC >= 3 ? 55 : wC >= 1 ? 50 : CC >= 8 ? 45 : 30) + IC,
        gC = Math.max(100 + IC, 2 * cC);
      return {
        arcDamage: cC,
        arcPierce: CC >= 7 ? 2 : 1,
        arcChain: CC >= 10,
        barrierMax: (wC >= 4 ? 100 : wC >= 2 ? 90 : CC >= 9 ? 80 : CC >= 6 ? 60 : 40) + 5 * IC,
        barrierRegenPerS: wC >= 5 ? 20 : CC >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * IC,
        novaShieldRegenPerS: 32,
        bladeDamage: gC,
        bladePunch: Math.round(.5 * gC),
        forgeRank: IC
      }
    }
    const Rw = {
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
    var Ow = zC(40055),
      bw = zC(5138),
      xw = zC(5129),
      Zw = zC(29),
      Ew = zC(2229),
      Qw = zC(1426),
      Dw = zC(1435),
      uw = zC(1420),
      qw = zC.n(uw);

    function dw(CC) {
      return !0 === CC.field
    }

    function hw(CC, FC) {
      const zC = CC[0] - 2 * FC[0],
        IC = CC[2] - 2 * FC[2],
        wC = [];
      for (let cC = -1; cC <= 1; cC++)
        for (let FC = -1; FC <= 1; FC++) wC.push([zC + cC, CC[1], IC + FC]);
      return wC
    }
    const Tw = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function Bw(CC) {
      return Tw.has(CC) ? `buildAFactory2Game:itemPlural_${(0,sC.jd)(CC)}` : null
    }
    var Xw = zC(1598),
      mw = zC(1918),
      Lw = zC(2925),
      lw = zC(2715),
      ew = zC(1933),
      sw = zC(43215),
      jw = zC(37),
      Kw = zC(43211),
      Yw = zC(46025);
    const rw = "baf2QuestView",
      Aw = "baf2PlayerY",
      ow = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Cc {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = CC, this.view = {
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
      set(CC, FC) {
        var zC, IC, wC, cC, gC, yC, kC, GC;
        const vC = JSON.stringify(CC.baf2QuestName) === JSON.stringify(this.view.name),
          pC = new Set(this.view.rows.filter((CC => CC.done)).map((CC => CC.id))),
          nC = new Set(this.view.rows.filter((CC => CC.justFinished)).map((CC => CC.id))),
          MC = CC.baf2QuestSide,
          NC = null !== MC && !0 === CC.baf2QuestSideFocus;
        let iC = !1,
          tC = 0;
        const JC = CC.baf2QuestSteps.map((CC => {
            const FC = Mc(CC, ow.has(CC[0]) ? CC[0] : "" + tC++),
              zC = vC && FC.done && !pC.has(FC.id);
            return FC.justFinished = zC || vC && FC.done && nC.has(FC.id), iC ||= zC, FC
          })),
          fC = Gc(JC);
        fC >= 0 && !NC && (JC[fC].current = !0);
        const UC = !vC && null !== CC.baf2QuestName,
          SC = JSON.stringify(MC && [MC[0], MC[1]]),
          PC = SC === JSON.stringify(null !== (zC = null === (IC = this.view.side) || void 0 === IC ? void 0 : IC.name) && void 0 !== zC ? zC : null),
          WC = null !== MC && !this.sidesSeen.has(SC);
        WC && this.sidesSeen.add(SC), this.serverTutorial = null !== (wC = CC.baf2QuestTutorial) && void 0 !== wC ? wC : "on", (null !== (cC = CC.baf2QuestTutorialSeq) && void 0 !== cC ? cC : 0) >= this.pickSeq && this.endPick();
        const VC = !vC || !PC || CC.baf2QuestTier !== this.view.tier;
        this.view = {
          name: CC.baf2QuestName,
          rows: JC,
          reward: CC.baf2QuestReward,
          goal: CC.baf2QuestGoal,
          pulse: this.view.pulse + (iC || UC ? 1 : 0),
          itemNames: FC,
          side: MC && {
            name: [MC[0], MC[1]],
            row: {
              ...Mc(MC[2], "side"),
              current: NC
            },
            goal: null !== (gC = MC[3]) && void 0 !== gC ? gC : null
          },
          sideCameUpAt: WC ? Date.now() : this.view.sideCameUpAt,
          tier: CC.baf2QuestTier,
          core: CC.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (yC = CC.baf2QuestAlso) && void 0 !== yC ? yC : [],
          depth: null !== (kC = CC.baf2QuestDepth) && void 0 !== kC ? kC : null,
          tutorial: null !== (GC = this.pickedTutorial) && void 0 !== GC ? GC : this.serverTutorial,
          tutorialKnown: !0
        }, this.sp(), iC && this.scheduleClear(), VC && this.requestBook()
      }
      setTutorial(CC) {
        return this.endPick(), this.pickedTutorial = CC, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.sp()
        }), Yw.d), this.view = {
          ...this.view,
          tutorial: CC
        }, this.sp(), this.pickSeq
      }
      onPlayerY(CC) {
        const FC = Math.floor(CC);
        FC !== this.playerY && (this.playerY = FC, this.view.depth && jw.k.sp(Aw, FC))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(CC) {
        this.view = {
          ...this.view,
          chapters: CC.baf2BookChapters
        }, this.sp()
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
            rows: this.view.rows.map((CC => CC.justFinished ? {
              ...CC,
              justFinished: !1
            } : CC))
          }, this.sp()
        }), 2400)
      }
      sp() {
        jw.k.sp(rw, this.view, !0)
      }
    }

    function Fc(CC, FC) {
      return CC.sideCameUpAt > 0 && FC - CC.sideCameUpAt < 2400
    }

    function zc(CC) {
      return null !== CC.name || null !== CC.side
    }

    function Ic(CC) {
      return (null === CC.name || wc(CC)) && null === CC.side && null !== CC.chapters
    }

    function wc(CC) {
      var FC;
      return "quest_forgeOngoing" === (null === (FC = CC.name) || void 0 === FC ? void 0 : FC[0])
    }

    function cc(CC) {
      var FC, zC;
      if (wc(CC)) return null;
      const IC = null === (FC = CC.chapters) || void 0 === FC ? void 0 : FC.find((FC => {
        let [zC] = FC;
        return zC === CC.tier
      }));
      if (!IC) return null;
      const wC = IC[1].filter((CC => !CC[4]));
      if (0 === wC.length) return null;
      const cC = null === (zC = CC.name) || void 0 === zC ? void 0 : zC[0],
        gC = CC => wC.findIndex((FC => FC[0] === cC && (!CC || !FC[3]))),
        yC = gC(!0),
        kC = yC >= 0 ? yC : gC(!1);
      if (kC >= 0) return [kC + 1, wC.length];
      const GC = wC.filter((CC => CC[3])).length;
      return [Math.min(GC + 1, wC.length), wC.length]
    }

    function gc(CC) {
      return CC.filter((CC => !ow.has(CC.key)))
    }

    function yc(CC) {
      return CC.key.startsWith("stepCraft")
    }

    function kc(CC, FC) {
      const zC = new Set,
        IC = CC.side ? [...CC.rows, CC.side.row] : CC.rows;
      for (const cC of IC)
        if (!cC.done) {
          !cC.item || FC && !yc(cC) || zC.add(cC.item);
          for (const [CC, FC, IC] of null !== (wC = cC.chips) && void 0 !== wC ? wC : []) {
            var wC;
            FC < IC && zC.add(CC)
          }
        } return zC
    }

    function Gc(CC) {
      const FC = CC.findIndex((CC => !CC.done && !CC.away));
      return FC >= 0 ? FC : CC.findIndex((CC => !CC.done))
    }

    function vc(CC, FC) {
      const zC = FC.filter((CC => !CC.justFinished));
      if (zC.length < 2) return [...FC];
      const IC = CC.indexOf(zC[0]),
        wC = CC.indexOf(zC[zC.length - 1]),
        cC = new Set(gc(CC));
      return CC.filter(((CC, zC) => FC.includes(CC) || CC.done && cC.has(CC) && zC > IC && zC < wC))
    }

    function pc(CC, FC) {
      const zC = new Array(FC.length + 1).fill(0),
        IC = new Set(gc(CC));
      let wC = 0;
      for (const cC of CC) wC < FC.length && cC === FC[wC] ? wC++ : cC.done && IC.has(cC) && zC[wC]++;
      return zC
    }

    function nc(CC, FC) {
      const zC = Gc(CC);
      let IC = 0;
      return CC.filter(((CC, wC) => !!CC.justFinished || !(CC.done || wC < zC || IC > FC) && (IC++, !0)))
    }

    function Mc(CC, FC) {
      let [zC, IC, wC, cC, gC, yC, kC, GC, vC, pC] = CC;
      return {
        id: FC,
        key: zC,
        params: IC,
        item: wC,
        amount: cC,
        total: gC,
        done: yC,
        chips: null !== kC && void 0 !== kC ? kC : null,
        current: !1,
        away: !0 === GC,
        madeFor: null !== vC && void 0 !== vC ? vC : [],
        also: null !== pC && void 0 !== pC ? pC : [],
        justFinished: !1
      }
    }
    const Nc = "baf2QuestItems",
      ic = new Set;
    let tc = new Set,
      Jc = null;

    function fc(CC) {
      var FC;
      const zC = EC(CC.tutorial),
        IC = zC ? kc(CC, !0) : ic;
      "inventory" === (null === (FC = Qw.f.topDialog()) || void 0 === FC ? void 0 : FC.menu) ? (Jc = null, (0, Kw.r)(IC)) : Jc = IC;
      const wC = zC ? kc(CC, !1) : ic;
      (0, sw.b)(wC, tc) || (tc = wC, jw.k.sp(Nc, tc))
    }

    function Uc() {
      const CC = jw.k.subscribe(rw, fc),
        FC = () => {
          if (Jc) {
            const CC = Jc;
            Jc = null, (0, Kw.r)(CC)
          }
        },
        zC = jw.k.subscribe("appManagerUpdated|menuStack", (CC => {
          "inventory" === (0, Dw.t)(CC) && FC()
        }));
      return () => {
        jw.k.unsubscribe(CC), jw.k.unsubscribe(zC)
      }
    }

    function Sc() {
      return (0, ew.c)(Nc, (() => tc))
    }
    var Pc = zC(66124);
    const Wc = [{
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

    function Vc(CC, FC) {
      return [`Deposit Seed (${CC})`, {
        item: cz[`${CC} Deposit`],
        amount: FC
      }]
    }
    const ac = Object.fromEntries([Vc("Coal", 8), Vc("Iron", 8), Vc("Copper", 8), Vc("Gold", 6), Vc("Voltite", 4), Vc("Uranium", 4)]),
      Hc = "Relay Coil",
      Rc = new Map;

    function Oc(CC) {
      let FC = Rc.get(CC);
      if (!FC) {
        const zC = Math.max(1, CC);
        FC = Wc.filter((CC => {
          var FC;
          return zC >= CC.fromTier && zC <= (null !== (FC = CC.untilTier) && void 0 !== FC ? FC : 1 / 0)
        })).map((CC => CC.later && zC >= CC.later.tier ? {
          ...CC,
          weight: CC.later.weight
        } : CC)), Rc.set(CC, FC)
      }
      return FC
    }

    function bc(CC) {
      return Oc(CC).some((CC => {
        let {
          item: FC
        } = CC;
        return FC === Hc
      }))
    }

    function xc(CC) {
      return CC.startsWith("Deposit Seed (")
    }

    function Zc(CC, FC) {
      const zC = Oc(CC);
      return FC ? zC.filter((CC => FC(CC.item))) : zC
    }

    function Ec(CC) {
      return CC.reduce(((CC, FC) => CC + FC.weight), 0)
    }

    function Qc(CC, FC) {
      const zC = Zc(CC, FC),
        IC = Ec(zC);
      return zC.map((CC => ({
        find: CC,
        chance: CC.weight / IC
      })))
    }
    const Dc = 6e4,
      uc = new Intl.NumberFormat("en-US");

    function qc(CC, FC) {
      const zC = CC >= 10 ? Math.round(CC) : Math.round(10 * CC) / 10;
      return 0 === zC ? "0" : `${FC}${uc.format(zC)}`
    }

    function dc(CC) {
      return CC < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? uc.format(CC) : CC < 1e6 ? `${CC<1e5?Math.floor(CC/100)/10:Math.floor(CC/1e3)}k` : Math.floor(CC / 1e5) / 10 + "M"
    }

    function hc(CC) {
      return CC < 0 ? "\u2212" + -CC : String(CC)
    }

    function Tc(CC, FC) {
      const zC = Math.max(1, Math.round(FC));
      if (zC < 60) return CC("buildAFactory2Game:durationSeconds", {
        seconds: String(zC)
      });
      const IC = Math.round(zC / 60);
      if (IC < 60) return CC("buildAFactory2Game:durationMinutes", {
        minutes: String(IC)
      });
      const wC = String(Math.floor(IC / 60));
      return IC % 60 === 0 ? CC("buildAFactory2Game:durationWholeHours", {
        hours: wC
      }) : CC("buildAFactory2Game:durationHours", {
        hours: wC,
        minutes: String(IC % 60)
      })
    }
    var Bc = zC(66130),
      Xc = zC(1449);

    function mc(CC, FC) {
      return null !== CC && CC > FC + 1
    }

    function Lc(CC) {
      const FC = 100 * CC;
      return String(FC <= 0 || FC >= 1 ? Math.round(FC) : Math.max(.1, Math.round(10 * FC) / 10))
    }

    function lc(CC) {
      let {
        item: FC,
        amount: zC
      } = CC;
      return (0, Xc.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), zC > 1 && (0, Xc.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", zC]
        })]
      })
    }

    function ec(CC) {
      let {
        label: FC,
        names: zC
      } = CC;
      const [wC, cC] = (0, IC.useState)(!1), gC = zC.join(" / ");
      return (0, Xc.jsxs)(Xc.Fragment, {
        children: [(0, Xc.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: gC,
          "aria-expanded": wC,
          onClick: () => {
            cC(!wC)
          },
          children: FC
        }), wC && (0, Xc.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: gC
        })]
      })
    }

    function sc(CC) {
      let {
        tier: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), {
        key: IC,
        params: wC
      } = NC(FC, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), cC = zC(`buildAFactory2Game:${IC}`, wC);
      return (0, Xc.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Xc.jsx)(mw.d, {
          name: "lock"
        }), cC]
      })
    }
    const jc = (0, IC.createContext)(null);

    function Kc() {
      const {
        t: CC
      } = (0, Xw.D)(), FC = (0, IC.useContext)(jc);
      return (0, IC.useEffect)((() => null === FC || void 0 === FC ? void 0 : FC()), [FC]), (0, Xc.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: CC("buildAFactory2Game:recipeForQuest"),
        "aria-label": CC("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Yc(CC) {
      let {
        title: FC,
        count: zC,
        children: wC,
        startOpen: cC = !0
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), [yC, kC] = (0, IC.useState)((() => cC && !(0, Bc.e)())), [GC, vC] = (0, IC.useState)(0), pC = (0, IC.useCallback)((() => (vC((CC => CC + 1)), () => {
        vC((CC => CC - 1))
      })), []);
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2Recipes", {
          Open: yC
        }),
        children: [(0, Xc.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            kC(!yC)
          },
          "aria-expanded": yC,
          children: [gC("buildAFactory2Game:recipesToggle", {
            title: FC,
            count: String(zC)
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: yC ? "\u25be" : "\u25b8"
          })]
        }), yC && (0, Xc.jsxs)(jc.Provider, {
          value: pC,
          children: [(0, Xc.jsx)("ul", {
            className: "Baf2RecipeList",
            children: wC
          }), GC > 0 && (0, Xc.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Xc.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), gC("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const rc = "buildAFactory2Game:",
      Ac = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);

    function oc(CC) {
      if (Ac.has(CC)) return 1;
      const FC = wC.findIndex((FC => FC.newDeposits.some((FC => {
        let {
          block: zC
        } = FC;
        return zC === CC
      }))));
      return FC < 0 ? 1 : FC + 1
    }
    const Cg = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Fg = {
        "Uranium Grit": cC,
        "Raw Uranium": cC
      };

    function zg(CC) {
      const FC = wC.findIndex((FC => FC.cost.some((FC => FC.item === CC))));
      return FC > cC ? FC : 1
    }

    function Ig(CC) {
      var FC;
      return null !== (FC = Fg[CC]) && void 0 !== FC ? FC : Math.max(vF(CC), Cg[CC] ? vF(Cg[CC]) : 1, zg(CC))
    }

    function wg(CC, FC) {
      return cg(FC) ? Ig(FC) : oc(CC)
    }

    function cg(CC) {
      return CC in Fg || nC(Ig(CC)) > 0
    }

    function gg(CC, FC) {
      return YF(CC, {
        coupled: !1,
        taught: null,
        atomic: yC() && FC >= 11
      }).recipes
    }

    function yg(CC, FC) {
      var zC;
      if (!(CC in EF)) return [];
      const IC = null !== (zC = QF[CC]) && void 0 !== zC ? zC : [],
        wC = new Map;
      for (const gC of gg(CC, FC)) {
        if ((IC.includes(gC) || cg(gC.output) && Ig(gC.output) > vF(CC)) && Ig(gC.output) <= FC) {
          var cC;
          const CC = null !== (cC = wC.get(gC.output)) && void 0 !== cC ? cC : [];
          CC.push(gC.input), wC.set(gC.output, CC)
        }
      }
      return Gg([...wC], (CC => {
        let [FC] = CC;
        return -Ig(FC)
      })).map((CC => {
        let [FC, zC] = CC;
        return {
          output: FC,
          inputs: zC
        }
      }))
    }

    function kg(CC, FC) {
      const zC = MC(CC, FC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nC(CC) > 0);
      return "open" === zC || "locked" === zC
    }

    function Gg(CC, FC) {
      return CC.map(((CC, zC) => ({
        value: CC,
        idx: zC,
        tier: FC(CC)
      }))).sort(((CC, FC) => CC.tier - FC.tier || CC.idx - FC.idx)).map((CC => {
        let {
          value: FC
        } = CC;
        return FC
      }))
    }

    function vg(CC, FC, zC) {
      const IC = MC(CC, FC);
      if ("hidden" === IC || "open" === IC) return null;
      if ("teaser" === IC) return {
        tag: {
          translationKey: `${rc}${zC?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${rc}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const wC = NC(CC, {
          tier: zC ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        cC = NC(CC, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${rc}${wC.key}`,
          params: wC.params
        },
        reason: {
          translationKey: `${rc}${cC.key}`,
          params: cC.params
        }
      }
    }

    function pg(CC, FC) {
      const zC = new Map;
      for (let IC = CC + 1; IC <= wC.length; IC++) {
        const wC = vg(IC, CC, FC);
        if (wC)
          for (const FC of fC(IC).unlocks) zC.set(FC, {
            ...wC,
            stepsAway: IC - CC
          })
      }
      return zC
    }

    function ng(CC) {
      return !xc(CC)
    }

    function Mg(CC) {
      let {
        seconds: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)();
      return (0, Xc.jsx)(Yc, {
        title: zC("buildAFactory2Game:recipesCuts", {
          seconds: FC
        }),
        count: 1,
        children: (0, Xc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Xc.jsx)(lc, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Xc.jsx)(lc, {
            item: "Maple Log",
            amount: 1
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipeName",
            children: zC("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Ng(CC) {
      let {
        fertilised: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)();
      return (0, Xc.jsxs)(Yc, {
        title: zC("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Xc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Xc.jsx)(lc, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Xc.jsx)(lc, {
            item: "Wheat",
            amount: 1
          }), (0, Xc.jsx)(lc, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipeName",
            children: zC("buildAFactory2Game:recipeField")
          })]
        }), (0, Xc.jsxs)("li", {
          className: qw()("Baf2Recipe", {
            InUse: FC
          }),
          children: [(0, Xc.jsx)(lc, {
            item: "Fertiliser",
            amount: 1
          }), (0, Xc.jsx)("span", {
            className: "Baf2RecipeName",
            children: zC("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function ig(CC) {
      let {
        tier: FC,
        seconds: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = PF(FC);
      return (0, Xc.jsx)(Yc, {
        title: IC("buildAFactory2Game:recipesBringsUp", {
          seconds: zC
        }),
        count: wC.length,
        children: wC.map((CC => {
          let {
            item: FC,
            chance: zC
          } = CC;
          return (0, Xc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Xc.jsx)(lc, {
              item: FC,
              amount: 1
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(IC, FC)
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: IC("buildAFactory2Game:recipeChance", {
                percent: Lc(zC)
              })
            })]
          }, FC)
        }))
      })
    }

    function tg(CC) {
      let {
        tier: FC,
        seconds: zC,
        noSeeds: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), cC = Sc(), gC = Qc(FC, IC ? ng : void 0), yC = IC && Qc(FC).length > gC.length, kC = bc(FC);
      return (0, Xc.jsxs)(Yc, {
        title: wC("buildAFactory2Game:recipesRecycles", {
          seconds: zC
        }),
        count: gC.length,
        children: [gC.map((CC => {
          let {
            find: FC,
            chance: zC
          } = CC;
          return (0, Xc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [cC.has(FC.item) && (0, Xc.jsx)(Kc, {}), (0, Xc.jsx)(lc, {
              item: FC.item,
              amount: FC.amount
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(wC, FC.item)
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: wC("buildAFactory2Game:recipeChance", {
                percent: Lc(zC)
              })
            })]
          }, FC.item)
        })), yC && (0, Xc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Xc.jsx)("span", {
            className: "Baf2RecipeName",
            children: wC("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), kC && (0, Xc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Xc.jsx)("span", {
            className: "Baf2RecipeName",
            children: wC("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Jg(CC) {
      let {
        tier: FC,
        seconds: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = Object.entries(ac).filter((CC => {
        let [, {
          item: zC
        }] = CC;
        return kg(Ig(zC), FC, cg(zC))
      }));
      return (0, Xc.jsx)(Yc, {
        title: IC("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: zC
        }),
        count: wC.length,
        children: wC.map((CC => {
          let [FC, {
            item: zC,
            amount: wC
          }] = CC;
          return (0, Xc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Xc.jsx)(lc, {
              item: FC,
              amount: 1
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Xc.jsx)(lc, {
              item: zC,
              amount: wC
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(IC, zC)
            })]
          }, FC)
        }))
      })
    }

    function fg(CC) {
      let {
        tier: FC,
        seconds: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = Sc(), cC = Gg(Object.entries(cz).filter((CC => {
        let [zC, IC] = CC;
        return kg(wg(zC, IC), FC, cg(IC))
      })), (CC => {
        let [FC, zC] = CC;
        return wg(FC, zC)
      }));
      return (0, Xc.jsx)(Yc, {
        title: IC("buildAFactory2Game:recipesDigs", {
          seconds: zC
        }),
        count: cC.length,
        children: cC.map((CC => {
          let [zC, cC] = CC;
          const gC = wg(zC, cC),
            yC = gC > FC ? gC : null,
            kC = gz[zC],
            GC = null === yC && wC.has(cC);
          return (0, Xc.jsxs)("li", {
            className: qw()("Baf2Recipe", {
              Locked: null !== yC,
              Far: mc(yC, FC)
            }),
            children: [GC && (0, Xc.jsx)(Kc, {}), (0, Xc.jsx)(lc, {
              item: zC,
              amount: 1
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Xc.jsx)(lc, {
              item: cC,
              amount: 1
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(IC, cC)
            }), void 0 !== kC && (0, Xc.jsx)("span", {
              className: "Baf2RecipeMore",
              children: IC("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / kC)
              })
            }), null !== yC && (0, Xc.jsx)(sc, {
              tier: yC
            })]
          }, zC)
        }))
      })
    }

    function Ug(CC) {
      var FC;
      let {
        def: zC,
        seconds: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)();
      return (0, Xc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Xc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (FC = zC.fuels) && void 0 !== FC ? FC : []).map((CC => (0, Xc.jsx)(lc, {
            item: CC,
            amount: 1
          }, CC))), (0, Xc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Xc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Xc.jsx)(mw.d, {
              name: "bolt"
            }), wC("buildAFactory2Game:recipePower", {
              power: pF(zC.powerMade),
              seconds: IC
            })]
          })]
        })
      })
    }

    function Sg(CC) {
      let {
        def: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)();
      return (0, Xc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Xc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Xc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Xc.jsx)(mw.d, {
              name: "bolt"
            }), zC("buildAFactory2Game:recipeMixer", {
              cryo: qc((0, nF.G)(FC, FC.cryoMade), "")
            })]
          })
        })
      })
    }

    function Pg(CC) {
      let {
        def: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)();
      return (0, Xc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Xc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Xc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Xc.jsx)(mw.d, {
              name: "bolt"
            }), zC("buildAFactory2Game:recipeCondenser", {
              power: qc((0, nF.G)(FC, FC.powerPerOp), ""),
              water: qc((0, nF.G)(FC, FC.fluidMade), "")
            })]
          })
        })
      })
    }

    function Wg(CC) {
      const FC = new Map;
      for (const wC of CC) {
        var zC, IC;
        const CC = [wC.output, wC.outputAmount, wC.inputAmount, null === (zC = wC.bonus) || void 0 === zC ? void 0 : zC.item, null === (IC = wC.bonus) || void 0 === IC ? void 0 : IC.chance].join("|"),
          cC = FC.get(CC);
        cC ? cC.inputs.push(wC.input) : FC.set(CC, {
          inputs: [wC.input],
          inputAmount: wC.inputAmount,
          output: wC.output,
          outputAmount: wC.outputAmount,
          bonus: wC.bonus
        })
      }
      return [...FC.values()]
    }

    function Vg(CC) {
      let {
        kind: FC,
        def: zC,
        input: IC,
        tier: wC,
        noSeeds: cC = !1
      } = CC;
      const gC = String(zC.opMs / 1e3);
      return Fz(zC) ? (0, Xc.jsx)(Mg, {
        seconds: gC
      }) : zC.field ? (0, Xc.jsx)(Ng, {
        fertilised: null !== IC
      }) : zC.table ? (0, Xc.jsx)(ig, {
        tier: wC,
        seconds: gC
      }) : zC.recycles ? (0, Xc.jsxs)(Xc.Fragment, {
        children: [(0, Xc.jsx)(tg, {
          tier: wC,
          seconds: gC,
          noSeeds: cC
        }), (0, Xc.jsx)(Jg, {
          tier: wC,
          seconds: gC
        })]
      }) : Cz(zC) ? (0, Xc.jsx)(fg, {
        tier: wC,
        seconds: gC
      }) : void 0 !== zC.fluidMade ? (0, Xc.jsx)(Pg, {
        def: zC
      }) : void 0 !== zC.cryoMade ? (0, Xc.jsx)(Sg, {
        def: zC
      }) : void 0 !== zC.powerMade ? (0, Xc.jsx)(Ug, {
        def: zC,
        seconds: gC
      }) : (0, Xc.jsx)(ag, {
        kind: FC,
        input: IC,
        tier: wC,
        seconds: gC
      })
    }

    function ag(CC) {
      let {
        kind: FC,
        input: zC,
        tier: IC,
        seconds: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), gC = Sc(), yC = Gg(Wg(gg(FC, IC).filter(vz)), (CC => Ig(CC.output))).filter((CC => kg(Ig(CC.output), IC, cg(CC.output))));
      return (0, Xc.jsx)(Yc, {
        title: cC("buildAFactory2Game:recipesEach", {
          seconds: wC
        }),
        count: yC.length,
        children: yC.map((CC => {
          const FC = null !== zC && CC.inputs.includes(zC),
            wC = CC.inputs.length > 3 ? [FC ? zC : CC.inputs[0]] : CC.inputs,
            yC = Ig(CC.output) > IC ? Ig(CC.output) : null,
            kC = null === yC && gC.has(CC.output);
          return (0, Xc.jsxs)("li", {
            className: qw()("Baf2Recipe", {
              InUse: FC,
              Locked: null !== yC,
              Far: mc(yC, IC)
            }),
            children: [kC && (0, Xc.jsx)(Kc, {}), wC.map(((FC, zC) => (0, Xc.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [zC > 0 && (0, Xc.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Xc.jsx)(lc, {
                item: FC,
                amount: CC.inputAmount
              })]
            }, FC))), wC.length < CC.inputs.length && (0, Xc.jsx)(ec, {
              label: cC("buildAFactory2Game:recipeMore", {
                count: String(CC.inputs.length - wC.length)
              }),
              names: CC.inputs.filter((CC => !wC.includes(CC))).map((CC => (0, Pc.h)(cC, CC)))
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Xc.jsx)(lc, {
              item: CC.output,
              amount: CC.outputAmount
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(cC, CC.output)
            }), CC.bonus && (0, Xc.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [cC("buildAFactory2Game:recipeBonus", {
                percent: Lc(CC.bonus.chance)
              }), (0, Xc.jsx)(lc, {
                item: CC.bonus.item,
                amount: 1
              })]
            }), null !== yC && (0, Xc.jsx)(sc, {
              tier: yC
            })]
          }, `${CC.output}|${CC.inputs[0]}`)
        }))
      })
    }

    function Hg(CC) {
      let {
        taught: FC,
        tier: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = Sc(), cC = Gg(Object.values(jF), (CC => CC.tier)).filter((CC => kg(CC.tier, zC)));
      return (0, Xc.jsx)(Yc, {
        title: IC("buildAFactory2Game:benchCanMake"),
        count: cC.length,
        startOpen: !1,
        children: cC.map((CC => {
          const cC = CC.tier > zC,
            gC = !cC && wC.has(CC.output);
          return (0, Xc.jsxs)("li", {
            className: qw()("Baf2Recipe", {
              InUse: CC.output === FC,
              Locked: cC,
              Far: mc(cC ? CC.tier : null, zC)
            }),
            children: [gC && (0, Xc.jsx)(Kc, {}), (0, Xc.jsx)(lc, {
              item: CC.output,
              amount: CC.outputAmount
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(IC, CC.output)
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), CC.inputs.map((CC => (0, Xc.jsx)(lc, {
              item: CC.item,
              amount: CC.amount
            }, CC.item))), cC && (0, Xc.jsx)(sc, {
              tier: CC.tier
            })]
          }, CC.output)
        }))
      })
    }
    var Rg, Og, bg, xg, Zg;
    const Eg = EF.Generator,
      Qg = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Dg = 1e3 * (null !== (Rg = Eg.powerMade) && void 0 !== Rg ? Rg : 0) / Eg.opMs,
      ug = Math.min(...(null !== (Og = Eg.fuels) && void 0 !== Og ? Og : []).map((CC => wz[CC]))) / 1e3,
      qg = EF["Volt Engine"],
      dg = 1e3 * (null !== (bg = qg.powerMade) && void 0 !== bg ? bg : 0) / qg.opMs,
      hg = wz[null !== (xg = null === (Zg = qg.fuels) || void 0 === Zg ? void 0 : Zg[0]) && void 0 !== xg ? xg : ""] / 1e3;

    function Tg(CC) {
      let {
        item: FC,
        label: zC,
        value: IC,
        note: wC,
        dim: cC
      } = CC;
      return (0, Xc.jsxs)("li", {
        className: qw()("Baf2PowerRow", {
          Dim: cC
        }),
        children: [(0, Xc.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Xc.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Xc.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: zC
          }), wC && (0, Xc.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: wC
          })]
        }), (0, Xc.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: IC
        })]
      })
    }

    function Bg(CC, FC, zC, IC) {
      var wC;
      const cC = void 0 === IC ? EF[CC] : cF(EF[CC], IC),
        gC = FC && cC.couplable ? BF(cC, zC) : cC;
      return 1e3 * (null !== (wC = gC.powerPerOp) && void 0 !== wC ? wC : 0) / gC.opMs
    }

    function Xg(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC;
      let {
        message: GC
      } = CC;
      const {
        t: vC
      } = (0, Xw.D)(), pC = (CC, FC) => vC("buildAFactory2Game:powerPerSecond", {
        rate: qc(CC, FC)
      }), [nC, MC] = GC.baf2PowerGenerators, NC = GC.baf2PowerGeneratorFuel, iC = GC.baf2PowerSunPanels, tC = null !== (FC = GC.baf2PowerSunShare) && void 0 !== FC ? FC : 1, JC = GC.baf2PowerVaults, fC = GC.baf2PowerUsers, [UC, SC] = null !== (zC = GC.baf2PowerEngines) && void 0 !== zC ? zC : [0, 0], PC = null !== (IC = GC.baf2PowerEngineCells) && void 0 !== IC ? IC : 0, WC = null !== (wC = GC.baf2PowerPads) && void 0 !== wC ? wC : 0, VC = null !== (cC = GC.baf2PowerCharge) && void 0 !== cC ? cC : 0, [aC, HC] = null !== (gC = GC.baf2PowerReactors) && void 0 !== gC ? gC : [0, 0], [RC, OC] = null !== (yC = GC.baf2PowerBatteries) && void 0 !== yC ? yC : [0, 0];
      let bC = vC("buildAFactory2Game:powerEngineCells", {
        amount: String(PC)
      });
      PC > 0 && SC > 0 && (bC = vC("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(PC),
        time: Tc(vC, PC * hg / SC)
      }));
      let xC = vC("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(NC)
      });
      NC > 0 && MC > 0 && (xC = vC("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(NC),
        time: Tc(vC, NC * ug / MC)
      }));
      const ZC = nC + UC + iC + aC;
      return (0, Xc.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Xc.jsxs)("section", {
          children: [(0, Xc.jsxs)("h3", {
            children: [vC("buildAFactory2Game:powerMaking"), (0, Xc.jsx)("span", {
              children: pC(GC.baf2PowerMadePerS, "+")
            })]
          }), (0, Xc.jsxs)("ul", {
            children: [0 === ZC && (0, Xc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: vC("buildAFactory2Game:powerNoMakers")
            }), nC > 0 && (0, Xc.jsx)(Tg, {
              item: "Generator",
              label: `${(0,Pc.h)(vC,"Generator")} \xd7${nC}`,
              note: `${vC("buildAFactory2Game:powerRunning",{amount:String(MC)})} \xb7 ${xC}`,
              value: pC(MC * Dg, "+"),
              dim: 0 === MC
            }), UC > 0 && (0, Xc.jsx)(Tg, {
              item: "Volt Engine",
              label: `${(0,Pc.h)(vC,"Volt Engine")} \xd7${UC}`,
              note: `${vC("buildAFactory2Game:powerRunning",{amount:String(SC)})} \xb7 ${bC}`,
              value: pC(SC * dg, "+"),
              dim: 0 === SC
            }), iC > 0 && (0, Xc.jsx)(Tg, {
              item: "Solar Panel",
              label: `${(0,Pc.h)(vC,"Solar Panel")} \xd7${iC}`,
              note: vC(tC < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: pC(4 * iC * tC, "+")
            }), aC > 0 && (0, Xc.jsx)(Tg, {
              item: "Reactor Frame",
              label: `${vC("buildAFactory2Game:powerReactors")} \xd7${aC}`,
              note: vC("buildAFactory2Game:powerRunning", {
                amount: String(HC)
              }),
              value: pC(null !== (kC = GC.baf2PowerReactorPerS) && void 0 !== kC ? kC : 0, "+"),
              dim: 0 === HC
            })]
          })]
        }), (0, Xc.jsxs)("section", {
          children: [(0, Xc.jsxs)("h3", {
            children: [vC("buildAFactory2Game:powerStorage"), (0, Xc.jsx)("span", {
              children: pF(GC.baf2PowerCap)
            })]
          }), (JC > 0 || RC > 0) && (0, Xc.jsxs)("ul", {
            children: [JC > 0 && (0, Xc.jsx)(Tg, {
              item: "Charge Vault",
              label: `${(0,Pc.h)(vC,"Charge Vault")} \xd7${JC}`,
              value: `+${pF(8e3*JC)}`
            }), RC > 0 && (0, Xc.jsx)(Tg, {
              item: "Battery Cell",
              label: `${vC("buildAFactory2Game:powerBatteries")} \xd7${RC}`,
              value: `+${pF(OC)}`
            })]
          })]
        }), (0, Xc.jsxs)("section", {
          children: [(0, Xc.jsxs)("h3", {
            children: [vC("buildAFactory2Game:powerUsing"), (0, Xc.jsx)("span", {
              children: pC(GC.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Xc.jsxs)("ul", {
            children: [0 === fC.length && 0 === WC && 0 === VC && (0, Xc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: vC("buildAFactory2Game:powerNoUsers")
            }), fC.map((CC => {
              let [FC, zC, IC, wC, cC = 1, gC] = CC, yC = zC ? vC(Qg[cC - 1], {
                name: (0, Pc.h)(vC, FC)
              }) : (0, Pc.h)(vC, FC);
              return void 0 !== gC && (yC = vC("buildAFactory2Game:powerFarmName", {
                name: yC,
                mob: vC(CF(gC))
              })), (0, Xc.jsx)(Tg, {
                item: FC,
                label: `${yC} \xd7${IC}`,
                note: vC("buildAFactory2Game:powerRunning", {
                  amount: String(wC)
                }),
                value: wC > 0 ? pC(wC * Bg(FC, zC, cC, gC), "\u2212") : vC("buildAFactory2Game:powerIdle"),
                dim: 0 === wC
              }, `${FC}|${zC}|${cC}|${gC}`)
            })), WC > 0 && (0, Xc.jsx)(Tg, {
              item: "Charging Pad",
              label: `${(0,Pc.h)(vC,"Charging Pad")} \xd7${WC}`,
              value: vC("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), VC > 0 && (0, Xc.jsx)(Tg, {
              item: "Homestead Core",
              label: vC("buildAFactory2Game:powerCharge"),
              value: pC(VC, "\u2212")
            }), GC.baf2PowerStarved > 0 && (0, Xc.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Xc.jsx)(mw.d, {
                name: "triangle-exclamation"
              }), vC("buildAFactory2Game:powerStarved", {
                amount: String(GC.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var mg = zC(7836),
      Lg = zC(1992),
      lg = zC(3981);
    class eg extends lg.e {}

    function sg(CC, FC) {
      const zC = () => {
          const zC = CC.get();
          if (!zC || !FC) return zC;
          const [IC, wC, cC] = zC.baf2PowerAt;
          return IC === FC[0] && wC === FC[1] && cC === FC[2] ? zC : null
        },
        [wC, cC] = (0, IC.useState)(zC);
      return (0, IC.useEffect)((() => (cC(zC()), CC.subscribe((() => {
        cC(zC())
      })))), [CC, ...null !== FC && void 0 !== FC ? FC : []]), wC
    }

    function jg(CC) {
      return {
        stored: CC.baf2PowerStored,
        cap: CC.baf2PowerCap,
        madePerS: CC.baf2PowerMadePerS,
        usedPerS: CC.baf2PowerUsedPerS
      }
    }

    function Kg(CC, FC) {
      let {
        stored: zC,
        cap: IC,
        madePerS: wC,
        usedPerS: cC
      } = FC;
      const gC = wC - cC;
      return zC >= IC ? {
        text: CC("buildAFactory2Game:powerFull"),
        draining: !1
      } : gC > .05 ? {
        text: CC("buildAFactory2Game:powerFullIn", {
          time: Tc(CC, (IC - zC) / gC)
        }),
        draining: !1
      } : gC < -.05 ? {
        text: CC("buildAFactory2Game:powerEmptyIn", {
          time: Tc(CC, zC / -gC)
        }),
        draining: !0
      } : {
        text: CC("buildAFactory2Game:powerSteady"),
        draining: !1
      }
    }

    function Yg(CC) {
      let {
        stored: FC,
        cap: zC
      } = CC;
      return (0, Xc.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Xc.jsx)("div", {
          style: {
            width: `${Math.min(100,100*FC/Math.max(1,zC))}%`
          }
        })
      })
    }

    function rg(CC) {
      let {
        figures: FC,
        labelled: zC = !1
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = FC.madePerS - FC.usedPerS, {
        text: cC,
        draining: gC
      } = Kg(IC, FC);
      return (0, Xc.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Xc.jsx)(Yg, {
          stored: FC.stored,
          cap: FC.cap
        }), (0, Xc.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Xc.jsx)("span", {
            children: IC(zC ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: pF(FC.stored),
              cap: pF(FC.cap)
            })
          }), (0, Xc.jsxs)("span", {
            className: qw()("Baf2PowerNet", {
              Draining: gC
            }),
            children: [IC("buildAFactory2Game:powerPerSecond", {
              rate: qc(Math.abs(wC), wC < 0 ? "\u2212" : "+")
            }), " \xb7 ", cC]
          })]
        })]
      })
    }

    function Ag(CC) {
      let {
        stored: FC,
        cap: zC,
        rates: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)();
      return IC ? (0, Xc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Xc.jsx)(rg, {
          figures: {
            stored: FC,
            cap: zC,
            madePerS: IC[0],
            usedPerS: IC[1]
          },
          labelled: !0
        })
      }) : (0, Xc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Xc.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Xc.jsx)(Yg, {
            stored: FC,
            cap: zC
          }), (0, Xc.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Xc.jsx)("span", {
              children: wC("buildAFactory2Game:powerStoredLabelled", {
                stored: pF(FC),
                cap: pF(zC)
              })
            })
          })]
        })
      })
    }

    function og(CC) {
      let {
        store: FC,
        close: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = sg(FC);
      return (0, Xc.jsx)(mg.e, {
        close: zC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2PowerTitle",
                children: IC("buildAFactory2Game:powerTitle")
              }), (0, Xc.jsx)("p", {
                children: IC("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Xc.jsx)(Lg.m, {
              onClick: zC
            })]
          }), wC && (0, Xc.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Xc.jsx)(rg, {
              figures: jg(wC)
            }), (0, Xc.jsx)(Xg, {
              message: wC
            })]
          })]
        })
      })
    }

    function Cy(CC) {
      var FC;
      let {
        kind: zC,
        def: wC,
        Jg: cC,
        power: gC,
        stored: yC,
        cap: kC
      } = CC;
      const {
        t: GC
      } = (0, Xw.D)(), vC = sg(gC, cC), [pC, nC] = (0, IC.useState)(!1);
      return (0, Xc.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Xc.jsx)(Vg, {
          kind: zC,
          def: wC,
          input: null,
          tier: null !== (FC = null === vC || void 0 === vC ? void 0 : vC.baf2PowerTier) && void 0 !== FC ? FC : 1
        }), (0, Xc.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: GC("buildAFactory2Game:powerTitle")
        }), vC && (0, Xc.jsx)(rg, {
          figures: jg(vC)
        }), !vC && (0, Xc.jsx)(Ag, {
          stored: yC,
          cap: kC,
          rates: null
        }), vC && (0, Xc.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            nC(!pC)
          },
          "aria-expanded": pC,
          children: GC(pC ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), vC && pC && (0, Xc.jsx)(Xg, {
          message: vC
        })]
      })
    }
    class Fy {
      constructor(CC) {
        this.sendMessageToServer = CC, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(CC, FC) {
        this.sendMessageToServer(CC, FC)
      }
      sendIslandEdit(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = zC, this.send(CC, FC), this.islandEdits.count
      }
      syncIslandEdits(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: zC
        } = this, IC = FC - zC.lastAtMs < Yw.d;
        zC.count = IC ? Math.max(zC.count, CC) : CC
      }
    }
    const zy = (0, IC.createContext)(null);

    function Iy() {
      const CC = (0, IC.useContext)(zy);
      if (!CC) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return CC
    }

    function wy(CC, FC) {
      return null !== FC && void 0 !== FC ? FC : 1 === CC
    }

    function cy(CC, FC) {
      return CC.every((CC => {
        var zC;
        let [IC, , wC] = CC;
        return !wy(wC, null === (zC = FC.get(IC)) || void 0 === zC ? void 0 : zC.Kp)
      }))
    }

    function gy(CC, FC, zC) {
      return null === CC || null === FC || cy(FC, zC) ? 0 : rC[KC[CC]]
    }

    function yy(CC, FC) {
      let zC = null;
      for (const {
          atMs: IC
        }
        of CC.values()) zC = null === zC ? IC : Math.min(zC, IC);
      return null === zC ? null : zC + FC
    }

    function ky(CC, FC, zC) {
      if (0 === CC.size) return CC;
      const IC = new Map(CC);
      for (const [wC, cC] of CC) {
        const CC = FC.find((CC => {
          let [FC] = CC;
          return FC === wC
        }));
        (!CC || cC.Kp === (1 === CC[2]) || cC.atMs < zC) && IC.delete(wC)
      }
      return IC
    }

    function Gy(CC) {
      var FC;
      let {
        Jg: zC,
        input: wC,
        drops: cC,
        seconds: gC
      } = CC;
      const {
        t: yC
      } = (0, Xw.D)(), kC = Iy(), [GC, vC] = (0, IC.useState)(new Map);
      (0, IC.useEffect)((() => {
        cC && vC((CC => ky(CC, cC, Date.now() - Yw.d)))
      }), [cC]), (0, IC.useEffect)((() => {
        const CC = yy(GC, Yw.d);
        if (null === CC || !cC) return;
        const FC = setTimeout((() => {
          vC((CC => ky(CC, cC, Date.now() - Yw.d)))
        }), Math.max(0, CC - Date.now()) + 1);
        return () => {
          clearTimeout(FC)
        }
      }), [GC, cC]);
      const pC = FF(wC),
        nC = null !== pC && null !== cC && cy(cC, GC),
        MC = gy(pC, cC, GC);
      return (0, Xc.jsxs)(Yc, {
        title: yC("buildAFactory2Game:farmDropsTitle", {
          seconds: gC
        }),
        count: null !== (FC = null === cC || void 0 === cC ? void 0 : cC.length) && void 0 !== FC ? FC : 0,
        children: [MC > 0 && (0, Xc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: yC("buildAFactory2Game:farmDropsPower", {
            power: String(MC)
          })
        }), (null === pC || !cC) && (0, Xc.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: yC("buildAFactory2Game:farmDropsEmpty")
        }), nC && (0, Xc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: yC("buildAFactory2Game:farmDropsAllVoided")
        }), null !== pC && (null === cC || void 0 === cC ? void 0 : cC.map((CC => {
          var FC;
          let [IC, wC, cC] = CC;
          const gC = wC < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            pC = wy(cC, null === (FC = GC.get(IC)) || void 0 === FC ? void 0 : FC.Kp);
          return (0, Xc.jsxs)("li", {
            className: qw()("Baf2Recipe Baf2FarmDrop", {
              Voided: !pC
            }),
            children: [(0, Xc.jsx)(lc, {
              item: IC,
              amount: 1
            }), (0, Xc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Pc.h)(yC, IC)
            }), (0, Xc.jsx)("span", {
              className: "Baf2FarmRate",
              children: yC(gC, {
                amount: String(wC)
              })
            }), (0, Xc.jsx)("button", {
              type: "button",
              className: qw()("Baf2FarmToggle SmallTextBold", {
                Kept: pC
              }),
              "aria-pressed": pC,
              onClick: () => {
                vC(new Map(GC).set(IC, {
                  Kp: !pC,
                  atMs: Date.now()
                })), kC.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [zC[0], zC[1], zC[2]],
                  baf2FarmVoidItem: IC
                })
              },
              children: yC(pC ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, IC)
        })))]
      })
    }
    var vy;
    const py = String(null !== (vy = EF.Synthesizer.waterPerOp) && void 0 !== vy ? vy : 0);

    function ny(CC) {
      let {
        Jg: FC,
        taught: zC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), cC = Iy(), [gC, yC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        null !== gC && zC === gC && yC(null)
      }), [gC, zC]);
      const kC = null !== gC && void 0 !== gC ? gC : zC;
      let GC = wC("buildAFactory2Game:synthPick");
      return null !== kC && (GC = wC("buildAFactory2Game:synthGrows", {
        name: (0, Pc.h)(wC, kC),
        input: (0, Pc.h)(wC, WF),
        water: py
      })), (0, Xc.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Xc.jsx)("div", {
          className: qw()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === kC
          }),
          children: GC
        }), (0, Xc.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: VF.map(((CC, zC) => {
            const IC = (0, Pc.h)(wC, CC),
              gC = CC === kC;
            return (0, Xc.jsx)("li", {
              children: (0, Xc.jsx)("button", {
                type: "button",
                className: qw()("Baf2SynthTile", {
                  Selected: gC
                }),
                title: IC,
                "aria-label": IC,
                "aria-pressed": gC,
                onClick: () => {
                  gC || (yC(CC), cC.send("baf2Synth", {
                    baf2SynthAt: [FC[0], FC[1], FC[2]],
                    baf2SynthChoice: zC
                  }))
                },
                children: (0, Xc.jsx)(Lw.b, {
                  itemName: CC,
                  amount: 0
                })
              })
            }, CC)
          }))
        })]
      })
    }
    const My = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function Ny(CC) {
      let {
        kind: FC,
        tier: zC,
        coupled: IC,
        level: wC,
        slot: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = vF(DF);
      if (!IC && null !== zC && zC < yC) return (0, Xc.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Xc.jsx)(mw.d, {
            name: "lock"
          })
        }), (0, Xc.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: gC("buildAFactory2Game:upgradeLocked")
        }), (0, Xc.jsx)("span", {
          className: "Baf2TierTag",
          children: gC("buildAFactory2Game:tierTag", {
            tier: String(yC)
          })
        })]
      });
      const kC = iy(FC, zC),
        GC = gC(IC ? My[wC - 1] : kC.emptyKey),
        vC = null !== zC ? Jy(FC, zC, IC, wC) : null;
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2UpgradeSocket", {
          Fitted: IC
        }),
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [IC && cC, !IC && (0, Xc.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Xc.jsx)(Lw.b, {
              itemName: kC.item,
              amount: 0
            })
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Xc.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: gC("buildAFactory2Game:upgradeTitle")
          }), (0, Xc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: GC
          }), IC && wC >= 2 && "Crusher" === FC && (0, Xc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: gC("buildAFactory2Game:couplerCrusherHint")
          }), vC && null !== zC && zC < vC.tier && (0, Xc.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Xc.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Xc.jsx)(mw.d, {
                name: "lock"
              })
            }), gC(vC.lockedKey), (0, Xc.jsx)("span", {
              className: "Baf2TierTag",
              children: gC("buildAFactory2Game:tierTag", {
                tier: String(vC.tier)
              })
            })]
          }), vC && null !== zC && zC >= vC.tier && (0, Xc.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: gC(vC.nextKey)
          })]
        })]
      })
    }

    function iy(CC, FC) {
      if (yC() && "Crusher" !== CC && null !== FC) {
        if (ty(qF, FC)) return {
          item: qF,
          emptyKey: "buildAFactory2Game:upgradeEmptyNova"
        };
        if (ty(uF, FC)) return {
          item: uF,
          emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
        }
      }
      return {
        item: DF,
        emptyKey: "buildAFactory2Game:upgradeEmpty"
      }
    }

    function ty(CC, FC) {
      const zC = vF(CC);
      return zC > 1 && FC >= zC
    }

    function Jy(CC, FC, zC, IC) {
      if (!yC() || !zC || "Crusher" === CC || FC < 10) return null;
      const wC = vF(qF);
      if (IC < 3 && wC > 1 && (2 === IC || FC >= wC)) return {
        tier: wC,
        lockedKey: "buildAFactory2Game:upgradeNovaLocked",
        nextKey: "buildAFactory2Game:upgradeNovaNext"
      };
      const cC = vF(uF);
      return 1 === IC && cC > 1 ? {
        tier: cC,
        lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
        nextKey: "buildAFactory2Game:upgradeAdvancedNext"
      } : null
    }
    var fy = zC(10675);
    const Uy = (0, nF.G)(EF.Condenser, EF.Condenser.fluidMade),
      Sy = .05;

    function Py(CC, FC) {
      const zC = FC - CC;
      return zC <= Sy ? null : Math.ceil(zC / Uy)
    }
    class Wy extends lg.e {}

    function Vy(CC) {
      return qc(CC, "")
    }

    function ay(CC, FC, zC) {
      return CC(FC ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: zC
      })
    }

    function Hy(CC, FC, zC, IC) {
      return zC <= Sy && IC <= Sy ? null : IC <= Sy || zC <= Sy ? ay(CC, FC, IC <= Sy ? qc(zC, "+") : qc(IC, "\u2212")) : CC(FC ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Vy(zC),
        used: Vy(IC)
      })
    }

    function Ry(CC, FC, zC, IC) {
      return zC <= 0 ? CC("buildAFactory2Game:waterNoStorage") : FC >= zC ? CC("buildAFactory2Game:powerFull") : IC > Sy ? CC("buildAFactory2Game:powerFullIn", {
        time: Tc(CC, (zC - FC) / IC)
      }) : IC < -.05 ? FC <= 0 ? CC("buildAFactory2Game:waterEmpty") : CC("buildAFactory2Game:powerEmptyIn", {
        time: Tc(CC, FC / -IC)
      }) : CC("buildAFactory2Game:powerSteady")
    }

    function Oy(CC, FC) {
      return Math.min(100, 100 * CC / Math.max(1, FC))
    }

    function by(CC) {
      let {
        stored: FC,
        cap: zC,
        netPerS: IC,
        rates: wC,
        cryo: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = Ry(gC, FC, zC, IC), kC = zC > 0 && FC < zC && Math.abs(IC) <= Sy, GC = gC(cC ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), vC = null !== wC ? `${wC} \xb7 ${yC}` : kC ? GC : `${GC} \xb7 ${yC}`;
      return (0, Xc.jsxs)(Xc.Fragment, {
        children: [(0, Xc.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Xc.jsx)("div", {
            style: {
              width: `${Oy(FC,zC)}%`
            }
          })
        }), (0, Xc.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Xc.jsx)("span", {
            children: zC > 0 && gC("buildAFactory2Game:powerStored", {
              stored: (0, nF.T)(FC),
              cap: (0, nF.T)(zC)
            })
          }), (0, Xc.jsx)("span", {
            className: qw()("Baf2WaterNet", {
              Draining: IC < -.05
            }),
            children: vC
          })]
        })]
      })
    }

    function xy(CC) {
      let {
        water: FC,
        at: zC,
        side: IC = null
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), cC = Iy(), [gC, yC, kC] = FC;
      return (0, Xc.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Xc.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: wC(null === IC ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${IC}`)
          }), (0, Xc.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              cC.send(nF.B, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [zC[0], zC[1], zC[2]],
                baf2WaterOpenCryo: "cryoOut" === IC
              })
            },
            children: wC("buildAFactory2Game:waterDetails")
          })]
        }), (0, Xc.jsx)(by, {
          stored: gC,
          cap: yC,
          netPerS: kC,
          rates: ay(wC, "cryoOut" === IC, qc(Math.abs(kC), kC < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === IC
        })]
      })
    }

    function Zy(CC, FC) {
      var zC, IC, wC;
      const cC = !0 === FC.baf2WaterCryo,
        gC = null !== (zC = null === (IC = FC.baf2WaterMakers.find((CC => CC[0] === (cC ? nF.d : "Condenser")))) || void 0 === IC ? void 0 : IC[1]) && void 0 !== zC ? zC : 0,
        yC = [],
        kC = (FC, zC, IC) => {
          FC > 0 && yC.push(CC(1 === FC ? zC : IC, {
            count: String(FC)
          }))
        };
      return cC ? kC(gC, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : kC(gC, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), kC(null !== (wC = FC.baf2WaterPipes) && void 0 !== wC ? wC : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), kC(FC.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), yC.join(" \xb7 ")
    }

    function Ey(CC, FC) {
      const zC = EF[nF.d];
      switch (FC.baf2WaterThis) {
        case "pipe":
          return {
            text: CC("buildAFactory2Game:cryoThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
          };
        case "mixerNoInput":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
          };
        case "mixerBadInput":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
          };
        case "mixerNoWater":
          return {
            text: CC("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
          };
        case "condenser": {
          var IC;
          const [wC, cC] = null !== (IC = FC.baf2WaterThisRates) && void 0 !== IC ? IC : [(0, nF.G)(zC, zC.cryoMade), (0, nF.G)(zC, zC.powerPerOp)];
          return !0 === FC.baf2WaterDriven ? {
            text: CC("buildAFactory2Game:cryoThisMixerDriven", {
              rate: Vy(wC)
            }),
            bad: !1
          } : {
            text: CC("buildAFactory2Game:cryoThisMixer", {
              rate: Vy(wC),
              power: Vy(cC)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: CC("buildAFactory2Game:cryoThisUser"), bad: !1
          }
      }
    }

    function Qy(CC, FC) {
      if (!0 === FC.baf2WaterCryo) return Ey(CC, FC);
      const zC = !0 === FC.baf2WaterDriven,
        IC = EF.Condenser;
      switch (FC.baf2WaterThis) {
        case "pipe":
          return {
            text: CC("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: CC("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: CC("buildAFactory2Game:waterThisTank", {
              tank: (0, nF.T)(nF.t),
              cap: (0, nF.T)(FC.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var wC;
          const [cC, gC] = null !== (wC = FC.baf2WaterThisRates) && void 0 !== wC ? wC : [Uy, (0, nF.G)(IC, IC.powerPerOp)];
          return zC ? {
            text: CC("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Vy(cC)
            }),
            bad: !1
          } : {
            text: CC("buildAFactory2Game:waterThisCondenser", {
              rate: Vy(cC),
              power: Vy(gC)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: CC("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Dy(CC, FC) {
      const zC = FC.baf2WaterMakers.some((CC => !0 === CC[5]));
      if (!0 === FC.baf2WaterCryo) {
        const IC = FC.baf2WaterUsedPerS - FC.baf2WaterMadePerS,
          wC = zC || IC <= Sy ? 0 : (0, nF.E)(IC);
        return 0 === wC ? null : wC > 1 ? CC("buildAFactory2Game:cryoNextMixers", {
          mixers: String(wC)
        }) : CC("buildAFactory2Game:cryoNextOne")
      }
      const IC = zC ? null : Py(FC.baf2WaterMadePerS, FC.baf2WaterUsedPerS);
      return null === IC ? null : IC > 1 ? CC("buildAFactory2Game:waterNextCondensers", {
        condensers: String(IC)
      }) : CC("buildAFactory2Game:waterNextOne")
    }

    function uy(CC) {
      let {
        item: FC,
        label: zC,
        note: IC,
        value: wC,
        dim: cC,
        bad: gC
      } = CC;
      return (0, Xc.jsxs)("li", {
        className: qw()("Baf2WaterRow", {
          Dim: cC,
          Bad: gC
        }),
        children: [(0, Xc.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Xc.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Xc.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: zC
          }), IC && (0, Xc.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: IC
          })]
        }), (0, Xc.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: wC
        })]
      })
    }

    function qy(CC) {
      return fy.g[CC] ? CC : "Reactor Port"
    }

    function dy(CC) {
      let {
        message: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), IC = !0 === FC.baf2WaterCryo, wC = (CC, FC) => ay(zC, IC, qc(CC, FC));
      return (0, Xc.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Xc.jsxs)("section", {
          children: [(0, Xc.jsxs)("h3", {
            children: [zC("buildAFactory2Game:waterMakes"), (0, Xc.jsx)("span", {
              children: wC(FC.baf2WaterMadePerS, "+")
            })]
          }), (0, Xc.jsxs)("ul", {
            children: [0 === FC.baf2WaterMakers.length && (0, Xc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: zC(IC ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), FC.baf2WaterMakers.map((CC => {
              let [FC, IC, cC, gC, yC, kC] = CC;
              const GC = zC("buildAFactory2Game:powerRunning", {
                amount: String(cC)
              });
              let vC = yC > 0 ? zC("buildAFactory2Game:waterMakerPower", {
                running: GC,
                power: Vy(yC)
              }) : GC;
              return kC && (vC = zC(0 === cC && gC <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Xc.jsx)(uy, {
                item: FC,
                label: `${(0,Pc.h)(zC,FC)} \xd7${IC}`,
                note: vC,
                value: cC > 0 || kC && gC > 0 ? wC(gC, "+") : zC("buildAFactory2Game:powerIdle"),
                dim: 0 === cC && !kC,
                bad: kC
              }, FC)
            }))]
          })]
        }), (0, Xc.jsxs)("section", {
          children: [(0, Xc.jsxs)("h3", {
            children: [zC("buildAFactory2Game:waterUses"), (0, Xc.jsx)("span", {
              children: wC(FC.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Xc.jsxs)("ul", {
            children: [0 === FC.baf2WaterUsers.length && (0, Xc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: zC(IC ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), FC.baf2WaterUsers.map((CC => {
              let [FC, IC, cC, gC] = CC;
              const yC = fy.g[FC] ? (0, Pc.h)(zC, FC) : FC;
              return (0, Xc.jsx)(uy, {
                item: qy(FC),
                label: IC > 1 ? `${yC} \xd7${IC}` : yC,
                note: gC ? zC("buildAFactory2Game:waterPortFirst") : void 0,
                value: cC > 0 ? wC(cC, "\u2212") : zC("buildAFactory2Game:powerIdle"),
                dim: 0 === cC
              }, FC)
            }))]
          })]
        })]
      })
    }

    function hy(CC) {
      var FC, zC, IC, wC, cC;
      let {
        store: gC,
        close: yC
      } = CC;
      const {
        t: kC
      } = (0, Xw.D)(), GC = (0, lg.f)(gC), vC = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterStored) && void 0 !== FC ? FC : 0, pC = null !== (zC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterCap) && void 0 !== zC ? zC : 0, nC = null !== (IC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterMadePerS) && void 0 !== IC ? IC : 0, MC = null !== (wC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterUsedPerS) && void 0 !== wC ? wC : 0, NC = null !== (cC = null === GC || void 0 === GC ? void 0 : GC.baf2WaterNetPerS) && void 0 !== cC ? cC : nC - MC, iC = GC && Qy(kC, GC), tC = GC && Dy(kC, GC), JC = !0 === (null === GC || void 0 === GC ? void 0 : GC.baf2WaterCryo);
      return (0, Xc.jsx)(mg.e, {
        close: yC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== GC && pC <= 0 ? (0, Xc.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Xc.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Xc.jsx)(Lw.b, {
                  itemName: JC ? Nz.f : nF.m,
                  amount: 0
                })
              }), (0, Xc.jsxs)("div", {
                children: [(0, Xc.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: kC(JC ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), GC && (0, Xc.jsx)("p", {
                  children: Zy(kC, GC)
                })]
              })]
            }), (0, Xc.jsx)(Lg.m, {
              onClick: yC
            })]
          }), GC && iC && (0, Xc.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Xc.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Xc.jsx)(by, {
                stored: vC,
                cap: pC,
                netPerS: NC,
                cryo: JC,
                rates: Hy(kC, JC, nC, MC)
              })
            }), (0, Xc.jsx)("div", {
              className: qw()("Baf2WaterThis", {
                Bad: iC.bad
              }),
              children: iC.text
            }), GC.baf2WaterDriven && (0, Xc.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Xc.jsx)(mw.d, {
                name: "bolt"
              }), kC(JC ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), tC && (0, Xc.jsx)("p", {
              className: "Baf2WaterNext",
              children: tC
            }), (0, Xc.jsx)(dy, {
              message: GC
            })]
          })]
        })
      })
    }

    function Ty(CC) {
      let {
        requests: FC,
        children: zC
      } = CC;
      return (0, Xc.jsx)(zy.Provider, {
        value: FC,
        children: (0, Xc.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: CC => {
            CC.repeat && "Enter" === CC.key && (CC.preventDefault(), CC.stopPropagation())
          },
          children: zC
        })
      })
    }
    class By {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(CC, FC) {
        const zC = this.get(CC);
        zC && null === FC.opLeftMs && null === FC.fuelLeftMs && FC.status === zC.status ? FC = {
          ...FC,
          opLeftMs: zC.opLeftMs,
          fuelLeftMs: zC.fuelLeftMs,
          burning: zC.burning
        } : this.updates++, this.pos = CC, this.view = FC;
        for (const IC of this.listeners) IC()
      }
      get(CC) {
        return null !== this.pos && this.pos[0] === CC[0] && this.pos[1] === CC[1] && this.pos[2] === CC[2] ? this.view : null
      }
      forget(CC) {
        null !== this.get(CC) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }

    function Xy(CC, FC, zC, IC) {
      return "noFuel" === FC && IC && !Iz(EF[CC]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === FC && !0 === (null === zC || void 0 === zC ? void 0 : zC.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === FC && !0 === (null === zC || void 0 === zC ? void 0 : zC.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === FC && !0 === (null === zC || void 0 === zC ? void 0 : zC.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === FC && !0 === (null === zC || void 0 === zC ? void 0 : zC.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : my(FC, zC) ? "buildAFactory2Game:machineStatus_noInputShort" : Ly(CC, FC)
    }

    function my(CC, FC) {
      return "noInput" === CC && null !== FC && void 0 !== FC && FC.input && FC.inputShort ? {
        input: FC.input,
        short: FC.inputShort
      } : null
    }

    function Ly(CC, FC) {
      const zC = EF[CC];
      return "noFuel" === FC && void 0 !== zC.fuels ? Iz(zC) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal" : !zC.mobFarm || "noInput" !== FC && "badInput" !== FC ? "outputFull" !== FC || void 0 === zC.table && !zC.recycles ? "notTaught" === FC && eF(zC) ? "buildAFactory2Game:machineStatus_notTaughtSynth" : void 0 === zC.cryoMade || "noInput" !== FC && "noOutlet" !== FC && "fluidFull" !== FC ? `buildAFactory2Game:machineStatus_${FC}` : `buildAFactory2Game:machineStatus_${FC}Mixer` : "buildAFactory2Game:machineStatus_outputFullSkyTap" : `buildAFactory2Game:machineStatus_${FC}MobFarm`
    }

    function ly(CC) {
      return dw(CC) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== CC.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function ey(CC) {
      const FC = (0, sC.jd)(CC);
      return `Baf2Pane Baf2Pane${FC.charAt(0).toUpperCase()}${FC.slice(1)}`
    }

    function sy(CC, FC) {
      const [zC, wC] = (0, IC.useState)((() => CC.get(FC)));
      return (0, IC.useEffect)((() => {
        wC(CC.get(FC));
        const zC = CC.subscribe((() => {
          wC(CC.get(FC))
        }));
        return () => {
          zC(), CC.forget(FC)
        }
      }), [CC, ...FC]), zC
    }

    function jy(CC, FC, zC, IC) {
      const wC = EF[CC],
        cC = FC && wC.couplable ? BF(wC, zC) : wC,
        gC = null !== IC && Cz(cC) ? yz(cC, kz(IC)) : cC.opMs;
      return gC === cC.opMs ? cC : {
        ...cC,
        opMs: gC
      }
    }

    function Ky(CC) {
      let {
        running: FC,
        opMs: zC,
        opLeftMs: IC,
        updateCount: wC
      } = CC;
      return (0, Xc.jsx)("div", {
        className: qw()("Baf2MachineProgress", {
          Running: FC
        }),
        children: (0, Xc.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: zC / 1e3 + "s",
            animationDelay: null === IC ? void 0 : (IC - zC) / 1e3 + "s"
          }
        }, wC)
      })
    }

    function Yy(CC) {
      let {
        running: FC,
        leftMs: zC,
        periodMs: IC,
        updateCount: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), gC = Math.min(Math.max(null !== zC && void 0 !== zC ? zC : 0, 0), IC), yC = FC && gC > 0, kC = cC("buildAFactory2Game:machineBarFuel");
      return (0, Xc.jsx)("div", {
        className: qw()("Baf2FuelBurn", {
          Draining: yC
        }),
        role: "img",
        title: kC,
        "aria-label": kC,
        children: (0, Xc.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: yC ? {
            animationDuration: IC / 1e3 + "s",
            animationDelay: (gC - IC) / 1e3 + "s"
          } : {
            transform: `scaleY(${gC/IC})`
          }
        }, wC)
      })
    }

    function ry(CC, FC, zC) {
      var IC;
      const wC = null === FC ? void 0 : wz[FC];
      return Math.max(null !== (IC = null !== wC && void 0 !== wC ? wC : zC) && void 0 !== IC ? IC : 0, CC.opMs)
    }

    function Ay(CC, FC, zC) {
      let [IC, wC] = zC;
      const cC = 1 !== IC ? Bw(FC) : null;
      return {
        amount: IC,
        have: wC,
        item: CC(cC || (0, Pc.d)(FC))
      }
    }

    function oy(CC) {
      return Cz(CC) ? "buildAFactory2Game:machineBarMining" : Fz(CC) ? "buildAFactory2Game:machineBarCutting" : void 0 !== CC.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Ck(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC, MC, NC, iC, tC, JC, fC, UC;
      let {
        kind: SC,
        Jg: PC,
        store: WC,
        power: VC,
        renderSlot: aC
      } = CC;
      const {
        t: HC
      } = (0, Xw.D)(), RC = sy(WC, PC), OC = EF[SC], bC = null !== (FC = null === RC || void 0 === RC ? void 0 : RC.coupled) && void 0 !== FC && FC, xC = null !== (zC = null === RC || void 0 === RC ? void 0 : RC.couplerLevel) && void 0 !== zC ? zC : 1, ZC = jy(SC, bC, xC, null !== (IC = null === RC || void 0 === RC || null === (wC = RC.dug) || void 0 === wC ? void 0 : wC.item) && void 0 !== IC ? IC : null), EC = null !== (cC = null === RC || void 0 === RC ? void 0 : RC.status) && void 0 !== cC ? cC : null, QC = null !== (gC = null === RC || void 0 === RC ? void 0 : RC.power) && void 0 !== gC ? gC : null, DC = null !== (yC = null === RC || void 0 === RC ? void 0 : RC.opLeftMs) && void 0 !== yC ? yC : null, uC = null !== (kC = null === RC || void 0 === RC ? void 0 : RC.dug) && void 0 !== kC ? kC : null, qC = null !== uC && Cz(OC) ? gz[null !== (GC = kz(uC.item)) && void 0 !== GC ? GC : ""] : void 0, dC = void 0 === qC ? null : 6e4 / qC, hC = null !== (vC = null === RC || void 0 === RC ? void 0 : RC.powerCap) && void 0 !== vC ? vC : 4e3, TC = null !== (pC = null === RC || void 0 === RC ? void 0 : RC.tier) && void 0 !== pC ? pC : null, BC = void 0 !== ZC.powerMade, XC = null !== OC.fuelSlot ? aC(OC.fuelSlot) : null, mC = TF(OC), LC = !bC && !0 === (null === RC || void 0 === RC ? void 0 : RC.fuelFed), lC = !bC && !0 === (null === RC || void 0 === RC ? void 0 : RC.fuelFeeds), eC = null !== OC.fuelSlot && !bC, sC = null !== (nC = null === RC || void 0 === RC ? void 0 : RC.fuelLeftMs) && void 0 !== nC ? nC : null, jC = ry(ZC, null !== (MC = null === RC || void 0 === RC ? void 0 : RC.burning) && void 0 !== MC ? MC : null, sC), KC = null !== (NC = null === RC || void 0 === RC ? void 0 : RC.fuelKeep) && void 0 !== NC ? NC : null, YC = null === EC ? null : Xy(SC, EC, RC, LC), rC = null === EC ? null : my(EC, RC);
      return (0, Xc.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Xc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: HC((0, Pc.d)(SC))
          }), uC && (0, Xc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [HC("Tree Cutter" === SC ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Xc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Xc.jsx)(Lw.b, {
                itemName: uC.item,
                amount: 0
              })
            }), (0, Xc.jsx)(lw.d, {
              text: uC.name
            })]
          }), null !== dC && (0, Xc.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: HC("buildAFactory2Game:machineDigsFixed", {
              perMin: String(dC)
            })
          }), (null === RC || void 0 === RC ? void 0 : RC.field) && (0, Xc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Xc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Xc.jsx)(Lw.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), HC("buildAFactory2Game:machineField", {
              planted: String(RC.field[0]),
              ripe: String(RC.field[1])
            })]
          }), (0, Xc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Xc.jsxs)("div", {
              className: qw()("Baf2MachineColumn", {
                Baf2Burns: eC
              }),
              children: [null !== ZC.inputSlot && (0, Xc.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Xc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: HC(ly(ZC))
                }), aC(ZC.inputSlot)]
              }), null !== OC.fuelSlot && !bC && (0, Xc.jsxs)("div", {
                className: qw()("Baf2MachineSlot", {
                  Baf2FuelFed: LC
                }),
                children: [(0, Xc.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [LC && (0, Xc.jsx)(mw.d, {
                    name: "fire"
                  }), HC("buildAFactory2Game:machineFuel")]
                }), (0, Xc.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Xc.jsx)(Yy, {
                    running: "running" === EC,
                    leftMs: sC,
                    periodMs: jC,
                    updateCount: WC.updateCount
                  }), XC]
                })]
              }), null !== OC.fuelSlot && bC && (0, Xc.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Xc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: HC("buildAFactory2Game:machineFuel")
                }), (0, Xc.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: HC("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": HC("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Xc.jsx)(mw.d, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Xc.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Xc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: HC(oy(ZC))
              }), (0, Xc.jsx)(Ky, {
                running: "running" === EC,
                opMs: ZC.opMs,
                opLeftMs: DC,
                updateCount: WC.updateCount
              })]
            }), ZC.outputSlots.length > 0 && (0, Xc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Xc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: HC("buildAFactory2Game:machineOutput")
              }), (0, Xc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: ZC.outputSlots.map((CC => (0, Xc.jsx)("div", {
                  children: aC(CC)
                }, CC)))
              })]
            }), null !== QC && BC && (0, Xc.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Xc.jsx)("div", {
                style: {
                  height: 100 * QC / hC + "%"
                }
              })
            })]
          }), eC && null !== KC && (0, Xc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Xc.jsx)(mw.d, {
              name: "arrows-rotate"
            }), HC(Fz(ZC) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(KC)
            })]
          }), (LC || lC) && (0, Xc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Xc.jsx)(mw.d, {
              name: "fire"
            }), HC(LC ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), OC.couplable && (0, Xc.jsx)(Ny, {
            kind: SC,
            tier: TC,
            coupled: bC,
            level: xC,
            slot: mC === OC.fuelSlot ? XC : null !== mC ? aC(mC) : null
          }), null !== QC && !BC && !0 === (null === RC || void 0 === RC ? void 0 : RC.reactorPowered) && (0, Xc.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: HC("buildAFactory2Game:machineReactorPowered")
          }), null !== QC && !BC && !0 !== (null === RC || void 0 === RC ? void 0 : RC.reactorPowered) && (0, Xc.jsx)(Ag, {
            stored: QC,
            cap: hC,
            rates: null !== (iC = null === RC || void 0 === RC ? void 0 : RC.powerRates) && void 0 !== iC ? iC : null
          }), (null === RC || void 0 === RC ? void 0 : RC.water) && (0, Xc.jsx)(xy, {
            water: RC.water,
            at: PC,
            side: RC.cryo ? "waterIn" : null
          }), (null === RC || void 0 === RC ? void 0 : RC.cryo) && (0, Xc.jsx)(xy, {
            water: RC.cryo,
            at: PC,
            side: "cryoOut"
          }), null !== RC && void 0 !== RC && RC.inertCoupler ? (0, Xc.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: HC("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Pc.h)(HC, RC.inertCoupler)
            })
          }) : null !== YC && (0, Xc.jsx)("div", {
            className: qw()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== EC
            }),
            children: HC(YC, rC ? Ay(HC, rC.input, rC.short) : void 0)
          })]
        }), (0, Xc.jsxs)("div", {
          className: qw()("Baf2MachineSide", {
            Baf2SynthSide: eF(OC)
          }),
          children: [eF(OC) && (0, Xc.jsx)(ny, {
            Jg: PC,
            taught: null !== (tC = null === RC || void 0 === RC ? void 0 : RC.taught) && void 0 !== tC ? tC : null
          }, PC.join(",")), BC && (0, Xc.jsx)(Cy, {
            kind: SC,
            def: ZC,
            Jg: PC,
            power: VC,
            stored: null !== QC && void 0 !== QC ? QC : 0,
            cap: hC
          }), zF(OC) && (0, Xc.jsx)(Gy, {
            Jg: PC,
            input: null !== (JC = null === RC || void 0 === RC ? void 0 : RC.input) && void 0 !== JC ? JC : null,
            drops: null !== (fC = null === RC || void 0 === RC ? void 0 : RC.farm) && void 0 !== fC ? fC : null,
            seconds: String(ZC.opMs / 1e3)
          }), !BC && !zF(OC) && !eF(OC) && (0, Xc.jsx)(Vg, {
            kind: SC,
            def: ZC,
            input: null !== (UC = null === RC || void 0 === RC ? void 0 : RC.input) && void 0 !== UC ? UC : null,
            tier: null !== TC && void 0 !== TC ? TC : 1,
            noSeeds: !0 === (null === RC || void 0 === RC ? void 0 : RC.noSeeds)
          })]
        })]
      })
    }

    function Fk(CC, FC, zC, IC) {
      var wC;
      const cC = EF[CC],
        gC = [cC.inputSlot, cC.fuelSlot, ...null !== (wC = cC.inputSlots) && void 0 !== wC ? wC : []].filter((CC => null !== CC));
      return {
        render: wC => {
          let {
            Jg: cC,
            renderSlot: gC
          } = wC;
          return (0, Xc.jsx)(Ty, {
            requests: IC,
            children: (0, Xc.jsx)(Ck, {
              kind: CC,
              Jg: cC,
              store: FC,
              power: zC,
              renderSlot: gC
            })
          })
        },
        quickMoveRange: gC.length > 0 ? [Math.min(...gC), Math.max(...gC) + 1] : [0, 0],
        className: ey(CC)
      }
    }
    const zk = "Assembler";

    function Ik(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC, GC;
      let {
        Jg: vC,
        store: pC,
        renderSlot: nC
      } = CC;
      const {
        t: MC
      } = (0, Xw.D)(), NC = sy(pC, vC), iC = null !== (FC = null === NC || void 0 === NC ? void 0 : NC.tier) && void 0 !== FC ? FC : 1, tC = null !== (zC = null === NC || void 0 === NC ? void 0 : NC.taught) && void 0 !== zC ? zC : null, JC = YF(zk, {
        coupled: !1,
        taught: tC
      }), fC = null !== (IC = JC.bench) && void 0 !== IC ? IC : null, UC = null !== (wC = null === NC || void 0 === NC ? void 0 : NC.status) && void 0 !== wC ? wC : null, SC = null !== (cC = null === NC || void 0 === NC ? void 0 : NC.power) && void 0 !== cC ? cC : null, PC = null !== (gC = null === NC || void 0 === NC ? void 0 : NC.powerCap) && void 0 !== gC ? gC : 4e3;
      return (0, Xc.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Xc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: MC((0, Pc.d)(zk))
          }), fC && (0, Xc.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [MC("buildAFactory2Game:benchMakes"), (0, Xc.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Xc.jsx)(Lw.b, {
                itemName: fC.output,
                amount: 0
              })
            }), (null === NC || void 0 === NC ? void 0 : NC.taughtName) && (0, Xc.jsx)(lw.d, {
              text: NC.taughtName
            }), fC.outputAmount > 1 && (0, Xc.jsxs)("span", {
              children: ["\xd7", fC.outputAmount]
            })]
          }), !fC && (0, Xc.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: MC("buildAFactory2Game:benchTeachHint")
          }), (0, Xc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Xc.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (yC = JC.inputSlots) && void 0 !== yC ? yC : []).map(((CC, FC) => {
                const zC = null === fC || void 0 === fC ? void 0 : fC.inputs[FC];
                return (0, Xc.jsxs)("div", {
                  className: qw()("Baf2BenchInput", {
                    Spare: !zC
                  }),
                  children: [(0, Xc.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [nC(CC), zC && (0, Xc.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Xc.jsx)(Lw.b, {
                        itemName: zC.item,
                        amount: 0
                      })
                    })]
                  }), (0, Xc.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: zC ? `\xd7${zC.amount}` : "\xa0"
                  })]
                }, CC)
              }))
            }), (0, Xc.jsx)(Ky, {
              running: "running" === UC,
              opMs: JC.opMs,
              opLeftMs: null !== (kC = null === NC || void 0 === NC ? void 0 : NC.opLeftMs) && void 0 !== kC ? kC : null,
              updateCount: pC.updateCount
            }), (0, Xc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Xc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: MC("buildAFactory2Game:machineOutput")
              }), (0, Xc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: JC.outputSlots.map((CC => (0, Xc.jsx)("div", {
                  children: nC(CC)
                }, CC)))
              })]
            })]
          }), null !== SC && (0, Xc.jsx)(Ag, {
            stored: SC,
            cap: PC,
            rates: null !== (GC = null === NC || void 0 === NC ? void 0 : NC.powerRates) && void 0 !== GC ? GC : null
          }), null !== UC && (0, Xc.jsx)("div", {
            className: qw()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== UC
            }),
            children: MC(Xy(zk, UC, NC, !1))
          }), fC && fC.inputs.length > 1 && (0, Xc.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: MC("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Xc.jsx)(Hg, {
            taught: tC,
            tier: iC
          }), fC && (0, Xc.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: MC("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function wk(CC) {
      var FC;
      const zC = null !== (FC = EF[zk].inputSlots) && void 0 !== FC ? FC : [];
      return {
        render: FC => {
          let {
            Jg: zC,
            renderSlot: IC
          } = FC;
          return (0, Xc.jsx)(Ik, {
            Jg: zC,
            store: CC,
            renderSlot: IC
          })
        },
        quickMoveRange: [Math.min(...zC), Math.max(...zC) + 1],
        className: ey(zk)
      }
    }
    var ck = zC(119),
      gk = zC(1473),
      yk = zC(4830);
    const kk = 600,
      Gk = .5,
      vk = 4,
      pk = 1200,
      nk = 140,
      Mk = 100,
      Nk = 32,
      ik = 16,
      tk = 100.5,
      Jk = 90,
      fk = 1.5,
      Uk = 50;

    function Sk(CC, FC, zC) {
      return (CC + FC + zC) % 2 === 0 ? 1 : 3
    }

    function Pk(CC, FC, zC, IC) {
      const [wC, cC, gC] = CC;
      if (Number(wC <= 2) + Number(cC <= 2) + Number(gC <= 2) >= 2) return Sk(FC, zC, IC);
      const [yC, kC] = wC >= cC && wC >= gC ? [zC, IC] : cC >= gC ? [FC, IC] : [FC, zC];
      return yC % 2 === 0 && kC % 2 === 0 ? 1 : 3
    }

    function Wk(CC) {
      switch (Zz(CC)) {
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
    const Vk = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ak(CC) {
      const FC = Math.ceil(60 * CC / Mk);
      return {
        fuel: Math.max(Nk, FC),
        waste: Math.max(ik, FC)
      }
    }

    function Hk(CC, FC, zC) {
      const [IC, wC, cC] = [CC - 2, FC - 2, zC - 2];
      return 2 * (IC * wC + wC * cC + cC * IC) * nk
    }

    function Rk(CC, FC, zC) {
      return Math.max(0, CC - 2) * Math.max(0, FC - 2) * Math.max(0, zC - 2)
    }

    function Ok(CC, FC) {
      const [zC, IC, wC] = CC, cC = zC * IC * wC, gC = new Float32Array(cC);
      let yC = 0,
        kC = 0,
        GC = 0,
        vC = 0,
        pC = 0;
      const nC = (CC, cC, gC) => CC < 0 || CC >= zC || cC < 0 || cC >= IC || gC < 0 || gC >= wC ? 0 : FC[(cC * wC + gC) * zC + CC];
      for (let tC = 0; tC < IC; tC++)
        for (let CC = 0; CC < wC; CC++)
          for (let IC = 0; IC < zC; IC++) {
            const cC = (tC * wC + CC) * zC + IC,
              MC = FC[cC];
            if (1 === MC) {
              yC++;
              let FC = 0;
              for (const [zC, wC, cC] of Vk) {
                const gC = nC(IC + zC, tC + wC, CC + cC);
                1 !== gC && 2 !== gC || FC++
              }
              gC[cC] = kk * (1 + Gk * Math.min(FC, vk)), vC += gC[cC]
            } else if (2 === MC) kC++;
            else if (3 === MC) {
              GC++;
              Vk.some((FC => {
                let [zC, wC, cC] = FC;
                return 1 === nC(IC + zC, tC + wC, CC + cC)
              })) && (pC += pk)
            }
          }
      const MC = Hk(zC + 2, IC + 2, wC + 2),
        NC = Math.min(vC, pC, MC),
        iC = yC > 0 ? vC * Mk / yC : 0;
      return {
        rods: yC,
        graphite: kC,
        channels: GC,
        fuelHeat: vC,
        cooling: pC,
        size: MC,
        max: NC,
        vol: cC,
        powerPerUnit: iC,
        pelletsPerMin: iC > 0 ? NC / iC * 60 : 0,
        waterPerS: NC * nF.r,
        rodHeat: gC
      }
    }
    const bk = 0,
      xk = 1,
      Zk = 6,
      Ek = 7,
      Qk = 8;

    function Dk(CC, FC) {
      const [zC, IC, wC] = CC, cC = new Uint8Array(zC * IC * wC), gC = (CC, cC, gC) => CC < 0 || CC >= zC || cC < 0 || cC >= IC || gC < 0 || gC >= wC ? 0 : FC[(cC * wC + gC) * zC + CC];
      for (let yC = 0; yC < IC; yC++)
        for (let CC = 0; CC < wC; CC++)
          for (let IC = 0; IC < zC; IC++) {
            const kC = (yC * wC + CC) * zC + IC,
              GC = FC[kC];
            if (1 === GC) {
              let FC = 0;
              for (const [zC, wC, cC] of Vk) {
                const kC = gC(IC + zC, yC + wC, CC + cC);
                FC += 1 === kC || 2 === kC ? 1 : 0
              }
              cC[kC] = xk + Math.min(FC, vk)
            } else if (3 === GC) {
              const FC = Vk.some((FC => {
                let [zC, wC, cC] = FC;
                return 1 === gC(IC + zC, yC + wC, CC + cC)
              }));
              cC[kC] = FC ? Zk : Ek
            } else 2 === GC && (cC[kC] = Qk)
          }
      return cC
    }

    function uk(CC) {
      return CC.fuelHeat <= CC.cooling && CC.fuelHeat <= CC.size ? "fuel" : CC.cooling <= CC.size ? "cooling" : "size"
    }
    const qk = Jk;

    function dk(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
      const zC = [
        ["calm", 50],
        ["warm", qk],
        ["hot", tk]
      ];
      for (const [IC, wC] of zC) {
        if (CC < wC + (IC === FC ? 3 : 0)) return IC
      }
      return "alarm"
    }

    function hk(CC, FC, zC) {
      return Math.round(CC * FC * zC * 25e3 * (1 + .25 * (Math.min(CC, FC, zC) - 2)))
    }

    function Tk(CC) {
      return Math.max(0, Math.min(nF.h, CC))
    }

    function Bk(CC, FC, zC) {
      const IC = FC * Tk(zC);
      return CC <= 0 ? 0 : IC > 0 ? Math.min(200, 100 * CC / IC) : 200
    }

    function Xk(CC, FC) {
      const zC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? fk : 1;
      return Math.min(CC.fuelHeat * zC, CC.cooling * Tk(FC), CC.size * zC)
    }

    function mk(CC) {
      return 2 + CC / 10
    }

    function Lk(CC, FC, zC, IC) {
      const wC = zC ? fk : 1,
        cC = Math.min(CC.fuelHeat * wC * Math.max(0, Math.min(1, FC)), CC.size * wC);
      return {
        gen: cC,
        out: cC,
        load: Bk(cC, CC.cooling, IC)
      }
    }
    const lk = "buildAFactory2Game:";

    function ek(CC) {
      var FC;
      return null !== (FC = CC.baf2RxMood) && void 0 !== FC ? FC : dk(CC.baf2RxHeat)
    }
    const sk = 120;

    function jk(CC) {
      const FC = CC.baf2RxState;
      if ("running" === FC && CC.baf2RxHeat > tk) return {
        label: `${lk}rxState_tooHot`,
        tone: "bad",
        fix: `${lk}rxFix_tooHot`
      };
      switch (FC) {
        case "running":
          return {
            label: `${lk}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${lk}rxState_idle`, tone: "off", fix: `${lk}rxFix_idle`
          };
        case "scram":
          return {
            label: `${lk}rxState_scram`, tone: "off", fix: CC.baf2RxHeat < Uk ? `${lk}rxFix_scramCool` : `${lk}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${lk}rxState_${FC}`, tone: "off", fix: `${lk}rxFix_${FC}`
          };
        case "melted":
          return {
            label: `${lk}rxState_melted`, tone: "bad", fix: `${lk}rxFix_melted`
          };
        default:
          return {
            label: `${lk}rxState_${FC}`, tone: "warn", fix: `${lk}rxFix_${FC}`
          }
      }
    }

    function Kk(CC) {
      const FC = 0 !== (CC.baf2RxFlags & dC),
        zC = CC.baf2RxHeat < Uk;
      return 0 !== (CC.baf2RxFlags & TC) || zC && (FC || !CC.baf2RxFormed) ? null : CC.baf2RxFormed && !FC ? {
        key: `${lk}rxApartScram`,
        params: {}
      } : {
        key: `${lk}rxApartCooling`,
        params: {
          pct: String(Uk)
        }
      }
    }

    function Yk(CC, FC) {
      if (CC <= 0) return "off";
      if (FC <= 0) return "alarm";
      const zC = 100 * CC / FC;
      return zC < 50 ? "calm" : zC < qk ? "warm" : zC <= 100 ? "hot" : "alarm"
    }

    function rk(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return null === FC || "running" === FC && (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && !(arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? 0 === CC.rods ? `${lk}rxLimitNoRods` : `${lk}rxLimit_${uk(CC)}` : null
    }

    function Ak(CC) {
      const [FC, zC, IC] = CC.baf2RxStats;
      return {
        fuelHeat: FC,
        cooling: zC * (CC.baf2RxCryo ? Math.max(1, Tk(CC.baf2RxWater / 100)) : 1),
        size: IC
      }
    }

    function CG(CC) {
      var FC;
      const zC = "idle" === CC.baf2RxState || "running" === CC.baf2RxState && CC.baf2RxHeat <= tk || "scram" === CC.baf2RxState && CC.baf2RxHeat < Uk;
      if (0 === (CC.baf2RxFlags & eC) || !CC.baf2RxFormed || !zC) return null;
      const {
        fuelHeat: IC,
        cooling: wC,
        size: cC
      } = Ak(CC), gC = Math.min(IC, wC, cC), yC = uk({
        fuelHeat: IC,
        cooling: wC,
        size: cC
      }), kC = "cooling" === yC && !0 === CC.baf2RxCryoOpen && !CC.baf2RxCryo, GC = null !== (FC = CC.baf2RxCells) && void 0 !== FC ? FC : "", vC = ("fuel" === yC || "cooling" === yC && !0 === CC.baf2RxCryo) && GC.length > 0 && !GC.includes(String(0)), pC = kC ? "Cryo" : "scram" === CC.baf2RxState ? "Off" : "";
      return gC < 12e3 ? {
        key: `${lk}rxGrow_${vC?"full":yC}${pC}`,
        amount: gC
      } : null
    }

    function FG(CC, FC) {
      return CC[0] === FC[0] && CC[1] === FC[1] && CC[2] === FC[2]
    }

    function zG(CC) {
      return [...CC].sort(((CC, FC) => Number(FC[2] < FC[1]) - Number(CC[2] < CC[1])))
    }

    function IG(CC, FC) {
      return FC.some((FC => {
        let [zC, IC] = FC;
        return !(IC <= 0) && ["edge", "cap", "wall", "inside"].some((FC => zC === yI(CC, FC)))
      }))
    }

    function wG(CC, FC, zC) {
      const IC = CC.baf2RxFuel - CC.baf2RxPu > 0 ? zC : 0;
      return {
        full: CC.baf2RxWaste > FC - 3,
        fullInS: IC > 0 ? Math.max(0, FC - CC.baf2RxWaste) / IC : null
      }
    }

    function cG(CC, FC) {
      const zC = FC ? FC.left - 8 : CC.right;
      return {
        left: CC.left,
        top: CC.top,
        width: Math.max(0, zC - CC.left),
        height: CC.height
      }
    }
    const gG = {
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

    function yG(CC) {
      return kG[CC]
    }
    const kG = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function GG(CC) {
      const FC = kG[CC];
      if (void 0 === FC) return null;
      const [zC, IC, wC] = gG[FC].colour.map((CC => Math.round(255 * CC)));
      return `rgb(${zC}, ${IC}, ${wC})`
    }

    function vG(CC) {
      let [FC, zC, IC] = CC;
      return Math.ceil(Hk(FC, zC, IC) * nF.r)
    }

    function pG(CC) {
      let [FC, zC, IC] = CC;
      return FC * zC * IC - Math.max(0, FC - 2) * Math.max(0, zC - 2) * Math.max(0, IC - 2)
    }

    function nG(CC, FC) {
      return "battery" === CC ? FC[0] * FC[1] * FC[2] : pG(FC) - 1
    }

    function MG(CC) {
      const FC = Math.max(0, CC);
      if (FC < 10) return String(Math.round(10 * FC) / 10);
      if (FC < 1e4) return Math.round(FC).toLocaleString("en-US");
      if (FC < 1e6) return `${FC<1e5?(Math.floor(FC/100)/10).toFixed(1):Math.floor(FC/1e3)}k`;
      const zC = FC / 1e6;
      return `${zC<10?(Math.floor(100*zC)/100).toFixed(2):zC<100?(Math.floor(10*zC)/10).toFixed(1):Math.floor(zC)}M`
    }

    function NG(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : nF.r;
      const cC = zC ? fk : 1,
        gC = Math.min(CC.fuelHeat * cC * FC / 100, CC.size * cC),
        yC = gC,
        kC = CC.fuelHeat * cC,
        GC = CC.cooling * Tk(IC.pct / 100),
        vC = kC > 0 && GC < CC.size * cC ? Math.floor(100 * GC / kC) : 100,
        pC = gC * wC - IC.inPerS;
      return {
        out: yC,
        hotAbove: vC >= 100 ? null : Math.max(0, vC),
        waterSecs: IC.pct >= 100 && pC > 1e-6 ? Math.max(0, IC.stored) / pC : null
      }
    }

    function iG(CC) {
      return CC <= 0 ? "0" : CC >= 10 ? String(Math.round(CC)) : CC.toFixed(CC >= 1 ? 1 : 2)
    }

    function tG(CC) {
      const FC = CI(CC, 0),
        zC = CI(CC, Yz(CC) - 1);
      return {
        lo: [Math.min(FC[0], zC[0]), Math.min(FC[1], zC[1]), Math.min(FC[2], zC[2])],
        hi: [Math.max(FC[0], zC[0]) + 1, Math.max(FC[1], zC[1]) + 1, Math.max(FC[2], zC[2]) + 1]
      }
    }
    const JG = "buildAFactory2Game:",
      fG = [`${JG}colNorth`, `${JG}colEast`, `${JG}colSouth`, `${JG}colWest`];

    function UG(CC) {
      return VI(WI(CC))
    }

    function SG(CC, FC) {
      return CC.find((CC => {
        let {
          focus: zC
        } = CC;
        return zC[0] === FC[0] && zC[2] === FC[2] && (FC[1] === zC[1] || FC[1] === zC[1] - 1)
      }))
    }

    function PG(CC, FC) {
      for (const zC of CC) {
        const CC = SI(zC.focus, [FC[0], FC[1], FC[2]]);
        if (CC && CC.Sk === GI.LASER_D && zC.lasers[CC.dir]) return {
          entry: zC,
          dir: CC.dir
        }
      }
      return null
    }

    function WG(CC) {
      const FC = Math.abs(Math.round(CC));
      return FC < 1e3 ? Math.round(CC).toLocaleString("en-US") : FC < 1e6 ? `${FC<1e5?(CC/1e3).toFixed(1).replace(/\.0$/,""):Math.round(CC/1e3)}k` : `${(CC/1e6).toFixed(FC<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function VG(CC, FC, zC) {
      if (iI(FC) >= 0) {
        const FC = SG(CC, zC);
        if (!FC) return null;
        const wC = PI({
          laser: FC.lasers,
          live: FC.live
        });
        if (0 === wC.lasers || "noLasers" === FC.state) return {
          key: `${JG}lookColNoLasers`
        };
        if (0 === wC.live) return {
          key: `${JG}lookColOff_blocked`
        };
        if (!(FC.on && wC.live > 0) && ("running" !== (IC = FC.state) && "slowed" !== IC)) return {
          key: `${JG}lookColOff_${FC.state}`
        };
        if (wC.live < wC.lasers) return {
          key: `${JG}lookColLasersSome`,
          params: {
            lasers: String(wC.lasers),
            live: String(wC.live)
          }
        };
        const cC = FC.open.filter(Boolean).length;
        return cC < 4 ? {
          key: `${JG}lookColLasersSpots`,
          params: {
            live: String(wC.live),
            spots: String(cC),
            time: UG(wC.live)
          }
        } : {
          key: `${JG}lookColLasers`,
          params: {
            live: String(wC.live),
            time: UG(wC.live)
          }
        }
      }
      var IC;
      if (!tI(FC)) return null;
      const wC = PG(CC, zC);
      if (!wC) return {
        key: `${JG}lookLaserNoCollider`
      };
      const {
        entry: cC,
        dir: gC
      } = wC;
      return cC.open[gC] ? cC.live[gC] ? {
        key: cC.on ? `${JG}lookLaserFiring` : `${JG}lookLaserReady`
      } : {
        key: `${JG}lookLaserBlocked`
      } : {
        key: `${JG}lookLaserClosed`
      }
    }

    function aG(CC, FC) {
      const zC = [];
      for (let IC = 1; IC < GI.LASER_D; IC++) CC & 1 << FC * (GI.LASER_D - 1) + IC - 1 && zC.push(IC);
      return zC
    }
    const HG = {
      firing: `${JG}colSlotFiring`,
      ready: `${JG}colSlotReady`,
      blocked: `${JG}colSlotBlocked`,
      empty: `${JG}colSlotEmpty`,
      closed: `${JG}colSlotClosed`
    };

    function RG(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const cC = tF(CC),
        gC = tF(FC),
        yC = tF(zC),
        kC = CC => aG(wC, CC).length > 0,
        GC = yC.filter(Boolean).length,
        vC = cC.filter(Boolean).length,
        pC = [0, 1, 2, 3].map((CC => gC[CC] ? cC[CC] ? yC[CC] ? IC ? "firing" : "ready" : "blocked" : kC(CC) ? "blocked" : "empty" : "closed")),
        nC = pC.indexOf("blocked"),
        MC = nC < 0 && vC > 0 ? pC.indexOf("empty") : -1;
      return pC.map(((CC, FC) => {
        const zC = FC === nC ? {
          key: `${JG}colSlotClear`
        } : FC === MC ? {
          key: `${JG}colSlotAdd`,
          params: {
            time: UG(Math.min(4, GC + 1))
          }
        } : null;
        return {
          dir: FC,
          tone: CC,
          title: {
            key: "blocked" !== CC || cC[FC] ? HG[CC] : `${JG}colSlotGap`,
            keys: {
              dir: fG[FC]
            }
          },
          hint: zC
        }
      }))
    }

    function OG(CC, FC) {
      if (CC.baf2ColP >= 0 && CC.baf2ColDraw > 0) {
        const FC = CC.baf2ColWant > 0 ? Math.min(1, CC.baf2ColDraw / CC.baf2ColWant) : 0;
        return {
          focus: CC.baf2ColFocusPerS * FC,
          draw: CC.baf2ColDraw,
          beamsOn: !0
        }
      }
      return "running" === CC.baf2ColState && FC && FC.draw > 0 ? {
        ...FC,
        beamsOn: !0
      } : {
        focus: 0,
        draw: 0,
        beamsOn: !1
      }
    }

    function bG(CC) {
      var FC;
      return "noPower" === CC.baf2ColState && CC.baf2ColRxState ? jk({
        baf2RxState: CC.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (FC = CC.baf2ColRxHeat) && void 0 !== FC ? FC : 0
      }) : null
    }

    function xG(CC) {
      const FC = tF(CC.baf2ColSpots).filter(Boolean).length,
        zC = tF(CC.baf2ColLive);
      let IC = 0,
        wC = 0;
      return tF(CC.baf2ColLasers).forEach(((CC, FC) => {
        CC && (IC++, wC += zC[FC] ? 0 : 1)
      })), wC > 0 ? {
        key: `${JG}colSubSome`,
        params: {
          blocked: String(wC),
          lasers: String(IC)
        }
      } : FC < 4 ? {
        key: `${JG}colSubSpots`,
        params: {
          lasers: String(IC),
          spots: String(FC)
        }
      } : {
        key: `${JG}colSub`,
        params: {
          lasers: String(IC)
        }
      }
    }

    function ZG(CC) {
      const FC = CC.baf2ColState;
      return CC.baf2ColP >= 0 && ("blocked" === FC || "noLasers" === FC || "noPower" === FC)
    }

    function EG(CC) {
      const FC = bG(CC);
      if ("idle" === CC.baf2ColRxState && FC) return {
        key: `${JG}colState_noPowerIdle`
      };
      if (FC) return {
        key: `${JG}colState_noPowerReactor`,
        keys: {
          state: FC.label
        }
      };
      if ("noInput" !== CC.baf2ColState) return {
        key: `${JG}colState_${CC.baf2ColState}`
      };
      const zC = String(Math.max(0, GI.NOVA_SA - CC.baf2ColSa)),
        IC = String(Math.max(0, GI.NOVA_GD - CC.baf2ColGd));
      return "0" !== zC && "0" !== IC ? {
        key: `${JG}colState_noInput`,
        params: {
          sa: zC,
          gd: IC
        }
      } : "0" !== zC ? {
        key: `${JG}colState_noStarAlloy`,
        params: {
          sa: zC
        }
      } : "0" !== IC ? {
        key: `${JG}colState_noGlowDust`,
        params: {
          gd: IC
        }
      } : {
        key: `${JG}colState_running`
      }
    }

    function QG(CC) {
      var FC;
      const zC = CC.baf2ColSentTo;
      if (!zC) return null;
      const IC = null !== (FC = CC.baf2ColSentHeld) && void 0 !== FC ? FC : null;
      return {
        key: null === IC ? `${JG}colNovaSentToMachine` : `${JG}colNovaSentTo`,
        target: zC,
        held: IC
      }
    }

    function DG(CC) {
      var FC, zC;
      return "idle" === CC.baf2ColRxState ? null : null !== (FC = null === (zC = bG(CC)) || void 0 === zC ? void 0 : zC.fix) && void 0 !== FC ? FC : null
    }

    function uG(CC) {
      return CC.baf2ColP < 0 ? `${JG}colNext` : ZG(CC) ? `${JG}colStalled` : null === qG(CC) ? `${JG}colMaking` : `${JG}colNovaIn`
    }

    function qG(CC) {
      if (CC.baf2ColP < 0 || CC.baf2ColWant <= 0) return null;
      const FC = CC.baf2ColFocusPerS * Math.min(1, CC.baf2ColDraw / CC.baf2ColWant);
      return FC > 0 ? Math.max(0, GI.NOVA_FOCUS - CC.baf2ColP) / FC : null
    }

    function dG(CC, FC) {
      const zC = [];
      for (let IC = 1; IC <= 3; IC++) {
        const wC = [CC[0], CC[1] - IC, CC[2]];
        if (!FC(wC)) return zC;
        zC.push(wC)
      }
      return []
    }

    function hG(CC, FC) {
      const zC = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let IC = 0; IC < 4; IC++) {
        const wC = IC,
          cC = UI(CC.focus, wC, GI.LASER_D);
        if (CC.lasers[IC] || !CC.open[IC] || !FC(cC)) continue;
        const gC = [];
        for (let zC = 1; zC < GI.LASER_D; zC++) {
          const IC = UI(CC.focus, wC, zC);
          FC(IC) || gC.push(IC)
        }
        zC.supports.push(...dG(cC, FC)), 0 === gC.length ? zC.free.push(cC) : (zC.blocked.push(cC), zC.gaps.push(...gC))
      }
      return zC
    }

    function TG(CC, FC, zC) {
      const IC = JI(CC);
      if (!IC.every(FC)) return null;
      const wC = RI(CC, zC);
      return {
        column: IC,
        spots: hG({
          focus: IC[1],
          lasers: [!1, !1, !1, !1],
          open: wC,
          live: [!1, !1, !1, !1],
          on: !1,
          state: "noLasers",
          blockers: []
        }, FC),
        fits: wC.filter(Boolean).length >= GI.MIN_SPOTS
      }
    }
    const BG = GI.LASER_D - .25,
      XG = 4,
      mG = 2,
      LG = 16;
    const lG = {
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
        blendMode: yk.e.Standard,
        soft: !0
      },
      eG = {
        green: lG,
        pink: {
          ...lG,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function sG(CC, FC) {
      const zC = {
        ...FC.params
      };
      for (const [wC, cC] of Object.entries(null !== (IC = FC.keys) && void 0 !== IC ? IC : {})) {
        var IC;
        zC[wC] = CC(cC)
      }
      return zC
    }
    const jG = "buildAFactory2Game:",
      KG = 2 * GI.LASER_D + 1,
      YG = GI.LASER_D;

    function rG(CC) {
      return CC(`${jG}colFocusTip`, {
        need: WG(GI.NOVA_FOCUS)
      })
    }

    function AG(CC, FC) {
      return CC(FC.key, sG(CC, FC))
    }

    function oG(CC) {
      const FC = CC.getStatus();
      return {
        status: FC,
        entry: FC ? CC.entryAtRoot(FC.baf2ColAt) : void 0
      }
    }

    function Cv(CC) {
      const [FC, zC] = (0, IC.useState)((() => oG(CC)));
      return (0, IC.useEffect)((() => (zC(oG(CC)), CC.subscribe((() => {
        zC(oG(CC))
      })))), [CC]), FC
    }

    function Fv(CC, FC) {
      return {
        left: 100 * (YG + CC) / KG + "%",
        top: 100 * (YG + FC) / KG + "%"
      }
    }

    function zv(CC) {
      let {
        status: FC,
        entry: zC
      } = CC;
      const IC = tF(FC.baf2ColLasers),
        wC = tF(FC.baf2ColSpots),
        cC = tF(FC.baf2ColLive),
        gC = !0 === (null === zC || void 0 === zC ? void 0 : zC.on),
        yC = GI.LASER_D,
        kC = [];
      for (let MC = 0; MC < 4; MC++) {
        const [CC, , FC] = fI[MC];
        if (cC[MC]) {
          const zC = 100 * (yC - 1) / KG,
            IC = CC + FC > 0 ? 100 * (YG + 1) / KG : 100 * (YG - (yC - 1)) / KG,
            wC = 100 * (YG + .35) / KG,
            cC = 30 / KG,
            GC = 0 !== CC ? {
              left: `${IC}%`,
              width: `${zC}%`,
              top: `${wC}%`,
              height: `${cC}%`
            } : {
              top: `${IC}%`,
              height: `${zC}%`,
              left: `${wC}%`,
              width: `${cC}%`
            };
          kC.push((0, Xc.jsx)("i", {
            className: qw()("Baf2ColDiagramBeam", {
              Off: !gC
            }),
            style: GC
          }, `beam${MC}`))
        }
        const zC = IC[MC] ? "Baf2ColDiagramLaser" : wC[MC] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        kC.push((0, Xc.jsx)("i", {
          className: zC,
          style: Fv(CC * yC, FC * yC)
        }, `spot${MC}`))
      }
      for (let MC = 0; MC < 4; MC++) {
        if (IC[MC] || !wC[MC]) continue;
        const [CC, , zC] = fI[MC];
        for (const IC of aG(null !== (GC = FC.baf2ColGaps) && void 0 !== GC ? GC : 0, MC)) {
          var GC;
          kC.push((0, Xc.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: Fv(CC * IC, zC * IC)
          }, `gap${MC},${IC}`))
        }
      }
      for (const [MC, , NC] of null !== (vC = null === zC || void 0 === zC ? void 0 : zC.blockers) && void 0 !== vC ? vC : []) {
        var vC, pC, nC;
        const CC = MC - (null !== (pC = null === zC || void 0 === zC ? void 0 : zC.focus[0]) && void 0 !== pC ? pC : 0),
          FC = NC - (null !== (nC = null === zC || void 0 === zC ? void 0 : zC.focus[2]) && void 0 !== nC ? nC : 0);
        kC.push((0, Xc.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: Fv(CC, FC)
        }, `block${CC},${FC}`))
      }
      return (0, Xc.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [kC, (0, Xc.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function Iv(CC) {
      let {
        status: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), IC = tF(FC.baf2ColLive).filter(Boolean).length;
      return (0, Xc.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: rG(zC),
          children: zC(`${jG}colLadder`)
        }), (0, Xc.jsx)("ul", {
          children: [1, 2, 3, 4].map((CC => (0, Xc.jsx)("li", {
            className: qw()({
              On: CC === IC
            }),
            children: zC(`${jG}colLadderChip`, {
              lasers: String(CC),
              time: UG(CC)
            })
          }, CC)))
        })]
      })
    }

    function wv(CC) {
      let {
        item: FC,
        held: zC,
        need: IC,
        cap: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), gC = Math.min(zC, IC);
      return (0, Xc.jsxs)("li", {
        className: qw()("Baf2ColTile", {
          Short: zC < IC
        }),
        children: [(0, Xc.jsx)(cv, {
          item: FC
        }), (0, Xc.jsx)("b", {
          className: "Baf2ColTileValue",
          children: cC(`${jG}colOutOf`, {
            amount: String(gC),
            cap: String(IC)
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Xc.jsx)("i", {
            style: {
              width: 100 * gC / IC + "%"
            }
          })
        }), zC > IC && (0, Xc.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: cC(`${jG}colIntakeHeld`, {
            amount: String(zC),
            cap: String(wC)
          })
        })]
      })
    }

    function cv(CC) {
      let {
        item: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)();
      return (0, Xc.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Pc.h)(zC, FC)
        })]
      })
    }

    function gv(CC) {
      switch (CC.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function yv(CC) {
      var FC, zC, wC;
      let {
        store: cC,
        close: gC
      } = CC;
      const {
        t: yC
      } = (0, Xw.D)(), kC = Iy(), {
        status: GC,
        entry: vC
      } = Cv(cC), [pC, nC] = (0, IC.useState)(null), MC = null === GC || void 0 === GC ? void 0 : GC.baf2ColHold;
      (0, IC.useEffect)((() => {
        nC(null)
      }), [MC]);
      const NC = (0, IC.useRef)({
          p: -1,
          n: 0
        }),
        iC = null !== (FC = null === GC || void 0 === GC ? void 0 : GC.baf2ColP) && void 0 !== FC ? FC : -1;
      iC < NC.current.p && NC.current.n++, NC.current.p = iC;
      const tC = (0, IC.useRef)(null),
        [JC] = (0, IC.useState)((() => {
          return (CC = cC.heldAtOpen()) === nI || CC === MI ? {
            key: `${JG}colBeltItIn`,
            item: CC
          } : null;
          var CC
        }));
      if (!GC) return null;
      const fC = GC.baf2ColMember,
        UC = GC.baf2ColP >= 0,
        SC = OG(GC, tC.current);
      tC.current = SC.draw > 0 ? SC : null;
      const PC = "slowed" === GC.baf2ColState || "noPower" === GC.baf2ColState,
        WC = qG(GC),
        VC = null !== pC && void 0 !== pC ? pC : GC.baf2ColHold,
        aC = DG(GC),
        HC = null === aC && null === JC ? QG(GC) : null,
        RC = UC ? yC(`${jG}colFocusOf`, {
          focus: WG(GC.baf2ColP),
          need: WG(GI.NOVA_FOCUS)
        }) : null;
      return (0, Xc.jsx)(mg.e, {
        close: gC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Xc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Xc.jsx)(Lw.b, {
                  itemName: vI,
                  amount: 0
                })
              }), (0, Xc.jsxs)("div", {
                children: [(0, Xc.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Pc.h)(yC, vI)
                }), (0, Xc.jsx)("p", {
                  children: AG(yC, xG(GC))
                })]
              })]
            }), (0, Xc.jsx)(Lg.m, {
              onClick: gC
            })]
          }), (0, Xc.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Xc.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Xc.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Xc.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: yC(uG(GC), {
                    time: null === WC ? "" : Tc(yC, WC)
                  })
                }), (0, Xc.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Xc.jsx)("i", {
                    style: {
                      width: (UC ? 100 * GC.baf2ColP / GI.NOVA_FOCUS : 0) + "%"
                    }
                  }, NC.current.n)
                }), (0, Xc.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Xc.jsxs)("span", {
                    title: rG(yC),
                    children: [(0, Xc.jsx)("b", {
                      children: WG(SC.focus)
                    }), " ", yC(`${jG}colFocusPerS`)]
                  }), (0, Xc.jsxs)("span", {
                    className: qw()("Baf2ColDraw", {
                      Short: PC
                    }),
                    children: [(0, Xc.jsx)(mw.d, {
                      name: "bolt"
                    }), PC ? yC(`${jG}colDrawOf`, {
                      draw: WG(GC.baf2ColDraw),
                      want: WG(GC.baf2ColWant)
                    }) : yC(`${jG}colPowerPerS`, {
                      rate: WG(SC.draw)
                    })]
                  }), null !== RC && (0, Xc.jsx)("span", {
                    className: "Soft",
                    children: RC
                  })]
                })]
              }), (0, Xc.jsx)("p", {
                className: qw()("Baf2ColState", gv(GC)),
                children: AG(yC, EG(GC))
              }), null !== aC && (0, Xc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yC(aC)
              }), null === aC && null !== JC && (0, Xc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yC(JC.key, {
                  item: (0, Pc.h)(yC, JC.item)
                })
              }), HC && (0, Xc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: yC(HC.key, {
                  target: (0, Pc.h)(yC, HC.target),
                  amount: String(null !== (zC = HC.held) && void 0 !== zC ? zC : 0)
                })
              }), (0, Xc.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Xc.jsx)(wv, {
                  item: nI,
                  held: GC.baf2ColSa,
                  need: GI.NOVA_SA,
                  cap: GI.SA_CAP
                }), (0, Xc.jsx)(wv, {
                  item: MI,
                  held: GC.baf2ColGd,
                  need: GI.NOVA_GD,
                  cap: GI.GD_CAP
                }), (0, Xc.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Xc.jsx)(cv, {
                    item: "Nova Matter"
                  }), (0, Xc.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: yC(`${jG}colNovaHeld`, {
                      amount: String(GC.baf2ColOut),
                      cap: String(GI.OUT_CAP)
                    })
                  }), fC && (0, Xc.jsx)(Lg.q, {
                    className: "Baf2ColTake",
                    disabled: 0 === GC.baf2ColOut,
                    onClick: () => {
                      kC.send(fF, {
                        baf2ColAt: GC.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: yC(`${jG}colTake`)
                  })]
                })]
              }), fC && (0, Xc.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": VC,
                className: qw()("Baf2ColHold", {
                  On: VC
                }),
                onClick: CC => {
                  CC.detail > 0 && CC.currentTarget.blur(), nC(!VC), kC.send(fF, {
                    baf2ColAt: GC.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !VC
                  })
                },
                children: [(0, Xc.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Xc.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Xc.jsx)("b", {
                    children: yC(`${jG}colHold`)
                  }), (0, Xc.jsx)("span", {
                    children: yC(`${jG}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Xc.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Xc.jsx)(zv, {
                status: GC,
                entry: vC
              }), (0, Xc.jsx)("ul", {
                className: "Baf2ColSlots",
                children: RG(GC.baf2ColLasers, GC.baf2ColSpots, GC.baf2ColLive, SC.beamsOn, null !== (wC = GC.baf2ColGaps) && void 0 !== wC ? wC : 0).map((CC => (0, Xc.jsxs)("li", {
                  className: CC.tone,
                  children: [(0, Xc.jsx)("b", {
                    children: AG(yC, CC.title)
                  }), null !== CC.hint && (0, Xc.jsx)("span", {
                    children: AG(yC, CC.hint)
                  })]
                }, CC.dir)))
              }), (0, Xc.jsx)(Iv, {
                status: GC
              })]
            })]
          })]
        })
      })
    }
    const kv = "buildAFactory2Game:",
      Gv = 36e5,
      vv = 864e5;

    function pv(CC, FC, zC) {
      return CC + Math.max(0, zC - FC)
    }

    function nv(CC, FC) {
      if (CC <= 0) return null;
      const zC = FC - CC;
      if (zC < Dc) return [`${kv}islandsPlayedJustNow`];
      if (zC < Gv) return [`${kv}islandsPlayedMinutes`, {
        minutes: String(Math.floor(zC / Dc))
      }];
      if (zC < vv) return [`${kv}islandsPlayedHours`, {
        hours: String(Math.floor(zC / Gv))
      }];
      const IC = Math.floor(zC / vv);
      return 1 === IC ? [`${kv}islandsPlayedDay`] : [`${kv}islandsPlayedDays`, {
        days: String(IC)
      }]
    }

    function Mv(CC) {
      return CC ? 1 === CC ? [`${kv}islandsWaitingOne`] : [`${kv}islandsWaiting`, {
        count: String(CC)
      }] : null
    }

    function Nv(CC, FC, zC) {
      return Math.max(0, Math.ceil((CC + FC - Math.max(zC, CC)) / 1e3))
    }

    function iv(CC) {
      return CC.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function tv(CC) {
      return "Homestead" === CC
    }

    function Jv(CC) {
      return gF(CC.map((CC => CC.baf2IslandName)))
    }

    function fv(CC, FC) {
      return iv(CC).toLowerCase() === iv(FC).toLowerCase()
    }

    function Uv(CC) {
      return `${kv}islandsBlocked${CC[0].toUpperCase()}${CC.slice(1)}`
    }

    function Sv(CC, FC) {
      return Uv("degraded" === CC && 0 === FC ? "stuck" : CC)
    }

    function Pv(CC) {
      return CC.filter((CC => {
        var FC;
        return !CC.baf2IslandActive && void 0 === CC.baf2IslandUnreadable && void 0 === (null === (FC = CC.baf2IslandCoop) || void 0 === FC ? void 0 : FC.baf2CoopState)
      })).length
    }

    function Wv(CC) {
      return "coopMoving" === CC || "coopUnreachable" === CC
    }

    function Vv(CC, FC) {
      const zC = FC > 0;
      return {
        change: null === CC && !zC,
        switch: (null === CC || "degraded" === CC || Wv(CC)) && !zC,
        rename: "loading" !== CC && "degraded" !== CC && "stuck" !== CC
      }
    }

    function av(CC, FC) {
      return void 0 === CC || "corrupt" === CC && FC
    }

    function Hv(CC, FC) {
      const zC = Vv(CC, 0);
      return {
        switch: zC.switch ? FC : 0,
        change: zC.change ? FC : 0
      }
    }

    function Rv(CC, FC, zC) {
      return {
        switch: CC.switch && void 0 === FC,
        delete: CC.change && av(FC, zC)
      }
    }
    const Ov = Yw.d + 15e3;

    function bv(CC, FC, zC) {
      if (null !== CC && void 0 !== CC && CC.untilGone) {
        var IC;
        return !("dismiss" === CC.untilGone && void 0 === (null === (IC = FC.baf2IslandCoop) || void 0 === IC ? void 0 : IC.baf2CoopState)) && zC - CC.atMs < Ov
      }
      return void 0 !== CC && zC - CC.atMs < Yw.d && FC.baf2IslandName === CC.from
    }

    function xv(CC, FC, zC, IC) {
      const wC = new Map;
      for (const cC of FC) {
        const FC = CC.get(cC.baf2IslandId);
        FC && (void 0 !== FC.untilGone || IC < FC.answer) && bv(FC, cC, zC) && wC.set(cC.baf2IslandId, FC)
      }
      return wC.size === CC.size ? CC : wC
    }

    function Zv(CC) {
      return "core" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.core : "islands" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? CC.backToCore : void 0
    }

    function Ev(CC) {
      return `\0${CC}\0`
    }

    function Qv(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const cC of Object.keys(zC)) IC[cC] = Ev(cC);
      let wC = Object.keys(IC).length > 0 ? CC(FC, IC) : CC(FC);
      for (const [cC, gC] of Object.entries(zC)) wC = wC.split(Ev(cC)).join(gC);
      return wC
    }

    function Dv(CC, FC) {
      return CC ? FC ? "enabled" : "disabled" : "hidden"
    }
    const uv = {
      removed: `${kv}islandsCoopRemoved`,
      deleted: `${kv}islandsCoopDeleted`,
      notReady: `${kv}islandsCoopNotReady`,
      gone: `${kv}islandsCoopGone`
    };

    function qv(CC) {
      var FC;
      return "member" !== (null === (FC = CC.baf2IslandCoop) || void 0 === FC ? void 0 : FC.baf2CoopRole) && "newer" !== CC.baf2IslandUnreadable
    }

    function dv(CC) {
      const FC = CC.filter(qv).length;
      return FC <= 1 && FC < CC.length
    }

    function hv(CC, FC) {
      const zC = CC.find((CC => CC.baf2IslandActive)),
        IC = null === zC || void 0 === zC ? void 0 : zC.baf2IslandCoop;
      return zC && "member" === (null === IC || void 0 === IC ? void 0 : IC.baf2CoopRole) ? {
        key: `${kv}islandsKeepOwnMember`,
        names: {
          owner: IC.baf2CoopOwner,
          island: zC.baf2IslandName
        }
      } : {
        key: FC ? `${kv}islandsKeepOwn` : `${kv}islandsKeepOwnSolo`
      }
    }

    function Tv(CC, FC, zC, IC, wC, cC) {
      const gC = CC.baf2IslandActive,
        yC = CC.baf2IslandUnreadable,
        kC = CC.baf2IslandCoop,
        GC = Rv(FC, yC, IC),
        vC = gC && void 0 !== kC && void 0 === kC.baf2CoopState && "coopUnreachable" === cC,
        pC = {
          switch: Dv((!gC || vC) && void 0 === yC, vC || GC.switch),
          switchLabel: vC ? "tryAgain" : "switch",
          rename: Dv(!0, FC.rename),
          delete: Dv(!gC, GC.delete),
          deleteWaits: !gC && av(yC, IC),
          people: Dv(void 0 !== CC.baf2IslandInvitable || wC && gC && void 0 === yC && void 0 === kC, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        nC = !gC && GC.delete;
      if (void 0 === kC) return zC ? {
        ...pC,
        delete: Dv(!gC, !1),
        deleteWaits: !1,
        note: nC ? {
          key: `${kv}islandsCoopKeepOwn`
        } : null
      } : pC;
      const MC = kC.baf2CoopState,
        NC = kC.baf2CoopMembers.length > 1,
        iC = {
          ...pC,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== MC && "member" === kC.baf2CoopRole) return {
        ...iC,
        dismiss: Dv(!0, FC.rename),
        note: {
          key: uv[MC],
          names: {
            owner: kC.baf2CoopOwner
          }
        }
      };
      if (void 0 !== MC) {
        let CC = {
          key: `${kv}islandsCoopOwnLost`
        };
        return nC && NC ? CC = {
          key: `${kv}islandsCoopDeleteMembers`
        } : nC && zC && (CC = {
          key: `${kv}islandsCoopKeepOwn`
        }), {
          ...iC,
          delete: Dv(!gC, GC.delete && !NC && !zC),
          deleteWaits: pC.deleteWaits && !NC && !zC,
          note: CC
        }
      }
      if ("member" === kC.baf2CoopRole) return {
        ...pC,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: Dv(!0, gC ? FC.switch : FC.rename)
      };
      const tC = kC.baf2CoopManageHere;
      let JC = null;
      var fC;
      tC || gC ? nC && NC ? JC = {
        key: `${kv}islandsCoopDeleteMembers`
      } : nC && zC && (JC = {
        key: `${kv}islandsCoopKeepOwn`
      }) : JC = {
        key: null !== (fC = kC.baf2CoopLeft) && void 0 !== fC && fC.length ? `${kv}islandsCoopManageThereClaim` : `${kv}islandsCoopManageThere`
      };
      return {
        ...pC,
        rename: Dv(!0, FC.rename && tC),
        delete: Dv(!gC, GC.delete && !NC && !zC),
        deleteWaits: pC.deleteWaits && !NC && !zC,
        people: "enabled",
        peopleLabel: "players",
        unshare: Dv(tC && gC && !NC, FC.change),
        remove: tC,
        note: JC
      }
    }

    function Bv(CC) {
      var FC;
      const zC = CC.baf2IslandCoop;
      if ("owner" !== (null === zC || void 0 === zC ? void 0 : zC.baf2CoopRole) || void 0 !== zC.baf2CoopState || null === (FC = zC.baf2CoopLeft) || void 0 === FC || !FC.length) return null;
      const IC = CC.baf2IslandActive && zC.baf2CoopManageHere;
      return {
        left: zC.baf2CoopLeft,
        claim: IC,
        goThere: !IC && zC.baf2CoopManageHere
      }
    }

    function Xv(CC) {
      return 1 === CC ? [`${kv}islandsLeftItemsOne`] : [`${kv}islandsLeftItems`, {
        count: String(CC)
      }]
    }

    function mv(CC) {
      return CC.baf2CoopMembers.length >= CC.baf2CoopMax
    }

    function Lv(CC, FC) {
      const zC = CC.baf2IslandCoop;
      return zC && mv(zC) || null !== FC ? void 0 : CC.baf2IslandInvitable
    }

    function lv(CC, FC) {
      const zC = CC.baf2IslandCoop;
      return zC && mv(zC) ? {
        key: `${kv}islandsCoopFull`,
        params: {
          max: String(zC.baf2CoopMax)
        }
      } : void 0 !== CC.baf2IslandInvitable && null === FC || zC && !zC.baf2CoopManageHere ? null : "degraded" === FC || "stuck" === FC ? {
        key: `${kv}islandsInviteNotLoaded`
      } : null === FC || GF(FC) || Wv(FC) ? {
        key: `${kv}islandsInviteGoThere`
      } : {
        key: `${kv}islandsInviteBusy`
      }
    }

    function ev(CC, FC, zC, IC) {
      return (null !== CC && void 0 !== CC ? CC : []).filter((CC => FC + CC.baf2InviteLeftMs > zC && !IC.has(CC.baf2InviteId)))
    }

    function sv(CC, FC, zC, IC, wC) {
      return zC ? {
        join: !1,
        note: {
          key: `${kv}islandsJoinTooMany`,
          params: {
            max: String(IC)
          }
        }
      } : CC.baf2InvitePlayers >= wC ? {
        join: !1,
        note: {
          key: `${kv}islandsJoinFull`
        }
      } : {
        join: FC.switch,
        note: null
      }
    }

    function jv(CC, FC, zC) {
      return void 0 !== CC && FC < CC.answer && zC - CC.atMs < Yw.d
    }
    var Kv = zC(4870),
      Yv = zC(1670);
    const rv = "buildAFactory2Game:";

    function Av(CC, FC) {
      return {
        onKeyDown: zC => {
          zC.stopPropagation(), (0, Yv.e)(zC.nativeEvent) || ("Enter" === zC.key ? (zC.preventDefault(), CC()) : "Escape" === zC.key && (zC.preventDefault(), FC()))
        }
      }
    }

    function ov(CC) {
      return {
        onKeyDown: FC => {
          "Escape" !== FC.key || FC.nativeEvent.isComposing || (FC.preventDefault(), FC.stopPropagation(), CC())
        }
      }
    }

    function Cp(CC) {
      CC.currentTarget.select()
    }

    function Fp(CC, FC) {
      (0, IC.useEffect)((() => {
        var zC;
        CC && (null === (zC = FC.current) || void 0 === zC || zC.scrollIntoView({
          block: "nearest"
        }))
      }), [CC, FC])
    }

    function zp(CC, FC, zC, IC) {
      if (!CC || CC.height <= 0 || CC.right <= FC.left || CC.left >= FC.right) return null;
      const wC = Math.max(IC, CC.bottom + 8);
      return {
        marginTop: Math.round(wC - IC),
        maxHeight: Math.max(0, Math.floor(zC - wC - IC))
      }
    }

    function Ip(CC) {
      const [FC, zC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        const FC = document.querySelector(".UiRequests"),
          IC = CC.current;
        if (!FC || !IC || "undefined" === typeof ResizeObserver) return;
        const wC = () => {
          const CC = FC.getBoundingClientRect(),
            wC = IC.getBoundingClientRect(),
            cC = IC.parentElement,
            gC = cC && parseFloat(getComputedStyle(cC).paddingTop) || 0,
            yC = zp(CC, wC, window.innerHeight, gC);
          zC((CC => (null === CC || void 0 === CC ? void 0 : CC.marginTop) === (null === yC || void 0 === yC ? void 0 : yC.marginTop) && (null === CC || void 0 === CC ? void 0 : CC.maxHeight) === (null === yC || void 0 === yC ? void 0 : yC.maxHeight) ? CC : yC))
        };
        wC();
        const cC = new ResizeObserver(wC);
        cC.observe(FC);
        const gC = (0, Kv.n)(wC);
        return () => {
          cC.disconnect(), gC()
        }
      }), [CC]), FC
    }

    function wp() {
      (0, IC.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function cp(CC) {
      (0, IC.useEffect)((() => {
        var FC;
        null === (FC = CC.current) || void 0 === FC || FC.focus()
      }), [CC])
    }

    function gp(CC) {
      const [FC, zC] = (0, IC.useState)(Date.now);
      return (0, IC.useEffect)((() => {
        const FC = window.setInterval((() => {
          zC(Date.now())
        }), CC);
        return () => {
          window.clearInterval(FC)
        }
      }), [CC]), FC
    }

    function yp(CC) {
      let {
        tier: FC,
        t: zC
      } = CC;
      const {
        kind: IC,
        short: wC
      } = JC(FC), cC = NC(FC, iC), gC = zC(`${rv}${cC.key}`, {
        ...cC.params,
        name: zC(`${rv}${fC(FC).nameKey}`)
      });
      return (0, Xc.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Xc.jsx)("span", {
          className: qw()("Baf2IslandTierPip", {
            Stage: "tier" !== IC
          }),
          "aria-hidden": "true",
          children: wC
        }), gC]
      })
    }

    function kp(CC) {
      let {
        note: FC,
        className: zC,
        t: IC
      } = CC;
      return (0, Xc.jsx)("p", {
        className: qw()("Baf2IslandNote", zC),
        children: Qv(IC, FC.key, FC.names, FC.params)
      })
    }
    const Gp = "buildAFactory2Game:";

    function vp(CC) {
      let {
        message: FC,
        arrivedAtMs: zC,
        close: wC,
        leave: cC
      } = CC;
      const gC = Iy(),
        {
          t: yC
        } = (0, Xw.D)(),
        kC = gp(1e3),
        GC = (0, IC.useRef)(null);
      wp(), (0, IC.useEffect)((() => {
        var CC;
        null === (CC = GC.current) || void 0 === CC || CC.focus()
      }), []);
      const vC = Nv(zC, FC.baf2TransferInMs, kC),
        pC = zC + FC.baf2TransferInMs - 1e3,
        [nC, MC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        const CC = window.setTimeout((() => {
          MC(pC)
        }), Math.max(0, pC - Date.now()));
        return () => {
          window.clearTimeout(CC)
        }
      }), [pC]);
      const NC = nC === pC || kC >= pC,
        iC = FC.baf2TransferIsland,
        tC = FC.baf2TransferOwner;
      return (0, Xc.jsx)(mg.e, {
        close: wC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Xc.jsxs)("section", {
          ref: GC,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === tC ? Qv(yC, `${Gp}islandsTransferOwn`, {
                  island: iC
                }) : Qv(yC, `${Gp}islandsTransfer`, {
                  island: iC,
                  owner: tC
                })
              }), (0, Xc.jsx)("p", {
                children: NC ? yC(`${Gp}islandsTransferNow`) : yC(`${Gp}islandsTransferIn`, {
                  time: Tc(yC, vC)
                })
              })]
            }), (0, Xc.jsx)(Lg.m, {
              ariaLabel: yC(`${Gp}islandsClose`),
              onClick: wC
            })]
          }), !NC && (0, Xc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Xc.jsx)("p", {
              className: "Baf2TransferNote",
              children: yC(`${Gp}islandsTransferNote`)
            }), (0, Xc.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Xc.jsx)(Lg.h, {
                onClick: () => {
                  gC.send(kF, {
                    baf2CoopAction: "stay"
                  }), cC()
                },
                children: yC(`${Gp}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var pp = zC(1981),
      np = zC(1483),
      Mp = zC.n(np);
    const Np = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);

    function ip(CC, FC, zC) {
      return 1 !== zC && Np.has(CC) ? Bw(FC) : null
    }
    const tp = "buildAFactory2Game:",
      Jp = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function fp(CC, FC, zC) {
      return void 0 === FC ? zC : "string" === typeof FC ? FC : Array.isArray(FC) ? FC.map((FC => "string" === typeof FC ? FC : "translationKey" in FC ? CC(FC.translationKey) : "")).join("") : CC(FC.translationKey)
    }

    function Up(CC, FC) {
      var zC;
      return FC.length < 2 ? null !== (zC = FC[0]) && void 0 !== zC ? zC : "" : CC(`${tp}listAnd`, {
        rest: FC.slice(0, -1).join(CC(`${tp}listComma`)),
        last: FC[FC.length - 1]
      })
    }

    function Sp(CC) {
      const FC = {};
      for (const [zC, IC] of Object.entries(null !== CC && void 0 !== CC ? CC : {})) FC[zC] = IC < 0 ? hc(IC) : IC.toLocaleString("en-US");
      return FC
    }

    function Pp(CC, FC) {
      const zC = FC ? "touch" : "mouse";
      return {
        use: CC(`${tp}lookUse_${zC}`),
        Use: CC(`${tp}lookUseStart_${zC}`)
      }
    }
    const Wp = (0, IC.memo)((function(CC) {
      let {
        item: FC
      } = CC;
      return (0, Xc.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Xc.jsx)(Lw.b, {
          itemName: FC,
          amount: 0
        })
      })
    }));

    function Vp(CC) {
      let {
        label: FC,
        percent: zC,
        progress: IC
      } = CC;
      return (0, Xc.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${FC}: ${IC}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": zC,
          children: (0, Xc.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${zC}%`
            }
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: IC
        })]
      })
    }

    function ap(CC) {
      let {
        chips: FC
      } = CC;
      return (0, Xc.jsx)("span", {
        className: "Baf2QuestChips",
        children: FC.map((CC => {
          let [FC, zC, IC] = CC;
          const wC = zC >= IC;
          return (0, Xc.jsxs)("span", {
            className: qw()("Baf2QuestChip", {
              Met: wC
            }),
            children: [(0, Xc.jsx)(Wp, {
              item: FC
            }), (0, Xc.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: wC ? `\u2713${IC}` : `${zC}/${IC}`
            })]
          }, FC)
        }))
      })
    }

    function Hp(CC, FC) {
      const {
        key: zC,
        params: IC
      } = NC(FC, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return CC(`${tp}${zC}`, {
        ...IC,
        name: CC(`${tp}${fC(FC).nameKey}`)
      })
    }

    function Rp(CC) {
      let {
        core: FC,
        t: zC
      } = CC;
      const [IC, wC] = FC, cC = wC > 0 ? Math.floor(100 * IC / wC) : 100;
      return (0, Xc.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": zC(`${tp}questCoreLabel`, {
          have: String(IC),
          need: String(wC)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": cC,
        children: [(0, Xc.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: zC(`${tp}questCore`, {
            percent: String(cC)
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Xc.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${cC}%`
            }
          })
        })]
      })
    }

    function Op(CC) {
      let {
        rows: FC,
        t: zC
      } = CC;
      const IC = FC.filter((CC => CC.done)).length;
      return (0, Xc.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": zC(`${tp}questStepsProgress`, {
          done: String(IC),
          total: String(FC.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": FC.length,
        "aria-valuenow": IC,
        children: FC.map((CC => (0, Xc.jsx)("span", {
          className: qw()("Baf2QuestSegment", {
            Done: CC.done,
            Current: CC.current
          })
        }, CC.id)))
      })
    }
    const bp = (0, IC.memo)(Zp, xp);

    function xp(CC, FC) {
      const zC = zC => CC.view.itemNames[zC] === FC.view.itemNames[zC];
      return CC.t === FC.t && CC.extra === FC.extra && (null === CC.row.item || zC(CC.row.item)) && CC.row.madeFor.every(zC) && CC.row.also.every(zC) && Mp()(CC.row, FC.row)
    }

    function Zp(CC) {
      let {
        row: FC,
        view: zC,
        t: IC,
        extra: wC
      } = CC;
      const {
        isTouchScreen: cC
      } = (0, Zw.q)(["isTouchScreen"]), gC = FC.item ? ip(FC.key, FC.item, FC.total) : null, yC = gC ? IC(gC) : FC.item ? fp(IC, zC.itemNames[FC.item], FC.item) : "", kC = FC.also.map((CC => fp(IC, zC.itemNames[CC], CC))), GC = kC.join(", "), vC = Up(IC, [yC, ...kC]), pC = IC(`${tp}${FC.key}`, {
        ...Pp(IC, cC),
        ...Sp(FC.params),
        item: yC,
        also: GC,
        itemList: vC,
        total: String(FC.total)
      }), [nC, ...MC] = pC.split("\n"), NC = FC.total > 1 && !FC.done && !FC.away;
      return (0, Xc.jsxs)("li", {
        className: qw()("Baf2QuestStep", {
          Done: FC.done,
          Current: FC.current,
          JustFinished: FC.justFinished,
          Away: FC.away
        }),
        children: [!FC.done && null !== FC.item && (0, Xc.jsx)(Wp, {
          item: FC.item
        }), (FC.done || null === FC.item) && (0, Xc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: FC.done ? "\u2713" : "\u25cb"
        }), (0, Xc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Xc.jsx)("strong", {
            children: nC
          }), MC.length > 0 && (0, Xc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: MC.join(" ")
          }), !FC.done && FC.madeFor.length > 0 && (0, Xc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: IC("buildAFactory2Game:questRowFor", {
              items: FC.madeFor.map((CC => fp(IC, zC.itemNames[CC], CC))).join(" \u2192 ")
            })
          }), NC && (0, Xc.jsx)(Vp, {
            label: nC,
            percent: Math.round(100 * FC.amount / FC.total),
            progress: `${FC.amount.toLocaleString("en-US")}/${FC.total.toLocaleString("en-US")}`
          }), !FC.done && !FC.away && FC.chips && FC.chips.length > 0 && (0, Xc.jsx)(ap, {
            chips: FC.chips
          }), wC]
        })]
      })
    }
    const Ep = "buildAFactory2Game:",
      Qp = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Dp = {
        on: `${Ep}tutorialButtonOn`,
        hud: `${Ep}tutorialButtonHud`,
        off: `${Ep}tutorialButtonOff`
      },
      qp = {
        on: `${Ep}tutorialPickedOn`,
        hud: `${Ep}tutorialPickedHud`,
        off: `${Ep}tutorialPickedOff`
      };
    class dp {
      constructor(CC, FC, zC) {
        this.requests = CC, this.quests = FC, this.toasts = zC
      }
      next() {
        const CC = QC(this.quests.get().tutorial),
          FC = this.quests.setTutorial(CC);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: CC,
          baf2TutorialSeq: FC
        }), this.toasts.show({
          baf2ToastText: [(0, sC.Xc)({
            translationKey: qp[CC]
          }, sC.x.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function hp(CC, FC) {
      let zC = null,
        IC = () => {};
      const wC = FC => {
        var wC;
        let {
          tutorial: cC,
          tutorialKnown: gC
        } = FC;
        (null === (wC = zC) || void 0 === wC ? void 0 : wC.tutorial) === cC && zC.tutorialKnown === gC || (zC = {
          tutorial: cC,
          tutorialKnown: gC
        }, IC = (0, bw.p)({
          id: "baf2Tutorial",
          order: -1,
          labelKey: Dp[cC],
          icon: {
            kind: "icon",
            name: Qp[cC]
          },
          iconOnly: !0,
          disabled: !gC,
          className: "Baf2TutorialButton",
          onClick: () => {
            CC.next()
          }
        }))
      };
      wC(FC.get());
      const cC = jw.k.subscribe(rw, wC);
      return () => {
        jw.k.unsubscribe(cC), IC()
      }
    }

    function Tp(CC, FC) {
      let [zC, IC] = FC;
      return CC(`${tp}${zC}`, Sp(IC))
    }

    function Bp(CC) {
      let [FC, zC] = CC;
      return FC + JSON.stringify(zC)
    }

    function Xp(CC) {
      let {
        goal: FC,
        t: zC
      } = CC;
      return FC ? (0, Xc.jsx)("span", {
        className: "Baf2BookGoal",
        children: zC(`${tp}${FC}`)
      }) : null
    }

    function mp(CC) {
      let {
        view: FC,
        t: zC
      } = CC;
      if (!FC.name) return null;
      const IC = gc(FC.rows);
      return (0, Xc.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: zC(`${tp}currentQuest`)
        }), (0, Xc.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Tp(zC, FC.name)
        }), (0, Xc.jsx)(Xp, {
          goal: FC.goal,
          t: zC
        }), IC.length > 1 && (0, Xc.jsx)(Op, {
          rows: IC,
          t: zC
        }), (0, Xc.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: FC.rows.map((CC => (0, Xc.jsx)(bp, {
            row: CC,
            view: FC,
            t: zC
          }, CC.id)))
        }), FC.reward && (0, Xc.jsxs)("span", {
          className: "Baf2BookReward",
          children: [zC(`${tp}questReward`), (0, Xc.jsx)(Wp, {
            item: FC.reward
          }), fp(zC, FC.itemNames[FC.reward], FC.reward)]
        })]
      })
    }

    function Lp(CC) {
      let {
        quest: FC,
        upcoming: zC,
        t: IC
      } = CC;
      return (0, Xc.jsxs)("li", {
        className: qw()("Baf2BookQuest", {
          Done: FC[3],
          Upcoming: zC
        }),
        children: [(0, Xc.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: FC[3] ? "\u2713" : "\u25cb"
        }), (0, Xc.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Xc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Tp(IC, FC)
          }), (0, Xc.jsx)(Xp, {
            goal: FC[2],
            t: IC
          })]
        })]
      })
    }

    function lp(CC) {
      let {
        done: FC,
        total: zC,
        t: IC
      } = CC;
      const wC = zC > 0 ? Math.round(100 * FC / zC) : 0,
        cC = IC(`${tp}questBookChapterProgress`, {
          done: String(FC),
          total: String(zC)
        });
      return (0, Xc.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": cC,
          "aria-valuemin": 0,
          "aria-valuemax": zC,
          "aria-valuenow": FC,
          children: (0, Xc.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${wC}%`
            }
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2BookProgressText",
          children: cC
        })]
      })
    }

    function ep(CC) {
      let {
        view: FC,
        tier: zC,
        quests: IC,
        t: wC
      } = CC;
      const cC = zC === FC.tier,
        gC = (null !== IC && void 0 !== IC ? IC : []).filter((CC => !CC[4])),
        yC = (null !== IC && void 0 !== IC ? IC : []).filter((CC => CC[4])),
        kC = gC.filter((CC => CC[3])).length,
        GC = cC && FC.name ? Bp(FC.name) : null,
        vC = gC.findIndex((CC => !CC[3] && Bp(CC) === GC));
      return (0, Xc.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Xc.jsx)("h3", {
            children: Hp(wC, zC)
          }), gC.length > 0 && (0, Xc.jsx)(lp, {
            done: kC,
            total: gC.length,
            t: wC
          }), cC && FC.core && (0, Xc.jsx)(Rp, {
            core: FC.core,
            t: wC
          })]
        }), (0, Xc.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === IC && cC && (0, Xc.jsx)(mp, {
            view: FC,
            t: wC
          }), gC.map(((CC, zC) => zC === vC ? (0, Xc.jsx)(mp, {
            view: FC,
            t: wC
          }, Bp(CC)) : (0, Xc.jsx)(Lp, {
            quest: CC,
            upcoming: !CC[3],
            t: wC
          }, Bp(CC))))]
        }), cC && FC.side && (0, Xc.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Xc.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: wC(`${tp}questSide`)
          }), (0, Xc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Tp(wC, FC.side.name)
          }), (0, Xc.jsx)(Xp, {
            goal: FC.side.goal,
            t: wC
          }), (0, Xc.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Xc.jsx)(bp, {
              row: FC.side.row,
              view: FC,
              t: wC
            })
          })]
        }), yC.length > 0 && (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: wC(`${tp}questBookSidesDone`)
          }), (0, Xc.jsx)("ol", {
            className: "Baf2BookQuests",
            children: yC.map((CC => (0, Xc.jsx)(Lp, {
              quest: CC,
              upcoming: !1,
              t: wC
            }, Bp(CC))))
          })]
        })]
      })
    }

    function sp(CC) {
      var FC, zC, cC;
      let {
        store: gC,
        tutorial: yC,
        close: kC
      } = CC;
      const {
        t: GC
      } = (0, Xw.D)(), pC = (0, pp.g)(rw, gC.get()), nC = null !== (FC = pC.tier) && void 0 !== FC ? FC : 1, [MC, NC] = (0, IC.useState)(null), iC = (null === MC || void 0 === MC ? void 0 : MC.at) === nC ? MC.tier : nC, fC = (0, IC.useRef)(null), UC = null !== pC.chapters;
      (0, IC.useEffect)((() => {
        var CC;
        fC.current && (fC.current.scrollTop = 0);
        const FC = null === (CC = fC.current) || void 0 === CC ? void 0 : CC.querySelector(".Baf2BookQuest.Current");
        if (fC.current && FC) {
          const CC = FC.getBoundingClientRect().bottom - fC.current.getBoundingClientRect().bottom;
          CC > 0 && (fC.current.scrollTop += Math.min(CC, FC.getBoundingClientRect().top - fC.current.getBoundingClientRect().top))
        }
      }), [iC, UC]);
      const SC = null === (zC = pC.chapters) || void 0 === zC ? void 0 : zC.find((CC => {
        let [FC] = CC;
        return FC === iC
      }));
      return (0, Xc.jsx)(mg.e, {
        close: kC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: Jp,
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: GC(`${tp}questBookTitle`)
            }), (0, Xc.jsx)(Lg.q, {
              className: "Baf2BookTutorialButton",
              disabled: !pC.tutorialKnown,
              ariaLabel: GC(Dp[pC.tutorial]),
              title: GC(Dp[pC.tutorial]),
              onClick: () => {
                yC.next()
              },
              children: (0, Xc.jsx)(mw.d, {
                name: Qp[pC.tutorial]
              })
            }), (0, Xc.jsx)(Lg.m, {
              onClick: kC
            })]
          }), (0, Xc.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": GC(`${tp}questBookChapters`),
            "data-pad-initial-area": !0,
            children: wC.slice(0, vC()).map(((CC, FC) => {
              const zC = FC + 1,
                {
                  kind: IC,
                  short: wC
                } = JC(zC),
                cC = tC(zC, nC),
                gC = cC ? GC(`${tp}coreAtomicHidden`) : Hp(GC, zC);
              return (0, Xc.jsx)("li", {
                children: (0, Xc.jsx)("button", {
                  type: "button",
                  className: qw()({
                    Stage: "tier" !== IC,
                    Atomic: "atomic" === IC,
                    Current: zC === nC,
                    Selected: zC === iC
                  }),
                  disabled: zC > nC,
                  "aria-pressed": zC === iC,
                  "aria-label": gC,
                  title: cC ? void 0 : gC,
                  onClick: () => {
                    NC({
                      tier: zC,
                      at: nC
                    })
                  },
                  children: cC ? "?" : wC
                })
              }, CC.nameKey)
            }))
          }), (0, Xc.jsxs)("div", {
            ref: fC,
            className: "Baf2BookBody",
            children: [Ic(pC) && iC === nC && (0, Xc.jsx)("p", {
              className: "Baf2BookEmpty",
              children: GC(`${tp}questBookAllDone`)
            }), (0, Xc.jsx)(ep, {
              view: pC,
              tier: iC,
              quests: null !== (cC = null === SC || void 0 === SC ? void 0 : SC[1]) && void 0 !== cC ? cC : null,
              t: GC
            })]
          })]
        })
      })
    }
    const jp = "buildAFactory2Game:";

    function Kp(CC) {
      let {
        tiers: FC,
        from: zC,
        tier: IC,
        shown: wC,
        Ii: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = FC.map(((CC, FC) => {
        const yC = zC + FC,
          {
            kind: kC,
            short: GC
          } = JC(yC),
          vC = tC(yC, IC);
        return (0, Xc.jsx)("li", {
          children: (0, Xc.jsx)("button", {
            type: "button",
            className: qw()({
              Stage: "tier" !== kC,
              Silhouette: vC,
              Reached: yC <= IC,
              Current: yC === IC,
              Next: yC === IC + 1,
              Selected: yC === wC
            }),
            disabled: vC,
            "aria-pressed": yC === wC,
            "aria-label": vC ? gC(`${jp}coreAtomicHidden`) : void 0,
            title: vC ? void 0 : gC(`${jp}${CC.nameKey}`),
            onClick: () => {
              cC(yC)
            },
            children: vC ? "?" : GC
          })
        }, CC.nameKey)
      }));
      return (0, Xc.jsx)(Xc.Fragment, {
        children: yC
      })
    }

    function Yp(CC) {
      let {
        id: FC,
        label: zC,
        tiers: IC,
        from: wC,
        ...cC
      } = CC;
      return (0, Xc.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Xc.jsx)("span", {
          id: FC,
          className: "Baf2CoreLadderLabel",
          children: zC
        }), (0, Xc.jsx)("ol", {
          "aria-labelledby": FC,
          children: (0, Xc.jsx)(Kp, {
            ...cC,
            tiers: IC,
            from: wC
          })
        })]
      })
    }

    function rp(CC) {
      const {
        t: FC
      } = (0, Xw.D)(), zC = wC.findIndex((CC => void 0 !== CC.stage)), IC = wC.findIndex((CC => void 0 !== CC.reactorTier)), cC = zC < 0 ? wC : wC.slice(0, zC), gC = zC < 0 ? [] : wC.slice(zC, IC < 0 ? void 0 : IC), kC = IC < 0 || !yC() ? [] : wC.slice(IC);
      return (0, Xc.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Xc.jsx)(Yp, {
          ...CC,
          id: "baf2CoreTiersLabel",
          label: FC(`${jp}coreTiersLabel`),
          tiers: cC,
          from: 1
        }), gC.length > 0 && (0, Xc.jsx)(Yp, {
          ...CC,
          id: "baf2CoreStagesLabel",
          label: FC(`${jp}coreStagesLabel`),
          tiers: gC,
          from: zC + 1
        }), kC.length > 0 && (0, Xc.jsx)(Yp, {
          ...CC,
          id: "baf2CoreAtomicLabel",
          label: FC(`${jp}coreAtomicLabel`),
          tiers: kC,
          from: IC + 1
        })]
      })
    }
    const Ap = "buildAFactory2Game:";

    function op(CC) {
      let {
        item: FC,
        itemNames: zC,
        children: IC
      } = CC;
      return (0, Xc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Xc.jsx)(lw.d, {
          text: zC[FC]
        }), IC]
      })
    }

    function Cn(CC) {
      const FC = new Map;
      for (const {
          block: IC
        }
        of CC.newDeposits) {
        var zC;
        FC.set(IC, (null !== (zC = FC.get(IC)) && void 0 !== zC ? zC : 0) + 1)
      }
      return [...FC]
    }

    function Fn(CC) {
      let {
        value: FC,
        label: zC,
        more: IC
      } = CC;
      return (0, Xc.jsxs)("li", {
        children: [(0, Xc.jsx)("strong", {
          children: FC
        }), (0, Xc.jsx)("span", {
          children: zC
        }), IC > 0 && (0, Xc.jsxs)("em", {
          children: ["+", IC]
        })]
      })
    }

    function zn(CC) {
      let {
        items: FC,
        itemNames: zC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), [cC, gC] = (0, IC.useState)(null), yC = null !== cC && FC.includes(cC) ? cC : null;
      return (0, Xc.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Xc.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: wC(`${Ap}coreRewardUnlocks`)
        }), (0, Xc.jsx)("ul", {
          children: FC.map((CC => (0, Xc.jsx)("li", {
            children: (0, Xc.jsx)("button", {
              type: "button",
              className: qw()("Baf2PanelIcon", {
                Picked: CC === yC
              }),
              title: (0, Pc.h)(wC, CC),
              "aria-label": (0, Pc.h)(wC, CC),
              "aria-pressed": CC === yC,
              onClick: () => {
                gC(CC === yC ? null : CC)
              },
              children: (0, Xc.jsx)(Lw.b, {
                itemName: CC,
                amount: 0
              })
            })
          }, CC)))
        }), (0, Xc.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== yC && (0, Xc.jsxs)(Xc.Fragment, {
            children: [(0, Xc.jsx)(lw.d, {
              text: zC[yC]
            }), " \xb7 ", (0, Xc.jsx)(lw.d, {
              text: zC[bC(yC)]
            })]
          }), null === yC && wC(`${Ap}coreRecipeTap`)]
        })]
      })
    }

    function In(CC) {
      var FC, zC;
      let {
        def: IC,
        tier: wC,
        itemNames: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = wC > 1 ? fC(wC - 1) : void 0, kC = Math.round(2 * IC.islandRadius), GC = yC ? Math.round(2 * yC.islandRadius) : kC, vC = wC >= 3 ? bI(wC) : null;
      return (0, Xc.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Xc.jsxs)("ul", {
          className: qw()("Baf2CoreStats", {
            Four: null !== vC
          }),
          children: [(0, Xc.jsx)(Fn, {
            value: `${kC}\xd7${kC}`,
            label: gC(`${Ap}coreStatIsland`),
            more: kC - GC
          }), (0, Xc.jsx)(Fn, {
            value: String(IC.machineAllowance),
            label: gC(`${Ap}coreStatMachines`),
            more: IC.machineAllowance - (null !== (FC = null === yC || void 0 === yC ? void 0 : yC.machineAllowance) && void 0 !== FC ? FC : IC.machineAllowance)
          }), (0, Xc.jsx)(Fn, {
            value: String(IC.beltAllowance),
            label: gC(`${Ap}coreStatBelts`),
            more: IC.beltAllowance - (null !== (zC = null === yC || void 0 === yC ? void 0 : yC.beltAllowance) && void 0 !== zC ? zC : IC.beltAllowance)
          }), null !== vC && (0, Xc.jsx)(Fn, {
            value: String(vC),
            label: gC(`${Ap}coreStatStorage`),
            more: vC - (yC ? bI(wC - 1) : vC)
          })]
        }), IC.reward && (0, Xc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Xc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: gC(`${Ap}coreRewardItem`)
          }), (0, Xc.jsx)(op, {
            item: IC.reward,
            itemNames: cC
          })]
        }), IC.newDeposits.length > 0 && (0, Xc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Xc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: gC(IC.newDeposits.length > 1 ? `${Ap}coreRewardDeposits` : `${Ap}coreRewardDeposit`)
          }), Cn(IC).map((CC => {
            let [FC, zC] = CC;
            return (0, Xc.jsx)(op, {
              item: FC,
              itemNames: cC,
              children: zC > 1 && ` \xd7${zC}`
            }, FC)
          }))]
        }), IC.unlocks.length > 0 && (0, Xc.jsx)(zn, {
          items: IC.unlocks,
          itemNames: cC
        }), (0, Xc.jsx)(wn, {
          tier: wC
        })]
      })
    }

    function wn(CC) {
      let {
        tier: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), IC = Rw[FC];
      if (!IC) return null;
      const wC = Hw(FC, 0, 0).barrierMax !== Hw(FC - 1, 0, 0).barrierMax;
      return (0, Xc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: wC ? Jw.Chestplate : tw,
            amount: 0
          })
        }), zC(`${Ap}gearPerkLine`, {
          perk: zC(`${Ap}${IC}`)
        })]
      })
    }

    function cn(CC, FC) {
      return null === CC ? FC : CC.value
    }

    function gn(CC, FC, zC) {
      return {
        value: CC,
        atMs: zC,
        armed: !Object.is(CC, FC)
      }
    }

    function yn(CC, FC, zC, IC) {
      return null === CC || zC - CC.atMs >= IC ? null : Object.is(CC.value, FC) ? CC.armed ? null : CC : CC.armed ? CC : {
        ...CC,
        armed: !0
      }
    }

    function kn(CC, FC, zC, IC) {
      var wC;
      let cC = null;
      for (const [gC, yC] of CC) {
        const wC = yn(yC, FC(gC), zC, IC);
        wC !== yC && (cC ??= new Map(CC), null === wC ? cC.delete(gC) : cC.set(gC, wC))
      }
      return null !== (wC = cC) && void 0 !== wC ? wC : CC
    }

    function Gn(CC, FC) {
      const zC = FC.filter((FC => {
        var zC;
        return !1 !== (null === (zC = CC.get(FC)) || void 0 === zC ? void 0 : zC.value)
      }));
      for (const [IC, wC] of CC) wC.value && !FC.includes(IC) && zC.push(IC);
      return zC
    }

    function vn(CC, FC) {
      const [zC, wC] = (0, IC.useState)((() => new Map)), cC = () => {
        wC((FC => kn(FC, CC, Date.now(), Yw.d)))
      };
      (0, IC.useEffect)((() => {
        cC()
      }), [FC]), (0, IC.useEffect)((() => {
        if (0 === zC.size) return;
        const CC = Math.min(...[...zC.values()].map((CC => CC.atMs))),
          FC = setTimeout(cC, Math.max(0, CC + Yw.d - Date.now()) + 1);
        return () => {
          clearTimeout(FC)
        }
      }), [zC, FC]);
      return [zC, (FC, zC) => {
        wC((IC => {
          const wC = new Map(IC);
          return wC.set(FC, gn(zC, CC(FC), Date.now())), wC
        }))
      }]
    }

    function pn(CC) {
      var FC;
      const [zC, IC] = vn((() => CC), CC);
      return [cn(null !== (FC = zC.get("")) && void 0 !== FC ? FC : null, CC), CC => {
        IC("", CC)
      }]
    }

    function nn(CC) {
      const [FC, zC] = vn((FC => CC.includes(FC)), CC);
      return [Gn(FC, CC), zC]
    }
    const Mn = "buildAFactory2Game:";

    function Nn(CC) {
      let {
        message: FC,
        itemNames: zC
      } = CC;
      const wC = Iy(),
        {
          t: cC
        } = (0, Xw.D)(),
        [gC, yC] = (0, IC.useState)(!1),
        [kC, GC] = nn(FC.baf2CoreBankPaused),
        vC = new Set(kC),
        pC = [...FC.baf2CoreBanked];
      for (const IC of vC) pC.some((CC => {
        let [FC] = CC;
        return FC === IC
      })) || pC.push([IC, 0]);
      return 0 === pC.length ? null : (0, Xc.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Xc.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": gC,
          onClick: () => {
            yC(!gC)
          },
          children: [(0, Xc.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: cC(`${Mn}coreBankedLater`)
          }), (0, Xc.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: pC.map((CC => {
              let [FC, zC] = CC;
              const IC = vC.has(FC);
              return (0, Xc.jsxs)("span", {
                className: qw()({
                  Paused: IC
                }),
                title: IC ? cC(`${Mn}coreBankPausedTag`) : void 0,
                children: [(0, Xc.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Xc.jsx)(Lw.b, {
                    itemName: FC,
                    amount: 0
                  })
                }), zC, IC && (0, Xc.jsx)(mw.d, {
                  name: "pause"
                })]
              }, FC)
            }))
          }), (0, Xc.jsx)(mw.d, {
            name: gC ? "angle-up" : "angle-down"
          })]
        }), gC && (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)("ul", {
            children: pC.map((CC => {
              let [FC, IC] = CC;
              const gC = vC.has(FC);
              return (0, Xc.jsxs)("li", {
                children: [(0, Xc.jsxs)(op, {
                  item: FC,
                  itemNames: zC,
                  children: [(0, Xc.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: IC
                  }), gC && (0, Xc.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: cC(`${Mn}coreBankPausedTag`)
                  })]
                }), (0, Xc.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Xc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === IC,
                    onClick: () => {
                      wC.send(PC, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: FC,
                        baf2CoreAmount: IC
                      })
                    },
                    children: cC(`${Mn}coreTake`)
                  }), (0, Xc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      wC.send(PC, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: FC
                      }), GC(FC, !gC)
                    },
                    children: cC(gC ? `${Mn}coreBankResume` : `${Mn}coreBankStop`)
                  })]
                })]
              }, FC)
            }))
          }), (0, Xc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cC(`${Mn}coreBankNote`)
          })]
        })]
      })
    }
    const tn = "buildAFactory2Game:";

    function Jn(CC) {
      const FC = Math.max(0, Math.floor(CC));
      return `${Math.floor(FC/60)}:${String(FC%60).padStart(2,"0")}`
    }

    function fn(CC) {
      let {
        item: FC
      } = CC;
      return (0, Xc.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Xc.jsx)(Lw.b, {
          itemName: FC,
          amount: 0
        })
      })
    }

    function Un() {
      return (0, Xc.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Xc.jsx)(mw.d, {
          name: "bolt"
        })
      })
    }

    function Sn(CC) {
      let {
        charge: FC,
        hint: zC,
        itemNames: IC
      } = CC;
      const wC = Iy(),
        {
          t: cC
        } = (0, Xw.D)(),
        [gC, yC, kC, GC, vC, pC, nC] = FC,
        [MC, NC] = pn(nC),
        iC = MC === nC ? pC : !MC,
        tC = GC >= vC,
        JC = gC.find((CC => {
          let [, FC, zC] = CC;
          return zC < .9 * FC
        }));
      let fC = `${tn}coreChargeWaiting`,
        UC = {};
      return tC ? fC = `${tn}coreChargeDone` : MC ? fC = `${tn}coreChargeStopped` : iC && zC ? (fC = `${tn}${zC[0]}`, UC = {
        item: (0, Pc.h)(cC, zC[1])
      }) : iC && JC ? (fC = `${tn}coreChargeShort`, UC = {
        item: (0, Pc.h)(cC, JC[0])
      }) : iC && yC > 0 && !kC ? fC = `${tn}coreChargePower` : iC && (fC = `${tn}coreChargeRunning`), (0, Xc.jsxs)("div", {
        className: qw()("Baf2CoreCharge", {
          Waiting: !iC && !tC,
          Done: tC
        }),
        children: [(0, Xc.jsxs)("h4", {
          children: [cC(`${tn}coreChargeTitle`), (0, Xc.jsx)("span", {
            children: cC(`${tn}coreChargeProgress`, {
              done: Jn(GC),
              need: Jn(vC)
            })
          })]
        }), (0, Xc.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Xc.jsx)("div", {
            style: {
              width: 100 * Math.min(GC, vC) / vC + "%"
            }
          })
        }), (0, Xc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [gC.map((CC => {
            var FC;
            let [zC, wC, gC] = CC;
            const yC = gC >= .9 * wC;
            return (0, Xc.jsxs)("li", {
              className: qw()({
                Done: yC,
                Short: iC && !yC
              }),
              children: [(0, Xc.jsx)(fn, {
                item: zC
              }), (0, Xc.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Xc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Xc.jsx)(lw.d, {
                    text: null !== (FC = IC[zC]) && void 0 !== FC ? FC : zC
                  }), (0, Xc.jsx)("span", {
                    children: cC(`${tn}coreChargeItem`, {
                      now: String(gC),
                      need: String(wC)
                    })
                  })]
                }), (0, Xc.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Xc.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*gC/wC)}%`
                    }
                  })
                })]
              })]
            }, zC)
          })), yC > 0 && (0, Xc.jsxs)("li", {
            className: qw()("Baf2CoreChargePower", {
              Short: iC && !kC
            }),
            children: [(0, Xc.jsx)(Un, {}), (0, Xc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Xc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Xc.jsx)("span", {
                  children: cC(`${tn}coreChargePowerRow`, {
                    power: pF(yC)
                  })
                })
              })
            })]
          })]
        }), (0, Xc.jsx)("p", {
          className: "Baf2CoreHint",
          children: cC(fC, UC)
        }), !tC && (iC || MC) && (0, Xc.jsx)("button", {
          type: "button",
          className: qw()("Baf2CoreChargeToggle", {
            Stopped: MC
          }),
          onClick: () => {
            wC.send(PC, {
              baf2CoreAction: "chargePause"
            }), NC(!MC)
          },
          children: cC(MC ? `${tn}coreChargeRestart` : `${tn}coreChargeStop`)
        })]
      })
    }

    function Pn(CC) {
      let {
        charge: FC,
        reached: zC,
        itemNames: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)();
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2CoreCharge", {
          Done: zC
        }),
        children: [(0, Xc.jsxs)("h4", {
          children: [wC(`${tn}coreChargeTitle`), (0, Xc.jsx)("span", {
            children: wC(`${tn}coreChargeSpecTime`, {
              time: Jn(FC.seconds)
            })
          })]
        }), (0, Xc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [FC.items.map((CC => {
            var FC;
            let {
              item: cC,
              amount: gC
            } = CC;
            return (0, Xc.jsxs)("li", {
              className: qw()({
                Done: zC
              }),
              children: [(0, Xc.jsx)(fn, {
                item: cC
              }), (0, Xc.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Xc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Xc.jsx)(lw.d, {
                    text: null !== (FC = IC[cC]) && void 0 !== FC ? FC : cC
                  }), (0, Xc.jsx)("span", {
                    children: wC(`${tn}coreChargeSpecItem`, {
                      need: String(gC)
                    })
                  })]
                })
              })]
            }, cC)
          })), FC.powerPerS > 0 && (0, Xc.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Xc.jsx)(Un, {}), (0, Xc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Xc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Xc.jsx)("span", {
                  children: wC(`${tn}coreChargePowerRow`, {
                    power: pF(FC.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const Wn = "buildAFactory2Game:";

    function Vn(CC, FC, zC, IC) {
      let wC = CC;
      for (let gC = FC + 2; gC <= zC; gC++) {
        var cC;
        const CC = fC(gC).cost.find((CC => CC.item === IC)),
          FC = Math.min(wC, null !== (cC = null === CC || void 0 === CC ? void 0 : CC.amount) && void 0 !== cC ? cC : 0);
        if (gC === zC) return FC;
        wC -= FC
      }
      return 0
    }

    function an(CC) {
      let {
        def: FC,
        reached: zC,
        banked: IC,
        itemNames: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)();
      return (0, Xc.jsx)("ul", {
        className: "Baf2CoreCost",
        children: FC.cost.map((CC => {
          let {
            item: FC,
            amount: gC
          } = CC;
          const yC = zC ? 0 : IC(FC);
          return (0, Xc.jsx)("li", {
            children: (0, Xc.jsx)(op, {
              item: FC,
              itemNames: wC,
              children: (0, Xc.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: yC > 0 ? cC(`${Wn}coreBankedFor`, {
                  amount: String(yC),
                  total: String(gC)
                }) : `\xd7${gC}`
              })
            })
          }, FC)
        }))
      })
    }

    function Hn(CC, FC) {
      if (FC >= vC()) return CC(`${Wn}coreMaxTier`);
      const zC = GC[FC + 1];
      return zC && !zC.startsWith("upgradeCore") ? CC(`${Wn}coreGateQuest`, {
        quest: CC(`${Wn}quest_${zC}`)
      }) : CC(`${Wn}coreGateClosed`)
    }

    function Rn() {
      const {
        t: CC
      } = (0, Xw.D)(), FC = Iy(), zC = (0, IC.useRef)(null), wC = (0, IC.useRef)(Date.now());
      return Fp(!0, zC), (0, Xc.jsx)("div", {
        ref: zC,
        className: "Baf2CoreGrow",
        children: (0, Xc.jsx)(Lg.q, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - wC.current >= 600 && FC.send(PC, {
              baf2CoreAction: "submit"
            })
          },
          children: CC(`${Wn}coreGrow`)
        })
      })
    }

    function On(CC) {
      let {
        message: FC,
        itemNames: zC,
        next: IC
      } = CC;
      const wC = Iy(),
        {
          t: cC
        } = (0, Xw.D)(),
        gC = FC.baf2CoreTier,
        yC = FC.baf2CoreReady,
        kC = FC.baf2CoreNeeds.filter((CC => {
          let [, FC, zC, IC] = CC;
          return IC > 0 && FC < zC
        })),
        GC = FC.baf2CoreNeeds.every((CC => {
          let [, FC, zC] = CC;
          return FC >= zC
        })),
        vC = FC.baf2CoreKeep;
      return (0, Xc.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [yC && (0, Xc.jsx)(Rn, {}), (0, Xc.jsx)("h3", {
            children: cC(`${Wn}coreBring`)
          }), (0, Xc.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: FC.baf2CoreNeeds.map((CC => {
              let [FC, IC, gC, yC] = CC;
              return (0, Xc.jsxs)("li", {
                className: qw()({
                  Done: IC >= gC
                }),
                children: [(0, Xc.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Xc.jsx)(Lw.b, {
                    itemName: FC,
                    amount: 0
                  })
                }), (0, Xc.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Xc.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Xc.jsx)(lw.d, {
                      text: zC[FC]
                    }), (0, Xc.jsxs)("span", {
                      children: [IC, "/", gC]
                    })]
                  }), (0, Xc.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Xc.jsx)("div", {
                      style: {
                        width: 100 * IC / gC + "%"
                      }
                    }), yC > 0 && (0, Xc.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * yC / gC + "%"
                      }
                    })]
                  })]
                }), yC > 0 && IC < gC && (0, Xc.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    wC.send(PC, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: FC
                    })
                  },
                  children: cC(`${Wn}coreDeposit`, {
                    amount: String(yC)
                  })
                })]
              }, FC)
            }))
          }), FC.baf2CoreCharge && (0, Xc.jsx)(Sn, {
            charge: FC.baf2CoreCharge,
            hint: FC.baf2CoreChargeHint,
            itemNames: zC
          }), !yC && kC.length > 1 && (0, Xc.jsx)(Lg.q, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              wC.send(PC, {
                baf2CoreAction: "submit"
              })
            },
            children: cC(`${Wn}coreHandOver`)
          }), !yC && void 0 !== vC && (0, Xc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cC(`${Wn}coreKeepRest`, {
              item: (0, Pc.h)(cC, vC)
            })
          }), !yC && !GC && 0 === kC.length && void 0 === vC && (0, Xc.jsx)("p", {
            className: "Baf2CoreHint",
            children: cC(`${Wn}coreNothingHeld`)
          }), (0, Xc.jsx)(Nn, {
            message: FC,
            itemNames: zC
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Xc.jsx)("h3", {
            children: cC(`${Wn}coreRewards`)
          }), (0, Xc.jsx)(In, {
            def: IC,
            tier: gC + 1,
            itemNames: zC
          })]
        })]
      })
    }

    function bn(CC) {
      let {
        message: FC,
        itemNames: zC,
        shown: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), cC = FC.baf2CoreTier, gC = fC(IC), yC = IC <= cC, kC = new Map(FC.baf2CoreBanked), GC = !SC(cC, WC(FC)) && IC === cC;
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2CoreBody", {
          Locked: !yC
        }),
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Xc.jsx)("h3", {
            children: wC(yC ? `${Wn}coreItTook` : `${Wn}coreItNeeds`)
          }), 0 === gC.cost.length && (0, Xc.jsx)("p", {
            className: "Baf2CoreHint",
            children: wC(`${Wn}coreTierStart`)
          }), gC.cost.length > 0 && (0, Xc.jsx)(an, {
            def: gC,
            reached: yC,
            banked: CC => {
              var FC;
              return Vn(null !== (FC = kC.get(CC)) && void 0 !== FC ? FC : 0, cC, IC, CC)
            },
            itemNames: zC
          }), gC.charge && (0, Xc.jsx)(Pn, {
            charge: gC.charge,
            reached: yC,
            itemNames: zC
          }), GC && (0, Xc.jsxs)(Xc.Fragment, {
            children: [(0, Xc.jsx)("p", {
              className: "Baf2CoreHint",
              children: Hn(wC, cC)
            }), (0, Xc.jsx)(Nn, {
              message: FC,
              itemNames: zC
            })]
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Xc.jsx)("h3", {
            children: wC(yC ? `${Wn}coreGave` : `${Wn}coreLockedRewards`)
          }), (0, Xc.jsx)(In, {
            def: gC,
            tier: IC,
            itemNames: zC
          })]
        })]
      })
    }

    function xn(CC, FC) {
      const {
        key: zC,
        params: IC
      } = NC(FC - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return CC(`${Wn}${zC}`, IC)
    }
    const Zn = "buildAFactory2Game:",
      En = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Qn = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Dn(CC) {
      let {
        view: FC,
        close: zC,
        askIslands: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), [gC, yC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        if (!gC) return;
        const CC = window.setTimeout((() => {
          yC(!1)
        }), Yw.d);
        return () => {
          window.clearTimeout(CC)
        }
      }), [gC]);
      const {
        message: kC,
        itemNames: GC
      } = FC, vC = kC.baf2CoreTier, pC = fC(vC), nC = SC(vC, WC(kC)), [MC, tC] = kC.baf2CoreMachines, [JC, UC] = kC.baf2CoreBelts, PC = kC.baf2CoreStorage, VC = kC.baf2CoreReady, [aC, HC] = (0, IC.useState)(null), RC = (null === aC || void 0 === aC ? void 0 : aC.at) === vC && aC.ready === VC ? aC.tier : nC ? vC + 1 : vC;
      let OC = "coreTierLocked";
      RC <= vC ? OC = "coreTierReached" : RC === vC + 1 && (OC = "coreTierNext");
      const bC = cC(`${Zn}${fC(RC).nameKey}`),
        xC = RC === vC + 1 ? nC : null,
        ZC = NC(RC, {
          tier: OC,
          stage: En[OC],
          atomic: Qn[OC]
        }),
        EC = cC(`${Zn}${ZC.key}`, {
          ...ZC.params,
          name: bC
        }),
        QC = NC(vC, iC),
        DC = cC(`${Zn}${QC.key}`, {
          ...QC.params,
          name: cC(`${Zn}${pC.nameKey}`)
        });
      return (0, Xc.jsx)(mg.e, {
        close: zC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2CoreTitle",
                children: cC(`${Zn}coreTitle`)
              }), void 0 !== kC.baf2CoreIslandName && (0, Xc.jsx)("p", {
                className: "Baf2CoreIsland",
                children: kC.baf2CoreIslandName
              }), (0, Xc.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Xc.jsx)("span", {
                  children: DC
                }), (0, Xc.jsx)("span", {
                  className: qw()({
                    Full: MC >= tC
                  }),
                  children: cC(`${Zn}coreMachineCount`, {
                    amount: String(MC),
                    total: String(tC)
                  })
                }), (0, Xc.jsx)("span", {
                  className: qw()({
                    Full: JC >= UC
                  }),
                  children: cC(`${Zn}coreBeltCount`, {
                    amount: String(JC),
                    total: String(UC)
                  })
                }), void 0 !== PC && (0, Xc.jsx)("span", {
                  className: qw()({
                    Full: PC[0] >= PC[1]
                  }),
                  children: cC(`${Zn}coreStorageCount`, {
                    amount: String(PC[0]),
                    total: String(PC[1])
                  })
                })]
              })]
            }), (0, Xc.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [kC.baf2CoreIslands && (0, Xc.jsx)(Lg.h, {
                className: "Baf2CoreIslandsButton",
                disabled: gC,
                onClick: () => {
                  yC(!0), wC()
                },
                children: cC(`${Zn}islandsOpenButton`)
              }), (0, Xc.jsx)(Lg.m, {
                onClick: zC
              })]
            })]
          }), (0, Xc.jsx)(rp, {
            tier: vC,
            shown: RC,
            Ii: CC => {
              HC({
                tier: CC,
                at: vC,
                ready: VC
              })
            }
          }), (0, Xc.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [EC, RC > vC + 1 && (0, Xc.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: xn(cC, RC)
            })]
          }), 6 === RC && RC > vC && (0, Xc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: cC(`${Zn}coreStagesNote`)
          }), 11 === RC && RC > vC && (0, Xc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: cC(`${Zn}coreAtomicNote`)
          }), xC && (0, Xc.jsx)(On, {
            message: kC,
            itemNames: GC,
            next: xC
          }), !xC && (0, Xc.jsx)(bn, {
            message: kC,
            itemNames: GC,
            shown: RC
          })]
        })
      })
    }
    const un = {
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

    function qn(CC, FC, zC) {
      return "ruin" === CC && !zC || "owed" === CC && !FC.baf2DropOwedComet ? null : CC
    }

    function dn(CC) {
      var FC;
      if (!EC(CC.tutorial)) return null;
      const zC = CC.rows.find((CC => CC.current)),
        IC = zC ? un[zC.key] : void 0;
      return null !== (FC = null !== IC && void 0 !== IC ? IC : CC.side ? un[CC.side.row.key] : void 0) && void 0 !== FC ? FC : null
    }
    const hn = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: Hc,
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

    function Tn(CC) {
      return CC.baf2DropCometOreOnly ? "dropCometOre" : CC.baf2DropCometIsotope ? "seed" === CC.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Bn(CC) {
      const [FC, zC] = (0, IC.useState)((() => Date.now())), [wC, cC] = (0, IC.useState)(FC);
      return (0, IC.useEffect)((() => {
        const CC = Date.now();
        zC(CC), cC(CC)
      }), [CC]), (0, IC.useEffect)((() => {
        const CC = window.setInterval((() => {
          cC(Date.now())
        }), 1e4);
        return () => {
          window.clearInterval(CC)
        }
      }), []), Math.max(1, CC.baf2DropRenewMinutes - Math.floor((wC - FC) / 6e4))
    }

    function Xn(CC) {
      let {
        message: FC,
        quests: zC,
        close: wC,
        leave: cC
      } = CC;
      const gC = Iy(),
        {
          t: yC
        } = (0, Xw.D)(),
        kC = (0, pp.g)(rw, zC.get()),
        GC = dn(kC),
        vC = null === kC.tier || bc(kC.tier),
        pC = vC ? hn : hn.filter((CC => {
          let {
            item: FC
          } = CC;
          return FC !== Hc
        })),
        [nC, MC] = (0, IC.useState)(null),
        NC = null !== nC && void 0 !== nC ? nC : !FC.baf2DropFoundSalvage && vC,
        iC = FC.baf2DropRuinDistance,
        tC = FC.baf2DropComet,
        JC = FC.baf2DropOldWorks,
        fC = FC.baf2DropGrove,
        UC = iw(FC),
        SC = CC => {
          gC.send("baf2Drop", {
            baf2DropTo: CC
          }), cC()
        };
      let PC = yC("buildAFactory2Game:dropRuinNone");
      if (null !== iC) {
        let CC = FC.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        FC.baf2DropRuinOldWorks && (CC = "dropRuinOldWorks");
        const zC = void 0 === FC.baf2DropRuinCluster ? yC("buildAFactory2Game:dropRuinOpen") : yC("buildAFactory2Game:dropRuinCluster", {
          count: String(FC.baf2DropRuinCluster)
        });
        PC = `${yC(`buildAFactory2Game:${CC}`,{distance:String(iC)})} ${zC}`
      }
      let WC = yC("buildAFactory2Game:dropBelowDescription");
      void 0 !== FC.baf2DropBelowLook && (WC = yC("buildAFactory2Game:dropBelowLook", {
        look: yC(FC.baf2DropBelowLook)
      }));
      const VC = "buildAFactory2Game:wildsRegion_survivorGrove" === FC.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        aC = Tc(yC, 60 * Bn(FC)),
        HC = qn(GC, FC, null !== iC),
        RC = function(CC) {
          for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
          return qw()("Baf2DropTile", ...zC, {
            Wanted: HC === CC
          })
        };
      return (0, Xc.jsx)(mg.e, {
        close: wC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Xc.jsxs)("section", {
          className: qw()("Baf2Panel Baf2DropMap", {
            Many: UC >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: yC("buildAFactory2Game:dropMapTitle")
              }), (0, Xc.jsx)("p", {
                children: yC("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Xc.jsx)(Lg.m, {
              onClick: wC
            })]
          }), (0, Xc.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== tC && (0, Xc.jsxs)(Lg.K, {
              className: RC("comet", "Baf2DropComet"),
              onClick: () => {
                SC("comet")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropComet")
              }), (0, Xc.jsx)("span", {
                children: yC(`buildAFactory2Game:${Tn(FC)}`, {
                  distance: String(tC)
                })
              })]
            }), FC.baf2DropOwedComet && (0, Xc.jsxs)(Lg.K, {
              className: RC("owed", "Baf2DropComet"),
              onClick: () => {
                SC("owed")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropOwedComet")
              }), (0, Xc.jsx)("span", {
                children: FC.baf2DropOwedIsotope ? yC("buildAFactory2Game:dropOwedIsotopeDescription") : yC("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== FC.baf2DropOwedWaitMinutes && (0, Xc.jsxs)(Lg.K, {
              className: RC("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropOwedComet")
              }), (0, Xc.jsx)("span", {
                children: yC("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(FC.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Xc.jsxs)(Lg.h, {
              className: RC("below"),
              onClick: () => {
                SC("below")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropBelow")
              }), (0, Xc.jsx)("span", {
                children: WC
              })]
            }), void 0 !== FC.baf2DropDigDistance && (0, Xc.jsxs)(Lg.w, {
              className: RC("dig"),
              onClick: () => {
                SC("dig")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropDig")
              }), (0, Xc.jsx)("span", {
                children: yC("buildAFactory2Game:dropDigDescription", {
                  distance: String(FC.baf2DropDigDistance),
                  y: hc(FC.baf2DropDigY)
                })
              })]
            }), void 0 !== fC && (0, Xc.jsxs)(Lg.w, {
              className: RC("grove", "Baf2DropGrove"),
              onClick: () => {
                SC("grove")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropGrove")
              }), (0, Xc.jsx)("span", {
                children: yC(`buildAFactory2Game:${VC}`, {
                  distance: String(fC)
                })
              })]
            }), (0, Xc.jsxs)(Lg.q, {
              className: RC("ruin"),
              disabled: null === iC,
              onClick: () => {
                SC("ruin")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropRuin")
              }), (0, Xc.jsx)("span", {
                children: PC
              })]
            }), void 0 !== JC && (0, Xc.jsxs)(Lg.V, {
              className: RC("works"),
              onClick: () => {
                SC("works")
              },
              children: [(0, Xc.jsx)("strong", {
                children: yC("buildAFactory2Game:dropOldWorks")
              }), (0, Xc.jsx)("span", {
                children: yC("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(JC)
                })
              })]
            })]
          }), (0, Xc.jsx)("p", {
            className: "Baf2DropRenew",
            children: yC("buildAFactory2Game:dropRenew", {
              time: aC
            })
          }), (0, Xc.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: NC,
            onToggle: CC => {
              CC.currentTarget.open !== NC && MC(CC.currentTarget.open)
            },
            children: [(0, Xc.jsx)("summary", {
              children: yC("buildAFactory2Game:dropSalvageWhat")
            }), (0, Xc.jsx)("p", {
              children: yC("buildAFactory2Game:dropSalvageIntro")
            }), (0, Xc.jsx)("ul", {
              children: pC.map((CC => {
                let {
                  item: FC,
                  nameKey: zC,
                  useKey: IC,
                  params: wC
                } = CC;
                return (0, Xc.jsxs)("li", {
                  children: [(0, Xc.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Xc.jsx)(Lw.b, {
                      itemName: FC,
                      amount: 0
                    })
                  }), (0, Xc.jsxs)("span", {
                    children: [(0, Xc.jsx)("strong", {
                      children: yC(zC)
                    }), ": ", yC(IC, wC)]
                  })]
                }, FC)
              }))
            })]
          })]
        })
      })
    }
    const mn = "buildAFactory2Game:";

    function Ln(CC, FC) {
      return CC.sendIslandEdit(kF, {
        baf2CoopAction: "leave",
        baf2IslandId: FC.baf2IslandId
      })
    }

    function en(CC) {
      let {
        card: FC,
        canRename: zC,
        done: wC,
        t: cC
      } = CC;
      const gC = Iy(),
        [yC, kC] = (0, IC.useState)(FC.baf2IslandName),
        GC = iv(yC),
        vC = "" === GC || tv(GC),
        pC = () => {
          !vC && zC && (GC !== FC.baf2IslandName ? wC(gC.sendIslandEdit(yF, {
            baf2IslandsAction: "rename",
            baf2IslandId: FC.baf2IslandId,
            baf2IslandName: GC
          })) : wC(null))
        },
        nC = () => {
          wC(null)
        };
      return (0, Xc.jsxs)("div", {
        className: "Baf2IslandForm",
        ...ov(nC),
        children: [(0, Xc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [cC(`${mn}islandsRenameLabel`), (0, Xc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: yC,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cp,
            onChange: CC => {
              kC(CC.target.value)
            },
            ...Av(pC, nC)
          })]
        }), "" === GC && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: cC(`${mn}islandsRenameEmpty`)
        }), tv(GC) && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: cC(`${mn}islandsNameReserved`)
        }), (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Xc.jsx)(Lg.w, {
            disabled: vC || !zC,
            onClick: pC,
            children: cC(`${mn}islandsRenameSave`)
          }), (0, Xc.jsx)(Lg.h, {
            onClick: nC,
            children: cC(`${mn}islandsCancel`)
          })]
        })]
      })
    }

    function sn(CC) {
      let {
        card: FC,
        canDelete: zC,
        done: wC,
        t: cC
      } = CC;
      const gC = Iy(),
        [yC, kC] = (0, IC.useState)(""),
        GC = fv(yC, FC.baf2IslandName),
        vC = () => {
          GC && zC && wC(gC.sendIslandEdit(yF, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: FC.baf2IslandId
          }))
        },
        pC = () => {
          wC(null)
        },
        nC = Ev("name"),
        [MC, NC = ""] = cC(`${mn}islandsDeleteConfirm`, {
          name: nC
        }).split(nC);
      return (0, Xc.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...ov(pC),
        children: [(0, Xc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Xc.jsxs)("span", {
            children: [MC, (0, Xc.jsx)("strong", {
              children: FC.baf2IslandName
            }), NC]
          }), (0, Xc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: yC,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Cp,
            onChange: CC => {
              kC(CC.target.value)
            },
            ...Av(vC, pC)
          })]
        }), Bv(FC) && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cC(`${mn}islandsDeleteLeftBack`)
        }), (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Xc.jsx)(Lg.V, {
            disabled: !GC || !zC,
            onClick: vC,
            children: cC(`${mn}islandsDeleteForGood`)
          }), (0, Xc.jsx)(Lg.h, {
            onClick: pC,
            children: cC(`${mn}islandsCancel`)
          })]
        })]
      })
    }

    function jn(CC) {
      let {
        members: FC,
        t: zC
      } = CC;
      const IC = FC.length;
      return (0, Xc.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Xc.jsxs)("span", {
          children: [1 === IC ? zC(`${mn}islandsPlayersOne`) : zC(`${mn}islandsPlayers`, {
            count: String(IC)
          }), " "]
        }), FC.map(((CC, FC) => (0, Xc.jsxs)("span", {
          className: qw()("Baf2IslandMember", {
            Here: CC.baf2MemberHere
          }),
          title: CC.baf2MemberHere ? zC(`${mn}islandsPlayerHere`) : void 0,
          children: [CC.baf2MemberName, FC < IC - 1 ? ", " : ""]
        }, CC.baf2MemberKey)))]
      })
    }

    function Kn(CC) {
      let {
        card: FC,
        answered: zC,
        nowMs: wC,
        t: cC
      } = CC;
      const gC = Iy(),
        [yC, kC] = (0, IC.useState)(new Map),
        GC = Bv(FC);
      if (!GC) return null;
      const vC = CC => {
        const zC = gC.sendIslandEdit(kF, {
          baf2CoopAction: "claim",
          baf2IslandId: FC.baf2IslandId,
          baf2LeftKey: CC
        });
        kC((FC => new Map(FC).set(CC, {
          atMs: Date.now(),
          answer: zC
        })))
      };
      return (0, Xc.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Xc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: cC(`${mn}islandsLeftTitle`)
        }), (0, Xc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: GC.left.map((CC => {
            const FC = CC.baf2LeftKey,
              IC = jv(yC.get(FC), zC, wC),
              gC = Xv(CC.baf2LeftItems);
            return (0, Xc.jsx)("li", {
              className: qw()("Baf2IslandPerson", {
                Pending: IC
              }),
              children: (0, Xc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Xc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: CC.baf2LeftName
                }), (0, Xc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: cC(gC[0], gC[1])
                }), GC.claim && (0, Xc.jsx)(Lg.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: IC,
                  onClick: () => {
                    vC(FC)
                  },
                  children: cC(`${mn}islandsClaim`)
                })]
              })
            }, FC)
          }))
        }), GC.goThere && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: cC(`${mn}islandsClaimGoThere`)
        })]
      })
    }

    function Yn(CC) {
      let {
        card: FC,
        view: zC,
        blocked: wC,
        maxIslands: cC,
        answered: gC,
        nowMs: yC,
        done: kC,
        openSocial: GC,
        t: vC
      } = CC;
      const pC = Iy(),
        [nC, MC] = (0, IC.useState)(new Map),
        [NC, iC] = (0, IC.useState)(new Map),
        [tC, JC] = (0, IC.useState)(null),
        fC = (0, IC.useRef)(null);
      cp(fC);
      const UC = FC.baf2IslandId,
        SC = FC.baf2IslandCoop,
        PC = null !== SC && void 0 !== SC && SC.baf2CoopMembers.some((CC => CC.baf2MemberKey === tC)) ? tC : null,
        WC = Lv(FC, wC),
        VC = lv(FC, wC),
        aC = () => {
          var CC;
          JC(null), null === (CC = fC.current) || void 0 === CC || CC.focus()
        },
        HC = CC => {
          const FC = pC.sendIslandEdit(kF, {
            baf2CoopAction: "removeMember",
            baf2IslandId: UC,
            baf2MemberKey: CC.baf2MemberKey
          });
          MC((zC => new Map(zC).set(CC.baf2MemberKey, {
            atMs: Date.now(),
            answer: FC
          }))), aC()
        },
        RC = CC => {
          const FC = pC.sendIslandEdit(kF, {
            baf2CoopAction: "invite",
            baf2IslandId: UC,
            baf2InvitableId: CC
          });
          iC((zC => new Map(zC).set(CC, {
            atMs: Date.now(),
            answer: FC
          })))
        };
      return (0, Xc.jsxs)("div", {
        ref: fC,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...ov(null === PC ? kC : aC),
        children: [SC && (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: vC(`${mn}islandsPlayersTitle`, {
              count: String(SC.baf2CoopMembers.length),
              max: String(SC.baf2CoopMax)
            })
          }), (0, Xc.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: SC.baf2CoopMembers.map(((CC, FC) => {
              const IC = CC.baf2MemberKey,
                wC = jv(nC.get(IC), gC, yC);
              return (0, Xc.jsxs)("li", {
                className: qw()("Baf2IslandPerson", {
                  Pending: wC
                }),
                children: [(0, Xc.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Xc.jsx)("span", {
                    className: qw()("Baf2IslandPersonName", {
                      Here: CC.baf2MemberHere
                    }),
                    children: CC.baf2MemberName
                  }), CC.baf2MemberHere && (0, Xc.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: vC(`${mn}islandsPlayerHere`)
                  }), 0 === FC && (0, Xc.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: vC(`${mn}islandsPlayerOwner`)
                  }), zC.remove && FC > 0 && !wC && PC !== IC && (0, Xc.jsx)(Lg.W, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var CC;
                      JC(IC), null === (CC = fC.current) || void 0 === CC || CC.focus()
                    },
                    children: vC(`${mn}islandsRemove`)
                  })]
                }), PC === IC && (0, Xc.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Xc.jsx)("p", {
                    children: Qv(vC, `${mn}islandsRemoveConfirm`, {
                      player: CC.baf2MemberName
                    })
                  }), (0, Xc.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Xc.jsx)(Lg.V, {
                      onClick: () => {
                        HC(CC)
                      },
                      children: vC(`${mn}islandsRemoveYes`)
                    }), (0, Xc.jsx)(Lg.h, {
                      onClick: aC,
                      children: vC(`${mn}islandsCancel`)
                    })]
                  })]
                })]
              }, IC)
            }))
          })]
        }), (void 0 !== WC || null !== VC) && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: vC(`${mn}islandsInviteTitle`)
        }), !SC && (void 0 !== WC || null !== VC) && (0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vC(`${mn}islandsInviteShareNote`)
        }), 0 === (null === WC || void 0 === WC ? void 0 : WC.length) && (0, Xc.jsx)(rn, {
          openSocial: GC,
          t: vC
        }), void 0 !== WC && WC.length > 0 && (0, Xc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: WC.map((CC => {
            const FC = !0 === CC.baf2InvitableSent || jv(NC.get(CC.baf2InvitableId), gC, yC);
            return (0, Xc.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Xc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Xc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: CC.baf2InvitableName
                }), CC.baf2InvitableFull && !FC && (0, Xc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: vC(`${mn}islandsInviteTheirFull`, {
                    max: String(cC)
                  })
                }), (FC || !CC.baf2InvitableFull) && (0, Xc.jsx)(Lg.w, {
                  className: "Baf2IslandPersonButton",
                  disabled: FC,
                  onClick: () => {
                    RC(CC.baf2InvitableId)
                  },
                  children: vC(FC ? `${mn}islandsInvited` : `${mn}islandsInvite`)
                })]
              })
            }, CC.baf2InvitableId)
          }))
        }), VC && (0, Xc.jsx)(kp, {
          note: VC,
          t: vC
        }), (0, Xc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Xc.jsx)(Lg.h, {
            onClick: kC,
            children: vC(`${mn}islandsDone`)
          })
        })]
      })
    }

    function rn(CC) {
      let {
        openSocial: FC,
        t: zC
      } = CC;
      return (0, Xc.jsxs)(Xc.Fragment, {
        children: [(0, Xc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: zC(FC ? `${mn}islandsInviteNobody` : `${mn}islandsInviteNobodyGuest`)
        }), FC && (0, Xc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Xc.jsx)(Lg.h, {
            onClick: FC,
            children: zC("socialBar:social")
          })
        })]
      })
    }

    function An(CC) {
      let {
        className: FC,
        text: zC,
        ConfirmButton: wC,
        confirmLabel: cC,
        canConfirm: gC,
        send: yC,
        done: kC,
        t: GC
      } = CC;
      const vC = (0, IC.useRef)(null);
      cp(vC);
      const pC = () => {
        kC(null)
      };
      return (0, Xc.jsxs)("div", {
        ref: vC,
        tabIndex: -1,
        className: qw()("Baf2IslandForm", FC),
        ...ov(pC),
        children: [(0, Xc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: zC
        }), (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Xc.jsx)(wC, {
            disabled: !gC,
            onClick: () => {
              gC && kC(yC())
            },
            children: cC
          }), (0, Xc.jsx)(Lg.h, {
            onClick: pC,
            children: GC(`${mn}islandsCancel`)
          })]
        })]
      })
    }

    function CM(CC) {
      return "hidden" !== CC
    }

    function FM(CC) {
      var FC, zC;
      let {
        card: wC,
        keepOwn: cC,
        blocked: gC,
        maxIslands: yC,
        serverNowMs: kC,
        nowMs: GC,
        actions: vC,
        full: pC,
        waits: nC,
        answered: MC,
        mode: NC,
        setMode: iC,
        pending: tC,
        onSent: JC,
        switchTo: fC,
        leave: UC,
        coopOn: SC,
        openSocial: PC,
        t: WC
      } = CC;
      const VC = Iy(),
        aC = wC.baf2IslandActive,
        HC = aC ? null : nv(wC.baf2IslandLastPlayedMs, kC),
        RC = void 0 === (OC = wC.baf2IslandItems) ? null : 0 === OC ? [`${kv}islandsItemsNone`] : 1 === OC ? [`${kv}islandsItemsOne`] : [`${kv}islandsItems`, {
          count: String(OC)
        }];
      var OC;
      const bC = Mv(wC.baf2IslandWaiting),
        xC = wC.baf2IslandUnreadable,
        ZC = wC.baf2IslandCoop,
        EC = Tv(wC, vC, cC, pC, SC, gC),
        QC = (0, IC.useRef)(null);
      Fp(null !== NC, QC);
      const DC = () => {
          var CC;
          iC(null), null === (CC = QC.current) || void 0 === CC || CC.focus()
        },
        uC = (CC, FC) => {
          DC(), null !== CC && JC(CC, FC)
        },
        qC = (CC, FC) => WC(`${mn}${CC}`, {
          time: Tc(WC, FC)
        });
      return (0, Xc.jsxs)("li", {
        ref: QC,
        tabIndex: -1,
        className: qw()("Baf2IslandCard", {
          Active: aC,
          Pending: tC,
          Shared: void 0 !== ZC
        }),
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Xc.jsx)("strong", {
            className: "Baf2IslandName",
            children: wC.baf2IslandName
          }), aC && (0, Xc.jsx)("span", {
            className: "Baf2IslandBadge",
            children: WC(`${mn}islandsOnThis`)
          }), ZC && (0, Xc.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: WC(`${mn}islandsShared`)
          })]
        }), "member" === (null === ZC || void 0 === ZC ? void 0 : ZC.baf2CoopRole) && (0, Xc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Qv(WC, `${mn}islandsSharedBy`, {
            owner: ZC.baf2CoopOwner
          })
        }), void 0 !== xC && (0, Xc.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: WC("newer" === xC ? `${mn}islandsUnreadable` : `${mn}islandsDamaged`)
        }), "corrupt" === xC && pC && (0, Xc.jsx)("p", {
          className: "Baf2IslandStats",
          children: WC(`${mn}islandsDamagedFull`)
        }), void 0 === xC && (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)(yp, {
            tier: wC.baf2IslandTier,
            t: WC
          }), (0, Xc.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Xc.jsx)("span", {
              children: 1 === wC.baf2IslandQuestsDone ? WC(`${mn}islandsQuestsDoneOne`) : WC(`${mn}islandsQuestsDone`, {
                count: String(wC.baf2IslandQuestsDone)
              })
            }), (0, Xc.jsx)("span", {
              children: 1 === wC.baf2IslandMachines ? WC(`${mn}islandsMachinesOne`) : WC(`${mn}islandsMachines`, {
                count: String(wC.baf2IslandMachines)
              })
            }), RC && (0, Xc.jsx)("span", {
              children: WC(RC[0], RC[1])
            }), bC && (0, Xc.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: WC(bC[0], bC[1])
            }), HC && (0, Xc.jsx)("span", {
              children: WC(HC[0], HC[1])
            })]
          })]
        }), ZC && void 0 === ZC.baf2CoopState && "people" !== NC && (0, Xc.jsx)(jn, {
          members: ZC.baf2CoopMembers,
          t: WC
        }), null === NC && (0, Xc.jsx)(Kn, {
          card: wC,
          answered: MC,
          nowMs: GC,
          t: WC
        }), EC.note && (0, Xc.jsx)(kp, {
          note: EC.note,
          className: qw()({
            Unreachable: void 0 !== (null === ZC || void 0 === ZC ? void 0 : ZC.baf2CoopState)
          }),
          t: WC
        }), "rename" === NC && (0, Xc.jsx)(en, {
          card: wC,
          canRename: "enabled" === EC.rename,
          done: uC,
          t: WC
        }), "delete" === NC && (0, Xc.jsx)(sn, {
          card: wC,
          canDelete: "enabled" === EC.delete,
          done: CC => {
            uC(CC, ZC ? "delete" : void 0)
          },
          t: WC
        }), "people" === NC && (0, Xc.jsx)(Yn, {
          card: wC,
          view: EC,
          blocked: gC,
          maxIslands: yC,
          answered: MC,
          nowMs: GC,
          done: DC,
          openSocial: PC,
          t: WC
        }), "leave" === NC && (0, Xc.jsx)(An, {
          className: "Leave",
          text: Qv(WC, `${mn}islandsLeaveConfirm`, {
            island: wC.baf2IslandName,
            owner: null !== (FC = null === (zC = wC.baf2IslandCoop) || void 0 === zC ? void 0 : zC.baf2CoopOwner) && void 0 !== FC ? FC : ""
          }),
          ConfirmButton: Lg.V,
          confirmLabel: WC(`${mn}islandsLeaveYes`),
          canConfirm: "enabled" === EC.leave,
          send: () => Ln(VC, wC),
          done: CC => {
            uC(CC, "leave"), null !== CC && aC && UC()
          },
          t: WC
        }), "unshare" === NC && (0, Xc.jsx)(An, {
          className: "Unshare",
          text: Qv(WC, `${mn}islandsStopSharingConfirm`, {
            island: wC.baf2IslandName
          }),
          ConfirmButton: Lg.w,
          confirmLabel: WC(`${mn}islandsStopSharing`),
          canConfirm: "enabled" === EC.unshare,
          send: () => VC.sendIslandEdit(kF, {
            baf2CoopAction: "unshare",
            baf2IslandId: wC.baf2IslandId
          }),
          done: CC => {
            uC(CC), null !== CC && UC()
          },
          t: WC
        }), null === NC && !tC && (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": wC.baf2IslandName,
          children: [CM(EC.switch) && (0, Xc.jsx)(Lg.w, {
            disabled: "enabled" !== EC.switch,
            onClick: fC,
            children: "tryAgain" === EC.switchLabel ? WC(`${mn}islandsTryAgain`) : nC.switch > 0 ? qC("islandsSwitchIn", nC.switch) : WC(`${mn}islandsSwitch`)
          }), CM(EC.rename) && (0, Xc.jsx)(Lg.h, {
            disabled: "enabled" !== EC.rename,
            onClick: () => {
              iC("rename")
            },
            children: WC(`${mn}islandsRename`)
          }), CM(EC.people) && (0, Xc.jsx)(Lg.h, {
            disabled: "enabled" !== EC.people,
            onClick: () => {
              iC("people")
            },
            children: WC("players" === EC.peopleLabel ? `${mn}islandsPlayersButton` : `${mn}islandsInviteButton`)
          }), CM(EC.unshare) && (0, Xc.jsx)(Lg.h, {
            disabled: "enabled" !== EC.unshare,
            onClick: () => {
              iC("unshare")
            },
            children: WC(`${mn}islandsStopSharing`)
          }), CM(EC.dismiss) && (0, Xc.jsx)(Lg.h, {
            disabled: "enabled" !== EC.dismiss,
            onClick: () => {
              JC(Ln(VC, wC), "dismiss"), aC && UC()
            },
            children: WC(`${mn}islandsDismiss`)
          }), CM(EC.leave) && (0, Xc.jsx)(Lg.W, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== EC.leave,
            onClick: () => {
              iC("leave")
            },
            children: aC && nC.switch > 0 ? qC("islandsLeaveIn", nC.switch) : WC(`${mn}islandsLeave`)
          }), CM(EC.delete) && (0, Xc.jsx)(Lg.W, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== EC.delete,
            onClick: () => {
              iC("delete")
            },
            children: nC.change > 0 && EC.deleteWaits ? qC("islandsDeleteIn", nC.change) : WC(`${mn}islandsDelete`)
          })]
        })]
      })
    }
    const zM = "buildAFactory2Game:";

    function IM(CC) {
      let {
        invite: FC,
        actions: zC,
        full: wC,
        maxIslands: cC,
        waitSeconds: gC,
        focus: yC,
        focused: kC,
        join: GC,
        decline: vC,
        t: pC
      } = CC;
      const [nC, MC] = (0, IC.useState)(!1), NC = (0, IC.useRef)(null);
      Fp(nC, NC), (0, IC.useEffect)((() => {
        var CC;
        yC && (MC(!0), null === (CC = NC.current) || void 0 === CC || CC.focus(), kC())
      }), [yC, kC]);
      const iC = sv(FC, zC, wC, cC, 10),
        tC = FC.baf2InviteIsland,
        JC = FC.baf2InvitePlayers,
        fC = () => {
          var CC;
          MC(!1), null === (CC = NC.current) || void 0 === CC || CC.focus()
        },
        UC = gC > 0 && null === iC.note ? pC(`${zM}islandsJoinIn`, {
          time: Tc(pC, gC)
        }) : pC(`${zM}islandsJoin`);
      return (0, Xc.jsxs)("li", {
        ref: NC,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...nC ? ov(fC) : {},
        children: [(0, Xc.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Xc.jsx)("strong", {
            className: "Baf2IslandName",
            children: tC
          })
        }), (0, Xc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Qv(pC, `${zM}islandsInvitedBy`, {
            owner: FC.baf2InviteOwner
          })
        }), (0, Xc.jsx)(yp, {
          tier: FC.baf2InviteTier,
          t: pC
        }), (0, Xc.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Xc.jsx)("span", {
            children: 1 === JC ? pC(`${zM}islandsPlayersCountOne`) : pC(`${zM}islandsPlayersCount`, {
              count: String(JC)
            })
          })
        }), iC.note && (0, Xc.jsx)(kp, {
          note: iC.note,
          t: pC
        }), nC && (0, Xc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Qv(pC, `${zM}islandsJoinConfirm`, {
            island: tC
          })
        }), !nC && (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": tC,
          children: [(0, Xc.jsx)(Lg.w, {
            disabled: !iC.join,
            onClick: () => {
              var CC;
              MC(!0), null === (CC = NC.current) || void 0 === CC || CC.focus()
            },
            children: UC
          }), (0, Xc.jsx)(Lg.h, {
            onClick: vC,
            children: pC(`${zM}islandsDecline`)
          })]
        }), nC && (0, Xc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Xc.jsx)(Lg.w, {
            disabled: !iC.join,
            onClick: GC,
            children: pC(`${zM}islandsJoinYes`)
          }), (0, Xc.jsx)(Lg.h, {
            onClick: fC,
            children: pC(`${zM}islandsCancel`)
          })]
        })]
      })
    }

    function wM(CC) {
      let {
        invites: FC,
        actions: zC,
        full: IC,
        maxIslands: wC,
        waitSeconds: cC,
        focus: gC,
        focused: yC,
        leave: kC,
        declined: GC,
        t: vC
      } = CC;
      const pC = Iy();
      return (0, Xc.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Xc.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: vC(`${zM}islandsInvitesTitle`)
        }), (0, Xc.jsx)("ul", {
          className: "Baf2IslandCards",
          children: FC.map((CC => {
            const FC = CC.baf2InviteId;
            return (0, Xc.jsx)(IM, {
              invite: CC,
              actions: zC,
              full: IC,
              maxIslands: wC,
              waitSeconds: cC,
              focus: gC === FC,
              focused: yC,
              join: () => {
                pC.send(kF, {
                  baf2CoopAction: "accept",
                  baf2InviteId: FC
                }), kC()
              },
              decline: () => {
                pC.send(kF, {
                  baf2CoopAction: "decline",
                  baf2InviteId: FC
                }), GC(FC)
              },
              t: vC
            }, FC)
          }))
        })]
      })
    }
    const cM = "buildAFactory2Game:";

    function gM(CC) {
      let {
        cards: FC,
        activeName: zC,
        canStart: wC,
        waitSeconds: cC,
        leave: gC,
        t: yC
      } = CC;
      const kC = Iy(),
        [GC, vC] = (0, IC.useState)(!1),
        [pC, nC] = (0, IC.useState)(""),
        MC = (0, IC.useRef)(null);
      Fp(GC, MC), (0, IC.useEffect)((() => {
        var CC;
        GC && (null === (CC = MC.current) || void 0 === CC || CC.focus())
      }), [GC]);
      const NC = Jv(FC),
        iC = iv(pC),
        tC = tv(iC),
        JC = () => {
          wC && !tC && (kC.send(yF, {
            baf2IslandsAction: "new",
            baf2IslandName: iC === NC ? "" : iC
          }), gC())
        },
        fC = () => {
          var CC;
          vC(!1), null === (CC = MC.current) || void 0 === CC || CC.focus()
        };
      return (0, Xc.jsxs)("li", {
        ref: MC,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...GC ? ov(fC) : {},
        children: [(0, Xc.jsx)("strong", {
          className: "Baf2IslandName",
          children: yC(`${cM}islandsNewTitle`)
        }), !GC && (0, Xc.jsx)("p", {
          className: "Baf2IslandStats",
          children: yC(`${cM}islandsNewNote`)
        }), GC && (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Qv(yC, `${cM}islandsNewConfirm`, {
              name: zC
            })
          }), (0, Xc.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [yC(`${cM}islandsNewNameLabel`), (0, Xc.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: pC,
              placeholder: NC,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Cp,
              onChange: CC => {
                nC(CC.target.value)
              },
              ...Av(JC, fC)
            })]
          }), tC && (0, Xc.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: yC(`${cM}islandsNameReserved`)
          })]
        }), (0, Xc.jsxs)("div", {
          className: qw()("Baf2IslandButtons", {
            Stacked: GC
          }),
          children: [(0, Xc.jsx)(Lg.w, {
            disabled: !wC || GC && tC,
            onClick: () => {
              if (!GC) return nC(NC), void vC(!0);
              JC()
            },
            children: cC > 0 ? yC(`${cM}islandsNewIn`, {
              time: Tc(yC, cC)
            }) : yC(GC ? `${cM}islandsNewConfirmButton` : `${cM}islandsNew`)
          }), GC && (0, Xc.jsx)(Lg.h, {
            onClick: fC,
            children: yC(`${cM}islandsCancel`)
          })]
        })]
      })
    }

    function yM(CC) {
      var FC, zC;
      let {
        message: wC,
        arrivedAtMs: cC,
        close: gC,
        leave: yC,
        openSocial: kC
      } = CC;
      const GC = Iy(),
        {
          t: vC
        } = (0, Xw.D)(),
        pC = gp(1e3),
        [nC, MC] = (0, IC.useState)(null),
        [NC, iC] = (0, IC.useState)(new Map),
        [tC, JC] = (0, IC.useState)(new Set),
        fC = wC.baf2IslandCards,
        UC = ev(wC.baf2IslandsInvites, cC, pC, tC),
        SC = UC.map((CC => CC.baf2InviteId)).join(" "),
        PC = (0, IC.useRef)(null),
        WC = Ip(PC);
      wp(), (0, IC.useEffect)((() => {
        var CC, FC;
        null !== (CC = PC.current) && void 0 !== CC && CC.contains(document.activeElement) || (null === (FC = PC.current) || void 0 === FC || FC.focus())
      }), [wC, SC]), (0, IC.useEffect)((() => {
        iC((CC => xv(CC, wC.baf2IslandCards, Date.now(), wC.baf2IslandsAnswered)))
      }), [wC]);
      const VC = Nv(cC, wC.baf2IslandsWaitMs, pC),
        aC = wC.baf2IslandsBlocked,
        HC = Vv(aC, VC),
        RC = Hv(aC, VC),
        OC = fC.length >= wC.baf2IslandsMax,
        bC = fC.length > 0,
        xC = pv(wC.baf2IslandsNowMs, cC, pC),
        ZC = null !== (FC = null === (zC = fC.find((CC => CC.baf2IslandActive))) || void 0 === zC ? void 0 : zC.baf2IslandName) && void 0 !== FC ? FC : "",
        EC = dv(fC),
        QC = !0 === wC.baf2IslandsCoop,
        DC = hv(fC, QC),
        [uC, qC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        void 0 !== wC.baf2IslandsFocusInvite && qC(wC.baf2IslandsFocusInvite)
      }), [wC]);
      const dC = (0, IC.useCallback)((() => {
          qC(null)
        }), []),
        hC = nC ? fC.find((CC => CC.baf2IslandId === nC.id)) : void 0,
        TC = nC && hC && "hidden" !== Tv(hC, HC, EC, OC, QC, aC)[nC.mode] ? nC : null;
      return (0, Xc.jsx)(mg.e, {
        close: gC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Xc.jsxs)("section", {
          ref: PC,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: WC ? {
            marginTop: `${WC.marginTop}px`,
            maxHeight: `${WC.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: vC(`${cM}islandsTitle`)
              }), bC && (0, Xc.jsx)("p", {
                children: vC(`${cM}islandsSubtitle`, {
                  count: String(fC.length),
                  max: String(wC.baf2IslandsMax)
                })
              })]
            }), (0, Xc.jsx)(Lg.m, {
              ariaLabel: vC(`${cM}islandsClose`),
              onClick: gC
            })]
          }), (0, Xc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== aC && (0, Xc.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Qv(vC, Sv(aC, Pv(fC)), {
                island: ZC
              })
            }), bC && UC.length > 0 && (0, Xc.jsx)(wM, {
              invites: UC,
              actions: HC,
              full: OC,
              maxIslands: wC.baf2IslandsMax,
              waitSeconds: RC.switch,
              focus: uC,
              focused: dC,
              leave: yC,
              declined: CC => {
                JC((FC => new Set(FC).add(CC)))
              },
              t: vC
            }), bC && (0, Xc.jsxs)(Xc.Fragment, {
              children: [OC && (0, Xc.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: vC(`${cM}islandsFull`, {
                  max: String(wC.baf2IslandsMax)
                })
              }), (0, Xc.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Qv(vC, DC.key, DC.names)
              }), (0, Xc.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [fC.map((CC => {
                  const FC = CC.baf2IslandId;
                  return (0, Xc.jsx)(FM, {
                    card: CC,
                    keepOwn: EC,
                    coopOn: QC,
                    openSocial: kC,
                    blocked: aC,
                    maxIslands: wC.baf2IslandsMax,
                    serverNowMs: xC,
                    nowMs: pC,
                    actions: HC,
                    full: OC,
                    waits: RC,
                    answered: wC.baf2IslandsAnswered,
                    mode: (null === TC || void 0 === TC ? void 0 : TC.id) === FC ? TC.mode : null,
                    setMode: CC => {
                      MC(null === CC ? null : {
                        id: FC,
                        mode: CC
                      })
                    },
                    pending: bv(NC.get(FC), CC, pC),
                    onSent: (zC, IC) => {
                      iC((wC => {
                        const cC = {
                          atMs: Date.now(),
                          from: CC.baf2IslandName,
                          answer: zC
                        };
                        return new Map(wC).set(FC, IC ? {
                          ...cC,
                          untilGone: IC
                        } : cC)
                      }))
                    },
                    leave: yC,
                    switchTo: () => {
                      GC.send(yF, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: FC
                      }), yC()
                    },
                    t: vC
                  }, FC)
                })), !OC && (0, Xc.jsx)(gM, {
                  cards: fC,
                  activeName: ZC,
                  canStart: HC.change,
                  waitSeconds: RC.change,
                  leave: yC,
                  t: vC
                })]
              })]
            })]
          })]
        })
      })
    }
    var kM = zC(5950);
    const GM = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        gc: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      vM = Object.keys(GM),
      pM = new Set([...Object.keys(jF), ...[...EF.Press.recipes, ...EF["Wire Mill"].recipes].map((CC => CC.output))]),
      nM = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      MM = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      NM = / Bar$|Alloy$/,
      iM = /Porkchop|Beef|Mutton|Venison|Steak/,
      tM = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;

    function JM(CC) {
      return xc(CC) ? "farm" : nM.test(CC) ? "nuclear" : NM.test(CC) ? "bars" : iM.test(CC) ? "farm" : MM.test(CC) ? "gc" : pM.has(CC) ? "parts" : tM.test(CC) ? "farm" : "other"
    }

    function fM(CC, FC) {
      const zC = /^(.+) \((.+)\)$/.exec(CC);
      return zC ? FC(zC[2], zC[1]) : CC
    }

    function UM(CC, FC) {
      return null !== CC && FC.includes(CC) ? CC : null
    }

    function SM() {
      const CC = (0, IC.useRef)(null),
        [FC, zC] = (0, IC.useState)(!1),
        wC = () => {
          const FC = CC.current;
          zC(null !== FC && FC.scrollLeft + FC.clientWidth < FC.scrollWidth - 1)
        };
      return (0, IC.useEffect)(wC), (0, IC.useEffect)((() => {
        const FC = CC.current;
        if (!FC) return;
        const zC = new ResizeObserver(wC);
        return zC.observe(FC), () => {
          zC.disconnect()
        }
      }), []), [CC, FC, wC]
    }

    function PM(CC) {
      const [FC, zC] = (0, IC.useState)(CC.version);
      return (0, IC.useEffect)((() => (zC(CC.version), CC.subscribe((() => {
        zC(CC.version)
      })))), [CC]), FC
    }
    const WM = (0, IC.memo)((function(CC) {
      let {
        item: FC,
        name: zC,
        amount: IC,
        selected: wC,
        small: cC,
        onPick: gC
      } = CC;
      return (0, Xc.jsxs)("button", {
        type: "button",
        className: qw()("Baf2TermTile", {
          On: wC,
          Small: cC
        }),
        "aria-label": `${zC}: ${IC}`,
        "aria-pressed": wC,
        onClick: () => {
          gC(FC)
        },
        children: [(0, Xc.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2TermCount",
          children: dc(IC, 1e4)
        }), !cC && (0, Xc.jsx)("span", {
          className: "Baf2TermName",
          children: zC
        })]
      })
    }));

    function VM(CC) {
      let {
        store: FC,
        close: zC,
        send: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), {
        isTouchScreen: gC
      } = (0, Zw.q)(["isTouchScreen"]);
      PM(FC);
      const [yC, kC] = (0, IC.useState)("all"), [GC, vC] = (0, IC.useState)(!1), [pC, nC] = (0, IC.useState)(""), [MC, NC] = (0, IC.useState)(""), [iC, tC] = (0, IC.useState)(null), [JC, fC] = (0, IC.useState)(!1), [UC, SC, PC] = SM(), WC = (0, IC.useMemo)((() => new Map), [cC]), VC = CC => {
        let FC = WC.get(CC);
        return void 0 === FC && (FC = fM((0, Pc.h)(cC, CC), ((CC, FC) => cC("buildAFactory2Game:terminalTileKind", {
          kind: CC,
          base: FC
        }))), WC.set(CC, FC)), FC
      }, aC = FC.isReadOnly(), HC = JC && !aC, RC = FC.recent(), OC = FC.items(), bC = MC.trim().toLowerCase(), xC = HC ? FC.heldItems(iC) : ("recent" === yC ? RC : OC).filter((CC => {
        const FC = VC(CC);
        return ("all" === yC || "recent" === yC || JM(CC) === yC) && ("" === bC || FC.toLowerCase().includes(bC)) && ("" === pC || FC.toUpperCase().startsWith(pC))
      })), ZC = new Set(OC.map((CC => VC(CC).charAt(0).toUpperCase()))), EC = CC => HC ? FC.heldAmount(CC) : FC.amount(CC), QC = !HC && "recent" !== yC && RC.length > 0, DC = UM(iC, QC ? [...xC, ...RC] : xC), uC = null === DC ? 0 : FC.amount(DC), qC = null === DC ? 0 : EC(DC), dC = (0, IC.useCallback)((CC => {
        tC((FC => FC === CC ? null : CC))
      }), []), hC = CC => qC > 0 || HC && null === DC && "fill" === CC && xC.length > 0, TC = CC => {
        hC(CC) && wC(null === DC ? FC.putAll() : HC ? FC.put(CC, DC) : FC.take(CC, DC))
      }, BC = HC ? [
        ["one", cC("buildAFactory2Game:terminalStoreOne")],
        ["stack", cC("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", cC(null === DC ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", cC("buildAFactory2Game:terminalTakeOne")],
        ["stack", cC("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", cC("buildAFactory2Game:terminalFill")]
      ], XC = HC ? cC("buildAFactory2Game:terminalStoreEmpty") : "" !== pC ? cC("buildAFactory2Game:terminalEmptyLetter", {
        letter: pC
      }) : "" !== bC ? cC("buildAFactory2Game:terminalEmptySearch", {
        query: MC
      }) : cC("buildAFactory2Game:terminalEmpty");
      return (0, Xc.jsx)(mg.e, {
        close: zC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              children: [(0, Xc.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: cC(FC.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Xc.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Xc.jsx)("span", {
                  className: qw()({
                    Off: HC
                  }),
                  children: cC("buildAFactory2Game:terminalSubtitle", {
                    count: String(FC.siloCount())
                  })
                }), !aC && (0, Xc.jsx)("span", {
                  className: qw()({
                    Off: !HC
                  }),
                  children: cC("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !aC && (0, Xc.jsx)(kM.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: cC("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: cC("buildAFactory2Game:terminalModeStore")
              }],
              value: HC ? "store" : "take",
              onChange: CC => {
                fC("store" === CC), tC(null)
              },
              ariaLabel: cC("buildAFactory2Game:terminalModes")
            }), (0, Xc.jsx)(Lg.m, {
              onClick: zC
            })]
          }), (0, Xc.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Xc.jsxs)("div", {
              className: qw()("Baf2TermTools", {
                Hidden: HC
              }),
              children: [(0, Xc.jsx)("div", {
                ref: UC,
                className: qw()("Baf2TermChips", {
                  MoreRight: SC
                }),
                onScroll: PC,
                children: GC ? (0, Xc.jsxs)(Xc.Fragment, {
                  children: [(0, Xc.jsx)("button", {
                    type: "button",
                    "aria-label": cC("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      vC(!1), nC("")
                    },
                    children: "\u2190"
                  }), [...ZC].sort().map((CC => (0, Xc.jsx)("button", {
                    type: "button",
                    className: qw()({
                      On: pC === CC
                    }),
                    onClick: () => {
                      nC(pC === CC ? "" : CC)
                    },
                    children: CC
                  }, CC)))]
                }) : (0, Xc.jsxs)(Xc.Fragment, {
                  children: [(0, Xc.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      vC(!0)
                    },
                    children: cC("buildAFactory2Game:terminalLetters")
                  }), vM.map((CC => (0, Xc.jsx)("button", {
                    type: "button",
                    className: qw()({
                      On: yC === CC
                    }),
                    onClick: () => {
                      kC(CC)
                    },
                    children: cC(GM[CC])
                  }, CC)))]
                })
              }), !gC && (0, Xc.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: MC,
                placeholder: cC("buildAFactory2Game:terminalSearch"),
                "aria-label": cC("buildAFactory2Game:terminalSearch"),
                onChange: CC => {
                  NC(CC.target.value)
                },
                onKeyDown: CC => {
                  CC.stopPropagation()
                }
              }), (0, Xc.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": cC("buildAFactory2Game:terminalResort"),
                title: cC("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  FC.resort()
                },
                children: "\u21c5"
              })]
            }), QC && (0, Xc.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Xc.jsx)("span", {
                children: cC(GM.recent)
              }), RC.map((CC => (0, Xc.jsx)(WM, {
                item: CC,
                name: VC(CC),
                amount: FC.amount(CC),
                selected: DC === CC,
                small: !0,
                onPick: dC
              }, CC)))]
            }), (0, Xc.jsx)("div", {
              className: "Baf2TermTiles",
              children: xC.length > 0 ? xC.map((CC => (0, Xc.jsx)(WM, {
                item: CC,
                name: VC(CC),
                amount: EC(CC),
                selected: DC === CC,
                onPick: dC
              }, CC))) : (0, Xc.jsx)("p", {
                className: "Baf2TermEmpty",
                children: XC
              })
            }), (0, Xc.jsxs)("div", {
              className: qw()("Baf2TermActions", {
                Hidden: HC && 0 === xC.length
              }),
              children: [(0, Xc.jsx)("span", {
                className: "Baf2TermPicked",
                children: aC ? (0, Xc.jsxs)(Xc.Fragment, {
                  children: [null !== DC && uC > 0 ? VC(DC) : cC("buildAFactory2Game:terminalVisiting"), (0, Xc.jsx)("small", {
                    children: cC("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== DC ? (0, Xc.jsxs)(Xc.Fragment, {
                  children: [VC(DC), (0, Xc.jsx)("small", {
                    children: cC("buildAFactory2Game:terminalStored", {
                      amount: uC.toLocaleString()
                    })
                  })]
                }) : cC(HC ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !aC && BC.map((CC => {
                let [FC, zC] = CC;
                const IC = "fill" === FC ? Lg.q : Lg.h;
                return (0, Xc.jsx)(IC, {
                  className: "Baf2TermTake",
                  disabled: !hC(FC),
                  onClick: () => {
                    TC(FC)
                  },
                  children: zC
                }, FC)
              }))]
            })]
          })]
        })
      })
    }

    function aM(CC) {
      let {
        kind: FC,
        icon: zC,
        label: IC,
        number: wC,
        preview: cC,
        note: gC,
        tone: yC = null,
        share: kC,
        onExplain: GC
      } = CC;
      return (0, Xc.jsxs)("button", {
        type: "button",
        className: qw()("NxLane", FC, {
          Warn: "warn" === yC,
          Danger: "danger" === yC
        }),
        onClick: GC,
        children: [(0, Xc.jsxs)("span", {
          className: "NxLaneHead",
          children: [zC, (0, Xc.jsx)("span", {
            className: "NxLaneLabel",
            children: IC
          })]
        }), (0, Xc.jsxs)("span", {
          className: "NxLaneNum",
          children: [wC, cC && (0, Xc.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", cC]
          })]
        }), (0, Xc.jsx)("span", {
          className: "NxLaneNote",
          children: gC
        }), void 0 !== kC && (0, Xc.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, kC)) + "%"
          }
        })]
      })
    }

    function HM(CC) {
      let {
        kind: FC,
        step: zC,
        short: IC,
        planned: wC
      } = CC;
      return (0, Xc.jsx)("i", {
        className: qw()("NxPipe", FC, `Step${zC}`, {
          Short: IC,
          Planned: wC
        }),
        "aria-hidden": "true"
      })
    }

    function RM(CC) {
      let {
        max: FC,
        bands: zC,
        ticks: IC,
        now: wC,
        settle: cC,
        settleTone: gC,
        onExplain: yC
      } = CC;
      const kC = CC => Math.max(0, Math.min(FC, CC)) / FC * 100 + "%";
      let GC = 0;
      return (0, Xc.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: yC,
        children: [(0, Xc.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [zC.map((CC => {
            const FC = {
              bottom: kC(GC),
              height: `calc(${kC(CC.upTo)} - ${kC(GC)})`
            };
            return GC = CC.upTo, (0, Xc.jsx)("i", {
              className: qw()("NxGaugeBand", CC.kind),
              style: FC
            }, CC.kind)
          })), null !== wC && (0, Xc.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: kC(wC)
            }
          }), void 0 !== cC && null !== cC && (0, Xc.jsx)("i", {
            className: qw()("NxGaugeSettle", {
              Bad: "bad" === gC
            }),
            style: {
              bottom: kC(cC)
            }
          })]
        }), (0, Xc.jsx)("span", {
          className: "NxGaugeTicks",
          children: IC.map((CC => (0, Xc.jsx)("small", {
            style: {
              bottom: kC(CC)
            },
            children: CC
          }, CC)))
        })]
      })
    }

    function OM(CC) {
      const [FC, zC] = (0, IC.useState)(null), [wC, cC] = (0, IC.useState)((() => {
        try {
          return null === window.localStorage.getItem(CC)
        } catch {
          return !1
        }
      })), gC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => () => {
        null !== gC.current && clearTimeout(gC.current)
      }), []);
      const yC = (0, IC.useCallback)((FC => {
          zC(FC), cC(!1);
          try {
            window.localStorage.setItem(CC, "1")
          } catch {}
          null !== gC.current && clearTimeout(gC.current), gC.current = setTimeout((() => {
            gC.current = null, zC(null)
          }), 5e3)
        }), [CC]),
        kC = (0, IC.useCallback)(((FC, zC) => {
          const IC = `${CC}:${FC}`;
          try {
            if (null !== window.localStorage.getItem(IC)) return;
            window.localStorage.setItem(IC, "1")
          } catch {
            return
          }
          yC(zC)
        }), [yC, CC]);
      return {
        explained: FC,
        hinting: wC,
        explain: yC,
        explainOnce: kC
      }
    }

    function bM(CC) {
      let {
        text: FC,
        tone: zC,
        explained: IC
      } = CC;
      return (0, Xc.jsxs)("p", {
        className: qw()("NxStatus", null === IC ? zC : "Explain"),
        "aria-live": "polite",
        children: [null !== IC && (0, Xc.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== IC && void 0 !== IC ? IC : FC]
      })
    }
    const xM = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ZM(CC, FC) {
      const zC = Number(CC[FC]);
      return 1 === zC || 2 === zC || 3 === zC ? zC : 0
    }

    function EM(CC) {
      return 0 !== (CC.baf2RxFlags & BC) && (!CC.baf2RxFormed || void 0 !== CC.baf2RxLayout)
    }

    function QM(CC) {
      return !!IG("reactor", CC.baf2RxNeed) || void 0 !== CC.baf2RxLayout && CC.baf2RxNeed.some((CC => {
        let [FC, zC] = CC;
        return zC > 0 && xM.includes(FC)
      }))
    }
    const DM = "buildAFactory2Game:";

    function uM(CC) {
      let {
        status: FC,
        store: zC,
        busy: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)();
      return EM(FC) ? (0, Xc.jsx)(Lg.q, {
        disabled: !QM(FC) || IC,
        onClick: () => {
          zC.tap("fill", (() => {
            zC.send("fill")
          }))
        },
        children: wC(void 0 !== FC.baf2RxLayout ? `${DM}rxFillLayout` : `${DM}rxFill`)
      }) : null
    }

    function qM(CC) {
      let {
        status: FC,
        store: zC,
        readOnly: wC,
        bare: cC = !1
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = FC.baf2RxLayout, [kC, GC, vC] = FC.baf2RxDims, pC = (0, IC.useMemo)((() => {
        if (void 0 === yC) return 0;
        const CC = Uint8Array.from(yC, ((CC, FC) => ZM(yC, FC)));
        return Ok([kC - 2, GC - 2, vC - 2], CC).max
      }), [yC, kC, GC, vC]);
      return void 0 === yC ? null : (0, Xc.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!cC && (0, Xc.jsx)("span", {
          className: "Baf2RxHint",
          children: gC(`${DM}rxLayoutLine`, {
            amount: MG(pC)
          })
        }), !wC && (0, Xc.jsx)(Lg.h, {
          onClick: () => {
            zC.send("layout", 0)
          },
          children: gC(`${DM}rxLayoutHide`)
        })]
      })
    }
    const dM = "buildAFactory2Game:",
      hM = {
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

    function TM(CC) {
      let {
        id: FC,
        title: zC,
        body: IC,
        bodyParams: wC,
        yes: cC,
        cancel: gC,
        confirm: yC
      } = CC;
      const {
        t: kC
      } = (0, Xw.D)();
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": FC,
        children: [(0, Xc.jsx)("h3", {
          id: FC,
          children: kC(zC)
        }), (0, Xc.jsx)("p", {
          children: kC(IC, wC)
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Xc.jsx)(Lg.k, {
            onClick: gC,
            children: kC(`${dM}rxCancel`)
          }), (0, Xc.jsx)(Lg.V, {
            onClick: yC,
            children: kC(cC)
          })]
        })]
      })
    }

    function BM(CC) {
      const [FC, zC] = (0, IC.useState)((() => CC.get()));
      return (0, IC.useEffect)((() => (zC(CC.get()), CC.subscribe((() => {
        zC(CC.get())
      })))), [CC]), FC
    }

    function XM(CC) {
      let {
        kind: FC,
        cap: zC,
        busy: wC = !1,
        whyNot: cC = null,
        apart: gC
      } = CC;
      const {
        t: yC
      } = (0, Xw.D)(), [kC, GC] = (0, IC.useState)(!1), vC = null !== cC, pC = (0, IC.useRef)(null);
      if ((0, IC.useEffect)((() => {
          vC && GC(!1)
        }), [vC]), (0, IC.useLayoutEffect)((() => {
          var CC;
          const FC = null === (CC = pC.current) || void 0 === CC ? void 0 : CC.firstElementChild;
          vC ? null === FC || void 0 === FC || FC.setAttribute("aria-disabled", "true") : wC || null === FC || void 0 === FC || FC.removeAttribute("aria-disabled")
        })), !kC || vC) return (0, Xc.jsx)("span", {
        ref: pC,
        className: "Baf2RxApartWrap",
        children: (0, Xc.jsx)(Lg.k, {
          disabled: wC,
          className: qw()({
            Baf2RxNotYet: vC
          }),
          onClick: () => {
            cC ? cC() : GC(!0)
          },
          children: yC(`${dM}rxApart`)
        })
      });
      const nC = "battery" === FC,
        MC = void 0 === zC ? `${dM}batApartConfirmBodyPlan` : `${dM}batApartConfirmBody`;
      return (0, Xc.jsx)(TM, {
        id: `baf2ApartTitle_${FC}`,
        title: nC ? `${dM}batApartConfirmTitle` : `${dM}rxApartConfirmTitle`,
        body: nC ? MC : `${dM}rxApartConfirmBody`,
        bodyParams: void 0 === zC ? void 0 : {
          cap: zC
        },
        yes: `${dM}rxApart`,
        cancel: () => {
          GC(!1)
        },
        confirm: () => {
          GC(!1), gC()
        }
      })
    }

    function mM(CC) {
      let {
        mood: FC,
        big: zC
      } = CC;
      const IC = hM[FC],
        wC = [];
      return IC.rows.forEach(((CC, FC) => {
        for (let zC = 0; zC < CC.length; zC++) "." !== CC[zC] && wC.push((0, Xc.jsx)("rect", {
          x: zC + 1,
          y: FC + 1,
          width: 1,
          height: 1,
          fill: "w" === CC[zC] ? "#8fd3ff" : IC.colour
        }, `${zC},${FC}`))
      })), (0, Xc.jsxs)("svg", {
        className: qw()("Baf2RxFace", {
          Big: zC,
          Alarm: "alarm" === FC
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Xc.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Xc.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), wC]
      })
    }

    function LM(CC) {
      return qc(CC, "+").replace("+", "")
    }

    function lM(CC) {
      let {
        kind: FC,
        dims: zC,
        cap: IC,
        disabled: wC,
        compact: cC,
        resize: gC
      } = CC;
      const {
        t: yC
      } = (0, Xw.D)(), {
        min: kC,
        max: GC
      } = Bz(FC), vC = Math.min(IC, GC), pC = [`${dM}rxWide`, `${dM}rxTall`, `${dM}rxDeep`], nC = {
        w: String(zC[0]),
        h: String(zC[1]),
        d: String(zC[2]),
        blocks: String(nG(FC, zC))
      };
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Xc.jsx)("div", {
          className: "Baf2RxSteppers",
          children: zC.map(((CC, FC) => {
            const cC = IC => {
                const wC = [zC[0], zC[1], zC[2]];
                wC[FC] = CC + IC, gC(wC)
              },
              nC = CC >= vC;
            return (0, Xc.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Xc.jsx)("button", {
                type: "button",
                "aria-label": yC(`${dM}rxSmaller`),
                disabled: wC || CC <= kC,
                onClick: () => {
                  cC(-1)
                },
                children: "\u2212"
              }), (0, Xc.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [CC, (0, Xc.jsx)("small", {
                  children: yC(pC[FC])
                })]
              }), (0, Xc.jsx)("button", {
                type: "button",
                "aria-label": yC(`${dM}rxBigger`),
                disabled: wC || nC,
                onClick: () => {
                  cC(1)
                },
                children: nC && IC < GC ? "\ud83d\udd12" : "+"
              })]
            }, pC[FC])
          }))
        }), !cC && (0, Xc.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === FC ? yC(`${dM}rxSizeLine`, {
            ...nC,
            water: String(vG(zC))
          }) : yC(`${dM}batSizeLine`, nC)
        })]
      })
    }

    function eM(CC) {
      let {
        on: FC,
        label: zC,
        disabled: IC,
        locked: wC,
        pending: cC,
        toggle: gC
      } = CC;
      return (0, Xc.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": FC,
        disabled: IC,
        "aria-disabled": wC || void 0,
        className: qw()("Baf2RxSwitch", {
          On: FC,
          Locked: wC,
          Pending: cC
        }),
        onClick: gC,
        children: [(0, Xc.jsx)("span", {
          className: "Baf2RxKnob"
        }), zC]
      })
    }
    const sM = "buildAFactory2Game:",
      jM = .95;

    function KM(CC, FC) {
      return 0 !== (CC.baf2RxFlags & FC)
    }

    function YM(CC) {
      return "cryo" === CC ? nF.p : nF.r
    }

    function rM(CC) {
      var FC, zC, IC, wC, cC, gC, yC, kC, GC;
      return CC.baf2RxCryo ? {
        dn: "cryo",
        usePerS: null !== (wC = CC.baf2RxCryoUse) && void 0 !== wC ? wC : 0,
        needPerS: null !== (cC = CC.baf2RxCryoNeed) && void 0 !== cC ? cC : 0,
        inPerS: null !== (gC = CC.baf2RxCryoIn) && void 0 !== gC ? gC : 0,
        stored: null !== (yC = CC.baf2RxCryoStored) && void 0 !== yC ? yC : 0,
        makersShort: null !== (kC = CC.baf2RxMixersShort) && void 0 !== kC ? kC : 0,
        waterBeside: null !== (GC = CC.baf2RxWaterUse) && void 0 !== GC ? GC : 0,
        pct: CC.baf2RxWater
      } : {
        dn: "water",
        usePerS: null !== (FC = CC.baf2RxWaterUse) && void 0 !== FC ? FC : 0,
        needPerS: null !== (zC = CC.baf2RxWaterNeed) && void 0 !== zC ? zC : 0,
        inPerS: CC.baf2RxWaterIn,
        stored: CC.baf2RxWaterStored,
        makersShort: null !== (IC = CC.baf2RxCondensersShort) && void 0 !== IC ? IC : 0,
        waterBeside: 0,
        pct: CC.baf2RxWater
      }
    }

    function AM(CC) {
      return CC.inPerS <= 0 ? "rxWaterNoSupply" : CC.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
    }

    function oM(CC) {
      const FC = "running" === CC.baf2RxState || "idle" === CC.baf2RxState;
      return CC.baf2RxFormed && CC.baf2RxTarget !== CC.baf2RxThrottle && FC ? CN(CC, CC.baf2RxTarget) : null
    }

    function CN(CC, FC) {
      const [zC, IC, wC, , , , cC, , gC] = CC.baf2RxStats, yC = KM(CC, hC), kC = rM(CC), GC = kC.pct / 100, {
        gen: vC,
        out: pC,
        load: nC
      } = Lk({
        fuelHeat: zC,
        cooling: IC,
        size: wC
      }, FC / 100, yC, GC), MC = mk(cC || Rk(...CC.baf2RxDims)), NC = CC.baf2RxHeat, iC = Math.abs(nC - NC), tC = NG({
        fuelHeat: zC,
        cooling: IC,
        size: wC
      }, FC, yC, {
        pct: kC.pct,
        inPerS: kC.inPerS,
        stored: kC.stored
      }, YM(kC.dn));
      return {
        pct: FC,
        out: pC,
        coolPerS: vC * YM(kC.dn),
        pelletsPerMin: gC > 0 ? pC / gC * 60 : 0,
        settle: nC,
        settleS: iC > 2 ? MC * Math.log(iC / 2) : 0,
        overheatS: nC > 100 && NC < 100 ? MC * Math.log((nC - NC) / (nC - 100)) : null,
        hotAbove: tC.hotAbove,
        coolantSecs: tC.waterSecs
      }
    }

    function FN(CC) {
      return CC.baf2RxThrottle <= 0 && "running" !== CC.baf2RxState ? 0 : CN(CC, CC.baf2RxTarget).pelletsPerMin / 60
    }

    function zN(CC, FC) {
      if (CC <= 0 || FC <= 0) return 0;
      const zC = CC / FC;
      return zC < .25 ? 1 : zC < .5 ? 2 : zC < .8 ? 3 : 4
    }

    function IN(CC, FC) {
      const zC = {};
      for (const [IC, wC] of Object.entries(FC.params)) zC[IC] = "time" === IC ? Tc(CC, wC) : "amount" === IC ? MG(wC) : String(Math.round(wC));
      return CC(FC.key, zC)
    }

    function wN(CC, FC) {
      return {
        key: `${sM}${CC}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: FC
      }
    }

    function cN(CC) {
      var FC, zC;
      const [IC, wC] = null !== (FC = CC.baf2RxStore) && void 0 !== FC ? FC : [0, 0], cC = null !== (zC = CC.baf2RxStoreNetPerS) && void 0 !== zC ? zC : 0;
      return wC > 0 && IC >= wC - 1 ? "running" === CC.baf2RxState ? `${sM}rxStoreFull` : `${sM}rxStoreFullOnly` : cC > .05 ? `${sM}rxStoreLine` : cC < -.05 ? "running" === CC.baf2RxState ? `${sM}rxStoreUsesMore` : `${sM}rxStoreDraining` : `${sM}rxStorePct`
    }

    function gN(CC) {
      var FC;
      const zC = KM(CC, hC),
        IC = "running" === CC.baf2RxState,
        wC = jk(CC),
        cC = CC.baf2RxHeat;
      var gC;
      if (IC && cC > tk) return {
        key: null !== (gC = wC.fix) && void 0 !== gC ? gC : `${sM}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const yC = IC ? CN(CC, CC.baf2RxTarget).coolantSecs : null,
        kC = "cryo" === rM(CC).dn;
      if (null !== yC && yC >= 1 && yC <= 30) return wN(kC ? "rxWarnCryo" : "rxWarnWater", "bad");
      const GC = ak(Rk(...CC.baf2RxDims)).waste,
        vC = IC ? wG(CC, GC, FN(CC)).fullInS : null;
      if (null !== vC && vC <= 120 && CC.baf2RxWaste >= .5 * GC) return wN("rxWarnWaste", "warn");
      if (null !== yC && yC >= 1) return wN(kC ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: yC
      });
      const pC = "noWater" === CC.baf2RxState && cC > tk;
      if (CC.baf2RxDamage >= 1 && !pC) return wN("rxDamagedHeals", "warn", {
        pct: CC.baf2RxDamage
      });
      if (CC.baf2RxCryoCut) return wN("rxFix_cryoCut", "warn");
      const nC = rM(CC);
      if ("noWater" === CC.baf2RxState && "cryo" === nC.dn) return wN("noWater" === CC.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const MC = wC.fix === `${sM}rxFix_scramCool` || "idle" === CC.baf2RxState && CC.baf2RxTarget <= 0;
      if (MC && CC.baf2RxFuel <= 0) return wN("rxFix_noFuel", "warn");
      if (MC && CC.baf2RxWaterIn <= 0 && (null !== (FC = CC.baf2RxCryoIn) && void 0 !== FC ? FC : 0) <= 0) return wN("rxFix_noWater", "warn");
      const NC = wC.fix === `${sM}rxFix_scramCool` ? CG(CC) : null;
      if (null !== NC) return {
        key: NC.key,
        params: {
          amount: NC.amount
        },
        tone: "info"
      };
      if ("running" !== CC.baf2RxState && "idle" !== CC.baf2RxState && null !== wC.fix) return {
        key: wC.fix,
        params: {},
        tone: "scram" === CC.baf2RxState ? "info" : pC ? "bad" : "warn"
      };
      var iC;
      if ("idle" === CC.baf2RxState && CC.baf2RxTarget <= 0) return {
        key: null !== (iC = wC.fix) && void 0 !== iC ? iC : `${sM}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const tC = CC.baf2RxCryoStarved;
      if ("cryo" === nC.dn && tC && nC.needPerS > 0 && nC.usePerS < jM * nC.needPerS) return wN("noWater" === tC ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const JC = "cryo" === nC.dn,
        fC = nC.needPerS > 0 && nC.usePerS < jM * nC.needPerS;
      if (JC ? fC || nC.makersShort > 0 && nC.pct < 100 : nC.pct < 100) {
        const FC = JC && fC ? Math.floor(100 * nC.usePerS / nC.needPerS) : Math.min(100, nC.pct);
        if (nC.makersShort > 0) {
          return wN(`${JC?"rxCryoShortLine":"rxWaterShortLine"}${1===nC.makersShort?"One":""}${!JC&&CC.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: FC,
            count: nC.makersShort
          })
        }
        return wN(JC ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: FC
        })
      }
      const UC = yN(CC);
      if (zC && UC > 0) return wN("cryo" === nC.dn ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(UC)
      });
      if (cC >= qk) return wN("rxHotLine", "warn");
      const SC = CN(CC, CC.baf2RxTarget);
      var PC;
      if (null !== SC.overheatS) return wN("rxWillOverheat", "bad", {
        pct: CC.baf2RxTarget,
        time: SC.overheatS,
        safe: null !== (PC = SC.hotAbove) && void 0 !== PC ? PC : 100
      });
      if (Math.abs(SC.settle - cC) >= 3) return wN("rxSettling", "info", {
        pct: CC.baf2RxTarget,
        heat: Math.round(SC.settle),
        time: SC.settleS
      });
      const WC = CG(CC);
      if (null !== WC) return {
        key: WC.key,
        params: {
          amount: WC.amount
        },
        tone: "info"
      };
      const VC = rk({
        rods: CC.baf2RxStats[3],
        ...Ak(CC)
      }, CC.baf2RxState, CC.baf2RxOut >= jM * CC.baf2RxMaxNow, !1);
      if (VC === `${sM}rxLimit_size`) {
        const [FC, , zC, IC] = CC.baf2RxStats, wC = IC > 0 && FC > 0 ? Math.ceil(zC / (FC / IC) - 1e-9) : IC, cC = CC.baf2RxDims.every((CC => CC >= Bz("reactor").max));
        if (wC < IC) return wN(cC ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: wC,
          have: IC
        });
        if (cC) return wN("rxLimit_sizeMax", "info")
      }
      return null !== VC ? {
        key: VC,
        params: {},
        tone: "info"
      } : wN("rxSteady", "ok", {
        pct: CC.baf2RxTarget
      })
    }

    function yN(CC) {
      const [FC, zC, IC] = CC.baf2RxStats, wC = rM(CC), cC = Xk({
        fuelHeat: FC,
        cooling: zC,
        size: IC
      }, "cryo" === wC.dn ? nF.h : 1, !0);
      return Math.max(0, cC * YM(wC.dn) - wC.inPerS)
    }

    function kN(CC) {
      var FC;
      if (CC.melted) return wN("rxMeltedBody", "bad");
      if (-1 === CC.bad) return wN("rxFix_noRoom", "warn");
      if (CC.bad > 0) return wN(1 === CC.bad ? "rxBadOne" : "rxBad", "warn", {
        count: CC.bad
      });
      if (CC.left > 0) {
        const FC = 1 === CC.left ? "One" : "";
        return wN(CC.canFill ? `rxPlanLeft${FC}` : `rxPlanLeftNoFill${FC}`, "info", {
          count: CC.left
        })
      }
      if (0 === CC.rods) return wN("rxLimitNoRods", "warn");
      const zC = null !== (FC = CC.idle) && void 0 !== FC ? FC : 0;
      return zC > 0 ? wN(1 === zC ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: zC
      }) : wN("rxPlanReady", "ok")
    }

    function GN(CC, FC, zC) {
      return zC > 0 && FC >= zC ? "full" : void 0 !== CC && CC >= .05 ? "charging" : void 0 !== CC && CC <= -.05 && FC > 0 ? "draining" : "steady"
    }

    function vN(CC) {
      return Math.floor(Math.max(0, CC[1] - 1) / 2)
    }

    function pN(CC) {
      if (CC >= xk && CC < Zk) {
        const FC = CC - xk;
        return {
          key: 0 === FC ? `${sM}rxWhy_rodAlone` : 1 === FC ? `${sM}rxWhy_rodOne` : `${sM}rxWhy_rod`,
          params: {
            count: String(FC),
            heat: String(kk * (1 + Gk * FC))
          }
        }
      }
      return CC === Zk ? {
        key: `${sM}rxWhy_channel`,
        params: {
          amount: String(pk)
        }
      } : CC === Ek ? {
        key: `${sM}rxWhy_deadChannel`,
        params: {}
      } : CC === Qk ? {
        key: `${sM}rxWhy_graphite`,
        params: {}
      } : {
        key: `${sM}rxWhy_core`,
        params: {}
      }
    }
    const nN = "buildAFactory2Game:";

    function MN(CC, FC) {
      return 0 !== (CC.baf2RxFlags & FC)
    }

    function NN(CC) {
      return {
        press: () => {
          CC.throttlePress()
        },
        drag: FC => {
          CC.throttleDrag(FC)
        },
        release: () => {
          CC.throttleRelease()
        }
      }
    }

    function iN(CC) {
      let {
        status: FC,
        pending: zC,
        store: IC,
        explain: wC
      } = CC;
      const {
        t: cC
      } = (0, Xw.D)(), gC = MN(FC, dC), yC = FC.baf2RxTarget, kC = FC.baf2RxThrottle, GC = NN(IC), vC = null === (pC = CN(FC, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, pC - 10),
        red: pC
      };
      var pC;
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2RxThrottle", {
          Off: gC
        }),
        "data-click-sound": gC ? "on" : void 0,
        onClick: () => {
          gC && wC(`${nN}rxWhy_startFirst`)
        },
        children: [(0, Xc.jsx)("span", {
          className: "HideNarrow",
          children: cC(`${nN}rxThrottle`)
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Xc.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: yC,
            disabled: gC,
            style: gC ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": cC(`${nN}rxThrottle`),
            onPointerDown: () => {
              GC.press();
              const CC = () => {
                window.removeEventListener("pointerup", CC), window.removeEventListener("pointercancel", CC), GC.release()
              };
              window.addEventListener("pointerup", CC), window.addEventListener("pointercancel", CC)
            },
            onKeyUp: GC.release,
            onChange: CC => {
              GC.drag(Number(CC.target.value))
            }
          }), (0, Xc.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${vC.amber}%, #ffb020 ${vC.amber}% ${vC.red}%, #ff3b30 ${vC.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Xc.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${kC}% + ${8*(1-kC/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Xc.jsxs)("b", {
          children: [`${yC}%`, (0, Xc.jsx)("i", {
            className: qw()("Baf2RxPendingDot", {
              On: zC
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function tN(CC) {
      let {
        status: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), IC = CN(FC, FC.baf2RxTarget), wC = rM(FC).dn, cC = zC("cryo" === wC ? `${nN}rxRateCryo` : `${nN}rxRateWater`, {
        rate: LM(IC.coolPerS)
      }), gC = zC(`${nN}rxChain`, {
        pct: String(FC.baf2RxTarget),
        out: MG(IC.out),
        heat: String(Math.round(IC.settle)),
        coolant: cC
      }), yC = null !== IC.coolantSecs ? IC.coolantSecs >= 1 ? zC("cryo" === wC ? `${nN}rxThrottleCryoOut` : `${nN}rxThrottleWaterOut`, {
        time: Tc(zC, IC.coolantSecs)
      }) : zC("cryo" === wC ? `${nN}rxThrottleCryoDry` : `${nN}rxThrottleWaterDry`) : null;
      return (0, Xc.jsxs)("p", {
        className: "Baf2RxChain",
        children: [gC, null !== yC ? (0, Xc.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", yC]
        }) : (0, Xc.jsxs)("span", {
          children: [" \xb7 ", zC(`${nN}rxChainPellets`, {
            amount: iG(IC.pelletsPerMin)
          })]
        })]
      })
    }

    function JN(CC) {
      let {
        view: FC,
        store: zC,
        explain: wC,
        explainOnce: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), {
        status: yC
      } = FC, [kC, GC] = (0, IC.useState)(!1), vC = MN(yC, dC), pC = MN(yC, hC), MC = !MN(yC, XC), NC = yC.baf2RxHeat > 100;
      return (0, Xc.jsxs)(Xc.Fragment, {
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Xc.jsx)(iN, {
            status: yC,
            pending: FC.throttlePending,
            store: zC,
            explain: wC
          }), (0, Xc.jsx)(eM, {
            on: pC,
            label: pC ? gC(`${nN}rxOdLeft`, {
              time: Tc(gC, yC.baf2RxOdLeft)
            }) : gC(`${nN}rxOverdrive`),
            locked: MC,
            pending: 0 !== (FC.pendingFlags & hC),
            toggle: () => {
              MC ? wC(`${nN}rxOverdriveTier`, {
                amount: String(nC(13))
              }) : pC ? zC.setFlag(hC, !1) : FC.odConfirmed ? zC.setFlag(hC, !0) : GC(!0)
            }
          }), vC || FC.startGuard ? (0, Xc.jsx)(Lg.w, {
            disabled: FC.busy.has("start") || FC.startGuard,
            onClick: () => {
              zC.tap("start", (() => {
                zC.setFlag(dC, !1)
              }))
            },
            children: gC(FC.startGuard ? `${nN}rxStarting` : `${nN}rxStart`)
          }) : (0, Xc.jsx)("span", {
            className: qw()("Baf2RxScram", {
              Pulse: NC
            }),
            children: (0, Xc.jsx)(Lg.V, {
              onClick: () => {
                zC.shutDown()
              },
              children: gC(`${nN}rxScram`)
            })
          })]
        }), (0, Xc.jsx)(tN, {
          status: yC
        }), kC && (0, Xc.jsx)(TM, {
          id: "baf2RxOdTitle",
          title: `${nN}rxOdConfirmTitle`,
          body: `${nN}rxOdConfirmBody`,
          yes: `${nN}rxOdConfirm`,
          cancel: () => {
            GC(!1)
          },
          confirm: () => {
            GC(!1), zC.tap("odConfirm", (() => {
              zC.confirmOverdrive(), zC.setFlag(hC, !0)
            })), cC(`${nN}rxWhy_overdrive`)
          }
        })]
      })
    }

    function fN(CC) {
      let {
        view: FC,
        store: zC,
        keepSize: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), {
        status: cC
      } = FC;
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Xc.jsx)(lM, {
          kind: "reactor",
          dims: FC.dims,
          cap: cC.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: CC => {
            zC.resize(CC)
          }
        }), IC ? (0, Xc.jsx)(Lg.k, {
          onClick: IC,
          children: wC(`${nN}rxKeepSize`)
        }) : (0, Xc.jsxs)(Xc.Fragment, {
          children: [(0, Xc.jsx)(eM, {
            on: FC.guide,
            label: wC(`${nN}rxGuide`),
            toggle: () => {
              zC.toggleGuide()
            }
          }), MN(cC, LC) && (0, Xc.jsx)(eM, {
            on: FC.starter,
            label: wC(`${nN}rxStarter`),
            toggle: () => {
              zC.toggleStarter()
            }
          }), (0, Xc.jsx)(uM, {
            status: cC,
            store: zC,
            busy: FC.busy.has("fill")
          })]
        })]
      })
    }

    function UN(CC) {
      let {
        need: FC,
        kind: zC = "reactor",
        explain: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), cC = FC.length <= 3, gC = FC.reduce(((CC, FC) => {
        let [, zC] = FC;
        return CC + zC
      }), 0);
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2RxParts", {
          Compact: !cC
        }),
        "data-click-sound": "on",
        onClick: () => {
          IC("battery" === zC ? `${nN}batWhy_store` : `${nN}rxShellHint`)
        },
        children: [gC > 0 && (0, Xc.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === gC ? wC(`${nN}rxBlocksOne`) : wC(`${nN}rxBlocks`, {
            blocks: String(gC)
          })
        }), 0 === FC.length ? (0, Xc.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: wC("battery" === zC ? `${nN}batPartsDone` : `${nN}rxShellDone`)
        }) : zG(FC).map((CC => {
          let [FC, zC, IC] = CC;
          const gC = GG(FC);
          return (0, Xc.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Pc.h)(wC, FC),
            children: [(0, Xc.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === gC ? {
                visibility: "hidden"
              } : {
                background: gC
              },
              title: wC(`${nN}rxShopGhost`)
            }), (0, Xc.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Xc.jsx)(Lw.b, {
                itemName: FC,
                amount: 0
              })
            }), (0, Xc.jsx)("span", {
              className: "Baf2RxChipName",
              children: cC ? `${zC} ${yC=(0,Pc.h)(wC,FC),yC.replace(/^(Reactor|Battery) (?=\S)/,"")}` : zC
            }), IC >= zC ? (0, Xc.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Xc.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: cC ? wC(`${nN}rxShopShort`, {
                count: String(zC - IC)
              }) : "\u2212" + (zC - IC)
            })]
          }, FC);
          var yC
        }))]
      })
    }
    const SN = "buildAFactory2Game:";

    function PN(CC) {
      var FC, zC, wC, cC, gC, yC, kC;
      let {
        store: GC,
        close: vC
      } = CC;
      const {
        t: pC
      } = (0, Xw.D)(), nC = Iy(), MC = BM(GC), {
        explained: NC,
        explain: iC
      } = OM("baf2RxExplained"), tC = (0, IC.useCallback)(((CC, FC) => {
        iC(pC(CC, FC))
      }), [iC, pC]), JC = null === MC || void 0 === MC ? void 0 : MC.status, fC = !0 === (null === JC || void 0 === JC ? void 0 : JC.baf2BatReadOnly), UC = CC => {
        JC && nC.send(uC, qC(JC.baf2BatAt, CC))
      }, [SC, PC, WC] = null !== (FC = null === MC || void 0 === MC ? void 0 : MC.dims) && void 0 !== FC ? FC : [0, 0, 0], VC = MG(null !== (zC = null === MC || void 0 === MC ? void 0 : MC.capacity) && void 0 !== zC ? zC : 0), aC = !0 === (null === JC || void 0 === JC ? void 0 : JC.baf2BatFormed), HC = null !== (wC = null === JC || void 0 === JC ? void 0 : JC.baf2BatStored) && void 0 !== wC ? wC : 0, RC = Math.max(1, null !== (cC = null === JC || void 0 === JC ? void 0 : JC.baf2BatIslandCap) && void 0 !== cC ? cC : 1), OC = Math.min(100, 100 * HC / RC), bC = null === JC || void 0 === JC ? void 0 : JC.baf2BatNetPerS, xC = GN(bC, HC, null !== (gC = null === JC || void 0 === JC ? void 0 : JC.baf2BatIslandCap) && void 0 !== gC ? gC : 0), ZC = null !== (yC = null === JC || void 0 === JC ? void 0 : JC.baf2BatMadePerS) && void 0 !== yC ? yC : 0, EC = null !== (kC = null === JC || void 0 === JC ? void 0 : JC.baf2BatUsedPerS) && void 0 !== kC ? kC : 0;
      let QC, DC = {},
        dC = "info";
      if (JC)
        if (aC) "charging" === xC ? (QC = `${SN}batLine_charging`, DC = {
          time: Tc(pC, (RC - HC) / Math.max(.05, null !== bC && void 0 !== bC ? bC : 0))
        }, dC = "ok") : "draining" === xC ? (QC = `${SN}batLine_draining`, DC = {
          time: Tc(pC, HC / Math.max(.05, -(null !== bC && void 0 !== bC ? bC : 0)))
        }, dC = "warn") : QC = "full" === xC ? `${SN}batLine_full` : HC <= 0 && EC > 0 ? `${SN}batLine_empty` : `${SN}batLine_steady`;
        else {
          var hC;
          const CC = kN({
            left: JC.baf2BatNeed.reduce(((CC, FC) => {
              let [, zC] = FC;
              return CC + zC
            }), 0),
            bad: JC.baf2BatBad,
            rods: 1,
            canFill: !0 === JC.baf2BatCanFill,
            melted: !1
          });
          QC = CC.key, DC = {
            count: String(null !== (hC = CC.params.count) && void 0 !== hC ? hC : 0)
          }, dC = CC.tone
        }
      else QC = `${SN}batLine_steady`;
      const TC = Math.max(ZC, EC, 1);
      return (0, Xc.jsx)(mg.e, {
        close: vC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Xc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Xc.jsx)(Lw.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Xc.jsxs)("div", {
                children: [(0, Xc.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: pC(`${SN}batTitle`)
                }), JC && (0, Xc.jsxs)("p", {
                  className: qw()("Baf2RxSubtitle", {
                    good: aC && "charging" === xC,
                    warn: aC && "draining" === xC
                  }),
                  children: [SC, "\xd7", PC, "\xd7", WC, " \xb7 ", pC(aC ? `${SN}batState_${xC}` : `${SN}rxSubPlanShort`)]
                })]
              })]
            }), (0, Xc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [JC && !fC && (0, Xc.jsx)(XM, {
                kind: "battery",
                cap: aC ? VC : void 0,
                busy: null === MC || void 0 === MC ? void 0 : MC.busy.has("apart"),
                apart: () => {
                  GC.tap("apart", (() => {
                    UC("apart")
                  }))
                }
              }), (0, Xc.jsx)(Lg.m, {
                onClick: vC
              })]
            })]
          }), MC && JC && (0, Xc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Xc.jsxs)("div", {
              className: qw()("Baf2RxFlow Baf2BatFlow", {
                Plan: !aC
              }),
              children: [(0, Xc.jsx)(aM, {
                kind: "Power",
                label: pC(`${SN}batMade`),
                number: aC ? `\u26a1 ${MG(ZC)}/s` : "\u2014",
                note: pC(`${SN}batMadeNote`),
                share: aC ? ZC / TC : void 0,
                onExplain: () => {
                  tC(`${SN}batWhy_made`)
                }
              }), (0, Xc.jsx)(HM, {
                kind: "Power",
                step: aC ? zN(ZC, TC) : 0,
                planned: !aC
              }), (0, Xc.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  tC(`${SN}batWhy_store`)
                },
                children: [(0, Xc.jsx)(RM, {
                  max: 100,
                  bands: [{
                    upTo: aC ? OC : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Xc.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Xc.jsx)("b", {
                    className: "Baf2BatStored",
                    children: aC ? pC(`${SN}batStoredOf`, {
                      amount: MG(HC),
                      cap: MG(JC.baf2BatIslandCap)
                    }) : pC(`${SN}batWillHold`, {
                      cap: VC
                    })
                  }), (0, Xc.jsx)("span", {
                    children: pC(`${SN}batAdds`, {
                      cap: VC
                    })
                  }), aC && (0, Xc.jsx)("small", {
                    children: pC(`${SN}batBreakNote`, {
                      cap: VC
                    })
                  })]
                })]
              }), (0, Xc.jsx)(HM, {
                kind: "Power",
                step: aC ? zN(EC, TC) : 0,
                planned: !aC
              }), (0, Xc.jsx)(aM, {
                kind: "Power",
                label: pC(`${SN}batUsed`),
                number: aC ? `\u26a1 ${MG(EC)}/s` : "\u2014",
                note: pC(`${SN}batUsedNote`),
                share: aC ? EC / TC : void 0,
                onExplain: () => {
                  tC(`${SN}batWhy_used`)
                }
              })]
            }), (0, Xc.jsx)(bM, {
              text: pC(QC, DC),
              tone: dC,
              explained: NC
            }), fC ? (0, Xc.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: pC(`${SN}rxNotYours`)
            }) : !aC && (0, Xc.jsxs)(Xc.Fragment, {
              children: [(0, Xc.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Xc.jsx)(lM, {
                  kind: "battery",
                  dims: MC.dims,
                  cap: JC.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: CC => {
                    GC.resize(CC)
                  }
                }), (0, Xc.jsx)(eM, {
                  on: MC.guide,
                  label: pC(`${SN}rxGuide`),
                  toggle: () => {
                    GC.toggleGuide()
                  }
                }), JC.baf2BatCanFill && (0, Xc.jsx)(Lg.q, {
                  disabled: !IG("battery", JC.baf2BatNeed) || MC.busy.has("fill"),
                  onClick: () => {
                    GC.tap("fill", (() => {
                      UC("fill")
                    }))
                  },
                  children: pC(`${SN}rxFill`)
                })]
              }), (0, Xc.jsx)(UN, {
                need: JC.baf2BatNeed,
                kind: "battery",
                explain: tC
              })]
            })]
          })]
        })
      })
    }
    const WN = "buildAFactory2Game:",
      VN = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function aN(CC, FC) {
      return CC === bk ? null : FC ? "#4a4440" : CC < Zk ? VN[CC - xk] : CC === Zk ? "#3fd0f0" : CC === Ek ? "#2c3e4c" : "#55585e"
    }

    function HN(CC) {
      let {
        inner: FC,
        looks: zC,
        layer: IC,
        setLayer: wC,
        glow: cC,
        melted: gC,
        explain: yC
      } = CC;
      const {
        t: kC
      } = (0, Xw.D)(), [GC, vC, pC] = FC, nC = Math.max(0, Math.min(vC - 1, IC)), MC = [];
      for (let iC = 0; iC < pC; iC++)
        for (let CC = 0; CC < GC; CC++) {
          var NC;
          const FC = null !== (NC = zC[(nC * pC + iC) * GC + CC]) && void 0 !== NC ? NC : bk,
            IC = aN(FC, gC),
            wC = FC >= xk && FC < Zk;
          MC.push(null === IC ? (0, Xc.jsx)("circle", {
            cx: CC + .5,
            cy: iC + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${CC},${iC}`) : (0, Xc.jsx)("rect", {
            x: CC + .06,
            y: iC + .06,
            width: .88,
            height: .88,
            fill: IC,
            opacity: wC && !gC ? .5 + .5 * cC : 1,
            "data-click-sound": "on",
            onClick: CC => {
              CC.stopPropagation();
              const zC = pN(FC);
              yC(zC.key, zC.params)
            }
          }, `${CC},${iC}`))
        }
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Xc.jsx)("svg", {
          className: qw()("Baf2RxMapGrid", {
            Melted: gC
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,GC)} ${Math.max(1,pC)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": kC(`${WN}rxWhy_core`),
          onClick: () => {
            yC(`${WN}rxWhy_core`, {})
          },
          children: MC
        }), vC > 1 && (0, Xc.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Xc.jsx)("button", {
            type: "button",
            "aria-label": kC(`${WN}rxLayerDown`),
            disabled: nC <= 0,
            onClick: () => {
              wC(nC - 1)
            },
            children: "\u25bc"
          }), (0, Xc.jsxs)("span", {
            children: [(0, Xc.jsx)("span", {
              className: "HideNarrow",
              children: kC(`${WN}rxLayer`, {
                n: String(nC + 1),
                of: String(vC)
              })
            }), (0, Xc.jsx)("span", {
              className: "ShowNarrow",
              children: kC(`${WN}rxLayerShort`, {
                n: String(nC + 1),
                of: String(vC)
              })
            })]
          }), (0, Xc.jsx)("button", {
            type: "button",
            "aria-label": kC(`${WN}rxLayerUp`),
            disabled: nC >= vC - 1,
            onClick: () => {
              wC(nC + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const RN = "buildAFactory2Game:",
      ON = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: Jk,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: sk,
        kind: "red"
      }],
      bN = [50, Jk, 100];

    function xN(CC, FC) {
      return 0 !== (CC.baf2RxFlags & FC)
    }

    function ZN(CC) {
      let {
        stats: FC,
        t: zC,
        explain: IC
      } = CC;
      const wC = uk(FC),
        cC = Math.max(1, FC.fuelHeat, FC.cooling, FC.size),
        gC = [
          ["fuel", `${RN}rxBarRods`, FC.fuelHeat],
          ["cooling", `${RN}rxBarCooling`, FC.cooling],
          ["size", `${RN}rxBarSize`, FC.size]
        ];
      return (0, Xc.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          IC(`${RN}rxWhy_bars`)
        },
        children: [(0, Xc.jsx)("span", {
          className: "Baf2RxMostLine",
          children: zC(`${RN}rxMost`, {
            amount: MG(Math.min(FC.fuelHeat, FC.cooling, FC.size))
          })
        }), (0, Xc.jsx)("span", {
          className: "Baf2RxMostBars",
          children: gC.map((CC => {
            let [FC, IC, gC] = CC;
            return (0, Xc.jsxs)("span", {
              className: qw()("Baf2RxMostBar", FC, {
                Low: FC === wC
              }),
              children: [(0, Xc.jsx)("small", {
                children: zC(IC)
              }), (0, Xc.jsx)("i", {
                children: (0, Xc.jsx)("b", {
                  style: {
                    width: 100 * gC / cC + "%"
                  }
                })
              })]
            }, FC)
          }))
        })]
      })
    }

    function EN(CC) {
      var FC;
      let {
        view: zC,
        heat: wC,
        settle: cC,
        settleLine: gC,
        settleBad: yC,
        explain: kC
      } = CC;
      const {
        t: GC
      } = (0, Xw.D)(), {
        status: vC
      } = zC, pC = vC.baf2RxAt.join(","), [nC, MC] = (0, IC.useState)((() => vN(zC.inner)));
      (0, IC.useEffect)((() => {
        MC(vN(zC.inner))
      }), [pC, zC.inner[1]]);
      const NC = null !== (FC = zC.plan) && void 0 !== FC ? FC : Ak(vC),
        iC = zC.plan ? zC.plan.powerPerUnit : vC.baf2RxStats[8],
        tC = null === wC ? null : "alarm" === (JC = ek(vC)) ? "red" : "hot" === JC ? "hot" : "warm" === JC ? "warm" : "cold";
      var JC;
      const fC = !vC.baf2RxFormed && xN(vC, TC),
        UC = vC.baf2RxDamage,
        SC = vC.baf2RxDamageTrend;
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2RxCore", null !== tC && void 0 !== tC ? tC : "plan"),
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Xc.jsx)(HN, {
            inner: zC.inner,
            looks: zC.looks,
            layer: nC,
            setLayer: MC,
            glow: vC.baf2RxFormed ? vC.baf2RxThrottle / 100 : 1,
            melted: fC,
            explain: kC
          }), (0, Xc.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              kC(`${RN}rxWhy_heat`)
            },
            children: [null !== wC ? (0, Xc.jsxs)(Xc.Fragment, {
              children: [(0, Xc.jsx)("b", {
                children: GC(`${RN}rxHeatPct`, {
                  pct: String(wC)
                })
              }), (0, Xc.jsx)("span", {
                className: qw()("Baf2RxBand", tC),
                children: GC(`${RN}rxBand_${tC}`)
              })]
            }) : (0, Xc.jsx)("b", {
              children: GC(`${RN}rxHeat`)
            }), null !== gC && (0, Xc.jsx)("span", {
              className: qw()("Baf2RxSettle", {
                Bad: yC
              }),
              children: gC
            }), UC >= 1 && (0, Xc.jsxs)("span", {
              className: qw()("Baf2RxDamage", SC),
              children: [GC(`${RN}rxDamageLine`, {
                pct: String(UC)
              }), " \xb7 ", GC(`${RN}rxDamage_${SC}`), (0, Xc.jsx)("i", {
                children: (0, Xc.jsx)("b", {
                  style: {
                    width: `${Math.min(100,UC)}%`
                  }
                })
              })]
            })]
          }), (0, Xc.jsx)(RM, {
            max: sk,
            bands: ON,
            ticks: bN,
            now: wC,
            settle: cC,
            settleTone: yC ? "bad" : null,
            onExplain: () => {
              kC(`${RN}rxWhy_heat`)
            }
          })]
        }), (0, Xc.jsx)(ZN, {
          stats: NC,
          t: GC,
          explain: kC
        }), iC > 0 && (0, Xc.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            kC(`${RN}rxWhy_perPellet`)
          },
          children: GC(`${RN}rxPerPellet`, {
            amount: MG(iC)
          })
        })]
      })
    }

    function QN(CC, FC, zC) {
      const IC = rM(CC),
        wC = "cryo" === IC.dn,
        cC = zC ? zC.coolantSecs : IC.pct >= 100 && CC.baf2RxOut >= 1 ? CN(CC, CC.baf2RxThrottle).coolantSecs : null;
      let gC, yC = !1;
      if (IC.pct < 100) {
        const zC = 1 === IC.makersShort,
          cC = !wC && CC.baf2RxCryoOpen ? "OrCryo" : "";
        gC = IC.makersShort > 0 ? FC(wC ? `${RN}rxCryoAddMixer${zC?"":"s"}` : `${RN}rxWaterAddCondenser${zC?"":"s"}${cC}`, {
          count: String(IC.makersShort)
        }) : FC(`${RN}rxWaterNeeds`, {
          rate: LM(IC.needPerS)
        })
      } else if (null !== cC) gC = FC(`${RN}rxWaterRunsOut`, {
        time: Tc(FC, cC)
      });
      else if (IC.waterBeside > 0) gC = FC(`${RN}rxCryoPlusWater`, {
        rate: LM(IC.waterBeside)
      });
      else {
        const CC = AM(IC);
        yC = "rxWaterNoSupply" === CC, gC = FC(`${RN}${CC}`, {
          amount: MG(IC.stored)
        })
      }
      return {
        kind: wC ? "Cryo" : "Water",
        label: FC(wC ? `${RN}rxCryo` : `${RN}rxWater`),
        number: `${LM(IC.usePerS)}/s`,
        preview: zC ? `${LM(zC.coolPerS)}/s` : null,
        note: gC,
        tone: "noWater" === CC.baf2RxState ? "danger" : yC ? "warn" : (kC = IC.pct, GC = cC, kC < 100 ? "danger" : null === GC ? null : GC < 300 ? "danger" : "warn"),
        share: IC.pct / 100,
        why: wC ? `${RN}rxWhy_cryo` : `${RN}rxWhy_water`,
        short: IC.pct < 100
      };
      var kC, GC
    }

    function DN(CC, FC) {
      var zC;
      if (!CC.baf2RxStore) return {
        note: FC(`${RN}rxUpTo`, {
          amount: MG(CC.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [IC, wC] = CC.baf2RxStore, cC = wC > 0 ? IC / wC : 0, gC = String(Math.floor(100 * cC)), yC = null !== (zC = CC.baf2RxStoreNetPerS) && void 0 !== zC ? zC : 0, kC = cN(CC);
      return {
        note: FC(kC, kC === `${RN}rxStoreLine` ? {
          pct: gC,
          time: Tc(FC, (wC - IC) / yC)
        } : {
          pct: gC
        }),
        share: cC
      }
    }

    function uN(CC) {
      let {
        view: FC,
        explain: zC,
        preview: IC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), {
        status: cC
      } = FC, gC = ak(Rk(...FC.dims)), yC = FN(cC), kC = Math.min(Math.round(cC.baf2RxFuel), gC.fuel), GC = "running" === cC.baf2RxState, vC = GC ? zN(cC.baf2RxOut, cC.baf2RxMaxNow) : 0, pC = QN(cC, wC, IC), nC = wG(cC, gC.waste, yC), MC = DN(cC, wC), NC = CN(cC, cC.baf2RxTarget), iC = GC && Math.abs(NC.settle - cC.baf2RxHeat) >= 3, tC = IC ? IC.pelletsPerMin / 60 : null;
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Xc.jsx)(aM, {
            kind: "Fuel",
            label: wC(`${RN}rxFuel`),
            number: String(kC),
            preview: null !== tC && tC > 0 && cC.baf2RxFuel > 0 ? Tc(wC, cC.baf2RxFuel / tC) : null,
            note: cC.baf2RxFuel <= 0 ? wC(`${RN}rxFuelEmpty`) : yC > 0 ? wC(`${RN}rxFuelLeft`, {
              time: Tc(wC, cC.baf2RxFuel / yC)
            }) : wC(1 === kC ? `${RN}rxFuelPellet` : `${RN}rxFuelPellets`),
            tone: "noFuel" === cC.baf2RxState ? "danger" : cC.baf2RxFuel < 2 ? "warn" : null,
            share: cC.baf2RxFuel / gC.fuel,
            onExplain: () => {
              zC(`${RN}rxWhy_fuel`)
            }
          }), (0, Xc.jsx)(aM, {
            kind: pC.kind,
            label: pC.label,
            number: pC.number,
            preview: pC.preview,
            note: pC.note,
            tone: pC.tone,
            share: pC.share,
            onExplain: () => {
              zC(pC.why)
            }
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Xc.jsx)(HM, {
            kind: "Fuel",
            step: vC,
            short: "noFuel" === cC.baf2RxState
          }), (0, Xc.jsx)(HM, {
            kind: pC.kind,
            step: vC,
            short: pC.short || "noWater" === cC.baf2RxState
          })]
        }), (0, Xc.jsx)(EN, {
          view: FC,
          heat: cC.baf2RxHeat,
          settle: Math.min(sk, NC.settle),
          settleLine: iC ? wC(`${RN}rxHeatSettles`, {
            pct: String(Math.round(NC.settle)),
            time: Tc(wC, NC.settleS)
          }) : null,
          settleBad: NC.settle > 100,
          explain: zC
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Xc.jsx)(HM, {
            kind: "Power",
            step: vC
          }), (0, Xc.jsx)(HM, {
            kind: "Waste",
            step: GC && cC.baf2RxFuel - cC.baf2RxPu > 0 ? vC : 0,
            short: nC.full
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Xc.jsx)(aM, {
            kind: "Power",
            label: wC(`${RN}rxPowerOut`),
            number: `\u26a1 ${MG(cC.baf2RxOut)}/s`,
            preview: IC ? MG(IC.out) : null,
            note: MC.note,
            share: MC.share,
            onExplain: () => {
              zC(`${RN}rxWhy_power`)
            }
          }), (0, Xc.jsx)(aM, {
            kind: "Waste",
            label: wC(`${RN}rxWaste`),
            number: `${Math.floor(cC.baf2RxWaste)}/${gC.waste}`,
            note: nC.full ? wC(`${RN}rxWasteFull`) : null !== nC.fullInS ? wC(`${RN}rxWasteFullIn`, {
              time: Tc(wC, nC.fullInS)
            }) : wC(`${RN}rxWasteSpent`),
            tone: "wasteFull" === cC.baf2RxState ? "danger" : nC.full ? "warn" : null,
            share: cC.baf2RxWaste / gC.waste,
            onExplain: () => {
              zC(`${RN}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function qN(CC) {
      let {
        view: FC,
        explain: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = FC.plan;
      if (!wC) return null;
      const cC = wC.fuelHeat <= 0 ? null : wC.cooling > 0 ? Math.min(sk, 100 * wC.fuelHeat / wC.cooling) : sk,
        gC = IC(`${RN}rxPlanAtFull`);
      return (0, Xc.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Xc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Xc.jsx)(aM, {
            kind: "Fuel",
            label: IC(`${RN}rxFuel`),
            number: IC(`${RN}rxPlanPerMin`, {
              amount: iG(wC.pelletsPerMin)
            }),
            note: IC(`${RN}rxPlanPellets`),
            onExplain: () => {
              zC(`${RN}rxWhy_fuel`)
            }
          }), (0, Xc.jsx)(aM, {
            kind: "Water",
            label: IC(`${RN}rxWater`),
            number: `${LM(wC.waterPerS)}/s`,
            note: FC.status.baf2RxCryoOpen && wC.waterPerS > 0 ? IC(`${RN}rxPlanOrCryo`, {
              rate: LM(Xk(wC, nF.h) * nF.p)
            }) : gC,
            onExplain: () => {
              zC(`${RN}rxWhy_water`)
            }
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Xc.jsx)(HM, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Xc.jsx)(HM, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Xc.jsx)(EN, {
          view: FC,
          heat: null,
          settle: cC,
          settleLine: null === cC ? null : IC(`${RN}rxPlanHeat`, {
            pct: String(Math.round(cC))
          }),
          settleBad: null !== cC && cC > 100,
          explain: zC
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Xc.jsx)(HM, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Xc.jsx)(HM, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Xc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Xc.jsx)(aM, {
            kind: "Power",
            label: IC(`${RN}rxPowerOut`),
            number: `\u26a1 ${MG(wC.max)}/s`,
            note: gC,
            onExplain: () => {
              zC(`${RN}rxWhy_power`)
            }
          }), (0, Xc.jsx)(aM, {
            kind: "Waste",
            label: IC(`${RN}rxWaste`),
            number: IC(`${RN}rxPlanPerMin`, {
              amount: iG(wC.pelletsPerMin)
            }),
            note: IC(`${RN}rxWasteSpent`),
            onExplain: () => {
              zC(`${RN}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const dN = "buildAFactory2Game:";

    function hN(CC, FC) {
      return 0 !== (CC.baf2RxFlags & FC)
    }

    function TN(CC) {
      var FC, zC;
      const {
        status: IC
      } = CC;
      return kN({
        left: IC.baf2RxNeed.reduce(((CC, FC) => {
          let [, zC] = FC;
          return CC + zC
        }), 0),
        bad: IC.baf2RxBad,
        rods: null !== (FC = null === (zC = CC.plan) || void 0 === zC ? void 0 : zC.rods) && void 0 !== FC ? FC : 0,
        canFill: hN(IC, BC),
        melted: hN(IC, TC),
        idle: CC.looks.reduce(((CC, FC) => CC + (FC === Ek ? 1 : 0)), 0)
      })
    }

    function BN(CC) {
      var FC, zC;
      let {
        store: wC,
        close: cC
      } = CC;
      const {
        t: gC
      } = (0, Xw.D)(), yC = BM(wC), {
        explained: kC,
        hinting: GC,
        explain: vC,
        explainOnce: pC
      } = OM("baf2RxExplained"), nC = (0, IC.useCallback)(((CC, FC) => {
        vC(gC(CC, FC))
      }), [vC, gC]), MC = (0, IC.useCallback)(((CC, FC) => {
        pC(CC, gC(CC, FC))
      }), [pC, gC]), [NC, iC] = (0, IC.useState)(!1), [tC, JC] = (0, IC.useState)(!1), fC = null === yC || void 0 === yC ? void 0 : yC.status, UC = null === fC || void 0 === fC ? void 0 : fC.baf2RxAt.join(","), SC = !0 === (null === fC || void 0 === fC ? void 0 : fC.baf2RxFormed);
      (0, IC.useEffect)((() => {
        JC(!1), iC(!1)
      }), [UC, SC]), (0, IC.useEffect)((() => () => {
        wC.closed()
      }), [wC]);
      const PC = void 0 !== fC && hN(fC, mC),
        WC = fC ? SC ? ek(fC) : null !== yC && void 0 !== yC && yC.plan ? Yk(yC.plan.fuelHeat, yC.plan.cooling) : "off" : "off",
        VC = fC ? jk(fC) : null,
        aC = yC ? SC ? gN(yC.status) : TN(yC) : null,
        HC = GC && null !== aC && ("ok" === aC.tone || "info" === aC.tone),
        RC = fC ? Kk(fC) : null,
        [OC, bC, xC] = null !== (FC = null === yC || void 0 === yC ? void 0 : yC.dims) && void 0 !== FC ? FC : [0, 0, 0],
        ZC = `${OC}\xd7${bC}\xd7${xC}`;
      return (0, Xc.jsx)(mg.e, {
        close: cC,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Xc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Xc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Xc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Xc.jsx)(mM, {
                mood: WC
              }), (0, Xc.jsxs)("div", {
                children: [(0, Xc.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: gC(`${dN}rxTitle`)
                }), yC && (0, Xc.jsxs)("p", {
                  className: qw()("Baf2RxSubtitle", SC && (null === VC || void 0 === VC ? void 0 : VC.tone)),
                  children: [SC && !PC ? (0, Xc.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": gC(`${dN}rxChangeSize`),
                    onClick: () => {
                      if (!fC) return;
                      const CC = hN(fC, dC);
                      var FC;
                      (FC = {
                        scram: CC,
                        heat: fC.baf2RxHeat
                      }).scram && FC.heat < Uk ? iC(!0) : nC(CC ? `${dN}rxResizeCooling` : `${dN}rxResizeHot`, {
                        pct: String(Uk)
                      })
                    },
                    children: [ZC, " \u270e"]
                  }) : ZC, " \xb7 ", gC(SC ? null !== (zC = null === VC || void 0 === VC ? void 0 : VC.label) && void 0 !== zC ? zC : `${dN}rxState_running` : `${dN}rxSubPlanShort`)]
                })]
              })]
            }), (0, Xc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [yC && !PC && (0, Xc.jsx)(XM, {
                kind: "reactor",
                busy: yC.busy.has("apart"),
                whyNot: RC ? () => {
                  nC(RC.key, RC.params)
                } : null,
                apart: () => {
                  wC.tap("apart", (() => {
                    wC.send("apart")
                  }))
                }
              }), (0, Xc.jsx)(Lg.m, {
                onClick: cC
              })]
            })]
          }), yC && aC && (0, Xc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [SC ? (0, Xc.jsx)(uN, {
              view: yC,
              explain: nC,
              preview: oM(yC.status)
            }) : (0, Xc.jsx)(qN, {
              view: yC,
              explain: nC
            }), (0, Xc.jsx)(bM, {
              text: HC ? `${IN(gC,aC)} ${gC(`${dN}rxTapHint`)}` : IN(gC, aC),
              tone: aC.tone,
              explained: kC
            }), PC ? (0, Xc.jsxs)(Xc.Fragment, {
              children: [(0, Xc.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: gC(`${dN}rxNotYours`)
              }), (0, Xc.jsx)(qM, {
                status: yC.status,
                store: wC,
                readOnly: !0
              })]
            }) : SC && !tC ? (0, Xc.jsxs)(Xc.Fragment, {
              children: [(0, Xc.jsx)(JN, {
                view: yC,
                store: wC,
                explain: nC,
                explainOnce: MC
              }), void 0 !== yC.status.baf2RxLayout && QM(yC.status) && (0, Xc.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Xc.jsx)(qM, {
                  status: yC.status,
                  store: wC,
                  readOnly: !1,
                  bare: !0
                }), (0, Xc.jsx)(uM, {
                  status: yC.status,
                  store: wC,
                  busy: yC.busy.has("fill")
                })]
              })]
            }) : (0, Xc.jsxs)(Xc.Fragment, {
              children: [(0, Xc.jsx)(fN, {
                view: yC,
                store: wC,
                keepSize: SC ? () => {
                  JC(!1)
                } : void 0
              }), FG(yC.dims, yC.status.baf2RxDims) && (0, Xc.jsx)(UN, {
                need: yC.status.baf2RxNeed,
                explain: nC
              }), (0, Xc.jsx)(qM, {
                status: yC.status,
                store: wC,
                readOnly: !1
              })]
            }), NC && (0, Xc.jsx)(TM, {
              id: "baf2ResizeTitle",
              title: `${dN}rxResizeConfirmTitle`,
              body: `${dN}rxResizeConfirmBody`,
              yes: `${dN}rxChangeSize`,
              cancel: () => {
                iC(!1)
              },
              confirm: () => {
                iC(!1), JC(!0)
              }
            })]
          })]
        })
      })
    }
    class XN {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(CC) {
        this.view = CC;
        for (const FC of this.listeners) FC()
      }
      get() {
        return this.view
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }

    function mN(CC) {
      let {
        requests: FC,
        store: zC,
        power: wC,
        water: cC,
        reactor: gC,
        battery: yC,
        collider: kC,
        terminal: GC,
        quests: vC,
        tutorial: pC,
        close: nC,
        leave: MC,
        askIslands: NC,
        showCore: iC,
        openSocial: tC
      } = CC;
      const {
        userContext: JC
      } = (0, gk.d)(), fC = ck.featureFlags.useSocialFeatures && JC.isLoggedIn(), [UC, SC] = (0, IC.useState)((() => zC.get()));
      (0, IC.useEffect)((() => zC.subscribe((() => {
        SC(zC.get())
      }))), [zC]);
      const PC = "islands" === (null === UC || void 0 === UC ? void 0 : UC.kind) ? UC.backToCore : void 0;
      return (0, Xc.jsxs)(Ty, {
        requests: FC,
        children: ["core" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(Dn, {
          view: UC.core,
          close: nC,
          askIslands: NC
        }), "dropMap" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(Xn, {
          message: UC.dropMap,
          quests: vC,
          close: nC,
          leave: MC
        }), "islands" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(yM, {
          message: UC.islands,
          arrivedAtMs: UC.arrivedAtMs,
          close: PC ? () => {
            iC(PC)
          } : nC,
          leave: MC,
          openSocial: fC ? tC : null
        }), "quests" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(sp, {
          store: vC,
          tutorial: pC,
          close: nC
        }), "transfer" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(vp, {
          message: UC.transfer,
          arrivedAtMs: UC.arrivedAtMs,
          close: nC,
          leave: MC
        }), "power" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(og, {
          store: wC,
          close: nC
        }), "water" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(hy, {
          store: cC,
          close: nC
        }), "reactor" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(BN, {
          store: gC,
          close: nC
        }), "battery" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(PN, {
          store: yC,
          close: nC
        }), "collider" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(yv, {
          store: kC,
          close: nC
        }), "terminal" === (null === UC || void 0 === UC ? void 0 : UC.kind) && (0, Xc.jsx)(VM, {
          store: GC,
          close: nC,
          send: CC => {
            FC.send(MF, CC)
          }
        })]
      })
    }

    function LN(CC, FC) {
      return "core" === (null === CC || void 0 === CC ? void 0 : CC.kind) && FC.baf2CoreTier > CC.core.message.baf2CoreTier
    }
    var lN = zC(66143);

    function eN(CC, FC) {
      return CC.distSq - FC.distSq
    }
    class sN {
      constructor() {
        this.list = [], this.pool = []
      }
      add(CC, FC, zC, IC) {
        let wC = this.pool[this.list.length];
        wC || (wC = {
          x: 0,
          y: 0,
          distSq: 0,
          element: FC,
          liftRem: zC,
          dot: IC
        }, this.pool.push(wC)), wC.x = CC.x, wC.y = CC.y, wC.distSq = CC.distSq, wC.element = FC, wC.liftRem = zC, wC.dot = IC, this.list.push(wC)
      }
    }
    class jN {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = CC, this.sizes = new WeakMap, this.observer = new ResizeObserver((CC => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const FC of CC) {
            const CC = FC.borderBoxSize[0];
            "dot" !== FC.target.dataset.crowded && 0 !== CC.inlineSize && 0 !== CC.blockSize && this.sizes.set(FC.target, {
              width: CC.inlineSize,
              height: CC.blockSize
            })
          }
        })), this.remPx = 16, this.Kp = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.KU = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.KU)
      }
      observe(CC) {
        this.observer.observe(CC)
      }
      unobserve(CC) {
        this.observer.unobserve(CC)
      }
      run(CC) {
        const FC = CC.list;
        FC.sort(eN);
        const zC = this.pxPerVw,
          IC = this.pxPerVh;
        this.Kp.length = 0, this.hud && this.Kp.push(...this.hud.boxes(performance.now()));
        for (const cC of FC) {
          var wC;
          const CC = this.sizes.get(cC.element);
          let FC = "no";
          if (CC && CC.width > 0) {
            const wC = cC.x * zC,
              gC = cC.y * IC - cC.liftRem * this.remPx;
            this.fit(wC, gC, CC.width, CC.height) || (FC = cC.dot && this.fit(wC, gC, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (wC = cC.element.dataset.crowded) && void 0 !== wC ? wC : "no") !== FC && ("no" === FC ? delete cC.element.dataset.crowded : cC.element.dataset.crowded = FC), "hidden" !== FC && (0, lN.b)(cC.element, cC.x, cC.y)
        }
        FC.length = 0
      }
      fit(CC, FC, zC, IC) {
        const wC = CC - zC / 2,
          cC = CC + zC / 2,
          gC = FC - IC,
          yC = this.Kp;
        for (let kC = 0; kC < yC.length; kC += 4)
          if (wC < yC[kC + 1] - 2 && cC > yC[kC] + 2 && gC < yC[kC + 3] - 2 && FC > yC[kC + 2] + 2) return !1;
        return yC.push(wC, cC, gC, FC), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.KU)
      }
    }
    const KN = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class YN {
      constructor() {
        this.cards = KN.map((CC => document.getElementsByClassName(CC))), this.watched = KN.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(CC) {
        CC - this.refreshedAt > 1e3 && (this.refreshedAt = CC, this.stale = !0);
        for (let zC = 0; zC < this.cards.length; zC++) {
          var FC;
          const CC = null !== (FC = this.cards[zC][0]) && void 0 !== FC ? FC : null;
          CC !== this.watched[zC] && this.watch(zC, CC)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let CC = 0; CC < this.watched.length; CC++) this.watch(CC, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const CC = this.list;
        CC.length = 0;
        for (const FC of this.watched) {
          if (!FC || FC.closest(".NoRoom")) continue;
          const zC = FC.getBoundingClientRect();
          let IC = zC.top,
            wC = zC.bottom;
          if (FC === this.watched[0] && this.hud) {
            const CC = this.hud.getBoundingClientRect();
            IC = Math.max(IC, CC.top), wC = Math.min(wC, CC.bottom)
          }
          zC.width > 0 && wC > IC && CC.push(zC.left, zC.right, IC, wC)
        }
      }
      watch(CC, FC) {
        const zC = this.watched[CC];
        var IC, wC;
        (zC && this.sizes.unobserve(zC), this.watched[CC] = FC, this.stale = !0, FC && this.sizes.observe(FC), 0 === CC) && (null === (IC = this.hud) || void 0 === IC || IC.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (wC = null === FC || void 0 === FC ? void 0 : FC.closest(".Baf2QuestHud")) && void 0 !== wC ? wC : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var rN = zC(66149);
    class AN {
      constructor(CC) {
        this.onElement = CC, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(CC) {
        const FC = [];
        for (let zC = 0; zC + 4 < CC.length; zC += 5) {
          const IC = [CC[zC], CC[zC + 1], CC[zC + 2]];
          FC.push({
            key: IC.join(","),
            pos: IC,
            status: Nw[CC[zC + 3]],
            kind: HF[CC[zC + 4]]
          })
        }
        this.markers = FC, this.keys = new Set(FC.map((CC => {
          let {
            key: FC
          } = CC;
          return FC
        }))), this.notify()
      }
      covers(CC) {
        return this.keys.has(CC)
      }
      get() {
        return this.markers
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      bind(CC) {
        let FC = this.refs.get(CC);
        return FC || (FC = FC => {
          const zC = this.elements.get(CC);
          var IC, wC;
          zC && (null === (IC = this.onElement) || void 0 === IC || IC.call(this, zC, !1));
          FC ? (this.elements.set(CC, FC), null === (wC = this.onElement) || void 0 === wC || wC.call(this, FC, !0)) : (this.elements.delete(CC), this.refs.delete(CC))
        }, this.refs.set(CC, FC)), FC
      }
      onAfterRender(CC, FC, zC) {
        for (const IC of this.markers) {
          const wC = this.elements.get(IC.key);
          if (!wC) continue;
          const cC = (0, rN.e)(wC, CC, FC, IC.pos, 1.05, 24);
          cC && zC.add(cC, wC, .45, !0)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }
    const oN = {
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

    function Ci(CC, FC) {
      var zC;
      if ("noFuel" === CC) {
        var IC, wC;
        const CC = null === (IC = EF[FC]) || void 0 === IC || null === (wC = IC.fuels) || void 0 === wC ? void 0 : wC.find((CC => zz.includes(CC)));
        return null !== CC && void 0 !== CC ? CC : oN.noFuel
      }
      return void 0 !== (null === (zC = EF[FC]) || void 0 === zC ? void 0 : zC.cryoMade) ? "noOutlet" === CC ? "Fluid Pipe" : "noInput" === CC ? "Biomass" : oN[CC] : oN[CC]
    }
    const Fi = (0, IC.memo)((function(CC) {
        let {
          status: FC,
          kind: zC,
          bindRef: IC
        } = CC;
        const {
          t: wC
        } = (0, Xw.D)(), cC = Ci(FC, zC);
        return (0, Xc.jsxs)("div", {
          className: qw()("Baf2StallMarker", FC),
          ref: IC,
          hidden: !0,
          children: [cC && (0, Xc.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Xc.jsx)(Lw.b, {
              itemName: cC,
              amount: 0
            })
          }), (0, Xc.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === FC ? "?" : "!"
          }), (0, Xc.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: wC(`buildAFactory2Game:stallTag_${FC}`)
          })]
        })
      })),
      zi = (0, IC.memo)((function(CC) {
        let {
          controller: FC
        } = CC;
        const [zC, wC] = (0, IC.useState)((() => FC.get()));
        return (0, IC.useEffect)((() => (wC(FC.get()), FC.subscribe((() => {
          wC(FC.get())
        })))), [FC]), (0, Xc.jsx)("div", {
          className: "Baf2StallMarkers",
          children: zC.map((CC => (0, Xc.jsx)(Fi, {
            status: CC.status,
            kind: CC.kind,
            bindRef: FC.bind(CC.key)
          }, CC.key)))
        })
      })),
      Ii = iz.j + 150;
    class wi {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(CC, FC) {
        const zC = FC - CC;
        null === this.offset || zC < this.offset ? this.offset = zC : this.offset = Math.min(zC, this.offset + .02 * (FC - this.sampledAt)), this.sampledAt = FC
      }
      toLocal(CC) {
        var FC;
        return CC + (null !== (FC = this.offset) && void 0 !== FC ? FC : 0) + Ii
      }
    }
    var ci = zC(66154);
    const gi = 15 * Math.PI / 180,
      yi = Math.SQRT2,
      ki = [4, 2];

    function Gi(CC, FC) {
      const zC = [1 / 0, 1 / 0, 1 / 0],
        IC = [-1 / 0, -1 / 0, -1 / 0];
      for (const kC of CC)
        for (let CC = 0; CC < 3; CC++) zC[CC] = Math.min(zC[CC], kC[CC]), IC[CC] = Math.max(IC[CC], kC[CC]);
      const wC = (zC[0] + IC[0]) / 2,
        cC = (zC[1] + IC[1]) / 2,
        gC = (zC[2] + IC[2]) / 2;
      let yC = 0;
      for (const kC of CC) yC = Math.max(yC, Math.hypot(kC[0] - wC, kC[1] - cC, kC[2] - gC));
      return {
        x: wC,
        y: cC,
        z: gC,
        r: yC + FC
      }
    }

    function vi(CC, FC, zC, IC, wC, cC, gC) {
      let yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      CC.x = FC[0], CC.y = FC[1], CC.z = FC[2], CC.dx = zC[0], CC.dy = zC[1], CC.dz = zC[2];
      const kC = Math.min(Math.PI, Math.atan(Math.sqrt(IC * IC + wC * wC)) + gi + yC);
      CC.cosHalf = Math.cos(kC), CC.sinHalf = Math.sin(kC), CC.pxPerBlock = cC / (2 * wC), CC.frameMs = gC
    }

    function ni(CC, FC, zC) {
      const IC = FC.x - CC.x,
        wC = FC.y - CC.y,
        cC = FC.z - CC.z,
        gC = Math.sqrt(IC * IC + wC * wC + cC * cC);
      if (gC <= FC.r + 8) return 1;
      const yC = FC.r / gC,
        kC = Math.sqrt(1 - yC * yC),
        GC = kC < -CC.cosHalf,
        vC = (IC * CC.dx + wC * CC.dy + cC * CC.dz) / gC;
      if (!GC && vC < CC.cosHalf * kC - CC.sinHalf * yC) return 0;
      const pC = zC * yi * CC.frameMs * CC.pxPerBlock / (gC - FC.r);
      for (let nC = 0; nC < ki.length; nC++)
        if (pC * ki[nC] <= 1) return ki[nC];
      return 1
    }

    function Mi(CC, FC) {
      return {
        name: CC,
        at: FC,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const Ni = [0, 0, 0];

    function ii(CC, FC, zC) {
      let [, IC, wC, cC, gC, yC] = FC;
      const kC = iz.d * (null !== gC && void 0 !== gC ? gC : 1),
        GC = [];
      for (let MC = 0; MC < IC.length; MC += 3) GC.push([IC[MC] + .5, IC[MC + 1] + .65, IC[MC + 2] + .5]);
      const vC = [];
      for (let MC = 0; MC < GC.length - 1; MC++) {
        const [CC, FC] = [GC[MC], GC[MC + 1]];
        vC.push([(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2])
      }
      const pC = GC.slice(1, -1),
        nC = new Uint8Array(pC.length);
      for (const MC of null !== yC && void 0 !== yC ? yC : []) nC[MC >> 1] |= 1 & MC ? 2 : 1;
      return {
        island: CC,
        length: pC.length,
        loop: cC,
        cellsPerMs: kC,
        edges: vC,
        wZ: pC,
        bounds: Gi([...vC, ...pC], .3),
        changed: !0,
        culled: !1,
        hide: nC,
        items: wC.map((CC => {
          let [FC, IC] = CC;
          return Mi(FC, (0, iz.B)(FC, IC, zC, kC).at)
        }))
      }
    }

    function ti(CC, FC) {
      const {
        items: zC
      } = CC;
      if (0 === zC.length) return;
      const IC = CC.length / CC.cellsPerMs,
        wC = Math.floor((FC - zC[0].at) / IC) - 1;
      if (wC > 0)
        for (const cC of zC) cC.at += wC * IC
    }

    function Ji(CC, FC) {
      const zC = Math.min(Math.floor(FC), CC.length - 1),
        IC = CC.hide[zC];
      return 0 !== IC && 0 !== (IC & (FC - zC < .5 ? 1 : 2))
    }

    function fi(CC, FC) {
      const zC = Math.min(Math.floor(FC), CC.length - 1),
        IC = FC - zC,
        wC = IC < .5,
        cC = wC ? CC.edges[zC] : CC.wZ[zC],
        gC = wC ? CC.wZ[zC] : CC.edges[zC + 1],
        yC = wC ? 2 * IC : 2 * IC - 1;
      Ni[0] = cC[0] + (gC[0] - cC[0]) * yC, Ni[1] = cC[1] + (gC[1] - cC[1]) * yC, Ni[2] = cC[2] + (gC[2] - cC[2]) * yC
    }
    const Ui = Math.PI / 4;
    class Si {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new wi, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.KU = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(CC) {
        const FC = performance.now();
        this.clock.sample(CC.baf2BeltLinesAt, FC), this.queue(CC.baf2BeltLinesAt, CC, 0, null, null, 0), this.applyDue(FC)
      }
      onMoves(CC) {
        const FC = performance.now(),
          zC = CC.baf2BeltMovesAt;
        this.clock.sample(zC, FC);
        for (const [IC, wC, cC, gC] of CC.baf2BeltMoveList) null === wC ? this.queue(zC - cC, null, IC, null, null, null !== gC && void 0 !== gC ? gC : 0) : this.queue(zC - cC, null, IC, wC, null !== gC && void 0 !== gC ? gC : null, 0);
        this.applyDue(FC)
      }
      start(CC) {
        this.pool = new ci.b(CC, {
          scale: .3,
          yaw: Ui
        }, 64), this.KU(), window.addEventListener("resize", this.KU)
      }
      onAfterRender(CC) {
        const {
          pool: FC
        } = this;
        if (!FC) return;
        const zC = performance.now(),
          IC = zC - this.lastRenderAt;
        this.lastRenderAt = zC, IC < 100 && (this.frameMs += .1 * (IC - this.frameMs));
        const wC = zC + this.frameMs;
        this.applyDue(wC);
        const cC = CC.cameraPosition,
          gC = FC.follow(cC);
        this.setView(CC, cC);
        const yC = this.frame++;
        for (let kC = 0; kC < this.shown.length; kC++) {
          const CC = this.shown[kC],
            zC = ni(this.view, CC.bounds, CC.cellsPerMs),
            IC = CC.culled && 0 !== zC;
          if (CC.culled = 0 === zC, !gC && !CC.changed && !IC && (0 === zC || (yC + kC) % zC !== 0)) continue;
          CC.changed = !1, CC.loop && (ti(CC, wC), (0, iz.y)(CC.items, CC.length, wC, CC.cellsPerMs));
          let cC = CC.length;
          for (let yC = 0; yC < CC.items.length; yC++) {
            const zC = CC.items[yC],
              IC = (0, iz.E)(zC.at, cC, wC, CC.cellsPerMs);
            if (cC = IC - iz.o, Ji(CC, IC)) {
              null === zC.kind || zC.hidden || (zC.kind.hide(zC.slot), zC.hidden = !0);
              continue
            }
            let kC = zC.kind;
            if (null === kC) {
              if (kC = FC.kindOf(zC.name), null === kC) continue;
              zC.kind = kC, zC.slot = kC.take(), zC.hidden = !0, zC.drawn = NaN
            } else if (IC === zC.drawn && !zC.hidden && !gC) continue;
            fi(CC, IC), kC.write(zC.slot, Ni[0], Ni[1], Ni[2]), zC.hidden = !1, zC.drawn = IC
          }
        }
        FC.commit()
      }
      dispose() {
        var CC;
        window.removeEventListener("resize", this.KU), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (CC = this.pool) || void 0 === CC || CC.dispose(), this.pool = null
      }
      setView(CC, FC) {
        const {
          cameraDir: zC,
          lastDir: IC
        } = this, wC = CC.cameraDirection;
        for (let vC = 0; vC < 3; vC++) IC[vC] = zC[vC], zC[vC] = wC[vC];
        const cC = zC[0] * IC[0] + zC[1] * IC[1] + zC[2] * IC[2],
          gC = Number.isNaN(cC) ? 0 : Math.acos(Math.min(1, Math.max(-1, cC))),
          {
            width: yC,
            height: kC
          } = this,
          GC = CC.tanHalfFovX;
        vi(this.view, FC, zC, GC, GC * kC / yC, kC * window.devicePixelRatio, this.frameMs, gC)
      }
      queue(CC, FC, zC, IC, wC, cC) {
        const gC = Math.max(this.clock.toLocal(CC), this.lastPendingAt);
        this.lastPendingAt = gC, this.pending.push({
          at: gC,
          lines: FC,
          line: zC,
          name: IC,
          pos: wC,
          idx: cC
        })
      }
      applyDue(CC) {
        const {
          pending: FC
        } = this;
        for (; this.pendingHead < FC.length && FC[this.pendingHead].at <= CC;) {
          const CC = FC[this.pendingHead++];
          if (CC.lines) this.applyLines(CC.lines, CC.at), CC.lines = null;
          else {
            const FC = this.lines.get(CC.line);
            FC && this.applyMove(FC, CC, CC.at)
          }
        }
        this.pendingHead === FC.length ? (FC.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > FC.length && (FC.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(CC, FC) {
        this.clearIsland(CC.baf2BeltIsland);
        for (const zC of CC.baf2BeltLineList) this.lines.set(zC[0], ii(CC.baf2BeltIsland, zC, FC));
        this.shown = [...this.lines.values()]
      }
      applyMove(CC, FC, zC) {
        let {
          name: IC,
          pos: wC,
          idx: cC
        } = FC;
        CC.changed = !0, CC.loop && (ti(CC, zC), (0, iz.y)(CC.items, CC.length, zC, CC.cellsPerMs)), null !== IC && null !== wC ? (0, iz.A)(CC.items, CC.length, Mi(IC, zC), wC, zC, CC.cellsPerMs) : null !== IC ? CC.items.push(Mi(IC, zC)) : CC.items.length > cC && this.release((0, iz.G)(CC.items, CC.length, zC, CC.cellsPerMs, cC))
      }
      clearIsland(CC) {
        for (const [FC, zC] of this.lines)
          if (zC.island === CC) {
            for (const CC of zC.items) this.release(CC);
            this.lines.delete(FC)
          }
      }
      release(CC) {
        null !== CC.kind && (CC.kind.release(CC.slot), CC.kind = null, CC.slot = -1, CC.hidden = !0, CC.drawn = NaN)
      }
    }
    var Pi = zC(43102),
      Wi = zC(66162);

    function Vi(CC) {
      const [FC, zC] = (0, IC.useState)(CC.lastPlayerY());
      return (0, pp.d)(Aw, zC), (0, IC.useEffect)((() => {
        zC(CC.lastPlayerY())
      }), [CC]), FC
    }

    function ai(CC) {
      let {
        depth: FC,
        store: zC,
        t: IC
      } = CC;
      const wC = Vi(zC);
      if (null === wC) return null;
      const [cC, gC] = FC, yC = wC > cC ? cC : null !== gC && wC < gC ? gC : null, kC = {
        y: hc(wC),
        target: null === yC ? "" : hc(yC)
      };
      return (0, Xc.jsx)("span", {
        className: qw()("Baf2QuestDepth", {
          Reached: null === yC
        }),
        children: IC(`${tp}${null===yC?"questDepthReached":"questDepth"}`, kC)
      })
    }

    function Hi(CC) {
      let {
        also: FC,
        view: zC,
        t: IC
      } = CC;
      return (0, Xc.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Xc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Xc.jsx)("strong", {
            children: IC(`${tp}questAlsoDownHere`)
          }), (0, Xc.jsx)("span", {
            className: "Baf2QuestChips",
            children: FC.map((CC => {
              let [FC, wC, cC, gC] = CC;
              return (0, Xc.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": IC(`${tp}questAlsoItem`, {
                  item: fp(IC, zC.itemNames[FC], FC),
                  have: String(wC),
                  need: String(cC)
                }),
                children: [(0, Xc.jsx)(Wp, {
                  item: FC
                }), (0, Xc.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${wC}/${cC}`
                }), null !== gC && (0, Xc.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: IC(`${tp}questAlsoDepth`, {
                    y: hc(gC)
                  })
                })]
              }, FC)
            }))
          })]
        })]
      })
    }

    function Ri(CC, FC, zC, IC, wC) {
      const cC = Math.min(zC, Math.max(0, FC - CC)),
        gC = wC ? CC : Math.max(CC, Math.min(IC - cC / 2, FC - cC));
      return {
        top: gC,
        maxHeight: Math.max(0, FC - gC)
      }
    }

    function Oi(CC) {
      const FC = CC.firstElementChild,
        zC = FC ? FC.scrollHeight - FC.clientHeight : 0;
      return CC.getBoundingClientRect().height + Math.max(0, zC)
    }

    function bi(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (FC.every((FC => FC.bottom <= CC))) return CC;
      let IC = 0;
      for (const {
          bottom: wC
        }
        of FC) {
        if (wC > CC + zC || wC <= IC) continue;
        FC.some((CC => CC.top < wC - .5 && CC.bottom > wC + .5)) || (IC = wC)
      }
      return IC > 0 ? IC : CC
    }

    function xi(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC;
      const zC = CC.getBoundingClientRect().top,
        IC = [],
        wC = document.createTreeWalker(FC, NodeFilter.SHOW_TEXT),
        cC = document.createRange(),
        gC = CC => {
          CC.height > 0 && IC.push({
            top: CC.top - zC,
            bottom: CC.bottom - zC
          })
        };
      for (let GC = wC.nextNode(); GC; GC = wC.nextNode()) {
        var yC, kC;
        if (null !== (yC = GC.textContent) && void 0 !== yC && yC.trim() && (null === (kC = GC.parentElement) || void 0 === kC || !kC.closest(".Baf2QuestStepMark"))) {
          cC.selectNodeContents(GC);
          for (const CC of cC.getClientRects()) gC(CC)
        }
      }
      for (const GC of FC.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) gC(GC.getBoundingClientRect());
      return IC
    }
    var Zi = zC(7226),
      Ei = zC(7751);

    function Qi(CC) {
      let {
        expanded: FC,
        inventoryOpen: zC,
        children: wC
      } = CC;
      const cC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        const CC = cC.current,
          IC = null === CC || void 0 === CC ? void 0 : CC.closest(".RightElements"),
          wC = null === CC || void 0 === CC ? void 0 : CC.firstElementChild;
        if (!CC || !IC || !wC) return;
        const gC = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          yC = `${gC}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, Wi.c)(yC, [IC, wC], (() => {
          const cC = [...document.querySelectorAll(gC)];
          if (0 === cC.length && !(0, Ei.g)()) return;
          const yC = IC.getBoundingClientRect(),
            kC = 0 === cC.length ? yC.top : Math.max(...cC.map((CC => CC.getBoundingClientRect().bottom))),
            GC = zC ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (GC) {
            const FC = parseFloat(getComputedStyle(wC).marginLeft) + parseFloat(getComputedStyle(wC).marginRight),
              zC = yC.right - GC.getBoundingClientRect().right - 8 - FC;
            CC.style.setProperty("--baf2-quest-room", `${zC}px`), CC.classList.toggle("NoRoom", zC < 150)
          } else CC.style.removeProperty("--baf2-quest-room"), CC.classList.remove("NoRoom");
          const vC = kC - yC.top + 8,
            pC = Di(CC, IC, vC) - 8,
            nC = window.innerHeight / 2 - yC.top;
          CC.classList.remove("Tight");
          const MC = Oi(wC),
            {
              top: NC,
              maxHeight: iC
            } = Ri(vC, pC, MC, nC, (0, Bc.e)());
          let tC = iC;
          if (!FC && MC > iC) {
            tC = MC <= iC + 8 ? MC : bi(iC, xi(wC), 8);
            const FC = wC.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (FC && xi(wC, FC).some((CC => CC.bottom > tC))) {
              CC.classList.add("Tight");
              const FC = Oi(wC);
              tC = FC <= iC + 8 ? FC : bi(iC, xi(wC), 8)
            }
          }
          CC.style.top = `${NC}px`, CC.style.maxHeight = `${tC}px`
        }))
      }), [zC, FC]), (0, Xc.jsx)("div", {
        ref: cC,
        className: qw()("Baf2QuestHud", {
          Expanded: FC
        }),
        children: wC
      })
    }

    function Di(CC, FC, zC) {
      const IC = FC.getBoundingClientRect(),
        wC = CC.getBoundingClientRect(),
        cC = (0, Zi.s)(wC.left, wC.right, IC.top + zC);
      return null !== cC && cC < IC.bottom ? cC - IC.top : IC.height - (parseFloat(getComputedStyle(FC).paddingBottom) || 0)
    }

    function ui(CC) {
      let {
        amount: FC,
        t: zC
      } = CC;
      return (0, Xc.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Xc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Xc.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: zC(`${tp}questStepsDone`, {
            amount: String(FC)
          })
        })]
      })
    }

    function qi(CC) {
      let {
        pulse: FC
      } = CC;
      return 0 === FC ? null : (0, Xc.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, FC)
    }

    function di(CC) {
      var FC;
      let {
        store: zC
      } = CC;
      const wC = (0, pp.g)(rw, zC.get()),
        [cC, gC] = (0, IC.useState)(!1),
        {
          t: yC
        } = (0, Xw.D)(),
        kC = (0, Bc.g)(),
        GC = (0, Qw.l)(),
        vC = "inventory" === (0, Dw.t)(GC),
        pC = GC.length > 0 && !vC;
      if (!zc(wC) || pC || "off" === wC.tutorial) return null;
      const nC = gc(wC.rows),
        MC = nC.filter((CC => CC.done)).length,
        NC = nc(wC.rows, kC ? 0 : 2),
        iC = kC ? NC : vc(wC.rows, NC),
        tC = cC ? wC.rows : iC,
        JC = cC || kC ? [] : pc(wC.rows, iC),
        fC = cC || iC.length < wC.rows.length || null !== wC.reward,
        UC = wc(wC),
        SC = UC ? yC(`${tp}questLineComplete`) : wC.tier ? Hp(yC, wC.tier) : yC(`${tp}currentQuest`),
        PC = cc(wC);
      return (0, Xc.jsx)(Pi.e, {
        placement: "topRight",
        children: (0, Xc.jsx)(Qi, {
          expanded: cC,
          inventoryOpen: vC,
          children: (0, Xc.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: Jp,
            children: [null !== wC.name && (0, Xc.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Xc.jsx)(qi, {
                pulse: wC.pulse
              }), (0, Xc.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Xc.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [SC, PC && (0, Xc.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": yC(`${tp}questPlaceLabel`, {
                      n: String(PC[0]),
                      total: String(PC[1])
                    }),
                    children: yC(`${tp}questPlace`, {
                      n: String(PC[0]),
                      total: String(PC[1])
                    })
                  }), wC.tier && wC.core && !UC && (0, Xc.jsx)(Rp, {
                    core: wC.core,
                    t: yC
                  })]
                })
              }), (0, Xc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: yC(`${tp}${wC.name[0]}`, Sp(wC.name[1]))
              }), (nC.length > 1 || fC) && (0, Xc.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [nC.length > 1 && (0, Xc.jsx)(Op, {
                  rows: nC,
                  t: yC
                }), fC && (0, Xc.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": cC,
                  onClick: () => {
                    gC(!cC)
                  },
                  children: [(0, Xc.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: yC(`${tp}questStepsToggle`, {
                      done: String(MC),
                      total: String(nC.length)
                    })
                  }), (0, Xc.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: cC ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Xc.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [tC.map(((CC, FC) => {
                  var cC;
                  const gC = CC.current && wC.depth;
                  return (0, Xc.jsxs)(IC.Fragment, {
                    children: [(null !== (cC = JC[FC]) && void 0 !== cC ? cC : 0) > 0 && (0, Xc.jsx)(ui, {
                      amount: JC[FC],
                      t: yC
                    }), (0, Xc.jsx)(bp, {
                      row: CC,
                      view: wC,
                      t: yC,
                      extra: gC && (0, Xc.jsx)(ai, {
                        depth: gC,
                        store: zC,
                        t: yC
                      })
                    })]
                  }, CC.id)
                })), (null !== (FC = JC[tC.length]) && void 0 !== FC ? FC : 0) > 0 && (0, Xc.jsx)(ui, {
                  amount: JC[tC.length],
                  t: yC
                }), wC.also.length > 0 && (0, Xc.jsx)(Hi, {
                  also: wC.also,
                  view: wC,
                  t: yC
                })]
              }), cC && wC.reward && (0, Xc.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [yC(`${tp}questReward`), (0, Xc.jsx)(Wp, {
                  item: wC.reward
                }), fp(yC, wC.itemNames[wC.reward], wC.reward)]
              })]
            }), wC.side && (0, Xc.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Fc(wC, Date.now()) && (0, Xc.jsx)(qi, {
                pulse: wC.sideCameUpAt
              }), (0, Xc.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: yC(`${tp}questSide`)
              }), (0, Xc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: yC(`${tp}${wC.side.name[0]}`, Sp(wC.side.name[1]))
              }), (0, Xc.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Xc.jsx)(bp, {
                  row: wC.side.row,
                  view: wC,
                  t: yC
                })
              })]
            })]
          })
        })
      })
    }
    const Ti = "baf2ToastView";
    class Bi {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = CC, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: CC,
          holdMs: FC
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const CC = this.dropCovered();
          CC && this.show(CC.message, CC.holdMs)
        }), 250));
        const zC = this.dropCovered();
        null !== zC && (zC.holdMs > 0 || "baf2ToastCelebrate" === zC.message.baf2ToastStyle) && "baf2ToastCelebrate" !== CC.baf2ToastStyle && this.show(zC.message, zC.holdMs);
        const IC = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== CC.baf2ToastStyle && IC > 0) return this.pending = {
          message: CC,
          holdMs: FC
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const CC = this.pending;
          this.pending = null, CC && this.present(CC.message, CC.holdMs)
        }), IC));
        this.present(CC, FC)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(CC, FC) {
        this.clearTimers(), this.pending = null;
        const zC = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: CC.baf2ToastText,
          style: CC.baf2ToastStyle,
          swapped: zC,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === CC.baf2ToastStyle ? 1500 : FC), this.sp();
        const IC = Math.min(8e3, Math.max(1e3, CC.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), IC)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.sp(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.sp()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const CC = this.covering;
        return this.covering = null, CC
      }
      sp() {
        jw.k.sp(Ti, this.view, !0)
      }
    }
    var Xi = zC(98),
      mi = zC(1985);
    const Li = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function li(CC) {
      let {
        store: FC
      } = CC;
      const zC = (0, pp.g)(Ti, FC.get()),
        IC = null !== (0, Qw.o)(),
        wC = zC && (0, Xc.jsxs)("div", {
          className: qw()("Baf2Toast", Li[zC.style], {
            Swapped: zC.swapped,
            Leaving: zC.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === zC.style && (0, Xc.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Xc.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Xc.jsx)(lw.d, {
              text: zC.text
            })
          })]
        }, zC.id);
      return IC ? (0, Xi.createPortal)((0, Xc.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: wC
      }), (0, mi.h)()) : (0, Xc.jsx)(Pi.e, {
        children: wC
      })
    }
    const ei = "baf2AreaView";

    function si(CC) {
      return "home" === CC.baf2AreaPlace && void 0 !== CC.baf2AreaNameText
    }
    class ji {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(CC, FC) {
        FC && si(CC) ? this.held = CC : this.show(CC)
      }
      release() {
        const CC = this.held;
        null !== CC && this.show(CC)
      }
      show(CC) {
        this.clearTimer(), this.held = null;
        const FC = void 0 === CC.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: CC,
          ms: FC
        }, this.sp(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.sp()
        }), FC)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      sp() {
        jw.k.sp(ei, this.view, !0)
      }
    }

    function Ki(CC) {
      var FC;
      let {
        store: zC
      } = CC;
      const {
        t: IC
      } = (0, Xw.D)(), wC = (0, pp.g)(ei, zC.get());
      if (!wC) return null;
      const {
        area: cC
      } = wC, gC = cC.baf2AreaResetMinutes;
      return (0, Xc.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": cC.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${wC.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Xc.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), cC.baf2AreaHeading && (0, Xc.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: IC(cC.baf2AreaHeading)
        }), (0, Xc.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (FC = cC.baf2AreaNameText) && void 0 !== FC ? FC : IC(cC.baf2AreaName)
        }), cC.baf2AreaNote && (0, Xc.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: IC(cC.baf2AreaNote)
        }), void 0 !== gC && (0, Xc.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: IC("buildAFactory2Game:areaWildsReset", {
            time: Tc(IC, 60 * gC)
          })
        })]
      }, wC.id)
    }
    const Yi = "baf2GearGauge";
    class ri {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      hn(CC) {
        var FC;
        if (this.clearLinger(), null === CC.gearPowerKind) return void this.set(null);
        const zC = "jetpack" === CC.gearPowerKind && (IC = CC.gearChargeState, wC = CC.gearCharge, "flying" === IC || "charging" === IC || "outOfCharge" === IC || "ceiling" === IC || "offPlot" === IC || "noPower" === IC && wC <= 0);
        var IC, wC;
        const cC = !0 === (null === (FC = this.view) || void 0 === FC ? void 0 : FC.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          gC = zC || "jetpack" === CC.gearPowerKind && cC;
        this.set({
          gauge: CC,
          jetShown: gC
        }), gC && !zC && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(CC) {
        this.view = CC, jw.k.sp(Yi, CC, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Ai = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function oi(CC) {
      let {
        store: FC
      } = CC;
      const zC = (0, pp.g)(Yi, FC.get());
      return zC ? "jetpack" === zC.gauge.gearPowerKind ? (0, Xc.jsx)(Ct, {
        view: zC
      }) : (0, Xc.jsx)(Ft, {
        gauge: zC.gauge
      }) : null
    }

    function Ct(CC) {
      let {
        view: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), {
        gauge: IC
      } = FC, wC = IC.gearChargeMax > 0 ? Math.max(0, Math.min(1, IC.gearCharge / IC.gearChargeMax)) : 0, cC = Ai[IC.gearChargeState], gC = cC ? zC(cC) : null;
      return (0, Xc.jsxs)("div", {
        className: qw()("Baf2JetArc", {
          Shown: FC.jetShown,
          Low: wC < .2,
          Warm: wC >= .2 && wC < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - wC)
        },
        "aria-hidden": !FC.jetShown,
        children: [(0, Xc.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Xc.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: It,
            pathLength: 100
          }), (0, Xc.jsx)("path", {
            className: "Baf2JetArcFill",
            d: It,
            pathLength: 100
          })]
        }), (0, Xc.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * wC), "%"]
        }), gC && (0, Xc.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: gC
        })]
      })
    }

    function Ft(CC) {
      let {
        gauge: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), IC = zt(zC, FC);
      return null === IC ? null : (0, Xc.jsx)(Pi.e, {
        children: (0, Xc.jsx)("div", {
          className: qw()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === FC.gearChargeState || "outOfCharge" === FC.gearChargeState
          }),
          role: "status",
          children: IC
        })
      })
    }

    function zt(CC, FC) {
      switch (FC.gearPowerKind) {
        case "skyPack":
          return CC("buildAFactory2Game:gearSkyPack", {
            charge: FC.gearCharge,
            max: FC.gearChargeMax
          });
        case "arcCaster":
        case "novaBlade":
          return CC("buildAFactory2Game:gearIslandDraw", {
            power: pF(FC.gearIslandPower),
            cost: pF(FC.gearCostPerUse)
          });
        case "barrier":
          return CC("buildAFactory2Game:gearBarrier", {
            shield: Math.round(FC.gearCharge),
            max: FC.gearChargeMax,
            power: pF(FC.gearIslandPower)
          });
        default:
          return null
      }
    }
    const It = (() => {
      const CC = CC => {
        const FC = CC * Math.PI / 180;
        return `${(40*Math.cos(FC)).toFixed(2)} ${(40*Math.sin(FC)).toFixed(2)}`
      };
      return `M ${CC(160)} A 40 40 0 1 1 ${CC(380)}`
    })();
    class wt {
      constructor(CC) {
        this.onElement = CC, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      hn(CC) {
        let FC = CC.baf2LabelsReset || CC.baf2LabelsIsland !== this.island;
        FC && (this.labels.clear(), this.island = CC.baf2LabelsIsland);
        for (const [zC, IC, wC, cC, gC] of CC.baf2LabelsList) {
          const CC = `${zC},${IC},${wC}`,
            yC = this.labels.get(CC);
          null === cC ? FC = this.labels.delete(CC) || FC : yC && yC.item === cC && (yC.count === gC || yC.count >= 0 && gC >= 0) ? yC.count !== gC && (yC.count = gC, this.writeCount(CC, gC)) : (this.labels.set(CC, {
            key: CC,
            pos: [zC, IC, wC],
            item: cC,
            count: gC
          }), this.writeCount(CC, gC), FC = !0)
        }
        if (this.changes++, FC) {
          this.snapshot = [...this.labels.values()];
          for (const CC of this.listeners) CC()
        }
      }
      bindCount(CC) {
        const FC = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${CC}`;
        let zC = this.countRefs.get(FC);
        return zC || (zC = zC => {
          var IC, wC;
          zC ? (this.countElements.set(FC, zC), this.writeCount(CC, null !== (IC = null === (wC = this.labels.get(CC)) || void 0 === wC ? void 0 : wC.count) && void 0 !== IC ? IC : -1)) : (this.countElements.delete(FC), this.countRefs.delete(FC))
        }, this.countRefs.set(FC, zC)), zC
      }
      setCountWords(CC) {
        this.countWords = CC;
        for (const [FC, zC] of this.labels) this.writePart(`words|${FC}`, CC(zC.count), zC.count)
      }
      writeCount(CC, FC) {
        this.writePart(`bare|${CC}`, dc(FC), FC), this.countElements.has(`words|${CC}`) && this.writePart(`words|${CC}`, this.countWords(FC), FC)
      }
      writePart(CC, FC, zC) {
        const IC = this.countElements.get(CC);
        if (!IC || zC < 0) return;
        const wC = IC.firstChild;
        wC && 3 === wC.nodeType && !wC.nextSibling ? wC.nodeValue !== FC && (wC.nodeValue = FC) : IC.textContent !== FC && (IC.textContent = FC)
      }
      list() {
        return this.snapshot
      }
      at(CC) {
        return this.labels.get(`${CC[0]},${CC[1]},${CC[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      bind(CC) {
        let FC = this.refs.get(CC);
        return FC || (FC = FC => {
          const zC = this.elements.get(CC);
          var IC, wC;
          zC && (null === (IC = this.onElement) || void 0 === IC || IC.call(this, zC, !1));
          FC ? (this.elements.set(CC, FC), null === (wC = this.onElement) || void 0 === wC || wC.call(this, FC, !0)) : (this.elements.delete(CC), this.refs.delete(CC))
        }, this.refs.set(CC, FC)), FC
      }
      onAfterRender(CC, FC, zC, IC) {
        for (const wC of this.snapshot) {
          const cC = this.elements.get(wC.key);
          if (!cC) continue;
          if (IC(wC.key)) {
            (0, lN.c)(cC, !0);
            continue
          }
          const gC = (0, rN.e)(cC, CC, FC, wC.pos, 1.1, 24);
          gC && zC.add(gC, cC, 0, !1)
        }
      }
    }
    const ct = (0, IC.memo)((function(CC) {
        let {
          item: FC
        } = CC;
        return (0, Xc.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Xc.jsx)(Lw.b, {
            itemName: FC,
            amount: 0
          })
        })
      })),
      gt = (0, IC.memo)((function(CC) {
        let {
          label: FC,
          bindRef: zC,
          countRef: IC,
          wordsRef: wC
        } = CC;
        return (0, Xc.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: zC,
          hidden: !0,
          children: [(0, Xc.jsx)(ct, {
            item: FC.item
          }), FC.count >= 0 && (0, Xc.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Xc.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: wC
            }), (0, Xc.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: IC
            })]
          })]
        })
      })),
      yt = (0, IC.memo)((function(CC) {
        let {
          store: FC
        } = CC;
        const {
          t: zC
        } = (0, Xw.D)(), [wC, cC] = (0, IC.useState)((() => FC.list()));
        return (0, IC.useEffect)((() => (cC(FC.list()), FC.subscribe((() => {
          cC(FC.list())
        })))), [FC]), (0, IC.useEffect)((() => {
          FC.setCountWords((CC => zC("buildAFactory2Game:labelSiloCount", {
            count: dc(CC)
          })))
        }), [FC, zC]), (0, Xc.jsx)("div", {
          className: "Baf2IslandLabels",
          children: wC.map((CC => -2 === CC.count ? null : (0, Xc.jsx)(gt, {
            label: CC,
            bindRef: FC.bind(CC.key),
            countRef: FC.bindCount(CC.key),
            wordsRef: FC.bindCount(CC.key, "words")
          }, CC.key)))
        })
      })),
      kt = {
        read: () => !0,
        write: () => {}
      };

    function Gt(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }

    function vt(CC) {
      let [FC, zC, IC, wC, cC, gC, yC, kC, GC, vC, pC, nC] = CC;
      return {
        kind: 0 === kC ? "reactor" : "battery",
        box: Lz([FC, zC, IC], wC, cC, gC, yC, void 0 === pC || void 0 === nC ? ez(cC) : [pC, nC]),
        formed: 1 === GC,
        level: vC
      }
    }

    function pt(CC, FC) {
      const zC = [],
        IC = new Map(CC);
      CC.clear();
      for (const wC of FC) {
        const FC = Gt(wC.box.ctrl),
          cC = wC.formed ? wC.level : 0;
        CC.set(FC, cC), cC > 0 && 0 === IC.get(FC) && zC.push(wC)
      }
      return zC
    }

    function nt(CC, FC) {
      var zC;
      const IC = Gt(CC);
      return null !== (zC = FC.find((CC => Gt(CC.box.ctrl) === IC))) && void 0 !== zC ? zC : null
    }
    class Mt {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kt;
        this.guideSetting = CC, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = CC.read()
      }
      hn(CC) {
        var FC;
        const zC = new Map;
        for (const IC of CC.baf2RxPlanList) {
          const CC = vt(IC);
          zC.set(Gt(CC.box.ctrl), CC)
        }
        this.plans = zC, this.layouts = new Map((null !== (FC = CC.baf2RxLayouts) && void 0 !== FC ? FC : []).map((CC => {
          let [FC, zC, IC, wC] = CC;
          return [Gt([FC, zC, IC]), wC]
        }))), this.predicted.clear(), CC.baf2RxFormedAt && (this.formed = {
          ctrl: CC.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const IC of [...this.startersOff]) {
          const CC = zC.get(IC);
          CC && !CC.formed || this.startersOff.delete(IC)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((CC => this.planByKey(CC)))
      }
      planAt(CC) {
        return this.planByKey(Gt(CC))
      }
      predictSize(CC, FC) {
        this.predicted.set(Gt(CC), FC), this.changed()
      }
      unpredict(CC) {
        this.predicted.delete(Gt(CC)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(CC) {
        var FC;
        const zC = Gt(CC);
        return this.predicted.has(zC) ? null : null !== (FC = this.layouts.get(zC)) && void 0 !== FC ? FC : null
      }
      showsStarter(CC) {
        return !this.startersOff.has(Gt(CC))
      }
      setStarter(CC, FC) {
        const zC = Gt(CC);
        FC ? this.startersOff.delete(zC) : this.startersOff.add(zC), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(CC) {
        this.guide = CC, this.guideSetting.write(CC), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(CC) {
        const FC = this.plans.get(CC);
        if (!FC) return null;
        const zC = this.predicted.get(CC);
        return zC ? {
          ...FC,
          box: sz(FC.box, FC.kind, zC[0], zC[1], zC[2])
        } : FC
      }
      changed() {
        this.version++;
        for (const CC of this.listeners) CC()
      }
    }
    var Nt = zC(990),
      it = zC(65940);

    function tt(CC, FC) {
      const zC = CC.w - 2,
        IC = CC.d - 2;
      return 1 === Pk([zC, CC.h - 2, IC], FC % zC, Math.floor(FC / (zC * IC)), Math.floor(FC / zC) % IC) ? "rod" : "channel"
    }

    function Jt(CC, FC, zC) {
      if ("reactor" !== CC.kind || CC.formed || !FC) return !1;
      const IC = Yz(CC.box);
      for (let wC = 0; wC < IC; wC++) {
        const CC = zC(wC);
        if (null !== CC && xz(CC)) return !1
      }
      return !0
    }

    function ft(CC, FC, zC, IC, wC) {
      var cC;
      let gC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const yC = zI(CC.box, FC),
        kC = gI(CC.kind, yC, zC);
      if ("wrong" === kC || "blocked" === kC) return "wrong";
      if (!wC) return null;
      if ("inside" === yC && "reactor" === CC.kind && "Air" === Zz(zC)) {
        if (null !== gC) {
          var GC;
          const zC = xM[ZM(gC, II(CC.box, FC))];
          return zC && null !== (GC = yG(zC)) && void 0 !== GC ? GC : null
        }
        if (IC) return tt(CC.box, II(CC.box, FC))
      }
      if ("missing" !== kC) return null;
      const vC = yI(CC.kind, yC);
      return null === vC ? null : null !== (cC = yG(vC)) && void 0 !== cC ? cC : null
    }
    const Ut = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function St(CC, FC) {
      return "reactor" !== CC.kind || FC !== Az(CC.box) && "inside" !== zI(CC.box, FC)
    }

    function Pt(CC, FC, zC) {
      const IC = zC => {
        const IC = FC(CI(CC.box, zC));
        return null !== IC && St(CC, zC) && "ok" !== gI(CC.kind, zI(CC.box, zC), IC)
      };
      if (zC) {
        const cC = FI(CC.box, [Math.floor(zC[0]), Math.floor(zC[1]), Math.floor(zC[2])]);
        if (cC >= 0 && (IC(cC) || (wC = cC, "reactor" === CC.kind && "inside" === zI(CC.box, wC) && "Air" === FC(CI(CC.box, wC))))) return cC
      }
      var wC;
      const cC = Yz(CC.box);
      for (let gC = 0; gC < cC; gC++)
        if (IC(gC)) return gC;
      return -1
    }

    function Wt(CC, FC) {
      return Math.floor(FC / (CC.w * CC.d))
    }

    function Vt(CC, FC, zC) {
      return zC >= 0 && Wt(CC, FC) > Wt(CC, zC)
    }

    function Ht(CC, FC) {
      return FC >= 0 && CC.h >= 3 && Wt(CC, FC) === CC.h - 1
    }

    function Rt(CC, FC) {
      const zC = FC[0] - (CC[0] + .5),
        IC = FC[2] - (CC[2] + .5);
      return Math.abs(zC) >= Math.abs(IC) ? zC >= 0 ? 2 : 4 : IC >= 0 ? 1 : 3
    }

    function Ot(CC) {
      const FC = Zz(CC);
      return FC === fz || "Collider" === FC || "Laser" === FC || FC.startsWith("_Collider ")
    }

    function bt(CC, FC, zC, IC) {
      if (IC(CC)) return null;
      if (!Ut.every((FC => {
          let [IC, wC, cC] = FC;
          const gC = zC([CC[0] + IC, CC[1] + wC, CC[2] + cC]);
          return null !== gC && !Tz("reactor", gC) && "reactor" !== Ez(gC)
        }))) return null;
      const wC = Bz("reactor").min,
        cC = Lz([CC[0], CC[1], CC[2]], Rt(CC, FC), wC, wC, wC, lz("reactor", wC)),
        gC = Az(cC);
      let yC = !0;
      for (let kC = 0; kC < Yz(cC) && yC; kC++) {
        if (kC === gC) continue;
        const CC = CI(cC, kC),
          FC = zC(CC);
        yC = !IC(CC) && (null === FC || !Ot(FC))
      }
      return {
        box: cC,
        fits: yC
      }
    }
    const xt = gG,
      Zt = "baf2Goal",
      Et = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      Qt = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Dt = .4;

    function ut(CC, FC) {
      let [zC, IC, wC] = CC;
      const cC = (0, it.u)([zC - .02, IC - .02, wC - .02], [zC + 1.02, IC + 1.02, wC + 1.02], .07);
      return FC && (cC.push([
        [zC + .5, IC + 1 + .7, wC + .5],
        [.08, 1.4, .08]
      ]), cC.push([
        [zC + .5, IC + 1 + 1.4 + .2, wC + .5],
        [Dt, Dt, Dt]
      ])), cC
    }

    function qt(CC, FC) {
      let [zC, IC, wC] = FC;
      return CC.isBlockInLoadedChunk(zC, IC, wC) ? CC.blockIdToBlockName(CC.getBlockId(zC, IC, wC)) : null
    }

    function dt(CC, FC) {
      const zC = Rk(FC.w, FC.h, FC.d),
        IC = new Uint8Array(zC);
      for (let wC = 0; wC < zC; wC++) {
        const zC = qt(CC, CI(FC, wI(FC, wC)));
        IC[wC] = null === zC ? 0 : Wk(zC)
      }
      return IC
    }
    let ht = null;
    const Tt = new Set;
    let Bt = null;

    function Xt(CC) {
      ht = CC;
      for (const FC of Tt) FC(CC)
    }
    class mt {
      constructor(CC) {
        var FC;
        this.plans = CC, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (FC = CC => {
          var FC, zC;
          this.setGoal(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.goal) && void 0 !== FC ? FC : null, null !== (zC = null === CC || void 0 === CC ? void 0 : CC.startsBattery) && void 0 !== zC && zC)
        }, Bt ??= [jw.k.subscribe("setDirectionArrow", (CC => {
          let {
            id: FC,
            position: zC,
            text: IC
          } = CC;
          FC === Zt && Xt({
            goal: [Math.floor(zC[0]), Math.floor(zC[1]), Math.floor(zC[2])],
            startsBattery: JSON.stringify(null !== IC && void 0 !== IC ? IC : null).includes("arrowStartBattery")
          })
        })), jw.k.subscribe("clearDirectionArrow", (CC => {
          let {
            id: FC
          } = CC;
          null !== FC && FC !== Zt || Xt(null)
        }))], Tt.add(FC), FC(ht), () => {
          Tt.delete(FC)
        })
      }
      onAfterRender(CC, FC) {
        const zC = performance.now();
        if (this.cues.length > 0) {
          const FC = .55 + .45 * Math.sin(zC / 1100 * Math.PI * 2);
          for (const zC of this.cues) CC.setGameMesh(zC, {
            visibility: FC
          })
        }
        if (zC - this.lastCheckMs < 150) return;
        this.lastCheckMs = zC;
        const IC = this.plans.all().filter((CC => {
            const [zC, IC, wC] = CC.box.ctrl;
            return (!CC.formed || null !== this.plans.layoutOf(CC.box.ctrl)) && (zC - FC[0]) ** 2 + (IC - FC[1]) ** 2 + (wC - FC[2]) ** 2 <= 2304
          })),
          wC = Lt(CC, IC);
        this.plans.getVersion() === this.storeVersion && (lt(wC, this.chunkVersions) || zC - this.lastRescanMs < 600) || (this.lastRescanMs = zC, this.storeVersion = this.plans.getVersion(), this.chunkVersions = wC, this.redraw(CC, IC))
      }
      dispose(CC) {
        this.unwatch(), ht = null, this.clearMeshes(CC), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(CC, FC) {
        var zC;
        (null === CC || void 0 === CC ? void 0 : CC.join()) === (null === (zC = this.goal) || void 0 === zC ? void 0 : zC.join()) && FC === this.startsBattery || (this.goal = CC, this.startsBattery = FC, this.storeVersion = -1)
      }
      redraw(CC, FC) {
        const zC = FC => qt(CC, FC),
          IC = new Map,
          wC = [],
          cC = this.plans.guideOn();
        for (const GC of FC) {
          const CC = cC && Jt(GC, this.plans.showsStarter(GC.box.ctrl), (CC => zC(CI(GC.box, CC)))),
            FC = "reactor" === GC.kind ? this.plans.layoutOf(GC.box.ctrl) : null,
            gC = cC && !GC.formed ? Pt(GC, zC, this.goal) : -1;
          gC >= 0 && wC.push([CI(GC.box, gC), Ht(GC.box, gC)]);
          const yC = Yz(GC.box);
          for (let wC = 0; wC < yC; wC++) {
            const yC = CI(GC.box, wC),
              kC = zC(yC),
              vC = null === kC ? null : ft(GC, wC, kC, CC, cC, FC);
            if (null !== vC) {
              const CC = "wrong" !== vC && Vt(GC.box, wC, gC),
                FC = CC ? `${vC}Dim` : vC;
              let zC = IC.get(FC);
              zC || (zC = {
                draw: {
                  ghost: vC,
                  dim: CC
                },
                list: []
              }, IC.set(FC, zC)), zC.list.push(yC)
            }
          }
        }
        if (cC && this.startsBattery && this.goal) {
          const [CC, FC, wC] = this.goal, cC = [];
          for (const [IC, gC, yC] of Et) {
            const kC = [CC + IC, FC + gC, wC + yC];
            "Air" === zC(kC) && cC.push(kC)
          }
          if (cC.length > 0) {
            var gC;
            const CC = null !== (gC = IC.get("cell")) && void 0 !== gC ? gC : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            CC.list.push(...cC), IC.set("cell", CC)
          }
        }
        const yC = [...IC.keys()].sort(),
          kC = [...yC.map((CC => `${CC}:${IC.get(CC).list.join(";")}`)), `cue:${wC.join(";")}`].join("|");
        if (kC !== this.shownKey) {
          this.shownKey = kC, this.clearMeshes(CC);
          for (const FC of yC) {
            const {
              draw: zC,
              list: wC
            } = IC.get(FC);
            this.meshes.push(this.build(CC, zC, wC))
          }
          for (const [FC, zC] of wC) this.cues.push((0, it.o)(CC, ut(FC, zC), Qt))
        }
      }
      build(CC, FC, zC) {
        let {
          ghost: IC,
          dim: wC
        } = FC;
        const {
          size: cC,
          colour: gC,
          alpha: yC
        } = xt[IC], kC = zC[0], GC = [], vC = [];
        for (const [pC, nC, MC] of zC)(0, it.h)(GC, vC, [pC - kC[0] + .5, nC - kC[1] + .5, MC - kC[2] + .5], [cC, cC, cC]);
        return CC.createGameMesh({
          positions: GC,
          indices: vC
        }, {
          rgb: gC,
          alpha: yC * (wC ? .3 : 1)
        }, kC)
      }
      clearMeshes(CC) {
        for (const FC of [...this.meshes, ...this.cues]) CC.disposeGameMesh(FC);
        this.meshes = [], this.cues = []
      }
    }

    function Lt(CC, FC) {
      const zC = Nt.j.yn,
        IC = new Map;
      for (const cC of FC) {
        const FC = CI(cC.box, 0),
          gC = CI(cC.box, Yz(cC.box) - 1),
          yC = [Math.min(FC[0], gC[0]), Math.min(FC[1], gC[1]), Math.min(FC[2], gC[2])].map((CC => Math.floor(CC / zC))),
          kC = [Math.max(FC[0], gC[0]), Math.max(FC[1], gC[1]), Math.max(FC[2], gC[2])].map((CC => Math.floor(CC / zC)));
        for (let zC = yC[0]; zC <= kC[0]; zC++)
          for (let FC = yC[1]; FC <= kC[1]; FC++)
            for (let cC = yC[2]; cC <= kC[2]; cC++) {
              var wC;
              IC.set(`${zC},${FC},${cC}`, null !== (wC = CC.getChunkVersion(zC, FC, cC)) && void 0 !== wC ? wC : -1)
            }
      }
      return IC
    }

    function lt(CC, FC) {
      if (CC.size !== FC.size) return !1;
      for (const [zC, IC] of CC)
        if (FC.get(zC) !== IC) return !1;
      return !0
    }
    const et = [.56, .83, 1],
      st = [1, .3, .25];
    class jt {
      constructor(CC) {
        this.plans = CC, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(CC, FC, zC) {
        var IC;
        const wC = performance.now();
        if (wC - this.lastCheckMs < 150) return;
        this.lastCheckMs = wC;
        const cC = FC => qt(CC, FC),
          gC = null === (IC = CC.Zq(FC)) || void 0 === IC ? void 0 : IC.name,
          yC = gC && "Reactor Frame" === Zz(gC) ? CC.getTargetedBlock() : null,
          kC = yC ? [yC.Nx[0], yC.Nx[1], yC.Nx[2]] : null,
          GC = null !== kC && "Air" === cC(kC) && kC.every(((CC, FC) => Math.abs(CC + .5 - zC[FC]) <= 8)) ? bt(kC, zC, cC, (CC => this.inPlan(CC))) : null,
          vC = GC ? `${GC.box.ctrl.join()}|${GC.box.rot}|${GC.fits}` : "";
        vC !== this.shownKey && this.show(CC, vC, GC)
      }
      dispose(CC) {
        this.clear(CC), this.shownKey = ""
      }
      inPlan(CC) {
        return this.plans.all().some((FC => FI(FC.box, CC) >= 0))
      }
      show(CC, FC, zC) {
        if (this.clear(CC), this.shownKey = FC, !zC) return;
        const {
          box: IC,
          fits: wC
        } = zC, cC = wC ? et : st, {
          lo: gC,
          hi: yC
        } = tG(IC);
        this.meshes.push((0, it.o)(CC, (0, it.u)(gC, yC, .05), {
          rgb: cC,
          alpha: 1
        }));
        const kC = [],
          GC = CI(IC, 0)[1];
        for (let vC = 0; vC < IC.w * IC.d; vC++) {
          const [CC, , FC] = CI(IC, vC);
          kC.push([
            [CC + .5, GC + .02 + .01, FC + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, it.o)(CC, kC, {
          rgb: cC,
          alpha: .25
        }))
      }
      clear(CC) {
        for (const FC of this.meshes) CC.disposeGameMesh(FC);
        this.meshes = []
      }
    }
    const Kt = "buildAFactory2Game:";

    function Yt(CC, FC, zC) {
      if (FC < 0 || null === zC) return;
      const IC = zI(CC.box, FC),
        wC = gI(CC.kind, IC, zC);
      return "blocked" === wC ? `${Kt}lookWhy_blocked` : "wrong" === wC ? "ctrl" === IC ? `${Kt}lookWhy_ctrl` : `${Kt}lookWhy_reactor_${IC}` : void 0
    }

    function rt(CC, FC, zC) {
      const IC = CC => {
          const [zC, IC, wC] = CC.box.ctrl;
          return zC === FC[0] && IC === FC[1] && wC === FC[2]
        },
        wC = CC.find((CC => IC(CC) || FI(CC.box, FC) >= 0));
      if (!wC) return null;
      const cC = At(wC, FC, zC);
      return "reactor" === wC.kind && IC(wC) ? {
        ...cC,
        ctrl: !0
      } : cC
    }

    function At(CC, FC, zC) {
      const {
        w: IC,
        h: wC,
        d: cC
      } = CC.box, gC = "reactor" === CC.kind ? `${Kt}rxTitle` : `${Kt}batTitle`;
      if (CC.formed) return {
        key: `${Kt}lookPlanFormed`,
        kindKey: gC,
        w: IC,
        h: wC,
        d: cC,
        count: 0
      };
      let yC = 0,
        kC = 0;
      for (let vC = 0; vC < Yz(CC.box); vC++) {
        const FC = zC(CI(CC.box, vC)),
          IC = null === FC ? "ok" : gI(CC.kind, zI(CC.box, vC), FC);
        yC += "missing" === IC ? 1 : 0, kC += "wrong" === IC || "blocked" === IC ? 1 : 0
      }
      const GC = Yt(CC, FI(CC.box, FC), zC([FC[0], FC[1], FC[2]]));
      return yC > 0 ? {
        key: `${Kt}lookPlanToBuild`,
        kindKey: gC,
        w: IC,
        h: wC,
        d: cC,
        count: yC,
        why: GC
      } : kC > 0 ? {
        key: `${Kt}lookPlanTakeOut`,
        kindKey: gC,
        w: IC,
        h: wC,
        d: cC,
        count: kC,
        why: GC
      } : {
        key: "reactor" === CC.kind ? `${Kt}lookPlanNoRods` : `${Kt}lookPlanDone`,
        kindKey: gC,
        w: IC,
        h: wC,
        d: cC,
        count: 0
      }
    }

    function ot(CC, FC) {
      return CC === FC || null !== CC && null !== FC && CC.key === FC.key && CC.kindKey === FC.kindKey && CC.w === FC.w && CC.h === FC.h && CC.d === FC.d && CC.count === FC.count && CC.why === FC.why && CC.ctrl === FC.ctrl
    }

    function CJ() {
      return performance.now()
    }
    class FJ {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CJ;
        this.now = CC, this.sentAt = void 0, this.sentAt = CC()
      }
      answered() {
        return this.age() > Yw.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class zJ {
      constructor() {
        this.echoes = []
      }
      add(CC) {
        this.echoes = this.echoes.filter((CC => !CC.answered())), this.echoes.push(CC)
      }
      answered() {
        var CC, FC;
        return null === (CC = null === (FC = this.echoes.at(-1)) || void 0 === FC ? void 0 : FC.answered()) || void 0 === CC || CC
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((CC => CC.answered()))
      }
      age() {
        var CC, FC;
        return null !== (CC = null === (FC = this.echoes.at(-1)) || void 0 === FC ? void 0 : FC.age()) && void 0 !== CC ? CC : null
      }
      clear() {
        this.echoes = []
      }
    }
    class IJ {
      constructor(CC) {
        this.send = CC, this.value = null, this.sent = null, this.echoes = new zJ, this.down = !1, this.timer = null
      }
      shown(CC) {
        return null === this.value ? CC : this.down || this.value !== this.sent ? this.value : CC === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), CC) : this.value
      }
      pendingFor(CC) {
        return null !== this.value && this.value === this.sent && CC !== this.value ? this.echoes.age() : null
      }
      assume(CC, FC) {
        this.disarm(), this.down = !1, this.value = CC, this.sent = CC, this.echoes.clear(), this.echoes.add(FC)
      }
      press() {
        this.down = !0
      }
      drag(CC) {
        this.value = CC, this.arm(this.down ? 1e3 : 400)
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
      arm(CC) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), CC)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class wJ {
      constructor() {
        this.pending = new Map
      }
      set(CC, FC, zC) {
        var IC;
        const wC = null !== (IC = this.pending.get(CC)) && void 0 !== IC ? IC : {
          on: FC,
          echoes: new zJ
        };
        wC.on = FC, wC.echoes.add(zC), this.pending.set(CC, wC)
      }
      shown(CC) {
        let FC = CC;
        for (const [zC, {
            on: IC,
            echoes: wC
          }] of this.pending) 0 !== (CC & zC) === IC && wC.agreeCounts() || wC.answered() ? this.pending.delete(zC) : FC = IC ? FC | zC : FC & ~zC;
        return FC
      }
      pendingMask() {
        let CC = 0;
        for (const FC of this.pending.keys()) CC |= FC;
        return CC
      }
      pendingFor(CC) {
        let FC = null;
        for (const [IC, {
            on: wC,
            echoes: cC
          }] of this.pending) {
          if (void 0 !== CC && 0 !== (CC & IC) === wC) continue;
          const gC = cC.age();
          var zC;
          if (null !== gC) FC = Math.max(null !== (zC = FC) && void 0 !== zC ? zC : 0, gC)
        }
        return FC
      }
      clear() {
        this.pending.clear()
      }
    }
    class cJ {
      constructor() {
        this.dims = null, this.echoes = new zJ, this.unmet = null
      }
      shown(CC) {
        var FC;
        return this.dims && (gJ(this.dims, CC) && this.echoes.agreeCounts() || this.echoes.answered()) && (gJ(this.dims, CC) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (FC = this.dims) && void 0 !== FC ? FC : CC
      }
      takeUnmet() {
        const CC = this.unmet;
        return this.unmet = null, CC
      }
      set(CC, FC) {
        this.dims = CC, this.echoes.add(FC)
      }
      pendingFor(CC) {
        return null === this.dims || CC && gJ(this.dims, CC) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function gJ(CC, FC) {
      return CC[0] === FC[0] && CC[1] === FC[1] && CC[2] === FC[2]
    }
    class yJ {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CJ;
        this.now = CC, this.taps = new Map
      }
      tap(CC, FC, zC) {
        return !this.busy(CC) && (this.taps.set(CC, {
          at: this.now(),
          done: FC
        }), zC(), !0)
      }
      settle(CC) {
        for (const [FC, zC] of [...this.taps]) zC.done(CC) && this.taps.delete(FC)
      }
      busy(CC) {
        const FC = this.taps.get(CC);
        return !!FC && (!(this.now() - FC.at >= Yw.d) || (this.taps.delete(CC), !1))
      }
      busyIds() {
        const CC = new Set;
        for (const FC of [...this.taps.keys()]) this.busy(FC) && CC.add(FC);
        return CC
      }
      clear() {
        this.taps.clear()
      }
    }

    function kJ() {
      return performance.now()
    }

    function GJ(CC) {
      const FC = CC.baf2RxNeed.map((CC => {
        let [FC, zC] = CC;
        return [FC, zC]
      }));
      return JSON.stringify([CC.baf2RxFormed, FC, CC.baf2RxBad, CC.baf2RxCells])
    }

    function vJ(CC, FC) {
      if ("start" === CC) return CC => 0 === (CC.baf2RxFlags & dC);
      if ("odConfirm" === CC) return CC => 0 !== (CC.baf2RxFlags & hC);
      const zC = GJ(FC);
      return CC => GJ(CC) !== zC
    }

    function pJ(CC, FC) {
      const zC = 0 !== (FC & dC),
        IC = 0 !== (CC.baf2RxFlags & dC);
      return !zC || IC || "running" !== CC.baf2RxState && "idle" !== CC.baf2RxState ? !zC && IC && "scram" === CC.baf2RxState && CC.baf2RxFuel > 0 ? "idle" : CC.baf2RxState : "scram"
    }

    function nJ(CC) {
      return JSON.stringify([CC.baf2BatFormed, CC.baf2BatNeed, CC.baf2BatBad])
    }

    function MJ(CC) {
      return CC.join(",")
    }
    class NJ {
      constructor() {
        this.listeners = new Set
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class iJ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(CC, FC) {
        this.lastAt = CC, this.lastUntil = CC + FC
      }
      answered(CC) {
        return this.lastAt >= CC || CC < this.lastUntil
      }
    }
    class tJ {
      constructor(CC, FC) {
        this.send = CC, this.now = FC, this.hold = new cJ, this.picked = null, this.notTaken = null
      }
      shown(CC) {
        const FC = this.hold.shown(CC);
        if (this.hold.takeUnmet() && this.picked) {
          var zC;
          const {
            plans: FC,
            ctrl: IC,
            at: wC
          } = this.picked;
          this.picked = null, FC.unpredict(IC), null === (zC = this.notTaken) || void 0 === zC || zC.call(this, CC, wC)
        }
        return FC
      }
      pendingFor(CC) {
        return this.hold.pendingFor(CC)
      }
      Ii(CC, FC, zC) {
        CC.predictSize(FC, zC), this.picked = {
          plans: CC,
          ctrl: FC,
          at: this.now()
        }, this.send(qC(FC, "plan", ...zC)), this.hold.set(zC, new FJ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class JJ {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kJ;
        this.plans = CC, this.readInterior = FC, this.sendRequest = zC, this.now = IC, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new wJ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new NJ, this.redraw = null, this.size = new tJ(zC, IC), this.oneShots = new yJ(IC), this.throttle = new IJ((CC => this.sendEchoed("throttle", CC)))
      }
      set(CC) {
        !CC.baf2RxOpen && this.raw && MJ(this.raw.baf2RxAt) === MJ(CC.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(CC), this.sp(CC)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(CC) {
        this.size.notTaken = CC
      }
      resize(CC) {
        this.raw && (this.size.Ii(this.plans, this.raw.baf2RxAt, CC), this.sp(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const CC = this.raw.baf2RxAt;
        this.plans.setStarter(CC, !this.plans.showsStarter(CC)), this.sp(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.sp(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.sp(this.raw)
      }
      send(CC) {
        if (this.raw) {
          for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
          this.sendRequest(qC(this.raw.baf2RxAt, CC, ...zC))
        }
      }
      tap(CC, FC) {
        this.raw && this.oneShots.tap(CC, vJ(CC, this.raw), FC) && ("start" === CC && (this.startedAt = this.now()), this.sp(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(dC, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(CC, FC) {
        if (!this.raw) return;
        const zC = CC === dC ? this.sendEchoed(FC ? "scram" : "start") : this.sendEchoed("od", FC ? 1 : 0);
        this.flags.set(CC, FC, zC), FC && CC === dC && this.throttle.assume(0, zC), this.sp(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(CC) {
        this.throttle.drag(CC), this.raw && this.sp(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.sp(this.raw)
      }
      subscribe(CC) {
        return this.listeners.subscribe(CC)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(CC) {
        for (var FC = arguments.length, zC = new Array(FC > 1 ? FC - 1 : 0), IC = 1; IC < FC; IC++) zC[IC - 1] = arguments[IC];
        return this.sendRequest(qC(this.raw.baf2RxAt, CC, ...zC)), new FJ(this.now)
      }
      sp(CC) {
        var FC;
        this.raw = CC;
        const zC = this.flags.shown(CC.baf2RxFlags),
          IC = {
            ...CC,
            baf2RxFlags: zC,
            baf2RxTarget: this.throttle.shown(CC.baf2RxTarget),
            baf2RxState: pJ(CC, zC)
          },
          wC = this.size.shown(IC.baf2RxDims),
          cC = this.throttle.pendingFor(),
          gC = [this.throttle.pendingFor(CC.baf2RxTarget), this.flags.pendingFor(CC.baf2RxFlags), this.size.pendingFor(CC.baf2RxDims)].some((CC => null !== CC)),
          yC = this.oneShots.busyIds(),
          kC = IC.baf2RxAt;
        let GC, vC, pC = null,
          nC = [Math.max(0, wC[0] - 2), Math.max(0, wC[1] - 2), Math.max(0, wC[2] - 2)];
        if (IC.baf2RxFormed) {
          const [CC, FC, zC] = IC.baf2RxDims;
          nC = [Math.max(0, CC - 2), Math.max(0, FC - 2), Math.max(0, zC - 2)], GC = Array.from(IC.baf2RxCells, Number), vC = `${nC.join(",")}:${IC.baf2RxCells}`
        } else {
          var MC;
          const CC = null === (MC = this.plans.planAt(kC)) || void 0 === MC ? void 0 : MC.box,
            FC = CC ? sz(CC, "reactor", ...wC) : Lz(kC, 1, ...wC, lz("reactor", wC[0])),
            zC = this.readInterior(FC);
          pC = Ok(nC, zC), GC = zC, vC = `${nC.join(",")}:${zC.join("")}`
        }(null === (FC = this.looksOf) || void 0 === FC ? void 0 : FC.key) !== vC && (this.looksOf = {
          key: vC,
          looks: Dk(nC, GC)
        }), this.view = {
          status: IC,
          dims: wC,
          plan: pC,
          inner: nC,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(kC),
          odConfirmed: this.odConfirmed || 0 !== (IC.baf2RxFlags & lC),
          guide: this.plans.guideOn(),
          throttlePending: null !== cC,
          pendingFlags: this.flags.pendingMask(),
          busy: yC,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (gC || yC.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.sp(this.raw)
        }), 250))
      }
    }
    class fJ {
      constructor(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kJ;
        this.plans = CC, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new NJ, this.redraw = null, this.size = new tJ(FC, zC), this.oneShots = new yJ(zC)
      }
      set(CC) {
        !CC.baf2BatOpen && this.view && MJ(this.view.status.baf2BatAt) === MJ(CC.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(CC), this.sp(CC)
      }
      tap(CC, FC) {
        if (!this.view) return;
        const zC = nJ(this.view.status);
        this.oneShots.tap(CC, (CC => nJ(CC) !== zC), FC) && this.sp(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(CC) {
        this.size.notTaken = CC
      }
      resize(CC) {
        this.view && (this.size.Ii(this.plans, this.view.status.baf2BatAt, CC), this.sp(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.sp(this.view.status)
      }
      subscribe(CC) {
        return this.listeners.subscribe(CC)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      sp(CC) {
        const FC = this.size.shown(CC.baf2BatDims),
          zC = this.oneShots.busyIds();
        this.view = {
          status: CC,
          dims: FC,
          capacity: FG(FC, CC.baf2BatDims) ? CC.baf2BatCapacity : hk(...FC),
          guide: this.plans.guideOn(),
          busy: zC
        }, this.listeners.notify(), zC.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.sp(this.view.status)
        }), 250))
      }
    }
    const UJ = "buildAFactory2Game:";

    function SJ() {
      var CC;
      const FC = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!FC) return null;
      const zC = FC.querySelector(".ExitButton");
      return cG(FC.getBoundingClientRect(), null !== (CC = null === zC || void 0 === zC ? void 0 : zC.getBoundingClientRect()) && void 0 !== CC ? CC : null)
    }
    const PJ = (0, IC.memo)((function(CC) {
      let {
        store: FC
      } = CC;
      const {
        t: zC
      } = (0, Xw.D)(), [wC, cC] = (0, IC.useState)((() => FC.get())), [gC, yC] = (0, IC.useState)((() => performance.now()));
      (0, IC.useEffect)((() => (cC(FC.get()), FC.subscribe((() => {
        cC(FC.get()), yC(performance.now())
      })))), [FC]);
      const {
        alarm: kC,
        boomAt: GC
      } = wC, vC = null !== kC && null !== kC.secs, [pC, nC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        if (!vC) return;
        nC(SJ());
        const CC = setInterval((() => {
          yC(performance.now()), nC(SJ())
        }), 250);
        return () => {
          clearInterval(CC)
        }
      }), [vC]);
      const [MC, NC] = (0, IC.useState)(!1);
      return (0, IC.useEffect)((() => {
        if (GC === -1 / 0) return;
        NC(!0);
        const CC = setTimeout((() => {
          NC(!1)
        }), 1300);
        return () => {
          clearTimeout(CC)
        }
      }), [GC]), (0, Xc.jsxs)(Xc.Fragment, {
        children: [null !== kC && (0, Xc.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: zC(kC.hot ? `${UJ}rxAlarmSiren` : `${UJ}rxAlarmDamaged`, {
            amount: String(kC.damage)
          })
        }), null !== kC && null !== kC.secs && (0, Xc.jsx)("div", {
          className: pC ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== pC && void 0 !== pC ? pC : void 0,
          "aria-live": "assertive",
          children: zC(`${UJ}rxAlarmCountdown`, {
            amount: String((iC = kC.secs, tC = gC - kC.receivedAt, Math.max(1, Math.ceil(iC - tC / 1e3))))
          })
        }), MC && (0, Xc.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var iC, tC
    }));
    class WJ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      hn(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const zC = CC.baf2RxAlarmAt.join(",");
        let IC = this.snapshot.boomAt;
        if (CC.baf2RxAlarmBoom) this.byReactor.delete(zC), IC = FC;
        else if (CC.baf2RxAlarmDamage <= 0) this.byReactor.delete(zC);
        else {
          var wC;
          this.byReactor.set(zC, {
            damage: CC.baf2RxAlarmDamage,
            secs: null !== (wC = CC.baf2RxAlarmSecs) && void 0 !== wC ? wC : null,
            hot: !0 === CC.baf2RxAlarmHot,
            receivedAt: FC
          })
        }
        this.sp(IC)
      }
      retain(CC) {
        let FC = !1;
        for (const zC of [...this.byReactor.keys()]) CC.has(zC) || (this.byReactor.delete(zC), FC = !0);
        FC && this.sp(this.snapshot.boomAt)
      }
      has(CC) {
        return this.byReactor.has(CC)
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      sp(CC) {
        let FC = null;
        for (const zC of this.byReactor.values())(!FC || zC.damage > FC.damage) && (FC = zC);
        this.snapshot = {
          alarm: FC,
          boomAt: CC
        };
        for (const zC of this.listeners) zC()
      }
    }
    const VJ = {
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

    function aJ(CC) {
      return [CC[0], CC[1], CC[2]]
    }

    function HJ(CC) {
      return `${CC[0]},${CC[1]},${CC[2]}`
    }
    class RJ {
      constructor(CC) {
        if (this.plans = CC, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var CC;
            return {
              active: this.glows.flatMap((CC => {
                let {
                  record: FC
                } = CC;
                return FC ? [FC] : []
              })),
              log: [...null !== (CC = this.devLog) && void 0 !== CC ? CC : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var CC;
        return null !== (CC = this.devLog) && void 0 !== CC ? CC : []
      }
      check(CC, FC, zC) {
        const IC = new Set(FC.map((CC => HJ(CC.box.ctrl))));
        for (const gC of pt(this.levels, this.plans.all())) IC.has(HJ(gC.box.ctrl)) && this.show(CC, gC, "on", zC);
        const wC = this.plans.lastFormed();
        if (null === wC || wC.receivedAt <= this.flashedAt) return null;
        this.flashedAt = wC.receivedAt;
        const cC = nt(wC.ctrl, FC);
        return cC && this.show(CC, cC, "formed", zC), cC
      }
      fade(CC, FC) {
        0 !== this.glows.length && (this.glows = this.glows.filter((zC => {
          let {
            mesh: IC,
            glow: wC,
            startMs: cC,
            record: gC
          } = zC;
          const yC = (FC - cC) / VJ[wC].ms;
          return yC >= 1 ? (CC.disposeGameMesh(IC), gC && (gC.endMs = FC), !1) : (CC.setGameMesh(IC, {
            visibility: "formed" === wC ? 1 - yC : Math.sin(Math.PI * yC)
          }), !0)
        })))
      }
      dispose(CC) {
        for (const {
            mesh: zC
          }
          of this.glows) CC.disposeGameMesh(zC);
        this.glows = [], this.levels.clear();
        const FC = "undefined" !== typeof window ? window : null;
        (null === FC || void 0 === FC ? void 0 : FC.baf2Glows) === this.devAccessor && delete FC.baf2Glows
      }
      show(CC, FC, zC, IC) {
        const {
          lo: wC,
          hi: cC
        } = tG(FC.box);
        let gC = null;
        this.devLog && (gC = {
          glow: zC,
          ctrl: aJ(FC.box.ctrl),
          lo: aJ(wC),
          hi: aJ(cC),
          startMs: IC,
          endMs: null
        }, this.devLog.push(gC), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(CC, zC, (0, it.u)(wC, cC, VJ[zC].thick)),
          glow: zC,
          startMs: IC,
          record: gC
        })
      }
      build(CC, FC, zC) {
        const IC = (0, it.o)(CC, zC, {
          rgb: VJ[FC].colour,
          alpha: 1
        });
        return CC.setGameMesh(IC, {
          visibility: 0
        }), IC
      }
    }
    const OJ = 1 / .6,
      bJ = {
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
        blendMode: yk.e.Standard,
        soft: !0
      },
      xJ = {
        ...bJ,
        size: [.25, .4],
        count: 2
      };

    function ZJ(CC) {
      return {
        colours: [CC, CC],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: yk.e.Add,
        soft: !1
      }
    }
    const EJ = ZJ([150, 225, 255]),
      QJ = ZJ([185, 145, 255]),
      DJ = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function uJ(CC) {
      const FC = EF[CC];
      return null === FC.fuelSlot || Iz(FC) ? DJ.includes(CC) ? QJ : EJ : bJ
    }
    const qJ = {
        kind: "smokePuff"
      },
      dJ = [.2, .025, .2];

    function hJ(CC) {
      return TJ(CC, Math.ceil(12 * CC.count * CC.life[1]) + CC.count)
    }

    function TJ(CC, FC) {
      const [
        [zC, IC, wC],
        [cC, gC, yC]
      ] = CC.colours;
      return {
        texture: CC.soft ? qJ : "square_particle",
        capacity: FC,
        minLifeTime: CC.life[0] / OJ,
        maxLifeTime: CC.life[1] / OJ,
        minEmitPower: CC.power[0] * OJ,
        maxEmitPower: CC.power[1] * OJ,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        emitRate: 0,
        gravity: [0, CC.lift * OJ * OJ, 0],
        dir1: [-CC.spread, 1, -CC.spread],
        dir2: [CC.spread, 1, CC.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [zC, IC, wC, CC.alpha],
          maxColor: [cC, gC, yC, CC.alpha]
        }, {
          timeFraction: 1,
          minColor: [zC, IC, wC, 0],
          maxColor: [cC, gC, yC, 0]
        }],
        blendMode: CC.blendMode
      }
    }
    class BJ {
      constructor(CC) {
        this.fixed = CC, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(CC, FC, zC) {
        var IC;
        if (zC === this.lastFrame) return !1;
        this.lastFrame = zC;
        const wC = this.at;
        wC[0] = FC[0] + .5, wC[1] = FC[1] + 1.025, wC[2] = FC[2] + .5;
        const cC = null !== (IC = this.fixed) && void 0 !== IC ? IC : yC() ? xJ : bJ;
        let gC = this.particles.get(cC);
        return gC || (gC = CC.createParticles(hJ(cC), {
          pos: wC,
          half: dJ
        }), this.particles.set(cC, gC)), gC.moveTo(wC), gC.emit(cC.count), !0
      }
      dispose() {
        for (const CC of this.particles.values()) CC.stop();
        this.particles.clear()
      }
    }
    class XJ {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(CC) {
        this.indexed = !0;
        for (const FC of HF) {
          const zC = uJ(FC);
          for (let IC = 1; IC <= 4; IC++) {
            const wC = CC.blockNameToBlockId(`${FC}|meta|rot${IC}|Running`, !0);
            if (null === wC) continue;
            let cC = this.pufferIndexByStyle.get(zC);
            void 0 === cC && (cC = this.pufferList.push(new BJ(zC === bJ ? null : zC)) - 1, this.pufferIndexByStyle.set(zC, cC)), this.pufferIndexById[wC] = cC + 1
          }
        }
      }
      onAfterRender(CC, FC) {
        this.indexed || this.index(CC);
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250) / 1e3;
        this.lastMs = zC, this.frame++, CC.particlesEnabled() ? (this.scan(CC, FC), this.puff(CC, IC)) : this.sources = []
      }
      dispose() {
        for (const CC of this.pufferList) CC.dispose();
        this.sources = [], this.found = []
      }
      scan(CC, FC) {
        0 === this.scanRow && (this.origin = [Math.floor(FC[0]) - 12, Math.floor(FC[1]) - 6, Math.floor(FC[2]) - 12]);
        const zC = Math.min(this.scanRow + 16, 325),
          [IC, wC, cC] = this.origin,
          gC = this.hits;
        gC.length = 0;
        for (let yC = this.scanRow; yC < zC; yC++) {
          const FC = IC + yC % 25,
            zC = wC + Math.floor(yC / 25);
          CC.scanBlocks(FC, zC, cC, FC + 1, zC + 1, cC + 25, this.pufferIndexById, gC)
        }
        for (let yC = 0; yC < gC.length; yC += 4) {
          const CC = gC[yC + 3];
          this.found.push({
            pos: [gC[yC], gC[yC + 1], gC[yC + 2]],
            Vy: CC,
            puffer: this.pufferList[this.pufferIndexById[CC] - 1]
          })
        }
        this.scanRow = zC, 325 === zC && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(CC, FC) {
        const zC = this.sources.length;
        if (0 !== zC) {
          this.budget = Math.min(this.budget + Math.min(zC / 1.2, 12) * FC, 2);
          for (let FC = 0; FC < zC && this.budget >= 1; FC++) {
            const FC = this.sources[this.cursor % zC];
            this.cursor = (this.cursor + 1) % zC, CC.getBlockId(FC.pos[0], FC.pos[1], FC.pos[2]) === FC.Vy && (FC.puffer.puff(CC, FC.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const mJ = {
        ...ZJ([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      LJ = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function lJ(CC) {
      return 0 === CC.spots.length ? 0 : Math.min(1 * CC.level, 4)
    }

    function eJ(CC) {
      return 0 === CC.glass.length ? 0 : Math.min(.75 * CC.level, 3)
    }

    function sJ(CC) {
      return `${CC.ctrl.join(",")}:${CC.rot}:${CC.cu},${CC.cv}:${CC.w},${CC.h},${CC.d}`
    }

    function jJ(CC, FC) {
      const zC = FC.w - 2,
        IC = FC.h - 2,
        wC = FC.d - 2,
        cC = [];
      for (let gC = 0; gC < zC * IC * wC; gC++) {
        const yC = gC % zC,
          kC = Math.floor(gC / zC) % wC,
          GC = Math.floor(gC / (zC * wC));
        if (yC > 0 && yC < zC - 1 && kC > 0 && kC < wC - 1 && GC > 0 && GC < IC - 1) continue;
        const vC = CI(FC, wI(FC, gC)),
          pC = qt(CC, vC);
        if (null !== pC && "Fuel Rod" === Zz(pC))
          for (const FC of LJ) {
            const zC = [vC[0] + FC[0], vC[1] + FC[1], vC[2] + FC[2]];
            YJ(CC, zC) && cC.push(rJ(zC, FC))
          }
      }
      return cC
    }

    function KJ(CC, FC) {
      const {
        lo: zC,
        hi: IC
      } = tG(FC), wC = [];
      for (let cC = zC[0]; cC < IC[0]; cC++)
        for (let FC = zC[1]; FC < IC[1]; FC++) {
          const gC = cC === zC[0] || cC === IC[0] - 1 || FC === zC[1] || FC === IC[1] - 1 ? 1 : Math.max(1, IC[2] - 1 - zC[2]);
          for (let yC = zC[2]; yC < IC[2]; yC += gC) {
            const gC = [cC, FC, yC];
            if (!YJ(CC, gC)) continue;
            const kC = cC === zC[0] ? LJ[1] : cC === IC[0] - 1 ? LJ[0] : yC === zC[2] ? LJ[5] : yC === IC[2] - 1 ? LJ[4] : FC === zC[1] ? LJ[3] : LJ[2];
            wC.push(rJ(gC, kC))
          }
        }
      return wC
    }

    function YJ(CC, FC) {
      const zC = qt(CC, FC);
      return null !== zC && "Reactor Glass" === Zz(zC)
    }

    function rJ(CC, FC) {
      return [
        [CC[0] + .5 + .55 * FC[0], CC[1] + .5 + .55 * FC[1], CC[2] + .5 + .55 * FC[2]],
        [0 === FC[0] ? .4 : .02, 0 === FC[1] ? .4 : .02, 0 === FC[2] ? .4 : .02]
      ]
    }
    class AJ {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(CC, FC, zC, IC) {
        const wC = [],
          cC = new Set;
        for (const GC of FC) {
          var gC, yC, kC;
          const {
            box: FC
          } = GC;
          if ("reactor" !== GC.kind || GC.level <= 0 || (FC.ctrl[0] - zC[0]) ** 2 + (FC.ctrl[1] - zC[1]) ** 2 + (FC.ctrl[2] - zC[2]) ** 2 > 576) continue;
          const vC = sJ(FC);
          cC.add(vC);
          let pC = this.spots.get(vC);
          if ((!pC || IC - pC.at > 3e3) && (pC = {
              at: IC,
              spots: jJ(CC, FC),
              glass: KJ(CC, FC)
            }, this.spots.set(vC, pC)), 0 === pC.spots.length && 0 === pC.glass.length) continue;
          const nC = this.sparking.find((CC => CC.key === vC));
          wC.push({
            key: vC,
            level: GC.level,
            spots: pC.spots,
            glass: pC.glass,
            budget: null !== (gC = null === nC || void 0 === nC ? void 0 : nC.budget) && void 0 !== gC ? gC : 0,
            cursor: null !== (yC = null === nC || void 0 === nC ? void 0 : nC.cursor) && void 0 !== yC ? yC : 0,
            glassBudget: null !== (kC = null === nC || void 0 === nC ? void 0 : nC.glassBudget) && void 0 !== kC ? kC : 0
          })
        }
        for (const GC of this.spots.keys()) cC.has(GC) || this.spots.delete(GC);
        this.sparking = wC
      }
      emit(CC, FC, zC) {
        var IC;
        if (0 === this.sparking.length || !CC.particlesEnabled() || zC === this.lastFrame) return;
        this.lastFrame = zC;
        let wC = 0,
          cC = 0;
        for (const NC of this.sparking) wC += lJ(NC), cC += eJ(NC);
        const gC = wC > 8 ? 8 / wC : 1,
          yC = cC > 6 ? 6 / cC : 1;
        let kC, GC = null,
          vC = null;
        for (const NC of this.sparking) NC.budget = Math.min(NC.budget + lJ(NC) * gC * FC, 2), NC.budget >= 1 && (!GC || NC.budget > GC.budget) && (GC = NC), NC.glassBudget = Math.min(NC.glassBudget + eJ(NC) * yC * FC, 2), NC.glassBudget >= 1 && (!vC || NC.glassBudget > vC.glassBudget) && (vC = NC);
        if (GC) GC.budget--, kC = GC.spots[GC.cursor++ % GC.spots.length];
        else {
          if (!vC) return;
          vC.glassBudget--, kC = vC.glass[Math.floor(Math.random() * vC.glass.length)]
        }
        const [pC, nC] = kC, MC = null !== (IC = this.emitter) && void 0 !== IC ? IC : this.create(CC, pC, nC);
        MC.moveTo(pC, nC), MC.emit(mJ.count)
      }
      dispose() {
        var CC;
        null === (CC = this.emitter) || void 0 === CC || CC.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(CC, FC, zC) {
        const IC = Math.ceil(14 * mJ.count * mJ.life[1]) + mJ.count;
        return this.emitter = CC.createParticles(TJ(mJ, IC), {
          pos: FC,
          half: zC
        }), this.emitter
      }
    }
    const oJ = [2, 3.2],
      Cf = 1 / 3,
      Ff = 1 / .6,
      zf = {
        texture: qJ,
        capacity: Math.ceil(18 * oJ[1]) + 4,
        minLifeTime: oJ[0] / Ff,
        maxLifeTime: oJ[1] / Ff,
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
        blendMode: yk.e.Standard
      };
    class If {
      constructor(CC) {
        this.plans = CC, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new AJ, this.frame = 0, this.outline = new RJ(CC)
      }
      onAfterRender(CC, FC, zC) {
        const IC = performance.now(),
          wC = 0 === this.lastMs ? 0 : Math.min(IC - this.lastMs, 250) / 1e3;
        if (this.lastMs = IC, this.outline.fade(CC, IC), this.puff(CC, wC, zC), this.sparks.emit(CC, wC, this.frame++), IC - this.lastCheckMs < 150) return;
        this.lastCheckMs = IC;
        const cC = this.plans.all().filter((CC => CC.formed && wf(CC.box.ctrl, zC) <= 4096));
        this.plumes = cC.filter((CC => "reactor" === CC.kind && CC.level > 0)).map((CC => ({
          box: CC.box,
          level: CC.level
        }))), this.updateHums(CC, FC, cC, zC), this.sparks.update(CC, cC, zC, IC), this.chimeFormed(CC, FC, cC, IC)
      }
      dispose(CC) {
        var FC;
        this.outline.dispose(CC), null === (FC = this.steam) || void 0 === FC || FC.dispose(), this.steam = null, this.sparks.dispose();
        for (const zC of this.hums.values()) zC.stop();
        this.hums.clear()
      }
      chimeFormed(CC, FC, zC, IC) {
        const wC = this.outline.check(CC, zC, IC);
        wC && CC.playSound(FC, "exp_levelup", .6, 1, {
          iF: [wC.box.ctrl[0] + .5, wC.box.ctrl[1], wC.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(CC, FC, zC) {
        const IC = this.plumes;
        if (0 === IC.length || !CC.particlesEnabled()) return void(this.plumeBudget = 0);
        const wC = IC.reduce(((CC, FC) => CC + 3 * FC.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + wC * FC, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let cC = this.plumeCursor % (wC / 3);
        this.plumeCursor++;
        let gC = IC[0];
        for (const pC of IC) {
          if (cC < pC.level) {
            gC = pC;
            break
          }
          cC -= pC.level
        }
        const {
          lo: yC,
          hi: kC
        } = tG(gC.box);
        if (gf(yC, kC, zC) < 6 && Math.random() > Cf) return;
        const GC = [(yC[0] + kC[0]) / 2, kC[1] + .05, (yC[2] + kC[2]) / 2],
          vC = [(kC[0] - yC[0]) / 2 - .5, .05, (kC[2] - yC[2]) / 2 - .5];
        this.steam ??= CC.createParticles(zf, {
          pos: GC,
          half: vC
        }), this.steam.moveTo(GC, vC), this.steam.emit(1)
      }
      updateHums(CC, FC, zC, IC) {
        const wC = new Map;
        for (const gC of zC) "reactor" === gC.kind && gC.level > 0 && wf(gC.box.ctrl, IC) <= 576 && wC.set(`${cC=gC.box.ctrl,`${cC[0]},${cC[1]},${cC[2]}`}:${gC.level}`, gC);
        var cC;
        for (const [gC, yC] of this.hums) wC.has(gC) || (yC.stop(), this.hums.delete(gC));
        for (const [gC, yC] of wC) {
          if (this.hums.has(gC)) continue;
          const {
            lo: zC,
            hi: IC
          } = tG(yC.box), wC = [(zC[0] + IC[0]) / 2, zC[1], (zC[2] + IC[2]) / 2], cC = CC.playSound(FC, "rocketEngineLoop", .08 + .06 * yC.level, .55, {
            iF: wC,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          cC && this.hums.set(gC, cC)
        }
      }
    }

    function wf(CC, FC) {
      return (CC[0] - FC[0]) ** 2 + (CC[1] - FC[1]) ** 2 + (CC[2] - FC[2]) ** 2
    }

    function gf(CC, FC, zC) {
      const IC = Math.max(CC[0] - zC[0], 0, zC[0] - FC[0]),
        wC = Math.max(CC[2] - zC[2], 0, zC[2] - FC[2]);
      return Math.hypot(IC, zC[1] - FC[1], wC)
    }
    class yf {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      hn(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const IC = [CC.baf2BombAt[0], CC.baf2BombAt[1], CC.baf2BombAt[2]],
          wC = CC.baf2BombR;
        if (CC.baf2BombBoom) {
          const CC = Math.hypot(FC[0] - IC[0], FC[1] - IC[1], FC[2] - IC[2]);
          this.sp({
            fuse: null,
            blast: {
              at: IC,
              r: wC,
              receivedAt: zC,
              distance: CC,
              flash: CC <= 3 * wC
            }
          })
        } else this.sp({
          ...this.snapshot,
          fuse: CC.baf2BombMs > 0 ? {
            at: IC,
            r: wC,
            endsAt: zC + CC.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      sp(CC) {
        this.snapshot = CC;
        for (const FC of this.listeners) FC()
      }
    }

    function kf(CC, FC) {
      return CC.endsAt <= FC ? 0 : Math.ceil((CC.endsAt - FC) / 1e3)
    }
    const Gf = (0, IC.memo)((function(CC) {
      var FC;
      let {
        store: zC
      } = CC;
      const {
        t: wC
      } = (0, Xw.D)(), [cC, gC] = (0, IC.useState)((() => zC.get())), [yC, kC] = (0, IC.useState)((() => performance.now()));
      (0, IC.useEffect)((() => (gC(zC.get()), zC.subscribe((() => {
        gC(zC.get()), kC(performance.now())
      })))), [zC]);
      const {
        fuse: GC,
        blast: vC
      } = cC;
      (0, IC.useEffect)((() => {
        if (!GC) return;
        const CC = setInterval((() => {
          kC(performance.now())
        }), 250);
        return () => {
          clearInterval(CC)
        }
      }), [GC]);
      const [pC, nC] = (0, IC.useState)(!1);
      (0, IC.useEffect)((() => {
        if (null === vC || void 0 === vC || !vC.flash) return;
        nC(!0);
        const CC = setTimeout((() => {
          nC(!1)
        }), 2500);
        return () => {
          clearTimeout(CC)
        }
      }), [vC]);
      const MC = GC ? kf(GC, yC) : 0;
      return (0, Xc.jsxs)(Xc.Fragment, {
        children: [MC > 0 && (0, Xc.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: wC("buildAFactory2Game:bombCountdown", {
            amount: String(MC),
            radius: String(null !== (FC = null === GC || void 0 === GC ? void 0 : GC.r) && void 0 !== FC ? FC : 0)
          })
        }), pC && (0, Xc.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function vf(CC) {
      const FC = Math.min(4, Math.max(1, CC / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * CC / 4)),
        capSpread: Math.min(5 * CC / 8, 24 * FC),
        capThick: 6 * FC,
        stemHalfWidth: 3 * FC,
        puffScale: FC
      }
    }
    class pf {
      constructor() {
        this.held = !1
      }
      hold(CC) {
        CC.getCameraFar() < 1e3 && (CC.setCameraFar(1e3), this.held = !0)
      }
      release(CC) {
        this.held && (this.held = !1, CC.setCameraFar(null))
      }
    }
    const nf = 1 / .6,
      Mf = [.2, .1, .2],
      Nf = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      tf = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: yk.e.Standard,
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
      Jf = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: yk.e.Standard,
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
      ff = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: yk.e.Standard,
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
      Uf = {
        texture: qJ,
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
        blendMode: yk.e.Add
      };
    class Sf {
      constructor(CC) {
        this.store = CC, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new pf, this.timers = []
      }
      onAfterRender(CC, FC) {
        const zC = performance.now(),
          IC = 0 === this.lastMs ? 0 : Math.min(zC - this.lastMs, 250) / 1e3;
        this.lastMs = zC;
        const {
          fuse: wC,
          blast: cC
        } = this.store.get();
        null !== cC && cC !== this.shownBlast && (this.shownBlast = cC, this.startBlast(CC, FC, cC, zC));
        const gC = CC.particlesEnabled();
        null !== wC && wC.endsAt > zC && gC ? this.emitBeacon(CC, wC, IC, zC) : this.beaconBudget = 0, null !== this.cloud && (zC - this.cloud.startMs > 33e3 ? this.disposeCloud(CC) : (this.far.hold(CC), gC && this.emitCloud(CC, IC, zC)))
      }
      dispose(CC) {
        var FC;
        null === (FC = this.beacon) || void 0 === FC || FC.dispose(), this.beacon = null, this.disposeCloud(CC);
        for (const zC of this.timers) clearTimeout(zC);
        this.timers.length = 0
      }
      emitBeacon(CC, FC, zC, IC) {
        const wC = FC.endsAt - IC < 5e3 ? 350 : 1e3,
          cC = .5 + .5 * Math.sin(2 * Math.PI * IC / wC);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * cC * zC, 4), this.beaconBudget < 1) return;
        const gC = Math.floor(this.beaconBudget);
        this.beaconBudget -= gC;
        const [yC, kC, GC] = FC.at, vC = [yC + .5, kC + 1.1, GC + .5];
        this.beacon ??= CC.createParticles(Uf, {
          pos: vC,
          half: Mf
        }), this.beacon.moveTo(vC), this.beacon.emit(gC)
      }
      startBlast(CC, FC, zC, IC) {
        var wC;
        null === (wC = this.beacon) || void 0 === wC || wC.dispose(), this.beacon = null, this.disposeCloud(CC);
        const cC = (0, ck.isMobile)() ? .5 : 1;
        this.streams = [tf, Jf, ff].map((CC => {
          const FC = Math.round(CC.count * cC);
          return {
            spec: CC,
            particles: null,
            rate: FC / ((CC.toMs - CC.fromMs) / 1e3),
            budget: 0,
            left: FC
          }
        })), this.cloud = {
          blast: zC,
          startMs: IC
        };
        const gC = Math.max(.25, 1 - zC.distance / (6 * zC.r)),
          yC = zC.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [zC, IC, wC] of Nf) Wf(CC, FC, zC, gC * IC, wC)
        }), yC))
      }
      emitCloud(CC, FC, zC) {
        const {
          blast: IC,
          startMs: wC
        } = this.cloud, cC = zC - wC, [gC, yC, kC] = IC.at, GC = vf(IC.r);
        for (const vC of this.streams) {
          const {
            spec: zC
          } = vC;
          if (vC.left <= 0 || cC < zC.fromMs) continue;
          vC.budget += vC.rate * FC;
          const wC = Math.min(Math.floor(vC.budget), vC.left);
          if (wC < 1) continue;
          vC.budget -= wC, vC.left -= wC;
          const pC = vC.particles ??= this.createStream(CC, zC, IC);
          if (zC === tf) {
            const CC = GC.stemHalfWidth;
            pC.moveTo([gC, yC + 1, kC], [CC, 1, CC])
          } else if (zC === Jf) {
            const CC = GC.capSpread * Math.min(1, (cC - zC.fromMs) / 3e3),
              FC = Math.sqrt(Math.random()),
              IC = 2 * Math.random() * Math.PI,
              wC = Math.cos(IC) * FC,
              vC = Math.sin(IC) * FC,
              nC = gC + wC * CC,
              MC = kC + vC * CC,
              NC = GC.capThick,
              iC = yC + GC.capHeight + NC * (1 - FC * FC) * 2;
            pC.setDirections([.7 * wC, .05, .7 * vC], [wC, .2, vC]), pC.moveTo([nC, iC, MC], [NC, NC, NC])
          } else {
            this.ringAngle += 2.39996;
            const CC = Math.cos(this.ringAngle),
              FC = Math.sin(this.ringAngle);
            pC.setDirections([CC, .05, FC], [CC, .1, FC]), pC.moveTo([gC + 2 * CC, yC + .5, kC + 2 * FC], [0, .5, 0])
          }
          pC.emit(wC)
        }
      }
      createStream(CC, FC, zC) {
        const {
          r: IC
        } = zC, wC = Math.max(FC.life[0], IC / 25), cC = FC === ff ? [.9 * wC, wC] : FC.life, gC = vf(IC), yC = FC === ff ? 1 : gC.puffScale, kC = {
          texture: qJ,
          capacity: FC.count + 4,
          minLifeTime: cC[0] / nf,
          maxLifeTime: cC[1] / nf,
          minSize: FC.size[0] * yC,
          maxSize: FC.size[1] * yC,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, FC.gravity * nf * nf, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: FC.from[0],
            maxColor: FC.from[1]
          }, {
            timeFraction: .6,
            minColor: Pf(FC.from[0], FC.to[0]),
            maxColor: Pf(FC.from[1], FC.to[1])
          }, {
            timeFraction: 1,
            minColor: FC.to[0],
            maxColor: FC.to[1]
          }],
          blendMode: FC.blend
        };
        if (FC === tf) {
          const CC = gC.capHeight / ((cC[0] + cC[1]) / 2);
          kC.minEmitPower = .9 * CC * nf, kC.maxEmitPower = 1.05 * CC * nf, kC.dir1 = [-.1, 1, -.1], kC.dir2 = [.1, 1, .1]
        } else FC === Jf ? (kC.minEmitPower = 1.2, kC.maxEmitPower = 2, kC.dir1 = [-1, .05, -1], kC.dir2 = [1, .2, 1]) : (kC.minEmitPower = 39.583333333333336, kC.maxEmitPower = 41.66666666666667, kC.dir1 = [1, 0, 0], kC.dir2 = [1, 0, 0]);
        return CC.createParticles(kC, {
          pos: zC.at
        })
      }
      disposeCloud(CC) {
        for (const zC of this.streams) {
          var FC;
          null === (FC = zC.particles) || void 0 === FC || FC.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(CC)
      }
    }

    function Pf(CC, FC) {
      return [(CC[0] + FC[0]) / 2, (CC[1] + FC[1]) / 2, (CC[2] + FC[2]) / 2, .75 * CC[3]]
    }

    function Wf(CC, FC, zC, IC, wC) {
      try {
        CC.playSound(FC, zC, IC, wC)
      } catch (cC) {
        console.error(cC)
      }
    }
    const Vf = {
        capacity: 720,
        perS: 100
      },
      af = {
        capacity: 320,
        perS: 44
      };

    function Hf(CC) {
      return CC ? af : Vf
    }
    class Rf {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(CC, FC) {
        this.zone = {
          centre: [...CC.centre],
          r: CC.r,
          band: CC.band ? [CC.band[0], CC.band[1]] : void 0
        }, this.endsAt = FC
      }
      stop() {
        this.zone = null
      }
      hn(CC, FC) {
        const {
          baf2FalloutMs: zC,
          baf2FalloutAt: IC,
          baf2FalloutR: wC,
          baf2FalloutY: cC
        } = CC;
        zC > 0 && IC && void 0 !== wC ? this.start({
          centre: IC,
          r: wC,
          band: cC
        }, FC + zC) : this.stop()
      }
      perS(CC, FC, zC) {
        const IC = this.zone;
        if (!IC) return 0;
        const wC = this.endsAt - CC;
        return wC <= 0 ? (this.zone = null, 0) : IC.band && (FC[1] < IC.band[0] || FC[1] > IC.band[1]) || Math.hypot(FC[0] - IC.centre[0], FC[2] - IC.centre[2]) > IC.r ? 0 : zC.perS * Math.min(1, wC / 5e3)
      }
    }
    const Of = [5, 7],
      bf = [24, 8, 24],
      xf = .5,
      Zf = 1 / .6,
      Ef = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Qf {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ck.isMobile)();
        this.state = new Rf, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = Hf(CC)
      }
      startFallout(CC, FC) {
        this.state.start(CC, FC)
      }
      stopFallout() {
        this.state.stop()
      }
      hn(CC) {
        this.state.hn(CC, performance.now())
      }
      onAfterRender(CC, FC) {
        var zC;
        const IC = performance.now(),
          wC = 0 === this.lastMs ? 0 : Math.min(IC - this.lastMs, 250) / 1e3;
        this.lastMs = IC;
        const cC = this.state.perS(IC, FC, this.tier);
        if (cC <= 0 || !CC.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + cC * wC, cC / 4);
        const gC = Math.floor(this.budget);
        if (gC < 1) return;
        this.budget -= gC;
        const yC = this.at;
        yC[0] = FC[0], yC[1] = FC[1] + 12, yC[2] = FC[2];
        const kC = null !== (zC = this.systems) && void 0 !== zC ? zC : this.create(CC, yC),
          GC = this.amounts;
        GC[0] = 0, GC[1] = 0;
        for (let vC = 0; vC < gC; vC++) GC[Math.random() < .3 ? 1 : 0]++;
        for (let vC = 0; vC < kC.length; vC++) GC[vC] > 0 && (kC[vC].moveTo(yC, bf), kC[vC].emit(GC[vC]))
      }
      dispose() {
        for (const FC of null !== (CC = this.systems) && void 0 !== CC ? CC : []) {
          var CC;
          FC.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(CC, FC) {
        return this.systems = Ef.map((zC => {
          let {
            rgba: [IC, wC, cC, gC],
            share: yC
          } = zC;
          const kC = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * yC),
            minLifeTime: Of[0] / Zf,
            maxLifeTime: Of[1] / Zf,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [xf, -1, xf],
            colorGradients: [{
              timeFraction: 0,
              minColor: [IC, wC, cC, 0]
            }, {
              timeFraction: .15,
              minColor: [IC, wC, cC, gC]
            }, {
              timeFraction: .8,
              minColor: [IC, wC, cC, gC]
            }, {
              timeFraction: 1,
              minColor: [IC, wC, cC, 0]
            }],
            blendMode: yk.e.Standard
          };
          return CC.createParticles(kC, {
            pos: FC,
            half: bf
          })
        })), this.systems
      }
    }
    const Df = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function uf(CC) {
      const FC = /\|rot(\d)/.exec(CC);
      return Df[FC ? Number(FC[1]) : 1]
    }

    function qf(CC, FC, zC) {
      if ("Chest" !== FC) return !1;
      const IC = CC.split("|")[0];
      if (!Gz(IC) || 0 === EF[IC].outputSlots.length) return !1;
      const wC = uf(CC);
      return zC[0] === wC[0] && zC[1] === wC[1] && zC[2] === wC[2]
    }
    var df = zC(462),
      hf = zC(66167);
    const Tf = new Set(df.j);

    function Bf(CC) {
      if (-2 !== CC.count) return null;
      const FC = FF(CC.item);
      return null !== FC && Tf.has(FC) ? FC : null
    }

    function Xf(CC) {
      const {
        width: FC,
        height: zC
      } = (0, hf.b)(CC).hitBoxDimensions;
      return .55 / Math.max(FC, zC)
    }

    function mf(CC, FC, zC) {
      if (!zC) return !1;
      const IC = CC[0] + .5 - FC[0],
        wC = CC[1] + .5 - FC[1],
        cC = CC[2] + .5 - FC[2];
      return IC * IC + wC * wC + cC * cC <= 576
    }

    function Lf(CC, FC) {
      return Math.atan2(CC[0], CC[2]) + Math.PI + FC
    }

    function lf(CC, FC) {
      const zC = 2 * Math.PI;
      return (CC + zC * FC / 1e4) % zC
    }
    class ef {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = CC, this.now = FC, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = CC.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(CC, FC) {
        if (0 === this.farms.size) return;
        const zC = this.now(),
          IC = Number.isNaN(this.frameMs) ? 0 : Math.min(zC - this.frameMs, 100);
        this.frameMs = zC, zC - this.checkedMs >= 1e3 && (this.checkedMs = zC, this.check(CC, FC));
        for (const wC of this.farms.values()) wC.shown && wC.running && null !== wC.model && IC > 0 && (wC.spin = lf(wC.spin, IC), wC.model.setPose(wC.feet, Lf(wC.front, wC.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const CC of this.farms.values()) this.drop(CC);
        this.farms.clear()
      }
      sync() {
        const CC = new Set;
        for (const FC of this.labels.list()) {
          const zC = Bf(FC);
          if (null === zC) continue;
          CC.add(FC.key);
          const IC = this.farms.get(FC.key);
          if ((null === IC || void 0 === IC ? void 0 : IC.mob) === zC) continue;
          IC && this.drop(IC);
          const [wC, cC, gC] = FC.pos;
          this.farms.set(FC.key, {
            pos: FC.pos,
            feet: [wC + .5, cC + 1, gC + .5],
            mob: zC,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [FC, zC] of this.farms) CC.has(FC) || (this.drop(zC), this.farms.delete(FC));
        this.checkedMs = -1 / 0
      }
      check(CC, FC) {
        for (const zC of this.farms.values()) {
          const [IC, wC, cC] = zC.pos, gC = qt(CC, zC.pos);
          null !== gC && Zz(gC) === jC && mf(zC.pos, FC, "Air" === qt(CC, [IC, wC + 1, cC])) ? (zC.running = gC.endsWith("|Running"), zC.front = uf(gC), null === zC.model && (zC.model = CC.createMobModel(zC.mob, Xf(zC.mob)), null === zC.model) || (zC.model.setPose(zC.feet, Lf(zC.front, zC.spin)), zC.shown || (zC.model.setVisible(!0), zC.shown = !0))) : (zC.shown && null !== zC.model && zC.model.setVisible(!1), zC.shown = !1)
        }
      }
      drop(CC) {
        var FC;
        null === (FC = CC.model) || void 0 === FC || FC.dispose(), CC.model = null, CC.shown = !1
      }
    }
    class sf {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(CC) {
        var FC;
        this.island = CC.baf2ColIsland, this.islandSite = (FC = CC.baf2ColSite) && 8 === FC.length ? {
          spawnXZ: [FC[0], FC[1]],
          coreXZ: [FC[2], FC[3]],
          minXZ: [FC[4], FC[5]],
          maxXZ: [FC[6], FC[7]]
        } : null, this.views = CC.baf2ColList.map((CC => ({
          entry: JF(CC)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(CC) {
        this.status = CC, this.emit()
      }
      onOpen(CC) {
        this.openHeld = CC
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
        return this.views.map((CC => CC.entry))
      }
      entryAtRoot(CC) {
        var FC;
        return null === (FC = this.views.find((FC => {
          let {
            entry: zC
          } = FC;
          return zC.focus[0] === CC[0] && zC.focus[1] === CC[1] + 1 && zC.focus[2] === CC[2]
        }))) || void 0 === FC ? void 0 : FC.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(CC, FC) {
        return VG(this.entries(), CC, FC)
      }
      lookSource() {
        return {
          handles: CC => iI(CC) >= 0 || tI(CC),
          line: (CC, FC) => this.lookLine(CC, FC),
          version: () => this.beamsVersion
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const CC of this.listeners) CC()
      }
    }
    const jf = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((CC => CC / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((CC => [CC, CC + 1, CC + 2, CC, CC + 2, CC + 3]))
    };

    function Kf(CC, FC, zC, IC, wC, cC, gC) {
      let yC = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const kC = Math.cos(yC),
        GC = Math.sin(yC),
        vC = CC.positions.length / 3,
        {
          positions: pC,
          indices: nC
        } = jf;
      for (let MC = 0; MC < pC.length; MC += 3) {
        const yC = pC[MC] * wC,
          vC = pC[MC + 2] * gC;
        CC.positions.push(FC + yC * kC + vC * GC, zC + pC[MC + 1] * cC, IC - yC * GC + vC * kC)
      }
      for (const MC of nC) CC.indices.push(vC + MC)
    }

    function Yf(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return FC < 1 ? {
        rgb: CC,
        alpha: FC
      } : {
        rgb: CC,
        alpha: 1,
        opaque: !0
      }
    }
    class rf {
      constructor(CC, FC) {
        this.style = CC, this.perSource = FC, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(CC) {
        this.sources = CC, 0 === CC.length && (this.budget = 0)
      }
      tn(CC, FC, zC) {
        const IC = this.sources.length;
        if (0 !== IC) {
          var wC, cC;
          this.budget = Math.min(this.budget + (wC = IC, cC = this.perSource, Math.min(wC * cC, LG) * FC), 2);
          for (let FC = 0; FC < IC && this.budget >= 1; FC++) {
            const FC = this.sources[this.cursor % IC];
            this.cursor = (this.cursor + 1) % IC;
            if (!(Math.max(Math.abs(FC.x - zC[0]), Math.abs(FC.y - zC[1]), Math.abs(FC.z - zC[2])) > 32)) return this.puff(CC, FC), void this.budget--
          }
        }
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.dispose(), this.particles = null, this.sources = []
      }
      puff(CC, FC) {
        let {
          x: zC,
          y: IC,
          z: wC,
          h: cC,
          faces: gC
        } = FC;
        const yC = Af(zC, IC, wC, cC, gC),
          {
            style: kC
          } = this,
          GC = this.particles ??= CC.createParticles(TJ(kC, Math.ceil(kC.count * LG * kC.life[1]) + 4), yC);
        GC.moveTo(yC.pos, yC.half);
        const [vC, pC, nC] = yC.out, MC = kC.spread;
        GC.setDirections([vC - MC, .6 + pC, nC - MC], [vC + MC, 1 + pC, nC + MC]), GC.emit(kC.count)
      }
    }

    function Af(CC, FC, zC, IC, wC) {
      const [cC, gC, yC] = wC[Math.floor(Math.random() * wC.length)], kC = .04, GC = (CC, FC, zC) => CC > 0 ? FC + zC + kC : CC < 0 ? FC - kC : FC + .1, vC = (CC, FC, zC) => CC > 0 ? FC + zC + kC : CC < 0 ? FC - kC : FC + zC - .1, pC = [GC(cC, CC, 1), GC(gC, FC, IC), GC(yC, zC, 1)], nC = [vC(cC, CC, 1), vC(gC, FC, IC), vC(yC, zC, 1)];
      return {
        pos: [(pC[0] + nC[0]) / 2, (pC[1] + nC[1]) / 2, (pC[2] + nC[2]) / 2],
        half: [(nC[0] - pC[0]) / 2, (nC[1] - pC[1]) / 2, (nC[2] - pC[2]) / 2],
        out: [cC, gC, yC]
      }
    }
    const of = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class CU {
      constructor() {
        this.green = new rf(eG.green, XG), this.pink = new rf(eG.pink, mG), this.colliders = [], this.lastMs = 0
      }
      setSources(CC) {
        this.colliders = CC;
        const FC = [],
          zC = [];
        for (const IC of CC) {
          const [CC, wC, cC] = IC.focus;
          FC.push({
            x: CC,
            y: wC - 1,
            z: cC,
            h: 2,
            faces: of
          });
          for (let FC = 0; FC < 4; FC++) {
            if (!IC.live[FC]) continue;
            const [CC, wC, cC] = UI(IC.focus, FC, GI.LASER_D), [gC, , yC] = fI[FC], kC = of.filter((CC => CC[0] !== gC || CC[2] !== yC || 0 !== CC[1]));
            zC.push({
              x: CC,
              y: wC,
              z: cC,
              h: 1,
              faces: kC
            })
          }
        }
        this.green.setSources(FC), this.pink.setSources(zC)
      }
      onAfterRender(CC) {
        const FC = performance.now(),
          zC = 0 === this.lastMs ? 0 : Math.min(FC - this.lastMs, 250) / 1e3;
        if (this.lastMs = FC, 0 === this.colliders.length || !CC.particlesEnabled()) return;
        const IC = CC.getCameraPosition();
        this.green.tn(CC, zC, IC), this.pink.tn(CC, zC, IC)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const FU = 1.04,
      zU = Yf([1, 120 / 255, 220 / 255]),
      IU = Yf([1, .25, .25], .35);
    class wU {
      constructor(CC) {
        this.store = CC, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new CU
      }
      onAfterRender(CC) {
        this.store.version() !== this.builtVersion && this.rebuild(CC);
        const FC = performance.now();
        for (const zC of this.beams) {
          const IC = 1 + .35 * Math.sin(FC / 700 * Math.PI * 2 + zC.phase);
          CC.setGameMesh(zC.mesh, {
            scale: [zC.alongX ? 1 : IC, IC, zC.alongX ? IC : 1]
          })
        }
        this.glow.onAfterRender(CC)
      }
      dispose(CC) {
        this.clear(CC), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(CC) {
        this.clear(CC), this.builtVersion = this.store.version();
        const FC = [];
        for (const {
            entry: zC
          }
          of this.store.colliders()) zC.on && zC.live.some(Boolean) && (this.addBeams(CC, zC), FC.push(zC)), zC.blockers.length > 0 && this.addMarkers(CC, zC);
        this.glow.setSources(FC)
      }
      addBeams(CC, FC) {
        const [zC, IC, wC] = FC.focus, cC = BG - .25, gC = (.25 + BG) / 2;
        for (let yC = 0; yC < 4; yC++) {
          if (!FC.live[yC]) continue;
          const [kC, , GC] = fI[yC], vC = 0 !== kC, pC = {
            positions: [],
            indices: []
          };
          Kf(pC, 0, 0, 0, vC ? cC : .2, .2, vC ? .2 : cC);
          const nC = [zC + .5 + kC * gC, IC + .5, wC + .5 + GC * gC],
            MC = CC.createGameMesh(pC, zU, nC);
          this.meshes.push(MC), this.beams.push({
            mesh: MC,
            alongX: vC,
            phase: yC * Math.PI / 2
          })
        }
      }
      addMarkers(CC, FC) {
        const zC = FC.blockers[0],
          IC = {
            positions: [],
            indices: []
          };
        for (const [wC, cC, gC] of FC.blockers) Kf(IC, wC - zC[0] + .5, cC - zC[1] + .5, gC - zC[2] + .5, FU, FU, FU);
        this.meshes.push(CC.createGameMesh(IC, IU, zC))
      }
      clear(CC) {
        for (const FC of this.meshes) CC.disposeGameMesh(FC);
        this.meshes = [], this.beams = []
      }
    }
    const cU = [.56, .83, 1],
      gU = [1, .73, .08],
      yU = [1, .25, .25],
      kU = [.85, .85, .85],
      GU = [.3, .45, .6];

    function vU(CC, FC, zC, IC) {
      let wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        cC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const gC = wC / 2,
        yC = wC + cC;
      for (const kC of [-gC, gC])
        for (const wC of [-gC, gC]) Kf(CC, FC, zC + kC, IC + wC, yC, cC, cC), Kf(CC, FC + kC, zC, IC + wC, cC, yC, cC), Kf(CC, FC + kC, zC + wC, IC, cC, cC, yC)
    }

    function pU(CC) {
      return FC => CC.isBlockInLoadedChunk(FC[0], FC[1], FC[2]) && 0 === CC.getBlockId(FC[0], FC[1], FC[2])
    }

    function nU(CC) {
      return CC.map((CC => {
        let {
          free: FC,
          blocked: zC,
          gaps: IC,
          supports: wC
        } = CC;
        return `${FC.join(";")}|${zC.join(";")}|${IC.join(";")}|${wC.join(";")}`
      })).join("/")
    }

    function MU(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        wC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const cC = FC[0],
        gC = {
          positions: [],
          indices: []
        };
      for (const [yC, kC, GC] of FC) vU(gC, yC - cC[0] + .5, kC - cC[1] + .5, GC - cC[2] + .5, IC, wC);
      return CC.createGameMesh(gC, zC, cC)
    }
    class NU {
      constructor(CC) {
        this.store = CC, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(CC, FC, zC) {
        var IC;
        const wC = null === (IC = CC.Zq(FC)) || void 0 === IC ? void 0 : IC.name;
        if (wC !== pI && wC !== vI) return void("" !== this.shownKey && this.show(CC, "", []));
        const cC = performance.now();
        if (cC - this.lastCheckMs >= 200 && (this.lastCheckMs = cC, wC === pI ? this.check(CC, zC) : this.preview(CC, zC)), this.pulses.length > 0) {
          const FC = 1 + .12 * Math.sin(cC / 1e3 * 1.25 * Math.PI * 2),
            zC = [FC, FC, FC];
          for (const IC of this.pulses) CC.setGameMesh(IC, {
            scale: zC
          })
        }
      }
      dispose(CC) {
        this.clear(CC), this.shownKey = ""
      }
      check(CC, FC) {
        const zC = pU(CC),
          IC = [];
        for (const {
            entry: cC
          }
          of this.store.colliders()) {
          cC.focus.every(((CC, zC) => Math.abs(CC + .5 - FC[zC]) <= GI.GHOST_REACH)) && IC.push(hG(cC, zC))
        }
        const wC = nU(IC);
        wC !== this.shownKey && this.show(CC, wC, IC)
      }
      preview(CC, FC) {
        const zC = CC.getTargetedBlock(),
          IC = zC ? [zC.Nx[0], zC.Nx[1], zC.Nx[2]] : null,
          wC = null !== IC && IC.every(((CC, zC) => Math.abs(CC + .5 - FC[zC]) <= 8)),
          cC = this.store.site(),
          gC = wC && cC ? TG(IC, pU(CC), cC) : null,
          yC = gC ? [gC.spots] : [],
          kC = gC ? `preview ${IC.join(",")}|${gC.fits}|${nU(yC)}` : "";
        var GC, vC;
        kC !== this.shownKey && this.show(CC, kC, yC, null !== (GC = null === gC || void 0 === gC ? void 0 : gC.column) && void 0 !== GC ? GC : [], null === (vC = null === gC || void 0 === gC ? void 0 : gC.fits) || void 0 === vC || vC)
      }
      show(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          wC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(CC), this.shownKey = FC, IC.length > 0 && this.meshes.push(MU(CC, IC, Yf(wC ? kU : yU)));
        for (const {
            free: cC,
            blocked: gC,
            gaps: yC,
            supports: kC
          }
          of zC) {
          for (const [FC, zC, IC] of cC) {
            const wC = {
              positions: [],
              indices: []
            };
            vU(wC, 0, 0, 0);
            const cC = CC.createGameMesh(wC, Yf(cU), [FC + .5, zC + .5, IC + .5]);
            this.meshes.push(cC), this.pulses.push(cC)
          }
          gC.length > 0 && this.meshes.push(MU(CC, gC, Yf(gU))), yC.length > 0 && this.meshes.push(MU(CC, yC, Yf(yU), 1.06, .07)), kC.length > 0 && this.meshes.push(MU(CC, kC, Yf(GU)))
        }
      }
      clear(CC) {
        for (const FC of this.meshes) CC.disposeGameMesh(FC);
        this.meshes = [], this.pulses = []
      }
    }
    class iU {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(CC) {
        if (!CC.baf2TermOpen) return !1;
        CC.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [FC, zC] of CC.baf2TermItems) zC > 0 ? this.stored.set(FC, zC) : this.stored.delete(FC);
        if (CC.baf2TermHeld && (this.held = new Map(CC.baf2TermHeld)), this.pending = this.pending.filter((FC => FC.seq > CC.baf2TermAcked)), this.silos = CC.baf2TermSilos, this.readOnly = CC.baf2TermReadOnly, this.pocket = !0 === CC.baf2TermPocket, CC.baf2TermReset) this.resort();
        else {
          const CC = new Set(this.order);
          for (const FC of this.stored.keys()) CC.has(FC) || this.order.push(FC)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((CC, FC) => this.amount(FC) - this.amount(CC) || CC.localeCompare(FC))), this.changed()
      }
      take(CC, FC) {
        const zC = NF(CC, this.amount(FC));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: FC,
          amount: zC,
          put: !1
        }), this.recents = [FC, ...this.recents.filter((CC => CC !== FC))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: CC,
          baf2TerminalItem: FC
        }
      }
      put(CC, FC) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: FC,
          amount: NF(CC, this.heldAmount(FC)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: CC,
          baf2TerminalItem: FC
        }
      }
      putAll() {
        this.seq++;
        for (const CC of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: CC,
          amount: this.heldAmount(CC),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(CC) {
        var FC;
        let zC = null !== (FC = this.stored.get(CC)) && void 0 !== FC ? FC : 0;
        for (const IC of this.pending) IC.item === CC && (zC += IC.put ? IC.amount : -IC.amount);
        return Math.max(0, zC)
      }
      heldAmount(CC) {
        var FC;
        let zC = null !== (FC = this.held.get(CC)) && void 0 !== FC ? FC : 0;
        for (const IC of this.pending) IC.put && IC.item === CC && (zC -= IC.amount);
        return Math.max(0, zC)
      }
      heldItems() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((FC => FC === CC || this.heldAmount(FC) > 0))
      }
      items() {
        return this.order.filter((CC => this.amount(CC) > 0))
      }
      recent() {
        return this.recents.filter((CC => this.amount(CC) > 0))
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
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      changed() {
        this.version++;
        for (const CC of this.listeners) CC()
      }
    }
    var tU = zC(66169);
    const JU = {
      isBlock: CC => void 0 !== xC.h[CC],
      harvestType: CC => {
        var FC;
        return null === (FC = xC.h[CC]) || void 0 === FC ? void 0 : FC.harvestType
      },
      harvestLevel: CC => {
        var FC;
        return null === (FC = xC.h[CC]) || void 0 === FC ? void 0 : FC.harvestLevel
      },
      dropsNothing: CC => {
        var FC;
        return null === (null === (FC = xC.h[CC]) || void 0 === FC ? void 0 : FC.drops)
      },
      displayName: CC => {
        var FC;
        return null === (FC = fy.g[CC]) || void 0 === FC ? void 0 : FC.displayName
      },
      description: CC => {
        var FC;
        return null === (FC = fy.g[CC]) || void 0 === FC ? void 0 : FC.description
      },
      harvests: CC => {
        var FC;
        return null === (FC = fy.g[CC]) || void 0 === FC ? void 0 : FC.harvests
      },
      level: CC => {
        var FC;
        return null === (FC = fy.g[CC]) || void 0 === FC ? void 0 : FC.level
      }
    };

    function fU(CC) {
      return LI(JU, CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC)
    }

    function UU(CC, FC) {
      return jI(JU, CC, FC)
    }
    const SU = "buildAFactory2Game:";

    function PU(CC, FC, zC) {
      const IC = Qz(CC);
      if (null === IC) return null;
      const wC = `${SU}lookPortMode_${IC}`,
        cC = rI(FC);
      if (cC && zC) return {
        mode: null,
        detail: wC,
        next: `${SU}lookWrenchPickUp`,
        nextState: null
      };
      const gC = Dz(CC),
        yC = null === gC ? null : Qz(gC);
      return null === yC ? {
        mode: null,
        detail: wC,
        next: null,
        nextState: null
      } : {
        mode: null,
        detail: wC,
        next: cC ? `${SU}lookWrenchNext` : `${SU}lookPortWrench`,
        nextState: `${SU}lookPortState_${yC}`
      }
    }
    const WU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function VU(CC) {
      return CC.endsWith(" Ore")
    }

    function aU(CC, FC) {
      for (const [zC, IC, wC] of WU) {
        const cC = FC(CC[0] + zC, CC[1] + IC, CC[2] + wC);
        if (void 0 === cC || null !== cC && !VU(cC)) return !1
      }
      return !0
    }
    const HU = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      RU = [],
      OU = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: HU,
        plan: null,
        atomic: RU
      },
      bU = "buildAFactory2Game:",
      xU = new Set(["Splitter", "Sorting Gate"]),
      ZU = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class EU {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = CC, this.planAt = FC, this.tierOf = zC, this.Vy = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = OU, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(CC, FC, zC) {
        var IC, wC, cC;
        let gC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const yC = null !== (IC = null === (wC = CC.Zq(FC)) || void 0 === wC ? void 0 : wC.name) && void 0 !== IC ? IC : null,
          kC = CC.isPlayerCrouching(FC),
          GC = 0 === zC ? null : this.resolve(CC, zC),
          vC = null !== GC && null !== gC && xU.has(GC.rootName) && DU(CC, gC),
          pC = this.updatePlan(0 === zC ? null : gC),
          nC = this.tierOf(),
          MC = null === gC ? null : (0, tU.h)(zC),
          NC = null !== MC && null !== gC && (0, tU.i)(hU(CC), gC[0], gC[1], gC[2], MC),
          iC = this.readAfloat(CC, zC, gC);
        if (zC === this.Vy && NC === this.missesMaker && iC === this.afloat && yC === this.held && kC === this.crouching && vC === this.express && nC === this.tier && !pC && (!this.targetsLive || !this.liveMoved(gC))) return;
        this.Vy = zC, this.missesMaker = NC, this.afloat = iC, this.held = yC, this.crouching = kC, this.express = vC;
        const tC = vC && GC ? uU(GC) : null !== GC && NC && null !== MC ? this.besideMaker(GC, zC, MC) : null !== GC && iC ? this.hanging(GC) : null !== (cC = null === GC || void 0 === GC ? void 0 : GC.info) && void 0 !== cC ? cC : null;
        this.tier = nC;
        const JC = GC && tC ? dU(GC.rootName, yC) : null;
        this.targetsLive = !0 === (null === GC || void 0 === GC ? void 0 : GC.live) && null !== gC;
        let fC = null;
        this.targetsLive && GC && gC && this.live && (this.livePos[0] = gC[0], this.livePos[1] = gC[1], this.livePos[2] = gC[2], this.liveVersion = this.live.version(), fC = this.live.line(GC.rootName, gC));
        const UC = null === tC ? HU : XU(CC.blockIdToBlockName(zC), yC, kC),
          SC = this.plan,
          PC = GC && tC ? this.rowsOf(GC.rootName, nC) : RU,
          WC = this.snapshot;
        if (!(null === tC ? !WC.visible : WC.visible && tC === WC.info && (VC = JC, aC = WC.tool, VC === aC || null !== VC && null !== aC && VC.key === aC.key && VC.held === aC.held && VC.needed === aC.needed) && qU(fC, WC.live) && mU(UC, WC.wrench) && ot(SC, WC.plan) && PC === WC.atomic)) {
          var VC, aC;
          this.snapshot = null === tC ? {
            ...WC,
            visible: !1
          } : {
            info: tC,
            visible: !0,
            tool: JC,
            live: fC,
            wrench: UC,
            plan: SC,
            atomic: PC
          };
          for (const CC of this.listeners) CC()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = OU, this.Vy = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(CC, FC, zC) {
        if (null === zC || 0 === FC || !yC() || !VU(this.resolve(CC, FC).rootName)) return !1;
        const IC = `${zC[0]},${zC[1]},${zC[2]},${FC}`,
          wC = performance.now();
        return IC === this.afloatKey && wC - this.afloatAt < TU ? this.afloat : (this.afloatKey = IC, this.afloatAt = wC, aU(zC, ((FC, zC, IC) => BU(CC, FC, zC, IC))))
      }
      liveMoved(CC) {
        var FC;
        const {
          livePos: zC
        } = this;
        return null === CC || CC[0] !== zC[0] || CC[1] !== zC[1] || CC[2] !== zC[2] || (null === (FC = this.live) || void 0 === FC ? void 0 : FC.version()) !== this.liveVersion
      }
      updatePlan(CC) {
        const FC = null === CC ? "" : CC.join(","),
          zC = performance.now();
        if (FC === this.planPos && zC - this.planMs < 250) return !1;
        this.planPos = FC, this.planMs = zC;
        const IC = null === CC ? null : this.planAt([CC[0], CC[1], CC[2]]),
          wC = !ot(IC, this.plan);
        return this.plan = IC, wC
      }
      besideMaker(CC, FC, zC) {
        let {
          info: IC
        } = CC;
        if (null === IC) return null;
        let wC = this.besideMakerById.get(FC);
        if (void 0 === wC) {
          const CC = "cryo" === zC ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          wC = {
            ...IC,
            detail: `${bU}${CC}`,
            detailItem: null
          }, this.besideMakerById.set(FC, wC)
        }
        return wC
      }
      hanging(CC) {
        let {
          info: FC,
          rootName: zC
        } = CC;
        if (null === FC) return null;
        let IC = this.afloatByRoot.get(zC);
        return void 0 === IC && (IC = {
          ...FC,
          detail: `${bU}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(zC, IC)), IC
      }
      rowsOf(CC, FC) {
        if (null === FC) return RU;
        const zC = `${CC}|${FC}`;
        let IC = this.rowsByKey.get(zC);
        if (void 0 === IC) {
          const wC = yg(CC, FC);
          IC = wC.length > 0 ? wC : RU, this.rowsByKey.set(zC, IC)
        }
        return IC
      }
      resolve(CC, FC) {
        const {
          rootId: zC,
          rootName: IC
        } = CC.getMetaInfo(FC), wC = (0, Nz.l)(IC) ? FC : zC;
        let cC = this.byRootId.get(wC);
        const gC = yC();
        if (void 0 === cC || cC.nuclear !== gC) {
          var kC;
          const zC = fU(IC, CC.blockIdToBlockName(FC));
          cC = {
            info: zC,
            rootName: IC,
            live: null !== zC && !0 === (null === (kC = this.live) || void 0 === kC ? void 0 : kC.handles(IC)),
            nuclear: gC
          }, this.byRootId.set(wC, cC)
        }
        return cC
      }
    }

    function QU(CC, FC, zC) {
      var IC;
      const wC = FF(null === (IC = FC.at(zC)) || void 0 === IC ? void 0 : IC.item);
      if (null === wC) return {
        key: `${bU}lookFarmEmpty`
      };
      return {
        key: CC.blockIdToBlockName(CC.getBlockId(zC[0], zC[1], zC[2])).endsWith("|Running") ? `${bU}lookFarmRunning` : `${bU}lookFarmWaiting`,
        keys: {
          mob: CF(wC)
        }
      }
    }

    function DU(CC, FC) {
      return ZU.some((zC => {
        let [IC, wC] = zC;
        const cC = CC.getBlockId(FC[0] + IC, FC[1], FC[2] + wC);
        return 0 !== cC && "Express Belt" === CC.getMetaInfo(cC).rootName
      }))
    }

    function uU(CC) {
      return null === CC.info ? null : (CC.express ??= {
        ...CC.info,
        detail: `${bU}lookKeepsUpExpress`,
        detailItem: null
      }, CC.express)
    }

    function qU(CC, FC) {
      return CC === FC || null !== CC && null !== FC && CC.key === FC.key && JSON.stringify([CC.params, CC.keys]) === JSON.stringify([FC.params, FC.keys])
    }

    function dU(CC, FC) {
      var zC, IC;
      const wC = xC.h[CC];
      if (!CC.endsWith(" Ore") || "rock" !== (null === wC || void 0 === wC ? void 0 : wC.harvestType) || 0 === wC.harvestLevel) return null;
      const cC = null !== (zC = wC.harvestLevel) && void 0 !== zC ? zC : 0,
        gC = FC ? fy.g[FC] : void 0;
      if ("rock" === (null === gC || void 0 === gC ? void 0 : gC.harvests) && (null !== (IC = gC.level) && void 0 !== IC ? IC : 0) >= cC) return null;
      const yC = uI(JU, cC);
      if (null === yC) return null;
      const kC = (0, Pc.d)(yC),
        GC = /^[AEIOU]/.test(yC) ? "An" : "";
      return "rock" === (null === gC || void 0 === gC ? void 0 : gC.harvests) && FC ? {
        key: `${bU}lookToolTooWeak${GC}`,
        held: (0, Pc.d)(FC),
        needed: kC
      } : {
        key: yC === DI[0] ? `${bU}lookNeedAnyPickaxe` : `${bU}lookNeedPickaxe${GC}`,
        held: null,
        needed: kC
      }
    }

    function hU(CC) {
      return (FC, zC, IC) => CC.getBlockId(FC, zC, IC)
    }
    const TU = 500;

    function BU(CC, FC, zC, IC) {
      if (!CC.isBlockInLoadedChunk(FC, zC, IC)) return;
      const wC = CC.getBlockId(FC, zC, IC);
      return 0 === wC ? null : CC.getMetaInfo(wC).rootName
    }

    function XU(CC, FC, zC) {
      const IC = PU(CC, FC, zC);
      if (null !== IC) return IC;
      const wC = Mw(CC, FC, zC);
      return null === wC.mode && null === wC.next ? HU : wC
    }

    function mU(CC, FC) {
      return CC.mode === FC.mode && CC.detail === FC.detail && CC.next === FC.next && CC.nextState === FC.nextState
    }
    var LU = zC(7477);
    const lU = (0, IC.memo)((function(CC) {
        var FC, zC;
        let {
          store: wC
        } = CC;
        const {
          t: cC
        } = (0, Xw.D)(), [gC, yC] = (0, IC.useState)(null), {
          top: kC
        } = (0, LU.cb)(gC), [GC, vC] = (0, IC.useState)((() => wC.get()));
        (0, IC.useEffect)((() => (vC(wC.get()), wC.subscribe((() => {
          vC(wC.get())
        })))), [wC]);
        const pC = null !== GC.info;
        (0, IC.useEffect)((() => {
          if (null === kC || !pC) return;
          const CC = document.documentElement;
          return CC.style.setProperty("--baf2-look-target-top", `${kC}px`), () => {
            CC.style.removeProperty("--baf2-look-target-top")
          }
        }), [kC, pC]);
        const {
          isTouchScreen: nC
        } = (0, Zw.q)(["isTouchScreen"]), MC = (0, Qw.l)().length > 0, {
          info: NC,
          tool: iC,
          live: tC,
          wrench: JC,
          atomic: fC
        } = GC, UC = GC.visible && !MC;
        if (null === NC) return null;
        const SC = null !== JC.detail ? cC(JC.detail) : null !== (FC = GC.plan) && void 0 !== FC && FC.ctrl ? cC("buildAFactory2Game:lookPlanCtrl") : null !== NC.detail ? cC(NC.detail, null === NC.detailItem ? void 0 : {
          item: cC(NC.detailItem)
        }) : null;
        return (0, Xc.jsxs)("div", {
          ref: yC,
          className: qw()("Baf2LookTarget", {
            Visible: UC
          }),
          style: null === kC ? void 0 : {
            top: kC
          },
          "aria-hidden": !UC,
          children: [(0, Xc.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: cC(NC.name)
          }), null !== GC.plan && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cC(GC.plan.key, {
              kind: cC(GC.plan.kindKey),
              w: String(GC.plan.w),
              h: String(GC.plan.h),
              d: String(GC.plan.d),
              count: String(GC.plan.count)
            })
          }), void 0 !== (null === (zC = GC.plan) || void 0 === zC ? void 0 : zC.why) && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: cC(GC.plan.why)
          }), null !== JC.mode && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cC(JC.mode)
          }), null !== iC ? (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: cC(iC.key, {
              item: cC(iC.needed),
              held: null === iC.held ? "" : cC(iC.held)
            })
          }) : null !== tC ? (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cC(tC.key, sG(cC, tC))
          }) : null !== SC && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: SC
          }), fC.length > 0 && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cC("buildAFactory2Game:lookAtomicRecipes", {
              list: fC.map((CC => {
                let {
                  output: FC,
                  inputs: zC
                } = CC;
                const IC = zC.length > 1 ? ` ${cC("buildAFactory2Game:recipeMore",{count:String(zC.length-1)})}` : "";
                return `${cC((0,Pc.d)(zC[0]))}${IC} \u2192 ${cC((0,Pc.d)(FC))}`
              })).join(", ")
            })
          }), null !== JC.next && (0, Xc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: cC(JC.next, {
              state: null === JC.nextState ? "" : cC(JC.nextState),
              use: cC(nC ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      eU = [],
      sU = [
        [0, -1, 0]
      ];

    function jU(CC) {
      const FC = [CC];
      for (let zC = 1; zC <= 4; zC++) zC > 1 && FC.push(`${CC}|meta|rot${zC}`), FC.push(`${CC}|meta|rot${zC}|Running`);
      return FC
    }

    function KU(CC, FC) {
      return [Math.floor(CC[0] / FC), Math.floor(CC[1] / FC), Math.floor(CC[2] / FC)]
    }

    function YU(CC, FC, zC) {
      return `${CC},${FC},${zC}`
    }

    function rU(CC) {
      const FC = CC.split("|")[0];
      if (!Gz(FC)) return eU;
      const zC = EF[FC];
      if (Cz(zC)) return sU;
      const IC = uf(CC);
      return Fz(zC) ? [
        [-IC[0], -IC[1], -IC[2]]
      ] : dw(zC) ? hw([0, 0, 0], IC) : eU
    }

    function AU(CC, FC) {
      const zC = new Set,
        IC = [];
      for (const {
          pos: wC,
          offsets: cC
        }
        of CC)
        for (const [CC, gC, yC] of cC) {
          const cC = KU([wC[0] + CC, wC[1] + gC, wC[2] + yC], FC),
            kC = YU(...cC);
          zC.has(kC) || (zC.add(kC), IC.push(cC))
        }
      return IC
    }

    function oU(CC, FC) {
      const zC = new Set,
        IC = [];
      for (const {
          pos: wC,
          offsets: cC
        }
        of CC)
        for (const [CC, gC, yC] of cC) {
          const cC = wC[0] + CC,
            kC = wC[1] + gC,
            GC = wC[2] + yC,
            vC = `${cC},${kC},${GC}`;
          zC.has(vC) || (zC.add(vC), FC(cC, kC, GC) && IC.push([cC, kC, GC]))
        }
      return IC
    }
    const CS = [.5, .5, .5],
      FS = [.2, .8, .3],
      zS = [.45, 1, .5];
    class IS {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(CC) {
        this.indexed = !0;
        for (const FC of HF)
          for (const zC of jU(FC)) {
            const FC = CC.blockNameToBlockId(zC, !0),
              IC = rU(zC);
            null !== FC && IC.length > 0 && (this.offsetsList.push(IC), this.offsetsIndexById[FC] = this.offsetsList.length)
          }
      }
      onAfterRender(CC, FC) {
        this.indexed || this.index(CC);
        const zC = performance.now();
        if (zC - this.lastCheckMs < 100) return;
        this.lastCheckMs = zC, this.checks++;
        const IC = Nt.j.yn,
          [wC, cC, gC] = KU(FC, IC);
        let yC = !1;
        const kC = [];
        let GC = 0;
        for (let vC = wC - 2; vC <= wC + 2; vC++)
          for (let FC = cC - 1; FC <= cC + 1; FC++)
            for (let wC = gC - 2; wC <= gC + 2; wC++) {
              const cC = GC++,
                gC = YU(vC, FC, wC),
                pC = CC.getChunkVersion(vC, FC, wC);
              let nC = this.chunks.get(gC);
              null !== pC ? (nC || (nC = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(gC, nC)), nC.seenAt = this.checks, nC.checkedVersion !== pC && (nC.checkedVersion = pC, yC = !0), nC.scannedVersion !== pC && zC - nC.scannedAt >= 500 && kC.push({
                slot: cC,
                entry: nC,
                origin: [vC * IC, FC * IC, wC * IC]
              })) : (yC ||= void 0 !== nC, this.chunks.delete(gC))
            }
        this.scanDue(CC, kC) && (yC = !0);
        for (const [vC, pC] of this.chunks) pC.seenAt !== this.checks && (yC ||= pC.machines.length > 0, this.chunks.delete(vC));
        for (const vC of this.chunks.values())
          for (const [FC, zC, IC] of vC.cellChunks)(Math.abs(FC - wC) > 2 || Math.abs(zC - cC) > 1 || Math.abs(IC - gC) > 2) && this.watchCellChunk(CC, FC, zC, IC) && (yC = !0);
        for (const [vC, pC] of this.cellChunks) pC.seenAt !== this.checks && this.cellChunks.delete(vC);
        yC && this.refresh(CC)
      }
      dispose(CC) {
        this.clearMeshes(CC), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(CC, FC) {
        const zC = Math.max(FC.findIndex((CC => {
          let {
            slot: FC
          } = CC;
          return FC >= this.scanFrom
        })), 0);
        let IC = 96;
        for (let wC = 0; wC < FC.length; wC++) {
          const {
            slot: cC,
            entry: gC,
            origin: yC
          } = FC[(zC + wC) % FC.length];
          if (IC -= this.scan(CC, gC, yC), IC <= 0) {
            this.scanFrom = cC + 1;
            break
          }
        }
        return FC.length > 0
      }
      scan(CC, FC, zC) {
        let [IC, wC, cC] = zC;
        const gC = Nt.j.yn,
          yC = this.hits;
        yC.length = 0;
        const kC = CC.scanBlocks(IC, wC, cC, IC + gC, wC + gC, cC + gC, this.offsetsIndexById, yC),
          GC = [];
        for (let vC = 0; vC < yC.length; vC += 4) GC.push({
          pos: [yC[vC], yC[vC + 1], yC[vC + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[yC[vC + 3]] - 1]
        });
        return FC.machines = GC, FC.cellChunks = AU(GC, gC), FC.scannedVersion = FC.checkedVersion, FC.scannedAt = performance.now(), Math.max(kC, 1)
      }
      watchCellChunk(CC, FC, zC, IC) {
        const wC = YU(FC, zC, IC),
          cC = CC.getChunkVersion(FC, zC, IC),
          gC = this.cellChunks.get(wC);
        return null === cC ? this.cellChunks.delete(wC) : (null === gC || void 0 === gC ? void 0 : gC.version) === cC ? (gC.seenAt = this.checks, !1) : (this.cellChunks.set(wC, {
          version: cC,
          seenAt: this.checks
        }), !0)
      }
      refresh(CC) {
        const FC = oU([...this.chunks.values()].flatMap((CC => CC.machines)), ((FC, zC, IC) => CC.isBlockInLoadedChunk(FC, zC, IC) && 0 === CC.getBlockId(FC, zC, IC))),
          zC = FC.join(";");
        zC !== this.shownKey && (this.shownKey = zC, this.clearMeshes(CC), FC.length > 0 && (this.meshes = [this.build(CC, FC, !1), this.build(CC, FC, !0)]))
      }
      build(CC, FC, zC) {
        const IC = FC[0],
          wC = [],
          cC = [];
        for (const [gC, yC, kC] of FC)(0, it.f)(wC, cC, [gC - IC[0] + .5, yC - IC[1] + .5, kC - IC[2] + .5], CS, zC);
        return CC.createGameMesh({
          positions: wC,
          indices: cC
        }, {
          rgb: zC ? zS : FS,
          alpha: .4
        }, IC)
      }
      clearMeshes(CC) {
        for (const FC of this.meshes) CC.disposeGameMesh(FC);
        this.meshes = []
      }
    }
    const wS = 1 / .6,
      cS = 200,
      gS = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      yS = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      kS = 2 * Math.PI / 3;

    function GS(CC) {
      const [FC, zC] = CC.colours;
      return {
        texture: "square_particle",
        capacity: 400,
        minLifeTime: CC.life[0] / wS,
        maxLifeTime: CC.life[1] / wS,
        minSize: CC.size[0],
        maxSize: CC.size[1],
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        colorGradients: [{
          timeFraction: 0,
          minColor: [FC[0], FC[1], FC[2], 1],
          maxColor: [zC[0], zC[1], zC[2], 1]
        }, {
          timeFraction: 1,
          minColor: [FC[0], FC[1], FC[2], 0],
          maxColor: [zC[0], zC[1], zC[2], 0]
        }],
        blendMode: yk.e.Add
      }
    }
    class vS {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : gS;
        this.style = CC, this.particles = null, this.points = new Float32Array(800), this.budget = cS, this.lastMs = 0
      }
      static blade() {
        return new vS(yS)
      }
      hn(CC, FC) {
        const zC = Math.min(FC.arcStruck, FC.arcPoints.length);
        this.draw(CC, [FC.arcFrom, ...FC.arcPoints], FC.arcPoints.slice(0, zC))
      }
      onBlade(CC, FC) {
        const [zC, IC, wC] = FC.bladeCentre, [cC, gC] = FC.bladeFacing, yC = zC - 1.5 * cC, kC = wC - 1.5 * gC, GC = Math.atan2(gC, cC), vC = [];
        for (let pC = 0; pC <= 8; pC++) {
          const CC = GC - kS / 2 + kS * pC / 8;
          vC.push([yC + 2.5 * Math.cos(CC), IC, kC + 2.5 * Math.sin(CC)])
        }
        this.draw(CC, vC, FC.bladeStruck)
      }
      dispose() {
        var CC;
        null === (CC = this.particles) || void 0 === CC || CC.stop(), this.particles = null
      }
      draw(CC, FC, zC) {
        if (!CC.particlesEnabled() || FC.length < 2) return;
        const IC = performance.now();
        this.budget = Math.min(cS, this.budget + (IC - this.lastMs) / 1e3 * cS), this.lastMs = IC;
        const wC = [];
        let cC = 0,
          gC = FC[0];
        for (const JC of FC.slice(1)) {
          const CC = Math.min(48, Math.round(Math.hypot(JC[0] - gC[0], JC[1] - gC[1], JC[2] - gC[2]) * this.style.perBlock));
          wC.push([gC, JC, CC]), cC += CC, gC = JC
        }
        const yC = zC.length;
        cC += 10 * yC;
        const kC = cC > this.budget ? this.budget / cC : 1;
        if (0 === cC || kC * cC < 1) return;
        const GC = FC[0],
          [vC, pC, nC] = GC,
          MC = this.points;
        let NC = 0;
        const iC = (CC, FC, zC, IC) => {
          const wC = 4 * NC;
          MC[wC] = CC - vC, MC[wC + 1] = FC - pC, MC[wC + 2] = zC - nC, MC[wC + 3] = IC, NC++
        };
        wC.forEach(((CC, FC) => {
          let [zC, IC, wC] = CC;
          const cC = Math.min(Math.floor(wC * kC), cS - NC),
            gC = Math.hypot(IC[0] - zC[0], IC[1] - zC[1], IC[2] - zC[2]),
            yC = 0 === FC && gC > 0 ? Math.min(.5, .1 * gC) / gC : 0;
          for (let kC = 0; kC < cC; kC++) {
            const CC = yC + (kC + .5) / cC * (1 - yC);
            iC(zC[0] + (IC[0] - zC[0]) * CC, zC[1] + (IC[1] - zC[1]) * CC, zC[2] + (IC[2] - zC[2]) * CC, .15)
          }
        }));
        const tC = Math.floor(10 * kC);
        for (let JC = 0; JC < yC; JC++) {
          const [CC, FC, IC] = zC[JC];
          for (let zC = 0; zC < tC && NC < cS; zC++) iC(CC, FC, IC, 2.5)
        }
        this.budget -= NC, this.particles ??= CC.createParticles(GS(this.style), {
          pos: GC
        }), this.particles.emitPoints(GC, MC, NC)
      }
    }
    const pS = new Set(["Sky Spring"]);

    function nS(CC) {
      const FC = CC.split("|")[0];
      return void 0 !== cz[FC] || pS.has(FC)
    }

    function MS(CC, FC, zC) {
      const IC = CC.split("|")[0];
      return "Air" !== FC || zC || !nS(IC) ? null : CC
    }

    function NS(CC, FC) {
      const zC = CC.split("|")[0];
      return aC(zC) && FC !== tw && "Sky Pack" !== FC ? zC : null
    }
    class iS {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(CC) {
        const FC = CC - this.lastTapAt >= 300;
        return this.lastTapAt = CC, FC
      }
    }
    class tS {
      constructor() {
        this.presses = new iS, this.predicted = null
      }
      tap(CC, FC) {
        const zC = this.presses.isNewPress(FC);
        return zC && (this.predicted = {
          station: CC,
          at: FC
        }), zC
      }
      consumeServerOpen(CC, FC) {
        const zC = this.predicted;
        return !(null === zC || zC.station !== CC || FC - zC.at > 2e3) && (this.predicted = null, !0)
      }
    }

    function JS(CC, FC, zC) {
      return !rI(FC) || zC ? null : kw(CC)
    }
    class fS {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(CC, FC) {
        return CC && (this.thrustAt = FC), FC - this.thrustAt < 200
      }
    }
    const US = [.1, .05, .1],
      SS = {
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
        blendMode: yk.e.OneOne
      };
    class PS {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new fS, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      hn(CC, FC) {
        for (const [zC, IC] of FC.baf2JetFlames) CC.isLocalPlayer(zC) || (IC ? this.lit.add(zC) : this.lit.delete(zC))
      }
      onAfterRender(CC, FC) {
        const zC = performance.now(),
          IC = this.hold.lit(this.selfThrusting(CC, FC), zC);
        for (const [wC, cC] of this.flames)(wC === FC ? IC : this.lit.has(wC)) || this.setEmitting(cC, !1), wC === FC || CC.getPositionView(wC) ? !cC.emitting && zC - cC.offAt >= 1300 && (cC.particles.stop(), this.flames.delete(wC)) : (cC.particles.dispose(), this.flames.delete(wC), this.lit.delete(wC));
        IC && this.draw(CC, FC, FC);
        for (const wC of this.lit) this.draw(CC, FC, wC)
      }
      dispose() {
        for (const CC of this.flames.values()) CC.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(CC, FC) {
        var zC;
        const IC = CC.getLocalPlayerMovement();
        return !!IC && (null !== (wC = {
          option: null !== (zC = CC.getClientOption(FC, "jumpHoldThrust")) && void 0 !== zC ? zC : null,
          jumping: IC.jumpHeld,
          onGround: IC.onGround,
          alive: CC.isAlive(FC)
        }).option && wC.option.maxUpSpeed >= 0 && wC.jumping && !wC.onGround && wC.alive);
        var wC
      }
      draw(CC, FC, zC) {
        var IC, wC;
        const cC = this.pos;
        if (!CC.readDrawnPosition(zC, cC)) return;
        const gC = CC.readDrawnPosition(FC, this.camera) ? this.camera : cC;
        if (!((cC[0] - gC[0]) ** 2 + (cC[1] - gC[1]) ** 2 + (cC[2] - gC[2]) ** 2 < 1600) || !CC.particlesEnabled()) {
          const CC = this.flames.get(zC);
          return void(CC && this.setEmitting(CC, !1))
        }
        const yC = null !== (IC = this.flames.get(zC)) && void 0 !== IC ? IC : this.create(CC, zC, cC),
          kC = null !== (wC = CC.getDrawnHeading(zC)) && void 0 !== wC ? wC : 0,
          GC = this.at;
        GC[0] = cC[0] - .35 * Math.sin(kC), GC[1] = cC[1] + 1.05, GC[2] = cC[2] - .35 * Math.cos(kC), yC.particles.moveTo(GC), this.setEmitting(yC, !0)
      }
      setEmitting(CC, FC) {
        CC.emitting !== FC && (CC.emitting = FC, FC || (CC.offAt = performance.now()), CC.particles.setEmitRate(FC ? 60 : 0))
      }
      create(CC, FC, zC) {
        const IC = {
          particles: CC.createParticles(SS, {
            pos: zC,
            half: US
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(FC, IC), IC
      }
    }

    function WS(CC, FC) {
      let {
        baf2RouteCells: zC,
        baf2RouteInto: IC
      } = FC;
      0 !== zC.length && IC ? CC.setRouteChevrons({
        cells: zC.map(((CC, FC) => {
          const [wC, , cC] = DC(zC, IC, FC);
          return {
            pos: CC,
            way: [wC, cC]
          }
        })),
        colour: "#ffd640",
        alpha: .8
      }) : CC.setRouteChevrons(null)
    }

    function VS(CC, FC) {
      const [zC, IC, wC] = CC.map(Math.floor);
      if (!HS(FC(zC, IC, wC))) return null;
      for (const [cC, gC] of [
          [1, 0],
          [0, 1]
        ]) {
        const CC = FC(zC + cC, IC, wC + gC),
          yC = FC(zC - cC, IC, wC - gC);
        if (aS(yC) && HS(CC)) return [cC, 0, gC];
        if (aS(CC) && HS(yC)) return [0 - cC, 0, 0 - gC]
      }
      return null
    }

    function aS(CC) {
      return "Reactor Frame" === cI("reactor", CC)
    }

    function HS(CC) {
      return Tz("reactor", CC) && !aS(CC) && (CC.startsWith("Reactor Glass") || CC.startsWith("Reactor Port"))
    }
    const RS = "baf2Goal";
    class OS {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [jw.k.subscribe("setDirectionArrow", (CC => {
          let {
            id: FC,
            position: zC
          } = CC;
          FC === RS && (this.goal = zC, this.checkedAt = -1 / 0)
        })), jw.k.subscribe("clearDirectionArrow", (CC => {
          let {
            id: FC
          } = CC;
          null !== FC && FC !== RS || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const CC of this.subs) jw.k.unsubscribe(CC)
      }
      sideOf(CC, FC, zC, IC) {
        const wC = this.goal;
        if (!wC) return 0;
        zC - this.checkedAt > 1e3 && (this.checkedAt = zC, this.open = VS(wC, ((FC, zC, IC) => CC.blockIdToBlockName(CC.getBlockId(FC, zC, IC)))));
        const cC = this.open;
        if (!cC) return 0;
        const gC = IC(wC);
        if (Math.abs(gC.x - FC.x) > .05 || Math.abs(gC.y - FC.y) > .05) return 0;
        const yC = IC([wC[0] + cC[0], wC[1], wC[2] + cC[2]]).x - gC.x;
        return Math.abs(yC) < .3 ? 0 : yC > 0 ? 1 : -1
      }
    }
    class bS {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new OS, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.zi = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.KU = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((CC => {
          for (const FC of CC) FC.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(FC.target, FC.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.zi || this.clear()
        }, window.addEventListener("resize", this.KU)
      }
      onAfterRender(CC, FC) {
        var zC;
        this.api = CC, this.project = null !== (zC = null === FC || void 0 === FC ? void 0 : FC.projectWorldPosToScreenPos) && void 0 !== zC ? zC : null, this.queued || this.zi || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.zi = !0;
        for (const CC of this.moved.keys()) CC.style.transform = "";
        this.moved.clear();
        for (const CC of this.sideLabels.keys()) CC.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.KU)
      }
      clear() {
        for (const cC of this.moved.keys()) cC.isConnected || this.moved.delete(cC);
        for (const cC of this.sideLabels.keys()) cC.isConnected || this.sideLabels.delete(cC);
        if (0 === this.arrows.length) return;
        const CC = performance.now(),
          FC = CC - this.refreshedAt > 1e3;
        FC && (this.refreshedAt = CC, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const zC = this.trackerBox(),
          IC = this.barsBox(),
          wC = this.toastBox(FC);
        (zC || IC || wC) && FC && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let cC = 0; cC < this.arrows.length; cC++) {
          const FC = this.arrows[cC];
          this.labelOffsets.set(FC, this.runLabelAside(FC, CC));
          const gC = (zC ? this.shiftLeftOf(FC, zC) : 0) || this.shiftOnScreen(FC),
            yC = Math.min(IC ? this.liftAbove(FC, IC, gC) : 0, wC ? this.liftAbove(FC, wC, gC) : 0),
            kC = this.moved.get(FC);
          if (0 !== gC || 0 !== yC) {
            const CC = 0 === yC ? `translateX(${gC}px)` : `translate(${gC}px, ${yC}px)`;
            kC !== CC && (FC.style.transform = CC, this.moved.set(FC, CC))
          } else void 0 !== kC && (FC.style.transform = "", this.moved.delete(FC))
        }
      }
      trackerBox() {
        var CC, FC;
        const zC = null !== (CC = this.tracker) && void 0 !== CC && CC.isConnected ? this.tracker : null !== (FC = this.trackers[0]) && void 0 !== FC ? FC : null;
        if (zC !== this.tracker && this.watch(zC), this.boxStale && zC) {
          var IC, wC, cC;
          this.boxStale = !1;
          const CC = zC.closest(".NoRoom") ? null : zC.getBoundingClientRect(),
            FC = CC && CC.width > 0 ? null === (IC = this.hud) || void 0 === IC ? void 0 : IC.getBoundingClientRect() : void 0,
            gC = CC && FC ? Math.max(CC.top, FC.top) : null !== (wC = null === CC || void 0 === CC ? void 0 : CC.top) && void 0 !== wC ? wC : 0,
            yC = CC && FC ? Math.min(CC.bottom, FC.bottom) : null !== (cC = null === CC || void 0 === CC ? void 0 : CC.bottom) && void 0 !== cC ? cC : 0;
          this.box = CC && CC.width > 0 && yC > gC ? {
            left: CC.left,
            top: gC,
            right: CC.right,
            bottom: yC
          } : null
        }
        return zC ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var CC;
          this.barsStale = !1;
          const FC = null === (CC = this.statBars[0]) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
          this.bars = FC && FC.width > 0 && FC.height > 0 ? {
            left: FC.left,
            top: FC.top,
            right: FC.right,
            bottom: FC.bottom
          } : null
        }
        return this.bars
      }
      toastBox(CC) {
        var FC;
        const zC = null !== (FC = this.toasts[0]) && void 0 !== FC ? FC : null;
        if (zC !== this.toastEl || CC && zC) {
          this.toastEl = zC;
          const CC = null === zC || void 0 === zC ? void 0 : zC.getBoundingClientRect();
          this.toast = CC && CC.width > 0 && CC.height > 0 ? {
            left: CC.left,
            top: CC.top,
            right: CC.right,
            bottom: CC.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(CC, FC, zC) {
        var IC;
        const wC = this.anchorOf(CC);
        if (!wC) return 0;
        const cC = wC.x + zC + (null !== (IC = this.labelOffsets.get(CC)) && void 0 !== IC ? IC : 0),
          {
            halfWidth: gC,
            labelled: yC
          } = this.extentOf(CC),
          kC = wC.y + this.em * (yC ? 6.2 : 3);
        return kC < FC.top - 6 || cC + gC < FC.left - 6 || cC - gC > FC.right + 6 ? 0 : FC.top - 6 - kC
      }
      watch(CC) {
        var FC, zC;
        this.tracker && this.sizes.unobserve(this.tracker), null === (FC = this.hud) || void 0 === FC || FC.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = CC, this.hud = null !== (zC = null === CC || void 0 === CC ? void 0 : CC.closest(".Baf2QuestHud")) && void 0 !== zC ? zC : null, this.box = null, this.boxStale = !0, CC && this.sizes.observe(CC), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(CC, FC) {
        var zC;
        const IC = this.anchorOf(CC);
        if (!IC) return 0;
        const {
          y: wC
        } = IC, cC = IC.x + (null !== (zC = this.labelOffsets.get(CC)) && void 0 !== zC ? zC : 0), gC = this.em, {
          halfWidth: yC,
          labelled: kC
        } = this.extentOf(CC), GC = wC - gC, vC = cC + yC;
        return wC + gC * (kC ? 6.2 : 3) < FC.top || GC > FC.bottom || vC < FC.left - 6 || cC - yC > FC.right ? 0 : Math.max(FC.left - 6 - vC, 6 - (cC - yC))
      }
      shiftOnScreen(CC) {
        var FC;
        const zC = this.anchorOf(CC);
        if (!zC) return 0;
        const {
          halfWidth: IC
        } = this.extentOf(CC), wC = zC.x + (null !== (FC = this.labelOffsets.get(CC)) && void 0 !== FC ? FC : 0), cC = wC + IC - (this.innerWidth - 6);
        return cC > 0 ? -cC : Math.max(0, 6 - (wC - IC))
      }
      runLabelAside(CC, FC) {
        var zC;
        let IC = null;
        for (let gC = 0; gC < CC.children.length; gC++) CC.children[gC].classList.contains("DirectionArrowLabel") && (IC = CC.children[gC]);
        if (!IC) return 0;
        const wC = CC.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(CC) : null,
          cC = (wC && this.api ? this.side.sideOf(this.api, {
            x: wC.x / this.innerWidth * 100,
            y: wC.y / this.innerHeight * 100
          }, FC, this.project) : 0) * this.halfWidthOf(IC);
        return cC !== (null !== (zC = this.sideLabels.get(IC)) && void 0 !== zC ? zC : 0) && (IC.style.transform = 0 === cC ? "" : `translateX(-50%) translateX(${cC}px)`, 0 === cC ? this.sideLabels.delete(IC) : this.sideLabels.set(IC, cC)), cC
      }
      extentOf(CC) {
        let FC = this.em,
          zC = !1;
        for (let IC = 0; IC < CC.children.length; IC++) {
          const wC = CC.children[IC],
            cC = wC.classList.contains("DirectionArrowLabel");
          zC ||= cC, (cC || wC.classList.contains("DirectionArrowDistance")) && (FC = Math.max(FC, this.halfWidthOf(wC)))
        }
        return {
          halfWidth: FC,
          labelled: zC
        }
      }
      halfWidthOf(CC) {
        let FC = this.halfWidths.get(CC);
        return void 0 === FC && (FC = CC.offsetWidth / 2, this.halfWidths.set(CC, FC), this.sizes.observe(CC), this.labels.add(CC)), FC
      }
      forgetGoneLabels() {
        for (const CC of this.labels) CC.isConnected || (this.sizes.unobserve(CC), this.halfWidths.delete(CC), this.labels.delete(CC))
      }
      anchorOf(CC) {
        const FC = CC.style.translate,
          zC = this.anchors.get(CC);
        if (zC && zC.translate === FC && zC.innerWidth === this.innerWidth && zC.innerHeight === this.innerHeight) return zC;
        const IC = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(FC);
        if (!IC) return null;
        const wC = {
          translate: FC,
          x: parseFloat(IC[1]) / 100 * this.innerWidth,
          y: parseFloat(IC[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(CC, wC), wC
      }
    }
    const xS = "Baf2ArrowText";

    function ZS() {
      const CC = document.documentElement;
      return CC.classList.add(xS), () => {
        CC.classList.remove(xS)
      }
    }

    function ES(CC, FC) {
      const zC = CC.rows.find((CC => CC.current));
      return EC(CC.tutorial) && null !== zC && void 0 !== zC && zC.item && yc(zC) && OC(zC.item).includes(FC) ? zC.item : null
    }
    const QS = new class {
      constructor(CC) {
        this.select = CC, this.picks = new Map
      }
      open(CC, FC, zC) {
        const IC = ES(FC, CC);
        null !== IC && this.Ii(CC, IC, zC)
      }
      follow(CC, FC) {
        if (yC())
          for (const [zC, {
              item: IC,
              had: wC
            }] of this.picks) {
            const cC = ES(CC, zC);
            cC !== IC && (null !== cC && FC(IC) > wC ? this.Ii(zC, cC, FC) : this.picks.delete(zC))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Ii(CC, FC, zC) {
        this.picks.set(CC, {
          item: FC,
          had: zC(FC)
        }), this.select(CC, FC)
      }
    }(Kw.m);

    function DS(CC) {
      return FC => {
        let zC = 0;
        for (const IC of CC.getInventoryItems())(null === IC || void 0 === IC ? void 0 : IC.name) === FC && (zC += null === IC.amount ? 1 : Math.max(IC.amount, 0));
        return zC
      }
    }

    function uS(CC, FC, zC, IC) {
      var wC;
      CC.getClientOption(FC, "canCraft") && "inventory" !== (null === (wC = Qw.f.topDialog()) || void 0 === wC ? void 0 : wC.menu) && (QS.open(zC, IC.get(), DS(CC)), Qw.f.toggleDialog("inventory", zC))
    }

    function qS(CC, FC, zC, IC, wC) {
      "Workbench" === IC.split("|")[0] && CC.getClientOption(zC, "canCraft") && (QS.open("Workbench", wC.get(), DS(CC)), FC.send("baf2WorkbenchOpened", null))
    }
    let dS = null,
      hS = !1;

    function TS(CC) {
      const FC = (0, Bc.e)();
      CC === dS && FC === hS || (dS = CC, hS = FC, (0, Kw.o)(pg(CC, FC)))
    }

    function BS() {
      const CC = document.documentElement,
        FC = (0, Wi.c)(".InvenBodyRight", [], (() => {
          const FC = document.querySelector(".InvenBodyRight");
          FC && CC.style.setProperty("--baf2-backpack-width", `${FC.offsetWidth}px`)
        }));
      return () => {
        FC(), CC.style.removeProperty("--baf2-backpack-width")
      }
    }

    function XS(CC) {
      const FC = DS(CC),
        zC = jw.k.subscribe(rw, (CC => {
          QS.follow(CC, FC)
        }));
      return () => {
        jw.k.unsubscribe(zC), QS.clear()
      }
    }

    function mS(CC, FC, zC) {
      var IC, wC;
      const cC = CC.getTargetedBlock();
      if (!cC || !qf(zC, null === (IC = CC.Zq(FC)) || void 0 === IC ? void 0 : IC.name, cC.normal)) return !1;
      const [gC, yC, kC] = cC.Nx, GC = CC.getBlockId(gC, yC, kC);
      return 0 === GC || !0 === (null === (wC = xC.h[GC]) || void 0 === wC ? void 0 : wC.canBePlacedOver)
    }
    var LS = zC(14459);

    function lS(CC, FC, zC, IC, wC, cC, gC) {
      const yC = MS(cC, gC, CC.isPlayerCrouching(FC));
      if (null === yC) return;
      if (CC.Ln(zC, IC, wC, yC), !CC.getClientOption(FC, "canPickUpItems")) return;
      const kC = cz[yC.split("|")[0]];
      var GC, vC, pC;
      void 0 !== kC && (GC = CC.getInventoryItems(), vC = kC, pC = Nt.j.maxItemStackSize, CC.getInventoryFreeSlotCount(FC) > 0 || GC.some((CC => null !== CC && CC.name === vC && null !== CC.amount && CC.amount < pC))) && CC.playSound(FC, (0, LS.c)("pickUp"), .5, 1)
    }
    const eS = new Set(iz.c);
    class sS {
      constructor(CC) {
        this.toasts = CC, this.lastAt = -1 / 0
      }
      onAltAction(CC, FC, zC) {
        const IC = CC.getTargetedBlock();
        if (!IC || QI(zC) && !eS.has(zC.split("|")[0])) return;
        const wC = CC.Zq(FC);
        if (!wC || !eS.has(wC.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const cC = wC.typeObj.id,
          [gC, yC, kC] = IC.Nx,
          GC = CC.getBlockId(gC, yC, kC),
          vC = xC.h[GC];
        (0 === GC || null !== vC && void 0 !== vC && vC.dn || null !== vC && void 0 !== vC && vC.canBePlacedOver) && CC.isSolidToPlayerBlockId(cC) && CC.canModifyBlockAt(gC, yC, kC) && CC.nFC(gC, yC, kC, cC) && !CC.nFC(gC, yC, kC, cC, FC) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, sC.Xc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, sC.x.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class jS {
      constructor(CC) {
        this.show = CC, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(CC, FC, zC) {
        var IC;
        if (!FC) return this.started = null, void this.gatedThisHold.clear();
        if (!CC) return void(this.started = null);
        const wC = `${CC.x},${CC.y},${CC.z},${CC.held}`;
        if (wC === this.started) return;
        this.started = wC;
        const cC = lI(CC.y) ? (gC = CC.block, yC = CC.held, kC = CC.level, sI(JU, gC, yC, kC)) : null;
        var gC, yC, kC;
        if (null === cC || this.gatedThisHold.has(wC)) return;
        this.gatedThisHold.add(wC);
        const GC = CC.block.split("|")[0];
        zC - (null !== (IC = this.hintedAt.get(GC)) && void 0 !== IC ? IC : -1 / 0) < 5e3 || (this.hintedAt.set(GC, zC), this.show({
          baf2ToastText: UU(cC, CC.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var KS = zC(53);

    function YS(CC, FC) {
      const zC = [...CC.baf2CoreBankPaused];
      for (const [wC] of CC.baf2CoreBanked) zC.push(wC);
      for (const gC of wC) {
        for (const {
            item: CC
          }
          of gC.cost) zC.push(CC);
        for (const CC of gC.newDeposits) zC.push(CC.block);
        for (const CC of gC.unlocks) zC.push(CC, bC(CC));
        gC.reward && zC.push(gC.reward);
        for (const {
            item: CC
          }
          of null !== (IC = null === (cC = gC.charge) || void 0 === cC ? void 0 : cC.items) && void 0 !== IC ? IC : []) {
          var IC, cC;
          zC.push(CC)
        }
      }
      return {
        message: CC,
        itemNames: FC([...new Set(zC)])
      }
    }
    const rS = "baf2MultiblockGuide";

    function AS(CC, FC) {
      var zC, IC, wC, cC, gC;
      const yC = [];
      for (const [, , vC, , , , , , pC, nC] of CC.baf2QuestSteps) null !== vC && yC.push(vC), yC.push(...null !== pC && void 0 !== pC ? pC : [], ...null !== nC && void 0 !== nC ? nC : []);
      CC.baf2QuestReward && yC.push(CC.baf2QuestReward);
      const kC = null === (zC = CC.baf2QuestSide) || void 0 === zC ? void 0 : zC[2][2];
      kC && yC.push(kC), yC.push(...null !== (IC = null === (wC = CC.baf2QuestSide) || void 0 === wC ? void 0 : wC[2][8]) && void 0 !== IC ? IC : [], ...null !== (cC = null === (gC = CC.baf2QuestSide) || void 0 === gC ? void 0 : gC[2][9]) && void 0 !== cC ? cC : []);
      for (const [vC] of null !== (GC = CC.baf2QuestAlso) && void 0 !== GC ? GC : []) {
        var GC;
        yC.push(vC)
      }
      return FC(yC)
    }
    const oS = new Map;

    function CP(CC, FC, zC) {
      const IC = {};
      for (const wC of zC) {
        let zC = oS.get(wC);
        void 0 === zC && (zC = CC.getItemStat(FC, wC, "displayName"), oS.set(wC, zC)), IC[wC] = zC
      }
      return IC
    }

    function FP(CC, FC) {
      var zC, IC;
      const wC = CC.getMiningBlock();
      if (!wC) return null;
      const cC = (0, xC.g)(CC.getBlockId(wC[0], wC[1], wC[2])),
        gC = null !== (zC = null === (IC = CC.Zq(FC)) || void 0 === IC ? void 0 : IC.name) && void 0 !== zC ? zC : null,
        yC = CC.getItemStat(FC, cC.split("|")[0], "harvestLevel");
      return {
        block: cC,
        x: wC[0],
        y: wC[1],
        z: wC[2],
        held: gC,
        level: yC
      }
    }
    const zP = function(CC, FC, zC, wC) {
      let {
        localPlayerId: cC
      } = wC;
      const gC = new By,
        yC = new XN,
        GC = new YN,
        vC = new jN(GC),
        pC = (CC, FC) => {
          FC ? vC.observe(CC) : vC.unobserve(CC)
        },
        nC = new sN,
        MC = new AN(pC),
        NC = CC => MC.covers(CC),
        iC = new Si;
      let tC;
      const JC = new Fy(((CC, FC) => {
          tC.sendMessageToServer(CC, FC)
        })),
        fC = () => {
          JC.send("baf2QuestBookRequest", null)
        },
        UC = CC => {
          JC.send(uC, CC)
        },
        SC = CC => CP(tC, cC, CC),
        WC = new Cc(fC),
        VC = new Bi((() => Zw.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        aC = new dp(JC, WC, VC),
        HC = new ji,
        OC = new sS(VC),
        bC = new jS((CC => {
          VC.show(CC, CC.baf2ToastMs)
        })),
        xC = new wt(pC),
        ZC = new ef(xC),
        EC = new eg,
        QC = new iU,
        DC = new Wy,
        dC = new Mt({
          read: () => !1 !== KS.k.getItem(rS),
          write: CC => {
            KS.k.setItem(rS, CC)
          }
        }),
        hC = new mt(dC),
        TC = new jt(dC),
        BC = new JJ(dC, (CC => dt(tC, CC)), UC),
        XC = new fJ(dC, UC),
        mC = new iJ,
        LC = (CC, FC) => {
          let [zC, IC, wC] = CC;
          mC.answered(FC) || VC.show({
            baf2ToastText: [(0, sC.Xc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: zC,
                h: IC,
                d: wC
              }
            }, sC.x.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      BC.onSizeNotTaken(LC), XC.onSizeNotTaken(LC);
      const lC = new WJ,
        eC = new If(dC),
        KC = new yf,
        YC = new Sf(KC),
        rC = new Qf,
        AC = new sf,
        oC = new wU(AC),
        CF = new NU(AC),
        FF = AC.lookSource(),
        zF = new EU({
          handles: CC => FF.handles(CC) || CC === jC,
          line: (CC, FC) => CC === jC ? QU(tC, xC, FC) : FF.line(CC, FC),
          version: () => FF.version() + xC.version()
        }, (CC => rt(dC.all(), CC, (CC => qt(tC, CC)))), (() => WC.get().tier)),
        IF = new XJ,
        wF = new IS,
        cF = new vS,
        gF = vS.blade(),
        kF = new PS,
        GF = new ri,
        vF = new bS,
        pF = new tS,
        NF = new iS;
      let iF = -1 / 0,
        tF = -1 / 0,
        JF = -1 / 0;
      const UF = () => {
          JC.send(yF, {
            baf2IslandsAction: "close"
          }), JF = Date.now()
        },
        SF = [];

      function PF(CC) {
        var FC, zC, IC, wC, cC, gC, kC;
        "core" === (null === (FC = yC.get()) || void 0 === FC ? void 0 : FC.kind) && "core" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && JC.send(PC, {
          baf2CoreAction: "close"
        }), "power" === (null === (zC = yC.get()) || void 0 === zC ? void 0 : zC.kind) && "power" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && JC.send("baf2PowerClose", null), "water" === (null === (IC = yC.get()) || void 0 === IC ? void 0 : IC.kind) && "water" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && JC.send(nF.B, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (wC = yC.get()) || void 0 === wC ? void 0 : wC.kind) && "terminal" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && JC.send(MF, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (cC = yC.get()) || void 0 === cC ? void 0 : cC.kind) && "islands" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && UF();
        const GC = AC.getStatus();
        "collider" === (null === (gC = yC.get()) || void 0 === gC ? void 0 : gC.kind) && "collider" !== (null === CC || void 0 === CC ? void 0 : CC.kind) && GC && JC.send(fF, {
          baf2ColAt: GC.baf2ColAt,
          baf2ColAction: "close"
        });
        const vC = CC => "reactor" === CC || "battery" === CC;
        if (vC(null === (kC = yC.get()) || void 0 === kC ? void 0 : kC.kind) && !vC(null === CC || void 0 === CC ? void 0 : CC.kind)) {
          var pC, nC, MC;
          const CC = "reactor" === (null === (pC = yC.get()) || void 0 === pC ? void 0 : pC.kind) ? null === (nC = BC.get()) || void 0 === nC ? void 0 : nC.status.baf2RxAt : null === (MC = XC.get()) || void 0 === MC ? void 0 : MC.status.baf2BatAt;
          CC && UC(qC(CC, "close"))
        }
        "quests" === (null === CC || void 0 === CC ? void 0 : CC.kind) && fC(), yC.set(CC), null === CC && HC.release()
      }

      function WF() {
        (0, xw.l)(), PF(null)
      }
      let VF = new Set,
        aF = !1;
      const RF = {
        onCreate: CC => {
          tC = CC, tC.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const FC of HF) {
            const CC = EF[FC].inputSlots ? wk(gC) : Fk(FC, gC, EC, JC);
            SF.push((0, Ow.c)(FC, CC))
          }
          SF.push((0, xw.R)((0, IC.createElement)(IC.Fragment, null, (0, IC.createElement)(zi, {
            controller: MC
          }), (0, IC.createElement)(yt, {
            store: xC
          }), (0, IC.createElement)(lU, {
            store: zF
          }), (0, IC.createElement)(di, {
            store: WC
          }), (0, IC.createElement)(li, {
            store: VC
          }), (0, IC.createElement)(Ki, {
            store: HC
          }), (0, IC.createElement)(oi, {
            store: GF
          }), (0, IC.createElement)(PJ, {
            store: lC
          }), (0, IC.createElement)(Gf, {
            store: KC
          })), {
            content: (0, IC.createElement)(mN, {
              requests: JC,
              store: yC,
              power: EC,
              water: DC,
              reactor: BC,
              battery: XC,
              collider: AC,
              terminal: QC,
              quests: WC,
              tutorial: aC,
              close: xw.o,
              leave: () => {
                HC.dropHeld(), (0, xw.l)()
              },
              askIslands: () => {
                JF = -1 / 0, iF = Date.now(), JC.send(yF, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, xw.l)(), Qw.f.openPage(pz.v.SOCIAL)
              },
              showCore: CC => {
                PF({
                  kind: "core",
                  core: CC
                }), JC.send(PC, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              PF(null)
            }
          })), SF.push((0, bw.p)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              PF({
                kind: "quests"
              }), (0, xw.F)()
            }
          })), SF.push(hp(aC, WC)), aF = !1, SF.push((0, Bc.h)((() => {
            null !== dS && TS(dS)
          }))), SF.push(((0, Kw.t)(Gg(Object.keys(RC), Ig)), () => {
            (0, Kw.t)([])
          })), SF.push(Uc()), SF.push(XS(tC)), SF.push(BS()), SF.push(ZS()), SF.push((() => {
            vC.dispose(), GC.dispose()
          })), iC.start(tC), SF.push((() => {
            iC.dispose(), kF.dispose(), ZC.dispose()
          }))
        },
        onClose: () => {
          (0, Kw.r)([]), Jc = null, tc = new Set, dS = null, (0, Kw.o)(new Map), oS.clear();
          for (const CC of SF) CC();
          WC.dispose(), zF.dispose(), VC.dispose(), HC.dispose(), IF.dispose(), wF.dispose(tC), hC.dispose(tC), TC.dispose(tC), eC.dispose(tC), YC.dispose(tC), KC.dispose(), rC.dispose(), dC.dispose(), BC.dispose(), XC.dispose(), lC.dispose(), cF.dispose(), gF.dispose(), GF.dispose(), oC.dispose(tC), CF.dispose(tC), AC.dispose(), vF.dispose()
        },
        onAfterRender: (CC, FC) => {
          var zC, IC, wC;
          try {
            iC.onAfterRender(FC)
          } catch (GC) {
            console.error("Error drawing BAF2 belt items", GC)
          }
          try {
            kF.onAfterRender(tC, cC)
          } catch (GC) {
            console.error("Error drawing BAF2 jet flames", GC)
          }
          aF || (aF = !0, JC.send("baf2ClientReady", null));
          const gC = tC.getPositionView(cC);
          MC.onAfterRender(FC, gC, nC), xC.onAfterRender(FC, gC, nC, NC), vC.run(nC), IF.onAfterRender(tC, gC), wF.onAfterRender(tC, gC), ZC.onAfterRender(tC, gC), hC.onAfterRender(tC, gC), TC.onAfterRender(tC, cC, gC), eC.onAfterRender(tC, cC, gC), YC.onAfterRender(tC, cC), rC.onAfterRender(tC, gC), WC.onPlayerY(gC[1]), oC.onAfterRender(tC), CF.onAfterRender(tC, cC, gC);
          const kC = tC.getTargetedBlock();
          zF.onAfterRender(tC, cC, null !== (zC = null === kC || void 0 === kC ? void 0 : kC.jT) && void 0 !== zC ? zC : 0, null !== (IC = null === kC || void 0 === kC ? void 0 : kC.position) && void 0 !== IC ? IC : null), vF.onAfterRender(tC, FC), bC.onMining(FP(tC, cC), tC.isMining(), performance.now()), "dropMap" === (null === (wC = yC.get()) || void 0 === wC ? void 0 : wC.kind) && lI(gC[1]) && WF()
        },
        onPlayerChangeBlock: (CC, FC, zC, IC, wC, gC) => {
          CC === cC && lS(tC, CC, FC, zC, IC, wC, gC)
        },
        onPlayerAltAction: (CC, FC, zC, IC, wC) => {
          var gC, yC;
          if (!tC.getClientOption(cC, "canPickUpItems")) return;
          const kC = null !== (gC = null === (yC = tC.Zq(cC)) || void 0 === yC ? void 0 : yC.name) && void 0 !== gC ? gC : null,
            GC = NS(wC, kC);
          if (null !== GC) return void(pF.tap(GC, performance.now()) && uS(tC, cC, GC, WC));
          if (!rI(kC)) return;
          const vC = NF.isNewPress(performance.now()),
            pC = JS(wC, kC, tC.isPlayerCrouching(cC));
          null !== pC && vC && tC.Ln(FC, zC, IC, pC)
        },
        onPlayerAttemptAltAction: (CC, FC, zC, IC, wC) => {
          if (qS(tC, JC, cC, wC, WC), mS(tC, cC, wC)) return "preventAction";
          OC.onAltAction(tC, cC, wC)
        },
        onReceivedMessageFromServer: (CC, FC) => {
          if ("baf2MachineStatus" === CC) {
            var zC, IC, wC, GC, vC, pC, nC, NC, fC, UC, PC, aC, RC, OC, bC, ZC;
            const CC = FC,
              cC = CC.baf2MachineTaught;
            gC.set(CC.baf2MachinePos, {
              status: CC.baf2MachineStatus,
              power: null !== (zC = CC.baf2MachinePower) && void 0 !== zC ? zC : null,
              opLeftMs: null !== (IC = CC.baf2MachineOpLeftMs) && void 0 !== IC ? IC : null,
              dug: CC.baf2MachineYield ? {
                item: CC.baf2MachineYield,
                name: SC([CC.baf2MachineYield])[CC.baf2MachineYield]
              } : null,
              powerCap: null !== (wC = CC.baf2MachinePowerCap) && void 0 !== wC ? wC : null,
              powerRates: null !== (GC = CC.baf2MachinePowerRates) && void 0 !== GC ? GC : null,
              coupled: !0 === CC.baf2MachineCoupled,
              couplerLevel: null !== (vC = CC.baf2MachineCoupler) && void 0 !== vC ? vC : 1,
              taught: cC,
              taughtName: cC ? SC([cC])[cC] : null,
              tier: null !== (pC = CC.baf2MachineTier) && void 0 !== pC ? pC : null,
              input: null !== (nC = CC.baf2MachineInput) && void 0 !== nC ? nC : null,
              inertCoupler: null !== (NC = CC.baf2MachineInertCoupler) && void 0 !== NC ? NC : null,
              inputShort: null !== (fC = CC.baf2MachineInputShort) && void 0 !== fC ? fC : null,
              field: null !== (UC = CC.baf2MachineField) && void 0 !== UC ? UC : null,
              noSeeds: !0 === CC.baf2MachineNoSeeds,
              fuelFed: !0 === CC.baf2MachineFuelFed,
              fuelFeeds: !0 === CC.baf2MachineFuelFeeds,
              coreFull: !0 === CC.baf2MachineCoreFull,
              waterUnpowered: !0 === CC.baf2MachineWaterUnpowered,
              powerShort: !0 === CC.baf2MachinePowerShort,
              powerWait: !0 === CC.baf2MachinePowerWait,
              reactorPowered: !0 === CC.baf2MachineReactorPowered,
              fuelLeftMs: null !== (PC = CC.baf2MachineFuelLeftMs) && void 0 !== PC ? PC : null,
              burning: null !== (aC = CC.baf2MachineBurning) && void 0 !== aC ? aC : null,
              fuelKeep: null !== (RC = CC.baf2MachineFuelKeep) && void 0 !== RC ? RC : null,
              water: null !== (OC = CC.baf2MachineWater) && void 0 !== OC ? OC : null,
              farm: null !== (bC = CC.baf2MachineFarm) && void 0 !== bC ? bC : null,
              cryo: null !== (ZC = CC.baf2MachineCryo) && void 0 !== ZC ? ZC : null
            })
          } else if ("baf2StationOpen" === CC) {
            const CC = FC.baf2Station;
            pF.consumeServerOpen(CC, performance.now()) || uS(tC, cC, CC, WC)
          } else if ("baf2Power" === CC) {
            const CC = FC;
            EC.set(CC), CC.baf2PowerOpen && (PF({
              kind: "power"
            }), (0, xw.F)())
          } else if (CC === nF.A) {
            const CC = FC;
            DC.set(CC), CC.baf2WaterOpen && (PF({
              kind: "water"
            }), (0, xw.F)())
          } else if ("baf2RxPlans" === CC) {
            var uC, qC, hC;
            const CC = FC;
            dC.hn(CC);
            const zC = new Set(CC.baf2RxPlanList.map((CC => {
              let [FC, zC, IC] = CC;
              return `${FC},${zC},${IC}`
            })));
            lC.retain(zC);
            const IC = null === (uC = yC.get()) || void 0 === uC ? void 0 : uC.kind,
              wC = "reactor" === IC ? null === (qC = BC.get()) || void 0 === qC ? void 0 : qC.status.baf2RxAt : "battery" === IC ? null === (hC = XC.get()) || void 0 === hC ? void 0 : hC.status.baf2BatAt : void 0;
            wC && VF.has(wC.join(",")) && !zC.has(wC.join(",")) && WF(), VF = zC
          } else if ("baf2RxStatus" === CC) {
            const CC = FC;
            BC.set(CC), CC.baf2RxOpen && (PF({
              kind: "reactor"
            }), (0, xw.F)())
          } else if ("baf2BatStatus" === CC) {
            const CC = FC;
            XC.set(CC), CC.baf2BatOpen && (PF({
              kind: "battery"
            }), (0, xw.F)())
          } else if ("baf2RxAlarm" === CC) lC.hn(FC);
          else if ("baf2Bomb" === CC) KC.hn(FC, tC.getPositionView(cC));
          else if ("baf2Fallout" === CC) rC.hn(FC);
          else if ("baf2ColBeams" === CC) AC.onBeams(FC);
          else if ("baf2ColStatus" === CC) {
            const CC = FC;
            var TC, LC;
            if (AC.onStatus(CC), CC.baf2ColOpen) AC.onOpen(null !== (TC = null === (LC = tC.Zq(cC)) || void 0 === LC ? void 0 : LC.name) && void 0 !== TC ? TC : null), PF({
              kind: "collider"
            }), (0, xw.F)()
          } else if ("baf2Terminal" === CC) {
            const CC = FC;
            var eC;
            if (QC.apply(CC)) CC.baf2TermReset && (PF({
              kind: "terminal"
            }), (0, xw.F)());
            else "terminal" === (null === (eC = yC.get()) || void 0 === eC ? void 0 : eC.kind) && (yC.set(null), (0, xw.l)())
          } else if ("baf2Core" === CC) {
            var sC;
            const CC = FC;
            if (kC(!0 === CC.baf2CoreNuclear), LN(yC.get(), CC)) return void(0, xw.l)();
            if (CC.baf2CoreRefresh && "core" !== (null === (sC = yC.get()) || void 0 === sC ? void 0 : sC.kind)) return;
            PF({
              kind: "core",
              core: YS(CC, SC)
            }), CC.baf2CoreRefresh || (0, xw.F)()
          } else if ("baf2WrenchUndo" === CC) {
            const {
              baf2WrenchPos: CC,
              baf2WrenchBlock: zC
            } = FC;
            tC.Ln(CC[0], CC[1], CC[2], zC)
          } else if ("baf2Toast" === CC) {
            const CC = FC;
            mC.heard(performance.now(), CC.baf2ToastMs), VC.show(CC)
          } else if ("baf2Area" === CC) HC.arrive(FC, null !== yC.get());
          else if ("baf2Quest" === CC) {
            const CC = FC;
            kC(!0 === CC.baf2QuestNuclear), WC.set(CC, AS(CC, SC)), TS(CC.baf2QuestTier)
          } else if ("baf2Route" === CC) WS(tC, FC);
          else if ("baf2QuestBook" === CC) WC.setBook(FC);
          else if ("baf2Stalls" === CC) MC.set(FC.baf2StallCells);
          else if (CC === iz.l) iC.onMoves(FC);
          else if (CC === iz.h) iC.onLines(FC);
          else if ("baf2Labels" === CC) xC.hn(FC);
          else if ("baf2DropMap" === CC) PF({
            kind: "dropMap",
            dropMap: FC
          }), (0, xw.F)();
          else if ("baf2Islands" === CC) {
            var jC, YC;
            const CC = FC;
            if (JC.syncIslandEdits(CC.baf2IslandsAnswered), !CC.baf2IslandsOpen && "islands" !== (null === (jC = yC.get()) || void 0 === jC ? void 0 : jC.kind)) return;
            if (CC.baf2IslandsOpen) {
              var oC, CF;
              const FC = Qw.f.stack(),
                zC = "other" !== (fF = {
                  askedAtMs: iF,
                  reaskedAtMs: tF,
                  nowMs: Date.now(),
                  panel: null !== (oC = null === (CF = yC.get()) || void 0 === CF ? void 0 : CF.kind) && void 0 !== oC ? oC : null,
                  inGameMenu: (0, Dw.t)(FC),
                  everythingMenu: (0, Dw.k)(FC, pz.v.SHOP) ? "shop" : (0, Dw.g)(FC) ? "other" : null,
                  focusInvite: void 0 !== CC.baf2IslandsFocusInvite
                }).everythingMenu && (!!fF.focusInvite || "islands" === fF.panel && "clientGame" === fF.inGameMenu || !(fF.nowMs - fF.reaskedAtMs < Yw.d) && (fF.nowMs - fF.askedAtMs < Yw.d ? "core" === fF.panel && "clientGame" === fF.inGameMenu && null === fF.everythingMenu : "shop" === fF.everythingMenu || null === fF.inGameMenu));
              if (iF = -1 / 0, tF = -1 / 0, !zC) return void UF()
            }
            const zC = (wF = CC.baf2IslandsOpen, vF = "islands" === (null === (YC = yC.get()) || void 0 === YC ? void 0 : YC.kind), MF = JF, NF = Date.now(), wF && !vF && NF - MF < Yw.d);
            var FF;
            if (PF({
                kind: "islands",
                islands: CC,
                arrivedAtMs: Date.now(),
                backToCore: Zv(yC.get())
              }), zC && (JF = -1 / 0, tF = Date.now(), JC.send(yF, {
                baf2IslandsAction: "open"
              })), CC.baf2IslandsOpen) "clientGame" !== (null === (FF = Qw.f.topDialog()) || void 0 === FF ? void 0 : FF.menu) && (0, Ew.i)(), (0, xw.F)()
          } else if ("baf2CoopTransfer" === CC) {
            var zF;
            const CC = FC;
            CC.baf2TransferOn ? (PF({
              kind: "transfer",
              transfer: CC,
              arrivedAtMs: Date.now()
            }), (0, xw.F)()) : "transfer" === (null === (zF = yC.get()) || void 0 === zF ? void 0 : zF.kind) && (0, xw.l)()
          } else if ("baf2IslandLeft" === CC) {
            var IF;
            HC.dropHeld(), null !== yC.get() && WF(), "inventory" === (null === (IF = Qw.f.topDialog()) || void 0 === IF ? void 0 : IF.menu) && (0, Ew.i)()
          } else "baf2Arc" === CC ? cF.hn(tC, FC) : "baf2Blade" === CC ? gF.onBlade(tC, FC) : "baf2JetFlame" === CC ? kF.hn(tC, FC) : "baf2GearPower" === CC && GF.hn(FC);
          var wF, vF, MF, NF, fF
        }
      };
      return RF
    }
  },
  66124: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      h: () => yC
    });
    var IC = zC(169),
      wC = zC(40069),
      cC = zC(7106);

    function gC(CC) {
      const FC = (0, cC.e)(CC);
      return (0, IC.Bb)(CC, void 0 === FC ? void 0 : (0, wC.displayNameOf)(FC))
    }

    function yC(CC, FC) {
      return CC(gC(FC))
    }
  },
  66162: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(4870);

    function wC(CC, FC, zC) {
      const wC = new Set,
        gC = new ResizeObserver(zC),
        yC = () => {
          const FC = new Set(document.querySelectorAll(CC));
          let IC = !1;
          for (const CC of wC) FC.has(CC) || (gC.unobserve(CC), wC.delete(CC), IC = !0);
          for (const CC of FC) wC.has(CC) || (gC.observe(CC), kC.observe(CC, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), wC.add(CC));
          IC && zC()
        },
        kC = new MutationObserver((FC => {
          FC.some((CC => "attributes" === CC.type)) && zC(), FC.some((FC => cC(FC, CC, wC))) && yC()
        }));
      kC.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const IC of FC) gC.observe(IC);
      const GC = (0, IC.n)(zC);
      return yC(), zC(), () => {
        gC.disconnect(), kC.disconnect(), GC()
      }
    }

    function cC(CC, FC, zC) {
      if ("childList" !== CC.type) return !1;
      for (const IC of CC.addedNodes)
        if (IC instanceof Element && (IC.matches(FC) || IC.querySelector(FC))) return !0;
      for (const IC of CC.removedNodes)
        if (IC instanceof Element)
          for (const CC of zC)
            if (IC.contains(CC)) return !0;
      return !1
    }
  },
  66130: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => cC,
      g: () => yC,
      h: () => gC
    });
    var IC = zC(1258);
    const wC = "(max-height: 420px), (max-width: 650px)";

    function cC() {
      return (0, IC.b)(wC)
    }

    function gC(CC) {
      return (0, IC.h)(wC, CC)
    }

    function yC() {
      return (0, IC.e)(wC)
    }
  },
  66167: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC
    });
    var IC = zC(990),
      wC = zC(54894);
    const cC = 1.2,
      gC = {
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
        SG: .5,
        pzC: !1
      },
      yC = {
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
        SG: .5,
        pzC: !1
      },
      kC = {
        physicsBodyDimensions: {
          width: IC.j.YN,
          height: IC.j.rN
        },
        hitBoxDimensions: {
          width: IC.j.YN + .4,
          height: IC.j.rN + .6
        },
        eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
        rideHeight: IC.j.rN - .3,
        SG: .5,
        pzC: !1
      },
      GC = {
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
        SG: .5,
        pzC: !1
      },
      vC = {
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
        SG: .5,
        pzC: !1
      },
      pC = {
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
        SG: .5,
        pzC: !1
      },
      nC = {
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
        SG: .5,
        pzC: !1
      },
      MC = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: wC.d.SG,
          pzC: !0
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        Camel: {
          modelScale: cC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Cave Golem": gC,
        "Draugr Zombie": {
          ...kC,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": kC,
        "Frost Golem": gC,
        "Frost Zombie": {
          ...kC,
          defaultPose: "zombie"
        },
        "Frost Skeleton": kC,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          SG: .5,
          pzC: !1
        },
        Wolf: GC,
        Bear: vC,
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
          SG: .5,
          pzC: !1
        },
        Stag: pC,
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
          SG: .5,
          pzC: !1
        },
        Gorilla: nC,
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
          SG: .5,
          pzC: !1
        },
        "Draugr Huntress": kC,
        "Magma Golem": gC,
        "Spirit Golem": gC,
        "Spirit Wolf": GC,
        "Spirit Bear": vC,
        "Spirit Stag": pC,
        "Spirit Gorilla": nC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: IC.j.YN,
            height: IC.j.rN
          },
          hitBoxDimensions: {
            width: IC.j.YN + .4,
            height: IC.j.rN + .6
          },
          eyeHeight: IC.j.rN * IC.j.playerEyeToHeightRatio,
          rideHeight: IC.j.rN - .1,
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        Zombie: {
          ...kC,
          defaultPose: "zombie"
        },
        Skeleton: kC,
        Mummy: {
          ...kC,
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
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
          SG: .5,
          pzC: !1
        },
        "Iron Guardian": yC,
        "Gold Guardian": yC,
        "Diamond Guardian": yC,
        "Moonstone Guardian": yC,
        "Iron Goofy Golem": yC,
        "Gold Goofy Golem": yC,
        "Diamond Goofy Golem": yC,
        "Moonstone Goofy Golem": yC,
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
          SG: .5,
          pzC: !1
        }
      };

    function NC(CC) {
      return MC[CC]
    }
  },
  10852: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC
    });
    const IC = {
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
for (const CC in modules) Object.freeze(modules[CC]);