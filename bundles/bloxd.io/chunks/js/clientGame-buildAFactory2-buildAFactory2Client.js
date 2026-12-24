export const id = 12;
export const ids = [12];
export const modules = {
  39313: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ri,
      f: () => Wi
    });
    const ei = new Map;

    function Ri(ii) {
      var ui;
      return null === ii ? null : null !== (ui = ei.get(ii)) && void 0 !== ui ? ui : null
    }

    function Wi(ii, ui) {
      return ei.set(ii, ui), () => {
        ei.get(ii) === ui && ei.delete(ii)
      }
    }
  },
  65487: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi
    });
    var ei = Ui(45319);
    const Ri = [0, 0, 0];
    class Wi {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ri;
        this.pool = ii, this.origin = ui, this.count = 0, this.free = []
      }
      take() {
        var ii;
        const ui = null !== (ii = this.free.pop()) && void 0 !== ii ? ii : this.count++;
        return ui >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, ui + 1)), this.hide(ui), ui
      }
      release(ii) {
        this.hide(ii), this.free.push(ii)
      }
      write(ii, ui, Ui, Ri) {
        const {
          records: Wi
        } = this.pool, {
          origin: mi
        } = this, li = ii * ei.c;
        Wi[li] = ui - mi[0], Wi[li + 1] = Ui - mi[1], Wi[li + 2] = Ri - mi[2], Wi[li + ei.d] = 0, this.pool.markDirty(ii)
      }
      hide(ii) {
        this.pool.records[ii * ei.c + ei.d] = 1, this.pool.markDirty(ii)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class mi {
      constructor(ii, ui, Ui) {
        this.api = ii, this.model = ui, this.initialCapacity = Ui, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(ii) {
        let ui = this.kinds.get(ii);
        if (void 0 === ui) {
          const Ui = this.api.createInstancePool({
            ...this.model,
            item: ii
          }, this.initialCapacity);
          null === Ui || void 0 === Ui || Ui.setOrigin(this.origin[0], this.origin[1], this.origin[2]), ui = Ui && new Wi(Ui, this.origin), this.kinds.set(ii, ui)
        }
        return ui
      }
      follow(ii) {
        const {
          origin: ui
        } = this;
        if (Math.abs(ii[0] - ui[0]) <= 512 && Math.abs(ii[1] - ui[1]) <= 512 && Math.abs(ii[2] - ui[2]) <= 512) return !1;
        ui[0] = Math.floor(ii[0]), ui[1] = Math.floor(ii[1]), ui[2] = Math.floor(ii[2]);
        for (const Ui of this.kinds.values()) null === Ui || void 0 === Ui || Ui.pool.setOrigin(ui[0], ui[1], ui[2]);
        return !0
      }
      commit() {
        for (const ii of this.kinds.values()) null === ii || void 0 === ii || ii.commit()
      }
      dispose() {
        for (const ii of this.kinds.values()) null === ii || void 0 === ii || ii.dispose();
        this.kinds.clear()
      }
    }
  },
  65452: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      default: () => Mz
    });
    var ei = Ui(80);
    const Ri = [{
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
      Wi = 10;
    let mi = !0;

    function li() {
      return mi
    }

    function Gi(ii) {
      mi = ii
    }
    const Ii = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function vi() {
      return mi ? Ri.length : Wi
    }

    function Si(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = Ri[ii - 1]) || void 0 === Ui ? void 0 : Ui.reactorTier) && void 0 !== ui ? ui : 0
    }

    function Pi(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Si(ii) > 0;
      return Ui && !mi ? "hidden" : ii <= ui ? "open" : Ui ? ui < 5 ? "hidden" : ui < Wi ? "teaser" : "locked" : "locked"
    }

    function Di(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: ei,
        n: Ri
      } = Qi(ii);
      return {
        key: ui[ei],
        params: {
          [ei]: Ui ? String(Ri) : Ri
        }
      }
    }
    const Zi = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Xi(ii, ui) {
      return Si(ii) > 0 && ui < Wi
    }

    function Qi(ii) {
      const ui = Si(ii);
      if (ui > 0) return {
        kind: "atomic",
        n: ui,
        short: `A${ui}`
      };
      const Ui = function(ii) {
        return ii >= 6 && ii <= 10 ? ii - 6 + 1 : 0
      }(ii);
      return Ui > 0 ? {
        kind: "stage",
        n: Ui,
        short: `S${Ui}`
      } : {
        kind: "tier",
        n: ii,
        short: String(ii)
      }
    }

    function zi(ii) {
      return Ri[Math.max(1, Math.min(ii, Ri.length)) - 1]
    }

    function Yi(ii, ui) {
      return ii < ui ? function(ii) {
        var ui;
        return null !== (ui = Ri[ii]) && void 0 !== ui ? ui : null
      }(ii) : null
    }
    const di = "baf2CoreRequest";

    function si(ii) {
      var ui;
      return null !== (ui = ii.baf2CoreOpen) && void 0 !== ui ? ui : Wi
    }
    const Oi = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function ti(ii) {
      return Oi.includes(ii)
    }
    const Ti = (ii, ui) => ui.map((ui => [ui, [ii]])),
      qi = Object.fromEntries([...Ti("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Ti("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Ti("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Ti("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Ti("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Ti("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Ti("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Ti("Parts Bench", ["Focus Lens"]), ...Ti("Machine Bench", ["Laser", "Collider"]), ...Ti("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Ti("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Ti("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Ti("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Ti("Tool Bench", ["Mob Cage"]), ...Ti("Tool Bench", ["Pocket Terminal"]), ...Ti("Tool Bench", ["Comet Beacon"]), ...Ti("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function gi(ii) {
      var ui;
      return null !== (ui = qi[ii]) && void 0 !== ui ? ui : ["Workbench"]
    }

    function ri(ii) {
      return gi(ii)[0]
    }
    Ri.slice(1).map(((ii, ui) => `Core Tier ${ui+2}`));
    var ki = Ui(10003);
    const ji = ["on", "hud", "off"];

    function ni(ii) {
      return "on" === ii
    }
    const Vi = "baf2RxRequest";

    function Hi(ii, ui) {
      for (var Ui = arguments.length, ei = new Array(Ui > 2 ? Ui - 2 : 0), Ri = 2; Ri < Ui; Ri++) ei[Ri - 2] = arguments[Ri];
      return {
        baf2RxAt: [ii[0], ii[1], ii[2]],
        baf2RxVerb: ui,
        baf2RxArgs: ei
      }
    }
    const Ei = 2,
      fi = 4,
      Ni = 8,
      yi = 16,
      Ki = 32,
      ci = 64,
      oi = 128,
      Fi = 256,
      xi = 512;
    var ai = Ui(171);
    const Ai = "Mob Farm",
      Mi = {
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
      bi = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ji = {
        1: 20,
        2: 60,
        3: 120
      },
      wi = "Caged ",
      Bi = " Spawner Block";

    function Li(ii) {
      return `lifeform:${(0,ai.Bd)(ii)}`
    }

    function Ci(ii) {
      if (!ii) return null;
      if (ii.startsWith(wi)) {
        const ui = ii.slice(6);
        return bi.includes(ui) ? ui : null
      }
      if (ii.endsWith(Bi)) {
        const ui = ii.slice(0, -14);
        return void 0 !== Mi[ui] ? ui : null
      }
      return null
    }

    function iu(ii) {
      return !0 === ii.mobFarm
    }

    function uu(ii, ui) {
      return Ji[Mi[ui]] * ii.opMs / 1e3
    }
    const Uu = new Map;
    const eu = "baf2IslandsRequest",
      Ru = "baf2CoopRequest";

    function Wu(ii) {
      const ui = Ri.findIndex((ui => ui.unlocks.includes(ii)));
      return ui < 0 ? 1 : ui + 1
    }

    function mu(ii) {
      return Math.floor(ii).toLocaleString("en-US")
    }
    var lu = Ui(65471);
    const Gu = "baf2TerminalRequest";

    function Iu(ii, ui) {
      const Ui = "number" === typeof ii ? ii : "one" === ii ? 1 : "stack" === ii ? 99 : ui;
      return Math.min(ui, Ui)
    }
    const vu = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Su(ii) {
      return [0, 1, 2, 3].map((ui => 0 !== (ii & 1 << ui)))
    }

    function Pu(ii) {
      const ui = [];
      for (let Ui = 8; Ui + 2 < ii.length; Ui += 3) ui.push([ii[Ui], ii[Ui + 1], ii[Ui + 2]]);
      return {
        focus: [ii[0], ii[1], ii[2]],
        lasers: Su(ii[3]),
        open: Su(ii[4]),
        live: Su(ii[5]),
        on: 1 === ii[6],
        state: vu[ii[7]],
        blockers: ui
      }
    }
    const Du = "baf2ColRequest",
      Zu = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Xu = [{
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
    const Qu = "Biomass",
      zu = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function Yu(ii) {
      return {
        input: Qu,
        inputAmount: 1,
        output: ii,
        outputAmount: 1
      }
    }
    const du = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      su = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      Ou = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      tu = function(ii, ui) {
        return {
          input: ii,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: ui,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      Tu = function(ii, ui) {
        return {
          ...tu(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      qu = su.map((ii => Tu(ii, "Biomass", 2))),
      hu = {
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
          recipes: [tu("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), tu("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), tu("Raw Gold", "Gold Grit", 2), tu("Messy Stone", "Sand"), tu("Gravel", "Sand"), tu("Raw Voltite", "Voltite Dust", 2), tu("Moonstone", "Moonstone Dust", 4), tu("Wheat Seeds", "Fertiliser"), tu("Raw Uranium", "Uranium Grit", 2), Tu("Mossy Messy Stone", "Sand"), ...qu],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [tu("Iron Grit", "Iron Bar"), tu("Copper Grit", "Copper Bar"), tu("Gold Grit", "Gold Bar"), tu("Raw Iron", "Iron Bar"), tu("Raw Copper", "Copper Bar"), tu("Raw Gold", "Gold Bar"), tu("Sand", "Glass"), tu("Messy Stone", "Stone"), ...ai.Lc.map((ii => tu(ii, "Charcoal", 1, 4))), tu("Wheat", "Bread", 1, 2), ...su.map(((ii, ui) => Tu(ii, Ou[ui])))],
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
          recipes: [tu("Iron Bar", "Iron Plate"), tu("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [tu("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [tu("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [tu("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), tu("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), tu("Raw Gold", "Gold Grit", 3), tu("Raw Voltite", "Voltite Dust", 3), tu("Messy Stone", "Sand", 2), tu("Gravel", "Sand", 2), tu("Moonstone", "Moonstone Dust", 6), tu("Raw Uranium", "Uranium Grit", 3), Tu("Mossy Messy Stone", "Sand", 2), ...qu],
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
          table: Zu
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [tu("Coal", "Diamond", 1, 24), tu("Voltite Dust", "Moonstone", 1, 12)],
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
        ...lu.f
      },
      gu = {
        Crusher: [tu("Spent Pellet", "Glow Dust"), tu("Wheat Seeds", "Biomass"), tu("Wheat", "Biomass"), tu("Dead Bush", "Biomass"), tu("Dusk Moss", "Biomass"), tu("Rotten Flesh", "Biomass"), tu("Bone", "Biomass", 2)],
        "Shatter Mill": [tu("Spent Pellet", "Glow Dust"), tu("Wheat Seeds", "Biomass"), tu("Wheat", "Biomass"), tu("Dead Bush", "Biomass"), tu("Dusk Moss", "Biomass"), tu("Rotten Flesh", "Biomass"), tu("Bone", "Biomass", 2), ...ai.Lc.map((ii => tu(ii, "Biomass")))],
        Smelter: [tu("Biomass", "Fertiliser", 2)],
        Press: [tu("Coal", "Graphite", 1, 4)]
      },
      ru = "Power Coupler",
      ku = "Advanced Coupler",
      ju = "Nova Coupler",
      nu = [{
        item: ru,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: ku,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: ju,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Vu = new Map;

    function Hu(ii) {
      var ui, Ui;
      return null !== (ui = null !== (Ui = ii.fuelSlot) && void 0 !== Ui ? Ui : ii.couplerSlot) && void 0 !== ui ? ui : null
    }

    function Eu(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!ii.couplable) throw new Error(`${ii.kind} takes no Power Coupler`);
      let Ui = Vu.get(ii);
      Ui || (Ui = [], Vu.set(ii, Ui));
      let ei = Ui[ui];
      if (!ei) {
        var Ri;
        const {
          divisor: Wi,
          powerPerS: mi
        } = nu[ui - 1], li = ii.opMs / Wi, Gi = void 0 !== ii.fluidMade || void 0 !== ii.cryoMade ? ii.powerPerOp : mi * li / 1e3;
        ei = {
          ...ii,
          fuelSlot: null,
          couplerSlot: null !== (Ri = Hu(ii)) && void 0 !== Ri ? Ri : void 0,
          opMs: li,
          powerPerOp: Gi,
          coupled: !0
        }, ui > 1 && (ei = {
          ...ei,
          couplerLevel: ui
        }), Ui[ui] = ei
      }
      return ei
    }
    const fu = new Map;
    const Nu = new Map;

    function yu(ii, ui) {
      if (null === ui || (Ui = ui, !zu.includes(Ui))) return ii;
      var Ui;
      let ei = Nu.get(ui);
      return ei || (ei = {
        ...ii,
        recipes: [Yu(ui)]
      }, Nu.set(ui, ei)), ei
    }

    function Ku(ii) {
      return !0 === ii.synth
    }
    const cu = (ii, ui, Ui, ei) => ({
        output: ii,
        outputAmount: ui,
        tier: Ui,
        inputs: ei.map((ii => {
          let [ui, Ui] = ii;
          return {
            item: ui,
            amount: Ui
          }
        }))
      }),
      ou = Object.fromEntries([cu("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), cu("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), cu("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cu("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), cu("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), cu("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), cu("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), cu("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), cu("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), cu("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), cu("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), cu("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), cu("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), cu("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), cu("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), cu("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), cu("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cu("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), cu("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), cu("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), cu("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), cu("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), cu("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), cu("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), cu("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), cu("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), cu("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), cu("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), cu("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), cu("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((ii => [ii.output, ii]))),
      Fu = new Map;

    function xu(ii, ui) {
      let Ui = hu[ii];
      if (ui.atomic && (Ui = function(ii) {
          const ui = gu[ii.kind];
          if (!ui) return ii;
          let Ui = fu.get(ii.kind);
          if (!Ui) {
            const ei = new Set(ui.map((ii => ii.input))),
              Ri = ii.recipes.filter((ii => !ei.has(ii.input)));
            Ui = {
              ...ii,
              recipes: [...Ri, ...ui]
            }, fu.set(ii.kind, Ui)
          }
          return Ui
        }(Ui)), Ui.synth) return yu(Ui, ui.taught);
      if (ui.coupled && Ui.couplable) return Eu(Ui, ui.level);
      const ei = Ui.inputSlots && null !== ui.taught ? ou[ui.taught] : void 0;
      if (!ei) return Ui;
      const Ri = `${ii}|${ei.output}`;
      let Wi = Fu.get(Ri);
      return Wi || (Wi = {
        ...Ui,
        bench: ei
      }, Fu.set(Ri, Wi)), Wi
    }
    const au = ["Diamond", "Moonstone"];

    function Au(ii) {
      return new Set(ii.flatMap((ii => ii.bonus ? [ii.output, ii.bonus.item] : [ii.output])).filter((ii => !au.includes(ii))))
    }
    const Mu = Object.values(hu).flatMap((ii => ii.recipes));
    Au(Mu.filter((ii => !0 !== ii.nuclear))), Au([...Mu.filter((ii => !0 === ii.nuclear)), ...Object.values(gu).flat()]);

    function bu(ii) {
      return null === ii.inputSlot && void 0 === ii.inputSlots && void 0 === ii.powerMade && void 0 === ii.fluidMade && !ii.treeCutter && void 0 === ii.table
    }

    function Ju(ii) {
      return !0 === ii.treeCutter
    }
    const wu = ["Voltite Cell"];

    function Bu(ii) {
      var ui, Ui;
      return null !== (ui = null === (Ui = ii.fuels) || void 0 === Ui ? void 0 : Ui.some((ii => wu.includes(ii)))) && void 0 !== ui && ui
    }
    const pu = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(ai.Lc.map((ii => [ii, 8e3]))),
        ...Object.fromEntries(ai.bd.map((ii => [ii, 2e3]))),
        "Voltite Cell": 12e4
      },
      Lu = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Cu = {
        "Uranium Deposit": 4e3
      };

    function iU(ii) {
      var ui;
      return null !== (ui = Object.keys(Lu).find((ui => Lu[ui] === ii))) && void 0 !== ui ? ui : null
    }

    function uU(ii) {
      return du.includes(ii)
    }

    function UU(ii) {
      return !0 !== ii.nuclear || li()
    }
    var eU = Ui(476);
    var RU = Ui(10080),
      WU = Ui(10011),
      mU = Ui(10088),
      lU = Ui(10077);
    const GU = "Reactor Controller",
      IU = "Reactor Port",
      vU = "Battery Cell",
      SU = ["fuel", "water", "waste"],
      PU = {
        fuel: IU,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      DU = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      ZU = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      XU = "Reactor Frame",
      QU = "Reactor Glass",
      zU = {
        edge: [XU],
        cap: [QU, IU],
        wall: [QU, IU],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [GU]
      },
      YU = {
        edge: [vU],
        cap: [vU],
        wall: [vU],
        inside: [vU],
        ctrl: [vU]
      },
      dU = ["edge", "cap", "wall", "inside"],
      sU = ["Reactor Slag"];

    function OU(ii) {
      return sU.includes(tU(ii))
    }

    function tU(ii) {
      const ui = ii.indexOf("|");
      return ui < 0 ? ii : ii.slice(0, ui)
    }

    function TU(ii) {
      return tU(ii) === GU ? "reactor" : null
    }

    function qU(ii) {
      return tU(ii) !== IU ? null : ii.endsWith("|Water") ? "water" : ii.endsWith("|Waste") ? "waste" : "fuel"
    }

    function hU(ii) {
      const ui = qU(ii);
      return null === ui ? null : kU(PU[SU[(SU.indexOf(ui) + 1) % SU.length]], function(ii) {
        return ii.includes(gU)
      }(ii))
    }
    const gU = "|meta|rot1|Formed",
      rU = new Set([XU, QU, IU]);

    function kU(ii, ui) {
      var Ui;
      const ei = tU(ii);
      if (!rU.has(ei)) return ii;
      if (ei !== IU) return ui ? ei + gU : ei;
      const Ri = null !== (Ui = qU(ii)) && void 0 !== Ui ? Ui : "fuel";
      return ui ? "fuel" === Ri ? ei + gU : `${ei}${gU}|${"water"===Ri?"Water":"Waste"}` : PU[Ri]
    }

    function jU(ii, ui) {
      const Ui = wU(ii, ui);
      if ("Air" === Ui) return !1;
      const ei = "reactor" === ii ? zU : YU;
      return dU.some((ii => ei[ii].includes(Ui))) || "reactor" === ii && sU.includes(Ui)
    }

    function nU(ii) {
      return ZU[ii]
    }

    function VU(ii) {
      var ui;
      return null !== (ui = DU[ii]) && void 0 !== ui ? ui : DU[1]
    }

    function HU(ii) {
      const [ui, , Ui] = VU(ii);
      return [Ui, 0, -ui]
    }

    function EU(ii, ui, Ui, ei, Ri, Wi) {
      return {
        ctrl: [ii[0], ii[1], ii[2]],
        rot: DU[ui] ? ui : 1,
        w: Ui,
        h: ei,
        d: Ri,
        cu: Wi[0],
        cv: Wi[1]
      }
    }

    function fU(ii, ui) {
      return "reactor" === ii ? [Math.floor((ui - 1) / 2), 0] : [0, 0]
    }

    function NU(ii, ui, Ui, ei, Ri) {
      let Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ii.rot;
      if (Ui === ii.w && ei === ii.h && Ri === ii.d && Wi === ii.rot) return ii;
      const [mi] = fU(ui, ii.w);
      if (ii.cu === mi && ii.cv <= 1) return EU(ii.ctrl, Wi, Ui, ei, Ri, fU(ui, Ui));
      const li = (ii, ui) => Math.max(1, Math.min(ui, ii));
      return EU(ii.ctrl, Wi, Ui, ei, Ri, [li(ii.cu, Ui - 2), 0 === ii.cv ? 0 : li(ii.cv, ei - 2)])
    }
    const yU = 11,
      KU = 2 * yU + 1;
    new Uint8Array(KU * KU * KU);

    function cU(ii) {
      return ii.w * ii.h * ii.d
    }

    function oU(ii) {
      const ui = HU(ii.rot);
      return [ii.ctrl[0] - ui[0] * ii.cu, ii.ctrl[1] - ii.cv, ii.ctrl[2] - ui[2] * ii.cu]
    }

    function FU(ii) {
      return ii.cv * ii.d * ii.w + ii.cu
    }

    function xU(ii, ui) {
      const Ui = ui % ii.w,
        ei = Math.floor(ui / ii.w) % ii.d;
      return [Ui, Math.floor(ui / (ii.w * ii.d)), ei]
    }

    function aU(ii, ui) {
      const [Ui, ei, Ri] = xU(ii, ui), Wi = oU(ii), mi = VU(ii.rot), li = HU(ii.rot);
      return [Wi[0] + li[0] * Ui - mi[0] * Ri, Wi[1] + ei, Wi[2] + li[2] * Ui - mi[2] * Ri]
    }

    function AU(ii, ui) {
      const Ui = oU(ii),
        ei = VU(ii.rot),
        Ri = HU(ii.rot),
        Wi = ui[0] - Ui[0],
        mi = ui[2] - Ui[2],
        li = Wi * Ri[0] + mi * Ri[2],
        Gi = -(Wi * ei[0] + mi * ei[2]),
        Ii = ui[1] - Ui[1];
      return li < 0 || li >= ii.w || Ii < 0 || Ii >= ii.h || Gi < 0 || Gi >= ii.d ? -1 : (Ii * ii.d + Gi) * ii.w + li
    }

    function MU(ii, ui) {
      if (ui === FU(ii)) return "ctrl";
      const [Ui, ei, Ri] = xU(ii, ui), Wi = 0 === ei || ei === ii.h - 1, mi = Number(0 === Ui || Ui === ii.w - 1) + Number(Wi) + Number(0 === Ri || Ri === ii.d - 1);
      return mi >= 2 ? "edge" : 1 === mi ? Wi ? "cap" : "wall" : "inside"
    }

    function bU(ii, ui) {
      const [Ui, ei, Ri] = xU(ii, ui);
      return 0 === Ui || Ui === ii.w - 1 || 0 === ei || ei === ii.h - 1 || 0 === Ri || Ri === ii.d - 1 ? -1 : ((ei - 1) * (ii.d - 2) + (Ri - 1)) * (ii.w - 2) + (Ui - 1)
    }

    function JU(ii, ui) {
      const Ui = ii.w - 2,
        ei = ii.d - 2,
        Ri = ui % Ui + 1,
        Wi = Math.floor(ui / Ui) % ei + 1;
      return ((Math.floor(ui / (Ui * ei)) + 1) * ii.d + Wi) * ii.w + Ri
    }

    function wU(ii, ui) {
      const Ui = tU(ui);
      return "reactor" === ii && Ui === GU ? XU : Ui
    }

    function BU(ii, ui, Ui) {
      const ei = "ctrl" === ui ? tU(Ui) : wU(ii, Ui);
      return ("reactor" === ii ? zU : YU)[ui].includes(ei) ? "ok" : "Air" === ei ? "missing" : jU(ii, Ui) ? "wrong" : "blocked"
    }

    function pU(ii, ui) {
      return "battery" === ii ? vU : "inside" === ui ? null : function(ii, ui) {
        if ("inside" === ui || "ctrl" === ui || "battery" === ii) return null;
        return "edge" === ui ? XU : QU
      }(ii, ui)
    }
    const LU = {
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
      CU = "Collider",
      ie = "Laser",
      ue = "Star Alloy",
      Ue = "Glow Dust",
      ee = [CU, "_Collider Focus"];

    function Re(ii) {
      return ee.indexOf(tU(ii))
    }

    function We(ii) {
      return tU(ii) === ie
    }

    function me(ii) {
      return [
        [ii[0], ii[1], ii[2]],
        [ii[0], ii[1] + 1, ii[2]]
      ]
    }
    const le = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Ge(ii, ui, Ui) {
      const ei = le[ui];
      return [ii[0] + ei[0] * Ui, ii[1], ii[2] + ei[2] * Ui]
    }

    function Ie(ii, ui) {
      if (ui[1] !== ii[1]) return null;
      const Ui = ui[0] - ii[0],
        ei = ui[2] - ii[2];
      if (0 !== Ui === (0 !== ei)) return null;
      const Ri = Math.abs(Ui + ei);
      if (Ri > LU.LASER_D) return null;
      return {
        dir: ei < 0 ? 0 : Ui > 0 ? 1 : ei > 0 ? 2 : 3,
        jv: Ri
      }
    }

    function ve(ii, ui, Ui) {
      const ei = ui => Math.abs(ii[0] - ui[0]) <= 1 && Math.abs(ii[1] - ui[1]) <= 1;
      return ei(ui) || ei(Ui)
    }

    function Se(ii, ui) {
      return function(ii, ui, Ui, ei) {
        return [0, 1, 2, 3].map((Ri => {
          for (let Wi = 1; Wi <= LU.LASER_D; Wi++) {
            const mi = Ge(ii, Ri, Wi);
            if (ve([mi[0], mi[2]], ui, Ui) || !ei(mi)) return !1
          }
          return !0
        }))
      }(me(ii)[1], ui.spawnXZ, ui.coreXZ, (ii => ii[1] >= RU.q && ii[1] < RU.q + RU.u && ii[0] >= ui.minXZ[0] && ii[0] <= ui.maxXZ[0] && ii[2] >= ui.minXZ[1] && ii[2] <= ui.maxXZ[1]))
    }
    const Pe = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function De(ii) {
      return Math.max(48 + 16 * ii, zi(ii).machineAllowance)
    }
    const Ze = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Xe(ii) {
      const ui = ii.split("|")[0];
      return Ze.includes(ui) ? "Solar Panel" : ui === mU.b ? "Fluid Pipe" : Re(ui) >= 0 ? "Collider" : (Ui = ui, Pe.includes(Ui) ? ui : null);
      var Ui
    }
    const Qe = "buildAFactory2Game:solarPanelDescription";
    const ze = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function Ye(ii, ui) {
      var Ui;
      return null !== (Ui = ze.find((Ui => {
        var ei;
        return (null !== (ei = ii.level(Ui)) && void 0 !== ei ? ei : 0) >= ui
      }))) && void 0 !== Ui ? Ui : null
    }
    const de = "buildAFactory2Game:";
    let se = null;
    const Oe = {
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
      te = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      Te = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      qe = {
        "Loot Chest": `${de}lookRuinChestName`
      };

    function he(ii, ui) {
      var Ui, ei, Ri;
      let Wi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
      if ("Solar Panel" === Xe(ui)) return {
        name: (0, ai.Ed)(ii.displayName("Solar Panel")),
        detail: Qe,
        detailItem: null
      };
      const mi = ui.endsWith(" Ore"),
        Gi = (se ??= new Set([...Object.keys((0, WU.k)()), ...Object.keys((0, mU.t)())].map((ii => ii.split("|")[0]))), se).has(ui),
        Ii = mi || Gi ? null : function(ii) {
          var ui;
          return ii.endsWith(" Log") && !ii.startsWith("Barkless ") ? "lookLog" : ii.endsWith(" Sapling") ? "lookSapling" : ii.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (ui = Oe[ii]) && void 0 !== ui ? ui : null
        }(ui);
      if (!ii.isBlock(ui) || !mi && !Gi && null === Ii) return null;
      const vi = null !== (Ui = qe[ui]) && void 0 !== Ui ? Ui : (0, ai.Mb)(ui, null !== (ei = ii.displayName(Wi)) && void 0 !== ei ? ei : ii.displayName(ui));
      if (null !== Ii) return {
        name: vi,
        detail: `${de}${Ii}`,
        detailItem: null
      };
      const Si = null !== (Ri = te[ui]) && void 0 !== Ri ? Ri : li() ? Te[ui] : void 0;
      if (Gi && void 0 !== Si) return {
        name: vi,
        detail: `${de}${Si}`,
        detailItem: null
      };
      const Pi = Lu[ui];
      if (void 0 !== Pi) return {
        name: vi,
        detail: `${de}lookDeposit`,
        detailItem: (0, ai.Mb)(Pi, ii.displayName(Pi))
      };
      const Di = ii.harvestLevel(ui);
      if (mi && "rock" === ii.harvestType(ui) && 0 !== Di) {
        const ui = Ye(ii, null !== Di && void 0 !== Di ? Di : 0);
        if (ui === ze[0]) return {
          name: vi,
          detail: `${de}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== ui) return {
          name: vi,
          detail: `${de}lookPickaxe`,
          detailItem: (0, ai.Mb)(ui, ii.displayName(ui))
        }
      }
      return {
        name: vi,
        detail: (0, ai.Ed)(ii.description(ui)),
        detailItem: null
      }
    }

    function ge(ii) {
      return ii < RU.q - 24
    }
    const re = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const ke = "Wrench",
      je = "Nova Wrench";

    function ne(ii) {
      return ii === ke || ii === je
    }
    const Ve = [...RU.P, "Belt Lift", "Belt Drop"];
    const He = ["Belt Lift", "Belt Drop"],
      Ee = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function fe(ii) {
      return ii.split("|")[0]
    }

    function Ne(ii) {
      const ui = /\|rot(\d)/.exec(ii);
      return ui ? Number(ui[1]) : 1
    }

    function ye(ii) {
      return ii % 4 + 1
    }

    function Ke(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === ui && "" === Ui ? ii : `${ii}|meta|rot${ui}${Ui}`
    }

    function ce(ii) {
      return fe(ii) === RU.E ? (0, RU.W)(ii) ? "gateRight" : "gateLeft" : (0, RU.$)(ii)
    }

    function oe(ii) {
      const ui = fe(ii),
        Ui = Ne(ii);
      if (RU.P.includes(ui)) return (0, RU.Q)(ui, ye(Ui), null);
      if (ui === RU.h) return (0, RU.fb)(ye(Ui), (0, RU.X)(ii));
      if (ui === RU.H) {
        const ei = Ee[(0, RU.$)(ii)];
        return null === ei ? Ke(ui, ye(Ui)) : Ke(ui, Ui, RU.K[ei])
      }
      return ui === RU.E ? (0, RU.W)(ii) ? Ke(ui, ye(Ui)) : Ke(ui, Ui, RU.p) : lU.e.includes(ui) && !He.includes(ui) || uU(ui) ? Ke(ui, ye(Ui)) : null
    }

    function Fe(ii) {
      return lU.e.includes(ii) || uU(ii) || null !== Xe(ii)
    }

    function xe(ii) {
      return "Solar Panel" === Xe(ii)
    }
    const ae = "buildAFactory2Game:",
      Ae = {
        leftFront: `${ae}lookSplitDetail_leftFront`,
        frontRight: `${ae}lookSplitDetail_frontRight`,
        gateRight: `${ae}lookGateDetail_gateRight`
      };

    function Me(ii, ui) {
      var Ui;
      let ei = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Ri = ce(ii),
        Wi = null === Ri ? null : `${ae}${Ri.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Ri}`,
        mi = null === Ri ? null : null !== (Ui = Ae[Ri]) && void 0 !== Ui ? Ui : null;
      if (ne(ui) && ei) {
        const Ui = fe(ii);
        return ui === je && li() && function(ii) {
          return Ve.includes(fe(ii))
        }(ii) ? {
          mode: Wi,
          detail: mi,
          next: `${ae}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: Wi,
          detail: mi,
          next: Fe(Ui) && !xe(Ui) ? `${ae}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Gi = ne(ui) ? oe(ii) : null;
      if (null === Gi) return {
        mode: Wi,
        detail: mi,
        next: null,
        nextState: null
      };
      const Ii = ce(Gi);
      return null === Ii || Ne(Gi) !== Ne(ii) ? {
        mode: Wi,
        detail: mi,
        next: `${ae}lookWrenchTurn`,
        nextState: null
      } : {
        mode: Wi,
        detail: mi,
        next: `${ae}lookWrenchNext`,
        nextState: `${ae}lookWrenchState_${Ii}`
      }
    }
    const be = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const Je = "Arc Caster",
      we = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      Be = (Object.values(we), "Jet Chestplate"),
      pe = "Nova Jet Chestplate",
      Le = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Ce = Object.values(Le);

    function iR(ii, ui, Ui) {
      return Math.min(function(ii) {
        return li() && Si(ii) >= 5 ? 20 : 10
      }(Ui), Math.floor(function(ii, ui) {
        return Math.max(0, ii) + (li() ? Math.max(0, ui) : 0)
      }(ii, ui) / 5))
    }

    function uR(ii, ui, Ui) {
      const ei = iR(ui, Ui, ii),
        Ri = Si(ii),
        Wi = (Ri >= 3 ? 55 : Ri >= 1 ? 50 : ii >= 8 ? 45 : 30) + ei,
        mi = Math.max(100 + ei, 2 * Wi);
      return {
        arcDamage: Wi,
        arcPierce: ii >= 7 ? 2 : 1,
        arcChain: ii >= 10,
        barrierMax: (Ri >= 4 ? 100 : Ri >= 2 ? 90 : ii >= 9 ? 80 : ii >= 6 ? 60 : 40) + 5 * ei,
        barrierRegenPerS: Ri >= 5 ? 20 : ii >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * ei,
        novaShieldRegenPerS: 32,
        bladeDamage: mi,
        bladePunch: Math.round(.5 * mi),
        forgeRank: ei
      }
    }
    const UR = {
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
    var eR = Ui(39313),
      RR = Ui(4575),
      WR = Ui(4573),
      mR = Ui(22),
      lR = Ui(2190),
      GR = Ui(1329),
      IR = Ui(1347),
      vR = Ui(1320),
      SR = Ui.n(vR);

    function PR(ii) {
      return !0 === ii.field
    }
    const DR = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function ZR(ii) {
      return DR.has(ii) ? `buildAFactory2Game:itemPlural_${(0,ai.Bd)(ii)}` : null
    }
    var XR = Ui(1470),
      QR = Ui(1845),
      zR = Ui(2778),
      YR = Ui(2579),
      dR = Ui(1867),
      sR = Ui(42453),
      OR = Ui(31),
      tR = Ui(42449),
      TR = Ui(45332);
    const qR = "baf2QuestView",
      hR = "baf2PlayerY",
      gR = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class rR {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = ii, this.view = {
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
      set(ii, ui) {
        var Ui, ei, Ri, Wi, mi, li, Gi, Ii;
        const vi = JSON.stringify(ii.baf2QuestName) === JSON.stringify(this.view.name),
          Si = new Set(this.view.rows.filter((ii => ii.done)).map((ii => ii.id))),
          Pi = new Set(this.view.rows.filter((ii => ii.justFinished)).map((ii => ii.id))),
          Di = ii.baf2QuestSide,
          Zi = null !== Di && !0 === ii.baf2QuestSideFocus;
        let Xi = !1,
          Qi = 0;
        const zi = ii.baf2QuestSteps.map((ii => {
            const ui = NR(ii, gR.has(ii[0]) ? ii[0] : "" + Qi++),
              Ui = vi && ui.done && !Si.has(ui.id);
            return ui.justFinished = Ui || vi && ui.done && Pi.has(ui.id), Xi ||= Ui, ui
          })),
          Yi = fR(zi);
        Yi >= 0 && !Zi && (zi[Yi].current = !0);
        const di = !vi && null !== ii.baf2QuestName,
          si = JSON.stringify(Di && [Di[0], Di[1]]),
          Oi = si === JSON.stringify(null !== (Ui = null === (ei = this.view.side) || void 0 === ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : null),
          ti = null !== Di && !this.sidesSeen.has(si);
        ti && this.sidesSeen.add(si), this.serverTutorial = null !== (Ri = ii.baf2QuestTutorial) && void 0 !== Ri ? Ri : "on", (null !== (Wi = ii.baf2QuestTutorialSeq) && void 0 !== Wi ? Wi : 0) >= this.pickSeq && this.endPick();
        const Ti = !vi || !Oi || ii.baf2QuestTier !== this.view.tier;
        this.view = {
          name: ii.baf2QuestName,
          rows: zi,
          reward: ii.baf2QuestReward,
          goal: ii.baf2QuestGoal,
          pulse: this.view.pulse + (Xi || di ? 1 : 0),
          itemNames: ui,
          side: Di && {
            name: [Di[0], Di[1]],
            row: {
              ...NR(Di[2], "side"),
              current: Zi
            },
            goal: null !== (mi = Di[3]) && void 0 !== mi ? mi : null
          },
          sideCameUpAt: ti ? Date.now() : this.view.sideCameUpAt,
          tier: ii.baf2QuestTier,
          core: ii.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (li = ii.baf2QuestAlso) && void 0 !== li ? li : [],
          depth: null !== (Gi = ii.baf2QuestDepth) && void 0 !== Gi ? Gi : null,
          tutorial: null !== (Ii = this.pickedTutorial) && void 0 !== Ii ? Ii : this.serverTutorial,
          tutorialKnown: !0
        }, this.dS(), Xi && this.scheduleClear(), Ti && this.requestBook()
      }
      setTutorial(ii) {
        return this.endPick(), this.pickedTutorial = ii, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.dS()
        }), TR.d), this.view = {
          ...this.view,
          tutorial: ii
        }, this.dS(), this.pickSeq
      }
      onPlayerY(ii) {
        const ui = Math.floor(ii);
        ui !== this.playerY && (this.playerY = ui, this.view.depth && OR.h.dS(hR, ui))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(ii) {
        this.view = {
          ...this.view,
          chapters: ii.baf2BookChapters
        }, this.dS()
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
            rows: this.view.rows.map((ii => ii.justFinished ? {
              ...ii,
              justFinished: !1
            } : ii))
          }, this.dS()
        }), 2400)
      }
      dS() {
        OR.h.dS(qR, this.view, !0)
      }
    }

    function kR(ii, ui) {
      return ii.sideCameUpAt > 0 && ui - ii.sideCameUpAt < 2400
    }

    function jR(ii) {
      return (null === ii.name || nR(ii)) && null === ii.side && null !== ii.chapters
    }

    function nR(ii) {
      var ui;
      return "quest_forgeOngoing" === (null === (ui = ii.name) || void 0 === ui ? void 0 : ui[0])
    }

    function VR(ii) {
      return ii.filter((ii => !gR.has(ii.key)))
    }

    function HR(ii) {
      return ii.key.startsWith("stepCraft")
    }

    function ER(ii, ui) {
      const Ui = new Set,
        ei = ii.side ? [...ii.rows, ii.side.row] : ii.rows;
      for (const Wi of ei)
        if (!Wi.done) {
          !Wi.item || ui && !HR(Wi) || Ui.add(Wi.item);
          for (const [ii, ui, ei] of null !== (Ri = Wi.chips) && void 0 !== Ri ? Ri : []) {
            var Ri;
            ui < ei && Ui.add(ii)
          }
        } return Ui
    }

    function fR(ii) {
      const ui = ii.findIndex((ii => !ii.done && !ii.away));
      return ui >= 0 ? ui : ii.findIndex((ii => !ii.done))
    }

    function NR(ii, ui) {
      let [Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si] = ii;
      return {
        id: ui,
        key: Ui,
        params: ei,
        item: Ri,
        amount: Wi,
        total: mi,
        done: li,
        chips: null !== Gi && void 0 !== Gi ? Gi : null,
        current: !1,
        away: !0 === Ii,
        madeFor: null !== vi && void 0 !== vi ? vi : [],
        also: null !== Si && void 0 !== Si ? Si : [],
        justFinished: !1
      }
    }
    const yR = "baf2QuestItems",
      KR = new Set;
    let cR = new Set,
      oR = null;

    function FR(ii) {
      var ui;
      const Ui = ni(ii.tutorial),
        ei = Ui ? ER(ii, !0) : KR;
      "inventory" === (null === (ui = GR.h.topDialog()) || void 0 === ui ? void 0 : ui.menu) ? (oR = null, (0, tR.t)(ei)) : oR = ei;
      const Ri = Ui ? ER(ii, !1) : KR;
      (0, sR.e)(Ri, cR) || (cR = Ri, OR.h.dS(yR, cR))
    }

    function xR() {
      const ii = OR.h.subscribe(qR, FR),
        ui = OR.h.subscribe("appManagerUpdated|menuStack", (ii => {
          "inventory" === (0, IR.w)(ii) && (() => {
            if (oR) {
              const ii = oR;
              oR = null, (0, tR.t)(ii)
            }
          })()
        }));
      return () => {
        OR.h.unsubscribe(ii), OR.h.unsubscribe(ui)
      }
    }

    function aR() {
      return (0, dR.c)(yR, (() => cR))
    }
    var AR = Ui(65456);
    const MR = [{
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

    function bR(ii, ui) {
      return [`Deposit Seed (${ii})`, {
        item: Lu[`${ii} Deposit`],
        amount: ui
      }]
    }
    const JR = Object.fromEntries([bR("Coal", 8), bR("Iron", 8), bR("Copper", 8), bR("Gold", 6), bR("Voltite", 4), bR("Uranium", 4)]),
      wR = "Relay Coil",
      BR = new Map;

    function pR(ii) {
      let ui = BR.get(ii);
      if (!ui) {
        const Ui = Math.max(1, ii);
        ui = MR.filter((ii => {
          var ui;
          return Ui >= ii.fromTier && Ui <= (null !== (ui = ii.untilTier) && void 0 !== ui ? ui : 1 / 0)
        })).map((ii => ii.later && Ui >= ii.later.tier ? {
          ...ii,
          weight: ii.later.weight
        } : ii)), BR.set(ii, ui)
      }
      return ui
    }

    function LR(ii) {
      return pR(ii).some((ii => {
        let {
          item: ui
        } = ii;
        return ui === wR
      }))
    }

    function CR(ii, ui) {
      var Ui, ei;
      const Ri = null !== (Ui = null === (ei = MR.find((ui => ui.item === ii))) || void 0 === ei ? void 0 : ei.amount) && void 0 !== Ui ? Ui : 1;
      return ui && ii === wR ? 2 * Ri : Ri
    }

    function iW(ii) {
      return ii.startsWith("Deposit Seed (")
    }

    function uW(ii, ui) {
      const Ui = pR(ii);
      return ui ? Ui.filter((ii => ui(ii.item))) : Ui
    }

    function UW(ii) {
      return ii.reduce(((ii, ui) => ii + ui.weight), 0)
    }

    function eW(ii, ui) {
      const Ui = uW(ii, ui),
        ei = UW(Ui);
      return Ui.map((ii => ({
        find: ii,
        chance: ii.weight / ei
      })))
    }
    const RW = 6e4,
      WW = new Intl.NumberFormat("en-US");

    function mW(ii, ui) {
      const Ui = ii >= 10 ? Math.round(ii) : Math.round(10 * ii) / 10;
      return 0 === Ui ? "0" : `${ui}${WW.format(Ui)}`
    }

    function lW(ii) {
      return ii < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? WW.format(ii) : ii < 1e6 ? `${ii<1e5?Math.floor(ii/100)/10:Math.floor(ii/1e3)}k` : Math.floor(ii / 1e5) / 10 + "M"
    }

    function GW(ii) {
      return ii < 0 ? "\u2212" + -ii : String(ii)
    }

    function IW(ii, ui) {
      const Ui = Math.max(1, Math.round(ui));
      if (Ui < 60) return ii("buildAFactory2Game:durationSeconds", {
        seconds: String(Ui)
      });
      const ei = Math.round(Ui / 60);
      if (ei < 60) return ii("buildAFactory2Game:durationMinutes", {
        minutes: String(ei)
      });
      const Ri = String(Math.floor(ei / 60));
      return ei % 60 === 0 ? ii("buildAFactory2Game:durationWholeHours", {
        hours: Ri
      }) : ii("buildAFactory2Game:durationHours", {
        hours: Ri,
        minutes: String(ei % 60)
      })
    }
    var vW = Ui(65464),
      SW = Ui(1366);

    function PW(ii, ui) {
      return null !== ii && ii > ui + 1
    }

    function DW(ii) {
      const ui = 100 * ii;
      return String(ui <= 0 || ui >= 1 ? Math.round(ui) : Math.max(.1, Math.round(10 * ui) / 10))
    }

    function ZW(ii) {
      let {
        item: ui,
        amount: Ui
      } = ii;
      return (0, SW.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, SW.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), Ui > 1 && (0, SW.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Ui]
        })]
      })
    }

    function XW(ii) {
      let {
        label: ui,
        names: Ui
      } = ii;
      const [Ri, Wi] = (0, ei.useState)(!1), mi = Ui.join(" / ");
      return (0, SW.jsxs)(SW.Fragment, {
        children: [(0, SW.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: mi,
          "aria-expanded": Ri,
          onClick: () => {
            Wi(!Ri)
          },
          children: ui
        }), Ri && (0, SW.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: mi
        })]
      })
    }

    function QW(ii) {
      let {
        tier: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), {
        key: ei,
        params: Ri
      } = Di(ui, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), Wi = Ui(`buildAFactory2Game:${ei}`, Ri);
      return (0, SW.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, SW.jsx)(QR.e, {
          name: "lock"
        }), Wi]
      })
    }
    const zW = (0, ei.createContext)(null);

    function YW() {
      const {
        t: ii
      } = (0, XR.H)(), ui = (0, ei.useContext)(zW);
      return (0, ei.useEffect)((() => null === ui || void 0 === ui ? void 0 : ui()), [ui]), (0, SW.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: ii("buildAFactory2Game:recipeForQuest"),
        "aria-label": ii("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function dW(ii) {
      let {
        title: ui,
        count: Ui,
        children: Ri,
        startOpen: Wi = !0
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), [li, Gi] = (0, ei.useState)((() => Wi && !(0, vW.b)())), [Ii, vi] = (0, ei.useState)(0), Si = (0, ei.useCallback)((() => (vi((ii => ii + 1)), () => {
        vi((ii => ii - 1))
      })), []);
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2Recipes", {
          Open: li
        }),
        children: [(0, SW.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Gi(!li)
          },
          "aria-expanded": li,
          children: [mi("buildAFactory2Game:recipesToggle", {
            title: ui,
            count: String(Ui)
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: li ? "\u25be" : "\u25b8"
          })]
        }), li && (0, SW.jsxs)(zW.Provider, {
          value: Si,
          children: [(0, SW.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Ri
          }), Ii > 0 && (0, SW.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, SW.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), mi("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const sW = "buildAFactory2Game:",
      OW = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const tW = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      TW = {
        "Uranium Grit": Wi,
        "Raw Uranium": Wi
      };

    function qW(ii) {
      var ui;
      return null !== (ui = TW[ii]) && void 0 !== ui ? ui : Math.max(Wu(ii), tW[ii] ? Wu(tW[ii]) : 1, function(ii) {
        const ui = Ri.findIndex((ui => ui.cost.some((ui => ui.item === ii))));
        return ui > Wi ? ui : 1
      }(ii))
    }

    function hW(ii, ui) {
      return gW(ui) ? qW(ui) : function(ii) {
        if (OW.has(ii)) return 1;
        const ui = Ri.findIndex((ui => ui.newDeposits.some((ui => {
          let {
            block: Ui
          } = ui;
          return Ui === ii
        }))));
        return ui < 0 ? 1 : ui + 1
      }(ii)
    }

    function gW(ii) {
      return ii in TW || Si(qW(ii)) > 0
    }

    function rW(ii, ui) {
      return xu(ii, {
        coupled: !1,
        taught: null,
        atomic: li() && ui >= 11
      }).recipes
    }

    function kW(ii, ui) {
      const Ui = Pi(ii, ui, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Si(ii) > 0);
      return "open" === Ui || "locked" === Ui
    }

    function jW(ii, ui) {
      return ii.map(((ii, Ui) => ({
        value: ii,
        idx: Ui,
        tier: ui(ii)
      }))).sort(((ii, ui) => ii.tier - ui.tier || ii.idx - ui.idx)).map((ii => {
        let {
          value: ui
        } = ii;
        return ui
      }))
    }

    function nW(ii, ui, Ui) {
      const ei = Pi(ii, ui);
      if ("hidden" === ei || "open" === ei) return null;
      if ("teaser" === ei) return {
        tag: {
          translationKey: `${sW}${Ui?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${sW}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Ri = Di(ii, {
          tier: Ui ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        Wi = Di(ii, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${sW}${Ri.key}`,
          params: Ri.params
        },
        reason: {
          translationKey: `${sW}${Wi.key}`,
          params: Wi.params
        }
      }
    }

    function VW(ii) {
      return !iW(ii)
    }

    function HW(ii) {
      let {
        seconds: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)();
      return (0, SW.jsx)(dW, {
        title: Ui("buildAFactory2Game:recipesCuts", {
          seconds: ui
        }),
        count: 1,
        children: (0, SW.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, SW.jsx)(ZW, {
            item: "Maple Sapling",
            amount: 1
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, SW.jsx)(ZW, {
            item: "Maple Log",
            amount: 1
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ui("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function EW(ii) {
      let {
        fertilised: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)();
      return (0, SW.jsxs)(dW, {
        title: Ui("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, SW.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, SW.jsx)(ZW, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, SW.jsx)(ZW, {
            item: "Wheat",
            amount: 1
          }), (0, SW.jsx)(ZW, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ui("buildAFactory2Game:recipeField")
          })]
        }), (0, SW.jsxs)("li", {
          className: SR()("Baf2Recipe", {
            InUse: ui
          }),
          children: [(0, SW.jsx)(ZW, {
            item: "Fertiliser",
            amount: 1
          }), (0, SW.jsx)("span", {
            className: "Baf2RecipeName",
            children: Ui("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function fW(ii) {
      let {
        tier: ui,
        seconds: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = function(ii) {
        return ii >= 5 ? Xu : Zu
      }(ui);
      return (0, SW.jsx)(dW, {
        title: ei("buildAFactory2Game:recipesBringsUp", {
          seconds: Ui
        }),
        count: Ri.length,
        children: Ri.map((ii => {
          let {
            item: ui,
            chance: Ui
          } = ii;
          return (0, SW.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, SW.jsx)(ZW, {
              item: ui,
              amount: 1
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(ei, ui)
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ei("buildAFactory2Game:recipeChance", {
                percent: DW(Ui)
              })
            })]
          }, ui)
        }))
      })
    }

    function NW(ii) {
      let {
        tier: ui,
        seconds: Ui,
        noSeeds: ei,
        doubleRelay: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), mi = aR(), li = eW(ui, ei ? VW : void 0), Gi = ei && eW(ui).length > li.length, Ii = LR(ui);
      return (0, SW.jsxs)(dW, {
        title: Wi("buildAFactory2Game:recipesRecycles", {
          seconds: Ui
        }),
        count: li.length,
        children: [li.map((ii => {
          let {
            find: ui,
            chance: Ui
          } = ii;
          return (0, SW.jsxs)("li", {
            className: "Baf2Recipe",
            children: [mi.has(ui.item) && (0, SW.jsx)(YW, {}), (0, SW.jsx)(ZW, {
              item: ui.item,
              amount: CR(ui.item, Ri)
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(Wi, ui.item)
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Wi("buildAFactory2Game:recipeChance", {
                percent: DW(Ui)
              })
            })]
          }, ui.item)
        })), Gi && (0, SW.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, SW.jsx)("span", {
            className: "Baf2RecipeName",
            children: Wi("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Ii && (0, SW.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, SW.jsx)("span", {
            className: "Baf2RecipeName",
            children: Wi("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function yW(ii) {
      let {
        tier: ui,
        seconds: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = Object.entries(JR).filter((ii => {
        let [, {
          item: Ui
        }] = ii;
        return kW(qW(Ui), ui, gW(Ui))
      }));
      return (0, SW.jsx)(dW, {
        title: ei("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Ui
        }),
        count: Ri.length,
        children: Ri.map((ii => {
          let [ui, {
            item: Ui,
            amount: Ri
          }] = ii;
          return (0, SW.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, SW.jsx)(ZW, {
              item: ui,
              amount: 1
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, SW.jsx)(ZW, {
              item: Ui,
              amount: Ri
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(ei, Ui)
            })]
          }, ui)
        }))
      })
    }

    function KW(ii) {
      let {
        tier: ui,
        seconds: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = aR(), Wi = jW(Object.entries(Lu).filter((ii => {
        let [Ui, ei] = ii;
        return kW(hW(Ui, ei), ui, gW(ei))
      })), (ii => {
        let [ui, Ui] = ii;
        return hW(ui, Ui)
      }));
      return (0, SW.jsx)(dW, {
        title: ei("buildAFactory2Game:recipesDigs", {
          seconds: Ui
        }),
        count: Wi.length,
        children: Wi.map((ii => {
          let [Ui, Wi] = ii;
          const mi = hW(Ui, Wi),
            li = mi > ui ? mi : null,
            Gi = Cu[Ui],
            Ii = null === li && Ri.has(Wi);
          return (0, SW.jsxs)("li", {
            className: SR()("Baf2Recipe", {
              Locked: null !== li,
              Far: PW(li, ui)
            }),
            children: [Ii && (0, SW.jsx)(YW, {}), (0, SW.jsx)(ZW, {
              item: Ui,
              amount: 1
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, SW.jsx)(ZW, {
              item: Wi,
              amount: 1
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(ei, Wi)
            }), void 0 !== Gi && (0, SW.jsx)("span", {
              className: "Baf2RecipeMore",
              children: ei("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Gi)
              })
            }), null !== li && (0, SW.jsx)(QW, {
              tier: li
            })]
          }, Ui)
        }))
      })
    }

    function cW(ii) {
      var ui;
      let {
        def: Ui,
        seconds: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)();
      return (0, SW.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, SW.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (ui = Ui.fuels) && void 0 !== ui ? ui : []).map((ii => (0, SW.jsx)(ZW, {
            item: ii,
            amount: 1
          }, ii))), (0, SW.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, SW.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, SW.jsx)(QR.e, {
              name: "bolt"
            }), Ri("buildAFactory2Game:recipePower", {
              power: mu(Ui.powerMade),
              seconds: ei
            })]
          })]
        })
      })
    }

    function oW(ii) {
      let {
        def: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)();
      return (0, SW.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, SW.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, SW.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, SW.jsx)(QR.e, {
              name: "bolt"
            }), Ui("buildAFactory2Game:recipeMixer", {
              cryo: mW((0, lu.A)(ui, ui.cryoMade), "")
            })]
          })
        })
      })
    }

    function FW(ii) {
      let {
        def: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)();
      return (0, SW.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, SW.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, SW.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, SW.jsx)(QR.e, {
              name: "bolt"
            }), Ui("buildAFactory2Game:recipeCondenser", {
              power: mW((0, lu.A)(ui, ui.powerPerOp), ""),
              water: mW((0, lu.A)(ui, ui.fluidMade), "")
            })]
          })
        })
      })
    }

    function xW(ii) {
      let {
        kind: ui,
        def: Ui,
        input: ei,
        tier: Ri,
        noSeeds: Wi = !1,
        doubleRelay: mi = !1
      } = ii;
      const li = String(Ui.opMs / 1e3);
      return Ju(Ui) ? (0, SW.jsx)(HW, {
        seconds: li
      }) : Ui.field ? (0, SW.jsx)(EW, {
        fertilised: null !== ei
      }) : Ui.table ? (0, SW.jsx)(fW, {
        tier: Ri,
        seconds: li
      }) : Ui.recycles ? (0, SW.jsxs)(SW.Fragment, {
        children: [(0, SW.jsx)(NW, {
          tier: Ri,
          seconds: li,
          noSeeds: Wi,
          doubleRelay: mi
        }), (0, SW.jsx)(yW, {
          tier: Ri,
          seconds: li
        })]
      }) : bu(Ui) ? (0, SW.jsx)(KW, {
        tier: Ri,
        seconds: li
      }) : void 0 !== Ui.fluidMade ? (0, SW.jsx)(FW, {
        def: Ui
      }) : void 0 !== Ui.cryoMade ? (0, SW.jsx)(oW, {
        def: Ui
      }) : void 0 !== Ui.powerMade ? (0, SW.jsx)(cW, {
        def: Ui,
        seconds: li
      }) : (0, SW.jsx)(aW, {
        kind: ui,
        input: ei,
        tier: Ri,
        seconds: li
      })
    }

    function aW(ii) {
      let {
        kind: ui,
        input: Ui,
        tier: ei,
        seconds: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), mi = aR(), li = jW(function(ii) {
        const ui = new Map;
        for (const Ri of ii) {
          var Ui, ei;
          const ii = [Ri.output, Ri.outputAmount, Ri.inputAmount, null === (Ui = Ri.bonus) || void 0 === Ui ? void 0 : Ui.item, null === (ei = Ri.bonus) || void 0 === ei ? void 0 : ei.chance].join("|"),
            Wi = ui.get(ii);
          Wi ? Wi.inputs.push(Ri.input) : ui.set(ii, {
            inputs: [Ri.input],
            inputAmount: Ri.inputAmount,
            output: Ri.output,
            outputAmount: Ri.outputAmount,
            bonus: Ri.bonus
          })
        }
        return [...ui.values()]
      }(rW(ui, ei).filter(UU)), (ii => qW(ii.output))).filter((ii => kW(qW(ii.output), ei, gW(ii.output))));
      return (0, SW.jsx)(dW, {
        title: Wi("buildAFactory2Game:recipesEach", {
          seconds: Ri
        }),
        count: li.length,
        children: li.map((ii => {
          const ui = null !== Ui && ii.inputs.includes(Ui),
            Ri = ii.inputs.length > 3 ? [ui ? Ui : ii.inputs[0]] : ii.inputs,
            li = qW(ii.output) > ei ? qW(ii.output) : null,
            Gi = null === li && mi.has(ii.output);
          return (0, SW.jsxs)("li", {
            className: SR()("Baf2Recipe", {
              InUse: ui,
              Locked: null !== li,
              Far: PW(li, ei)
            }),
            children: [Gi && (0, SW.jsx)(YW, {}), Ri.map(((ui, Ui) => (0, SW.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Ui > 0 && (0, SW.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, SW.jsx)(ZW, {
                item: ui,
                amount: ii.inputAmount
              })]
            }, ui))), Ri.length < ii.inputs.length && (0, SW.jsx)(XW, {
              label: Wi("buildAFactory2Game:recipeMore", {
                count: String(ii.inputs.length - Ri.length)
              }),
              names: ii.inputs.filter((ii => !Ri.includes(ii))).map((ii => (0, AR.g)(Wi, ii)))
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, SW.jsx)(ZW, {
              item: ii.output,
              amount: ii.outputAmount
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(Wi, ii.output)
            }), ii.bonus && (0, SW.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [Wi("buildAFactory2Game:recipeBonus", {
                percent: DW(ii.bonus.chance)
              }), (0, SW.jsx)(ZW, {
                item: ii.bonus.item,
                amount: 1
              })]
            }), null !== li && (0, SW.jsx)(QW, {
              tier: li
            })]
          }, `${ii.output}|${ii.inputs[0]}`)
        }))
      })
    }

    function AW(ii) {
      let {
        taught: ui,
        tier: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = aR(), Wi = jW(Object.values(ou), (ii => ii.tier)).filter((ii => kW(ii.tier, Ui)));
      return (0, SW.jsx)(dW, {
        title: ei("buildAFactory2Game:benchCanMake"),
        count: Wi.length,
        startOpen: !1,
        children: Wi.map((ii => {
          const Wi = ii.tier > Ui,
            mi = !Wi && Ri.has(ii.output);
          return (0, SW.jsxs)("li", {
            className: SR()("Baf2Recipe", {
              InUse: ii.output === ui,
              Locked: Wi,
              Far: PW(Wi ? ii.tier : null, Ui)
            }),
            children: [mi && (0, SW.jsx)(YW, {}), (0, SW.jsx)(ZW, {
              item: ii.output,
              amount: ii.outputAmount
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(ei, ii.output)
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), ii.inputs.map((ii => (0, SW.jsx)(ZW, {
              item: ii.item,
              amount: ii.amount
            }, ii.item))), Wi && (0, SW.jsx)(QW, {
              tier: ii.tier
            })]
          }, ii.output)
        }))
      })
    }
    var MW, bW, JW, wW, BW;
    const pW = hu.Generator,
      LW = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      CW = 1e3 * (null !== (MW = pW.powerMade) && void 0 !== MW ? MW : 0) / pW.opMs,
      im = Math.min(...(null !== (bW = pW.fuels) && void 0 !== bW ? bW : []).map((ii => pu[ii]))) / 1e3,
      um = hu["Volt Engine"],
      Um = 1e3 * (null !== (JW = um.powerMade) && void 0 !== JW ? JW : 0) / um.opMs,
      em = pu[null !== (wW = null === (BW = um.fuels) || void 0 === BW ? void 0 : BW[0]) && void 0 !== wW ? wW : ""] / 1e3;

    function Rm(ii) {
      let {
        item: ui,
        label: Ui,
        value: ei,
        note: Ri,
        dim: Wi
      } = ii;
      return (0, SW.jsxs)("li", {
        className: SR()("Baf2PowerRow", {
          Dim: Wi
        }),
        children: [(0, SW.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, SW.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, SW.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Ui
          }), Ri && (0, SW.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Ri
          })]
        }), (0, SW.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: ei
        })]
      })
    }

    function Wm(ii, ui, Ui, ei) {
      var Ri;
      const Wi = void 0 === ei ? hu[ii] : function(ii, ui) {
          if (null === ui) return ii;
          let Ui = Uu.get(ui);
          return Ui || (Ui = {
            ...ii,
            powerPerOp: uu(ii, ui),
            farmMob: ui
          }, Uu.set(ui, Ui)), Ui
        }(hu[ii], ei),
        mi = ui && Wi.couplable ? Eu(Wi, Ui) : Wi;
      return 1e3 * (null !== (Ri = mi.powerPerOp) && void 0 !== Ri ? Ri : 0) / mi.opMs
    }

    function mm(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li, Gi;
      let {
        message: Ii
      } = ii;
      const {
        t: vi
      } = (0, XR.H)(), Si = (ii, ui) => vi("buildAFactory2Game:powerPerSecond", {
        rate: mW(ii, ui)
      }), [Pi, Di] = Ii.baf2PowerGenerators, Zi = Ii.baf2PowerGeneratorFuel, Xi = Ii.baf2PowerSunPanels, Qi = null !== (ui = Ii.baf2PowerSunShare) && void 0 !== ui ? ui : 1, zi = Ii.baf2PowerVaults, Yi = Ii.baf2PowerUsers, [di, si] = null !== (Ui = Ii.baf2PowerEngines) && void 0 !== Ui ? Ui : [0, 0], Oi = null !== (ei = Ii.baf2PowerEngineCells) && void 0 !== ei ? ei : 0, ti = null !== (Ri = Ii.baf2PowerPads) && void 0 !== Ri ? Ri : 0, Ti = null !== (Wi = Ii.baf2PowerCharge) && void 0 !== Wi ? Wi : 0, [qi, gi] = null !== (mi = Ii.baf2PowerReactors) && void 0 !== mi ? mi : [0, 0], [ri, ki] = null !== (li = Ii.baf2PowerBatteries) && void 0 !== li ? li : [0, 0];
      let ji = vi("buildAFactory2Game:powerEngineCells", {
        amount: String(Oi)
      });
      Oi > 0 && si > 0 && (ji = vi("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Oi),
        time: IW(vi, Oi * em / si)
      }));
      let ni = vi("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Zi)
      });
      Zi > 0 && Di > 0 && (ni = vi("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Zi),
        time: IW(vi, Zi * im / Di)
      }));
      const Vi = Pi + di + Xi + qi;
      return (0, SW.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, SW.jsxs)("section", {
          children: [(0, SW.jsxs)("h3", {
            children: [vi("buildAFactory2Game:powerMaking"), (0, SW.jsx)("span", {
              children: Si(Ii.baf2PowerMadePerS, "+")
            })]
          }), (0, SW.jsxs)("ul", {
            children: [0 === Vi && (0, SW.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: vi("buildAFactory2Game:powerNoMakers")
            }), Pi > 0 && (0, SW.jsx)(Rm, {
              item: "Generator",
              label: `${(0,AR.g)(vi,"Generator")} \xd7${Pi}`,
              note: `${vi("buildAFactory2Game:powerRunning",{amount:String(Di)})} \xb7 ${ni}`,
              value: Si(Di * CW, "+"),
              dim: 0 === Di
            }), di > 0 && (0, SW.jsx)(Rm, {
              item: "Volt Engine",
              label: `${(0,AR.g)(vi,"Volt Engine")} \xd7${di}`,
              note: `${vi("buildAFactory2Game:powerRunning",{amount:String(si)})} \xb7 ${ji}`,
              value: Si(si * Um, "+"),
              dim: 0 === si
            }), Xi > 0 && (0, SW.jsx)(Rm, {
              item: "Solar Panel",
              label: `${(0,AR.g)(vi,"Solar Panel")} \xd7${Xi}`,
              note: vi(Qi < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: Si(4 * Xi * Qi, "+")
            }), qi > 0 && (0, SW.jsx)(Rm, {
              item: "Reactor Frame",
              label: `${vi("buildAFactory2Game:powerReactors")} \xd7${qi}`,
              note: vi("buildAFactory2Game:powerRunning", {
                amount: String(gi)
              }),
              value: Si(null !== (Gi = Ii.baf2PowerReactorPerS) && void 0 !== Gi ? Gi : 0, "+"),
              dim: 0 === gi
            })]
          })]
        }), (0, SW.jsxs)("section", {
          children: [(0, SW.jsxs)("h3", {
            children: [vi("buildAFactory2Game:powerStorage"), (0, SW.jsx)("span", {
              children: mu(Ii.baf2PowerCap)
            })]
          }), (zi > 0 || ri > 0) && (0, SW.jsxs)("ul", {
            children: [zi > 0 && (0, SW.jsx)(Rm, {
              item: "Charge Vault",
              label: `${(0,AR.g)(vi,"Charge Vault")} \xd7${zi}`,
              value: `+${mu(8e3*zi)}`
            }), ri > 0 && (0, SW.jsx)(Rm, {
              item: "Battery Cell",
              label: `${vi("buildAFactory2Game:powerBatteries")} \xd7${ri}`,
              value: `+${mu(ki)}`
            })]
          })]
        }), (0, SW.jsxs)("section", {
          children: [(0, SW.jsxs)("h3", {
            children: [vi("buildAFactory2Game:powerUsing"), (0, SW.jsx)("span", {
              children: Si(Ii.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, SW.jsxs)("ul", {
            children: [0 === Yi.length && 0 === ti && 0 === Ti && (0, SW.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: vi("buildAFactory2Game:powerNoUsers")
            }), Yi.map((ii => {
              let [ui, Ui, ei, Ri, Wi = 1, mi] = ii, li = Ui ? vi(LW[Wi - 1], {
                name: (0, AR.g)(vi, ui)
              }) : (0, AR.g)(vi, ui);
              return void 0 !== mi && (li = vi("buildAFactory2Game:powerFarmName", {
                name: li,
                mob: vi(Li(mi))
              })), (0, SW.jsx)(Rm, {
                item: ui,
                label: `${li} \xd7${ei}`,
                note: vi("buildAFactory2Game:powerRunning", {
                  amount: String(Ri)
                }),
                value: Ri > 0 ? Si(Ri * Wm(ui, Ui, Wi, mi), "\u2212") : vi("buildAFactory2Game:powerIdle"),
                dim: 0 === Ri
              }, `${ui}|${Ui}|${Wi}|${mi}`)
            })), ti > 0 && (0, SW.jsx)(Rm, {
              item: "Charging Pad",
              label: `${(0,AR.g)(vi,"Charging Pad")} \xd7${ti}`,
              value: vi("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Ti > 0 && (0, SW.jsx)(Rm, {
              item: "Homestead Core",
              label: vi("buildAFactory2Game:powerCharge"),
              value: Si(Ti, "\u2212")
            }), Ii.baf2PowerStarved > 0 && (0, SW.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, SW.jsx)(QR.e, {
                name: "triangle-exclamation"
              }), vi("buildAFactory2Game:powerStarved", {
                amount: String(Ii.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var lm = Ui(7291),
      Gm = Ui(1939),
      Im = Ui(6951);
    class Sm extends Im.c {}

    function Pm(ii, ui) {
      const Ui = () => {
          const Ui = ii.get();
          if (!Ui || !ui) return Ui;
          const [ei, Ri, Wi] = Ui.baf2PowerAt;
          return ei === ui[0] && Ri === ui[1] && Wi === ui[2] ? Ui : null
        },
        [Ri, Wi] = (0, ei.useState)(Ui);
      return (0, ei.useEffect)((() => (Wi(Ui()), ii.subscribe((() => {
        Wi(Ui())
      })))), [ii, ...null !== ui && void 0 !== ui ? ui : []]), Ri
    }

    function Dm(ii) {
      return {
        stored: ii.baf2PowerStored,
        cap: ii.baf2PowerCap,
        madePerS: ii.baf2PowerMadePerS,
        usedPerS: ii.baf2PowerUsedPerS
      }
    }

    function Zm(ii) {
      let {
        stored: ui,
        cap: Ui
      } = ii;
      return (0, SW.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, SW.jsx)("div", {
          style: {
            width: `${Math.min(100,100*ui/Math.max(1,Ui))}%`
          }
        })
      })
    }

    function Xm(ii) {
      let {
        figures: ui,
        labelled: Ui = !1
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = ui.madePerS - ui.usedPerS, {
        text: Wi,
        draining: mi
      } = function(ii, ui) {
        let {
          stored: Ui,
          cap: ei,
          madePerS: Ri,
          usedPerS: Wi
        } = ui;
        const mi = Ri - Wi;
        return Ui >= ei ? {
          text: ii("buildAFactory2Game:powerFull"),
          draining: !1
        } : mi > .05 ? {
          text: ii("buildAFactory2Game:powerFullIn", {
            time: IW(ii, (ei - Ui) / mi)
          }),
          draining: !1
        } : mi < -.05 ? {
          text: ii("buildAFactory2Game:powerEmptyIn", {
            time: IW(ii, Ui / -mi)
          }),
          draining: !0
        } : {
          text: ii("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(ei, ui);
      return (0, SW.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, SW.jsx)(Zm, {
          stored: ui.stored,
          cap: ui.cap
        }), (0, SW.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, SW.jsx)("span", {
            children: ei(Ui ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: mu(ui.stored),
              cap: mu(ui.cap)
            })
          }), (0, SW.jsxs)("span", {
            className: SR()("Baf2PowerNet", {
              Draining: mi
            }),
            children: [ei("buildAFactory2Game:powerPerSecond", {
              rate: mW(Math.abs(Ri), Ri < 0 ? "\u2212" : "+")
            }), " \xb7 ", Wi]
          })]
        })]
      })
    }

    function Qm(ii) {
      let {
        stored: ui,
        cap: Ui,
        rates: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)();
      return ei ? (0, SW.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, SW.jsx)(Xm, {
          figures: {
            stored: ui,
            cap: Ui,
            madePerS: ei[0],
            usedPerS: ei[1]
          },
          labelled: !0
        })
      }) : (0, SW.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, SW.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, SW.jsx)(Zm, {
            stored: ui,
            cap: Ui
          }), (0, SW.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, SW.jsx)("span", {
              children: Ri("buildAFactory2Game:powerStoredLabelled", {
                stored: mu(ui),
                cap: mu(Ui)
              })
            })
          })]
        })
      })
    }

    function zm(ii) {
      let {
        store: ui,
        close: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = Pm(ui);
      return (0, SW.jsx)(lm.d, {
        close: Ui,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2PowerTitle",
                children: ei("buildAFactory2Game:powerTitle")
              }), (0, SW.jsx)("p", {
                children: ei("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, SW.jsx)(Gm.h, {
              onClick: Ui
            })]
          }), Ri && (0, SW.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, SW.jsx)(Xm, {
              figures: Dm(Ri)
            }), (0, SW.jsx)(mm, {
              message: Ri
            })]
          })]
        })
      })
    }

    function Ym(ii) {
      var ui;
      let {
        kind: Ui,
        def: Ri,
        Ue: Wi,
        power: mi,
        stored: li,
        cap: Gi
      } = ii;
      const {
        t: Ii
      } = (0, XR.H)(), vi = Pm(mi, Wi), [Si, Pi] = (0, ei.useState)(!1);
      return (0, SW.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, SW.jsx)(xW, {
          kind: Ui,
          def: Ri,
          input: null,
          tier: null !== (ui = null === vi || void 0 === vi ? void 0 : vi.baf2PowerTier) && void 0 !== ui ? ui : 1
        }), (0, SW.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Ii("buildAFactory2Game:powerTitle")
        }), vi && (0, SW.jsx)(Xm, {
          figures: Dm(vi)
        }), !vi && (0, SW.jsx)(Qm, {
          stored: li,
          cap: Gi,
          rates: null
        }), vi && (0, SW.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Pi(!Si)
          },
          "aria-expanded": Si,
          children: Ii(Si ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), vi && Si && (0, SW.jsx)(mm, {
          message: vi
        })]
      })
    }
    class dm {
      constructor(ii) {
        this.sendMessageToServer = ii, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(ii, ui) {
        this.sendMessageToServer(ii, ui)
      }
      sendIslandEdit(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Ui, this.send(ii, ui), this.islandEdits.count
      }
      syncIslandEdits(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Ui
        } = this, ei = ui - Ui.lastAtMs < TR.d;
        Ui.count = ei ? Math.max(Ui.count, ii) : ii
      }
    }
    const sm = (0, ei.createContext)(null);

    function Om() {
      const ii = (0, ei.useContext)(sm);
      if (!ii) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return ii
    }

    function tm(ii, ui) {
      return null !== ui && void 0 !== ui ? ui : 1 === ii
    }

    function Tm(ii, ui) {
      return ii.every((ii => {
        var Ui;
        let [ei, , Ri] = ii;
        return !tm(Ri, null === (Ui = ui.get(ei)) || void 0 === Ui ? void 0 : Ui.OS)
      }))
    }

    function qm(ii, ui, Ui) {
      if (0 === ii.size) return ii;
      const ei = new Map(ii);
      for (const [Ri, Wi] of ii) {
        const ii = ui.find((ii => {
          let [ui] = ii;
          return ui === Ri
        }));
        (!ii || Wi.OS === (1 === ii[2]) || Wi.atMs < Ui) && ei.delete(Ri)
      }
      return ei
    }

    function hm(ii) {
      var ui;
      let {
        Ue: Ui,
        input: Ri,
        drops: Wi,
        seconds: mi
      } = ii;
      const {
        t: li
      } = (0, XR.H)(), Gi = Om(), [Ii, vi] = (0, ei.useState)(new Map);
      (0, ei.useEffect)((() => {
        Wi && vi((ii => qm(ii, Wi, Date.now() - TR.d)))
      }), [Wi]), (0, ei.useEffect)((() => {
        const ii = function(ii, ui) {
          let Ui = null;
          for (const {
              atMs: ei
            }
            of ii.values()) Ui = null === Ui ? ei : Math.min(Ui, ei);
          return null === Ui ? null : Ui + ui
        }(Ii, TR.d);
        if (null === ii || !Wi) return;
        const ui = setTimeout((() => {
          vi((ii => qm(ii, Wi, Date.now() - TR.d)))
        }), Math.max(0, ii - Date.now()) + 1);
        return () => {
          clearTimeout(ui)
        }
      }), [Ii, Wi]);
      const Si = Ci(Ri),
        Pi = null !== Si && null !== Wi && Tm(Wi, Ii),
        Di = function(ii, ui, Ui) {
          return null === ii || null === ui || Tm(ui, Ui) ? 0 : Ji[Mi[ii]]
        }(Si, Wi, Ii);
      return (0, SW.jsxs)(dW, {
        title: li("buildAFactory2Game:farmDropsTitle", {
          seconds: mi
        }),
        count: null !== (ui = null === Wi || void 0 === Wi ? void 0 : Wi.length) && void 0 !== ui ? ui : 0,
        children: [Di > 0 && (0, SW.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: li("buildAFactory2Game:farmDropsPower", {
            power: String(Di)
          })
        }), (null === Si || !Wi) && (0, SW.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: li("buildAFactory2Game:farmDropsEmpty")
        }), Pi && (0, SW.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: li("buildAFactory2Game:farmDropsAllVoided")
        }), null !== Si && (null === Wi || void 0 === Wi ? void 0 : Wi.map((ii => {
          var ui;
          let [ei, Ri, Wi] = ii;
          const mi = Ri < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            Si = tm(Wi, null === (ui = Ii.get(ei)) || void 0 === ui ? void 0 : ui.OS);
          return (0, SW.jsxs)("li", {
            className: SR()("Baf2Recipe Baf2FarmDrop", {
              Voided: !Si
            }),
            children: [(0, SW.jsx)(ZW, {
              item: ei,
              amount: 1
            }), (0, SW.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, AR.g)(li, ei)
            }), (0, SW.jsx)("span", {
              className: "Baf2FarmRate",
              children: li(mi, {
                amount: String(Ri)
              })
            }), (0, SW.jsx)("button", {
              type: "button",
              className: SR()("Baf2FarmToggle SmallTextBold", {
                Kept: Si
              }),
              "aria-pressed": Si,
              onClick: () => {
                vi(new Map(Ii).set(ei, {
                  OS: !Si,
                  atMs: Date.now()
                })), Gi.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Ui[0], Ui[1], Ui[2]],
                  baf2FarmVoidItem: ei
                })
              },
              children: li(Si ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, ei)
        })))]
      })
    }
    var gm;
    const rm = String(null !== (gm = hu.Synthesizer.waterPerOp) && void 0 !== gm ? gm : 0);

    function km(ii) {
      let {
        Ue: ui,
        taught: Ui
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), Wi = Om(), [mi, li] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        null !== mi && Ui === mi && li(null)
      }), [mi, Ui]);
      const Gi = null !== mi && void 0 !== mi ? mi : Ui;
      let Ii = Ri("buildAFactory2Game:synthPick");
      return null !== Gi && (Ii = Ri("buildAFactory2Game:synthGrows", {
        name: (0, AR.g)(Ri, Gi),
        input: (0, AR.g)(Ri, Qu),
        water: rm
      })), (0, SW.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, SW.jsx)("div", {
          className: SR()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Gi
          }),
          children: Ii
        }), (0, SW.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: zu.map(((ii, Ui) => {
            const ei = (0, AR.g)(Ri, ii),
              mi = ii === Gi;
            return (0, SW.jsx)("li", {
              children: (0, SW.jsx)("button", {
                type: "button",
                className: SR()("Baf2SynthTile", {
                  Selected: mi
                }),
                title: ei,
                "aria-label": ei,
                "aria-pressed": mi,
                onClick: () => {
                  mi || (li(ii), Wi.send("baf2Synth", {
                    baf2SynthAt: [ui[0], ui[1], ui[2]],
                    baf2SynthChoice: Ui
                  }))
                },
                children: (0, SW.jsx)(zR.c, {
                  itemName: ii,
                  amount: 0
                })
              })
            }, ii)
          }))
        })]
      })
    }
    const jm = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function nm(ii) {
      let {
        kind: ui,
        tier: Ui,
        coupled: ei,
        level: Ri,
        slot: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), Gi = Wu(ru);
      if (!ei && null !== Ui && Ui < Gi) return (0, SW.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, SW.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, SW.jsx)(QR.e, {
            name: "lock"
          })
        }), (0, SW.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: mi("buildAFactory2Game:upgradeLocked")
        }), (0, SW.jsx)("span", {
          className: "Baf2TierTag",
          children: mi("buildAFactory2Game:tierTag", {
            tier: String(Gi)
          })
        })]
      });
      const Ii = function(ii, ui) {
          if (li() && "Crusher" !== ii && null !== ui) {
            if (Vm(ju, ui)) return {
              item: ju,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Vm(ku, ui)) return {
              item: ku,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: ru,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(ui, Ui),
        vi = mi(ei ? jm[Ri - 1] : Ii.emptyKey),
        Si = null !== Ui ? function(ii, ui, Ui, ei) {
          if (!li() || !Ui || "Crusher" === ii || ui < 10) return null;
          const Ri = Wu(ju);
          if (ei < 3 && Ri > 1 && (2 === ei || ui >= Ri)) return {
            tier: Ri,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const Wi = Wu(ku);
          if (1 === ei && Wi > 1) return {
            tier: Wi,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(ui, Ui, ei, Ri) : null;
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2UpgradeSocket", {
          Fitted: ei
        }),
        children: [(0, SW.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [ei && Wi, !ei && (0, SW.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, SW.jsx)(zR.c, {
              itemName: Ii.item,
              amount: 0
            })
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, SW.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: mi("buildAFactory2Game:upgradeTitle")
          }), (0, SW.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: vi
          }), ei && Ri >= 2 && "Crusher" === ui && (0, SW.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: mi("buildAFactory2Game:couplerCrusherHint")
          }), Si && null !== Ui && Ui < Si.tier && (0, SW.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, SW.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, SW.jsx)(QR.e, {
                name: "lock"
              })
            }), mi(Si.lockedKey), (0, SW.jsx)("span", {
              className: "Baf2TierTag",
              children: mi("buildAFactory2Game:tierTag", {
                tier: String(Si.tier)
              })
            })]
          }), Si && null !== Ui && Ui >= Si.tier && (0, SW.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: mi(Si.nextKey)
          })]
        })]
      })
    }

    function Vm(ii, ui) {
      const Ui = Wu(ii);
      return Ui > 1 && ui >= Ui
    }
    var Hm = Ui(9997);
    const Em = (0, lu.A)(hu.Condenser, hu.Condenser.fluidMade),
      fm = .05;
    class Nm extends Im.c {}

    function ym(ii) {
      return mW(ii, "")
    }

    function Km(ii, ui, Ui) {
      return ii(ui ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Ui
      })
    }

    function cm(ii, ui, Ui, ei) {
      return Ui <= fm && ei <= fm ? null : ei <= fm || Ui <= fm ? Km(ii, ui, ei <= fm ? mW(Ui, "+") : mW(ei, "\u2212")) : ii(ui ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: ym(Ui),
        used: ym(ei)
      })
    }

    function om(ii, ui) {
      return Math.min(100, 100 * ii / Math.max(1, ui))
    }

    function Fm(ii) {
      let {
        stored: ui,
        cap: Ui,
        netPerS: ei,
        rates: Ri,
        cryo: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), li = function(ii, ui, Ui, ei) {
        return Ui <= 0 ? ii("buildAFactory2Game:waterNoStorage") : ui >= Ui ? ii("buildAFactory2Game:powerFull") : ei > fm ? ii("buildAFactory2Game:powerFullIn", {
          time: IW(ii, (Ui - ui) / ei)
        }) : ei < -.05 ? ui <= 0 ? ii("buildAFactory2Game:waterEmpty") : ii("buildAFactory2Game:powerEmptyIn", {
          time: IW(ii, ui / -ei)
        }) : ii("buildAFactory2Game:powerSteady")
      }(mi, ui, Ui, ei), Gi = Ui > 0 && ui < Ui && Math.abs(ei) <= fm, Ii = mi(Wi ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), vi = null !== Ri ? `${Ri} \xb7 ${li}` : Gi ? Ii : `${Ii} \xb7 ${li}`;
      return (0, SW.jsxs)(SW.Fragment, {
        children: [(0, SW.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, SW.jsx)("div", {
            style: {
              width: `${om(ui,Ui)}%`
            }
          })
        }), (0, SW.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, SW.jsx)("span", {
            children: Ui > 0 && mi("buildAFactory2Game:powerStored", {
              stored: (0, lu.H)(ui),
              cap: (0, lu.H)(Ui)
            })
          }), (0, SW.jsx)("span", {
            className: SR()("Baf2WaterNet", {
              Draining: ei < -.05
            }),
            children: vi
          })]
        })]
      })
    }

    function xm(ii) {
      let {
        water: ui,
        at: Ui,
        side: ei = null
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), Wi = Om(), [mi, li, Gi] = ui;
      return (0, SW.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, SW.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Ri(null === ei ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${ei}`)
          }), (0, SW.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              Wi.send(lu.u, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Ui[0], Ui[1], Ui[2]],
                baf2WaterOpenCryo: "cryoOut" === ei
              })
            },
            children: Ri("buildAFactory2Game:waterDetails")
          })]
        }), (0, SW.jsx)(Fm, {
          stored: mi,
          cap: li,
          netPerS: Gi,
          rates: Km(Ri, "cryoOut" === ei, mW(Math.abs(Gi), Gi < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === ei
        })]
      })
    }

    function am(ii, ui) {
      var Ui, ei, Ri;
      const Wi = !0 === ui.baf2WaterCryo,
        mi = null !== (Ui = null === (ei = ui.baf2WaterMakers.find((ii => ii[0] === (Wi ? lu.d : "Condenser")))) || void 0 === ei ? void 0 : ei[1]) && void 0 !== Ui ? Ui : 0,
        li = [],
        Gi = (ui, Ui, ei) => {
          ui > 0 && li.push(ii(1 === ui ? Ui : ei, {
            count: String(ui)
          }))
        };
      return Wi ? Gi(mi, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Gi(mi, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Gi(null !== (Ri = ui.baf2WaterPipes) && void 0 !== Ri ? Ri : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Gi(ui.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), li.join(" \xb7 ")
    }

    function Am(ii, ui) {
      if (!0 === ui.baf2WaterCryo) return function(ii, ui) {
        const Ui = hu[lu.d];
        switch (ui.baf2WaterThis) {
          case "pipe":
            return {
              text: ii("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: ii("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var ei;
            const [Ri, Wi] = null !== (ei = ui.baf2WaterThisRates) && void 0 !== ei ? ei : [(0, lu.A)(Ui, Ui.cryoMade), (0, lu.A)(Ui, Ui.powerPerOp)];
            return !0 === ui.baf2WaterDriven ? {
              text: ii("buildAFactory2Game:cryoThisMixerDriven", {
                rate: ym(Ri)
              }),
              bad: !1
            } : {
              text: ii("buildAFactory2Game:cryoThisMixer", {
                rate: ym(Ri),
                power: ym(Wi)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: ii("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(ii, ui);
      const Ui = !0 === ui.baf2WaterDriven,
        ei = hu.Condenser;
      switch (ui.baf2WaterThis) {
        case "pipe":
          return {
            text: ii("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: ii("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: ii("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: ii("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: ii("buildAFactory2Game:waterThisTank", {
              tank: (0, lu.H)(lu.n),
              cap: (0, lu.H)(ui.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Ri;
          const [Wi, mi] = null !== (Ri = ui.baf2WaterThisRates) && void 0 !== Ri ? Ri : [Em, (0, lu.A)(ei, ei.powerPerOp)];
          return Ui ? {
            text: ii("buildAFactory2Game:waterThisCondenserDriven", {
              rate: ym(Wi)
            }),
            bad: !1
          } : {
            text: ii("buildAFactory2Game:waterThisCondenser", {
              rate: ym(Wi),
              power: ym(mi)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: ii("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Mm(ii, ui) {
      const Ui = ui.baf2WaterMakers.some((ii => !0 === ii[5]));
      if (!0 === ui.baf2WaterCryo) {
        const ei = ui.baf2WaterUsedPerS - ui.baf2WaterMadePerS,
          Ri = Ui || ei <= fm ? 0 : (0, lu.x)(ei);
        return 0 === Ri ? null : Ri > 1 ? ii("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Ri)
        }) : ii("buildAFactory2Game:cryoNextOne")
      }
      const ei = Ui ? null : function(ii, ui) {
        const Ui = ui - ii;
        return Ui <= fm ? null : Math.ceil(Ui / Em)
      }(ui.baf2WaterMadePerS, ui.baf2WaterUsedPerS);
      return null === ei ? null : ei > 1 ? ii("buildAFactory2Game:waterNextCondensers", {
        condensers: String(ei)
      }) : ii("buildAFactory2Game:waterNextOne")
    }

    function bm(ii) {
      let {
        item: ui,
        label: Ui,
        note: ei,
        value: Ri,
        dim: Wi,
        bad: mi
      } = ii;
      return (0, SW.jsxs)("li", {
        className: SR()("Baf2WaterRow", {
          Dim: Wi,
          Bad: mi
        }),
        children: [(0, SW.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, SW.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, SW.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Ui
          }), ei && (0, SW.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: ei
          })]
        }), (0, SW.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Ri
        })]
      })
    }

    function Jm(ii) {
      return Hm.l[ii] ? ii : "Reactor Port"
    }

    function wm(ii) {
      let {
        message: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), ei = !0 === ui.baf2WaterCryo, Ri = (ii, ui) => Km(Ui, ei, mW(ii, ui));
      return (0, SW.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, SW.jsxs)("section", {
          children: [(0, SW.jsxs)("h3", {
            children: [Ui("buildAFactory2Game:waterMakes"), (0, SW.jsx)("span", {
              children: Ri(ui.baf2WaterMadePerS, "+")
            })]
          }), (0, SW.jsxs)("ul", {
            children: [0 === ui.baf2WaterMakers.length && (0, SW.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ui(ei ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), ui.baf2WaterMakers.map((ii => {
              let [ui, ei, Wi, mi, li, Gi] = ii;
              const Ii = Ui("buildAFactory2Game:powerRunning", {
                amount: String(Wi)
              });
              let vi = li > 0 ? Ui("buildAFactory2Game:waterMakerPower", {
                running: Ii,
                power: ym(li)
              }) : Ii;
              return Gi && (vi = Ui(0 === Wi && mi <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, SW.jsx)(bm, {
                item: ui,
                label: `${(0,AR.g)(Ui,ui)} \xd7${ei}`,
                note: vi,
                value: Wi > 0 || Gi && mi > 0 ? Ri(mi, "+") : Ui("buildAFactory2Game:powerIdle"),
                dim: 0 === Wi && !Gi,
                bad: Gi
              }, ui)
            }))]
          })]
        }), (0, SW.jsxs)("section", {
          children: [(0, SW.jsxs)("h3", {
            children: [Ui("buildAFactory2Game:waterUses"), (0, SW.jsx)("span", {
              children: Ri(ui.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, SW.jsxs)("ul", {
            children: [0 === ui.baf2WaterUsers.length && (0, SW.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Ui(ei ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), ui.baf2WaterUsers.map((ii => {
              let [ui, ei, Wi, mi] = ii;
              const li = Hm.l[ui] ? (0, AR.g)(Ui, ui) : ui;
              return (0, SW.jsx)(bm, {
                item: Jm(ui),
                label: ei > 1 ? `${li} \xd7${ei}` : li,
                note: mi ? Ui("buildAFactory2Game:waterPortFirst") : void 0,
                value: Wi > 0 ? Ri(Wi, "\u2212") : Ui("buildAFactory2Game:powerIdle"),
                dim: 0 === Wi
              }, ui)
            }))]
          })]
        })]
      })
    }

    function Bm(ii) {
      var ui, Ui, ei, Ri, Wi;
      let {
        store: mi,
        close: li
      } = ii;
      const {
        t: Gi
      } = (0, XR.H)(), Ii = (0, Im.g)(mi), vi = null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterStored) && void 0 !== ui ? ui : 0, Si = null !== (Ui = null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterCap) && void 0 !== Ui ? Ui : 0, Pi = null !== (ei = null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterMadePerS) && void 0 !== ei ? ei : 0, Di = null !== (Ri = null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterUsedPerS) && void 0 !== Ri ? Ri : 0, Zi = null !== (Wi = null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterNetPerS) && void 0 !== Wi ? Wi : Pi - Di, Xi = Ii && Am(Gi, Ii), Qi = Ii && Mm(Gi, Ii), zi = !0 === (null === Ii || void 0 === Ii ? void 0 : Ii.baf2WaterCryo);
      return (0, SW.jsx)(lm.d, {
        close: li,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Ii && Si <= 0 ? (0, SW.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, SW.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, SW.jsx)(zR.c, {
                  itemName: zi ? mU.e : lu.g,
                  amount: 0
                })
              }), (0, SW.jsxs)("div", {
                children: [(0, SW.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Gi(zi ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Ii && (0, SW.jsx)("p", {
                  children: am(Gi, Ii)
                })]
              })]
            }), (0, SW.jsx)(Gm.h, {
              onClick: li
            })]
          }), Ii && Xi && (0, SW.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, SW.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, SW.jsx)(Fm, {
                stored: vi,
                cap: Si,
                netPerS: Zi,
                cryo: zi,
                rates: cm(Gi, zi, Pi, Di)
              })
            }), (0, SW.jsx)("div", {
              className: SR()("Baf2WaterThis", {
                Bad: Xi.bad
              }),
              children: Xi.text
            }), Ii.baf2WaterDriven && (0, SW.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, SW.jsx)(QR.e, {
                name: "bolt"
              }), Gi(zi ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Qi && (0, SW.jsx)("p", {
              className: "Baf2WaterNext",
              children: Qi
            }), (0, SW.jsx)(wm, {
              message: Ii
            })]
          })]
        })
      })
    }

    function pm(ii) {
      let {
        requests: ui,
        children: Ui
      } = ii;
      return (0, SW.jsx)(sm.Provider, {
        value: ui,
        children: (0, SW.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: ii => {
            ii.repeat && "Enter" === ii.key && (ii.preventDefault(), ii.stopPropagation())
          },
          children: Ui
        })
      })
    }
    class Lm {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(ii, ui) {
        const Ui = this.get(ii);
        Ui && null === ui.opLeftMs && null === ui.fuelLeftMs && ui.status === Ui.status ? ui = {
          ...ui,
          opLeftMs: Ui.opLeftMs,
          fuelLeftMs: Ui.fuelLeftMs,
          burning: Ui.burning
        } : this.updates++, this.pos = ii, this.view = ui;
        for (const ei of this.listeners) ei()
      }
      get(ii) {
        return null !== this.pos && this.pos[0] === ii[0] && this.pos[1] === ii[1] && this.pos[2] === ii[2] ? this.view : null
      }
      forget(ii) {
        null !== this.get(ii) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
    }

    function Cm(ii, ui, Ui, ei) {
      return "noFuel" === ui && ei && !Bu(hu[ii]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === ui && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === ui && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === ui && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === ui && !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : il(ui, Ui) ? "buildAFactory2Game:machineStatus_noInputShort" : function(ii, ui) {
        const Ui = hu[ii];
        if ("noFuel" === ui && void 0 !== Ui.fuels) return Bu(Ui) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Ui.mobFarm && ("noInput" === ui || "badInput" === ui)) return `buildAFactory2Game:machineStatus_${ui}MobFarm`;
        if ("outputFull" === ui && (void 0 !== Ui.table || Ui.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === ui && Ku(Ui)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Ui.cryoMade && ("noInput" === ui || "noOutlet" === ui || "fluidFull" === ui)) return `buildAFactory2Game:machineStatus_${ui}Mixer`;
        return `buildAFactory2Game:machineStatus_${ui}`
      }(ii, ui)
    }

    function il(ii, ui) {
      return "noInput" === ii && null !== ui && void 0 !== ui && ui.input && ui.inputShort ? {
        input: ui.input,
        short: ui.inputShort
      } : null
    }

    function ul(ii) {
      return PR(ii) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== ii.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function Ul(ii) {
      const ui = (0, ai.Bd)(ii);
      return `Baf2Pane Baf2Pane${ui.charAt(0).toUpperCase()}${ui.slice(1)}`
    }

    function el(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)((() => ii.get(ui)));
      return (0, ei.useEffect)((() => {
        Ri(ii.get(ui));
        const Ui = ii.subscribe((() => {
          Ri(ii.get(ui))
        }));
        return () => {
          Ui(), ii.forget(ui)
        }
      }), [ii, ...ui]), Ui
    }

    function Rl(ii, ui, Ui, ei) {
      const Ri = hu[ii],
        Wi = ui && Ri.couplable ? Eu(Ri, Ui) : Ri,
        mi = null !== ei && bu(Wi) ? function(ii, ui) {
          var Ui;
          return null !== (Ui = null !== ui && bu(ii) ? Cu[ui] : void 0) && void 0 !== Ui ? Ui : ii.opMs
        }(Wi, iU(ei)) : Wi.opMs;
      return mi === Wi.opMs ? Wi : {
        ...Wi,
        opMs: mi
      }
    }

    function Wl(ii) {
      let {
        running: ui,
        opMs: Ui,
        opLeftMs: ei,
        updateCount: Ri
      } = ii;
      return (0, SW.jsx)("div", {
        className: SR()("Baf2MachineProgress", {
          Running: ui
        }),
        children: (0, SW.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Ui / 1e3 + "s",
            animationDelay: null === ei ? void 0 : (ei - Ui) / 1e3 + "s"
          }
        }, Ri)
      })
    }

    function ml(ii) {
      let {
        running: ui,
        leftMs: Ui,
        periodMs: ei,
        updateCount: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), mi = Math.min(Math.max(null !== Ui && void 0 !== Ui ? Ui : 0, 0), ei), li = ui && mi > 0, Gi = Wi("buildAFactory2Game:machineBarFuel");
      return (0, SW.jsx)("div", {
        className: SR()("Baf2FuelBurn", {
          Draining: li
        }),
        role: "img",
        title: Gi,
        "aria-label": Gi,
        children: (0, SW.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: li ? {
            animationDuration: ei / 1e3 + "s",
            animationDelay: (mi - ei) / 1e3 + "s"
          } : {
            transform: `scaleY(${mi/ei})`
          }
        }, Ri)
      })
    }

    function ll(ii, ui, Ui) {
      let [ei, Ri] = Ui;
      const Wi = 1 !== ei ? ZR(ui) : null;
      return {
        amount: ei,
        have: Ri,
        item: ii(Wi || (0, AR.d)(ui))
      }
    }

    function Gl(ii) {
      return bu(ii) ? "buildAFactory2Game:machineBarMining" : Ju(ii) ? "buildAFactory2Game:machineBarCutting" : void 0 !== ii.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Il(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi, Di, Zi, Xi, Qi, zi, Yi, di;
      let {
        kind: si,
        Ue: Oi,
        store: ti,
        power: Ti,
        renderSlot: qi
      } = ii;
      const {
        t: gi
      } = (0, XR.H)(), ri = el(ti, Oi), ki = hu[si], ji = null !== (ui = null === ri || void 0 === ri ? void 0 : ri.coupled) && void 0 !== ui && ui, ni = null !== (Ui = null === ri || void 0 === ri ? void 0 : ri.couplerLevel) && void 0 !== Ui ? Ui : 1, Vi = Rl(si, ji, ni, null !== (ei = null === ri || void 0 === ri || null === (Ri = ri.dug) || void 0 === Ri ? void 0 : Ri.item) && void 0 !== ei ? ei : null), Hi = null !== (Wi = null === ri || void 0 === ri ? void 0 : ri.status) && void 0 !== Wi ? Wi : null, Ei = null !== (mi = null === ri || void 0 === ri ? void 0 : ri.power) && void 0 !== mi ? mi : null, fi = null !== (li = null === ri || void 0 === ri ? void 0 : ri.opLeftMs) && void 0 !== li ? li : null, Ni = null !== (Gi = null === ri || void 0 === ri ? void 0 : ri.dug) && void 0 !== Gi ? Gi : null, yi = null !== Ni && bu(ki) ? Cu[null !== (Ii = iU(Ni.item)) && void 0 !== Ii ? Ii : ""] : void 0, Ki = void 0 === yi ? null : 6e4 / yi, ci = null !== (vi = null === ri || void 0 === ri ? void 0 : ri.powerCap) && void 0 !== vi ? vi : 4e3, oi = null !== (Si = null === ri || void 0 === ri ? void 0 : ri.tier) && void 0 !== Si ? Si : null, Fi = void 0 !== Vi.powerMade, xi = null !== ki.fuelSlot ? qi(ki.fuelSlot) : null, ai = Hu(ki), Ai = !ji && !0 === (null === ri || void 0 === ri ? void 0 : ri.fuelFed), Mi = !ji && !0 === (null === ri || void 0 === ri ? void 0 : ri.fuelFeeds), bi = null !== ki.fuelSlot && !ji, Ji = null !== (Pi = null === ri || void 0 === ri ? void 0 : ri.fuelLeftMs) && void 0 !== Pi ? Pi : null, wi = function(ii, ui, Ui) {
        var ei;
        const Ri = null === ui ? void 0 : pu[ui];
        return Math.max(null !== (ei = null !== Ri && void 0 !== Ri ? Ri : Ui) && void 0 !== ei ? ei : 0, ii.opMs)
      }(Vi, null !== (Di = null === ri || void 0 === ri ? void 0 : ri.burning) && void 0 !== Di ? Di : null, Ji), Bi = null !== (Zi = null === ri || void 0 === ri ? void 0 : ri.fuelKeep) && void 0 !== Zi ? Zi : null, Li = null === Hi ? null : Cm(si, Hi, ri, Ai), Ci = null === Hi ? null : il(Hi, ri);
      return (0, SW.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, SW.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: gi((0, AR.d)(si))
          }), Ni && (0, SW.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [gi("Tree Cutter" === si ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, SW.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, SW.jsx)(zR.c, {
                itemName: Ni.item,
                amount: 0
              })
            }), (0, SW.jsx)(YR.b, {
              text: Ni.name
            })]
          }), null !== Ki && (0, SW.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: gi("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Ki)
            })
          }), (null === ri || void 0 === ri ? void 0 : ri.field) && (0, SW.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, SW.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, SW.jsx)(zR.c, {
                itemName: "Wheat",
                amount: 0
              })
            }), gi("buildAFactory2Game:machineField", {
              planted: String(ri.field[0]),
              ripe: String(ri.field[1])
            })]
          }), (0, SW.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, SW.jsxs)("div", {
              className: SR()("Baf2MachineColumn", {
                Baf2Burns: bi
              }),
              children: [null !== Vi.inputSlot && (0, SW.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, SW.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gi(ul(Vi))
                }), qi(Vi.inputSlot)]
              }), null !== ki.fuelSlot && !ji && (0, SW.jsxs)("div", {
                className: SR()("Baf2MachineSlot", {
                  Baf2FuelFed: Ai
                }),
                children: [(0, SW.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Ai && (0, SW.jsx)(QR.e, {
                    name: "fire"
                  }), gi("buildAFactory2Game:machineFuel")]
                }), (0, SW.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, SW.jsx)(ml, {
                    running: "running" === Hi,
                    leftMs: Ji,
                    periodMs: wi,
                    updateCount: ti.updateCount
                  }), xi]
                })]
              }), null !== ki.fuelSlot && ji && (0, SW.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, SW.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: gi("buildAFactory2Game:machineFuel")
                }), (0, SW.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: gi("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": gi("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, SW.jsx)(QR.e, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, SW.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, SW.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gi(Gl(Vi))
              }), (0, SW.jsx)(Wl, {
                running: "running" === Hi,
                opMs: Vi.opMs,
                opLeftMs: fi,
                updateCount: ti.updateCount
              })]
            }), Vi.outputSlots.length > 0 && (0, SW.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, SW.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: gi("buildAFactory2Game:machineOutput")
              }), (0, SW.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Vi.outputSlots.map((ii => (0, SW.jsx)("div", {
                  children: qi(ii)
                }, ii)))
              })]
            }), null !== Ei && Fi && (0, SW.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, SW.jsx)("div", {
                style: {
                  height: 100 * Ei / ci + "%"
                }
              })
            })]
          }), bi && null !== Bi && (0, SW.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, SW.jsx)(QR.e, {
              name: "arrows-rotate"
            }), gi(Ju(Vi) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Bi)
            })]
          }), (Ai || Mi) && (0, SW.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, SW.jsx)(QR.e, {
              name: "fire"
            }), gi(Ai ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), ki.couplable && (0, SW.jsx)(nm, {
            kind: si,
            tier: oi,
            coupled: ji,
            level: ni,
            slot: ai === ki.fuelSlot ? xi : null !== ai ? qi(ai) : null
          }), null !== Ei && !Fi && !0 === (null === ri || void 0 === ri ? void 0 : ri.reactorPowered) && (0, SW.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: gi("buildAFactory2Game:machineReactorPowered")
          }), null !== Ei && !Fi && !0 !== (null === ri || void 0 === ri ? void 0 : ri.reactorPowered) && (0, SW.jsx)(Qm, {
            stored: Ei,
            cap: ci,
            rates: null !== (Xi = null === ri || void 0 === ri ? void 0 : ri.powerRates) && void 0 !== Xi ? Xi : null
          }), (null === ri || void 0 === ri ? void 0 : ri.water) && (0, SW.jsx)(xm, {
            water: ri.water,
            at: Oi,
            side: ri.cryo ? "waterIn" : null
          }), (null === ri || void 0 === ri ? void 0 : ri.cryo) && (0, SW.jsx)(xm, {
            water: ri.cryo,
            at: Oi,
            side: "cryoOut"
          }), null !== ri && void 0 !== ri && ri.inertCoupler ? (0, SW.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: gi("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, AR.g)(gi, ri.inertCoupler)
            })
          }) : null !== Li && (0, SW.jsx)("div", {
            className: SR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Hi
            }),
            children: gi(Li, Ci ? ll(gi, Ci.input, Ci.short) : void 0)
          })]
        }), (0, SW.jsxs)("div", {
          className: SR()("Baf2MachineSide", {
            Baf2SynthSide: Ku(ki)
          }),
          children: [Ku(ki) && (0, SW.jsx)(km, {
            Ue: Oi,
            taught: null !== (Qi = null === ri || void 0 === ri ? void 0 : ri.taught) && void 0 !== Qi ? Qi : null
          }, Oi.join(",")), Fi && (0, SW.jsx)(Ym, {
            kind: si,
            def: Vi,
            Ue: Oi,
            power: Ti,
            stored: null !== Ei && void 0 !== Ei ? Ei : 0,
            cap: ci
          }), iu(ki) && (0, SW.jsx)(hm, {
            Ue: Oi,
            input: null !== (zi = null === ri || void 0 === ri ? void 0 : ri.input) && void 0 !== zi ? zi : null,
            drops: null !== (Yi = null === ri || void 0 === ri ? void 0 : ri.farm) && void 0 !== Yi ? Yi : null,
            seconds: String(Vi.opMs / 1e3)
          }), !Fi && !iu(ki) && !Ku(ki) && (0, SW.jsx)(xW, {
            kind: si,
            def: Vi,
            input: null !== (di = null === ri || void 0 === ri ? void 0 : ri.input) && void 0 !== di ? di : null,
            tier: null !== oi && void 0 !== oi ? oi : 1,
            noSeeds: !0 === (null === ri || void 0 === ri ? void 0 : ri.noSeeds),
            doubleRelay: !0 === (null === ri || void 0 === ri ? void 0 : ri.doubleRelay)
          })]
        })]
      })
    }

    function vl(ii, ui, Ui, ei) {
      var Ri;
      const Wi = hu[ii],
        mi = [Wi.inputSlot, Wi.fuelSlot, ...null !== (Ri = Wi.inputSlots) && void 0 !== Ri ? Ri : []].filter((ii => null !== ii));
      return {
        render: Ri => {
          let {
            Ue: Wi,
            renderSlot: mi
          } = Ri;
          return (0, SW.jsx)(pm, {
            requests: ei,
            children: (0, SW.jsx)(Il, {
              kind: ii,
              Ue: Wi,
              store: ui,
              power: Ui,
              renderSlot: mi
            })
          })
        },
        quickMoveRange: mi.length > 0 ? [Math.min(...mi), Math.max(...mi) + 1] : [0, 0],
        className: Ul(ii)
      }
    }
    const Sl = "Assembler";

    function Pl(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii;
      let {
        Ue: vi,
        store: Si,
        renderSlot: Pi
      } = ii;
      const {
        t: Di
      } = (0, XR.H)(), Zi = el(Si, vi), Xi = null !== (ui = null === Zi || void 0 === Zi ? void 0 : Zi.tier) && void 0 !== ui ? ui : 1, Qi = null !== (Ui = null === Zi || void 0 === Zi ? void 0 : Zi.taught) && void 0 !== Ui ? Ui : null, zi = xu(Sl, {
        coupled: !1,
        taught: Qi
      }), Yi = null !== (ei = zi.bench) && void 0 !== ei ? ei : null, di = null !== (Ri = null === Zi || void 0 === Zi ? void 0 : Zi.status) && void 0 !== Ri ? Ri : null, si = null !== (Wi = null === Zi || void 0 === Zi ? void 0 : Zi.power) && void 0 !== Wi ? Wi : null, Oi = null !== (mi = null === Zi || void 0 === Zi ? void 0 : Zi.powerCap) && void 0 !== mi ? mi : 4e3;
      return (0, SW.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, SW.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Di((0, AR.d)(Sl))
          }), Yi && (0, SW.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Di("buildAFactory2Game:benchMakes"), (0, SW.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, SW.jsx)(zR.c, {
                itemName: Yi.output,
                amount: 0
              })
            }), (null === Zi || void 0 === Zi ? void 0 : Zi.taughtName) && (0, SW.jsx)(YR.b, {
              text: Zi.taughtName
            }), Yi.outputAmount > 1 && (0, SW.jsxs)("span", {
              children: ["\xd7", Yi.outputAmount]
            })]
          }), !Yi && (0, SW.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Di("buildAFactory2Game:benchTeachHint")
          }), (0, SW.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, SW.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (li = zi.inputSlots) && void 0 !== li ? li : []).map(((ii, ui) => {
                const Ui = null === Yi || void 0 === Yi ? void 0 : Yi.inputs[ui];
                return (0, SW.jsxs)("div", {
                  className: SR()("Baf2BenchInput", {
                    Spare: !Ui
                  }),
                  children: [(0, SW.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Pi(ii), Ui && (0, SW.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, SW.jsx)(zR.c, {
                        itemName: Ui.item,
                        amount: 0
                      })
                    })]
                  }), (0, SW.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Ui ? `\xd7${Ui.amount}` : "\xa0"
                  })]
                }, ii)
              }))
            }), (0, SW.jsx)(Wl, {
              running: "running" === di,
              opMs: zi.opMs,
              opLeftMs: null !== (Gi = null === Zi || void 0 === Zi ? void 0 : Zi.opLeftMs) && void 0 !== Gi ? Gi : null,
              updateCount: Si.updateCount
            }), (0, SW.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, SW.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Di("buildAFactory2Game:machineOutput")
              }), (0, SW.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: zi.outputSlots.map((ii => (0, SW.jsx)("div", {
                  children: Pi(ii)
                }, ii)))
              })]
            })]
          }), null !== si && (0, SW.jsx)(Qm, {
            stored: si,
            cap: Oi,
            rates: null !== (Ii = null === Zi || void 0 === Zi ? void 0 : Zi.powerRates) && void 0 !== Ii ? Ii : null
          }), null !== di && (0, SW.jsx)("div", {
            className: SR()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== di
            }),
            children: Di(Cm(Sl, di, Zi, !1))
          }), Yi && Yi.inputs.length > 1 && (0, SW.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Di("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, SW.jsx)(AW, {
            taught: Qi,
            tier: Xi
          }), Yi && (0, SW.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Di("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function Dl(ii) {
      var ui;
      const Ui = null !== (ui = hu[Sl].inputSlots) && void 0 !== ui ? ui : [];
      return {
        render: ui => {
          let {
            Ue: Ui,
            renderSlot: ei
          } = ui;
          return (0, SW.jsx)(Pl, {
            Ue: Ui,
            store: ii,
            renderSlot: ei
          })
        },
        quickMoveRange: [Math.min(...Ui), Math.max(...Ui) + 1],
        className: Ul(Sl)
      }
    }
    var Zl = Ui(121),
      Xl = Ui(1397),
      Ql = Ui(3983);
    const zl = 600,
      Yl = .5,
      dl = 4,
      sl = 1200,
      Ol = 140,
      tl = 100,
      Tl = 32,
      ql = 16,
      hl = 100.5,
      gl = 90,
      rl = 1.5,
      kl = 50;

    function jl(ii) {
      switch (tU(ii)) {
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
    const nl = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Vl(ii) {
      const ui = Math.ceil(60 * ii / tl);
      return {
        fuel: Math.max(Tl, ui),
        waste: Math.max(ql, ui)
      }
    }

    function Hl(ii, ui, Ui) {
      const [ei, Ri, Wi] = [ii - 2, ui - 2, Ui - 2];
      return 2 * (ei * Ri + Ri * Wi + Wi * ei) * Ol
    }

    function El(ii, ui, Ui) {
      return Math.max(0, ii - 2) * Math.max(0, ui - 2) * Math.max(0, Ui - 2)
    }

    function fl(ii, ui) {
      const [Ui, ei, Ri] = ii, Wi = Ui * ei * Ri, mi = new Float32Array(Wi);
      let li = 0,
        Gi = 0,
        Ii = 0,
        vi = 0,
        Si = 0;
      const Pi = (ii, Wi, mi) => ii < 0 || ii >= Ui || Wi < 0 || Wi >= ei || mi < 0 || mi >= Ri ? 0 : ui[(Wi * Ri + mi) * Ui + ii];
      for (let Qi = 0; Qi < ei; Qi++)
        for (let ii = 0; ii < Ri; ii++)
          for (let ei = 0; ei < Ui; ei++) {
            const Wi = (Qi * Ri + ii) * Ui + ei,
              Di = ui[Wi];
            if (1 === Di) {
              li++;
              let ui = 0;
              for (const [Ui, Ri, Wi] of nl) {
                const mi = Pi(ei + Ui, Qi + Ri, ii + Wi);
                1 !== mi && 2 !== mi || ui++
              }
              mi[Wi] = zl * (1 + Yl * Math.min(ui, dl)), vi += mi[Wi]
            } else if (2 === Di) Gi++;
            else if (3 === Di) {
              Ii++;
              nl.some((ui => {
                let [Ui, Ri, Wi] = ui;
                return 1 === Pi(ei + Ui, Qi + Ri, ii + Wi)
              })) && (Si += sl)
            }
          }
      const Di = Hl(Ui + 2, ei + 2, Ri + 2),
        Zi = Math.min(vi, Si, Di),
        Xi = li > 0 ? vi * tl / li : 0;
      return {
        rods: li,
        graphite: Gi,
        channels: Ii,
        fuelHeat: vi,
        cooling: Si,
        size: Di,
        max: Zi,
        vol: Wi,
        powerPerUnit: Xi,
        pelletsPerMin: Xi > 0 ? Zi / Xi * 60 : 0,
        waterPerS: Zi * lu.l,
        rodHeat: mi
      }
    }
    const Nl = 0,
      yl = 1,
      Kl = 6,
      cl = 7,
      ol = 8;

    function Fl(ii, ui) {
      const [Ui, ei, Ri] = ii, Wi = new Uint8Array(Ui * ei * Ri), mi = (ii, Wi, mi) => ii < 0 || ii >= Ui || Wi < 0 || Wi >= ei || mi < 0 || mi >= Ri ? 0 : ui[(Wi * Ri + mi) * Ui + ii];
      for (let li = 0; li < ei; li++)
        for (let ii = 0; ii < Ri; ii++)
          for (let ei = 0; ei < Ui; ei++) {
            const Gi = (li * Ri + ii) * Ui + ei,
              Ii = ui[Gi];
            if (1 === Ii) {
              let ui = 0;
              for (const [Ui, Ri, Wi] of nl) {
                const Gi = mi(ei + Ui, li + Ri, ii + Wi);
                ui += 1 === Gi || 2 === Gi ? 1 : 0
              }
              Wi[Gi] = yl + Math.min(ui, dl)
            } else if (3 === Ii) {
              const ui = nl.some((ui => {
                let [Ui, Ri, Wi] = ui;
                return 1 === mi(ei + Ui, li + Ri, ii + Wi)
              }));
              Wi[Gi] = ui ? Kl : cl
            } else 2 === Ii && (Wi[Gi] = ol)
          }
      return Wi
    }

    function xl(ii) {
      return ii.fuelHeat <= ii.cooling && ii.fuelHeat <= ii.size ? "fuel" : ii.cooling <= ii.size ? "cooling" : "size"
    }
    const al = gl;

    function Al(ii, ui, Ui) {
      return Math.round(ii * ui * Ui * 25e3 * (1 + .25 * (Math.min(ii, ui, Ui) - 2)))
    }

    function Ml(ii) {
      return Math.max(0, Math.min(lu.e, ii))
    }

    function bl(ii, ui, Ui) {
      const ei = ui * Ml(Ui);
      return ii <= 0 ? 0 : ei > 0 ? Math.min(200, 100 * ii / ei) : 200
    }

    function Jl(ii, ui) {
      const Ui = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? rl : 1;
      return Math.min(ii.fuelHeat * Ui, ii.cooling * Ml(ui), ii.size * Ui)
    }

    function wl(ii) {
      return 2 + ii / 10
    }
    const Bl = "buildAFactory2Game:";

    function pl(ii) {
      var ui;
      return null !== (ui = ii.baf2RxMood) && void 0 !== ui ? ui : function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Ui = [
          ["calm", 50],
          ["warm", al],
          ["hot", hl]
        ];
        for (const [ei, Ri] of Ui)
          if (ii < Ri + (ei === ui ? 3 : 0)) return ei;
        return "alarm"
      }(ii.baf2RxHeat)
    }
    const Ll = 120;

    function Cl(ii) {
      const ui = ii.baf2RxState;
      if ("running" === ui && ii.baf2RxHeat > hl) return {
        label: `${Bl}rxState_tooHot`,
        tone: "bad",
        fix: `${Bl}rxFix_tooHot`
      };
      switch (ui) {
        case "running":
          return {
            label: `${Bl}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Bl}rxState_idle`, tone: "off", fix: `${Bl}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Bl}rxState_scram`, tone: "off", fix: ii.baf2RxHeat < kl ? `${Bl}rxFix_scramCool` : `${Bl}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Bl}rxState_${ui}`, tone: "off", fix: `${Bl}rxFix_${ui}`
          };
        case "melted":
          return {
            label: `${Bl}rxState_melted`, tone: "bad", fix: `${Bl}rxFix_melted`
          };
        default:
          return {
            label: `${Bl}rxState_${ui}`, tone: "warn", fix: `${Bl}rxFix_${ui}`
          }
      }
    }

    function iG(ii) {
      const [ui, Ui, ei] = ii.baf2RxStats;
      return {
        fuelHeat: ui,
        cooling: Ui * (ii.baf2RxCryo ? Math.max(1, Ml(ii.baf2RxWater / 100)) : 1),
        size: ei
      }
    }

    function uG(ii) {
      var ui;
      const Ui = "idle" === ii.baf2RxState || "running" === ii.baf2RxState && ii.baf2RxHeat <= hl || "scram" === ii.baf2RxState && ii.baf2RxHeat < kl;
      if (0 === (ii.baf2RxFlags & xi) || !ii.baf2RxFormed || !Ui) return null;
      const {
        fuelHeat: ei,
        cooling: Ri,
        size: Wi
      } = iG(ii), mi = Math.min(ei, Ri, Wi), li = xl({
        fuelHeat: ei,
        cooling: Ri,
        size: Wi
      }), Gi = "cooling" === li && !0 === ii.baf2RxCryoOpen && !ii.baf2RxCryo, Ii = null !== (ui = ii.baf2RxCells) && void 0 !== ui ? ui : "", vi = ("fuel" === li || "cooling" === li && !0 === ii.baf2RxCryo) && Ii.length > 0 && !Ii.includes(String(0)), Si = Gi ? "Cryo" : "scram" === ii.baf2RxState ? "Off" : "";
      return mi < 12e3 ? {
        key: `${Bl}rxGrow_${vi?"full":li}${Si}`,
        amount: mi
      } : null
    }

    function UG(ii, ui) {
      return ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
    }

    function eG(ii) {
      return [...ii].sort(((ii, ui) => Number(ui[2] < ui[1]) - Number(ii[2] < ii[1])))
    }

    function RG(ii, ui) {
      return ui.some((ui => {
        let [Ui, ei] = ui;
        return !(ei <= 0) && ["edge", "cap", "wall", "inside"].some((ui => Ui === pU(ii, ui)))
      }))
    }

    function WG(ii, ui, Ui) {
      const ei = ii.baf2RxFuel - ii.baf2RxPu > 0 ? Ui : 0;
      return {
        full: ii.baf2RxWaste > ui - 3,
        fullInS: ei > 0 ? Math.max(0, ui - ii.baf2RxWaste) / ei : null
      }
    }
    const mG = {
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

    function lG(ii) {
      return GG[ii]
    }
    const GG = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function IG(ii) {
      let [ui, Ui, ei] = ii;
      return Math.ceil(Hl(ui, Ui, ei) * lu.l)
    }

    function vG(ii, ui) {
      return "battery" === ii ? ui[0] * ui[1] * ui[2] : function(ii) {
        let [ui, Ui, ei] = ii;
        return ui * Ui * ei - Math.max(0, ui - 2) * Math.max(0, Ui - 2) * Math.max(0, ei - 2)
      }(ui) - 1
    }

    function SG(ii) {
      const ui = Math.max(0, ii);
      if (ui < 10) return String(Math.round(10 * ui) / 10);
      if (ui < 1e4) return Math.round(ui).toLocaleString("en-US");
      if (ui < 1e6) return `${ui<1e5?(Math.floor(ui/100)/10).toFixed(1):Math.floor(ui/1e3)}k`;
      const Ui = ui / 1e6;
      return `${Ui<10?(Math.floor(100*Ui)/100).toFixed(2):Ui<100?(Math.floor(10*Ui)/10).toFixed(1):Math.floor(Ui)}M`
    }

    function PG(ii) {
      return ii <= 0 ? "0" : ii >= 10 ? String(Math.round(ii)) : ii.toFixed(ii >= 1 ? 1 : 2)
    }

    function DG(ii) {
      const ui = aU(ii, 0),
        Ui = aU(ii, cU(ii) - 1);
      return {
        lo: [Math.min(ui[0], Ui[0]), Math.min(ui[1], Ui[1]), Math.min(ui[2], Ui[2])],
        hi: [Math.max(ui[0], Ui[0]) + 1, Math.max(ui[1], Ui[1]) + 1, Math.max(ui[2], Ui[2]) + 1]
      }
    }
    const ZG = "buildAFactory2Game:",
      XG = [`${ZG}colNorth`, `${ZG}colEast`, `${ZG}colSouth`, `${ZG}colWest`];

    function QG(ii) {
      return function(ii) {
        if (!Number.isFinite(ii)) return "";
        const ui = Math.max(1, Math.round(ii));
        if (ui < 60) return `${ui}s`;
        const Ui = ui % 60;
        return 0 === Ui ? ui / 60 + "m" : `${Math.floor(ui/60)}m ${Ui}s`
      }(function(ii) {
        const ui = LU.FOCUS_BY_LASERS[Math.max(0, Math.min(4, ii))];
        return ui > 0 ? LU.NOVA_FOCUS / ui : 1 / 0
      }(ii))
    }

    function zG(ii) {
      const ui = Math.abs(Math.round(ii));
      return ui < 1e3 ? Math.round(ii).toLocaleString("en-US") : ui < 1e6 ? `${ui<1e5?(ii/1e3).toFixed(1).replace(/\.0$/,""):Math.round(ii/1e3)}k` : `${(ii/1e6).toFixed(ui<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function YG(ii, ui, Ui) {
      if (Re(ui) >= 0) {
        const ui = function(ii, ui) {
          return ii.find((ii => {
            let {
              focus: Ui
            } = ii;
            return Ui[0] === ui[0] && Ui[2] === ui[2] && (ui[1] === Ui[1] || ui[1] === Ui[1] - 1)
          }))
        }(ii, Ui);
        if (!ui) return null;
        const Ri = function(ii) {
          let ui = 0,
            Ui = 0;
          for (let ei = 0; ei < 4; ei++) ui += ii.laser[ei] ? 1 : 0, Ui += ii.live[ei] ? 1 : 0;
          return {
            lasers: ui,
            live: Ui,
            focusPerS: LU.FOCUS_BY_LASERS[Ui],
            drawPerS: LU.LASER_DRAW * Ui
          }
        }({
          laser: ui.lasers,
          live: ui.live
        });
        if (0 === Ri.lasers || "noLasers" === ui.state) return {
          key: `${ZG}lookColNoLasers`
        };
        if (0 === Ri.live) return {
          key: `${ZG}lookColOff_blocked`
        };
        if (!(ui.on && Ri.live > 0) && ("running" !== (ei = ui.state) && "slowed" !== ei)) return {
          key: `${ZG}lookColOff_${ui.state}`
        };
        if (Ri.live < Ri.lasers) return {
          key: `${ZG}lookColLasersSome`,
          params: {
            lasers: String(Ri.lasers),
            live: String(Ri.live)
          }
        };
        const Wi = ui.open.filter(Boolean).length;
        return Wi < 4 ? {
          key: `${ZG}lookColLasersSpots`,
          params: {
            live: String(Ri.live),
            spots: String(Wi),
            time: QG(Ri.live)
          }
        } : {
          key: `${ZG}lookColLasers`,
          params: {
            live: String(Ri.live),
            time: QG(Ri.live)
          }
        }
      }
      var ei;
      if (!We(ui)) return null;
      const Ri = function(ii, ui) {
        for (const Ui of ii) {
          const ii = Ie(Ui.focus, [ui[0], ui[1], ui[2]]);
          if (ii && ii.jv === LU.LASER_D && Ui.lasers[ii.dir]) return {
            entry: Ui,
            dir: ii.dir
          }
        }
        return null
      }(ii, Ui);
      if (!Ri) return {
        key: `${ZG}lookLaserNoCollider`
      };
      const {
        entry: Wi,
        dir: mi
      } = Ri;
      return Wi.open[mi] ? Wi.live[mi] ? {
        key: Wi.on ? `${ZG}lookLaserFiring` : `${ZG}lookLaserReady`
      } : {
        key: `${ZG}lookLaserBlocked`
      } : {
        key: `${ZG}lookLaserClosed`
      }
    }

    function dG(ii, ui) {
      const Ui = [];
      for (let ei = 1; ei < LU.LASER_D; ei++) ii & 1 << ui * (LU.LASER_D - 1) + ei - 1 && Ui.push(ei);
      return Ui
    }
    const sG = {
      firing: `${ZG}colSlotFiring`,
      ready: `${ZG}colSlotReady`,
      blocked: `${ZG}colSlotBlocked`,
      empty: `${ZG}colSlotEmpty`,
      closed: `${ZG}colSlotClosed`
    };

    function OG(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const Wi = Su(ii),
        mi = Su(ui),
        li = Su(Ui),
        Gi = li.filter(Boolean).length,
        Ii = Wi.filter(Boolean).length,
        vi = [0, 1, 2, 3].map((ii => mi[ii] ? Wi[ii] ? li[ii] ? ei ? "firing" : "ready" : "blocked" : (ii => dG(Ri, ii).length > 0)(ii) ? "blocked" : "empty" : "closed")),
        Si = vi.indexOf("blocked"),
        Pi = Si < 0 && Ii > 0 ? vi.indexOf("empty") : -1;
      return vi.map(((ii, ui) => {
        const Ui = ui === Si ? {
          key: `${ZG}colSlotClear`
        } : ui === Pi ? {
          key: `${ZG}colSlotAdd`,
          params: {
            time: QG(Math.min(4, Gi + 1))
          }
        } : null;
        return {
          dir: ui,
          tone: ii,
          title: {
            key: "blocked" !== ii || Wi[ui] ? sG[ii] : `${ZG}colSlotGap`,
            keys: {
              dir: XG[ui]
            }
          },
          hint: Ui
        }
      }))
    }

    function tG(ii) {
      var ui;
      return "noPower" === ii.baf2ColState && ii.baf2ColRxState ? Cl({
        baf2RxState: ii.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (ui = ii.baf2ColRxHeat) && void 0 !== ui ? ui : 0
      }) : null
    }

    function TG(ii) {
      const ui = Su(ii.baf2ColSpots).filter(Boolean).length,
        Ui = Su(ii.baf2ColLive);
      let ei = 0,
        Ri = 0;
      return Su(ii.baf2ColLasers).forEach(((ii, ui) => {
        ii && (ei++, Ri += Ui[ui] ? 0 : 1)
      })), Ri > 0 ? {
        key: `${ZG}colSubSome`,
        params: {
          blocked: String(Ri),
          lasers: String(ei)
        }
      } : ui < 4 ? {
        key: `${ZG}colSubSpots`,
        params: {
          lasers: String(ei),
          spots: String(ui)
        }
      } : {
        key: `${ZG}colSub`,
        params: {
          lasers: String(ei)
        }
      }
    }

    function qG(ii) {
      const ui = tG(ii);
      if ("idle" === ii.baf2ColRxState && ui) return {
        key: `${ZG}colState_noPowerIdle`
      };
      if (ui) return {
        key: `${ZG}colState_noPowerReactor`,
        keys: {
          state: ui.label
        }
      };
      if ("noInput" !== ii.baf2ColState) return {
        key: `${ZG}colState_${ii.baf2ColState}`
      };
      const Ui = String(Math.max(0, LU.NOVA_SA - ii.baf2ColSa)),
        ei = String(Math.max(0, LU.NOVA_GD - ii.baf2ColGd));
      return "0" !== Ui && "0" !== ei ? {
        key: `${ZG}colState_noInput`,
        params: {
          sa: Ui,
          gd: ei
        }
      } : "0" !== Ui ? {
        key: `${ZG}colState_noStarAlloy`,
        params: {
          sa: Ui
        }
      } : "0" !== ei ? {
        key: `${ZG}colState_noGlowDust`,
        params: {
          gd: ei
        }
      } : {
        key: `${ZG}colState_running`
      }
    }

    function hG(ii) {
      return ii.baf2ColP < 0 ? `${ZG}colNext` : function(ii) {
        const ui = ii.baf2ColState;
        return ii.baf2ColP >= 0 && ("blocked" === ui || "noLasers" === ui || "noPower" === ui)
      }(ii) ? `${ZG}colStalled` : null === gG(ii) ? `${ZG}colMaking` : `${ZG}colNovaIn`
    }

    function gG(ii) {
      if (ii.baf2ColP < 0 || ii.baf2ColWant <= 0) return null;
      const ui = ii.baf2ColFocusPerS * Math.min(1, ii.baf2ColDraw / ii.baf2ColWant);
      return ui > 0 ? Math.max(0, LU.NOVA_FOCUS - ii.baf2ColP) / ui : null
    }

    function rG(ii, ui) {
      const Ui = [];
      for (let ei = 1; ei <= 3; ei++) {
        const Ri = [ii[0], ii[1] - ei, ii[2]];
        if (!ui(Ri)) return Ui;
        Ui.push(Ri)
      }
      return []
    }

    function kG(ii, ui) {
      const Ui = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let ei = 0; ei < 4; ei++) {
        const Ri = ei,
          Wi = Ge(ii.focus, Ri, LU.LASER_D);
        if (ii.lasers[ei] || !ii.open[ei] || !ui(Wi)) continue;
        const mi = [];
        for (let Ui = 1; Ui < LU.LASER_D; Ui++) {
          const ei = Ge(ii.focus, Ri, Ui);
          ui(ei) || mi.push(ei)
        }
        Ui.supports.push(...rG(Wi, ui)), 0 === mi.length ? Ui.free.push(Wi) : (Ui.blocked.push(Wi), Ui.gaps.push(...mi))
      }
      return Ui
    }
    const jG = LU.LASER_D - .25,
      nG = 4,
      VG = 2,
      HG = 16;
    const EG = {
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
        blendMode: Ql.d.Standard,
        soft: !0
      },
      fG = {
        green: EG,
        pink: {
          ...EG,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function NG(ii, ui) {
      const Ui = {
        ...ui.params
      };
      for (const [Ri, Wi] of Object.entries(null !== (ei = ui.keys) && void 0 !== ei ? ei : {})) {
        var ei;
        Ui[Ri] = ii(Wi)
      }
      return Ui
    }
    const yG = "buildAFactory2Game:",
      KG = 2 * LU.LASER_D + 1,
      cG = LU.LASER_D;

    function oG(ii) {
      return ii(`${yG}colFocusTip`, {
        need: zG(LU.NOVA_FOCUS)
      })
    }

    function FG(ii, ui) {
      return ii(ui.key, NG(ii, ui))
    }

    function xG(ii) {
      const ui = ii.getStatus();
      return {
        status: ui,
        entry: ui ? ii.entryAtRoot(ui.baf2ColAt) : void 0
      }
    }

    function aG(ii, ui) {
      return {
        left: 100 * (cG + ii) / KG + "%",
        top: 100 * (cG + ui) / KG + "%"
      }
    }

    function AG(ii) {
      let {
        status: ui,
        entry: Ui
      } = ii;
      const ei = Su(ui.baf2ColLasers),
        Ri = Su(ui.baf2ColSpots),
        Wi = Su(ui.baf2ColLive),
        mi = !0 === (null === Ui || void 0 === Ui ? void 0 : Ui.on),
        li = LU.LASER_D,
        Gi = [];
      for (let Di = 0; Di < 4; Di++) {
        const [ii, , ui] = le[Di];
        if (Wi[Di]) {
          const Ui = 100 * (li - 1) / KG,
            ei = ii + ui > 0 ? 100 * (cG + 1) / KG : 100 * (cG - (li - 1)) / KG,
            Ri = 100 * (cG + .35) / KG,
            Wi = 30 / KG,
            Ii = 0 !== ii ? {
              left: `${ei}%`,
              width: `${Ui}%`,
              top: `${Ri}%`,
              height: `${Wi}%`
            } : {
              top: `${ei}%`,
              height: `${Ui}%`,
              left: `${Ri}%`,
              width: `${Wi}%`
            };
          Gi.push((0, SW.jsx)("i", {
            className: SR()("Baf2ColDiagramBeam", {
              Off: !mi
            }),
            style: Ii
          }, `beam${Di}`))
        }
        const Ui = ei[Di] ? "Baf2ColDiagramLaser" : Ri[Di] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Gi.push((0, SW.jsx)("i", {
          className: Ui,
          style: aG(ii * li, ui * li)
        }, `spot${Di}`))
      }
      for (let Di = 0; Di < 4; Di++) {
        if (ei[Di] || !Ri[Di]) continue;
        const [ii, , Ui] = le[Di];
        for (const ei of dG(null !== (Ii = ui.baf2ColGaps) && void 0 !== Ii ? Ii : 0, Di)) {
          var Ii;
          Gi.push((0, SW.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: aG(ii * ei, Ui * ei)
          }, `gap${Di},${ei}`))
        }
      }
      for (const [Di, , Zi] of null !== (vi = null === Ui || void 0 === Ui ? void 0 : Ui.blockers) && void 0 !== vi ? vi : []) {
        var vi, Si, Pi;
        const ii = Di - (null !== (Si = null === Ui || void 0 === Ui ? void 0 : Ui.focus[0]) && void 0 !== Si ? Si : 0),
          ui = Zi - (null !== (Pi = null === Ui || void 0 === Ui ? void 0 : Ui.focus[2]) && void 0 !== Pi ? Pi : 0);
        Gi.push((0, SW.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: aG(ii, ui)
        }, `block${ii},${ui}`))
      }
      return (0, SW.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Gi, (0, SW.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function MG(ii) {
      let {
        status: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), ei = Su(ui.baf2ColLive).filter(Boolean).length;
      return (0, SW.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, SW.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: oG(Ui),
          children: Ui(`${yG}colLadder`)
        }), (0, SW.jsx)("ul", {
          children: [1, 2, 3, 4].map((ii => (0, SW.jsx)("li", {
            className: SR()({
              On: ii === ei
            }),
            children: Ui(`${yG}colLadderChip`, {
              lasers: String(ii),
              time: QG(ii)
            })
          }, ii)))
        })]
      })
    }

    function bG(ii) {
      let {
        item: ui,
        held: Ui,
        need: ei,
        cap: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), mi = Math.min(Ui, ei);
      return (0, SW.jsxs)("li", {
        className: SR()("Baf2ColTile", {
          Short: Ui < ei
        }),
        children: [(0, SW.jsx)(JG, {
          item: ui
        }), (0, SW.jsx)("b", {
          className: "Baf2ColTileValue",
          children: Wi(`${yG}colOutOf`, {
            amount: String(mi),
            cap: String(ei)
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, SW.jsx)("i", {
            style: {
              width: 100 * mi / ei + "%"
            }
          })
        }), Ui > ei && (0, SW.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: Wi(`${yG}colIntakeHeld`, {
            amount: String(Ui),
            cap: String(Ri)
          })
        })]
      })
    }

    function JG(ii) {
      let {
        item: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)();
      return (0, SW.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, SW.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, AR.g)(Ui, ui)
        })]
      })
    }

    function wG(ii) {
      switch (ii.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function BG(ii) {
      var ui, Ui, Ri;
      let {
        store: Wi,
        close: mi
      } = ii;
      const {
        t: li
      } = (0, XR.H)(), Gi = Om(), {
        status: Ii,
        entry: vi
      } = function(ii) {
        const [ui, Ui] = (0, ei.useState)((() => xG(ii)));
        return (0, ei.useEffect)((() => (Ui(xG(ii)), ii.subscribe((() => {
          Ui(xG(ii))
        })))), [ii]), ui
      }(Wi), [Si, Pi] = (0, ei.useState)(null), Di = null === Ii || void 0 === Ii ? void 0 : Ii.baf2ColHold;
      (0, ei.useEffect)((() => {
        Pi(null)
      }), [Di]);
      const Zi = (0, ei.useRef)({
          p: -1,
          n: 0
        }),
        Xi = null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.baf2ColP) && void 0 !== ui ? ui : -1;
      Xi < Zi.current.p && Zi.current.n++, Zi.current.p = Xi;
      const Qi = (0, ei.useRef)(null),
        [zi] = (0, ei.useState)((() => {
          return (ii = Wi.heldAtOpen()) === ue || ii === Ue ? {
            key: `${ZG}colBeltItIn`,
            item: ii
          } : null;
          var ii
        }));
      if (!Ii) return null;
      const Yi = Ii.baf2ColMember,
        di = Ii.baf2ColP >= 0,
        si = function(ii, ui) {
          if (ii.baf2ColP >= 0 && ii.baf2ColDraw > 0) {
            const ui = ii.baf2ColWant > 0 ? Math.min(1, ii.baf2ColDraw / ii.baf2ColWant) : 0;
            return {
              focus: ii.baf2ColFocusPerS * ui,
              draw: ii.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === ii.baf2ColState && ui && ui.draw > 0 ? {
            ...ui,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Ii, Qi.current);
      Qi.current = si.draw > 0 ? si : null;
      const Oi = "slowed" === Ii.baf2ColState || "noPower" === Ii.baf2ColState,
        ti = gG(Ii),
        Ti = null !== Si && void 0 !== Si ? Si : Ii.baf2ColHold,
        qi = function(ii) {
          var ui, Ui;
          return "idle" === ii.baf2ColRxState ? null : null !== (ui = null === (Ui = tG(ii)) || void 0 === Ui ? void 0 : Ui.fix) && void 0 !== ui ? ui : null
        }(Ii),
        gi = null === qi && null === zi ? function(ii) {
          var ui;
          const Ui = ii.baf2ColSentTo;
          if (!Ui) return null;
          const ei = null !== (ui = ii.baf2ColSentHeld) && void 0 !== ui ? ui : null;
          return {
            key: null === ei ? `${ZG}colNovaSentToMachine` : `${ZG}colNovaSentTo`,
            target: Ui,
            held: ei
          }
        }(Ii) : null,
        ri = di ? li(`${yG}colFocusOf`, {
          focus: zG(Ii.baf2ColP),
          need: zG(LU.NOVA_FOCUS)
        }) : null;
      return (0, SW.jsx)(lm.d, {
        close: mi,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, SW.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, SW.jsx)(zR.c, {
                  itemName: CU,
                  amount: 0
                })
              }), (0, SW.jsxs)("div", {
                children: [(0, SW.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, AR.g)(li, CU)
                }), (0, SW.jsx)("p", {
                  children: FG(li, TG(Ii))
                })]
              })]
            }), (0, SW.jsx)(Gm.h, {
              onClick: mi
            })]
          }), (0, SW.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, SW.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, SW.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, SW.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: li(hG(Ii), {
                    time: null === ti ? "" : IW(li, ti)
                  })
                }), (0, SW.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, SW.jsx)("i", {
                    style: {
                      width: (di ? 100 * Ii.baf2ColP / LU.NOVA_FOCUS : 0) + "%"
                    }
                  }, Zi.current.n)
                }), (0, SW.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, SW.jsxs)("span", {
                    title: oG(li),
                    children: [(0, SW.jsx)("b", {
                      children: zG(si.focus)
                    }), " ", li(`${yG}colFocusPerS`)]
                  }), (0, SW.jsxs)("span", {
                    className: SR()("Baf2ColDraw", {
                      Short: Oi
                    }),
                    children: [(0, SW.jsx)(QR.e, {
                      name: "bolt"
                    }), Oi ? li(`${yG}colDrawOf`, {
                      draw: zG(Ii.baf2ColDraw),
                      want: zG(Ii.baf2ColWant)
                    }) : li(`${yG}colPowerPerS`, {
                      rate: zG(si.draw)
                    })]
                  }), null !== ri && (0, SW.jsx)("span", {
                    className: "Soft",
                    children: ri
                  })]
                })]
              }), (0, SW.jsx)("p", {
                className: SR()("Baf2ColState", wG(Ii)),
                children: FG(li, qG(Ii))
              }), null !== qi && (0, SW.jsx)("p", {
                className: "Baf2ColStateFix",
                children: li(qi)
              }), null === qi && null !== zi && (0, SW.jsx)("p", {
                className: "Baf2ColStateFix",
                children: li(zi.key, {
                  item: (0, AR.g)(li, zi.item)
                })
              }), gi && (0, SW.jsx)("p", {
                className: "Baf2ColStateFix",
                children: li(gi.key, {
                  target: (0, AR.g)(li, gi.target),
                  amount: String(null !== (Ui = gi.held) && void 0 !== Ui ? Ui : 0)
                })
              }), (0, SW.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, SW.jsx)(bG, {
                  item: ue,
                  held: Ii.baf2ColSa,
                  need: LU.NOVA_SA,
                  cap: LU.SA_CAP
                }), (0, SW.jsx)(bG, {
                  item: Ue,
                  held: Ii.baf2ColGd,
                  need: LU.NOVA_GD,
                  cap: LU.GD_CAP
                }), (0, SW.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, SW.jsx)(JG, {
                    item: "Nova Matter"
                  }), (0, SW.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: li(`${yG}colNovaHeld`, {
                      amount: String(Ii.baf2ColOut),
                      cap: String(LU.OUT_CAP)
                    })
                  }), Yi && (0, SW.jsx)(Gm.j, {
                    className: "Baf2ColTake",
                    disabled: 0 === Ii.baf2ColOut,
                    onClick: () => {
                      Gi.send(Du, {
                        baf2ColAt: Ii.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: li(`${yG}colTake`)
                  })]
                })]
              }), Yi && (0, SW.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Ti,
                className: SR()("Baf2ColHold", {
                  On: Ti
                }),
                onClick: ii => {
                  ii.detail > 0 && ii.currentTarget.blur(), Pi(!Ti), Gi.send(Du, {
                    baf2ColAt: Ii.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Ti
                  })
                },
                children: [(0, SW.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, SW.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, SW.jsx)("b", {
                    children: li(`${yG}colHold`)
                  }), (0, SW.jsx)("span", {
                    children: li(`${yG}colHoldNote`)
                  })]
                })]
              })]
            }), (0, SW.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, SW.jsx)(AG, {
                status: Ii,
                entry: vi
              }), (0, SW.jsx)("ul", {
                className: "Baf2ColSlots",
                children: OG(Ii.baf2ColLasers, Ii.baf2ColSpots, Ii.baf2ColLive, si.beamsOn, null !== (Ri = Ii.baf2ColGaps) && void 0 !== Ri ? Ri : 0).map((ii => (0, SW.jsxs)("li", {
                  className: ii.tone,
                  children: [(0, SW.jsx)("b", {
                    children: FG(li, ii.title)
                  }), null !== ii.hint && (0, SW.jsx)("span", {
                    children: FG(li, ii.hint)
                  })]
                }, ii.dir)))
              }), (0, SW.jsx)(MG, {
                status: Ii
              })]
            })]
          })]
        })
      })
    }
    const pG = "buildAFactory2Game:",
      LG = 36e5,
      CG = 864e5;

    function iI(ii, ui, Ui) {
      return Math.max(0, Math.ceil((ii + ui - Math.max(Ui, ii)) / 1e3))
    }

    function uI(ii) {
      return ii.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function UI(ii) {
      return "Homestead" === ii
    }

    function eI(ii) {
      return function(ii) {
        let ui = 0;
        for (const Ui of ii) {
          const ii = /^Island ([1-9]\d{0,5})$/.exec(Ui);
          ii && (ui = Math.max(ui, Number(ii[1])))
        }
        return `Island ${ui+1}`
      }(ii.map((ii => ii.baf2IslandName)))
    }

    function RI(ii, ui) {
      return function(ii) {
        return `${pG}islandsBlocked${ii[0].toUpperCase()}${ii.slice(1)}`
      }("degraded" === ii && 0 === ui ? "stuck" : ii)
    }

    function WI(ii) {
      return ii.filter((ii => {
        var ui;
        return !ii.baf2IslandActive && void 0 === ii.baf2IslandUnreadable && void 0 === (null === (ui = ii.baf2IslandCoop) || void 0 === ui ? void 0 : ui.baf2CoopState)
      })).length
    }

    function mI(ii) {
      return "coopMoving" === ii || "coopUnreachable" === ii
    }

    function lI(ii, ui) {
      const Ui = ui > 0;
      return {
        change: null === ii && !Ui,
        switch: (null === ii || "degraded" === ii || mI(ii)) && !Ui,
        rename: "loading" !== ii && "degraded" !== ii && "stuck" !== ii
      }
    }

    function GI(ii, ui) {
      return void 0 === ii || "corrupt" === ii && ui
    }
    const II = TR.d + 15e3;

    function vI(ii, ui, Ui) {
      if (null !== ii && void 0 !== ii && ii.untilGone) {
        var ei;
        return !("dismiss" === ii.untilGone && void 0 === (null === (ei = ui.baf2IslandCoop) || void 0 === ei ? void 0 : ei.baf2CoopState)) && Ui - ii.atMs < II
      }
      return void 0 !== ii && Ui - ii.atMs < TR.d && ui.baf2IslandName === ii.from
    }

    function SI(ii) {
      return "core" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? ii.core : "islands" === (null === ii || void 0 === ii ? void 0 : ii.kind) ? ii.backToCore : void 0
    }

    function PI(ii) {
      return `\0${ii}\0`
    }

    function DI(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ei = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const Wi of Object.keys(Ui)) ei[Wi] = PI(Wi);
      let Ri = Object.keys(ei).length > 0 ? ii(ui, ei) : ii(ui);
      for (const [Wi, mi] of Object.entries(Ui)) Ri = Ri.split(PI(Wi)).join(mi);
      return Ri
    }

    function ZI(ii, ui) {
      return ii ? ui ? "enabled" : "disabled" : "hidden"
    }
    const XI = {
      removed: `${pG}islandsCoopRemoved`,
      deleted: `${pG}islandsCoopDeleted`,
      notReady: `${pG}islandsCoopNotReady`,
      gone: `${pG}islandsCoopGone`
    };

    function QI(ii) {
      var ui;
      return "member" !== (null === (ui = ii.baf2IslandCoop) || void 0 === ui ? void 0 : ui.baf2CoopRole) && "newer" !== ii.baf2IslandUnreadable
    }

    function zI(ii, ui, Ui, ei, Ri, Wi) {
      const mi = ii.baf2IslandActive,
        li = ii.baf2IslandUnreadable,
        Gi = ii.baf2IslandCoop,
        Ii = function(ii, ui, Ui) {
          return {
            switch: ii.switch && void 0 === ui,
            delete: ii.change && GI(ui, Ui)
          }
        }(ui, li, ei),
        vi = mi && void 0 !== Gi && void 0 === Gi.baf2CoopState && "coopUnreachable" === Wi,
        Si = {
          switch: ZI((!mi || vi) && void 0 === li, vi || Ii.switch),
          switchLabel: vi ? "tryAgain" : "switch",
          rename: ZI(!0, ui.rename),
          delete: ZI(!mi, Ii.delete),
          deleteWaits: !mi && GI(li, ei),
          people: ZI(void 0 !== ii.baf2IslandInvitable || Ri && mi && void 0 === li && void 0 === Gi, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Pi = !mi && Ii.delete;
      if (void 0 === Gi) return Ui ? {
        ...Si,
        delete: ZI(!mi, !1),
        deleteWaits: !1,
        note: Pi ? {
          key: `${pG}islandsCoopKeepOwn`
        } : null
      } : Si;
      const Di = Gi.baf2CoopState,
        Zi = Gi.baf2CoopMembers.length > 1,
        Xi = {
          ...Si,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Di && "member" === Gi.baf2CoopRole) return {
        ...Xi,
        dismiss: ZI(!0, ui.rename),
        note: {
          key: XI[Di],
          names: {
            owner: Gi.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Di) {
        let ii = {
          key: `${pG}islandsCoopOwnLost`
        };
        return Pi && Zi ? ii = {
          key: `${pG}islandsCoopDeleteMembers`
        } : Pi && Ui && (ii = {
          key: `${pG}islandsCoopKeepOwn`
        }), {
          ...Xi,
          delete: ZI(!mi, Ii.delete && !Zi && !Ui),
          deleteWaits: Si.deleteWaits && !Zi && !Ui,
          note: ii
        }
      }
      if ("member" === Gi.baf2CoopRole) return {
        ...Si,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: ZI(!0, mi ? ui.switch : ui.rename)
      };
      const Qi = Gi.baf2CoopManageHere;
      let zi = null;
      var Yi;
      Qi || mi ? Pi && Zi ? zi = {
        key: `${pG}islandsCoopDeleteMembers`
      } : Pi && Ui && (zi = {
        key: `${pG}islandsCoopKeepOwn`
      }) : zi = {
        key: null !== (Yi = Gi.baf2CoopLeft) && void 0 !== Yi && Yi.length ? `${pG}islandsCoopManageThereClaim` : `${pG}islandsCoopManageThere`
      };
      return {
        ...Si,
        rename: ZI(!0, ui.rename && Qi),
        delete: ZI(!mi, Ii.delete && !Zi && !Ui),
        deleteWaits: Si.deleteWaits && !Zi && !Ui,
        people: "enabled",
        peopleLabel: "players",
        unshare: ZI(Qi && mi && !Zi, ui.change),
        remove: Qi,
        note: zi
      }
    }

    function YI(ii) {
      var ui;
      const Ui = ii.baf2IslandCoop;
      if ("owner" !== (null === Ui || void 0 === Ui ? void 0 : Ui.baf2CoopRole) || void 0 !== Ui.baf2CoopState || null === (ui = Ui.baf2CoopLeft) || void 0 === ui || !ui.length) return null;
      const ei = ii.baf2IslandActive && Ui.baf2CoopManageHere;
      return {
        left: Ui.baf2CoopLeft,
        claim: ei,
        goThere: !ei && Ui.baf2CoopManageHere
      }
    }

    function dI(ii) {
      return ii.baf2CoopMembers.length >= ii.baf2CoopMax
    }

    function sI(ii, ui, Ui) {
      return void 0 !== ii && ui < ii.answer && Ui - ii.atMs < TR.d
    }
    const OI = "buildAFactory2Game:";

    function tI(ii, ui) {
      return {
        onKeyDown: Ui => {
          Ui.stopPropagation(), Ui.nativeEvent.isComposing || 229 === Ui.nativeEvent.keyCode || ("Enter" === Ui.key ? (Ui.preventDefault(), ii()) : "Escape" === Ui.key && (Ui.preventDefault(), ui()))
        }
      }
    }

    function TI(ii) {
      return {
        onKeyDown: ui => {
          "Escape" !== ui.key || ui.nativeEvent.isComposing || (ui.preventDefault(), ui.stopPropagation(), ii())
        }
      }
    }

    function qI(ii) {
      ii.currentTarget.select()
    }

    function hI(ii, ui) {
      (0, ei.useEffect)((() => {
        var Ui;
        ii && (null === (Ui = ui.current) || void 0 === Ui || Ui.scrollIntoView({
          block: "nearest"
        }))
      }), [ii, ui])
    }

    function gI(ii) {
      const [ui, Ui] = (0, ei.useState)(null);
      return (0, ei.useEffect)((() => {
        const ui = document.querySelector(".UiRequests"),
          ei = ii.current;
        if (!ui || !ei || "undefined" === typeof ResizeObserver) return;
        const Ri = () => {
          const ii = ui.getBoundingClientRect(),
            Ri = ei.getBoundingClientRect(),
            Wi = ei.parentElement,
            mi = Wi && parseFloat(getComputedStyle(Wi).paddingTop) || 0,
            li = function(ii, ui, Ui, ei) {
              if (!ii || ii.height <= 0 || ii.right <= ui.left || ii.left >= ui.right) return null;
              const Ri = Math.max(ei, ii.bottom + 8);
              return {
                marginTop: Math.round(Ri - ei),
                maxHeight: Math.max(0, Math.floor(Ui - Ri - ei))
              }
            }(ii, Ri, window.innerHeight, mi);
          Ui((ii => (null === ii || void 0 === ii ? void 0 : ii.marginTop) === (null === li || void 0 === li ? void 0 : li.marginTop) && (null === ii || void 0 === ii ? void 0 : ii.maxHeight) === (null === li || void 0 === li ? void 0 : li.maxHeight) ? ii : li))
        };
        Ri();
        const Wi = new ResizeObserver(Ri);
        return Wi.observe(ui), window.addEventListener("resize", Ri), () => {
          Wi.disconnect(), window.removeEventListener("resize", Ri)
        }
      }), [ii]), ui
    }

    function rI() {
      (0, ei.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function kI(ii) {
      (0, ei.useEffect)((() => {
        var ui;
        null === (ui = ii.current) || void 0 === ui || ui.focus()
      }), [ii])
    }

    function jI(ii) {
      const [ui, Ui] = (0, ei.useState)(Date.now);
      return (0, ei.useEffect)((() => {
        const ui = window.setInterval((() => {
          Ui(Date.now())
        }), ii);
        return () => {
          window.clearInterval(ui)
        }
      }), [ii]), ui
    }

    function nI(ii) {
      let {
        tier: ui,
        t: Ui
      } = ii;
      const {
        kind: ei,
        short: Ri
      } = Qi(ui), Wi = Di(ui, Zi), mi = Ui(`${OI}${Wi.key}`, {
        ...Wi.params,
        name: Ui(`${OI}${zi(ui).nameKey}`)
      });
      return (0, SW.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, SW.jsx)("span", {
          className: SR()("Baf2IslandTierPip", {
            Stage: "tier" !== ei
          }),
          "aria-hidden": "true",
          children: Ri
        }), mi]
      })
    }

    function VI(ii) {
      let {
        note: ui,
        className: Ui,
        t: ei
      } = ii;
      return (0, SW.jsx)("p", {
        className: SR()("Baf2IslandNote", Ui),
        children: DI(ei, ui.key, ui.names, ui.params)
      })
    }
    const HI = "buildAFactory2Game:";

    function EI(ii) {
      let {
        message: ui,
        arrivedAtMs: Ui,
        close: Ri,
        leave: Wi
      } = ii;
      const mi = Om(),
        {
          t: li
        } = (0, XR.H)(),
        Gi = jI(1e3),
        Ii = (0, ei.useRef)(null);
      rI(), (0, ei.useEffect)((() => {
        var ii;
        null === (ii = Ii.current) || void 0 === ii || ii.focus()
      }), []);
      const vi = iI(Ui, ui.baf2TransferInMs, Gi),
        Si = Ui + ui.baf2TransferInMs - 1e3,
        [Pi, Di] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        const ii = window.setTimeout((() => {
          Di(Si)
        }), Math.max(0, Si - Date.now()));
        return () => {
          window.clearTimeout(ii)
        }
      }), [Si]);
      const Zi = Pi === Si || Gi >= Si,
        Xi = ui.baf2TransferIsland,
        Qi = ui.baf2TransferOwner;
      return (0, SW.jsx)(lm.d, {
        close: Ri,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, SW.jsxs)("section", {
          ref: Ii,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Qi ? DI(li, `${HI}islandsTransferOwn`, {
                  island: Xi
                }) : DI(li, `${HI}islandsTransfer`, {
                  island: Xi,
                  owner: Qi
                })
              }), (0, SW.jsx)("p", {
                children: Zi ? li(`${HI}islandsTransferNow`) : li(`${HI}islandsTransferIn`, {
                  time: IW(li, vi)
                })
              })]
            }), (0, SW.jsx)(Gm.h, {
              ariaLabel: li(`${HI}islandsClose`),
              onClick: Ri
            })]
          }), !Zi && (0, SW.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, SW.jsx)("p", {
              className: "Baf2TransferNote",
              children: li(`${HI}islandsTransferNote`)
            }), (0, SW.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, SW.jsx)(Gm.e, {
                onClick: () => {
                  mi.send(Ru, {
                    baf2CoopAction: "stay"
                  }), Wi()
                },
                children: li(`${HI}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var fI = Ui(1928),
      NI = Ui(1402),
      yI = Ui.n(NI);
    const KI = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const cI = "buildAFactory2Game:",
      oI = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function FI(ii, ui, Ui) {
      return void 0 === ui ? Ui : "string" === typeof ui ? ui : Array.isArray(ui) ? ui.map((ui => "string" === typeof ui ? ui : "translationKey" in ui ? ii(ui.translationKey) : "")).join("") : ii(ui.translationKey)
    }

    function xI(ii) {
      const ui = {};
      for (const [Ui, ei] of Object.entries(null !== ii && void 0 !== ii ? ii : {})) ui[Ui] = ei < 0 ? GW(ei) : ei.toLocaleString("en-US");
      return ui
    }

    function aI(ii, ui) {
      const Ui = ui ? "touch" : "mouse";
      return {
        use: ii(`${cI}lookUse_${Ui}`),
        Use: ii(`${cI}lookUseStart_${Ui}`)
      }
    }
    const AI = (0, ei.memo)((function(ii) {
      let {
        item: ui
      } = ii;
      return (0, SW.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, SW.jsx)(zR.c, {
          itemName: ui,
          amount: 0
        })
      })
    }));

    function MI(ii) {
      let {
        label: ui,
        percent: Ui,
        progress: ei
      } = ii;
      return (0, SW.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, SW.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${ui}: ${ei}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ui,
          children: (0, SW.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Ui}%`
            }
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: ei
        })]
      })
    }

    function bI(ii) {
      let {
        chips: ui
      } = ii;
      return (0, SW.jsx)("span", {
        className: "Baf2QuestChips",
        children: ui.map((ii => {
          let [ui, Ui, ei] = ii;
          const Ri = Ui >= ei;
          return (0, SW.jsxs)("span", {
            className: SR()("Baf2QuestChip", {
              Met: Ri
            }),
            children: [(0, SW.jsx)(AI, {
              item: ui
            }), (0, SW.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Ri ? `\u2713${ei}` : `${Ui}/${ei}`
            })]
          }, ui)
        }))
      })
    }

    function JI(ii, ui) {
      const {
        key: Ui,
        params: ei
      } = Di(ui, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return ii(`${cI}${Ui}`, {
        ...ei,
        name: ii(`${cI}${zi(ui).nameKey}`)
      })
    }

    function wI(ii) {
      let {
        core: ui,
        t: Ui
      } = ii;
      const [ei, Ri] = ui, Wi = Ri > 0 ? Math.floor(100 * ei / Ri) : 100;
      return (0, SW.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Ui(`${cI}questCoreLabel`, {
          have: String(ei),
          need: String(Ri)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": Wi,
        children: [(0, SW.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Ui(`${cI}questCore`, {
            percent: String(Wi)
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, SW.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${Wi}%`
            }
          })
        })]
      })
    }

    function BI(ii) {
      let {
        rows: ui,
        t: Ui
      } = ii;
      const ei = ui.filter((ii => ii.done)).length;
      return (0, SW.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Ui(`${cI}questStepsProgress`, {
          done: String(ei),
          total: String(ui.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": ui.length,
        "aria-valuenow": ei,
        children: ui.map((ii => (0, SW.jsx)("span", {
          className: SR()("Baf2QuestSegment", {
            Done: ii.done,
            Current: ii.current
          })
        }, ii.id)))
      })
    }
    const pI = (0, ei.memo)(CI, LI);

    function LI(ii, ui) {
      const Ui = Ui => ii.view.itemNames[Ui] === ui.view.itemNames[Ui];
      return ii.t === ui.t && ii.extra === ui.extra && (null === ii.row.item || Ui(ii.row.item)) && ii.row.madeFor.every(Ui) && ii.row.also.every(Ui) && yI()(ii.row, ui.row)
    }

    function CI(ii) {
      let {
        row: ui,
        view: Ui,
        t: ei,
        extra: Ri
      } = ii;
      const {
        isTouchScreen: Wi
      } = (0, mR.j)(["isTouchScreen"]), mi = ui.item ? function(ii, ui, Ui) {
        return 1 !== Ui && KI.has(ii) ? ZR(ui) : null
      }(ui.key, ui.item, ui.total) : null, li = mi ? ei(mi) : ui.item ? FI(ei, Ui.itemNames[ui.item], ui.item) : "", Gi = ui.also.map((ii => FI(ei, Ui.itemNames[ii], ii))), Ii = Gi.join(", "), vi = function(ii, ui) {
        var Ui;
        return ui.length < 2 ? null !== (Ui = ui[0]) && void 0 !== Ui ? Ui : "" : ii(`${cI}listAnd`, {
          rest: ui.slice(0, -1).join(ii(`${cI}listComma`)),
          last: ui[ui.length - 1]
        })
      }(ei, [li, ...Gi]), Si = ei(`${cI}${ui.key}`, {
        ...aI(ei, Wi),
        ...xI(ui.params),
        item: li,
        also: Ii,
        itemList: vi,
        total: String(ui.total)
      }), [Pi, ...Di] = Si.split("\n"), Zi = ui.total > 1 && !ui.done && !ui.away;
      return (0, SW.jsxs)("li", {
        className: SR()("Baf2QuestStep", {
          Done: ui.done,
          Current: ui.current,
          JustFinished: ui.justFinished,
          Away: ui.away
        }),
        children: [!ui.done && null !== ui.item && (0, SW.jsx)(AI, {
          item: ui.item
        }), (ui.done || null === ui.item) && (0, SW.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: ui.done ? "\u2713" : "\u25cb"
        }), (0, SW.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, SW.jsx)("strong", {
            children: Pi
          }), Di.length > 0 && (0, SW.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Di.join(" ")
          }), !ui.done && ui.madeFor.length > 0 && (0, SW.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: ei("buildAFactory2Game:questRowFor", {
              items: ui.madeFor.map((ii => FI(ei, Ui.itemNames[ii], ii))).join(" \u2192 ")
            })
          }), Zi && (0, SW.jsx)(MI, {
            label: Pi,
            percent: Math.round(100 * ui.amount / ui.total),
            progress: `${ui.amount.toLocaleString("en-US")}/${ui.total.toLocaleString("en-US")}`
          }), !ui.done && !ui.away && ui.chips && ui.chips.length > 0 && (0, SW.jsx)(bI, {
            chips: ui.chips
          }), Ri]
        })]
      })
    }
    const iv = "buildAFactory2Game:",
      uv = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      Uv = {
        on: `${iv}tutorialButtonOn`,
        hud: `${iv}tutorialButtonHud`,
        off: `${iv}tutorialButtonOff`
      },
      ev = {
        on: `${iv}tutorialPickedOn`,
        hud: `${iv}tutorialPickedHud`,
        off: `${iv}tutorialPickedOff`
      };
    class Rv {
      constructor(ii, ui, Ui) {
        this.requests = ii, this.quests = ui, this.toasts = Ui
      }
      next() {
        const ii = function(ii) {
            return ji[(ji.indexOf(ii) + 1) % ji.length]
          }(this.quests.get().tutorial),
          ui = this.quests.setTutorial(ii);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: ii,
          baf2TutorialSeq: ui
        }), this.toasts.show({
          baf2ToastText: [(0, ai.jd)({
            translationKey: ev[ii]
          }, ai.v.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Wv(ii, ui) {
      let [Ui, ei] = ui;
      return ii(`${cI}${Ui}`, xI(ei))
    }

    function mv(ii) {
      let [ui, Ui] = ii;
      return ui + JSON.stringify(Ui)
    }

    function lv(ii) {
      let {
        goal: ui,
        t: Ui
      } = ii;
      return ui ? (0, SW.jsx)("span", {
        className: "Baf2BookGoal",
        children: Ui(`${cI}${ui}`)
      }) : null
    }

    function Gv(ii) {
      let {
        view: ui,
        t: Ui
      } = ii;
      if (!ui.name) return null;
      const ei = VR(ui.rows);
      return (0, SW.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, SW.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Ui(`${cI}currentQuest`)
        }), (0, SW.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Wv(Ui, ui.name)
        }), (0, SW.jsx)(lv, {
          goal: ui.goal,
          t: Ui
        }), ei.length > 1 && (0, SW.jsx)(BI, {
          rows: ei,
          t: Ui
        }), (0, SW.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: ui.rows.map((ii => (0, SW.jsx)(pI, {
            row: ii,
            view: ui,
            t: Ui
          }, ii.id)))
        }), ui.reward && (0, SW.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Ui(`${cI}questReward`), (0, SW.jsx)(AI, {
            item: ui.reward
          }), FI(Ui, ui.itemNames[ui.reward], ui.reward)]
        })]
      })
    }

    function Iv(ii) {
      let {
        quest: ui,
        upcoming: Ui,
        t: ei
      } = ii;
      return (0, SW.jsxs)("li", {
        className: SR()("Baf2BookQuest", {
          Done: ui[3],
          Upcoming: Ui
        }),
        children: [(0, SW.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: ui[3] ? "\u2713" : "\u25cb"
        }), (0, SW.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, SW.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Wv(ei, ui)
          }), (0, SW.jsx)(lv, {
            goal: ui[2],
            t: ei
          })]
        })]
      })
    }

    function vv(ii) {
      let {
        done: ui,
        total: Ui,
        t: ei
      } = ii;
      const Ri = Ui > 0 ? Math.round(100 * ui / Ui) : 0,
        Wi = ei(`${cI}questBookChapterProgress`, {
          done: String(ui),
          total: String(Ui)
        });
      return (0, SW.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, SW.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": Wi,
          "aria-valuemin": 0,
          "aria-valuemax": Ui,
          "aria-valuenow": ui,
          children: (0, SW.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Ri}%`
            }
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2BookProgressText",
          children: Wi
        })]
      })
    }

    function Sv(ii) {
      let {
        view: ui,
        tier: Ui,
        quests: ei,
        t: Ri
      } = ii;
      const Wi = Ui === ui.tier,
        mi = (null !== ei && void 0 !== ei ? ei : []).filter((ii => !ii[4])),
        li = (null !== ei && void 0 !== ei ? ei : []).filter((ii => ii[4])),
        Gi = mi.filter((ii => ii[3])).length,
        Ii = Wi && ui.name ? mv(ui.name) : null,
        vi = mi.findIndex((ii => !ii[3] && mv(ii) === Ii));
      return (0, SW.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, SW.jsx)("h3", {
            children: JI(Ri, Ui)
          }), mi.length > 0 && (0, SW.jsx)(vv, {
            done: Gi,
            total: mi.length,
            t: Ri
          }), Wi && ui.core && (0, SW.jsx)(wI, {
            core: ui.core,
            t: Ri
          })]
        }), (0, SW.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === ei && Wi && (0, SW.jsx)(Gv, {
            view: ui,
            t: Ri
          }), mi.map(((ii, Ui) => Ui === vi ? (0, SW.jsx)(Gv, {
            view: ui,
            t: Ri
          }, mv(ii)) : (0, SW.jsx)(Iv, {
            quest: ii,
            upcoming: !ii[3],
            t: Ri
          }, mv(ii))))]
        }), Wi && ui.side && (0, SW.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, SW.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Ri(`${cI}questSide`)
          }), (0, SW.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Wv(Ri, ui.side.name)
          }), (0, SW.jsx)(lv, {
            goal: ui.side.goal,
            t: Ri
          }), (0, SW.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, SW.jsx)(pI, {
              row: ui.side.row,
              view: ui,
              t: Ri
            })
          })]
        }), li.length > 0 && (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Ri(`${cI}questBookSidesDone`)
          }), (0, SW.jsx)("ol", {
            className: "Baf2BookQuests",
            children: li.map((ii => (0, SW.jsx)(Iv, {
              quest: ii,
              upcoming: !1,
              t: Ri
            }, mv(ii))))
          })]
        })]
      })
    }

    function Pv(ii) {
      var ui, Ui, Wi;
      let {
        store: mi,
        tutorial: li,
        close: Gi
      } = ii;
      const {
        t: Ii
      } = (0, XR.H)(), Si = (0, fI.i)(qR, mi.get()), Pi = null !== (ui = Si.tier) && void 0 !== ui ? ui : 1, [Di, Zi] = (0, ei.useState)(null), zi = (null === Di || void 0 === Di ? void 0 : Di.at) === Pi ? Di.tier : Pi, Yi = (0, ei.useRef)(null), di = null !== Si.chapters;
      (0, ei.useEffect)((() => {
        var ii;
        Yi.current && (Yi.current.scrollTop = 0);
        const ui = null === (ii = Yi.current) || void 0 === ii ? void 0 : ii.querySelector(".Baf2BookQuest.Current");
        if (Yi.current && ui) {
          const ii = ui.getBoundingClientRect().bottom - Yi.current.getBoundingClientRect().bottom;
          ii > 0 && (Yi.current.scrollTop += Math.min(ii, ui.getBoundingClientRect().top - Yi.current.getBoundingClientRect().top))
        }
      }), [zi, di]);
      const si = null === (Ui = Si.chapters) || void 0 === Ui ? void 0 : Ui.find((ii => {
        let [ui] = ii;
        return ui === zi
      }));
      return (0, SW.jsx)(lm.d, {
        close: Gi,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: oI,
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Ii(`${cI}questBookTitle`)
            }), (0, SW.jsx)(Gm.j, {
              className: "Baf2BookTutorialButton",
              disabled: !Si.tutorialKnown,
              ariaLabel: Ii(Uv[Si.tutorial]),
              title: Ii(Uv[Si.tutorial]),
              onClick: () => {
                li.next()
              },
              children: (0, SW.jsx)(QR.e, {
                name: uv[Si.tutorial]
              })
            }), (0, SW.jsx)(Gm.h, {
              onClick: Gi
            })]
          }), (0, SW.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Ii(`${cI}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Ri.slice(0, vi()).map(((ii, ui) => {
              const Ui = ui + 1,
                {
                  kind: ei,
                  short: Ri
                } = Qi(Ui),
                Wi = Xi(Ui, Pi),
                mi = Wi ? Ii(`${cI}coreAtomicHidden`) : JI(Ii, Ui);
              return (0, SW.jsx)("li", {
                children: (0, SW.jsx)("button", {
                  type: "button",
                  className: SR()({
                    Stage: "tier" !== ei,
                    Atomic: "atomic" === ei,
                    Current: Ui === Pi,
                    Selected: Ui === zi
                  }),
                  disabled: Ui > Pi,
                  "aria-pressed": Ui === zi,
                  "aria-label": mi,
                  title: Wi ? void 0 : mi,
                  onClick: () => {
                    Zi({
                      tier: Ui,
                      at: Pi
                    })
                  },
                  children: Wi ? "?" : Ri
                })
              }, ii.nameKey)
            }))
          }), (0, SW.jsxs)("div", {
            ref: Yi,
            className: "Baf2BookBody",
            children: [jR(Si) && zi === Pi && (0, SW.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Ii(`${cI}questBookAllDone`)
            }), (0, SW.jsx)(Sv, {
              view: Si,
              tier: zi,
              quests: null !== (Wi = null === si || void 0 === si ? void 0 : si[1]) && void 0 !== Wi ? Wi : null,
              t: Ii
            })]
          })]
        })
      })
    }
    const Dv = "buildAFactory2Game:";

    function Zv(ii) {
      let {
        tiers: ui,
        from: Ui,
        tier: ei,
        shown: Ri,
        wD: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), li = ui.map(((ii, ui) => {
        const li = Ui + ui,
          {
            kind: Gi,
            short: Ii
          } = Qi(li),
          vi = Xi(li, ei);
        return (0, SW.jsx)("li", {
          children: (0, SW.jsx)("button", {
            type: "button",
            className: SR()({
              Stage: "tier" !== Gi,
              Silhouette: vi,
              Reached: li <= ei,
              Current: li === ei,
              Next: li === ei + 1,
              Selected: li === Ri
            }),
            disabled: vi,
            "aria-pressed": li === Ri,
            "aria-label": vi ? mi(`${Dv}coreAtomicHidden`) : void 0,
            title: vi ? void 0 : mi(`${Dv}${ii.nameKey}`),
            onClick: () => {
              Wi(li)
            },
            children: vi ? "?" : Ii
          })
        }, ii.nameKey)
      }));
      return (0, SW.jsx)(SW.Fragment, {
        children: li
      })
    }

    function Xv(ii) {
      let {
        id: ui,
        label: Ui,
        tiers: ei,
        from: Ri,
        ...Wi
      } = ii;
      return (0, SW.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, SW.jsx)("span", {
          id: ui,
          className: "Baf2CoreLadderLabel",
          children: Ui
        }), (0, SW.jsx)("ol", {
          "aria-labelledby": ui,
          children: (0, SW.jsx)(Zv, {
            ...Wi,
            tiers: ei,
            from: Ri
          })
        })]
      })
    }

    function Qv(ii) {
      const {
        t: ui
      } = (0, XR.H)(), Ui = Ri.findIndex((ii => void 0 !== ii.stage)), ei = Ri.findIndex((ii => void 0 !== ii.reactorTier)), Wi = Ui < 0 ? Ri : Ri.slice(0, Ui), mi = Ui < 0 ? [] : Ri.slice(Ui, ei < 0 ? void 0 : ei), Gi = ei < 0 || !li() ? [] : Ri.slice(ei);
      return (0, SW.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, SW.jsx)(Xv, {
          ...ii,
          id: "baf2CoreTiersLabel",
          label: ui(`${Dv}coreTiersLabel`),
          tiers: Wi,
          from: 1
        }), mi.length > 0 && (0, SW.jsx)(Xv, {
          ...ii,
          id: "baf2CoreStagesLabel",
          label: ui(`${Dv}coreStagesLabel`),
          tiers: mi,
          from: Ui + 1
        }), Gi.length > 0 && (0, SW.jsx)(Xv, {
          ...ii,
          id: "baf2CoreAtomicLabel",
          label: ui(`${Dv}coreAtomicLabel`),
          tiers: Gi,
          from: ei + 1
        })]
      })
    }
    const zv = "buildAFactory2Game:";

    function Yv(ii) {
      let {
        item: ui,
        itemNames: Ui,
        children: ei
      } = ii;
      return (0, SW.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, SW.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, SW.jsx)(YR.b, {
          text: Ui[ui]
        }), ei]
      })
    }

    function dv(ii) {
      const ui = new Map;
      for (const {
          block: ei
        }
        of ii.newDeposits) {
        var Ui;
        ui.set(ei, (null !== (Ui = ui.get(ei)) && void 0 !== Ui ? Ui : 0) + 1)
      }
      return [...ui]
    }

    function sv(ii) {
      let {
        value: ui,
        label: Ui,
        more: ei
      } = ii;
      return (0, SW.jsxs)("li", {
        children: [(0, SW.jsx)("strong", {
          children: ui
        }), (0, SW.jsx)("span", {
          children: Ui
        }), ei > 0 && (0, SW.jsxs)("em", {
          children: ["+", ei]
        })]
      })
    }

    function Ov(ii) {
      let {
        items: ui,
        itemNames: Ui
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), [Wi, mi] = (0, ei.useState)(null), li = null !== Wi && ui.includes(Wi) ? Wi : null;
      return (0, SW.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, SW.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Ri(`${zv}coreRewardUnlocks`)
        }), (0, SW.jsx)("ul", {
          children: ui.map((ii => (0, SW.jsx)("li", {
            children: (0, SW.jsx)("button", {
              type: "button",
              className: SR()("Baf2PanelIcon", {
                Picked: ii === li
              }),
              title: (0, AR.g)(Ri, ii),
              "aria-label": (0, AR.g)(Ri, ii),
              "aria-pressed": ii === li,
              onClick: () => {
                mi(ii === li ? null : ii)
              },
              children: (0, SW.jsx)(zR.c, {
                itemName: ii,
                amount: 0
              })
            })
          }, ii)))
        }), (0, SW.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== li && (0, SW.jsxs)(SW.Fragment, {
            children: [(0, SW.jsx)(YR.b, {
              text: Ui[li]
            }), " \xb7 ", (0, SW.jsx)(YR.b, {
              text: Ui[ri(li)]
            })]
          }), null === li && Ri(`${zv}coreRecipeTap`)]
        })]
      })
    }

    function tv(ii) {
      var ui, Ui;
      let {
        def: ei,
        tier: Ri,
        itemNames: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), li = Ri > 1 ? zi(Ri - 1) : void 0, Gi = Math.round(2 * ei.islandRadius), Ii = li ? Math.round(2 * li.islandRadius) : Gi, vi = Ri >= 3 ? De(Ri) : null;
      return (0, SW.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, SW.jsxs)("ul", {
          className: SR()("Baf2CoreStats", {
            Four: null !== vi
          }),
          children: [(0, SW.jsx)(sv, {
            value: `${Gi}\xd7${Gi}`,
            label: mi(`${zv}coreStatIsland`),
            more: Gi - Ii
          }), (0, SW.jsx)(sv, {
            value: String(ei.machineAllowance),
            label: mi(`${zv}coreStatMachines`),
            more: ei.machineAllowance - (null !== (ui = null === li || void 0 === li ? void 0 : li.machineAllowance) && void 0 !== ui ? ui : ei.machineAllowance)
          }), (0, SW.jsx)(sv, {
            value: String(ei.beltAllowance),
            label: mi(`${zv}coreStatBelts`),
            more: ei.beltAllowance - (null !== (Ui = null === li || void 0 === li ? void 0 : li.beltAllowance) && void 0 !== Ui ? Ui : ei.beltAllowance)
          }), null !== vi && (0, SW.jsx)(sv, {
            value: String(vi),
            label: mi(`${zv}coreStatStorage`),
            more: vi - (li ? De(Ri - 1) : vi)
          })]
        }), ei.reward && (0, SW.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, SW.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: mi(`${zv}coreRewardItem`)
          }), (0, SW.jsx)(Yv, {
            item: ei.reward,
            itemNames: Wi
          })]
        }), ei.newDeposits.length > 0 && (0, SW.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, SW.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: mi(ei.newDeposits.length > 1 ? `${zv}coreRewardDeposits` : `${zv}coreRewardDeposit`)
          }), dv(ei).map((ii => {
            let [ui, Ui] = ii;
            return (0, SW.jsx)(Yv, {
              item: ui,
              itemNames: Wi,
              children: Ui > 1 && ` \xd7${Ui}`
            }, ui)
          }))]
        }), ei.unlocks.length > 0 && (0, SW.jsx)(Ov, {
          items: ei.unlocks,
          itemNames: Wi
        }), (0, SW.jsx)(Tv, {
          tier: Ri
        })]
      })
    }

    function Tv(ii) {
      let {
        tier: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), ei = UR[ui];
      if (!ei) return null;
      const Ri = uR(ui, 0, 0).barrierMax !== uR(ui - 1, 0, 0).barrierMax;
      return (0, SW.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, SW.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: Ri ? we.Chestplate : Je,
            amount: 0
          })
        }), Ui(`${zv}gearPerkLine`, {
          perk: Ui(`${zv}${ei}`)
        })]
      })
    }

    function qv(ii, ui) {
      return null === ii ? ui : ii.value
    }

    function hv(ii, ui, Ui, ei) {
      return null === ii || Ui - ii.atMs >= ei ? null : Object.is(ii.value, ui) ? ii.armed ? null : ii : ii.armed ? ii : {
        ...ii,
        armed: !0
      }
    }

    function gv(ii, ui) {
      const Ui = ui.filter((ui => {
        var Ui;
        return !1 !== (null === (Ui = ii.get(ui)) || void 0 === Ui ? void 0 : Ui.value)
      }));
      for (const [ei, Ri] of ii) Ri.value && !ui.includes(ei) && Ui.push(ei);
      return Ui
    }

    function rv(ii, ui) {
      const [Ui, Ri] = (0, ei.useState)((() => new Map)), Wi = () => {
        Ri((ui => function(ii, ui, Ui, ei) {
          var Ri;
          let Wi = null;
          for (const [mi, li] of ii) {
            const Ri = hv(li, ui(mi), Ui, ei);
            Ri !== li && (Wi ??= new Map(ii), null === Ri ? Wi.delete(mi) : Wi.set(mi, Ri))
          }
          return null !== (Ri = Wi) && void 0 !== Ri ? Ri : ii
        }(ui, ii, Date.now(), TR.d)))
      };
      (0, ei.useEffect)((() => {
        Wi()
      }), [ui]), (0, ei.useEffect)((() => {
        if (0 === Ui.size) return;
        const ii = Math.min(...[...Ui.values()].map((ii => ii.atMs))),
          ui = setTimeout(Wi, Math.max(0, ii + TR.d - Date.now()) + 1);
        return () => {
          clearTimeout(ui)
        }
      }), [Ui, ui]);
      return [Ui, (ui, Ui) => {
        Ri((ei => {
          const Ri = new Map(ei);
          return Ri.set(ui, function(ii, ui, Ui) {
            return {
              value: ii,
              atMs: Ui,
              armed: !Object.is(ii, ui)
            }
          }(Ui, ii(ui), Date.now())), Ri
        }))
      }]
    }
    const kv = "buildAFactory2Game:";

    function jv(ii) {
      let {
        message: ui,
        itemNames: Ui
      } = ii;
      const Ri = Om(),
        {
          t: Wi
        } = (0, XR.H)(),
        [mi, li] = (0, ei.useState)(!1),
        [Gi, Ii] = function(ii) {
          const [ui, Ui] = rv((ui => ii.includes(ui)), ii);
          return [gv(ui, ii), Ui]
        }(ui.baf2CoreBankPaused),
        vi = new Set(Gi),
        Si = [...ui.baf2CoreBanked];
      for (const ei of vi) Si.some((ii => {
        let [ui] = ii;
        return ui === ei
      })) || Si.push([ei, 0]);
      return 0 === Si.length ? null : (0, SW.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, SW.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": mi,
          onClick: () => {
            li(!mi)
          },
          children: [(0, SW.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: Wi(`${kv}coreBankedLater`)
          }), (0, SW.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: Si.map((ii => {
              let [ui, Ui] = ii;
              const ei = vi.has(ui);
              return (0, SW.jsxs)("span", {
                className: SR()({
                  Paused: ei
                }),
                title: ei ? Wi(`${kv}coreBankPausedTag`) : void 0,
                children: [(0, SW.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, SW.jsx)(zR.c, {
                    itemName: ui,
                    amount: 0
                  })
                }), Ui, ei && (0, SW.jsx)(QR.e, {
                  name: "pause"
                })]
              }, ui)
            }))
          }), (0, SW.jsx)(QR.e, {
            name: mi ? "angle-up" : "angle-down"
          })]
        }), mi && (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)("ul", {
            children: Si.map((ii => {
              let [ui, ei] = ii;
              const mi = vi.has(ui);
              return (0, SW.jsxs)("li", {
                children: [(0, SW.jsxs)(Yv, {
                  item: ui,
                  itemNames: Ui,
                  children: [(0, SW.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: ei
                  }), mi && (0, SW.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: Wi(`${kv}coreBankPausedTag`)
                  })]
                }), (0, SW.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, SW.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === ei,
                    onClick: () => {
                      Ri.send(di, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: ui,
                        baf2CoreAmount: ei
                      })
                    },
                    children: Wi(`${kv}coreTake`)
                  }), (0, SW.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Ri.send(di, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: ui
                      }), Ii(ui, !mi)
                    },
                    children: Wi(mi ? `${kv}coreBankResume` : `${kv}coreBankStop`)
                  })]
                })]
              }, ui)
            }))
          }), (0, SW.jsx)("p", {
            className: "Baf2CoreHint",
            children: Wi(`${kv}coreBankNote`)
          })]
        })]
      })
    }
    const nv = "buildAFactory2Game:";

    function Vv(ii) {
      const ui = Math.max(0, Math.floor(ii));
      return `${Math.floor(ui/60)}:${String(ui%60).padStart(2,"0")}`
    }

    function Hv(ii) {
      let {
        item: ui
      } = ii;
      return (0, SW.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, SW.jsx)(zR.c, {
          itemName: ui,
          amount: 0
        })
      })
    }

    function Ev() {
      return (0, SW.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, SW.jsx)(QR.e, {
          name: "bolt"
        })
      })
    }

    function fv(ii) {
      let {
        charge: ui,
        hint: Ui,
        itemNames: ei
      } = ii;
      const Ri = Om(),
        {
          t: Wi
        } = (0, XR.H)(),
        [mi, li, Gi, Ii, vi, Si, Pi] = ui,
        [Di, Zi] = function(ii) {
          var ui;
          const [Ui, ei] = rv((() => ii), ii);
          return [qv(null !== (ui = Ui.get("")) && void 0 !== ui ? ui : null, ii), ii => {
            ei("", ii)
          }]
        }(Pi),
        Xi = Di === Pi ? Si : !Di,
        Qi = Ii >= vi,
        zi = mi.find((ii => {
          let [, ui, Ui] = ii;
          return Ui < .9 * ui
        }));
      let Yi = `${nv}coreChargeWaiting`,
        si = {};
      return Qi ? Yi = `${nv}coreChargeDone` : Di ? Yi = `${nv}coreChargeStopped` : Xi && Ui ? (Yi = `${nv}${Ui[0]}`, si = {
        item: (0, AR.g)(Wi, Ui[1])
      }) : Xi && zi ? (Yi = `${nv}coreChargeShort`, si = {
        item: (0, AR.g)(Wi, zi[0])
      }) : Xi && li > 0 && !Gi ? Yi = `${nv}coreChargePower` : Xi && (Yi = `${nv}coreChargeRunning`), (0, SW.jsxs)("div", {
        className: SR()("Baf2CoreCharge", {
          Waiting: !Xi && !Qi,
          Done: Qi
        }),
        children: [(0, SW.jsxs)("h4", {
          children: [Wi(`${nv}coreChargeTitle`), (0, SW.jsx)("span", {
            children: Wi(`${nv}coreChargeProgress`, {
              done: Vv(Ii),
              need: Vv(vi)
            })
          })]
        }), (0, SW.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, SW.jsx)("div", {
            style: {
              width: 100 * Math.min(Ii, vi) / vi + "%"
            }
          })
        }), (0, SW.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [mi.map((ii => {
            var ui;
            let [Ui, Ri, mi] = ii;
            const li = mi >= .9 * Ri;
            return (0, SW.jsxs)("li", {
              className: SR()({
                Done: li,
                Short: Xi && !li
              }),
              children: [(0, SW.jsx)(Hv, {
                item: Ui
              }), (0, SW.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, SW.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, SW.jsx)(YR.b, {
                    text: null !== (ui = ei[Ui]) && void 0 !== ui ? ui : Ui
                  }), (0, SW.jsx)("span", {
                    children: Wi(`${nv}coreChargeItem`, {
                      now: String(mi),
                      need: String(Ri)
                    })
                  })]
                }), (0, SW.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, SW.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*mi/Ri)}%`
                    }
                  })
                })]
              })]
            }, Ui)
          })), li > 0 && (0, SW.jsxs)("li", {
            className: SR()("Baf2CoreChargePower", {
              Short: Xi && !Gi
            }),
            children: [(0, SW.jsx)(Ev, {}), (0, SW.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, SW.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, SW.jsx)("span", {
                  children: Wi(`${nv}coreChargePowerRow`, {
                    power: mu(li)
                  })
                })
              })
            })]
          })]
        }), (0, SW.jsx)("p", {
          className: "Baf2CoreHint",
          children: Wi(Yi, si)
        }), !Qi && (Xi || Di) && (0, SW.jsx)("button", {
          type: "button",
          className: SR()("Baf2CoreChargeToggle", {
            Stopped: Di
          }),
          onClick: () => {
            Ri.send(di, {
              baf2CoreAction: "chargePause"
            }), Zi(!Di)
          },
          children: Wi(Di ? `${nv}coreChargeRestart` : `${nv}coreChargeStop`)
        })]
      })
    }

    function Nv(ii) {
      let {
        charge: ui,
        reached: Ui,
        itemNames: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)();
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2CoreCharge", {
          Done: Ui
        }),
        children: [(0, SW.jsxs)("h4", {
          children: [Ri(`${nv}coreChargeTitle`), (0, SW.jsx)("span", {
            children: Ri(`${nv}coreChargeSpecTime`, {
              time: Vv(ui.seconds)
            })
          })]
        }), (0, SW.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [ui.items.map((ii => {
            var ui;
            let {
              item: Wi,
              amount: mi
            } = ii;
            return (0, SW.jsxs)("li", {
              className: SR()({
                Done: Ui
              }),
              children: [(0, SW.jsx)(Hv, {
                item: Wi
              }), (0, SW.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, SW.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, SW.jsx)(YR.b, {
                    text: null !== (ui = ei[Wi]) && void 0 !== ui ? ui : Wi
                  }), (0, SW.jsx)("span", {
                    children: Ri(`${nv}coreChargeSpecItem`, {
                      need: String(mi)
                    })
                  })]
                })
              })]
            }, Wi)
          })), ui.powerPerS > 0 && (0, SW.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, SW.jsx)(Ev, {}), (0, SW.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, SW.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, SW.jsx)("span", {
                  children: Ri(`${nv}coreChargePowerRow`, {
                    power: mu(ui.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const yv = "buildAFactory2Game:";

    function Kv(ii) {
      let {
        def: ui,
        reached: Ui,
        banked: ei,
        itemNames: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)();
      return (0, SW.jsx)("ul", {
        className: "Baf2CoreCost",
        children: ui.cost.map((ii => {
          let {
            item: ui,
            amount: mi
          } = ii;
          const li = Ui ? 0 : ei(ui);
          return (0, SW.jsx)("li", {
            children: (0, SW.jsx)(Yv, {
              item: ui,
              itemNames: Ri,
              children: (0, SW.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: li > 0 ? Wi(`${yv}coreBankedFor`, {
                  amount: String(li),
                  total: String(mi)
                }) : `\xd7${mi}`
              })
            })
          }, ui)
        }))
      })
    }

    function cv(ii, ui) {
      if (ui >= vi()) return ii(`${yv}coreMaxTier`);
      const Ui = Ii[ui + 1];
      return Ui && !Ui.startsWith("upgradeCore") ? ii(`${yv}coreGateQuest`, {
        quest: ii(`${yv}quest_${Ui}`)
      }) : ii(`${yv}coreGateClosed`)
    }

    function ov() {
      const {
        t: ii
      } = (0, XR.H)(), ui = Om(), Ui = (0, ei.useRef)(null), Ri = (0, ei.useRef)(Date.now());
      return hI(!0, Ui), (0, SW.jsx)("div", {
        ref: Ui,
        className: "Baf2CoreGrow",
        children: (0, SW.jsx)(Gm.j, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Ri.current >= 600 && ui.send(di, {
              baf2CoreAction: "submit"
            })
          },
          children: ii(`${yv}coreGrow`)
        })
      })
    }

    function Fv(ii) {
      let {
        message: ui,
        itemNames: Ui,
        next: ei
      } = ii;
      const Ri = Om(),
        {
          t: Wi
        } = (0, XR.H)(),
        mi = ui.baf2CoreTier,
        li = ui.baf2CoreReady,
        Gi = ui.baf2CoreNeeds.filter((ii => {
          let [, ui, Ui, ei] = ii;
          return ei > 0 && ui < Ui
        })),
        Ii = ui.baf2CoreNeeds.every((ii => {
          let [, ui, Ui] = ii;
          return ui >= Ui
        })),
        vi = ui.baf2CoreKeep;
      return (0, SW.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [li && (0, SW.jsx)(ov, {}), (0, SW.jsx)("h3", {
            children: Wi(`${yv}coreBring`)
          }), (0, SW.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: ui.baf2CoreNeeds.map((ii => {
              let [ui, ei, mi, li] = ii;
              return (0, SW.jsxs)("li", {
                className: SR()({
                  Done: ei >= mi
                }),
                children: [(0, SW.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, SW.jsx)(zR.c, {
                    itemName: ui,
                    amount: 0
                  })
                }), (0, SW.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, SW.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, SW.jsx)(YR.b, {
                      text: Ui[ui]
                    }), (0, SW.jsxs)("span", {
                      children: [ei, "/", mi]
                    })]
                  }), (0, SW.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, SW.jsx)("div", {
                      style: {
                        width: 100 * ei / mi + "%"
                      }
                    }), li > 0 && (0, SW.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * li / mi + "%"
                      }
                    })]
                  })]
                }), li > 0 && ei < mi && (0, SW.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Ri.send(di, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: ui
                    })
                  },
                  children: Wi(`${yv}coreDeposit`, {
                    amount: String(li)
                  })
                })]
              }, ui)
            }))
          }), ui.baf2CoreCharge && (0, SW.jsx)(fv, {
            charge: ui.baf2CoreCharge,
            hint: ui.baf2CoreChargeHint,
            itemNames: Ui
          }), !li && Gi.length > 1 && (0, SW.jsx)(Gm.j, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Ri.send(di, {
                baf2CoreAction: "submit"
              })
            },
            children: Wi(`${yv}coreHandOver`)
          }), !li && void 0 !== vi && (0, SW.jsx)("p", {
            className: "Baf2CoreHint",
            children: Wi(`${yv}coreKeepRest`, {
              item: (0, AR.g)(Wi, vi)
            })
          }), !li && !Ii && 0 === Gi.length && void 0 === vi && (0, SW.jsx)("p", {
            className: "Baf2CoreHint",
            children: Wi(`${yv}coreNothingHeld`)
          }), (0, SW.jsx)(jv, {
            message: ui,
            itemNames: Ui
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, SW.jsx)("h3", {
            children: Wi(`${yv}coreRewards`)
          }), (0, SW.jsx)(tv, {
            def: ei,
            tier: mi + 1,
            itemNames: Ui
          })]
        })]
      })
    }

    function xv(ii) {
      let {
        message: ui,
        itemNames: Ui,
        shown: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), Wi = ui.baf2CoreTier, mi = zi(ei), li = ei <= Wi, Gi = new Map(ui.baf2CoreBanked), Ii = !Yi(Wi, si(ui)) && ei === Wi;
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2CoreBody", {
          Locked: !li
        }),
        children: [(0, SW.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, SW.jsx)("h3", {
            children: Ri(li ? `${yv}coreItTook` : `${yv}coreItNeeds`)
          }), 0 === mi.cost.length && (0, SW.jsx)("p", {
            className: "Baf2CoreHint",
            children: Ri(`${yv}coreTierStart`)
          }), mi.cost.length > 0 && (0, SW.jsx)(Kv, {
            def: mi,
            reached: li,
            banked: ii => {
              var ui;
              return function(ii, ui, Ui, ei) {
                let Ri = ii;
                for (let mi = ui + 2; mi <= Ui; mi++) {
                  var Wi;
                  const ii = zi(mi).cost.find((ii => ii.item === ei)),
                    ui = Math.min(Ri, null !== (Wi = null === ii || void 0 === ii ? void 0 : ii.amount) && void 0 !== Wi ? Wi : 0);
                  if (mi === Ui) return ui;
                  Ri -= ui
                }
                return 0
              }(null !== (ui = Gi.get(ii)) && void 0 !== ui ? ui : 0, Wi, ei, ii)
            },
            itemNames: Ui
          }), mi.charge && (0, SW.jsx)(Nv, {
            charge: mi.charge,
            reached: li,
            itemNames: Ui
          }), Ii && (0, SW.jsxs)(SW.Fragment, {
            children: [(0, SW.jsx)("p", {
              className: "Baf2CoreHint",
              children: cv(Ri, Wi)
            }), (0, SW.jsx)(jv, {
              message: ui,
              itemNames: Ui
            })]
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, SW.jsx)("h3", {
            children: Ri(li ? `${yv}coreGave` : `${yv}coreLockedRewards`)
          }), (0, SW.jsx)(tv, {
            def: mi,
            tier: ei,
            itemNames: Ui
          })]
        })]
      })
    }

    function av(ii, ui) {
      const {
        key: Ui,
        params: ei
      } = Di(ui - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return ii(`${yv}${Ui}`, ei)
    }
    const Av = "buildAFactory2Game:",
      Mv = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      bv = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function Jv(ii) {
      let {
        view: ui,
        close: Ui,
        askIslands: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), [mi, li] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        if (!mi) return;
        const ii = window.setTimeout((() => {
          li(!1)
        }), TR.d);
        return () => {
          window.clearTimeout(ii)
        }
      }), [mi]);
      const {
        message: Gi,
        itemNames: Ii
      } = ui, vi = Gi.baf2CoreTier, Si = zi(vi), Pi = Yi(vi, si(Gi)), [Xi, Qi] = Gi.baf2CoreMachines, [di, Oi] = Gi.baf2CoreBelts, ti = Gi.baf2CoreStorage, Ti = Gi.baf2CoreReady, [qi, gi] = (0, ei.useState)(null), ri = (null === qi || void 0 === qi ? void 0 : qi.at) === vi && qi.ready === Ti ? qi.tier : Pi ? vi + 1 : vi;
      let ki = "coreTierLocked";
      ri <= vi ? ki = "coreTierReached" : ri === vi + 1 && (ki = "coreTierNext");
      const ji = Wi(`${Av}${zi(ri).nameKey}`),
        ni = ri === vi + 1 ? Pi : null,
        Vi = Di(ri, {
          tier: ki,
          stage: Mv[ki],
          atomic: bv[ki]
        }),
        Hi = Wi(`${Av}${Vi.key}`, {
          ...Vi.params,
          name: ji
        }),
        Ei = Di(vi, Zi),
        fi = Wi(`${Av}${Ei.key}`, {
          ...Ei.params,
          name: Wi(`${Av}${Si.nameKey}`)
        });
      return (0, SW.jsx)(lm.d, {
        close: Ui,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2CoreTitle",
                children: Wi(`${Av}coreTitle`)
              }), void 0 !== Gi.baf2CoreIslandName && (0, SW.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Gi.baf2CoreIslandName
              }), (0, SW.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, SW.jsx)("span", {
                  children: fi
                }), (0, SW.jsx)("span", {
                  className: SR()({
                    Full: Xi >= Qi
                  }),
                  children: Wi(`${Av}coreMachineCount`, {
                    amount: String(Xi),
                    total: String(Qi)
                  })
                }), (0, SW.jsx)("span", {
                  className: SR()({
                    Full: di >= Oi
                  }),
                  children: Wi(`${Av}coreBeltCount`, {
                    amount: String(di),
                    total: String(Oi)
                  })
                }), void 0 !== ti && (0, SW.jsx)("span", {
                  className: SR()({
                    Full: ti[0] >= ti[1]
                  }),
                  children: Wi(`${Av}coreStorageCount`, {
                    amount: String(ti[0]),
                    total: String(ti[1])
                  })
                })]
              })]
            }), (0, SW.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Gi.baf2CoreIslands && (0, SW.jsx)(Gm.e, {
                className: "Baf2CoreIslandsButton",
                disabled: mi,
                onClick: () => {
                  li(!0), Ri()
                },
                children: Wi(`${Av}islandsOpenButton`)
              }), (0, SW.jsx)(Gm.h, {
                onClick: Ui
              })]
            })]
          }), (0, SW.jsx)(Qv, {
            tier: vi,
            shown: ri,
            wD: ii => {
              gi({
                tier: ii,
                at: vi,
                ready: Ti
              })
            }
          }), (0, SW.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Hi, ri > vi + 1 && (0, SW.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: av(Wi, ri)
            })]
          }), 6 === ri && ri > vi && (0, SW.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Wi(`${Av}coreStagesNote`)
          }), 11 === ri && ri > vi && (0, SW.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: Wi(`${Av}coreAtomicNote`)
          }), ni && (0, SW.jsx)(Fv, {
            message: Gi,
            itemNames: Ii,
            next: ni
          }), !ni && (0, SW.jsx)(xv, {
            message: Gi,
            itemNames: Ii,
            shown: ri
          })]
        })
      })
    }
    const wv = {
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
    const Bv = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: wR,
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

    function pv(ii) {
      return ii.baf2DropCometOreOnly ? "dropCometOre" : ii.baf2DropCometIsotope ? "seed" === ii.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function Lv(ii) {
      let {
        message: ui,
        quests: Ui,
        close: Ri,
        leave: Wi
      } = ii;
      const mi = Om(),
        {
          t: li
        } = (0, XR.H)(),
        Gi = (0, fI.i)(qR, Ui.get()),
        Ii = function(ii) {
          var ui;
          if (!ni(ii.tutorial)) return null;
          const Ui = ii.rows.find((ii => ii.current)),
            ei = Ui ? wv[Ui.key] : void 0;
          return null !== (ui = null !== ei && void 0 !== ei ? ei : ii.side ? wv[ii.side.row.key] : void 0) && void 0 !== ui ? ui : null
        }(Gi),
        vi = null === Gi.tier || LR(Gi.tier),
        Si = vi ? Bv : Bv.filter((ii => {
          let {
            item: ui
          } = ii;
          return ui !== wR
        })),
        [Pi, Di] = (0, ei.useState)(null),
        Zi = null !== Pi && void 0 !== Pi ? Pi : !ui.baf2DropFoundSalvage && vi,
        Xi = ui.baf2DropRuinDistance,
        Qi = ui.baf2DropComet,
        zi = ui.baf2DropOldWorks,
        Yi = ui.baf2DropGrove,
        di = function(ii) {
          return 2 + Number(void 0 !== ii.baf2DropComet) + Number(!!ii.baf2DropOwedComet || void 0 !== ii.baf2DropOwedWaitMinutes) + Number(void 0 !== ii.baf2DropDigDistance) + Number(void 0 !== ii.baf2DropOldWorks) + Number(void 0 !== ii.baf2DropGrove)
        }(ui),
        si = ii => {
          mi.send("baf2Drop", {
            baf2DropTo: ii
          }), Wi()
        };
      let Oi = li("buildAFactory2Game:dropRuinNone");
      if (null !== Xi) {
        let ii = ui.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        ui.baf2DropRuinOldWorks && (ii = "dropRuinOldWorks");
        const Ui = void 0 === ui.baf2DropRuinCluster ? li("buildAFactory2Game:dropRuinOpen") : li("buildAFactory2Game:dropRuinCluster", {
          count: String(ui.baf2DropRuinCluster)
        });
        Oi = `${li(`buildAFactory2Game:${ii}`,{distance:String(Xi)})} ${Ui}`
      }
      let ti = li("buildAFactory2Game:dropBelowDescription");
      void 0 !== ui.baf2DropBelowLook && (ti = li("buildAFactory2Game:dropBelowLook", {
        look: li(ui.baf2DropBelowLook)
      }));
      const Ti = "buildAFactory2Game:wildsRegion_survivorGrove" === ui.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        qi = IW(li, 60 * function(ii) {
          const [ui, Ui] = (0, ei.useState)((() => Date.now())), [Ri, Wi] = (0, ei.useState)(ui);
          return (0, ei.useEffect)((() => {
            const ii = Date.now();
            Ui(ii), Wi(ii)
          }), [ii]), (0, ei.useEffect)((() => {
            const ii = window.setInterval((() => {
              Wi(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(ii)
            }
          }), []), Math.max(1, ii.baf2DropRenewMinutes - Math.floor((Ri - ui) / 6e4))
        }(ui)),
        gi = function(ii, ui, Ui) {
          return "ruin" === ii && !Ui || "owed" === ii && !ui.baf2DropOwedComet ? null : ii
        }(Ii, ui, null !== Xi),
        ri = function(ii) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          return SR()("Baf2DropTile", ...Ui, {
            Wanted: gi === ii
          })
        };
      return (0, SW.jsx)(lm.d, {
        close: Ri,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, SW.jsxs)("section", {
          className: SR()("Baf2Panel Baf2DropMap", {
            Many: di >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: li("buildAFactory2Game:dropMapTitle")
              }), (0, SW.jsx)("p", {
                children: li("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, SW.jsx)(Gm.h, {
              onClick: Ri
            })]
          }), (0, SW.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Qi && (0, SW.jsxs)(Gm.C, {
              className: ri("comet", "Baf2DropComet"),
              onClick: () => {
                si("comet")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropComet")
              }), (0, SW.jsx)("span", {
                children: li(`buildAFactory2Game:${pv(ui)}`, {
                  distance: String(Qi)
                })
              })]
            }), ui.baf2DropOwedComet && (0, SW.jsxs)(Gm.C, {
              className: ri("owed", "Baf2DropComet"),
              onClick: () => {
                si("owed")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropOwedComet")
              }), (0, SW.jsx)("span", {
                children: ui.baf2DropOwedIsotope ? li("buildAFactory2Game:dropOwedIsotopeDescription") : li("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== ui.baf2DropOwedWaitMinutes && (0, SW.jsxs)(Gm.C, {
              className: ri("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropOwedComet")
              }), (0, SW.jsx)("span", {
                children: li("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(ui.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, SW.jsxs)(Gm.e, {
              className: ri("below"),
              onClick: () => {
                si("below")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropBelow")
              }), (0, SW.jsx)("span", {
                children: ti
              })]
            }), void 0 !== ui.baf2DropDigDistance && (0, SW.jsxs)(Gm.p, {
              className: ri("dig"),
              onClick: () => {
                si("dig")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropDig")
              }), (0, SW.jsx)("span", {
                children: li("buildAFactory2Game:dropDigDescription", {
                  distance: String(ui.baf2DropDigDistance),
                  y: GW(ui.baf2DropDigY)
                })
              })]
            }), void 0 !== Yi && (0, SW.jsxs)(Gm.p, {
              className: ri("grove", "Baf2DropGrove"),
              onClick: () => {
                si("grove")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropGrove")
              }), (0, SW.jsx)("span", {
                children: li(`buildAFactory2Game:${Ti}`, {
                  distance: String(Yi)
                })
              })]
            }), (0, SW.jsxs)(Gm.j, {
              className: ri("ruin"),
              disabled: null === Xi,
              onClick: () => {
                si("ruin")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropRuin")
              }), (0, SW.jsx)("span", {
                children: Oi
              })]
            }), void 0 !== zi && (0, SW.jsxs)(Gm.N, {
              className: ri("works"),
              onClick: () => {
                si("works")
              },
              children: [(0, SW.jsx)("strong", {
                children: li("buildAFactory2Game:dropOldWorks")
              }), (0, SW.jsx)("span", {
                children: li("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(zi)
                })
              })]
            })]
          }), (0, SW.jsx)("p", {
            className: "Baf2DropRenew",
            children: li("buildAFactory2Game:dropRenew", {
              time: qi
            })
          }), (0, SW.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Zi,
            onToggle: ii => {
              ii.currentTarget.open !== Zi && Di(ii.currentTarget.open)
            },
            children: [(0, SW.jsx)("summary", {
              children: li("buildAFactory2Game:dropSalvageWhat")
            }), (0, SW.jsx)("p", {
              children: li("buildAFactory2Game:dropSalvageIntro")
            }), (0, SW.jsx)("ul", {
              children: Si.map((ii => {
                let {
                  item: ui,
                  nameKey: Ui,
                  useKey: ei,
                  params: Ri
                } = ii;
                return (0, SW.jsxs)("li", {
                  children: [(0, SW.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, SW.jsx)(zR.c, {
                      itemName: ui,
                      amount: 0
                    })
                  }), (0, SW.jsxs)("span", {
                    children: [(0, SW.jsx)("strong", {
                      children: li(Ui)
                    }), ": ", li(ei, Ri)]
                  })]
                }, ui)
              }))
            })]
          })]
        })
      })
    }
    const Cv = "buildAFactory2Game:";

    function iS(ii, ui) {
      return ii.sendIslandEdit(Ru, {
        baf2CoopAction: "leave",
        baf2IslandId: ui.baf2IslandId
      })
    }

    function uS(ii) {
      let {
        card: ui,
        canRename: Ui,
        done: Ri,
        t: Wi
      } = ii;
      const mi = Om(),
        [li, Gi] = (0, ei.useState)(ui.baf2IslandName),
        Ii = uI(li),
        vi = "" === Ii || UI(Ii),
        Si = () => {
          !vi && Ui && (Ii !== ui.baf2IslandName ? Ri(mi.sendIslandEdit(eu, {
            baf2IslandsAction: "rename",
            baf2IslandId: ui.baf2IslandId,
            baf2IslandName: Ii
          })) : Ri(null))
        },
        Pi = () => {
          Ri(null)
        };
      return (0, SW.jsxs)("div", {
        className: "Baf2IslandForm",
        ...TI(Pi),
        children: [(0, SW.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [Wi(`${Cv}islandsRenameLabel`), (0, SW.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: li,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: qI,
            onChange: ii => {
              Gi(ii.target.value)
            },
            ...tI(Si, Pi)
          })]
        }), "" === Ii && (0, SW.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Wi(`${Cv}islandsRenameEmpty`)
        }), UI(Ii) && (0, SW.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: Wi(`${Cv}islandsNameReserved`)
        }), (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, SW.jsx)(Gm.p, {
            disabled: vi || !Ui,
            onClick: Si,
            children: Wi(`${Cv}islandsRenameSave`)
          }), (0, SW.jsx)(Gm.e, {
            onClick: Pi,
            children: Wi(`${Cv}islandsCancel`)
          })]
        })]
      })
    }

    function US(ii) {
      let {
        card: ui,
        canDelete: Ui,
        done: Ri,
        t: Wi
      } = ii;
      const mi = Om(),
        [li, Gi] = (0, ei.useState)(""),
        Ii = function(ii, ui) {
          return uI(ii).toLowerCase() === uI(ui).toLowerCase()
        }(li, ui.baf2IslandName),
        vi = () => {
          Ii && Ui && Ri(mi.sendIslandEdit(eu, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: ui.baf2IslandId
          }))
        },
        Si = () => {
          Ri(null)
        },
        Pi = PI("name"),
        [Di, Zi = ""] = Wi(`${Cv}islandsDeleteConfirm`, {
          name: Pi
        }).split(Pi);
      return (0, SW.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...TI(Si),
        children: [(0, SW.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, SW.jsxs)("span", {
            children: [Di, (0, SW.jsx)("strong", {
              children: ui.baf2IslandName
            }), Zi]
          }), (0, SW.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: li,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: qI,
            onChange: ii => {
              Gi(ii.target.value)
            },
            ...tI(vi, Si)
          })]
        }), YI(ui) && (0, SW.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Wi(`${Cv}islandsDeleteLeftBack`)
        }), (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, SW.jsx)(Gm.N, {
            disabled: !Ii || !Ui,
            onClick: vi,
            children: Wi(`${Cv}islandsDeleteForGood`)
          }), (0, SW.jsx)(Gm.e, {
            onClick: Si,
            children: Wi(`${Cv}islandsCancel`)
          })]
        })]
      })
    }

    function eS(ii) {
      let {
        members: ui,
        t: Ui
      } = ii;
      const ei = ui.length;
      return (0, SW.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, SW.jsxs)("span", {
          children: [1 === ei ? Ui(`${Cv}islandsPlayersOne`) : Ui(`${Cv}islandsPlayers`, {
            count: String(ei)
          }), " "]
        }), ui.map(((ii, ui) => (0, SW.jsxs)("span", {
          className: SR()("Baf2IslandMember", {
            Here: ii.baf2MemberHere
          }),
          title: ii.baf2MemberHere ? Ui(`${Cv}islandsPlayerHere`) : void 0,
          children: [ii.baf2MemberName, ui < ei - 1 ? ", " : ""]
        }, ii.baf2MemberKey)))]
      })
    }

    function RS(ii) {
      let {
        card: ui,
        answered: Ui,
        nowMs: Ri,
        t: Wi
      } = ii;
      const mi = Om(),
        [li, Gi] = (0, ei.useState)(new Map),
        Ii = YI(ui);
      if (!Ii) return null;
      return (0, SW.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, SW.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Wi(`${Cv}islandsLeftTitle`)
        }), (0, SW.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Ii.left.map((ii => {
            const ei = ii.baf2LeftKey,
              vi = sI(li.get(ei), Ui, Ri),
              Si = function(ii) {
                return 1 === ii ? [`${pG}islandsLeftItemsOne`] : [`${pG}islandsLeftItems`, {
                  count: String(ii)
                }]
              }(ii.baf2LeftItems);
            return (0, SW.jsx)("li", {
              className: SR()("Baf2IslandPerson", {
                Pending: vi
              }),
              children: (0, SW.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, SW.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ii.baf2LeftName
                }), (0, SW.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Wi(Si[0], Si[1])
                }), Ii.claim && (0, SW.jsx)(Gm.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: vi,
                  onClick: () => {
                    (ii => {
                      const Ui = mi.sendIslandEdit(Ru, {
                        baf2CoopAction: "claim",
                        baf2IslandId: ui.baf2IslandId,
                        baf2LeftKey: ii
                      });
                      Gi((ui => new Map(ui).set(ii, {
                        atMs: Date.now(),
                        answer: Ui
                      })))
                    })(ei)
                  },
                  children: Wi(`${Cv}islandsClaim`)
                })]
              })
            }, ei)
          }))
        }), Ii.goThere && (0, SW.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Wi(`${Cv}islandsClaimGoThere`)
        })]
      })
    }

    function WS(ii) {
      let {
        card: ui,
        view: Ui,
        blocked: Ri,
        maxIslands: Wi,
        answered: mi,
        nowMs: li,
        done: Gi,
        openSocial: Ii,
        t: vi
      } = ii;
      const Si = Om(),
        [Pi, Di] = (0, ei.useState)(new Map),
        [Zi, Xi] = (0, ei.useState)(new Map),
        [Qi, zi] = (0, ei.useState)(null),
        Yi = (0, ei.useRef)(null);
      kI(Yi);
      const di = ui.baf2IslandId,
        si = ui.baf2IslandCoop,
        Oi = null !== si && void 0 !== si && si.baf2CoopMembers.some((ii => ii.baf2MemberKey === Qi)) ? Qi : null,
        ti = function(ii, ui) {
          const Ui = ii.baf2IslandCoop;
          return Ui && dI(Ui) || null !== ui ? void 0 : ii.baf2IslandInvitable
        }(ui, Ri),
        Ti = function(ii, ui) {
          const Ui = ii.baf2IslandCoop;
          return Ui && dI(Ui) ? {
            key: `${pG}islandsCoopFull`,
            params: {
              max: String(Ui.baf2CoopMax)
            }
          } : void 0 !== ii.baf2IslandInvitable && null === ui || Ui && !Ui.baf2CoopManageHere ? null : "degraded" === ui || "stuck" === ui ? {
            key: `${pG}islandsInviteNotLoaded`
          } : null === ui || function(ii) {
            return "notHome" === ii || "wilds" === ii || "visiting" === ii
          }(ui) || mI(ui) ? {
            key: `${pG}islandsInviteGoThere`
          } : {
            key: `${pG}islandsInviteBusy`
          }
        }(ui, Ri),
        qi = () => {
          var ii;
          zi(null), null === (ii = Yi.current) || void 0 === ii || ii.focus()
        };
      return (0, SW.jsxs)("div", {
        ref: Yi,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...TI(null === Oi ? Gi : qi),
        children: [si && (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: vi(`${Cv}islandsPlayersTitle`, {
              count: String(si.baf2CoopMembers.length),
              max: String(si.baf2CoopMax)
            })
          }), (0, SW.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: si.baf2CoopMembers.map(((ii, ui) => {
              const ei = ii.baf2MemberKey,
                Ri = sI(Pi.get(ei), mi, li);
              return (0, SW.jsxs)("li", {
                className: SR()("Baf2IslandPerson", {
                  Pending: Ri
                }),
                children: [(0, SW.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, SW.jsx)("span", {
                    className: SR()("Baf2IslandPersonName", {
                      Here: ii.baf2MemberHere
                    }),
                    children: ii.baf2MemberName
                  }), ii.baf2MemberHere && (0, SW.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: vi(`${Cv}islandsPlayerHere`)
                  }), 0 === ui && (0, SW.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: vi(`${Cv}islandsPlayerOwner`)
                  }), Ui.remove && ui > 0 && !Ri && Oi !== ei && (0, SW.jsx)(Gm.P, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var ii;
                      zi(ei), null === (ii = Yi.current) || void 0 === ii || ii.focus()
                    },
                    children: vi(`${Cv}islandsRemove`)
                  })]
                }), Oi === ei && (0, SW.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, SW.jsx)("p", {
                    children: DI(vi, `${Cv}islandsRemoveConfirm`, {
                      player: ii.baf2MemberName
                    })
                  }), (0, SW.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, SW.jsx)(Gm.N, {
                      onClick: () => {
                        (ii => {
                          const ui = Si.sendIslandEdit(Ru, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: di,
                            baf2MemberKey: ii.baf2MemberKey
                          });
                          Di((Ui => new Map(Ui).set(ii.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: ui
                          }))), qi()
                        })(ii)
                      },
                      children: vi(`${Cv}islandsRemoveYes`)
                    }), (0, SW.jsx)(Gm.e, {
                      onClick: qi,
                      children: vi(`${Cv}islandsCancel`)
                    })]
                  })]
                })]
              }, ei)
            }))
          })]
        }), (void 0 !== ti || null !== Ti) && (0, SW.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: vi(`${Cv}islandsInviteTitle`)
        }), !si && (void 0 !== ti || null !== Ti) && (0, SW.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: vi(`${Cv}islandsInviteShareNote`)
        }), 0 === (null === ti || void 0 === ti ? void 0 : ti.length) && (0, SW.jsx)(mS, {
          openSocial: Ii,
          t: vi
        }), void 0 !== ti && ti.length > 0 && (0, SW.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: ti.map((ii => {
            const ui = !0 === ii.baf2InvitableSent || sI(Zi.get(ii.baf2InvitableId), mi, li);
            return (0, SW.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, SW.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, SW.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: ii.baf2InvitableName
                }), ii.baf2InvitableFull && !ui && (0, SW.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: vi(`${Cv}islandsInviteTheirFull`, {
                    max: String(Wi)
                  })
                }), (ui || !ii.baf2InvitableFull) && (0, SW.jsx)(Gm.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: ui,
                  onClick: () => {
                    (ii => {
                      const ui = Si.sendIslandEdit(Ru, {
                        baf2CoopAction: "invite",
                        baf2IslandId: di,
                        baf2InvitableId: ii
                      });
                      Xi((Ui => new Map(Ui).set(ii, {
                        atMs: Date.now(),
                        answer: ui
                      })))
                    })(ii.baf2InvitableId)
                  },
                  children: vi(ui ? `${Cv}islandsInvited` : `${Cv}islandsInvite`)
                })]
              })
            }, ii.baf2InvitableId)
          }))
        }), Ti && (0, SW.jsx)(VI, {
          note: Ti,
          t: vi
        }), (0, SW.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, SW.jsx)(Gm.e, {
            onClick: Gi,
            children: vi(`${Cv}islandsDone`)
          })
        })]
      })
    }

    function mS(ii) {
      let {
        openSocial: ui,
        t: Ui
      } = ii;
      return (0, SW.jsxs)(SW.Fragment, {
        children: [(0, SW.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Ui(ui ? `${Cv}islandsInviteNobody` : `${Cv}islandsInviteNobodyGuest`)
        }), ui && (0, SW.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, SW.jsx)(Gm.e, {
            onClick: ui,
            children: Ui("socialBar:social")
          })
        })]
      })
    }

    function lS(ii) {
      let {
        className: ui,
        text: Ui,
        ConfirmButton: Ri,
        confirmLabel: Wi,
        canConfirm: mi,
        send: li,
        done: Gi,
        t: Ii
      } = ii;
      const vi = (0, ei.useRef)(null);
      kI(vi);
      const Si = () => {
        Gi(null)
      };
      return (0, SW.jsxs)("div", {
        ref: vi,
        tabIndex: -1,
        className: SR()("Baf2IslandForm", ui),
        ...TI(Si),
        children: [(0, SW.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Ui
        }), (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, SW.jsx)(Ri, {
            disabled: !mi,
            onClick: () => {
              mi && Gi(li())
            },
            children: Wi
          }), (0, SW.jsx)(Gm.e, {
            onClick: Si,
            children: Ii(`${Cv}islandsCancel`)
          })]
        })]
      })
    }

    function GS(ii) {
      return "hidden" !== ii
    }

    function IS(ii) {
      var ui, Ui;
      let {
        card: Ri,
        keepOwn: Wi,
        blocked: mi,
        maxIslands: li,
        serverNowMs: Gi,
        nowMs: Ii,
        actions: vi,
        full: Si,
        waits: Pi,
        answered: Di,
        mode: Zi,
        setMode: Xi,
        pending: Qi,
        onSent: zi,
        switchTo: Yi,
        leave: di,
        coopOn: si,
        openSocial: Oi,
        t: ti
      } = ii;
      const Ti = Om(),
        qi = Ri.baf2IslandActive,
        gi = qi ? null : function(ii, ui) {
          if (ii <= 0) return null;
          const Ui = ui - ii;
          if (Ui < RW) return [`${pG}islandsPlayedJustNow`];
          if (Ui < LG) return [`${pG}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Ui / RW))
          }];
          if (Ui < CG) return [`${pG}islandsPlayedHours`, {
            hours: String(Math.floor(Ui / LG))
          }];
          const ei = Math.floor(Ui / CG);
          return 1 === ei ? [`${pG}islandsPlayedDay`] : [`${pG}islandsPlayedDays`, {
            days: String(ei)
          }]
        }(Ri.baf2IslandLastPlayedMs, Gi),
        ri = void 0 === (ki = Ri.baf2IslandItems) ? null : 0 === ki ? [`${pG}islandsItemsNone`] : 1 === ki ? [`${pG}islandsItemsOne`] : [`${pG}islandsItems`, {
          count: String(ki)
        }];
      var ki;
      const ji = function(ii) {
          return ii ? 1 === ii ? [`${pG}islandsWaitingOne`] : [`${pG}islandsWaiting`, {
            count: String(ii)
          }] : null
        }(Ri.baf2IslandWaiting),
        ni = Ri.baf2IslandUnreadable,
        Vi = Ri.baf2IslandCoop,
        Hi = zI(Ri, vi, Wi, Si, si, mi),
        Ei = (0, ei.useRef)(null);
      hI(null !== Zi, Ei);
      const fi = () => {
          var ii;
          Xi(null), null === (ii = Ei.current) || void 0 === ii || ii.focus()
        },
        Ni = (ii, ui) => {
          fi(), null !== ii && zi(ii, ui)
        },
        yi = (ii, ui) => ti(`${Cv}${ii}`, {
          time: IW(ti, ui)
        });
      return (0, SW.jsxs)("li", {
        ref: Ei,
        tabIndex: -1,
        className: SR()("Baf2IslandCard", {
          Active: qi,
          Pending: Qi,
          Shared: void 0 !== Vi
        }),
        children: [(0, SW.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, SW.jsx)("strong", {
            className: "Baf2IslandName",
            children: Ri.baf2IslandName
          }), qi && (0, SW.jsx)("span", {
            className: "Baf2IslandBadge",
            children: ti(`${Cv}islandsOnThis`)
          }), Vi && (0, SW.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: ti(`${Cv}islandsShared`)
          })]
        }), "member" === (null === Vi || void 0 === Vi ? void 0 : Vi.baf2CoopRole) && (0, SW.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: DI(ti, `${Cv}islandsSharedBy`, {
            owner: Vi.baf2CoopOwner
          })
        }), void 0 !== ni && (0, SW.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: ti("newer" === ni ? `${Cv}islandsUnreadable` : `${Cv}islandsDamaged`)
        }), "corrupt" === ni && Si && (0, SW.jsx)("p", {
          className: "Baf2IslandStats",
          children: ti(`${Cv}islandsDamagedFull`)
        }), void 0 === ni && (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)(nI, {
            tier: Ri.baf2IslandTier,
            t: ti
          }), (0, SW.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, SW.jsx)("span", {
              children: 1 === Ri.baf2IslandQuestsDone ? ti(`${Cv}islandsQuestsDoneOne`) : ti(`${Cv}islandsQuestsDone`, {
                count: String(Ri.baf2IslandQuestsDone)
              })
            }), (0, SW.jsx)("span", {
              children: 1 === Ri.baf2IslandMachines ? ti(`${Cv}islandsMachinesOne`) : ti(`${Cv}islandsMachines`, {
                count: String(Ri.baf2IslandMachines)
              })
            }), ri && (0, SW.jsx)("span", {
              children: ti(ri[0], ri[1])
            }), ji && (0, SW.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: ti(ji[0], ji[1])
            }), gi && (0, SW.jsx)("span", {
              children: ti(gi[0], gi[1])
            })]
          })]
        }), Vi && void 0 === Vi.baf2CoopState && "people" !== Zi && (0, SW.jsx)(eS, {
          members: Vi.baf2CoopMembers,
          t: ti
        }), null === Zi && (0, SW.jsx)(RS, {
          card: Ri,
          answered: Di,
          nowMs: Ii,
          t: ti
        }), Hi.note && (0, SW.jsx)(VI, {
          note: Hi.note,
          className: SR()({
            Unreachable: void 0 !== (null === Vi || void 0 === Vi ? void 0 : Vi.baf2CoopState)
          }),
          t: ti
        }), "rename" === Zi && (0, SW.jsx)(uS, {
          card: Ri,
          canRename: "enabled" === Hi.rename,
          done: Ni,
          t: ti
        }), "delete" === Zi && (0, SW.jsx)(US, {
          card: Ri,
          canDelete: "enabled" === Hi.delete,
          done: ii => {
            Ni(ii, Vi ? "delete" : void 0)
          },
          t: ti
        }), "people" === Zi && (0, SW.jsx)(WS, {
          card: Ri,
          view: Hi,
          blocked: mi,
          maxIslands: li,
          answered: Di,
          nowMs: Ii,
          done: fi,
          openSocial: Oi,
          t: ti
        }), "leave" === Zi && (0, SW.jsx)(lS, {
          className: "Leave",
          text: DI(ti, `${Cv}islandsLeaveConfirm`, {
            island: Ri.baf2IslandName,
            owner: null !== (ui = null === (Ui = Ri.baf2IslandCoop) || void 0 === Ui ? void 0 : Ui.baf2CoopOwner) && void 0 !== ui ? ui : ""
          }),
          ConfirmButton: Gm.N,
          confirmLabel: ti(`${Cv}islandsLeaveYes`),
          canConfirm: "enabled" === Hi.leave,
          send: () => iS(Ti, Ri),
          done: ii => {
            Ni(ii, "leave"), null !== ii && qi && di()
          },
          t: ti
        }), "unshare" === Zi && (0, SW.jsx)(lS, {
          className: "Unshare",
          text: DI(ti, `${Cv}islandsStopSharingConfirm`, {
            island: Ri.baf2IslandName
          }),
          ConfirmButton: Gm.p,
          confirmLabel: ti(`${Cv}islandsStopSharing`),
          canConfirm: "enabled" === Hi.unshare,
          send: () => Ti.sendIslandEdit(Ru, {
            baf2CoopAction: "unshare",
            baf2IslandId: Ri.baf2IslandId
          }),
          done: ii => {
            Ni(ii), null !== ii && di()
          },
          t: ti
        }), null === Zi && !Qi && (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Ri.baf2IslandName,
          children: [GS(Hi.switch) && (0, SW.jsx)(Gm.p, {
            disabled: "enabled" !== Hi.switch,
            onClick: Yi,
            children: "tryAgain" === Hi.switchLabel ? ti(`${Cv}islandsTryAgain`) : Pi.switch > 0 ? yi("islandsSwitchIn", Pi.switch) : ti(`${Cv}islandsSwitch`)
          }), GS(Hi.rename) && (0, SW.jsx)(Gm.e, {
            disabled: "enabled" !== Hi.rename,
            onClick: () => {
              Xi("rename")
            },
            children: ti(`${Cv}islandsRename`)
          }), GS(Hi.people) && (0, SW.jsx)(Gm.e, {
            disabled: "enabled" !== Hi.people,
            onClick: () => {
              Xi("people")
            },
            children: ti("players" === Hi.peopleLabel ? `${Cv}islandsPlayersButton` : `${Cv}islandsInviteButton`)
          }), GS(Hi.unshare) && (0, SW.jsx)(Gm.e, {
            disabled: "enabled" !== Hi.unshare,
            onClick: () => {
              Xi("unshare")
            },
            children: ti(`${Cv}islandsStopSharing`)
          }), GS(Hi.dismiss) && (0, SW.jsx)(Gm.e, {
            disabled: "enabled" !== Hi.dismiss,
            onClick: () => {
              zi(iS(Ti, Ri), "dismiss"), qi && di()
            },
            children: ti(`${Cv}islandsDismiss`)
          }), GS(Hi.leave) && (0, SW.jsx)(Gm.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Hi.leave,
            onClick: () => {
              Xi("leave")
            },
            children: qi && Pi.switch > 0 ? yi("islandsLeaveIn", Pi.switch) : ti(`${Cv}islandsLeave`)
          }), GS(Hi.delete) && (0, SW.jsx)(Gm.P, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Hi.delete,
            onClick: () => {
              Xi("delete")
            },
            children: Pi.change > 0 && Hi.deleteWaits ? yi("islandsDeleteIn", Pi.change) : ti(`${Cv}islandsDelete`)
          })]
        })]
      })
    }
    const vS = "buildAFactory2Game:";

    function SS(ii) {
      let {
        invite: ui,
        actions: Ui,
        full: Ri,
        maxIslands: Wi,
        waitSeconds: mi,
        focus: li,
        focused: Gi,
        join: Ii,
        decline: vi,
        t: Si
      } = ii;
      const [Pi, Di] = (0, ei.useState)(!1), Zi = (0, ei.useRef)(null);
      hI(Pi, Zi), (0, ei.useEffect)((() => {
        var ii;
        li && (Di(!0), null === (ii = Zi.current) || void 0 === ii || ii.focus(), Gi())
      }), [li, Gi]);
      const Xi = function(ii, ui, Ui, ei, Ri) {
          return Ui ? {
            join: !1,
            note: {
              key: `${pG}islandsJoinTooMany`,
              params: {
                max: String(ei)
              }
            }
          } : ii.baf2InvitePlayers >= Ri ? {
            join: !1,
            note: {
              key: `${pG}islandsJoinFull`
            }
          } : {
            join: ui.switch,
            note: null
          }
        }(ui, Ui, Ri, Wi, 10),
        Qi = ui.baf2InviteIsland,
        zi = ui.baf2InvitePlayers,
        Yi = () => {
          var ii;
          Di(!1), null === (ii = Zi.current) || void 0 === ii || ii.focus()
        },
        di = mi > 0 && null === Xi.note ? Si(`${vS}islandsJoinIn`, {
          time: IW(Si, mi)
        }) : Si(`${vS}islandsJoin`);
      return (0, SW.jsxs)("li", {
        ref: Zi,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Pi ? TI(Yi) : {},
        children: [(0, SW.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, SW.jsx)("strong", {
            className: "Baf2IslandName",
            children: Qi
          })
        }), (0, SW.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: DI(Si, `${vS}islandsInvitedBy`, {
            owner: ui.baf2InviteOwner
          })
        }), (0, SW.jsx)(nI, {
          tier: ui.baf2InviteTier,
          t: Si
        }), (0, SW.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, SW.jsx)("span", {
            children: 1 === zi ? Si(`${vS}islandsPlayersCountOne`) : Si(`${vS}islandsPlayersCount`, {
              count: String(zi)
            })
          })
        }), Xi.note && (0, SW.jsx)(VI, {
          note: Xi.note,
          t: Si
        }), Pi && (0, SW.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: DI(Si, `${vS}islandsJoinConfirm`, {
            island: Qi
          })
        }), !Pi && (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Qi,
          children: [(0, SW.jsx)(Gm.p, {
            disabled: !Xi.join,
            onClick: () => {
              var ii;
              Di(!0), null === (ii = Zi.current) || void 0 === ii || ii.focus()
            },
            children: di
          }), (0, SW.jsx)(Gm.e, {
            onClick: vi,
            children: Si(`${vS}islandsDecline`)
          })]
        }), Pi && (0, SW.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, SW.jsx)(Gm.p, {
            disabled: !Xi.join,
            onClick: Ii,
            children: Si(`${vS}islandsJoinYes`)
          }), (0, SW.jsx)(Gm.e, {
            onClick: Yi,
            children: Si(`${vS}islandsCancel`)
          })]
        })]
      })
    }

    function PS(ii) {
      let {
        invites: ui,
        actions: Ui,
        full: ei,
        maxIslands: Ri,
        waitSeconds: Wi,
        focus: mi,
        focused: li,
        leave: Gi,
        declined: Ii,
        t: vi
      } = ii;
      const Si = Om();
      return (0, SW.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, SW.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: vi(`${vS}islandsInvitesTitle`)
        }), (0, SW.jsx)("ul", {
          className: "Baf2IslandCards",
          children: ui.map((ii => {
            const ui = ii.baf2InviteId;
            return (0, SW.jsx)(SS, {
              invite: ii,
              actions: Ui,
              full: ei,
              maxIslands: Ri,
              waitSeconds: Wi,
              focus: mi === ui,
              focused: li,
              join: () => {
                Si.send(Ru, {
                  baf2CoopAction: "accept",
                  baf2InviteId: ui
                }), Gi()
              },
              decline: () => {
                Si.send(Ru, {
                  baf2CoopAction: "decline",
                  baf2InviteId: ui
                }), Ii(ui)
              },
              t: vi
            }, ui)
          }))
        })]
      })
    }
    const DS = "buildAFactory2Game:";

    function ZS(ii) {
      let {
        cards: ui,
        activeName: Ui,
        canStart: Ri,
        waitSeconds: Wi,
        leave: mi,
        t: li
      } = ii;
      const Gi = Om(),
        [Ii, vi] = (0, ei.useState)(!1),
        [Si, Pi] = (0, ei.useState)(""),
        Di = (0, ei.useRef)(null);
      hI(Ii, Di), (0, ei.useEffect)((() => {
        var ii;
        Ii && (null === (ii = Di.current) || void 0 === ii || ii.focus())
      }), [Ii]);
      const Zi = eI(ui),
        Xi = uI(Si),
        Qi = UI(Xi),
        zi = () => {
          Ri && !Qi && (Gi.send(eu, {
            baf2IslandsAction: "new",
            baf2IslandName: Xi === Zi ? "" : Xi
          }), mi())
        },
        Yi = () => {
          var ii;
          vi(!1), null === (ii = Di.current) || void 0 === ii || ii.focus()
        };
      return (0, SW.jsxs)("li", {
        ref: Di,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Ii ? TI(Yi) : {},
        children: [(0, SW.jsx)("strong", {
          className: "Baf2IslandName",
          children: li(`${DS}islandsNewTitle`)
        }), !Ii && (0, SW.jsx)("p", {
          className: "Baf2IslandStats",
          children: li(`${DS}islandsNewNote`)
        }), Ii && (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: DI(li, `${DS}islandsNewConfirm`, {
              name: Ui
            })
          }), (0, SW.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [li(`${DS}islandsNewNameLabel`), (0, SW.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: Si,
              placeholder: Zi,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: qI,
              onChange: ii => {
                Pi(ii.target.value)
              },
              ...tI(zi, Yi)
            })]
          }), Qi && (0, SW.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: li(`${DS}islandsNameReserved`)
          })]
        }), (0, SW.jsxs)("div", {
          className: SR()("Baf2IslandButtons", {
            Stacked: Ii
          }),
          children: [(0, SW.jsx)(Gm.p, {
            disabled: !Ri || Ii && Qi,
            onClick: () => {
              if (!Ii) return Pi(Zi), void vi(!0);
              zi()
            },
            children: Wi > 0 ? li(`${DS}islandsNewIn`, {
              time: IW(li, Wi)
            }) : li(Ii ? `${DS}islandsNewConfirmButton` : `${DS}islandsNew`)
          }), Ii && (0, SW.jsx)(Gm.e, {
            onClick: Yi,
            children: li(`${DS}islandsCancel`)
          })]
        })]
      })
    }

    function XS(ii) {
      var ui, Ui;
      let {
        message: Ri,
        arrivedAtMs: Wi,
        close: mi,
        leave: li,
        openSocial: Gi
      } = ii;
      const Ii = Om(),
        {
          t: vi
        } = (0, XR.H)(),
        Si = jI(1e3),
        [Pi, Di] = (0, ei.useState)(null),
        [Zi, Xi] = (0, ei.useState)(new Map),
        [Qi, zi] = (0, ei.useState)(new Set),
        Yi = Ri.baf2IslandCards,
        di = function(ii, ui, Ui, ei) {
          return (null !== ii && void 0 !== ii ? ii : []).filter((ii => ui + ii.baf2InviteLeftMs > Ui && !ei.has(ii.baf2InviteId)))
        }(Ri.baf2IslandsInvites, Wi, Si, Qi),
        si = di.map((ii => ii.baf2InviteId)).join(" "),
        Oi = (0, ei.useRef)(null),
        ti = gI(Oi);
      rI(), (0, ei.useEffect)((() => {
        var ii, ui;
        null !== (ii = Oi.current) && void 0 !== ii && ii.contains(document.activeElement) || (null === (ui = Oi.current) || void 0 === ui || ui.focus())
      }), [Ri, si]), (0, ei.useEffect)((() => {
        Xi((ii => function(ii, ui, Ui, ei) {
          const Ri = new Map;
          for (const Wi of ui) {
            const ui = ii.get(Wi.baf2IslandId);
            ui && (void 0 !== ui.untilGone || ei < ui.answer) && vI(ui, Wi, Ui) && Ri.set(Wi.baf2IslandId, ui)
          }
          return Ri.size === ii.size ? ii : Ri
        }(ii, Ri.baf2IslandCards, Date.now(), Ri.baf2IslandsAnswered)))
      }), [Ri]);
      const Ti = iI(Wi, Ri.baf2IslandsWaitMs, Si),
        qi = Ri.baf2IslandsBlocked,
        gi = lI(qi, Ti),
        ri = function(ii, ui) {
          const Ui = lI(ii, 0);
          return {
            switch: Ui.switch ? ui : 0,
            change: Ui.change ? ui : 0
          }
        }(qi, Ti),
        ki = Yi.length >= Ri.baf2IslandsMax,
        ji = Yi.length > 0,
        ni = function(ii, ui, Ui) {
          return ii + Math.max(0, Ui - ui)
        }(Ri.baf2IslandsNowMs, Wi, Si),
        Vi = null !== (ui = null === (Ui = Yi.find((ii => ii.baf2IslandActive))) || void 0 === Ui ? void 0 : Ui.baf2IslandName) && void 0 !== ui ? ui : "",
        Hi = function(ii) {
          const ui = ii.filter(QI).length;
          return ui <= 1 && ui < ii.length
        }(Yi),
        Ei = !0 === Ri.baf2IslandsCoop,
        fi = function(ii, ui) {
          const Ui = ii.find((ii => ii.baf2IslandActive)),
            ei = null === Ui || void 0 === Ui ? void 0 : Ui.baf2IslandCoop;
          return Ui && "member" === (null === ei || void 0 === ei ? void 0 : ei.baf2CoopRole) ? {
            key: `${pG}islandsKeepOwnMember`,
            names: {
              owner: ei.baf2CoopOwner,
              island: Ui.baf2IslandName
            }
          } : {
            key: ui ? `${pG}islandsKeepOwn` : `${pG}islandsKeepOwnSolo`
          }
        }(Yi, Ei),
        [Ni, yi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        void 0 !== Ri.baf2IslandsFocusInvite && yi(Ri.baf2IslandsFocusInvite)
      }), [Ri]);
      const Ki = (0, ei.useCallback)((() => {
          yi(null)
        }), []),
        ci = Pi ? Yi.find((ii => ii.baf2IslandId === Pi.id)) : void 0,
        oi = Pi && ci && "hidden" !== zI(ci, gi, Hi, ki, Ei, qi)[Pi.mode] ? Pi : null;
      return (0, SW.jsx)(lm.d, {
        close: mi,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, SW.jsxs)("section", {
          ref: Oi,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: ti ? {
            marginTop: `${ti.marginTop}px`,
            maxHeight: `${ti.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: vi(`${DS}islandsTitle`)
              }), ji && (0, SW.jsx)("p", {
                children: vi(`${DS}islandsSubtitle`, {
                  count: String(Yi.length),
                  max: String(Ri.baf2IslandsMax)
                })
              })]
            }), (0, SW.jsx)(Gm.h, {
              ariaLabel: vi(`${DS}islandsClose`),
              onClick: mi
            })]
          }), (0, SW.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== qi && (0, SW.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: DI(vi, RI(qi, WI(Yi)), {
                island: Vi
              })
            }), ji && di.length > 0 && (0, SW.jsx)(PS, {
              invites: di,
              actions: gi,
              full: ki,
              maxIslands: Ri.baf2IslandsMax,
              waitSeconds: ri.switch,
              focus: Ni,
              focused: Ki,
              leave: li,
              declined: ii => {
                zi((ui => new Set(ui).add(ii)))
              },
              t: vi
            }), ji && (0, SW.jsxs)(SW.Fragment, {
              children: [ki && (0, SW.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: vi(`${DS}islandsFull`, {
                  max: String(Ri.baf2IslandsMax)
                })
              }), (0, SW.jsx)("p", {
                className: "Baf2IslandsNote",
                children: DI(vi, fi.key, fi.names)
              }), (0, SW.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Yi.map((ii => {
                  const ui = ii.baf2IslandId;
                  return (0, SW.jsx)(IS, {
                    card: ii,
                    keepOwn: Hi,
                    coopOn: Ei,
                    openSocial: Gi,
                    blocked: qi,
                    maxIslands: Ri.baf2IslandsMax,
                    serverNowMs: ni,
                    nowMs: Si,
                    actions: gi,
                    full: ki,
                    waits: ri,
                    answered: Ri.baf2IslandsAnswered,
                    mode: (null === oi || void 0 === oi ? void 0 : oi.id) === ui ? oi.mode : null,
                    setMode: ii => {
                      Di(null === ii ? null : {
                        id: ui,
                        mode: ii
                      })
                    },
                    pending: vI(Zi.get(ui), ii, Si),
                    onSent: (Ui, ei) => {
                      Xi((Ri => {
                        const Wi = {
                          atMs: Date.now(),
                          from: ii.baf2IslandName,
                          answer: Ui
                        };
                        return new Map(Ri).set(ui, ei ? {
                          ...Wi,
                          untilGone: ei
                        } : Wi)
                      }))
                    },
                    leave: li,
                    switchTo: () => {
                      Ii.send(eu, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: ui
                      }), li()
                    },
                    t: vi
                  }, ui)
                })), !ki && (0, SW.jsx)(ZS, {
                  cards: Yi,
                  activeName: Vi,
                  canStart: gi.change,
                  waitSeconds: ri.change,
                  leave: li,
                  t: vi
                })]
              })]
            })]
          })]
        })
      })
    }
    var QS = Ui(5328);
    const zS = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        gu: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      YS = Object.keys(zS),
      dS = new Set([...Object.keys(ou), ...[...hu.Press.recipes, ...hu["Wire Mill"].recipes].map((ii => ii.output))]),
      sS = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      OS = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      tS = / Bar$|Alloy$/,
      TS = /Porkchop|Beef|Mutton|Venison|Steak/,
      qS = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const hS = (0, ei.memo)((function(ii) {
      let {
        item: ui,
        name: Ui,
        amount: ei,
        selected: Ri,
        small: Wi,
        onPick: mi
      } = ii;
      return (0, SW.jsxs)("button", {
        type: "button",
        className: SR()("Baf2TermTile", {
          On: Ri,
          Small: Wi
        }),
        "aria-label": `${Ui}: ${ei}`,
        "aria-pressed": Ri,
        onClick: () => {
          mi(ui)
        },
        children: [(0, SW.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2TermCount",
          children: lW(ei, 1e4)
        }), !Wi && (0, SW.jsx)("span", {
          className: "Baf2TermName",
          children: Ui
        })]
      })
    }));

    function gS(ii) {
      let {
        store: ui,
        close: Ui,
        send: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), {
        isTouchScreen: mi
      } = (0, mR.j)(["isTouchScreen"]);
      ! function(ii) {
        const [ui, Ui] = (0, ei.useState)(ii.version);
        (0, ei.useEffect)((() => (Ui(ii.version), ii.subscribe((() => {
          Ui(ii.version)
        })))), [ii])
      }(ui);
      const [li, Gi] = (0, ei.useState)("all"), [Ii, vi] = (0, ei.useState)(!1), [Si, Pi] = (0, ei.useState)(""), [Di, Zi] = (0, ei.useState)(""), [Xi, Qi] = (0, ei.useState)(null), [zi, Yi] = (0, ei.useState)(!1), [di, si, Oi] = function() {
        const ii = (0, ei.useRef)(null),
          [ui, Ui] = (0, ei.useState)(!1),
          Ri = () => {
            const ui = ii.current;
            Ui(null !== ui && ui.scrollLeft + ui.clientWidth < ui.scrollWidth - 1)
          };
        return (0, ei.useEffect)(Ri), (0, ei.useEffect)((() => {
          const ui = ii.current;
          if (!ui) return;
          const Ui = new ResizeObserver(Ri);
          return Ui.observe(ui), () => {
            Ui.disconnect()
          }
        }), []), [ii, ui, Ri]
      }(), ti = (0, ei.useMemo)((() => new Map), [Wi]), Ti = ii => {
        let ui = ti.get(ii);
        return void 0 === ui && (ui = function(ii, ui) {
          const Ui = /^(.+) \((.+)\)$/.exec(ii);
          return Ui ? ui(Ui[2], Ui[1]) : ii
        }((0, AR.g)(Wi, ii), ((ii, ui) => Wi("buildAFactory2Game:terminalTileKind", {
          kind: ii,
          base: ui
        }))), ti.set(ii, ui)), ui
      }, qi = ui.isReadOnly(), gi = zi && !qi, ri = ui.recent(), ki = ui.items(), ji = Di.trim().toLowerCase(), ni = gi ? ui.heldItems(Xi) : ("recent" === li ? ri : ki).filter((ii => {
        const ui = Ti(ii);
        return ("all" === li || "recent" === li || function(ii) {
          return iW(ii) ? "farm" : sS.test(ii) ? "nuclear" : tS.test(ii) ? "bars" : TS.test(ii) ? "farm" : OS.test(ii) ? "gu" : dS.has(ii) ? "parts" : qS.test(ii) ? "farm" : "other"
        }(ii) === li) && ("" === ji || ui.toLowerCase().includes(ji)) && ("" === Si || ui.toUpperCase().startsWith(Si))
      })), Vi = new Set(ki.map((ii => Ti(ii).charAt(0).toUpperCase()))), Hi = ii => gi ? ui.heldAmount(ii) : ui.amount(ii), Ei = !gi && "recent" !== li && ri.length > 0, fi = function(ii, ui) {
        return null !== ii && ui.includes(ii) ? ii : null
      }(Xi, Ei ? [...ni, ...ri] : ni), Ni = null === fi ? 0 : ui.amount(fi), yi = null === fi ? 0 : Hi(fi), Ki = (0, ei.useCallback)((ii => {
        Qi((ui => ui === ii ? null : ii))
      }), []), ci = ii => yi > 0 || gi && null === fi && "fill" === ii && ni.length > 0, oi = gi ? [
        ["one", Wi("buildAFactory2Game:terminalStoreOne")],
        ["stack", Wi("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", Wi(null === fi ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", Wi("buildAFactory2Game:terminalTakeOne")],
        ["stack", Wi("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", Wi("buildAFactory2Game:terminalFill")]
      ], Fi = gi ? Wi("buildAFactory2Game:terminalStoreEmpty") : "" !== Si ? Wi("buildAFactory2Game:terminalEmptyLetter", {
        letter: Si
      }) : "" !== ji ? Wi("buildAFactory2Game:terminalEmptySearch", {
        query: Di
      }) : Wi("buildAFactory2Game:terminalEmpty");
      return (0, SW.jsx)(lm.d, {
        close: Ui,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              children: [(0, SW.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: Wi(ui.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, SW.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, SW.jsx)("span", {
                  className: SR()({
                    Off: gi
                  }),
                  children: Wi("buildAFactory2Game:terminalSubtitle", {
                    count: String(ui.siloCount())
                  })
                }), !qi && (0, SW.jsx)("span", {
                  className: SR()({
                    Off: !gi
                  }),
                  children: Wi("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !qi && (0, SW.jsx)(QS.e, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: Wi("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: Wi("buildAFactory2Game:terminalModeStore")
              }],
              value: gi ? "store" : "take",
              onChange: ii => {
                Yi("store" === ii), Qi(null)
              },
              ariaLabel: Wi("buildAFactory2Game:terminalModes")
            }), (0, SW.jsx)(Gm.h, {
              onClick: Ui
            })]
          }), (0, SW.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, SW.jsxs)("div", {
              className: SR()("Baf2TermTools", {
                Hidden: gi
              }),
              children: [(0, SW.jsx)("div", {
                ref: di,
                className: SR()("Baf2TermChips", {
                  MoreRight: si
                }),
                onScroll: Oi,
                children: Ii ? (0, SW.jsxs)(SW.Fragment, {
                  children: [(0, SW.jsx)("button", {
                    type: "button",
                    "aria-label": Wi("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      vi(!1), Pi("")
                    },
                    children: "\u2190"
                  }), [...Vi].sort().map((ii => (0, SW.jsx)("button", {
                    type: "button",
                    className: SR()({
                      On: Si === ii
                    }),
                    onClick: () => {
                      Pi(Si === ii ? "" : ii)
                    },
                    children: ii
                  }, ii)))]
                }) : (0, SW.jsxs)(SW.Fragment, {
                  children: [(0, SW.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      vi(!0)
                    },
                    children: Wi("buildAFactory2Game:terminalLetters")
                  }), YS.map((ii => (0, SW.jsx)("button", {
                    type: "button",
                    className: SR()({
                      On: li === ii
                    }),
                    onClick: () => {
                      Gi(ii)
                    },
                    children: Wi(zS[ii])
                  }, ii)))]
                })
              }), !mi && (0, SW.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Di,
                placeholder: Wi("buildAFactory2Game:terminalSearch"),
                "aria-label": Wi("buildAFactory2Game:terminalSearch"),
                onChange: ii => {
                  Zi(ii.target.value)
                },
                onKeyDown: ii => {
                  ii.stopPropagation()
                }
              }), (0, SW.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": Wi("buildAFactory2Game:terminalResort"),
                title: Wi("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  ui.resort()
                },
                children: "\u21c5"
              })]
            }), Ei && (0, SW.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, SW.jsx)("span", {
                children: Wi(zS.recent)
              }), ri.map((ii => (0, SW.jsx)(hS, {
                item: ii,
                name: Ti(ii),
                amount: ui.amount(ii),
                selected: fi === ii,
                small: !0,
                onPick: Ki
              }, ii)))]
            }), (0, SW.jsx)("div", {
              className: "Baf2TermTiles",
              children: ni.length > 0 ? ni.map((ii => (0, SW.jsx)(hS, {
                item: ii,
                name: Ti(ii),
                amount: Hi(ii),
                selected: fi === ii,
                onPick: Ki
              }, ii))) : (0, SW.jsx)("p", {
                className: "Baf2TermEmpty",
                children: Fi
              })
            }), (0, SW.jsxs)("div", {
              className: SR()("Baf2TermActions", {
                Hidden: gi && 0 === ni.length
              }),
              children: [(0, SW.jsx)("span", {
                className: "Baf2TermPicked",
                children: qi ? (0, SW.jsxs)(SW.Fragment, {
                  children: [null !== fi && Ni > 0 ? Ti(fi) : Wi("buildAFactory2Game:terminalVisiting"), (0, SW.jsx)("small", {
                    children: Wi("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== fi ? (0, SW.jsxs)(SW.Fragment, {
                  children: [Ti(fi), (0, SW.jsx)("small", {
                    children: Wi("buildAFactory2Game:terminalStored", {
                      amount: Ni.toLocaleString()
                    })
                  })]
                }) : Wi(gi ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !qi && oi.map((ii => {
                let [Ui, ei] = ii;
                const Wi = "fill" === Ui ? Gm.j : Gm.e;
                return (0, SW.jsx)(Wi, {
                  className: "Baf2TermTake",
                  disabled: !ci(Ui),
                  onClick: () => {
                    (ii => {
                      ci(ii) && Ri(null === fi ? ui.putAll() : gi ? ui.put(ii, fi) : ui.take(ii, fi))
                    })(Ui)
                  },
                  children: ei
                }, Ui)
              }))]
            })]
          })]
        })
      })
    }

    function rS(ii) {
      let {
        kind: ui,
        icon: Ui,
        label: ei,
        number: Ri,
        preview: Wi,
        note: mi,
        tone: li = null,
        share: Gi,
        onExplain: Ii
      } = ii;
      return (0, SW.jsxs)("button", {
        type: "button",
        className: SR()("NxLane", ui, {
          Warn: "warn" === li,
          Danger: "danger" === li
        }),
        onClick: Ii,
        children: [(0, SW.jsxs)("span", {
          className: "NxLaneHead",
          children: [Ui, (0, SW.jsx)("span", {
            className: "NxLaneLabel",
            children: ei
          })]
        }), (0, SW.jsxs)("span", {
          className: "NxLaneNum",
          children: [Ri, Wi && (0, SW.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", Wi]
          })]
        }), (0, SW.jsx)("span", {
          className: "NxLaneNote",
          children: mi
        }), void 0 !== Gi && (0, SW.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Gi)) + "%"
          }
        })]
      })
    }

    function kS(ii) {
      let {
        kind: ui,
        step: Ui,
        short: ei,
        planned: Ri
      } = ii;
      return (0, SW.jsx)("i", {
        className: SR()("NxPipe", ui, `Step${Ui}`, {
          Short: ei,
          Planned: Ri
        }),
        "aria-hidden": "true"
      })
    }

    function jS(ii) {
      let {
        max: ui,
        bands: Ui,
        ticks: ei,
        now: Ri,
        settle: Wi,
        settleTone: mi,
        onExplain: li
      } = ii;
      const Gi = ii => Math.max(0, Math.min(ui, ii)) / ui * 100 + "%";
      let Ii = 0;
      return (0, SW.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: li,
        children: [(0, SW.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Ui.map((ii => {
            const ui = {
              bottom: Gi(Ii),
              height: `calc(${Gi(ii.upTo)} - ${Gi(Ii)})`
            };
            return Ii = ii.upTo, (0, SW.jsx)("i", {
              className: SR()("NxGaugeBand", ii.kind),
              style: ui
            }, ii.kind)
          })), null !== Ri && (0, SW.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Gi(Ri)
            }
          }), void 0 !== Wi && null !== Wi && (0, SW.jsx)("i", {
            className: SR()("NxGaugeSettle", {
              Bad: "bad" === mi
            }),
            style: {
              bottom: Gi(Wi)
            }
          })]
        }), (0, SW.jsx)("span", {
          className: "NxGaugeTicks",
          children: ei.map((ii => (0, SW.jsx)("small", {
            style: {
              bottom: Gi(ii)
            },
            children: ii
          }, ii)))
        })]
      })
    }

    function nS(ii) {
      const [ui, Ui] = (0, ei.useState)(null), [Ri, Wi] = (0, ei.useState)((() => {
        try {
          return null === window.localStorage.getItem(ii)
        } catch {
          return !1
        }
      })), mi = (0, ei.useRef)(null);
      (0, ei.useEffect)((() => () => {
        null !== mi.current && clearTimeout(mi.current)
      }), []);
      const li = (0, ei.useCallback)((ui => {
          Ui(ui), Wi(!1);
          try {
            window.localStorage.setItem(ii, "1")
          } catch {}
          null !== mi.current && clearTimeout(mi.current), mi.current = setTimeout((() => {
            mi.current = null, Ui(null)
          }), 5e3)
        }), [ii]),
        Gi = (0, ei.useCallback)(((ui, Ui) => {
          const ei = `${ii}:${ui}`;
          try {
            if (null !== window.localStorage.getItem(ei)) return;
            window.localStorage.setItem(ei, "1")
          } catch {
            return
          }
          li(Ui)
        }), [li, ii]);
      return {
        explained: ui,
        hinting: Ri,
        explain: li,
        explainOnce: Gi
      }
    }

    function VS(ii) {
      let {
        text: ui,
        tone: Ui,
        explained: ei
      } = ii;
      return (0, SW.jsxs)("p", {
        className: SR()("NxStatus", null === ei ? Ui : "Explain"),
        "aria-live": "polite",
        children: [null !== ei && (0, SW.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== ei && void 0 !== ei ? ei : ui]
      })
    }
    const HS = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function ES(ii, ui) {
      const Ui = Number(ii[ui]);
      return 1 === Ui || 2 === Ui || 3 === Ui ? Ui : 0
    }

    function fS(ii) {
      return !!RG("reactor", ii.baf2RxNeed) || void 0 !== ii.baf2RxLayout && ii.baf2RxNeed.some((ii => {
        let [ui, Ui] = ii;
        return Ui > 0 && HS.includes(ui)
      }))
    }
    const NS = "buildAFactory2Game:";

    function yS(ii) {
      let {
        status: ui,
        store: Ui,
        busy: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)();
      return function(ii) {
        return 0 !== (ii.baf2RxFlags & yi) && (!ii.baf2RxFormed || void 0 !== ii.baf2RxLayout)
      }(ui) ? (0, SW.jsx)(Gm.j, {
        disabled: !fS(ui) || ei,
        onClick: () => {
          Ui.tap("fill", (() => {
            Ui.send("fill")
          }))
        },
        children: Ri(void 0 !== ui.baf2RxLayout ? `${NS}rxFillLayout` : `${NS}rxFill`)
      }) : null
    }

    function KS(ii) {
      let {
        status: ui,
        store: Ui,
        readOnly: Ri,
        bare: Wi = !1
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), li = ui.baf2RxLayout, [Gi, Ii, vi] = ui.baf2RxDims, Si = (0, ei.useMemo)((() => {
        if (void 0 === li) return 0;
        const ii = Uint8Array.from(li, ((ii, ui) => ES(li, ui)));
        return fl([Gi - 2, Ii - 2, vi - 2], ii).max
      }), [li, Gi, Ii, vi]);
      return void 0 === li ? null : (0, SW.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!Wi && (0, SW.jsx)("span", {
          className: "Baf2RxHint",
          children: mi(`${NS}rxLayoutLine`, {
            amount: SG(Si)
          })
        }), !Ri && (0, SW.jsx)(Gm.e, {
          onClick: () => {
            Ui.send("layout", 0)
          },
          children: mi(`${NS}rxLayoutHide`)
        })]
      })
    }
    const cS = "buildAFactory2Game:",
      oS = {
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

    function FS(ii) {
      let {
        id: ui,
        title: Ui,
        body: ei,
        bodyParams: Ri,
        yes: Wi,
        cancel: mi,
        confirm: li
      } = ii;
      const {
        t: Gi
      } = (0, XR.H)();
      return (0, SW.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": ui,
        children: [(0, SW.jsx)("h3", {
          id: ui,
          children: Gi(Ui)
        }), (0, SW.jsx)("p", {
          children: Gi(ei, Ri)
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, SW.jsx)(Gm.f, {
            onClick: mi,
            children: Gi(`${cS}rxCancel`)
          }), (0, SW.jsx)(Gm.N, {
            onClick: li,
            children: Gi(Wi)
          })]
        })]
      })
    }

    function xS(ii) {
      const [ui, Ui] = (0, ei.useState)((() => ii.get()));
      return (0, ei.useEffect)((() => (Ui(ii.get()), ii.subscribe((() => {
        Ui(ii.get())
      })))), [ii]), ui
    }

    function aS(ii) {
      let {
        kind: ui,
        cap: Ui,
        busy: Ri = !1,
        whyNot: Wi = null,
        apart: mi
      } = ii;
      const {
        t: li
      } = (0, XR.H)(), [Gi, Ii] = (0, ei.useState)(!1), vi = null !== Wi, Si = (0, ei.useRef)(null);
      if ((0, ei.useEffect)((() => {
          vi && Ii(!1)
        }), [vi]), (0, ei.useLayoutEffect)((() => {
          var ii;
          const ui = null === (ii = Si.current) || void 0 === ii ? void 0 : ii.firstElementChild;
          vi ? null === ui || void 0 === ui || ui.setAttribute("aria-disabled", "true") : Ri || null === ui || void 0 === ui || ui.removeAttribute("aria-disabled")
        })), !Gi || vi) return (0, SW.jsx)("span", {
        ref: Si,
        className: "Baf2RxApartWrap",
        children: (0, SW.jsx)(Gm.f, {
          disabled: Ri,
          className: SR()({
            Baf2RxNotYet: vi
          }),
          onClick: () => {
            Wi ? Wi() : Ii(!0)
          },
          children: li(`${cS}rxApart`)
        })
      });
      const Pi = "battery" === ui,
        Di = void 0 === Ui ? `${cS}batApartConfirmBodyPlan` : `${cS}batApartConfirmBody`;
      return (0, SW.jsx)(FS, {
        id: `baf2ApartTitle_${ui}`,
        title: Pi ? `${cS}batApartConfirmTitle` : `${cS}rxApartConfirmTitle`,
        body: Pi ? Di : `${cS}rxApartConfirmBody`,
        bodyParams: void 0 === Ui ? void 0 : {
          cap: Ui
        },
        yes: `${cS}rxApart`,
        cancel: () => {
          Ii(!1)
        },
        confirm: () => {
          Ii(!1), mi()
        }
      })
    }

    function AS(ii) {
      let {
        mood: ui,
        big: Ui
      } = ii;
      const ei = oS[ui],
        Ri = [];
      return ei.rows.forEach(((ii, ui) => {
        for (let Ui = 0; Ui < ii.length; Ui++) "." !== ii[Ui] && Ri.push((0, SW.jsx)("rect", {
          x: Ui + 1,
          y: ui + 1,
          width: 1,
          height: 1,
          fill: "w" === ii[Ui] ? "#8fd3ff" : ei.colour
        }, `${Ui},${ui}`))
      })), (0, SW.jsxs)("svg", {
        className: SR()("Baf2RxFace", {
          Big: Ui,
          Alarm: "alarm" === ui
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, SW.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, SW.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Ri]
      })
    }

    function MS(ii) {
      return mW(ii, "+").replace("+", "")
    }

    function bS(ii) {
      let {
        kind: ui,
        dims: Ui,
        cap: ei,
        disabled: Ri,
        compact: Wi,
        resize: mi
      } = ii;
      const {
        t: li
      } = (0, XR.H)(), {
        min: Gi,
        max: Ii
      } = nU(ui), vi = Math.min(ei, Ii), Si = [`${cS}rxWide`, `${cS}rxTall`, `${cS}rxDeep`], Pi = {
        w: String(Ui[0]),
        h: String(Ui[1]),
        d: String(Ui[2]),
        blocks: String(vG(ui, Ui))
      };
      return (0, SW.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, SW.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Ui.map(((ii, ui) => {
            const Wi = ei => {
                const Ri = [Ui[0], Ui[1], Ui[2]];
                Ri[ui] = ii + ei, mi(Ri)
              },
              Pi = ii >= vi;
            return (0, SW.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, SW.jsx)("button", {
                type: "button",
                "aria-label": li(`${cS}rxSmaller`),
                disabled: Ri || ii <= Gi,
                onClick: () => {
                  Wi(-1)
                },
                children: "\u2212"
              }), (0, SW.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [ii, (0, SW.jsx)("small", {
                  children: li(Si[ui])
                })]
              }), (0, SW.jsx)("button", {
                type: "button",
                "aria-label": li(`${cS}rxBigger`),
                disabled: Ri || Pi,
                onClick: () => {
                  Wi(1)
                },
                children: Pi && ei < Ii ? "\ud83d\udd12" : "+"
              })]
            }, Si[ui])
          }))
        }), !Wi && (0, SW.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === ui ? li(`${cS}rxSizeLine`, {
            ...Pi,
            water: String(IG(Ui))
          }) : li(`${cS}batSizeLine`, Pi)
        })]
      })
    }

    function JS(ii) {
      let {
        on: ui,
        label: Ui,
        disabled: ei,
        locked: Ri,
        pending: Wi,
        toggle: mi
      } = ii;
      return (0, SW.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": ui,
        disabled: ei,
        "aria-disabled": Ri || void 0,
        className: SR()("Baf2RxSwitch", {
          On: ui,
          Locked: Ri,
          Pending: Wi
        }),
        onClick: mi,
        children: [(0, SW.jsx)("span", {
          className: "Baf2RxKnob"
        }), Ui]
      })
    }
    const wS = "buildAFactory2Game:",
      BS = .95;

    function pS(ii, ui) {
      return 0 !== (ii.baf2RxFlags & ui)
    }

    function LS(ii) {
      return "cryo" === ii ? lu.k : lu.l
    }

    function CS(ii) {
      var ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii;
      return ii.baf2RxCryo ? {
        lP: "cryo",
        usePerS: null !== (Ri = ii.baf2RxCryoUse) && void 0 !== Ri ? Ri : 0,
        needPerS: null !== (Wi = ii.baf2RxCryoNeed) && void 0 !== Wi ? Wi : 0,
        inPerS: null !== (mi = ii.baf2RxCryoIn) && void 0 !== mi ? mi : 0,
        stored: null !== (li = ii.baf2RxCryoStored) && void 0 !== li ? li : 0,
        makersShort: null !== (Gi = ii.baf2RxMixersShort) && void 0 !== Gi ? Gi : 0,
        waterBeside: null !== (Ii = ii.baf2RxWaterUse) && void 0 !== Ii ? Ii : 0,
        pct: ii.baf2RxWater
      } : {
        lP: "water",
        usePerS: null !== (ui = ii.baf2RxWaterUse) && void 0 !== ui ? ui : 0,
        needPerS: null !== (Ui = ii.baf2RxWaterNeed) && void 0 !== Ui ? Ui : 0,
        inPerS: ii.baf2RxWaterIn,
        stored: ii.baf2RxWaterStored,
        makersShort: null !== (ei = ii.baf2RxCondensersShort) && void 0 !== ei ? ei : 0,
        waterBeside: 0,
        pct: ii.baf2RxWater
      }
    }

    function iP(ii) {
      const ui = "running" === ii.baf2RxState || "idle" === ii.baf2RxState;
      return ii.baf2RxFormed && ii.baf2RxTarget !== ii.baf2RxThrottle && ui ? uP(ii, ii.baf2RxTarget) : null
    }

    function uP(ii, ui) {
      const [Ui, ei, Ri, , , , Wi, , mi] = ii.baf2RxStats, li = pS(ii, fi), Gi = CS(ii), Ii = Gi.pct / 100, {
        gen: vi,
        out: Si,
        load: Pi
      } = function(ii, ui, Ui, ei) {
        const Ri = Ui ? rl : 1,
          Wi = Math.min(ii.fuelHeat * Ri * Math.max(0, Math.min(1, ui)), ii.size * Ri);
        return {
          gen: Wi,
          out: Wi,
          load: bl(Wi, ii.cooling, ei)
        }
      }({
        fuelHeat: Ui,
        cooling: ei,
        size: Ri
      }, ui / 100, li, Ii), Di = wl(Wi || El(...ii.baf2RxDims)), Zi = ii.baf2RxHeat, Xi = Math.abs(Pi - Zi), Qi = function(ii, ui, Ui, ei) {
        let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lu.l;
        const Wi = Ui ? rl : 1,
          mi = Math.min(ii.fuelHeat * Wi * ui / 100, ii.size * Wi),
          li = mi,
          Gi = ii.fuelHeat * Wi,
          Ii = ii.cooling * Ml(ei.pct / 100),
          vi = Gi > 0 && Ii < ii.size * Wi ? Math.floor(100 * Ii / Gi) : 100,
          Si = mi * Ri - ei.inPerS;
        return {
          out: li,
          hotAbove: vi >= 100 ? null : Math.max(0, vi),
          waterSecs: ei.pct >= 100 && Si > 1e-6 ? Math.max(0, ei.stored) / Si : null
        }
      }({
        fuelHeat: Ui,
        cooling: ei,
        size: Ri
      }, ui, li, {
        pct: Gi.pct,
        inPerS: Gi.inPerS,
        stored: Gi.stored
      }, LS(Gi.lP));
      return {
        pct: ui,
        out: Si,
        coolPerS: vi * LS(Gi.lP),
        pelletsPerMin: mi > 0 ? Si / mi * 60 : 0,
        settle: Pi,
        settleS: Xi > 2 ? Di * Math.log(Xi / 2) : 0,
        overheatS: Pi > 100 && Zi < 100 ? Di * Math.log((Pi - Zi) / (Pi - 100)) : null,
        hotAbove: Qi.hotAbove,
        coolantSecs: Qi.waterSecs
      }
    }

    function UP(ii) {
      return ii.baf2RxThrottle <= 0 && "running" !== ii.baf2RxState ? 0 : uP(ii, ii.baf2RxTarget).pelletsPerMin / 60
    }

    function eP(ii, ui) {
      if (ii <= 0 || ui <= 0) return 0;
      const Ui = ii / ui;
      return Ui < .25 ? 1 : Ui < .5 ? 2 : Ui < .8 ? 3 : 4
    }

    function RP(ii, ui) {
      const Ui = {};
      for (const [ei, Ri] of Object.entries(ui.params)) Ui[ei] = "time" === ei ? IW(ii, Ri) : "amount" === ei ? SG(Ri) : String(Math.round(Ri));
      return ii(ui.key, Ui)
    }

    function WP(ii, ui) {
      return {
        key: `${wS}${ii}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: ui
      }
    }

    function mP(ii) {
      var ui;
      const Ui = pS(ii, fi),
        ei = "running" === ii.baf2RxState,
        Ri = Cl(ii),
        Wi = ii.baf2RxHeat;
      var mi;
      if (ei && Wi > hl) return {
        key: null !== (mi = Ri.fix) && void 0 !== mi ? mi : `${wS}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const li = ei ? uP(ii, ii.baf2RxTarget).coolantSecs : null,
        Gi = "cryo" === CS(ii).lP;
      if (null !== li && li >= 1 && li <= 30) return WP(Gi ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Ii = Vl(El(...ii.baf2RxDims)).waste,
        vi = ei ? WG(ii, Ii, UP(ii)).fullInS : null;
      if (null !== vi && vi <= 120 && ii.baf2RxWaste >= .5 * Ii) return WP("rxWarnWaste", "warn");
      if (null !== li && li >= 1) return WP(Gi ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: li
      });
      const Si = "noWater" === ii.baf2RxState && Wi > hl;
      if (ii.baf2RxDamage >= 1 && !Si) return WP("rxDamagedHeals", "warn", {
        pct: ii.baf2RxDamage
      });
      if (ii.baf2RxCryoCut) return WP("rxFix_cryoCut", "warn");
      const Pi = CS(ii);
      if ("noWater" === ii.baf2RxState && "cryo" === Pi.lP) return WP("noWater" === ii.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Di = Ri.fix === `${wS}rxFix_scramCool` || "idle" === ii.baf2RxState && ii.baf2RxTarget <= 0;
      if (Di && ii.baf2RxFuel <= 0) return WP("rxFix_noFuel", "warn");
      if (Di && ii.baf2RxWaterIn <= 0 && (null !== (ui = ii.baf2RxCryoIn) && void 0 !== ui ? ui : 0) <= 0) return WP("rxFix_noWater", "warn");
      const Zi = Ri.fix === `${wS}rxFix_scramCool` ? uG(ii) : null;
      if (null !== Zi) return {
        key: Zi.key,
        params: {
          amount: Zi.amount
        },
        tone: "info"
      };
      if ("running" !== ii.baf2RxState && "idle" !== ii.baf2RxState && null !== Ri.fix) return {
        key: Ri.fix,
        params: {},
        tone: "scram" === ii.baf2RxState ? "info" : Si ? "bad" : "warn"
      };
      var Xi;
      if ("idle" === ii.baf2RxState && ii.baf2RxTarget <= 0) return {
        key: null !== (Xi = Ri.fix) && void 0 !== Xi ? Xi : `${wS}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Qi = ii.baf2RxCryoStarved;
      if ("cryo" === Pi.lP && Qi && Pi.needPerS > 0 && Pi.usePerS < BS * Pi.needPerS) return WP("noWater" === Qi ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const zi = "cryo" === Pi.lP,
        Yi = Pi.needPerS > 0 && Pi.usePerS < BS * Pi.needPerS;
      if (zi ? Yi || Pi.makersShort > 0 && Pi.pct < 100 : Pi.pct < 100) {
        const ui = zi && Yi ? Math.floor(100 * Pi.usePerS / Pi.needPerS) : Math.min(100, Pi.pct);
        if (Pi.makersShort > 0) {
          return WP(`${zi?"rxCryoShortLine":"rxWaterShortLine"}${1===Pi.makersShort?"One":""}${!zi&&ii.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: ui,
            count: Pi.makersShort
          })
        }
        return WP(zi ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: ui
        })
      }
      const di = function(ii) {
        const [ui, Ui, ei] = ii.baf2RxStats, Ri = CS(ii), Wi = Jl({
          fuelHeat: ui,
          cooling: Ui,
          size: ei
        }, "cryo" === Ri.lP ? lu.e : 1, !0);
        return Math.max(0, Wi * LS(Ri.lP) - Ri.inPerS)
      }(ii);
      if (Ui && di > 0) return WP("cryo" === Pi.lP ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(di)
      });
      if (Wi >= al) return WP("rxHotLine", "warn");
      const si = uP(ii, ii.baf2RxTarget);
      var Oi;
      if (null !== si.overheatS) return WP("rxWillOverheat", "bad", {
        pct: ii.baf2RxTarget,
        time: si.overheatS,
        safe: null !== (Oi = si.hotAbove) && void 0 !== Oi ? Oi : 100
      });
      if (Math.abs(si.settle - Wi) >= 3) return WP("rxSettling", "info", {
        pct: ii.baf2RxTarget,
        heat: Math.round(si.settle),
        time: si.settleS
      });
      const ti = uG(ii);
      if (null !== ti) return {
        key: ti.key,
        params: {
          amount: ti.amount
        },
        tone: "info"
      };
      const Ti = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== ui && ("running" !== ui || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === ii.rods ? `${Bl}rxLimitNoRods` : `${Bl}rxLimit_${xl(ii)}`
      }({
        rods: ii.baf2RxStats[3],
        ...iG(ii)
      }, ii.baf2RxState, ii.baf2RxOut >= BS * ii.baf2RxMaxNow, !1);
      if (Ti === `${wS}rxLimit_size`) {
        const [ui, , Ui, ei] = ii.baf2RxStats, Ri = ei > 0 && ui > 0 ? Math.ceil(Ui / (ui / ei) - 1e-9) : ei, Wi = ii.baf2RxDims.every((ii => ii >= nU("reactor").max));
        if (Ri < ei) return WP(Wi ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Ri,
          have: ei
        });
        if (Wi) return WP("rxLimit_sizeMax", "info")
      }
      return null !== Ti ? {
        key: Ti,
        params: {},
        tone: "info"
      } : WP("rxSteady", "ok", {
        pct: ii.baf2RxTarget
      })
    }

    function lP(ii) {
      var ui;
      if (ii.melted) return WP("rxMeltedBody", "bad");
      if (-1 === ii.bad) return WP("rxFix_noRoom", "warn");
      if (ii.bad > 0) return WP(1 === ii.bad ? "rxBadOne" : "rxBad", "warn", {
        count: ii.bad
      });
      if (ii.left > 0) {
        const ui = 1 === ii.left ? "One" : "";
        return WP(ii.canFill ? `rxPlanLeft${ui}` : `rxPlanLeftNoFill${ui}`, "info", {
          count: ii.left
        })
      }
      if (0 === ii.rods) return WP("rxLimitNoRods", "warn");
      const Ui = null !== (ui = ii.idle) && void 0 !== ui ? ui : 0;
      return Ui > 0 ? WP(1 === Ui ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Ui
      }) : WP("rxPlanReady", "ok")
    }

    function GP(ii) {
      return Math.floor(Math.max(0, ii[1] - 1) / 2)
    }

    function IP(ii) {
      if (ii >= yl && ii < Kl) {
        const ui = ii - yl;
        return {
          key: 0 === ui ? `${wS}rxWhy_rodAlone` : 1 === ui ? `${wS}rxWhy_rodOne` : `${wS}rxWhy_rod`,
          params: {
            count: String(ui),
            heat: String(zl * (1 + Yl * ui))
          }
        }
      }
      return ii === Kl ? {
        key: `${wS}rxWhy_channel`,
        params: {
          amount: String(sl)
        }
      } : ii === cl ? {
        key: `${wS}rxWhy_deadChannel`,
        params: {}
      } : ii === ol ? {
        key: `${wS}rxWhy_graphite`,
        params: {}
      } : {
        key: `${wS}rxWhy_core`,
        params: {}
      }
    }
    const vP = "buildAFactory2Game:";

    function SP(ii, ui) {
      return 0 !== (ii.baf2RxFlags & ui)
    }

    function PP(ii) {
      let {
        status: ui,
        pending: Ui,
        store: ei,
        explain: Ri
      } = ii;
      const {
        t: Wi
      } = (0, XR.H)(), mi = SP(ui, Ei), li = ui.baf2RxTarget, Gi = ui.baf2RxThrottle, Ii = function(ii) {
        return {
          press: () => {
            ii.throttlePress()
          },
          drag: ui => {
            ii.throttleDrag(ui)
          },
          release: () => {
            ii.throttleRelease()
          }
        }
      }(ei), vi = null === (Si = uP(ui, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, Si - 10),
        red: Si
      };
      var Si;
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2RxThrottle", {
          Off: mi
        }),
        onClick: () => {
          mi && Ri(`${vP}rxWhy_startFirst`)
        },
        children: [(0, SW.jsx)("span", {
          className: "HideNarrow",
          children: Wi(`${vP}rxThrottle`)
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, SW.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: li,
            disabled: mi,
            style: mi ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": Wi(`${vP}rxThrottle`),
            onPointerDown: () => {
              Ii.press();
              const ii = () => {
                window.removeEventListener("pointerup", ii), window.removeEventListener("pointercancel", ii), Ii.release()
              };
              window.addEventListener("pointerup", ii), window.addEventListener("pointercancel", ii)
            },
            onKeyUp: Ii.release,
            onChange: ii => {
              Ii.drag(Number(ii.target.value))
            }
          }), (0, SW.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${vi.amber}%, #ffb020 ${vi.amber}% ${vi.red}%, #ff3b30 ${vi.red}%)`
            },
            "aria-hidden": "true"
          }), (0, SW.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Gi}% + ${8*(1-Gi/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, SW.jsxs)("b", {
          children: [`${li}%`, (0, SW.jsx)("i", {
            className: SR()("Baf2RxPendingDot", {
              On: Ui
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function DP(ii) {
      let {
        status: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), ei = uP(ui, ui.baf2RxTarget), Ri = CS(ui).lP, Wi = Ui("cryo" === Ri ? `${vP}rxRateCryo` : `${vP}rxRateWater`, {
        rate: MS(ei.coolPerS)
      }), mi = Ui(`${vP}rxChain`, {
        pct: String(ui.baf2RxTarget),
        out: SG(ei.out),
        heat: String(Math.round(ei.settle)),
        coolant: Wi
      }), li = null !== ei.coolantSecs ? ei.coolantSecs >= 1 ? Ui("cryo" === Ri ? `${vP}rxThrottleCryoOut` : `${vP}rxThrottleWaterOut`, {
        time: IW(Ui, ei.coolantSecs)
      }) : Ui("cryo" === Ri ? `${vP}rxThrottleCryoDry` : `${vP}rxThrottleWaterDry`) : null;
      return (0, SW.jsxs)("p", {
        className: "Baf2RxChain",
        children: [mi, null !== li ? (0, SW.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", li]
        }) : (0, SW.jsxs)("span", {
          children: [" \xb7 ", Ui(`${vP}rxChainPellets`, {
            amount: PG(ei.pelletsPerMin)
          })]
        })]
      })
    }

    function ZP(ii) {
      let {
        view: ui,
        store: Ui,
        explain: Ri,
        explainOnce: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), {
        status: li
      } = ui, [Gi, Ii] = (0, ei.useState)(!1), vi = SP(li, Ei), Pi = SP(li, fi), Di = !SP(li, Ki), Zi = li.baf2RxHeat > 100;
      return (0, SW.jsxs)(SW.Fragment, {
        children: [(0, SW.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, SW.jsx)(PP, {
            status: li,
            pending: ui.throttlePending,
            store: Ui,
            explain: Ri
          }), (0, SW.jsx)(JS, {
            on: Pi,
            label: Pi ? mi(`${vP}rxOdLeft`, {
              time: IW(mi, li.baf2RxOdLeft)
            }) : mi(`${vP}rxOverdrive`),
            locked: Di,
            pending: 0 !== (ui.pendingFlags & fi),
            toggle: () => {
              Di ? Ri(`${vP}rxOverdriveTier`, {
                amount: String(Si(13))
              }) : Pi ? Ui.setFlag(fi, !1) : ui.odConfirmed ? Ui.setFlag(fi, !0) : Ii(!0)
            }
          }), vi || ui.startGuard ? (0, SW.jsx)(Gm.p, {
            disabled: ui.busy.has("start") || ui.startGuard,
            onClick: () => {
              Ui.tap("start", (() => {
                Ui.setFlag(Ei, !1)
              }))
            },
            children: mi(ui.startGuard ? `${vP}rxStarting` : `${vP}rxStart`)
          }) : (0, SW.jsx)("span", {
            className: SR()("Baf2RxScram", {
              Pulse: Zi
            }),
            children: (0, SW.jsx)(Gm.N, {
              onClick: () => {
                Ui.shutDown()
              },
              children: mi(`${vP}rxScram`)
            })
          })]
        }), (0, SW.jsx)(DP, {
          status: li
        }), Gi && (0, SW.jsx)(FS, {
          id: "baf2RxOdTitle",
          title: `${vP}rxOdConfirmTitle`,
          body: `${vP}rxOdConfirmBody`,
          yes: `${vP}rxOdConfirm`,
          cancel: () => {
            Ii(!1)
          },
          confirm: () => {
            Ii(!1), Ui.tap("odConfirm", (() => {
              Ui.confirmOverdrive(), Ui.setFlag(fi, !0)
            })), Wi(`${vP}rxWhy_overdrive`)
          }
        })]
      })
    }

    function XP(ii) {
      let {
        view: ui,
        store: Ui,
        keepSize: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), {
        status: Wi
      } = ui;
      return (0, SW.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, SW.jsx)(bS, {
          kind: "reactor",
          dims: ui.dims,
          cap: Wi.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: ii => {
            Ui.resize(ii)
          }
        }), ei ? (0, SW.jsx)(Gm.f, {
          onClick: ei,
          children: Ri(`${vP}rxKeepSize`)
        }) : (0, SW.jsxs)(SW.Fragment, {
          children: [(0, SW.jsx)(JS, {
            on: ui.guide,
            label: Ri(`${vP}rxGuide`),
            toggle: () => {
              Ui.toggleGuide()
            }
          }), SP(Wi, oi) && (0, SW.jsx)(JS, {
            on: ui.starter,
            label: Ri(`${vP}rxStarter`),
            toggle: () => {
              Ui.toggleStarter()
            }
          }), (0, SW.jsx)(yS, {
            status: Wi,
            store: Ui,
            busy: ui.busy.has("fill")
          })]
        })]
      })
    }

    function QP(ii) {
      let {
        need: ui,
        kind: Ui = "reactor",
        explain: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), Wi = ui.length <= 3, mi = ui.reduce(((ii, ui) => {
        let [, Ui] = ui;
        return ii + Ui
      }), 0);
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2RxParts", {
          Compact: !Wi
        }),
        onClick: () => {
          ei("battery" === Ui ? `${vP}batWhy_store` : `${vP}rxShellHint`)
        },
        children: [mi > 0 && (0, SW.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === mi ? Ri(`${vP}rxBlocksOne`) : Ri(`${vP}rxBlocks`, {
            blocks: String(mi)
          })
        }), 0 === ui.length ? (0, SW.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Ri("battery" === Ui ? `${vP}batPartsDone` : `${vP}rxShellDone`)
        }) : eG(ui).map((ii => {
          let [ui, Ui, ei] = ii;
          const mi = function(ii) {
            const ui = GG[ii];
            if (void 0 === ui) return null;
            const [Ui, ei, Ri] = mG[ui].colour.map((ii => Math.round(255 * ii)));
            return `rgb(${Ui}, ${ei}, ${Ri})`
          }(ui);
          return (0, SW.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, AR.g)(Ri, ui),
            children: [(0, SW.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === mi ? {
                visibility: "hidden"
              } : {
                background: mi
              },
              title: Ri(`${vP}rxShopGhost`)
            }), (0, SW.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, SW.jsx)(zR.c, {
                itemName: ui,
                amount: 0
              })
            }), (0, SW.jsx)("span", {
              className: "Baf2RxChipName",
              children: Wi ? `${Ui} ${li=(0,AR.g)(Ri,ui),li.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Ui
            }), ei >= Ui ? (0, SW.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, SW.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: Wi ? Ri(`${vP}rxShopShort`, {
                count: String(Ui - ei)
              }) : "\u2212" + (Ui - ei)
            })]
          }, ui);
          var li
        }))]
      })
    }
    const zP = "buildAFactory2Game:";

    function YP(ii) {
      var ui, Ui, Ri, Wi, mi, li, Gi;
      let {
        store: Ii,
        close: vi
      } = ii;
      const {
        t: Si
      } = (0, XR.H)(), Pi = Om(), Di = xS(Ii), {
        explained: Zi,
        explain: Xi
      } = nS("baf2RxExplained"), Qi = (0, ei.useCallback)(((ii, ui) => {
        Xi(Si(ii, ui))
      }), [Xi, Si]), zi = null === Di || void 0 === Di ? void 0 : Di.status, Yi = !0 === (null === zi || void 0 === zi ? void 0 : zi.baf2BatReadOnly), di = ii => {
        zi && Pi.send(Vi, Hi(zi.baf2BatAt, ii))
      }, [si, Oi, ti] = null !== (ui = null === Di || void 0 === Di ? void 0 : Di.dims) && void 0 !== ui ? ui : [0, 0, 0], Ti = SG(null !== (Ui = null === Di || void 0 === Di ? void 0 : Di.capacity) && void 0 !== Ui ? Ui : 0), qi = !0 === (null === zi || void 0 === zi ? void 0 : zi.baf2BatFormed), gi = null !== (Ri = null === zi || void 0 === zi ? void 0 : zi.baf2BatStored) && void 0 !== Ri ? Ri : 0, ri = Math.max(1, null !== (Wi = null === zi || void 0 === zi ? void 0 : zi.baf2BatIslandCap) && void 0 !== Wi ? Wi : 1), ki = Math.min(100, 100 * gi / ri), ji = null === zi || void 0 === zi ? void 0 : zi.baf2BatNetPerS, ni = function(ii, ui, Ui) {
        return Ui > 0 && ui >= Ui ? "full" : void 0 !== ii && ii >= .05 ? "charging" : void 0 !== ii && ii <= -.05 && ui > 0 ? "draining" : "steady"
      }(ji, gi, null !== (mi = null === zi || void 0 === zi ? void 0 : zi.baf2BatIslandCap) && void 0 !== mi ? mi : 0), Ei = null !== (li = null === zi || void 0 === zi ? void 0 : zi.baf2BatMadePerS) && void 0 !== li ? li : 0, fi = null !== (Gi = null === zi || void 0 === zi ? void 0 : zi.baf2BatUsedPerS) && void 0 !== Gi ? Gi : 0;
      let Ni, yi = {},
        Ki = "info";
      if (zi)
        if (qi) "charging" === ni ? (Ni = `${zP}batLine_charging`, yi = {
          time: IW(Si, (ri - gi) / Math.max(.05, null !== ji && void 0 !== ji ? ji : 0))
        }, Ki = "ok") : "draining" === ni ? (Ni = `${zP}batLine_draining`, yi = {
          time: IW(Si, gi / Math.max(.05, -(null !== ji && void 0 !== ji ? ji : 0)))
        }, Ki = "warn") : Ni = "full" === ni ? `${zP}batLine_full` : gi <= 0 && fi > 0 ? `${zP}batLine_empty` : `${zP}batLine_steady`;
        else {
          var ci;
          const ii = lP({
            left: zi.baf2BatNeed.reduce(((ii, ui) => {
              let [, Ui] = ui;
              return ii + Ui
            }), 0),
            bad: zi.baf2BatBad,
            rods: 1,
            canFill: !0 === zi.baf2BatCanFill,
            melted: !1
          });
          Ni = ii.key, yi = {
            count: String(null !== (ci = ii.params.count) && void 0 !== ci ? ci : 0)
          }, Ki = ii.tone
        }
      else Ni = `${zP}batLine_steady`;
      const oi = Math.max(Ei, fi, 1);
      return (0, SW.jsx)(lm.d, {
        close: vi,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, SW.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, SW.jsx)(zR.c, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, SW.jsxs)("div", {
                children: [(0, SW.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: Si(`${zP}batTitle`)
                }), zi && (0, SW.jsxs)("p", {
                  className: SR()("Baf2RxSubtitle", {
                    good: qi && "charging" === ni,
                    warn: qi && "draining" === ni
                  }),
                  children: [si, "\xd7", Oi, "\xd7", ti, " \xb7 ", Si(qi ? `${zP}batState_${ni}` : `${zP}rxSubPlanShort`)]
                })]
              })]
            }), (0, SW.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [zi && !Yi && (0, SW.jsx)(aS, {
                kind: "battery",
                cap: qi ? Ti : void 0,
                busy: null === Di || void 0 === Di ? void 0 : Di.busy.has("apart"),
                apart: () => {
                  Ii.tap("apart", (() => {
                    di("apart")
                  }))
                }
              }), (0, SW.jsx)(Gm.h, {
                onClick: vi
              })]
            })]
          }), Di && zi && (0, SW.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, SW.jsxs)("div", {
              className: SR()("Baf2RxFlow Baf2BatFlow", {
                Plan: !qi
              }),
              children: [(0, SW.jsx)(rS, {
                kind: "Power",
                label: Si(`${zP}batMade`),
                number: qi ? `\u26a1 ${SG(Ei)}/s` : "\u2014",
                note: Si(`${zP}batMadeNote`),
                share: qi ? Ei / oi : void 0,
                onExplain: () => {
                  Qi(`${zP}batWhy_made`)
                }
              }), (0, SW.jsx)(kS, {
                kind: "Power",
                step: qi ? eP(Ei, oi) : 0,
                planned: !qi
              }), (0, SW.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Qi(`${zP}batWhy_store`)
                },
                children: [(0, SW.jsx)(jS, {
                  max: 100,
                  bands: [{
                    upTo: qi ? ki : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, SW.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, SW.jsx)("b", {
                    className: "Baf2BatStored",
                    children: qi ? Si(`${zP}batStoredOf`, {
                      amount: SG(gi),
                      cap: SG(zi.baf2BatIslandCap)
                    }) : Si(`${zP}batWillHold`, {
                      cap: Ti
                    })
                  }), (0, SW.jsx)("span", {
                    children: Si(`${zP}batAdds`, {
                      cap: Ti
                    })
                  }), qi && (0, SW.jsx)("small", {
                    children: Si(`${zP}batBreakNote`, {
                      cap: Ti
                    })
                  })]
                })]
              }), (0, SW.jsx)(kS, {
                kind: "Power",
                step: qi ? eP(fi, oi) : 0,
                planned: !qi
              }), (0, SW.jsx)(rS, {
                kind: "Power",
                label: Si(`${zP}batUsed`),
                number: qi ? `\u26a1 ${SG(fi)}/s` : "\u2014",
                note: Si(`${zP}batUsedNote`),
                share: qi ? fi / oi : void 0,
                onExplain: () => {
                  Qi(`${zP}batWhy_used`)
                }
              })]
            }), (0, SW.jsx)(VS, {
              text: Si(Ni, yi),
              tone: Ki,
              explained: Zi
            }), Yi ? (0, SW.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: Si(`${zP}rxNotYours`)
            }) : !qi && (0, SW.jsxs)(SW.Fragment, {
              children: [(0, SW.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, SW.jsx)(bS, {
                  kind: "battery",
                  dims: Di.dims,
                  cap: zi.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: ii => {
                    Ii.resize(ii)
                  }
                }), (0, SW.jsx)(JS, {
                  on: Di.guide,
                  label: Si(`${zP}rxGuide`),
                  toggle: () => {
                    Ii.toggleGuide()
                  }
                }), zi.baf2BatCanFill && (0, SW.jsx)(Gm.j, {
                  disabled: !RG("battery", zi.baf2BatNeed) || Di.busy.has("fill"),
                  onClick: () => {
                    Ii.tap("fill", (() => {
                      di("fill")
                    }))
                  },
                  children: Si(`${zP}rxFill`)
                })]
              }), (0, SW.jsx)(QP, {
                need: zi.baf2BatNeed,
                kind: "battery",
                explain: Qi
              })]
            })]
          })]
        })
      })
    }
    const dP = "buildAFactory2Game:",
      sP = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function OP(ii, ui) {
      return ii === Nl ? null : ui ? "#4a4440" : ii < Kl ? sP[ii - yl] : ii === Kl ? "#3fd0f0" : ii === cl ? "#2c3e4c" : "#55585e"
    }

    function tP(ii) {
      let {
        inner: ui,
        looks: Ui,
        layer: ei,
        setLayer: Ri,
        glow: Wi,
        melted: mi,
        explain: li
      } = ii;
      const {
        t: Gi
      } = (0, XR.H)(), [Ii, vi, Si] = ui, Pi = Math.max(0, Math.min(vi - 1, ei)), Di = [];
      for (let Xi = 0; Xi < Si; Xi++)
        for (let ii = 0; ii < Ii; ii++) {
          var Zi;
          const ui = null !== (Zi = Ui[(Pi * Si + Xi) * Ii + ii]) && void 0 !== Zi ? Zi : Nl,
            ei = OP(ui, mi),
            Ri = ui >= yl && ui < Kl;
          Di.push(null === ei ? (0, SW.jsx)("circle", {
            cx: ii + .5,
            cy: Xi + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${ii},${Xi}`) : (0, SW.jsx)("rect", {
            x: ii + .06,
            y: Xi + .06,
            width: .88,
            height: .88,
            fill: ei,
            opacity: Ri && !mi ? .5 + .5 * Wi : 1,
            onClick: ii => {
              ii.stopPropagation();
              const Ui = IP(ui);
              li(Ui.key, Ui.params)
            }
          }, `${ii},${Xi}`))
        }
      return (0, SW.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, SW.jsx)("svg", {
          className: SR()("Baf2RxMapGrid", {
            Melted: mi
          }),
          viewBox: `0 0 ${Math.max(1,Ii)} ${Math.max(1,Si)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Gi(`${dP}rxWhy_core`),
          onClick: () => {
            li(`${dP}rxWhy_core`, {})
          },
          children: Di
        }), vi > 1 && (0, SW.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, SW.jsx)("button", {
            type: "button",
            "aria-label": Gi(`${dP}rxLayerDown`),
            disabled: Pi <= 0,
            onClick: () => {
              Ri(Pi - 1)
            },
            children: "\u25bc"
          }), (0, SW.jsxs)("span", {
            children: [(0, SW.jsx)("span", {
              className: "HideNarrow",
              children: Gi(`${dP}rxLayer`, {
                n: String(Pi + 1),
                of: String(vi)
              })
            }), (0, SW.jsx)("span", {
              className: "ShowNarrow",
              children: Gi(`${dP}rxLayerShort`, {
                n: String(Pi + 1),
                of: String(vi)
              })
            })]
          }), (0, SW.jsx)("button", {
            type: "button",
            "aria-label": Gi(`${dP}rxLayerUp`),
            disabled: Pi >= vi - 1,
            onClick: () => {
              Ri(Pi + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const TP = "buildAFactory2Game:",
      qP = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: gl,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Ll,
        kind: "red"
      }],
      hP = [50, gl, 100];

    function gP(ii) {
      let {
        stats: ui,
        t: Ui,
        explain: ei
      } = ii;
      const Ri = xl(ui),
        Wi = Math.max(1, ui.fuelHeat, ui.cooling, ui.size),
        mi = [
          ["fuel", `${TP}rxBarRods`, ui.fuelHeat],
          ["cooling", `${TP}rxBarCooling`, ui.cooling],
          ["size", `${TP}rxBarSize`, ui.size]
        ];
      return (0, SW.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          ei(`${TP}rxWhy_bars`)
        },
        children: [(0, SW.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Ui(`${TP}rxMost`, {
            amount: SG(Math.min(ui.fuelHeat, ui.cooling, ui.size))
          })
        }), (0, SW.jsx)("span", {
          className: "Baf2RxMostBars",
          children: mi.map((ii => {
            let [ui, ei, mi] = ii;
            return (0, SW.jsxs)("span", {
              className: SR()("Baf2RxMostBar", ui, {
                Low: ui === Ri
              }),
              children: [(0, SW.jsx)("small", {
                children: Ui(ei)
              }), (0, SW.jsx)("i", {
                children: (0, SW.jsx)("b", {
                  style: {
                    width: 100 * mi / Wi + "%"
                  }
                })
              })]
            }, ui)
          }))
        })]
      })
    }

    function rP(ii) {
      var ui;
      let {
        view: Ui,
        heat: Ri,
        settle: Wi,
        settleLine: mi,
        settleBad: li,
        explain: Gi
      } = ii;
      const {
        t: Ii
      } = (0, XR.H)(), {
        status: vi
      } = Ui, Si = vi.baf2RxAt.join(","), [Pi, Di] = (0, ei.useState)((() => GP(Ui.inner)));
      (0, ei.useEffect)((() => {
        Di(GP(Ui.inner))
      }), [Si, Ui.inner[1]]);
      const Zi = null !== (ui = Ui.plan) && void 0 !== ui ? ui : iG(vi),
        Xi = Ui.plan ? Ui.plan.powerPerUnit : vi.baf2RxStats[8],
        Qi = null === Ri ? null : "alarm" === (zi = pl(vi)) ? "red" : "hot" === zi ? "hot" : "warm" === zi ? "warm" : "cold";
      var zi;
      const Yi = !vi.baf2RxFormed && function(ii, ui) {
          return 0 !== (ii.baf2RxFlags & ui)
        }(vi, Ni),
        di = vi.baf2RxDamage,
        si = vi.baf2RxDamageTrend;
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2RxCore", null !== Qi && void 0 !== Qi ? Qi : "plan"),
        children: [(0, SW.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, SW.jsx)(tP, {
            inner: Ui.inner,
            looks: Ui.looks,
            layer: Pi,
            setLayer: Di,
            glow: vi.baf2RxFormed ? vi.baf2RxThrottle / 100 : 1,
            melted: Yi,
            explain: Gi
          }), (0, SW.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Gi(`${TP}rxWhy_heat`)
            },
            children: [null !== Ri ? (0, SW.jsxs)(SW.Fragment, {
              children: [(0, SW.jsx)("b", {
                children: Ii(`${TP}rxHeatPct`, {
                  pct: String(Ri)
                })
              }), (0, SW.jsx)("span", {
                className: SR()("Baf2RxBand", Qi),
                children: Ii(`${TP}rxBand_${Qi}`)
              })]
            }) : (0, SW.jsx)("b", {
              children: Ii(`${TP}rxHeat`)
            }), null !== mi && (0, SW.jsx)("span", {
              className: SR()("Baf2RxSettle", {
                Bad: li
              }),
              children: mi
            }), di >= 1 && (0, SW.jsxs)("span", {
              className: SR()("Baf2RxDamage", si),
              children: [Ii(`${TP}rxDamageLine`, {
                pct: String(di)
              }), " \xb7 ", Ii(`${TP}rxDamage_${si}`), (0, SW.jsx)("i", {
                children: (0, SW.jsx)("b", {
                  style: {
                    width: `${Math.min(100,di)}%`
                  }
                })
              })]
            })]
          }), (0, SW.jsx)(jS, {
            max: Ll,
            bands: qP,
            ticks: hP,
            now: Ri,
            settle: Wi,
            settleTone: li ? "bad" : null,
            onExplain: () => {
              Gi(`${TP}rxWhy_heat`)
            }
          })]
        }), (0, SW.jsx)(gP, {
          stats: Zi,
          t: Ii,
          explain: Gi
        }), Xi > 0 && (0, SW.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Gi(`${TP}rxWhy_perPellet`)
          },
          children: Ii(`${TP}rxPerPellet`, {
            amount: SG(Xi)
          })
        })]
      })
    }

    function kP(ii, ui) {
      var Ui;
      if (!ii.baf2RxStore) return {
        note: ui(`${TP}rxUpTo`, {
          amount: SG(ii.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [ei, Ri] = ii.baf2RxStore, Wi = Ri > 0 ? ei / Ri : 0, mi = String(Math.floor(100 * Wi)), li = null !== (Ui = ii.baf2RxStoreNetPerS) && void 0 !== Ui ? Ui : 0, Gi = function(ii) {
        var ui, Ui;
        const [ei, Ri] = null !== (ui = ii.baf2RxStore) && void 0 !== ui ? ui : [0, 0], Wi = null !== (Ui = ii.baf2RxStoreNetPerS) && void 0 !== Ui ? Ui : 0;
        return Ri > 0 && ei >= Ri - 1 ? "running" === ii.baf2RxState ? `${wS}rxStoreFull` : `${wS}rxStoreFullOnly` : Wi > .05 ? `${wS}rxStoreLine` : Wi < -.05 ? "running" === ii.baf2RxState ? `${wS}rxStoreUsesMore` : `${wS}rxStoreDraining` : `${wS}rxStorePct`
      }(ii);
      return {
        note: ui(Gi, Gi === `${TP}rxStoreLine` ? {
          pct: mi,
          time: IW(ui, (Ri - ei) / li)
        } : {
          pct: mi
        }),
        share: Wi
      }
    }

    function jP(ii) {
      let {
        view: ui,
        explain: Ui,
        preview: ei
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), {
        status: Wi
      } = ui, mi = Vl(El(...ui.dims)), li = UP(Wi), Gi = Math.min(Math.round(Wi.baf2RxFuel), mi.fuel), Ii = "running" === Wi.baf2RxState, vi = Ii ? eP(Wi.baf2RxOut, Wi.baf2RxMaxNow) : 0, Si = function(ii, ui, Ui) {
        const ei = CS(ii),
          Ri = "cryo" === ei.lP,
          Wi = Ui ? Ui.coolantSecs : ei.pct >= 100 && ii.baf2RxOut >= 1 ? uP(ii, ii.baf2RxThrottle).coolantSecs : null;
        let mi, li = !1;
        if (ei.pct < 100) {
          const Ui = 1 === ei.makersShort,
            Wi = !Ri && ii.baf2RxCryoOpen ? "OrCryo" : "";
          mi = ei.makersShort > 0 ? ui(Ri ? `${TP}rxCryoAddMixer${Ui?"":"s"}` : `${TP}rxWaterAddCondenser${Ui?"":"s"}${Wi}`, {
            count: String(ei.makersShort)
          }) : ui(`${TP}rxWaterNeeds`, {
            rate: MS(ei.needPerS)
          })
        } else if (null !== Wi) mi = ui(`${TP}rxWaterRunsOut`, {
          time: IW(ui, Wi)
        });
        else if (ei.waterBeside > 0) mi = ui(`${TP}rxCryoPlusWater`, {
          rate: MS(ei.waterBeside)
        });
        else {
          const ii = function(ii) {
            return ii.inPerS <= 0 ? "rxWaterNoSupply" : ii.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(ei);
          li = "rxWaterNoSupply" === ii, mi = ui(`${TP}${ii}`, {
            amount: SG(ei.stored)
          })
        }
        return {
          kind: Ri ? "Cryo" : "Water",
          label: ui(Ri ? `${TP}rxCryo` : `${TP}rxWater`),
          number: `${MS(ei.usePerS)}/s`,
          preview: Ui ? `${MS(Ui.coolPerS)}/s` : null,
          note: mi,
          tone: "noWater" === ii.baf2RxState ? "danger" : li ? "warn" : (Gi = ei.pct, Ii = Wi, Gi < 100 ? "danger" : null === Ii ? null : Ii < 300 ? "danger" : "warn"),
          share: ei.pct / 100,
          why: Ri ? `${TP}rxWhy_cryo` : `${TP}rxWhy_water`,
          short: ei.pct < 100
        };
        var Gi, Ii
      }(Wi, Ri, ei), Pi = WG(Wi, mi.waste, li), Di = kP(Wi, Ri), Zi = uP(Wi, Wi.baf2RxTarget), Xi = Ii && Math.abs(Zi.settle - Wi.baf2RxHeat) >= 3, Qi = ei ? ei.pelletsPerMin / 60 : null;
      return (0, SW.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, SW.jsx)(rS, {
            kind: "Fuel",
            label: Ri(`${TP}rxFuel`),
            number: String(Gi),
            preview: null !== Qi && Qi > 0 && Wi.baf2RxFuel > 0 ? IW(Ri, Wi.baf2RxFuel / Qi) : null,
            note: Wi.baf2RxFuel <= 0 ? Ri(`${TP}rxFuelEmpty`) : li > 0 ? Ri(`${TP}rxFuelLeft`, {
              time: IW(Ri, Wi.baf2RxFuel / li)
            }) : Ri(1 === Gi ? `${TP}rxFuelPellet` : `${TP}rxFuelPellets`),
            tone: "noFuel" === Wi.baf2RxState ? "danger" : Wi.baf2RxFuel < 2 ? "warn" : null,
            share: Wi.baf2RxFuel / mi.fuel,
            onExplain: () => {
              Ui(`${TP}rxWhy_fuel`)
            }
          }), (0, SW.jsx)(rS, {
            kind: Si.kind,
            label: Si.label,
            number: Si.number,
            preview: Si.preview,
            note: Si.note,
            tone: Si.tone,
            share: Si.share,
            onExplain: () => {
              Ui(Si.why)
            }
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, SW.jsx)(kS, {
            kind: "Fuel",
            step: vi,
            short: "noFuel" === Wi.baf2RxState
          }), (0, SW.jsx)(kS, {
            kind: Si.kind,
            step: vi,
            short: Si.short || "noWater" === Wi.baf2RxState
          })]
        }), (0, SW.jsx)(rP, {
          view: ui,
          heat: Wi.baf2RxHeat,
          settle: Math.min(Ll, Zi.settle),
          settleLine: Xi ? Ri(`${TP}rxHeatSettles`, {
            pct: String(Math.round(Zi.settle)),
            time: IW(Ri, Zi.settleS)
          }) : null,
          settleBad: Zi.settle > 100,
          explain: Ui
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, SW.jsx)(kS, {
            kind: "Power",
            step: vi
          }), (0, SW.jsx)(kS, {
            kind: "Waste",
            step: Ii && Wi.baf2RxFuel - Wi.baf2RxPu > 0 ? vi : 0,
            short: Pi.full
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, SW.jsx)(rS, {
            kind: "Power",
            label: Ri(`${TP}rxPowerOut`),
            number: `\u26a1 ${SG(Wi.baf2RxOut)}/s`,
            preview: ei ? SG(ei.out) : null,
            note: Di.note,
            share: Di.share,
            onExplain: () => {
              Ui(`${TP}rxWhy_power`)
            }
          }), (0, SW.jsx)(rS, {
            kind: "Waste",
            label: Ri(`${TP}rxWaste`),
            number: `${Math.floor(Wi.baf2RxWaste)}/${mi.waste}`,
            note: Pi.full ? Ri(`${TP}rxWasteFull`) : null !== Pi.fullInS ? Ri(`${TP}rxWasteFullIn`, {
              time: IW(Ri, Pi.fullInS)
            }) : Ri(`${TP}rxWasteSpent`),
            tone: "wasteFull" === Wi.baf2RxState ? "danger" : Pi.full ? "warn" : null,
            share: Wi.baf2RxWaste / mi.waste,
            onExplain: () => {
              Ui(`${TP}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function nP(ii) {
      let {
        view: ui,
        explain: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = ui.plan;
      if (!Ri) return null;
      const Wi = Ri.fuelHeat <= 0 ? null : Ri.cooling > 0 ? Math.min(Ll, 100 * Ri.fuelHeat / Ri.cooling) : Ll,
        mi = ei(`${TP}rxPlanAtFull`);
      return (0, SW.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, SW.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, SW.jsx)(rS, {
            kind: "Fuel",
            label: ei(`${TP}rxFuel`),
            number: ei(`${TP}rxPlanPerMin`, {
              amount: PG(Ri.pelletsPerMin)
            }),
            note: ei(`${TP}rxPlanPellets`),
            onExplain: () => {
              Ui(`${TP}rxWhy_fuel`)
            }
          }), (0, SW.jsx)(rS, {
            kind: "Water",
            label: ei(`${TP}rxWater`),
            number: `${MS(Ri.waterPerS)}/s`,
            note: ui.status.baf2RxCryoOpen && Ri.waterPerS > 0 ? ei(`${TP}rxPlanOrCryo`, {
              rate: MS(Jl(Ri, lu.e) * lu.k)
            }) : mi,
            onExplain: () => {
              Ui(`${TP}rxWhy_water`)
            }
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, SW.jsx)(kS, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, SW.jsx)(kS, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, SW.jsx)(rP, {
          view: ui,
          heat: null,
          settle: Wi,
          settleLine: null === Wi ? null : ei(`${TP}rxPlanHeat`, {
            pct: String(Math.round(Wi))
          }),
          settleBad: null !== Wi && Wi > 100,
          explain: Ui
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, SW.jsx)(kS, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, SW.jsx)(kS, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, SW.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, SW.jsx)(rS, {
            kind: "Power",
            label: ei(`${TP}rxPowerOut`),
            number: `\u26a1 ${SG(Ri.max)}/s`,
            note: mi,
            onExplain: () => {
              Ui(`${TP}rxWhy_power`)
            }
          }), (0, SW.jsx)(rS, {
            kind: "Waste",
            label: ei(`${TP}rxWaste`),
            number: ei(`${TP}rxPlanPerMin`, {
              amount: PG(Ri.pelletsPerMin)
            }),
            note: ei(`${TP}rxWasteSpent`),
            onExplain: () => {
              Ui(`${TP}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const VP = "buildAFactory2Game:";

    function HP(ii, ui) {
      return 0 !== (ii.baf2RxFlags & ui)
    }

    function EP(ii) {
      var ui, Ui;
      let {
        store: Ri,
        close: Wi
      } = ii;
      const {
        t: mi
      } = (0, XR.H)(), li = xS(Ri), {
        explained: Gi,
        hinting: Ii,
        explain: vi,
        explainOnce: Si
      } = nS("baf2RxExplained"), Pi = (0, ei.useCallback)(((ii, ui) => {
        vi(mi(ii, ui))
      }), [vi, mi]), Di = (0, ei.useCallback)(((ii, ui) => {
        Si(ii, mi(ii, ui))
      }), [Si, mi]), [Zi, Xi] = (0, ei.useState)(!1), [Qi, zi] = (0, ei.useState)(!1), Yi = null === li || void 0 === li ? void 0 : li.status, di = null === Yi || void 0 === Yi ? void 0 : Yi.baf2RxAt.join(","), si = !0 === (null === Yi || void 0 === Yi ? void 0 : Yi.baf2RxFormed);
      (0, ei.useEffect)((() => {
        zi(!1), Xi(!1)
      }), [di, si]), (0, ei.useEffect)((() => () => {
        Ri.closed()
      }), [Ri]);
      const Oi = void 0 !== Yi && HP(Yi, ci),
        ti = Yi ? si ? pl(Yi) : null !== li && void 0 !== li && li.plan ? function(ii, ui) {
          if (ii <= 0) return "off";
          if (ui <= 0) return "alarm";
          const Ui = 100 * ii / ui;
          return Ui < 50 ? "calm" : Ui < al ? "warm" : Ui <= 100 ? "hot" : "alarm"
        }(li.plan.fuelHeat, li.plan.cooling) : "off" : "off",
        Ti = Yi ? Cl(Yi) : null,
        qi = li ? si ? mP(li.status) : function(ii) {
          var ui, Ui;
          const {
            status: ei
          } = ii;
          return lP({
            left: ei.baf2RxNeed.reduce(((ii, ui) => {
              let [, Ui] = ui;
              return ii + Ui
            }), 0),
            bad: ei.baf2RxBad,
            rods: null !== (ui = null === (Ui = ii.plan) || void 0 === Ui ? void 0 : Ui.rods) && void 0 !== ui ? ui : 0,
            canFill: HP(ei, yi),
            melted: HP(ei, Ni),
            idle: ii.looks.reduce(((ii, ui) => ii + (ui === cl ? 1 : 0)), 0)
          })
        }(li) : null,
        gi = Ii && null !== qi && ("ok" === qi.tone || "info" === qi.tone),
        ri = Yi ? function(ii) {
          const ui = 0 !== (ii.baf2RxFlags & Ei),
            Ui = ii.baf2RxHeat < kl;
          return 0 !== (ii.baf2RxFlags & Ni) || Ui && (ui || !ii.baf2RxFormed) ? null : ii.baf2RxFormed && !ui ? {
            key: `${Bl}rxApartScram`,
            params: {}
          } : {
            key: `${Bl}rxApartCooling`,
            params: {
              pct: String(kl)
            }
          }
        }(Yi) : null,
        [ki, ji, ni] = null !== (ui = null === li || void 0 === li ? void 0 : li.dims) && void 0 !== ui ? ui : [0, 0, 0],
        Vi = `${ki}\xd7${ji}\xd7${ni}`;
      return (0, SW.jsx)(lm.d, {
        close: Wi,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, SW.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, SW.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, SW.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, SW.jsx)(AS, {
                mood: ti
              }), (0, SW.jsxs)("div", {
                children: [(0, SW.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: mi(`${VP}rxTitle`)
                }), li && (0, SW.jsxs)("p", {
                  className: SR()("Baf2RxSubtitle", si && (null === Ti || void 0 === Ti ? void 0 : Ti.tone)),
                  children: [si && !Oi ? (0, SW.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": mi(`${VP}rxChangeSize`),
                    onClick: () => {
                      if (!Yi) return;
                      const ii = HP(Yi, Ei);
                      var ui;
                      (ui = {
                        scram: ii,
                        heat: Yi.baf2RxHeat
                      }).scram && ui.heat < kl ? Xi(!0) : Pi(ii ? `${VP}rxResizeCooling` : `${VP}rxResizeHot`, {
                        pct: String(kl)
                      })
                    },
                    children: [Vi, " \u270e"]
                  }) : Vi, " \xb7 ", mi(si ? null !== (Ui = null === Ti || void 0 === Ti ? void 0 : Ti.label) && void 0 !== Ui ? Ui : `${VP}rxState_running` : `${VP}rxSubPlanShort`)]
                })]
              })]
            }), (0, SW.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [li && !Oi && (0, SW.jsx)(aS, {
                kind: "reactor",
                busy: li.busy.has("apart"),
                whyNot: ri ? () => {
                  Pi(ri.key, ri.params)
                } : null,
                apart: () => {
                  Ri.tap("apart", (() => {
                    Ri.send("apart")
                  }))
                }
              }), (0, SW.jsx)(Gm.h, {
                onClick: Wi
              })]
            })]
          }), li && qi && (0, SW.jsxs)("div", {
            className: "Baf2RxBody",
            children: [si ? (0, SW.jsx)(jP, {
              view: li,
              explain: Pi,
              preview: iP(li.status)
            }) : (0, SW.jsx)(nP, {
              view: li,
              explain: Pi
            }), (0, SW.jsx)(VS, {
              text: gi ? `${RP(mi,qi)} ${mi(`${VP}rxTapHint`)}` : RP(mi, qi),
              tone: qi.tone,
              explained: Gi
            }), Oi ? (0, SW.jsxs)(SW.Fragment, {
              children: [(0, SW.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: mi(`${VP}rxNotYours`)
              }), (0, SW.jsx)(KS, {
                status: li.status,
                store: Ri,
                readOnly: !0
              })]
            }) : si && !Qi ? (0, SW.jsxs)(SW.Fragment, {
              children: [(0, SW.jsx)(ZP, {
                view: li,
                store: Ri,
                explain: Pi,
                explainOnce: Di
              }), void 0 !== li.status.baf2RxLayout && fS(li.status) && (0, SW.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, SW.jsx)(KS, {
                  status: li.status,
                  store: Ri,
                  readOnly: !1,
                  bare: !0
                }), (0, SW.jsx)(yS, {
                  status: li.status,
                  store: Ri,
                  busy: li.busy.has("fill")
                })]
              })]
            }) : (0, SW.jsxs)(SW.Fragment, {
              children: [(0, SW.jsx)(XP, {
                view: li,
                store: Ri,
                keepSize: si ? () => {
                  zi(!1)
                } : void 0
              }), UG(li.dims, li.status.baf2RxDims) && (0, SW.jsx)(QP, {
                need: li.status.baf2RxNeed,
                explain: Pi
              }), (0, SW.jsx)(KS, {
                status: li.status,
                store: Ri,
                readOnly: !1
              })]
            }), Zi && (0, SW.jsx)(FS, {
              id: "baf2ResizeTitle",
              title: `${VP}rxResizeConfirmTitle`,
              body: `${VP}rxResizeConfirmBody`,
              yes: `${VP}rxChangeSize`,
              cancel: () => {
                Xi(!1)
              },
              confirm: () => {
                Xi(!1), zi(!0)
              }
            })]
          })]
        })
      })
    }
    class fP {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(ii) {
        this.view = ii;
        for (const ui of this.listeners) ui()
      }
      get() {
        return this.view
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
    }

    function NP(ii) {
      let {
        requests: ui,
        store: Ui,
        power: Ri,
        water: Wi,
        reactor: mi,
        battery: li,
        collider: Gi,
        terminal: Ii,
        quests: vi,
        tutorial: Si,
        close: Pi,
        leave: Di,
        askIslands: Zi,
        showCore: Xi,
        openSocial: Qi
      } = ii;
      const {
        userContext: zi
      } = (0, Xl.d)(), Yi = Zl.featureFlags.useSocialFeatures && zi.isLoggedIn(), [di, si] = (0, ei.useState)((() => Ui.get()));
      (0, ei.useEffect)((() => Ui.subscribe((() => {
        si(Ui.get())
      }))), [Ui]);
      const Oi = "islands" === (null === di || void 0 === di ? void 0 : di.kind) ? di.backToCore : void 0;
      return (0, SW.jsxs)(pm, {
        requests: ui,
        children: ["core" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(Jv, {
          view: di.core,
          close: Pi,
          askIslands: Zi
        }), "dropMap" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(Lv, {
          message: di.dropMap,
          quests: vi,
          close: Pi,
          leave: Di
        }), "islands" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(XS, {
          message: di.islands,
          arrivedAtMs: di.arrivedAtMs,
          close: Oi ? () => {
            Xi(Oi)
          } : Pi,
          leave: Di,
          openSocial: Yi ? Qi : null
        }), "quests" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(Pv, {
          store: vi,
          tutorial: Si,
          close: Pi
        }), "transfer" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(EI, {
          message: di.transfer,
          arrivedAtMs: di.arrivedAtMs,
          close: Pi,
          leave: Di
        }), "power" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(zm, {
          store: Ri,
          close: Pi
        }), "water" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(Bm, {
          store: Wi,
          close: Pi
        }), "reactor" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(EP, {
          store: mi,
          close: Pi
        }), "battery" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(YP, {
          store: li,
          close: Pi
        }), "collider" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(BG, {
          store: Gi,
          close: Pi
        }), "terminal" === (null === di || void 0 === di ? void 0 : di.kind) && (0, SW.jsx)(gS, {
          store: Ii,
          close: Pi,
          send: ii => {
            ui.send(Gu, ii)
          }
        })]
      })
    }
    var yP = Ui(65478);

    function KP(ii, ui) {
      return ii.distSq - ui.distSq
    }
    class cP {
      constructor() {
        this.list = [], this.pool = []
      }
      add(ii, ui, Ui, ei) {
        let Ri = this.pool[this.list.length];
        Ri || (Ri = {
          x: 0,
          y: 0,
          distSq: 0,
          element: ui,
          liftRem: Ui,
          dot: ei
        }, this.pool.push(Ri)), Ri.x = ii.x, Ri.y = ii.y, Ri.distSq = ii.distSq, Ri.element = ui, Ri.liftRem = Ui, Ri.dot = ei, this.list.push(Ri)
      }
    }
    class oP {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = ii, this.sizes = new WeakMap, this.observer = new ResizeObserver((ii => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const ui of ii) {
            const ii = ui.borderBoxSize[0];
            "dot" !== ui.target.dataset.crowded && 0 !== ii.inlineSize && 0 !== ii.blockSize && this.sizes.set(ui.target, {
              width: ii.inlineSize,
              height: ii.blockSize
            })
          }
        })), this.remPx = 16, this.OS = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.vY = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.vY)
      }
      observe(ii) {
        this.observer.observe(ii)
      }
      unobserve(ii) {
        this.observer.unobserve(ii)
      }
      run(ii) {
        const ui = ii.list;
        ui.sort(KP);
        const Ui = this.pxPerVw,
          ei = this.pxPerVh;
        this.OS.length = 0, this.hud && this.OS.push(...this.hud.boxes(performance.now()));
        for (const Wi of ui) {
          var Ri;
          const ii = this.sizes.get(Wi.element);
          let ui = "no";
          if (ii && ii.width > 0) {
            const Ri = Wi.x * Ui,
              mi = Wi.y * ei - Wi.liftRem * this.remPx;
            this.fit(Ri, mi, ii.width, ii.height) || (ui = Wi.dot && this.fit(Ri, mi, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Ri = Wi.element.dataset.crowded) && void 0 !== Ri ? Ri : "no") !== ui && ("no" === ui ? delete Wi.element.dataset.crowded : Wi.element.dataset.crowded = ui), "hidden" !== ui && (0, yP.b)(Wi.element, Wi.x, Wi.y)
        }
        ui.length = 0
      }
      fit(ii, ui, Ui, ei) {
        const Ri = ii - Ui / 2,
          Wi = ii + Ui / 2,
          mi = ui - ei,
          li = this.OS;
        for (let Gi = 0; Gi < li.length; Gi += 4)
          if (Ri < li[Gi + 1] - 2 && Wi > li[Gi] + 2 && mi < li[Gi + 3] - 2 && ui > li[Gi + 2] + 2) return !1;
        return li.push(Ri, Wi, mi, ui), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.vY)
      }
    }
    const FP = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class xP {
      constructor() {
        this.cards = FP.map((ii => document.getElementsByClassName(ii))), this.watched = FP.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(ii) {
        ii - this.refreshedAt > 1e3 && (this.refreshedAt = ii, this.stale = !0);
        for (let Ui = 0; Ui < this.cards.length; Ui++) {
          var ui;
          const ii = null !== (ui = this.cards[Ui][0]) && void 0 !== ui ? ui : null;
          ii !== this.watched[Ui] && this.watch(Ui, ii)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let ii = 0; ii < this.watched.length; ii++) this.watch(ii, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const ii = this.list;
        ii.length = 0;
        for (const ui of this.watched) {
          if (!ui || ui.closest(".NoRoom")) continue;
          const Ui = ui.getBoundingClientRect();
          let ei = Ui.top,
            Ri = Ui.bottom;
          if (ui === this.watched[0] && this.hud) {
            const ii = this.hud.getBoundingClientRect();
            ei = Math.max(ei, ii.top), Ri = Math.min(Ri, ii.bottom)
          }
          Ui.width > 0 && Ri > ei && ii.push(Ui.left, Ui.right, ei, Ri)
        }
      }
      watch(ii, ui) {
        const Ui = this.watched[ii];
        var ei, Ri;
        (Ui && this.sizes.unobserve(Ui), this.watched[ii] = ui, this.stale = !0, ui && this.sizes.observe(ui), 0 === ii) && (null === (ei = this.hud) || void 0 === ei || ei.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Ri = null === ui || void 0 === ui ? void 0 : ui.closest(".Baf2QuestHud")) && void 0 !== Ri ? Ri : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var aP = Ui(65484);
    class AP {
      constructor(ii) {
        this.onElement = ii, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(ii) {
        const ui = [];
        for (let Ui = 0; Ui + 4 < ii.length; Ui += 5) {
          const ei = [ii[Ui], ii[Ui + 1], ii[Ui + 2]];
          ui.push({
            key: ei.join(","),
            pos: ei,
            status: be[ii[Ui + 3]],
            kind: du[ii[Ui + 4]]
          })
        }
        this.markers = ui, this.keys = new Set(ui.map((ii => {
          let {
            key: ui
          } = ii;
          return ui
        }))), this.notify()
      }
      covers(ii) {
        return this.keys.has(ii)
      }
      get() {
        return this.markers
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      bind(ii) {
        let ui = this.refs.get(ii);
        return ui || (ui = ui => {
          const Ui = this.elements.get(ii);
          var ei, Ri;
          Ui && (null === (ei = this.onElement) || void 0 === ei || ei.call(this, Ui, !1));
          ui ? (this.elements.set(ii, ui), null === (Ri = this.onElement) || void 0 === Ri || Ri.call(this, ui, !0)) : (this.elements.delete(ii), this.refs.delete(ii))
        }, this.refs.set(ii, ui)), ui
      }
      onAfterRender(ii, ui, Ui) {
        for (const ei of this.markers) {
          const Ri = this.elements.get(ei.key);
          if (!Ri) continue;
          const Wi = (0, aP.d)(Ri, ii, ui, ei.pos, 1.05, 24);
          Wi && Ui.add(Wi, Ri, .45, !0)
        }
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
    }
    const MP = {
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
    const bP = (0, ei.memo)((function(ii) {
        let {
          status: ui,
          kind: Ui,
          bindRef: ei
        } = ii;
        const {
          t: Ri
        } = (0, XR.H)(), Wi = function(ii, ui) {
          var Ui;
          if ("noFuel" === ii) {
            var ei, Ri;
            const ii = null === (ei = hu[ui]) || void 0 === ei || null === (Ri = ei.fuels) || void 0 === Ri ? void 0 : Ri.find((ii => wu.includes(ii)));
            return null !== ii && void 0 !== ii ? ii : MP.noFuel
          }
          return void 0 !== (null === (Ui = hu[ui]) || void 0 === Ui ? void 0 : Ui.cryoMade) ? "noOutlet" === ii ? "Fluid Pipe" : "noInput" === ii ? "Biomass" : MP[ii] : MP[ii]
        }(ui, Ui);
        return (0, SW.jsxs)("div", {
          className: SR()("Baf2StallMarker", ui),
          ref: ei,
          hidden: !0,
          children: [Wi && (0, SW.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, SW.jsx)(zR.c, {
              itemName: Wi,
              amount: 0
            })
          }), (0, SW.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === ui ? "?" : "!"
          }), (0, SW.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Ri(`buildAFactory2Game:stallTag_${ui}`)
          })]
        })
      })),
      JP = (0, ei.memo)((function(ii) {
        let {
          controller: ui
        } = ii;
        const [Ui, Ri] = (0, ei.useState)((() => ui.get()));
        return (0, ei.useEffect)((() => (Ri(ui.get()), ui.subscribe((() => {
          Ri(ui.get())
        })))), [ui]), (0, SW.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Ui.map((ii => (0, SW.jsx)(bP, {
            status: ii.status,
            kind: ii.kind,
            bindRef: ui.bind(ii.key)
          }, ii.key)))
        })
      })),
      wP = lU.m + 150;
    class BP {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(ii, ui) {
        const Ui = ui - ii;
        null === this.offset || Ui < this.offset ? this.offset = Ui : this.offset = Math.min(Ui, this.offset + .02 * (ui - this.sampledAt)), this.sampledAt = ui
      }
      toLocal(ii) {
        var ui;
        return ii + (null !== (ui = this.offset) && void 0 !== ui ? ui : 0) + wP
      }
    }
    var pP = Ui(65487);
    const LP = 15 * Math.PI / 180,
      CP = Math.SQRT2,
      iD = [4, 2];

    function uD(ii, ui) {
      const Ui = [1 / 0, 1 / 0, 1 / 0],
        ei = [-1 / 0, -1 / 0, -1 / 0];
      for (const Gi of ii)
        for (let ii = 0; ii < 3; ii++) Ui[ii] = Math.min(Ui[ii], Gi[ii]), ei[ii] = Math.max(ei[ii], Gi[ii]);
      const Ri = (Ui[0] + ei[0]) / 2,
        Wi = (Ui[1] + ei[1]) / 2,
        mi = (Ui[2] + ei[2]) / 2;
      let li = 0;
      for (const Gi of ii) li = Math.max(li, Math.hypot(Gi[0] - Ri, Gi[1] - Wi, Gi[2] - mi));
      return {
        x: Ri,
        y: Wi,
        z: mi,
        r: li + ui
      }
    }

    function UD(ii, ui, Ui) {
      const ei = ui.x - ii.x,
        Ri = ui.y - ii.y,
        Wi = ui.z - ii.z,
        mi = Math.sqrt(ei * ei + Ri * Ri + Wi * Wi);
      if (mi <= ui.r + 8) return 1;
      const li = ui.r / mi,
        Gi = Math.sqrt(1 - li * li),
        Ii = Gi < -ii.cosHalf,
        vi = (ei * ii.dx + Ri * ii.dy + Wi * ii.dz) / mi;
      if (!Ii && vi < ii.cosHalf * Gi - ii.sinHalf * li) return 0;
      const Si = Ui * CP * ii.frameMs * ii.pxPerBlock / (mi - ui.r);
      for (let Pi = 0; Pi < iD.length; Pi++)
        if (Si * iD[Pi] <= 1) return iD[Pi];
      return 1
    }

    function eD(ii, ui) {
      return {
        name: ii,
        at: ui,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const RD = [0, 0, 0];

    function WD(ii, ui, Ui) {
      let [, ei, Ri, Wi, mi, li] = ui;
      const Gi = lU.g * (null !== mi && void 0 !== mi ? mi : 1),
        Ii = [];
      for (let Di = 0; Di < ei.length; Di += 3) Ii.push([ei[Di] + .5, ei[Di + 1] + .65, ei[Di + 2] + .5]);
      const vi = [];
      for (let Di = 0; Di < Ii.length - 1; Di++) {
        const [ii, ui] = [Ii[Di], Ii[Di + 1]];
        vi.push([(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2])
      }
      const Si = Ii.slice(1, -1),
        Pi = new Uint8Array(Si.length);
      for (const Di of null !== li && void 0 !== li ? li : []) Pi[Di >> 1] |= 1 & Di ? 2 : 1;
      return {
        island: ii,
        length: Si.length,
        loop: Wi,
        cellsPerMs: Gi,
        edges: vi,
        qE: Si,
        bounds: uD([...vi, ...Si], .3),
        changed: !0,
        culled: !1,
        hide: Pi,
        items: Ri.map((ii => {
          let [ui, ei] = ii;
          return eD(ui, (0, lU.D)(ui, ei, Ui, Gi).at)
        }))
      }
    }

    function mD(ii, ui) {
      const {
        items: Ui
      } = ii;
      if (0 === Ui.length) return;
      const ei = ii.length / ii.cellsPerMs,
        Ri = Math.floor((ui - Ui[0].at) / ei) - 1;
      if (Ri > 0)
        for (const Wi of Ui) Wi.at += Ri * ei
    }

    function lD(ii, ui) {
      const Ui = Math.min(Math.floor(ui), ii.length - 1),
        ei = ii.hide[Ui];
      return 0 !== ei && 0 !== (ei & (ui - Ui < .5 ? 1 : 2))
    }

    function GD(ii, ui) {
      const Ui = Math.min(Math.floor(ui), ii.length - 1),
        ei = ui - Ui,
        Ri = ei < .5,
        Wi = Ri ? ii.edges[Ui] : ii.qE[Ui],
        mi = Ri ? ii.qE[Ui] : ii.edges[Ui + 1],
        li = Ri ? 2 * ei : 2 * ei - 1;
      RD[0] = Wi[0] + (mi[0] - Wi[0]) * li, RD[1] = Wi[1] + (mi[1] - Wi[1]) * li, RD[2] = Wi[2] + (mi[2] - Wi[2]) * li
    }
    const ID = Math.PI / 4;
    class vD {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new BP, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
      onLines(ii) {
        const ui = performance.now();
        this.clock.sample(ii.baf2BeltLinesAt, ui), this.queue(ii.baf2BeltLinesAt, ii, 0, null, null, 0), this.applyDue(ui)
      }
      onMoves(ii) {
        const ui = performance.now(),
          Ui = ii.baf2BeltMovesAt;
        this.clock.sample(Ui, ui);
        for (const [ei, Ri, Wi, mi] of ii.baf2BeltMoveList) null === Ri ? this.queue(Ui - Wi, null, ei, null, null, null !== mi && void 0 !== mi ? mi : 0) : this.queue(Ui - Wi, null, ei, Ri, null !== mi && void 0 !== mi ? mi : null, 0);
        this.applyDue(ui)
      }
      start(ii) {
        this.pool = new pP.e(ii, {
          scale: .3,
          yaw: ID
        }, 64), this.vY(), window.addEventListener("resize", this.vY)
      }
      onAfterRender(ii) {
        const {
          pool: ui
        } = this;
        if (!ui) return;
        const Ui = performance.now(),
          ei = Ui - this.lastRenderAt;
        this.lastRenderAt = Ui, ei < 100 && (this.frameMs += .1 * (ei - this.frameMs));
        const Ri = Ui + this.frameMs;
        this.applyDue(Ri);
        const Wi = ii.cameraPosition,
          mi = ui.follow(Wi);
        this.setView(ii, Wi);
        const li = this.frame++;
        for (let Gi = 0; Gi < this.shown.length; Gi++) {
          const ii = this.shown[Gi],
            Ui = UD(this.view, ii.bounds, ii.cellsPerMs),
            ei = ii.culled && 0 !== Ui;
          if (ii.culled = 0 === Ui, !mi && !ii.changed && !ei && (0 === Ui || (li + Gi) % Ui !== 0)) continue;
          ii.changed = !1, ii.loop && (mD(ii, Ri), (0, lU.y)(ii.items, ii.length, Ri, ii.cellsPerMs));
          let Wi = ii.length;
          for (let li = 0; li < ii.items.length; li++) {
            const Ui = ii.items[li],
              ei = (0, lU.H)(Ui.at, Wi, Ri, ii.cellsPerMs);
            if (Wi = ei - lU.p, lD(ii, ei)) {
              null === Ui.kind || Ui.hidden || (Ui.kind.hide(Ui.slot), Ui.hidden = !0);
              continue
            }
            let Gi = Ui.kind;
            if (null === Gi) {
              if (Gi = ui.kindOf(Ui.name), null === Gi) continue;
              Ui.kind = Gi, Ui.slot = Gi.take(), Ui.hidden = !0, Ui.drawn = NaN
            } else if (ei === Ui.drawn && !Ui.hidden && !mi) continue;
            GD(ii, ei), Gi.write(Ui.slot, RD[0], RD[1], RD[2]), Ui.hidden = !1, Ui.drawn = ei
          }
        }
        ui.commit()
      }
      dispose() {
        var ii;
        window.removeEventListener("resize", this.vY), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (ii = this.pool) || void 0 === ii || ii.dispose(), this.pool = null
      }
      setView(ii, ui) {
        const {
          cameraDir: Ui,
          lastDir: ei
        } = this, Ri = ii.cameraDirection;
        for (let vi = 0; vi < 3; vi++) ei[vi] = Ui[vi], Ui[vi] = Ri[vi];
        const Wi = Ui[0] * ei[0] + Ui[1] * ei[1] + Ui[2] * ei[2],
          mi = Number.isNaN(Wi) ? 0 : Math.acos(Math.min(1, Math.max(-1, Wi))),
          {
            width: li,
            height: Gi
          } = this,
          Ii = ii.tanHalfFovX;
        ! function(ii, ui, Ui, ei, Ri, Wi, mi) {
          let li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          ii.x = ui[0], ii.y = ui[1], ii.z = ui[2], ii.dx = Ui[0], ii.dy = Ui[1], ii.dz = Ui[2];
          const Gi = Math.min(Math.PI, Math.atan(Math.sqrt(ei * ei + Ri * Ri)) + LP + li);
          ii.cosHalf = Math.cos(Gi), ii.sinHalf = Math.sin(Gi), ii.pxPerBlock = Wi / (2 * Ri), ii.frameMs = mi
        }(this.view, ui, Ui, Ii, Ii * Gi / li, Gi * window.devicePixelRatio, this.frameMs, mi)
      }
      queue(ii, ui, Ui, ei, Ri, Wi) {
        const mi = Math.max(this.clock.toLocal(ii), this.lastPendingAt);
        this.lastPendingAt = mi, this.pending.push({
          at: mi,
          lines: ui,
          line: Ui,
          name: ei,
          pos: Ri,
          idx: Wi
        })
      }
      applyDue(ii) {
        const {
          pending: ui
        } = this;
        for (; this.pendingHead < ui.length && ui[this.pendingHead].at <= ii;) {
          const ii = ui[this.pendingHead++];
          if (ii.lines) this.applyLines(ii.lines, ii.at), ii.lines = null;
          else {
            const ui = this.lines.get(ii.line);
            ui && this.applyMove(ui, ii, ii.at)
          }
        }
        this.pendingHead === ui.length ? (ui.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > ui.length && (ui.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(ii, ui) {
        this.clearIsland(ii.baf2BeltIsland);
        for (const Ui of ii.baf2BeltLineList) this.lines.set(Ui[0], WD(ii.baf2BeltIsland, Ui, ui));
        this.shown = [...this.lines.values()]
      }
      applyMove(ii, ui, Ui) {
        let {
          name: ei,
          pos: Ri,
          idx: Wi
        } = ui;
        ii.changed = !0, ii.loop && (mD(ii, Ui), (0, lU.y)(ii.items, ii.length, Ui, ii.cellsPerMs)), null !== ei && null !== Ri ? (0, lU.C)(ii.items, ii.length, eD(ei, Ui), Ri, Ui, ii.cellsPerMs) : null !== ei ? ii.items.push(eD(ei, Ui)) : ii.items.length > Wi && this.release((0, lU.I)(ii.items, ii.length, Ui, ii.cellsPerMs, Wi))
      }
      clearIsland(ii) {
        for (const [ui, Ui] of this.lines)
          if (Ui.island === ii) {
            for (const ii of Ui.items) this.release(ii);
            this.lines.delete(ui)
          }
      }
      release(ii) {
        null !== ii.kind && (ii.kind.release(ii.slot), ii.kind = null, ii.slot = -1, ii.hidden = !0, ii.drawn = NaN)
      }
    }
    var SD = Ui(42352),
      PD = Ui(65490);

    function DD(ii) {
      let {
        depth: ui,
        store: Ui,
        t: Ri
      } = ii;
      const Wi = function(ii) {
        const [ui, Ui] = (0, ei.useState)(ii.lastPlayerY());
        return (0, fI.h)(hR, Ui), (0, ei.useEffect)((() => {
          Ui(ii.lastPlayerY())
        }), [ii]), ui
      }(Ui);
      if (null === Wi) return null;
      const [mi, li] = ui, Gi = Wi > mi ? mi : null !== li && Wi < li ? li : null, Ii = {
        y: GW(Wi),
        target: null === Gi ? "" : GW(Gi)
      };
      return (0, SW.jsx)("span", {
        className: SR()("Baf2QuestDepth", {
          Reached: null === Gi
        }),
        children: Ri(`${cI}${null===Gi?"questDepthReached":"questDepth"}`, Ii)
      })
    }

    function ZD(ii) {
      let {
        also: ui,
        view: Ui,
        t: ei
      } = ii;
      return (0, SW.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, SW.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, SW.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, SW.jsx)("strong", {
            children: ei(`${cI}questAlsoDownHere`)
          }), (0, SW.jsx)("span", {
            className: "Baf2QuestChips",
            children: ui.map((ii => {
              let [ui, Ri, Wi, mi] = ii;
              return (0, SW.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": ei(`${cI}questAlsoItem`, {
                  item: FI(ei, Ui.itemNames[ui], ui),
                  have: String(Ri),
                  need: String(Wi)
                }),
                children: [(0, SW.jsx)(AI, {
                  item: ui
                }), (0, SW.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Ri}/${Wi}`
                }), null !== mi && (0, SW.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: ei(`${cI}questAlsoDepth`, {
                    y: GW(mi)
                  })
                })]
              }, ui)
            }))
          })]
        })]
      })
    }

    function XD(ii) {
      const ui = ii.firstElementChild,
        Ui = ui ? ui.scrollHeight - ui.clientHeight : 0;
      return ii.getBoundingClientRect().height + Math.max(0, Ui)
    }

    function QD(ii, ui) {
      let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (ui.every((ui => ui.bottom <= ii))) return ii;
      let ei = 0;
      for (const {
          bottom: Ri
        }
        of ui) {
        if (Ri > ii + Ui || Ri <= ei) continue;
        ui.some((ii => ii.top < Ri - .5 && ii.bottom > Ri + .5)) || (ei = Ri)
      }
      return ei > 0 ? ei : ii
    }

    function zD(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii;
      const Ui = ii.getBoundingClientRect().top,
        ei = [],
        Ri = document.createTreeWalker(ui, NodeFilter.SHOW_TEXT),
        Wi = document.createRange(),
        mi = ii => {
          ii.height > 0 && ei.push({
            top: ii.top - Ui,
            bottom: ii.bottom - Ui
          })
        };
      for (let Ii = Ri.nextNode(); Ii; Ii = Ri.nextNode()) {
        var li, Gi;
        if (null !== (li = Ii.textContent) && void 0 !== li && li.trim() && (null === (Gi = Ii.parentElement) || void 0 === Gi || !Gi.closest(".Baf2QuestStepMark"))) {
          Wi.selectNodeContents(Ii);
          for (const ii of Wi.getClientRects()) mi(ii)
        }
      }
      for (const Ii of ui.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) mi(Ii.getBoundingClientRect());
      return ei
    }
    var YD = Ui(6713),
      dD = Ui(7200);

    function sD(ii) {
      let {
        expanded: ui,
        inventoryOpen: Ui,
        children: Ri
      } = ii;
      const Wi = (0, ei.useRef)(null);
      return (0, ei.useEffect)((() => {
        const ii = Wi.current,
          ei = null === ii || void 0 === ii ? void 0 : ii.closest(".RightElements"),
          Ri = null === ii || void 0 === ii ? void 0 : ii.firstElementChild;
        if (!ii || !ei || !Ri) return;
        const mi = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          li = `${mi}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, PD.d)(li, [ei, Ri], (() => {
          const Wi = [...document.querySelectorAll(mi)];
          if (0 === Wi.length && !(0, dD.e)()) return;
          const li = ei.getBoundingClientRect(),
            Gi = 0 === Wi.length ? li.top : Math.max(...Wi.map((ii => ii.getBoundingClientRect().bottom))),
            Ii = Ui ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Ii) {
            const ui = parseFloat(getComputedStyle(Ri).marginLeft) + parseFloat(getComputedStyle(Ri).marginRight),
              Ui = li.right - Ii.getBoundingClientRect().right - 8 - ui;
            ii.style.setProperty("--baf2-quest-room", `${Ui}px`), ii.classList.toggle("NoRoom", Ui < 150)
          } else ii.style.removeProperty("--baf2-quest-room"), ii.classList.remove("NoRoom");
          const vi = Gi - li.top + 8,
            Si = function(ii, ui, Ui) {
              const ei = ui.getBoundingClientRect(),
                Ri = ii.getBoundingClientRect(),
                Wi = (0, YD.m)(Ri.left, Ri.right, ei.top + Ui);
              if (null !== Wi && Wi < ei.bottom) return Wi - ei.top;
              return ei.height - (parseFloat(getComputedStyle(ui).paddingBottom) || 0)
            }(ii, ei, vi) - 8,
            Pi = window.innerHeight / 2 - li.top;
          ii.classList.remove("Tight");
          const Di = XD(Ri),
            {
              top: Zi,
              maxHeight: Xi
            } = function(ii, ui, Ui, ei, Ri) {
              const Wi = Math.min(Ui, Math.max(0, ui - ii)),
                mi = Ri ? ii : Math.max(ii, Math.min(ei - Wi / 2, ui - Wi));
              return {
                top: mi,
                maxHeight: Math.max(0, ui - mi)
              }
            }(vi, Si, Di, Pi, (0, vW.b)());
          let Qi = Xi;
          if (!ui && Di > Xi) {
            Qi = Di <= Xi + 8 ? Di : QD(Xi, zD(Ri), 8);
            const ui = Ri.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (ui && zD(Ri, ui).some((ii => ii.bottom > Qi))) {
              ii.classList.add("Tight");
              const ui = XD(Ri);
              Qi = ui <= Xi + 8 ? ui : QD(Xi, zD(Ri), 8)
            }
          }
          ii.style.top = `${Zi}px`, ii.style.maxHeight = `${Qi}px`
        }))
      }), [Ui, ui]), (0, SW.jsx)("div", {
        ref: Wi,
        className: SR()("Baf2QuestHud", {
          Expanded: ui
        }),
        children: Ri
      })
    }

    function OD(ii) {
      let {
        amount: ui,
        t: Ui
      } = ii;
      return (0, SW.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, SW.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, SW.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Ui(`${cI}questStepsDone`, {
            amount: String(ui)
          })
        })]
      })
    }

    function tD(ii) {
      let {
        pulse: ui
      } = ii;
      return 0 === ui ? null : (0, SW.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, ui)
    }

    function TD(ii) {
      var ui;
      let {
        store: Ui
      } = ii;
      const Ri = (0, fI.i)(qR, Ui.get()),
        [Wi, mi] = (0, ei.useState)(!1),
        {
          t: li
        } = (0, XR.H)(),
        Gi = (0, vW.d)(),
        Ii = (0, GR.l)(),
        vi = "inventory" === (0, IR.w)(Ii),
        Si = Ii.length > 0 && !vi;
      if (! function(ii) {
          return null !== ii.name || null !== ii.side
        }(Ri) || Si || "off" === Ri.tutorial) return null;
      const Pi = VR(Ri.rows),
        Di = Pi.filter((ii => ii.done)).length,
        Zi = function(ii, ui) {
          const Ui = fR(ii);
          let ei = 0;
          return ii.filter(((ii, Ri) => !!ii.justFinished || !(ii.done || Ri < Ui || ei > ui) && (ei++, !0)))
        }(Ri.rows, Gi ? 0 : 2),
        Xi = Gi ? Zi : function(ii, ui) {
          const Ui = ui.filter((ii => !ii.justFinished));
          if (Ui.length < 2) return [...ui];
          const ei = ii.indexOf(Ui[0]),
            Ri = ii.indexOf(Ui[Ui.length - 1]),
            Wi = new Set(VR(ii));
          return ii.filter(((ii, Ui) => ui.includes(ii) || ii.done && Wi.has(ii) && Ui > ei && Ui < Ri))
        }(Ri.rows, Zi),
        Qi = Wi ? Ri.rows : Xi,
        zi = Wi || Gi ? [] : function(ii, ui) {
          const Ui = new Array(ui.length + 1).fill(0),
            ei = new Set(VR(ii));
          let Ri = 0;
          for (const Wi of ii) Ri < ui.length && Wi === ui[Ri] ? Ri++ : Wi.done && ei.has(Wi) && Ui[Ri]++;
          return Ui
        }(Ri.rows, Xi),
        Yi = Wi || Xi.length < Ri.rows.length || null !== Ri.reward,
        di = nR(Ri),
        si = di ? li(`${cI}questLineComplete`) : Ri.tier ? JI(li, Ri.tier) : li(`${cI}currentQuest`),
        Oi = function(ii) {
          var ui, Ui;
          if (nR(ii)) return null;
          const ei = null === (ui = ii.chapters) || void 0 === ui ? void 0 : ui.find((ui => {
            let [Ui] = ui;
            return Ui === ii.tier
          }));
          if (!ei) return null;
          const Ri = ei[1].filter((ii => !ii[4]));
          if (0 === Ri.length) return null;
          const Wi = null === (Ui = ii.name) || void 0 === Ui ? void 0 : Ui[0],
            mi = ii => Ri.findIndex((ui => ui[0] === Wi && (!ii || !ui[3]))),
            li = mi(!0),
            Gi = li >= 0 ? li : mi(!1);
          if (Gi >= 0) return [Gi + 1, Ri.length];
          const Ii = Ri.filter((ii => ii[3])).length;
          return [Math.min(Ii + 1, Ri.length), Ri.length]
        }(Ri);
      return (0, SW.jsx)(SD.g, {
        placement: "topRight",
        children: (0, SW.jsx)(sD, {
          expanded: Wi,
          inventoryOpen: vi,
          children: (0, SW.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: oI,
            children: [null !== Ri.name && (0, SW.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, SW.jsx)(tD, {
                pulse: Ri.pulse
              }), (0, SW.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, SW.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [si, Oi && (0, SW.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": li(`${cI}questPlaceLabel`, {
                      n: String(Oi[0]),
                      total: String(Oi[1])
                    }),
                    children: li(`${cI}questPlace`, {
                      n: String(Oi[0]),
                      total: String(Oi[1])
                    })
                  }), Ri.tier && Ri.core && !di && (0, SW.jsx)(wI, {
                    core: Ri.core,
                    t: li
                  })]
                })
              }), (0, SW.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: li(`${cI}${Ri.name[0]}`, xI(Ri.name[1]))
              }), (Pi.length > 1 || Yi) && (0, SW.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Pi.length > 1 && (0, SW.jsx)(BI, {
                  rows: Pi,
                  t: li
                }), Yi && (0, SW.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": Wi,
                  onClick: () => {
                    mi(!Wi)
                  },
                  children: [(0, SW.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: li(`${cI}questStepsToggle`, {
                      done: String(Di),
                      total: String(Pi.length)
                    })
                  }), (0, SW.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: Wi ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, SW.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Qi.map(((ii, ui) => {
                  var Wi;
                  const mi = ii.current && Ri.depth;
                  return (0, SW.jsxs)(ei.Fragment, {
                    children: [(null !== (Wi = zi[ui]) && void 0 !== Wi ? Wi : 0) > 0 && (0, SW.jsx)(OD, {
                      amount: zi[ui],
                      t: li
                    }), (0, SW.jsx)(pI, {
                      row: ii,
                      view: Ri,
                      t: li,
                      extra: mi && (0, SW.jsx)(DD, {
                        depth: mi,
                        store: Ui,
                        t: li
                      })
                    })]
                  }, ii.id)
                })), (null !== (ui = zi[Qi.length]) && void 0 !== ui ? ui : 0) > 0 && (0, SW.jsx)(OD, {
                  amount: zi[Qi.length],
                  t: li
                }), Ri.also.length > 0 && (0, SW.jsx)(ZD, {
                  also: Ri.also,
                  view: Ri,
                  t: li
                })]
              }), Wi && Ri.reward && (0, SW.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [li(`${cI}questReward`), (0, SW.jsx)(AI, {
                  item: Ri.reward
                }), FI(li, Ri.itemNames[Ri.reward], Ri.reward)]
              })]
            }), Ri.side && (0, SW.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [kR(Ri, Date.now()) && (0, SW.jsx)(tD, {
                pulse: Ri.sideCameUpAt
              }), (0, SW.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: li(`${cI}questSide`)
              }), (0, SW.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: li(`${cI}${Ri.side.name[0]}`, xI(Ri.side.name[1]))
              }), (0, SW.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, SW.jsx)(pI, {
                  row: Ri.side.row,
                  view: Ri,
                  t: li
                })
              })]
            })]
          })
        })
      })
    }
    const qD = "baf2ToastView";
    class hD {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = ii, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: ii,
          holdMs: ui
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const ii = this.dropCovered();
          ii && this.show(ii.message, ii.holdMs)
        }), 250));
        const Ui = this.dropCovered();
        null !== Ui && (Ui.holdMs > 0 || "baf2ToastCelebrate" === Ui.message.baf2ToastStyle) && "baf2ToastCelebrate" !== ii.baf2ToastStyle && this.show(Ui.message, Ui.holdMs);
        const ei = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== ii.baf2ToastStyle && ei > 0) return this.pending = {
          message: ii,
          holdMs: ui
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const ii = this.pending;
          this.pending = null, ii && this.present(ii.message, ii.holdMs)
        }), ei));
        this.present(ii, ui)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(ii, ui) {
        this.clearTimers(), this.pending = null;
        const Ui = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: ii.baf2ToastText,
          style: ii.baf2ToastStyle,
          swapped: Ui,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === ii.baf2ToastStyle ? 1500 : ui), this.dS();
        const ei = Math.min(8e3, Math.max(1e3, ii.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), ei)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.dS(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.dS()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const ii = this.covering;
        return this.covering = null, ii
      }
      dS() {
        OR.h.dS(qD, this.view, !0)
      }
    }
    var gD = Ui(96);
    const rD = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function kD(ii) {
      let {
        store: ui
      } = ii;
      const Ui = (0, fI.i)(qD, ui.get()),
        ei = null !== (0, GR.s)(),
        Ri = Ui && (0, SW.jsxs)("div", {
          className: SR()("Baf2Toast", rD[Ui.style], {
            Swapped: Ui.swapped,
            Leaving: Ui.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Ui.style && (0, SW.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, SW.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, SW.jsx)(YR.b, {
              text: Ui.text
            })
          })]
        }, Ui.id);
      return ei ? (0, gD.createPortal)((0, SW.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Ri
      }), document.body) : (0, SW.jsx)(SD.g, {
        children: Ri
      })
    }
    const jD = "baf2AreaView";
    class nD {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(ii, ui) {
        ui && function(ii) {
          return "home" === ii.baf2AreaPlace && void 0 !== ii.baf2AreaNameText
        }(ii) ? this.held = ii : this.show(ii)
      }
      release() {
        const ii = this.held;
        null !== ii && this.show(ii)
      }
      show(ii) {
        this.clearTimer(), this.held = null;
        const ui = void 0 === ii.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: ii,
          ms: ui
        }, this.dS(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.dS()
        }), ui)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      dS() {
        OR.h.dS(jD, this.view, !0)
      }
    }

    function VD(ii) {
      var ui;
      let {
        store: Ui
      } = ii;
      const {
        t: ei
      } = (0, XR.H)(), Ri = (0, fI.i)(jD, Ui.get());
      if (!Ri) return null;
      const {
        area: Wi
      } = Ri, mi = Wi.baf2AreaResetMinutes;
      return (0, SW.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": Wi.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Ri.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, SW.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), Wi.baf2AreaHeading && (0, SW.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: ei(Wi.baf2AreaHeading)
        }), (0, SW.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (ui = Wi.baf2AreaNameText) && void 0 !== ui ? ui : ei(Wi.baf2AreaName)
        }), Wi.baf2AreaNote && (0, SW.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: ei(Wi.baf2AreaNote)
        }), void 0 !== mi && (0, SW.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: ei("buildAFactory2Game:areaWildsReset", {
            time: IW(ei, 60 * mi)
          })
        })]
      }, Ri.id)
    }
    const HD = "baf2GearGauge";
    class ED {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      GP(ii) {
        var ui;
        if (this.clearLinger(), null === ii.gearPowerKind) return void this.set(null);
        const Ui = "jetpack" === ii.gearPowerKind && (ei = ii.gearChargeState, Ri = ii.gearCharge, "flying" === ei || "charging" === ei || "outOfCharge" === ei || "ceiling" === ei || "offPlot" === ei || "noPower" === ei && Ri <= 0);
        var ei, Ri;
        const Wi = !0 === (null === (ui = this.view) || void 0 === ui ? void 0 : ui.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          mi = Ui || "jetpack" === ii.gearPowerKind && Wi;
        this.set({
          gauge: ii,
          jetShown: mi
        }), mi && !Ui && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(ii) {
        this.view = ii, OR.h.dS(HD, ii, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const fD = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function ND(ii) {
      let {
        store: ui
      } = ii;
      const Ui = (0, fI.i)(HD, ui.get());
      return Ui ? "jetpack" === Ui.gauge.gearPowerKind ? (0, SW.jsx)(yD, {
        view: Ui
      }) : (0, SW.jsx)(KD, {
        gauge: Ui.gauge
      }) : null
    }

    function yD(ii) {
      let {
        view: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), {
        gauge: ei
      } = ui, Ri = ei.gearChargeMax > 0 ? Math.max(0, Math.min(1, ei.gearCharge / ei.gearChargeMax)) : 0, Wi = fD[ei.gearChargeState], mi = Wi ? Ui(Wi) : null;
      return (0, SW.jsxs)("div", {
        className: SR()("Baf2JetArc", {
          Shown: ui.jetShown,
          Low: Ri < .2,
          Warm: Ri >= .2 && Ri < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Ri)
        },
        "aria-hidden": !ui.jetShown,
        children: [(0, SW.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, SW.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: cD,
            pathLength: 100
          }), (0, SW.jsx)("path", {
            className: "Baf2JetArcFill",
            d: cD,
            pathLength: 100
          })]
        }), (0, SW.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Ri), "%"]
        }), mi && (0, SW.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: mi
        })]
      })
    }

    function KD(ii) {
      let {
        gauge: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), ei = function(ii, ui) {
        switch (ui.gearPowerKind) {
          case "skyPack":
            return ii("buildAFactory2Game:gearSkyPack", {
              charge: ui.gearCharge,
              max: ui.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return ii("buildAFactory2Game:gearIslandDraw", {
              power: mu(ui.gearIslandPower),
              cost: mu(ui.gearCostPerUse)
            });
          case "barrier":
            return ii("buildAFactory2Game:gearBarrier", {
              shield: Math.round(ui.gearCharge),
              max: ui.gearChargeMax,
              power: mu(ui.gearIslandPower)
            });
          default:
            return null
        }
      }(Ui, ui);
      return null === ei ? null : (0, SW.jsx)(SD.g, {
        children: (0, SW.jsx)("div", {
          className: SR()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === ui.gearChargeState || "outOfCharge" === ui.gearChargeState
          }),
          role: "status",
          children: ei
        })
      })
    }
    const cD = (() => {
      const ii = ii => {
        const ui = ii * Math.PI / 180;
        return `${(40*Math.cos(ui)).toFixed(2)} ${(40*Math.sin(ui)).toFixed(2)}`
      };
      return `M ${ii(160)} A 40 40 0 1 1 ${ii(380)}`
    })();
    class oD {
      constructor(ii) {
        this.onElement = ii, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      GP(ii) {
        let ui = ii.baf2LabelsReset || ii.baf2LabelsIsland !== this.island;
        ui && (this.labels.clear(), this.island = ii.baf2LabelsIsland);
        for (const [Ui, ei, Ri, Wi, mi] of ii.baf2LabelsList) {
          const ii = `${Ui},${ei},${Ri}`,
            li = this.labels.get(ii);
          null === Wi ? ui = this.labels.delete(ii) || ui : li && li.item === Wi && (li.count === mi || li.count >= 0 && mi >= 0) ? li.count !== mi && (li.count = mi, this.writeCount(ii, mi)) : (this.labels.set(ii, {
            key: ii,
            pos: [Ui, ei, Ri],
            item: Wi,
            count: mi
          }), this.writeCount(ii, mi), ui = !0)
        }
        if (this.changes++, ui) {
          this.snapshot = [...this.labels.values()];
          for (const ii of this.listeners) ii()
        }
      }
      bindCount(ii) {
        const ui = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${ii}`;
        let Ui = this.countRefs.get(ui);
        return Ui || (Ui = Ui => {
          var ei, Ri;
          Ui ? (this.countElements.set(ui, Ui), this.writeCount(ii, null !== (ei = null === (Ri = this.labels.get(ii)) || void 0 === Ri ? void 0 : Ri.count) && void 0 !== ei ? ei : -1)) : (this.countElements.delete(ui), this.countRefs.delete(ui))
        }, this.countRefs.set(ui, Ui)), Ui
      }
      setCountWords(ii) {
        this.countWords = ii;
        for (const [ui, Ui] of this.labels) this.writePart(`words|${ui}`, ii(Ui.count), Ui.count)
      }
      writeCount(ii, ui) {
        this.writePart(`bare|${ii}`, lW(ui), ui), this.countElements.has(`words|${ii}`) && this.writePart(`words|${ii}`, this.countWords(ui), ui)
      }
      writePart(ii, ui, Ui) {
        const ei = this.countElements.get(ii);
        if (!ei || Ui < 0) return;
        const Ri = ei.firstChild;
        Ri && 3 === Ri.nodeType && !Ri.nextSibling ? Ri.nodeValue !== ui && (Ri.nodeValue = ui) : ei.textContent !== ui && (ei.textContent = ui)
      }
      list() {
        return this.snapshot
      }
      at(ii) {
        return this.labels.get(`${ii[0]},${ii[1]},${ii[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      bind(ii) {
        let ui = this.refs.get(ii);
        return ui || (ui = ui => {
          const Ui = this.elements.get(ii);
          var ei, Ri;
          Ui && (null === (ei = this.onElement) || void 0 === ei || ei.call(this, Ui, !1));
          ui ? (this.elements.set(ii, ui), null === (Ri = this.onElement) || void 0 === Ri || Ri.call(this, ui, !0)) : (this.elements.delete(ii), this.refs.delete(ii))
        }, this.refs.set(ii, ui)), ui
      }
      onAfterRender(ii, ui, Ui, ei) {
        for (const Ri of this.snapshot) {
          const Wi = this.elements.get(Ri.key);
          if (!Wi) continue;
          if (ei(Ri.key)) {
            (0, yP.c)(Wi, !0);
            continue
          }
          const mi = (0, aP.d)(Wi, ii, ui, Ri.pos, 1.1, 24);
          mi && Ui.add(mi, Wi, 0, !1)
        }
      }
    }
    const FD = (0, ei.memo)((function(ii) {
        let {
          item: ui
        } = ii;
        return (0, SW.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, SW.jsx)(zR.c, {
            itemName: ui,
            amount: 0
          })
        })
      })),
      xD = (0, ei.memo)((function(ii) {
        let {
          label: ui,
          bindRef: Ui,
          countRef: ei,
          wordsRef: Ri
        } = ii;
        return (0, SW.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Ui,
          hidden: !0,
          children: [(0, SW.jsx)(FD, {
            item: ui.item
          }), ui.count >= 0 && (0, SW.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, SW.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Ri
            }), (0, SW.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: ei
            })]
          })]
        })
      })),
      aD = (0, ei.memo)((function(ii) {
        let {
          store: ui
        } = ii;
        const {
          t: Ui
        } = (0, XR.H)(), [Ri, Wi] = (0, ei.useState)((() => ui.list()));
        return (0, ei.useEffect)((() => (Wi(ui.list()), ui.subscribe((() => {
          Wi(ui.list())
        })))), [ui]), (0, ei.useEffect)((() => {
          ui.setCountWords((ii => Ui("buildAFactory2Game:labelSiloCount", {
            count: lW(ii)
          })))
        }), [ui, Ui]), (0, SW.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Ri.map((ii => -2 === ii.count ? null : (0, SW.jsx)(xD, {
            label: ii,
            bindRef: ui.bind(ii.key),
            countRef: ui.bindCount(ii.key),
            wordsRef: ui.bindCount(ii.key, "words")
          }, ii.key)))
        })
      })),
      AD = {
        read: () => !0,
        write: () => {}
      };

    function MD(ii) {
      return `${ii[0]},${ii[1]},${ii[2]}`
    }

    function bD(ii) {
      let [ui, Ui, ei, Ri, Wi, mi, li, Gi, Ii, vi, Si, Pi] = ii;
      const Di = void 0 === Si || void 0 === Pi ? function(ii) {
        return [Math.floor((ii - 1) / 2), 0]
      }(Wi) : [Si, Pi];
      return {
        kind: 0 === Gi ? "reactor" : "battery",
        box: EU([ui, Ui, ei], Ri, Wi, mi, li, Di),
        formed: 1 === Ii,
        level: vi
      }
    }
    class JD {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AD;
        this.guideSetting = ii, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = ii.read()
      }
      GP(ii) {
        var ui;
        const Ui = new Map;
        for (const ei of ii.baf2RxPlanList) {
          const ii = bD(ei);
          Ui.set(MD(ii.box.ctrl), ii)
        }
        this.plans = Ui, this.layouts = new Map((null !== (ui = ii.baf2RxLayouts) && void 0 !== ui ? ui : []).map((ii => {
          let [ui, Ui, ei, Ri] = ii;
          return [MD([ui, Ui, ei]), Ri]
        }))), this.predicted.clear(), ii.baf2RxFormedAt && (this.formed = {
          ctrl: ii.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const ei of [...this.startersOff]) {
          const ii = Ui.get(ei);
          ii && !ii.formed || this.startersOff.delete(ei)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((ii => this.planByKey(ii)))
      }
      planAt(ii) {
        return this.planByKey(MD(ii))
      }
      predictSize(ii, ui) {
        this.predicted.set(MD(ii), ui), this.changed()
      }
      unpredict(ii) {
        this.predicted.delete(MD(ii)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(ii) {
        var ui;
        const Ui = MD(ii);
        return this.predicted.has(Ui) ? null : null !== (ui = this.layouts.get(Ui)) && void 0 !== ui ? ui : null
      }
      showsStarter(ii) {
        return !this.startersOff.has(MD(ii))
      }
      setStarter(ii, ui) {
        const Ui = MD(ii);
        ui ? this.startersOff.delete(Ui) : this.startersOff.add(Ui), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(ii) {
        this.guide = ii, this.guideSetting.write(ii), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(ii) {
        const ui = this.plans.get(ii);
        if (!ui) return null;
        const Ui = this.predicted.get(ii);
        return Ui ? {
          ...ui,
          box: NU(ui.box, ui.kind, Ui[0], Ui[1], Ui[2])
        } : ui
      }
      changed() {
        this.version++;
        for (const ii of this.listeners) ii()
      }
    }
    var wD = Ui(914),
      BD = Ui(65270);

    function pD(ii, ui) {
      const Ui = ii.w - 2,
        ei = ii.d - 2;
      return 1 === function(ii, ui, Ui, ei) {
        const [Ri, Wi, mi] = ii;
        if (Number(Ri <= 2) + Number(Wi <= 2) + Number(mi <= 2) >= 2) return function(ii, ui, Ui) {
          return (ii + ui + Ui) % 2 === 0 ? 1 : 3
        }(ui, Ui, ei);
        const [li, Gi] = Ri >= Wi && Ri >= mi ? [Ui, ei] : Wi >= mi ? [ui, ei] : [ui, Ui];
        return li % 2 === 0 && Gi % 2 === 0 ? 1 : 3
      }([Ui, ii.h - 2, ei], ui % Ui, Math.floor(ui / (Ui * ei)), Math.floor(ui / Ui) % ei) ? "rod" : "channel"
    }

    function LD(ii, ui, Ui) {
      if ("reactor" !== ii.kind || ii.formed || !ui) return !1;
      const ei = cU(ii.box);
      for (let Ri = 0; Ri < ei; Ri++) {
        const ii = Ui(Ri);
        if (null !== ii && OU(ii)) return !1
      }
      return !0
    }

    function CD(ii, ui, Ui, ei, Ri) {
      var Wi;
      let mi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const li = MU(ii.box, ui),
        Gi = BU(ii.kind, li, Ui);
      if ("wrong" === Gi || "blocked" === Gi) return "wrong";
      if (!Ri) return null;
      if ("inside" === li && "reactor" === ii.kind && "Air" === tU(Ui)) {
        if (null !== mi) {
          var Ii;
          const Ui = HS[ES(mi, bU(ii.box, ui))];
          return Ui && null !== (Ii = lG(Ui)) && void 0 !== Ii ? Ii : null
        }
        if (ei) return pD(ii.box, bU(ii.box, ui))
      }
      if ("missing" !== Gi) return null;
      const vi = pU(ii.kind, li);
      return null === vi ? null : null !== (Wi = lG(vi)) && void 0 !== Wi ? Wi : null
    }
    const iZ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function uZ(ii, ui, Ui) {
      const ei = Ui => {
        const ei = ui(aU(ii.box, Ui));
        return null !== ei && function(ii, ui) {
          return "reactor" !== ii.kind || ui !== FU(ii.box) && "inside" !== MU(ii.box, ui)
        }(ii, Ui) && "ok" !== BU(ii.kind, MU(ii.box, Ui), ei)
      };
      if (Ui) {
        const Wi = AU(ii.box, [Math.floor(Ui[0]), Math.floor(Ui[1]), Math.floor(Ui[2])]);
        if (Wi >= 0 && (ei(Wi) || (Ri = Wi, "reactor" === ii.kind && "inside" === MU(ii.box, Ri) && "Air" === ui(aU(ii.box, Ri))))) return Wi
      }
      var Ri;
      const Wi = cU(ii.box);
      for (let mi = 0; mi < Wi; mi++)
        if (ei(mi)) return mi;
      return -1
    }

    function UZ(ii, ui) {
      return Math.floor(ui / (ii.w * ii.d))
    }

    function eZ(ii, ui, Ui) {
      return Ui >= 0 && UZ(ii, ui) > UZ(ii, Ui)
    }

    function RZ(ii, ui) {
      return ui >= 0 && ii.h >= 3 && UZ(ii, ui) === ii.h - 1
    }

    function WZ(ii) {
      const ui = tU(ii);
      return ui === vU || "Collider" === ui || "Laser" === ui || ui.startsWith("_Collider ")
    }

    function mZ(ii, ui, Ui, ei) {
      if (ei(ii)) return null;
      if (!iZ.every((ui => {
          let [ei, Ri, Wi] = ui;
          const mi = Ui([ii[0] + ei, ii[1] + Ri, ii[2] + Wi]);
          return null !== mi && !jU("reactor", mi) && "reactor" !== TU(mi)
        }))) return null;
      const Ri = nU("reactor").min,
        Wi = EU([ii[0], ii[1], ii[2]], function(ii, ui) {
          const Ui = ui[0] - (ii[0] + .5),
            ei = ui[2] - (ii[2] + .5);
          return Math.abs(Ui) >= Math.abs(ei) ? Ui >= 0 ? 2 : 4 : ei >= 0 ? 1 : 3
        }(ii, ui), Ri, Ri, Ri, fU("reactor", Ri)),
        mi = FU(Wi);
      let li = !0;
      for (let Gi = 0; Gi < cU(Wi) && li; Gi++) {
        if (Gi === mi) continue;
        const ii = aU(Wi, Gi),
          ui = Ui(ii);
        li = !ei(ii) && (null === ui || !WZ(ui))
      }
      return {
        box: Wi,
        fits: li
      }
    }
    const lZ = mG,
      GZ = "baf2Goal",
      IZ = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      vZ = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      SZ = .4;

    function PZ(ii, ui) {
      let [Ui, ei, Ri] = ii;
      const Wi = (0, BD.s)([Ui - .02, ei - .02, Ri - .02], [Ui + 1.02, ei + 1.02, Ri + 1.02], .07);
      return ui && (Wi.push([
        [Ui + .5, ei + 1 + .7, Ri + .5],
        [.08, 1.4, .08]
      ]), Wi.push([
        [Ui + .5, ei + 1 + 1.4 + .2, Ri + .5],
        [SZ, SZ, SZ]
      ])), Wi
    }

    function DZ(ii, ui) {
      let [Ui, ei, Ri] = ui;
      return ii.isBlockInLoadedChunk(Ui, ei, Ri) ? ii.blockIdToBlockName(ii.getBlockId(Ui, ei, Ri)) : null
    }
    let ZZ = null;
    const XZ = new Set;
    let QZ = null;

    function zZ(ii) {
      ZZ = ii;
      for (const ui of XZ) ui(ii)
    }
    class YZ {
      constructor(ii) {
        var ui;
        this.plans = ii, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (ui = ii => {
          var ui, Ui;
          this.setGoal(null !== (ui = null === ii || void 0 === ii ? void 0 : ii.goal) && void 0 !== ui ? ui : null, null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.startsBattery) && void 0 !== Ui && Ui)
        }, QZ ??= [OR.h.subscribe("setDirectionArrow", (ii => {
          let {
            id: ui,
            position: Ui,
            text: ei
          } = ii;
          ui === GZ && zZ({
            goal: [Math.floor(Ui[0]), Math.floor(Ui[1]), Math.floor(Ui[2])],
            startsBattery: JSON.stringify(null !== ei && void 0 !== ei ? ei : null).includes("arrowStartBattery")
          })
        })), OR.h.subscribe("clearDirectionArrow", (ii => {
          let {
            id: ui
          } = ii;
          null !== ui && ui !== GZ || zZ(null)
        }))], XZ.add(ui), ui(ZZ), () => {
          XZ.delete(ui)
        })
      }
      onAfterRender(ii, ui) {
        const Ui = performance.now();
        if (this.cues.length > 0) {
          const ui = .55 + .45 * Math.sin(Ui / 1100 * Math.PI * 2);
          for (const Ui of this.cues) ii.setGameMesh(Ui, {
            visibility: ui
          })
        }
        if (Ui - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ui;
        const ei = this.plans.all().filter((ii => {
            const [Ui, ei, Ri] = ii.box.ctrl;
            return (!ii.formed || null !== this.plans.layoutOf(ii.box.ctrl)) && (Ui - ui[0]) ** 2 + (ei - ui[1]) ** 2 + (Ri - ui[2]) ** 2 <= 2304
          })),
          Ri = function(ii, ui) {
            const Ui = wD.e.HS,
              ei = new Map;
            for (const Wi of ui) {
              const ui = aU(Wi.box, 0),
                mi = aU(Wi.box, cU(Wi.box) - 1),
                li = [Math.min(ui[0], mi[0]), Math.min(ui[1], mi[1]), Math.min(ui[2], mi[2])].map((ii => Math.floor(ii / Ui))),
                Gi = [Math.max(ui[0], mi[0]), Math.max(ui[1], mi[1]), Math.max(ui[2], mi[2])].map((ii => Math.floor(ii / Ui)));
              for (let Ui = li[0]; Ui <= Gi[0]; Ui++)
                for (let ui = li[1]; ui <= Gi[1]; ui++)
                  for (let Wi = li[2]; Wi <= Gi[2]; Wi++) {
                    var Ri;
                    ei.set(`${Ui},${ui},${Wi}`, null !== (Ri = ii.getChunkVersion(Ui, ui, Wi)) && void 0 !== Ri ? Ri : -1)
                  }
            }
            return ei
          }(ii, ei);
        this.plans.getVersion() === this.storeVersion && (function(ii, ui) {
          if (ii.size !== ui.size) return !1;
          for (const [Ui, ei] of ii)
            if (ui.get(Ui) !== ei) return !1;
          return !0
        }(Ri, this.chunkVersions) || Ui - this.lastRescanMs < 600) || (this.lastRescanMs = Ui, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Ri, this.redraw(ii, ei))
      }
      dispose(ii) {
        this.unwatch(), ZZ = null, this.clearMeshes(ii), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(ii, ui) {
        var Ui;
        (null === ii || void 0 === ii ? void 0 : ii.join()) === (null === (Ui = this.goal) || void 0 === Ui ? void 0 : Ui.join()) && ui === this.startsBattery || (this.goal = ii, this.startsBattery = ui, this.storeVersion = -1)
      }
      redraw(ii, ui) {
        const Ui = ui => DZ(ii, ui),
          ei = new Map,
          Ri = [],
          Wi = this.plans.guideOn();
        for (const Ii of ui) {
          const ii = Wi && LD(Ii, this.plans.showsStarter(Ii.box.ctrl), (ii => Ui(aU(Ii.box, ii)))),
            ui = "reactor" === Ii.kind ? this.plans.layoutOf(Ii.box.ctrl) : null,
            mi = Wi && !Ii.formed ? uZ(Ii, Ui, this.goal) : -1;
          mi >= 0 && Ri.push([aU(Ii.box, mi), RZ(Ii.box, mi)]);
          const li = cU(Ii.box);
          for (let Ri = 0; Ri < li; Ri++) {
            const li = aU(Ii.box, Ri),
              Gi = Ui(li),
              vi = null === Gi ? null : CD(Ii, Ri, Gi, ii, Wi, ui);
            if (null !== vi) {
              const ii = "wrong" !== vi && eZ(Ii.box, Ri, mi),
                ui = ii ? `${vi}Dim` : vi;
              let Ui = ei.get(ui);
              Ui || (Ui = {
                draw: {
                  ghost: vi,
                  dim: ii
                },
                list: []
              }, ei.set(ui, Ui)), Ui.list.push(li)
            }
          }
        }
        if (Wi && this.startsBattery && this.goal) {
          const [ii, ui, Ri] = this.goal, Wi = [];
          for (const [ei, mi, li] of IZ) {
            const Gi = [ii + ei, ui + mi, Ri + li];
            "Air" === Ui(Gi) && Wi.push(Gi)
          }
          if (Wi.length > 0) {
            var mi;
            const ii = null !== (mi = ei.get("cell")) && void 0 !== mi ? mi : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            ii.list.push(...Wi), ei.set("cell", ii)
          }
        }
        const li = [...ei.keys()].sort(),
          Gi = [...li.map((ii => `${ii}:${ei.get(ii).list.join(";")}`)), `cue:${Ri.join(";")}`].join("|");
        if (Gi !== this.shownKey) {
          this.shownKey = Gi, this.clearMeshes(ii);
          for (const ui of li) {
            const {
              draw: Ui,
              list: Ri
            } = ei.get(ui);
            this.meshes.push(this.build(ii, Ui, Ri))
          }
          for (const [ui, Ui] of Ri) this.cues.push((0, BD.m)(ii, PZ(ui, Ui), vZ))
        }
      }
      build(ii, ui, Ui) {
        let {
          ghost: ei,
          dim: Ri
        } = ui;
        const {
          size: Wi,
          colour: mi,
          alpha: li
        } = lZ[ei], Gi = Ui[0], Ii = [], vi = [];
        for (const [Si, Pi, Di] of Ui)(0, BD.h)(Ii, vi, [Si - Gi[0] + .5, Pi - Gi[1] + .5, Di - Gi[2] + .5], [Wi, Wi, Wi]);
        return ii.createGameMesh({
          positions: Ii,
          indices: vi
        }, {
          rgb: mi,
          alpha: li * (Ri ? .3 : 1)
        }, Gi)
      }
      clearMeshes(ii) {
        for (const ui of [...this.meshes, ...this.cues]) ii.disposeGameMesh(ui);
        this.meshes = [], this.cues = []
      }
    }
    const dZ = [.56, .83, 1],
      sZ = [1, .3, .25];
    class OZ {
      constructor(ii) {
        this.plans = ii, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ii, ui, Ui) {
        var ei;
        const Ri = performance.now();
        if (Ri - this.lastCheckMs < 150) return;
        this.lastCheckMs = Ri;
        const Wi = ui => DZ(ii, ui),
          mi = null === (ei = ii.jK(ui)) || void 0 === ei ? void 0 : ei.name,
          li = mi && "Reactor Frame" === tU(mi) ? ii.getTargetedBlock() : null,
          Gi = li ? [li.OE[0], li.OE[1], li.OE[2]] : null,
          Ii = null !== Gi && "Air" === Wi(Gi) && Gi.every(((ii, ui) => Math.abs(ii + .5 - Ui[ui]) <= 8)) ? mZ(Gi, Ui, Wi, (ii => this.inPlan(ii))) : null,
          vi = Ii ? `${Ii.box.ctrl.join()}|${Ii.box.rot}|${Ii.fits}` : "";
        vi !== this.shownKey && this.show(ii, vi, Ii)
      }
      dispose(ii) {
        this.clear(ii), this.shownKey = ""
      }
      inPlan(ii) {
        return this.plans.all().some((ui => AU(ui.box, ii) >= 0))
      }
      show(ii, ui, Ui) {
        if (this.clear(ii), this.shownKey = ui, !Ui) return;
        const {
          box: ei,
          fits: Ri
        } = Ui, Wi = Ri ? dZ : sZ, {
          lo: mi,
          hi: li
        } = DG(ei);
        this.meshes.push((0, BD.m)(ii, (0, BD.s)(mi, li, .05), {
          rgb: Wi,
          alpha: 1
        }));
        const Gi = [],
          Ii = aU(ei, 0)[1];
        for (let vi = 0; vi < ei.w * ei.d; vi++) {
          const [ii, , ui] = aU(ei, vi);
          Gi.push([
            [ii + .5, Ii + .02 + .01, ui + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, BD.m)(ii, Gi, {
          rgb: Wi,
          alpha: .25
        }))
      }
      clear(ii) {
        for (const ui of this.meshes) ii.disposeGameMesh(ui);
        this.meshes = []
      }
    }
    const tZ = "buildAFactory2Game:";

    function TZ(ii, ui, Ui) {
      const ei = ii => {
          const [Ui, ei, Ri] = ii.box.ctrl;
          return Ui === ui[0] && ei === ui[1] && Ri === ui[2]
        },
        Ri = ii.find((ii => ei(ii) || AU(ii.box, ui) >= 0));
      if (!Ri) return null;
      const Wi = function(ii, ui, Ui) {
        const {
          w: ei,
          h: Ri,
          d: Wi
        } = ii.box, mi = "reactor" === ii.kind ? `${tZ}rxTitle` : `${tZ}batTitle`;
        if (ii.formed) return {
          key: `${tZ}lookPlanFormed`,
          kindKey: mi,
          w: ei,
          h: Ri,
          d: Wi,
          count: 0
        };
        let li = 0,
          Gi = 0;
        for (let vi = 0; vi < cU(ii.box); vi++) {
          const ui = Ui(aU(ii.box, vi)),
            ei = null === ui ? "ok" : BU(ii.kind, MU(ii.box, vi), ui);
          li += "missing" === ei ? 1 : 0, Gi += "wrong" === ei || "blocked" === ei ? 1 : 0
        }
        const Ii = function(ii, ui, Ui) {
          if (ui < 0 || null === Ui) return;
          const ei = MU(ii.box, ui),
            Ri = BU(ii.kind, ei, Ui);
          return "blocked" === Ri ? `${tZ}lookWhy_blocked` : "wrong" === Ri ? "ctrl" === ei ? `${tZ}lookWhy_ctrl` : `${tZ}lookWhy_reactor_${ei}` : void 0
        }(ii, AU(ii.box, ui), Ui([ui[0], ui[1], ui[2]]));
        if (li > 0) return {
          key: `${tZ}lookPlanToBuild`,
          kindKey: mi,
          w: ei,
          h: Ri,
          d: Wi,
          count: li,
          why: Ii
        };
        if (Gi > 0) return {
          key: `${tZ}lookPlanTakeOut`,
          kindKey: mi,
          w: ei,
          h: Ri,
          d: Wi,
          count: Gi,
          why: Ii
        };
        return {
          key: "reactor" === ii.kind ? `${tZ}lookPlanNoRods` : `${tZ}lookPlanDone`,
          kindKey: mi,
          w: ei,
          h: Ri,
          d: Wi,
          count: 0
        }
      }(Ri, ui, Ui);
      return "reactor" === Ri.kind && ei(Ri) ? {
        ...Wi,
        ctrl: !0
      } : Wi
    }

    function qZ(ii, ui) {
      return ii === ui || null !== ii && null !== ui && ii.key === ui.key && ii.kindKey === ui.kindKey && ii.w === ui.w && ii.h === ui.h && ii.d === ui.d && ii.count === ui.count && ii.why === ui.why && ii.ctrl === ui.ctrl
    }

    function hZ() {
      return performance.now()
    }
    class gZ {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hZ;
        this.now = ii, this.sentAt = void 0, this.sentAt = ii()
      }
      answered() {
        return this.age() > TR.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class rZ {
      constructor() {
        this.echoes = []
      }
      add(ii) {
        this.echoes = this.echoes.filter((ii => !ii.answered())), this.echoes.push(ii)
      }
      answered() {
        var ii, ui;
        return null === (ii = null === (ui = this.echoes.at(-1)) || void 0 === ui ? void 0 : ui.answered()) || void 0 === ii || ii
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((ii => ii.answered()))
      }
      age() {
        var ii, ui;
        return null !== (ii = null === (ui = this.echoes.at(-1)) || void 0 === ui ? void 0 : ui.age()) && void 0 !== ii ? ii : null
      }
      clear() {
        this.echoes = []
      }
    }
    class kZ {
      constructor(ii) {
        this.send = ii, this.value = null, this.sent = null, this.echoes = new rZ, this.down = !1, this.timer = null
      }
      shown(ii) {
        return null === this.value ? ii : this.down || this.value !== this.sent ? this.value : ii === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), ii) : this.value
      }
      pendingFor(ii) {
        return null !== this.value && this.value === this.sent && ii !== this.value ? this.echoes.age() : null
      }
      assume(ii, ui) {
        this.disarm(), this.down = !1, this.value = ii, this.sent = ii, this.echoes.clear(), this.echoes.add(ui)
      }
      press() {
        this.down = !0
      }
      drag(ii) {
        this.value = ii, this.arm(this.down ? 1e3 : 400)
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
      arm(ii) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), ii)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class jZ {
      constructor() {
        this.pending = new Map
      }
      set(ii, ui, Ui) {
        var ei;
        const Ri = null !== (ei = this.pending.get(ii)) && void 0 !== ei ? ei : {
          on: ui,
          echoes: new rZ
        };
        Ri.on = ui, Ri.echoes.add(Ui), this.pending.set(ii, Ri)
      }
      shown(ii) {
        let ui = ii;
        for (const [Ui, {
            on: ei,
            echoes: Ri
          }] of this.pending) 0 !== (ii & Ui) === ei && Ri.agreeCounts() || Ri.answered() ? this.pending.delete(Ui) : ui = ei ? ui | Ui : ui & ~Ui;
        return ui
      }
      pendingMask() {
        let ii = 0;
        for (const ui of this.pending.keys()) ii |= ui;
        return ii
      }
      pendingFor(ii) {
        let ui = null;
        for (const [ei, {
            on: Ri,
            echoes: Wi
          }] of this.pending) {
          if (void 0 !== ii && 0 !== (ii & ei) === Ri) continue;
          const mi = Wi.age();
          var Ui;
          if (null !== mi) ui = Math.max(null !== (Ui = ui) && void 0 !== Ui ? Ui : 0, mi)
        }
        return ui
      }
      clear() {
        this.pending.clear()
      }
    }
    class nZ {
      constructor() {
        this.dims = null, this.echoes = new rZ, this.unmet = null
      }
      shown(ii) {
        var ui;
        return this.dims && (VZ(this.dims, ii) && this.echoes.agreeCounts() || this.echoes.answered()) && (VZ(this.dims, ii) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (ui = this.dims) && void 0 !== ui ? ui : ii
      }
      takeUnmet() {
        const ii = this.unmet;
        return this.unmet = null, ii
      }
      set(ii, ui) {
        this.dims = ii, this.echoes.add(ui)
      }
      pendingFor(ii) {
        return null === this.dims || ii && VZ(this.dims, ii) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function VZ(ii, ui) {
      return ii[0] === ui[0] && ii[1] === ui[1] && ii[2] === ui[2]
    }
    class HZ {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hZ;
        this.now = ii, this.taps = new Map
      }
      tap(ii, ui, Ui) {
        return !this.busy(ii) && (this.taps.set(ii, {
          at: this.now(),
          done: ui
        }), Ui(), !0)
      }
      settle(ii) {
        for (const [ui, Ui] of [...this.taps]) Ui.done(ii) && this.taps.delete(ui)
      }
      busy(ii) {
        const ui = this.taps.get(ii);
        return !!ui && (!(this.now() - ui.at >= TR.d) || (this.taps.delete(ii), !1))
      }
      busyIds() {
        const ii = new Set;
        for (const ui of [...this.taps.keys()]) this.busy(ui) && ii.add(ui);
        return ii
      }
      clear() {
        this.taps.clear()
      }
    }

    function EZ() {
      return performance.now()
    }

    function fZ(ii) {
      const ui = ii.baf2RxNeed.map((ii => {
        let [ui, Ui] = ii;
        return [ui, Ui]
      }));
      return JSON.stringify([ii.baf2RxFormed, ui, ii.baf2RxBad, ii.baf2RxCells])
    }

    function NZ(ii, ui) {
      const Ui = 0 !== (ui & Ei),
        ei = 0 !== (ii.baf2RxFlags & Ei);
      return !Ui || ei || "running" !== ii.baf2RxState && "idle" !== ii.baf2RxState ? !Ui && ei && "scram" === ii.baf2RxState && ii.baf2RxFuel > 0 ? "idle" : ii.baf2RxState : "scram"
    }

    function yZ(ii) {
      return JSON.stringify([ii.baf2BatFormed, ii.baf2BatNeed, ii.baf2BatBad])
    }

    function KZ(ii) {
      return ii.join(",")
    }
    class cZ {
      constructor() {
        this.listeners = new Set
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      notify() {
        for (const ii of this.listeners) ii()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class oZ {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(ii, ui) {
        this.lastAt = ii, this.lastUntil = ii + ui
      }
      answered(ii) {
        return this.lastAt >= ii || ii < this.lastUntil
      }
    }
    class FZ {
      constructor(ii, ui) {
        this.send = ii, this.now = ui, this.hold = new nZ, this.picked = null, this.notTaken = null
      }
      shown(ii) {
        const ui = this.hold.shown(ii);
        if (this.hold.takeUnmet() && this.picked) {
          var Ui;
          const {
            plans: ui,
            ctrl: ei,
            at: Ri
          } = this.picked;
          this.picked = null, ui.unpredict(ei), null === (Ui = this.notTaken) || void 0 === Ui || Ui.call(this, ii, Ri)
        }
        return ui
      }
      pendingFor(ii) {
        return this.hold.pendingFor(ii)
      }
      wD(ii, ui, Ui) {
        ii.predictSize(ui, Ui), this.picked = {
          plans: ii,
          ctrl: ui,
          at: this.now()
        }, this.send(Hi(ui, "plan", ...Ui)), this.hold.set(Ui, new gZ(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class xZ {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EZ;
        this.plans = ii, this.readInterior = ui, this.sendRequest = Ui, this.now = ei, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new jZ, this.throttle = void 0, this.oneShots = void 0, this.listeners = new cZ, this.redraw = null, this.size = new FZ(Ui, ei), this.oneShots = new HZ(ei), this.throttle = new kZ((ii => this.sendEchoed("throttle", ii)))
      }
      set(ii) {
        !ii.baf2RxOpen && this.raw && KZ(this.raw.baf2RxAt) === KZ(ii.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(ii), this.dS(ii)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ii) {
        this.size.notTaken = ii
      }
      resize(ii) {
        this.raw && (this.size.wD(this.plans, this.raw.baf2RxAt, ii), this.dS(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const ii = this.raw.baf2RxAt;
        this.plans.setStarter(ii, !this.plans.showsStarter(ii)), this.dS(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.dS(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.dS(this.raw)
      }
      send(ii) {
        if (this.raw) {
          for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
          this.sendRequest(Hi(this.raw.baf2RxAt, ii, ...Ui))
        }
      }
      tap(ii, ui) {
        this.raw && this.oneShots.tap(ii, function(ii, ui) {
          if ("start" === ii) return ii => 0 === (ii.baf2RxFlags & Ei);
          if ("odConfirm" === ii) return ii => 0 !== (ii.baf2RxFlags & fi);
          const Ui = fZ(ui);
          return ii => fZ(ii) !== Ui
        }(ii, this.raw), ui) && ("start" === ii && (this.startedAt = this.now()), this.dS(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(Ei, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(ii, ui) {
        if (!this.raw) return;
        const Ui = ii === Ei ? this.sendEchoed(ui ? "scram" : "start") : this.sendEchoed("od", ui ? 1 : 0);
        this.flags.set(ii, ui, Ui), ui && ii === Ei && this.throttle.assume(0, Ui), this.dS(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(ii) {
        this.throttle.drag(ii), this.raw && this.dS(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.dS(this.raw)
      }
      subscribe(ii) {
        return this.listeners.subscribe(ii)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(ii) {
        for (var ui = arguments.length, Ui = new Array(ui > 1 ? ui - 1 : 0), ei = 1; ei < ui; ei++) Ui[ei - 1] = arguments[ei];
        return this.sendRequest(Hi(this.raw.baf2RxAt, ii, ...Ui)), new gZ(this.now)
      }
      dS(ii) {
        var ui;
        this.raw = ii;
        const Ui = this.flags.shown(ii.baf2RxFlags),
          ei = {
            ...ii,
            baf2RxFlags: Ui,
            baf2RxTarget: this.throttle.shown(ii.baf2RxTarget),
            baf2RxState: NZ(ii, Ui)
          },
          Ri = this.size.shown(ei.baf2RxDims),
          Wi = this.throttle.pendingFor(),
          mi = [this.throttle.pendingFor(ii.baf2RxTarget), this.flags.pendingFor(ii.baf2RxFlags), this.size.pendingFor(ii.baf2RxDims)].some((ii => null !== ii)),
          li = this.oneShots.busyIds(),
          Gi = ei.baf2RxAt;
        let Ii, vi, Si = null,
          Pi = [Math.max(0, Ri[0] - 2), Math.max(0, Ri[1] - 2), Math.max(0, Ri[2] - 2)];
        if (ei.baf2RxFormed) {
          const [ii, ui, Ui] = ei.baf2RxDims;
          Pi = [Math.max(0, ii - 2), Math.max(0, ui - 2), Math.max(0, Ui - 2)], Ii = Array.from(ei.baf2RxCells, Number), vi = `${Pi.join(",")}:${ei.baf2RxCells}`
        } else {
          var Di;
          const ii = null === (Di = this.plans.planAt(Gi)) || void 0 === Di ? void 0 : Di.box,
            ui = ii ? NU(ii, "reactor", ...Ri) : EU(Gi, 1, ...Ri, fU("reactor", Ri[0])),
            Ui = this.readInterior(ui);
          Si = fl(Pi, Ui), Ii = Ui, vi = `${Pi.join(",")}:${Ui.join("")}`
        }(null === (ui = this.looksOf) || void 0 === ui ? void 0 : ui.key) !== vi && (this.looksOf = {
          key: vi,
          looks: Fl(Pi, Ii)
        }), this.view = {
          status: ei,
          dims: Ri,
          plan: Si,
          inner: Pi,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Gi),
          odConfirmed: this.odConfirmed || 0 !== (ei.baf2RxFlags & Fi),
          guide: this.plans.guideOn(),
          throttlePending: null !== Wi,
          pendingFlags: this.flags.pendingMask(),
          busy: li,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (mi || li.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.dS(this.raw)
        }), 250))
      }
    }
    class aZ {
      constructor(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EZ;
        this.plans = ii, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new cZ, this.redraw = null, this.size = new FZ(ui, Ui), this.oneShots = new HZ(Ui)
      }
      set(ii) {
        !ii.baf2BatOpen && this.view && KZ(this.view.status.baf2BatAt) === KZ(ii.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(ii), this.dS(ii)
      }
      tap(ii, ui) {
        if (!this.view) return;
        const Ui = yZ(this.view.status);
        this.oneShots.tap(ii, (ii => yZ(ii) !== Ui), ui) && this.dS(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(ii) {
        this.size.notTaken = ii
      }
      resize(ii) {
        this.view && (this.size.wD(this.plans, this.view.status.baf2BatAt, ii), this.dS(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.dS(this.view.status)
      }
      subscribe(ii) {
        return this.listeners.subscribe(ii)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      dS(ii) {
        const ui = this.size.shown(ii.baf2BatDims),
          Ui = this.oneShots.busyIds();
        this.view = {
          status: ii,
          dims: ui,
          capacity: UG(ui, ii.baf2BatDims) ? ii.baf2BatCapacity : Al(...ui),
          guide: this.plans.guideOn(),
          busy: Ui
        }, this.listeners.notify(), Ui.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.dS(this.view.status)
        }), 250))
      }
    }
    const AZ = "buildAFactory2Game:";

    function MZ() {
      var ii;
      const ui = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!ui) return null;
      const Ui = ui.querySelector(".ExitButton");
      return function(ii, ui) {
        const Ui = ui ? ui.left - 8 : ii.right;
        return {
          left: ii.left,
          top: ii.top,
          width: Math.max(0, Ui - ii.left),
          height: ii.height
        }
      }(ui.getBoundingClientRect(), null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.getBoundingClientRect()) && void 0 !== ii ? ii : null)
    }
    const bZ = (0, ei.memo)((function(ii) {
      let {
        store: ui
      } = ii;
      const {
        t: Ui
      } = (0, XR.H)(), [Ri, Wi] = (0, ei.useState)((() => ui.get())), [mi, li] = (0, ei.useState)((() => performance.now()));
      (0, ei.useEffect)((() => (Wi(ui.get()), ui.subscribe((() => {
        Wi(ui.get()), li(performance.now())
      })))), [ui]);
      const {
        alarm: Gi,
        boomAt: Ii
      } = Ri, vi = null !== Gi && null !== Gi.secs, [Si, Pi] = (0, ei.useState)(null);
      (0, ei.useEffect)((() => {
        if (!vi) return;
        Pi(MZ());
        const ii = setInterval((() => {
          li(performance.now()), Pi(MZ())
        }), 250);
        return () => {
          clearInterval(ii)
        }
      }), [vi]);
      const [Di, Zi] = (0, ei.useState)(!1);
      return (0, ei.useEffect)((() => {
        if (Ii === -1 / 0) return;
        Zi(!0);
        const ii = setTimeout((() => {
          Zi(!1)
        }), 1300);
        return () => {
          clearTimeout(ii)
        }
      }), [Ii]), (0, SW.jsxs)(SW.Fragment, {
        children: [null !== Gi && (0, SW.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Ui(Gi.hot ? `${AZ}rxAlarmSiren` : `${AZ}rxAlarmDamaged`, {
            amount: String(Gi.damage)
          })
        }), null !== Gi && null !== Gi.secs && (0, SW.jsx)("div", {
          className: Si ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== Si && void 0 !== Si ? Si : void 0,
          "aria-live": "assertive",
          children: Ui(`${AZ}rxAlarmCountdown`, {
            amount: String((Xi = Gi.secs, Qi = mi - Gi.receivedAt, Math.max(1, Math.ceil(Xi - Qi / 1e3))))
          })
        }), Di && (0, SW.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Xi, Qi
    }));
    class JZ {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      GP(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Ui = ii.baf2RxAlarmAt.join(",");
        let ei = this.snapshot.boomAt;
        if (ii.baf2RxAlarmBoom) this.byReactor.delete(Ui), ei = ui;
        else if (ii.baf2RxAlarmDamage <= 0) this.byReactor.delete(Ui);
        else {
          var Ri;
          this.byReactor.set(Ui, {
            damage: ii.baf2RxAlarmDamage,
            secs: null !== (Ri = ii.baf2RxAlarmSecs) && void 0 !== Ri ? Ri : null,
            hot: !0 === ii.baf2RxAlarmHot,
            receivedAt: ui
          })
        }
        this.dS(ei)
      }
      retain(ii) {
        let ui = !1;
        for (const Ui of [...this.byReactor.keys()]) ii.has(Ui) || (this.byReactor.delete(Ui), ui = !0);
        ui && this.dS(this.snapshot.boomAt)
      }
      has(ii) {
        return this.byReactor.has(ii)
      }
      get() {
        return this.snapshot
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      dS(ii) {
        let ui = null;
        for (const Ui of this.byReactor.values())(!ui || Ui.damage > ui.damage) && (ui = Ui);
        this.snapshot = {
          alarm: ui,
          boomAt: ii
        };
        for (const Ui of this.listeners) Ui()
      }
    }
    const wZ = {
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

    function BZ(ii) {
      return [ii[0], ii[1], ii[2]]
    }

    function pZ(ii) {
      return `${ii[0]},${ii[1]},${ii[2]}`
    }
    class LZ {
      constructor(ii) {
        if (this.plans = ii, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var ii;
            return {
              active: this.glows.flatMap((ii => {
                let {
                  record: ui
                } = ii;
                return ui ? [ui] : []
              })),
              log: [...null !== (ii = this.devLog) && void 0 !== ii ? ii : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var ii;
        return null !== (ii = this.devLog) && void 0 !== ii ? ii : []
      }
      check(ii, ui, Ui) {
        const ei = new Set(ui.map((ii => pZ(ii.box.ctrl))));
        for (const mi of function(ii, ui) {
            const Ui = [],
              ei = new Map(ii);
            ii.clear();
            for (const Ri of ui) {
              const ui = MD(Ri.box.ctrl),
                Wi = Ri.formed ? Ri.level : 0;
              ii.set(ui, Wi), Wi > 0 && 0 === ei.get(ui) && Ui.push(Ri)
            }
            return Ui
          }(this.levels, this.plans.all())) ei.has(pZ(mi.box.ctrl)) && this.show(ii, mi, "on", Ui);
        const Ri = this.plans.lastFormed();
        if (null === Ri || Ri.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Ri.receivedAt;
        const Wi = function(ii, ui) {
          var Ui;
          const ei = MD(ii);
          return null !== (Ui = ui.find((ii => MD(ii.box.ctrl) === ei))) && void 0 !== Ui ? Ui : null
        }(Ri.ctrl, ui);
        return Wi && this.show(ii, Wi, "formed", Ui), Wi
      }
      fade(ii, ui) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Ui => {
          let {
            mesh: ei,
            glow: Ri,
            startMs: Wi,
            record: mi
          } = Ui;
          const li = (ui - Wi) / wZ[Ri].ms;
          return li >= 1 ? (ii.disposeGameMesh(ei), mi && (mi.endMs = ui), !1) : (ii.setGameMesh(ei, {
            visibility: "formed" === Ri ? 1 - li : Math.sin(Math.PI * li)
          }), !0)
        })))
      }
      dispose(ii) {
        for (const {
            mesh: Ui
          }
          of this.glows) ii.disposeGameMesh(Ui);
        this.glows = [], this.levels.clear();
        const ui = "undefined" !== typeof window ? window : null;
        (null === ui || void 0 === ui ? void 0 : ui.baf2Glows) === this.devAccessor && delete ui.baf2Glows
      }
      show(ii, ui, Ui, ei) {
        const {
          lo: Ri,
          hi: Wi
        } = DG(ui.box);
        let mi = null;
        this.devLog && (mi = {
          glow: Ui,
          ctrl: BZ(ui.box.ctrl),
          lo: BZ(Ri),
          hi: BZ(Wi),
          startMs: ei,
          endMs: null
        }, this.devLog.push(mi), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(ii, Ui, (0, BD.s)(Ri, Wi, wZ[Ui].thick)),
          glow: Ui,
          startMs: ei,
          record: mi
        })
      }
      build(ii, ui, Ui) {
        const ei = (0, BD.m)(ii, Ui, {
          rgb: wZ[ui].colour,
          alpha: 1
        });
        return ii.setGameMesh(ei, {
          visibility: 0
        }), ei
      }
    }
    const CZ = 1 / .6,
      iX = {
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
        blendMode: Ql.d.Standard,
        soft: !0
      },
      uX = {
        ...iX,
        size: [.25, .4],
        count: 2
      };

    function UX(ii) {
      return {
        colours: [ii, ii],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Ql.d.Add,
        soft: !1
      }
    }
    const eX = UX([150, 225, 255]),
      RX = UX([185, 145, 255]),
      WX = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function mX(ii) {
      const ui = hu[ii];
      return null === ui.fuelSlot || Bu(ui) ? WX.includes(ii) ? RX : eX : iX
    }
    const lX = {
        kind: "smokePuff"
      },
      GX = [.2, .025, .2];

    function IX(ii, ui) {
      const [
        [Ui, ei, Ri],
        [Wi, mi, li]
      ] = ii.colours;
      return {
        texture: ii.soft ? lX : "square_particle",
        capacity: ui,
        minLifeTime: ii.life[0] / CZ,
        maxLifeTime: ii.life[1] / CZ,
        minEmitPower: ii.power[0] * CZ,
        maxEmitPower: ii.power[1] * CZ,
        minSize: ii.size[0],
        maxSize: ii.size[1],
        emitRate: 0,
        gravity: [0, ii.lift * CZ * CZ, 0],
        dir1: [-ii.spread, 1, -ii.spread],
        dir2: [ii.spread, 1, ii.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Ui, ei, Ri, ii.alpha],
          maxColor: [Wi, mi, li, ii.alpha]
        }, {
          timeFraction: 1,
          minColor: [Ui, ei, Ri, 0],
          maxColor: [Wi, mi, li, 0]
        }],
        blendMode: ii.blendMode
      }
    }
    class vX {
      constructor(ii) {
        this.fixed = ii, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(ii, ui, Ui) {
        var ei;
        if (Ui === this.lastFrame) return !1;
        this.lastFrame = Ui;
        const Ri = this.at;
        Ri[0] = ui[0] + .5, Ri[1] = ui[1] + 1.025, Ri[2] = ui[2] + .5;
        const Wi = null !== (ei = this.fixed) && void 0 !== ei ? ei : li() ? uX : iX;
        let mi = this.particles.get(Wi);
        return mi || (mi = ii.createParticles(function(ii) {
          return IX(ii, Math.ceil(12 * ii.count * ii.life[1]) + ii.count)
        }(Wi), {
          pos: Ri,
          half: GX
        }), this.particles.set(Wi, mi)), mi.moveTo(Ri), mi.emit(Wi.count), !0
      }
      dispose() {
        for (const ii of this.particles.values()) ii.stop();
        this.particles.clear()
      }
    }
    class SX {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(ii) {
        this.indexed = !0;
        for (const ui of du) {
          const Ui = mX(ui);
          for (let ei = 1; ei <= 4; ei++) {
            const Ri = ii.blockNameToBlockId(`${ui}|meta|rot${ei}|Running`, !0);
            if (null === Ri) continue;
            let Wi = this.pufferIndexByStyle.get(Ui);
            void 0 === Wi && (Wi = this.pufferList.push(new vX(Ui === iX ? null : Ui)) - 1, this.pufferIndexByStyle.set(Ui, Wi)), this.pufferIndexById[Ri] = Wi + 1
          }
        }
      }
      onAfterRender(ii, ui) {
        this.indexed || this.index(ii);
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250) / 1e3;
        this.lastMs = Ui, this.frame++, ii.particlesEnabled() ? (this.scan(ii, ui), this.puff(ii, ei)) : this.sources = []
      }
      dispose() {
        for (const ii of this.pufferList) ii.dispose();
        this.sources = [], this.found = []
      }
      scan(ii, ui) {
        0 === this.scanRow && (this.origin = [Math.floor(ui[0]) - 12, Math.floor(ui[1]) - 6, Math.floor(ui[2]) - 12]);
        const Ui = Math.min(this.scanRow + 16, 325),
          [ei, Ri, Wi] = this.origin,
          mi = this.hits;
        mi.length = 0;
        for (let li = this.scanRow; li < Ui; li++) {
          const ui = ei + li % 25,
            Ui = Ri + Math.floor(li / 25);
          ii.scanBlocks(ui, Ui, Wi, ui + 1, Ui + 1, Wi + 25, this.pufferIndexById, mi)
        }
        for (let li = 0; li < mi.length; li += 4) {
          const ii = mi[li + 3];
          this.found.push({
            pos: [mi[li], mi[li + 1], mi[li + 2]],
            ov: ii,
            puffer: this.pufferList[this.pufferIndexById[ii] - 1]
          })
        }
        this.scanRow = Ui, 325 === Ui && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(ii, ui) {
        const Ui = this.sources.length;
        if (0 !== Ui) {
          this.budget = Math.min(this.budget + Math.min(Ui / 1.2, 12) * ui, 2);
          for (let ui = 0; ui < Ui && this.budget >= 1; ui++) {
            const ui = this.sources[this.cursor % Ui];
            this.cursor = (this.cursor + 1) % Ui, ii.getBlockId(ui.pos[0], ui.pos[1], ui.pos[2]) === ui.ov && (ui.puffer.puff(ii, ui.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const PX = {
        ...UX([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      DX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function ZX(ii) {
      return 0 === ii.spots.length ? 0 : Math.min(1 * ii.level, 4)
    }

    function XX(ii) {
      return 0 === ii.glass.length ? 0 : Math.min(.75 * ii.level, 3)
    }

    function QX(ii) {
      return `${ii.ctrl.join(",")}:${ii.rot}:${ii.cu},${ii.cv}:${ii.w},${ii.h},${ii.d}`
    }

    function zX(ii, ui) {
      const Ui = ui.w - 2,
        ei = ui.h - 2,
        Ri = ui.d - 2,
        Wi = [];
      for (let mi = 0; mi < Ui * ei * Ri; mi++) {
        const li = mi % Ui,
          Gi = Math.floor(mi / Ui) % Ri,
          Ii = Math.floor(mi / (Ui * Ri));
        if (li > 0 && li < Ui - 1 && Gi > 0 && Gi < Ri - 1 && Ii > 0 && Ii < ei - 1) continue;
        const vi = aU(ui, JU(ui, mi)),
          Si = DZ(ii, vi);
        if (null !== Si && "Fuel Rod" === tU(Si))
          for (const ui of DX) {
            const Ui = [vi[0] + ui[0], vi[1] + ui[1], vi[2] + ui[2]];
            dX(ii, Ui) && Wi.push(sX(Ui, ui))
          }
      }
      return Wi
    }

    function YX(ii, ui) {
      const {
        lo: Ui,
        hi: ei
      } = DG(ui), Ri = [];
      for (let Wi = Ui[0]; Wi < ei[0]; Wi++)
        for (let ui = Ui[1]; ui < ei[1]; ui++) {
          const mi = Wi === Ui[0] || Wi === ei[0] - 1 || ui === Ui[1] || ui === ei[1] - 1 ? 1 : Math.max(1, ei[2] - 1 - Ui[2]);
          for (let li = Ui[2]; li < ei[2]; li += mi) {
            const mi = [Wi, ui, li];
            if (!dX(ii, mi)) continue;
            const Gi = Wi === Ui[0] ? DX[1] : Wi === ei[0] - 1 ? DX[0] : li === Ui[2] ? DX[5] : li === ei[2] - 1 ? DX[4] : ui === Ui[1] ? DX[3] : DX[2];
            Ri.push(sX(mi, Gi))
          }
        }
      return Ri
    }

    function dX(ii, ui) {
      const Ui = DZ(ii, ui);
      return null !== Ui && "Reactor Glass" === tU(Ui)
    }

    function sX(ii, ui) {
      return [
        [ii[0] + .5 + .55 * ui[0], ii[1] + .5 + .55 * ui[1], ii[2] + .5 + .55 * ui[2]],
        [0 === ui[0] ? .4 : .02, 0 === ui[1] ? .4 : .02, 0 === ui[2] ? .4 : .02]
      ]
    }
    class OX {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(ii, ui, Ui, ei) {
        const Ri = [],
          Wi = new Set;
        for (const Ii of ui) {
          var mi, li, Gi;
          const {
            box: ui
          } = Ii;
          if ("reactor" !== Ii.kind || Ii.level <= 0 || (ui.ctrl[0] - Ui[0]) ** 2 + (ui.ctrl[1] - Ui[1]) ** 2 + (ui.ctrl[2] - Ui[2]) ** 2 > 576) continue;
          const vi = QX(ui);
          Wi.add(vi);
          let Si = this.spots.get(vi);
          if ((!Si || ei - Si.at > 3e3) && (Si = {
              at: ei,
              spots: zX(ii, ui),
              glass: YX(ii, ui)
            }, this.spots.set(vi, Si)), 0 === Si.spots.length && 0 === Si.glass.length) continue;
          const Pi = this.sparking.find((ii => ii.key === vi));
          Ri.push({
            key: vi,
            level: Ii.level,
            spots: Si.spots,
            glass: Si.glass,
            budget: null !== (mi = null === Pi || void 0 === Pi ? void 0 : Pi.budget) && void 0 !== mi ? mi : 0,
            cursor: null !== (li = null === Pi || void 0 === Pi ? void 0 : Pi.cursor) && void 0 !== li ? li : 0,
            glassBudget: null !== (Gi = null === Pi || void 0 === Pi ? void 0 : Pi.glassBudget) && void 0 !== Gi ? Gi : 0
          })
        }
        for (const Ii of this.spots.keys()) Wi.has(Ii) || this.spots.delete(Ii);
        this.sparking = Ri
      }
      emit(ii, ui, Ui) {
        var ei;
        if (0 === this.sparking.length || !ii.particlesEnabled() || Ui === this.lastFrame) return;
        this.lastFrame = Ui;
        let Ri = 0,
          Wi = 0;
        for (const Zi of this.sparking) Ri += ZX(Zi), Wi += XX(Zi);
        const mi = Ri > 8 ? 8 / Ri : 1,
          li = Wi > 6 ? 6 / Wi : 1;
        let Gi, Ii = null,
          vi = null;
        for (const Zi of this.sparking) Zi.budget = Math.min(Zi.budget + ZX(Zi) * mi * ui, 2), Zi.budget >= 1 && (!Ii || Zi.budget > Ii.budget) && (Ii = Zi), Zi.glassBudget = Math.min(Zi.glassBudget + XX(Zi) * li * ui, 2), Zi.glassBudget >= 1 && (!vi || Zi.glassBudget > vi.glassBudget) && (vi = Zi);
        if (Ii) Ii.budget--, Gi = Ii.spots[Ii.cursor++ % Ii.spots.length];
        else {
          if (!vi) return;
          vi.glassBudget--, Gi = vi.glass[Math.floor(Math.random() * vi.glass.length)]
        }
        const [Si, Pi] = Gi, Di = null !== (ei = this.emitter) && void 0 !== ei ? ei : this.create(ii, Si, Pi);
        Di.moveTo(Si, Pi), Di.emit(PX.count)
      }
      dispose() {
        var ii;
        null === (ii = this.emitter) || void 0 === ii || ii.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(ii, ui, Ui) {
        const ei = Math.ceil(14 * PX.count * PX.life[1]) + PX.count;
        return this.emitter = ii.createParticles(IX(PX, ei), {
          pos: ui,
          half: Ui
        }), this.emitter
      }
    }
    const tX = [2, 3.2],
      TX = 1 / 3,
      qX = 1 / .6,
      hX = {
        texture: lX,
        capacity: Math.ceil(18 * tX[1]) + 4,
        minLifeTime: tX[0] / qX,
        maxLifeTime: tX[1] / qX,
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
        blendMode: Ql.d.Standard
      };
    class gX {
      constructor(ii) {
        this.plans = ii, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new OX, this.frame = 0, this.outline = new LZ(ii)
      }
      onAfterRender(ii, ui, Ui) {
        const ei = performance.now(),
          Ri = 0 === this.lastMs ? 0 : Math.min(ei - this.lastMs, 250) / 1e3;
        if (this.lastMs = ei, this.outline.fade(ii, ei), this.puff(ii, Ri, Ui), this.sparks.emit(ii, Ri, this.frame++), ei - this.lastCheckMs < 150) return;
        this.lastCheckMs = ei;
        const Wi = this.plans.all().filter((ii => ii.formed && rX(ii.box.ctrl, Ui) <= 4096));
        this.plumes = Wi.filter((ii => "reactor" === ii.kind && ii.level > 0)).map((ii => ({
          box: ii.box,
          level: ii.level
        }))), this.updateHums(ii, ui, Wi, Ui), this.sparks.update(ii, Wi, Ui, ei), this.chimeFormed(ii, ui, Wi, ei)
      }
      dispose(ii) {
        var ui;
        this.outline.dispose(ii), null === (ui = this.steam) || void 0 === ui || ui.dispose(), this.steam = null, this.sparks.dispose();
        for (const Ui of this.hums.values()) Ui.stop();
        this.hums.clear()
      }
      chimeFormed(ii, ui, Ui, ei) {
        const Ri = this.outline.check(ii, Ui, ei);
        Ri && ii.playSound(ui, "exp_levelup", .6, 1, {
          Ki: [Ri.box.ctrl[0] + .5, Ri.box.ctrl[1], Ri.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(ii, ui, Ui) {
        const ei = this.plumes;
        if (0 === ei.length || !ii.particlesEnabled()) return void(this.plumeBudget = 0);
        const Ri = ei.reduce(((ii, ui) => ii + 3 * ui.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Ri * ui, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let Wi = this.plumeCursor % (Ri / 3);
        this.plumeCursor++;
        let mi = ei[0];
        for (const Si of ei) {
          if (Wi < Si.level) {
            mi = Si;
            break
          }
          Wi -= Si.level
        }
        const {
          lo: li,
          hi: Gi
        } = DG(mi.box);
        if (function(ii, ui, Ui) {
            const ei = Math.max(ii[0] - Ui[0], 0, Ui[0] - ui[0]),
              Ri = Math.max(ii[2] - Ui[2], 0, Ui[2] - ui[2]);
            return Math.hypot(ei, Ui[1] - ui[1], Ri)
          }(li, Gi, Ui) < 6 && Math.random() > TX) return;
        const Ii = [(li[0] + Gi[0]) / 2, Gi[1] + .05, (li[2] + Gi[2]) / 2],
          vi = [(Gi[0] - li[0]) / 2 - .5, .05, (Gi[2] - li[2]) / 2 - .5];
        this.steam ??= ii.createParticles(hX, {
          pos: Ii,
          half: vi
        }), this.steam.moveTo(Ii, vi), this.steam.emit(1)
      }
      updateHums(ii, ui, Ui, ei) {
        const Ri = new Map;
        for (const mi of Ui) "reactor" === mi.kind && mi.level > 0 && rX(mi.box.ctrl, ei) <= 576 && Ri.set(`${Wi=mi.box.ctrl,`${Wi[0]},${Wi[1]},${Wi[2]}`}:${mi.level}`, mi);
        var Wi;
        for (const [mi, li] of this.hums) Ri.has(mi) || (li.stop(), this.hums.delete(mi));
        for (const [mi, li] of Ri) {
          if (this.hums.has(mi)) continue;
          const {
            lo: Ui,
            hi: ei
          } = DG(li.box), Ri = [(Ui[0] + ei[0]) / 2, Ui[1], (Ui[2] + ei[2]) / 2], Wi = ii.playSound(ui, "rocketEngineLoop", .08 + .06 * li.level, .55, {
            Ki: Ri,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          Wi && this.hums.set(mi, Wi)
        }
      }
    }

    function rX(ii, ui) {
      return (ii[0] - ui[0]) ** 2 + (ii[1] - ui[1]) ** 2 + (ii[2] - ui[2]) ** 2
    }
    class kX {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      GP(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const ei = [ii.baf2BombAt[0], ii.baf2BombAt[1], ii.baf2BombAt[2]],
          Ri = ii.baf2BombR;
        if (ii.baf2BombBoom) {
          const ii = Math.hypot(ui[0] - ei[0], ui[1] - ei[1], ui[2] - ei[2]);
          this.dS({
            fuse: null,
            blast: {
              at: ei,
              r: Ri,
              receivedAt: Ui,
              distance: ii,
              flash: ii <= 3 * Ri
            }
          })
        } else this.dS({
          ...this.snapshot,
          fuse: ii.baf2BombMs > 0 ? {
            at: ei,
            r: Ri,
            endsAt: Ui + ii.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      dS(ii) {
        this.snapshot = ii;
        for (const ui of this.listeners) ui()
      }
    }
    const jX = (0, ei.memo)((function(ii) {
      var ui;
      let {
        store: Ui
      } = ii;
      const {
        t: Ri
      } = (0, XR.H)(), [Wi, mi] = (0, ei.useState)((() => Ui.get())), [li, Gi] = (0, ei.useState)((() => performance.now()));
      (0, ei.useEffect)((() => (mi(Ui.get()), Ui.subscribe((() => {
        mi(Ui.get()), Gi(performance.now())
      })))), [Ui]);
      const {
        fuse: Ii,
        blast: vi
      } = Wi;
      (0, ei.useEffect)((() => {
        if (!Ii) return;
        const ii = setInterval((() => {
          Gi(performance.now())
        }), 250);
        return () => {
          clearInterval(ii)
        }
      }), [Ii]);
      const [Si, Pi] = (0, ei.useState)(!1);
      (0, ei.useEffect)((() => {
        if (null === vi || void 0 === vi || !vi.flash) return;
        Pi(!0);
        const ii = setTimeout((() => {
          Pi(!1)
        }), 2500);
        return () => {
          clearTimeout(ii)
        }
      }), [vi]);
      const Di = Ii ? function(ii, ui) {
        return ii.endsAt <= ui ? 0 : Math.ceil((ii.endsAt - ui) / 1e3)
      }(Ii, li) : 0;
      return (0, SW.jsxs)(SW.Fragment, {
        children: [Di > 0 && (0, SW.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Ri("buildAFactory2Game:bombCountdown", {
            amount: String(Di),
            radius: String(null !== (ui = null === Ii || void 0 === Ii ? void 0 : Ii.r) && void 0 !== ui ? ui : 0)
          })
        }), Si && (0, SW.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function nX(ii) {
      const ui = Math.min(4, Math.max(1, ii / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * ii / 4)),
        capSpread: Math.min(5 * ii / 8, 24 * ui),
        capThick: 6 * ui,
        stemHalfWidth: 3 * ui,
        puffScale: ui
      }
    }
    class VX {
      constructor() {
        this.held = !1
      }
      hold(ii) {
        ii.getCameraFar() < 1e3 && (ii.setCameraFar(1e3), this.held = !0)
      }
      release(ii) {
        this.held && (this.held = !1, ii.setCameraFar(null))
      }
    }
    const HX = 1 / .6,
      EX = [.2, .1, .2],
      fX = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      NX = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Ql.d.Standard,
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
      yX = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Ql.d.Standard,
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
      KX = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Ql.d.Standard,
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
      cX = {
        texture: lX,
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
        blendMode: Ql.d.Add
      };
    class oX {
      constructor(ii) {
        this.store = ii, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new VX, this.timers = []
      }
      onAfterRender(ii, ui) {
        const Ui = performance.now(),
          ei = 0 === this.lastMs ? 0 : Math.min(Ui - this.lastMs, 250) / 1e3;
        this.lastMs = Ui;
        const {
          fuse: Ri,
          blast: Wi
        } = this.store.get();
        null !== Wi && Wi !== this.shownBlast && (this.shownBlast = Wi, this.startBlast(ii, ui, Wi, Ui));
        const mi = ii.particlesEnabled();
        null !== Ri && Ri.endsAt > Ui && mi ? this.emitBeacon(ii, Ri, ei, Ui) : this.beaconBudget = 0, null !== this.cloud && (Ui - this.cloud.startMs > 33e3 ? this.disposeCloud(ii) : (this.far.hold(ii), mi && this.emitCloud(ii, ei, Ui)))
      }
      dispose(ii) {
        var ui;
        null === (ui = this.beacon) || void 0 === ui || ui.dispose(), this.beacon = null, this.disposeCloud(ii);
        for (const Ui of this.timers) clearTimeout(Ui);
        this.timers.length = 0
      }
      emitBeacon(ii, ui, Ui, ei) {
        const Ri = ui.endsAt - ei < 5e3 ? 350 : 1e3,
          Wi = .5 + .5 * Math.sin(2 * Math.PI * ei / Ri);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * Wi * Ui, 4), this.beaconBudget < 1) return;
        const mi = Math.floor(this.beaconBudget);
        this.beaconBudget -= mi;
        const [li, Gi, Ii] = ui.at, vi = [li + .5, Gi + 1.1, Ii + .5];
        this.beacon ??= ii.createParticles(cX, {
          pos: vi,
          half: EX
        }), this.beacon.moveTo(vi), this.beacon.emit(mi)
      }
      startBlast(ii, ui, Ui, ei) {
        var Ri;
        null === (Ri = this.beacon) || void 0 === Ri || Ri.dispose(), this.beacon = null, this.disposeCloud(ii);
        const Wi = (0, Zl.isMobile)() ? .5 : 1;
        this.streams = [NX, yX, KX].map((ii => {
          const ui = Math.round(ii.count * Wi);
          return {
            spec: ii,
            particles: null,
            rate: ui / ((ii.toMs - ii.fromMs) / 1e3),
            budget: 0,
            left: ui
          }
        })), this.cloud = {
          blast: Ui,
          startMs: ei
        };
        const mi = Math.max(.25, 1 - Ui.distance / (6 * Ui.r)),
          li = Ui.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Ui, ei, Ri] of fX) xX(ii, ui, Ui, mi * ei, Ri)
        }), li))
      }
      emitCloud(ii, ui, Ui) {
        const {
          blast: ei,
          startMs: Ri
        } = this.cloud, Wi = Ui - Ri, [mi, li, Gi] = ei.at, Ii = nX(ei.r);
        for (const vi of this.streams) {
          const {
            spec: Ui
          } = vi;
          if (vi.left <= 0 || Wi < Ui.fromMs) continue;
          vi.budget += vi.rate * ui;
          const Ri = Math.min(Math.floor(vi.budget), vi.left);
          if (Ri < 1) continue;
          vi.budget -= Ri, vi.left -= Ri;
          const Si = vi.particles ??= this.createStream(ii, Ui, ei);
          if (Ui === NX) {
            const ii = Ii.stemHalfWidth;
            Si.moveTo([mi, li + 1, Gi], [ii, 1, ii])
          } else if (Ui === yX) {
            const ii = Ii.capSpread * Math.min(1, (Wi - Ui.fromMs) / 3e3),
              ui = Math.sqrt(Math.random()),
              ei = 2 * Math.random() * Math.PI,
              Ri = Math.cos(ei) * ui,
              vi = Math.sin(ei) * ui,
              Pi = mi + Ri * ii,
              Di = Gi + vi * ii,
              Zi = Ii.capThick,
              Xi = li + Ii.capHeight + Zi * (1 - ui * ui) * 2;
            Si.setDirections([.7 * Ri, .05, .7 * vi], [Ri, .2, vi]), Si.moveTo([Pi, Xi, Di], [Zi, Zi, Zi])
          } else {
            this.ringAngle += 2.39996;
            const ii = Math.cos(this.ringAngle),
              ui = Math.sin(this.ringAngle);
            Si.setDirections([ii, .05, ui], [ii, .1, ui]), Si.moveTo([mi + 2 * ii, li + .5, Gi + 2 * ui], [0, .5, 0])
          }
          Si.emit(Ri)
        }
      }
      createStream(ii, ui, Ui) {
        const {
          r: ei
        } = Ui, Ri = Math.max(ui.life[0], ei / 25), Wi = ui === KX ? [.9 * Ri, Ri] : ui.life, mi = nX(ei), li = ui === KX ? 1 : mi.puffScale, Gi = {
          texture: lX,
          capacity: ui.count + 4,
          minLifeTime: Wi[0] / HX,
          maxLifeTime: Wi[1] / HX,
          minSize: ui.size[0] * li,
          maxSize: ui.size[1] * li,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, ui.gravity * HX * HX, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: ui.from[0],
            maxColor: ui.from[1]
          }, {
            timeFraction: .6,
            minColor: FX(ui.from[0], ui.to[0]),
            maxColor: FX(ui.from[1], ui.to[1])
          }, {
            timeFraction: 1,
            minColor: ui.to[0],
            maxColor: ui.to[1]
          }],
          blendMode: ui.blend
        };
        if (ui === NX) {
          const ii = mi.capHeight / ((Wi[0] + Wi[1]) / 2);
          Gi.minEmitPower = .9 * ii * HX, Gi.maxEmitPower = 1.05 * ii * HX, Gi.dir1 = [-.1, 1, -.1], Gi.dir2 = [.1, 1, .1]
        } else ui === yX ? (Gi.minEmitPower = 1.2, Gi.maxEmitPower = 2, Gi.dir1 = [-1, .05, -1], Gi.dir2 = [1, .2, 1]) : (Gi.minEmitPower = 39.583333333333336, Gi.maxEmitPower = 41.66666666666667, Gi.dir1 = [1, 0, 0], Gi.dir2 = [1, 0, 0]);
        return ii.createParticles(Gi, {
          pos: Ui.at
        })
      }
      disposeCloud(ii) {
        for (const Ui of this.streams) {
          var ui;
          null === (ui = Ui.particles) || void 0 === ui || ui.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(ii)
      }
    }

    function FX(ii, ui) {
      return [(ii[0] + ui[0]) / 2, (ii[1] + ui[1]) / 2, (ii[2] + ui[2]) / 2, .75 * ii[3]]
    }

    function xX(ii, ui, Ui, ei, Ri) {
      try {
        ii.playSound(ui, Ui, ei, Ri)
      } catch (Wi) {
        console.error(Wi)
      }
    }
    const aX = {
        capacity: 720,
        perS: 100
      },
      AX = {
        capacity: 320,
        perS: 44
      };
    class MX {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(ii, ui) {
        this.zone = {
          centre: [...ii.centre],
          r: ii.r,
          band: ii.band ? [ii.band[0], ii.band[1]] : void 0
        }, this.endsAt = ui
      }
      stop() {
        this.zone = null
      }
      GP(ii, ui) {
        const {
          baf2FalloutMs: Ui,
          baf2FalloutAt: ei,
          baf2FalloutR: Ri,
          baf2FalloutY: Wi
        } = ii;
        Ui > 0 && ei && void 0 !== Ri ? this.start({
          centre: ei,
          r: Ri,
          band: Wi
        }, ui + Ui) : this.stop()
      }
      perS(ii, ui, Ui) {
        const ei = this.zone;
        if (!ei) return 0;
        const Ri = this.endsAt - ii;
        return Ri <= 0 ? (this.zone = null, 0) : ei.band && (ui[1] < ei.band[0] || ui[1] > ei.band[1]) || Math.hypot(ui[0] - ei.centre[0], ui[2] - ei.centre[2]) > ei.r ? 0 : Ui.perS * Math.min(1, Ri / 5e3)
      }
    }
    const bX = [5, 7],
      JX = [24, 8, 24],
      wX = .5,
      BX = 1 / .6,
      pX = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class LX {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, Zl.isMobile)();
        this.state = new MX, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(ii) {
          return ii ? AX : aX
        }(ii)
      }
      startFallout(ii, ui) {
        this.state.start(ii, ui)
      }
      stopFallout() {
        this.state.stop()
      }
      GP(ii) {
        this.state.GP(ii, performance.now())
      }
      onAfterRender(ii, ui) {
        var Ui;
        const ei = performance.now(),
          Ri = 0 === this.lastMs ? 0 : Math.min(ei - this.lastMs, 250) / 1e3;
        this.lastMs = ei;
        const Wi = this.state.perS(ei, ui, this.tier);
        if (Wi <= 0 || !ii.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + Wi * Ri, Wi / 4);
        const mi = Math.floor(this.budget);
        if (mi < 1) return;
        this.budget -= mi;
        const li = this.at;
        li[0] = ui[0], li[1] = ui[1] + 12, li[2] = ui[2];
        const Gi = null !== (Ui = this.systems) && void 0 !== Ui ? Ui : this.create(ii, li),
          Ii = this.amounts;
        Ii[0] = 0, Ii[1] = 0;
        for (let vi = 0; vi < mi; vi++) Ii[Math.random() < .3 ? 1 : 0]++;
        for (let vi = 0; vi < Gi.length; vi++) Ii[vi] > 0 && (Gi[vi].moveTo(li, JX), Gi[vi].emit(Ii[vi]))
      }
      dispose() {
        for (const ui of null !== (ii = this.systems) && void 0 !== ii ? ii : []) {
          var ii;
          ui.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(ii, ui) {
        return this.systems = pX.map((Ui => {
          let {
            rgba: [ei, Ri, Wi, mi],
            share: li
          } = Ui;
          const Gi = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * li),
            minLifeTime: bX[0] / BX,
            maxLifeTime: bX[1] / BX,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [wX, -1, wX],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ei, Ri, Wi, 0]
            }, {
              timeFraction: .15,
              minColor: [ei, Ri, Wi, mi]
            }, {
              timeFraction: .8,
              minColor: [ei, Ri, Wi, mi]
            }, {
              timeFraction: 1,
              minColor: [ei, Ri, Wi, 0]
            }],
            blendMode: Ql.d.Standard
          };
          return ii.createParticles(Gi, {
            pos: ui,
            half: JX
          })
        })), this.systems
      }
    }
    const CX = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function iQ(ii) {
      const ui = /\|rot(\d)/.exec(ii);
      return CX[ui ? Number(ui[1]) : 1]
    }
    var uQ = Ui(451),
      UQ = Ui(65499);
    const eQ = new Set(uQ.l);

    function RQ(ii) {
      if (-2 !== ii.count) return null;
      const ui = Ci(ii.item);
      return null !== ui && eQ.has(ui) ? ui : null
    }

    function WQ(ii) {
      const {
        width: ui,
        height: Ui
      } = (0, UQ.e)(ii).hitBoxDimensions;
      return .55 / Math.max(ui, Ui)
    }

    function mQ(ii, ui, Ui) {
      if (!Ui) return !1;
      const ei = ii[0] + .5 - ui[0],
        Ri = ii[1] + .5 - ui[1],
        Wi = ii[2] + .5 - ui[2];
      return ei * ei + Ri * Ri + Wi * Wi <= 576
    }

    function lQ(ii, ui) {
      return Math.atan2(ii[0], ii[2]) + Math.PI + ui
    }

    function GQ(ii, ui) {
      const Ui = 2 * Math.PI;
      return (ii + Ui * ui / 1e4) % Ui
    }
    class IQ {
      constructor(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = ii, this.now = ui, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = ii.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(ii, ui) {
        if (0 === this.farms.size) return;
        const Ui = this.now(),
          ei = Number.isNaN(this.frameMs) ? 0 : Math.min(Ui - this.frameMs, 100);
        this.frameMs = Ui, Ui - this.checkedMs >= 1e3 && (this.checkedMs = Ui, this.check(ii, ui));
        for (const Ri of this.farms.values()) Ri.shown && Ri.running && null !== Ri.model && ei > 0 && (Ri.spin = GQ(Ri.spin, ei), Ri.model.setPose(Ri.feet, lQ(Ri.front, Ri.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const ii of this.farms.values()) this.drop(ii);
        this.farms.clear()
      }
      sync() {
        const ii = new Set;
        for (const ui of this.labels.list()) {
          const Ui = RQ(ui);
          if (null === Ui) continue;
          ii.add(ui.key);
          const ei = this.farms.get(ui.key);
          if ((null === ei || void 0 === ei ? void 0 : ei.mob) === Ui) continue;
          ei && this.drop(ei);
          const [Ri, Wi, mi] = ui.pos;
          this.farms.set(ui.key, {
            pos: ui.pos,
            feet: [Ri + .5, Wi + 1, mi + .5],
            mob: Ui,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [ui, Ui] of this.farms) ii.has(ui) || (this.drop(Ui), this.farms.delete(ui));
        this.checkedMs = -1 / 0
      }
      check(ii, ui) {
        for (const Ui of this.farms.values()) {
          const [ei, Ri, Wi] = Ui.pos, mi = DZ(ii, Ui.pos);
          null !== mi && tU(mi) === Ai && mQ(Ui.pos, ui, "Air" === DZ(ii, [ei, Ri + 1, Wi])) ? (Ui.running = mi.endsWith("|Running"), Ui.front = iQ(mi), null === Ui.model && (Ui.model = ii.createMobModel(Ui.mob, WQ(Ui.mob)), null === Ui.model) || (Ui.model.setPose(Ui.feet, lQ(Ui.front, Ui.spin)), Ui.shown || (Ui.model.setVisible(!0), Ui.shown = !0))) : (Ui.shown && null !== Ui.model && Ui.model.setVisible(!1), Ui.shown = !1)
        }
      }
      drop(ii) {
        var ui;
        null === (ui = ii.model) || void 0 === ui || ui.dispose(), ii.model = null, ii.shown = !1
      }
    }
    class vQ {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(ii) {
        var ui;
        this.island = ii.baf2ColIsland, this.islandSite = (ui = ii.baf2ColSite) && 8 === ui.length ? {
          spawnXZ: [ui[0], ui[1]],
          coreXZ: [ui[2], ui[3]],
          minXZ: [ui[4], ui[5]],
          maxXZ: [ui[6], ui[7]]
        } : null, this.views = ii.baf2ColList.map((ii => ({
          entry: Pu(ii)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(ii) {
        this.status = ii, this.emit()
      }
      onOpen(ii) {
        this.openHeld = ii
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
        return this.views.map((ii => ii.entry))
      }
      entryAtRoot(ii) {
        var ui;
        return null === (ui = this.views.find((ui => {
          let {
            entry: Ui
          } = ui;
          return Ui.focus[0] === ii[0] && Ui.focus[1] === ii[1] + 1 && Ui.focus[2] === ii[2]
        }))) || void 0 === ui ? void 0 : ui.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(ii, ui) {
        return YG(this.entries(), ii, ui)
      }
      lookSource() {
        return {
          handles: ii => Re(ii) >= 0 || We(ii),
          line: (ii, ui) => this.lookLine(ii, ui),
          version: () => this.beamsVersion
        }
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const ii of this.listeners) ii()
      }
    }
    const SQ = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((ii => ii / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((ii => [ii, ii + 1, ii + 2, ii, ii + 2, ii + 3]))
    };

    function PQ(ii, ui, Ui, ei, Ri, Wi, mi) {
      let li = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Gi = Math.cos(li),
        Ii = Math.sin(li),
        vi = ii.positions.length / 3,
        {
          positions: Si,
          indices: Pi
        } = SQ;
      for (let Di = 0; Di < Si.length; Di += 3) {
        const li = Si[Di] * Ri,
          vi = Si[Di + 2] * mi;
        ii.positions.push(ui + li * Gi + vi * Ii, Ui + Si[Di + 1] * Wi, ei - li * Ii + vi * Gi)
      }
      for (const Di of Pi) ii.indices.push(vi + Di)
    }

    function DQ(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return ui < 1 ? {
        rgb: ii,
        alpha: ui
      } : {
        rgb: ii,
        alpha: 1,
        opaque: !0
      }
    }
    class ZQ {
      constructor(ii, ui) {
        this.style = ii, this.perSource = ui, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(ii) {
        this.sources = ii, 0 === ii.length && (this.budget = 0)
      }
      xS(ii, ui, Ui) {
        const ei = this.sources.length;
        if (0 !== ei) {
          var Ri, Wi;
          this.budget = Math.min(this.budget + (Ri = ei, Wi = this.perSource, Math.min(Ri * Wi, HG) * ui), 2);
          for (let ui = 0; ui < ei && this.budget >= 1; ui++) {
            const ui = this.sources[this.cursor % ei];
            this.cursor = (this.cursor + 1) % ei;
            if (!(Math.max(Math.abs(ui.x - Ui[0]), Math.abs(ui.y - Ui[1]), Math.abs(ui.z - Ui[2])) > 32)) return this.puff(ii, ui), void this.budget--
          }
        }
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.dispose(), this.particles = null, this.sources = []
      }
      puff(ii, ui) {
        let {
          x: Ui,
          y: ei,
          z: Ri,
          h: Wi,
          faces: mi
        } = ui;
        const li = function(ii, ui, Ui, ei, Ri) {
            const [Wi, mi, li] = Ri[Math.floor(Math.random() * Ri.length)], Gi = .04, Ii = (ii, ui, Ui) => ii > 0 ? ui + Ui + Gi : ii < 0 ? ui - Gi : ui + .1, vi = (ii, ui, Ui) => ii > 0 ? ui + Ui + Gi : ii < 0 ? ui - Gi : ui + Ui - .1, Si = [Ii(Wi, ii, 1), Ii(mi, ui, ei), Ii(li, Ui, 1)], Pi = [vi(Wi, ii, 1), vi(mi, ui, ei), vi(li, Ui, 1)];
            return {
              pos: [(Si[0] + Pi[0]) / 2, (Si[1] + Pi[1]) / 2, (Si[2] + Pi[2]) / 2],
              half: [(Pi[0] - Si[0]) / 2, (Pi[1] - Si[1]) / 2, (Pi[2] - Si[2]) / 2],
              out: [Wi, mi, li]
            }
          }(Ui, ei, Ri, Wi, mi),
          {
            style: Gi
          } = this,
          Ii = this.particles ??= ii.createParticles(IX(Gi, Math.ceil(Gi.count * HG * Gi.life[1]) + 4), li);
        Ii.moveTo(li.pos, li.half);
        const [vi, Si, Pi] = li.out, Di = Gi.spread;
        Ii.setDirections([vi - Di, .6 + Si, Pi - Di], [vi + Di, 1 + Si, Pi + Di]), Ii.emit(Gi.count)
      }
    }
    const XQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class QQ {
      constructor() {
        this.green = new ZQ(fG.green, nG), this.pink = new ZQ(fG.pink, VG), this.colliders = [], this.lastMs = 0
      }
      setSources(ii) {
        this.colliders = ii;
        const ui = [],
          Ui = [];
        for (const ei of ii) {
          const [ii, Ri, Wi] = ei.focus;
          ui.push({
            x: ii,
            y: Ri - 1,
            z: Wi,
            h: 2,
            faces: XQ
          });
          for (let ui = 0; ui < 4; ui++) {
            if (!ei.live[ui]) continue;
            const [ii, Ri, Wi] = Ge(ei.focus, ui, LU.LASER_D), [mi, , li] = le[ui], Gi = XQ.filter((ii => ii[0] !== mi || ii[2] !== li || 0 !== ii[1]));
            Ui.push({
              x: ii,
              y: Ri,
              z: Wi,
              h: 1,
              faces: Gi
            })
          }
        }
        this.green.setSources(ui), this.pink.setSources(Ui)
      }
      onAfterRender(ii) {
        const ui = performance.now(),
          Ui = 0 === this.lastMs ? 0 : Math.min(ui - this.lastMs, 250) / 1e3;
        if (this.lastMs = ui, 0 === this.colliders.length || !ii.particlesEnabled()) return;
        const ei = ii.getCameraPosition();
        this.green.xS(ii, Ui, ei), this.pink.xS(ii, Ui, ei)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const zQ = 1.04,
      YQ = DQ([1, 120 / 255, 220 / 255]),
      dQ = DQ([1, .25, .25], .35);
    class sQ {
      constructor(ii) {
        this.store = ii, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new QQ
      }
      onAfterRender(ii) {
        this.store.version() !== this.builtVersion && this.rebuild(ii);
        const ui = performance.now();
        for (const Ui of this.beams) {
          const ei = 1 + .35 * Math.sin(ui / 700 * Math.PI * 2 + Ui.phase);
          ii.setGameMesh(Ui.mesh, {
            scale: [Ui.alongX ? 1 : ei, ei, Ui.alongX ? ei : 1]
          })
        }
        this.glow.onAfterRender(ii)
      }
      dispose(ii) {
        this.clear(ii), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(ii) {
        this.clear(ii), this.builtVersion = this.store.version();
        const ui = [];
        for (const {
            entry: Ui
          }
          of this.store.colliders()) Ui.on && Ui.live.some(Boolean) && (this.addBeams(ii, Ui), ui.push(Ui)), Ui.blockers.length > 0 && this.addMarkers(ii, Ui);
        this.glow.setSources(ui)
      }
      addBeams(ii, ui) {
        const [Ui, ei, Ri] = ui.focus, Wi = jG - .25, mi = (.25 + jG) / 2;
        for (let li = 0; li < 4; li++) {
          if (!ui.live[li]) continue;
          const [Gi, , Ii] = le[li], vi = 0 !== Gi, Si = {
            positions: [],
            indices: []
          };
          PQ(Si, 0, 0, 0, vi ? Wi : .2, .2, vi ? .2 : Wi);
          const Pi = [Ui + .5 + Gi * mi, ei + .5, Ri + .5 + Ii * mi],
            Di = ii.createGameMesh(Si, YQ, Pi);
          this.meshes.push(Di), this.beams.push({
            mesh: Di,
            alongX: vi,
            phase: li * Math.PI / 2
          })
        }
      }
      addMarkers(ii, ui) {
        const Ui = ui.blockers[0],
          ei = {
            positions: [],
            indices: []
          };
        for (const [Ri, Wi, mi] of ui.blockers) PQ(ei, Ri - Ui[0] + .5, Wi - Ui[1] + .5, mi - Ui[2] + .5, zQ, zQ, zQ);
        this.meshes.push(ii.createGameMesh(ei, dQ, Ui))
      }
      clear(ii) {
        for (const ui of this.meshes) ii.disposeGameMesh(ui);
        this.meshes = [], this.beams = []
      }
    }
    const OQ = [.56, .83, 1],
      tQ = [1, .73, .08],
      TQ = [1, .25, .25],
      qQ = [.85, .85, .85],
      hQ = [.3, .45, .6];

    function gQ(ii, ui, Ui, ei) {
      let Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        Wi = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const mi = Ri / 2,
        li = Ri + Wi;
      for (const Gi of [-mi, mi])
        for (const Ri of [-mi, mi]) PQ(ii, ui, Ui + Gi, ei + Ri, li, Wi, Wi), PQ(ii, ui + Gi, Ui, ei + Ri, Wi, li, Wi), PQ(ii, ui + Gi, Ui + Ri, ei, Wi, Wi, li)
    }

    function rQ(ii) {
      return ui => ii.isBlockInLoadedChunk(ui[0], ui[1], ui[2]) && 0 === ii.getBlockId(ui[0], ui[1], ui[2])
    }

    function kQ(ii) {
      return ii.map((ii => {
        let {
          free: ui,
          blocked: Ui,
          gaps: ei,
          supports: Ri
        } = ii;
        return `${ui.join(";")}|${Ui.join(";")}|${ei.join(";")}|${Ri.join(";")}`
      })).join("/")
    }

    function jQ(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Ri = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const Wi = ui[0],
        mi = {
          positions: [],
          indices: []
        };
      for (const [li, Gi, Ii] of ui) gQ(mi, li - Wi[0] + .5, Gi - Wi[1] + .5, Ii - Wi[2] + .5, ei, Ri);
      return ii.createGameMesh(mi, Ui, Wi)
    }
    class nQ {
      constructor(ii) {
        this.store = ii, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(ii, ui, Ui) {
        var ei;
        const Ri = null === (ei = ii.jK(ui)) || void 0 === ei ? void 0 : ei.name;
        if (Ri !== ie && Ri !== CU) return void("" !== this.shownKey && this.show(ii, "", []));
        const Wi = performance.now();
        if (Wi - this.lastCheckMs >= 200 && (this.lastCheckMs = Wi, Ri === ie ? this.check(ii, Ui) : this.preview(ii, Ui)), this.pulses.length > 0) {
          const ui = 1 + .12 * Math.sin(Wi / 1e3 * 1.25 * Math.PI * 2),
            Ui = [ui, ui, ui];
          for (const ei of this.pulses) ii.setGameMesh(ei, {
            scale: Ui
          })
        }
      }
      dispose(ii) {
        this.clear(ii), this.shownKey = ""
      }
      check(ii, ui) {
        const Ui = rQ(ii),
          ei = [];
        for (const {
            entry: Wi
          }
          of this.store.colliders()) {
          Wi.focus.every(((ii, Ui) => Math.abs(ii + .5 - ui[Ui]) <= LU.GHOST_REACH)) && ei.push(kG(Wi, Ui))
        }
        const Ri = kQ(ei);
        Ri !== this.shownKey && this.show(ii, Ri, ei)
      }
      preview(ii, ui) {
        const Ui = ii.getTargetedBlock(),
          ei = Ui ? [Ui.OE[0], Ui.OE[1], Ui.OE[2]] : null,
          Ri = null !== ei && ei.every(((ii, Ui) => Math.abs(ii + .5 - ui[Ui]) <= 8)),
          Wi = this.store.site(),
          mi = Ri && Wi ? function(ii, ui, Ui) {
            const ei = me(ii);
            if (!ei.every(ui)) return null;
            const Ri = Se(ii, Ui);
            return {
              column: ei,
              spots: kG({
                focus: ei[1],
                lasers: [!1, !1, !1, !1],
                open: Ri,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, ui),
              fits: Ri.filter(Boolean).length >= LU.MIN_SPOTS
            }
          }(ei, rQ(ii), Wi) : null,
          li = mi ? [mi.spots] : [],
          Gi = mi ? `preview ${ei.join(",")}|${mi.fits}|${kQ(li)}` : "";
        var Ii, vi;
        Gi !== this.shownKey && this.show(ii, Gi, li, null !== (Ii = null === mi || void 0 === mi ? void 0 : mi.column) && void 0 !== Ii ? Ii : [], null === (vi = null === mi || void 0 === mi ? void 0 : mi.fits) || void 0 === vi || vi)
      }
      show(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Ri = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(ii), this.shownKey = ui, ei.length > 0 && this.meshes.push(jQ(ii, ei, DQ(Ri ? qQ : TQ)));
        for (const {
            free: Wi,
            blocked: mi,
            gaps: li,
            supports: Gi
          }
          of Ui) {
          for (const [ui, Ui, ei] of Wi) {
            const Ri = {
              positions: [],
              indices: []
            };
            gQ(Ri, 0, 0, 0);
            const Wi = ii.createGameMesh(Ri, DQ(OQ), [ui + .5, Ui + .5, ei + .5]);
            this.meshes.push(Wi), this.pulses.push(Wi)
          }
          mi.length > 0 && this.meshes.push(jQ(ii, mi, DQ(tQ))), li.length > 0 && this.meshes.push(jQ(ii, li, DQ(TQ), 1.06, .07)), Gi.length > 0 && this.meshes.push(jQ(ii, Gi, DQ(hQ)))
        }
      }
      clear(ii) {
        for (const ui of this.meshes) ii.disposeGameMesh(ui);
        this.meshes = [], this.pulses = []
      }
    }
    class VQ {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(ii) {
        if (!ii.baf2TermOpen) return !1;
        ii.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [ui, Ui] of ii.baf2TermItems) Ui > 0 ? this.stored.set(ui, Ui) : this.stored.delete(ui);
        if (ii.baf2TermHeld && (this.held = new Map(ii.baf2TermHeld)), this.pending = this.pending.filter((ui => ui.seq > ii.baf2TermAcked)), this.silos = ii.baf2TermSilos, this.readOnly = ii.baf2TermReadOnly, this.pocket = !0 === ii.baf2TermPocket, ii.baf2TermReset) this.resort();
        else {
          const ii = new Set(this.order);
          for (const ui of this.stored.keys()) ii.has(ui) || this.order.push(ui)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((ii, ui) => this.amount(ui) - this.amount(ii) || ii.localeCompare(ui))), this.changed()
      }
      take(ii, ui) {
        const Ui = Iu(ii, this.amount(ui));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ui,
          amount: Ui,
          put: !1
        }), this.recents = [ui, ...this.recents.filter((ii => ii !== ui))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ii,
          baf2TerminalItem: ui
        }
      }
      put(ii, ui) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: ui,
          amount: Iu(ii, this.heldAmount(ui)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: ii,
          baf2TerminalItem: ui
        }
      }
      putAll() {
        this.seq++;
        for (const ii of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: ii,
          amount: this.heldAmount(ii),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(ii) {
        var ui;
        let Ui = null !== (ui = this.stored.get(ii)) && void 0 !== ui ? ui : 0;
        for (const ei of this.pending) ei.item === ii && (Ui += ei.put ? ei.amount : -ei.amount);
        return Math.max(0, Ui)
      }
      heldAmount(ii) {
        var ui;
        let Ui = null !== (ui = this.held.get(ii)) && void 0 !== ui ? ui : 0;
        for (const ei of this.pending) ei.put && ei.item === ii && (Ui -= ei.amount);
        return Math.max(0, Ui)
      }
      heldItems() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((ui => ui === ii || this.heldAmount(ui) > 0))
      }
      items() {
        return this.order.filter((ii => this.amount(ii) > 0))
      }
      recent() {
        return this.recents.filter((ii => this.amount(ii) > 0))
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
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      changed() {
        this.version++;
        for (const ii of this.listeners) ii()
      }
    }
    var HQ = Ui(65508);
    const EQ = {
      isBlock: ii => void 0 !== ki.n[ii],
      harvestType: ii => {
        var ui;
        return null === (ui = ki.n[ii]) || void 0 === ui ? void 0 : ui.harvestType
      },
      harvestLevel: ii => {
        var ui;
        return null === (ui = ki.n[ii]) || void 0 === ui ? void 0 : ui.harvestLevel
      },
      dropsNothing: ii => {
        var ui;
        return null === (null === (ui = ki.n[ii]) || void 0 === ui ? void 0 : ui.drops)
      },
      displayName: ii => {
        var ui;
        return null === (ui = Hm.l[ii]) || void 0 === ui ? void 0 : ui.displayName
      },
      description: ii => {
        var ui;
        return null === (ui = Hm.l[ii]) || void 0 === ui ? void 0 : ui.description
      },
      harvests: ii => {
        var ui;
        return null === (ui = Hm.l[ii]) || void 0 === ui ? void 0 : ui.harvests
      },
      level: ii => {
        var ui;
        return null === (ui = Hm.l[ii]) || void 0 === ui ? void 0 : ui.level
      }
    };

    function fQ(ii, ui, Ui) {
      return function(ii, ui, Ui, ei) {
        var Ri, Wi;
        const mi = ui.split("|")[0],
          li = ii.isBlock(ui) ? ui : ii.isBlock(mi) ? mi : null;
        if (null === li || "rock" !== ii.harvestType(li) || ii.dropsNothing(li) && !re.has(mi)) return null;
        const Gi = Ui && "rock" === ii.harvests(Ui) ? null !== (Ri = ii.level(Ui)) && void 0 !== Ri ? Ri : 0 : null,
          Ii = null !== (Wi = null !== ei && void 0 !== ei ? ei : ii.harvestLevel(li)) && void 0 !== Wi ? Wi : 0;
        return (null !== Gi ? Ii <= Gi : 0 === ii.harvestLevel(li)) ? null : Ye(ii, Ii)
      }(EQ, ii, ui, Ui)
    }

    function NQ(ii, ui) {
      return function(ii, ui, Ui) {
        if (ui === ze[0]) return [(0, ai.jd)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, ai.v.whiteUiText)];
        const ei = Ui.split("|")[0],
          Ri = ii.isBlock(ei) ? ii.displayName(ei) : void 0,
          Wi = "string" === typeof Ri ? Ri : Ri && "translationKey" in Ri ? `$t(${Ri.translationKey})` : ei;
        return [(0, ai.jd)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: Wi
          }
        }, ai.v.whiteUiText), (0, ai.jd)({
          translationKey: `item:${(0,ai.Bd)(ui)}`
        }, ai.v.yellowUiText)]
      }(EQ, ii, ui)
    }
    const yQ = "buildAFactory2Game:";
    const KQ = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cQ(ii) {
      return ii.endsWith(" Ore")
    }
    const oQ = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      FQ = [],
      xQ = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: oQ,
        plan: null,
        atomic: FQ
      },
      aQ = "buildAFactory2Game:",
      AQ = new Set(["Splitter", "Sorting Gate"]),
      MQ = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class bQ {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = ii, this.planAt = ui, this.tierOf = Ui, this.ov = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = xQ, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(ii, ui, Ui) {
        var ei, Ri, Wi;
        let mi = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const li = null !== (ei = null === (Ri = ii.jK(ui)) || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ei ? ei : null,
          Gi = ii.isPlayerCrouching(ui),
          Ii = 0 === Ui ? null : this.resolve(ii, Ui),
          vi = null !== Ii && null !== mi && AQ.has(Ii.rootName) && function(ii, ui) {
            return MQ.some((Ui => {
              let [ei, Ri] = Ui;
              const Wi = ii.getBlockId(ui[0] + ei, ui[1], ui[2] + Ri);
              return 0 !== Wi && "Express Belt" === ii.getMetaInfo(Wi).rootName
            }))
          }(ii, mi),
          Si = this.updatePlan(0 === Ui ? null : mi),
          Pi = this.tierOf(),
          Di = null === mi ? null : (0, HQ.f)(Ui),
          Zi = null !== Di && null !== mi && (0, HQ.g)(function(ii) {
            return (ui, Ui, ei) => ii.getBlockId(ui, Ui, ei)
          }(ii), mi[0], mi[1], mi[2], Di),
          Xi = this.readAfloat(ii, Ui, mi);
        if (Ui === this.ov && Zi === this.missesMaker && Xi === this.afloat && li === this.held && Gi === this.crouching && vi === this.express && Pi === this.tier && !Si && (!this.targetsLive || !this.liveMoved(mi))) return;
        this.ov = Ui, this.missesMaker = Zi, this.afloat = Xi, this.held = li, this.crouching = Gi, this.express = vi;
        const Qi = vi && Ii ? function(ii) {
          if (null === ii.info) return null;
          return ii.express ??= {
            ...ii.info,
            detail: `${aQ}lookKeepsUpExpress`,
            detailItem: null
          }, ii.express
        }(Ii) : null !== Ii && Zi && null !== Di ? this.besideMaker(Ii, Ui, Di) : null !== Ii && Xi ? this.hanging(Ii) : null !== (Wi = null === Ii || void 0 === Ii ? void 0 : Ii.info) && void 0 !== Wi ? Wi : null;
        this.tier = Pi;
        const zi = Ii && Qi ? function(ii, ui) {
          var Ui, ei;
          const Ri = ki.n[ii];
          if (!ii.endsWith(" Ore") || "rock" !== (null === Ri || void 0 === Ri ? void 0 : Ri.harvestType) || 0 === Ri.harvestLevel) return null;
          const Wi = null !== (Ui = Ri.harvestLevel) && void 0 !== Ui ? Ui : 0,
            mi = ui ? Hm.l[ui] : void 0;
          if ("rock" === (null === mi || void 0 === mi ? void 0 : mi.harvests) && (null !== (ei = mi.level) && void 0 !== ei ? ei : 0) >= Wi) return null;
          const li = (Gi = Wi, Ye(EQ, Gi));
          var Gi;
          if (null === li) return null;
          const Ii = (0, AR.d)(li),
            vi = /^[AEIOU]/.test(li) ? "An" : "";
          if ("rock" === (null === mi || void 0 === mi ? void 0 : mi.harvests) && ui) return {
            key: `${aQ}lookToolTooWeak${vi}`,
            held: (0, AR.d)(ui),
            needed: Ii
          };
          return {
            key: li === ze[0] ? `${aQ}lookNeedAnyPickaxe` : `${aQ}lookNeedPickaxe${vi}`,
            held: null,
            needed: Ii
          }
        }(Ii.rootName, li) : null;
        this.targetsLive = !0 === (null === Ii || void 0 === Ii ? void 0 : Ii.live) && null !== mi;
        let Yi = null;
        this.targetsLive && Ii && mi && this.live && (this.livePos[0] = mi[0], this.livePos[1] = mi[1], this.livePos[2] = mi[2], this.liveVersion = this.live.version(), Yi = this.live.line(Ii.rootName, mi));
        const di = null === Qi ? oQ : function(ii, ui, Ui) {
            const ei = function(ii, ui, Ui) {
              const ei = qU(ii);
              if (null === ei) return null;
              const Ri = `${yQ}lookPortMode_${ei}`,
                Wi = ne(ui);
              if (Wi && Ui) return {
                mode: null,
                detail: Ri,
                next: `${yQ}lookWrenchPickUp`,
                nextState: null
              };
              const mi = hU(ii),
                li = null === mi ? null : qU(mi);
              return null === li ? {
                mode: null,
                detail: Ri,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Ri,
                next: Wi ? `${yQ}lookWrenchNext` : `${yQ}lookPortWrench`,
                nextState: `${yQ}lookPortState_${li}`
              }
            }(ii, ui, Ui);
            if (null !== ei) return ei;
            const Ri = Me(ii, ui, Ui);
            return null === Ri.mode && null === Ri.next ? oQ : Ri
          }(ii.blockIdToBlockName(Ui), li, Gi),
          si = this.plan,
          Oi = Ii && Qi ? this.rowsOf(Ii.rootName, Pi) : FQ,
          ti = this.snapshot;
        if (!(null === Qi ? !ti.visible : ti.visible && Qi === ti.info && (Ti = zi, qi = ti.tool, Ti === qi || null !== Ti && null !== qi && Ti.key === qi.key && Ti.held === qi.held && Ti.needed === qi.needed) && function(ii, ui) {
            return ii === ui || null !== ii && null !== ui && ii.key === ui.key && JSON.stringify([ii.params, ii.keys]) === JSON.stringify([ui.params, ui.keys])
          }(Yi, ti.live) && function(ii, ui) {
            return ii.mode === ui.mode && ii.detail === ui.detail && ii.next === ui.next && ii.nextState === ui.nextState
          }(di, ti.wrench) && qZ(si, ti.plan) && Oi === ti.atomic)) {
          var Ti, qi;
          this.snapshot = null === Qi ? {
            ...ti,
            visible: !1
          } : {
            info: Qi,
            visible: !0,
            tool: zi,
            live: Yi,
            wrench: di,
            plan: si,
            atomic: Oi
          };
          for (const ii of this.listeners) ii()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = xQ, this.ov = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(ii, ui, Ui) {
        if (null === Ui || 0 === ui || !li() || !cQ(this.resolve(ii, ui).rootName)) return !1;
        const ei = `${Ui[0]},${Ui[1]},${Ui[2]},${ui}`,
          Ri = performance.now();
        return ei === this.afloatKey && Ri - this.afloatAt < JQ ? this.afloat : (this.afloatKey = ei, this.afloatAt = Ri, function(ii, ui) {
          for (const [Ui, ei, Ri] of KQ) {
            const Wi = ui(ii[0] + Ui, ii[1] + ei, ii[2] + Ri);
            if (void 0 === Wi || null !== Wi && !cQ(Wi)) return !1
          }
          return !0
        }(Ui, ((ui, Ui, ei) => function(ii, ui, Ui, ei) {
          if (!ii.isBlockInLoadedChunk(ui, Ui, ei)) return;
          const Ri = ii.getBlockId(ui, Ui, ei);
          return 0 === Ri ? null : ii.getMetaInfo(Ri).rootName
        }(ii, ui, Ui, ei))))
      }
      liveMoved(ii) {
        var ui;
        const {
          livePos: Ui
        } = this;
        return null === ii || ii[0] !== Ui[0] || ii[1] !== Ui[1] || ii[2] !== Ui[2] || (null === (ui = this.live) || void 0 === ui ? void 0 : ui.version()) !== this.liveVersion
      }
      updatePlan(ii) {
        const ui = null === ii ? "" : ii.join(","),
          Ui = performance.now();
        if (ui === this.planPos && Ui - this.planMs < 250) return !1;
        this.planPos = ui, this.planMs = Ui;
        const ei = null === ii ? null : this.planAt([ii[0], ii[1], ii[2]]),
          Ri = !qZ(ei, this.plan);
        return this.plan = ei, Ri
      }
      besideMaker(ii, ui, Ui) {
        let {
          info: ei
        } = ii;
        if (null === ei) return null;
        let Ri = this.besideMakerById.get(ui);
        if (void 0 === Ri) {
          const ii = "cryo" === Ui ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Ri = {
            ...ei,
            detail: `${aQ}${ii}`,
            detailItem: null
          }, this.besideMakerById.set(ui, Ri)
        }
        return Ri
      }
      hanging(ii) {
        let {
          info: ui,
          rootName: Ui
        } = ii;
        if (null === ui) return null;
        let ei = this.afloatByRoot.get(Ui);
        return void 0 === ei && (ei = {
          ...ui,
          detail: `${aQ}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Ui, ei)), ei
      }
      rowsOf(ii, ui) {
        if (null === ui) return FQ;
        const Ui = `${ii}|${ui}`;
        let ei = this.rowsByKey.get(Ui);
        if (void 0 === ei) {
          const Ri = function(ii, ui) {
            var Ui;
            if (!(ii in hu)) return [];
            const ei = null !== (Ui = gu[ii]) && void 0 !== Ui ? Ui : [],
              Ri = new Map;
            for (const mi of rW(ii, ui))
              if ((ei.includes(mi) || gW(mi.output) && qW(mi.output) > Wu(ii)) && qW(mi.output) <= ui) {
                var Wi;
                const ii = null !== (Wi = Ri.get(mi.output)) && void 0 !== Wi ? Wi : [];
                ii.push(mi.input), Ri.set(mi.output, ii)
              } return jW([...Ri], (ii => {
              let [ui] = ii;
              return -qW(ui)
            })).map((ii => {
              let [ui, Ui] = ii;
              return {
                output: ui,
                inputs: Ui
              }
            }))
          }(ii, ui);
          ei = Ri.length > 0 ? Ri : FQ, this.rowsByKey.set(Ui, ei)
        }
        return ei
      }
      resolve(ii, ui) {
        const {
          rootId: Ui,
          rootName: ei
        } = ii.getMetaInfo(ui), Ri = (0, mU.i)(ei) ? ui : Ui;
        let Wi = this.byRootId.get(Ri);
        const mi = li();
        if (void 0 === Wi || Wi.nuclear !== mi) {
          var Gi;
          const Ui = function(ii) {
            return he(EQ, ii, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ii)
          }(ei, ii.blockIdToBlockName(ui));
          Wi = {
            info: Ui,
            rootName: ei,
            live: null !== Ui && !0 === (null === (Gi = this.live) || void 0 === Gi ? void 0 : Gi.handles(ei)),
            nuclear: mi
          }, this.byRootId.set(Ri, Wi)
        }
        return Wi
      }
    }
    const JQ = 500;
    var wQ = Ui(6929);
    const BQ = (0, ei.memo)((function(ii) {
        var ui, Ui;
        let {
          store: Ri
        } = ii;
        const {
          t: Wi
        } = (0, XR.H)(), [mi, li] = (0, ei.useState)(null), {
          top: Gi
        } = (0, wQ.M)(mi), [Ii, vi] = (0, ei.useState)((() => Ri.get()));
        (0, ei.useEffect)((() => (vi(Ri.get()), Ri.subscribe((() => {
          vi(Ri.get())
        })))), [Ri]);
        const Si = null !== Ii.info;
        (0, ei.useEffect)((() => {
          if (null === Gi || !Si) return;
          const ii = document.documentElement;
          return ii.style.setProperty("--baf2-look-target-top", `${Gi}px`), () => {
            ii.style.removeProperty("--baf2-look-target-top")
          }
        }), [Gi, Si]);
        const {
          isTouchScreen: Pi
        } = (0, mR.j)(["isTouchScreen"]), Di = (0, GR.l)().length > 0, {
          info: Zi,
          tool: Xi,
          live: Qi,
          wrench: zi,
          atomic: Yi
        } = Ii, di = Ii.visible && !Di;
        if (null === Zi) return null;
        const si = null !== zi.detail ? Wi(zi.detail) : null !== (ui = Ii.plan) && void 0 !== ui && ui.ctrl ? Wi("buildAFactory2Game:lookPlanCtrl") : null !== Zi.detail ? Wi(Zi.detail, null === Zi.detailItem ? void 0 : {
          item: Wi(Zi.detailItem)
        }) : null;
        return (0, SW.jsxs)("div", {
          ref: li,
          className: SR()("Baf2LookTarget", {
            Visible: di
          }),
          style: null === Gi ? void 0 : {
            top: Gi
          },
          "aria-hidden": !di,
          children: [(0, SW.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: Wi(Zi.name)
          }), null !== Ii.plan && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Wi(Ii.plan.key, {
              kind: Wi(Ii.plan.kindKey),
              w: String(Ii.plan.w),
              h: String(Ii.plan.h),
              d: String(Ii.plan.d),
              count: String(Ii.plan.count)
            })
          }), void 0 !== (null === (Ui = Ii.plan) || void 0 === Ui ? void 0 : Ui.why) && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Wi(Ii.plan.why)
          }), null !== zi.mode && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Wi(zi.mode)
          }), null !== Xi ? (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: Wi(Xi.key, {
              item: Wi(Xi.needed),
              held: null === Xi.held ? "" : Wi(Xi.held)
            })
          }) : null !== Qi ? (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Wi(Qi.key, NG(Wi, Qi))
          }) : null !== si && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: si
          }), Yi.length > 0 && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Wi("buildAFactory2Game:lookAtomicRecipes", {
              list: Yi.map((ii => {
                let {
                  output: ui,
                  inputs: Ui
                } = ii;
                const ei = Ui.length > 1 ? ` ${Wi("buildAFactory2Game:recipeMore",{count:String(Ui.length-1)})}` : "";
                return `${Wi((0,AR.d)(Ui[0]))}${ei} \u2192 ${Wi((0,AR.d)(ui))}`
              })).join(", ")
            })
          }), null !== zi.next && (0, SW.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: Wi(zi.next, {
              state: null === zi.nextState ? "" : Wi(zi.nextState),
              use: Wi(Pi ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      pQ = [],
      LQ = [
        [0, -1, 0]
      ];

    function CQ(ii) {
      const ui = [ii];
      for (let Ui = 1; Ui <= 4; Ui++) Ui > 1 && ui.push(`${ii}|meta|rot${Ui}`), ui.push(`${ii}|meta|rot${Ui}|Running`);
      return ui
    }

    function iz(ii, ui) {
      return [Math.floor(ii[0] / ui), Math.floor(ii[1] / ui), Math.floor(ii[2] / ui)]
    }

    function uz(ii, ui, Ui) {
      return `${ii},${ui},${Ui}`
    }

    function Uz(ii) {
      const ui = ii.split("|")[0];
      if (!uU(ui)) return pQ;
      const Ui = hu[ui];
      if (bu(Ui)) return LQ;
      const ei = iQ(ii);
      return Ju(Ui) ? [
        [-ei[0], -ei[1], -ei[2]]
      ] : PR(Ui) ? function(ii, ui) {
        const Ui = ii[0] - 2 * ui[0],
          ei = ii[2] - 2 * ui[2],
          Ri = [];
        for (let Wi = -1; Wi <= 1; Wi++)
          for (let ui = -1; ui <= 1; ui++) Ri.push([Ui + Wi, ii[1], ei + ui]);
        return Ri
      }([0, 0, 0], ei) : pQ
    }
    const ez = [.5, .5, .5],
      Rz = [.2, .8, .3],
      Wz = [.45, 1, .5];
    class mz {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(ii) {
        this.indexed = !0;
        for (const ui of du)
          for (const Ui of CQ(ui)) {
            const ui = ii.blockNameToBlockId(Ui, !0),
              ei = Uz(Ui);
            null !== ui && ei.length > 0 && (this.offsetsList.push(ei), this.offsetsIndexById[ui] = this.offsetsList.length)
          }
      }
      onAfterRender(ii, ui) {
        this.indexed || this.index(ii);
        const Ui = performance.now();
        if (Ui - this.lastCheckMs < 100) return;
        this.lastCheckMs = Ui, this.checks++;
        const ei = wD.e.HS,
          [Ri, Wi, mi] = iz(ui, ei);
        let li = !1;
        const Gi = [];
        let Ii = 0;
        for (let vi = Ri - 2; vi <= Ri + 2; vi++)
          for (let ui = Wi - 1; ui <= Wi + 1; ui++)
            for (let Ri = mi - 2; Ri <= mi + 2; Ri++) {
              const Wi = Ii++,
                mi = uz(vi, ui, Ri),
                Si = ii.getChunkVersion(vi, ui, Ri);
              let Pi = this.chunks.get(mi);
              null !== Si ? (Pi || (Pi = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(mi, Pi)), Pi.seenAt = this.checks, Pi.checkedVersion !== Si && (Pi.checkedVersion = Si, li = !0), Pi.scannedVersion !== Si && Ui - Pi.scannedAt >= 500 && Gi.push({
                slot: Wi,
                entry: Pi,
                origin: [vi * ei, ui * ei, Ri * ei]
              })) : (li ||= void 0 !== Pi, this.chunks.delete(mi))
            }
        this.scanDue(ii, Gi) && (li = !0);
        for (const [vi, Si] of this.chunks) Si.seenAt !== this.checks && (li ||= Si.machines.length > 0, this.chunks.delete(vi));
        for (const vi of this.chunks.values())
          for (const [ui, Ui, ei] of vi.cellChunks)(Math.abs(ui - Ri) > 2 || Math.abs(Ui - Wi) > 1 || Math.abs(ei - mi) > 2) && this.watchCellChunk(ii, ui, Ui, ei) && (li = !0);
        for (const [vi, Si] of this.cellChunks) Si.seenAt !== this.checks && this.cellChunks.delete(vi);
        li && this.refresh(ii)
      }
      dispose(ii) {
        this.clearMeshes(ii), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(ii, ui) {
        const Ui = Math.max(ui.findIndex((ii => {
          let {
            slot: ui
          } = ii;
          return ui >= this.scanFrom
        })), 0);
        let ei = 96;
        for (let Ri = 0; Ri < ui.length; Ri++) {
          const {
            slot: Wi,
            entry: mi,
            origin: li
          } = ui[(Ui + Ri) % ui.length];
          if (ei -= this.scan(ii, mi, li), ei <= 0) {
            this.scanFrom = Wi + 1;
            break
          }
        }
        return ui.length > 0
      }
      scan(ii, ui, Ui) {
        let [ei, Ri, Wi] = Ui;
        const mi = wD.e.HS,
          li = this.hits;
        li.length = 0;
        const Gi = ii.scanBlocks(ei, Ri, Wi, ei + mi, Ri + mi, Wi + mi, this.offsetsIndexById, li),
          Ii = [];
        for (let vi = 0; vi < li.length; vi += 4) Ii.push({
          pos: [li[vi], li[vi + 1], li[vi + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[li[vi + 3]] - 1]
        });
        return ui.machines = Ii, ui.cellChunks = function(ii, ui) {
          const Ui = new Set,
            ei = [];
          for (const {
              pos: Ri,
              offsets: Wi
            }
            of ii)
            for (const [ii, mi, li] of Wi) {
              const Wi = iz([Ri[0] + ii, Ri[1] + mi, Ri[2] + li], ui),
                Gi = uz(...Wi);
              Ui.has(Gi) || (Ui.add(Gi), ei.push(Wi))
            }
          return ei
        }(Ii, mi), ui.scannedVersion = ui.checkedVersion, ui.scannedAt = performance.now(), Math.max(Gi, 1)
      }
      watchCellChunk(ii, ui, Ui, ei) {
        const Ri = uz(ui, Ui, ei),
          Wi = ii.getChunkVersion(ui, Ui, ei),
          mi = this.cellChunks.get(Ri);
        return null === Wi ? this.cellChunks.delete(Ri) : (null === mi || void 0 === mi ? void 0 : mi.version) === Wi ? (mi.seenAt = this.checks, !1) : (this.cellChunks.set(Ri, {
          version: Wi,
          seenAt: this.checks
        }), !0)
      }
      refresh(ii) {
        const ui = function(ii, ui) {
            const Ui = new Set,
              ei = [];
            for (const {
                pos: Ri,
                offsets: Wi
              }
              of ii)
              for (const [ii, mi, li] of Wi) {
                const Wi = Ri[0] + ii,
                  Gi = Ri[1] + mi,
                  Ii = Ri[2] + li,
                  vi = `${Wi},${Gi},${Ii}`;
                Ui.has(vi) || (Ui.add(vi), ui(Wi, Gi, Ii) && ei.push([Wi, Gi, Ii]))
              }
            return ei
          }([...this.chunks.values()].flatMap((ii => ii.machines)), ((ui, Ui, ei) => ii.isBlockInLoadedChunk(ui, Ui, ei) && 0 === ii.getBlockId(ui, Ui, ei))),
          Ui = ui.join(";");
        Ui !== this.shownKey && (this.shownKey = Ui, this.clearMeshes(ii), ui.length > 0 && (this.meshes = [this.build(ii, ui, !1), this.build(ii, ui, !0)]))
      }
      build(ii, ui, Ui) {
        const ei = ui[0],
          Ri = [],
          Wi = [];
        for (const [mi, li, Gi] of ui)(0, BD.g)(Ri, Wi, [mi - ei[0] + .5, li - ei[1] + .5, Gi - ei[2] + .5], ez, Ui);
        return ii.createGameMesh({
          positions: Ri,
          indices: Wi
        }, {
          rgb: Ui ? Wz : Rz,
          alpha: .4
        }, ei)
      }
      clearMeshes(ii) {
        for (const ui of this.meshes) ii.disposeGameMesh(ui);
        this.meshes = []
      }
    }
    const lz = 1 / .6,
      Gz = 200,
      Iz = {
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
      Sz = 2 * Math.PI / 3;
    class Pz {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Iz;
        this.style = ii, this.particles = null, this.points = new Float32Array(800), this.budget = Gz, this.lastMs = 0
      }
      static blade() {
        return new Pz(vz)
      }
      GP(ii, ui) {
        const Ui = Math.min(ui.arcStruck, ui.arcPoints.length);
        this.draw(ii, [ui.arcFrom, ...ui.arcPoints], ui.arcPoints.slice(0, Ui))
      }
      onBlade(ii, ui) {
        const [Ui, ei, Ri] = ui.bladeCentre, [Wi, mi] = ui.bladeFacing, li = Ui - 1.5 * Wi, Gi = Ri - 1.5 * mi, Ii = Math.atan2(mi, Wi), vi = [];
        for (let Si = 0; Si <= 8; Si++) {
          const ii = Ii - Sz / 2 + Sz * Si / 8;
          vi.push([li + 2.5 * Math.cos(ii), ei, Gi + 2.5 * Math.sin(ii)])
        }
        this.draw(ii, vi, ui.bladeStruck)
      }
      dispose() {
        var ii;
        null === (ii = this.particles) || void 0 === ii || ii.stop(), this.particles = null
      }
      draw(ii, ui, Ui) {
        if (!ii.particlesEnabled() || ui.length < 2) return;
        const ei = performance.now();
        this.budget = Math.min(Gz, this.budget + (ei - this.lastMs) / 1e3 * Gz), this.lastMs = ei;
        const Ri = [];
        let Wi = 0,
          mi = ui[0];
        for (const zi of ui.slice(1)) {
          const ii = Math.min(48, Math.round(Math.hypot(zi[0] - mi[0], zi[1] - mi[1], zi[2] - mi[2]) * this.style.perBlock));
          Ri.push([mi, zi, ii]), Wi += ii, mi = zi
        }
        const li = Ui.length;
        Wi += 10 * li;
        const Gi = Wi > this.budget ? this.budget / Wi : 1;
        if (0 === Wi || Gi * Wi < 1) return;
        const Ii = ui[0],
          [vi, Si, Pi] = Ii,
          Di = this.points;
        let Zi = 0;
        const Xi = (ii, ui, Ui, ei) => {
          const Ri = 4 * Zi;
          Di[Ri] = ii - vi, Di[Ri + 1] = ui - Si, Di[Ri + 2] = Ui - Pi, Di[Ri + 3] = ei, Zi++
        };
        Ri.forEach(((ii, ui) => {
          let [Ui, ei, Ri] = ii;
          const Wi = Math.min(Math.floor(Ri * Gi), Gz - Zi),
            mi = Math.hypot(ei[0] - Ui[0], ei[1] - Ui[1], ei[2] - Ui[2]),
            li = 0 === ui && mi > 0 ? Math.min(.5, .1 * mi) / mi : 0;
          for (let Gi = 0; Gi < Wi; Gi++) {
            const ii = li + (Gi + .5) / Wi * (1 - li);
            Xi(Ui[0] + (ei[0] - Ui[0]) * ii, Ui[1] + (ei[1] - Ui[1]) * ii, Ui[2] + (ei[2] - Ui[2]) * ii, .15)
          }
        }));
        const Qi = Math.floor(10 * Gi);
        for (let zi = 0; zi < li; zi++) {
          const [ii, ui, ei] = Ui[zi];
          for (let Ui = 0; Ui < Qi && Zi < Gz; Ui++) Xi(ii, ui, ei, 2.5)
        }
        this.budget -= Zi, this.particles ??= ii.createParticles(function(ii) {
          const [ui, Ui] = ii.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: ii.life[0] / lz,
            maxLifeTime: ii.life[1] / lz,
            minSize: ii.size[0],
            maxSize: ii.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [ui[0], ui[1], ui[2], 1],
              maxColor: [Ui[0], Ui[1], Ui[2], 1]
            }, {
              timeFraction: 1,
              minColor: [ui[0], ui[1], ui[2], 0],
              maxColor: [Ui[0], Ui[1], Ui[2], 0]
            }],
            blendMode: Ql.d.Add
          }
        }(this.style), {
          pos: Ii
        }), this.particles.emitPoints(Ii, Di, Zi)
      }
    }
    const Dz = new Set(["Sky Spring"]);

    function Zz(ii, ui, Ui) {
      const ei = ii.split("|")[0];
      return "Air" !== ui || Ui || ! function(ii) {
        const ui = ii.split("|")[0];
        return void 0 !== Lu[ui] || Dz.has(ui)
      }(ei) ? null : ii
    }
    class Xz {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(ii) {
        const ui = ii - this.lastTapAt >= 300;
        return this.lastTapAt = ii, ui
      }
    }
    class Qz {
      constructor() {
        this.presses = new Xz, this.predicted = null
      }
      tap(ii, ui) {
        const Ui = this.presses.isNewPress(ui);
        return Ui && (this.predicted = {
          station: ii,
          at: ui
        }), Ui
      }
      consumeServerOpen(ii, ui) {
        const Ui = this.predicted;
        return !(null === Ui || Ui.station !== ii || ui - Ui.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class zz {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(ii, ui) {
        return ii && (this.thrustAt = ui), ui - this.thrustAt < 200
      }
    }
    const Yz = [.1, .05, .1],
      dz = {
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
        blendMode: Ql.d.OneOne
      };
    class sz {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new zz, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      GP(ii, ui) {
        for (const [Ui, ei] of ui.baf2JetFlames) ii.isLocalPlayer(Ui) || (ei ? this.lit.add(Ui) : this.lit.delete(Ui))
      }
      onAfterRender(ii, ui) {
        const Ui = performance.now(),
          ei = this.hold.lit(this.selfThrusting(ii, ui), Ui);
        for (const [Ri, Wi] of this.flames)(Ri === ui ? ei : this.lit.has(Ri)) || this.setEmitting(Wi, !1), Ri === ui || ii.getPositionView(Ri) ? !Wi.emitting && Ui - Wi.offAt >= 1300 && (Wi.particles.stop(), this.flames.delete(Ri)) : (Wi.particles.dispose(), this.flames.delete(Ri), this.lit.delete(Ri));
        ei && this.draw(ii, ui, ui);
        for (const Ri of this.lit) this.draw(ii, ui, Ri)
      }
      dispose() {
        for (const ii of this.flames.values()) ii.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(ii, ui) {
        var Ui;
        const ei = ii.getLocalPlayerMovement();
        return !!ei && (null !== (Ri = {
          option: null !== (Ui = ii.getClientOption(ui, "jumpHoldThrust")) && void 0 !== Ui ? Ui : null,
          jumping: ei.jumpHeld,
          onGround: ei.onGround,
          alive: ii.isAlive(ui)
        }).option && Ri.option.maxUpSpeed >= 0 && Ri.jumping && !Ri.onGround && Ri.alive);
        var Ri
      }
      draw(ii, ui, Ui) {
        var ei, Ri;
        const Wi = this.pos;
        if (!ii.readDrawnPosition(Ui, Wi)) return;
        const mi = ii.readDrawnPosition(ui, this.camera) ? this.camera : Wi;
        if (!((Wi[0] - mi[0]) ** 2 + (Wi[1] - mi[1]) ** 2 + (Wi[2] - mi[2]) ** 2 < 1600) || !ii.particlesEnabled()) {
          const ii = this.flames.get(Ui);
          return void(ii && this.setEmitting(ii, !1))
        }
        const li = null !== (ei = this.flames.get(Ui)) && void 0 !== ei ? ei : this.create(ii, Ui, Wi),
          Gi = null !== (Ri = ii.getDrawnHeading(Ui)) && void 0 !== Ri ? Ri : 0,
          Ii = this.at;
        Ii[0] = Wi[0] - .35 * Math.sin(Gi), Ii[1] = Wi[1] + 1.05, Ii[2] = Wi[2] - .35 * Math.cos(Gi), li.particles.moveTo(Ii), this.setEmitting(li, !0)
      }
      setEmitting(ii, ui) {
        ii.emitting !== ui && (ii.emitting = ui, ui || (ii.offAt = performance.now()), ii.particles.setEmitRate(ui ? 60 : 0))
      }
      create(ii, ui, Ui) {
        const ei = {
          particles: ii.createParticles(dz, {
            pos: Ui,
            half: Yz
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(ui, ei), ei
      }
    }

    function Oz(ii) {
      return "Reactor Frame" === wU("reactor", ii)
    }

    function tz(ii) {
      return jU("reactor", ii) && !Oz(ii) && (ii.startsWith("Reactor Glass") || ii.startsWith("Reactor Port"))
    }
    const Tz = "baf2Goal";
    class qz {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [OR.h.subscribe("setDirectionArrow", (ii => {
          let {
            id: ui,
            position: Ui
          } = ii;
          ui === Tz && (this.goal = Ui, this.checkedAt = -1 / 0)
        })), OR.h.subscribe("clearDirectionArrow", (ii => {
          let {
            id: ui
          } = ii;
          null !== ui && ui !== Tz || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const ii of this.subs) OR.h.unsubscribe(ii)
      }
      sideOf(ii, ui, Ui, ei) {
        const Ri = this.goal;
        if (!Ri) return 0;
        Ui - this.checkedAt > 1e3 && (this.checkedAt = Ui, this.open = function(ii, ui) {
          const [Ui, ei, Ri] = ii.map(Math.floor);
          if (!tz(ui(Ui, ei, Ri))) return null;
          for (const [Wi, mi] of [
              [1, 0],
              [0, 1]
            ]) {
            const ii = ui(Ui + Wi, ei, Ri + mi),
              li = ui(Ui - Wi, ei, Ri - mi);
            if (Oz(li) && tz(ii)) return [Wi, 0, mi];
            if (Oz(ii) && tz(li)) return [0 - Wi, 0, 0 - mi]
          }
          return null
        }(Ri, ((ui, Ui, ei) => ii.blockIdToBlockName(ii.getBlockId(ui, Ui, ei)))));
        const Wi = this.open;
        if (!Wi) return 0;
        const mi = ei(Ri);
        if (Math.abs(mi.x - ui.x) > .05 || Math.abs(mi.y - ui.y) > .05) return 0;
        const li = ei([Ri[0] + Wi[0], Ri[1], Ri[2] + Wi[2]]).x - mi.x;
        return Math.abs(li) < .3 ? 0 : li > 0 ? 1 : -1
      }
    }
    class hz {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new qz, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.JD = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.vY = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((ii => {
          for (const ui of ii) ui.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(ui.target, ui.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.JD || this.clear()
        }, window.addEventListener("resize", this.vY)
      }
      onAfterRender(ii, ui) {
        var Ui;
        this.api = ii, this.project = null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.projectWorldPosToScreenPos) && void 0 !== Ui ? Ui : null, this.queued || this.JD || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.JD = !0;
        for (const ii of this.moved.keys()) ii.style.transform = "";
        this.moved.clear();
        for (const ii of this.sideLabels.keys()) ii.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.vY)
      }
      clear() {
        for (const Wi of this.moved.keys()) Wi.isConnected || this.moved.delete(Wi);
        for (const Wi of this.sideLabels.keys()) Wi.isConnected || this.sideLabels.delete(Wi);
        if (0 === this.arrows.length) return;
        const ii = performance.now(),
          ui = ii - this.refreshedAt > 1e3;
        ui && (this.refreshedAt = ii, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Ui = this.trackerBox(),
          ei = this.barsBox(),
          Ri = this.toastBox(ui);
        (Ui || ei || Ri) && ui && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let Wi = 0; Wi < this.arrows.length; Wi++) {
          const ui = this.arrows[Wi];
          this.labelOffsets.set(ui, this.runLabelAside(ui, ii));
          const mi = (Ui ? this.shiftLeftOf(ui, Ui) : 0) || this.shiftOnScreen(ui),
            li = Math.min(ei ? this.liftAbove(ui, ei, mi) : 0, Ri ? this.liftAbove(ui, Ri, mi) : 0),
            Gi = this.moved.get(ui);
          if (0 !== mi || 0 !== li) {
            const ii = 0 === li ? `translateX(${mi}px)` : `translate(${mi}px, ${li}px)`;
            Gi !== ii && (ui.style.transform = ii, this.moved.set(ui, ii))
          } else void 0 !== Gi && (ui.style.transform = "", this.moved.delete(ui))
        }
      }
      trackerBox() {
        var ii, ui;
        const Ui = null !== (ii = this.tracker) && void 0 !== ii && ii.isConnected ? this.tracker : null !== (ui = this.trackers[0]) && void 0 !== ui ? ui : null;
        if (Ui !== this.tracker && this.watch(Ui), this.boxStale && Ui) {
          var ei, Ri, Wi;
          this.boxStale = !1;
          const ii = Ui.closest(".NoRoom") ? null : Ui.getBoundingClientRect(),
            ui = ii && ii.width > 0 ? null === (ei = this.hud) || void 0 === ei ? void 0 : ei.getBoundingClientRect() : void 0,
            mi = ii && ui ? Math.max(ii.top, ui.top) : null !== (Ri = null === ii || void 0 === ii ? void 0 : ii.top) && void 0 !== Ri ? Ri : 0,
            li = ii && ui ? Math.min(ii.bottom, ui.bottom) : null !== (Wi = null === ii || void 0 === ii ? void 0 : ii.bottom) && void 0 !== Wi ? Wi : 0;
          this.box = ii && ii.width > 0 && li > mi ? {
            left: ii.left,
            top: mi,
            right: ii.right,
            bottom: li
          } : null
        }
        return Ui ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var ii;
          this.barsStale = !1;
          const ui = null === (ii = this.statBars[0]) || void 0 === ii ? void 0 : ii.getBoundingClientRect();
          this.bars = ui && ui.width > 0 && ui.height > 0 ? {
            left: ui.left,
            top: ui.top,
            right: ui.right,
            bottom: ui.bottom
          } : null
        }
        return this.bars
      }
      toastBox(ii) {
        var ui;
        const Ui = null !== (ui = this.toasts[0]) && void 0 !== ui ? ui : null;
        if (Ui !== this.toastEl || ii && Ui) {
          this.toastEl = Ui;
          const ii = null === Ui || void 0 === Ui ? void 0 : Ui.getBoundingClientRect();
          this.toast = ii && ii.width > 0 && ii.height > 0 ? {
            left: ii.left,
            top: ii.top,
            right: ii.right,
            bottom: ii.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(ii, ui, Ui) {
        var ei;
        const Ri = this.anchorOf(ii);
        if (!Ri) return 0;
        const Wi = Ri.x + Ui + (null !== (ei = this.labelOffsets.get(ii)) && void 0 !== ei ? ei : 0),
          {
            halfWidth: mi,
            labelled: li
          } = this.extentOf(ii),
          Gi = Ri.y + this.em * (li ? 6.2 : 3);
        return Gi < ui.top - 6 || Wi + mi < ui.left - 6 || Wi - mi > ui.right + 6 ? 0 : ui.top - 6 - Gi
      }
      watch(ii) {
        var ui, Ui;
        this.tracker && this.sizes.unobserve(this.tracker), null === (ui = this.hud) || void 0 === ui || ui.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = ii, this.hud = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.closest(".Baf2QuestHud")) && void 0 !== Ui ? Ui : null, this.box = null, this.boxStale = !0, ii && this.sizes.observe(ii), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(ii, ui) {
        var Ui;
        const ei = this.anchorOf(ii);
        if (!ei) return 0;
        const {
          y: Ri
        } = ei, Wi = ei.x + (null !== (Ui = this.labelOffsets.get(ii)) && void 0 !== Ui ? Ui : 0), mi = this.em, {
          halfWidth: li,
          labelled: Gi
        } = this.extentOf(ii), Ii = Ri - mi, vi = Wi + li;
        return Ri + mi * (Gi ? 6.2 : 3) < ui.top || Ii > ui.bottom || vi < ui.left - 6 || Wi - li > ui.right ? 0 : Math.max(ui.left - 6 - vi, 6 - (Wi - li))
      }
      shiftOnScreen(ii) {
        var ui;
        const Ui = this.anchorOf(ii);
        if (!Ui) return 0;
        const {
          halfWidth: ei
        } = this.extentOf(ii), Ri = Ui.x + (null !== (ui = this.labelOffsets.get(ii)) && void 0 !== ui ? ui : 0), Wi = Ri + ei - (this.innerWidth - 6);
        return Wi > 0 ? -Wi : Math.max(0, 6 - (Ri - ei))
      }
      runLabelAside(ii, ui) {
        var Ui;
        let ei = null;
        for (let mi = 0; mi < ii.children.length; mi++) ii.children[mi].classList.contains("DirectionArrowLabel") && (ei = ii.children[mi]);
        if (!ei) return 0;
        const Ri = ii.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(ii) : null,
          Wi = (Ri && this.api ? this.side.sideOf(this.api, {
            x: Ri.x / this.innerWidth * 100,
            y: Ri.y / this.innerHeight * 100
          }, ui, this.project) : 0) * this.halfWidthOf(ei);
        return Wi !== (null !== (Ui = this.sideLabels.get(ei)) && void 0 !== Ui ? Ui : 0) && (ei.style.transform = 0 === Wi ? "" : `translateX(-50%) translateX(${Wi}px)`, 0 === Wi ? this.sideLabels.delete(ei) : this.sideLabels.set(ei, Wi)), Wi
      }
      extentOf(ii) {
        let ui = this.em,
          Ui = !1;
        for (let ei = 0; ei < ii.children.length; ei++) {
          const Ri = ii.children[ei],
            Wi = Ri.classList.contains("DirectionArrowLabel");
          Ui ||= Wi, (Wi || Ri.classList.contains("DirectionArrowDistance")) && (ui = Math.max(ui, this.halfWidthOf(Ri)))
        }
        return {
          halfWidth: ui,
          labelled: Ui
        }
      }
      halfWidthOf(ii) {
        let ui = this.halfWidths.get(ii);
        return void 0 === ui && (ui = ii.offsetWidth / 2, this.halfWidths.set(ii, ui), this.sizes.observe(ii), this.labels.add(ii)), ui
      }
      forgetGoneLabels() {
        for (const ii of this.labels) ii.isConnected || (this.sizes.unobserve(ii), this.halfWidths.delete(ii), this.labels.delete(ii))
      }
      anchorOf(ii) {
        const ui = ii.style.translate,
          Ui = this.anchors.get(ii);
        if (Ui && Ui.translate === ui && Ui.innerWidth === this.innerWidth && Ui.innerHeight === this.innerHeight) return Ui;
        const ei = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(ui);
        if (!ei) return null;
        const Ri = {
          translate: ui,
          x: parseFloat(ei[1]) / 100 * this.innerWidth,
          y: parseFloat(ei[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(ii, Ri), Ri
      }
    }
    const gz = "Baf2ArrowText";

    function rz(ii, ui) {
      const Ui = ii.rows.find((ii => ii.current));
      return ni(ii.tutorial) && null !== Ui && void 0 !== Ui && Ui.item && HR(Ui) && gi(Ui.item).includes(ui) ? Ui.item : null
    }
    const kz = new class {
      constructor(ii) {
        this.select = ii, this.picks = new Map
      }
      open(ii, ui, Ui) {
        const ei = rz(ui, ii);
        null !== ei && this.wD(ii, ei, Ui)
      }
      follow(ii, ui) {
        if (li())
          for (const [Ui, {
              item: ei,
              had: Ri
            }] of this.picks) {
            const Wi = rz(ii, Ui);
            Wi !== ei && (null !== Wi && ui(ei) > Ri ? this.wD(Ui, Wi, ui) : this.picks.delete(Ui))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      wD(ii, ui, Ui) {
        this.picks.set(ii, {
          item: ui,
          had: Ui(ui)
        }), this.select(ii, ui)
      }
    }(tR.p);

    function jz(ii) {
      return ui => {
        let Ui = 0;
        for (const ei of ii.getInventoryItems())(null === ei || void 0 === ei ? void 0 : ei.name) === ui && (Ui += null === ei.amount ? 1 : Math.max(ei.amount, 0));
        return Ui
      }
    }

    function nz(ii, ui, Ui, ei) {
      var Ri;
      ii.getClientOption(ui, "canCraft") && "inventory" !== (null === (Ri = GR.h.topDialog()) || void 0 === Ri ? void 0 : Ri.menu) && (kz.open(Ui, ei.get(), jz(ii)), GR.h.toggleDialog("inventory", Ui))
    }
    let Vz = null,
      Hz = !1;

    function Ez(ii) {
      const ui = (0, vW.b)();
      ii === Vz && ui === Hz || (Vz = ii, Hz = ui, (0, tR.q)(function(ii, ui) {
        const Ui = new Map;
        for (let ei = ii + 1; ei <= Ri.length; ei++) {
          const Ri = nW(ei, ii, ui);
          if (Ri)
            for (const ui of zi(ei).unlocks) Ui.set(ui, {
              ...Ri,
              stepsAway: ei - ii
            })
        }
        return Ui
      }(ii, ui)))
    }

    function fz() {
      return (0, tR.w)(jW(Object.keys(qi), qW)), () => {
        (0, tR.w)([])
      }
    }

    function Nz(ii, ui, Ui) {
      var ei, Ri;
      const Wi = ii.getTargetedBlock();
      if (!Wi || ! function(ii, ui, Ui) {
          if ("Chest" !== ui) return !1;
          const ei = ii.split("|")[0];
          if (!uU(ei) || 0 === hu[ei].outputSlots.length) return !1;
          const Ri = iQ(ii);
          return Ui[0] === Ri[0] && Ui[1] === Ri[1] && Ui[2] === Ri[2]
        }(Ui, null === (ei = ii.jK(ui)) || void 0 === ei ? void 0 : ei.name, Wi.normal)) return !1;
      const [mi, li, Gi] = Wi.OE, Ii = ii.getBlockId(mi, li, Gi);
      return 0 === Ii || !0 === (null === (Ri = ki.n[Ii]) || void 0 === Ri ? void 0 : Ri.canBePlacedOver)
    }
    var yz = Ui(13801);
    const Kz = new Set(lU.e);
    class cz {
      constructor(ii) {
        this.toasts = ii, this.lastAt = -1 / 0
      }
      onAltAction(ii, ui, Ui) {
        const ei = ii.getTargetedBlock();
        if (!ei || function(ii) {
            const ui = ii.split("|")[0];
            return uU(ui) || null !== Xe(ui) || ti(ui) || lU.e.includes(ui)
          }(Ui) && !Kz.has(Ui.split("|")[0])) return;
        const Ri = ii.jK(ui);
        if (!Ri || !Kz.has(Ri.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const Wi = Ri.typeObj.id,
          [mi, li, Gi] = ei.OE,
          Ii = ii.getBlockId(mi, li, Gi),
          vi = ki.n[Ii];
        (0 === Ii || null !== vi && void 0 !== vi && vi.lP || null !== vi && void 0 !== vi && vi.canBePlacedOver) && ii.isSolidToPlayerBlockId(Wi) && ii.canModifyBlockAt(mi, li, Gi) && ii.wii(mi, li, Gi, Wi) && !ii.wii(mi, li, Gi, Wi, ui) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, ai.jd)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, ai.v.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class oz {
      constructor(ii) {
        this.show = ii, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(ii, ui, Ui) {
        var ei;
        if (!ui) return this.started = null, void this.gatedThisHold.clear();
        if (!ii) return void(this.started = null);
        const Ri = `${ii.x},${ii.y},${ii.z},${ii.held}`;
        if (Ri === this.started) return;
        this.started = Ri;
        const Wi = ge(ii.y) ? fQ(ii.block, ii.held, ii.level) : null;
        if (null === Wi || this.gatedThisHold.has(Ri)) return;
        this.gatedThisHold.add(Ri);
        const mi = ii.block.split("|")[0];
        Ui - (null !== (ei = this.hintedAt.get(mi)) && void 0 !== ei ? ei : -1 / 0) < 5e3 || (this.hintedAt.set(mi, Ui), this.show({
          baf2ToastText: NQ(Wi, ii.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Fz = Ui(45);

    function xz(ii, ui) {
      const Ui = [...ii.baf2CoreBankPaused];
      for (const [Ri] of ii.baf2CoreBanked) Ui.push(Ri);
      for (const mi of Ri) {
        for (const {
            item: ii
          }
          of mi.cost) Ui.push(ii);
        for (const ii of mi.newDeposits) Ui.push(ii.block);
        for (const ii of mi.unlocks) Ui.push(ii, ri(ii));
        mi.reward && Ui.push(mi.reward);
        for (const {
            item: ii
          }
          of null !== (ei = null === (Wi = mi.charge) || void 0 === Wi ? void 0 : Wi.items) && void 0 !== ei ? ei : []) {
          var ei, Wi;
          Ui.push(ii)
        }
      }
      return {
        message: ii,
        itemNames: ui([...new Set(Ui)])
      }
    }
    const az = "baf2MultiblockGuide";
    const Az = new Map;
    const Mz = function(ii, ui, Ui, Ri) {
      let {
        localPlayerId: Wi
      } = Ri;
      const mi = new Lm,
        li = new fP,
        Ii = new xP,
        vi = new oP(Ii),
        Si = (ii, ui) => {
          ui ? vi.observe(ii) : vi.unobserve(ii)
        },
        Pi = new cP,
        Di = new AP(Si),
        Zi = ii => Di.covers(ii),
        Xi = new vD;
      let Qi;
      const zi = new dm(((ii, ui) => {
          Qi.sendMessageToServer(ii, ui)
        })),
        Yi = () => {
          zi.send("baf2QuestBookRequest", null)
        },
        si = ii => {
          zi.send(Vi, ii)
        },
        Oi = ii => function(ii, ui, Ui) {
          const ei = {};
          for (const Ri of Ui) {
            let Ui = Az.get(Ri);
            void 0 === Ui && (Ui = ii.getItemStat(ui, Ri, "displayName"), Az.set(Ri, Ui)), ei[Ri] = Ui
          }
          return ei
        }(Qi, Wi, ii),
        Ti = new rR(Yi),
        qi = new hD((() => mR.c.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        gi = new Rv(zi, Ti, qi),
        ri = new nD,
        ji = new cz(qi),
        ni = new oz((ii => {
          qi.show(ii, ii.baf2ToastMs)
        })),
        Ei = new oD(Si),
        fi = new IQ(Ei),
        Ni = new Sm,
        yi = new VQ,
        Ki = new Nm,
        ci = new JD({
          read: () => !1 !== Fz.i.getItem(az),
          write: ii => {
            Fz.i.setItem(az, ii)
          }
        }),
        oi = new YZ(ci),
        Fi = new OZ(ci),
        xi = new xZ(ci, (ii => function(ii, ui) {
          const Ui = El(ui.w, ui.h, ui.d),
            ei = new Uint8Array(Ui);
          for (let Ri = 0; Ri < Ui; Ri++) {
            const Ui = DZ(ii, aU(ui, JU(ui, Ri)));
            ei[Ri] = null === Ui ? 0 : jl(Ui)
          }
          return ei
        }(Qi, ii)), si),
        Mi = new aZ(ci, si),
        bi = new oZ,
        Ji = (ii, ui) => {
          let [Ui, ei, Ri] = ii;
          bi.answered(ui) || qi.show({
            baf2ToastText: [(0, ai.jd)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Ui,
                h: ei,
                d: Ri
              }
            }, ai.v.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      xi.onSizeNotTaken(Ji), Mi.onSizeNotTaken(Ji);
      const wi = new JZ,
        Bi = new gX(ci),
        iu = new kX,
        uu = new oX(iu),
        Uu = new LX,
        Ru = new vQ,
        Wu = new sQ(Ru),
        mu = new nQ(Ru),
        Iu = Ru.lookSource(),
        vu = new bQ({
          handles: ii => Iu.handles(ii) || ii === Ai,
          line: (ii, ui) => ii === Ai ? function(ii, ui, Ui) {
            var ei;
            const Ri = Ci(null === (ei = ui.at(Ui)) || void 0 === ei ? void 0 : ei.item);
            return null === Ri ? {
              key: `${aQ}lookFarmEmpty`
            } : {
              key: ii.blockIdToBlockName(ii.getBlockId(Ui[0], Ui[1], Ui[2])).endsWith("|Running") ? `${aQ}lookFarmRunning` : `${aQ}lookFarmWaiting`,
              keys: {
                mob: Li(Ri)
              }
            }
          }(Qi, Ei, ui) : Iu.line(ii, ui),
          version: () => Iu.version() + Ei.version()
        }, (ii => TZ(ci.all(), ii, (ii => DZ(Qi, ii)))), (() => Ti.get().tier)),
        Su = new SX,
        Pu = new mz,
        Zu = new Pz,
        Xu = Pz.blade(),
        Qu = new sz,
        zu = new ED,
        Yu = new hz,
        su = new Qz,
        Ou = new Xz;
      let tu = -1 / 0,
        Tu = -1 / 0,
        qu = -1 / 0;
      const gu = () => {
          zi.send(eu, {
            baf2IslandsAction: "close"
          }), qu = Date.now()
        },
        ru = [];

      function ku(ii) {
        var ui, Ui, ei, Ri, Wi, mi, Gi;
        "core" === (null === (ui = li.get()) || void 0 === ui ? void 0 : ui.kind) && "core" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && zi.send(di, {
          baf2CoreAction: "close"
        }), "power" === (null === (Ui = li.get()) || void 0 === Ui ? void 0 : Ui.kind) && "power" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && zi.send("baf2PowerClose", null), "water" === (null === (ei = li.get()) || void 0 === ei ? void 0 : ei.kind) && "water" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && zi.send(lu.u, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Ri = li.get()) || void 0 === Ri ? void 0 : Ri.kind) && "terminal" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && zi.send(Gu, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (Wi = li.get()) || void 0 === Wi ? void 0 : Wi.kind) && "islands" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && gu();
        const Ii = Ru.getStatus();
        "collider" === (null === (mi = li.get()) || void 0 === mi ? void 0 : mi.kind) && "collider" !== (null === ii || void 0 === ii ? void 0 : ii.kind) && Ii && zi.send(Du, {
          baf2ColAt: Ii.baf2ColAt,
          baf2ColAction: "close"
        });
        const vi = ii => "reactor" === ii || "battery" === ii;
        if (vi(null === (Gi = li.get()) || void 0 === Gi ? void 0 : Gi.kind) && !vi(null === ii || void 0 === ii ? void 0 : ii.kind)) {
          var Si, Pi, Di;
          const ii = "reactor" === (null === (Si = li.get()) || void 0 === Si ? void 0 : Si.kind) ? null === (Pi = xi.get()) || void 0 === Pi ? void 0 : Pi.status.baf2RxAt : null === (Di = Mi.get()) || void 0 === Di ? void 0 : Di.status.baf2BatAt;
          ii && si(Hi(ii, "close"))
        }
        "quests" === (null === ii || void 0 === ii ? void 0 : ii.kind) && Yi(), li.set(ii), null === ii && ri.release()
      }

      function ju() {
        (0, WR.i)(), ku(null)
      }
      let nu = new Set,
        Vu = !1;
      const Hu = {
        onCreate: ii => {
          Qi = ii, Qi.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const ui of du) {
            const ii = hu[ui].inputSlots ? Dl(mi) : vl(ui, mi, Ni, zi);
            ru.push((0, eR.f)(ui, ii))
          }
          ru.push((0, WR.J)((0, ei.createElement)(ei.Fragment, null, (0, ei.createElement)(JP, {
            controller: Di
          }), (0, ei.createElement)(aD, {
            store: Ei
          }), (0, ei.createElement)(BQ, {
            store: vu
          }), (0, ei.createElement)(TD, {
            store: Ti
          }), (0, ei.createElement)(kD, {
            store: qi
          }), (0, ei.createElement)(VD, {
            store: ri
          }), (0, ei.createElement)(ND, {
            store: zu
          }), (0, ei.createElement)(bZ, {
            store: wi
          }), (0, ei.createElement)(jX, {
            store: iu
          })), {
            content: (0, ei.createElement)(NP, {
              requests: zi,
              store: li,
              power: Ni,
              water: Ki,
              reactor: xi,
              battery: Mi,
              collider: Ru,
              terminal: yi,
              quests: Ti,
              tutorial: gi,
              close: WR.m,
              leave: () => {
                ri.dropHeld(), (0, WR.i)()
              },
              askIslands: () => {
                qu = -1 / 0, tu = Date.now(), zi.send(eu, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, WR.i)(), GR.h.openPage(eU.r.SOCIAL)
              },
              showCore: ii => {
                ku({
                  kind: "core",
                  core: ii
                }), zi.send(di, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              ku(null)
            }
          })), ru.push((0, RR.t)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              ku({
                kind: "quests"
              }), (0, WR.w)()
            }
          })), ru.push(function(ii, ui) {
            let Ui = null,
              ei = () => {};
            const Ri = ui => {
              var Ri;
              let {
                tutorial: Wi,
                tutorialKnown: mi
              } = ui;
              (null === (Ri = Ui) || void 0 === Ri ? void 0 : Ri.tutorial) === Wi && Ui.tutorialKnown === mi || (Ui = {
                tutorial: Wi,
                tutorialKnown: mi
              }, ei = (0, RR.t)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: Uv[Wi],
                icon: {
                  kind: "icon",
                  name: uv[Wi]
                },
                iconOnly: !0,
                disabled: !mi,
                className: "Baf2TutorialButton",
                onClick: () => {
                  ii.next()
                }
              }))
            };
            Ri(ui.get());
            const Wi = OR.h.subscribe(qR, Ri);
            return () => {
              OR.h.unsubscribe(Wi), ei()
            }
          }(gi, Ti)), Vu = !1, ru.push((0, vW.f)((() => {
            null !== Vz && Ez(Vz)
          }))), ru.push(fz()), ru.push(xR()), ru.push(function(ii) {
            const ui = jz(ii),
              Ui = OR.h.subscribe(qR, (ii => {
                kz.follow(ii, ui)
              }));
            return () => {
              OR.h.unsubscribe(Ui), kz.clear()
            }
          }(Qi)), ru.push(function() {
            const ii = document.documentElement,
              ui = (0, PD.d)(".InvenBodyRight", [], (() => {
                const ui = document.querySelector(".InvenBodyRight");
                ui && ii.style.setProperty("--baf2-backpack-width", `${ui.offsetWidth}px`)
              }));
            return () => {
              ui(), ii.style.removeProperty("--baf2-backpack-width")
            }
          }()), ru.push(function() {
            const ii = document.documentElement;
            return ii.classList.add(gz), () => {
              ii.classList.remove(gz)
            }
          }()), ru.push((() => {
            vi.dispose(), Ii.dispose()
          })), Xi.start(Qi), ru.push((() => {
            Xi.dispose(), Qu.dispose(), fi.dispose()
          }))
        },
        onClose: () => {
          (0, tR.t)([]), oR = null, cR = new Set, Vz = null, (0, tR.q)(new Map), Az.clear();
          for (const ii of ru) ii();
          Ti.dispose(), vu.dispose(), qi.dispose(), ri.dispose(), Su.dispose(), Pu.dispose(Qi), oi.dispose(Qi), Fi.dispose(Qi), Bi.dispose(Qi), uu.dispose(Qi), iu.dispose(), Uu.dispose(), ci.dispose(), xi.dispose(), Mi.dispose(), wi.dispose(), Zu.dispose(), Xu.dispose(), zu.dispose(), Wu.dispose(Qi), mu.dispose(Qi), Ru.dispose(), Yu.dispose()
        },
        onAfterRender: (ii, ui) => {
          var Ui, ei, Ri;
          try {
            Xi.onAfterRender(ui)
          } catch (Ii) {
            console.error("Error drawing BAF2 belt items", Ii)
          }
          try {
            Qu.onAfterRender(Qi, Wi)
          } catch (Ii) {
            console.error("Error drawing BAF2 jet flames", Ii)
          }
          Vu || (Vu = !0, zi.send("baf2ClientReady", null));
          const mi = Qi.getPositionView(Wi);
          Di.onAfterRender(ui, mi, Pi), Ei.onAfterRender(ui, mi, Pi, Zi), vi.run(Pi), Su.onAfterRender(Qi, mi), Pu.onAfterRender(Qi, mi), fi.onAfterRender(Qi, mi), oi.onAfterRender(Qi, mi), Fi.onAfterRender(Qi, Wi, mi), Bi.onAfterRender(Qi, Wi, mi), uu.onAfterRender(Qi, Wi), Uu.onAfterRender(Qi, mi), Ti.onPlayerY(mi[1]), Wu.onAfterRender(Qi), mu.onAfterRender(Qi, Wi, mi);
          const Gi = Qi.getTargetedBlock();
          vu.onAfterRender(Qi, Wi, null !== (Ui = null === Gi || void 0 === Gi ? void 0 : Gi.SF) && void 0 !== Ui ? Ui : 0, null !== (ei = null === Gi || void 0 === Gi ? void 0 : Gi.position) && void 0 !== ei ? ei : null), Yu.onAfterRender(Qi, ui), ni.onMining(function(ii, ui) {
            var Ui, ei;
            const Ri = ii.getMiningBlock();
            if (!Ri) return null;
            const Wi = (0, ki.j)(ii.getBlockId(Ri[0], Ri[1], Ri[2])),
              mi = null !== (Ui = null === (ei = ii.jK(ui)) || void 0 === ei ? void 0 : ei.name) && void 0 !== Ui ? Ui : null,
              li = ii.getItemStat(ui, Wi.split("|")[0], "harvestLevel");
            return {
              block: Wi,
              x: Ri[0],
              y: Ri[1],
              z: Ri[2],
              held: mi,
              level: li
            }
          }(Qi, Wi), Qi.isMining(), performance.now()), "dropMap" === (null === (Ri = li.get()) || void 0 === Ri ? void 0 : Ri.kind) && ge(mi[1]) && ju()
        },
        onPlayerChangeBlock: (ii, ui, Ui, ei, Ri, mi) => {
          ii === Wi && function(ii, ui, Ui, ei, Ri, Wi, mi) {
            const li = Zz(Wi, mi, ii.isPlayerCrouching(ui));
            if (null === li) return;
            if (ii.DP(Ui, ei, Ri, li), !ii.getClientOption(ui, "canPickUpItems")) return;
            const Gi = Lu[li.split("|")[0]];
            var Ii, vi, Si;
            void 0 !== Gi && (Ii = ii.getInventoryItems(), vi = Gi, Si = wD.e.maxItemStackSize, ii.getInventoryFreeSlotCount(ui) > 0 || Ii.some((ii => null !== ii && ii.name === vi && null !== ii.amount && ii.amount < Si))) && ii.playSound(ui, (0, yz.d)("pickUp"), .5, 1)
          }(Qi, ii, ui, Ui, ei, Ri, mi)
        },
        onPlayerAltAction: (ii, ui, Ui, ei, Ri) => {
          var mi, li;
          if (!Qi.getClientOption(Wi, "canPickUpItems")) return;
          const Gi = null !== (mi = null === (li = Qi.jK(Wi)) || void 0 === li ? void 0 : li.name) && void 0 !== mi ? mi : null,
            Ii = function(ii, ui) {
              const Ui = ii.split("|")[0];
              return ti(Ui) && ui !== Je && "Sky Pack" !== ui ? Ui : null
            }(Ri, Gi);
          if (null !== Ii) return void(su.tap(Ii, performance.now()) && nz(Qi, Wi, Ii, Ti));
          if (!ne(Gi)) return;
          const vi = Ou.isNewPress(performance.now()),
            Si = function(ii, ui, Ui) {
              return !ne(ui) || Ui ? null : oe(ii)
            }(Ri, Gi, Qi.isPlayerCrouching(Wi));
          null !== Si && vi && Qi.DP(ui, Ui, ei, Si)
        },
        onPlayerAttemptAltAction: (ii, ui, Ui, ei, Ri) => {
          if (function(ii, ui, Ui, ei, Ri) {
              "Workbench" === ei.split("|")[0] && ii.getClientOption(Ui, "canCraft") && (kz.open("Workbench", Ri.get(), jz(ii)), ui.send("baf2WorkbenchOpened", null))
            }(Qi, zi, Wi, Ri, Ti), Nz(Qi, Wi, Ri)) return "preventAction";
          ji.onAltAction(Qi, Wi, Ri)
        },
        onReceivedMessageFromServer: (ii, ui) => {
          if ("baf2MachineStatus" === ii) {
            var Ui, ei, Ri, Ii, vi, Si, Pi, Zi, Yi, di, si, ti, gi, ki, ji, ni;
            const ii = ui,
              Wi = ii.baf2MachineTaught;
            mi.set(ii.baf2MachinePos, {
              status: ii.baf2MachineStatus,
              power: null !== (Ui = ii.baf2MachinePower) && void 0 !== Ui ? Ui : null,
              opLeftMs: null !== (ei = ii.baf2MachineOpLeftMs) && void 0 !== ei ? ei : null,
              dug: ii.baf2MachineYield ? {
                item: ii.baf2MachineYield,
                name: Oi([ii.baf2MachineYield])[ii.baf2MachineYield]
              } : null,
              powerCap: null !== (Ri = ii.baf2MachinePowerCap) && void 0 !== Ri ? Ri : null,
              powerRates: null !== (Ii = ii.baf2MachinePowerRates) && void 0 !== Ii ? Ii : null,
              coupled: !0 === ii.baf2MachineCoupled,
              couplerLevel: null !== (vi = ii.baf2MachineCoupler) && void 0 !== vi ? vi : 1,
              taught: Wi,
              taughtName: Wi ? Oi([Wi])[Wi] : null,
              tier: null !== (Si = ii.baf2MachineTier) && void 0 !== Si ? Si : null,
              input: null !== (Pi = ii.baf2MachineInput) && void 0 !== Pi ? Pi : null,
              inertCoupler: null !== (Zi = ii.baf2MachineInertCoupler) && void 0 !== Zi ? Zi : null,
              inputShort: null !== (Yi = ii.baf2MachineInputShort) && void 0 !== Yi ? Yi : null,
              field: null !== (di = ii.baf2MachineField) && void 0 !== di ? di : null,
              noSeeds: !0 === ii.baf2MachineNoSeeds,
              doubleRelay: !0 === ii.baf2MachineDoubleRelay,
              fuelFed: !0 === ii.baf2MachineFuelFed,
              fuelFeeds: !0 === ii.baf2MachineFuelFeeds,
              coreFull: !0 === ii.baf2MachineCoreFull,
              waterUnpowered: !0 === ii.baf2MachineWaterUnpowered,
              powerShort: !0 === ii.baf2MachinePowerShort,
              powerWait: !0 === ii.baf2MachinePowerWait,
              reactorPowered: !0 === ii.baf2MachineReactorPowered,
              fuelLeftMs: null !== (si = ii.baf2MachineFuelLeftMs) && void 0 !== si ? si : null,
              burning: null !== (ti = ii.baf2MachineBurning) && void 0 !== ti ? ti : null,
              fuelKeep: null !== (gi = ii.baf2MachineFuelKeep) && void 0 !== gi ? gi : null,
              water: null !== (ki = ii.baf2MachineWater) && void 0 !== ki ? ki : null,
              farm: null !== (ji = ii.baf2MachineFarm) && void 0 !== ji ? ji : null,
              cryo: null !== (ni = ii.baf2MachineCryo) && void 0 !== ni ? ni : null
            })
          } else if ("baf2StationOpen" === ii) {
            const ii = ui.baf2Station;
            su.consumeServerOpen(ii, performance.now()) || nz(Qi, Wi, ii, Ti)
          } else if ("baf2Power" === ii) {
            const ii = ui;
            Ni.set(ii), ii.baf2PowerOpen && (ku({
              kind: "power"
            }), (0, WR.w)())
          } else if (ii === lu.r) {
            const ii = ui;
            Ki.set(ii), ii.baf2WaterOpen && (ku({
              kind: "water"
            }), (0, WR.w)())
          } else if ("baf2RxPlans" === ii) {
            var Vi, Hi, fi;
            const ii = ui;
            ci.GP(ii);
            const Ui = new Set(ii.baf2RxPlanList.map((ii => {
              let [ui, Ui, ei] = ii;
              return `${ui},${Ui},${ei}`
            })));
            wi.retain(Ui);
            const ei = null === (Vi = li.get()) || void 0 === Vi ? void 0 : Vi.kind,
              Ri = "reactor" === ei ? null === (Hi = xi.get()) || void 0 === Hi ? void 0 : Hi.status.baf2RxAt : "battery" === ei ? null === (fi = Mi.get()) || void 0 === fi ? void 0 : fi.status.baf2BatAt : void 0;
            Ri && nu.has(Ri.join(",")) && !Ui.has(Ri.join(",")) && ju(), nu = Ui
          } else if ("baf2RxStatus" === ii) {
            const ii = ui;
            xi.set(ii), ii.baf2RxOpen && (ku({
              kind: "reactor"
            }), (0, WR.w)())
          } else if ("baf2BatStatus" === ii) {
            const ii = ui;
            Mi.set(ii), ii.baf2BatOpen && (ku({
              kind: "battery"
            }), (0, WR.w)())
          } else if ("baf2RxAlarm" === ii) wi.GP(ui);
          else if ("baf2Bomb" === ii) iu.GP(ui, Qi.getPositionView(Wi));
          else if ("baf2Fallout" === ii) Uu.GP(ui);
          else if ("baf2ColBeams" === ii) Ru.onBeams(ui);
          else if ("baf2ColStatus" === ii) {
            const ii = ui;
            var oi, Fi;
            if (Ru.onStatus(ii), ii.baf2ColOpen) Ru.onOpen(null !== (oi = null === (Fi = Qi.jK(Wi)) || void 0 === Fi ? void 0 : Fi.name) && void 0 !== oi ? oi : null), ku({
              kind: "collider"
            }), (0, WR.w)()
          } else if ("baf2Terminal" === ii) {
            const ii = ui;
            var ai;
            if (yi.apply(ii)) ii.baf2TermReset && (ku({
              kind: "terminal"
            }), (0, WR.w)());
            else "terminal" === (null === (ai = li.get()) || void 0 === ai ? void 0 : ai.kind) && (li.set(null), (0, WR.i)())
          } else if ("baf2Core" === ii) {
            var Ai;
            const ii = ui;
            if (Gi(!0 === ii.baf2CoreNuclear), function(ii, ui) {
                return "core" === (null === ii || void 0 === ii ? void 0 : ii.kind) && ui.baf2CoreTier > ii.core.message.baf2CoreTier
              }(li.get(), ii)) return void(0, WR.i)();
            if (ii.baf2CoreRefresh && "core" !== (null === (Ai = li.get()) || void 0 === Ai ? void 0 : Ai.kind)) return;
            ku({
              kind: "core",
              core: xz(ii, Oi)
            }), ii.baf2CoreRefresh || (0, WR.w)()
          } else if ("baf2WrenchUndo" === ii) {
            const {
              baf2WrenchPos: ii,
              baf2WrenchBlock: Ui
            } = ui;
            Qi.DP(ii[0], ii[1], ii[2], Ui)
          } else if ("baf2Toast" === ii) {
            const ii = ui;
            bi.heard(performance.now(), ii.baf2ToastMs), qi.show(ii)
          } else if ("baf2Area" === ii) ri.arrive(ui, null !== li.get());
          else if ("baf2Quest" === ii) {
            const ii = ui;
            Gi(!0 === ii.baf2QuestNuclear), Ti.set(ii, function(ii, ui) {
              var Ui, ei, Ri, Wi, mi;
              const li = [];
              for (const [, , vi, , , , , , Si, Pi] of ii.baf2QuestSteps) null !== vi && li.push(vi), li.push(...null !== Si && void 0 !== Si ? Si : [], ...null !== Pi && void 0 !== Pi ? Pi : []);
              ii.baf2QuestReward && li.push(ii.baf2QuestReward);
              const Gi = null === (Ui = ii.baf2QuestSide) || void 0 === Ui ? void 0 : Ui[2][2];
              Gi && li.push(Gi), li.push(...null !== (ei = null === (Ri = ii.baf2QuestSide) || void 0 === Ri ? void 0 : Ri[2][8]) && void 0 !== ei ? ei : [], ...null !== (Wi = null === (mi = ii.baf2QuestSide) || void 0 === mi ? void 0 : mi[2][9]) && void 0 !== Wi ? Wi : []);
              for (const [vi] of null !== (Ii = ii.baf2QuestAlso) && void 0 !== Ii ? Ii : []) {
                var Ii;
                li.push(vi)
              }
              return ui(li)
            }(ii, Oi)), Ez(ii.baf2QuestTier)
          } else if ("baf2Route" === ii) ! function(ii, ui) {
            let {
              baf2RouteCells: Ui,
              baf2RouteInto: ei
            } = ui;
            0 !== Ui.length && ei ? ii.setRouteChevrons({
              cells: Ui.map(((ii, ui) => {
                const [Ri, , Wi] = function(ii, ui, Ui) {
                  const ei = Ui + 1 < ii.length ? ii[Ui + 1] : ui;
                  return [ei[0] - ii[Ui][0], 0, ei[2] - ii[Ui][2]]
                }(Ui, ei, ui);
                return {
                  pos: ii,
                  way: [Ri, Wi]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : ii.setRouteChevrons(null)
          }(Qi, ui);
          else if ("baf2QuestBook" === ii) Ti.setBook(ui);
          else if ("baf2Stalls" === ii) Di.set(ui.baf2StallCells);
          else if (ii === lU.n) Xi.onMoves(ui);
          else if (ii === lU.i) Xi.onLines(ui);
          else if ("baf2Labels" === ii) Ei.GP(ui);
          else if ("baf2DropMap" === ii) ku({
            kind: "dropMap",
            dropMap: ui
          }), (0, WR.w)();
          else if ("baf2Islands" === ii) {
            var Ji, Bi;
            const ii = ui;
            if (zi.syncIslandEdits(ii.baf2IslandsAnswered), !ii.baf2IslandsOpen && "islands" !== (null === (Ji = li.get()) || void 0 === Ji ? void 0 : Ji.kind)) return;
            if (ii.baf2IslandsOpen) {
              var Li, Ci;
              const ui = GR.h.stack(),
                Ui = "other" !== (Pu = {
                  askedAtMs: tu,
                  reaskedAtMs: Tu,
                  nowMs: Date.now(),
                  panel: null !== (Li = null === (Ci = li.get()) || void 0 === Ci ? void 0 : Ci.kind) && void 0 !== Li ? Li : null,
                  inGameMenu: (0, IR.w)(ui),
                  everythingMenu: (0, IR.k)(ui, eU.r.SHOP) ? "shop" : (0, IR.h)(ui) ? "other" : null,
                  focusInvite: void 0 !== ii.baf2IslandsFocusInvite
                }).everythingMenu && (!!Pu.focusInvite || "islands" === Pu.panel && "clientGame" === Pu.inGameMenu || !(Pu.nowMs - Pu.reaskedAtMs < TR.d) && (Pu.nowMs - Pu.askedAtMs < TR.d ? "core" === Pu.panel && "clientGame" === Pu.inGameMenu && null === Pu.everythingMenu : "shop" === Pu.everythingMenu || null === Pu.inGameMenu));
              if (tu = -1 / 0, Tu = -1 / 0, !Ui) return void gu()
            }
            const Ui = (Gu = ii.baf2IslandsOpen, Iu = "islands" === (null === (Bi = li.get()) || void 0 === Bi ? void 0 : Bi.kind), vu = qu, Su = Date.now(), Gu && !Iu && Su - vu < TR.d);
            var uu;
            if (ku({
                kind: "islands",
                islands: ii,
                arrivedAtMs: Date.now(),
                backToCore: SI(li.get())
              }), Ui && (qu = -1 / 0, Tu = Date.now(), zi.send(eu, {
                baf2IslandsAction: "open"
              })), ii.baf2IslandsOpen) "clientGame" !== (null === (uu = GR.h.topDialog()) || void 0 === uu ? void 0 : uu.menu) && (0, lR.e)(), (0, WR.w)()
          } else if ("baf2CoopTransfer" === ii) {
            var Wu;
            const ii = ui;
            ii.baf2TransferOn ? (ku({
              kind: "transfer",
              transfer: ii,
              arrivedAtMs: Date.now()
            }), (0, WR.w)()) : "transfer" === (null === (Wu = li.get()) || void 0 === Wu ? void 0 : Wu.kind) && (0, WR.i)()
          } else if ("baf2IslandLeft" === ii) {
            var mu;
            ri.dropHeld(), null !== li.get() && ju(), "inventory" === (null === (mu = GR.h.topDialog()) || void 0 === mu ? void 0 : mu.menu) && (0, lR.e)()
          } else "baf2Arc" === ii ? Zu.GP(Qi, ui) : "baf2Blade" === ii ? Xu.onBlade(Qi, ui) : "baf2JetFlame" === ii ? Qu.GP(Qi, ui) : "baf2GearPower" === ii && zu.GP(ui);
          var Gu, Iu, vu, Su, Pu
        }
      };
      return Hu
    }
  },
  65456: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => mi,
      g: () => li
    });
    var ei = Ui(171),
      Ri = Ui(39328),
      Wi = Ui(6599);

    function mi(ii) {
      const ui = (0, Wi.c)(ii);
      return (0, ei.Mb)(ii, void 0 === ui ? void 0 : (0, Ri.displayNameOf)(ui))
    }

    function li(ii, ui) {
      return ii(mi(ui))
    }
  },
  65490: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      const ei = new Set,
        Ri = new ResizeObserver(Ui),
        Wi = () => {
          const ui = new Set(document.querySelectorAll(ii));
          let Wi = !1;
          for (const ii of ei) ui.has(ii) || (Ri.unobserve(ii), ei.delete(ii), Wi = !0);
          for (const ii of ui) ei.has(ii) || (Ri.observe(ii), mi.observe(ii, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), ei.add(ii));
          Wi && Ui()
        },
        mi = new MutationObserver((ui => {
          ui.some((ii => "attributes" === ii.type)) && Ui(), ui.some((ui => function(ii, ui, Ui) {
            if ("childList" !== ii.type) return !1;
            for (const ei of ii.addedNodes)
              if (ei instanceof Element && (ei.matches(ui) || ei.querySelector(ui))) return !0;
            for (const ei of ii.removedNodes)
              if (ei instanceof Element)
                for (const ii of Ui)
                  if (ei.contains(ii)) return !0;
            return !1
          }(ui, ii, ei))) && Wi()
        }));
      mi.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const li of ui) Ri.observe(li);
      return window.addEventListener("resize", Ui), Wi(), Ui(), () => {
        Ri.disconnect(), mi.disconnect(), window.removeEventListener("resize", Ui)
      }
    }
    Ui.d(ui, {
      d: () => ei
    })
  },
  65464: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Wi,
      d: () => li,
      f: () => mi
    });
    var ei = Ui(1155);
    const Ri = "(max-height: 420px), (max-width: 650px)";

    function Wi() {
      return (0, ei.e)(Ri)
    }

    function mi(ii) {
      return (0, ei.g)(Ri, ii)
    }

    function li() {
      return (0, ei.f)(Ri)
    }
  },
  65499: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi
    });
    var ei = Ui(914),
      Ri = Ui(54304);
    const Wi = 1.2,
      mi = {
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
        uv: .5,
        Bui: !1
      },
      li = {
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
        uv: .5,
        Bui: !1
      },
      Gi = {
        physicsBodyDimensions: {
          width: ei.e.cD,
          height: ei.e.oD
        },
        hitBoxDimensions: {
          width: ei.e.cD + .4,
          height: ei.e.oD + .6
        },
        eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
        rideHeight: ei.e.oD - .3,
        uv: .5,
        Bui: !1
      },
      Ii = {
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
        uv: .5,
        Bui: !1
      },
      vi = {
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
        uv: .5,
        Bui: !1
      },
      Si = {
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
        uv: .5,
        Bui: !1
      },
      Pi = {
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
        uv: .5,
        Bui: !1
      },
      Di = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: Ri.e.uv,
          Bui: !0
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        Camel: {
          modelScale: Wi,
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        "Cave Golem": mi,
        "Draugr Zombie": {
          ...Gi,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Gi,
        "Frost Golem": mi,
        "Frost Zombie": {
          ...Gi,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Gi,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          uv: .5,
          Bui: !1
        },
        Wolf: Ii,
        Bear: vi,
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
          uv: .5,
          Bui: !1
        },
        Stag: Si,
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
          uv: .5,
          Bui: !1
        },
        Gorilla: Pi,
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
          uv: .5,
          Bui: !1
        },
        "Draugr Huntress": Gi,
        "Magma Golem": mi,
        "Spirit Golem": mi,
        "Spirit Wolf": Ii,
        "Spirit Bear": vi,
        "Spirit Stag": Si,
        "Spirit Gorilla": Pi,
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: ei.e.cD,
            height: ei.e.oD
          },
          hitBoxDimensions: {
            width: ei.e.cD + .4,
            height: ei.e.oD + .6
          },
          eyeHeight: ei.e.oD * ei.e.playerEyeToHeightRatio,
          rideHeight: ei.e.oD - .1,
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        Zombie: {
          ...Gi,
          defaultPose: "zombie"
        },
        Skeleton: Gi,
        Mummy: {
          ...Gi,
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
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
          uv: .5,
          Bui: !1
        },
        "Iron Guardian": li,
        "Gold Guardian": li,
        "Diamond Guardian": li,
        "Moonstone Guardian": li,
        "Iron Goofy Golem": li,
        "Gold Goofy Golem": li,
        "Diamond Goofy Golem": li,
        "Moonstone Goofy Golem": li,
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
          uv: .5,
          Bui: !1
        }
      };

    function Zi(ii) {
      return Di[ii]
    }
  },
  10161: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei
    });
    const ei = {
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
for (const ii in modules) Object.freeze(modules[ii]);