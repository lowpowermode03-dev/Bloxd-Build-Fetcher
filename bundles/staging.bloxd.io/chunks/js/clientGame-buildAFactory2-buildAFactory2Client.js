export const id = 12;
export const ids = [12];
export const modules = {
  39775: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Vh,
      f: () => kh
    });
    const xh = new Map;

    function Vh(hh) {
      var bh;
      return null === hh ? null : null !== (bh = xh.get(hh)) && void 0 !== bh ? bh : null
    }

    function kh(hh, bh) {
      return xh.set(hh, bh), () => {
        xh.get(hh) === bh && xh.delete(hh)
      }
    }
  },
  66195: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh
    });
    var xh = Bh(45776);
    const Vh = [0, 0, 0];
    class kh {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vh;
        this.pool = hh, this.origin = bh, this.count = 0, this.free = []
      }
      take() {
        var hh;
        const bh = null !== (hh = this.free.pop()) && void 0 !== hh ? hh : this.count++;
        return bh >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, bh + 1)), this.hide(bh), bh
      }
      release(hh) {
        this.hide(hh), this.free.push(hh)
      }
      write(hh, bh, Bh, Vh) {
        const {
          records: kh
        } = this.pool, {
          origin: Oh
        } = this, vh = hh * xh.d;
        kh[vh] = bh - Oh[0], kh[vh + 1] = Bh - Oh[1], kh[vh + 2] = Vh - Oh[2], kh[vh + xh.e] = 0, this.pool.markDirty(hh)
      }
      hide(hh) {
        this.pool.records[hh * xh.d + xh.e] = 1, this.pool.markDirty(hh)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class Oh {
      constructor(hh, bh, Bh) {
        this.api = hh, this.model = bh, this.initialCapacity = Bh, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(hh) {
        let bh = this.kinds.get(hh);
        if (void 0 === bh) {
          const Bh = this.api.createInstancePool({
            ...this.model,
            item: hh
          }, this.initialCapacity);
          null === Bh || void 0 === Bh || Bh.setOrigin(this.origin[0], this.origin[1], this.origin[2]), bh = Bh && new kh(Bh, this.origin), this.kinds.set(hh, bh)
        }
        return bh
      }
      follow(hh) {
        const {
          origin: bh
        } = this;
        if (Math.abs(hh[0] - bh[0]) <= 512 && Math.abs(hh[1] - bh[1]) <= 512 && Math.abs(hh[2] - bh[2]) <= 512) return !1;
        bh[0] = Math.floor(hh[0]), bh[1] = Math.floor(hh[1]), bh[2] = Math.floor(hh[2]);
        for (const Bh of this.kinds.values()) null === Bh || void 0 === Bh || Bh.pool.setOrigin(bh[0], bh[1], bh[2]);
        return !0
      }
      commit() {
        for (const hh of this.kinds.values()) null === hh || void 0 === hh || hh.commit()
      }
      dispose() {
        for (const hh of this.kinds.values()) null === hh || void 0 === hh || hh.dispose();
        this.kinds.clear()
      }
    }
  },
  66164: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      default: () => EX
    });
    var xh = Bh(52);
    const Vh = [{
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
      kh = 10;
    let Oh = !0;

    function vh() {
      return Oh
    }

    function Zh(hh) {
      Oh = hh
    }
    const Rh = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function nh() {
      return Oh ? Vh.length : kh
    }

    function oh(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = Vh[hh - 1]) || void 0 === Bh ? void 0 : Bh.reactorTier) && void 0 !== bh ? bh : 0
    }

    function Wh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oh(hh) > 0;
      return Bh && !Oh ? "hidden" : hh <= bh ? "open" : Bh ? bh < 5 ? "hidden" : bh < kh ? "teaser" : "locked" : "locked"
    }

    function Th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: xh,
        n: Vh
      } = fh(hh);
      return {
        key: bh[xh],
        params: {
          [xh]: Bh ? String(Vh) : Vh
        }
      }
    }
    const Hh = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function th(hh, bh) {
      return oh(hh) > 0 && bh < kh
    }

    function fh(hh) {
      const bh = oh(hh);
      if (bh > 0) return {
        kind: "atomic",
        n: bh,
        short: `A${bh}`
      };
      const Bh = function(hh) {
        return hh >= 6 && hh <= 10 ? hh - 6 + 1 : 0
      }(hh);
      return Bh > 0 ? {
        kind: "stage",
        n: Bh,
        short: `S${Bh}`
      } : {
        kind: "tier",
        n: hh,
        short: String(hh)
      }
    }

    function Xh(hh) {
      return Vh[Math.max(1, Math.min(hh, Vh.length)) - 1]
    }

    function Kh(hh, bh) {
      return hh < bh ? function(hh) {
        var bh;
        return null !== (bh = Vh[hh]) && void 0 !== bh ? bh : null
      }(hh) : null
    }
    const mh = "baf2CoreRequest";

    function wh(hh) {
      var bh;
      return null !== (bh = hh.baf2CoreOpen) && void 0 !== bh ? bh : kh
    }
    const lh = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Ch(hh) {
      return lh.includes(hh)
    }
    const ih = (hh, bh) => bh.map((bh => [bh, [hh]])),
      Yh = Object.fromEntries([...ih("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...ih("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...ih("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...ih("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...ih("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...ih("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...ih("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...ih("Parts Bench", ["Focus Lens"]), ...ih("Machine Bench", ["Laser", "Collider"]), ...ih("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...ih("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...ih("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...ih("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...ih("Tool Bench", ["Mob Cage"]), ...ih("Tool Bench", ["Pocket Terminal"]), ...ih("Tool Bench", ["Comet Beacon"]), ...ih("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function Qh(hh) {
      var bh;
      return null !== (bh = Yh[hh]) && void 0 !== bh ? bh : ["Workbench"]
    }

    function Lh(hh) {
      return Qh(hh)[0]
    }
    Vh.slice(1).map(((hh, bh) => `Core Tier ${bh+2}`));
    var ph = Bh(10287);
    const dh = ["on", "hud", "off"];

    function Ih(hh) {
      return "on" === hh
    }
    const Jh = "baf2RxRequest";

    function Sh(hh, bh) {
      for (var Bh = arguments.length, xh = new Array(Bh > 2 ? Bh - 2 : 0), Vh = 2; Vh < Bh; Vh++) xh[Vh - 2] = arguments[Vh];
      return {
        baf2RxAt: [hh[0], hh[1], hh[2]],
        baf2RxVerb: bh,
        baf2RxArgs: xh
      }
    }
    const ah = 2,
      Nh = 4,
      gh = 8,
      Fh = 16,
      sh = 32,
      qh = 64,
      zh = 128,
      ch = 256,
      Dh = 512;
    var jh = Bh(133);
    const eh = "Mob Farm",
      Gh = {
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
      yh = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ph = {
        1: 20,
        2: 60,
        3: 120
      },
      rh = "Caged ",
      Uh = " Spawner Block";

    function Ah(hh) {
      return `lifeform:${(0,jh.hd)(hh)}`
    }

    function Mh(hh) {
      if (!hh) return null;
      if (hh.startsWith(rh)) {
        const bh = hh.slice(6);
        return yh.includes(bh) ? bh : null
      }
      if (hh.endsWith(Uh)) {
        const bh = hh.slice(0, -14);
        return void 0 !== Gh[bh] ? bh : null
      }
      return null
    }

    function Eh(hh) {
      return !0 === hh.mobFarm
    }

    function uh(hh, bh) {
      return Ph[Gh[bh]] * hh.opMs / 1e3
    }
    const hb = new Map;
    const bb = "baf2IslandsRequest",
      Bb = "baf2CoopRequest";

    function xb(hh) {
      const bh = Vh.findIndex((bh => bh.unlocks.includes(hh)));
      return bh < 0 ? 1 : bh + 1
    }

    function Vb(hh) {
      return Math.floor(hh).toLocaleString("en-US")
    }
    var kb = Bh(66180);
    const Ob = "baf2TerminalRequest";

    function vb(hh, bh) {
      const Bh = "number" === typeof hh ? hh : "one" === hh ? 1 : "stack" === hh ? 99 : bh;
      return Math.min(bh, Bh)
    }
    const Zb = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Rb(hh) {
      return [0, 1, 2, 3].map((bh => 0 !== (hh & 1 << bh)))
    }

    function nb(hh) {
      const bh = [];
      for (let Bh = 8; Bh + 2 < hh.length; Bh += 3) bh.push([hh[Bh], hh[Bh + 1], hh[Bh + 2]]);
      return {
        focus: [hh[0], hh[1], hh[2]],
        lasers: Rb(hh[3]),
        open: Rb(hh[4]),
        live: Rb(hh[5]),
        on: 1 === hh[6],
        state: Zb[hh[7]],
        blockers: bh
      }
    }
    const ob = "baf2ColRequest",
      Wb = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      Tb = [{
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
    const Hb = "Biomass",
      tb = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function fb(hh) {
      return {
        input: Hb,
        inputAmount: 1,
        output: hh,
        outputAmount: 1
      }
    }
    const Xb = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      Kb = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      mb = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      wb = function(hh, bh) {
        return {
          input: hh,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: bh,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      lb = function(hh, bh) {
        return {
          ...wb(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Cb = Kb.map((hh => lb(hh, "Biomass", 2))),
      ib = {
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
          recipes: [wb("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), wb("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), wb("Raw Gold", "Gold Grit", 2), wb("Messy Stone", "Sand"), wb("Gravel", "Sand"), wb("Raw Voltite", "Voltite Dust", 2), wb("Moonstone", "Moonstone Dust", 4), wb("Wheat Seeds", "Fertiliser"), wb("Raw Uranium", "Uranium Grit", 2), lb("Mossy Messy Stone", "Sand"), ...Cb],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [wb("Iron Grit", "Iron Bar"), wb("Copper Grit", "Copper Bar"), wb("Gold Grit", "Gold Bar"), wb("Raw Iron", "Iron Bar"), wb("Raw Copper", "Copper Bar"), wb("Raw Gold", "Gold Bar"), wb("Sand", "Glass"), wb("Messy Stone", "Stone"), ...jh.mc.map((hh => wb(hh, "Charcoal", 1, 4))), wb("Wheat", "Bread", 1, 2), ...Kb.map(((hh, bh) => lb(hh, mb[bh])))],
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
          recipes: [wb("Iron Bar", "Iron Plate"), wb("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [wb("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [wb("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [wb("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), wb("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), wb("Raw Gold", "Gold Grit", 3), wb("Raw Voltite", "Voltite Dust", 3), wb("Messy Stone", "Sand", 2), wb("Gravel", "Sand", 2), wb("Moonstone", "Moonstone Dust", 6), wb("Raw Uranium", "Uranium Grit", 3), lb("Mossy Messy Stone", "Sand", 2), ...Cb],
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
          table: Wb
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [wb("Coal", "Diamond", 1, 24), wb("Voltite Dust", "Moonstone", 1, 12)],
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
        ...kb.g
      },
      Yb = {
        Crusher: [wb("Spent Pellet", "Glow Dust"), wb("Wheat Seeds", "Biomass"), wb("Wheat", "Biomass"), wb("Dead Bush", "Biomass"), wb("Dusk Moss", "Biomass"), wb("Rotten Flesh", "Biomass"), wb("Bone", "Biomass", 2)],
        "Shatter Mill": [wb("Spent Pellet", "Glow Dust"), wb("Wheat Seeds", "Biomass"), wb("Wheat", "Biomass"), wb("Dead Bush", "Biomass"), wb("Dusk Moss", "Biomass"), wb("Rotten Flesh", "Biomass"), wb("Bone", "Biomass", 2), ...jh.mc.map((hh => wb(hh, "Biomass")))],
        Smelter: [wb("Biomass", "Fertiliser", 2)],
        Press: [wb("Coal", "Graphite", 1, 4)]
      },
      Qb = "Power Coupler",
      Lb = "Advanced Coupler",
      pb = "Nova Coupler",
      db = [{
        item: Qb,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Lb,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: pb,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const Ib = new Map;

    function Jb(hh) {
      var bh, Bh;
      return null !== (bh = null !== (Bh = hh.fuelSlot) && void 0 !== Bh ? Bh : hh.couplerSlot) && void 0 !== bh ? bh : null
    }

    function Sb(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!hh.couplable) throw new Error(`${hh.kind} takes no Power Coupler`);
      let Bh = Ib.get(hh);
      Bh || (Bh = [], Ib.set(hh, Bh));
      let xh = Bh[bh];
      if (!xh) {
        var Vh;
        const {
          divisor: kh,
          powerPerS: Oh
        } = db[bh - 1], vh = hh.opMs / kh, Zh = void 0 !== hh.fluidMade || void 0 !== hh.cryoMade ? hh.powerPerOp : Oh * vh / 1e3;
        xh = {
          ...hh,
          fuelSlot: null,
          couplerSlot: null !== (Vh = Jb(hh)) && void 0 !== Vh ? Vh : void 0,
          opMs: vh,
          powerPerOp: Zh,
          coupled: !0
        }, bh > 1 && (xh = {
          ...xh,
          couplerLevel: bh
        }), Bh[bh] = xh
      }
      return xh
    }
    const ab = new Map;
    const Nb = new Map;

    function gb(hh, bh) {
      if (null === bh || (Bh = bh, !tb.includes(Bh))) return hh;
      var Bh;
      let xh = Nb.get(bh);
      return xh || (xh = {
        ...hh,
        recipes: [fb(bh)]
      }, Nb.set(bh, xh)), xh
    }

    function Fb(hh) {
      return !0 === hh.synth
    }
    const sb = (hh, bh, Bh, xh) => ({
        output: hh,
        outputAmount: bh,
        tier: Bh,
        inputs: xh.map((hh => {
          let [bh, Bh] = hh;
          return {
            item: bh,
            amount: Bh
          }
        }))
      }),
      qb = Object.fromEntries([sb("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), sb("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), sb("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sb("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), sb("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), sb("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), sb("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), sb("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), sb("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), sb("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), sb("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), sb("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), sb("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), sb("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), sb("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), sb("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), sb("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sb("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), sb("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), sb("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), sb("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), sb("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), sb("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), sb("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), sb("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), sb("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), sb("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), sb("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), sb("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), sb("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((hh => [hh.output, hh]))),
      zb = new Map;

    function cb(hh, bh) {
      let Bh = ib[hh];
      if (bh.atomic && (Bh = function(hh) {
          const bh = Yb[hh.kind];
          if (!bh) return hh;
          let Bh = ab.get(hh.kind);
          if (!Bh) {
            const xh = new Set(bh.map((hh => hh.input))),
              Vh = hh.recipes.filter((hh => !xh.has(hh.input)));
            Bh = {
              ...hh,
              recipes: [...Vh, ...bh]
            }, ab.set(hh.kind, Bh)
          }
          return Bh
        }(Bh)), Bh.synth) return gb(Bh, bh.taught);
      if (bh.coupled && Bh.couplable) return Sb(Bh, bh.level);
      const xh = Bh.inputSlots && null !== bh.taught ? qb[bh.taught] : void 0;
      if (!xh) return Bh;
      const Vh = `${hh}|${xh.output}`;
      let kh = zb.get(Vh);
      return kh || (kh = {
        ...Bh,
        bench: xh
      }, zb.set(Vh, kh)), kh
    }
    const Db = ["Diamond", "Moonstone"];

    function jb(hh) {
      return new Set(hh.flatMap((hh => hh.bonus ? [hh.output, hh.bonus.item] : [hh.output])).filter((hh => !Db.includes(hh))))
    }
    const eb = Object.values(ib).flatMap((hh => hh.recipes));
    jb(eb.filter((hh => !0 !== hh.nuclear))), jb([...eb.filter((hh => !0 === hh.nuclear)), ...Object.values(Yb).flat()]);

    function Gb(hh) {
      return null === hh.inputSlot && void 0 === hh.inputSlots && void 0 === hh.powerMade && void 0 === hh.fluidMade && !hh.treeCutter && void 0 === hh.table
    }

    function yb(hh) {
      return !0 === hh.treeCutter
    }
    const Pb = ["Voltite Cell"];

    function rb(hh) {
      var bh, Bh;
      return null !== (bh = null === (Bh = hh.fuels) || void 0 === Bh ? void 0 : Bh.some((hh => Pb.includes(hh)))) && void 0 !== bh && bh
    }
    const Ub = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(jh.mc.map((hh => [hh, 8e3]))),
        ...Object.fromEntries(jh.Gc.map((hh => [hh, 2e3]))),
        "Voltite Cell": 12e4
      },
      Ab = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      Mb = {
        "Uranium Deposit": 4e3
      };

    function Eb(hh) {
      var bh;
      return null !== (bh = Object.keys(Ab).find((bh => Ab[bh] === hh))) && void 0 !== bh ? bh : null
    }

    function ub(hh) {
      return Xb.includes(hh)
    }

    function hB(hh) {
      return !0 !== hh.nuclear || vh()
    }
    var bB = Bh(429);
    var BB = Bh(10360),
      xB = Bh(10298),
      VB = Bh(10370),
      kB = Bh(10351);
    const OB = "Reactor Controller",
      vB = "Reactor Port",
      ZB = "Battery Cell",
      RB = ["fuel", "water", "waste"],
      nB = {
        fuel: vB,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      oB = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      WB = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      TB = "Reactor Frame",
      HB = "Reactor Glass",
      tB = {
        edge: [TB],
        cap: [HB, vB],
        wall: [HB, vB],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [OB]
      },
      fB = {
        edge: [ZB],
        cap: [ZB],
        wall: [ZB],
        inside: [ZB],
        ctrl: [ZB]
      },
      XB = ["edge", "cap", "wall", "inside"],
      KB = ["Reactor Slag"];

    function mB(hh) {
      return KB.includes(wB(hh))
    }

    function wB(hh) {
      const bh = hh.indexOf("|");
      return bh < 0 ? hh : hh.slice(0, bh)
    }

    function lB(hh) {
      return wB(hh) === OB ? "reactor" : null
    }

    function CB(hh) {
      return wB(hh) !== vB ? null : hh.endsWith("|Water") ? "water" : hh.endsWith("|Waste") ? "waste" : "fuel"
    }

    function iB(hh) {
      const bh = CB(hh);
      return null === bh ? null : LB(nB[RB[(RB.indexOf(bh) + 1) % RB.length]], function(hh) {
        return hh.includes(YB)
      }(hh))
    }
    const YB = "|meta|rot1|Formed",
      QB = new Set([TB, HB, vB]);

    function LB(hh, bh) {
      var Bh;
      const xh = wB(hh);
      if (!QB.has(xh)) return hh;
      if (xh !== vB) return bh ? xh + YB : xh;
      const Vh = null !== (Bh = CB(hh)) && void 0 !== Bh ? Bh : "fuel";
      return bh ? "fuel" === Vh ? xh + YB : `${xh}${YB}|${"water"===Vh?"Water":"Waste"}` : nB[Vh]
    }

    function pB(hh, bh) {
      const Bh = PB(hh, bh);
      if ("Air" === Bh) return !1;
      const xh = "reactor" === hh ? tB : fB;
      return XB.some((hh => xh[hh].includes(Bh))) || "reactor" === hh && KB.includes(Bh)
    }

    function dB(hh) {
      return WB[hh]
    }

    function IB(hh) {
      var bh;
      return null !== (bh = oB[hh]) && void 0 !== bh ? bh : oB[1]
    }

    function JB(hh) {
      const [bh, , Bh] = IB(hh);
      return [Bh, 0, -bh]
    }

    function SB(hh, bh, Bh, xh, Vh, kh) {
      return {
        ctrl: [hh[0], hh[1], hh[2]],
        rot: oB[bh] ? bh : 1,
        w: Bh,
        h: xh,
        d: Vh,
        cu: kh[0],
        cv: kh[1]
      }
    }

    function aB(hh, bh) {
      return "reactor" === hh ? [Math.floor((bh - 1) / 2), 0] : [0, 0]
    }

    function NB(hh, bh, Bh, xh, Vh) {
      let kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : hh.rot;
      if (Bh === hh.w && xh === hh.h && Vh === hh.d && kh === hh.rot) return hh;
      const [Oh] = aB(bh, hh.w);
      if (hh.cu === Oh && hh.cv <= 1) return SB(hh.ctrl, kh, Bh, xh, Vh, aB(bh, Bh));
      const vh = (hh, bh) => Math.max(1, Math.min(bh, hh));
      return SB(hh.ctrl, kh, Bh, xh, Vh, [vh(hh.cu, Bh - 2), 0 === hh.cv ? 0 : vh(hh.cv, xh - 2)])
    }
    const gB = 11,
      FB = 2 * gB + 1;
    new Uint8Array(FB * FB * FB);

    function sB(hh) {
      return hh.w * hh.h * hh.d
    }

    function qB(hh) {
      const bh = JB(hh.rot);
      return [hh.ctrl[0] - bh[0] * hh.cu, hh.ctrl[1] - hh.cv, hh.ctrl[2] - bh[2] * hh.cu]
    }

    function zB(hh) {
      return hh.cv * hh.d * hh.w + hh.cu
    }

    function cB(hh, bh) {
      const Bh = bh % hh.w,
        xh = Math.floor(bh / hh.w) % hh.d;
      return [Bh, Math.floor(bh / (hh.w * hh.d)), xh]
    }

    function DB(hh, bh) {
      const [Bh, xh, Vh] = cB(hh, bh), kh = qB(hh), Oh = IB(hh.rot), vh = JB(hh.rot);
      return [kh[0] + vh[0] * Bh - Oh[0] * Vh, kh[1] + xh, kh[2] + vh[2] * Bh - Oh[2] * Vh]
    }

    function jB(hh, bh) {
      const Bh = qB(hh),
        xh = IB(hh.rot),
        Vh = JB(hh.rot),
        kh = bh[0] - Bh[0],
        Oh = bh[2] - Bh[2],
        vh = kh * Vh[0] + Oh * Vh[2],
        Zh = -(kh * xh[0] + Oh * xh[2]),
        Rh = bh[1] - Bh[1];
      return vh < 0 || vh >= hh.w || Rh < 0 || Rh >= hh.h || Zh < 0 || Zh >= hh.d ? -1 : (Rh * hh.d + Zh) * hh.w + vh
    }

    function eB(hh, bh) {
      if (bh === zB(hh)) return "ctrl";
      const [Bh, xh, Vh] = cB(hh, bh), kh = 0 === xh || xh === hh.h - 1, Oh = Number(0 === Bh || Bh === hh.w - 1) + Number(kh) + Number(0 === Vh || Vh === hh.d - 1);
      return Oh >= 2 ? "edge" : 1 === Oh ? kh ? "cap" : "wall" : "inside"
    }

    function GB(hh, bh) {
      const [Bh, xh, Vh] = cB(hh, bh);
      return 0 === Bh || Bh === hh.w - 1 || 0 === xh || xh === hh.h - 1 || 0 === Vh || Vh === hh.d - 1 ? -1 : ((xh - 1) * (hh.d - 2) + (Vh - 1)) * (hh.w - 2) + (Bh - 1)
    }

    function yB(hh, bh) {
      const Bh = hh.w - 2,
        xh = hh.d - 2,
        Vh = bh % Bh + 1,
        kh = Math.floor(bh / Bh) % xh + 1;
      return ((Math.floor(bh / (Bh * xh)) + 1) * hh.d + kh) * hh.w + Vh
    }

    function PB(hh, bh) {
      const Bh = wB(bh);
      return "reactor" === hh && Bh === OB ? TB : Bh
    }

    function rB(hh, bh, Bh) {
      const xh = "ctrl" === bh ? wB(Bh) : PB(hh, Bh);
      return ("reactor" === hh ? tB : fB)[bh].includes(xh) ? "ok" : "Air" === xh ? "missing" : pB(hh, Bh) ? "wrong" : "blocked"
    }

    function UB(hh, bh) {
      return "battery" === hh ? ZB : "inside" === bh ? null : function(hh, bh) {
        if ("inside" === bh || "ctrl" === bh || "battery" === hh) return null;
        return "edge" === bh ? TB : HB
      }(hh, bh)
    }
    const AB = {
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
      MB = "Collider",
      EB = "Laser",
      uB = "Star Alloy",
      hx = "Glow Dust",
      bx = [MB, "_Collider Focus"];

    function Bx(hh) {
      return bx.indexOf(wB(hh))
    }

    function xx(hh) {
      return wB(hh) === EB
    }

    function Vx(hh) {
      return [
        [hh[0], hh[1], hh[2]],
        [hh[0], hh[1] + 1, hh[2]]
      ]
    }
    const kx = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function Ox(hh, bh, Bh) {
      const xh = kx[bh];
      return [hh[0] + xh[0] * Bh, hh[1], hh[2] + xh[2] * Bh]
    }

    function vx(hh, bh) {
      if (bh[1] !== hh[1]) return null;
      const Bh = bh[0] - hh[0],
        xh = bh[2] - hh[2];
      if (0 !== Bh === (0 !== xh)) return null;
      const Vh = Math.abs(Bh + xh);
      if (Vh > AB.LASER_D) return null;
      return {
        dir: xh < 0 ? 0 : Bh > 0 ? 1 : xh > 0 ? 2 : 3,
        cv: Vh
      }
    }

    function Zx(hh, bh, Bh) {
      const xh = bh => Math.abs(hh[0] - bh[0]) <= 1 && Math.abs(hh[1] - bh[1]) <= 1;
      return xh(bh) || xh(Bh)
    }

    function Rx(hh, bh) {
      return function(hh, bh, Bh, xh) {
        return [0, 1, 2, 3].map((Vh => {
          for (let kh = 1; kh <= AB.LASER_D; kh++) {
            const Oh = Ox(hh, Vh, kh);
            if (Zx([Oh[0], Oh[2]], bh, Bh) || !xh(Oh)) return !1
          }
          return !0
        }))
      }(Vx(hh)[1], bh.spawnXZ, bh.coreXZ, (hh => hh[1] >= BB.j && hh[1] < BB.j + BB.n && hh[0] >= bh.minXZ[0] && hh[0] <= bh.maxXZ[0] && hh[2] >= bh.minXZ[1] && hh[2] <= bh.maxXZ[1]))
    }
    const nx = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function ox(hh) {
      return Math.max(48 + 16 * hh, Xh(hh).machineAllowance)
    }
    const Wx = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function Tx(hh) {
      const bh = hh.split("|")[0];
      return Wx.includes(bh) ? "Solar Panel" : bh === VB.b ? "Fluid Pipe" : Bx(bh) >= 0 ? "Collider" : (Bh = bh, nx.includes(Bh) ? bh : null);
      var Bh
    }
    const Hx = "buildAFactory2Game:solarPanelDescription";
    const tx = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function fx(hh, bh) {
      var Bh;
      return null !== (Bh = tx.find((Bh => {
        var xh;
        return (null !== (xh = hh.level(Bh)) && void 0 !== xh ? xh : 0) >= bh
      }))) && void 0 !== Bh ? Bh : null
    }
    const Xx = "buildAFactory2Game:";
    let Kx = null;
    const mx = {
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
      wx = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      lx = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      Cx = {
        "Loot Chest": `${Xx}lookRuinChestName`
      };

    function ix(hh, bh) {
      var Bh, xh, Vh;
      let kh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
      if ("Solar Panel" === Tx(bh)) return {
        name: (0, jh.nd)(hh.displayName("Solar Panel")),
        detail: Hx,
        detailItem: null
      };
      const Oh = bh.endsWith(" Ore"),
        Zh = (Kx ??= new Set([...Object.keys((0, xB.l)()), ...Object.keys((0, VB.t)())].map((hh => hh.split("|")[0]))), Kx).has(bh),
        Rh = Oh || Zh ? null : function(hh) {
          var bh;
          return hh.endsWith(" Log") && !hh.startsWith("Barkless ") ? "lookLog" : hh.endsWith(" Sapling") ? "lookSapling" : hh.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (bh = mx[hh]) && void 0 !== bh ? bh : null
        }(bh);
      if (!hh.isBlock(bh) || !Oh && !Zh && null === Rh) return null;
      const nh = null !== (Bh = Cx[bh]) && void 0 !== Bh ? Bh : (0, jh.xb)(bh, null !== (xh = hh.displayName(kh)) && void 0 !== xh ? xh : hh.displayName(bh));
      if (null !== Rh) return {
        name: nh,
        detail: `${Xx}${Rh}`,
        detailItem: null
      };
      const oh = null !== (Vh = wx[bh]) && void 0 !== Vh ? Vh : vh() ? lx[bh] : void 0;
      if (Zh && void 0 !== oh) return {
        name: nh,
        detail: `${Xx}${oh}`,
        detailItem: null
      };
      const Wh = Ab[bh];
      if (void 0 !== Wh) return {
        name: nh,
        detail: `${Xx}lookDeposit`,
        detailItem: (0, jh.xb)(Wh, hh.displayName(Wh))
      };
      const Th = hh.harvestLevel(bh);
      if (Oh && "rock" === hh.harvestType(bh) && 0 !== Th) {
        const bh = fx(hh, null !== Th && void 0 !== Th ? Th : 0);
        if (bh === tx[0]) return {
          name: nh,
          detail: `${Xx}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== bh) return {
          name: nh,
          detail: `${Xx}lookPickaxe`,
          detailItem: (0, jh.xb)(bh, hh.displayName(bh))
        }
      }
      return {
        name: nh,
        detail: (0, jh.nd)(hh.description(bh)),
        detailItem: null
      }
    }

    function Yx(hh) {
      return hh < BB.j - 24
    }
    const Qx = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const Lx = "Wrench",
      px = "Nova Wrench";

    function dx(hh) {
      return hh === Lx || hh === px
    }
    const Ix = [...BB.D, "Belt Lift", "Belt Drop"];
    const Jx = ["Belt Lift", "Belt Drop"],
      Sx = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function ax(hh) {
      return hh.split("|")[0]
    }

    function Nx(hh) {
      const bh = /\|rot(\d)/.exec(hh);
      return bh ? Number(bh[1]) : 1
    }

    function gx(hh) {
      return hh % 4 + 1
    }

    function Fx(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === bh && "" === Bh ? hh : `${hh}|meta|rot${bh}${Bh}`
    }

    function sx(hh) {
      return ax(hh) === BB.r ? (0, BB.I)(hh) ? "gateRight" : "gateLeft" : (0, BB.P)(hh)
    }

    function qx(hh) {
      const bh = ax(hh),
        Bh = Nx(hh);
      if (BB.D.includes(bh)) return (0, BB.E)(bh, gx(Bh), null);
      if (bh === BB.e) return (0, BB.V)(gx(Bh), (0, BB.M)(hh));
      if (bh === BB.v) {
        const xh = Sx[(0, BB.P)(hh)];
        return null === xh ? Fx(bh, gx(Bh)) : Fx(bh, Bh, BB.y[xh])
      }
      return bh === BB.r ? (0, BB.I)(hh) ? Fx(bh, gx(Bh)) : Fx(bh, Bh, BB.i) : kB.d.includes(bh) && !Jx.includes(bh) || ub(bh) ? Fx(bh, gx(Bh)) : null
    }

    function zx(hh) {
      return kB.d.includes(hh) || ub(hh) || null !== Tx(hh)
    }

    function cx(hh) {
      return "Solar Panel" === Tx(hh)
    }
    const Dx = "buildAFactory2Game:",
      jx = {
        leftFront: `${Dx}lookSplitDetail_leftFront`,
        frontRight: `${Dx}lookSplitDetail_frontRight`,
        gateRight: `${Dx}lookGateDetail_gateRight`
      };

    function ex(hh, bh) {
      var Bh;
      let xh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const Vh = sx(hh),
        kh = null === Vh ? null : `${Dx}${Vh.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${Vh}`,
        Oh = null === Vh ? null : null !== (Bh = jx[Vh]) && void 0 !== Bh ? Bh : null;
      if (dx(bh) && xh) {
        const Bh = ax(hh);
        return bh === px && vh() && function(hh) {
          return Ix.includes(ax(hh))
        }(hh) ? {
          mode: kh,
          detail: Oh,
          next: `${Dx}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: kh,
          detail: Oh,
          next: zx(Bh) && !cx(Bh) ? `${Dx}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Zh = dx(bh) ? qx(hh) : null;
      if (null === Zh) return {
        mode: kh,
        detail: Oh,
        next: null,
        nextState: null
      };
      const Rh = sx(Zh);
      return null === Rh || Nx(Zh) !== Nx(hh) ? {
        mode: kh,
        detail: Oh,
        next: `${Dx}lookWrenchTurn`,
        nextState: null
      } : {
        mode: kh,
        detail: Oh,
        next: `${Dx}lookWrenchNext`,
        nextState: `${Dx}lookWrenchState_${Rh}`
      }
    }
    const Gx = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const yx = "Arc Caster",
      Px = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      rx = (Object.values(Px), "Jet Chestplate"),
      Ux = "Nova Jet Chestplate",
      Ax = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      Mx = Object.values(Ax);

    function Ex(hh, bh, Bh) {
      return Math.min(function(hh) {
        return vh() && oh(hh) >= 5 ? 20 : 10
      }(Bh), Math.floor(function(hh, bh) {
        return Math.max(0, hh) + (vh() ? Math.max(0, bh) : 0)
      }(hh, bh) / 5))
    }

    function ux(hh, bh, Bh) {
      const xh = Ex(bh, Bh, hh),
        Vh = oh(hh),
        kh = (Vh >= 3 ? 55 : Vh >= 1 ? 50 : hh >= 8 ? 45 : 30) + xh,
        Oh = Math.max(100 + xh, 2 * kh);
      return {
        arcDamage: kh,
        arcPierce: hh >= 7 ? 2 : 1,
        arcChain: hh >= 10,
        barrierMax: (Vh >= 4 ? 100 : Vh >= 2 ? 90 : hh >= 9 ? 80 : hh >= 6 ? 60 : 40) + 5 * xh,
        barrierRegenPerS: Vh >= 5 ? 20 : hh >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * xh,
        novaShieldRegenPerS: 32,
        bladeDamage: Oh,
        bladePunch: Math.round(.5 * Oh),
        forgeRank: xh
      }
    }
    const hV = {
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
    var bV = Bh(39775),
      BV = Bh(4907),
      xV = Bh(4905),
      VV = Bh(19),
      kV = Bh(2129),
      OV = Bh(1334),
      vV = Bh(1342),
      ZV = Bh(1326),
      RV = Bh.n(ZV);

    function nV(hh) {
      return !0 === hh.field
    }
    const oV = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function WV(hh) {
      return oV.has(hh) ? `buildAFactory2Game:itemPlural_${(0,jh.hd)(hh)}` : null
    }
    var TV = Bh(1467),
      HV = Bh(1835),
      tV = Bh(2802),
      fV = Bh(2601),
      XV = Bh(1857),
      KV = Bh(42937),
      mV = Bh(23),
      wV = Bh(42930),
      lV = Bh(45790);
    const CV = "baf2QuestView",
      iV = "baf2PlayerY",
      YV = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class QV {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = hh, this.view = {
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
      set(hh, bh) {
        var Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
        const nh = JSON.stringify(hh.baf2QuestName) === JSON.stringify(this.view.name),
          oh = new Set(this.view.rows.filter((hh => hh.done)).map((hh => hh.id))),
          Wh = new Set(this.view.rows.filter((hh => hh.justFinished)).map((hh => hh.id))),
          Th = hh.baf2QuestSide,
          Hh = null !== Th && !0 === hh.baf2QuestSideFocus;
        let th = !1,
          fh = 0;
        const Xh = hh.baf2QuestSteps.map((hh => {
            const bh = NV(hh, YV.has(hh[0]) ? hh[0] : "" + fh++),
              Bh = nh && bh.done && !oh.has(bh.id);
            return bh.justFinished = Bh || nh && bh.done && Wh.has(bh.id), th ||= Bh, bh
          })),
          Kh = aV(Xh);
        Kh >= 0 && !Hh && (Xh[Kh].current = !0);
        const mh = !nh && null !== hh.baf2QuestName,
          wh = JSON.stringify(Th && [Th[0], Th[1]]),
          lh = wh === JSON.stringify(null !== (Bh = null === (xh = this.view.side) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null),
          Ch = null !== Th && !this.sidesSeen.has(wh);
        Ch && this.sidesSeen.add(wh), this.serverTutorial = null !== (Vh = hh.baf2QuestTutorial) && void 0 !== Vh ? Vh : "on", (null !== (kh = hh.baf2QuestTutorialSeq) && void 0 !== kh ? kh : 0) >= this.pickSeq && this.endPick();
        const ih = !nh || !lh || hh.baf2QuestTier !== this.view.tier;
        this.view = {
          name: hh.baf2QuestName,
          rows: Xh,
          reward: hh.baf2QuestReward,
          goal: hh.baf2QuestGoal,
          pulse: this.view.pulse + (th || mh ? 1 : 0),
          itemNames: bh,
          side: Th && {
            name: [Th[0], Th[1]],
            row: {
              ...NV(Th[2], "side"),
              current: Hh
            },
            goal: null !== (Oh = Th[3]) && void 0 !== Oh ? Oh : null
          },
          sideCameUpAt: Ch ? Date.now() : this.view.sideCameUpAt,
          tier: hh.baf2QuestTier,
          core: hh.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (vh = hh.baf2QuestAlso) && void 0 !== vh ? vh : [],
          depth: null !== (Zh = hh.baf2QuestDepth) && void 0 !== Zh ? Zh : null,
          tutorial: null !== (Rh = this.pickedTutorial) && void 0 !== Rh ? Rh : this.serverTutorial,
          tutorialKnown: !0
        }, this.OW(), th && this.scheduleClear(), ih && this.requestBook()
      }
      setTutorial(hh) {
        return this.endPick(), this.pickedTutorial = hh, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.OW()
        }), lV.d), this.view = {
          ...this.view,
          tutorial: hh
        }, this.OW(), this.pickSeq
      }
      onPlayerY(hh) {
        const bh = Math.floor(hh);
        bh !== this.playerY && (this.playerY = bh, this.view.depth && mV.i.OW(iV, bh))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(hh) {
        this.view = {
          ...this.view,
          chapters: hh.baf2BookChapters
        }, this.OW()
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
            rows: this.view.rows.map((hh => hh.justFinished ? {
              ...hh,
              justFinished: !1
            } : hh))
          }, this.OW()
        }), 2400)
      }
      OW() {
        mV.i.OW(CV, this.view, !0)
      }
    }

    function LV(hh, bh) {
      return hh.sideCameUpAt > 0 && bh - hh.sideCameUpAt < 2400
    }

    function pV(hh) {
      return (null === hh.name || dV(hh)) && null === hh.side && null !== hh.chapters
    }

    function dV(hh) {
      var bh;
      return "quest_forgeOngoing" === (null === (bh = hh.name) || void 0 === bh ? void 0 : bh[0])
    }

    function IV(hh) {
      return hh.filter((hh => !YV.has(hh.key)))
    }

    function JV(hh) {
      return hh.key.startsWith("stepCraft")
    }

    function SV(hh, bh) {
      const Bh = new Set,
        xh = hh.side ? [...hh.rows, hh.side.row] : hh.rows;
      for (const kh of xh)
        if (!kh.done) {
          !kh.item || bh && !JV(kh) || Bh.add(kh.item);
          for (const [hh, bh, xh] of null !== (Vh = kh.chips) && void 0 !== Vh ? Vh : []) {
            var Vh;
            bh < xh && Bh.add(hh)
          }
        } return Bh
    }

    function aV(hh) {
      const bh = hh.findIndex((hh => !hh.done && !hh.away));
      return bh >= 0 ? bh : hh.findIndex((hh => !hh.done))
    }

    function NV(hh, bh) {
      let [Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh] = hh;
      return {
        id: bh,
        key: Bh,
        params: xh,
        item: Vh,
        amount: kh,
        total: Oh,
        done: vh,
        chips: null !== Zh && void 0 !== Zh ? Zh : null,
        current: !1,
        away: !0 === Rh,
        madeFor: null !== nh && void 0 !== nh ? nh : [],
        also: null !== oh && void 0 !== oh ? oh : [],
        justFinished: !1
      }
    }
    const gV = "baf2QuestItems",
      FV = new Set;
    let sV = new Set,
      qV = null;

    function zV(hh) {
      var bh;
      const Bh = Ih(hh.tutorial),
        xh = Bh ? SV(hh, !0) : FV;
      "inventory" === (null === (bh = OV.f.topDialog()) || void 0 === bh ? void 0 : bh.menu) ? (qV = null, (0, wV.q)(xh)) : qV = xh;
      const Vh = Bh ? SV(hh, !1) : FV;
      (0, KV.d)(Vh, sV) || (sV = Vh, mV.i.OW(gV, sV))
    }

    function cV() {
      const hh = mV.i.subscribe(CV, zV),
        bh = mV.i.subscribe("appManagerUpdated|menuStack", (hh => {
          "inventory" === (0, vV.w)(hh) && (() => {
            if (qV) {
              const hh = qV;
              qV = null, (0, wV.q)(hh)
            }
          })()
        }));
      return () => {
        mV.i.unsubscribe(hh), mV.i.unsubscribe(bh)
      }
    }

    function DV() {
      return (0, XV.c)(gV, (() => sV))
    }
    var jV = Bh(66168);
    const eV = [{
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

    function GV(hh, bh) {
      return [`Deposit Seed (${hh})`, {
        item: Ab[`${hh} Deposit`],
        amount: bh
      }]
    }
    const yV = Object.fromEntries([GV("Coal", 8), GV("Iron", 8), GV("Copper", 8), GV("Gold", 6), GV("Voltite", 4), GV("Uranium", 4)]),
      PV = "Relay Coil",
      rV = new Map;

    function UV(hh) {
      let bh = rV.get(hh);
      if (!bh) {
        const Bh = Math.max(1, hh);
        bh = eV.filter((hh => {
          var bh;
          return Bh >= hh.fromTier && Bh <= (null !== (bh = hh.untilTier) && void 0 !== bh ? bh : 1 / 0)
        })).map((hh => hh.later && Bh >= hh.later.tier ? {
          ...hh,
          weight: hh.later.weight
        } : hh)), rV.set(hh, bh)
      }
      return bh
    }

    function AV(hh) {
      return UV(hh).some((hh => {
        let {
          item: bh
        } = hh;
        return bh === PV
      }))
    }

    function MV(hh) {
      return hh.startsWith("Deposit Seed (")
    }

    function EV(hh, bh) {
      const Bh = UV(hh);
      return bh ? Bh.filter((hh => bh(hh.item))) : Bh
    }

    function uV(hh) {
      return hh.reduce(((hh, bh) => hh + bh.weight), 0)
    }

    function hk(hh, bh) {
      const Bh = EV(hh, bh),
        xh = uV(Bh);
      return Bh.map((hh => ({
        find: hh,
        chance: hh.weight / xh
      })))
    }
    const bk = 6e4,
      Bk = new Intl.NumberFormat("en-US");

    function xk(hh, bh) {
      const Bh = hh >= 10 ? Math.round(hh) : Math.round(10 * hh) / 10;
      return 0 === Bh ? "0" : `${bh}${Bk.format(Bh)}`
    }

    function Vk(hh) {
      return hh < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? Bk.format(hh) : hh < 1e6 ? `${hh<1e5?Math.floor(hh/100)/10:Math.floor(hh/1e3)}k` : Math.floor(hh / 1e5) / 10 + "M"
    }

    function kk(hh) {
      return hh < 0 ? "\u2212" + -hh : String(hh)
    }

    function Ok(hh, bh) {
      const Bh = Math.max(1, Math.round(bh));
      if (Bh < 60) return hh("buildAFactory2Game:durationSeconds", {
        seconds: String(Bh)
      });
      const xh = Math.round(Bh / 60);
      if (xh < 60) return hh("buildAFactory2Game:durationMinutes", {
        minutes: String(xh)
      });
      const Vh = String(Math.floor(xh / 60));
      return xh % 60 === 0 ? hh("buildAFactory2Game:durationWholeHours", {
        hours: Vh
      }) : hh("buildAFactory2Game:durationHours", {
        hours: Vh,
        minutes: String(xh % 60)
      })
    }
    var vk = Bh(66172),
      Zk = Bh(1364);

    function Rk(hh, bh) {
      return null !== hh && hh > bh + 1
    }

    function nk(hh) {
      const bh = 100 * hh;
      return String(bh <= 0 || bh >= 1 ? Math.round(bh) : Math.max(.1, Math.round(10 * bh) / 10))
    }

    function Wk(hh) {
      let {
        item: bh,
        amount: Bh
      } = hh;
      return (0, Zk.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), Bh > 1 && (0, Zk.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Bh]
        })]
      })
    }

    function Tk(hh) {
      let {
        label: bh,
        names: Bh
      } = hh;
      const [Vh, kh] = (0, xh.useState)(!1), Oh = Bh.join(" / ");
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: Oh,
          "aria-expanded": Vh,
          onClick: () => {
            kh(!Vh)
          },
          children: bh
        }), Vh && (0, Zk.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: Oh
        })]
      })
    }

    function Hk(hh) {
      let {
        tier: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), {
        key: xh,
        params: Vh
      } = Th(bh, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), kh = Bh(`buildAFactory2Game:${xh}`, Vh);
      return (0, Zk.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, Zk.jsx)(HV.b, {
          name: "lock"
        }), kh]
      })
    }
    const tk = (0, xh.createContext)(null);

    function fk() {
      const {
        t: hh
      } = (0, TV.D)(), bh = (0, xh.useContext)(tk);
      return (0, xh.useEffect)((() => null === bh || void 0 === bh ? void 0 : bh()), [bh]), (0, Zk.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: hh("buildAFactory2Game:recipeForQuest"),
        "aria-label": hh("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function Xk(hh) {
      let {
        title: bh,
        count: Bh,
        children: Vh,
        startOpen: kh = !0
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), [vh, Zh] = (0, xh.useState)((() => kh && !(0, vk.c)())), [Rh, nh] = (0, xh.useState)(0), oh = (0, xh.useCallback)((() => (nh((hh => hh + 1)), () => {
        nh((hh => hh - 1))
      })), []);
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2Recipes", {
          Open: vh
        }),
        children: [(0, Zk.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Zh(!vh)
          },
          "aria-expanded": vh,
          children: [Oh("buildAFactory2Game:recipesToggle", {
            title: bh,
            count: String(Bh)
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: vh ? "\u25be" : "\u25b8"
          })]
        }), vh && (0, Zk.jsxs)(tk.Provider, {
          value: oh,
          children: [(0, Zk.jsx)("ul", {
            className: "Baf2RecipeList",
            children: Vh
          }), Rh > 0 && (0, Zk.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, Zk.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), Oh("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const Kk = "buildAFactory2Game:",
      mk = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const wk = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      lk = {
        "Uranium Grit": kh,
        "Raw Uranium": kh
      };

    function Ck(hh) {
      var bh;
      return null !== (bh = lk[hh]) && void 0 !== bh ? bh : Math.max(xb(hh), wk[hh] ? xb(wk[hh]) : 1, function(hh) {
        const bh = Vh.findIndex((bh => bh.cost.some((bh => bh.item === hh))));
        return bh > kh ? bh : 1
      }(hh))
    }

    function ik(hh, bh) {
      return Yk(bh) ? Ck(bh) : function(hh) {
        if (mk.has(hh)) return 1;
        const bh = Vh.findIndex((bh => bh.newDeposits.some((bh => {
          let {
            block: Bh
          } = bh;
          return Bh === hh
        }))));
        return bh < 0 ? 1 : bh + 1
      }(hh)
    }

    function Yk(hh) {
      return hh in lk || oh(Ck(hh)) > 0
    }

    function Qk(hh, bh) {
      return cb(hh, {
        coupled: !1,
        taught: null,
        atomic: vh() && bh >= 11
      }).recipes
    }

    function Lk(hh, bh) {
      const Bh = Wh(hh, bh, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oh(hh) > 0);
      return "open" === Bh || "locked" === Bh
    }

    function pk(hh, bh) {
      return hh.map(((hh, Bh) => ({
        value: hh,
        idx: Bh,
        tier: bh(hh)
      }))).sort(((hh, bh) => hh.tier - bh.tier || hh.idx - bh.idx)).map((hh => {
        let {
          value: bh
        } = hh;
        return bh
      }))
    }

    function dk(hh, bh, Bh) {
      const xh = Wh(hh, bh);
      if ("hidden" === xh || "open" === xh) return null;
      if ("teaser" === xh) return {
        tag: {
          translationKey: `${Kk}${Bh?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${Kk}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const Vh = Th(hh, {
          tier: Bh ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        kh = Th(hh, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${Kk}${Vh.key}`,
          params: Vh.params
        },
        reason: {
          translationKey: `${Kk}${kh.key}`,
          params: kh.params
        }
      }
    }

    function Ik(hh) {
      return !MV(hh)
    }

    function Jk(hh) {
      let {
        seconds: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)();
      return (0, Zk.jsx)(Xk, {
        title: Bh("buildAFactory2Game:recipesCuts", {
          seconds: bh
        }),
        count: 1,
        children: (0, Zk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Zk.jsx)(Wk, {
            item: "Maple Sapling",
            amount: 1
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Zk.jsx)(Wk, {
            item: "Maple Log",
            amount: 1
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bh("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function Sk(hh) {
      let {
        fertilised: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)();
      return (0, Zk.jsxs)(Xk, {
        title: Bh("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, Zk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, Zk.jsx)(Wk, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Zk.jsx)(Wk, {
            item: "Wheat",
            amount: 1
          }), (0, Zk.jsx)(Wk, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bh("buildAFactory2Game:recipeField")
          })]
        }), (0, Zk.jsxs)("li", {
          className: RV()("Baf2Recipe", {
            InUse: bh
          }),
          children: [(0, Zk.jsx)(Wk, {
            item: "Fertiliser",
            amount: 1
          }), (0, Zk.jsx)("span", {
            className: "Baf2RecipeName",
            children: Bh("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function ak(hh) {
      let {
        tier: bh,
        seconds: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = function(hh) {
        return hh >= 5 ? Tb : Wb
      }(bh);
      return (0, Zk.jsx)(Xk, {
        title: xh("buildAFactory2Game:recipesBringsUp", {
          seconds: Bh
        }),
        count: Vh.length,
        children: Vh.map((hh => {
          let {
            item: bh,
            chance: Bh
          } = hh;
          return (0, Zk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Zk.jsx)(Wk, {
              item: bh,
              amount: 1
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(xh, bh)
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: xh("buildAFactory2Game:recipeChance", {
                percent: nk(Bh)
              })
            })]
          }, bh)
        }))
      })
    }

    function Nk(hh) {
      let {
        tier: bh,
        seconds: Bh,
        noSeeds: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), kh = DV(), Oh = hk(bh, xh ? Ik : void 0), vh = xh && hk(bh).length > Oh.length, Zh = AV(bh);
      return (0, Zk.jsxs)(Xk, {
        title: Vh("buildAFactory2Game:recipesRecycles", {
          seconds: Bh
        }),
        count: Oh.length,
        children: [Oh.map((hh => {
          let {
            find: bh,
            chance: Bh
          } = hh;
          return (0, Zk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [kh.has(bh.item) && (0, Zk.jsx)(fk, {}), (0, Zk.jsx)(Wk, {
              item: bh.item,
              amount: bh.amount
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(Vh, bh.item)
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Vh("buildAFactory2Game:recipeChance", {
                percent: nk(Bh)
              })
            })]
          }, bh.item)
        })), vh && (0, Zk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Zk.jsx)("span", {
            className: "Baf2RecipeName",
            children: Vh("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), Zh && (0, Zk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Zk.jsx)("span", {
            className: "Baf2RecipeName",
            children: Vh("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function gk(hh) {
      let {
        tier: bh,
        seconds: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = Object.entries(yV).filter((hh => {
        let [, {
          item: Bh
        }] = hh;
        return Lk(Ck(Bh), bh, Yk(Bh))
      }));
      return (0, Zk.jsx)(Xk, {
        title: xh("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Bh
        }),
        count: Vh.length,
        children: Vh.map((hh => {
          let [bh, {
            item: Bh,
            amount: Vh
          }] = hh;
          return (0, Zk.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, Zk.jsx)(Wk, {
              item: bh,
              amount: 1
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Zk.jsx)(Wk, {
              item: Bh,
              amount: Vh
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(xh, Bh)
            })]
          }, bh)
        }))
      })
    }

    function Fk(hh) {
      let {
        tier: bh,
        seconds: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = DV(), kh = pk(Object.entries(Ab).filter((hh => {
        let [Bh, xh] = hh;
        return Lk(ik(Bh, xh), bh, Yk(xh))
      })), (hh => {
        let [bh, Bh] = hh;
        return ik(bh, Bh)
      }));
      return (0, Zk.jsx)(Xk, {
        title: xh("buildAFactory2Game:recipesDigs", {
          seconds: Bh
        }),
        count: kh.length,
        children: kh.map((hh => {
          let [Bh, kh] = hh;
          const Oh = ik(Bh, kh),
            vh = Oh > bh ? Oh : null,
            Zh = Mb[Bh],
            Rh = null === vh && Vh.has(kh);
          return (0, Zk.jsxs)("li", {
            className: RV()("Baf2Recipe", {
              Locked: null !== vh,
              Far: Rk(vh, bh)
            }),
            children: [Rh && (0, Zk.jsx)(fk, {}), (0, Zk.jsx)(Wk, {
              item: Bh,
              amount: 1
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Zk.jsx)(Wk, {
              item: kh,
              amount: 1
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(xh, kh)
            }), void 0 !== Zh && (0, Zk.jsx)("span", {
              className: "Baf2RecipeMore",
              children: xh("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Zh)
              })
            }), null !== vh && (0, Zk.jsx)(Hk, {
              tier: vh
            })]
          }, Bh)
        }))
      })
    }

    function sk(hh) {
      var bh;
      let {
        def: Bh,
        seconds: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)();
      return (0, Zk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Zk.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (bh = Bh.fuels) && void 0 !== bh ? bh : []).map((hh => (0, Zk.jsx)(Wk, {
            item: hh,
            amount: 1
          }, hh))), (0, Zk.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, Zk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Zk.jsx)(HV.b, {
              name: "bolt"
            }), Vh("buildAFactory2Game:recipePower", {
              power: Vb(Bh.powerMade),
              seconds: xh
            })]
          })]
        })
      })
    }

    function qk(hh) {
      let {
        def: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)();
      return (0, Zk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Zk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Zk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Zk.jsx)(HV.b, {
              name: "bolt"
            }), Bh("buildAFactory2Game:recipeMixer", {
              cryo: xk((0, kb.B)(bh, bh.cryoMade), "")
            })]
          })
        })
      })
    }

    function zk(hh) {
      let {
        def: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)();
      return (0, Zk.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, Zk.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, Zk.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, Zk.jsx)(HV.b, {
              name: "bolt"
            }), Bh("buildAFactory2Game:recipeCondenser", {
              power: xk((0, kb.B)(bh, bh.powerPerOp), ""),
              water: xk((0, kb.B)(bh, bh.fluidMade), "")
            })]
          })
        })
      })
    }

    function ck(hh) {
      let {
        kind: bh,
        def: Bh,
        input: xh,
        tier: Vh,
        noSeeds: kh = !1
      } = hh;
      const Oh = String(Bh.opMs / 1e3);
      return yb(Bh) ? (0, Zk.jsx)(Jk, {
        seconds: Oh
      }) : Bh.field ? (0, Zk.jsx)(Sk, {
        fertilised: null !== xh
      }) : Bh.table ? (0, Zk.jsx)(ak, {
        tier: Vh,
        seconds: Oh
      }) : Bh.recycles ? (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)(Nk, {
          tier: Vh,
          seconds: Oh,
          noSeeds: kh
        }), (0, Zk.jsx)(gk, {
          tier: Vh,
          seconds: Oh
        })]
      }) : Gb(Bh) ? (0, Zk.jsx)(Fk, {
        tier: Vh,
        seconds: Oh
      }) : void 0 !== Bh.fluidMade ? (0, Zk.jsx)(zk, {
        def: Bh
      }) : void 0 !== Bh.cryoMade ? (0, Zk.jsx)(qk, {
        def: Bh
      }) : void 0 !== Bh.powerMade ? (0, Zk.jsx)(sk, {
        def: Bh,
        seconds: Oh
      }) : (0, Zk.jsx)(Dk, {
        kind: bh,
        input: xh,
        tier: Vh,
        seconds: Oh
      })
    }

    function Dk(hh) {
      let {
        kind: bh,
        input: Bh,
        tier: xh,
        seconds: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), Oh = DV(), vh = pk(function(hh) {
        const bh = new Map;
        for (const Vh of hh) {
          var Bh, xh;
          const hh = [Vh.output, Vh.outputAmount, Vh.inputAmount, null === (Bh = Vh.bonus) || void 0 === Bh ? void 0 : Bh.item, null === (xh = Vh.bonus) || void 0 === xh ? void 0 : xh.chance].join("|"),
            kh = bh.get(hh);
          kh ? kh.inputs.push(Vh.input) : bh.set(hh, {
            inputs: [Vh.input],
            inputAmount: Vh.inputAmount,
            output: Vh.output,
            outputAmount: Vh.outputAmount,
            bonus: Vh.bonus
          })
        }
        return [...bh.values()]
      }(Qk(bh, xh).filter(hB)), (hh => Ck(hh.output))).filter((hh => Lk(Ck(hh.output), xh, Yk(hh.output))));
      return (0, Zk.jsx)(Xk, {
        title: kh("buildAFactory2Game:recipesEach", {
          seconds: Vh
        }),
        count: vh.length,
        children: vh.map((hh => {
          const bh = null !== Bh && hh.inputs.includes(Bh),
            Vh = hh.inputs.length > 3 ? [bh ? Bh : hh.inputs[0]] : hh.inputs,
            vh = Ck(hh.output) > xh ? Ck(hh.output) : null,
            Zh = null === vh && Oh.has(hh.output);
          return (0, Zk.jsxs)("li", {
            className: RV()("Baf2Recipe", {
              InUse: bh,
              Locked: null !== vh,
              Far: Rk(vh, xh)
            }),
            children: [Zh && (0, Zk.jsx)(fk, {}), Vh.map(((bh, Bh) => (0, Zk.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Bh > 0 && (0, Zk.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, Zk.jsx)(Wk, {
                item: bh,
                amount: hh.inputAmount
              })]
            }, bh))), Vh.length < hh.inputs.length && (0, Zk.jsx)(Tk, {
              label: kh("buildAFactory2Game:recipeMore", {
                count: String(hh.inputs.length - Vh.length)
              }),
              names: hh.inputs.filter((hh => !Vh.includes(hh))).map((hh => (0, jV.e)(kh, hh)))
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, Zk.jsx)(Wk, {
              item: hh.output,
              amount: hh.outputAmount
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(kh, hh.output)
            }), hh.bonus && (0, Zk.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [kh("buildAFactory2Game:recipeBonus", {
                percent: nk(hh.bonus.chance)
              }), (0, Zk.jsx)(Wk, {
                item: hh.bonus.item,
                amount: 1
              })]
            }), null !== vh && (0, Zk.jsx)(Hk, {
              tier: vh
            })]
          }, `${hh.output}|${hh.inputs[0]}`)
        }))
      })
    }

    function jk(hh) {
      let {
        taught: bh,
        tier: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = DV(), kh = pk(Object.values(qb), (hh => hh.tier)).filter((hh => Lk(hh.tier, Bh)));
      return (0, Zk.jsx)(Xk, {
        title: xh("buildAFactory2Game:benchCanMake"),
        count: kh.length,
        startOpen: !1,
        children: kh.map((hh => {
          const kh = hh.tier > Bh,
            Oh = !kh && Vh.has(hh.output);
          return (0, Zk.jsxs)("li", {
            className: RV()("Baf2Recipe", {
              InUse: hh.output === bh,
              Locked: kh,
              Far: Rk(kh ? hh.tier : null, Bh)
            }),
            children: [Oh && (0, Zk.jsx)(fk, {}), (0, Zk.jsx)(Wk, {
              item: hh.output,
              amount: hh.outputAmount
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(xh, hh.output)
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), hh.inputs.map((hh => (0, Zk.jsx)(Wk, {
              item: hh.item,
              amount: hh.amount
            }, hh.item))), kh && (0, Zk.jsx)(Hk, {
              tier: hh.tier
            })]
          }, hh.output)
        }))
      })
    }
    var ek, Gk, yk, Pk, rk;
    const Uk = ib.Generator,
      Ak = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      Mk = 1e3 * (null !== (ek = Uk.powerMade) && void 0 !== ek ? ek : 0) / Uk.opMs,
      Ek = Math.min(...(null !== (Gk = Uk.fuels) && void 0 !== Gk ? Gk : []).map((hh => Ub[hh]))) / 1e3,
      uk = ib["Volt Engine"],
      hO = 1e3 * (null !== (yk = uk.powerMade) && void 0 !== yk ? yk : 0) / uk.opMs,
      bO = Ub[null !== (Pk = null === (rk = uk.fuels) || void 0 === rk ? void 0 : rk[0]) && void 0 !== Pk ? Pk : ""] / 1e3;

    function BO(hh) {
      let {
        item: bh,
        label: Bh,
        value: xh,
        note: Vh,
        dim: kh
      } = hh;
      return (0, Zk.jsxs)("li", {
        className: RV()("Baf2PowerRow", {
          Dim: kh
        }),
        children: [(0, Zk.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, Zk.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, Zk.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Bh
          }), Vh && (0, Zk.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: Vh
          })]
        }), (0, Zk.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: xh
        })]
      })
    }

    function xO(hh, bh, Bh, xh) {
      var Vh;
      const kh = void 0 === xh ? ib[hh] : function(hh, bh) {
          if (null === bh) return hh;
          let Bh = hb.get(bh);
          return Bh || (Bh = {
            ...hh,
            powerPerOp: uh(hh, bh),
            farmMob: bh
          }, hb.set(bh, Bh)), Bh
        }(ib[hh], xh),
        Oh = bh && kh.couplable ? Sb(kh, Bh) : kh;
      return 1e3 * (null !== (Vh = Oh.powerPerOp) && void 0 !== Vh ? Vh : 0) / Oh.opMs
    }

    function VO(hh) {
      var bh, Bh, xh, Vh, kh, Oh, vh, Zh;
      let {
        message: Rh
      } = hh;
      const {
        t: nh
      } = (0, TV.D)(), oh = (hh, bh) => nh("buildAFactory2Game:powerPerSecond", {
        rate: xk(hh, bh)
      }), [Wh, Th] = Rh.baf2PowerGenerators, Hh = Rh.baf2PowerGeneratorFuel, th = Rh.baf2PowerSunPanels, fh = null !== (bh = Rh.baf2PowerSunShare) && void 0 !== bh ? bh : 1, Xh = Rh.baf2PowerVaults, Kh = Rh.baf2PowerUsers, [mh, wh] = null !== (Bh = Rh.baf2PowerEngines) && void 0 !== Bh ? Bh : [0, 0], lh = null !== (xh = Rh.baf2PowerEngineCells) && void 0 !== xh ? xh : 0, Ch = null !== (Vh = Rh.baf2PowerPads) && void 0 !== Vh ? Vh : 0, ih = null !== (kh = Rh.baf2PowerCharge) && void 0 !== kh ? kh : 0, [Yh, Qh] = null !== (Oh = Rh.baf2PowerReactors) && void 0 !== Oh ? Oh : [0, 0], [Lh, ph] = null !== (vh = Rh.baf2PowerBatteries) && void 0 !== vh ? vh : [0, 0];
      let dh = nh("buildAFactory2Game:powerEngineCells", {
        amount: String(lh)
      });
      lh > 0 && wh > 0 && (dh = nh("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(lh),
        time: Ok(nh, lh * bO / wh)
      }));
      let Ih = nh("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(Hh)
      });
      Hh > 0 && Th > 0 && (Ih = nh("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(Hh),
        time: Ok(nh, Hh * Ek / Th)
      }));
      const Jh = Wh + mh + th + Yh;
      return (0, Zk.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, Zk.jsxs)("section", {
          children: [(0, Zk.jsxs)("h3", {
            children: [nh("buildAFactory2Game:powerMaking"), (0, Zk.jsx)("span", {
              children: oh(Rh.baf2PowerMadePerS, "+")
            })]
          }), (0, Zk.jsxs)("ul", {
            children: [0 === Jh && (0, Zk.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: nh("buildAFactory2Game:powerNoMakers")
            }), Wh > 0 && (0, Zk.jsx)(BO, {
              item: "Generator",
              label: `${(0,jV.e)(nh,"Generator")} \xd7${Wh}`,
              note: `${nh("buildAFactory2Game:powerRunning",{amount:String(Th)})} \xb7 ${Ih}`,
              value: oh(Th * Mk, "+"),
              dim: 0 === Th
            }), mh > 0 && (0, Zk.jsx)(BO, {
              item: "Volt Engine",
              label: `${(0,jV.e)(nh,"Volt Engine")} \xd7${mh}`,
              note: `${nh("buildAFactory2Game:powerRunning",{amount:String(wh)})} \xb7 ${dh}`,
              value: oh(wh * hO, "+"),
              dim: 0 === wh
            }), th > 0 && (0, Zk.jsx)(BO, {
              item: "Solar Panel",
              label: `${(0,jV.e)(nh,"Solar Panel")} \xd7${th}`,
              note: nh(fh < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: oh(4 * th * fh, "+")
            }), Yh > 0 && (0, Zk.jsx)(BO, {
              item: "Reactor Frame",
              label: `${nh("buildAFactory2Game:powerReactors")} \xd7${Yh}`,
              note: nh("buildAFactory2Game:powerRunning", {
                amount: String(Qh)
              }),
              value: oh(null !== (Zh = Rh.baf2PowerReactorPerS) && void 0 !== Zh ? Zh : 0, "+"),
              dim: 0 === Qh
            })]
          })]
        }), (0, Zk.jsxs)("section", {
          children: [(0, Zk.jsxs)("h3", {
            children: [nh("buildAFactory2Game:powerStorage"), (0, Zk.jsx)("span", {
              children: Vb(Rh.baf2PowerCap)
            })]
          }), (Xh > 0 || Lh > 0) && (0, Zk.jsxs)("ul", {
            children: [Xh > 0 && (0, Zk.jsx)(BO, {
              item: "Charge Vault",
              label: `${(0,jV.e)(nh,"Charge Vault")} \xd7${Xh}`,
              value: `+${Vb(8e3*Xh)}`
            }), Lh > 0 && (0, Zk.jsx)(BO, {
              item: "Battery Cell",
              label: `${nh("buildAFactory2Game:powerBatteries")} \xd7${Lh}`,
              value: `+${Vb(ph)}`
            })]
          })]
        }), (0, Zk.jsxs)("section", {
          children: [(0, Zk.jsxs)("h3", {
            children: [nh("buildAFactory2Game:powerUsing"), (0, Zk.jsx)("span", {
              children: oh(Rh.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, Zk.jsxs)("ul", {
            children: [0 === Kh.length && 0 === Ch && 0 === ih && (0, Zk.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: nh("buildAFactory2Game:powerNoUsers")
            }), Kh.map((hh => {
              let [bh, Bh, xh, Vh, kh = 1, Oh] = hh, vh = Bh ? nh(Ak[kh - 1], {
                name: (0, jV.e)(nh, bh)
              }) : (0, jV.e)(nh, bh);
              return void 0 !== Oh && (vh = nh("buildAFactory2Game:powerFarmName", {
                name: vh,
                mob: nh(Ah(Oh))
              })), (0, Zk.jsx)(BO, {
                item: bh,
                label: `${vh} \xd7${xh}`,
                note: nh("buildAFactory2Game:powerRunning", {
                  amount: String(Vh)
                }),
                value: Vh > 0 ? oh(Vh * xO(bh, Bh, kh, Oh), "\u2212") : nh("buildAFactory2Game:powerIdle"),
                dim: 0 === Vh
              }, `${bh}|${Bh}|${kh}|${Oh}`)
            })), Ch > 0 && (0, Zk.jsx)(BO, {
              item: "Charging Pad",
              label: `${(0,jV.e)(nh,"Charging Pad")} \xd7${Ch}`,
              value: nh("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), ih > 0 && (0, Zk.jsx)(BO, {
              item: "Homestead Core",
              label: nh("buildAFactory2Game:powerCharge"),
              value: oh(ih, "\u2212")
            }), Rh.baf2PowerStarved > 0 && (0, Zk.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, Zk.jsx)(HV.b, {
                name: "triangle-exclamation"
              }), nh("buildAFactory2Game:powerStarved", {
                amount: String(Rh.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var kO = Bh(7498),
      OO = Bh(1924),
      vO = Bh(7166);
    class ZO extends vO.c {}

    function RO(hh, bh) {
      const Bh = () => {
          const Bh = hh.get();
          if (!Bh || !bh) return Bh;
          const [xh, Vh, kh] = Bh.baf2PowerAt;
          return xh === bh[0] && Vh === bh[1] && kh === bh[2] ? Bh : null
        },
        [Vh, kh] = (0, xh.useState)(Bh);
      return (0, xh.useEffect)((() => (kh(Bh()), hh.subscribe((() => {
        kh(Bh())
      })))), [hh, ...null !== bh && void 0 !== bh ? bh : []]), Vh
    }

    function nO(hh) {
      return {
        stored: hh.baf2PowerStored,
        cap: hh.baf2PowerCap,
        madePerS: hh.baf2PowerMadePerS,
        usedPerS: hh.baf2PowerUsedPerS
      }
    }

    function oO(hh) {
      let {
        stored: bh,
        cap: Bh
      } = hh;
      return (0, Zk.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, Zk.jsx)("div", {
          style: {
            width: `${Math.min(100,100*bh/Math.max(1,Bh))}%`
          }
        })
      })
    }

    function WO(hh) {
      let {
        figures: bh,
        labelled: Bh = !1
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = bh.madePerS - bh.usedPerS, {
        text: kh,
        draining: Oh
      } = function(hh, bh) {
        let {
          stored: Bh,
          cap: xh,
          madePerS: Vh,
          usedPerS: kh
        } = bh;
        const Oh = Vh - kh;
        return Bh >= xh ? {
          text: hh("buildAFactory2Game:powerFull"),
          draining: !1
        } : Oh > .05 ? {
          text: hh("buildAFactory2Game:powerFullIn", {
            time: Ok(hh, (xh - Bh) / Oh)
          }),
          draining: !1
        } : Oh < -.05 ? {
          text: hh("buildAFactory2Game:powerEmptyIn", {
            time: Ok(hh, Bh / -Oh)
          }),
          draining: !0
        } : {
          text: hh("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(xh, bh);
      return (0, Zk.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, Zk.jsx)(oO, {
          stored: bh.stored,
          cap: bh.cap
        }), (0, Zk.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, Zk.jsx)("span", {
            children: xh(Bh ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: Vb(bh.stored),
              cap: Vb(bh.cap)
            })
          }), (0, Zk.jsxs)("span", {
            className: RV()("Baf2PowerNet", {
              Draining: Oh
            }),
            children: [xh("buildAFactory2Game:powerPerSecond", {
              rate: xk(Math.abs(Vh), Vh < 0 ? "\u2212" : "+")
            }), " \xb7 ", kh]
          })]
        })]
      })
    }

    function TO(hh) {
      let {
        stored: bh,
        cap: Bh,
        rates: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)();
      return xh ? (0, Zk.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Zk.jsx)(WO, {
          figures: {
            stored: bh,
            cap: Bh,
            madePerS: xh[0],
            usedPerS: xh[1]
          },
          labelled: !0
        })
      }) : (0, Zk.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, Zk.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, Zk.jsx)(oO, {
            stored: bh,
            cap: Bh
          }), (0, Zk.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, Zk.jsx)("span", {
              children: Vh("buildAFactory2Game:powerStoredLabelled", {
                stored: Vb(bh),
                cap: Vb(Bh)
              })
            })
          })]
        })
      })
    }

    function HO(hh) {
      let {
        store: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = RO(bh);
      return (0, Zk.jsx)(kO.c, {
        close: Bh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2PowerTitle",
                children: xh("buildAFactory2Game:powerTitle")
              }), (0, Zk.jsx)("p", {
                children: xh("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, Zk.jsx)(OO.j, {
              onClick: Bh
            })]
          }), Vh && (0, Zk.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, Zk.jsx)(WO, {
              figures: nO(Vh)
            }), (0, Zk.jsx)(VO, {
              message: Vh
            })]
          })]
        })
      })
    }

    function tO(hh) {
      var bh;
      let {
        kind: Bh,
        def: Vh,
        yk: kh,
        power: Oh,
        stored: vh,
        cap: Zh
      } = hh;
      const {
        t: Rh
      } = (0, TV.D)(), nh = RO(Oh, kh), [oh, Wh] = (0, xh.useState)(!1);
      return (0, Zk.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, Zk.jsx)(ck, {
          kind: Bh,
          def: Vh,
          input: null,
          tier: null !== (bh = null === nh || void 0 === nh ? void 0 : nh.baf2PowerTier) && void 0 !== bh ? bh : 1
        }), (0, Zk.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: Rh("buildAFactory2Game:powerTitle")
        }), nh && (0, Zk.jsx)(WO, {
          figures: nO(nh)
        }), !nh && (0, Zk.jsx)(TO, {
          stored: vh,
          cap: Zh,
          rates: null
        }), nh && (0, Zk.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Wh(!oh)
          },
          "aria-expanded": oh,
          children: Rh(oh ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), nh && oh && (0, Zk.jsx)(VO, {
          message: nh
        })]
      })
    }
    class fO {
      constructor(hh) {
        this.sendMessageToServer = hh, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(hh, bh) {
        this.sendMessageToServer(hh, bh)
      }
      sendIslandEdit(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Bh, this.send(hh, bh), this.islandEdits.count
      }
      syncIslandEdits(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Bh
        } = this, xh = bh - Bh.lastAtMs < lV.d;
        Bh.count = xh ? Math.max(Bh.count, hh) : hh
      }
    }
    const XO = (0, xh.createContext)(null);

    function KO() {
      const hh = (0, xh.useContext)(XO);
      if (!hh) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return hh
    }

    function mO(hh, bh) {
      return null !== bh && void 0 !== bh ? bh : 1 === hh
    }

    function wO(hh, bh) {
      return hh.every((hh => {
        var Bh;
        let [xh, , Vh] = hh;
        return !mO(Vh, null === (Bh = bh.get(xh)) || void 0 === Bh ? void 0 : Bh.ZW)
      }))
    }

    function lO(hh, bh, Bh) {
      if (0 === hh.size) return hh;
      const xh = new Map(hh);
      for (const [Vh, kh] of hh) {
        const hh = bh.find((hh => {
          let [bh] = hh;
          return bh === Vh
        }));
        (!hh || kh.ZW === (1 === hh[2]) || kh.atMs < Bh) && xh.delete(Vh)
      }
      return xh
    }

    function CO(hh) {
      var bh;
      let {
        yk: Bh,
        input: Vh,
        drops: kh,
        seconds: Oh
      } = hh;
      const {
        t: vh
      } = (0, TV.D)(), Zh = KO(), [Rh, nh] = (0, xh.useState)(new Map);
      (0, xh.useEffect)((() => {
        kh && nh((hh => lO(hh, kh, Date.now() - lV.d)))
      }), [kh]), (0, xh.useEffect)((() => {
        const hh = function(hh, bh) {
          let Bh = null;
          for (const {
              atMs: xh
            }
            of hh.values()) Bh = null === Bh ? xh : Math.min(Bh, xh);
          return null === Bh ? null : Bh + bh
        }(Rh, lV.d);
        if (null === hh || !kh) return;
        const bh = setTimeout((() => {
          nh((hh => lO(hh, kh, Date.now() - lV.d)))
        }), Math.max(0, hh - Date.now()) + 1);
        return () => {
          clearTimeout(bh)
        }
      }), [Rh, kh]);
      const oh = Mh(Vh),
        Wh = null !== oh && null !== kh && wO(kh, Rh),
        Th = function(hh, bh, Bh) {
          return null === hh || null === bh || wO(bh, Bh) ? 0 : Ph[Gh[hh]]
        }(oh, kh, Rh);
      return (0, Zk.jsxs)(Xk, {
        title: vh("buildAFactory2Game:farmDropsTitle", {
          seconds: Oh
        }),
        count: null !== (bh = null === kh || void 0 === kh ? void 0 : kh.length) && void 0 !== bh ? bh : 0,
        children: [Th > 0 && (0, Zk.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: vh("buildAFactory2Game:farmDropsPower", {
            power: String(Th)
          })
        }), (null === oh || !kh) && (0, Zk.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: vh("buildAFactory2Game:farmDropsEmpty")
        }), Wh && (0, Zk.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: vh("buildAFactory2Game:farmDropsAllVoided")
        }), null !== oh && (null === kh || void 0 === kh ? void 0 : kh.map((hh => {
          var bh;
          let [xh, Vh, kh] = hh;
          const Oh = Vh < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            oh = mO(kh, null === (bh = Rh.get(xh)) || void 0 === bh ? void 0 : bh.ZW);
          return (0, Zk.jsxs)("li", {
            className: RV()("Baf2Recipe Baf2FarmDrop", {
              Voided: !oh
            }),
            children: [(0, Zk.jsx)(Wk, {
              item: xh,
              amount: 1
            }), (0, Zk.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, jV.e)(vh, xh)
            }), (0, Zk.jsx)("span", {
              className: "Baf2FarmRate",
              children: vh(Oh, {
                amount: String(Vh)
              })
            }), (0, Zk.jsx)("button", {
              type: "button",
              className: RV()("Baf2FarmToggle SmallTextBold", {
                Kept: oh
              }),
              "aria-pressed": oh,
              onClick: () => {
                nh(new Map(Rh).set(xh, {
                  ZW: !oh,
                  atMs: Date.now()
                })), Zh.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Bh[0], Bh[1], Bh[2]],
                  baf2FarmVoidItem: xh
                })
              },
              children: vh(oh ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, xh)
        })))]
      })
    }
    var iO;
    const YO = String(null !== (iO = ib.Synthesizer.waterPerOp) && void 0 !== iO ? iO : 0);

    function QO(hh) {
      let {
        yk: bh,
        taught: Bh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), kh = KO(), [Oh, vh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        null !== Oh && Bh === Oh && vh(null)
      }), [Oh, Bh]);
      const Zh = null !== Oh && void 0 !== Oh ? Oh : Bh;
      let Rh = Vh("buildAFactory2Game:synthPick");
      return null !== Zh && (Rh = Vh("buildAFactory2Game:synthGrows", {
        name: (0, jV.e)(Vh, Zh),
        input: (0, jV.e)(Vh, Hb),
        water: YO
      })), (0, Zk.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, Zk.jsx)("div", {
          className: RV()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Zh
          }),
          children: Rh
        }), (0, Zk.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: tb.map(((hh, Bh) => {
            const xh = (0, jV.e)(Vh, hh),
              Oh = hh === Zh;
            return (0, Zk.jsx)("li", {
              children: (0, Zk.jsx)("button", {
                type: "button",
                className: RV()("Baf2SynthTile", {
                  Selected: Oh
                }),
                title: xh,
                "aria-label": xh,
                "aria-pressed": Oh,
                onClick: () => {
                  Oh || (vh(hh), kh.send("baf2Synth", {
                    baf2SynthAt: [bh[0], bh[1], bh[2]],
                    baf2SynthChoice: Bh
                  }))
                },
                children: (0, Zk.jsx)(tV.e, {
                  itemName: hh,
                  amount: 0
                })
              })
            }, hh)
          }))
        })]
      })
    }
    const LO = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function pO(hh) {
      let {
        kind: bh,
        tier: Bh,
        coupled: xh,
        level: Vh,
        slot: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), Zh = xb(Qb);
      if (!xh && null !== Bh && Bh < Zh) return (0, Zk.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, Zk.jsx)(HV.b, {
            name: "lock"
          })
        }), (0, Zk.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: Oh("buildAFactory2Game:upgradeLocked")
        }), (0, Zk.jsx)("span", {
          className: "Baf2TierTag",
          children: Oh("buildAFactory2Game:tierTag", {
            tier: String(Zh)
          })
        })]
      });
      const Rh = function(hh, bh) {
          if (vh() && "Crusher" !== hh && null !== bh) {
            if (dO(pb, bh)) return {
              item: pb,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (dO(Lb, bh)) return {
              item: Lb,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: Qb,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(bh, Bh),
        nh = Oh(xh ? LO[Vh - 1] : Rh.emptyKey),
        oh = null !== Bh ? function(hh, bh, Bh, xh) {
          if (!vh() || !Bh || "Crusher" === hh || bh < 10) return null;
          const Vh = xb(pb);
          if (xh < 3 && Vh > 1 && (2 === xh || bh >= Vh)) return {
            tier: Vh,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const kh = xb(Lb);
          if (1 === xh && kh > 1) return {
            tier: kh,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(bh, Bh, xh, Vh) : null;
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2UpgradeSocket", {
          Fitted: xh
        }),
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [xh && kh, !xh && (0, Zk.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, Zk.jsx)(tV.e, {
              itemName: Rh.item,
              amount: 0
            })
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, Zk.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: Oh("buildAFactory2Game:upgradeTitle")
          }), (0, Zk.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: nh
          }), xh && Vh >= 2 && "Crusher" === bh && (0, Zk.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Oh("buildAFactory2Game:couplerCrusherHint")
          }), oh && null !== Bh && Bh < oh.tier && (0, Zk.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, Zk.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, Zk.jsx)(HV.b, {
                name: "lock"
              })
            }), Oh(oh.lockedKey), (0, Zk.jsx)("span", {
              className: "Baf2TierTag",
              children: Oh("buildAFactory2Game:tierTag", {
                tier: String(oh.tier)
              })
            })]
          }), oh && null !== Bh && Bh >= oh.tier && (0, Zk.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: Oh(oh.nextKey)
          })]
        })]
      })
    }

    function dO(hh, bh) {
      const Bh = xb(hh);
      return Bh > 1 && bh >= Bh
    }
    var IO = Bh(10283);
    const JO = (0, kb.B)(ib.Condenser, ib.Condenser.fluidMade),
      SO = .05;
    class aO extends vO.c {}

    function NO(hh) {
      return xk(hh, "")
    }

    function gO(hh, bh, Bh) {
      return hh(bh ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Bh
      })
    }

    function FO(hh, bh, Bh, xh) {
      return Bh <= SO && xh <= SO ? null : xh <= SO || Bh <= SO ? gO(hh, bh, xh <= SO ? xk(Bh, "+") : xk(xh, "\u2212")) : hh(bh ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: NO(Bh),
        used: NO(xh)
      })
    }

    function sO(hh, bh) {
      return Math.min(100, 100 * hh / Math.max(1, bh))
    }

    function qO(hh) {
      let {
        stored: bh,
        cap: Bh,
        netPerS: xh,
        rates: Vh,
        cryo: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), vh = function(hh, bh, Bh, xh) {
        return Bh <= 0 ? hh("buildAFactory2Game:waterNoStorage") : bh >= Bh ? hh("buildAFactory2Game:powerFull") : xh > SO ? hh("buildAFactory2Game:powerFullIn", {
          time: Ok(hh, (Bh - bh) / xh)
        }) : xh < -.05 ? bh <= 0 ? hh("buildAFactory2Game:waterEmpty") : hh("buildAFactory2Game:powerEmptyIn", {
          time: Ok(hh, bh / -xh)
        }) : hh("buildAFactory2Game:powerSteady")
      }(Oh, bh, Bh, xh), Zh = Bh > 0 && bh < Bh && Math.abs(xh) <= SO, Rh = Oh(kh ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), nh = null !== Vh ? `${Vh} \xb7 ${vh}` : Zh ? Rh : `${Rh} \xb7 ${vh}`;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, Zk.jsx)("div", {
            style: {
              width: `${sO(bh,Bh)}%`
            }
          })
        }), (0, Zk.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, Zk.jsx)("span", {
            children: Bh > 0 && Oh("buildAFactory2Game:powerStored", {
              stored: (0, kb.M)(bh),
              cap: (0, kb.M)(Bh)
            })
          }), (0, Zk.jsx)("span", {
            className: RV()("Baf2WaterNet", {
              Draining: xh < -.05
            }),
            children: nh
          })]
        })]
      })
    }

    function zO(hh) {
      let {
        water: bh,
        at: Bh,
        side: xh = null
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), kh = KO(), [Oh, vh, Zh] = bh;
      return (0, Zk.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, Zk.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: Vh(null === xh ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${xh}`)
          }), (0, Zk.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              kh.send(kb.v, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Bh[0], Bh[1], Bh[2]],
                baf2WaterOpenCryo: "cryoOut" === xh
              })
            },
            children: Vh("buildAFactory2Game:waterDetails")
          })]
        }), (0, Zk.jsx)(qO, {
          stored: Oh,
          cap: vh,
          netPerS: Zh,
          rates: gO(Vh, "cryoOut" === xh, xk(Math.abs(Zh), Zh < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === xh
        })]
      })
    }

    function cO(hh, bh) {
      var Bh, xh, Vh;
      const kh = !0 === bh.baf2WaterCryo,
        Oh = null !== (Bh = null === (xh = bh.baf2WaterMakers.find((hh => hh[0] === (kh ? kb.d : "Condenser")))) || void 0 === xh ? void 0 : xh[1]) && void 0 !== Bh ? Bh : 0,
        vh = [],
        Zh = (bh, Bh, xh) => {
          bh > 0 && vh.push(hh(1 === bh ? Bh : xh, {
            count: String(bh)
          }))
        };
      return kh ? Zh(Oh, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Zh(Oh, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Zh(null !== (Vh = bh.baf2WaterPipes) && void 0 !== Vh ? Vh : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Zh(bh.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), vh.join(" \xb7 ")
    }

    function DO(hh, bh) {
      if (!0 === bh.baf2WaterCryo) return function(hh, bh) {
        const Bh = ib[kb.d];
        switch (bh.baf2WaterThis) {
          case "pipe":
            return {
              text: hh("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: hh("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var xh;
            const [Vh, kh] = null !== (xh = bh.baf2WaterThisRates) && void 0 !== xh ? xh : [(0, kb.B)(Bh, Bh.cryoMade), (0, kb.B)(Bh, Bh.powerPerOp)];
            return !0 === bh.baf2WaterDriven ? {
              text: hh("buildAFactory2Game:cryoThisMixerDriven", {
                rate: NO(Vh)
              }),
              bad: !1
            } : {
              text: hh("buildAFactory2Game:cryoThisMixer", {
                rate: NO(Vh),
                power: NO(kh)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: hh("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(hh, bh);
      const Bh = !0 === bh.baf2WaterDriven,
        xh = ib.Condenser;
      switch (bh.baf2WaterThis) {
        case "pipe":
          return {
            text: hh("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: hh("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: hh("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: hh("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: hh("buildAFactory2Game:waterThisTank", {
              tank: (0, kb.M)(kb.q),
              cap: (0, kb.M)(bh.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var Vh;
          const [kh, Oh] = null !== (Vh = bh.baf2WaterThisRates) && void 0 !== Vh ? Vh : [JO, (0, kb.B)(xh, xh.powerPerOp)];
          return Bh ? {
            text: hh("buildAFactory2Game:waterThisCondenserDriven", {
              rate: NO(kh)
            }),
            bad: !1
          } : {
            text: hh("buildAFactory2Game:waterThisCondenser", {
              rate: NO(kh),
              power: NO(Oh)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: hh("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function jO(hh, bh) {
      const Bh = bh.baf2WaterMakers.some((hh => !0 === hh[5]));
      if (!0 === bh.baf2WaterCryo) {
        const xh = bh.baf2WaterUsedPerS - bh.baf2WaterMadePerS,
          Vh = Bh || xh <= SO ? 0 : (0, kb.y)(xh);
        return 0 === Vh ? null : Vh > 1 ? hh("buildAFactory2Game:cryoNextMixers", {
          mixers: String(Vh)
        }) : hh("buildAFactory2Game:cryoNextOne")
      }
      const xh = Bh ? null : function(hh, bh) {
        const Bh = bh - hh;
        return Bh <= SO ? null : Math.ceil(Bh / JO)
      }(bh.baf2WaterMadePerS, bh.baf2WaterUsedPerS);
      return null === xh ? null : xh > 1 ? hh("buildAFactory2Game:waterNextCondensers", {
        condensers: String(xh)
      }) : hh("buildAFactory2Game:waterNextOne")
    }

    function eO(hh) {
      let {
        item: bh,
        label: Bh,
        note: xh,
        value: Vh,
        dim: kh,
        bad: Oh
      } = hh;
      return (0, Zk.jsxs)("li", {
        className: RV()("Baf2WaterRow", {
          Dim: kh,
          Bad: Oh
        }),
        children: [(0, Zk.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, Zk.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, Zk.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Bh
          }), xh && (0, Zk.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: xh
          })]
        }), (0, Zk.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: Vh
        })]
      })
    }

    function GO(hh) {
      return IO.f[hh] ? hh : "Reactor Port"
    }

    function yO(hh) {
      let {
        message: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), xh = !0 === bh.baf2WaterCryo, Vh = (hh, bh) => gO(Bh, xh, xk(hh, bh));
      return (0, Zk.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, Zk.jsxs)("section", {
          children: [(0, Zk.jsxs)("h3", {
            children: [Bh("buildAFactory2Game:waterMakes"), (0, Zk.jsx)("span", {
              children: Vh(bh.baf2WaterMadePerS, "+")
            })]
          }), (0, Zk.jsxs)("ul", {
            children: [0 === bh.baf2WaterMakers.length && (0, Zk.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Bh(xh ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), bh.baf2WaterMakers.map((hh => {
              let [bh, xh, kh, Oh, vh, Zh] = hh;
              const Rh = Bh("buildAFactory2Game:powerRunning", {
                amount: String(kh)
              });
              let nh = vh > 0 ? Bh("buildAFactory2Game:waterMakerPower", {
                running: Rh,
                power: NO(vh)
              }) : Rh;
              return Zh && (nh = Bh(0 === kh && Oh <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, Zk.jsx)(eO, {
                item: bh,
                label: `${(0,jV.e)(Bh,bh)} \xd7${xh}`,
                note: nh,
                value: kh > 0 || Zh && Oh > 0 ? Vh(Oh, "+") : Bh("buildAFactory2Game:powerIdle"),
                dim: 0 === kh && !Zh,
                bad: Zh
              }, bh)
            }))]
          })]
        }), (0, Zk.jsxs)("section", {
          children: [(0, Zk.jsxs)("h3", {
            children: [Bh("buildAFactory2Game:waterUses"), (0, Zk.jsx)("span", {
              children: Vh(bh.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, Zk.jsxs)("ul", {
            children: [0 === bh.baf2WaterUsers.length && (0, Zk.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Bh(xh ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), bh.baf2WaterUsers.map((hh => {
              let [bh, xh, kh, Oh] = hh;
              const vh = IO.f[bh] ? (0, jV.e)(Bh, bh) : bh;
              return (0, Zk.jsx)(eO, {
                item: GO(bh),
                label: xh > 1 ? `${vh} \xd7${xh}` : vh,
                note: Oh ? Bh("buildAFactory2Game:waterPortFirst") : void 0,
                value: kh > 0 ? Vh(kh, "\u2212") : Bh("buildAFactory2Game:powerIdle"),
                dim: 0 === kh
              }, bh)
            }))]
          })]
        })]
      })
    }

    function PO(hh) {
      var bh, Bh, xh, Vh, kh;
      let {
        store: Oh,
        close: vh
      } = hh;
      const {
        t: Zh
      } = (0, TV.D)(), Rh = (0, vO.g)(Oh), nh = null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterStored) && void 0 !== bh ? bh : 0, oh = null !== (Bh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterCap) && void 0 !== Bh ? Bh : 0, Wh = null !== (xh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterMadePerS) && void 0 !== xh ? xh : 0, Th = null !== (Vh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterUsedPerS) && void 0 !== Vh ? Vh : 0, Hh = null !== (kh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterNetPerS) && void 0 !== kh ? kh : Wh - Th, th = Rh && DO(Zh, Rh), fh = Rh && jO(Zh, Rh), Xh = !0 === (null === Rh || void 0 === Rh ? void 0 : Rh.baf2WaterCryo);
      return (0, Zk.jsx)(kO.c, {
        close: vh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== Rh && oh <= 0 ? (0, Zk.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, Zk.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, Zk.jsx)(tV.e, {
                  itemName: Xh ? VB.e : kb.i,
                  amount: 0
                })
              }), (0, Zk.jsxs)("div", {
                children: [(0, Zk.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Zh(Xh ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), Rh && (0, Zk.jsx)("p", {
                  children: cO(Zh, Rh)
                })]
              })]
            }), (0, Zk.jsx)(OO.j, {
              onClick: vh
            })]
          }), Rh && th && (0, Zk.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, Zk.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, Zk.jsx)(qO, {
                stored: nh,
                cap: oh,
                netPerS: Hh,
                cryo: Xh,
                rates: FO(Zh, Xh, Wh, Th)
              })
            }), (0, Zk.jsx)("div", {
              className: RV()("Baf2WaterThis", {
                Bad: th.bad
              }),
              children: th.text
            }), Rh.baf2WaterDriven && (0, Zk.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, Zk.jsx)(HV.b, {
                name: "bolt"
              }), Zh(Xh ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), fh && (0, Zk.jsx)("p", {
              className: "Baf2WaterNext",
              children: fh
            }), (0, Zk.jsx)(yO, {
              message: Rh
            })]
          })]
        })
      })
    }

    function rO(hh) {
      let {
        requests: bh,
        children: Bh
      } = hh;
      return (0, Zk.jsx)(XO.Provider, {
        value: bh,
        children: (0, Zk.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: hh => {
            hh.repeat && "Enter" === hh.key && (hh.preventDefault(), hh.stopPropagation())
          },
          children: Bh
        })
      })
    }
    class UO {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(hh, bh) {
        const Bh = this.get(hh);
        Bh && null === bh.opLeftMs && null === bh.fuelLeftMs && bh.status === Bh.status ? bh = {
          ...bh,
          opLeftMs: Bh.opLeftMs,
          fuelLeftMs: Bh.fuelLeftMs,
          burning: Bh.burning
        } : this.updates++, this.pos = hh, this.view = bh;
        for (const xh of this.listeners) xh()
      }
      get(hh) {
        return null !== this.pos && this.pos[0] === hh[0] && this.pos[1] === hh[1] && this.pos[2] === hh[2] ? this.view : null
      }
      forget(hh) {
        null !== this.get(hh) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
    }

    function AO(hh, bh, Bh, xh) {
      return "noFuel" === bh && xh && !rb(ib[hh]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === bh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === bh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === bh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === bh && !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : MO(bh, Bh) ? "buildAFactory2Game:machineStatus_noInputShort" : function(hh, bh) {
        const Bh = ib[hh];
        if ("noFuel" === bh && void 0 !== Bh.fuels) return rb(Bh) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Bh.mobFarm && ("noInput" === bh || "badInput" === bh)) return `buildAFactory2Game:machineStatus_${bh}MobFarm`;
        if ("outputFull" === bh && (void 0 !== Bh.table || Bh.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === bh && Fb(Bh)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Bh.cryoMade && ("noInput" === bh || "noOutlet" === bh || "fluidFull" === bh)) return `buildAFactory2Game:machineStatus_${bh}Mixer`;
        return `buildAFactory2Game:machineStatus_${bh}`
      }(hh, bh)
    }

    function MO(hh, bh) {
      return "noInput" === hh && null !== bh && void 0 !== bh && bh.input && bh.inputShort ? {
        input: bh.input,
        short: bh.inputShort
      } : null
    }

    function EO(hh) {
      return nV(hh) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== hh.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function uO(hh) {
      const bh = (0, jh.hd)(hh);
      return `Baf2Pane Baf2Pane${bh.charAt(0).toUpperCase()}${bh.slice(1)}`
    }

    function hv(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)((() => hh.get(bh)));
      return (0, xh.useEffect)((() => {
        Vh(hh.get(bh));
        const Bh = hh.subscribe((() => {
          Vh(hh.get(bh))
        }));
        return () => {
          Bh(), hh.forget(bh)
        }
      }), [hh, ...bh]), Bh
    }

    function bv(hh, bh, Bh, xh) {
      const Vh = ib[hh],
        kh = bh && Vh.couplable ? Sb(Vh, Bh) : Vh,
        Oh = null !== xh && Gb(kh) ? function(hh, bh) {
          var Bh;
          return null !== (Bh = null !== bh && Gb(hh) ? Mb[bh] : void 0) && void 0 !== Bh ? Bh : hh.opMs
        }(kh, Eb(xh)) : kh.opMs;
      return Oh === kh.opMs ? kh : {
        ...kh,
        opMs: Oh
      }
    }

    function Bv(hh) {
      let {
        running: bh,
        opMs: Bh,
        opLeftMs: xh,
        updateCount: Vh
      } = hh;
      return (0, Zk.jsx)("div", {
        className: RV()("Baf2MachineProgress", {
          Running: bh
        }),
        children: (0, Zk.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Bh / 1e3 + "s",
            animationDelay: null === xh ? void 0 : (xh - Bh) / 1e3 + "s"
          }
        }, Vh)
      })
    }

    function xv(hh) {
      let {
        running: bh,
        leftMs: Bh,
        periodMs: xh,
        updateCount: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), Oh = Math.min(Math.max(null !== Bh && void 0 !== Bh ? Bh : 0, 0), xh), vh = bh && Oh > 0, Zh = kh("buildAFactory2Game:machineBarFuel");
      return (0, Zk.jsx)("div", {
        className: RV()("Baf2FuelBurn", {
          Draining: vh
        }),
        role: "img",
        title: Zh,
        "aria-label": Zh,
        children: (0, Zk.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: vh ? {
            animationDuration: xh / 1e3 + "s",
            animationDelay: (Oh - xh) / 1e3 + "s"
          } : {
            transform: `scaleY(${Oh/xh})`
          }
        }, Vh)
      })
    }

    function Vv(hh, bh, Bh) {
      let [xh, Vh] = Bh;
      const kh = 1 !== xh ? WV(bh) : null;
      return {
        amount: xh,
        have: Vh,
        item: hh(kh || (0, jV.b)(bh))
      }
    }

    function kv(hh) {
      return Gb(hh) ? "buildAFactory2Game:machineBarMining" : yb(hh) ? "buildAFactory2Game:machineBarCutting" : void 0 !== hh.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function Ov(hh) {
      var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh, Th, Hh, th, fh, Xh, Kh, mh;
      let {
        kind: wh,
        yk: lh,
        store: Ch,
        power: ih,
        renderSlot: Yh
      } = hh;
      const {
        t: Qh
      } = (0, TV.D)(), Lh = hv(Ch, lh), ph = ib[wh], dh = null !== (bh = null === Lh || void 0 === Lh ? void 0 : Lh.coupled) && void 0 !== bh && bh, Ih = null !== (Bh = null === Lh || void 0 === Lh ? void 0 : Lh.couplerLevel) && void 0 !== Bh ? Bh : 1, Jh = bv(wh, dh, Ih, null !== (xh = null === Lh || void 0 === Lh || null === (Vh = Lh.dug) || void 0 === Vh ? void 0 : Vh.item) && void 0 !== xh ? xh : null), Sh = null !== (kh = null === Lh || void 0 === Lh ? void 0 : Lh.status) && void 0 !== kh ? kh : null, ah = null !== (Oh = null === Lh || void 0 === Lh ? void 0 : Lh.power) && void 0 !== Oh ? Oh : null, Nh = null !== (vh = null === Lh || void 0 === Lh ? void 0 : Lh.opLeftMs) && void 0 !== vh ? vh : null, gh = null !== (Zh = null === Lh || void 0 === Lh ? void 0 : Lh.dug) && void 0 !== Zh ? Zh : null, Fh = null !== gh && Gb(ph) ? Mb[null !== (Rh = Eb(gh.item)) && void 0 !== Rh ? Rh : ""] : void 0, sh = void 0 === Fh ? null : 6e4 / Fh, qh = null !== (nh = null === Lh || void 0 === Lh ? void 0 : Lh.powerCap) && void 0 !== nh ? nh : 4e3, zh = null !== (oh = null === Lh || void 0 === Lh ? void 0 : Lh.tier) && void 0 !== oh ? oh : null, ch = void 0 !== Jh.powerMade, Dh = null !== ph.fuelSlot ? Yh(ph.fuelSlot) : null, jh = Jb(ph), eh = !dh && !0 === (null === Lh || void 0 === Lh ? void 0 : Lh.fuelFed), Gh = !dh && !0 === (null === Lh || void 0 === Lh ? void 0 : Lh.fuelFeeds), yh = null !== ph.fuelSlot && !dh, Ph = null !== (Wh = null === Lh || void 0 === Lh ? void 0 : Lh.fuelLeftMs) && void 0 !== Wh ? Wh : null, rh = function(hh, bh, Bh) {
        var xh;
        const Vh = null === bh ? void 0 : Ub[bh];
        return Math.max(null !== (xh = null !== Vh && void 0 !== Vh ? Vh : Bh) && void 0 !== xh ? xh : 0, hh.opMs)
      }(Jh, null !== (Th = null === Lh || void 0 === Lh ? void 0 : Lh.burning) && void 0 !== Th ? Th : null, Ph), Uh = null !== (Hh = null === Lh || void 0 === Lh ? void 0 : Lh.fuelKeep) && void 0 !== Hh ? Hh : null, Ah = null === Sh ? null : AO(wh, Sh, Lh, eh), Mh = null === Sh ? null : MO(Sh, Lh);
      return (0, Zk.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Zk.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Qh((0, jV.b)(wh))
          }), gh && (0, Zk.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [Qh("Tree Cutter" === wh ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, Zk.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Zk.jsx)(tV.e, {
                itemName: gh.item,
                amount: 0
              })
            }), (0, Zk.jsx)(fV.c, {
              text: gh.name
            })]
          }), null !== sh && (0, Zk.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: Qh("buildAFactory2Game:machineDigsFixed", {
              perMin: String(sh)
            })
          }), (null === Lh || void 0 === Lh ? void 0 : Lh.field) && (0, Zk.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, Zk.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, Zk.jsx)(tV.e, {
                itemName: "Wheat",
                amount: 0
              })
            }), Qh("buildAFactory2Game:machineField", {
              planted: String(Lh.field[0]),
              ripe: String(Lh.field[1])
            })]
          }), (0, Zk.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Zk.jsxs)("div", {
              className: RV()("Baf2MachineColumn", {
                Baf2Burns: yh
              }),
              children: [null !== Jh.inputSlot && (0, Zk.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, Zk.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Qh(EO(Jh))
                }), Yh(Jh.inputSlot)]
              }), null !== ph.fuelSlot && !dh && (0, Zk.jsxs)("div", {
                className: RV()("Baf2MachineSlot", {
                  Baf2FuelFed: eh
                }),
                children: [(0, Zk.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [eh && (0, Zk.jsx)(HV.b, {
                    name: "fire"
                  }), Qh("buildAFactory2Game:machineFuel")]
                }), (0, Zk.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, Zk.jsx)(xv, {
                    running: "running" === Sh,
                    leftMs: Ph,
                    periodMs: rh,
                    updateCount: Ch.updateCount
                  }), Dh]
                })]
              }), null !== ph.fuelSlot && dh && (0, Zk.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, Zk.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: Qh("buildAFactory2Game:machineFuel")
                }), (0, Zk.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: Qh("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": Qh("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, Zk.jsx)(HV.b, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, Zk.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, Zk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Qh(kv(Jh))
              }), (0, Zk.jsx)(Bv, {
                running: "running" === Sh,
                opMs: Jh.opMs,
                opLeftMs: Nh,
                updateCount: Ch.updateCount
              })]
            }), Jh.outputSlots.length > 0 && (0, Zk.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Zk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Qh("buildAFactory2Game:machineOutput")
              }), (0, Zk.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Jh.outputSlots.map((hh => (0, Zk.jsx)("div", {
                  children: Yh(hh)
                }, hh)))
              })]
            }), null !== ah && ch && (0, Zk.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, Zk.jsx)("div", {
                style: {
                  height: 100 * ah / qh + "%"
                }
              })
            })]
          }), yh && null !== Uh && (0, Zk.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Zk.jsx)(HV.b, {
              name: "arrows-rotate"
            }), Qh(yb(Jh) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Uh)
            })]
          }), (eh || Gh) && (0, Zk.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, Zk.jsx)(HV.b, {
              name: "fire"
            }), Qh(eh ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), ph.couplable && (0, Zk.jsx)(pO, {
            kind: wh,
            tier: zh,
            coupled: dh,
            level: Ih,
            slot: jh === ph.fuelSlot ? Dh : null !== jh ? Yh(jh) : null
          }), null !== ah && !ch && !0 === (null === Lh || void 0 === Lh ? void 0 : Lh.reactorPowered) && (0, Zk.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: Qh("buildAFactory2Game:machineReactorPowered")
          }), null !== ah && !ch && !0 !== (null === Lh || void 0 === Lh ? void 0 : Lh.reactorPowered) && (0, Zk.jsx)(TO, {
            stored: ah,
            cap: qh,
            rates: null !== (th = null === Lh || void 0 === Lh ? void 0 : Lh.powerRates) && void 0 !== th ? th : null
          }), (null === Lh || void 0 === Lh ? void 0 : Lh.water) && (0, Zk.jsx)(zO, {
            water: Lh.water,
            at: lh,
            side: Lh.cryo ? "waterIn" : null
          }), (null === Lh || void 0 === Lh ? void 0 : Lh.cryo) && (0, Zk.jsx)(zO, {
            water: Lh.cryo,
            at: lh,
            side: "cryoOut"
          }), null !== Lh && void 0 !== Lh && Lh.inertCoupler ? (0, Zk.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: Qh("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, jV.e)(Qh, Lh.inertCoupler)
            })
          }) : null !== Ah && (0, Zk.jsx)("div", {
            className: RV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Sh
            }),
            children: Qh(Ah, Mh ? Vv(Qh, Mh.input, Mh.short) : void 0)
          })]
        }), (0, Zk.jsxs)("div", {
          className: RV()("Baf2MachineSide", {
            Baf2SynthSide: Fb(ph)
          }),
          children: [Fb(ph) && (0, Zk.jsx)(QO, {
            yk: lh,
            taught: null !== (fh = null === Lh || void 0 === Lh ? void 0 : Lh.taught) && void 0 !== fh ? fh : null
          }, lh.join(",")), ch && (0, Zk.jsx)(tO, {
            kind: wh,
            def: Jh,
            yk: lh,
            power: ih,
            stored: null !== ah && void 0 !== ah ? ah : 0,
            cap: qh
          }), Eh(ph) && (0, Zk.jsx)(CO, {
            yk: lh,
            input: null !== (Xh = null === Lh || void 0 === Lh ? void 0 : Lh.input) && void 0 !== Xh ? Xh : null,
            drops: null !== (Kh = null === Lh || void 0 === Lh ? void 0 : Lh.farm) && void 0 !== Kh ? Kh : null,
            seconds: String(Jh.opMs / 1e3)
          }), !ch && !Eh(ph) && !Fb(ph) && (0, Zk.jsx)(ck, {
            kind: wh,
            def: Jh,
            input: null !== (mh = null === Lh || void 0 === Lh ? void 0 : Lh.input) && void 0 !== mh ? mh : null,
            tier: null !== zh && void 0 !== zh ? zh : 1,
            noSeeds: !0 === (null === Lh || void 0 === Lh ? void 0 : Lh.noSeeds)
          })]
        })]
      })
    }

    function vv(hh, bh, Bh, xh) {
      var Vh;
      const kh = ib[hh],
        Oh = [kh.inputSlot, kh.fuelSlot, ...null !== (Vh = kh.inputSlots) && void 0 !== Vh ? Vh : []].filter((hh => null !== hh));
      return {
        render: Vh => {
          let {
            yk: kh,
            renderSlot: Oh
          } = Vh;
          return (0, Zk.jsx)(rO, {
            requests: xh,
            children: (0, Zk.jsx)(Ov, {
              kind: hh,
              yk: kh,
              store: bh,
              power: Bh,
              renderSlot: Oh
            })
          })
        },
        quickMoveRange: Oh.length > 0 ? [Math.min(...Oh), Math.max(...Oh) + 1] : [0, 0],
        className: uO(hh)
      }
    }
    const Zv = "Assembler";

    function Rv(hh) {
      var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
      let {
        yk: nh,
        store: oh,
        renderSlot: Wh
      } = hh;
      const {
        t: Th
      } = (0, TV.D)(), Hh = hv(oh, nh), th = null !== (bh = null === Hh || void 0 === Hh ? void 0 : Hh.tier) && void 0 !== bh ? bh : 1, fh = null !== (Bh = null === Hh || void 0 === Hh ? void 0 : Hh.taught) && void 0 !== Bh ? Bh : null, Xh = cb(Zv, {
        coupled: !1,
        taught: fh
      }), Kh = null !== (xh = Xh.bench) && void 0 !== xh ? xh : null, mh = null !== (Vh = null === Hh || void 0 === Hh ? void 0 : Hh.status) && void 0 !== Vh ? Vh : null, wh = null !== (kh = null === Hh || void 0 === Hh ? void 0 : Hh.power) && void 0 !== kh ? kh : null, lh = null !== (Oh = null === Hh || void 0 === Hh ? void 0 : Hh.powerCap) && void 0 !== Oh ? Oh : 4e3;
      return (0, Zk.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, Zk.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: Th((0, jV.b)(Zv))
          }), Kh && (0, Zk.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [Th("buildAFactory2Game:benchMakes"), (0, Zk.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, Zk.jsx)(tV.e, {
                itemName: Kh.output,
                amount: 0
              })
            }), (null === Hh || void 0 === Hh ? void 0 : Hh.taughtName) && (0, Zk.jsx)(fV.c, {
              text: Hh.taughtName
            }), Kh.outputAmount > 1 && (0, Zk.jsxs)("span", {
              children: ["\xd7", Kh.outputAmount]
            })]
          }), !Kh && (0, Zk.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: Th("buildAFactory2Game:benchTeachHint")
          }), (0, Zk.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, Zk.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (vh = Xh.inputSlots) && void 0 !== vh ? vh : []).map(((hh, bh) => {
                const Bh = null === Kh || void 0 === Kh ? void 0 : Kh.inputs[bh];
                return (0, Zk.jsxs)("div", {
                  className: RV()("Baf2BenchInput", {
                    Spare: !Bh
                  }),
                  children: [(0, Zk.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Wh(hh), Bh && (0, Zk.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, Zk.jsx)(tV.e, {
                        itemName: Bh.item,
                        amount: 0
                      })
                    })]
                  }), (0, Zk.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Bh ? `\xd7${Bh.amount}` : "\xa0"
                  })]
                }, hh)
              }))
            }), (0, Zk.jsx)(Bv, {
              running: "running" === mh,
              opMs: Xh.opMs,
              opLeftMs: null !== (Zh = null === Hh || void 0 === Hh ? void 0 : Hh.opLeftMs) && void 0 !== Zh ? Zh : null,
              updateCount: oh.updateCount
            }), (0, Zk.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, Zk.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: Th("buildAFactory2Game:machineOutput")
              }), (0, Zk.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: Xh.outputSlots.map((hh => (0, Zk.jsx)("div", {
                  children: Wh(hh)
                }, hh)))
              })]
            })]
          }), null !== wh && (0, Zk.jsx)(TO, {
            stored: wh,
            cap: lh,
            rates: null !== (Rh = null === Hh || void 0 === Hh ? void 0 : Hh.powerRates) && void 0 !== Rh ? Rh : null
          }), null !== mh && (0, Zk.jsx)("div", {
            className: RV()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== mh
            }),
            children: Th(AO(Zv, mh, Hh, !1))
          }), Kh && Kh.inputs.length > 1 && (0, Zk.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: Th("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, Zk.jsx)(jk, {
            taught: fh,
            tier: th
          }), Kh && (0, Zk.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: Th("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function nv(hh) {
      var bh;
      const Bh = null !== (bh = ib[Zv].inputSlots) && void 0 !== bh ? bh : [];
      return {
        render: bh => {
          let {
            yk: Bh,
            renderSlot: xh
          } = bh;
          return (0, Zk.jsx)(Rv, {
            yk: Bh,
            store: hh,
            renderSlot: xh
          })
        },
        quickMoveRange: [Math.min(...Bh), Math.max(...Bh) + 1],
        className: uO(Zv)
      }
    }
    var ov = Bh(87),
      Wv = Bh(1388),
      Tv = Bh(4609);
    const Hv = 600,
      tv = .5,
      fv = 4,
      Xv = 1200,
      Kv = 140,
      mv = 100,
      wv = 32,
      lv = 16,
      Cv = 100.5,
      iv = 90,
      Yv = 1.5,
      Qv = 50;

    function Lv(hh) {
      switch (wB(hh)) {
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
    const pv = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function dv(hh) {
      const bh = Math.ceil(60 * hh / mv);
      return {
        fuel: Math.max(wv, bh),
        waste: Math.max(lv, bh)
      }
    }

    function Iv(hh, bh, Bh) {
      const [xh, Vh, kh] = [hh - 2, bh - 2, Bh - 2];
      return 2 * (xh * Vh + Vh * kh + kh * xh) * Kv
    }

    function Jv(hh, bh, Bh) {
      return Math.max(0, hh - 2) * Math.max(0, bh - 2) * Math.max(0, Bh - 2)
    }

    function Sv(hh, bh) {
      const [Bh, xh, Vh] = hh, kh = Bh * xh * Vh, Oh = new Float32Array(kh);
      let vh = 0,
        Zh = 0,
        Rh = 0,
        nh = 0,
        oh = 0;
      const Wh = (hh, kh, Oh) => hh < 0 || hh >= Bh || kh < 0 || kh >= xh || Oh < 0 || Oh >= Vh ? 0 : bh[(kh * Vh + Oh) * Bh + hh];
      for (let fh = 0; fh < xh; fh++)
        for (let hh = 0; hh < Vh; hh++)
          for (let xh = 0; xh < Bh; xh++) {
            const kh = (fh * Vh + hh) * Bh + xh,
              Th = bh[kh];
            if (1 === Th) {
              vh++;
              let bh = 0;
              for (const [Bh, Vh, kh] of pv) {
                const Oh = Wh(xh + Bh, fh + Vh, hh + kh);
                1 !== Oh && 2 !== Oh || bh++
              }
              Oh[kh] = Hv * (1 + tv * Math.min(bh, fv)), nh += Oh[kh]
            } else if (2 === Th) Zh++;
            else if (3 === Th) {
              Rh++;
              pv.some((bh => {
                let [Bh, Vh, kh] = bh;
                return 1 === Wh(xh + Bh, fh + Vh, hh + kh)
              })) && (oh += Xv)
            }
          }
      const Th = Iv(Bh + 2, xh + 2, Vh + 2),
        Hh = Math.min(nh, oh, Th),
        th = vh > 0 ? nh * mv / vh : 0;
      return {
        rods: vh,
        graphite: Zh,
        channels: Rh,
        fuelHeat: nh,
        cooling: oh,
        size: Th,
        max: Hh,
        vol: kh,
        powerPerUnit: th,
        pelletsPerMin: th > 0 ? Hh / th * 60 : 0,
        waterPerS: Hh * kb.m,
        rodHeat: Oh
      }
    }
    const av = 0,
      Nv = 1,
      gv = 6,
      Fv = 7,
      sv = 8;

    function qv(hh, bh) {
      const [Bh, xh, Vh] = hh, kh = new Uint8Array(Bh * xh * Vh), Oh = (hh, kh, Oh) => hh < 0 || hh >= Bh || kh < 0 || kh >= xh || Oh < 0 || Oh >= Vh ? 0 : bh[(kh * Vh + Oh) * Bh + hh];
      for (let vh = 0; vh < xh; vh++)
        for (let hh = 0; hh < Vh; hh++)
          for (let xh = 0; xh < Bh; xh++) {
            const Zh = (vh * Vh + hh) * Bh + xh,
              Rh = bh[Zh];
            if (1 === Rh) {
              let bh = 0;
              for (const [Bh, Vh, kh] of pv) {
                const Zh = Oh(xh + Bh, vh + Vh, hh + kh);
                bh += 1 === Zh || 2 === Zh ? 1 : 0
              }
              kh[Zh] = Nv + Math.min(bh, fv)
            } else if (3 === Rh) {
              const bh = pv.some((bh => {
                let [Bh, Vh, kh] = bh;
                return 1 === Oh(xh + Bh, vh + Vh, hh + kh)
              }));
              kh[Zh] = bh ? gv : Fv
            } else 2 === Rh && (kh[Zh] = sv)
          }
      return kh
    }

    function zv(hh) {
      return hh.fuelHeat <= hh.cooling && hh.fuelHeat <= hh.size ? "fuel" : hh.cooling <= hh.size ? "cooling" : "size"
    }
    const cv = iv;

    function Dv(hh, bh, Bh) {
      return Math.round(hh * bh * Bh * 25e3 * (1 + .25 * (Math.min(hh, bh, Bh) - 2)))
    }

    function jv(hh) {
      return Math.max(0, Math.min(kb.e, hh))
    }

    function ev(hh, bh, Bh) {
      const xh = bh * jv(Bh);
      return hh <= 0 ? 0 : xh > 0 ? Math.min(200, 100 * hh / xh) : 200
    }

    function Gv(hh, bh) {
      const Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? Yv : 1;
      return Math.min(hh.fuelHeat * Bh, hh.cooling * jv(bh), hh.size * Bh)
    }

    function yv(hh) {
      return 2 + hh / 10
    }
    const Pv = "buildAFactory2Game:";

    function rv(hh) {
      var bh;
      return null !== (bh = hh.baf2RxMood) && void 0 !== bh ? bh : function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Bh = [
          ["calm", 50],
          ["warm", cv],
          ["hot", Cv]
        ];
        for (const [xh, Vh] of Bh)
          if (hh < Vh + (xh === bh ? 3 : 0)) return xh;
        return "alarm"
      }(hh.baf2RxHeat)
    }
    const Uv = 120;

    function Av(hh) {
      const bh = hh.baf2RxState;
      if ("running" === bh && hh.baf2RxHeat > Cv) return {
        label: `${Pv}rxState_tooHot`,
        tone: "bad",
        fix: `${Pv}rxFix_tooHot`
      };
      switch (bh) {
        case "running":
          return {
            label: `${Pv}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${Pv}rxState_idle`, tone: "off", fix: `${Pv}rxFix_idle`
          };
        case "scram":
          return {
            label: `${Pv}rxState_scram`, tone: "off", fix: hh.baf2RxHeat < Qv ? `${Pv}rxFix_scramCool` : `${Pv}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${Pv}rxState_${bh}`, tone: "off", fix: `${Pv}rxFix_${bh}`
          };
        case "melted":
          return {
            label: `${Pv}rxState_melted`, tone: "bad", fix: `${Pv}rxFix_melted`
          };
        default:
          return {
            label: `${Pv}rxState_${bh}`, tone: "warn", fix: `${Pv}rxFix_${bh}`
          }
      }
    }

    function Mv(hh) {
      const [bh, Bh, xh] = hh.baf2RxStats;
      return {
        fuelHeat: bh,
        cooling: Bh * (hh.baf2RxCryo ? Math.max(1, jv(hh.baf2RxWater / 100)) : 1),
        size: xh
      }
    }

    function Ev(hh) {
      var bh;
      const Bh = "idle" === hh.baf2RxState || "running" === hh.baf2RxState && hh.baf2RxHeat <= Cv || "scram" === hh.baf2RxState && hh.baf2RxHeat < Qv;
      if (0 === (hh.baf2RxFlags & Dh) || !hh.baf2RxFormed || !Bh) return null;
      const {
        fuelHeat: xh,
        cooling: Vh,
        size: kh
      } = Mv(hh), Oh = Math.min(xh, Vh, kh), vh = zv({
        fuelHeat: xh,
        cooling: Vh,
        size: kh
      }), Zh = "cooling" === vh && !0 === hh.baf2RxCryoOpen && !hh.baf2RxCryo, Rh = null !== (bh = hh.baf2RxCells) && void 0 !== bh ? bh : "", nh = ("fuel" === vh || "cooling" === vh && !0 === hh.baf2RxCryo) && Rh.length > 0 && !Rh.includes(String(0)), oh = Zh ? "Cryo" : "scram" === hh.baf2RxState ? "Off" : "";
      return Oh < 12e3 ? {
        key: `${Pv}rxGrow_${nh?"full":vh}${oh}`,
        amount: Oh
      } : null
    }

    function uv(hh, bh) {
      return hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
    }

    function hZ(hh) {
      return [...hh].sort(((hh, bh) => Number(bh[2] < bh[1]) - Number(hh[2] < hh[1])))
    }

    function bZ(hh, bh) {
      return bh.some((bh => {
        let [Bh, xh] = bh;
        return !(xh <= 0) && ["edge", "cap", "wall", "inside"].some((bh => Bh === UB(hh, bh)))
      }))
    }

    function BZ(hh, bh, Bh) {
      const xh = hh.baf2RxFuel - hh.baf2RxPu > 0 ? Bh : 0;
      return {
        full: hh.baf2RxWaste > bh - 3,
        fullInS: xh > 0 ? Math.max(0, bh - hh.baf2RxWaste) / xh : null
      }
    }
    const xZ = {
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

    function VZ(hh) {
      return kZ[hh]
    }
    const kZ = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function OZ(hh) {
      let [bh, Bh, xh] = hh;
      return Math.ceil(Iv(bh, Bh, xh) * kb.m)
    }

    function vZ(hh, bh) {
      return "battery" === hh ? bh[0] * bh[1] * bh[2] : function(hh) {
        let [bh, Bh, xh] = hh;
        return bh * Bh * xh - Math.max(0, bh - 2) * Math.max(0, Bh - 2) * Math.max(0, xh - 2)
      }(bh) - 1
    }

    function ZZ(hh) {
      const bh = Math.max(0, hh);
      if (bh < 10) return String(Math.round(10 * bh) / 10);
      if (bh < 1e4) return Math.round(bh).toLocaleString("en-US");
      if (bh < 1e6) return `${bh<1e5?(Math.floor(bh/100)/10).toFixed(1):Math.floor(bh/1e3)}k`;
      const Bh = bh / 1e6;
      return `${Bh<10?(Math.floor(100*Bh)/100).toFixed(2):Bh<100?(Math.floor(10*Bh)/10).toFixed(1):Math.floor(Bh)}M`
    }

    function RZ(hh) {
      return hh <= 0 ? "0" : hh >= 10 ? String(Math.round(hh)) : hh.toFixed(hh >= 1 ? 1 : 2)
    }

    function nZ(hh) {
      const bh = DB(hh, 0),
        Bh = DB(hh, sB(hh) - 1);
      return {
        lo: [Math.min(bh[0], Bh[0]), Math.min(bh[1], Bh[1]), Math.min(bh[2], Bh[2])],
        hi: [Math.max(bh[0], Bh[0]) + 1, Math.max(bh[1], Bh[1]) + 1, Math.max(bh[2], Bh[2]) + 1]
      }
    }
    const oZ = "buildAFactory2Game:",
      WZ = [`${oZ}colNorth`, `${oZ}colEast`, `${oZ}colSouth`, `${oZ}colWest`];

    function TZ(hh) {
      return function(hh) {
        if (!Number.isFinite(hh)) return "";
        const bh = Math.max(1, Math.round(hh));
        if (bh < 60) return `${bh}s`;
        const Bh = bh % 60;
        return 0 === Bh ? bh / 60 + "m" : `${Math.floor(bh/60)}m ${Bh}s`
      }(function(hh) {
        const bh = AB.FOCUS_BY_LASERS[Math.max(0, Math.min(4, hh))];
        return bh > 0 ? AB.NOVA_FOCUS / bh : 1 / 0
      }(hh))
    }

    function HZ(hh) {
      const bh = Math.abs(Math.round(hh));
      return bh < 1e3 ? Math.round(hh).toLocaleString("en-US") : bh < 1e6 ? `${bh<1e5?(hh/1e3).toFixed(1).replace(/\.0$/,""):Math.round(hh/1e3)}k` : `${(hh/1e6).toFixed(bh<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function tZ(hh, bh, Bh) {
      if (Bx(bh) >= 0) {
        const bh = function(hh, bh) {
          return hh.find((hh => {
            let {
              focus: Bh
            } = hh;
            return Bh[0] === bh[0] && Bh[2] === bh[2] && (bh[1] === Bh[1] || bh[1] === Bh[1] - 1)
          }))
        }(hh, Bh);
        if (!bh) return null;
        const Vh = function(hh) {
          let bh = 0,
            Bh = 0;
          for (let xh = 0; xh < 4; xh++) bh += hh.laser[xh] ? 1 : 0, Bh += hh.live[xh] ? 1 : 0;
          return {
            lasers: bh,
            live: Bh,
            focusPerS: AB.FOCUS_BY_LASERS[Bh],
            drawPerS: AB.LASER_DRAW * Bh
          }
        }({
          laser: bh.lasers,
          live: bh.live
        });
        if (0 === Vh.lasers || "noLasers" === bh.state) return {
          key: `${oZ}lookColNoLasers`
        };
        if (0 === Vh.live) return {
          key: `${oZ}lookColOff_blocked`
        };
        if (!(bh.on && Vh.live > 0) && ("running" !== (xh = bh.state) && "slowed" !== xh)) return {
          key: `${oZ}lookColOff_${bh.state}`
        };
        if (Vh.live < Vh.lasers) return {
          key: `${oZ}lookColLasersSome`,
          params: {
            lasers: String(Vh.lasers),
            live: String(Vh.live)
          }
        };
        const kh = bh.open.filter(Boolean).length;
        return kh < 4 ? {
          key: `${oZ}lookColLasersSpots`,
          params: {
            live: String(Vh.live),
            spots: String(kh),
            time: TZ(Vh.live)
          }
        } : {
          key: `${oZ}lookColLasers`,
          params: {
            live: String(Vh.live),
            time: TZ(Vh.live)
          }
        }
      }
      var xh;
      if (!xx(bh)) return null;
      const Vh = function(hh, bh) {
        for (const Bh of hh) {
          const hh = vx(Bh.focus, [bh[0], bh[1], bh[2]]);
          if (hh && hh.cv === AB.LASER_D && Bh.lasers[hh.dir]) return {
            entry: Bh,
            dir: hh.dir
          }
        }
        return null
      }(hh, Bh);
      if (!Vh) return {
        key: `${oZ}lookLaserNoCollider`
      };
      const {
        entry: kh,
        dir: Oh
      } = Vh;
      return kh.open[Oh] ? kh.live[Oh] ? {
        key: kh.on ? `${oZ}lookLaserFiring` : `${oZ}lookLaserReady`
      } : {
        key: `${oZ}lookLaserBlocked`
      } : {
        key: `${oZ}lookLaserClosed`
      }
    }

    function fZ(hh, bh) {
      const Bh = [];
      for (let xh = 1; xh < AB.LASER_D; xh++) hh & 1 << bh * (AB.LASER_D - 1) + xh - 1 && Bh.push(xh);
      return Bh
    }
    const XZ = {
      firing: `${oZ}colSlotFiring`,
      ready: `${oZ}colSlotReady`,
      blocked: `${oZ}colSlotBlocked`,
      empty: `${oZ}colSlotEmpty`,
      closed: `${oZ}colSlotClosed`
    };

    function KZ(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const kh = Rb(hh),
        Oh = Rb(bh),
        vh = Rb(Bh),
        Zh = vh.filter(Boolean).length,
        Rh = kh.filter(Boolean).length,
        nh = [0, 1, 2, 3].map((hh => Oh[hh] ? kh[hh] ? vh[hh] ? xh ? "firing" : "ready" : "blocked" : (hh => fZ(Vh, hh).length > 0)(hh) ? "blocked" : "empty" : "closed")),
        oh = nh.indexOf("blocked"),
        Wh = oh < 0 && Rh > 0 ? nh.indexOf("empty") : -1;
      return nh.map(((hh, bh) => {
        const Bh = bh === oh ? {
          key: `${oZ}colSlotClear`
        } : bh === Wh ? {
          key: `${oZ}colSlotAdd`,
          params: {
            time: TZ(Math.min(4, Zh + 1))
          }
        } : null;
        return {
          dir: bh,
          tone: hh,
          title: {
            key: "blocked" !== hh || kh[bh] ? XZ[hh] : `${oZ}colSlotGap`,
            keys: {
              dir: WZ[bh]
            }
          },
          hint: Bh
        }
      }))
    }

    function mZ(hh) {
      var bh;
      return "noPower" === hh.baf2ColState && hh.baf2ColRxState ? Av({
        baf2RxState: hh.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (bh = hh.baf2ColRxHeat) && void 0 !== bh ? bh : 0
      }) : null
    }

    function wZ(hh) {
      const bh = Rb(hh.baf2ColSpots).filter(Boolean).length,
        Bh = Rb(hh.baf2ColLive);
      let xh = 0,
        Vh = 0;
      return Rb(hh.baf2ColLasers).forEach(((hh, bh) => {
        hh && (xh++, Vh += Bh[bh] ? 0 : 1)
      })), Vh > 0 ? {
        key: `${oZ}colSubSome`,
        params: {
          blocked: String(Vh),
          lasers: String(xh)
        }
      } : bh < 4 ? {
        key: `${oZ}colSubSpots`,
        params: {
          lasers: String(xh),
          spots: String(bh)
        }
      } : {
        key: `${oZ}colSub`,
        params: {
          lasers: String(xh)
        }
      }
    }

    function lZ(hh) {
      const bh = mZ(hh);
      if ("idle" === hh.baf2ColRxState && bh) return {
        key: `${oZ}colState_noPowerIdle`
      };
      if (bh) return {
        key: `${oZ}colState_noPowerReactor`,
        keys: {
          state: bh.label
        }
      };
      if ("noInput" !== hh.baf2ColState) return {
        key: `${oZ}colState_${hh.baf2ColState}`
      };
      const Bh = String(Math.max(0, AB.NOVA_SA - hh.baf2ColSa)),
        xh = String(Math.max(0, AB.NOVA_GD - hh.baf2ColGd));
      return "0" !== Bh && "0" !== xh ? {
        key: `${oZ}colState_noInput`,
        params: {
          sa: Bh,
          gd: xh
        }
      } : "0" !== Bh ? {
        key: `${oZ}colState_noStarAlloy`,
        params: {
          sa: Bh
        }
      } : "0" !== xh ? {
        key: `${oZ}colState_noGlowDust`,
        params: {
          gd: xh
        }
      } : {
        key: `${oZ}colState_running`
      }
    }

    function CZ(hh) {
      return hh.baf2ColP < 0 ? `${oZ}colNext` : function(hh) {
        const bh = hh.baf2ColState;
        return hh.baf2ColP >= 0 && ("blocked" === bh || "noLasers" === bh || "noPower" === bh)
      }(hh) ? `${oZ}colStalled` : null === iZ(hh) ? `${oZ}colMaking` : `${oZ}colNovaIn`
    }

    function iZ(hh) {
      if (hh.baf2ColP < 0 || hh.baf2ColWant <= 0) return null;
      const bh = hh.baf2ColFocusPerS * Math.min(1, hh.baf2ColDraw / hh.baf2ColWant);
      return bh > 0 ? Math.max(0, AB.NOVA_FOCUS - hh.baf2ColP) / bh : null
    }

    function YZ(hh, bh) {
      const Bh = [];
      for (let xh = 1; xh <= 3; xh++) {
        const Vh = [hh[0], hh[1] - xh, hh[2]];
        if (!bh(Vh)) return Bh;
        Bh.push(Vh)
      }
      return []
    }

    function QZ(hh, bh) {
      const Bh = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let xh = 0; xh < 4; xh++) {
        const Vh = xh,
          kh = Ox(hh.focus, Vh, AB.LASER_D);
        if (hh.lasers[xh] || !hh.open[xh] || !bh(kh)) continue;
        const Oh = [];
        for (let Bh = 1; Bh < AB.LASER_D; Bh++) {
          const xh = Ox(hh.focus, Vh, Bh);
          bh(xh) || Oh.push(xh)
        }
        Bh.supports.push(...YZ(kh, bh)), 0 === Oh.length ? Bh.free.push(kh) : (Bh.blocked.push(kh), Bh.gaps.push(...Oh))
      }
      return Bh
    }
    const LZ = AB.LASER_D - .25,
      pZ = 4,
      dZ = 2,
      IZ = 16;
    const JZ = {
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
        blendMode: Tv.b.Standard,
        soft: !0
      },
      SZ = {
        green: JZ,
        pink: {
          ...JZ,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function aZ(hh, bh) {
      const Bh = {
        ...bh.params
      };
      for (const [Vh, kh] of Object.entries(null !== (xh = bh.keys) && void 0 !== xh ? xh : {})) {
        var xh;
        Bh[Vh] = hh(kh)
      }
      return Bh
    }
    const NZ = "buildAFactory2Game:",
      gZ = 2 * AB.LASER_D + 1,
      FZ = AB.LASER_D;

    function sZ(hh) {
      return hh(`${NZ}colFocusTip`, {
        need: HZ(AB.NOVA_FOCUS)
      })
    }

    function qZ(hh, bh) {
      return hh(bh.key, aZ(hh, bh))
    }

    function zZ(hh) {
      const bh = hh.getStatus();
      return {
        status: bh,
        entry: bh ? hh.entryAtRoot(bh.baf2ColAt) : void 0
      }
    }

    function cZ(hh, bh) {
      return {
        left: 100 * (FZ + hh) / gZ + "%",
        top: 100 * (FZ + bh) / gZ + "%"
      }
    }

    function DZ(hh) {
      let {
        status: bh,
        entry: Bh
      } = hh;
      const xh = Rb(bh.baf2ColLasers),
        Vh = Rb(bh.baf2ColSpots),
        kh = Rb(bh.baf2ColLive),
        Oh = !0 === (null === Bh || void 0 === Bh ? void 0 : Bh.on),
        vh = AB.LASER_D,
        Zh = [];
      for (let Th = 0; Th < 4; Th++) {
        const [hh, , bh] = kx[Th];
        if (kh[Th]) {
          const Bh = 100 * (vh - 1) / gZ,
            xh = hh + bh > 0 ? 100 * (FZ + 1) / gZ : 100 * (FZ - (vh - 1)) / gZ,
            Vh = 100 * (FZ + .35) / gZ,
            kh = 30 / gZ,
            Rh = 0 !== hh ? {
              left: `${xh}%`,
              width: `${Bh}%`,
              top: `${Vh}%`,
              height: `${kh}%`
            } : {
              top: `${xh}%`,
              height: `${Bh}%`,
              left: `${Vh}%`,
              width: `${kh}%`
            };
          Zh.push((0, Zk.jsx)("i", {
            className: RV()("Baf2ColDiagramBeam", {
              Off: !Oh
            }),
            style: Rh
          }, `beam${Th}`))
        }
        const Bh = xh[Th] ? "Baf2ColDiagramLaser" : Vh[Th] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Zh.push((0, Zk.jsx)("i", {
          className: Bh,
          style: cZ(hh * vh, bh * vh)
        }, `spot${Th}`))
      }
      for (let Th = 0; Th < 4; Th++) {
        if (xh[Th] || !Vh[Th]) continue;
        const [hh, , Bh] = kx[Th];
        for (const xh of fZ(null !== (Rh = bh.baf2ColGaps) && void 0 !== Rh ? Rh : 0, Th)) {
          var Rh;
          Zh.push((0, Zk.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: cZ(hh * xh, Bh * xh)
          }, `gap${Th},${xh}`))
        }
      }
      for (const [Th, , Hh] of null !== (nh = null === Bh || void 0 === Bh ? void 0 : Bh.blockers) && void 0 !== nh ? nh : []) {
        var nh, oh, Wh;
        const hh = Th - (null !== (oh = null === Bh || void 0 === Bh ? void 0 : Bh.focus[0]) && void 0 !== oh ? oh : 0),
          bh = Hh - (null !== (Wh = null === Bh || void 0 === Bh ? void 0 : Bh.focus[2]) && void 0 !== Wh ? Wh : 0);
        Zh.push((0, Zk.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: cZ(hh, bh)
        }, `block${hh},${bh}`))
      }
      return (0, Zk.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Zh, (0, Zk.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function jZ(hh) {
      let {
        status: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), xh = Rb(bh.baf2ColLive).filter(Boolean).length;
      return (0, Zk.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: sZ(Bh),
          children: Bh(`${NZ}colLadder`)
        }), (0, Zk.jsx)("ul", {
          children: [1, 2, 3, 4].map((hh => (0, Zk.jsx)("li", {
            className: RV()({
              On: hh === xh
            }),
            children: Bh(`${NZ}colLadderChip`, {
              lasers: String(hh),
              time: TZ(hh)
            })
          }, hh)))
        })]
      })
    }

    function eZ(hh) {
      let {
        item: bh,
        held: Bh,
        need: xh,
        cap: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), Oh = Math.min(Bh, xh);
      return (0, Zk.jsxs)("li", {
        className: RV()("Baf2ColTile", {
          Short: Bh < xh
        }),
        children: [(0, Zk.jsx)(GZ, {
          item: bh
        }), (0, Zk.jsx)("b", {
          className: "Baf2ColTileValue",
          children: kh(`${NZ}colOutOf`, {
            amount: String(Oh),
            cap: String(xh)
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, Zk.jsx)("i", {
            style: {
              width: 100 * Oh / xh + "%"
            }
          })
        }), Bh > xh && (0, Zk.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: kh(`${NZ}colIntakeHeld`, {
            amount: String(Bh),
            cap: String(Vh)
          })
        })]
      })
    }

    function GZ(hh) {
      let {
        item: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)();
      return (0, Zk.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, jV.e)(Bh, bh)
        })]
      })
    }

    function yZ(hh) {
      switch (hh.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function PZ(hh) {
      var bh, Bh, Vh;
      let {
        store: kh,
        close: Oh
      } = hh;
      const {
        t: vh
      } = (0, TV.D)(), Zh = KO(), {
        status: Rh,
        entry: nh
      } = function(hh) {
        const [bh, Bh] = (0, xh.useState)((() => zZ(hh)));
        return (0, xh.useEffect)((() => (Bh(zZ(hh)), hh.subscribe((() => {
          Bh(zZ(hh))
        })))), [hh]), bh
      }(kh), [oh, Wh] = (0, xh.useState)(null), Th = null === Rh || void 0 === Rh ? void 0 : Rh.baf2ColHold;
      (0, xh.useEffect)((() => {
        Wh(null)
      }), [Th]);
      const Hh = (0, xh.useRef)({
          p: -1,
          n: 0
        }),
        th = null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.baf2ColP) && void 0 !== bh ? bh : -1;
      th < Hh.current.p && Hh.current.n++, Hh.current.p = th;
      const fh = (0, xh.useRef)(null),
        [Xh] = (0, xh.useState)((() => {
          return (hh = kh.heldAtOpen()) === uB || hh === hx ? {
            key: `${oZ}colBeltItIn`,
            item: hh
          } : null;
          var hh
        }));
      if (!Rh) return null;
      const Kh = Rh.baf2ColMember,
        mh = Rh.baf2ColP >= 0,
        wh = function(hh, bh) {
          if (hh.baf2ColP >= 0 && hh.baf2ColDraw > 0) {
            const bh = hh.baf2ColWant > 0 ? Math.min(1, hh.baf2ColDraw / hh.baf2ColWant) : 0;
            return {
              focus: hh.baf2ColFocusPerS * bh,
              draw: hh.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === hh.baf2ColState && bh && bh.draw > 0 ? {
            ...bh,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(Rh, fh.current);
      fh.current = wh.draw > 0 ? wh : null;
      const lh = "slowed" === Rh.baf2ColState || "noPower" === Rh.baf2ColState,
        Ch = iZ(Rh),
        ih = null !== oh && void 0 !== oh ? oh : Rh.baf2ColHold,
        Yh = function(hh) {
          var bh, Bh;
          return "idle" === hh.baf2ColRxState ? null : null !== (bh = null === (Bh = mZ(hh)) || void 0 === Bh ? void 0 : Bh.fix) && void 0 !== bh ? bh : null
        }(Rh),
        Qh = null === Yh && null === Xh ? function(hh) {
          var bh;
          const Bh = hh.baf2ColSentTo;
          if (!Bh) return null;
          const xh = null !== (bh = hh.baf2ColSentHeld) && void 0 !== bh ? bh : null;
          return {
            key: null === xh ? `${oZ}colNovaSentToMachine` : `${oZ}colNovaSentTo`,
            target: Bh,
            held: xh
          }
        }(Rh) : null,
        Lh = mh ? vh(`${NZ}colFocusOf`, {
          focus: HZ(Rh.baf2ColP),
          need: HZ(AB.NOVA_FOCUS)
        }) : null;
      return (0, Zk.jsx)(kO.c, {
        close: Oh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, Zk.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Zk.jsx)(tV.e, {
                  itemName: MB,
                  amount: 0
                })
              }), (0, Zk.jsxs)("div", {
                children: [(0, Zk.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, jV.e)(vh, MB)
                }), (0, Zk.jsx)("p", {
                  children: qZ(vh, wZ(Rh))
                })]
              })]
            }), (0, Zk.jsx)(OO.j, {
              onClick: Oh
            })]
          }), (0, Zk.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, Zk.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, Zk.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, Zk.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: vh(CZ(Rh), {
                    time: null === Ch ? "" : Ok(vh, Ch)
                  })
                }), (0, Zk.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, Zk.jsx)("i", {
                    style: {
                      width: (mh ? 100 * Rh.baf2ColP / AB.NOVA_FOCUS : 0) + "%"
                    }
                  }, Hh.current.n)
                }), (0, Zk.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, Zk.jsxs)("span", {
                    title: sZ(vh),
                    children: [(0, Zk.jsx)("b", {
                      children: HZ(wh.focus)
                    }), " ", vh(`${NZ}colFocusPerS`)]
                  }), (0, Zk.jsxs)("span", {
                    className: RV()("Baf2ColDraw", {
                      Short: lh
                    }),
                    children: [(0, Zk.jsx)(HV.b, {
                      name: "bolt"
                    }), lh ? vh(`${NZ}colDrawOf`, {
                      draw: HZ(Rh.baf2ColDraw),
                      want: HZ(Rh.baf2ColWant)
                    }) : vh(`${NZ}colPowerPerS`, {
                      rate: HZ(wh.draw)
                    })]
                  }), null !== Lh && (0, Zk.jsx)("span", {
                    className: "Soft",
                    children: Lh
                  })]
                })]
              }), (0, Zk.jsx)("p", {
                className: RV()("Baf2ColState", yZ(Rh)),
                children: qZ(vh, lZ(Rh))
              }), null !== Yh && (0, Zk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vh(Yh)
              }), null === Yh && null !== Xh && (0, Zk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vh(Xh.key, {
                  item: (0, jV.e)(vh, Xh.item)
                })
              }), Qh && (0, Zk.jsx)("p", {
                className: "Baf2ColStateFix",
                children: vh(Qh.key, {
                  target: (0, jV.e)(vh, Qh.target),
                  amount: String(null !== (Bh = Qh.held) && void 0 !== Bh ? Bh : 0)
                })
              }), (0, Zk.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, Zk.jsx)(eZ, {
                  item: uB,
                  held: Rh.baf2ColSa,
                  need: AB.NOVA_SA,
                  cap: AB.SA_CAP
                }), (0, Zk.jsx)(eZ, {
                  item: hx,
                  held: Rh.baf2ColGd,
                  need: AB.NOVA_GD,
                  cap: AB.GD_CAP
                }), (0, Zk.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, Zk.jsx)(GZ, {
                    item: "Nova Matter"
                  }), (0, Zk.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: vh(`${NZ}colNovaHeld`, {
                      amount: String(Rh.baf2ColOut),
                      cap: String(AB.OUT_CAP)
                    })
                  }), Kh && (0, Zk.jsx)(OO.l, {
                    className: "Baf2ColTake",
                    disabled: 0 === Rh.baf2ColOut,
                    onClick: () => {
                      Zh.send(ob, {
                        baf2ColAt: Rh.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: vh(`${NZ}colTake`)
                  })]
                })]
              }), Kh && (0, Zk.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": ih,
                className: RV()("Baf2ColHold", {
                  On: ih
                }),
                onClick: hh => {
                  hh.detail > 0 && hh.currentTarget.blur(), Wh(!ih), Zh.send(ob, {
                    baf2ColAt: Rh.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !ih
                  })
                },
                children: [(0, Zk.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, Zk.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, Zk.jsx)("b", {
                    children: vh(`${NZ}colHold`)
                  }), (0, Zk.jsx)("span", {
                    children: vh(`${NZ}colHoldNote`)
                  })]
                })]
              })]
            }), (0, Zk.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, Zk.jsx)(DZ, {
                status: Rh,
                entry: nh
              }), (0, Zk.jsx)("ul", {
                className: "Baf2ColSlots",
                children: KZ(Rh.baf2ColLasers, Rh.baf2ColSpots, Rh.baf2ColLive, wh.beamsOn, null !== (Vh = Rh.baf2ColGaps) && void 0 !== Vh ? Vh : 0).map((hh => (0, Zk.jsxs)("li", {
                  className: hh.tone,
                  children: [(0, Zk.jsx)("b", {
                    children: qZ(vh, hh.title)
                  }), null !== hh.hint && (0, Zk.jsx)("span", {
                    children: qZ(vh, hh.hint)
                  })]
                }, hh.dir)))
              }), (0, Zk.jsx)(jZ, {
                status: Rh
              })]
            })]
          })]
        })
      })
    }
    const rZ = "buildAFactory2Game:",
      UZ = 36e5,
      AZ = 864e5;

    function MZ(hh, bh, Bh) {
      return Math.max(0, Math.ceil((hh + bh - Math.max(Bh, hh)) / 1e3))
    }

    function EZ(hh) {
      return hh.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function uZ(hh) {
      return "Homestead" === hh
    }

    function hR(hh) {
      return function(hh) {
        let bh = 0;
        for (const Bh of hh) {
          const hh = /^Island ([1-9]\d{0,5})$/.exec(Bh);
          hh && (bh = Math.max(bh, Number(hh[1])))
        }
        return `Island ${bh+1}`
      }(hh.map((hh => hh.baf2IslandName)))
    }

    function bR(hh, bh) {
      return function(hh) {
        return `${rZ}islandsBlocked${hh[0].toUpperCase()}${hh.slice(1)}`
      }("degraded" === hh && 0 === bh ? "stuck" : hh)
    }

    function BR(hh) {
      return hh.filter((hh => {
        var bh;
        return !hh.baf2IslandActive && void 0 === hh.baf2IslandUnreadable && void 0 === (null === (bh = hh.baf2IslandCoop) || void 0 === bh ? void 0 : bh.baf2CoopState)
      })).length
    }

    function xR(hh) {
      return "coopMoving" === hh || "coopUnreachable" === hh
    }

    function VR(hh, bh) {
      const Bh = bh > 0;
      return {
        change: null === hh && !Bh,
        switch: (null === hh || "degraded" === hh || xR(hh)) && !Bh,
        rename: "loading" !== hh && "degraded" !== hh && "stuck" !== hh
      }
    }

    function kR(hh, bh) {
      return void 0 === hh || "corrupt" === hh && bh
    }
    const OR = lV.d + 15e3;

    function vR(hh, bh, Bh) {
      if (null !== hh && void 0 !== hh && hh.untilGone) {
        var xh;
        return !("dismiss" === hh.untilGone && void 0 === (null === (xh = bh.baf2IslandCoop) || void 0 === xh ? void 0 : xh.baf2CoopState)) && Bh - hh.atMs < OR
      }
      return void 0 !== hh && Bh - hh.atMs < lV.d && bh.baf2IslandName === hh.from
    }

    function ZR(hh) {
      return "core" === (null === hh || void 0 === hh ? void 0 : hh.kind) ? hh.core : "islands" === (null === hh || void 0 === hh ? void 0 : hh.kind) ? hh.backToCore : void 0
    }

    function RR(hh) {
      return `\0${hh}\0`
    }

    function nR(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const kh of Object.keys(Bh)) xh[kh] = RR(kh);
      let Vh = Object.keys(xh).length > 0 ? hh(bh, xh) : hh(bh);
      for (const [kh, Oh] of Object.entries(Bh)) Vh = Vh.split(RR(kh)).join(Oh);
      return Vh
    }

    function oR(hh, bh) {
      return hh ? bh ? "enabled" : "disabled" : "hidden"
    }
    const WR = {
      removed: `${rZ}islandsCoopRemoved`,
      deleted: `${rZ}islandsCoopDeleted`,
      notReady: `${rZ}islandsCoopNotReady`,
      gone: `${rZ}islandsCoopGone`
    };

    function TR(hh) {
      var bh;
      return "member" !== (null === (bh = hh.baf2IslandCoop) || void 0 === bh ? void 0 : bh.baf2CoopRole) && "newer" !== hh.baf2IslandUnreadable
    }

    function HR(hh, bh, Bh, xh, Vh, kh) {
      const Oh = hh.baf2IslandActive,
        vh = hh.baf2IslandUnreadable,
        Zh = hh.baf2IslandCoop,
        Rh = function(hh, bh, Bh) {
          return {
            switch: hh.switch && void 0 === bh,
            delete: hh.change && kR(bh, Bh)
          }
        }(bh, vh, xh),
        nh = Oh && void 0 !== Zh && void 0 === Zh.baf2CoopState && "coopUnreachable" === kh,
        oh = {
          switch: oR((!Oh || nh) && void 0 === vh, nh || Rh.switch),
          switchLabel: nh ? "tryAgain" : "switch",
          rename: oR(!0, bh.rename),
          delete: oR(!Oh, Rh.delete),
          deleteWaits: !Oh && kR(vh, xh),
          people: oR(void 0 !== hh.baf2IslandInvitable || Vh && Oh && void 0 === vh && void 0 === Zh, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Wh = !Oh && Rh.delete;
      if (void 0 === Zh) return Bh ? {
        ...oh,
        delete: oR(!Oh, !1),
        deleteWaits: !1,
        note: Wh ? {
          key: `${rZ}islandsCoopKeepOwn`
        } : null
      } : oh;
      const Th = Zh.baf2CoopState,
        Hh = Zh.baf2CoopMembers.length > 1,
        th = {
          ...oh,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== Th && "member" === Zh.baf2CoopRole) return {
        ...th,
        dismiss: oR(!0, bh.rename),
        note: {
          key: WR[Th],
          names: {
            owner: Zh.baf2CoopOwner
          }
        }
      };
      if (void 0 !== Th) {
        let hh = {
          key: `${rZ}islandsCoopOwnLost`
        };
        return Wh && Hh ? hh = {
          key: `${rZ}islandsCoopDeleteMembers`
        } : Wh && Bh && (hh = {
          key: `${rZ}islandsCoopKeepOwn`
        }), {
          ...th,
          delete: oR(!Oh, Rh.delete && !Hh && !Bh),
          deleteWaits: oh.deleteWaits && !Hh && !Bh,
          note: hh
        }
      }
      if ("member" === Zh.baf2CoopRole) return {
        ...oh,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: oR(!0, Oh ? bh.switch : bh.rename)
      };
      const fh = Zh.baf2CoopManageHere;
      let Xh = null;
      var Kh;
      fh || Oh ? Wh && Hh ? Xh = {
        key: `${rZ}islandsCoopDeleteMembers`
      } : Wh && Bh && (Xh = {
        key: `${rZ}islandsCoopKeepOwn`
      }) : Xh = {
        key: null !== (Kh = Zh.baf2CoopLeft) && void 0 !== Kh && Kh.length ? `${rZ}islandsCoopManageThereClaim` : `${rZ}islandsCoopManageThere`
      };
      return {
        ...oh,
        rename: oR(!0, bh.rename && fh),
        delete: oR(!Oh, Rh.delete && !Hh && !Bh),
        deleteWaits: oh.deleteWaits && !Hh && !Bh,
        people: "enabled",
        peopleLabel: "players",
        unshare: oR(fh && Oh && !Hh, bh.change),
        remove: fh,
        note: Xh
      }
    }

    function tR(hh) {
      var bh;
      const Bh = hh.baf2IslandCoop;
      if ("owner" !== (null === Bh || void 0 === Bh ? void 0 : Bh.baf2CoopRole) || void 0 !== Bh.baf2CoopState || null === (bh = Bh.baf2CoopLeft) || void 0 === bh || !bh.length) return null;
      const xh = hh.baf2IslandActive && Bh.baf2CoopManageHere;
      return {
        left: Bh.baf2CoopLeft,
        claim: xh,
        goThere: !xh && Bh.baf2CoopManageHere
      }
    }

    function fR(hh) {
      return hh.baf2CoopMembers.length >= hh.baf2CoopMax
    }

    function XR(hh, bh, Bh) {
      return void 0 !== hh && bh < hh.answer && Bh - hh.atMs < lV.d
    }
    const KR = "buildAFactory2Game:";

    function mR(hh, bh) {
      return {
        onKeyDown: Bh => {
          Bh.stopPropagation(), Bh.nativeEvent.isComposing || 229 === Bh.nativeEvent.keyCode || ("Enter" === Bh.key ? (Bh.preventDefault(), hh()) : "Escape" === Bh.key && (Bh.preventDefault(), bh()))
        }
      }
    }

    function wR(hh) {
      return {
        onKeyDown: bh => {
          "Escape" !== bh.key || bh.nativeEvent.isComposing || (bh.preventDefault(), bh.stopPropagation(), hh())
        }
      }
    }

    function lR(hh) {
      hh.currentTarget.select()
    }

    function CR(hh, bh) {
      (0, xh.useEffect)((() => {
        var Bh;
        hh && (null === (Bh = bh.current) || void 0 === Bh || Bh.scrollIntoView({
          block: "nearest"
        }))
      }), [hh, bh])
    }

    function iR(hh) {
      const [bh, Bh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        const bh = document.querySelector(".UiRequests"),
          xh = hh.current;
        if (!bh || !xh || "undefined" === typeof ResizeObserver) return;
        const Vh = () => {
          const hh = bh.getBoundingClientRect(),
            Vh = xh.getBoundingClientRect(),
            kh = xh.parentElement,
            Oh = kh && parseFloat(getComputedStyle(kh).paddingTop) || 0,
            vh = function(hh, bh, Bh, xh) {
              if (!hh || hh.height <= 0 || hh.right <= bh.left || hh.left >= bh.right) return null;
              const Vh = Math.max(xh, hh.bottom + 8);
              return {
                marginTop: Math.round(Vh - xh),
                maxHeight: Math.max(0, Math.floor(Bh - Vh - xh))
              }
            }(hh, Vh, window.innerHeight, Oh);
          Bh((hh => (null === hh || void 0 === hh ? void 0 : hh.marginTop) === (null === vh || void 0 === vh ? void 0 : vh.marginTop) && (null === hh || void 0 === hh ? void 0 : hh.maxHeight) === (null === vh || void 0 === vh ? void 0 : vh.maxHeight) ? hh : vh))
        };
        Vh();
        const kh = new ResizeObserver(Vh);
        return kh.observe(bh), window.addEventListener("resize", Vh), () => {
          kh.disconnect(), window.removeEventListener("resize", Vh)
        }
      }), [hh]), bh
    }

    function YR() {
      (0, xh.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function QR(hh) {
      (0, xh.useEffect)((() => {
        var bh;
        null === (bh = hh.current) || void 0 === bh || bh.focus()
      }), [hh])
    }

    function LR(hh) {
      const [bh, Bh] = (0, xh.useState)(Date.now);
      return (0, xh.useEffect)((() => {
        const bh = window.setInterval((() => {
          Bh(Date.now())
        }), hh);
        return () => {
          window.clearInterval(bh)
        }
      }), [hh]), bh
    }

    function pR(hh) {
      let {
        tier: bh,
        t: Bh
      } = hh;
      const {
        kind: xh,
        short: Vh
      } = fh(bh), kh = Th(bh, Hh), Oh = Bh(`${KR}${kh.key}`, {
        ...kh.params,
        name: Bh(`${KR}${Xh(bh).nameKey}`)
      });
      return (0, Zk.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, Zk.jsx)("span", {
          className: RV()("Baf2IslandTierPip", {
            Stage: "tier" !== xh
          }),
          "aria-hidden": "true",
          children: Vh
        }), Oh]
      })
    }

    function dR(hh) {
      let {
        note: bh,
        className: Bh,
        t: xh
      } = hh;
      return (0, Zk.jsx)("p", {
        className: RV()("Baf2IslandNote", Bh),
        children: nR(xh, bh.key, bh.names, bh.params)
      })
    }
    const IR = "buildAFactory2Game:";

    function JR(hh) {
      let {
        message: bh,
        arrivedAtMs: Bh,
        close: Vh,
        leave: kh
      } = hh;
      const Oh = KO(),
        {
          t: vh
        } = (0, TV.D)(),
        Zh = LR(1e3),
        Rh = (0, xh.useRef)(null);
      YR(), (0, xh.useEffect)((() => {
        var hh;
        null === (hh = Rh.current) || void 0 === hh || hh.focus()
      }), []);
      const nh = MZ(Bh, bh.baf2TransferInMs, Zh),
        oh = Bh + bh.baf2TransferInMs - 1e3,
        [Wh, Th] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        const hh = window.setTimeout((() => {
          Th(oh)
        }), Math.max(0, oh - Date.now()));
        return () => {
          window.clearTimeout(hh)
        }
      }), [oh]);
      const Hh = Wh === oh || Zh >= oh,
        th = bh.baf2TransferIsland,
        fh = bh.baf2TransferOwner;
      return (0, Zk.jsx)(kO.c, {
        close: Vh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Zk.jsxs)("section", {
          ref: Rh,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === fh ? nR(vh, `${IR}islandsTransferOwn`, {
                  island: th
                }) : nR(vh, `${IR}islandsTransfer`, {
                  island: th,
                  owner: fh
                })
              }), (0, Zk.jsx)("p", {
                children: Hh ? vh(`${IR}islandsTransferNow`) : vh(`${IR}islandsTransferIn`, {
                  time: Ok(vh, nh)
                })
              })]
            }), (0, Zk.jsx)(OO.j, {
              ariaLabel: vh(`${IR}islandsClose`),
              onClick: Vh
            })]
          }), !Hh && (0, Zk.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, Zk.jsx)("p", {
              className: "Baf2TransferNote",
              children: vh(`${IR}islandsTransferNote`)
            }), (0, Zk.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, Zk.jsx)(OO.c, {
                onClick: () => {
                  Oh.send(Bb, {
                    baf2CoopAction: "stay"
                  }), kh()
                },
                children: vh(`${IR}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var SR = Bh(1910),
      aR = Bh(1394),
      NR = Bh.n(aR);
    const gR = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const FR = "buildAFactory2Game:",
      sR = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function qR(hh, bh, Bh) {
      return void 0 === bh ? Bh : "string" === typeof bh ? bh : Array.isArray(bh) ? bh.map((bh => "string" === typeof bh ? bh : "translationKey" in bh ? hh(bh.translationKey) : "")).join("") : hh(bh.translationKey)
    }

    function zR(hh) {
      const bh = {};
      for (const [Bh, xh] of Object.entries(null !== hh && void 0 !== hh ? hh : {})) bh[Bh] = xh < 0 ? kk(xh) : xh.toLocaleString("en-US");
      return bh
    }

    function cR(hh, bh) {
      const Bh = bh ? "touch" : "mouse";
      return {
        use: hh(`${FR}lookUse_${Bh}`),
        Use: hh(`${FR}lookUseStart_${Bh}`)
      }
    }
    const DR = (0, xh.memo)((function(hh) {
      let {
        item: bh
      } = hh;
      return (0, Zk.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, Zk.jsx)(tV.e, {
          itemName: bh,
          amount: 0
        })
      })
    }));

    function jR(hh) {
      let {
        label: bh,
        percent: Bh,
        progress: xh
      } = hh;
      return (0, Zk.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${bh}: ${xh}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Bh,
          children: (0, Zk.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Bh}%`
            }
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: xh
        })]
      })
    }

    function eR(hh) {
      let {
        chips: bh
      } = hh;
      return (0, Zk.jsx)("span", {
        className: "Baf2QuestChips",
        children: bh.map((hh => {
          let [bh, Bh, xh] = hh;
          const Vh = Bh >= xh;
          return (0, Zk.jsxs)("span", {
            className: RV()("Baf2QuestChip", {
              Met: Vh
            }),
            children: [(0, Zk.jsx)(DR, {
              item: bh
            }), (0, Zk.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: Vh ? `\u2713${xh}` : `${Bh}/${xh}`
            })]
          }, bh)
        }))
      })
    }

    function GR(hh, bh) {
      const {
        key: Bh,
        params: xh
      } = Th(bh, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return hh(`${FR}${Bh}`, {
        ...xh,
        name: hh(`${FR}${Xh(bh).nameKey}`)
      })
    }

    function yR(hh) {
      let {
        core: bh,
        t: Bh
      } = hh;
      const [xh, Vh] = bh, kh = Vh > 0 ? Math.floor(100 * xh / Vh) : 100;
      return (0, Zk.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Bh(`${FR}questCoreLabel`, {
          have: String(xh),
          need: String(Vh)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": kh,
        children: [(0, Zk.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Bh(`${FR}questCore`, {
            percent: String(kh)
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, Zk.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${kh}%`
            }
          })
        })]
      })
    }

    function PR(hh) {
      let {
        rows: bh,
        t: Bh
      } = hh;
      const xh = bh.filter((hh => hh.done)).length;
      return (0, Zk.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Bh(`${FR}questStepsProgress`, {
          done: String(xh),
          total: String(bh.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": bh.length,
        "aria-valuenow": xh,
        children: bh.map((hh => (0, Zk.jsx)("span", {
          className: RV()("Baf2QuestSegment", {
            Done: hh.done,
            Current: hh.current
          })
        }, hh.id)))
      })
    }
    const rR = (0, xh.memo)(AR, UR);

    function UR(hh, bh) {
      const Bh = Bh => hh.view.itemNames[Bh] === bh.view.itemNames[Bh];
      return hh.t === bh.t && hh.extra === bh.extra && (null === hh.row.item || Bh(hh.row.item)) && hh.row.madeFor.every(Bh) && hh.row.also.every(Bh) && NR()(hh.row, bh.row)
    }

    function AR(hh) {
      let {
        row: bh,
        view: Bh,
        t: xh,
        extra: Vh
      } = hh;
      const {
        isTouchScreen: kh
      } = (0, VV.m)(["isTouchScreen"]), Oh = bh.item ? function(hh, bh, Bh) {
        return 1 !== Bh && gR.has(hh) ? WV(bh) : null
      }(bh.key, bh.item, bh.total) : null, vh = Oh ? xh(Oh) : bh.item ? qR(xh, Bh.itemNames[bh.item], bh.item) : "", Zh = bh.also.map((hh => qR(xh, Bh.itemNames[hh], hh))), Rh = Zh.join(", "), nh = function(hh, bh) {
        var Bh;
        return bh.length < 2 ? null !== (Bh = bh[0]) && void 0 !== Bh ? Bh : "" : hh(`${FR}listAnd`, {
          rest: bh.slice(0, -1).join(hh(`${FR}listComma`)),
          last: bh[bh.length - 1]
        })
      }(xh, [vh, ...Zh]), oh = xh(`${FR}${bh.key}`, {
        ...cR(xh, kh),
        ...zR(bh.params),
        item: vh,
        also: Rh,
        itemList: nh,
        total: String(bh.total)
      }), [Wh, ...Th] = oh.split("\n"), Hh = bh.total > 1 && !bh.done && !bh.away;
      return (0, Zk.jsxs)("li", {
        className: RV()("Baf2QuestStep", {
          Done: bh.done,
          Current: bh.current,
          JustFinished: bh.justFinished,
          Away: bh.away
        }),
        children: [!bh.done && null !== bh.item && (0, Zk.jsx)(DR, {
          item: bh.item
        }), (bh.done || null === bh.item) && (0, Zk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: bh.done ? "\u2713" : "\u25cb"
        }), (0, Zk.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Zk.jsx)("strong", {
            children: Wh
          }), Th.length > 0 && (0, Zk.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Th.join(" ")
          }), !bh.done && bh.madeFor.length > 0 && (0, Zk.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: xh("buildAFactory2Game:questRowFor", {
              items: bh.madeFor.map((hh => qR(xh, Bh.itemNames[hh], hh))).join(" \u2192 ")
            })
          }), Hh && (0, Zk.jsx)(jR, {
            label: Wh,
            percent: Math.round(100 * bh.amount / bh.total),
            progress: `${bh.amount.toLocaleString("en-US")}/${bh.total.toLocaleString("en-US")}`
          }), !bh.done && !bh.away && bh.chips && bh.chips.length > 0 && (0, Zk.jsx)(eR, {
            chips: bh.chips
          }), Vh]
        })]
      })
    }
    const MR = "buildAFactory2Game:",
      ER = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      uR = {
        on: `${MR}tutorialButtonOn`,
        hud: `${MR}tutorialButtonHud`,
        off: `${MR}tutorialButtonOff`
      },
      hn = {
        on: `${MR}tutorialPickedOn`,
        hud: `${MR}tutorialPickedHud`,
        off: `${MR}tutorialPickedOff`
      };
    class bn {
      constructor(hh, bh, Bh) {
        this.requests = hh, this.quests = bh, this.toasts = Bh
      }
      next() {
        const hh = function(hh) {
            return dh[(dh.indexOf(hh) + 1) % dh.length]
          }(this.quests.get().tutorial),
          bh = this.quests.setTutorial(hh);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: hh,
          baf2TutorialSeq: bh
        }), this.toasts.show({
          baf2ToastText: [(0, jh.Tc)({
            translationKey: hn[hh]
          }, jh.q.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function Bn(hh, bh) {
      let [Bh, xh] = bh;
      return hh(`${FR}${Bh}`, zR(xh))
    }

    function xn(hh) {
      let [bh, Bh] = hh;
      return bh + JSON.stringify(Bh)
    }

    function Vn(hh) {
      let {
        goal: bh,
        t: Bh
      } = hh;
      return bh ? (0, Zk.jsx)("span", {
        className: "Baf2BookGoal",
        children: Bh(`${FR}${bh}`)
      }) : null
    }

    function kn(hh) {
      let {
        view: bh,
        t: Bh
      } = hh;
      if (!bh.name) return null;
      const xh = IV(bh.rows);
      return (0, Zk.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Bh(`${FR}currentQuest`)
        }), (0, Zk.jsx)("strong", {
          className: "Baf2BookTitle",
          children: Bn(Bh, bh.name)
        }), (0, Zk.jsx)(Vn, {
          goal: bh.goal,
          t: Bh
        }), xh.length > 1 && (0, Zk.jsx)(PR, {
          rows: xh,
          t: Bh
        }), (0, Zk.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: bh.rows.map((hh => (0, Zk.jsx)(rR, {
            row: hh,
            view: bh,
            t: Bh
          }, hh.id)))
        }), bh.reward && (0, Zk.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Bh(`${FR}questReward`), (0, Zk.jsx)(DR, {
            item: bh.reward
          }), qR(Bh, bh.itemNames[bh.reward], bh.reward)]
        })]
      })
    }

    function On(hh) {
      let {
        quest: bh,
        upcoming: Bh,
        t: xh
      } = hh;
      return (0, Zk.jsxs)("li", {
        className: RV()("Baf2BookQuest", {
          Done: bh[3],
          Upcoming: Bh
        }),
        children: [(0, Zk.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: bh[3] ? "\u2713" : "\u25cb"
        }), (0, Zk.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, Zk.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Bn(xh, bh)
          }), (0, Zk.jsx)(Vn, {
            goal: bh[2],
            t: xh
          })]
        })]
      })
    }

    function vn(hh) {
      let {
        done: bh,
        total: Bh,
        t: xh
      } = hh;
      const Vh = Bh > 0 ? Math.round(100 * bh / Bh) : 0,
        kh = xh(`${FR}questBookChapterProgress`, {
          done: String(bh),
          total: String(Bh)
        });
      return (0, Zk.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": kh,
          "aria-valuemin": 0,
          "aria-valuemax": Bh,
          "aria-valuenow": bh,
          children: (0, Zk.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${Vh}%`
            }
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2BookProgressText",
          children: kh
        })]
      })
    }

    function Zn(hh) {
      let {
        view: bh,
        tier: Bh,
        quests: xh,
        t: Vh
      } = hh;
      const kh = Bh === bh.tier,
        Oh = (null !== xh && void 0 !== xh ? xh : []).filter((hh => !hh[4])),
        vh = (null !== xh && void 0 !== xh ? xh : []).filter((hh => hh[4])),
        Zh = Oh.filter((hh => hh[3])).length,
        Rh = kh && bh.name ? xn(bh.name) : null,
        nh = Oh.findIndex((hh => !hh[3] && xn(hh) === Rh));
      return (0, Zk.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, Zk.jsx)("h3", {
            children: GR(Vh, Bh)
          }), Oh.length > 0 && (0, Zk.jsx)(vn, {
            done: Zh,
            total: Oh.length,
            t: Vh
          }), kh && bh.core && (0, Zk.jsx)(yR, {
            core: bh.core,
            t: Vh
          })]
        }), (0, Zk.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === xh && kh && (0, Zk.jsx)(kn, {
            view: bh,
            t: Vh
          }), Oh.map(((hh, Bh) => Bh === nh ? (0, Zk.jsx)(kn, {
            view: bh,
            t: Vh
          }, xn(hh)) : (0, Zk.jsx)(On, {
            quest: hh,
            upcoming: !hh[3],
            t: Vh
          }, xn(hh))))]
        }), kh && bh.side && (0, Zk.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, Zk.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: Vh(`${FR}questSide`)
          }), (0, Zk.jsx)("strong", {
            className: "Baf2BookTitle",
            children: Bn(Vh, bh.side.name)
          }), (0, Zk.jsx)(Vn, {
            goal: bh.side.goal,
            t: Vh
          }), (0, Zk.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, Zk.jsx)(rR, {
              row: bh.side.row,
              view: bh,
              t: Vh
            })
          })]
        }), vh.length > 0 && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: Vh(`${FR}questBookSidesDone`)
          }), (0, Zk.jsx)("ol", {
            className: "Baf2BookQuests",
            children: vh.map((hh => (0, Zk.jsx)(On, {
              quest: hh,
              upcoming: !1,
              t: Vh
            }, xn(hh))))
          })]
        })]
      })
    }

    function Rn(hh) {
      var bh, Bh, kh;
      let {
        store: Oh,
        tutorial: vh,
        close: Zh
      } = hh;
      const {
        t: Rh
      } = (0, TV.D)(), oh = (0, SR.i)(CV, Oh.get()), Wh = null !== (bh = oh.tier) && void 0 !== bh ? bh : 1, [Th, Hh] = (0, xh.useState)(null), Xh = (null === Th || void 0 === Th ? void 0 : Th.at) === Wh ? Th.tier : Wh, Kh = (0, xh.useRef)(null), mh = null !== oh.chapters;
      (0, xh.useEffect)((() => {
        var hh;
        Kh.current && (Kh.current.scrollTop = 0);
        const bh = null === (hh = Kh.current) || void 0 === hh ? void 0 : hh.querySelector(".Baf2BookQuest.Current");
        if (Kh.current && bh) {
          const hh = bh.getBoundingClientRect().bottom - Kh.current.getBoundingClientRect().bottom;
          hh > 0 && (Kh.current.scrollTop += Math.min(hh, bh.getBoundingClientRect().top - Kh.current.getBoundingClientRect().top))
        }
      }), [Xh, mh]);
      const wh = null === (Bh = oh.chapters) || void 0 === Bh ? void 0 : Bh.find((hh => {
        let [bh] = hh;
        return bh === Xh
      }));
      return (0, Zk.jsx)(kO.c, {
        close: Zh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: sR,
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: Rh(`${FR}questBookTitle`)
            }), (0, Zk.jsx)(OO.l, {
              className: "Baf2BookTutorialButton",
              disabled: !oh.tutorialKnown,
              ariaLabel: Rh(uR[oh.tutorial]),
              title: Rh(uR[oh.tutorial]),
              onClick: () => {
                vh.next()
              },
              children: (0, Zk.jsx)(HV.b, {
                name: ER[oh.tutorial]
              })
            }), (0, Zk.jsx)(OO.j, {
              onClick: Zh
            })]
          }), (0, Zk.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": Rh(`${FR}questBookChapters`),
            "data-pad-initial-area": !0,
            children: Vh.slice(0, nh()).map(((hh, bh) => {
              const Bh = bh + 1,
                {
                  kind: xh,
                  short: Vh
                } = fh(Bh),
                kh = th(Bh, Wh),
                Oh = kh ? Rh(`${FR}coreAtomicHidden`) : GR(Rh, Bh);
              return (0, Zk.jsx)("li", {
                children: (0, Zk.jsx)("button", {
                  type: "button",
                  className: RV()({
                    Stage: "tier" !== xh,
                    Atomic: "atomic" === xh,
                    Current: Bh === Wh,
                    Selected: Bh === Xh
                  }),
                  disabled: Bh > Wh,
                  "aria-pressed": Bh === Xh,
                  "aria-label": Oh,
                  title: kh ? void 0 : Oh,
                  onClick: () => {
                    Hh({
                      tier: Bh,
                      at: Wh
                    })
                  },
                  children: kh ? "?" : Vh
                })
              }, hh.nameKey)
            }))
          }), (0, Zk.jsxs)("div", {
            ref: Kh,
            className: "Baf2BookBody",
            children: [pV(oh) && Xh === Wh && (0, Zk.jsx)("p", {
              className: "Baf2BookEmpty",
              children: Rh(`${FR}questBookAllDone`)
            }), (0, Zk.jsx)(Zn, {
              view: oh,
              tier: Xh,
              quests: null !== (kh = null === wh || void 0 === wh ? void 0 : wh[1]) && void 0 !== kh ? kh : null,
              t: Rh
            })]
          })]
        })
      })
    }
    const nn = "buildAFactory2Game:";

    function Wn(hh) {
      let {
        tiers: bh,
        from: Bh,
        tier: xh,
        shown: Vh,
        AH: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), vh = bh.map(((hh, bh) => {
        const vh = Bh + bh,
          {
            kind: Zh,
            short: Rh
          } = fh(vh),
          nh = th(vh, xh);
        return (0, Zk.jsx)("li", {
          children: (0, Zk.jsx)("button", {
            type: "button",
            className: RV()({
              Stage: "tier" !== Zh,
              Silhouette: nh,
              Reached: vh <= xh,
              Current: vh === xh,
              Next: vh === xh + 1,
              Selected: vh === Vh
            }),
            disabled: nh,
            "aria-pressed": vh === Vh,
            "aria-label": nh ? Oh(`${nn}coreAtomicHidden`) : void 0,
            title: nh ? void 0 : Oh(`${nn}${hh.nameKey}`),
            onClick: () => {
              kh(vh)
            },
            children: nh ? "?" : Rh
          })
        }, hh.nameKey)
      }));
      return (0, Zk.jsx)(Zk.Fragment, {
        children: vh
      })
    }

    function Tn(hh) {
      let {
        id: bh,
        label: Bh,
        tiers: xh,
        from: Vh,
        ...kh
      } = hh;
      return (0, Zk.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, Zk.jsx)("span", {
          id: bh,
          className: "Baf2CoreLadderLabel",
          children: Bh
        }), (0, Zk.jsx)("ol", {
          "aria-labelledby": bh,
          children: (0, Zk.jsx)(Wn, {
            ...kh,
            tiers: xh,
            from: Vh
          })
        })]
      })
    }

    function Hn(hh) {
      const {
        t: bh
      } = (0, TV.D)(), Bh = Vh.findIndex((hh => void 0 !== hh.stage)), xh = Vh.findIndex((hh => void 0 !== hh.reactorTier)), kh = Bh < 0 ? Vh : Vh.slice(0, Bh), Oh = Bh < 0 ? [] : Vh.slice(Bh, xh < 0 ? void 0 : xh), Zh = xh < 0 || !vh() ? [] : Vh.slice(xh);
      return (0, Zk.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, Zk.jsx)(Tn, {
          ...hh,
          id: "baf2CoreTiersLabel",
          label: bh(`${nn}coreTiersLabel`),
          tiers: kh,
          from: 1
        }), Oh.length > 0 && (0, Zk.jsx)(Tn, {
          ...hh,
          id: "baf2CoreStagesLabel",
          label: bh(`${nn}coreStagesLabel`),
          tiers: Oh,
          from: Bh + 1
        }), Zh.length > 0 && (0, Zk.jsx)(Tn, {
          ...hh,
          id: "baf2CoreAtomicLabel",
          label: bh(`${nn}coreAtomicLabel`),
          tiers: Zh,
          from: xh + 1
        })]
      })
    }
    const tn = "buildAFactory2Game:";

    function fn(hh) {
      let {
        item: bh,
        itemNames: Bh,
        children: xh
      } = hh;
      return (0, Zk.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, Zk.jsx)(fV.c, {
          text: Bh[bh]
        }), xh]
      })
    }

    function Xn(hh) {
      const bh = new Map;
      for (const {
          block: xh
        }
        of hh.newDeposits) {
        var Bh;
        bh.set(xh, (null !== (Bh = bh.get(xh)) && void 0 !== Bh ? Bh : 0) + 1)
      }
      return [...bh]
    }

    function Kn(hh) {
      let {
        value: bh,
        label: Bh,
        more: xh
      } = hh;
      return (0, Zk.jsxs)("li", {
        children: [(0, Zk.jsx)("strong", {
          children: bh
        }), (0, Zk.jsx)("span", {
          children: Bh
        }), xh > 0 && (0, Zk.jsxs)("em", {
          children: ["+", xh]
        })]
      })
    }

    function mn(hh) {
      let {
        items: bh,
        itemNames: Bh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), [kh, Oh] = (0, xh.useState)(null), vh = null !== kh && bh.includes(kh) ? kh : null;
      return (0, Zk.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, Zk.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: Vh(`${tn}coreRewardUnlocks`)
        }), (0, Zk.jsx)("ul", {
          children: bh.map((hh => (0, Zk.jsx)("li", {
            children: (0, Zk.jsx)("button", {
              type: "button",
              className: RV()("Baf2PanelIcon", {
                Picked: hh === vh
              }),
              title: (0, jV.e)(Vh, hh),
              "aria-label": (0, jV.e)(Vh, hh),
              "aria-pressed": hh === vh,
              onClick: () => {
                Oh(hh === vh ? null : hh)
              },
              children: (0, Zk.jsx)(tV.e, {
                itemName: hh,
                amount: 0
              })
            })
          }, hh)))
        }), (0, Zk.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== vh && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)(fV.c, {
              text: Bh[vh]
            }), " \xb7 ", (0, Zk.jsx)(fV.c, {
              text: Bh[Lh(vh)]
            })]
          }), null === vh && Vh(`${tn}coreRecipeTap`)]
        })]
      })
    }

    function wn(hh) {
      var bh, Bh;
      let {
        def: xh,
        tier: Vh,
        itemNames: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), vh = Vh > 1 ? Xh(Vh - 1) : void 0, Zh = Math.round(2 * xh.islandRadius), Rh = vh ? Math.round(2 * vh.islandRadius) : Zh, nh = Vh >= 3 ? ox(Vh) : null;
      return (0, Zk.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, Zk.jsxs)("ul", {
          className: RV()("Baf2CoreStats", {
            Four: null !== nh
          }),
          children: [(0, Zk.jsx)(Kn, {
            value: `${Zh}\xd7${Zh}`,
            label: Oh(`${tn}coreStatIsland`),
            more: Zh - Rh
          }), (0, Zk.jsx)(Kn, {
            value: String(xh.machineAllowance),
            label: Oh(`${tn}coreStatMachines`),
            more: xh.machineAllowance - (null !== (bh = null === vh || void 0 === vh ? void 0 : vh.machineAllowance) && void 0 !== bh ? bh : xh.machineAllowance)
          }), (0, Zk.jsx)(Kn, {
            value: String(xh.beltAllowance),
            label: Oh(`${tn}coreStatBelts`),
            more: xh.beltAllowance - (null !== (Bh = null === vh || void 0 === vh ? void 0 : vh.beltAllowance) && void 0 !== Bh ? Bh : xh.beltAllowance)
          }), null !== nh && (0, Zk.jsx)(Kn, {
            value: String(nh),
            label: Oh(`${tn}coreStatStorage`),
            more: nh - (vh ? ox(Vh - 1) : nh)
          })]
        }), xh.reward && (0, Zk.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Zk.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Oh(`${tn}coreRewardItem`)
          }), (0, Zk.jsx)(fn, {
            item: xh.reward,
            itemNames: kh
          })]
        }), xh.newDeposits.length > 0 && (0, Zk.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, Zk.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: Oh(xh.newDeposits.length > 1 ? `${tn}coreRewardDeposits` : `${tn}coreRewardDeposit`)
          }), Xn(xh).map((hh => {
            let [bh, Bh] = hh;
            return (0, Zk.jsx)(fn, {
              item: bh,
              itemNames: kh,
              children: Bh > 1 && ` \xd7${Bh}`
            }, bh)
          }))]
        }), xh.unlocks.length > 0 && (0, Zk.jsx)(mn, {
          items: xh.unlocks,
          itemNames: kh
        }), (0, Zk.jsx)(Cn, {
          tier: Vh
        })]
      })
    }

    function Cn(hh) {
      let {
        tier: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), xh = hV[bh];
      if (!xh) return null;
      const Vh = ux(bh, 0, 0).barrierMax !== ux(bh - 1, 0, 0).barrierMax;
      return (0, Zk.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: Vh ? Px.Chestplate : yx,
            amount: 0
          })
        }), Bh(`${tn}gearPerkLine`, {
          perk: Bh(`${tn}${xh}`)
        })]
      })
    }

    function Yn(hh, bh) {
      return null === hh ? bh : hh.value
    }

    function Qn(hh, bh, Bh, xh) {
      return null === hh || Bh - hh.atMs >= xh ? null : Object.is(hh.value, bh) ? hh.armed ? null : hh : hh.armed ? hh : {
        ...hh,
        armed: !0
      }
    }

    function Ln(hh, bh) {
      const Bh = bh.filter((bh => {
        var Bh;
        return !1 !== (null === (Bh = hh.get(bh)) || void 0 === Bh ? void 0 : Bh.value)
      }));
      for (const [xh, Vh] of hh) Vh.value && !bh.includes(xh) && Bh.push(xh);
      return Bh
    }

    function pn(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)((() => new Map)), kh = () => {
        Vh((bh => function(hh, bh, Bh, xh) {
          var Vh;
          let kh = null;
          for (const [Oh, vh] of hh) {
            const Vh = Qn(vh, bh(Oh), Bh, xh);
            Vh !== vh && (kh ??= new Map(hh), null === Vh ? kh.delete(Oh) : kh.set(Oh, Vh))
          }
          return null !== (Vh = kh) && void 0 !== Vh ? Vh : hh
        }(bh, hh, Date.now(), lV.d)))
      };
      (0, xh.useEffect)((() => {
        kh()
      }), [bh]), (0, xh.useEffect)((() => {
        if (0 === Bh.size) return;
        const hh = Math.min(...[...Bh.values()].map((hh => hh.atMs))),
          bh = setTimeout(kh, Math.max(0, hh + lV.d - Date.now()) + 1);
        return () => {
          clearTimeout(bh)
        }
      }), [Bh, bh]);
      return [Bh, (bh, Bh) => {
        Vh((xh => {
          const Vh = new Map(xh);
          return Vh.set(bh, function(hh, bh, Bh) {
            return {
              value: hh,
              atMs: Bh,
              armed: !Object.is(hh, bh)
            }
          }(Bh, hh(bh), Date.now())), Vh
        }))
      }]
    }
    const dn = "buildAFactory2Game:";

    function In(hh) {
      let {
        message: bh,
        itemNames: Bh
      } = hh;
      const Vh = KO(),
        {
          t: kh
        } = (0, TV.D)(),
        [Oh, vh] = (0, xh.useState)(!1),
        [Zh, Rh] = function(hh) {
          const [bh, Bh] = pn((bh => hh.includes(bh)), hh);
          return [Ln(bh, hh), Bh]
        }(bh.baf2CoreBankPaused),
        nh = new Set(Zh),
        oh = [...bh.baf2CoreBanked];
      for (const xh of nh) oh.some((hh => {
        let [bh] = hh;
        return bh === xh
      })) || oh.push([xh, 0]);
      return 0 === oh.length ? null : (0, Zk.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, Zk.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": Oh,
          onClick: () => {
            vh(!Oh)
          },
          children: [(0, Zk.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: kh(`${dn}coreBankedLater`)
          }), (0, Zk.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: oh.map((hh => {
              let [bh, Bh] = hh;
              const xh = nh.has(bh);
              return (0, Zk.jsxs)("span", {
                className: RV()({
                  Paused: xh
                }),
                title: xh ? kh(`${dn}coreBankPausedTag`) : void 0,
                children: [(0, Zk.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, Zk.jsx)(tV.e, {
                    itemName: bh,
                    amount: 0
                  })
                }), Bh, xh && (0, Zk.jsx)(HV.b, {
                  name: "pause"
                })]
              }, bh)
            }))
          }), (0, Zk.jsx)(HV.b, {
            name: Oh ? "angle-up" : "angle-down"
          })]
        }), Oh && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("ul", {
            children: oh.map((hh => {
              let [bh, xh] = hh;
              const Oh = nh.has(bh);
              return (0, Zk.jsxs)("li", {
                children: [(0, Zk.jsxs)(fn, {
                  item: bh,
                  itemNames: Bh,
                  children: [(0, Zk.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: xh
                  }), Oh && (0, Zk.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: kh(`${dn}coreBankPausedTag`)
                  })]
                }), (0, Zk.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, Zk.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === xh,
                    onClick: () => {
                      Vh.send(mh, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: bh,
                        baf2CoreAmount: xh
                      })
                    },
                    children: kh(`${dn}coreTake`)
                  }), (0, Zk.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      Vh.send(mh, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: bh
                      }), Rh(bh, !Oh)
                    },
                    children: kh(Oh ? `${dn}coreBankResume` : `${dn}coreBankStop`)
                  })]
                })]
              }, bh)
            }))
          }), (0, Zk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kh(`${dn}coreBankNote`)
          })]
        })]
      })
    }
    const Jn = "buildAFactory2Game:";

    function Sn(hh) {
      const bh = Math.max(0, Math.floor(hh));
      return `${Math.floor(bh/60)}:${String(bh%60).padStart(2,"0")}`
    }

    function an(hh) {
      let {
        item: bh
      } = hh;
      return (0, Zk.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, Zk.jsx)(tV.e, {
          itemName: bh,
          amount: 0
        })
      })
    }

    function Nn() {
      return (0, Zk.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, Zk.jsx)(HV.b, {
          name: "bolt"
        })
      })
    }

    function gn(hh) {
      let {
        charge: bh,
        hint: Bh,
        itemNames: xh
      } = hh;
      const Vh = KO(),
        {
          t: kh
        } = (0, TV.D)(),
        [Oh, vh, Zh, Rh, nh, oh, Wh] = bh,
        [Th, Hh] = function(hh) {
          var bh;
          const [Bh, xh] = pn((() => hh), hh);
          return [Yn(null !== (bh = Bh.get("")) && void 0 !== bh ? bh : null, hh), hh => {
            xh("", hh)
          }]
        }(Wh),
        th = Th === Wh ? oh : !Th,
        fh = Rh >= nh,
        Xh = Oh.find((hh => {
          let [, bh, Bh] = hh;
          return Bh < .9 * bh
        }));
      let Kh = `${Jn}coreChargeWaiting`,
        wh = {};
      return fh ? Kh = `${Jn}coreChargeDone` : Th ? Kh = `${Jn}coreChargeStopped` : th && Bh ? (Kh = `${Jn}${Bh[0]}`, wh = {
        item: (0, jV.e)(kh, Bh[1])
      }) : th && Xh ? (Kh = `${Jn}coreChargeShort`, wh = {
        item: (0, jV.e)(kh, Xh[0])
      }) : th && vh > 0 && !Zh ? Kh = `${Jn}coreChargePower` : th && (Kh = `${Jn}coreChargeRunning`), (0, Zk.jsxs)("div", {
        className: RV()("Baf2CoreCharge", {
          Waiting: !th && !fh,
          Done: fh
        }),
        children: [(0, Zk.jsxs)("h4", {
          children: [kh(`${Jn}coreChargeTitle`), (0, Zk.jsx)("span", {
            children: kh(`${Jn}coreChargeProgress`, {
              done: Sn(Rh),
              need: Sn(nh)
            })
          })]
        }), (0, Zk.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, Zk.jsx)("div", {
            style: {
              width: 100 * Math.min(Rh, nh) / nh + "%"
            }
          })
        }), (0, Zk.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [Oh.map((hh => {
            var bh;
            let [Bh, Vh, Oh] = hh;
            const vh = Oh >= .9 * Vh;
            return (0, Zk.jsxs)("li", {
              className: RV()({
                Done: vh,
                Short: th && !vh
              }),
              children: [(0, Zk.jsx)(an, {
                item: Bh
              }), (0, Zk.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, Zk.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Zk.jsx)(fV.c, {
                    text: null !== (bh = xh[Bh]) && void 0 !== bh ? bh : Bh
                  }), (0, Zk.jsx)("span", {
                    children: kh(`${Jn}coreChargeItem`, {
                      now: String(Oh),
                      need: String(Vh)
                    })
                  })]
                }), (0, Zk.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, Zk.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*Oh/Vh)}%`
                    }
                  })
                })]
              })]
            }, Bh)
          })), vh > 0 && (0, Zk.jsxs)("li", {
            className: RV()("Baf2CoreChargePower", {
              Short: th && !Zh
            }),
            children: [(0, Zk.jsx)(Nn, {}), (0, Zk.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Zk.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Zk.jsx)("span", {
                  children: kh(`${Jn}coreChargePowerRow`, {
                    power: Vb(vh)
                  })
                })
              })
            })]
          })]
        }), (0, Zk.jsx)("p", {
          className: "Baf2CoreHint",
          children: kh(Kh, wh)
        }), !fh && (th || Th) && (0, Zk.jsx)("button", {
          type: "button",
          className: RV()("Baf2CoreChargeToggle", {
            Stopped: Th
          }),
          onClick: () => {
            Vh.send(mh, {
              baf2CoreAction: "chargePause"
            }), Hh(!Th)
          },
          children: kh(Th ? `${Jn}coreChargeRestart` : `${Jn}coreChargeStop`)
        })]
      })
    }

    function Fn(hh) {
      let {
        charge: bh,
        reached: Bh,
        itemNames: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)();
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2CoreCharge", {
          Done: Bh
        }),
        children: [(0, Zk.jsxs)("h4", {
          children: [Vh(`${Jn}coreChargeTitle`), (0, Zk.jsx)("span", {
            children: Vh(`${Jn}coreChargeSpecTime`, {
              time: Sn(bh.seconds)
            })
          })]
        }), (0, Zk.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [bh.items.map((hh => {
            var bh;
            let {
              item: kh,
              amount: Oh
            } = hh;
            return (0, Zk.jsxs)("li", {
              className: RV()({
                Done: Bh
              }),
              children: [(0, Zk.jsx)(an, {
                item: kh
              }), (0, Zk.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, Zk.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, Zk.jsx)(fV.c, {
                    text: null !== (bh = xh[kh]) && void 0 !== bh ? bh : kh
                  }), (0, Zk.jsx)("span", {
                    children: Vh(`${Jn}coreChargeSpecItem`, {
                      need: String(Oh)
                    })
                  })]
                })
              })]
            }, kh)
          })), bh.powerPerS > 0 && (0, Zk.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, Zk.jsx)(Nn, {}), (0, Zk.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, Zk.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, Zk.jsx)("span", {
                  children: Vh(`${Jn}coreChargePowerRow`, {
                    power: Vb(bh.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const sn = "buildAFactory2Game:";

    function qn(hh) {
      let {
        def: bh,
        reached: Bh,
        banked: xh,
        itemNames: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)();
      return (0, Zk.jsx)("ul", {
        className: "Baf2CoreCost",
        children: bh.cost.map((hh => {
          let {
            item: bh,
            amount: Oh
          } = hh;
          const vh = Bh ? 0 : xh(bh);
          return (0, Zk.jsx)("li", {
            children: (0, Zk.jsx)(fn, {
              item: bh,
              itemNames: Vh,
              children: (0, Zk.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: vh > 0 ? kh(`${sn}coreBankedFor`, {
                  amount: String(vh),
                  total: String(Oh)
                }) : `\xd7${Oh}`
              })
            })
          }, bh)
        }))
      })
    }

    function zn(hh, bh) {
      if (bh >= nh()) return hh(`${sn}coreMaxTier`);
      const Bh = Rh[bh + 1];
      return Bh && !Bh.startsWith("upgradeCore") ? hh(`${sn}coreGateQuest`, {
        quest: hh(`${sn}quest_${Bh}`)
      }) : hh(`${sn}coreGateClosed`)
    }

    function cn() {
      const {
        t: hh
      } = (0, TV.D)(), bh = KO(), Bh = (0, xh.useRef)(null), Vh = (0, xh.useRef)(Date.now());
      return CR(!0, Bh), (0, Zk.jsx)("div", {
        ref: Bh,
        className: "Baf2CoreGrow",
        children: (0, Zk.jsx)(OO.l, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - Vh.current >= 600 && bh.send(mh, {
              baf2CoreAction: "submit"
            })
          },
          children: hh(`${sn}coreGrow`)
        })
      })
    }

    function Dn(hh) {
      let {
        message: bh,
        itemNames: Bh,
        next: xh
      } = hh;
      const Vh = KO(),
        {
          t: kh
        } = (0, TV.D)(),
        Oh = bh.baf2CoreTier,
        vh = bh.baf2CoreReady,
        Zh = bh.baf2CoreNeeds.filter((hh => {
          let [, bh, Bh, xh] = hh;
          return xh > 0 && bh < Bh
        })),
        Rh = bh.baf2CoreNeeds.every((hh => {
          let [, bh, Bh] = hh;
          return bh >= Bh
        })),
        nh = bh.baf2CoreKeep;
      return (0, Zk.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [vh && (0, Zk.jsx)(cn, {}), (0, Zk.jsx)("h3", {
            children: kh(`${sn}coreBring`)
          }), (0, Zk.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: bh.baf2CoreNeeds.map((hh => {
              let [bh, xh, Oh, vh] = hh;
              return (0, Zk.jsxs)("li", {
                className: RV()({
                  Done: xh >= Oh
                }),
                children: [(0, Zk.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, Zk.jsx)(tV.e, {
                    itemName: bh,
                    amount: 0
                  })
                }), (0, Zk.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, Zk.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, Zk.jsx)(fV.c, {
                      text: Bh[bh]
                    }), (0, Zk.jsxs)("span", {
                      children: [xh, "/", Oh]
                    })]
                  }), (0, Zk.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, Zk.jsx)("div", {
                      style: {
                        width: 100 * xh / Oh + "%"
                      }
                    }), vh > 0 && (0, Zk.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * vh / Oh + "%"
                      }
                    })]
                  })]
                }), vh > 0 && xh < Oh && (0, Zk.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    Vh.send(mh, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: bh
                    })
                  },
                  children: kh(`${sn}coreDeposit`, {
                    amount: String(vh)
                  })
                })]
              }, bh)
            }))
          }), bh.baf2CoreCharge && (0, Zk.jsx)(gn, {
            charge: bh.baf2CoreCharge,
            hint: bh.baf2CoreChargeHint,
            itemNames: Bh
          }), !vh && Zh.length > 1 && (0, Zk.jsx)(OO.l, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              Vh.send(mh, {
                baf2CoreAction: "submit"
              })
            },
            children: kh(`${sn}coreHandOver`)
          }), !vh && void 0 !== nh && (0, Zk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kh(`${sn}coreKeepRest`, {
              item: (0, jV.e)(kh, nh)
            })
          }), !vh && !Rh && 0 === Zh.length && void 0 === nh && (0, Zk.jsx)("p", {
            className: "Baf2CoreHint",
            children: kh(`${sn}coreNothingHeld`)
          }), (0, Zk.jsx)(In, {
            message: bh,
            itemNames: Bh
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Zk.jsx)("h3", {
            children: kh(`${sn}coreRewards`)
          }), (0, Zk.jsx)(wn, {
            def: xh,
            tier: Oh + 1,
            itemNames: Bh
          })]
        })]
      })
    }

    function jn(hh) {
      let {
        message: bh,
        itemNames: Bh,
        shown: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), kh = bh.baf2CoreTier, Oh = Xh(xh), vh = xh <= kh, Zh = new Map(bh.baf2CoreBanked), Rh = !Kh(kh, wh(bh)) && xh === kh;
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2CoreBody", {
          Locked: !vh
        }),
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Zk.jsx)("h3", {
            children: Vh(vh ? `${sn}coreItTook` : `${sn}coreItNeeds`)
          }), 0 === Oh.cost.length && (0, Zk.jsx)("p", {
            className: "Baf2CoreHint",
            children: Vh(`${sn}coreTierStart`)
          }), Oh.cost.length > 0 && (0, Zk.jsx)(qn, {
            def: Oh,
            reached: vh,
            banked: hh => {
              var bh;
              return function(hh, bh, Bh, xh) {
                let Vh = hh;
                for (let Oh = bh + 2; Oh <= Bh; Oh++) {
                  var kh;
                  const hh = Xh(Oh).cost.find((hh => hh.item === xh)),
                    bh = Math.min(Vh, null !== (kh = null === hh || void 0 === hh ? void 0 : hh.amount) && void 0 !== kh ? kh : 0);
                  if (Oh === Bh) return bh;
                  Vh -= bh
                }
                return 0
              }(null !== (bh = Zh.get(hh)) && void 0 !== bh ? bh : 0, kh, xh, hh)
            },
            itemNames: Bh
          }), Oh.charge && (0, Zk.jsx)(Fn, {
            charge: Oh.charge,
            reached: vh,
            itemNames: Bh
          }), Rh && (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)("p", {
              className: "Baf2CoreHint",
              children: zn(Vh, kh)
            }), (0, Zk.jsx)(In, {
              message: bh,
              itemNames: Bh
            })]
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, Zk.jsx)("h3", {
            children: Vh(vh ? `${sn}coreGave` : `${sn}coreLockedRewards`)
          }), (0, Zk.jsx)(wn, {
            def: Oh,
            tier: xh,
            itemNames: Bh
          })]
        })]
      })
    }

    function en(hh, bh) {
      const {
        key: Bh,
        params: xh
      } = Th(bh - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return hh(`${sn}${Bh}`, xh)
    }
    const Gn = "buildAFactory2Game:",
      yn = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      Pn = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function rn(hh) {
      let {
        view: bh,
        close: Bh,
        askIslands: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), [Oh, vh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        if (!Oh) return;
        const hh = window.setTimeout((() => {
          vh(!1)
        }), lV.d);
        return () => {
          window.clearTimeout(hh)
        }
      }), [Oh]);
      const {
        message: Zh,
        itemNames: Rh
      } = bh, nh = Zh.baf2CoreTier, oh = Xh(nh), Wh = Kh(nh, wh(Zh)), [th, fh] = Zh.baf2CoreMachines, [mh, lh] = Zh.baf2CoreBelts, Ch = Zh.baf2CoreStorage, ih = Zh.baf2CoreReady, [Yh, Qh] = (0, xh.useState)(null), Lh = (null === Yh || void 0 === Yh ? void 0 : Yh.at) === nh && Yh.ready === ih ? Yh.tier : Wh ? nh + 1 : nh;
      let ph = "coreTierLocked";
      Lh <= nh ? ph = "coreTierReached" : Lh === nh + 1 && (ph = "coreTierNext");
      const dh = kh(`${Gn}${Xh(Lh).nameKey}`),
        Ih = Lh === nh + 1 ? Wh : null,
        Jh = Th(Lh, {
          tier: ph,
          stage: yn[ph],
          atomic: Pn[ph]
        }),
        Sh = kh(`${Gn}${Jh.key}`, {
          ...Jh.params,
          name: dh
        }),
        ah = Th(nh, Hh),
        Nh = kh(`${Gn}${ah.key}`, {
          ...ah.params,
          name: kh(`${Gn}${oh.nameKey}`)
        });
      return (0, Zk.jsx)(kO.c, {
        close: Bh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2CoreTitle",
                children: kh(`${Gn}coreTitle`)
              }), void 0 !== Zh.baf2CoreIslandName && (0, Zk.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Zh.baf2CoreIslandName
              }), (0, Zk.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, Zk.jsx)("span", {
                  children: Nh
                }), (0, Zk.jsx)("span", {
                  className: RV()({
                    Full: th >= fh
                  }),
                  children: kh(`${Gn}coreMachineCount`, {
                    amount: String(th),
                    total: String(fh)
                  })
                }), (0, Zk.jsx)("span", {
                  className: RV()({
                    Full: mh >= lh
                  }),
                  children: kh(`${Gn}coreBeltCount`, {
                    amount: String(mh),
                    total: String(lh)
                  })
                }), void 0 !== Ch && (0, Zk.jsx)("span", {
                  className: RV()({
                    Full: Ch[0] >= Ch[1]
                  }),
                  children: kh(`${Gn}coreStorageCount`, {
                    amount: String(Ch[0]),
                    total: String(Ch[1])
                  })
                })]
              })]
            }), (0, Zk.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Zh.baf2CoreIslands && (0, Zk.jsx)(OO.c, {
                className: "Baf2CoreIslandsButton",
                disabled: Oh,
                onClick: () => {
                  vh(!0), Vh()
                },
                children: kh(`${Gn}islandsOpenButton`)
              }), (0, Zk.jsx)(OO.j, {
                onClick: Bh
              })]
            })]
          }), (0, Zk.jsx)(Hn, {
            tier: nh,
            shown: Lh,
            AH: hh => {
              Qh({
                tier: hh,
                at: nh,
                ready: ih
              })
            }
          }), (0, Zk.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Sh, Lh > nh + 1 && (0, Zk.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: en(kh, Lh)
            })]
          }), 6 === Lh && Lh > nh && (0, Zk.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: kh(`${Gn}coreStagesNote`)
          }), 11 === Lh && Lh > nh && (0, Zk.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: kh(`${Gn}coreAtomicNote`)
          }), Ih && (0, Zk.jsx)(Dn, {
            message: Zh,
            itemNames: Rh,
            next: Ih
          }), !Ih && (0, Zk.jsx)(jn, {
            message: Zh,
            itemNames: Rh,
            shown: Lh
          })]
        })
      })
    }
    const Un = {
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
    const An = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: PV,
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

    function Mn(hh) {
      return hh.baf2DropCometOreOnly ? "dropCometOre" : hh.baf2DropCometIsotope ? "seed" === hh.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function En(hh) {
      let {
        message: bh,
        quests: Bh,
        close: Vh,
        leave: kh
      } = hh;
      const Oh = KO(),
        {
          t: vh
        } = (0, TV.D)(),
        Zh = (0, SR.i)(CV, Bh.get()),
        Rh = function(hh) {
          var bh;
          if (!Ih(hh.tutorial)) return null;
          const Bh = hh.rows.find((hh => hh.current)),
            xh = Bh ? Un[Bh.key] : void 0;
          return null !== (bh = null !== xh && void 0 !== xh ? xh : hh.side ? Un[hh.side.row.key] : void 0) && void 0 !== bh ? bh : null
        }(Zh),
        nh = null === Zh.tier || AV(Zh.tier),
        oh = nh ? An : An.filter((hh => {
          let {
            item: bh
          } = hh;
          return bh !== PV
        })),
        [Wh, Th] = (0, xh.useState)(null),
        Hh = null !== Wh && void 0 !== Wh ? Wh : !bh.baf2DropFoundSalvage && nh,
        th = bh.baf2DropRuinDistance,
        fh = bh.baf2DropComet,
        Xh = bh.baf2DropOldWorks,
        Kh = bh.baf2DropGrove,
        mh = function(hh) {
          return 2 + Number(void 0 !== hh.baf2DropComet) + Number(!!hh.baf2DropOwedComet || void 0 !== hh.baf2DropOwedWaitMinutes) + Number(void 0 !== hh.baf2DropDigDistance) + Number(void 0 !== hh.baf2DropOldWorks) + Number(void 0 !== hh.baf2DropGrove)
        }(bh),
        wh = hh => {
          Oh.send("baf2Drop", {
            baf2DropTo: hh
          }), kh()
        };
      let lh = vh("buildAFactory2Game:dropRuinNone");
      if (null !== th) {
        let hh = bh.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        bh.baf2DropRuinOldWorks && (hh = "dropRuinOldWorks");
        const Bh = void 0 === bh.baf2DropRuinCluster ? vh("buildAFactory2Game:dropRuinOpen") : vh("buildAFactory2Game:dropRuinCluster", {
          count: String(bh.baf2DropRuinCluster)
        });
        lh = `${vh(`buildAFactory2Game:${hh}`,{distance:String(th)})} ${Bh}`
      }
      let Ch = vh("buildAFactory2Game:dropBelowDescription");
      void 0 !== bh.baf2DropBelowLook && (Ch = vh("buildAFactory2Game:dropBelowLook", {
        look: vh(bh.baf2DropBelowLook)
      }));
      const ih = "buildAFactory2Game:wildsRegion_survivorGrove" === bh.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Yh = Ok(vh, 60 * function(hh) {
          const [bh, Bh] = (0, xh.useState)((() => Date.now())), [Vh, kh] = (0, xh.useState)(bh);
          return (0, xh.useEffect)((() => {
            const hh = Date.now();
            Bh(hh), kh(hh)
          }), [hh]), (0, xh.useEffect)((() => {
            const hh = window.setInterval((() => {
              kh(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(hh)
            }
          }), []), Math.max(1, hh.baf2DropRenewMinutes - Math.floor((Vh - bh) / 6e4))
        }(bh)),
        Qh = function(hh, bh, Bh) {
          return "ruin" === hh && !Bh || "owed" === hh && !bh.baf2DropOwedComet ? null : hh
        }(Rh, bh, null !== th),
        Lh = function(hh) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          return RV()("Baf2DropTile", ...Bh, {
            Wanted: Qh === hh
          })
        };
      return (0, Zk.jsx)(kO.c, {
        close: Vh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, Zk.jsxs)("section", {
          className: RV()("Baf2Panel Baf2DropMap", {
            Many: mh >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: vh("buildAFactory2Game:dropMapTitle")
              }), (0, Zk.jsx)("p", {
                children: vh("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, Zk.jsx)(OO.j, {
              onClick: Vh
            })]
          }), (0, Zk.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== fh && (0, Zk.jsxs)(OO.G, {
              className: Lh("comet", "Baf2DropComet"),
              onClick: () => {
                wh("comet")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropComet")
              }), (0, Zk.jsx)("span", {
                children: vh(`buildAFactory2Game:${Mn(bh)}`, {
                  distance: String(fh)
                })
              })]
            }), bh.baf2DropOwedComet && (0, Zk.jsxs)(OO.G, {
              className: Lh("owed", "Baf2DropComet"),
              onClick: () => {
                wh("owed")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropOwedComet")
              }), (0, Zk.jsx)("span", {
                children: bh.baf2DropOwedIsotope ? vh("buildAFactory2Game:dropOwedIsotopeDescription") : vh("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== bh.baf2DropOwedWaitMinutes && (0, Zk.jsxs)(OO.G, {
              className: Lh("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropOwedComet")
              }), (0, Zk.jsx)("span", {
                children: vh("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(bh.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, Zk.jsxs)(OO.c, {
              className: Lh("below"),
              onClick: () => {
                wh("below")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropBelow")
              }), (0, Zk.jsx)("span", {
                children: Ch
              })]
            }), void 0 !== bh.baf2DropDigDistance && (0, Zk.jsxs)(OO.r, {
              className: Lh("dig"),
              onClick: () => {
                wh("dig")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropDig")
              }), (0, Zk.jsx)("span", {
                children: vh("buildAFactory2Game:dropDigDescription", {
                  distance: String(bh.baf2DropDigDistance),
                  y: kk(bh.baf2DropDigY)
                })
              })]
            }), void 0 !== Kh && (0, Zk.jsxs)(OO.r, {
              className: Lh("grove", "Baf2DropGrove"),
              onClick: () => {
                wh("grove")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropGrove")
              }), (0, Zk.jsx)("span", {
                children: vh(`buildAFactory2Game:${ih}`, {
                  distance: String(Kh)
                })
              })]
            }), (0, Zk.jsxs)(OO.l, {
              className: Lh("ruin"),
              disabled: null === th,
              onClick: () => {
                wh("ruin")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropRuin")
              }), (0, Zk.jsx)("span", {
                children: lh
              })]
            }), void 0 !== Xh && (0, Zk.jsxs)(OO.R, {
              className: Lh("works"),
              onClick: () => {
                wh("works")
              },
              children: [(0, Zk.jsx)("strong", {
                children: vh("buildAFactory2Game:dropOldWorks")
              }), (0, Zk.jsx)("span", {
                children: vh("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(Xh)
                })
              })]
            })]
          }), (0, Zk.jsx)("p", {
            className: "Baf2DropRenew",
            children: vh("buildAFactory2Game:dropRenew", {
              time: Yh
            })
          }), (0, Zk.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: Hh,
            onToggle: hh => {
              hh.currentTarget.open !== Hh && Th(hh.currentTarget.open)
            },
            children: [(0, Zk.jsx)("summary", {
              children: vh("buildAFactory2Game:dropSalvageWhat")
            }), (0, Zk.jsx)("p", {
              children: vh("buildAFactory2Game:dropSalvageIntro")
            }), (0, Zk.jsx)("ul", {
              children: oh.map((hh => {
                let {
                  item: bh,
                  nameKey: Bh,
                  useKey: xh,
                  params: Vh
                } = hh;
                return (0, Zk.jsxs)("li", {
                  children: [(0, Zk.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, Zk.jsx)(tV.e, {
                      itemName: bh,
                      amount: 0
                    })
                  }), (0, Zk.jsxs)("span", {
                    children: [(0, Zk.jsx)("strong", {
                      children: vh(Bh)
                    }), ": ", vh(xh, Vh)]
                  })]
                }, bh)
              }))
            })]
          })]
        })
      })
    }
    const un = "buildAFactory2Game:";

    function ho(hh, bh) {
      return hh.sendIslandEdit(Bb, {
        baf2CoopAction: "leave",
        baf2IslandId: bh.baf2IslandId
      })
    }

    function bo(hh) {
      let {
        card: bh,
        canRename: Bh,
        done: Vh,
        t: kh
      } = hh;
      const Oh = KO(),
        [vh, Zh] = (0, xh.useState)(bh.baf2IslandName),
        Rh = EZ(vh),
        nh = "" === Rh || uZ(Rh),
        oh = () => {
          !nh && Bh && (Rh !== bh.baf2IslandName ? Vh(Oh.sendIslandEdit(bb, {
            baf2IslandsAction: "rename",
            baf2IslandId: bh.baf2IslandId,
            baf2IslandName: Rh
          })) : Vh(null))
        },
        Wh = () => {
          Vh(null)
        };
      return (0, Zk.jsxs)("div", {
        className: "Baf2IslandForm",
        ...wR(Wh),
        children: [(0, Zk.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [kh(`${un}islandsRenameLabel`), (0, Zk.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: vh,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lR,
            onChange: hh => {
              Zh(hh.target.value)
            },
            ...mR(oh, Wh)
          })]
        }), "" === Rh && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: kh(`${un}islandsRenameEmpty`)
        }), uZ(Rh) && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: kh(`${un}islandsNameReserved`)
        }), (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Zk.jsx)(OO.r, {
            disabled: nh || !Bh,
            onClick: oh,
            children: kh(`${un}islandsRenameSave`)
          }), (0, Zk.jsx)(OO.c, {
            onClick: Wh,
            children: kh(`${un}islandsCancel`)
          })]
        })]
      })
    }

    function Bo(hh) {
      let {
        card: bh,
        canDelete: Bh,
        done: Vh,
        t: kh
      } = hh;
      const Oh = KO(),
        [vh, Zh] = (0, xh.useState)(""),
        Rh = function(hh, bh) {
          return EZ(hh).toLowerCase() === EZ(bh).toLowerCase()
        }(vh, bh.baf2IslandName),
        nh = () => {
          Rh && Bh && Vh(Oh.sendIslandEdit(bb, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: bh.baf2IslandId
          }))
        },
        oh = () => {
          Vh(null)
        },
        Wh = RR("name"),
        [Th, Hh = ""] = kh(`${un}islandsDeleteConfirm`, {
          name: Wh
        }).split(Wh);
      return (0, Zk.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...wR(oh),
        children: [(0, Zk.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, Zk.jsxs)("span", {
            children: [Th, (0, Zk.jsx)("strong", {
              children: bh.baf2IslandName
            }), Hh]
          }), (0, Zk.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: vh,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: lR,
            onChange: hh => {
              Zh(hh.target.value)
            },
            ...mR(nh, oh)
          })]
        }), tR(bh) && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kh(`${un}islandsDeleteLeftBack`)
        }), (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, Zk.jsx)(OO.R, {
            disabled: !Rh || !Bh,
            onClick: nh,
            children: kh(`${un}islandsDeleteForGood`)
          }), (0, Zk.jsx)(OO.c, {
            onClick: oh,
            children: kh(`${un}islandsCancel`)
          })]
        })]
      })
    }

    function xo(hh) {
      let {
        members: bh,
        t: Bh
      } = hh;
      const xh = bh.length;
      return (0, Zk.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, Zk.jsxs)("span", {
          children: [1 === xh ? Bh(`${un}islandsPlayersOne`) : Bh(`${un}islandsPlayers`, {
            count: String(xh)
          }), " "]
        }), bh.map(((hh, bh) => (0, Zk.jsxs)("span", {
          className: RV()("Baf2IslandMember", {
            Here: hh.baf2MemberHere
          }),
          title: hh.baf2MemberHere ? Bh(`${un}islandsPlayerHere`) : void 0,
          children: [hh.baf2MemberName, bh < xh - 1 ? ", " : ""]
        }, hh.baf2MemberKey)))]
      })
    }

    function Vo(hh) {
      let {
        card: bh,
        answered: Bh,
        nowMs: Vh,
        t: kh
      } = hh;
      const Oh = KO(),
        [vh, Zh] = (0, xh.useState)(new Map),
        Rh = tR(bh);
      if (!Rh) return null;
      return (0, Zk.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, Zk.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: kh(`${un}islandsLeftTitle`)
        }), (0, Zk.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Rh.left.map((hh => {
            const xh = hh.baf2LeftKey,
              nh = XR(vh.get(xh), Bh, Vh),
              oh = function(hh) {
                return 1 === hh ? [`${rZ}islandsLeftItemsOne`] : [`${rZ}islandsLeftItems`, {
                  count: String(hh)
                }]
              }(hh.baf2LeftItems);
            return (0, Zk.jsx)("li", {
              className: RV()("Baf2IslandPerson", {
                Pending: nh
              }),
              children: (0, Zk.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Zk.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: hh.baf2LeftName
                }), (0, Zk.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: kh(oh[0], oh[1])
                }), Rh.claim && (0, Zk.jsx)(OO.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: nh,
                  onClick: () => {
                    (hh => {
                      const Bh = Oh.sendIslandEdit(Bb, {
                        baf2CoopAction: "claim",
                        baf2IslandId: bh.baf2IslandId,
                        baf2LeftKey: hh
                      });
                      Zh((bh => new Map(bh).set(hh, {
                        atMs: Date.now(),
                        answer: Bh
                      })))
                    })(xh)
                  },
                  children: kh(`${un}islandsClaim`)
                })]
              })
            }, xh)
          }))
        }), Rh.goThere && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: kh(`${un}islandsClaimGoThere`)
        })]
      })
    }

    function ko(hh) {
      let {
        card: bh,
        view: Bh,
        blocked: Vh,
        maxIslands: kh,
        answered: Oh,
        nowMs: vh,
        done: Zh,
        openSocial: Rh,
        t: nh
      } = hh;
      const oh = KO(),
        [Wh, Th] = (0, xh.useState)(new Map),
        [Hh, th] = (0, xh.useState)(new Map),
        [fh, Xh] = (0, xh.useState)(null),
        Kh = (0, xh.useRef)(null);
      QR(Kh);
      const mh = bh.baf2IslandId,
        wh = bh.baf2IslandCoop,
        lh = null !== wh && void 0 !== wh && wh.baf2CoopMembers.some((hh => hh.baf2MemberKey === fh)) ? fh : null,
        Ch = function(hh, bh) {
          const Bh = hh.baf2IslandCoop;
          return Bh && fR(Bh) || null !== bh ? void 0 : hh.baf2IslandInvitable
        }(bh, Vh),
        ih = function(hh, bh) {
          const Bh = hh.baf2IslandCoop;
          return Bh && fR(Bh) ? {
            key: `${rZ}islandsCoopFull`,
            params: {
              max: String(Bh.baf2CoopMax)
            }
          } : void 0 !== hh.baf2IslandInvitable && null === bh || Bh && !Bh.baf2CoopManageHere ? null : "degraded" === bh || "stuck" === bh ? {
            key: `${rZ}islandsInviteNotLoaded`
          } : null === bh || function(hh) {
            return "notHome" === hh || "wilds" === hh || "visiting" === hh
          }(bh) || xR(bh) ? {
            key: `${rZ}islandsInviteGoThere`
          } : {
            key: `${rZ}islandsInviteBusy`
          }
        }(bh, Vh),
        Yh = () => {
          var hh;
          Xh(null), null === (hh = Kh.current) || void 0 === hh || hh.focus()
        };
      return (0, Zk.jsxs)("div", {
        ref: Kh,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...wR(null === lh ? Zh : Yh),
        children: [wh && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: nh(`${un}islandsPlayersTitle`, {
              count: String(wh.baf2CoopMembers.length),
              max: String(wh.baf2CoopMax)
            })
          }), (0, Zk.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: wh.baf2CoopMembers.map(((hh, bh) => {
              const xh = hh.baf2MemberKey,
                Vh = XR(Wh.get(xh), Oh, vh);
              return (0, Zk.jsxs)("li", {
                className: RV()("Baf2IslandPerson", {
                  Pending: Vh
                }),
                children: [(0, Zk.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, Zk.jsx)("span", {
                    className: RV()("Baf2IslandPersonName", {
                      Here: hh.baf2MemberHere
                    }),
                    children: hh.baf2MemberName
                  }), hh.baf2MemberHere && (0, Zk.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: nh(`${un}islandsPlayerHere`)
                  }), 0 === bh && (0, Zk.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: nh(`${un}islandsPlayerOwner`)
                  }), Bh.remove && bh > 0 && !Vh && lh !== xh && (0, Zk.jsx)(OO.U, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var hh;
                      Xh(xh), null === (hh = Kh.current) || void 0 === hh || hh.focus()
                    },
                    children: nh(`${un}islandsRemove`)
                  })]
                }), lh === xh && (0, Zk.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, Zk.jsx)("p", {
                    children: nR(nh, `${un}islandsRemoveConfirm`, {
                      player: hh.baf2MemberName
                    })
                  }), (0, Zk.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, Zk.jsx)(OO.R, {
                      onClick: () => {
                        (hh => {
                          const bh = oh.sendIslandEdit(Bb, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: mh,
                            baf2MemberKey: hh.baf2MemberKey
                          });
                          Th((Bh => new Map(Bh).set(hh.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: bh
                          }))), Yh()
                        })(hh)
                      },
                      children: nh(`${un}islandsRemoveYes`)
                    }), (0, Zk.jsx)(OO.c, {
                      onClick: Yh,
                      children: nh(`${un}islandsCancel`)
                    })]
                  })]
                })]
              }, xh)
            }))
          })]
        }), (void 0 !== Ch || null !== ih) && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: nh(`${un}islandsInviteTitle`)
        }), !wh && (void 0 !== Ch || null !== ih) && (0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: nh(`${un}islandsInviteShareNote`)
        }), 0 === (null === Ch || void 0 === Ch ? void 0 : Ch.length) && (0, Zk.jsx)(Oo, {
          openSocial: Rh,
          t: nh
        }), void 0 !== Ch && Ch.length > 0 && (0, Zk.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Ch.map((hh => {
            const bh = !0 === hh.baf2InvitableSent || XR(Hh.get(hh.baf2InvitableId), Oh, vh);
            return (0, Zk.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, Zk.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, Zk.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: hh.baf2InvitableName
                }), hh.baf2InvitableFull && !bh && (0, Zk.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: nh(`${un}islandsInviteTheirFull`, {
                    max: String(kh)
                  })
                }), (bh || !hh.baf2InvitableFull) && (0, Zk.jsx)(OO.r, {
                  className: "Baf2IslandPersonButton",
                  disabled: bh,
                  onClick: () => {
                    (hh => {
                      const bh = oh.sendIslandEdit(Bb, {
                        baf2CoopAction: "invite",
                        baf2IslandId: mh,
                        baf2InvitableId: hh
                      });
                      th((Bh => new Map(Bh).set(hh, {
                        atMs: Date.now(),
                        answer: bh
                      })))
                    })(hh.baf2InvitableId)
                  },
                  children: nh(bh ? `${un}islandsInvited` : `${un}islandsInvite`)
                })]
              })
            }, hh.baf2InvitableId)
          }))
        }), ih && (0, Zk.jsx)(dR, {
          note: ih,
          t: nh
        }), (0, Zk.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Zk.jsx)(OO.c, {
            onClick: Zh,
            children: nh(`${un}islandsDone`)
          })
        })]
      })
    }

    function Oo(hh) {
      let {
        openSocial: bh,
        t: Bh
      } = hh;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Bh(bh ? `${un}islandsInviteNobody` : `${un}islandsInviteNobodyGuest`)
        }), bh && (0, Zk.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, Zk.jsx)(OO.c, {
            onClick: bh,
            children: Bh("socialBar:social")
          })
        })]
      })
    }

    function vo(hh) {
      let {
        className: bh,
        text: Bh,
        ConfirmButton: Vh,
        confirmLabel: kh,
        canConfirm: Oh,
        send: vh,
        done: Zh,
        t: Rh
      } = hh;
      const nh = (0, xh.useRef)(null);
      QR(nh);
      const oh = () => {
        Zh(null)
      };
      return (0, Zk.jsxs)("div", {
        ref: nh,
        tabIndex: -1,
        className: RV()("Baf2IslandForm", bh),
        ...wR(oh),
        children: [(0, Zk.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Bh
        }), (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Zk.jsx)(Vh, {
            disabled: !Oh,
            onClick: () => {
              Oh && Zh(vh())
            },
            children: kh
          }), (0, Zk.jsx)(OO.c, {
            onClick: oh,
            children: Rh(`${un}islandsCancel`)
          })]
        })]
      })
    }

    function Zo(hh) {
      return "hidden" !== hh
    }

    function Ro(hh) {
      var bh, Bh;
      let {
        card: Vh,
        keepOwn: kh,
        blocked: Oh,
        maxIslands: vh,
        serverNowMs: Zh,
        nowMs: Rh,
        actions: nh,
        full: oh,
        waits: Wh,
        answered: Th,
        mode: Hh,
        setMode: th,
        pending: fh,
        onSent: Xh,
        switchTo: Kh,
        leave: mh,
        coopOn: wh,
        openSocial: lh,
        t: Ch
      } = hh;
      const ih = KO(),
        Yh = Vh.baf2IslandActive,
        Qh = Yh ? null : function(hh, bh) {
          if (hh <= 0) return null;
          const Bh = bh - hh;
          if (Bh < bk) return [`${rZ}islandsPlayedJustNow`];
          if (Bh < UZ) return [`${rZ}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Bh / bk))
          }];
          if (Bh < AZ) return [`${rZ}islandsPlayedHours`, {
            hours: String(Math.floor(Bh / UZ))
          }];
          const xh = Math.floor(Bh / AZ);
          return 1 === xh ? [`${rZ}islandsPlayedDay`] : [`${rZ}islandsPlayedDays`, {
            days: String(xh)
          }]
        }(Vh.baf2IslandLastPlayedMs, Zh),
        Lh = void 0 === (ph = Vh.baf2IslandItems) ? null : 0 === ph ? [`${rZ}islandsItemsNone`] : 1 === ph ? [`${rZ}islandsItemsOne`] : [`${rZ}islandsItems`, {
          count: String(ph)
        }];
      var ph;
      const dh = function(hh) {
          return hh ? 1 === hh ? [`${rZ}islandsWaitingOne`] : [`${rZ}islandsWaiting`, {
            count: String(hh)
          }] : null
        }(Vh.baf2IslandWaiting),
        Ih = Vh.baf2IslandUnreadable,
        Jh = Vh.baf2IslandCoop,
        Sh = HR(Vh, nh, kh, oh, wh, Oh),
        ah = (0, xh.useRef)(null);
      CR(null !== Hh, ah);
      const Nh = () => {
          var hh;
          th(null), null === (hh = ah.current) || void 0 === hh || hh.focus()
        },
        gh = (hh, bh) => {
          Nh(), null !== hh && Xh(hh, bh)
        },
        Fh = (hh, bh) => Ch(`${un}${hh}`, {
          time: Ok(Ch, bh)
        });
      return (0, Zk.jsxs)("li", {
        ref: ah,
        tabIndex: -1,
        className: RV()("Baf2IslandCard", {
          Active: Yh,
          Pending: fh,
          Shared: void 0 !== Jh
        }),
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, Zk.jsx)("strong", {
            className: "Baf2IslandName",
            children: Vh.baf2IslandName
          }), Yh && (0, Zk.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Ch(`${un}islandsOnThis`)
          }), Jh && (0, Zk.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Ch(`${un}islandsShared`)
          })]
        }), "member" === (null === Jh || void 0 === Jh ? void 0 : Jh.baf2CoopRole) && (0, Zk.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: nR(Ch, `${un}islandsSharedBy`, {
            owner: Jh.baf2CoopOwner
          })
        }), void 0 !== Ih && (0, Zk.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Ch("newer" === Ih ? `${un}islandsUnreadable` : `${un}islandsDamaged`)
        }), "corrupt" === Ih && oh && (0, Zk.jsx)("p", {
          className: "Baf2IslandStats",
          children: Ch(`${un}islandsDamagedFull`)
        }), void 0 === Ih && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)(pR, {
            tier: Vh.baf2IslandTier,
            t: Ch
          }), (0, Zk.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, Zk.jsx)("span", {
              children: 1 === Vh.baf2IslandQuestsDone ? Ch(`${un}islandsQuestsDoneOne`) : Ch(`${un}islandsQuestsDone`, {
                count: String(Vh.baf2IslandQuestsDone)
              })
            }), (0, Zk.jsx)("span", {
              children: 1 === Vh.baf2IslandMachines ? Ch(`${un}islandsMachinesOne`) : Ch(`${un}islandsMachines`, {
                count: String(Vh.baf2IslandMachines)
              })
            }), Lh && (0, Zk.jsx)("span", {
              children: Ch(Lh[0], Lh[1])
            }), dh && (0, Zk.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Ch(dh[0], dh[1])
            }), Qh && (0, Zk.jsx)("span", {
              children: Ch(Qh[0], Qh[1])
            })]
          })]
        }), Jh && void 0 === Jh.baf2CoopState && "people" !== Hh && (0, Zk.jsx)(xo, {
          members: Jh.baf2CoopMembers,
          t: Ch
        }), null === Hh && (0, Zk.jsx)(Vo, {
          card: Vh,
          answered: Th,
          nowMs: Rh,
          t: Ch
        }), Sh.note && (0, Zk.jsx)(dR, {
          note: Sh.note,
          className: RV()({
            Unreachable: void 0 !== (null === Jh || void 0 === Jh ? void 0 : Jh.baf2CoopState)
          }),
          t: Ch
        }), "rename" === Hh && (0, Zk.jsx)(bo, {
          card: Vh,
          canRename: "enabled" === Sh.rename,
          done: gh,
          t: Ch
        }), "delete" === Hh && (0, Zk.jsx)(Bo, {
          card: Vh,
          canDelete: "enabled" === Sh.delete,
          done: hh => {
            gh(hh, Jh ? "delete" : void 0)
          },
          t: Ch
        }), "people" === Hh && (0, Zk.jsx)(ko, {
          card: Vh,
          view: Sh,
          blocked: Oh,
          maxIslands: vh,
          answered: Th,
          nowMs: Rh,
          done: Nh,
          openSocial: lh,
          t: Ch
        }), "leave" === Hh && (0, Zk.jsx)(vo, {
          className: "Leave",
          text: nR(Ch, `${un}islandsLeaveConfirm`, {
            island: Vh.baf2IslandName,
            owner: null !== (bh = null === (Bh = Vh.baf2IslandCoop) || void 0 === Bh ? void 0 : Bh.baf2CoopOwner) && void 0 !== bh ? bh : ""
          }),
          ConfirmButton: OO.R,
          confirmLabel: Ch(`${un}islandsLeaveYes`),
          canConfirm: "enabled" === Sh.leave,
          send: () => ho(ih, Vh),
          done: hh => {
            gh(hh, "leave"), null !== hh && Yh && mh()
          },
          t: Ch
        }), "unshare" === Hh && (0, Zk.jsx)(vo, {
          className: "Unshare",
          text: nR(Ch, `${un}islandsStopSharingConfirm`, {
            island: Vh.baf2IslandName
          }),
          ConfirmButton: OO.r,
          confirmLabel: Ch(`${un}islandsStopSharing`),
          canConfirm: "enabled" === Sh.unshare,
          send: () => ih.sendIslandEdit(Bb, {
            baf2CoopAction: "unshare",
            baf2IslandId: Vh.baf2IslandId
          }),
          done: hh => {
            gh(hh), null !== hh && mh()
          },
          t: Ch
        }), null === Hh && !fh && (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Vh.baf2IslandName,
          children: [Zo(Sh.switch) && (0, Zk.jsx)(OO.r, {
            disabled: "enabled" !== Sh.switch,
            onClick: Kh,
            children: "tryAgain" === Sh.switchLabel ? Ch(`${un}islandsTryAgain`) : Wh.switch > 0 ? Fh("islandsSwitchIn", Wh.switch) : Ch(`${un}islandsSwitch`)
          }), Zo(Sh.rename) && (0, Zk.jsx)(OO.c, {
            disabled: "enabled" !== Sh.rename,
            onClick: () => {
              th("rename")
            },
            children: Ch(`${un}islandsRename`)
          }), Zo(Sh.people) && (0, Zk.jsx)(OO.c, {
            disabled: "enabled" !== Sh.people,
            onClick: () => {
              th("people")
            },
            children: Ch("players" === Sh.peopleLabel ? `${un}islandsPlayersButton` : `${un}islandsInviteButton`)
          }), Zo(Sh.unshare) && (0, Zk.jsx)(OO.c, {
            disabled: "enabled" !== Sh.unshare,
            onClick: () => {
              th("unshare")
            },
            children: Ch(`${un}islandsStopSharing`)
          }), Zo(Sh.dismiss) && (0, Zk.jsx)(OO.c, {
            disabled: "enabled" !== Sh.dismiss,
            onClick: () => {
              Xh(ho(ih, Vh), "dismiss"), Yh && mh()
            },
            children: Ch(`${un}islandsDismiss`)
          }), Zo(Sh.leave) && (0, Zk.jsx)(OO.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Sh.leave,
            onClick: () => {
              th("leave")
            },
            children: Yh && Wh.switch > 0 ? Fh("islandsLeaveIn", Wh.switch) : Ch(`${un}islandsLeave`)
          }), Zo(Sh.delete) && (0, Zk.jsx)(OO.U, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Sh.delete,
            onClick: () => {
              th("delete")
            },
            children: Wh.change > 0 && Sh.deleteWaits ? Fh("islandsDeleteIn", Wh.change) : Ch(`${un}islandsDelete`)
          })]
        })]
      })
    }
    const no = "buildAFactory2Game:";

    function oo(hh) {
      let {
        invite: bh,
        actions: Bh,
        full: Vh,
        maxIslands: kh,
        waitSeconds: Oh,
        focus: vh,
        focused: Zh,
        join: Rh,
        decline: nh,
        t: oh
      } = hh;
      const [Wh, Th] = (0, xh.useState)(!1), Hh = (0, xh.useRef)(null);
      CR(Wh, Hh), (0, xh.useEffect)((() => {
        var hh;
        vh && (Th(!0), null === (hh = Hh.current) || void 0 === hh || hh.focus(), Zh())
      }), [vh, Zh]);
      const th = function(hh, bh, Bh, xh, Vh) {
          return Bh ? {
            join: !1,
            note: {
              key: `${rZ}islandsJoinTooMany`,
              params: {
                max: String(xh)
              }
            }
          } : hh.baf2InvitePlayers >= Vh ? {
            join: !1,
            note: {
              key: `${rZ}islandsJoinFull`
            }
          } : {
            join: bh.switch,
            note: null
          }
        }(bh, Bh, Vh, kh, 10),
        fh = bh.baf2InviteIsland,
        Xh = bh.baf2InvitePlayers,
        Kh = () => {
          var hh;
          Th(!1), null === (hh = Hh.current) || void 0 === hh || hh.focus()
        },
        mh = Oh > 0 && null === th.note ? oh(`${no}islandsJoinIn`, {
          time: Ok(oh, Oh)
        }) : oh(`${no}islandsJoin`);
      return (0, Zk.jsxs)("li", {
        ref: Hh,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Wh ? wR(Kh) : {},
        children: [(0, Zk.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, Zk.jsx)("strong", {
            className: "Baf2IslandName",
            children: fh
          })
        }), (0, Zk.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: nR(oh, `${no}islandsInvitedBy`, {
            owner: bh.baf2InviteOwner
          })
        }), (0, Zk.jsx)(pR, {
          tier: bh.baf2InviteTier,
          t: oh
        }), (0, Zk.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, Zk.jsx)("span", {
            children: 1 === Xh ? oh(`${no}islandsPlayersCountOne`) : oh(`${no}islandsPlayersCount`, {
              count: String(Xh)
            })
          })
        }), th.note && (0, Zk.jsx)(dR, {
          note: th.note,
          t: oh
        }), Wh && (0, Zk.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: nR(oh, `${no}islandsJoinConfirm`, {
            island: fh
          })
        }), !Wh && (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": fh,
          children: [(0, Zk.jsx)(OO.r, {
            disabled: !th.join,
            onClick: () => {
              var hh;
              Th(!0), null === (hh = Hh.current) || void 0 === hh || hh.focus()
            },
            children: mh
          }), (0, Zk.jsx)(OO.c, {
            onClick: nh,
            children: oh(`${no}islandsDecline`)
          })]
        }), Wh && (0, Zk.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, Zk.jsx)(OO.r, {
            disabled: !th.join,
            onClick: Rh,
            children: oh(`${no}islandsJoinYes`)
          }), (0, Zk.jsx)(OO.c, {
            onClick: Kh,
            children: oh(`${no}islandsCancel`)
          })]
        })]
      })
    }

    function Wo(hh) {
      let {
        invites: bh,
        actions: Bh,
        full: xh,
        maxIslands: Vh,
        waitSeconds: kh,
        focus: Oh,
        focused: vh,
        leave: Zh,
        declined: Rh,
        t: nh
      } = hh;
      const oh = KO();
      return (0, Zk.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, Zk.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: nh(`${no}islandsInvitesTitle`)
        }), (0, Zk.jsx)("ul", {
          className: "Baf2IslandCards",
          children: bh.map((hh => {
            const bh = hh.baf2InviteId;
            return (0, Zk.jsx)(oo, {
              invite: hh,
              actions: Bh,
              full: xh,
              maxIslands: Vh,
              waitSeconds: kh,
              focus: Oh === bh,
              focused: vh,
              join: () => {
                oh.send(Bb, {
                  baf2CoopAction: "accept",
                  baf2InviteId: bh
                }), Zh()
              },
              decline: () => {
                oh.send(Bb, {
                  baf2CoopAction: "decline",
                  baf2InviteId: bh
                }), Rh(bh)
              },
              t: nh
            }, bh)
          }))
        })]
      })
    }
    const To = "buildAFactory2Game:";

    function Ho(hh) {
      let {
        cards: bh,
        activeName: Bh,
        canStart: Vh,
        waitSeconds: kh,
        leave: Oh,
        t: vh
      } = hh;
      const Zh = KO(),
        [Rh, nh] = (0, xh.useState)(!1),
        [oh, Wh] = (0, xh.useState)(""),
        Th = (0, xh.useRef)(null);
      CR(Rh, Th), (0, xh.useEffect)((() => {
        var hh;
        Rh && (null === (hh = Th.current) || void 0 === hh || hh.focus())
      }), [Rh]);
      const Hh = hR(bh),
        th = EZ(oh),
        fh = uZ(th),
        Xh = () => {
          Vh && !fh && (Zh.send(bb, {
            baf2IslandsAction: "new",
            baf2IslandName: th === Hh ? "" : th
          }), Oh())
        },
        Kh = () => {
          var hh;
          nh(!1), null === (hh = Th.current) || void 0 === hh || hh.focus()
        };
      return (0, Zk.jsxs)("li", {
        ref: Th,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...Rh ? wR(Kh) : {},
        children: [(0, Zk.jsx)("strong", {
          className: "Baf2IslandName",
          children: vh(`${To}islandsNewTitle`)
        }), !Rh && (0, Zk.jsx)("p", {
          className: "Baf2IslandStats",
          children: vh(`${To}islandsNewNote`)
        }), Rh && (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: nR(vh, `${To}islandsNewConfirm`, {
              name: Bh
            })
          }), (0, Zk.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [vh(`${To}islandsNewNameLabel`), (0, Zk.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: oh,
              placeholder: Hh,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: lR,
              onChange: hh => {
                Wh(hh.target.value)
              },
              ...mR(Xh, Kh)
            })]
          }), fh && (0, Zk.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: vh(`${To}islandsNameReserved`)
          })]
        }), (0, Zk.jsxs)("div", {
          className: RV()("Baf2IslandButtons", {
            Stacked: Rh
          }),
          children: [(0, Zk.jsx)(OO.r, {
            disabled: !Vh || Rh && fh,
            onClick: () => {
              if (!Rh) return Wh(Hh), void nh(!0);
              Xh()
            },
            children: kh > 0 ? vh(`${To}islandsNewIn`, {
              time: Ok(vh, kh)
            }) : vh(Rh ? `${To}islandsNewConfirmButton` : `${To}islandsNew`)
          }), Rh && (0, Zk.jsx)(OO.c, {
            onClick: Kh,
            children: vh(`${To}islandsCancel`)
          })]
        })]
      })
    }

    function to(hh) {
      var bh, Bh;
      let {
        message: Vh,
        arrivedAtMs: kh,
        close: Oh,
        leave: vh,
        openSocial: Zh
      } = hh;
      const Rh = KO(),
        {
          t: nh
        } = (0, TV.D)(),
        oh = LR(1e3),
        [Wh, Th] = (0, xh.useState)(null),
        [Hh, th] = (0, xh.useState)(new Map),
        [fh, Xh] = (0, xh.useState)(new Set),
        Kh = Vh.baf2IslandCards,
        mh = function(hh, bh, Bh, xh) {
          return (null !== hh && void 0 !== hh ? hh : []).filter((hh => bh + hh.baf2InviteLeftMs > Bh && !xh.has(hh.baf2InviteId)))
        }(Vh.baf2IslandsInvites, kh, oh, fh),
        wh = mh.map((hh => hh.baf2InviteId)).join(" "),
        lh = (0, xh.useRef)(null),
        Ch = iR(lh);
      YR(), (0, xh.useEffect)((() => {
        var hh, bh;
        null !== (hh = lh.current) && void 0 !== hh && hh.contains(document.activeElement) || (null === (bh = lh.current) || void 0 === bh || bh.focus())
      }), [Vh, wh]), (0, xh.useEffect)((() => {
        th((hh => function(hh, bh, Bh, xh) {
          const Vh = new Map;
          for (const kh of bh) {
            const bh = hh.get(kh.baf2IslandId);
            bh && (void 0 !== bh.untilGone || xh < bh.answer) && vR(bh, kh, Bh) && Vh.set(kh.baf2IslandId, bh)
          }
          return Vh.size === hh.size ? hh : Vh
        }(hh, Vh.baf2IslandCards, Date.now(), Vh.baf2IslandsAnswered)))
      }), [Vh]);
      const ih = MZ(kh, Vh.baf2IslandsWaitMs, oh),
        Yh = Vh.baf2IslandsBlocked,
        Qh = VR(Yh, ih),
        Lh = function(hh, bh) {
          const Bh = VR(hh, 0);
          return {
            switch: Bh.switch ? bh : 0,
            change: Bh.change ? bh : 0
          }
        }(Yh, ih),
        ph = Kh.length >= Vh.baf2IslandsMax,
        dh = Kh.length > 0,
        Ih = function(hh, bh, Bh) {
          return hh + Math.max(0, Bh - bh)
        }(Vh.baf2IslandsNowMs, kh, oh),
        Jh = null !== (bh = null === (Bh = Kh.find((hh => hh.baf2IslandActive))) || void 0 === Bh ? void 0 : Bh.baf2IslandName) && void 0 !== bh ? bh : "",
        Sh = function(hh) {
          const bh = hh.filter(TR).length;
          return bh <= 1 && bh < hh.length
        }(Kh),
        ah = !0 === Vh.baf2IslandsCoop,
        Nh = function(hh, bh) {
          const Bh = hh.find((hh => hh.baf2IslandActive)),
            xh = null === Bh || void 0 === Bh ? void 0 : Bh.baf2IslandCoop;
          return Bh && "member" === (null === xh || void 0 === xh ? void 0 : xh.baf2CoopRole) ? {
            key: `${rZ}islandsKeepOwnMember`,
            names: {
              owner: xh.baf2CoopOwner,
              island: Bh.baf2IslandName
            }
          } : {
            key: bh ? `${rZ}islandsKeepOwn` : `${rZ}islandsKeepOwnSolo`
          }
        }(Kh, ah),
        [gh, Fh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        void 0 !== Vh.baf2IslandsFocusInvite && Fh(Vh.baf2IslandsFocusInvite)
      }), [Vh]);
      const sh = (0, xh.useCallback)((() => {
          Fh(null)
        }), []),
        qh = Wh ? Kh.find((hh => hh.baf2IslandId === Wh.id)) : void 0,
        zh = Wh && qh && "hidden" !== HR(qh, Qh, Sh, ph, ah, Yh)[Wh.mode] ? Wh : null;
      return (0, Zk.jsx)(kO.c, {
        close: Oh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, Zk.jsxs)("section", {
          ref: lh,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Ch ? {
            marginTop: `${Ch.marginTop}px`,
            maxHeight: `${Ch.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: nh(`${To}islandsTitle`)
              }), dh && (0, Zk.jsx)("p", {
                children: nh(`${To}islandsSubtitle`, {
                  count: String(Kh.length),
                  max: String(Vh.baf2IslandsMax)
                })
              })]
            }), (0, Zk.jsx)(OO.j, {
              ariaLabel: nh(`${To}islandsClose`),
              onClick: Oh
            })]
          }), (0, Zk.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Yh && (0, Zk.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: nR(nh, bR(Yh, BR(Kh)), {
                island: Jh
              })
            }), dh && mh.length > 0 && (0, Zk.jsx)(Wo, {
              invites: mh,
              actions: Qh,
              full: ph,
              maxIslands: Vh.baf2IslandsMax,
              waitSeconds: Lh.switch,
              focus: gh,
              focused: sh,
              leave: vh,
              declined: hh => {
                Xh((bh => new Set(bh).add(hh)))
              },
              t: nh
            }), dh && (0, Zk.jsxs)(Zk.Fragment, {
              children: [ph && (0, Zk.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: nh(`${To}islandsFull`, {
                  max: String(Vh.baf2IslandsMax)
                })
              }), (0, Zk.jsx)("p", {
                className: "Baf2IslandsNote",
                children: nR(nh, Nh.key, Nh.names)
              }), (0, Zk.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [Kh.map((hh => {
                  const bh = hh.baf2IslandId;
                  return (0, Zk.jsx)(Ro, {
                    card: hh,
                    keepOwn: Sh,
                    coopOn: ah,
                    openSocial: Zh,
                    blocked: Yh,
                    maxIslands: Vh.baf2IslandsMax,
                    serverNowMs: Ih,
                    nowMs: oh,
                    actions: Qh,
                    full: ph,
                    waits: Lh,
                    answered: Vh.baf2IslandsAnswered,
                    mode: (null === zh || void 0 === zh ? void 0 : zh.id) === bh ? zh.mode : null,
                    setMode: hh => {
                      Th(null === hh ? null : {
                        id: bh,
                        mode: hh
                      })
                    },
                    pending: vR(Hh.get(bh), hh, oh),
                    onSent: (Bh, xh) => {
                      th((Vh => {
                        const kh = {
                          atMs: Date.now(),
                          from: hh.baf2IslandName,
                          answer: Bh
                        };
                        return new Map(Vh).set(bh, xh ? {
                          ...kh,
                          untilGone: xh
                        } : kh)
                      }))
                    },
                    leave: vh,
                    switchTo: () => {
                      Rh.send(bb, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: bh
                      }), vh()
                    },
                    t: nh
                  }, bh)
                })), !ph && (0, Zk.jsx)(Ho, {
                  cards: Kh,
                  activeName: Jh,
                  canStart: Qh.change,
                  waitSeconds: Lh.change,
                  leave: vh,
                  t: nh
                })]
              })]
            })]
          })]
        })
      })
    }
    var fo = Bh(5662);
    const Xo = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        eb: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      Ko = Object.keys(Xo),
      mo = new Set([...Object.keys(qb), ...[...ib.Press.recipes, ...ib["Wire Mill"].recipes].map((hh => hh.output))]),
      wo = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      Co = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      io = / Bar$|Alloy$/,
      Yo = /Porkchop|Beef|Mutton|Venison|Steak/,
      Qo = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const Lo = (0, xh.memo)((function(hh) {
      let {
        item: bh,
        name: Bh,
        amount: xh,
        selected: Vh,
        small: kh,
        onPick: Oh
      } = hh;
      return (0, Zk.jsxs)("button", {
        type: "button",
        className: RV()("Baf2TermTile", {
          On: Vh,
          Small: kh
        }),
        "aria-label": `${Bh}: ${xh}`,
        "aria-pressed": Vh,
        onClick: () => {
          Oh(bh)
        },
        children: [(0, Zk.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2TermCount",
          children: Vk(xh, 1e4)
        }), !kh && (0, Zk.jsx)("span", {
          className: "Baf2TermName",
          children: Bh
        })]
      })
    }));

    function po(hh) {
      let {
        store: bh,
        close: Bh,
        send: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), {
        isTouchScreen: Oh
      } = (0, VV.m)(["isTouchScreen"]);
      ! function(hh) {
        const [bh, Bh] = (0, xh.useState)(hh.version);
        (0, xh.useEffect)((() => (Bh(hh.version), hh.subscribe((() => {
          Bh(hh.version)
        })))), [hh])
      }(bh);
      const [vh, Zh] = (0, xh.useState)("all"), [Rh, nh] = (0, xh.useState)(!1), [oh, Wh] = (0, xh.useState)(""), [Th, Hh] = (0, xh.useState)(""), [th, fh] = (0, xh.useState)(null), [Xh, Kh] = (0, xh.useState)(!1), [mh, wh, lh] = function() {
        const hh = (0, xh.useRef)(null),
          [bh, Bh] = (0, xh.useState)(!1),
          Vh = () => {
            const bh = hh.current;
            Bh(null !== bh && bh.scrollLeft + bh.clientWidth < bh.scrollWidth - 1)
          };
        return (0, xh.useEffect)(Vh), (0, xh.useEffect)((() => {
          const bh = hh.current;
          if (!bh) return;
          const Bh = new ResizeObserver(Vh);
          return Bh.observe(bh), () => {
            Bh.disconnect()
          }
        }), []), [hh, bh, Vh]
      }(), Ch = (0, xh.useMemo)((() => new Map), [kh]), ih = hh => {
        let bh = Ch.get(hh);
        return void 0 === bh && (bh = function(hh, bh) {
          const Bh = /^(.+) \((.+)\)$/.exec(hh);
          return Bh ? bh(Bh[2], Bh[1]) : hh
        }((0, jV.e)(kh, hh), ((hh, bh) => kh("buildAFactory2Game:terminalTileKind", {
          kind: hh,
          base: bh
        }))), Ch.set(hh, bh)), bh
      }, Yh = bh.isReadOnly(), Qh = Xh && !Yh, Lh = bh.recent(), ph = bh.items(), dh = Th.trim().toLowerCase(), Ih = Qh ? bh.heldItems(th) : ("recent" === vh ? Lh : ph).filter((hh => {
        const bh = ih(hh);
        return ("all" === vh || "recent" === vh || function(hh) {
          return MV(hh) ? "farm" : wo.test(hh) ? "nuclear" : io.test(hh) ? "bars" : Yo.test(hh) ? "farm" : Co.test(hh) ? "eb" : mo.has(hh) ? "parts" : Qo.test(hh) ? "farm" : "other"
        }(hh) === vh) && ("" === dh || bh.toLowerCase().includes(dh)) && ("" === oh || bh.toUpperCase().startsWith(oh))
      })), Jh = new Set(ph.map((hh => ih(hh).charAt(0).toUpperCase()))), Sh = hh => Qh ? bh.heldAmount(hh) : bh.amount(hh), ah = !Qh && "recent" !== vh && Lh.length > 0, Nh = function(hh, bh) {
        return null !== hh && bh.includes(hh) ? hh : null
      }(th, ah ? [...Ih, ...Lh] : Ih), gh = null === Nh ? 0 : bh.amount(Nh), Fh = null === Nh ? 0 : Sh(Nh), sh = (0, xh.useCallback)((hh => {
        fh((bh => bh === hh ? null : hh))
      }), []), qh = hh => Fh > 0 || Qh && null === Nh && "fill" === hh && Ih.length > 0, zh = Qh ? [
        ["one", kh("buildAFactory2Game:terminalStoreOne")],
        ["stack", kh("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", kh(null === Nh ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", kh("buildAFactory2Game:terminalTakeOne")],
        ["stack", kh("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", kh("buildAFactory2Game:terminalFill")]
      ], ch = Qh ? kh("buildAFactory2Game:terminalStoreEmpty") : "" !== oh ? kh("buildAFactory2Game:terminalEmptyLetter", {
        letter: oh
      }) : "" !== dh ? kh("buildAFactory2Game:terminalEmptySearch", {
        query: Th
      }) : kh("buildAFactory2Game:terminalEmpty");
      return (0, Zk.jsx)(kO.c, {
        close: Bh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              children: [(0, Zk.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: kh(bh.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, Zk.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, Zk.jsx)("span", {
                  className: RV()({
                    Off: Qh
                  }),
                  children: kh("buildAFactory2Game:terminalSubtitle", {
                    count: String(bh.siloCount())
                  })
                }), !Yh && (0, Zk.jsx)("span", {
                  className: RV()({
                    Off: !Qh
                  }),
                  children: kh("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Yh && (0, Zk.jsx)(fo.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: kh("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: kh("buildAFactory2Game:terminalModeStore")
              }],
              value: Qh ? "store" : "take",
              onChange: hh => {
                Kh("store" === hh), fh(null)
              },
              ariaLabel: kh("buildAFactory2Game:terminalModes")
            }), (0, Zk.jsx)(OO.j, {
              onClick: Bh
            })]
          }), (0, Zk.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, Zk.jsxs)("div", {
              className: RV()("Baf2TermTools", {
                Hidden: Qh
              }),
              children: [(0, Zk.jsx)("div", {
                ref: mh,
                className: RV()("Baf2TermChips", {
                  MoreRight: wh
                }),
                onScroll: lh,
                children: Rh ? (0, Zk.jsxs)(Zk.Fragment, {
                  children: [(0, Zk.jsx)("button", {
                    type: "button",
                    "aria-label": kh("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      nh(!1), Wh("")
                    },
                    children: "\u2190"
                  }), [...Jh].sort().map((hh => (0, Zk.jsx)("button", {
                    type: "button",
                    className: RV()({
                      On: oh === hh
                    }),
                    onClick: () => {
                      Wh(oh === hh ? "" : hh)
                    },
                    children: hh
                  }, hh)))]
                }) : (0, Zk.jsxs)(Zk.Fragment, {
                  children: [(0, Zk.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      nh(!0)
                    },
                    children: kh("buildAFactory2Game:terminalLetters")
                  }), Ko.map((hh => (0, Zk.jsx)("button", {
                    type: "button",
                    className: RV()({
                      On: vh === hh
                    }),
                    onClick: () => {
                      Zh(hh)
                    },
                    children: kh(Xo[hh])
                  }, hh)))]
                })
              }), !Oh && (0, Zk.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: Th,
                placeholder: kh("buildAFactory2Game:terminalSearch"),
                "aria-label": kh("buildAFactory2Game:terminalSearch"),
                onChange: hh => {
                  Hh(hh.target.value)
                },
                onKeyDown: hh => {
                  hh.stopPropagation()
                }
              }), (0, Zk.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": kh("buildAFactory2Game:terminalResort"),
                title: kh("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  bh.resort()
                },
                children: "\u21c5"
              })]
            }), ah && (0, Zk.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, Zk.jsx)("span", {
                children: kh(Xo.recent)
              }), Lh.map((hh => (0, Zk.jsx)(Lo, {
                item: hh,
                name: ih(hh),
                amount: bh.amount(hh),
                selected: Nh === hh,
                small: !0,
                onPick: sh
              }, hh)))]
            }), (0, Zk.jsx)("div", {
              className: "Baf2TermTiles",
              children: Ih.length > 0 ? Ih.map((hh => (0, Zk.jsx)(Lo, {
                item: hh,
                name: ih(hh),
                amount: Sh(hh),
                selected: Nh === hh,
                onPick: sh
              }, hh))) : (0, Zk.jsx)("p", {
                className: "Baf2TermEmpty",
                children: ch
              })
            }), (0, Zk.jsxs)("div", {
              className: RV()("Baf2TermActions", {
                Hidden: Qh && 0 === Ih.length
              }),
              children: [(0, Zk.jsx)("span", {
                className: "Baf2TermPicked",
                children: Yh ? (0, Zk.jsxs)(Zk.Fragment, {
                  children: [null !== Nh && gh > 0 ? ih(Nh) : kh("buildAFactory2Game:terminalVisiting"), (0, Zk.jsx)("small", {
                    children: kh("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== Nh ? (0, Zk.jsxs)(Zk.Fragment, {
                  children: [ih(Nh), (0, Zk.jsx)("small", {
                    children: kh("buildAFactory2Game:terminalStored", {
                      amount: gh.toLocaleString()
                    })
                  })]
                }) : kh(Qh ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Yh && zh.map((hh => {
                let [Bh, xh] = hh;
                const kh = "fill" === Bh ? OO.l : OO.c;
                return (0, Zk.jsx)(kh, {
                  className: "Baf2TermTake",
                  disabled: !qh(Bh),
                  onClick: () => {
                    (hh => {
                      qh(hh) && Vh(null === Nh ? bh.putAll() : Qh ? bh.put(hh, Nh) : bh.take(hh, Nh))
                    })(Bh)
                  },
                  children: xh
                }, Bh)
              }))]
            })]
          })]
        })
      })
    }

    function Io(hh) {
      let {
        kind: bh,
        icon: Bh,
        label: xh,
        number: Vh,
        preview: kh,
        note: Oh,
        tone: vh = null,
        share: Zh,
        onExplain: Rh
      } = hh;
      return (0, Zk.jsxs)("button", {
        type: "button",
        className: RV()("NxLane", bh, {
          Warn: "warn" === vh,
          Danger: "danger" === vh
        }),
        onClick: Rh,
        children: [(0, Zk.jsxs)("span", {
          className: "NxLaneHead",
          children: [Bh, (0, Zk.jsx)("span", {
            className: "NxLaneLabel",
            children: xh
          })]
        }), (0, Zk.jsxs)("span", {
          className: "NxLaneNum",
          children: [Vh, kh && (0, Zk.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", kh]
          })]
        }), (0, Zk.jsx)("span", {
          className: "NxLaneNote",
          children: Oh
        }), void 0 !== Zh && (0, Zk.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Zh)) + "%"
          }
        })]
      })
    }

    function Jo(hh) {
      let {
        kind: bh,
        step: Bh,
        short: xh,
        planned: Vh
      } = hh;
      return (0, Zk.jsx)("i", {
        className: RV()("NxPipe", bh, `Step${Bh}`, {
          Short: xh,
          Planned: Vh
        }),
        "aria-hidden": "true"
      })
    }

    function So(hh) {
      let {
        max: bh,
        bands: Bh,
        ticks: xh,
        now: Vh,
        settle: kh,
        settleTone: Oh,
        onExplain: vh
      } = hh;
      const Zh = hh => Math.max(0, Math.min(bh, hh)) / bh * 100 + "%";
      let Rh = 0;
      return (0, Zk.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: vh,
        children: [(0, Zk.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Bh.map((hh => {
            const bh = {
              bottom: Zh(Rh),
              height: `calc(${Zh(hh.upTo)} - ${Zh(Rh)})`
            };
            return Rh = hh.upTo, (0, Zk.jsx)("i", {
              className: RV()("NxGaugeBand", hh.kind),
              style: bh
            }, hh.kind)
          })), null !== Vh && (0, Zk.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Zh(Vh)
            }
          }), void 0 !== kh && null !== kh && (0, Zk.jsx)("i", {
            className: RV()("NxGaugeSettle", {
              Bad: "bad" === Oh
            }),
            style: {
              bottom: Zh(kh)
            }
          })]
        }), (0, Zk.jsx)("span", {
          className: "NxGaugeTicks",
          children: xh.map((hh => (0, Zk.jsx)("small", {
            style: {
              bottom: Zh(hh)
            },
            children: hh
          }, hh)))
        })]
      })
    }

    function ao(hh) {
      const [bh, Bh] = (0, xh.useState)(null), [Vh, kh] = (0, xh.useState)((() => {
        try {
          return null === window.localStorage.getItem(hh)
        } catch {
          return !1
        }
      })), Oh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => () => {
        null !== Oh.current && clearTimeout(Oh.current)
      }), []);
      const vh = (0, xh.useCallback)((bh => {
          Bh(bh), kh(!1);
          try {
            window.localStorage.setItem(hh, "1")
          } catch {}
          null !== Oh.current && clearTimeout(Oh.current), Oh.current = setTimeout((() => {
            Oh.current = null, Bh(null)
          }), 5e3)
        }), [hh]),
        Zh = (0, xh.useCallback)(((bh, Bh) => {
          const xh = `${hh}:${bh}`;
          try {
            if (null !== window.localStorage.getItem(xh)) return;
            window.localStorage.setItem(xh, "1")
          } catch {
            return
          }
          vh(Bh)
        }), [vh, hh]);
      return {
        explained: bh,
        hinting: Vh,
        explain: vh,
        explainOnce: Zh
      }
    }

    function No(hh) {
      let {
        text: bh,
        tone: Bh,
        explained: xh
      } = hh;
      return (0, Zk.jsxs)("p", {
        className: RV()("NxStatus", null === xh ? Bh : "Explain"),
        "aria-live": "polite",
        children: [null !== xh && (0, Zk.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== xh && void 0 !== xh ? xh : bh]
      })
    }
    const go = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function Fo(hh, bh) {
      const Bh = Number(hh[bh]);
      return 1 === Bh || 2 === Bh || 3 === Bh ? Bh : 0
    }

    function so(hh) {
      return !!bZ("reactor", hh.baf2RxNeed) || void 0 !== hh.baf2RxLayout && hh.baf2RxNeed.some((hh => {
        let [bh, Bh] = hh;
        return Bh > 0 && go.includes(bh)
      }))
    }
    const qo = "buildAFactory2Game:";

    function zo(hh) {
      let {
        status: bh,
        store: Bh,
        busy: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)();
      return function(hh) {
        return 0 !== (hh.baf2RxFlags & Fh) && (!hh.baf2RxFormed || void 0 !== hh.baf2RxLayout)
      }(bh) ? (0, Zk.jsx)(OO.l, {
        disabled: !so(bh) || xh,
        onClick: () => {
          Bh.tap("fill", (() => {
            Bh.send("fill")
          }))
        },
        children: Vh(void 0 !== bh.baf2RxLayout ? `${qo}rxFillLayout` : `${qo}rxFill`)
      }) : null
    }

    function co(hh) {
      let {
        status: bh,
        store: Bh,
        readOnly: Vh,
        bare: kh = !1
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), vh = bh.baf2RxLayout, [Zh, Rh, nh] = bh.baf2RxDims, oh = (0, xh.useMemo)((() => {
        if (void 0 === vh) return 0;
        const hh = Uint8Array.from(vh, ((hh, bh) => Fo(vh, bh)));
        return Sv([Zh - 2, Rh - 2, nh - 2], hh).max
      }), [vh, Zh, Rh, nh]);
      return void 0 === vh ? null : (0, Zk.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!kh && (0, Zk.jsx)("span", {
          className: "Baf2RxHint",
          children: Oh(`${qo}rxLayoutLine`, {
            amount: ZZ(oh)
          })
        }), !Vh && (0, Zk.jsx)(OO.c, {
          onClick: () => {
            Bh.send("layout", 0)
          },
          children: Oh(`${qo}rxLayoutHide`)
        })]
      })
    }
    const Do = "buildAFactory2Game:",
      jo = {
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

    function eo(hh) {
      let {
        id: bh,
        title: Bh,
        body: xh,
        bodyParams: Vh,
        yes: kh,
        cancel: Oh,
        confirm: vh
      } = hh;
      const {
        t: Zh
      } = (0, TV.D)();
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": bh,
        children: [(0, Zk.jsx)("h3", {
          id: bh,
          children: Zh(Bh)
        }), (0, Zk.jsx)("p", {
          children: Zh(xh, Vh)
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, Zk.jsx)(OO.f, {
            onClick: Oh,
            children: Zh(`${Do}rxCancel`)
          }), (0, Zk.jsx)(OO.R, {
            onClick: vh,
            children: Zh(kh)
          })]
        })]
      })
    }

    function Go(hh) {
      const [bh, Bh] = (0, xh.useState)((() => hh.get()));
      return (0, xh.useEffect)((() => (Bh(hh.get()), hh.subscribe((() => {
        Bh(hh.get())
      })))), [hh]), bh
    }

    function yo(hh) {
      let {
        kind: bh,
        cap: Bh,
        busy: Vh = !1,
        whyNot: kh = null,
        apart: Oh
      } = hh;
      const {
        t: vh
      } = (0, TV.D)(), [Zh, Rh] = (0, xh.useState)(!1), nh = null !== kh, oh = (0, xh.useRef)(null);
      if ((0, xh.useEffect)((() => {
          nh && Rh(!1)
        }), [nh]), (0, xh.useLayoutEffect)((() => {
          var hh;
          const bh = null === (hh = oh.current) || void 0 === hh ? void 0 : hh.firstElementChild;
          nh ? null === bh || void 0 === bh || bh.setAttribute("aria-disabled", "true") : Vh || null === bh || void 0 === bh || bh.removeAttribute("aria-disabled")
        })), !Zh || nh) return (0, Zk.jsx)("span", {
        ref: oh,
        className: "Baf2RxApartWrap",
        children: (0, Zk.jsx)(OO.f, {
          disabled: Vh,
          className: RV()({
            Baf2RxNotYet: nh
          }),
          onClick: () => {
            kh ? kh() : Rh(!0)
          },
          children: vh(`${Do}rxApart`)
        })
      });
      const Wh = "battery" === bh,
        Th = void 0 === Bh ? `${Do}batApartConfirmBodyPlan` : `${Do}batApartConfirmBody`;
      return (0, Zk.jsx)(eo, {
        id: `baf2ApartTitle_${bh}`,
        title: Wh ? `${Do}batApartConfirmTitle` : `${Do}rxApartConfirmTitle`,
        body: Wh ? Th : `${Do}rxApartConfirmBody`,
        bodyParams: void 0 === Bh ? void 0 : {
          cap: Bh
        },
        yes: `${Do}rxApart`,
        cancel: () => {
          Rh(!1)
        },
        confirm: () => {
          Rh(!1), Oh()
        }
      })
    }

    function Po(hh) {
      let {
        mood: bh,
        big: Bh
      } = hh;
      const xh = jo[bh],
        Vh = [];
      return xh.rows.forEach(((hh, bh) => {
        for (let Bh = 0; Bh < hh.length; Bh++) "." !== hh[Bh] && Vh.push((0, Zk.jsx)("rect", {
          x: Bh + 1,
          y: bh + 1,
          width: 1,
          height: 1,
          fill: "w" === hh[Bh] ? "#8fd3ff" : xh.colour
        }, `${Bh},${bh}`))
      })), (0, Zk.jsxs)("svg", {
        className: RV()("Baf2RxFace", {
          Big: Bh,
          Alarm: "alarm" === bh
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, Zk.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, Zk.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), Vh]
      })
    }

    function ro(hh) {
      return xk(hh, "+").replace("+", "")
    }

    function Uo(hh) {
      let {
        kind: bh,
        dims: Bh,
        cap: xh,
        disabled: Vh,
        compact: kh,
        resize: Oh
      } = hh;
      const {
        t: vh
      } = (0, TV.D)(), {
        min: Zh,
        max: Rh
      } = dB(bh), nh = Math.min(xh, Rh), oh = [`${Do}rxWide`, `${Do}rxTall`, `${Do}rxDeep`], Wh = {
        w: String(Bh[0]),
        h: String(Bh[1]),
        d: String(Bh[2]),
        blocks: String(vZ(bh, Bh))
      };
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, Zk.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Bh.map(((hh, bh) => {
            const kh = xh => {
                const Vh = [Bh[0], Bh[1], Bh[2]];
                Vh[bh] = hh + xh, Oh(Vh)
              },
              Wh = hh >= nh;
            return (0, Zk.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, Zk.jsx)("button", {
                type: "button",
                "aria-label": vh(`${Do}rxSmaller`),
                disabled: Vh || hh <= Zh,
                onClick: () => {
                  kh(-1)
                },
                children: "\u2212"
              }), (0, Zk.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [hh, (0, Zk.jsx)("small", {
                  children: vh(oh[bh])
                })]
              }), (0, Zk.jsx)("button", {
                type: "button",
                "aria-label": vh(`${Do}rxBigger`),
                disabled: Vh || Wh,
                onClick: () => {
                  kh(1)
                },
                children: Wh && xh < Rh ? "\ud83d\udd12" : "+"
              })]
            }, oh[bh])
          }))
        }), !kh && (0, Zk.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === bh ? vh(`${Do}rxSizeLine`, {
            ...Wh,
            water: String(OZ(Bh))
          }) : vh(`${Do}batSizeLine`, Wh)
        })]
      })
    }

    function Ao(hh) {
      let {
        on: bh,
        label: Bh,
        disabled: xh,
        locked: Vh,
        pending: kh,
        toggle: Oh
      } = hh;
      return (0, Zk.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": bh,
        disabled: xh,
        "aria-disabled": Vh || void 0,
        className: RV()("Baf2RxSwitch", {
          On: bh,
          Locked: Vh,
          Pending: kh
        }),
        onClick: Oh,
        children: [(0, Zk.jsx)("span", {
          className: "Baf2RxKnob"
        }), Bh]
      })
    }
    const Mo = "buildAFactory2Game:",
      Eo = .95;

    function uo(hh, bh) {
      return 0 !== (hh.baf2RxFlags & bh)
    }

    function hW(hh) {
      return "cryo" === hh ? kb.j : kb.m
    }

    function bW(hh) {
      var bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh;
      return hh.baf2RxCryo ? {
        DW: "cryo",
        usePerS: null !== (Vh = hh.baf2RxCryoUse) && void 0 !== Vh ? Vh : 0,
        needPerS: null !== (kh = hh.baf2RxCryoNeed) && void 0 !== kh ? kh : 0,
        inPerS: null !== (Oh = hh.baf2RxCryoIn) && void 0 !== Oh ? Oh : 0,
        stored: null !== (vh = hh.baf2RxCryoStored) && void 0 !== vh ? vh : 0,
        makersShort: null !== (Zh = hh.baf2RxMixersShort) && void 0 !== Zh ? Zh : 0,
        waterBeside: null !== (Rh = hh.baf2RxWaterUse) && void 0 !== Rh ? Rh : 0,
        pct: hh.baf2RxWater
      } : {
        DW: "water",
        usePerS: null !== (bh = hh.baf2RxWaterUse) && void 0 !== bh ? bh : 0,
        needPerS: null !== (Bh = hh.baf2RxWaterNeed) && void 0 !== Bh ? Bh : 0,
        inPerS: hh.baf2RxWaterIn,
        stored: hh.baf2RxWaterStored,
        makersShort: null !== (xh = hh.baf2RxCondensersShort) && void 0 !== xh ? xh : 0,
        waterBeside: 0,
        pct: hh.baf2RxWater
      }
    }

    function BW(hh) {
      const bh = "running" === hh.baf2RxState || "idle" === hh.baf2RxState;
      return hh.baf2RxFormed && hh.baf2RxTarget !== hh.baf2RxThrottle && bh ? xW(hh, hh.baf2RxTarget) : null
    }

    function xW(hh, bh) {
      const [Bh, xh, Vh, , , , kh, , Oh] = hh.baf2RxStats, vh = uo(hh, Nh), Zh = bW(hh), Rh = Zh.pct / 100, {
        gen: nh,
        out: oh,
        load: Wh
      } = function(hh, bh, Bh, xh) {
        const Vh = Bh ? Yv : 1,
          kh = Math.min(hh.fuelHeat * Vh * Math.max(0, Math.min(1, bh)), hh.size * Vh);
        return {
          gen: kh,
          out: kh,
          load: ev(kh, hh.cooling, xh)
        }
      }({
        fuelHeat: Bh,
        cooling: xh,
        size: Vh
      }, bh / 100, vh, Rh), Th = yv(kh || Jv(...hh.baf2RxDims)), Hh = hh.baf2RxHeat, th = Math.abs(Wh - Hh), fh = function(hh, bh, Bh, xh) {
        let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kb.m;
        const kh = Bh ? Yv : 1,
          Oh = Math.min(hh.fuelHeat * kh * bh / 100, hh.size * kh),
          vh = Oh,
          Zh = hh.fuelHeat * kh,
          Rh = hh.cooling * jv(xh.pct / 100),
          nh = Zh > 0 && Rh < hh.size * kh ? Math.floor(100 * Rh / Zh) : 100,
          oh = Oh * Vh - xh.inPerS;
        return {
          out: vh,
          hotAbove: nh >= 100 ? null : Math.max(0, nh),
          waterSecs: xh.pct >= 100 && oh > 1e-6 ? Math.max(0, xh.stored) / oh : null
        }
      }({
        fuelHeat: Bh,
        cooling: xh,
        size: Vh
      }, bh, vh, {
        pct: Zh.pct,
        inPerS: Zh.inPerS,
        stored: Zh.stored
      }, hW(Zh.DW));
      return {
        pct: bh,
        out: oh,
        coolPerS: nh * hW(Zh.DW),
        pelletsPerMin: Oh > 0 ? oh / Oh * 60 : 0,
        settle: Wh,
        settleS: th > 2 ? Th * Math.log(th / 2) : 0,
        overheatS: Wh > 100 && Hh < 100 ? Th * Math.log((Wh - Hh) / (Wh - 100)) : null,
        hotAbove: fh.hotAbove,
        coolantSecs: fh.waterSecs
      }
    }

    function VW(hh) {
      return hh.baf2RxThrottle <= 0 && "running" !== hh.baf2RxState ? 0 : xW(hh, hh.baf2RxTarget).pelletsPerMin / 60
    }

    function kW(hh, bh) {
      if (hh <= 0 || bh <= 0) return 0;
      const Bh = hh / bh;
      return Bh < .25 ? 1 : Bh < .5 ? 2 : Bh < .8 ? 3 : 4
    }

    function OW(hh, bh) {
      const Bh = {};
      for (const [xh, Vh] of Object.entries(bh.params)) Bh[xh] = "time" === xh ? Ok(hh, Vh) : "amount" === xh ? ZZ(Vh) : String(Math.round(Vh));
      return hh(bh.key, Bh)
    }

    function vW(hh, bh) {
      return {
        key: `${Mo}${hh}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: bh
      }
    }

    function ZW(hh) {
      var bh;
      const Bh = uo(hh, Nh),
        xh = "running" === hh.baf2RxState,
        Vh = Av(hh),
        kh = hh.baf2RxHeat;
      var Oh;
      if (xh && kh > Cv) return {
        key: null !== (Oh = Vh.fix) && void 0 !== Oh ? Oh : `${Mo}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const vh = xh ? xW(hh, hh.baf2RxTarget).coolantSecs : null,
        Zh = "cryo" === bW(hh).DW;
      if (null !== vh && vh >= 1 && vh <= 30) return vW(Zh ? "rxWarnCryo" : "rxWarnWater", "bad");
      const Rh = dv(Jv(...hh.baf2RxDims)).waste,
        nh = xh ? BZ(hh, Rh, VW(hh)).fullInS : null;
      if (null !== nh && nh <= 120 && hh.baf2RxWaste >= .5 * Rh) return vW("rxWarnWaste", "warn");
      if (null !== vh && vh >= 1) return vW(Zh ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: vh
      });
      const oh = "noWater" === hh.baf2RxState && kh > Cv;
      if (hh.baf2RxDamage >= 1 && !oh) return vW("rxDamagedHeals", "warn", {
        pct: hh.baf2RxDamage
      });
      if (hh.baf2RxCryoCut) return vW("rxFix_cryoCut", "warn");
      const Wh = bW(hh);
      if ("noWater" === hh.baf2RxState && "cryo" === Wh.DW) return vW("noWater" === hh.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const Th = Vh.fix === `${Mo}rxFix_scramCool` || "idle" === hh.baf2RxState && hh.baf2RxTarget <= 0;
      if (Th && hh.baf2RxFuel <= 0) return vW("rxFix_noFuel", "warn");
      if (Th && hh.baf2RxWaterIn <= 0 && (null !== (bh = hh.baf2RxCryoIn) && void 0 !== bh ? bh : 0) <= 0) return vW("rxFix_noWater", "warn");
      const Hh = Vh.fix === `${Mo}rxFix_scramCool` ? Ev(hh) : null;
      if (null !== Hh) return {
        key: Hh.key,
        params: {
          amount: Hh.amount
        },
        tone: "info"
      };
      if ("running" !== hh.baf2RxState && "idle" !== hh.baf2RxState && null !== Vh.fix) return {
        key: Vh.fix,
        params: {},
        tone: "scram" === hh.baf2RxState ? "info" : oh ? "bad" : "warn"
      };
      var th;
      if ("idle" === hh.baf2RxState && hh.baf2RxTarget <= 0) return {
        key: null !== (th = Vh.fix) && void 0 !== th ? th : `${Mo}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const fh = hh.baf2RxCryoStarved;
      if ("cryo" === Wh.DW && fh && Wh.needPerS > 0 && Wh.usePerS < Eo * Wh.needPerS) return vW("noWater" === fh ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const Xh = "cryo" === Wh.DW,
        Kh = Wh.needPerS > 0 && Wh.usePerS < Eo * Wh.needPerS;
      if (Xh ? Kh || Wh.makersShort > 0 && Wh.pct < 100 : Wh.pct < 100) {
        const bh = Xh && Kh ? Math.floor(100 * Wh.usePerS / Wh.needPerS) : Math.min(100, Wh.pct);
        if (Wh.makersShort > 0) {
          return vW(`${Xh?"rxCryoShortLine":"rxWaterShortLine"}${1===Wh.makersShort?"One":""}${!Xh&&hh.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: bh,
            count: Wh.makersShort
          })
        }
        return vW(Xh ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: bh
        })
      }
      const mh = function(hh) {
        const [bh, Bh, xh] = hh.baf2RxStats, Vh = bW(hh), kh = Gv({
          fuelHeat: bh,
          cooling: Bh,
          size: xh
        }, "cryo" === Vh.DW ? kb.e : 1, !0);
        return Math.max(0, kh * hW(Vh.DW) - Vh.inPerS)
      }(hh);
      if (Bh && mh > 0) return vW("cryo" === Wh.DW ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(mh)
      });
      if (kh >= cv) return vW("rxHotLine", "warn");
      const wh = xW(hh, hh.baf2RxTarget);
      var lh;
      if (null !== wh.overheatS) return vW("rxWillOverheat", "bad", {
        pct: hh.baf2RxTarget,
        time: wh.overheatS,
        safe: null !== (lh = wh.hotAbove) && void 0 !== lh ? lh : 100
      });
      if (Math.abs(wh.settle - kh) >= 3) return vW("rxSettling", "info", {
        pct: hh.baf2RxTarget,
        heat: Math.round(wh.settle),
        time: wh.settleS
      });
      const Ch = Ev(hh);
      if (null !== Ch) return {
        key: Ch.key,
        params: {
          amount: Ch.amount
        },
        tone: "info"
      };
      const ih = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== bh && ("running" !== bh || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === hh.rods ? `${Pv}rxLimitNoRods` : `${Pv}rxLimit_${zv(hh)}`
      }({
        rods: hh.baf2RxStats[3],
        ...Mv(hh)
      }, hh.baf2RxState, hh.baf2RxOut >= Eo * hh.baf2RxMaxNow, !1);
      if (ih === `${Mo}rxLimit_size`) {
        const [bh, , Bh, xh] = hh.baf2RxStats, Vh = xh > 0 && bh > 0 ? Math.ceil(Bh / (bh / xh) - 1e-9) : xh, kh = hh.baf2RxDims.every((hh => hh >= dB("reactor").max));
        if (Vh < xh) return vW(kh ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: Vh,
          have: xh
        });
        if (kh) return vW("rxLimit_sizeMax", "info")
      }
      return null !== ih ? {
        key: ih,
        params: {},
        tone: "info"
      } : vW("rxSteady", "ok", {
        pct: hh.baf2RxTarget
      })
    }

    function RW(hh) {
      var bh;
      if (hh.melted) return vW("rxMeltedBody", "bad");
      if (-1 === hh.bad) return vW("rxFix_noRoom", "warn");
      if (hh.bad > 0) return vW(1 === hh.bad ? "rxBadOne" : "rxBad", "warn", {
        count: hh.bad
      });
      if (hh.left > 0) {
        const bh = 1 === hh.left ? "One" : "";
        return vW(hh.canFill ? `rxPlanLeft${bh}` : `rxPlanLeftNoFill${bh}`, "info", {
          count: hh.left
        })
      }
      if (0 === hh.rods) return vW("rxLimitNoRods", "warn");
      const Bh = null !== (bh = hh.idle) && void 0 !== bh ? bh : 0;
      return Bh > 0 ? vW(1 === Bh ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Bh
      }) : vW("rxPlanReady", "ok")
    }

    function nW(hh) {
      return Math.floor(Math.max(0, hh[1] - 1) / 2)
    }

    function oW(hh) {
      if (hh >= Nv && hh < gv) {
        const bh = hh - Nv;
        return {
          key: 0 === bh ? `${Mo}rxWhy_rodAlone` : 1 === bh ? `${Mo}rxWhy_rodOne` : `${Mo}rxWhy_rod`,
          params: {
            count: String(bh),
            heat: String(Hv * (1 + tv * bh))
          }
        }
      }
      return hh === gv ? {
        key: `${Mo}rxWhy_channel`,
        params: {
          amount: String(Xv)
        }
      } : hh === Fv ? {
        key: `${Mo}rxWhy_deadChannel`,
        params: {}
      } : hh === sv ? {
        key: `${Mo}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Mo}rxWhy_core`,
        params: {}
      }
    }
    const WW = "buildAFactory2Game:";

    function TW(hh, bh) {
      return 0 !== (hh.baf2RxFlags & bh)
    }

    function HW(hh) {
      let {
        status: bh,
        pending: Bh,
        store: xh,
        explain: Vh
      } = hh;
      const {
        t: kh
      } = (0, TV.D)(), Oh = TW(bh, ah), vh = bh.baf2RxTarget, Zh = bh.baf2RxThrottle, Rh = function(hh) {
        return {
          press: () => {
            hh.throttlePress()
          },
          drag: bh => {
            hh.throttleDrag(bh)
          },
          release: () => {
            hh.throttleRelease()
          }
        }
      }(xh), nh = null === (oh = xW(bh, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, oh - 10),
        red: oh
      };
      var oh;
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2RxThrottle", {
          Off: Oh
        }),
        "data-click-sound": Oh ? "on" : void 0,
        onClick: () => {
          Oh && Vh(`${WW}rxWhy_startFirst`)
        },
        children: [(0, Zk.jsx)("span", {
          className: "HideNarrow",
          children: kh(`${WW}rxThrottle`)
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, Zk.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: vh,
            disabled: Oh,
            style: Oh ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": kh(`${WW}rxThrottle`),
            onPointerDown: () => {
              Rh.press();
              const hh = () => {
                window.removeEventListener("pointerup", hh), window.removeEventListener("pointercancel", hh), Rh.release()
              };
              window.addEventListener("pointerup", hh), window.addEventListener("pointercancel", hh)
            },
            onKeyUp: Rh.release,
            onChange: hh => {
              Rh.drag(Number(hh.target.value))
            }
          }), (0, Zk.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${nh.amber}%, #ffb020 ${nh.amber}% ${nh.red}%, #ff3b30 ${nh.red}%)`
            },
            "aria-hidden": "true"
          }), (0, Zk.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Zh}% + ${8*(1-Zh/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, Zk.jsxs)("b", {
          children: [`${vh}%`, (0, Zk.jsx)("i", {
            className: RV()("Baf2RxPendingDot", {
              On: Bh
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function tW(hh) {
      let {
        status: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), xh = xW(bh, bh.baf2RxTarget), Vh = bW(bh).DW, kh = Bh("cryo" === Vh ? `${WW}rxRateCryo` : `${WW}rxRateWater`, {
        rate: ro(xh.coolPerS)
      }), Oh = Bh(`${WW}rxChain`, {
        pct: String(bh.baf2RxTarget),
        out: ZZ(xh.out),
        heat: String(Math.round(xh.settle)),
        coolant: kh
      }), vh = null !== xh.coolantSecs ? xh.coolantSecs >= 1 ? Bh("cryo" === Vh ? `${WW}rxThrottleCryoOut` : `${WW}rxThrottleWaterOut`, {
        time: Ok(Bh, xh.coolantSecs)
      }) : Bh("cryo" === Vh ? `${WW}rxThrottleCryoDry` : `${WW}rxThrottleWaterDry`) : null;
      return (0, Zk.jsxs)("p", {
        className: "Baf2RxChain",
        children: [Oh, null !== vh ? (0, Zk.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", vh]
        }) : (0, Zk.jsxs)("span", {
          children: [" \xb7 ", Bh(`${WW}rxChainPellets`, {
            amount: RZ(xh.pelletsPerMin)
          })]
        })]
      })
    }

    function fW(hh) {
      let {
        view: bh,
        store: Bh,
        explain: Vh,
        explainOnce: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), {
        status: vh
      } = bh, [Zh, Rh] = (0, xh.useState)(!1), nh = TW(vh, ah), Wh = TW(vh, Nh), Th = !TW(vh, sh), Hh = vh.baf2RxHeat > 100;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, Zk.jsx)(HW, {
            status: vh,
            pending: bh.throttlePending,
            store: Bh,
            explain: Vh
          }), (0, Zk.jsx)(Ao, {
            on: Wh,
            label: Wh ? Oh(`${WW}rxOdLeft`, {
              time: Ok(Oh, vh.baf2RxOdLeft)
            }) : Oh(`${WW}rxOverdrive`),
            locked: Th,
            pending: 0 !== (bh.pendingFlags & Nh),
            toggle: () => {
              Th ? Vh(`${WW}rxOverdriveTier`, {
                amount: String(oh(13))
              }) : Wh ? Bh.setFlag(Nh, !1) : bh.odConfirmed ? Bh.setFlag(Nh, !0) : Rh(!0)
            }
          }), nh || bh.startGuard ? (0, Zk.jsx)(OO.r, {
            disabled: bh.busy.has("start") || bh.startGuard,
            onClick: () => {
              Bh.tap("start", (() => {
                Bh.setFlag(ah, !1)
              }))
            },
            children: Oh(bh.startGuard ? `${WW}rxStarting` : `${WW}rxStart`)
          }) : (0, Zk.jsx)("span", {
            className: RV()("Baf2RxScram", {
              Pulse: Hh
            }),
            children: (0, Zk.jsx)(OO.R, {
              onClick: () => {
                Bh.shutDown()
              },
              children: Oh(`${WW}rxScram`)
            })
          })]
        }), (0, Zk.jsx)(tW, {
          status: vh
        }), Zh && (0, Zk.jsx)(eo, {
          id: "baf2RxOdTitle",
          title: `${WW}rxOdConfirmTitle`,
          body: `${WW}rxOdConfirmBody`,
          yes: `${WW}rxOdConfirm`,
          cancel: () => {
            Rh(!1)
          },
          confirm: () => {
            Rh(!1), Bh.tap("odConfirm", (() => {
              Bh.confirmOverdrive(), Bh.setFlag(Nh, !0)
            })), kh(`${WW}rxWhy_overdrive`)
          }
        })]
      })
    }

    function XW(hh) {
      let {
        view: bh,
        store: Bh,
        keepSize: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), {
        status: kh
      } = bh;
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, Zk.jsx)(Uo, {
          kind: "reactor",
          dims: bh.dims,
          cap: kh.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: hh => {
            Bh.resize(hh)
          }
        }), xh ? (0, Zk.jsx)(OO.f, {
          onClick: xh,
          children: Vh(`${WW}rxKeepSize`)
        }) : (0, Zk.jsxs)(Zk.Fragment, {
          children: [(0, Zk.jsx)(Ao, {
            on: bh.guide,
            label: Vh(`${WW}rxGuide`),
            toggle: () => {
              Bh.toggleGuide()
            }
          }), TW(kh, zh) && (0, Zk.jsx)(Ao, {
            on: bh.starter,
            label: Vh(`${WW}rxStarter`),
            toggle: () => {
              Bh.toggleStarter()
            }
          }), (0, Zk.jsx)(zo, {
            status: kh,
            store: Bh,
            busy: bh.busy.has("fill")
          })]
        })]
      })
    }

    function KW(hh) {
      let {
        need: bh,
        kind: Bh = "reactor",
        explain: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), kh = bh.length <= 3, Oh = bh.reduce(((hh, bh) => {
        let [, Bh] = bh;
        return hh + Bh
      }), 0);
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2RxParts", {
          Compact: !kh
        }),
        "data-click-sound": "on",
        onClick: () => {
          xh("battery" === Bh ? `${WW}batWhy_store` : `${WW}rxShellHint`)
        },
        children: [Oh > 0 && (0, Zk.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === Oh ? Vh(`${WW}rxBlocksOne`) : Vh(`${WW}rxBlocks`, {
            blocks: String(Oh)
          })
        }), 0 === bh.length ? (0, Zk.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: Vh("battery" === Bh ? `${WW}batPartsDone` : `${WW}rxShellDone`)
        }) : hZ(bh).map((hh => {
          let [bh, Bh, xh] = hh;
          const Oh = function(hh) {
            const bh = kZ[hh];
            if (void 0 === bh) return null;
            const [Bh, xh, Vh] = xZ[bh].colour.map((hh => Math.round(255 * hh)));
            return `rgb(${Bh}, ${xh}, ${Vh})`
          }(bh);
          return (0, Zk.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, jV.e)(Vh, bh),
            children: [(0, Zk.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === Oh ? {
                visibility: "hidden"
              } : {
                background: Oh
              },
              title: Vh(`${WW}rxShopGhost`)
            }), (0, Zk.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, Zk.jsx)(tV.e, {
                itemName: bh,
                amount: 0
              })
            }), (0, Zk.jsx)("span", {
              className: "Baf2RxChipName",
              children: kh ? `${Bh} ${vh=(0,jV.e)(Vh,bh),vh.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Bh
            }), xh >= Bh ? (0, Zk.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, Zk.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: kh ? Vh(`${WW}rxShopShort`, {
                count: String(Bh - xh)
              }) : "\u2212" + (Bh - xh)
            })]
          }, bh);
          var vh
        }))]
      })
    }
    const mW = "buildAFactory2Game:";

    function wW(hh) {
      var bh, Bh, Vh, kh, Oh, vh, Zh;
      let {
        store: Rh,
        close: nh
      } = hh;
      const {
        t: oh
      } = (0, TV.D)(), Wh = KO(), Th = Go(Rh), {
        explained: Hh,
        explain: th
      } = ao("baf2RxExplained"), fh = (0, xh.useCallback)(((hh, bh) => {
        th(oh(hh, bh))
      }), [th, oh]), Xh = null === Th || void 0 === Th ? void 0 : Th.status, Kh = !0 === (null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatReadOnly), mh = hh => {
        Xh && Wh.send(Jh, Sh(Xh.baf2BatAt, hh))
      }, [wh, lh, Ch] = null !== (bh = null === Th || void 0 === Th ? void 0 : Th.dims) && void 0 !== bh ? bh : [0, 0, 0], ih = ZZ(null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.capacity) && void 0 !== Bh ? Bh : 0), Yh = !0 === (null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatFormed), Qh = null !== (Vh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatStored) && void 0 !== Vh ? Vh : 0, Lh = Math.max(1, null !== (kh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatIslandCap) && void 0 !== kh ? kh : 1), ph = Math.min(100, 100 * Qh / Lh), dh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatNetPerS, Ih = function(hh, bh, Bh) {
        return Bh > 0 && bh >= Bh ? "full" : void 0 !== hh && hh >= .05 ? "charging" : void 0 !== hh && hh <= -.05 && bh > 0 ? "draining" : "steady"
      }(dh, Qh, null !== (Oh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatIslandCap) && void 0 !== Oh ? Oh : 0), ah = null !== (vh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatMadePerS) && void 0 !== vh ? vh : 0, Nh = null !== (Zh = null === Xh || void 0 === Xh ? void 0 : Xh.baf2BatUsedPerS) && void 0 !== Zh ? Zh : 0;
      let gh, Fh = {},
        sh = "info";
      if (Xh)
        if (Yh) "charging" === Ih ? (gh = `${mW}batLine_charging`, Fh = {
          time: Ok(oh, (Lh - Qh) / Math.max(.05, null !== dh && void 0 !== dh ? dh : 0))
        }, sh = "ok") : "draining" === Ih ? (gh = `${mW}batLine_draining`, Fh = {
          time: Ok(oh, Qh / Math.max(.05, -(null !== dh && void 0 !== dh ? dh : 0)))
        }, sh = "warn") : gh = "full" === Ih ? `${mW}batLine_full` : Qh <= 0 && Nh > 0 ? `${mW}batLine_empty` : `${mW}batLine_steady`;
        else {
          var qh;
          const hh = RW({
            left: Xh.baf2BatNeed.reduce(((hh, bh) => {
              let [, Bh] = bh;
              return hh + Bh
            }), 0),
            bad: Xh.baf2BatBad,
            rods: 1,
            canFill: !0 === Xh.baf2BatCanFill,
            melted: !1
          });
          gh = hh.key, Fh = {
            count: String(null !== (qh = hh.params.count) && void 0 !== qh ? qh : 0)
          }, sh = hh.tone
        }
      else gh = `${mW}batLine_steady`;
      const zh = Math.max(ah, Nh, 1);
      return (0, Zk.jsx)(kO.c, {
        close: nh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Zk.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, Zk.jsx)(tV.e, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, Zk.jsxs)("div", {
                children: [(0, Zk.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: oh(`${mW}batTitle`)
                }), Xh && (0, Zk.jsxs)("p", {
                  className: RV()("Baf2RxSubtitle", {
                    good: Yh && "charging" === Ih,
                    warn: Yh && "draining" === Ih
                  }),
                  children: [wh, "\xd7", lh, "\xd7", Ch, " \xb7 ", oh(Yh ? `${mW}batState_${Ih}` : `${mW}rxSubPlanShort`)]
                })]
              })]
            }), (0, Zk.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Xh && !Kh && (0, Zk.jsx)(yo, {
                kind: "battery",
                cap: Yh ? ih : void 0,
                busy: null === Th || void 0 === Th ? void 0 : Th.busy.has("apart"),
                apart: () => {
                  Rh.tap("apart", (() => {
                    mh("apart")
                  }))
                }
              }), (0, Zk.jsx)(OO.j, {
                onClick: nh
              })]
            })]
          }), Th && Xh && (0, Zk.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, Zk.jsxs)("div", {
              className: RV()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Yh
              }),
              children: [(0, Zk.jsx)(Io, {
                kind: "Power",
                label: oh(`${mW}batMade`),
                number: Yh ? `\u26a1 ${ZZ(ah)}/s` : "\u2014",
                note: oh(`${mW}batMadeNote`),
                share: Yh ? ah / zh : void 0,
                onExplain: () => {
                  fh(`${mW}batWhy_made`)
                }
              }), (0, Zk.jsx)(Jo, {
                kind: "Power",
                step: Yh ? kW(ah, zh) : 0,
                planned: !Yh
              }), (0, Zk.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                "data-click-sound": "on",
                onClick: () => {
                  fh(`${mW}batWhy_store`)
                },
                children: [(0, Zk.jsx)(So, {
                  max: 100,
                  bands: [{
                    upTo: Yh ? ph : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, Zk.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, Zk.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Yh ? oh(`${mW}batStoredOf`, {
                      amount: ZZ(Qh),
                      cap: ZZ(Xh.baf2BatIslandCap)
                    }) : oh(`${mW}batWillHold`, {
                      cap: ih
                    })
                  }), (0, Zk.jsx)("span", {
                    children: oh(`${mW}batAdds`, {
                      cap: ih
                    })
                  }), Yh && (0, Zk.jsx)("small", {
                    children: oh(`${mW}batBreakNote`, {
                      cap: ih
                    })
                  })]
                })]
              }), (0, Zk.jsx)(Jo, {
                kind: "Power",
                step: Yh ? kW(Nh, zh) : 0,
                planned: !Yh
              }), (0, Zk.jsx)(Io, {
                kind: "Power",
                label: oh(`${mW}batUsed`),
                number: Yh ? `\u26a1 ${ZZ(Nh)}/s` : "\u2014",
                note: oh(`${mW}batUsedNote`),
                share: Yh ? Nh / zh : void 0,
                onExplain: () => {
                  fh(`${mW}batWhy_used`)
                }
              })]
            }), (0, Zk.jsx)(No, {
              text: oh(gh, Fh),
              tone: sh,
              explained: Hh
            }), Kh ? (0, Zk.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: oh(`${mW}rxNotYours`)
            }) : !Yh && (0, Zk.jsxs)(Zk.Fragment, {
              children: [(0, Zk.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, Zk.jsx)(Uo, {
                  kind: "battery",
                  dims: Th.dims,
                  cap: Xh.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: hh => {
                    Rh.resize(hh)
                  }
                }), (0, Zk.jsx)(Ao, {
                  on: Th.guide,
                  label: oh(`${mW}rxGuide`),
                  toggle: () => {
                    Rh.toggleGuide()
                  }
                }), Xh.baf2BatCanFill && (0, Zk.jsx)(OO.l, {
                  disabled: !bZ("battery", Xh.baf2BatNeed) || Th.busy.has("fill"),
                  onClick: () => {
                    Rh.tap("fill", (() => {
                      mh("fill")
                    }))
                  },
                  children: oh(`${mW}rxFill`)
                })]
              }), (0, Zk.jsx)(KW, {
                need: Xh.baf2BatNeed,
                kind: "battery",
                explain: fh
              })]
            })]
          })]
        })
      })
    }
    const lW = "buildAFactory2Game:",
      CW = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function iW(hh, bh) {
      return hh === av ? null : bh ? "#4a4440" : hh < gv ? CW[hh - Nv] : hh === gv ? "#3fd0f0" : hh === Fv ? "#2c3e4c" : "#55585e"
    }

    function YW(hh) {
      let {
        inner: bh,
        looks: Bh,
        layer: xh,
        setLayer: Vh,
        glow: kh,
        melted: Oh,
        explain: vh
      } = hh;
      const {
        t: Zh
      } = (0, TV.D)(), [Rh, nh, oh] = bh, Wh = Math.max(0, Math.min(nh - 1, xh)), Th = [];
      for (let th = 0; th < oh; th++)
        for (let hh = 0; hh < Rh; hh++) {
          var Hh;
          const bh = null !== (Hh = Bh[(Wh * oh + th) * Rh + hh]) && void 0 !== Hh ? Hh : av,
            xh = iW(bh, Oh),
            Vh = bh >= Nv && bh < gv;
          Th.push(null === xh ? (0, Zk.jsx)("circle", {
            cx: hh + .5,
            cy: th + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${hh},${th}`) : (0, Zk.jsx)("rect", {
            x: hh + .06,
            y: th + .06,
            width: .88,
            height: .88,
            fill: xh,
            opacity: Vh && !Oh ? .5 + .5 * kh : 1,
            "data-click-sound": "on",
            onClick: hh => {
              hh.stopPropagation();
              const Bh = oW(bh);
              vh(Bh.key, Bh.params)
            }
          }, `${hh},${th}`))
        }
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, Zk.jsx)("svg", {
          className: RV()("Baf2RxMapGrid", {
            Melted: Oh
          }),
          "data-click-sound": "on",
          viewBox: `0 0 ${Math.max(1,Rh)} ${Math.max(1,oh)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Zh(`${lW}rxWhy_core`),
          onClick: () => {
            vh(`${lW}rxWhy_core`, {})
          },
          children: Th
        }), nh > 1 && (0, Zk.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, Zk.jsx)("button", {
            type: "button",
            "aria-label": Zh(`${lW}rxLayerDown`),
            disabled: Wh <= 0,
            onClick: () => {
              Vh(Wh - 1)
            },
            children: "\u25bc"
          }), (0, Zk.jsxs)("span", {
            children: [(0, Zk.jsx)("span", {
              className: "HideNarrow",
              children: Zh(`${lW}rxLayer`, {
                n: String(Wh + 1),
                of: String(nh)
              })
            }), (0, Zk.jsx)("span", {
              className: "ShowNarrow",
              children: Zh(`${lW}rxLayerShort`, {
                n: String(Wh + 1),
                of: String(nh)
              })
            })]
          }), (0, Zk.jsx)("button", {
            type: "button",
            "aria-label": Zh(`${lW}rxLayerUp`),
            disabled: Wh >= nh - 1,
            onClick: () => {
              Vh(Wh + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const QW = "buildAFactory2Game:",
      LW = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: iv,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: Uv,
        kind: "red"
      }],
      pW = [50, iv, 100];

    function dW(hh) {
      let {
        stats: bh,
        t: Bh,
        explain: xh
      } = hh;
      const Vh = zv(bh),
        kh = Math.max(1, bh.fuelHeat, bh.cooling, bh.size),
        Oh = [
          ["fuel", `${QW}rxBarRods`, bh.fuelHeat],
          ["cooling", `${QW}rxBarCooling`, bh.cooling],
          ["size", `${QW}rxBarSize`, bh.size]
        ];
      return (0, Zk.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          xh(`${QW}rxWhy_bars`)
        },
        children: [(0, Zk.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Bh(`${QW}rxMost`, {
            amount: ZZ(Math.min(bh.fuelHeat, bh.cooling, bh.size))
          })
        }), (0, Zk.jsx)("span", {
          className: "Baf2RxMostBars",
          children: Oh.map((hh => {
            let [bh, xh, Oh] = hh;
            return (0, Zk.jsxs)("span", {
              className: RV()("Baf2RxMostBar", bh, {
                Low: bh === Vh
              }),
              children: [(0, Zk.jsx)("small", {
                children: Bh(xh)
              }), (0, Zk.jsx)("i", {
                children: (0, Zk.jsx)("b", {
                  style: {
                    width: 100 * Oh / kh + "%"
                  }
                })
              })]
            }, bh)
          }))
        })]
      })
    }

    function IW(hh) {
      var bh;
      let {
        view: Bh,
        heat: Vh,
        settle: kh,
        settleLine: Oh,
        settleBad: vh,
        explain: Zh
      } = hh;
      const {
        t: Rh
      } = (0, TV.D)(), {
        status: nh
      } = Bh, oh = nh.baf2RxAt.join(","), [Wh, Th] = (0, xh.useState)((() => nW(Bh.inner)));
      (0, xh.useEffect)((() => {
        Th(nW(Bh.inner))
      }), [oh, Bh.inner[1]]);
      const Hh = null !== (bh = Bh.plan) && void 0 !== bh ? bh : Mv(nh),
        th = Bh.plan ? Bh.plan.powerPerUnit : nh.baf2RxStats[8],
        fh = null === Vh ? null : "alarm" === (Xh = rv(nh)) ? "red" : "hot" === Xh ? "hot" : "warm" === Xh ? "warm" : "cold";
      var Xh;
      const Kh = !nh.baf2RxFormed && function(hh, bh) {
          return 0 !== (hh.baf2RxFlags & bh)
        }(nh, gh),
        mh = nh.baf2RxDamage,
        wh = nh.baf2RxDamageTrend;
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2RxCore", null !== fh && void 0 !== fh ? fh : "plan"),
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, Zk.jsx)(YW, {
            inner: Bh.inner,
            looks: Bh.looks,
            layer: Wh,
            setLayer: Th,
            glow: nh.baf2RxFormed ? nh.baf2RxThrottle / 100 : 1,
            melted: Kh,
            explain: Zh
          }), (0, Zk.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Zh(`${QW}rxWhy_heat`)
            },
            children: [null !== Vh ? (0, Zk.jsxs)(Zk.Fragment, {
              children: [(0, Zk.jsx)("b", {
                children: Rh(`${QW}rxHeatPct`, {
                  pct: String(Vh)
                })
              }), (0, Zk.jsx)("span", {
                className: RV()("Baf2RxBand", fh),
                children: Rh(`${QW}rxBand_${fh}`)
              })]
            }) : (0, Zk.jsx)("b", {
              children: Rh(`${QW}rxHeat`)
            }), null !== Oh && (0, Zk.jsx)("span", {
              className: RV()("Baf2RxSettle", {
                Bad: vh
              }),
              children: Oh
            }), mh >= 1 && (0, Zk.jsxs)("span", {
              className: RV()("Baf2RxDamage", wh),
              children: [Rh(`${QW}rxDamageLine`, {
                pct: String(mh)
              }), " \xb7 ", Rh(`${QW}rxDamage_${wh}`), (0, Zk.jsx)("i", {
                children: (0, Zk.jsx)("b", {
                  style: {
                    width: `${Math.min(100,mh)}%`
                  }
                })
              })]
            })]
          }), (0, Zk.jsx)(So, {
            max: Uv,
            bands: LW,
            ticks: pW,
            now: Vh,
            settle: kh,
            settleTone: vh ? "bad" : null,
            onExplain: () => {
              Zh(`${QW}rxWhy_heat`)
            }
          })]
        }), (0, Zk.jsx)(dW, {
          stats: Hh,
          t: Rh,
          explain: Zh
        }), th > 0 && (0, Zk.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Zh(`${QW}rxWhy_perPellet`)
          },
          children: Rh(`${QW}rxPerPellet`, {
            amount: ZZ(th)
          })
        })]
      })
    }

    function JW(hh, bh) {
      var Bh;
      if (!hh.baf2RxStore) return {
        note: bh(`${QW}rxUpTo`, {
          amount: ZZ(hh.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [xh, Vh] = hh.baf2RxStore, kh = Vh > 0 ? xh / Vh : 0, Oh = String(Math.floor(100 * kh)), vh = null !== (Bh = hh.baf2RxStoreNetPerS) && void 0 !== Bh ? Bh : 0, Zh = function(hh) {
        var bh, Bh;
        const [xh, Vh] = null !== (bh = hh.baf2RxStore) && void 0 !== bh ? bh : [0, 0], kh = null !== (Bh = hh.baf2RxStoreNetPerS) && void 0 !== Bh ? Bh : 0;
        return Vh > 0 && xh >= Vh - 1 ? "running" === hh.baf2RxState ? `${Mo}rxStoreFull` : `${Mo}rxStoreFullOnly` : kh > .05 ? `${Mo}rxStoreLine` : kh < -.05 ? "running" === hh.baf2RxState ? `${Mo}rxStoreUsesMore` : `${Mo}rxStoreDraining` : `${Mo}rxStorePct`
      }(hh);
      return {
        note: bh(Zh, Zh === `${QW}rxStoreLine` ? {
          pct: Oh,
          time: Ok(bh, (Vh - xh) / vh)
        } : {
          pct: Oh
        }),
        share: kh
      }
    }

    function SW(hh) {
      let {
        view: bh,
        explain: Bh,
        preview: xh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), {
        status: kh
      } = bh, Oh = dv(Jv(...bh.dims)), vh = VW(kh), Zh = Math.min(Math.round(kh.baf2RxFuel), Oh.fuel), Rh = "running" === kh.baf2RxState, nh = Rh ? kW(kh.baf2RxOut, kh.baf2RxMaxNow) : 0, oh = function(hh, bh, Bh) {
        const xh = bW(hh),
          Vh = "cryo" === xh.DW,
          kh = Bh ? Bh.coolantSecs : xh.pct >= 100 && hh.baf2RxOut >= 1 ? xW(hh, hh.baf2RxThrottle).coolantSecs : null;
        let Oh, vh = !1;
        if (xh.pct < 100) {
          const Bh = 1 === xh.makersShort,
            kh = !Vh && hh.baf2RxCryoOpen ? "OrCryo" : "";
          Oh = xh.makersShort > 0 ? bh(Vh ? `${QW}rxCryoAddMixer${Bh?"":"s"}` : `${QW}rxWaterAddCondenser${Bh?"":"s"}${kh}`, {
            count: String(xh.makersShort)
          }) : bh(`${QW}rxWaterNeeds`, {
            rate: ro(xh.needPerS)
          })
        } else if (null !== kh) Oh = bh(`${QW}rxWaterRunsOut`, {
          time: Ok(bh, kh)
        });
        else if (xh.waterBeside > 0) Oh = bh(`${QW}rxCryoPlusWater`, {
          rate: ro(xh.waterBeside)
        });
        else {
          const hh = function(hh) {
            return hh.inPerS <= 0 ? "rxWaterNoSupply" : hh.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(xh);
          vh = "rxWaterNoSupply" === hh, Oh = bh(`${QW}${hh}`, {
            amount: ZZ(xh.stored)
          })
        }
        return {
          kind: Vh ? "Cryo" : "Water",
          label: bh(Vh ? `${QW}rxCryo` : `${QW}rxWater`),
          number: `${ro(xh.usePerS)}/s`,
          preview: Bh ? `${ro(Bh.coolPerS)}/s` : null,
          note: Oh,
          tone: "noWater" === hh.baf2RxState ? "danger" : vh ? "warn" : (Zh = xh.pct, Rh = kh, Zh < 100 ? "danger" : null === Rh ? null : Rh < 300 ? "danger" : "warn"),
          share: xh.pct / 100,
          why: Vh ? `${QW}rxWhy_cryo` : `${QW}rxWhy_water`,
          short: xh.pct < 100
        };
        var Zh, Rh
      }(kh, Vh, xh), Wh = BZ(kh, Oh.waste, vh), Th = JW(kh, Vh), Hh = xW(kh, kh.baf2RxTarget), th = Rh && Math.abs(Hh.settle - kh.baf2RxHeat) >= 3, fh = xh ? xh.pelletsPerMin / 60 : null;
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Zk.jsx)(Io, {
            kind: "Fuel",
            label: Vh(`${QW}rxFuel`),
            number: String(Zh),
            preview: null !== fh && fh > 0 && kh.baf2RxFuel > 0 ? Ok(Vh, kh.baf2RxFuel / fh) : null,
            note: kh.baf2RxFuel <= 0 ? Vh(`${QW}rxFuelEmpty`) : vh > 0 ? Vh(`${QW}rxFuelLeft`, {
              time: Ok(Vh, kh.baf2RxFuel / vh)
            }) : Vh(1 === Zh ? `${QW}rxFuelPellet` : `${QW}rxFuelPellets`),
            tone: "noFuel" === kh.baf2RxState ? "danger" : kh.baf2RxFuel < 2 ? "warn" : null,
            share: kh.baf2RxFuel / Oh.fuel,
            onExplain: () => {
              Bh(`${QW}rxWhy_fuel`)
            }
          }), (0, Zk.jsx)(Io, {
            kind: oh.kind,
            label: oh.label,
            number: oh.number,
            preview: oh.preview,
            note: oh.note,
            tone: oh.tone,
            share: oh.share,
            onExplain: () => {
              Bh(oh.why)
            }
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Zk.jsx)(Jo, {
            kind: "Fuel",
            step: nh,
            short: "noFuel" === kh.baf2RxState
          }), (0, Zk.jsx)(Jo, {
            kind: oh.kind,
            step: nh,
            short: oh.short || "noWater" === kh.baf2RxState
          })]
        }), (0, Zk.jsx)(IW, {
          view: bh,
          heat: kh.baf2RxHeat,
          settle: Math.min(Uv, Hh.settle),
          settleLine: th ? Vh(`${QW}rxHeatSettles`, {
            pct: String(Math.round(Hh.settle)),
            time: Ok(Vh, Hh.settleS)
          }) : null,
          settleBad: Hh.settle > 100,
          explain: Bh
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Zk.jsx)(Jo, {
            kind: "Power",
            step: nh
          }), (0, Zk.jsx)(Jo, {
            kind: "Waste",
            step: Rh && kh.baf2RxFuel - kh.baf2RxPu > 0 ? nh : 0,
            short: Wh.full
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Zk.jsx)(Io, {
            kind: "Power",
            label: Vh(`${QW}rxPowerOut`),
            number: `\u26a1 ${ZZ(kh.baf2RxOut)}/s`,
            preview: xh ? ZZ(xh.out) : null,
            note: Th.note,
            share: Th.share,
            onExplain: () => {
              Bh(`${QW}rxWhy_power`)
            }
          }), (0, Zk.jsx)(Io, {
            kind: "Waste",
            label: Vh(`${QW}rxWaste`),
            number: `${Math.floor(kh.baf2RxWaste)}/${Oh.waste}`,
            note: Wh.full ? Vh(`${QW}rxWasteFull`) : null !== Wh.fullInS ? Vh(`${QW}rxWasteFullIn`, {
              time: Ok(Vh, Wh.fullInS)
            }) : Vh(`${QW}rxWasteSpent`),
            tone: "wasteFull" === kh.baf2RxState ? "danger" : Wh.full ? "warn" : null,
            share: kh.baf2RxWaste / Oh.waste,
            onExplain: () => {
              Bh(`${QW}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function aW(hh) {
      let {
        view: bh,
        explain: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = bh.plan;
      if (!Vh) return null;
      const kh = Vh.fuelHeat <= 0 ? null : Vh.cooling > 0 ? Math.min(Uv, 100 * Vh.fuelHeat / Vh.cooling) : Uv,
        Oh = xh(`${QW}rxPlanAtFull`);
      return (0, Zk.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, Zk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Zk.jsx)(Io, {
            kind: "Fuel",
            label: xh(`${QW}rxFuel`),
            number: xh(`${QW}rxPlanPerMin`, {
              amount: RZ(Vh.pelletsPerMin)
            }),
            note: xh(`${QW}rxPlanPellets`),
            onExplain: () => {
              Bh(`${QW}rxWhy_fuel`)
            }
          }), (0, Zk.jsx)(Io, {
            kind: "Water",
            label: xh(`${QW}rxWater`),
            number: `${ro(Vh.waterPerS)}/s`,
            note: bh.status.baf2RxCryoOpen && Vh.waterPerS > 0 ? xh(`${QW}rxPlanOrCryo`, {
              rate: ro(Gv(Vh, kb.e) * kb.j)
            }) : Oh,
            onExplain: () => {
              Bh(`${QW}rxWhy_water`)
            }
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Zk.jsx)(Jo, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, Zk.jsx)(Jo, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, Zk.jsx)(IW, {
          view: bh,
          heat: null,
          settle: kh,
          settleLine: null === kh ? null : xh(`${QW}rxPlanHeat`, {
            pct: String(Math.round(kh))
          }),
          settleBad: null !== kh && kh > 100,
          explain: Bh
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, Zk.jsx)(Jo, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, Zk.jsx)(Jo, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, Zk.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, Zk.jsx)(Io, {
            kind: "Power",
            label: xh(`${QW}rxPowerOut`),
            number: `\u26a1 ${ZZ(Vh.max)}/s`,
            note: Oh,
            onExplain: () => {
              Bh(`${QW}rxWhy_power`)
            }
          }), (0, Zk.jsx)(Io, {
            kind: "Waste",
            label: xh(`${QW}rxWaste`),
            number: xh(`${QW}rxPlanPerMin`, {
              amount: RZ(Vh.pelletsPerMin)
            }),
            note: xh(`${QW}rxWasteSpent`),
            onExplain: () => {
              Bh(`${QW}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const NW = "buildAFactory2Game:";

    function gW(hh, bh) {
      return 0 !== (hh.baf2RxFlags & bh)
    }

    function FW(hh) {
      var bh, Bh;
      let {
        store: Vh,
        close: kh
      } = hh;
      const {
        t: Oh
      } = (0, TV.D)(), vh = Go(Vh), {
        explained: Zh,
        hinting: Rh,
        explain: nh,
        explainOnce: oh
      } = ao("baf2RxExplained"), Wh = (0, xh.useCallback)(((hh, bh) => {
        nh(Oh(hh, bh))
      }), [nh, Oh]), Th = (0, xh.useCallback)(((hh, bh) => {
        oh(hh, Oh(hh, bh))
      }), [oh, Oh]), [Hh, th] = (0, xh.useState)(!1), [fh, Xh] = (0, xh.useState)(!1), Kh = null === vh || void 0 === vh ? void 0 : vh.status, mh = null === Kh || void 0 === Kh ? void 0 : Kh.baf2RxAt.join(","), wh = !0 === (null === Kh || void 0 === Kh ? void 0 : Kh.baf2RxFormed);
      (0, xh.useEffect)((() => {
        Xh(!1), th(!1)
      }), [mh, wh]), (0, xh.useEffect)((() => () => {
        Vh.closed()
      }), [Vh]);
      const lh = void 0 !== Kh && gW(Kh, qh),
        Ch = Kh ? wh ? rv(Kh) : null !== vh && void 0 !== vh && vh.plan ? function(hh, bh) {
          if (hh <= 0) return "off";
          if (bh <= 0) return "alarm";
          const Bh = 100 * hh / bh;
          return Bh < 50 ? "calm" : Bh < cv ? "warm" : Bh <= 100 ? "hot" : "alarm"
        }(vh.plan.fuelHeat, vh.plan.cooling) : "off" : "off",
        ih = Kh ? Av(Kh) : null,
        Yh = vh ? wh ? ZW(vh.status) : function(hh) {
          var bh, Bh;
          const {
            status: xh
          } = hh;
          return RW({
            left: xh.baf2RxNeed.reduce(((hh, bh) => {
              let [, Bh] = bh;
              return hh + Bh
            }), 0),
            bad: xh.baf2RxBad,
            rods: null !== (bh = null === (Bh = hh.plan) || void 0 === Bh ? void 0 : Bh.rods) && void 0 !== bh ? bh : 0,
            canFill: gW(xh, Fh),
            melted: gW(xh, gh),
            idle: hh.looks.reduce(((hh, bh) => hh + (bh === Fv ? 1 : 0)), 0)
          })
        }(vh) : null,
        Qh = Rh && null !== Yh && ("ok" === Yh.tone || "info" === Yh.tone),
        Lh = Kh ? function(hh) {
          const bh = 0 !== (hh.baf2RxFlags & ah),
            Bh = hh.baf2RxHeat < Qv;
          return 0 !== (hh.baf2RxFlags & gh) || Bh && (bh || !hh.baf2RxFormed) ? null : hh.baf2RxFormed && !bh ? {
            key: `${Pv}rxApartScram`,
            params: {}
          } : {
            key: `${Pv}rxApartCooling`,
            params: {
              pct: String(Qv)
            }
          }
        }(Kh) : null,
        [ph, dh, Ih] = null !== (bh = null === vh || void 0 === vh ? void 0 : vh.dims) && void 0 !== bh ? bh : [0, 0, 0],
        Jh = `${ph}\xd7${dh}\xd7${Ih}`;
      return (0, Zk.jsx)(kO.c, {
        close: kh,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, Zk.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, Zk.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, Zk.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, Zk.jsx)(Po, {
                mood: Ch
              }), (0, Zk.jsxs)("div", {
                children: [(0, Zk.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: Oh(`${NW}rxTitle`)
                }), vh && (0, Zk.jsxs)("p", {
                  className: RV()("Baf2RxSubtitle", wh && (null === ih || void 0 === ih ? void 0 : ih.tone)),
                  children: [wh && !lh ? (0, Zk.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": Oh(`${NW}rxChangeSize`),
                    onClick: () => {
                      if (!Kh) return;
                      const hh = gW(Kh, ah);
                      var bh;
                      (bh = {
                        scram: hh,
                        heat: Kh.baf2RxHeat
                      }).scram && bh.heat < Qv ? th(!0) : Wh(hh ? `${NW}rxResizeCooling` : `${NW}rxResizeHot`, {
                        pct: String(Qv)
                      })
                    },
                    children: [Jh, " \u270e"]
                  }) : Jh, " \xb7 ", Oh(wh ? null !== (Bh = null === ih || void 0 === ih ? void 0 : ih.label) && void 0 !== Bh ? Bh : `${NW}rxState_running` : `${NW}rxSubPlanShort`)]
                })]
              })]
            }), (0, Zk.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [vh && !lh && (0, Zk.jsx)(yo, {
                kind: "reactor",
                busy: vh.busy.has("apart"),
                whyNot: Lh ? () => {
                  Wh(Lh.key, Lh.params)
                } : null,
                apart: () => {
                  Vh.tap("apart", (() => {
                    Vh.send("apart")
                  }))
                }
              }), (0, Zk.jsx)(OO.j, {
                onClick: kh
              })]
            })]
          }), vh && Yh && (0, Zk.jsxs)("div", {
            className: "Baf2RxBody",
            children: [wh ? (0, Zk.jsx)(SW, {
              view: vh,
              explain: Wh,
              preview: BW(vh.status)
            }) : (0, Zk.jsx)(aW, {
              view: vh,
              explain: Wh
            }), (0, Zk.jsx)(No, {
              text: Qh ? `${OW(Oh,Yh)} ${Oh(`${NW}rxTapHint`)}` : OW(Oh, Yh),
              tone: Yh.tone,
              explained: Zh
            }), lh ? (0, Zk.jsxs)(Zk.Fragment, {
              children: [(0, Zk.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: Oh(`${NW}rxNotYours`)
              }), (0, Zk.jsx)(co, {
                status: vh.status,
                store: Vh,
                readOnly: !0
              })]
            }) : wh && !fh ? (0, Zk.jsxs)(Zk.Fragment, {
              children: [(0, Zk.jsx)(fW, {
                view: vh,
                store: Vh,
                explain: Wh,
                explainOnce: Th
              }), void 0 !== vh.status.baf2RxLayout && so(vh.status) && (0, Zk.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, Zk.jsx)(co, {
                  status: vh.status,
                  store: Vh,
                  readOnly: !1,
                  bare: !0
                }), (0, Zk.jsx)(zo, {
                  status: vh.status,
                  store: Vh,
                  busy: vh.busy.has("fill")
                })]
              })]
            }) : (0, Zk.jsxs)(Zk.Fragment, {
              children: [(0, Zk.jsx)(XW, {
                view: vh,
                store: Vh,
                keepSize: wh ? () => {
                  Xh(!1)
                } : void 0
              }), uv(vh.dims, vh.status.baf2RxDims) && (0, Zk.jsx)(KW, {
                need: vh.status.baf2RxNeed,
                explain: Wh
              }), (0, Zk.jsx)(co, {
                status: vh.status,
                store: Vh,
                readOnly: !1
              })]
            }), Hh && (0, Zk.jsx)(eo, {
              id: "baf2ResizeTitle",
              title: `${NW}rxResizeConfirmTitle`,
              body: `${NW}rxResizeConfirmBody`,
              yes: `${NW}rxChangeSize`,
              cancel: () => {
                th(!1)
              },
              confirm: () => {
                th(!1), Xh(!0)
              }
            })]
          })]
        })
      })
    }
    class sW {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(hh) {
        this.view = hh;
        for (const bh of this.listeners) bh()
      }
      get() {
        return this.view
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
    }

    function qW(hh) {
      let {
        requests: bh,
        store: Bh,
        power: Vh,
        water: kh,
        reactor: Oh,
        battery: vh,
        collider: Zh,
        terminal: Rh,
        quests: nh,
        tutorial: oh,
        close: Wh,
        leave: Th,
        askIslands: Hh,
        showCore: th,
        openSocial: fh
      } = hh;
      const {
        userContext: Xh
      } = (0, Wv.e)(), Kh = ov.featureFlags.useSocialFeatures && Xh.isLoggedIn(), [mh, wh] = (0, xh.useState)((() => Bh.get()));
      (0, xh.useEffect)((() => Bh.subscribe((() => {
        wh(Bh.get())
      }))), [Bh]);
      const lh = "islands" === (null === mh || void 0 === mh ? void 0 : mh.kind) ? mh.backToCore : void 0;
      return (0, Zk.jsxs)(rO, {
        requests: bh,
        children: ["core" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(rn, {
          view: mh.core,
          close: Wh,
          askIslands: Hh
        }), "dropMap" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(En, {
          message: mh.dropMap,
          quests: nh,
          close: Wh,
          leave: Th
        }), "islands" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(to, {
          message: mh.islands,
          arrivedAtMs: mh.arrivedAtMs,
          close: lh ? () => {
            th(lh)
          } : Wh,
          leave: Th,
          openSocial: Kh ? fh : null
        }), "quests" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(Rn, {
          store: nh,
          tutorial: oh,
          close: Wh
        }), "transfer" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(JR, {
          message: mh.transfer,
          arrivedAtMs: mh.arrivedAtMs,
          close: Wh,
          leave: Th
        }), "power" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(HO, {
          store: Vh,
          close: Wh
        }), "water" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(PO, {
          store: kh,
          close: Wh
        }), "reactor" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(FW, {
          store: Oh,
          close: Wh
        }), "battery" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(wW, {
          store: vh,
          close: Wh
        }), "collider" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(PZ, {
          store: Zh,
          close: Wh
        }), "terminal" === (null === mh || void 0 === mh ? void 0 : mh.kind) && (0, Zk.jsx)(po, {
          store: Rh,
          close: Wh,
          send: hh => {
            bh.send(Ob, hh)
          }
        })]
      })
    }
    var zW = Bh(66183);

    function cW(hh, bh) {
      return hh.distSq - bh.distSq
    }
    class DW {
      constructor() {
        this.list = [], this.pool = []
      }
      add(hh, bh, Bh, xh) {
        let Vh = this.pool[this.list.length];
        Vh || (Vh = {
          x: 0,
          y: 0,
          distSq: 0,
          element: bh,
          liftRem: Bh,
          dot: xh
        }, this.pool.push(Vh)), Vh.x = hh.x, Vh.y = hh.y, Vh.distSq = hh.distSq, Vh.element = bh, Vh.liftRem = Bh, Vh.dot = xh, this.list.push(Vh)
      }
    }
    class jW {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = hh, this.sizes = new WeakMap, this.observer = new ResizeObserver((hh => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const bh of hh) {
            const hh = bh.borderBoxSize[0];
            "dot" !== bh.target.dataset.crowded && 0 !== hh.inlineSize && 0 !== hh.blockSize && this.sizes.set(bh.target, {
              width: hh.inlineSize,
              height: hh.blockSize
            })
          }
        })), this.remPx = 16, this.ZW = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.mw = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.mw)
      }
      observe(hh) {
        this.observer.observe(hh)
      }
      unobserve(hh) {
        this.observer.unobserve(hh)
      }
      run(hh) {
        const bh = hh.list;
        bh.sort(cW);
        const Bh = this.pxPerVw,
          xh = this.pxPerVh;
        this.ZW.length = 0, this.hud && this.ZW.push(...this.hud.boxes(performance.now()));
        for (const kh of bh) {
          var Vh;
          const hh = this.sizes.get(kh.element);
          let bh = "no";
          if (hh && hh.width > 0) {
            const Vh = kh.x * Bh,
              Oh = kh.y * xh - kh.liftRem * this.remPx;
            this.fit(Vh, Oh, hh.width, hh.height) || (bh = kh.dot && this.fit(Vh, Oh, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (Vh = kh.element.dataset.crowded) && void 0 !== Vh ? Vh : "no") !== bh && ("no" === bh ? delete kh.element.dataset.crowded : kh.element.dataset.crowded = bh), "hidden" !== bh && (0, zW.d)(kh.element, kh.x, kh.y)
        }
        bh.length = 0
      }
      fit(hh, bh, Bh, xh) {
        const Vh = hh - Bh / 2,
          kh = hh + Bh / 2,
          Oh = bh - xh,
          vh = this.ZW;
        for (let Zh = 0; Zh < vh.length; Zh += 4)
          if (Vh < vh[Zh + 1] - 2 && kh > vh[Zh] + 2 && Oh < vh[Zh + 3] - 2 && bh > vh[Zh + 2] + 2) return !1;
        return vh.push(Vh, kh, Oh, bh), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.mw)
      }
    }
    const eW = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class GW {
      constructor() {
        this.cards = eW.map((hh => document.getElementsByClassName(hh))), this.watched = eW.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(hh) {
        hh - this.refreshedAt > 1e3 && (this.refreshedAt = hh, this.stale = !0);
        for (let Bh = 0; Bh < this.cards.length; Bh++) {
          var bh;
          const hh = null !== (bh = this.cards[Bh][0]) && void 0 !== bh ? bh : null;
          hh !== this.watched[Bh] && this.watch(Bh, hh)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let hh = 0; hh < this.watched.length; hh++) this.watch(hh, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const hh = this.list;
        hh.length = 0;
        for (const bh of this.watched) {
          if (!bh || bh.closest(".NoRoom")) continue;
          const Bh = bh.getBoundingClientRect();
          let xh = Bh.top,
            Vh = Bh.bottom;
          if (bh === this.watched[0] && this.hud) {
            const hh = this.hud.getBoundingClientRect();
            xh = Math.max(xh, hh.top), Vh = Math.min(Vh, hh.bottom)
          }
          Bh.width > 0 && Vh > xh && hh.push(Bh.left, Bh.right, xh, Vh)
        }
      }
      watch(hh, bh) {
        const Bh = this.watched[hh];
        var xh, Vh;
        (Bh && this.sizes.unobserve(Bh), this.watched[hh] = bh, this.stale = !0, bh && this.sizes.observe(bh), 0 === hh) && (null === (xh = this.hud) || void 0 === xh || xh.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (Vh = null === bh || void 0 === bh ? void 0 : bh.closest(".Baf2QuestHud")) && void 0 !== Vh ? Vh : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var yW = Bh(66190);
    class PW {
      constructor(hh) {
        this.onElement = hh, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(hh) {
        const bh = [];
        for (let Bh = 0; Bh + 4 < hh.length; Bh += 5) {
          const xh = [hh[Bh], hh[Bh + 1], hh[Bh + 2]];
          bh.push({
            key: xh.join(","),
            pos: xh,
            status: Gx[hh[Bh + 3]],
            kind: Xb[hh[Bh + 4]]
          })
        }
        this.markers = bh, this.keys = new Set(bh.map((hh => {
          let {
            key: bh
          } = hh;
          return bh
        }))), this.notify()
      }
      covers(hh) {
        return this.keys.has(hh)
      }
      get() {
        return this.markers
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      bind(hh) {
        let bh = this.refs.get(hh);
        return bh || (bh = bh => {
          const Bh = this.elements.get(hh);
          var xh, Vh;
          Bh && (null === (xh = this.onElement) || void 0 === xh || xh.call(this, Bh, !1));
          bh ? (this.elements.set(hh, bh), null === (Vh = this.onElement) || void 0 === Vh || Vh.call(this, bh, !0)) : (this.elements.delete(hh), this.refs.delete(hh))
        }, this.refs.set(hh, bh)), bh
      }
      onAfterRender(hh, bh, Bh) {
        for (const xh of this.markers) {
          const Vh = this.elements.get(xh.key);
          if (!Vh) continue;
          const kh = (0, yW.c)(Vh, hh, bh, xh.pos, 1.05, 24);
          kh && Bh.add(kh, Vh, .45, !0)
        }
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
    }
    const rW = {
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
    const UW = (0, xh.memo)((function(hh) {
        let {
          status: bh,
          kind: Bh,
          bindRef: xh
        } = hh;
        const {
          t: Vh
        } = (0, TV.D)(), kh = function(hh, bh) {
          var Bh;
          if ("noFuel" === hh) {
            var xh, Vh;
            const hh = null === (xh = ib[bh]) || void 0 === xh || null === (Vh = xh.fuels) || void 0 === Vh ? void 0 : Vh.find((hh => Pb.includes(hh)));
            return null !== hh && void 0 !== hh ? hh : rW.noFuel
          }
          return void 0 !== (null === (Bh = ib[bh]) || void 0 === Bh ? void 0 : Bh.cryoMade) ? "noOutlet" === hh ? "Fluid Pipe" : "noInput" === hh ? "Biomass" : rW[hh] : rW[hh]
        }(bh, Bh);
        return (0, Zk.jsxs)("div", {
          className: RV()("Baf2StallMarker", bh),
          ref: xh,
          hidden: !0,
          children: [kh && (0, Zk.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, Zk.jsx)(tV.e, {
              itemName: kh,
              amount: 0
            })
          }), (0, Zk.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === bh ? "?" : "!"
          }), (0, Zk.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: Vh(`buildAFactory2Game:stallTag_${bh}`)
          })]
        })
      })),
      AW = (0, xh.memo)((function(hh) {
        let {
          controller: bh
        } = hh;
        const [Bh, Vh] = (0, xh.useState)((() => bh.get()));
        return (0, xh.useEffect)((() => (Vh(bh.get()), bh.subscribe((() => {
          Vh(bh.get())
        })))), [bh]), (0, Zk.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Bh.map((hh => (0, Zk.jsx)(UW, {
            status: hh.status,
            kind: hh.kind,
            bindRef: bh.bind(hh.key)
          }, hh.key)))
        })
      })),
      MW = kB.k + 150;
    class EW {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(hh, bh) {
        const Bh = bh - hh;
        null === this.offset || Bh < this.offset ? this.offset = Bh : this.offset = Math.min(Bh, this.offset + .02 * (bh - this.sampledAt)), this.sampledAt = bh
      }
      toLocal(hh) {
        var bh;
        return hh + (null !== (bh = this.offset) && void 0 !== bh ? bh : 0) + MW
      }
    }
    var uW = Bh(66195);
    const hT = 15 * Math.PI / 180,
      bT = Math.SQRT2,
      BT = [4, 2];

    function xT(hh, bh) {
      const Bh = [1 / 0, 1 / 0, 1 / 0],
        xh = [-1 / 0, -1 / 0, -1 / 0];
      for (const Zh of hh)
        for (let hh = 0; hh < 3; hh++) Bh[hh] = Math.min(Bh[hh], Zh[hh]), xh[hh] = Math.max(xh[hh], Zh[hh]);
      const Vh = (Bh[0] + xh[0]) / 2,
        kh = (Bh[1] + xh[1]) / 2,
        Oh = (Bh[2] + xh[2]) / 2;
      let vh = 0;
      for (const Zh of hh) vh = Math.max(vh, Math.hypot(Zh[0] - Vh, Zh[1] - kh, Zh[2] - Oh));
      return {
        x: Vh,
        y: kh,
        z: Oh,
        r: vh + bh
      }
    }

    function VT(hh, bh, Bh) {
      const xh = bh.x - hh.x,
        Vh = bh.y - hh.y,
        kh = bh.z - hh.z,
        Oh = Math.sqrt(xh * xh + Vh * Vh + kh * kh);
      if (Oh <= bh.r + 8) return 1;
      const vh = bh.r / Oh,
        Zh = Math.sqrt(1 - vh * vh),
        Rh = Zh < -hh.cosHalf,
        nh = (xh * hh.dx + Vh * hh.dy + kh * hh.dz) / Oh;
      if (!Rh && nh < hh.cosHalf * Zh - hh.sinHalf * vh) return 0;
      const oh = Bh * bT * hh.frameMs * hh.pxPerBlock / (Oh - bh.r);
      for (let Wh = 0; Wh < BT.length; Wh++)
        if (oh * BT[Wh] <= 1) return BT[Wh];
      return 1
    }

    function kT(hh, bh) {
      return {
        name: hh,
        at: bh,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const OT = [0, 0, 0];

    function vT(hh, bh, Bh) {
      let [, xh, Vh, kh, Oh, vh] = bh;
      const Zh = kB.g * (null !== Oh && void 0 !== Oh ? Oh : 1),
        Rh = [];
      for (let Th = 0; Th < xh.length; Th += 3) Rh.push([xh[Th] + .5, xh[Th + 1] + .65, xh[Th + 2] + .5]);
      const nh = [];
      for (let Th = 0; Th < Rh.length - 1; Th++) {
        const [hh, bh] = [Rh[Th], Rh[Th + 1]];
        nh.push([(hh[0] + bh[0]) / 2, (hh[1] + bh[1]) / 2, (hh[2] + bh[2]) / 2])
      }
      const oh = Rh.slice(1, -1),
        Wh = new Uint8Array(oh.length);
      for (const Th of null !== vh && void 0 !== vh ? vh : []) Wh[Th >> 1] |= 1 & Th ? 2 : 1;
      return {
        island: hh,
        length: oh.length,
        loop: kh,
        cellsPerMs: Zh,
        edges: nh,
        hN: oh,
        bounds: xT([...nh, ...oh], .3),
        changed: !0,
        culled: !1,
        hide: Wh,
        items: Vh.map((hh => {
          let [bh, xh] = hh;
          return kT(bh, (0, kB.D)(bh, xh, Bh, Zh).at)
        }))
      }
    }

    function ZT(hh, bh) {
      const {
        items: Bh
      } = hh;
      if (0 === Bh.length) return;
      const xh = hh.length / hh.cellsPerMs,
        Vh = Math.floor((bh - Bh[0].at) / xh) - 1;
      if (Vh > 0)
        for (const kh of Bh) kh.at += Vh * xh
    }

    function RT(hh, bh) {
      const Bh = Math.min(Math.floor(bh), hh.length - 1),
        xh = hh.hide[Bh];
      return 0 !== xh && 0 !== (xh & (bh - Bh < .5 ? 1 : 2))
    }

    function nT(hh, bh) {
      const Bh = Math.min(Math.floor(bh), hh.length - 1),
        xh = bh - Bh,
        Vh = xh < .5,
        kh = Vh ? hh.edges[Bh] : hh.hN[Bh],
        Oh = Vh ? hh.hN[Bh] : hh.edges[Bh + 1],
        vh = Vh ? 2 * xh : 2 * xh - 1;
      OT[0] = kh[0] + (Oh[0] - kh[0]) * vh, OT[1] = kh[1] + (Oh[1] - kh[1]) * vh, OT[2] = kh[2] + (Oh[2] - kh[2]) * vh
    }
    const oT = Math.PI / 4;
    class WT {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new EW, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.mw = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(hh) {
        const bh = performance.now();
        this.clock.sample(hh.baf2BeltLinesAt, bh), this.queue(hh.baf2BeltLinesAt, hh, 0, null, null, 0), this.applyDue(bh)
      }
      onMoves(hh) {
        const bh = performance.now(),
          Bh = hh.baf2BeltMovesAt;
        this.clock.sample(Bh, bh);
        for (const [xh, Vh, kh, Oh] of hh.baf2BeltMoveList) null === Vh ? this.queue(Bh - kh, null, xh, null, null, null !== Oh && void 0 !== Oh ? Oh : 0) : this.queue(Bh - kh, null, xh, Vh, null !== Oh && void 0 !== Oh ? Oh : null, 0);
        this.applyDue(bh)
      }
      start(hh) {
        this.pool = new uW.e(hh, {
          scale: .3,
          yaw: oT
        }, 64), this.mw(), window.addEventListener("resize", this.mw)
      }
      onAfterRender(hh) {
        const {
          pool: bh
        } = this;
        if (!bh) return;
        const Bh = performance.now(),
          xh = Bh - this.lastRenderAt;
        this.lastRenderAt = Bh, xh < 100 && (this.frameMs += .1 * (xh - this.frameMs));
        const Vh = Bh + this.frameMs;
        this.applyDue(Vh);
        const kh = hh.cameraPosition,
          Oh = bh.follow(kh);
        this.setView(hh, kh);
        const vh = this.frame++;
        for (let Zh = 0; Zh < this.shown.length; Zh++) {
          const hh = this.shown[Zh],
            Bh = VT(this.view, hh.bounds, hh.cellsPerMs),
            xh = hh.culled && 0 !== Bh;
          if (hh.culled = 0 === Bh, !Oh && !hh.changed && !xh && (0 === Bh || (vh + Zh) % Bh !== 0)) continue;
          hh.changed = !1, hh.loop && (ZT(hh, Vh), (0, kB.z)(hh.items, hh.length, Vh, hh.cellsPerMs));
          let kh = hh.length;
          for (let vh = 0; vh < hh.items.length; vh++) {
            const Bh = hh.items[vh],
              xh = (0, kB.F)(Bh.at, kh, Vh, hh.cellsPerMs);
            if (kh = xh - kB.p, RT(hh, xh)) {
              null === Bh.kind || Bh.hidden || (Bh.kind.hide(Bh.slot), Bh.hidden = !0);
              continue
            }
            let Zh = Bh.kind;
            if (null === Zh) {
              if (Zh = bh.kindOf(Bh.name), null === Zh) continue;
              Bh.kind = Zh, Bh.slot = Zh.take(), Bh.hidden = !0, Bh.drawn = NaN
            } else if (xh === Bh.drawn && !Bh.hidden && !Oh) continue;
            nT(hh, xh), Zh.write(Bh.slot, OT[0], OT[1], OT[2]), Bh.hidden = !1, Bh.drawn = xh
          }
        }
        bh.commit()
      }
      dispose() {
        var hh;
        window.removeEventListener("resize", this.mw), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (hh = this.pool) || void 0 === hh || hh.dispose(), this.pool = null
      }
      setView(hh, bh) {
        const {
          cameraDir: Bh,
          lastDir: xh
        } = this, Vh = hh.cameraDirection;
        for (let nh = 0; nh < 3; nh++) xh[nh] = Bh[nh], Bh[nh] = Vh[nh];
        const kh = Bh[0] * xh[0] + Bh[1] * xh[1] + Bh[2] * xh[2],
          Oh = Number.isNaN(kh) ? 0 : Math.acos(Math.min(1, Math.max(-1, kh))),
          {
            width: vh,
            height: Zh
          } = this,
          Rh = hh.tanHalfFovX;
        ! function(hh, bh, Bh, xh, Vh, kh, Oh) {
          let vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          hh.x = bh[0], hh.y = bh[1], hh.z = bh[2], hh.dx = Bh[0], hh.dy = Bh[1], hh.dz = Bh[2];
          const Zh = Math.min(Math.PI, Math.atan(Math.sqrt(xh * xh + Vh * Vh)) + hT + vh);
          hh.cosHalf = Math.cos(Zh), hh.sinHalf = Math.sin(Zh), hh.pxPerBlock = kh / (2 * Vh), hh.frameMs = Oh
        }(this.view, bh, Bh, Rh, Rh * Zh / vh, Zh * window.devicePixelRatio, this.frameMs, Oh)
      }
      queue(hh, bh, Bh, xh, Vh, kh) {
        const Oh = Math.max(this.clock.toLocal(hh), this.lastPendingAt);
        this.lastPendingAt = Oh, this.pending.push({
          at: Oh,
          lines: bh,
          line: Bh,
          name: xh,
          pos: Vh,
          idx: kh
        })
      }
      applyDue(hh) {
        const {
          pending: bh
        } = this;
        for (; this.pendingHead < bh.length && bh[this.pendingHead].at <= hh;) {
          const hh = bh[this.pendingHead++];
          if (hh.lines) this.applyLines(hh.lines, hh.at), hh.lines = null;
          else {
            const bh = this.lines.get(hh.line);
            bh && this.applyMove(bh, hh, hh.at)
          }
        }
        this.pendingHead === bh.length ? (bh.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > bh.length && (bh.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(hh, bh) {
        this.clearIsland(hh.baf2BeltIsland);
        for (const Bh of hh.baf2BeltLineList) this.lines.set(Bh[0], vT(hh.baf2BeltIsland, Bh, bh));
        this.shown = [...this.lines.values()]
      }
      applyMove(hh, bh, Bh) {
        let {
          name: xh,
          pos: Vh,
          idx: kh
        } = bh;
        hh.changed = !0, hh.loop && (ZT(hh, Bh), (0, kB.z)(hh.items, hh.length, Bh, hh.cellsPerMs)), null !== xh && null !== Vh ? (0, kB.C)(hh.items, hh.length, kT(xh, Bh), Vh, Bh, hh.cellsPerMs) : null !== xh ? hh.items.push(kT(xh, Bh)) : hh.items.length > kh && this.release((0, kB.G)(hh.items, hh.length, Bh, hh.cellsPerMs, kh))
      }
      clearIsland(hh) {
        for (const [bh, Bh] of this.lines)
          if (Bh.island === hh) {
            for (const hh of Bh.items) this.release(hh);
            this.lines.delete(bh)
          }
      }
      release(hh) {
        null !== hh.kind && (hh.kind.release(hh.slot), hh.kind = null, hh.slot = -1, hh.hidden = !0, hh.drawn = NaN)
      }
    }
    var TT = Bh(42840),
      HT = Bh(66198);

    function tT(hh) {
      let {
        depth: bh,
        store: Bh,
        t: Vh
      } = hh;
      const kh = function(hh) {
        const [bh, Bh] = (0, xh.useState)(hh.lastPlayerY());
        return (0, SR.h)(iV, Bh), (0, xh.useEffect)((() => {
          Bh(hh.lastPlayerY())
        }), [hh]), bh
      }(Bh);
      if (null === kh) return null;
      const [Oh, vh] = bh, Zh = kh > Oh ? Oh : null !== vh && kh < vh ? vh : null, Rh = {
        y: kk(kh),
        target: null === Zh ? "" : kk(Zh)
      };
      return (0, Zk.jsx)("span", {
        className: RV()("Baf2QuestDepth", {
          Reached: null === Zh
        }),
        children: Vh(`${FR}${null===Zh?"questDepthReached":"questDepth"}`, Rh)
      })
    }

    function fT(hh) {
      let {
        also: bh,
        view: Bh,
        t: xh
      } = hh;
      return (0, Zk.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, Zk.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, Zk.jsx)("strong", {
            children: xh(`${FR}questAlsoDownHere`)
          }), (0, Zk.jsx)("span", {
            className: "Baf2QuestChips",
            children: bh.map((hh => {
              let [bh, Vh, kh, Oh] = hh;
              return (0, Zk.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": xh(`${FR}questAlsoItem`, {
                  item: qR(xh, Bh.itemNames[bh], bh),
                  have: String(Vh),
                  need: String(kh)
                }),
                children: [(0, Zk.jsx)(DR, {
                  item: bh
                }), (0, Zk.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${Vh}/${kh}`
                }), null !== Oh && (0, Zk.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: xh(`${FR}questAlsoDepth`, {
                    y: kk(Oh)
                  })
                })]
              }, bh)
            }))
          })]
        })]
      })
    }

    function XT(hh) {
      const bh = hh.firstElementChild,
        Bh = bh ? bh.scrollHeight - bh.clientHeight : 0;
      return hh.getBoundingClientRect().height + Math.max(0, Bh)
    }

    function KT(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (bh.every((bh => bh.bottom <= hh))) return hh;
      let xh = 0;
      for (const {
          bottom: Vh
        }
        of bh) {
        if (Vh > hh + Bh || Vh <= xh) continue;
        bh.some((hh => hh.top < Vh - .5 && hh.bottom > Vh + .5)) || (xh = Vh)
      }
      return xh > 0 ? xh : hh
    }

    function mT(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh;
      const Bh = hh.getBoundingClientRect().top,
        xh = [],
        Vh = document.createTreeWalker(bh, NodeFilter.SHOW_TEXT),
        kh = document.createRange(),
        Oh = hh => {
          hh.height > 0 && xh.push({
            top: hh.top - Bh,
            bottom: hh.bottom - Bh
          })
        };
      for (let Rh = Vh.nextNode(); Rh; Rh = Vh.nextNode()) {
        var vh, Zh;
        if (null !== (vh = Rh.textContent) && void 0 !== vh && vh.trim() && (null === (Zh = Rh.parentElement) || void 0 === Zh || !Zh.closest(".Baf2QuestStepMark"))) {
          kh.selectNodeContents(Rh);
          for (const hh of kh.getClientRects()) Oh(hh)
        }
      }
      for (const Rh of bh.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) Oh(Rh.getBoundingClientRect());
      return xh
    }
    var wT = Bh(6915),
      lT = Bh(7401);

    function CT(hh) {
      let {
        expanded: bh,
        inventoryOpen: Bh,
        children: Vh
      } = hh;
      const kh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        const hh = kh.current,
          xh = null === hh || void 0 === hh ? void 0 : hh.closest(".RightElements"),
          Vh = null === hh || void 0 === hh ? void 0 : hh.firstElementChild;
        if (!hh || !xh || !Vh) return;
        const Oh = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          vh = `${Oh}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, HT.e)(vh, [xh, Vh], (() => {
          const kh = [...document.querySelectorAll(Oh)];
          if (0 === kh.length && !(0, lT.e)()) return;
          const vh = xh.getBoundingClientRect(),
            Zh = 0 === kh.length ? vh.top : Math.max(...kh.map((hh => hh.getBoundingClientRect().bottom))),
            Rh = Bh ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (Rh) {
            const bh = parseFloat(getComputedStyle(Vh).marginLeft) + parseFloat(getComputedStyle(Vh).marginRight),
              Bh = vh.right - Rh.getBoundingClientRect().right - 8 - bh;
            hh.style.setProperty("--baf2-quest-room", `${Bh}px`), hh.classList.toggle("NoRoom", Bh < 150)
          } else hh.style.removeProperty("--baf2-quest-room"), hh.classList.remove("NoRoom");
          const nh = Zh - vh.top + 8,
            oh = function(hh, bh, Bh) {
              const xh = bh.getBoundingClientRect(),
                Vh = hh.getBoundingClientRect(),
                kh = (0, wT.o)(Vh.left, Vh.right, xh.top + Bh);
              if (null !== kh && kh < xh.bottom) return kh - xh.top;
              return xh.height - (parseFloat(getComputedStyle(bh).paddingBottom) || 0)
            }(hh, xh, nh) - 8,
            Wh = window.innerHeight / 2 - vh.top;
          hh.classList.remove("Tight");
          const Th = XT(Vh),
            {
              top: Hh,
              maxHeight: th
            } = function(hh, bh, Bh, xh, Vh) {
              const kh = Math.min(Bh, Math.max(0, bh - hh)),
                Oh = Vh ? hh : Math.max(hh, Math.min(xh - kh / 2, bh - kh));
              return {
                top: Oh,
                maxHeight: Math.max(0, bh - Oh)
              }
            }(nh, oh, Th, Wh, (0, vk.c)());
          let fh = th;
          if (!bh && Th > th) {
            fh = Th <= th + 8 ? Th : KT(th, mT(Vh), 8);
            const bh = Vh.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (bh && mT(Vh, bh).some((hh => hh.bottom > fh))) {
              hh.classList.add("Tight");
              const bh = XT(Vh);
              fh = bh <= th + 8 ? bh : KT(th, mT(Vh), 8)
            }
          }
          hh.style.top = `${Hh}px`, hh.style.maxHeight = `${fh}px`
        }))
      }), [Bh, bh]), (0, Zk.jsx)("div", {
        ref: kh,
        className: RV()("Baf2QuestHud", {
          Expanded: bh
        }),
        children: Vh
      })
    }

    function iT(hh) {
      let {
        amount: bh,
        t: Bh
      } = hh;
      return (0, Zk.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, Zk.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, Zk.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Bh(`${FR}questStepsDone`, {
            amount: String(bh)
          })
        })]
      })
    }

    function YT(hh) {
      let {
        pulse: bh
      } = hh;
      return 0 === bh ? null : (0, Zk.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, bh)
    }

    function QT(hh) {
      var bh;
      let {
        store: Bh
      } = hh;
      const Vh = (0, SR.i)(CV, Bh.get()),
        [kh, Oh] = (0, xh.useState)(!1),
        {
          t: vh
        } = (0, TV.D)(),
        Zh = (0, vk.g)(),
        Rh = (0, OV.n)(),
        nh = "inventory" === (0, vV.w)(Rh),
        oh = Rh.length > 0 && !nh;
      if (! function(hh) {
          return null !== hh.name || null !== hh.side
        }(Vh) || oh || "off" === Vh.tutorial) return null;
      const Wh = IV(Vh.rows),
        Th = Wh.filter((hh => hh.done)).length,
        Hh = function(hh, bh) {
          const Bh = aV(hh);
          let xh = 0;
          return hh.filter(((hh, Vh) => !!hh.justFinished || !(hh.done || Vh < Bh || xh > bh) && (xh++, !0)))
        }(Vh.rows, Zh ? 0 : 2),
        th = Zh ? Hh : function(hh, bh) {
          const Bh = bh.filter((hh => !hh.justFinished));
          if (Bh.length < 2) return [...bh];
          const xh = hh.indexOf(Bh[0]),
            Vh = hh.indexOf(Bh[Bh.length - 1]),
            kh = new Set(IV(hh));
          return hh.filter(((hh, Bh) => bh.includes(hh) || hh.done && kh.has(hh) && Bh > xh && Bh < Vh))
        }(Vh.rows, Hh),
        fh = kh ? Vh.rows : th,
        Xh = kh || Zh ? [] : function(hh, bh) {
          const Bh = new Array(bh.length + 1).fill(0),
            xh = new Set(IV(hh));
          let Vh = 0;
          for (const kh of hh) Vh < bh.length && kh === bh[Vh] ? Vh++ : kh.done && xh.has(kh) && Bh[Vh]++;
          return Bh
        }(Vh.rows, th),
        Kh = kh || th.length < Vh.rows.length || null !== Vh.reward,
        mh = dV(Vh),
        wh = mh ? vh(`${FR}questLineComplete`) : Vh.tier ? GR(vh, Vh.tier) : vh(`${FR}currentQuest`),
        lh = function(hh) {
          var bh, Bh;
          if (dV(hh)) return null;
          const xh = null === (bh = hh.chapters) || void 0 === bh ? void 0 : bh.find((bh => {
            let [Bh] = bh;
            return Bh === hh.tier
          }));
          if (!xh) return null;
          const Vh = xh[1].filter((hh => !hh[4]));
          if (0 === Vh.length) return null;
          const kh = null === (Bh = hh.name) || void 0 === Bh ? void 0 : Bh[0],
            Oh = hh => Vh.findIndex((bh => bh[0] === kh && (!hh || !bh[3]))),
            vh = Oh(!0),
            Zh = vh >= 0 ? vh : Oh(!1);
          if (Zh >= 0) return [Zh + 1, Vh.length];
          const Rh = Vh.filter((hh => hh[3])).length;
          return [Math.min(Rh + 1, Vh.length), Vh.length]
        }(Vh);
      return (0, Zk.jsx)(TT.g, {
        placement: "topRight",
        children: (0, Zk.jsx)(CT, {
          expanded: kh,
          inventoryOpen: nh,
          children: (0, Zk.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: sR,
            children: [null !== Vh.name && (0, Zk.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, Zk.jsx)(YT, {
                pulse: Vh.pulse
              }), (0, Zk.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, Zk.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [wh, lh && (0, Zk.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": vh(`${FR}questPlaceLabel`, {
                      n: String(lh[0]),
                      total: String(lh[1])
                    }),
                    children: vh(`${FR}questPlace`, {
                      n: String(lh[0]),
                      total: String(lh[1])
                    })
                  }), Vh.tier && Vh.core && !mh && (0, Zk.jsx)(yR, {
                    core: Vh.core,
                    t: vh
                  })]
                })
              }), (0, Zk.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: vh(`${FR}${Vh.name[0]}`, zR(Vh.name[1]))
              }), (Wh.length > 1 || Kh) && (0, Zk.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Wh.length > 1 && (0, Zk.jsx)(PR, {
                  rows: Wh,
                  t: vh
                }), Kh && (0, Zk.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": kh,
                  onClick: () => {
                    Oh(!kh)
                  },
                  children: [(0, Zk.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: vh(`${FR}questStepsToggle`, {
                      done: String(Th),
                      total: String(Wh.length)
                    })
                  }), (0, Zk.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: kh ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, Zk.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [fh.map(((hh, bh) => {
                  var kh;
                  const Oh = hh.current && Vh.depth;
                  return (0, Zk.jsxs)(xh.Fragment, {
                    children: [(null !== (kh = Xh[bh]) && void 0 !== kh ? kh : 0) > 0 && (0, Zk.jsx)(iT, {
                      amount: Xh[bh],
                      t: vh
                    }), (0, Zk.jsx)(rR, {
                      row: hh,
                      view: Vh,
                      t: vh,
                      extra: Oh && (0, Zk.jsx)(tT, {
                        depth: Oh,
                        store: Bh,
                        t: vh
                      })
                    })]
                  }, hh.id)
                })), (null !== (bh = Xh[fh.length]) && void 0 !== bh ? bh : 0) > 0 && (0, Zk.jsx)(iT, {
                  amount: Xh[fh.length],
                  t: vh
                }), Vh.also.length > 0 && (0, Zk.jsx)(fT, {
                  also: Vh.also,
                  view: Vh,
                  t: vh
                })]
              }), kh && Vh.reward && (0, Zk.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [vh(`${FR}questReward`), (0, Zk.jsx)(DR, {
                  item: Vh.reward
                }), qR(vh, Vh.itemNames[Vh.reward], Vh.reward)]
              })]
            }), Vh.side && (0, Zk.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [LV(Vh, Date.now()) && (0, Zk.jsx)(YT, {
                pulse: Vh.sideCameUpAt
              }), (0, Zk.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: vh(`${FR}questSide`)
              }), (0, Zk.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: vh(`${FR}${Vh.side.name[0]}`, zR(Vh.side.name[1]))
              }), (0, Zk.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, Zk.jsx)(rR, {
                  row: Vh.side.row,
                  view: Vh,
                  t: vh
                })
              })]
            })]
          })
        })
      })
    }
    const LT = "baf2ToastView";
    class pT {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = hh, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: hh,
          holdMs: bh
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const hh = this.dropCovered();
          hh && this.show(hh.message, hh.holdMs)
        }), 250));
        const Bh = this.dropCovered();
        null !== Bh && (Bh.holdMs > 0 || "baf2ToastCelebrate" === Bh.message.baf2ToastStyle) && "baf2ToastCelebrate" !== hh.baf2ToastStyle && this.show(Bh.message, Bh.holdMs);
        const xh = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== hh.baf2ToastStyle && xh > 0) return this.pending = {
          message: hh,
          holdMs: bh
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const hh = this.pending;
          this.pending = null, hh && this.present(hh.message, hh.holdMs)
        }), xh));
        this.present(hh, bh)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(hh, bh) {
        this.clearTimers(), this.pending = null;
        const Bh = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: hh.baf2ToastText,
          style: hh.baf2ToastStyle,
          swapped: Bh,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === hh.baf2ToastStyle ? 1500 : bh), this.OW();
        const xh = Math.min(8e3, Math.max(1e3, hh.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), xh)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.OW(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.OW()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const hh = this.covering;
        return this.covering = null, hh
      }
      OW() {
        mV.i.OW(LT, this.view, !0)
      }
    }
    var dT = Bh(66),
      IT = Bh(1916);
    const JT = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function ST(hh) {
      let {
        store: bh
      } = hh;
      const Bh = (0, SR.i)(LT, bh.get()),
        xh = null !== (0, OV.s)(),
        Vh = Bh && (0, Zk.jsxs)("div", {
          className: RV()("Baf2Toast", JT[Bh.style], {
            Swapped: Bh.swapped,
            Leaving: Bh.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Bh.style && (0, Zk.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, Zk.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, Zk.jsx)(fV.c, {
              text: Bh.text
            })
          })]
        }, Bh.id);
      return xh ? (0, dT.createPortal)((0, Zk.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: Vh
      }), (0, IT.e)()) : (0, Zk.jsx)(TT.g, {
        children: Vh
      })
    }
    const aT = "baf2AreaView";
    class NT {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(hh, bh) {
        bh && function(hh) {
          return "home" === hh.baf2AreaPlace && void 0 !== hh.baf2AreaNameText
        }(hh) ? this.held = hh : this.show(hh)
      }
      release() {
        const hh = this.held;
        null !== hh && this.show(hh)
      }
      show(hh) {
        this.clearTimer(), this.held = null;
        const bh = void 0 === hh.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: hh,
          ms: bh
        }, this.OW(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.OW()
        }), bh)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      OW() {
        mV.i.OW(aT, this.view, !0)
      }
    }

    function gT(hh) {
      var bh;
      let {
        store: Bh
      } = hh;
      const {
        t: xh
      } = (0, TV.D)(), Vh = (0, SR.i)(aT, Bh.get());
      if (!Vh) return null;
      const {
        area: kh
      } = Vh, Oh = kh.baf2AreaResetMinutes;
      return (0, Zk.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": kh.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${Vh.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, Zk.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), kh.baf2AreaHeading && (0, Zk.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: xh(kh.baf2AreaHeading)
        }), (0, Zk.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (bh = kh.baf2AreaNameText) && void 0 !== bh ? bh : xh(kh.baf2AreaName)
        }), kh.baf2AreaNote && (0, Zk.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: xh(kh.baf2AreaNote)
        }), void 0 !== Oh && (0, Zk.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: xh("buildAFactory2Game:areaWildsReset", {
            time: Ok(xh, 60 * Oh)
          })
        })]
      }, Vh.id)
    }
    const FT = "baf2GearGauge";
    class sT {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      jW(hh) {
        var bh;
        if (this.clearLinger(), null === hh.gearPowerKind) return void this.set(null);
        const Bh = "jetpack" === hh.gearPowerKind && (xh = hh.gearChargeState, Vh = hh.gearCharge, "flying" === xh || "charging" === xh || "outOfCharge" === xh || "ceiling" === xh || "offPlot" === xh || "noPower" === xh && Vh <= 0);
        var xh, Vh;
        const kh = !0 === (null === (bh = this.view) || void 0 === bh ? void 0 : bh.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          Oh = Bh || "jetpack" === hh.gearPowerKind && kh;
        this.set({
          gauge: hh,
          jetShown: Oh
        }), Oh && !Bh && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(hh) {
        this.view = hh, mV.i.OW(FT, hh, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const qT = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function zT(hh) {
      let {
        store: bh
      } = hh;
      const Bh = (0, SR.i)(FT, bh.get());
      return Bh ? "jetpack" === Bh.gauge.gearPowerKind ? (0, Zk.jsx)(cT, {
        view: Bh
      }) : (0, Zk.jsx)(DT, {
        gauge: Bh.gauge
      }) : null
    }

    function cT(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), {
        gauge: xh
      } = bh, Vh = xh.gearChargeMax > 0 ? Math.max(0, Math.min(1, xh.gearCharge / xh.gearChargeMax)) : 0, kh = qT[xh.gearChargeState], Oh = kh ? Bh(kh) : null;
      return (0, Zk.jsxs)("div", {
        className: RV()("Baf2JetArc", {
          Shown: bh.jetShown,
          Low: Vh < .2,
          Warm: Vh >= .2 && Vh < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - Vh)
        },
        "aria-hidden": !bh.jetShown,
        children: [(0, Zk.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, Zk.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: jT,
            pathLength: 100
          }), (0, Zk.jsx)("path", {
            className: "Baf2JetArcFill",
            d: jT,
            pathLength: 100
          })]
        }), (0, Zk.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * Vh), "%"]
        }), Oh && (0, Zk.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: Oh
        })]
      })
    }

    function DT(hh) {
      let {
        gauge: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), xh = function(hh, bh) {
        switch (bh.gearPowerKind) {
          case "skyPack":
            return hh("buildAFactory2Game:gearSkyPack", {
              charge: bh.gearCharge,
              max: bh.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return hh("buildAFactory2Game:gearIslandDraw", {
              power: Vb(bh.gearIslandPower),
              cost: Vb(bh.gearCostPerUse)
            });
          case "barrier":
            return hh("buildAFactory2Game:gearBarrier", {
              shield: Math.round(bh.gearCharge),
              max: bh.gearChargeMax,
              power: Vb(bh.gearIslandPower)
            });
          default:
            return null
        }
      }(Bh, bh);
      return null === xh ? null : (0, Zk.jsx)(TT.g, {
        children: (0, Zk.jsx)("div", {
          className: RV()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === bh.gearChargeState || "outOfCharge" === bh.gearChargeState
          }),
          role: "status",
          children: xh
        })
      })
    }
    const jT = (() => {
      const hh = hh => {
        const bh = hh * Math.PI / 180;
        return `${(40*Math.cos(bh)).toFixed(2)} ${(40*Math.sin(bh)).toFixed(2)}`
      };
      return `M ${hh(160)} A 40 40 0 1 1 ${hh(380)}`
    })();
    class eT {
      constructor(hh) {
        this.onElement = hh, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      jW(hh) {
        let bh = hh.baf2LabelsReset || hh.baf2LabelsIsland !== this.island;
        bh && (this.labels.clear(), this.island = hh.baf2LabelsIsland);
        for (const [Bh, xh, Vh, kh, Oh] of hh.baf2LabelsList) {
          const hh = `${Bh},${xh},${Vh}`,
            vh = this.labels.get(hh);
          null === kh ? bh = this.labels.delete(hh) || bh : vh && vh.item === kh && (vh.count === Oh || vh.count >= 0 && Oh >= 0) ? vh.count !== Oh && (vh.count = Oh, this.writeCount(hh, Oh)) : (this.labels.set(hh, {
            key: hh,
            pos: [Bh, xh, Vh],
            item: kh,
            count: Oh
          }), this.writeCount(hh, Oh), bh = !0)
        }
        if (this.changes++, bh) {
          this.snapshot = [...this.labels.values()];
          for (const hh of this.listeners) hh()
        }
      }
      bindCount(hh) {
        const bh = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${hh}`;
        let Bh = this.countRefs.get(bh);
        return Bh || (Bh = Bh => {
          var xh, Vh;
          Bh ? (this.countElements.set(bh, Bh), this.writeCount(hh, null !== (xh = null === (Vh = this.labels.get(hh)) || void 0 === Vh ? void 0 : Vh.count) && void 0 !== xh ? xh : -1)) : (this.countElements.delete(bh), this.countRefs.delete(bh))
        }, this.countRefs.set(bh, Bh)), Bh
      }
      setCountWords(hh) {
        this.countWords = hh;
        for (const [bh, Bh] of this.labels) this.writePart(`words|${bh}`, hh(Bh.count), Bh.count)
      }
      writeCount(hh, bh) {
        this.writePart(`bare|${hh}`, Vk(bh), bh), this.countElements.has(`words|${hh}`) && this.writePart(`words|${hh}`, this.countWords(bh), bh)
      }
      writePart(hh, bh, Bh) {
        const xh = this.countElements.get(hh);
        if (!xh || Bh < 0) return;
        const Vh = xh.firstChild;
        Vh && 3 === Vh.nodeType && !Vh.nextSibling ? Vh.nodeValue !== bh && (Vh.nodeValue = bh) : xh.textContent !== bh && (xh.textContent = bh)
      }
      list() {
        return this.snapshot
      }
      at(hh) {
        return this.labels.get(`${hh[0]},${hh[1]},${hh[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      bind(hh) {
        let bh = this.refs.get(hh);
        return bh || (bh = bh => {
          const Bh = this.elements.get(hh);
          var xh, Vh;
          Bh && (null === (xh = this.onElement) || void 0 === xh || xh.call(this, Bh, !1));
          bh ? (this.elements.set(hh, bh), null === (Vh = this.onElement) || void 0 === Vh || Vh.call(this, bh, !0)) : (this.elements.delete(hh), this.refs.delete(hh))
        }, this.refs.set(hh, bh)), bh
      }
      onAfterRender(hh, bh, Bh, xh) {
        for (const Vh of this.snapshot) {
          const kh = this.elements.get(Vh.key);
          if (!kh) continue;
          if (xh(Vh.key)) {
            (0, zW.e)(kh, !0);
            continue
          }
          const Oh = (0, yW.c)(kh, hh, bh, Vh.pos, 1.1, 24);
          Oh && Bh.add(Oh, kh, 0, !1)
        }
      }
    }
    const GT = (0, xh.memo)((function(hh) {
        let {
          item: bh
        } = hh;
        return (0, Zk.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, Zk.jsx)(tV.e, {
            itemName: bh,
            amount: 0
          })
        })
      })),
      yT = (0, xh.memo)((function(hh) {
        let {
          label: bh,
          bindRef: Bh,
          countRef: xh,
          wordsRef: Vh
        } = hh;
        return (0, Zk.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Bh,
          hidden: !0,
          children: [(0, Zk.jsx)(GT, {
            item: bh.item
          }), bh.count >= 0 && (0, Zk.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, Zk.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: Vh
            }), (0, Zk.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: xh
            })]
          })]
        })
      })),
      PT = (0, xh.memo)((function(hh) {
        let {
          store: bh
        } = hh;
        const {
          t: Bh
        } = (0, TV.D)(), [Vh, kh] = (0, xh.useState)((() => bh.list()));
        return (0, xh.useEffect)((() => (kh(bh.list()), bh.subscribe((() => {
          kh(bh.list())
        })))), [bh]), (0, xh.useEffect)((() => {
          bh.setCountWords((hh => Bh("buildAFactory2Game:labelSiloCount", {
            count: Vk(hh)
          })))
        }), [bh, Bh]), (0, Zk.jsx)("div", {
          className: "Baf2IslandLabels",
          children: Vh.map((hh => -2 === hh.count ? null : (0, Zk.jsx)(yT, {
            label: hh,
            bindRef: bh.bind(hh.key),
            countRef: bh.bindCount(hh.key),
            wordsRef: bh.bindCount(hh.key, "words")
          }, hh.key)))
        })
      })),
      rT = {
        read: () => !0,
        write: () => {}
      };

    function UT(hh) {
      return `${hh[0]},${hh[1]},${hh[2]}`
    }

    function AT(hh) {
      let [bh, Bh, xh, Vh, kh, Oh, vh, Zh, Rh, nh, oh, Wh] = hh;
      const Th = void 0 === oh || void 0 === Wh ? function(hh) {
        return [Math.floor((hh - 1) / 2), 0]
      }(kh) : [oh, Wh];
      return {
        kind: 0 === Zh ? "reactor" : "battery",
        box: SB([bh, Bh, xh], Vh, kh, Oh, vh, Th),
        formed: 1 === Rh,
        level: nh
      }
    }
    class MT {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rT;
        this.guideSetting = hh, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = hh.read()
      }
      jW(hh) {
        var bh;
        const Bh = new Map;
        for (const xh of hh.baf2RxPlanList) {
          const hh = AT(xh);
          Bh.set(UT(hh.box.ctrl), hh)
        }
        this.plans = Bh, this.layouts = new Map((null !== (bh = hh.baf2RxLayouts) && void 0 !== bh ? bh : []).map((hh => {
          let [bh, Bh, xh, Vh] = hh;
          return [UT([bh, Bh, xh]), Vh]
        }))), this.predicted.clear(), hh.baf2RxFormedAt && (this.formed = {
          ctrl: hh.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const xh of [...this.startersOff]) {
          const hh = Bh.get(xh);
          hh && !hh.formed || this.startersOff.delete(xh)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((hh => this.planByKey(hh)))
      }
      planAt(hh) {
        return this.planByKey(UT(hh))
      }
      predictSize(hh, bh) {
        this.predicted.set(UT(hh), bh), this.changed()
      }
      unpredict(hh) {
        this.predicted.delete(UT(hh)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(hh) {
        var bh;
        const Bh = UT(hh);
        return this.predicted.has(Bh) ? null : null !== (bh = this.layouts.get(Bh)) && void 0 !== bh ? bh : null
      }
      showsStarter(hh) {
        return !this.startersOff.has(UT(hh))
      }
      setStarter(hh, bh) {
        const Bh = UT(hh);
        bh ? this.startersOff.delete(Bh) : this.startersOff.add(Bh), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(hh) {
        this.guide = hh, this.guideSetting.write(hh), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(hh) {
        const bh = this.plans.get(hh);
        if (!bh) return null;
        const Bh = this.predicted.get(hh);
        return Bh ? {
          ...bh,
          box: NB(bh.box, bh.kind, Bh[0], Bh[1], Bh[2])
        } : bh
      }
      changed() {
        this.version++;
        for (const hh of this.listeners) hh()
      }
    }
    var ET = Bh(889),
      uT = Bh(66008);

    function hH(hh, bh) {
      const Bh = hh.w - 2,
        xh = hh.d - 2;
      return 1 === function(hh, bh, Bh, xh) {
        const [Vh, kh, Oh] = hh;
        if (Number(Vh <= 2) + Number(kh <= 2) + Number(Oh <= 2) >= 2) return function(hh, bh, Bh) {
          return (hh + bh + Bh) % 2 === 0 ? 1 : 3
        }(bh, Bh, xh);
        const [vh, Zh] = Vh >= kh && Vh >= Oh ? [Bh, xh] : kh >= Oh ? [bh, xh] : [bh, Bh];
        return vh % 2 === 0 && Zh % 2 === 0 ? 1 : 3
      }([Bh, hh.h - 2, xh], bh % Bh, Math.floor(bh / (Bh * xh)), Math.floor(bh / Bh) % xh) ? "rod" : "channel"
    }

    function bH(hh, bh, Bh) {
      if ("reactor" !== hh.kind || hh.formed || !bh) return !1;
      const xh = sB(hh.box);
      for (let Vh = 0; Vh < xh; Vh++) {
        const hh = Bh(Vh);
        if (null !== hh && mB(hh)) return !1
      }
      return !0
    }

    function BH(hh, bh, Bh, xh, Vh) {
      var kh;
      let Oh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const vh = eB(hh.box, bh),
        Zh = rB(hh.kind, vh, Bh);
      if ("wrong" === Zh || "blocked" === Zh) return "wrong";
      if (!Vh) return null;
      if ("inside" === vh && "reactor" === hh.kind && "Air" === wB(Bh)) {
        if (null !== Oh) {
          var Rh;
          const Bh = go[Fo(Oh, GB(hh.box, bh))];
          return Bh && null !== (Rh = VZ(Bh)) && void 0 !== Rh ? Rh : null
        }
        if (xh) return hH(hh.box, GB(hh.box, bh))
      }
      if ("missing" !== Zh) return null;
      const nh = UB(hh.kind, vh);
      return null === nh ? null : null !== (kh = VZ(nh)) && void 0 !== kh ? kh : null
    }
    const xH = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function VH(hh, bh, Bh) {
      const xh = Bh => {
        const xh = bh(DB(hh.box, Bh));
        return null !== xh && function(hh, bh) {
          return "reactor" !== hh.kind || bh !== zB(hh.box) && "inside" !== eB(hh.box, bh)
        }(hh, Bh) && "ok" !== rB(hh.kind, eB(hh.box, Bh), xh)
      };
      if (Bh) {
        const kh = jB(hh.box, [Math.floor(Bh[0]), Math.floor(Bh[1]), Math.floor(Bh[2])]);
        if (kh >= 0 && (xh(kh) || (Vh = kh, "reactor" === hh.kind && "inside" === eB(hh.box, Vh) && "Air" === bh(DB(hh.box, Vh))))) return kh
      }
      var Vh;
      const kh = sB(hh.box);
      for (let Oh = 0; Oh < kh; Oh++)
        if (xh(Oh)) return Oh;
      return -1
    }

    function kH(hh, bh) {
      return Math.floor(bh / (hh.w * hh.d))
    }

    function OH(hh, bh, Bh) {
      return Bh >= 0 && kH(hh, bh) > kH(hh, Bh)
    }

    function vH(hh, bh) {
      return bh >= 0 && hh.h >= 3 && kH(hh, bh) === hh.h - 1
    }

    function ZH(hh) {
      const bh = wB(hh);
      return bh === ZB || "Collider" === bh || "Laser" === bh || bh.startsWith("_Collider ")
    }

    function RH(hh, bh, Bh, xh) {
      if (xh(hh)) return null;
      if (!xH.every((bh => {
          let [xh, Vh, kh] = bh;
          const Oh = Bh([hh[0] + xh, hh[1] + Vh, hh[2] + kh]);
          return null !== Oh && !pB("reactor", Oh) && "reactor" !== lB(Oh)
        }))) return null;
      const Vh = dB("reactor").min,
        kh = SB([hh[0], hh[1], hh[2]], function(hh, bh) {
          const Bh = bh[0] - (hh[0] + .5),
            xh = bh[2] - (hh[2] + .5);
          return Math.abs(Bh) >= Math.abs(xh) ? Bh >= 0 ? 2 : 4 : xh >= 0 ? 1 : 3
        }(hh, bh), Vh, Vh, Vh, aB("reactor", Vh)),
        Oh = zB(kh);
      let vh = !0;
      for (let Zh = 0; Zh < sB(kh) && vh; Zh++) {
        if (Zh === Oh) continue;
        const hh = DB(kh, Zh),
          bh = Bh(hh);
        vh = !xh(hh) && (null === bh || !ZH(bh))
      }
      return {
        box: kh,
        fits: vh
      }
    }
    const nH = xZ,
      oH = "baf2Goal",
      WH = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      TH = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      HH = .4;

    function tH(hh, bh) {
      let [Bh, xh, Vh] = hh;
      const kh = (0, uT.t)([Bh - .02, xh - .02, Vh - .02], [Bh + 1.02, xh + 1.02, Vh + 1.02], .07);
      return bh && (kh.push([
        [Bh + .5, xh + 1 + .7, Vh + .5],
        [.08, 1.4, .08]
      ]), kh.push([
        [Bh + .5, xh + 1 + 1.4 + .2, Vh + .5],
        [HH, HH, HH]
      ])), kh
    }

    function fH(hh, bh) {
      let [Bh, xh, Vh] = bh;
      return hh.isBlockInLoadedChunk(Bh, xh, Vh) ? hh.blockIdToBlockName(hh.getBlockId(Bh, xh, Vh)) : null
    }
    let XH = null;
    const KH = new Set;
    let mH = null;

    function wH(hh) {
      XH = hh;
      for (const bh of KH) bh(hh)
    }
    class lH {
      constructor(hh) {
        var bh;
        this.plans = hh, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (bh = hh => {
          var bh, Bh;
          this.setGoal(null !== (bh = null === hh || void 0 === hh ? void 0 : hh.goal) && void 0 !== bh ? bh : null, null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.startsBattery) && void 0 !== Bh && Bh)
        }, mH ??= [mV.i.subscribe("setDirectionArrow", (hh => {
          let {
            id: bh,
            position: Bh,
            text: xh
          } = hh;
          bh === oH && wH({
            goal: [Math.floor(Bh[0]), Math.floor(Bh[1]), Math.floor(Bh[2])],
            startsBattery: JSON.stringify(null !== xh && void 0 !== xh ? xh : null).includes("arrowStartBattery")
          })
        })), mV.i.subscribe("clearDirectionArrow", (hh => {
          let {
            id: bh
          } = hh;
          null !== bh && bh !== oH || wH(null)
        }))], KH.add(bh), bh(XH), () => {
          KH.delete(bh)
        })
      }
      onAfterRender(hh, bh) {
        const Bh = performance.now();
        if (this.cues.length > 0) {
          const bh = .55 + .45 * Math.sin(Bh / 1100 * Math.PI * 2);
          for (const Bh of this.cues) hh.setGameMesh(Bh, {
            visibility: bh
          })
        }
        if (Bh - this.lastCheckMs < 150) return;
        this.lastCheckMs = Bh;
        const xh = this.plans.all().filter((hh => {
            const [Bh, xh, Vh] = hh.box.ctrl;
            return (!hh.formed || null !== this.plans.layoutOf(hh.box.ctrl)) && (Bh - bh[0]) ** 2 + (xh - bh[1]) ** 2 + (Vh - bh[2]) ** 2 <= 2304
          })),
          Vh = function(hh, bh) {
            const Bh = ET.l.KW,
              xh = new Map;
            for (const kh of bh) {
              const bh = DB(kh.box, 0),
                Oh = DB(kh.box, sB(kh.box) - 1),
                vh = [Math.min(bh[0], Oh[0]), Math.min(bh[1], Oh[1]), Math.min(bh[2], Oh[2])].map((hh => Math.floor(hh / Bh))),
                Zh = [Math.max(bh[0], Oh[0]), Math.max(bh[1], Oh[1]), Math.max(bh[2], Oh[2])].map((hh => Math.floor(hh / Bh)));
              for (let Bh = vh[0]; Bh <= Zh[0]; Bh++)
                for (let bh = vh[1]; bh <= Zh[1]; bh++)
                  for (let kh = vh[2]; kh <= Zh[2]; kh++) {
                    var Vh;
                    xh.set(`${Bh},${bh},${kh}`, null !== (Vh = hh.getChunkVersion(Bh, bh, kh)) && void 0 !== Vh ? Vh : -1)
                  }
            }
            return xh
          }(hh, xh);
        this.plans.getVersion() === this.storeVersion && (function(hh, bh) {
          if (hh.size !== bh.size) return !1;
          for (const [Bh, xh] of hh)
            if (bh.get(Bh) !== xh) return !1;
          return !0
        }(Vh, this.chunkVersions) || Bh - this.lastRescanMs < 600) || (this.lastRescanMs = Bh, this.storeVersion = this.plans.getVersion(), this.chunkVersions = Vh, this.redraw(hh, xh))
      }
      dispose(hh) {
        this.unwatch(), XH = null, this.clearMeshes(hh), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(hh, bh) {
        var Bh;
        (null === hh || void 0 === hh ? void 0 : hh.join()) === (null === (Bh = this.goal) || void 0 === Bh ? void 0 : Bh.join()) && bh === this.startsBattery || (this.goal = hh, this.startsBattery = bh, this.storeVersion = -1)
      }
      redraw(hh, bh) {
        const Bh = bh => fH(hh, bh),
          xh = new Map,
          Vh = [],
          kh = this.plans.guideOn();
        for (const Rh of bh) {
          const hh = kh && bH(Rh, this.plans.showsStarter(Rh.box.ctrl), (hh => Bh(DB(Rh.box, hh)))),
            bh = "reactor" === Rh.kind ? this.plans.layoutOf(Rh.box.ctrl) : null,
            Oh = kh && !Rh.formed ? VH(Rh, Bh, this.goal) : -1;
          Oh >= 0 && Vh.push([DB(Rh.box, Oh), vH(Rh.box, Oh)]);
          const vh = sB(Rh.box);
          for (let Vh = 0; Vh < vh; Vh++) {
            const vh = DB(Rh.box, Vh),
              Zh = Bh(vh),
              nh = null === Zh ? null : BH(Rh, Vh, Zh, hh, kh, bh);
            if (null !== nh) {
              const hh = "wrong" !== nh && OH(Rh.box, Vh, Oh),
                bh = hh ? `${nh}Dim` : nh;
              let Bh = xh.get(bh);
              Bh || (Bh = {
                draw: {
                  ghost: nh,
                  dim: hh
                },
                list: []
              }, xh.set(bh, Bh)), Bh.list.push(vh)
            }
          }
        }
        if (kh && this.startsBattery && this.goal) {
          const [hh, bh, Vh] = this.goal, kh = [];
          for (const [xh, Oh, vh] of WH) {
            const Zh = [hh + xh, bh + Oh, Vh + vh];
            "Air" === Bh(Zh) && kh.push(Zh)
          }
          if (kh.length > 0) {
            var Oh;
            const hh = null !== (Oh = xh.get("cell")) && void 0 !== Oh ? Oh : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            hh.list.push(...kh), xh.set("cell", hh)
          }
        }
        const vh = [...xh.keys()].sort(),
          Zh = [...vh.map((hh => `${hh}:${xh.get(hh).list.join(";")}`)), `cue:${Vh.join(";")}`].join("|");
        if (Zh !== this.shownKey) {
          this.shownKey = Zh, this.clearMeshes(hh);
          for (const bh of vh) {
            const {
              draw: Bh,
              list: Vh
            } = xh.get(bh);
            this.meshes.push(this.build(hh, Bh, Vh))
          }
          for (const [bh, Bh] of Vh) this.cues.push((0, uT.l)(hh, tH(bh, Bh), TH))
        }
      }
      build(hh, bh, Bh) {
        let {
          ghost: xh,
          dim: Vh
        } = bh;
        const {
          size: kh,
          colour: Oh,
          alpha: vh
        } = nH[xh], Zh = Bh[0], Rh = [], nh = [];
        for (const [oh, Wh, Th] of Bh)(0, uT.f)(Rh, nh, [oh - Zh[0] + .5, Wh - Zh[1] + .5, Th - Zh[2] + .5], [kh, kh, kh]);
        return hh.createGameMesh({
          positions: Rh,
          indices: nh
        }, {
          rgb: Oh,
          alpha: vh * (Vh ? .3 : 1)
        }, Zh)
      }
      clearMeshes(hh) {
        for (const bh of [...this.meshes, ...this.cues]) hh.disposeGameMesh(bh);
        this.meshes = [], this.cues = []
      }
    }
    const CH = [.56, .83, 1],
      iH = [1, .3, .25];
    class YH {
      constructor(hh) {
        this.plans = hh, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(hh, bh, Bh) {
        var xh;
        const Vh = performance.now();
        if (Vh - this.lastCheckMs < 150) return;
        this.lastCheckMs = Vh;
        const kh = bh => fH(hh, bh),
          Oh = null === (xh = hh.eD(bh)) || void 0 === xh ? void 0 : xh.name,
          vh = Oh && "Reactor Frame" === wB(Oh) ? hh.getTargetedBlock() : null,
          Zh = vh ? [vh.bS[0], vh.bS[1], vh.bS[2]] : null,
          Rh = null !== Zh && "Air" === kh(Zh) && Zh.every(((hh, bh) => Math.abs(hh + .5 - Bh[bh]) <= 8)) ? RH(Zh, Bh, kh, (hh => this.inPlan(hh))) : null,
          nh = Rh ? `${Rh.box.ctrl.join()}|${Rh.box.rot}|${Rh.fits}` : "";
        nh !== this.shownKey && this.show(hh, nh, Rh)
      }
      dispose(hh) {
        this.clear(hh), this.shownKey = ""
      }
      inPlan(hh) {
        return this.plans.all().some((bh => jB(bh.box, hh) >= 0))
      }
      show(hh, bh, Bh) {
        if (this.clear(hh), this.shownKey = bh, !Bh) return;
        const {
          box: xh,
          fits: Vh
        } = Bh, kh = Vh ? CH : iH, {
          lo: Oh,
          hi: vh
        } = nZ(xh);
        this.meshes.push((0, uT.l)(hh, (0, uT.t)(Oh, vh, .05), {
          rgb: kh,
          alpha: 1
        }));
        const Zh = [],
          Rh = DB(xh, 0)[1];
        for (let nh = 0; nh < xh.w * xh.d; nh++) {
          const [hh, , bh] = DB(xh, nh);
          Zh.push([
            [hh + .5, Rh + .02 + .01, bh + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, uT.l)(hh, Zh, {
          rgb: kh,
          alpha: .25
        }))
      }
      clear(hh) {
        for (const bh of this.meshes) hh.disposeGameMesh(bh);
        this.meshes = []
      }
    }
    const QH = "buildAFactory2Game:";

    function LH(hh, bh, Bh) {
      const xh = hh => {
          const [Bh, xh, Vh] = hh.box.ctrl;
          return Bh === bh[0] && xh === bh[1] && Vh === bh[2]
        },
        Vh = hh.find((hh => xh(hh) || jB(hh.box, bh) >= 0));
      if (!Vh) return null;
      const kh = function(hh, bh, Bh) {
        const {
          w: xh,
          h: Vh,
          d: kh
        } = hh.box, Oh = "reactor" === hh.kind ? `${QH}rxTitle` : `${QH}batTitle`;
        if (hh.formed) return {
          key: `${QH}lookPlanFormed`,
          kindKey: Oh,
          w: xh,
          h: Vh,
          d: kh,
          count: 0
        };
        let vh = 0,
          Zh = 0;
        for (let nh = 0; nh < sB(hh.box); nh++) {
          const bh = Bh(DB(hh.box, nh)),
            xh = null === bh ? "ok" : rB(hh.kind, eB(hh.box, nh), bh);
          vh += "missing" === xh ? 1 : 0, Zh += "wrong" === xh || "blocked" === xh ? 1 : 0
        }
        const Rh = function(hh, bh, Bh) {
          if (bh < 0 || null === Bh) return;
          const xh = eB(hh.box, bh),
            Vh = rB(hh.kind, xh, Bh);
          return "blocked" === Vh ? `${QH}lookWhy_blocked` : "wrong" === Vh ? "ctrl" === xh ? `${QH}lookWhy_ctrl` : `${QH}lookWhy_reactor_${xh}` : void 0
        }(hh, jB(hh.box, bh), Bh([bh[0], bh[1], bh[2]]));
        if (vh > 0) return {
          key: `${QH}lookPlanToBuild`,
          kindKey: Oh,
          w: xh,
          h: Vh,
          d: kh,
          count: vh,
          why: Rh
        };
        if (Zh > 0) return {
          key: `${QH}lookPlanTakeOut`,
          kindKey: Oh,
          w: xh,
          h: Vh,
          d: kh,
          count: Zh,
          why: Rh
        };
        return {
          key: "reactor" === hh.kind ? `${QH}lookPlanNoRods` : `${QH}lookPlanDone`,
          kindKey: Oh,
          w: xh,
          h: Vh,
          d: kh,
          count: 0
        }
      }(Vh, bh, Bh);
      return "reactor" === Vh.kind && xh(Vh) ? {
        ...kh,
        ctrl: !0
      } : kh
    }

    function pH(hh, bh) {
      return hh === bh || null !== hh && null !== bh && hh.key === bh.key && hh.kindKey === bh.kindKey && hh.w === bh.w && hh.h === bh.h && hh.d === bh.d && hh.count === bh.count && hh.why === bh.why && hh.ctrl === bh.ctrl
    }

    function dH() {
      return performance.now()
    }
    class IH {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dH;
        this.now = hh, this.sentAt = void 0, this.sentAt = hh()
      }
      answered() {
        return this.age() > lV.d
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class JH {
      constructor() {
        this.echoes = []
      }
      add(hh) {
        this.echoes = this.echoes.filter((hh => !hh.answered())), this.echoes.push(hh)
      }
      answered() {
        var hh, bh;
        return null === (hh = null === (bh = this.echoes.at(-1)) || void 0 === bh ? void 0 : bh.answered()) || void 0 === hh || hh
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((hh => hh.answered()))
      }
      age() {
        var hh, bh;
        return null !== (hh = null === (bh = this.echoes.at(-1)) || void 0 === bh ? void 0 : bh.age()) && void 0 !== hh ? hh : null
      }
      clear() {
        this.echoes = []
      }
    }
    class SH {
      constructor(hh) {
        this.send = hh, this.value = null, this.sent = null, this.echoes = new JH, this.down = !1, this.timer = null
      }
      shown(hh) {
        return null === this.value ? hh : this.down || this.value !== this.sent ? this.value : hh === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), hh) : this.value
      }
      pendingFor(hh) {
        return null !== this.value && this.value === this.sent && hh !== this.value ? this.echoes.age() : null
      }
      assume(hh, bh) {
        this.disarm(), this.down = !1, this.value = hh, this.sent = hh, this.echoes.clear(), this.echoes.add(bh)
      }
      press() {
        this.down = !0
      }
      drag(hh) {
        this.value = hh, this.arm(this.down ? 1e3 : 400)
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
      arm(hh) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), hh)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class aH {
      constructor() {
        this.pending = new Map
      }
      set(hh, bh, Bh) {
        var xh;
        const Vh = null !== (xh = this.pending.get(hh)) && void 0 !== xh ? xh : {
          on: bh,
          echoes: new JH
        };
        Vh.on = bh, Vh.echoes.add(Bh), this.pending.set(hh, Vh)
      }
      shown(hh) {
        let bh = hh;
        for (const [Bh, {
            on: xh,
            echoes: Vh
          }] of this.pending) 0 !== (hh & Bh) === xh && Vh.agreeCounts() || Vh.answered() ? this.pending.delete(Bh) : bh = xh ? bh | Bh : bh & ~Bh;
        return bh
      }
      pendingMask() {
        let hh = 0;
        for (const bh of this.pending.keys()) hh |= bh;
        return hh
      }
      pendingFor(hh) {
        let bh = null;
        for (const [xh, {
            on: Vh,
            echoes: kh
          }] of this.pending) {
          if (void 0 !== hh && 0 !== (hh & xh) === Vh) continue;
          const Oh = kh.age();
          var Bh;
          if (null !== Oh) bh = Math.max(null !== (Bh = bh) && void 0 !== Bh ? Bh : 0, Oh)
        }
        return bh
      }
      clear() {
        this.pending.clear()
      }
    }
    class NH {
      constructor() {
        this.dims = null, this.echoes = new JH, this.unmet = null
      }
      shown(hh) {
        var bh;
        return this.dims && (gH(this.dims, hh) && this.echoes.agreeCounts() || this.echoes.answered()) && (gH(this.dims, hh) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (bh = this.dims) && void 0 !== bh ? bh : hh
      }
      takeUnmet() {
        const hh = this.unmet;
        return this.unmet = null, hh
      }
      set(hh, bh) {
        this.dims = hh, this.echoes.add(bh)
      }
      pendingFor(hh) {
        return null === this.dims || hh && gH(this.dims, hh) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function gH(hh, bh) {
      return hh[0] === bh[0] && hh[1] === bh[1] && hh[2] === bh[2]
    }
    class FH {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : dH;
        this.now = hh, this.taps = new Map
      }
      tap(hh, bh, Bh) {
        return !this.busy(hh) && (this.taps.set(hh, {
          at: this.now(),
          done: bh
        }), Bh(), !0)
      }
      settle(hh) {
        for (const [bh, Bh] of [...this.taps]) Bh.done(hh) && this.taps.delete(bh)
      }
      busy(hh) {
        const bh = this.taps.get(hh);
        return !!bh && (!(this.now() - bh.at >= lV.d) || (this.taps.delete(hh), !1))
      }
      busyIds() {
        const hh = new Set;
        for (const bh of [...this.taps.keys()]) this.busy(bh) && hh.add(bh);
        return hh
      }
      clear() {
        this.taps.clear()
      }
    }

    function sH() {
      return performance.now()
    }

    function qH(hh) {
      const bh = hh.baf2RxNeed.map((hh => {
        let [bh, Bh] = hh;
        return [bh, Bh]
      }));
      return JSON.stringify([hh.baf2RxFormed, bh, hh.baf2RxBad, hh.baf2RxCells])
    }

    function zH(hh, bh) {
      const Bh = 0 !== (bh & ah),
        xh = 0 !== (hh.baf2RxFlags & ah);
      return !Bh || xh || "running" !== hh.baf2RxState && "idle" !== hh.baf2RxState ? !Bh && xh && "scram" === hh.baf2RxState && hh.baf2RxFuel > 0 ? "idle" : hh.baf2RxState : "scram"
    }

    function cH(hh) {
      return JSON.stringify([hh.baf2BatFormed, hh.baf2BatNeed, hh.baf2BatBad])
    }

    function DH(hh) {
      return hh.join(",")
    }
    class jH {
      constructor() {
        this.listeners = new Set
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      notify() {
        for (const hh of this.listeners) hh()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class eH {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(hh, bh) {
        this.lastAt = hh, this.lastUntil = hh + bh
      }
      answered(hh) {
        return this.lastAt >= hh || hh < this.lastUntil
      }
    }
    class GH {
      constructor(hh, bh) {
        this.send = hh, this.now = bh, this.hold = new NH, this.picked = null, this.notTaken = null
      }
      shown(hh) {
        const bh = this.hold.shown(hh);
        if (this.hold.takeUnmet() && this.picked) {
          var Bh;
          const {
            plans: bh,
            ctrl: xh,
            at: Vh
          } = this.picked;
          this.picked = null, bh.unpredict(xh), null === (Bh = this.notTaken) || void 0 === Bh || Bh.call(this, hh, Vh)
        }
        return bh
      }
      pendingFor(hh) {
        return this.hold.pendingFor(hh)
      }
      AH(hh, bh, Bh) {
        hh.predictSize(bh, Bh), this.picked = {
          plans: hh,
          ctrl: bh,
          at: this.now()
        }, this.send(Sh(bh, "plan", ...Bh)), this.hold.set(Bh, new IH(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class yH {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : sH;
        this.plans = hh, this.readInterior = bh, this.sendRequest = Bh, this.now = xh, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new aH, this.throttle = void 0, this.oneShots = void 0, this.listeners = new jH, this.redraw = null, this.size = new GH(Bh, xh), this.oneShots = new FH(xh), this.throttle = new SH((hh => this.sendEchoed("throttle", hh)))
      }
      set(hh) {
        !hh.baf2RxOpen && this.raw && DH(this.raw.baf2RxAt) === DH(hh.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(hh), this.OW(hh)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(hh) {
        this.size.notTaken = hh
      }
      resize(hh) {
        this.raw && (this.size.AH(this.plans, this.raw.baf2RxAt, hh), this.OW(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const hh = this.raw.baf2RxAt;
        this.plans.setStarter(hh, !this.plans.showsStarter(hh)), this.OW(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.OW(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.OW(this.raw)
      }
      send(hh) {
        if (this.raw) {
          for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
          this.sendRequest(Sh(this.raw.baf2RxAt, hh, ...Bh))
        }
      }
      tap(hh, bh) {
        this.raw && this.oneShots.tap(hh, function(hh, bh) {
          if ("start" === hh) return hh => 0 === (hh.baf2RxFlags & ah);
          if ("odConfirm" === hh) return hh => 0 !== (hh.baf2RxFlags & Nh);
          const Bh = qH(bh);
          return hh => qH(hh) !== Bh
        }(hh, this.raw), bh) && ("start" === hh && (this.startedAt = this.now()), this.OW(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(ah, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(hh, bh) {
        if (!this.raw) return;
        const Bh = hh === ah ? this.sendEchoed(bh ? "scram" : "start") : this.sendEchoed("od", bh ? 1 : 0);
        this.flags.set(hh, bh, Bh), bh && hh === ah && this.throttle.assume(0, Bh), this.OW(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(hh) {
        this.throttle.drag(hh), this.raw && this.OW(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.OW(this.raw)
      }
      subscribe(hh) {
        return this.listeners.subscribe(hh)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(hh) {
        for (var bh = arguments.length, Bh = new Array(bh > 1 ? bh - 1 : 0), xh = 1; xh < bh; xh++) Bh[xh - 1] = arguments[xh];
        return this.sendRequest(Sh(this.raw.baf2RxAt, hh, ...Bh)), new IH(this.now)
      }
      OW(hh) {
        var bh;
        this.raw = hh;
        const Bh = this.flags.shown(hh.baf2RxFlags),
          xh = {
            ...hh,
            baf2RxFlags: Bh,
            baf2RxTarget: this.throttle.shown(hh.baf2RxTarget),
            baf2RxState: zH(hh, Bh)
          },
          Vh = this.size.shown(xh.baf2RxDims),
          kh = this.throttle.pendingFor(),
          Oh = [this.throttle.pendingFor(hh.baf2RxTarget), this.flags.pendingFor(hh.baf2RxFlags), this.size.pendingFor(hh.baf2RxDims)].some((hh => null !== hh)),
          vh = this.oneShots.busyIds(),
          Zh = xh.baf2RxAt;
        let Rh, nh, oh = null,
          Wh = [Math.max(0, Vh[0] - 2), Math.max(0, Vh[1] - 2), Math.max(0, Vh[2] - 2)];
        if (xh.baf2RxFormed) {
          const [hh, bh, Bh] = xh.baf2RxDims;
          Wh = [Math.max(0, hh - 2), Math.max(0, bh - 2), Math.max(0, Bh - 2)], Rh = Array.from(xh.baf2RxCells, Number), nh = `${Wh.join(",")}:${xh.baf2RxCells}`
        } else {
          var Th;
          const hh = null === (Th = this.plans.planAt(Zh)) || void 0 === Th ? void 0 : Th.box,
            bh = hh ? NB(hh, "reactor", ...Vh) : SB(Zh, 1, ...Vh, aB("reactor", Vh[0])),
            Bh = this.readInterior(bh);
          oh = Sv(Wh, Bh), Rh = Bh, nh = `${Wh.join(",")}:${Bh.join("")}`
        }(null === (bh = this.looksOf) || void 0 === bh ? void 0 : bh.key) !== nh && (this.looksOf = {
          key: nh,
          looks: qv(Wh, Rh)
        }), this.view = {
          status: xh,
          dims: Vh,
          plan: oh,
          inner: Wh,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Zh),
          odConfirmed: this.odConfirmed || 0 !== (xh.baf2RxFlags & ch),
          guide: this.plans.guideOn(),
          throttlePending: null !== kh,
          pendingFlags: this.flags.pendingMask(),
          busy: vh,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (Oh || vh.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.OW(this.raw)
        }), 250))
      }
    }
    class PH {
      constructor(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sH;
        this.plans = hh, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new jH, this.redraw = null, this.size = new GH(bh, Bh), this.oneShots = new FH(Bh)
      }
      set(hh) {
        !hh.baf2BatOpen && this.view && DH(this.view.status.baf2BatAt) === DH(hh.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(hh), this.OW(hh)
      }
      tap(hh, bh) {
        if (!this.view) return;
        const Bh = cH(this.view.status);
        this.oneShots.tap(hh, (hh => cH(hh) !== Bh), bh) && this.OW(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(hh) {
        this.size.notTaken = hh
      }
      resize(hh) {
        this.view && (this.size.AH(this.plans, this.view.status.baf2BatAt, hh), this.OW(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.OW(this.view.status)
      }
      subscribe(hh) {
        return this.listeners.subscribe(hh)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      OW(hh) {
        const bh = this.size.shown(hh.baf2BatDims),
          Bh = this.oneShots.busyIds();
        this.view = {
          status: hh,
          dims: bh,
          capacity: uv(bh, hh.baf2BatDims) ? hh.baf2BatCapacity : Dv(...bh),
          guide: this.plans.guideOn(),
          busy: Bh
        }, this.listeners.notify(), Bh.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.OW(this.view.status)
        }), 250))
      }
    }
    const rH = "buildAFactory2Game:";

    function UH() {
      var hh;
      const bh = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!bh) return null;
      const Bh = bh.querySelector(".ExitButton");
      return function(hh, bh) {
        const Bh = bh ? bh.left - 8 : hh.right;
        return {
          left: hh.left,
          top: hh.top,
          width: Math.max(0, Bh - hh.left),
          height: hh.height
        }
      }(bh.getBoundingClientRect(), null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.getBoundingClientRect()) && void 0 !== hh ? hh : null)
    }
    const AH = (0, xh.memo)((function(hh) {
      let {
        store: bh
      } = hh;
      const {
        t: Bh
      } = (0, TV.D)(), [Vh, kh] = (0, xh.useState)((() => bh.get())), [Oh, vh] = (0, xh.useState)((() => performance.now()));
      (0, xh.useEffect)((() => (kh(bh.get()), bh.subscribe((() => {
        kh(bh.get()), vh(performance.now())
      })))), [bh]);
      const {
        alarm: Zh,
        boomAt: Rh
      } = Vh, nh = null !== Zh && null !== Zh.secs, [oh, Wh] = (0, xh.useState)(null);
      (0, xh.useEffect)((() => {
        if (!nh) return;
        Wh(UH());
        const hh = setInterval((() => {
          vh(performance.now()), Wh(UH())
        }), 250);
        return () => {
          clearInterval(hh)
        }
      }), [nh]);
      const [Th, Hh] = (0, xh.useState)(!1);
      return (0, xh.useEffect)((() => {
        if (Rh === -1 / 0) return;
        Hh(!0);
        const hh = setTimeout((() => {
          Hh(!1)
        }), 1300);
        return () => {
          clearTimeout(hh)
        }
      }), [Rh]), (0, Zk.jsxs)(Zk.Fragment, {
        children: [null !== Zh && (0, Zk.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Bh(Zh.hot ? `${rH}rxAlarmSiren` : `${rH}rxAlarmDamaged`, {
            amount: String(Zh.damage)
          })
        }), null !== Zh && null !== Zh.secs && (0, Zk.jsx)("div", {
          className: oh ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== oh && void 0 !== oh ? oh : void 0,
          "aria-live": "assertive",
          children: Bh(`${rH}rxAlarmCountdown`, {
            amount: String((th = Zh.secs, fh = Oh - Zh.receivedAt, Math.max(1, Math.ceil(th - fh / 1e3))))
          })
        }), Th && (0, Zk.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var th, fh
    }));
    class MH {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      jW(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Bh = hh.baf2RxAlarmAt.join(",");
        let xh = this.snapshot.boomAt;
        if (hh.baf2RxAlarmBoom) this.byReactor.delete(Bh), xh = bh;
        else if (hh.baf2RxAlarmDamage <= 0) this.byReactor.delete(Bh);
        else {
          var Vh;
          this.byReactor.set(Bh, {
            damage: hh.baf2RxAlarmDamage,
            secs: null !== (Vh = hh.baf2RxAlarmSecs) && void 0 !== Vh ? Vh : null,
            hot: !0 === hh.baf2RxAlarmHot,
            receivedAt: bh
          })
        }
        this.OW(xh)
      }
      retain(hh) {
        let bh = !1;
        for (const Bh of [...this.byReactor.keys()]) hh.has(Bh) || (this.byReactor.delete(Bh), bh = !0);
        bh && this.OW(this.snapshot.boomAt)
      }
      has(hh) {
        return this.byReactor.has(hh)
      }
      get() {
        return this.snapshot
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      OW(hh) {
        let bh = null;
        for (const Bh of this.byReactor.values())(!bh || Bh.damage > bh.damage) && (bh = Bh);
        this.snapshot = {
          alarm: bh,
          boomAt: hh
        };
        for (const Bh of this.listeners) Bh()
      }
    }
    const EH = {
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

    function uH(hh) {
      return [hh[0], hh[1], hh[2]]
    }

    function ht(hh) {
      return `${hh[0]},${hh[1]},${hh[2]}`
    }
    class bt {
      constructor(hh) {
        if (this.plans = hh, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var hh;
            return {
              active: this.glows.flatMap((hh => {
                let {
                  record: bh
                } = hh;
                return bh ? [bh] : []
              })),
              log: [...null !== (hh = this.devLog) && void 0 !== hh ? hh : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var hh;
        return null !== (hh = this.devLog) && void 0 !== hh ? hh : []
      }
      check(hh, bh, Bh) {
        const xh = new Set(bh.map((hh => ht(hh.box.ctrl))));
        for (const Oh of function(hh, bh) {
            const Bh = [],
              xh = new Map(hh);
            hh.clear();
            for (const Vh of bh) {
              const bh = UT(Vh.box.ctrl),
                kh = Vh.formed ? Vh.level : 0;
              hh.set(bh, kh), kh > 0 && 0 === xh.get(bh) && Bh.push(Vh)
            }
            return Bh
          }(this.levels, this.plans.all())) xh.has(ht(Oh.box.ctrl)) && this.show(hh, Oh, "on", Bh);
        const Vh = this.plans.lastFormed();
        if (null === Vh || Vh.receivedAt <= this.flashedAt) return null;
        this.flashedAt = Vh.receivedAt;
        const kh = function(hh, bh) {
          var Bh;
          const xh = UT(hh);
          return null !== (Bh = bh.find((hh => UT(hh.box.ctrl) === xh))) && void 0 !== Bh ? Bh : null
        }(Vh.ctrl, bh);
        return kh && this.show(hh, kh, "formed", Bh), kh
      }
      fade(hh, bh) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Bh => {
          let {
            mesh: xh,
            glow: Vh,
            startMs: kh,
            record: Oh
          } = Bh;
          const vh = (bh - kh) / EH[Vh].ms;
          return vh >= 1 ? (hh.disposeGameMesh(xh), Oh && (Oh.endMs = bh), !1) : (hh.setGameMesh(xh, {
            visibility: "formed" === Vh ? 1 - vh : Math.sin(Math.PI * vh)
          }), !0)
        })))
      }
      dispose(hh) {
        for (const {
            mesh: Bh
          }
          of this.glows) hh.disposeGameMesh(Bh);
        this.glows = [], this.levels.clear();
        const bh = "undefined" !== typeof window ? window : null;
        (null === bh || void 0 === bh ? void 0 : bh.baf2Glows) === this.devAccessor && delete bh.baf2Glows
      }
      show(hh, bh, Bh, xh) {
        const {
          lo: Vh,
          hi: kh
        } = nZ(bh.box);
        let Oh = null;
        this.devLog && (Oh = {
          glow: Bh,
          ctrl: uH(bh.box.ctrl),
          lo: uH(Vh),
          hi: uH(kh),
          startMs: xh,
          endMs: null
        }, this.devLog.push(Oh), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(hh, Bh, (0, uT.t)(Vh, kh, EH[Bh].thick)),
          glow: Bh,
          startMs: xh,
          record: Oh
        })
      }
      build(hh, bh, Bh) {
        const xh = (0, uT.l)(hh, Bh, {
          rgb: EH[bh].colour,
          alpha: 1
        });
        return hh.setGameMesh(xh, {
          visibility: 0
        }), xh
      }
    }
    const Bt = 1 / .6,
      xt = {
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
        blendMode: Tv.b.Standard,
        soft: !0
      },
      Vt = {
        ...xt,
        size: [.25, .4],
        count: 2
      };

    function kt(hh) {
      return {
        colours: [hh, hh],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: Tv.b.Add,
        soft: !1
      }
    }
    const Ot = kt([150, 225, 255]),
      vt = kt([185, 145, 255]),
      Zt = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function Rt(hh) {
      const bh = ib[hh];
      return null === bh.fuelSlot || rb(bh) ? Zt.includes(hh) ? vt : Ot : xt
    }
    const nt = {
        kind: "smokePuff"
      },
      ot = [.2, .025, .2];

    function Wt(hh, bh) {
      const [
        [Bh, xh, Vh],
        [kh, Oh, vh]
      ] = hh.colours;
      return {
        texture: hh.soft ? nt : "square_particle",
        capacity: bh,
        minLifeTime: hh.life[0] / Bt,
        maxLifeTime: hh.life[1] / Bt,
        minEmitPower: hh.power[0] * Bt,
        maxEmitPower: hh.power[1] * Bt,
        minSize: hh.size[0],
        maxSize: hh.size[1],
        emitRate: 0,
        gravity: [0, hh.lift * Bt * Bt, 0],
        dir1: [-hh.spread, 1, -hh.spread],
        dir2: [hh.spread, 1, hh.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Bh, xh, Vh, hh.alpha],
          maxColor: [kh, Oh, vh, hh.alpha]
        }, {
          timeFraction: 1,
          minColor: [Bh, xh, Vh, 0],
          maxColor: [kh, Oh, vh, 0]
        }],
        blendMode: hh.blendMode
      }
    }
    class Tt {
      constructor(hh) {
        this.fixed = hh, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(hh, bh, Bh) {
        var xh;
        if (Bh === this.lastFrame) return !1;
        this.lastFrame = Bh;
        const Vh = this.at;
        Vh[0] = bh[0] + .5, Vh[1] = bh[1] + 1.025, Vh[2] = bh[2] + .5;
        const kh = null !== (xh = this.fixed) && void 0 !== xh ? xh : vh() ? Vt : xt;
        let Oh = this.particles.get(kh);
        return Oh || (Oh = hh.createParticles(function(hh) {
          return Wt(hh, Math.ceil(12 * hh.count * hh.life[1]) + hh.count)
        }(kh), {
          pos: Vh,
          half: ot
        }), this.particles.set(kh, Oh)), Oh.moveTo(Vh), Oh.emit(kh.count), !0
      }
      dispose() {
        for (const hh of this.particles.values()) hh.stop();
        this.particles.clear()
      }
    }
    class Ht {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(hh) {
        this.indexed = !0;
        for (const bh of Xb) {
          const Bh = Rt(bh);
          for (let xh = 1; xh <= 4; xh++) {
            const Vh = hh.blockNameToBlockId(`${bh}|meta|rot${xh}|Running`, !0);
            if (null === Vh) continue;
            let kh = this.pufferIndexByStyle.get(Bh);
            void 0 === kh && (kh = this.pufferList.push(new Tt(Bh === xt ? null : Bh)) - 1, this.pufferIndexByStyle.set(Bh, kh)), this.pufferIndexById[Vh] = kh + 1
          }
        }
      }
      onAfterRender(hh, bh) {
        this.indexed || this.index(hh);
        const Bh = performance.now(),
          xh = 0 === this.lastMs ? 0 : Math.min(Bh - this.lastMs, 250) / 1e3;
        this.lastMs = Bh, this.frame++, hh.particlesEnabled() ? (this.scan(hh, bh), this.puff(hh, xh)) : this.sources = []
      }
      dispose() {
        for (const hh of this.pufferList) hh.dispose();
        this.sources = [], this.found = []
      }
      scan(hh, bh) {
        0 === this.scanRow && (this.origin = [Math.floor(bh[0]) - 12, Math.floor(bh[1]) - 6, Math.floor(bh[2]) - 12]);
        const Bh = Math.min(this.scanRow + 16, 325),
          [xh, Vh, kh] = this.origin,
          Oh = this.hits;
        Oh.length = 0;
        for (let vh = this.scanRow; vh < Bh; vh++) {
          const bh = xh + vh % 25,
            Bh = Vh + Math.floor(vh / 25);
          hh.scanBlocks(bh, Bh, kh, bh + 1, Bh + 1, kh + 25, this.pufferIndexById, Oh)
        }
        for (let vh = 0; vh < Oh.length; vh += 4) {
          const hh = Oh[vh + 3];
          this.found.push({
            pos: [Oh[vh], Oh[vh + 1], Oh[vh + 2]],
            iZ: hh,
            puffer: this.pufferList[this.pufferIndexById[hh] - 1]
          })
        }
        this.scanRow = Bh, 325 === Bh && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(hh, bh) {
        const Bh = this.sources.length;
        if (0 !== Bh) {
          this.budget = Math.min(this.budget + Math.min(Bh / 1.2, 12) * bh, 2);
          for (let bh = 0; bh < Bh && this.budget >= 1; bh++) {
            const bh = this.sources[this.cursor % Bh];
            this.cursor = (this.cursor + 1) % Bh, hh.getBlockId(bh.pos[0], bh.pos[1], bh.pos[2]) === bh.iZ && (bh.puffer.puff(hh, bh.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const tt = {
        ...kt([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      ft = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function Xt(hh) {
      return 0 === hh.spots.length ? 0 : Math.min(1 * hh.level, 4)
    }

    function Kt(hh) {
      return 0 === hh.glass.length ? 0 : Math.min(.75 * hh.level, 3)
    }

    function mt(hh) {
      return `${hh.ctrl.join(",")}:${hh.rot}:${hh.cu},${hh.cv}:${hh.w},${hh.h},${hh.d}`
    }

    function wt(hh, bh) {
      const Bh = bh.w - 2,
        xh = bh.h - 2,
        Vh = bh.d - 2,
        kh = [];
      for (let Oh = 0; Oh < Bh * xh * Vh; Oh++) {
        const vh = Oh % Bh,
          Zh = Math.floor(Oh / Bh) % Vh,
          Rh = Math.floor(Oh / (Bh * Vh));
        if (vh > 0 && vh < Bh - 1 && Zh > 0 && Zh < Vh - 1 && Rh > 0 && Rh < xh - 1) continue;
        const nh = DB(bh, yB(bh, Oh)),
          oh = fH(hh, nh);
        if (null !== oh && "Fuel Rod" === wB(oh))
          for (const bh of ft) {
            const Bh = [nh[0] + bh[0], nh[1] + bh[1], nh[2] + bh[2]];
            Ct(hh, Bh) && kh.push(it(Bh, bh))
          }
      }
      return kh
    }

    function lt(hh, bh) {
      const {
        lo: Bh,
        hi: xh
      } = nZ(bh), Vh = [];
      for (let kh = Bh[0]; kh < xh[0]; kh++)
        for (let bh = Bh[1]; bh < xh[1]; bh++) {
          const Oh = kh === Bh[0] || kh === xh[0] - 1 || bh === Bh[1] || bh === xh[1] - 1 ? 1 : Math.max(1, xh[2] - 1 - Bh[2]);
          for (let vh = Bh[2]; vh < xh[2]; vh += Oh) {
            const Oh = [kh, bh, vh];
            if (!Ct(hh, Oh)) continue;
            const Zh = kh === Bh[0] ? ft[1] : kh === xh[0] - 1 ? ft[0] : vh === Bh[2] ? ft[5] : vh === xh[2] - 1 ? ft[4] : bh === Bh[1] ? ft[3] : ft[2];
            Vh.push(it(Oh, Zh))
          }
        }
      return Vh
    }

    function Ct(hh, bh) {
      const Bh = fH(hh, bh);
      return null !== Bh && "Reactor Glass" === wB(Bh)
    }

    function it(hh, bh) {
      return [
        [hh[0] + .5 + .55 * bh[0], hh[1] + .5 + .55 * bh[1], hh[2] + .5 + .55 * bh[2]],
        [0 === bh[0] ? .4 : .02, 0 === bh[1] ? .4 : .02, 0 === bh[2] ? .4 : .02]
      ]
    }
    class Yt {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(hh, bh, Bh, xh) {
        const Vh = [],
          kh = new Set;
        for (const Rh of bh) {
          var Oh, vh, Zh;
          const {
            box: bh
          } = Rh;
          if ("reactor" !== Rh.kind || Rh.level <= 0 || (bh.ctrl[0] - Bh[0]) ** 2 + (bh.ctrl[1] - Bh[1]) ** 2 + (bh.ctrl[2] - Bh[2]) ** 2 > 576) continue;
          const nh = mt(bh);
          kh.add(nh);
          let oh = this.spots.get(nh);
          if ((!oh || xh - oh.at > 3e3) && (oh = {
              at: xh,
              spots: wt(hh, bh),
              glass: lt(hh, bh)
            }, this.spots.set(nh, oh)), 0 === oh.spots.length && 0 === oh.glass.length) continue;
          const Wh = this.sparking.find((hh => hh.key === nh));
          Vh.push({
            key: nh,
            level: Rh.level,
            spots: oh.spots,
            glass: oh.glass,
            budget: null !== (Oh = null === Wh || void 0 === Wh ? void 0 : Wh.budget) && void 0 !== Oh ? Oh : 0,
            cursor: null !== (vh = null === Wh || void 0 === Wh ? void 0 : Wh.cursor) && void 0 !== vh ? vh : 0,
            glassBudget: null !== (Zh = null === Wh || void 0 === Wh ? void 0 : Wh.glassBudget) && void 0 !== Zh ? Zh : 0
          })
        }
        for (const Rh of this.spots.keys()) kh.has(Rh) || this.spots.delete(Rh);
        this.sparking = Vh
      }
      emit(hh, bh, Bh) {
        var xh;
        if (0 === this.sparking.length || !hh.particlesEnabled() || Bh === this.lastFrame) return;
        this.lastFrame = Bh;
        let Vh = 0,
          kh = 0;
        for (const Hh of this.sparking) Vh += Xt(Hh), kh += Kt(Hh);
        const Oh = Vh > 8 ? 8 / Vh : 1,
          vh = kh > 6 ? 6 / kh : 1;
        let Zh, Rh = null,
          nh = null;
        for (const Hh of this.sparking) Hh.budget = Math.min(Hh.budget + Xt(Hh) * Oh * bh, 2), Hh.budget >= 1 && (!Rh || Hh.budget > Rh.budget) && (Rh = Hh), Hh.glassBudget = Math.min(Hh.glassBudget + Kt(Hh) * vh * bh, 2), Hh.glassBudget >= 1 && (!nh || Hh.glassBudget > nh.glassBudget) && (nh = Hh);
        if (Rh) Rh.budget--, Zh = Rh.spots[Rh.cursor++ % Rh.spots.length];
        else {
          if (!nh) return;
          nh.glassBudget--, Zh = nh.glass[Math.floor(Math.random() * nh.glass.length)]
        }
        const [oh, Wh] = Zh, Th = null !== (xh = this.emitter) && void 0 !== xh ? xh : this.create(hh, oh, Wh);
        Th.moveTo(oh, Wh), Th.emit(tt.count)
      }
      dispose() {
        var hh;
        null === (hh = this.emitter) || void 0 === hh || hh.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(hh, bh, Bh) {
        const xh = Math.ceil(14 * tt.count * tt.life[1]) + tt.count;
        return this.emitter = hh.createParticles(Wt(tt, xh), {
          pos: bh,
          half: Bh
        }), this.emitter
      }
    }
    const Qt = [2, 3.2],
      Lt = 1 / 3,
      pt = 1 / .6,
      dt = {
        texture: nt,
        capacity: Math.ceil(18 * Qt[1]) + 4,
        minLifeTime: Qt[0] / pt,
        maxLifeTime: Qt[1] / pt,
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
        blendMode: Tv.b.Standard
      };
    class It {
      constructor(hh) {
        this.plans = hh, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new Yt, this.frame = 0, this.outline = new bt(hh)
      }
      onAfterRender(hh, bh, Bh) {
        const xh = performance.now(),
          Vh = 0 === this.lastMs ? 0 : Math.min(xh - this.lastMs, 250) / 1e3;
        if (this.lastMs = xh, this.outline.fade(hh, xh), this.puff(hh, Vh, Bh), this.sparks.emit(hh, Vh, this.frame++), xh - this.lastCheckMs < 150) return;
        this.lastCheckMs = xh;
        const kh = this.plans.all().filter((hh => hh.formed && Jt(hh.box.ctrl, Bh) <= 4096));
        this.plumes = kh.filter((hh => "reactor" === hh.kind && hh.level > 0)).map((hh => ({
          box: hh.box,
          level: hh.level
        }))), this.updateHums(hh, bh, kh, Bh), this.sparks.update(hh, kh, Bh, xh), this.chimeFormed(hh, bh, kh, xh)
      }
      dispose(hh) {
        var bh;
        this.outline.dispose(hh), null === (bh = this.steam) || void 0 === bh || bh.dispose(), this.steam = null, this.sparks.dispose();
        for (const Bh of this.hums.values()) Bh.stop();
        this.hums.clear()
      }
      chimeFormed(hh, bh, Bh, xh) {
        const Vh = this.outline.check(hh, Bh, xh);
        Vh && hh.playSound(bh, "exp_levelup", .6, 1, {
          AB: [Vh.box.ctrl[0] + .5, Vh.box.ctrl[1], Vh.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(hh, bh, Bh) {
        const xh = this.plumes;
        if (0 === xh.length || !hh.particlesEnabled()) return void(this.plumeBudget = 0);
        const Vh = xh.reduce(((hh, bh) => hh + 3 * bh.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + Vh * bh, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let kh = this.plumeCursor % (Vh / 3);
        this.plumeCursor++;
        let Oh = xh[0];
        for (const oh of xh) {
          if (kh < oh.level) {
            Oh = oh;
            break
          }
          kh -= oh.level
        }
        const {
          lo: vh,
          hi: Zh
        } = nZ(Oh.box);
        if (function(hh, bh, Bh) {
            const xh = Math.max(hh[0] - Bh[0], 0, Bh[0] - bh[0]),
              Vh = Math.max(hh[2] - Bh[2], 0, Bh[2] - bh[2]);
            return Math.hypot(xh, Bh[1] - bh[1], Vh)
          }(vh, Zh, Bh) < 6 && Math.random() > Lt) return;
        const Rh = [(vh[0] + Zh[0]) / 2, Zh[1] + .05, (vh[2] + Zh[2]) / 2],
          nh = [(Zh[0] - vh[0]) / 2 - .5, .05, (Zh[2] - vh[2]) / 2 - .5];
        this.steam ??= hh.createParticles(dt, {
          pos: Rh,
          half: nh
        }), this.steam.moveTo(Rh, nh), this.steam.emit(1)
      }
      updateHums(hh, bh, Bh, xh) {
        const Vh = new Map;
        for (const Oh of Bh) "reactor" === Oh.kind && Oh.level > 0 && Jt(Oh.box.ctrl, xh) <= 576 && Vh.set(`${kh=Oh.box.ctrl,`${kh[0]},${kh[1]},${kh[2]}`}:${Oh.level}`, Oh);
        var kh;
        for (const [Oh, vh] of this.hums) Vh.has(Oh) || (vh.stop(), this.hums.delete(Oh));
        for (const [Oh, vh] of Vh) {
          if (this.hums.has(Oh)) continue;
          const {
            lo: Bh,
            hi: xh
          } = nZ(vh.box), Vh = [(Bh[0] + xh[0]) / 2, Bh[1], (Bh[2] + xh[2]) / 2], kh = hh.playSound(bh, "rocketEngineLoop", .08 + .06 * vh.level, .55, {
            AB: Vh,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          kh && this.hums.set(Oh, kh)
        }
      }
    }

    function Jt(hh, bh) {
      return (hh[0] - bh[0]) ** 2 + (hh[1] - bh[1]) ** 2 + (hh[2] - bh[2]) ** 2
    }
    class St {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      jW(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const xh = [hh.baf2BombAt[0], hh.baf2BombAt[1], hh.baf2BombAt[2]],
          Vh = hh.baf2BombR;
        if (hh.baf2BombBoom) {
          const hh = Math.hypot(bh[0] - xh[0], bh[1] - xh[1], bh[2] - xh[2]);
          this.OW({
            fuse: null,
            blast: {
              at: xh,
              r: Vh,
              receivedAt: Bh,
              distance: hh,
              flash: hh <= 3 * Vh
            }
          })
        } else this.OW({
          ...this.snapshot,
          fuse: hh.baf2BombMs > 0 ? {
            at: xh,
            r: Vh,
            endsAt: Bh + hh.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      OW(hh) {
        this.snapshot = hh;
        for (const bh of this.listeners) bh()
      }
    }
    const Nt = (0, xh.memo)((function(hh) {
      var bh;
      let {
        store: Bh
      } = hh;
      const {
        t: Vh
      } = (0, TV.D)(), [kh, Oh] = (0, xh.useState)((() => Bh.get())), [vh, Zh] = (0, xh.useState)((() => performance.now()));
      (0, xh.useEffect)((() => (Oh(Bh.get()), Bh.subscribe((() => {
        Oh(Bh.get()), Zh(performance.now())
      })))), [Bh]);
      const {
        fuse: Rh,
        blast: nh
      } = kh;
      (0, xh.useEffect)((() => {
        if (!Rh) return;
        const hh = setInterval((() => {
          Zh(performance.now())
        }), 250);
        return () => {
          clearInterval(hh)
        }
      }), [Rh]);
      const [oh, Wh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        if (null === nh || void 0 === nh || !nh.flash) return;
        Wh(!0);
        const hh = setTimeout((() => {
          Wh(!1)
        }), 2500);
        return () => {
          clearTimeout(hh)
        }
      }), [nh]);
      const Th = Rh ? function(hh, bh) {
        return hh.endsAt <= bh ? 0 : Math.ceil((hh.endsAt - bh) / 1e3)
      }(Rh, vh) : 0;
      return (0, Zk.jsxs)(Zk.Fragment, {
        children: [Th > 0 && (0, Zk.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: Vh("buildAFactory2Game:bombCountdown", {
            amount: String(Th),
            radius: String(null !== (bh = null === Rh || void 0 === Rh ? void 0 : Rh.r) && void 0 !== bh ? bh : 0)
          })
        }), oh && (0, Zk.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function gt(hh) {
      const bh = Math.min(4, Math.max(1, hh / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * hh / 4)),
        capSpread: Math.min(5 * hh / 8, 24 * bh),
        capThick: 6 * bh,
        stemHalfWidth: 3 * bh,
        puffScale: bh
      }
    }
    class Ft {
      constructor() {
        this.held = !1
      }
      hold(hh) {
        hh.getCameraFar() < 1e3 && (hh.setCameraFar(1e3), this.held = !0)
      }
      release(hh) {
        this.held && (this.held = !1, hh.setCameraFar(null))
      }
    }
    const st = 1 / .6,
      qt = [.2, .1, .2],
      zt = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      ct = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: Tv.b.Standard,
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
      Dt = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: Tv.b.Standard,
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
      jt = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: Tv.b.Standard,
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
      et = {
        texture: nt,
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
        blendMode: Tv.b.Add
      };
    class Gt {
      constructor(hh) {
        this.store = hh, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new Ft, this.timers = []
      }
      onAfterRender(hh, bh) {
        const Bh = performance.now(),
          xh = 0 === this.lastMs ? 0 : Math.min(Bh - this.lastMs, 250) / 1e3;
        this.lastMs = Bh;
        const {
          fuse: Vh,
          blast: kh
        } = this.store.get();
        null !== kh && kh !== this.shownBlast && (this.shownBlast = kh, this.startBlast(hh, bh, kh, Bh));
        const Oh = hh.particlesEnabled();
        null !== Vh && Vh.endsAt > Bh && Oh ? this.emitBeacon(hh, Vh, xh, Bh) : this.beaconBudget = 0, null !== this.cloud && (Bh - this.cloud.startMs > 33e3 ? this.disposeCloud(hh) : (this.far.hold(hh), Oh && this.emitCloud(hh, xh, Bh)))
      }
      dispose(hh) {
        var bh;
        null === (bh = this.beacon) || void 0 === bh || bh.dispose(), this.beacon = null, this.disposeCloud(hh);
        for (const Bh of this.timers) clearTimeout(Bh);
        this.timers.length = 0
      }
      emitBeacon(hh, bh, Bh, xh) {
        const Vh = bh.endsAt - xh < 5e3 ? 350 : 1e3,
          kh = .5 + .5 * Math.sin(2 * Math.PI * xh / Vh);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * kh * Bh, 4), this.beaconBudget < 1) return;
        const Oh = Math.floor(this.beaconBudget);
        this.beaconBudget -= Oh;
        const [vh, Zh, Rh] = bh.at, nh = [vh + .5, Zh + 1.1, Rh + .5];
        this.beacon ??= hh.createParticles(et, {
          pos: nh,
          half: qt
        }), this.beacon.moveTo(nh), this.beacon.emit(Oh)
      }
      startBlast(hh, bh, Bh, xh) {
        var Vh;
        null === (Vh = this.beacon) || void 0 === Vh || Vh.dispose(), this.beacon = null, this.disposeCloud(hh);
        const kh = (0, ov.isMobile)() ? .5 : 1;
        this.streams = [ct, Dt, jt].map((hh => {
          const bh = Math.round(hh.count * kh);
          return {
            spec: hh,
            particles: null,
            rate: bh / ((hh.toMs - hh.fromMs) / 1e3),
            budget: 0,
            left: bh
          }
        })), this.cloud = {
          blast: Bh,
          startMs: xh
        };
        const Oh = Math.max(.25, 1 - Bh.distance / (6 * Bh.r)),
          vh = Bh.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Bh, xh, Vh] of zt) Pt(hh, bh, Bh, Oh * xh, Vh)
        }), vh))
      }
      emitCloud(hh, bh, Bh) {
        const {
          blast: xh,
          startMs: Vh
        } = this.cloud, kh = Bh - Vh, [Oh, vh, Zh] = xh.at, Rh = gt(xh.r);
        for (const nh of this.streams) {
          const {
            spec: Bh
          } = nh;
          if (nh.left <= 0 || kh < Bh.fromMs) continue;
          nh.budget += nh.rate * bh;
          const Vh = Math.min(Math.floor(nh.budget), nh.left);
          if (Vh < 1) continue;
          nh.budget -= Vh, nh.left -= Vh;
          const oh = nh.particles ??= this.createStream(hh, Bh, xh);
          if (Bh === ct) {
            const hh = Rh.stemHalfWidth;
            oh.moveTo([Oh, vh + 1, Zh], [hh, 1, hh])
          } else if (Bh === Dt) {
            const hh = Rh.capSpread * Math.min(1, (kh - Bh.fromMs) / 3e3),
              bh = Math.sqrt(Math.random()),
              xh = 2 * Math.random() * Math.PI,
              Vh = Math.cos(xh) * bh,
              nh = Math.sin(xh) * bh,
              Wh = Oh + Vh * hh,
              Th = Zh + nh * hh,
              Hh = Rh.capThick,
              th = vh + Rh.capHeight + Hh * (1 - bh * bh) * 2;
            oh.setDirections([.7 * Vh, .05, .7 * nh], [Vh, .2, nh]), oh.moveTo([Wh, th, Th], [Hh, Hh, Hh])
          } else {
            this.ringAngle += 2.39996;
            const hh = Math.cos(this.ringAngle),
              bh = Math.sin(this.ringAngle);
            oh.setDirections([hh, .05, bh], [hh, .1, bh]), oh.moveTo([Oh + 2 * hh, vh + .5, Zh + 2 * bh], [0, .5, 0])
          }
          oh.emit(Vh)
        }
      }
      createStream(hh, bh, Bh) {
        const {
          r: xh
        } = Bh, Vh = Math.max(bh.life[0], xh / 25), kh = bh === jt ? [.9 * Vh, Vh] : bh.life, Oh = gt(xh), vh = bh === jt ? 1 : Oh.puffScale, Zh = {
          texture: nt,
          capacity: bh.count + 4,
          minLifeTime: kh[0] / st,
          maxLifeTime: kh[1] / st,
          minSize: bh.size[0] * vh,
          maxSize: bh.size[1] * vh,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, bh.gravity * st * st, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: bh.from[0],
            maxColor: bh.from[1]
          }, {
            timeFraction: .6,
            minColor: yt(bh.from[0], bh.to[0]),
            maxColor: yt(bh.from[1], bh.to[1])
          }, {
            timeFraction: 1,
            minColor: bh.to[0],
            maxColor: bh.to[1]
          }],
          blendMode: bh.blend
        };
        if (bh === ct) {
          const hh = Oh.capHeight / ((kh[0] + kh[1]) / 2);
          Zh.minEmitPower = .9 * hh * st, Zh.maxEmitPower = 1.05 * hh * st, Zh.dir1 = [-.1, 1, -.1], Zh.dir2 = [.1, 1, .1]
        } else bh === Dt ? (Zh.minEmitPower = 1.2, Zh.maxEmitPower = 2, Zh.dir1 = [-1, .05, -1], Zh.dir2 = [1, .2, 1]) : (Zh.minEmitPower = 39.583333333333336, Zh.maxEmitPower = 41.66666666666667, Zh.dir1 = [1, 0, 0], Zh.dir2 = [1, 0, 0]);
        return hh.createParticles(Zh, {
          pos: Bh.at
        })
      }
      disposeCloud(hh) {
        for (const Bh of this.streams) {
          var bh;
          null === (bh = Bh.particles) || void 0 === bh || bh.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(hh)
      }
    }

    function yt(hh, bh) {
      return [(hh[0] + bh[0]) / 2, (hh[1] + bh[1]) / 2, (hh[2] + bh[2]) / 2, .75 * hh[3]]
    }

    function Pt(hh, bh, Bh, xh, Vh) {
      try {
        hh.playSound(bh, Bh, xh, Vh)
      } catch (kh) {
        console.error(kh)
      }
    }
    const rt = {
        capacity: 720,
        perS: 100
      },
      Ut = {
        capacity: 320,
        perS: 44
      };
    class At {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(hh, bh) {
        this.zone = {
          centre: [...hh.centre],
          r: hh.r,
          band: hh.band ? [hh.band[0], hh.band[1]] : void 0
        }, this.endsAt = bh
      }
      stop() {
        this.zone = null
      }
      jW(hh, bh) {
        const {
          baf2FalloutMs: Bh,
          baf2FalloutAt: xh,
          baf2FalloutR: Vh,
          baf2FalloutY: kh
        } = hh;
        Bh > 0 && xh && void 0 !== Vh ? this.start({
          centre: xh,
          r: Vh,
          band: kh
        }, bh + Bh) : this.stop()
      }
      perS(hh, bh, Bh) {
        const xh = this.zone;
        if (!xh) return 0;
        const Vh = this.endsAt - hh;
        return Vh <= 0 ? (this.zone = null, 0) : xh.band && (bh[1] < xh.band[0] || bh[1] > xh.band[1]) || Math.hypot(bh[0] - xh.centre[0], bh[2] - xh.centre[2]) > xh.r ? 0 : Bh.perS * Math.min(1, Vh / 5e3)
      }
    }
    const Mt = [5, 7],
      Et = [24, 8, 24],
      ut = .5,
      hf = 1 / .6,
      bf = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class Bf {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, ov.isMobile)();
        this.state = new At, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(hh) {
          return hh ? Ut : rt
        }(hh)
      }
      startFallout(hh, bh) {
        this.state.start(hh, bh)
      }
      stopFallout() {
        this.state.stop()
      }
      jW(hh) {
        this.state.jW(hh, performance.now())
      }
      onAfterRender(hh, bh) {
        var Bh;
        const xh = performance.now(),
          Vh = 0 === this.lastMs ? 0 : Math.min(xh - this.lastMs, 250) / 1e3;
        this.lastMs = xh;
        const kh = this.state.perS(xh, bh, this.tier);
        if (kh <= 0 || !hh.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + kh * Vh, kh / 4);
        const Oh = Math.floor(this.budget);
        if (Oh < 1) return;
        this.budget -= Oh;
        const vh = this.at;
        vh[0] = bh[0], vh[1] = bh[1] + 12, vh[2] = bh[2];
        const Zh = null !== (Bh = this.systems) && void 0 !== Bh ? Bh : this.create(hh, vh),
          Rh = this.amounts;
        Rh[0] = 0, Rh[1] = 0;
        for (let nh = 0; nh < Oh; nh++) Rh[Math.random() < .3 ? 1 : 0]++;
        for (let nh = 0; nh < Zh.length; nh++) Rh[nh] > 0 && (Zh[nh].moveTo(vh, Et), Zh[nh].emit(Rh[nh]))
      }
      dispose() {
        for (const bh of null !== (hh = this.systems) && void 0 !== hh ? hh : []) {
          var hh;
          bh.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(hh, bh) {
        return this.systems = bf.map((Bh => {
          let {
            rgba: [xh, Vh, kh, Oh],
            share: vh
          } = Bh;
          const Zh = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * vh),
            minLifeTime: Mt[0] / hf,
            maxLifeTime: Mt[1] / hf,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [ut, -1, ut],
            colorGradients: [{
              timeFraction: 0,
              minColor: [xh, Vh, kh, 0]
            }, {
              timeFraction: .15,
              minColor: [xh, Vh, kh, Oh]
            }, {
              timeFraction: .8,
              minColor: [xh, Vh, kh, Oh]
            }, {
              timeFraction: 1,
              minColor: [xh, Vh, kh, 0]
            }],
            blendMode: Tv.b.Standard
          };
          return hh.createParticles(Zh, {
            pos: bh,
            half: Et
          })
        })), this.systems
      }
    }
    const xf = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function Vf(hh) {
      const bh = /\|rot(\d)/.exec(hh);
      return xf[bh ? Number(bh[1]) : 1]
    }
    var kf = Bh(410),
      Of = Bh(66204);
    const vf = new Set(kf.h);

    function Zf(hh) {
      if (-2 !== hh.count) return null;
      const bh = Mh(hh.item);
      return null !== bh && vf.has(bh) ? bh : null
    }

    function Rf(hh) {
      const {
        width: bh,
        height: Bh
      } = (0, Of.e)(hh).hitBoxDimensions;
      return .55 / Math.max(bh, Bh)
    }

    function nf(hh, bh, Bh) {
      if (!Bh) return !1;
      const xh = hh[0] + .5 - bh[0],
        Vh = hh[1] + .5 - bh[1],
        kh = hh[2] + .5 - bh[2];
      return xh * xh + Vh * Vh + kh * kh <= 576
    }

    function of(hh, bh) {
      return Math.atan2(hh[0], hh[2]) + Math.PI + bh
    }

    function Wf(hh, bh) {
      const Bh = 2 * Math.PI;
      return (hh + Bh * bh / 1e4) % Bh
    }
    class Tf {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = hh, this.now = bh, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = hh.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(hh, bh) {
        if (0 === this.farms.size) return;
        const Bh = this.now(),
          xh = Number.isNaN(this.frameMs) ? 0 : Math.min(Bh - this.frameMs, 100);
        this.frameMs = Bh, Bh - this.checkedMs >= 1e3 && (this.checkedMs = Bh, this.check(hh, bh));
        for (const Vh of this.farms.values()) Vh.shown && Vh.running && null !== Vh.model && xh > 0 && (Vh.spin = Wf(Vh.spin, xh), Vh.model.setPose(Vh.feet, of(Vh.front, Vh.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const hh of this.farms.values()) this.drop(hh);
        this.farms.clear()
      }
      sync() {
        const hh = new Set;
        for (const bh of this.labels.list()) {
          const Bh = Zf(bh);
          if (null === Bh) continue;
          hh.add(bh.key);
          const xh = this.farms.get(bh.key);
          if ((null === xh || void 0 === xh ? void 0 : xh.mob) === Bh) continue;
          xh && this.drop(xh);
          const [Vh, kh, Oh] = bh.pos;
          this.farms.set(bh.key, {
            pos: bh.pos,
            feet: [Vh + .5, kh + 1, Oh + .5],
            mob: Bh,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [bh, Bh] of this.farms) hh.has(bh) || (this.drop(Bh), this.farms.delete(bh));
        this.checkedMs = -1 / 0
      }
      check(hh, bh) {
        for (const Bh of this.farms.values()) {
          const [xh, Vh, kh] = Bh.pos, Oh = fH(hh, Bh.pos);
          null !== Oh && wB(Oh) === eh && nf(Bh.pos, bh, "Air" === fH(hh, [xh, Vh + 1, kh])) ? (Bh.running = Oh.endsWith("|Running"), Bh.front = Vf(Oh), null === Bh.model && (Bh.model = hh.createMobModel(Bh.mob, Rf(Bh.mob)), null === Bh.model) || (Bh.model.setPose(Bh.feet, of(Bh.front, Bh.spin)), Bh.shown || (Bh.model.setVisible(!0), Bh.shown = !0))) : (Bh.shown && null !== Bh.model && Bh.model.setVisible(!1), Bh.shown = !1)
        }
      }
      drop(hh) {
        var bh;
        null === (bh = hh.model) || void 0 === bh || bh.dispose(), hh.model = null, hh.shown = !1
      }
    }
    class Hf {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(hh) {
        var bh;
        this.island = hh.baf2ColIsland, this.islandSite = (bh = hh.baf2ColSite) && 8 === bh.length ? {
          spawnXZ: [bh[0], bh[1]],
          coreXZ: [bh[2], bh[3]],
          minXZ: [bh[4], bh[5]],
          maxXZ: [bh[6], bh[7]]
        } : null, this.views = hh.baf2ColList.map((hh => ({
          entry: nb(hh)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(hh) {
        this.status = hh, this.emit()
      }
      onOpen(hh) {
        this.openHeld = hh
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
        return this.views.map((hh => hh.entry))
      }
      entryAtRoot(hh) {
        var bh;
        return null === (bh = this.views.find((bh => {
          let {
            entry: Bh
          } = bh;
          return Bh.focus[0] === hh[0] && Bh.focus[1] === hh[1] + 1 && Bh.focus[2] === hh[2]
        }))) || void 0 === bh ? void 0 : bh.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(hh, bh) {
        return tZ(this.entries(), hh, bh)
      }
      lookSource() {
        return {
          handles: hh => Bx(hh) >= 0 || xx(hh),
          line: (hh, bh) => this.lookLine(hh, bh),
          version: () => this.beamsVersion
        }
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const hh of this.listeners) hh()
      }
    }
    const tf = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((hh => hh / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((hh => [hh, hh + 1, hh + 2, hh, hh + 2, hh + 3]))
    };

    function ff(hh, bh, Bh, xh, Vh, kh, Oh) {
      let vh = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Zh = Math.cos(vh),
        Rh = Math.sin(vh),
        nh = hh.positions.length / 3,
        {
          positions: oh,
          indices: Wh
        } = tf;
      for (let Th = 0; Th < oh.length; Th += 3) {
        const vh = oh[Th] * Vh,
          nh = oh[Th + 2] * Oh;
        hh.positions.push(bh + vh * Zh + nh * Rh, Bh + oh[Th + 1] * kh, xh - vh * Rh + nh * Zh)
      }
      for (const Th of Wh) hh.indices.push(nh + Th)
    }

    function Xf(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return bh < 1 ? {
        rgb: hh,
        alpha: bh
      } : {
        rgb: hh,
        alpha: 1,
        opaque: !0
      }
    }
    class Kf {
      constructor(hh, bh) {
        this.style = hh, this.perSource = bh, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(hh) {
        this.sources = hh, 0 === hh.length && (this.budget = 0)
      }
      pW(hh, bh, Bh) {
        const xh = this.sources.length;
        if (0 !== xh) {
          var Vh, kh;
          this.budget = Math.min(this.budget + (Vh = xh, kh = this.perSource, Math.min(Vh * kh, IZ) * bh), 2);
          for (let bh = 0; bh < xh && this.budget >= 1; bh++) {
            const bh = this.sources[this.cursor % xh];
            this.cursor = (this.cursor + 1) % xh;
            if (!(Math.max(Math.abs(bh.x - Bh[0]), Math.abs(bh.y - Bh[1]), Math.abs(bh.z - Bh[2])) > 32)) return this.puff(hh, bh), void this.budget--
          }
        }
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.dispose(), this.particles = null, this.sources = []
      }
      puff(hh, bh) {
        let {
          x: Bh,
          y: xh,
          z: Vh,
          h: kh,
          faces: Oh
        } = bh;
        const vh = function(hh, bh, Bh, xh, Vh) {
            const [kh, Oh, vh] = Vh[Math.floor(Math.random() * Vh.length)], Zh = .04, Rh = (hh, bh, Bh) => hh > 0 ? bh + Bh + Zh : hh < 0 ? bh - Zh : bh + .1, nh = (hh, bh, Bh) => hh > 0 ? bh + Bh + Zh : hh < 0 ? bh - Zh : bh + Bh - .1, oh = [Rh(kh, hh, 1), Rh(Oh, bh, xh), Rh(vh, Bh, 1)], Wh = [nh(kh, hh, 1), nh(Oh, bh, xh), nh(vh, Bh, 1)];
            return {
              pos: [(oh[0] + Wh[0]) / 2, (oh[1] + Wh[1]) / 2, (oh[2] + Wh[2]) / 2],
              half: [(Wh[0] - oh[0]) / 2, (Wh[1] - oh[1]) / 2, (Wh[2] - oh[2]) / 2],
              out: [kh, Oh, vh]
            }
          }(Bh, xh, Vh, kh, Oh),
          {
            style: Zh
          } = this,
          Rh = this.particles ??= hh.createParticles(Wt(Zh, Math.ceil(Zh.count * IZ * Zh.life[1]) + 4), vh);
        Rh.moveTo(vh.pos, vh.half);
        const [nh, oh, Wh] = vh.out, Th = Zh.spread;
        Rh.setDirections([nh - Th, .6 + oh, Wh - Th], [nh + Th, 1 + oh, Wh + Th]), Rh.emit(Zh.count)
      }
    }
    const mf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class wf {
      constructor() {
        this.green = new Kf(SZ.green, pZ), this.pink = new Kf(SZ.pink, dZ), this.colliders = [], this.lastMs = 0
      }
      setSources(hh) {
        this.colliders = hh;
        const bh = [],
          Bh = [];
        for (const xh of hh) {
          const [hh, Vh, kh] = xh.focus;
          bh.push({
            x: hh,
            y: Vh - 1,
            z: kh,
            h: 2,
            faces: mf
          });
          for (let bh = 0; bh < 4; bh++) {
            if (!xh.live[bh]) continue;
            const [hh, Vh, kh] = Ox(xh.focus, bh, AB.LASER_D), [Oh, , vh] = kx[bh], Zh = mf.filter((hh => hh[0] !== Oh || hh[2] !== vh || 0 !== hh[1]));
            Bh.push({
              x: hh,
              y: Vh,
              z: kh,
              h: 1,
              faces: Zh
            })
          }
        }
        this.green.setSources(bh), this.pink.setSources(Bh)
      }
      onAfterRender(hh) {
        const bh = performance.now(),
          Bh = 0 === this.lastMs ? 0 : Math.min(bh - this.lastMs, 250) / 1e3;
        if (this.lastMs = bh, 0 === this.colliders.length || !hh.particlesEnabled()) return;
        const xh = hh.getCameraPosition();
        this.green.pW(hh, Bh, xh), this.pink.pW(hh, Bh, xh)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const lf = 1.04,
      Cf = Xf([1, 120 / 255, 220 / 255]),
      Yf = Xf([1, .25, .25], .35);
    class Qf {
      constructor(hh) {
        this.store = hh, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new wf
      }
      onAfterRender(hh) {
        this.store.version() !== this.builtVersion && this.rebuild(hh);
        const bh = performance.now();
        for (const Bh of this.beams) {
          const xh = 1 + .35 * Math.sin(bh / 700 * Math.PI * 2 + Bh.phase);
          hh.setGameMesh(Bh.mesh, {
            scale: [Bh.alongX ? 1 : xh, xh, Bh.alongX ? xh : 1]
          })
        }
        this.glow.onAfterRender(hh)
      }
      dispose(hh) {
        this.clear(hh), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(hh) {
        this.clear(hh), this.builtVersion = this.store.version();
        const bh = [];
        for (const {
            entry: Bh
          }
          of this.store.colliders()) Bh.on && Bh.live.some(Boolean) && (this.addBeams(hh, Bh), bh.push(Bh)), Bh.blockers.length > 0 && this.addMarkers(hh, Bh);
        this.glow.setSources(bh)
      }
      addBeams(hh, bh) {
        const [Bh, xh, Vh] = bh.focus, kh = LZ - .25, Oh = (.25 + LZ) / 2;
        for (let vh = 0; vh < 4; vh++) {
          if (!bh.live[vh]) continue;
          const [Zh, , Rh] = kx[vh], nh = 0 !== Zh, oh = {
            positions: [],
            indices: []
          };
          ff(oh, 0, 0, 0, nh ? kh : .2, .2, nh ? .2 : kh);
          const Wh = [Bh + .5 + Zh * Oh, xh + .5, Vh + .5 + Rh * Oh],
            Th = hh.createGameMesh(oh, Cf, Wh);
          this.meshes.push(Th), this.beams.push({
            mesh: Th,
            alongX: nh,
            phase: vh * Math.PI / 2
          })
        }
      }
      addMarkers(hh, bh) {
        const Bh = bh.blockers[0],
          xh = {
            positions: [],
            indices: []
          };
        for (const [Vh, kh, Oh] of bh.blockers) ff(xh, Vh - Bh[0] + .5, kh - Bh[1] + .5, Oh - Bh[2] + .5, lf, lf, lf);
        this.meshes.push(hh.createGameMesh(xh, Yf, Bh))
      }
      clear(hh) {
        for (const bh of this.meshes) hh.disposeGameMesh(bh);
        this.meshes = [], this.beams = []
      }
    }
    const Lf = [.56, .83, 1],
      pf = [1, .73, .08],
      df = [1, .25, .25],
      If = [.85, .85, .85],
      Jf = [.3, .45, .6];

    function Sf(hh, bh, Bh, xh) {
      let Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        kh = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const Oh = Vh / 2,
        vh = Vh + kh;
      for (const Zh of [-Oh, Oh])
        for (const Vh of [-Oh, Oh]) ff(hh, bh, Bh + Zh, xh + Vh, vh, kh, kh), ff(hh, bh + Zh, Bh, xh + Vh, kh, vh, kh), ff(hh, bh + Zh, Bh + Vh, xh, kh, kh, vh)
    }

    function af(hh) {
      return bh => hh.isBlockInLoadedChunk(bh[0], bh[1], bh[2]) && 0 === hh.getBlockId(bh[0], bh[1], bh[2])
    }

    function Nf(hh) {
      return hh.map((hh => {
        let {
          free: bh,
          blocked: Bh,
          gaps: xh,
          supports: Vh
        } = hh;
        return `${bh.join(";")}|${Bh.join(";")}|${xh.join(";")}|${Vh.join(";")}`
      })).join("/")
    }

    function gf(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        Vh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const kh = bh[0],
        Oh = {
          positions: [],
          indices: []
        };
      for (const [vh, Zh, Rh] of bh) Sf(Oh, vh - kh[0] + .5, Zh - kh[1] + .5, Rh - kh[2] + .5, xh, Vh);
      return hh.createGameMesh(Oh, Bh, kh)
    }
    class Ff {
      constructor(hh) {
        this.store = hh, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(hh, bh, Bh) {
        var xh;
        const Vh = null === (xh = hh.eD(bh)) || void 0 === xh ? void 0 : xh.name;
        if (Vh !== EB && Vh !== MB) return void("" !== this.shownKey && this.show(hh, "", []));
        const kh = performance.now();
        if (kh - this.lastCheckMs >= 200 && (this.lastCheckMs = kh, Vh === EB ? this.check(hh, Bh) : this.preview(hh, Bh)), this.pulses.length > 0) {
          const bh = 1 + .12 * Math.sin(kh / 1e3 * 1.25 * Math.PI * 2),
            Bh = [bh, bh, bh];
          for (const xh of this.pulses) hh.setGameMesh(xh, {
            scale: Bh
          })
        }
      }
      dispose(hh) {
        this.clear(hh), this.shownKey = ""
      }
      check(hh, bh) {
        const Bh = af(hh),
          xh = [];
        for (const {
            entry: kh
          }
          of this.store.colliders()) {
          kh.focus.every(((hh, Bh) => Math.abs(hh + .5 - bh[Bh]) <= AB.GHOST_REACH)) && xh.push(QZ(kh, Bh))
        }
        const Vh = Nf(xh);
        Vh !== this.shownKey && this.show(hh, Vh, xh)
      }
      preview(hh, bh) {
        const Bh = hh.getTargetedBlock(),
          xh = Bh ? [Bh.bS[0], Bh.bS[1], Bh.bS[2]] : null,
          Vh = null !== xh && xh.every(((hh, Bh) => Math.abs(hh + .5 - bh[Bh]) <= 8)),
          kh = this.store.site(),
          Oh = Vh && kh ? function(hh, bh, Bh) {
            const xh = Vx(hh);
            if (!xh.every(bh)) return null;
            const Vh = Rx(hh, Bh);
            return {
              column: xh,
              spots: QZ({
                focus: xh[1],
                lasers: [!1, !1, !1, !1],
                open: Vh,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, bh),
              fits: Vh.filter(Boolean).length >= AB.MIN_SPOTS
            }
          }(xh, af(hh), kh) : null,
          vh = Oh ? [Oh.spots] : [],
          Zh = Oh ? `preview ${xh.join(",")}|${Oh.fits}|${Nf(vh)}` : "";
        var Rh, nh;
        Zh !== this.shownKey && this.show(hh, Zh, vh, null !== (Rh = null === Oh || void 0 === Oh ? void 0 : Oh.column) && void 0 !== Rh ? Rh : [], null === (nh = null === Oh || void 0 === Oh ? void 0 : Oh.fits) || void 0 === nh || nh)
      }
      show(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          Vh = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(hh), this.shownKey = bh, xh.length > 0 && this.meshes.push(gf(hh, xh, Xf(Vh ? If : df)));
        for (const {
            free: kh,
            blocked: Oh,
            gaps: vh,
            supports: Zh
          }
          of Bh) {
          for (const [bh, Bh, xh] of kh) {
            const Vh = {
              positions: [],
              indices: []
            };
            Sf(Vh, 0, 0, 0);
            const kh = hh.createGameMesh(Vh, Xf(Lf), [bh + .5, Bh + .5, xh + .5]);
            this.meshes.push(kh), this.pulses.push(kh)
          }
          Oh.length > 0 && this.meshes.push(gf(hh, Oh, Xf(pf))), vh.length > 0 && this.meshes.push(gf(hh, vh, Xf(df), 1.06, .07)), Zh.length > 0 && this.meshes.push(gf(hh, Zh, Xf(Jf)))
        }
      }
      clear(hh) {
        for (const bh of this.meshes) hh.disposeGameMesh(bh);
        this.meshes = [], this.pulses = []
      }
    }
    class sf {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(hh) {
        if (!hh.baf2TermOpen) return !1;
        hh.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [bh, Bh] of hh.baf2TermItems) Bh > 0 ? this.stored.set(bh, Bh) : this.stored.delete(bh);
        if (hh.baf2TermHeld && (this.held = new Map(hh.baf2TermHeld)), this.pending = this.pending.filter((bh => bh.seq > hh.baf2TermAcked)), this.silos = hh.baf2TermSilos, this.readOnly = hh.baf2TermReadOnly, this.pocket = !0 === hh.baf2TermPocket, hh.baf2TermReset) this.resort();
        else {
          const hh = new Set(this.order);
          for (const bh of this.stored.keys()) hh.has(bh) || this.order.push(bh)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((hh, bh) => this.amount(bh) - this.amount(hh) || hh.localeCompare(bh))), this.changed()
      }
      take(hh, bh) {
        const Bh = vb(hh, this.amount(bh));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: bh,
          amount: Bh,
          put: !1
        }), this.recents = [bh, ...this.recents.filter((hh => hh !== bh))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: hh,
          baf2TerminalItem: bh
        }
      }
      put(hh, bh) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: bh,
          amount: vb(hh, this.heldAmount(bh)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: hh,
          baf2TerminalItem: bh
        }
      }
      putAll() {
        this.seq++;
        for (const hh of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: hh,
          amount: this.heldAmount(hh),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(hh) {
        var bh;
        let Bh = null !== (bh = this.stored.get(hh)) && void 0 !== bh ? bh : 0;
        for (const xh of this.pending) xh.item === hh && (Bh += xh.put ? xh.amount : -xh.amount);
        return Math.max(0, Bh)
      }
      heldAmount(hh) {
        var bh;
        let Bh = null !== (bh = this.held.get(hh)) && void 0 !== bh ? bh : 0;
        for (const xh of this.pending) xh.put && xh.item === hh && (Bh -= xh.amount);
        return Math.max(0, Bh)
      }
      heldItems() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((bh => bh === hh || this.heldAmount(bh) > 0))
      }
      items() {
        return this.order.filter((hh => this.amount(hh) > 0))
      }
      recent() {
        return this.recents.filter((hh => this.amount(hh) > 0))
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
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      changed() {
        this.version++;
        for (const hh of this.listeners) hh()
      }
    }
    var qf = Bh(66213);
    const zf = {
      isBlock: hh => void 0 !== ph.l[hh],
      harvestType: hh => {
        var bh;
        return null === (bh = ph.l[hh]) || void 0 === bh ? void 0 : bh.harvestType
      },
      harvestLevel: hh => {
        var bh;
        return null === (bh = ph.l[hh]) || void 0 === bh ? void 0 : bh.harvestLevel
      },
      dropsNothing: hh => {
        var bh;
        return null === (null === (bh = ph.l[hh]) || void 0 === bh ? void 0 : bh.drops)
      },
      displayName: hh => {
        var bh;
        return null === (bh = IO.f[hh]) || void 0 === bh ? void 0 : bh.displayName
      },
      description: hh => {
        var bh;
        return null === (bh = IO.f[hh]) || void 0 === bh ? void 0 : bh.description
      },
      harvests: hh => {
        var bh;
        return null === (bh = IO.f[hh]) || void 0 === bh ? void 0 : bh.harvests
      },
      level: hh => {
        var bh;
        return null === (bh = IO.f[hh]) || void 0 === bh ? void 0 : bh.level
      }
    };

    function Df(hh, bh, Bh) {
      return function(hh, bh, Bh, xh) {
        var Vh, kh;
        const Oh = bh.split("|")[0],
          vh = hh.isBlock(bh) ? bh : hh.isBlock(Oh) ? Oh : null;
        if (null === vh || "rock" !== hh.harvestType(vh) || hh.dropsNothing(vh) && !Qx.has(Oh)) return null;
        const Zh = Bh && "rock" === hh.harvests(Bh) ? null !== (Vh = hh.level(Bh)) && void 0 !== Vh ? Vh : 0 : null,
          Rh = null !== (kh = null !== xh && void 0 !== xh ? xh : hh.harvestLevel(vh)) && void 0 !== kh ? kh : 0;
        return (null !== Zh ? Rh <= Zh : 0 === hh.harvestLevel(vh)) ? null : fx(hh, Rh)
      }(zf, hh, bh, Bh)
    }

    function jf(hh, bh) {
      return function(hh, bh, Bh) {
        if (bh === tx[0]) return [(0, jh.Tc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, jh.q.whiteUiText)];
        const xh = Bh.split("|")[0],
          Vh = hh.isBlock(xh) ? hh.displayName(xh) : void 0,
          kh = "string" === typeof Vh ? Vh : Vh && "translationKey" in Vh ? `$t(${Vh.translationKey})` : xh;
        return [(0, jh.Tc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: kh
          }
        }, jh.q.whiteUiText), (0, jh.Tc)({
          translationKey: `item:${(0,jh.hd)(bh)}`
        }, jh.q.yellowUiText)]
      }(zf, hh, bh)
    }
    const ef = "buildAFactory2Game:";
    const Gf = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function yf(hh) {
      return hh.endsWith(" Ore")
    }
    const Pf = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      rf = [],
      Uf = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: Pf,
        plan: null,
        atomic: rf
      },
      Af = "buildAFactory2Game:",
      Mf = new Set(["Splitter", "Sorting Gate"]),
      Ef = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class uf {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = hh, this.planAt = bh, this.tierOf = Bh, this.iZ = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = Uf, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(hh, bh, Bh) {
        var xh, Vh, kh;
        let Oh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const vh = null !== (xh = null === (Vh = hh.eD(bh)) || void 0 === Vh ? void 0 : Vh.name) && void 0 !== xh ? xh : null,
          Zh = hh.isPlayerCrouching(bh),
          Rh = 0 === Bh ? null : this.resolve(hh, Bh),
          nh = null !== Rh && null !== Oh && Mf.has(Rh.rootName) && function(hh, bh) {
            return Ef.some((Bh => {
              let [xh, Vh] = Bh;
              const kh = hh.getBlockId(bh[0] + xh, bh[1], bh[2] + Vh);
              return 0 !== kh && "Express Belt" === hh.getMetaInfo(kh).rootName
            }))
          }(hh, Oh),
          oh = this.updatePlan(0 === Bh ? null : Oh),
          Wh = this.tierOf(),
          Th = null === Oh ? null : (0, qf.d)(Bh),
          Hh = null !== Th && null !== Oh && (0, qf.e)(function(hh) {
            return (bh, Bh, xh) => hh.getBlockId(bh, Bh, xh)
          }(hh), Oh[0], Oh[1], Oh[2], Th),
          th = this.readAfloat(hh, Bh, Oh);
        if (Bh === this.iZ && Hh === this.missesMaker && th === this.afloat && vh === this.held && Zh === this.crouching && nh === this.express && Wh === this.tier && !oh && (!this.targetsLive || !this.liveMoved(Oh))) return;
        this.iZ = Bh, this.missesMaker = Hh, this.afloat = th, this.held = vh, this.crouching = Zh, this.express = nh;
        const fh = nh && Rh ? function(hh) {
          if (null === hh.info) return null;
          return hh.express ??= {
            ...hh.info,
            detail: `${Af}lookKeepsUpExpress`,
            detailItem: null
          }, hh.express
        }(Rh) : null !== Rh && Hh && null !== Th ? this.besideMaker(Rh, Bh, Th) : null !== Rh && th ? this.hanging(Rh) : null !== (kh = null === Rh || void 0 === Rh ? void 0 : Rh.info) && void 0 !== kh ? kh : null;
        this.tier = Wh;
        const Xh = Rh && fh ? function(hh, bh) {
          var Bh, xh;
          const Vh = ph.l[hh];
          if (!hh.endsWith(" Ore") || "rock" !== (null === Vh || void 0 === Vh ? void 0 : Vh.harvestType) || 0 === Vh.harvestLevel) return null;
          const kh = null !== (Bh = Vh.harvestLevel) && void 0 !== Bh ? Bh : 0,
            Oh = bh ? IO.f[bh] : void 0;
          if ("rock" === (null === Oh || void 0 === Oh ? void 0 : Oh.harvests) && (null !== (xh = Oh.level) && void 0 !== xh ? xh : 0) >= kh) return null;
          const vh = (Zh = kh, fx(zf, Zh));
          var Zh;
          if (null === vh) return null;
          const Rh = (0, jV.b)(vh),
            nh = /^[AEIOU]/.test(vh) ? "An" : "";
          if ("rock" === (null === Oh || void 0 === Oh ? void 0 : Oh.harvests) && bh) return {
            key: `${Af}lookToolTooWeak${nh}`,
            held: (0, jV.b)(bh),
            needed: Rh
          };
          return {
            key: vh === tx[0] ? `${Af}lookNeedAnyPickaxe` : `${Af}lookNeedPickaxe${nh}`,
            held: null,
            needed: Rh
          }
        }(Rh.rootName, vh) : null;
        this.targetsLive = !0 === (null === Rh || void 0 === Rh ? void 0 : Rh.live) && null !== Oh;
        let Kh = null;
        this.targetsLive && Rh && Oh && this.live && (this.livePos[0] = Oh[0], this.livePos[1] = Oh[1], this.livePos[2] = Oh[2], this.liveVersion = this.live.version(), Kh = this.live.line(Rh.rootName, Oh));
        const mh = null === fh ? Pf : function(hh, bh, Bh) {
            const xh = function(hh, bh, Bh) {
              const xh = CB(hh);
              if (null === xh) return null;
              const Vh = `${ef}lookPortMode_${xh}`,
                kh = dx(bh);
              if (kh && Bh) return {
                mode: null,
                detail: Vh,
                next: `${ef}lookWrenchPickUp`,
                nextState: null
              };
              const Oh = iB(hh),
                vh = null === Oh ? null : CB(Oh);
              return null === vh ? {
                mode: null,
                detail: Vh,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: Vh,
                next: kh ? `${ef}lookWrenchNext` : `${ef}lookPortWrench`,
                nextState: `${ef}lookPortState_${vh}`
              }
            }(hh, bh, Bh);
            if (null !== xh) return xh;
            const Vh = ex(hh, bh, Bh);
            return null === Vh.mode && null === Vh.next ? Pf : Vh
          }(hh.blockIdToBlockName(Bh), vh, Zh),
          wh = this.plan,
          lh = Rh && fh ? this.rowsOf(Rh.rootName, Wh) : rf,
          Ch = this.snapshot;
        if (!(null === fh ? !Ch.visible : Ch.visible && fh === Ch.info && (ih = Xh, Yh = Ch.tool, ih === Yh || null !== ih && null !== Yh && ih.key === Yh.key && ih.held === Yh.held && ih.needed === Yh.needed) && function(hh, bh) {
            return hh === bh || null !== hh && null !== bh && hh.key === bh.key && JSON.stringify([hh.params, hh.keys]) === JSON.stringify([bh.params, bh.keys])
          }(Kh, Ch.live) && function(hh, bh) {
            return hh.mode === bh.mode && hh.detail === bh.detail && hh.next === bh.next && hh.nextState === bh.nextState
          }(mh, Ch.wrench) && pH(wh, Ch.plan) && lh === Ch.atomic)) {
          var ih, Yh;
          this.snapshot = null === fh ? {
            ...Ch,
            visible: !1
          } : {
            info: fh,
            visible: !0,
            tool: Xh,
            live: Kh,
            wrench: mh,
            plan: wh,
            atomic: lh
          };
          for (const hh of this.listeners) hh()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = Uf, this.iZ = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(hh, bh, Bh) {
        if (null === Bh || 0 === bh || !vh() || !yf(this.resolve(hh, bh).rootName)) return !1;
        const xh = `${Bh[0]},${Bh[1]},${Bh[2]},${bh}`,
          Vh = performance.now();
        return xh === this.afloatKey && Vh - this.afloatAt < hX ? this.afloat : (this.afloatKey = xh, this.afloatAt = Vh, function(hh, bh) {
          for (const [Bh, xh, Vh] of Gf) {
            const kh = bh(hh[0] + Bh, hh[1] + xh, hh[2] + Vh);
            if (void 0 === kh || null !== kh && !yf(kh)) return !1
          }
          return !0
        }(Bh, ((bh, Bh, xh) => function(hh, bh, Bh, xh) {
          if (!hh.isBlockInLoadedChunk(bh, Bh, xh)) return;
          const Vh = hh.getBlockId(bh, Bh, xh);
          return 0 === Vh ? null : hh.getMetaInfo(Vh).rootName
        }(hh, bh, Bh, xh))))
      }
      liveMoved(hh) {
        var bh;
        const {
          livePos: Bh
        } = this;
        return null === hh || hh[0] !== Bh[0] || hh[1] !== Bh[1] || hh[2] !== Bh[2] || (null === (bh = this.live) || void 0 === bh ? void 0 : bh.version()) !== this.liveVersion
      }
      updatePlan(hh) {
        const bh = null === hh ? "" : hh.join(","),
          Bh = performance.now();
        if (bh === this.planPos && Bh - this.planMs < 250) return !1;
        this.planPos = bh, this.planMs = Bh;
        const xh = null === hh ? null : this.planAt([hh[0], hh[1], hh[2]]),
          Vh = !pH(xh, this.plan);
        return this.plan = xh, Vh
      }
      besideMaker(hh, bh, Bh) {
        let {
          info: xh
        } = hh;
        if (null === xh) return null;
        let Vh = this.besideMakerById.get(bh);
        if (void 0 === Vh) {
          const hh = "cryo" === Bh ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          Vh = {
            ...xh,
            detail: `${Af}${hh}`,
            detailItem: null
          }, this.besideMakerById.set(bh, Vh)
        }
        return Vh
      }
      hanging(hh) {
        let {
          info: bh,
          rootName: Bh
        } = hh;
        if (null === bh) return null;
        let xh = this.afloatByRoot.get(Bh);
        return void 0 === xh && (xh = {
          ...bh,
          detail: `${Af}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Bh, xh)), xh
      }
      rowsOf(hh, bh) {
        if (null === bh) return rf;
        const Bh = `${hh}|${bh}`;
        let xh = this.rowsByKey.get(Bh);
        if (void 0 === xh) {
          const Vh = function(hh, bh) {
            var Bh;
            if (!(hh in ib)) return [];
            const xh = null !== (Bh = Yb[hh]) && void 0 !== Bh ? Bh : [],
              Vh = new Map;
            for (const Oh of Qk(hh, bh))
              if ((xh.includes(Oh) || Yk(Oh.output) && Ck(Oh.output) > xb(hh)) && Ck(Oh.output) <= bh) {
                var kh;
                const hh = null !== (kh = Vh.get(Oh.output)) && void 0 !== kh ? kh : [];
                hh.push(Oh.input), Vh.set(Oh.output, hh)
              } return pk([...Vh], (hh => {
              let [bh] = hh;
              return -Ck(bh)
            })).map((hh => {
              let [bh, Bh] = hh;
              return {
                output: bh,
                inputs: Bh
              }
            }))
          }(hh, bh);
          xh = Vh.length > 0 ? Vh : rf, this.rowsByKey.set(Bh, xh)
        }
        return xh
      }
      resolve(hh, bh) {
        const {
          rootId: Bh,
          rootName: xh
        } = hh.getMetaInfo(bh), Vh = (0, VB.l)(xh) ? bh : Bh;
        let kh = this.byRootId.get(Vh);
        const Oh = vh();
        if (void 0 === kh || kh.nuclear !== Oh) {
          var Zh;
          const Bh = function(hh) {
            return ix(zf, hh, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hh)
          }(xh, hh.blockIdToBlockName(bh));
          kh = {
            info: Bh,
            rootName: xh,
            live: null !== Bh && !0 === (null === (Zh = this.live) || void 0 === Zh ? void 0 : Zh.handles(xh)),
            nuclear: Oh
          }, this.byRootId.set(Vh, kh)
        }
        return kh
      }
    }
    const hX = 500;
    var bX = Bh(7145);
    const BX = (0, xh.memo)((function(hh) {
        var bh, Bh;
        let {
          store: Vh
        } = hh;
        const {
          t: kh
        } = (0, TV.D)(), [Oh, vh] = (0, xh.useState)(null), {
          top: Zh
        } = (0, bX.Y)(Oh), [Rh, nh] = (0, xh.useState)((() => Vh.get()));
        (0, xh.useEffect)((() => (nh(Vh.get()), Vh.subscribe((() => {
          nh(Vh.get())
        })))), [Vh]);
        const oh = null !== Rh.info;
        (0, xh.useEffect)((() => {
          if (null === Zh || !oh) return;
          const hh = document.documentElement;
          return hh.style.setProperty("--baf2-look-target-top", `${Zh}px`), () => {
            hh.style.removeProperty("--baf2-look-target-top")
          }
        }), [Zh, oh]);
        const {
          isTouchScreen: Wh
        } = (0, VV.m)(["isTouchScreen"]), Th = (0, OV.n)().length > 0, {
          info: Hh,
          tool: th,
          live: fh,
          wrench: Xh,
          atomic: Kh
        } = Rh, mh = Rh.visible && !Th;
        if (null === Hh) return null;
        const wh = null !== Xh.detail ? kh(Xh.detail) : null !== (bh = Rh.plan) && void 0 !== bh && bh.ctrl ? kh("buildAFactory2Game:lookPlanCtrl") : null !== Hh.detail ? kh(Hh.detail, null === Hh.detailItem ? void 0 : {
          item: kh(Hh.detailItem)
        }) : null;
        return (0, Zk.jsxs)("div", {
          ref: vh,
          className: RV()("Baf2LookTarget", {
            Visible: mh
          }),
          style: null === Zh ? void 0 : {
            top: Zh
          },
          "aria-hidden": !mh,
          children: [(0, Zk.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: kh(Hh.name)
          }), null !== Rh.plan && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kh(Rh.plan.key, {
              kind: kh(Rh.plan.kindKey),
              w: String(Rh.plan.w),
              h: String(Rh.plan.h),
              d: String(Rh.plan.d),
              count: String(Rh.plan.count)
            })
          }), void 0 !== (null === (Bh = Rh.plan) || void 0 === Bh ? void 0 : Bh.why) && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: kh(Rh.plan.why)
          }), null !== Xh.mode && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kh(Xh.mode)
          }), null !== th ? (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: kh(th.key, {
              item: kh(th.needed),
              held: null === th.held ? "" : kh(th.held)
            })
          }) : null !== fh ? (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kh(fh.key, aZ(kh, fh))
          }) : null !== wh && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: wh
          }), Kh.length > 0 && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kh("buildAFactory2Game:lookAtomicRecipes", {
              list: Kh.map((hh => {
                let {
                  output: bh,
                  inputs: Bh
                } = hh;
                const xh = Bh.length > 1 ? ` ${kh("buildAFactory2Game:recipeMore",{count:String(Bh.length-1)})}` : "";
                return `${kh((0,jV.b)(Bh[0]))}${xh} \u2192 ${kh((0,jV.b)(bh))}`
              })).join(", ")
            })
          }), null !== Xh.next && (0, Zk.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: kh(Xh.next, {
              state: null === Xh.nextState ? "" : kh(Xh.nextState),
              use: kh(Wh ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      xX = [],
      VX = [
        [0, -1, 0]
      ];

    function kX(hh) {
      const bh = [hh];
      for (let Bh = 1; Bh <= 4; Bh++) Bh > 1 && bh.push(`${hh}|meta|rot${Bh}`), bh.push(`${hh}|meta|rot${Bh}|Running`);
      return bh
    }

    function OX(hh, bh) {
      return [Math.floor(hh[0] / bh), Math.floor(hh[1] / bh), Math.floor(hh[2] / bh)]
    }

    function vX(hh, bh, Bh) {
      return `${hh},${bh},${Bh}`
    }

    function ZX(hh) {
      const bh = hh.split("|")[0];
      if (!ub(bh)) return xX;
      const Bh = ib[bh];
      if (Gb(Bh)) return VX;
      const xh = Vf(hh);
      return yb(Bh) ? [
        [-xh[0], -xh[1], -xh[2]]
      ] : nV(Bh) ? function(hh, bh) {
        const Bh = hh[0] - 2 * bh[0],
          xh = hh[2] - 2 * bh[2],
          Vh = [];
        for (let kh = -1; kh <= 1; kh++)
          for (let bh = -1; bh <= 1; bh++) Vh.push([Bh + kh, hh[1], xh + bh]);
        return Vh
      }([0, 0, 0], xh) : xX
    }
    const RX = [.5, .5, .5],
      nX = [.2, .8, .3],
      oX = [.45, 1, .5];
    class WX {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(hh) {
        this.indexed = !0;
        for (const bh of Xb)
          for (const Bh of kX(bh)) {
            const bh = hh.blockNameToBlockId(Bh, !0),
              xh = ZX(Bh);
            null !== bh && xh.length > 0 && (this.offsetsList.push(xh), this.offsetsIndexById[bh] = this.offsetsList.length)
          }
      }
      onAfterRender(hh, bh) {
        this.indexed || this.index(hh);
        const Bh = performance.now();
        if (Bh - this.lastCheckMs < 100) return;
        this.lastCheckMs = Bh, this.checks++;
        const xh = ET.l.KW,
          [Vh, kh, Oh] = OX(bh, xh);
        let vh = !1;
        const Zh = [];
        let Rh = 0;
        for (let nh = Vh - 2; nh <= Vh + 2; nh++)
          for (let bh = kh - 1; bh <= kh + 1; bh++)
            for (let Vh = Oh - 2; Vh <= Oh + 2; Vh++) {
              const kh = Rh++,
                Oh = vX(nh, bh, Vh),
                oh = hh.getChunkVersion(nh, bh, Vh);
              let Wh = this.chunks.get(Oh);
              null !== oh ? (Wh || (Wh = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(Oh, Wh)), Wh.seenAt = this.checks, Wh.checkedVersion !== oh && (Wh.checkedVersion = oh, vh = !0), Wh.scannedVersion !== oh && Bh - Wh.scannedAt >= 500 && Zh.push({
                slot: kh,
                entry: Wh,
                origin: [nh * xh, bh * xh, Vh * xh]
              })) : (vh ||= void 0 !== Wh, this.chunks.delete(Oh))
            }
        this.scanDue(hh, Zh) && (vh = !0);
        for (const [nh, oh] of this.chunks) oh.seenAt !== this.checks && (vh ||= oh.machines.length > 0, this.chunks.delete(nh));
        for (const nh of this.chunks.values())
          for (const [bh, Bh, xh] of nh.cellChunks)(Math.abs(bh - Vh) > 2 || Math.abs(Bh - kh) > 1 || Math.abs(xh - Oh) > 2) && this.watchCellChunk(hh, bh, Bh, xh) && (vh = !0);
        for (const [nh, oh] of this.cellChunks) oh.seenAt !== this.checks && this.cellChunks.delete(nh);
        vh && this.refresh(hh)
      }
      dispose(hh) {
        this.clearMeshes(hh), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(hh, bh) {
        const Bh = Math.max(bh.findIndex((hh => {
          let {
            slot: bh
          } = hh;
          return bh >= this.scanFrom
        })), 0);
        let xh = 96;
        for (let Vh = 0; Vh < bh.length; Vh++) {
          const {
            slot: kh,
            entry: Oh,
            origin: vh
          } = bh[(Bh + Vh) % bh.length];
          if (xh -= this.scan(hh, Oh, vh), xh <= 0) {
            this.scanFrom = kh + 1;
            break
          }
        }
        return bh.length > 0
      }
      scan(hh, bh, Bh) {
        let [xh, Vh, kh] = Bh;
        const Oh = ET.l.KW,
          vh = this.hits;
        vh.length = 0;
        const Zh = hh.scanBlocks(xh, Vh, kh, xh + Oh, Vh + Oh, kh + Oh, this.offsetsIndexById, vh),
          Rh = [];
        for (let nh = 0; nh < vh.length; nh += 4) Rh.push({
          pos: [vh[nh], vh[nh + 1], vh[nh + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[vh[nh + 3]] - 1]
        });
        return bh.machines = Rh, bh.cellChunks = function(hh, bh) {
          const Bh = new Set,
            xh = [];
          for (const {
              pos: Vh,
              offsets: kh
            }
            of hh)
            for (const [hh, Oh, vh] of kh) {
              const kh = OX([Vh[0] + hh, Vh[1] + Oh, Vh[2] + vh], bh),
                Zh = vX(...kh);
              Bh.has(Zh) || (Bh.add(Zh), xh.push(kh))
            }
          return xh
        }(Rh, Oh), bh.scannedVersion = bh.checkedVersion, bh.scannedAt = performance.now(), Math.max(Zh, 1)
      }
      watchCellChunk(hh, bh, Bh, xh) {
        const Vh = vX(bh, Bh, xh),
          kh = hh.getChunkVersion(bh, Bh, xh),
          Oh = this.cellChunks.get(Vh);
        return null === kh ? this.cellChunks.delete(Vh) : (null === Oh || void 0 === Oh ? void 0 : Oh.version) === kh ? (Oh.seenAt = this.checks, !1) : (this.cellChunks.set(Vh, {
          version: kh,
          seenAt: this.checks
        }), !0)
      }
      refresh(hh) {
        const bh = function(hh, bh) {
            const Bh = new Set,
              xh = [];
            for (const {
                pos: Vh,
                offsets: kh
              }
              of hh)
              for (const [hh, Oh, vh] of kh) {
                const kh = Vh[0] + hh,
                  Zh = Vh[1] + Oh,
                  Rh = Vh[2] + vh,
                  nh = `${kh},${Zh},${Rh}`;
                Bh.has(nh) || (Bh.add(nh), bh(kh, Zh, Rh) && xh.push([kh, Zh, Rh]))
              }
            return xh
          }([...this.chunks.values()].flatMap((hh => hh.machines)), ((bh, Bh, xh) => hh.isBlockInLoadedChunk(bh, Bh, xh) && 0 === hh.getBlockId(bh, Bh, xh))),
          Bh = bh.join(";");
        Bh !== this.shownKey && (this.shownKey = Bh, this.clearMeshes(hh), bh.length > 0 && (this.meshes = [this.build(hh, bh, !1), this.build(hh, bh, !0)]))
      }
      build(hh, bh, Bh) {
        const xh = bh[0],
          Vh = [],
          kh = [];
        for (const [Oh, vh, Zh] of bh)(0, uT.d)(Vh, kh, [Oh - xh[0] + .5, vh - xh[1] + .5, Zh - xh[2] + .5], RX, Bh);
        return hh.createGameMesh({
          positions: Vh,
          indices: kh
        }, {
          rgb: Bh ? oX : nX,
          alpha: .4
        }, xh)
      }
      clearMeshes(hh) {
        for (const bh of this.meshes) hh.disposeGameMesh(bh);
        this.meshes = []
      }
    }
    const TX = 1 / .6,
      HX = 200,
      tX = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      fX = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      XX = 2 * Math.PI / 3;
    class KX {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tX;
        this.style = hh, this.particles = null, this.points = new Float32Array(800), this.budget = HX, this.lastMs = 0
      }
      static blade() {
        return new KX(fX)
      }
      jW(hh, bh) {
        const Bh = Math.min(bh.arcStruck, bh.arcPoints.length);
        this.draw(hh, [bh.arcFrom, ...bh.arcPoints], bh.arcPoints.slice(0, Bh))
      }
      onBlade(hh, bh) {
        const [Bh, xh, Vh] = bh.bladeCentre, [kh, Oh] = bh.bladeFacing, vh = Bh - 1.5 * kh, Zh = Vh - 1.5 * Oh, Rh = Math.atan2(Oh, kh), nh = [];
        for (let oh = 0; oh <= 8; oh++) {
          const hh = Rh - XX / 2 + XX * oh / 8;
          nh.push([vh + 2.5 * Math.cos(hh), xh, Zh + 2.5 * Math.sin(hh)])
        }
        this.draw(hh, nh, bh.bladeStruck)
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null
      }
      draw(hh, bh, Bh) {
        if (!hh.particlesEnabled() || bh.length < 2) return;
        const xh = performance.now();
        this.budget = Math.min(HX, this.budget + (xh - this.lastMs) / 1e3 * HX), this.lastMs = xh;
        const Vh = [];
        let kh = 0,
          Oh = bh[0];
        for (const Xh of bh.slice(1)) {
          const hh = Math.min(48, Math.round(Math.hypot(Xh[0] - Oh[0], Xh[1] - Oh[1], Xh[2] - Oh[2]) * this.style.perBlock));
          Vh.push([Oh, Xh, hh]), kh += hh, Oh = Xh
        }
        const vh = Bh.length;
        kh += 10 * vh;
        const Zh = kh > this.budget ? this.budget / kh : 1;
        if (0 === kh || Zh * kh < 1) return;
        const Rh = bh[0],
          [nh, oh, Wh] = Rh,
          Th = this.points;
        let Hh = 0;
        const th = (hh, bh, Bh, xh) => {
          const Vh = 4 * Hh;
          Th[Vh] = hh - nh, Th[Vh + 1] = bh - oh, Th[Vh + 2] = Bh - Wh, Th[Vh + 3] = xh, Hh++
        };
        Vh.forEach(((hh, bh) => {
          let [Bh, xh, Vh] = hh;
          const kh = Math.min(Math.floor(Vh * Zh), HX - Hh),
            Oh = Math.hypot(xh[0] - Bh[0], xh[1] - Bh[1], xh[2] - Bh[2]),
            vh = 0 === bh && Oh > 0 ? Math.min(.5, .1 * Oh) / Oh : 0;
          for (let Zh = 0; Zh < kh; Zh++) {
            const hh = vh + (Zh + .5) / kh * (1 - vh);
            th(Bh[0] + (xh[0] - Bh[0]) * hh, Bh[1] + (xh[1] - Bh[1]) * hh, Bh[2] + (xh[2] - Bh[2]) * hh, .15)
          }
        }));
        const fh = Math.floor(10 * Zh);
        for (let Xh = 0; Xh < vh; Xh++) {
          const [hh, bh, xh] = Bh[Xh];
          for (let Bh = 0; Bh < fh && Hh < HX; Bh++) th(hh, bh, xh, 2.5)
        }
        this.budget -= Hh, this.particles ??= hh.createParticles(function(hh) {
          const [bh, Bh] = hh.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: hh.life[0] / TX,
            maxLifeTime: hh.life[1] / TX,
            minSize: hh.size[0],
            maxSize: hh.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [bh[0], bh[1], bh[2], 1],
              maxColor: [Bh[0], Bh[1], Bh[2], 1]
            }, {
              timeFraction: 1,
              minColor: [bh[0], bh[1], bh[2], 0],
              maxColor: [Bh[0], Bh[1], Bh[2], 0]
            }],
            blendMode: Tv.b.Add
          }
        }(this.style), {
          pos: Rh
        }), this.particles.emitPoints(Rh, Th, Hh)
      }
    }
    const mX = new Set(["Sky Spring"]);

    function wX(hh, bh, Bh) {
      const xh = hh.split("|")[0];
      return "Air" !== bh || Bh || ! function(hh) {
        const bh = hh.split("|")[0];
        return void 0 !== Ab[bh] || mX.has(bh)
      }(xh) ? null : hh
    }
    class lX {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(hh) {
        const bh = hh - this.lastTapAt >= 300;
        return this.lastTapAt = hh, bh
      }
    }
    class CX {
      constructor() {
        this.presses = new lX, this.predicted = null
      }
      tap(hh, bh) {
        const Bh = this.presses.isNewPress(bh);
        return Bh && (this.predicted = {
          station: hh,
          at: bh
        }), Bh
      }
      consumeServerOpen(hh, bh) {
        const Bh = this.predicted;
        return !(null === Bh || Bh.station !== hh || bh - Bh.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class iX {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(hh, bh) {
        return hh && (this.thrustAt = bh), bh - this.thrustAt < 200
      }
    }
    const YX = [.1, .05, .1],
      QX = {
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
        blendMode: Tv.b.OneOne
      };
    class LX {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new iX, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      jW(hh, bh) {
        for (const [Bh, xh] of bh.baf2JetFlames) hh.isLocalPlayer(Bh) || (xh ? this.lit.add(Bh) : this.lit.delete(Bh))
      }
      onAfterRender(hh, bh) {
        const Bh = performance.now(),
          xh = this.hold.lit(this.selfThrusting(hh, bh), Bh);
        for (const [Vh, kh] of this.flames)(Vh === bh ? xh : this.lit.has(Vh)) || this.setEmitting(kh, !1), Vh === bh || hh.getPositionView(Vh) ? !kh.emitting && Bh - kh.offAt >= 1300 && (kh.particles.stop(), this.flames.delete(Vh)) : (kh.particles.dispose(), this.flames.delete(Vh), this.lit.delete(Vh));
        xh && this.draw(hh, bh, bh);
        for (const Vh of this.lit) this.draw(hh, bh, Vh)
      }
      dispose() {
        for (const hh of this.flames.values()) hh.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(hh, bh) {
        var Bh;
        const xh = hh.getLocalPlayerMovement();
        return !!xh && (null !== (Vh = {
          option: null !== (Bh = hh.getClientOption(bh, "jumpHoldThrust")) && void 0 !== Bh ? Bh : null,
          jumping: xh.jumpHeld,
          onGround: xh.onGround,
          alive: hh.isAlive(bh)
        }).option && Vh.option.maxUpSpeed >= 0 && Vh.jumping && !Vh.onGround && Vh.alive);
        var Vh
      }
      draw(hh, bh, Bh) {
        var xh, Vh;
        const kh = this.pos;
        if (!hh.readDrawnPosition(Bh, kh)) return;
        const Oh = hh.readDrawnPosition(bh, this.camera) ? this.camera : kh;
        if (!((kh[0] - Oh[0]) ** 2 + (kh[1] - Oh[1]) ** 2 + (kh[2] - Oh[2]) ** 2 < 1600) || !hh.particlesEnabled()) {
          const hh = this.flames.get(Bh);
          return void(hh && this.setEmitting(hh, !1))
        }
        const vh = null !== (xh = this.flames.get(Bh)) && void 0 !== xh ? xh : this.create(hh, Bh, kh),
          Zh = null !== (Vh = hh.getDrawnHeading(Bh)) && void 0 !== Vh ? Vh : 0,
          Rh = this.at;
        Rh[0] = kh[0] - .35 * Math.sin(Zh), Rh[1] = kh[1] + 1.05, Rh[2] = kh[2] - .35 * Math.cos(Zh), vh.particles.moveTo(Rh), this.setEmitting(vh, !0)
      }
      setEmitting(hh, bh) {
        hh.emitting !== bh && (hh.emitting = bh, bh || (hh.offAt = performance.now()), hh.particles.setEmitRate(bh ? 60 : 0))
      }
      create(hh, bh, Bh) {
        const xh = {
          particles: hh.createParticles(QX, {
            pos: Bh,
            half: YX
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(bh, xh), xh
      }
    }

    function pX(hh) {
      return "Reactor Frame" === PB("reactor", hh)
    }

    function dX(hh) {
      return pB("reactor", hh) && !pX(hh) && (hh.startsWith("Reactor Glass") || hh.startsWith("Reactor Port"))
    }
    const IX = "baf2Goal";
    class JX {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [mV.i.subscribe("setDirectionArrow", (hh => {
          let {
            id: bh,
            position: Bh
          } = hh;
          bh === IX && (this.goal = Bh, this.checkedAt = -1 / 0)
        })), mV.i.subscribe("clearDirectionArrow", (hh => {
          let {
            id: bh
          } = hh;
          null !== bh && bh !== IX || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const hh of this.subs) mV.i.unsubscribe(hh)
      }
      sideOf(hh, bh, Bh, xh) {
        const Vh = this.goal;
        if (!Vh) return 0;
        Bh - this.checkedAt > 1e3 && (this.checkedAt = Bh, this.open = function(hh, bh) {
          const [Bh, xh, Vh] = hh.map(Math.floor);
          if (!dX(bh(Bh, xh, Vh))) return null;
          for (const [kh, Oh] of [
              [1, 0],
              [0, 1]
            ]) {
            const hh = bh(Bh + kh, xh, Vh + Oh),
              vh = bh(Bh - kh, xh, Vh - Oh);
            if (pX(vh) && dX(hh)) return [kh, 0, Oh];
            if (pX(hh) && dX(vh)) return [0 - kh, 0, 0 - Oh]
          }
          return null
        }(Vh, ((bh, Bh, xh) => hh.blockIdToBlockName(hh.getBlockId(bh, Bh, xh)))));
        const kh = this.open;
        if (!kh) return 0;
        const Oh = xh(Vh);
        if (Math.abs(Oh.x - bh.x) > .05 || Math.abs(Oh.y - bh.y) > .05) return 0;
        const vh = xh([Vh[0] + kh[0], Vh[1], Vh[2] + kh[2]]).x - Oh.x;
        return Math.abs(vh) < .3 ? 0 : vh > 0 ? 1 : -1
      }
    }
    class SX {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new JX, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.UH = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.mw = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((hh => {
          for (const bh of hh) bh.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(bh.target, bh.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.UH || this.clear()
        }, window.addEventListener("resize", this.mw)
      }
      onAfterRender(hh, bh) {
        var Bh;
        this.api = hh, this.project = null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.projectWorldPosToScreenPos) && void 0 !== Bh ? Bh : null, this.queued || this.UH || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.UH = !0;
        for (const hh of this.moved.keys()) hh.style.transform = "";
        this.moved.clear();
        for (const hh of this.sideLabels.keys()) hh.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.mw)
      }
      clear() {
        for (const kh of this.moved.keys()) kh.isConnected || this.moved.delete(kh);
        for (const kh of this.sideLabels.keys()) kh.isConnected || this.sideLabels.delete(kh);
        if (0 === this.arrows.length) return;
        const hh = performance.now(),
          bh = hh - this.refreshedAt > 1e3;
        bh && (this.refreshedAt = hh, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Bh = this.trackerBox(),
          xh = this.barsBox(),
          Vh = this.toastBox(bh);
        (Bh || xh || Vh) && bh && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let kh = 0; kh < this.arrows.length; kh++) {
          const bh = this.arrows[kh];
          this.labelOffsets.set(bh, this.runLabelAside(bh, hh));
          const Oh = (Bh ? this.shiftLeftOf(bh, Bh) : 0) || this.shiftOnScreen(bh),
            vh = Math.min(xh ? this.liftAbove(bh, xh, Oh) : 0, Vh ? this.liftAbove(bh, Vh, Oh) : 0),
            Zh = this.moved.get(bh);
          if (0 !== Oh || 0 !== vh) {
            const hh = 0 === vh ? `translateX(${Oh}px)` : `translate(${Oh}px, ${vh}px)`;
            Zh !== hh && (bh.style.transform = hh, this.moved.set(bh, hh))
          } else void 0 !== Zh && (bh.style.transform = "", this.moved.delete(bh))
        }
      }
      trackerBox() {
        var hh, bh;
        const Bh = null !== (hh = this.tracker) && void 0 !== hh && hh.isConnected ? this.tracker : null !== (bh = this.trackers[0]) && void 0 !== bh ? bh : null;
        if (Bh !== this.tracker && this.watch(Bh), this.boxStale && Bh) {
          var xh, Vh, kh;
          this.boxStale = !1;
          const hh = Bh.closest(".NoRoom") ? null : Bh.getBoundingClientRect(),
            bh = hh && hh.width > 0 ? null === (xh = this.hud) || void 0 === xh ? void 0 : xh.getBoundingClientRect() : void 0,
            Oh = hh && bh ? Math.max(hh.top, bh.top) : null !== (Vh = null === hh || void 0 === hh ? void 0 : hh.top) && void 0 !== Vh ? Vh : 0,
            vh = hh && bh ? Math.min(hh.bottom, bh.bottom) : null !== (kh = null === hh || void 0 === hh ? void 0 : hh.bottom) && void 0 !== kh ? kh : 0;
          this.box = hh && hh.width > 0 && vh > Oh ? {
            left: hh.left,
            top: Oh,
            right: hh.right,
            bottom: vh
          } : null
        }
        return Bh ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var hh;
          this.barsStale = !1;
          const bh = null === (hh = this.statBars[0]) || void 0 === hh ? void 0 : hh.getBoundingClientRect();
          this.bars = bh && bh.width > 0 && bh.height > 0 ? {
            left: bh.left,
            top: bh.top,
            right: bh.right,
            bottom: bh.bottom
          } : null
        }
        return this.bars
      }
      toastBox(hh) {
        var bh;
        const Bh = null !== (bh = this.toasts[0]) && void 0 !== bh ? bh : null;
        if (Bh !== this.toastEl || hh && Bh) {
          this.toastEl = Bh;
          const hh = null === Bh || void 0 === Bh ? void 0 : Bh.getBoundingClientRect();
          this.toast = hh && hh.width > 0 && hh.height > 0 ? {
            left: hh.left,
            top: hh.top,
            right: hh.right,
            bottom: hh.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(hh, bh, Bh) {
        var xh;
        const Vh = this.anchorOf(hh);
        if (!Vh) return 0;
        const kh = Vh.x + Bh + (null !== (xh = this.labelOffsets.get(hh)) && void 0 !== xh ? xh : 0),
          {
            halfWidth: Oh,
            labelled: vh
          } = this.extentOf(hh),
          Zh = Vh.y + this.em * (vh ? 6.2 : 3);
        return Zh < bh.top - 6 || kh + Oh < bh.left - 6 || kh - Oh > bh.right + 6 ? 0 : bh.top - 6 - Zh
      }
      watch(hh) {
        var bh, Bh;
        this.tracker && this.sizes.unobserve(this.tracker), null === (bh = this.hud) || void 0 === bh || bh.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = hh, this.hud = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.closest(".Baf2QuestHud")) && void 0 !== Bh ? Bh : null, this.box = null, this.boxStale = !0, hh && this.sizes.observe(hh), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(hh, bh) {
        var Bh;
        const xh = this.anchorOf(hh);
        if (!xh) return 0;
        const {
          y: Vh
        } = xh, kh = xh.x + (null !== (Bh = this.labelOffsets.get(hh)) && void 0 !== Bh ? Bh : 0), Oh = this.em, {
          halfWidth: vh,
          labelled: Zh
        } = this.extentOf(hh), Rh = Vh - Oh, nh = kh + vh;
        return Vh + Oh * (Zh ? 6.2 : 3) < bh.top || Rh > bh.bottom || nh < bh.left - 6 || kh - vh > bh.right ? 0 : Math.max(bh.left - 6 - nh, 6 - (kh - vh))
      }
      shiftOnScreen(hh) {
        var bh;
        const Bh = this.anchorOf(hh);
        if (!Bh) return 0;
        const {
          halfWidth: xh
        } = this.extentOf(hh), Vh = Bh.x + (null !== (bh = this.labelOffsets.get(hh)) && void 0 !== bh ? bh : 0), kh = Vh + xh - (this.innerWidth - 6);
        return kh > 0 ? -kh : Math.max(0, 6 - (Vh - xh))
      }
      runLabelAside(hh, bh) {
        var Bh;
        let xh = null;
        for (let Oh = 0; Oh < hh.children.length; Oh++) hh.children[Oh].classList.contains("DirectionArrowLabel") && (xh = hh.children[Oh]);
        if (!xh) return 0;
        const Vh = hh.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(hh) : null,
          kh = (Vh && this.api ? this.side.sideOf(this.api, {
            x: Vh.x / this.innerWidth * 100,
            y: Vh.y / this.innerHeight * 100
          }, bh, this.project) : 0) * this.halfWidthOf(xh);
        return kh !== (null !== (Bh = this.sideLabels.get(xh)) && void 0 !== Bh ? Bh : 0) && (xh.style.transform = 0 === kh ? "" : `translateX(-50%) translateX(${kh}px)`, 0 === kh ? this.sideLabels.delete(xh) : this.sideLabels.set(xh, kh)), kh
      }
      extentOf(hh) {
        let bh = this.em,
          Bh = !1;
        for (let xh = 0; xh < hh.children.length; xh++) {
          const Vh = hh.children[xh],
            kh = Vh.classList.contains("DirectionArrowLabel");
          Bh ||= kh, (kh || Vh.classList.contains("DirectionArrowDistance")) && (bh = Math.max(bh, this.halfWidthOf(Vh)))
        }
        return {
          halfWidth: bh,
          labelled: Bh
        }
      }
      halfWidthOf(hh) {
        let bh = this.halfWidths.get(hh);
        return void 0 === bh && (bh = hh.offsetWidth / 2, this.halfWidths.set(hh, bh), this.sizes.observe(hh), this.labels.add(hh)), bh
      }
      forgetGoneLabels() {
        for (const hh of this.labels) hh.isConnected || (this.sizes.unobserve(hh), this.halfWidths.delete(hh), this.labels.delete(hh))
      }
      anchorOf(hh) {
        const bh = hh.style.translate,
          Bh = this.anchors.get(hh);
        if (Bh && Bh.translate === bh && Bh.innerWidth === this.innerWidth && Bh.innerHeight === this.innerHeight) return Bh;
        const xh = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(bh);
        if (!xh) return null;
        const Vh = {
          translate: bh,
          x: parseFloat(xh[1]) / 100 * this.innerWidth,
          y: parseFloat(xh[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(hh, Vh), Vh
      }
    }
    const aX = "Baf2ArrowText";

    function NX(hh, bh) {
      const Bh = hh.rows.find((hh => hh.current));
      return Ih(hh.tutorial) && null !== Bh && void 0 !== Bh && Bh.item && JV(Bh) && Qh(Bh.item).includes(bh) ? Bh.item : null
    }
    const gX = new class {
      constructor(hh) {
        this.select = hh, this.picks = new Map
      }
      open(hh, bh, Bh) {
        const xh = NX(bh, hh);
        null !== xh && this.AH(hh, xh, Bh)
      }
      follow(hh, bh) {
        if (vh())
          for (const [Bh, {
              item: xh,
              had: Vh
            }] of this.picks) {
            const kh = NX(hh, Bh);
            kh !== xh && (null !== kh && bh(xh) > Vh ? this.AH(Bh, kh, bh) : this.picks.delete(Bh))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      AH(hh, bh, Bh) {
        this.picks.set(hh, {
          item: bh,
          had: Bh(bh)
        }), this.select(hh, bh)
      }
    }(wV.l);

    function FX(hh) {
      return bh => {
        let Bh = 0;
        for (const xh of hh.getInventoryItems())(null === xh || void 0 === xh ? void 0 : xh.name) === bh && (Bh += null === xh.amount ? 1 : Math.max(xh.amount, 0));
        return Bh
      }
    }

    function sX(hh, bh, Bh, xh) {
      var Vh;
      hh.getClientOption(bh, "canCraft") && "inventory" !== (null === (Vh = OV.f.topDialog()) || void 0 === Vh ? void 0 : Vh.menu) && (gX.open(Bh, xh.get(), FX(hh)), OV.f.toggleDialog("inventory", Bh))
    }
    let qX = null,
      zX = !1;

    function cX(hh) {
      const bh = (0, vk.c)();
      hh === qX && bh === zX || (qX = hh, zX = bh, (0, wV.o)(function(hh, bh) {
        const Bh = new Map;
        for (let xh = hh + 1; xh <= Vh.length; xh++) {
          const Vh = dk(xh, hh, bh);
          if (Vh)
            for (const bh of Xh(xh).unlocks) Bh.set(bh, {
              ...Vh,
              stepsAway: xh - hh
            })
        }
        return Bh
      }(hh, bh)))
    }

    function DX() {
      return (0, wV.t)(pk(Object.keys(Yh), Ck)), () => {
        (0, wV.t)([])
      }
    }

    function jX(hh, bh, Bh) {
      var xh, Vh;
      const kh = hh.getTargetedBlock();
      if (!kh || ! function(hh, bh, Bh) {
          if ("Chest" !== bh) return !1;
          const xh = hh.split("|")[0];
          if (!ub(xh) || 0 === ib[xh].outputSlots.length) return !1;
          const Vh = Vf(hh);
          return Bh[0] === Vh[0] && Bh[1] === Vh[1] && Bh[2] === Vh[2]
        }(Bh, null === (xh = hh.eD(bh)) || void 0 === xh ? void 0 : xh.name, kh.normal)) return !1;
      const [Oh, vh, Zh] = kh.bS, Rh = hh.getBlockId(Oh, vh, Zh);
      return 0 === Rh || !0 === (null === (Vh = ph.l[Rh]) || void 0 === Vh ? void 0 : Vh.canBePlacedOver)
    }
    var eX = Bh(14148);
    const GX = new Set(kB.d);
    class yX {
      constructor(hh) {
        this.toasts = hh, this.lastAt = -1 / 0
      }
      onAltAction(hh, bh, Bh) {
        const xh = hh.getTargetedBlock();
        if (!xh || function(hh) {
            const bh = hh.split("|")[0];
            return ub(bh) || null !== Tx(bh) || Ch(bh) || kB.d.includes(bh)
          }(Bh) && !GX.has(Bh.split("|")[0])) return;
        const Vh = hh.eD(bh);
        if (!Vh || !GX.has(Vh.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const kh = Vh.typeObj.id,
          [Oh, vh, Zh] = xh.bS,
          Rh = hh.getBlockId(Oh, vh, Zh),
          nh = ph.l[Rh];
        (0 === Rh || null !== nh && void 0 !== nh && nh.DW || null !== nh && void 0 !== nh && nh.canBePlacedOver) && hh.isSolidToPlayerBlockId(kh) && hh.canModifyBlockAt(Oh, vh, Zh) && hh.pbh(Oh, vh, Zh, kh) && !hh.pbh(Oh, vh, Zh, kh, bh) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, jh.Tc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, jh.q.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class PX {
      constructor(hh) {
        this.show = hh, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(hh, bh, Bh) {
        var xh;
        if (!bh) return this.started = null, void this.gatedThisHold.clear();
        if (!hh) return void(this.started = null);
        const Vh = `${hh.x},${hh.y},${hh.z},${hh.held}`;
        if (Vh === this.started) return;
        this.started = Vh;
        const kh = Yx(hh.y) ? Df(hh.block, hh.held, hh.level) : null;
        if (null === kh || this.gatedThisHold.has(Vh)) return;
        this.gatedThisHold.add(Vh);
        const Oh = hh.block.split("|")[0];
        Bh - (null !== (xh = this.hintedAt.get(Oh)) && void 0 !== xh ? xh : -1 / 0) < 5e3 || (this.hintedAt.set(Oh, Bh), this.show({
          baf2ToastText: jf(kh, hh.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var rX = Bh(34);

    function UX(hh, bh) {
      const Bh = [...hh.baf2CoreBankPaused];
      for (const [Vh] of hh.baf2CoreBanked) Bh.push(Vh);
      for (const Oh of Vh) {
        for (const {
            item: hh
          }
          of Oh.cost) Bh.push(hh);
        for (const hh of Oh.newDeposits) Bh.push(hh.block);
        for (const hh of Oh.unlocks) Bh.push(hh, Lh(hh));
        Oh.reward && Bh.push(Oh.reward);
        for (const {
            item: hh
          }
          of null !== (xh = null === (kh = Oh.charge) || void 0 === kh ? void 0 : kh.items) && void 0 !== xh ? xh : []) {
          var xh, kh;
          Bh.push(hh)
        }
      }
      return {
        message: hh,
        itemNames: bh([...new Set(Bh)])
      }
    }
    const AX = "baf2MultiblockGuide";
    const MX = new Map;
    const EX = function(hh, bh, Bh, Vh) {
      let {
        localPlayerId: kh
      } = Vh;
      const Oh = new UO,
        vh = new sW,
        Rh = new GW,
        nh = new jW(Rh),
        oh = (hh, bh) => {
          bh ? nh.observe(hh) : nh.unobserve(hh)
        },
        Wh = new DW,
        Th = new PW(oh),
        Hh = hh => Th.covers(hh),
        th = new WT;
      let fh;
      const Xh = new fO(((hh, bh) => {
          fh.sendMessageToServer(hh, bh)
        })),
        Kh = () => {
          Xh.send("baf2QuestBookRequest", null)
        },
        wh = hh => {
          Xh.send(Jh, hh)
        },
        lh = hh => function(hh, bh, Bh) {
          const xh = {};
          for (const Vh of Bh) {
            let Bh = MX.get(Vh);
            void 0 === Bh && (Bh = hh.getItemStat(bh, Vh, "displayName"), MX.set(Vh, Bh)), xh[Vh] = Bh
          }
          return xh
        }(fh, kh, hh),
        ih = new QV(Kh),
        Yh = new pT((() => VV.d.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        Qh = new bn(Xh, ih, Yh),
        Lh = new NT,
        dh = new yX(Yh),
        Ih = new PX((hh => {
          Yh.show(hh, hh.baf2ToastMs)
        })),
        ah = new eT(oh),
        Nh = new Tf(ah),
        gh = new ZO,
        Fh = new sf,
        sh = new aO,
        qh = new MT({
          read: () => !1 !== rX.e.getItem(AX),
          write: hh => {
            rX.e.setItem(AX, hh)
          }
        }),
        zh = new lH(qh),
        ch = new YH(qh),
        Dh = new yH(qh, (hh => function(hh, bh) {
          const Bh = Jv(bh.w, bh.h, bh.d),
            xh = new Uint8Array(Bh);
          for (let Vh = 0; Vh < Bh; Vh++) {
            const Bh = fH(hh, DB(bh, yB(bh, Vh)));
            xh[Vh] = null === Bh ? 0 : Lv(Bh)
          }
          return xh
        }(fh, hh)), wh),
        Gh = new PH(qh, wh),
        yh = new eH,
        Ph = (hh, bh) => {
          let [Bh, xh, Vh] = hh;
          yh.answered(bh) || Yh.show({
            baf2ToastText: [(0, jh.Tc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Bh,
                h: xh,
                d: Vh
              }
            }, jh.q.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Dh.onSizeNotTaken(Ph), Gh.onSizeNotTaken(Ph);
      const rh = new MH,
        Uh = new It(qh),
        Eh = new St,
        uh = new Gt(Eh),
        hb = new Bf,
        Bb = new Hf,
        xb = new Qf(Bb),
        Vb = new Ff(Bb),
        vb = Bb.lookSource(),
        Zb = new uf({
          handles: hh => vb.handles(hh) || hh === eh,
          line: (hh, bh) => hh === eh ? function(hh, bh, Bh) {
            var xh;
            const Vh = Mh(null === (xh = bh.at(Bh)) || void 0 === xh ? void 0 : xh.item);
            return null === Vh ? {
              key: `${Af}lookFarmEmpty`
            } : {
              key: hh.blockIdToBlockName(hh.getBlockId(Bh[0], Bh[1], Bh[2])).endsWith("|Running") ? `${Af}lookFarmRunning` : `${Af}lookFarmWaiting`,
              keys: {
                mob: Ah(Vh)
              }
            }
          }(fh, ah, bh) : vb.line(hh, bh),
          version: () => vb.version() + ah.version()
        }, (hh => LH(qh.all(), hh, (hh => fH(fh, hh)))), (() => ih.get().tier)),
        Rb = new Ht,
        nb = new WX,
        Wb = new KX,
        Tb = KX.blade(),
        Hb = new LX,
        tb = new sT,
        fb = new SX,
        Kb = new CX,
        mb = new lX;
      let wb = -1 / 0,
        lb = -1 / 0,
        Cb = -1 / 0;
      const Yb = () => {
          Xh.send(bb, {
            baf2IslandsAction: "close"
          }), Cb = Date.now()
        },
        Qb = [];

      function Lb(hh) {
        var bh, Bh, xh, Vh, kh, Oh, Zh;
        "core" === (null === (bh = vh.get()) || void 0 === bh ? void 0 : bh.kind) && "core" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Xh.send(mh, {
          baf2CoreAction: "close"
        }), "power" === (null === (Bh = vh.get()) || void 0 === Bh ? void 0 : Bh.kind) && "power" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Xh.send("baf2PowerClose", null), "water" === (null === (xh = vh.get()) || void 0 === xh ? void 0 : xh.kind) && "water" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Xh.send(kb.v, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (Vh = vh.get()) || void 0 === Vh ? void 0 : Vh.kind) && "terminal" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Xh.send(Ob, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (kh = vh.get()) || void 0 === kh ? void 0 : kh.kind) && "islands" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Yb();
        const Rh = Bb.getStatus();
        "collider" === (null === (Oh = vh.get()) || void 0 === Oh ? void 0 : Oh.kind) && "collider" !== (null === hh || void 0 === hh ? void 0 : hh.kind) && Rh && Xh.send(ob, {
          baf2ColAt: Rh.baf2ColAt,
          baf2ColAction: "close"
        });
        const nh = hh => "reactor" === hh || "battery" === hh;
        if (nh(null === (Zh = vh.get()) || void 0 === Zh ? void 0 : Zh.kind) && !nh(null === hh || void 0 === hh ? void 0 : hh.kind)) {
          var oh, Wh, Th;
          const hh = "reactor" === (null === (oh = vh.get()) || void 0 === oh ? void 0 : oh.kind) ? null === (Wh = Dh.get()) || void 0 === Wh ? void 0 : Wh.status.baf2RxAt : null === (Th = Gh.get()) || void 0 === Th ? void 0 : Th.status.baf2BatAt;
          hh && wh(Sh(hh, "close"))
        }
        "quests" === (null === hh || void 0 === hh ? void 0 : hh.kind) && Kh(), vh.set(hh), null === hh && Lh.release()
      }

      function pb() {
        (0, xV.l)(), Lb(null)
      }
      let db = new Set,
        Ib = !1;
      const Jb = {
        onCreate: hh => {
          fh = hh, fh.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const bh of Xb) {
            const hh = ib[bh].inputSlots ? nv(Oh) : vv(bh, Oh, gh, Xh);
            Qb.push((0, bV.f)(bh, hh))
          }
          Qb.push((0, xV.U)((0, xh.createElement)(xh.Fragment, null, (0, xh.createElement)(AW, {
            controller: Th
          }), (0, xh.createElement)(PT, {
            store: ah
          }), (0, xh.createElement)(BX, {
            store: Zb
          }), (0, xh.createElement)(QT, {
            store: ih
          }), (0, xh.createElement)(ST, {
            store: Yh
          }), (0, xh.createElement)(gT, {
            store: Lh
          }), (0, xh.createElement)(zT, {
            store: tb
          }), (0, xh.createElement)(AH, {
            store: rh
          }), (0, xh.createElement)(Nt, {
            store: Eh
          })), {
            content: (0, xh.createElement)(qW, {
              requests: Xh,
              store: vh,
              power: gh,
              water: sh,
              reactor: Dh,
              battery: Gh,
              collider: Bb,
              terminal: Fh,
              quests: ih,
              tutorial: Qh,
              close: xV.p,
              leave: () => {
                Lh.dropHeld(), (0, xV.l)()
              },
              askIslands: () => {
                Cb = -1 / 0, wb = Date.now(), Xh.send(bb, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, xV.l)(), OV.f.openPage(bB.o.SOCIAL)
              },
              showCore: hh => {
                Lb({
                  kind: "core",
                  core: hh
                }), Xh.send(mh, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Lb(null)
            }
          })), Qb.push((0, BV.o)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Lb({
                kind: "quests"
              }), (0, xV.H)()
            }
          })), Qb.push(function(hh, bh) {
            let Bh = null,
              xh = () => {};
            const Vh = bh => {
              var Vh;
              let {
                tutorial: kh,
                tutorialKnown: Oh
              } = bh;
              (null === (Vh = Bh) || void 0 === Vh ? void 0 : Vh.tutorial) === kh && Bh.tutorialKnown === Oh || (Bh = {
                tutorial: kh,
                tutorialKnown: Oh
              }, xh = (0, BV.o)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: uR[kh],
                icon: {
                  kind: "icon",
                  name: ER[kh]
                },
                iconOnly: !0,
                disabled: !Oh,
                className: "Baf2TutorialButton",
                onClick: () => {
                  hh.next()
                }
              }))
            };
            Vh(bh.get());
            const kh = mV.i.subscribe(CV, Vh);
            return () => {
              mV.i.unsubscribe(kh), xh()
            }
          }(Qh, ih)), Ib = !1, Qb.push((0, vk.h)((() => {
            null !== qX && cX(qX)
          }))), Qb.push(DX()), Qb.push(cV()), Qb.push(function(hh) {
            const bh = FX(hh),
              Bh = mV.i.subscribe(CV, (hh => {
                gX.follow(hh, bh)
              }));
            return () => {
              mV.i.unsubscribe(Bh), gX.clear()
            }
          }(fh)), Qb.push(function() {
            const hh = document.documentElement,
              bh = (0, HT.e)(".InvenBodyRight", [], (() => {
                const bh = document.querySelector(".InvenBodyRight");
                bh && hh.style.setProperty("--baf2-backpack-width", `${bh.offsetWidth}px`)
              }));
            return () => {
              bh(), hh.style.removeProperty("--baf2-backpack-width")
            }
          }()), Qb.push(function() {
            const hh = document.documentElement;
            return hh.classList.add(aX), () => {
              hh.classList.remove(aX)
            }
          }()), Qb.push((() => {
            nh.dispose(), Rh.dispose()
          })), th.start(fh), Qb.push((() => {
            th.dispose(), Hb.dispose(), Nh.dispose()
          }))
        },
        onClose: () => {
          (0, wV.q)([]), qV = null, sV = new Set, qX = null, (0, wV.o)(new Map), MX.clear();
          for (const hh of Qb) hh();
          ih.dispose(), Zb.dispose(), Yh.dispose(), Lh.dispose(), Rb.dispose(), nb.dispose(fh), zh.dispose(fh), ch.dispose(fh), Uh.dispose(fh), uh.dispose(fh), Eh.dispose(), hb.dispose(), qh.dispose(), Dh.dispose(), Gh.dispose(), rh.dispose(), Wb.dispose(), Tb.dispose(), tb.dispose(), xb.dispose(fh), Vb.dispose(fh), Bb.dispose(), fb.dispose()
        },
        onAfterRender: (hh, bh) => {
          var Bh, xh, Vh;
          try {
            th.onAfterRender(bh)
          } catch (Rh) {
            console.error("Error drawing BAF2 belt items", Rh)
          }
          try {
            Hb.onAfterRender(fh, kh)
          } catch (Rh) {
            console.error("Error drawing BAF2 jet flames", Rh)
          }
          Ib || (Ib = !0, Xh.send("baf2ClientReady", null));
          const Oh = fh.getPositionView(kh);
          Th.onAfterRender(bh, Oh, Wh), ah.onAfterRender(bh, Oh, Wh, Hh), nh.run(Wh), Rb.onAfterRender(fh, Oh), nb.onAfterRender(fh, Oh), Nh.onAfterRender(fh, Oh), zh.onAfterRender(fh, Oh), ch.onAfterRender(fh, kh, Oh), Uh.onAfterRender(fh, kh, Oh), uh.onAfterRender(fh, kh), hb.onAfterRender(fh, Oh), ih.onPlayerY(Oh[1]), xb.onAfterRender(fh), Vb.onAfterRender(fh, kh, Oh);
          const Zh = fh.getTargetedBlock();
          Zb.onAfterRender(fh, kh, null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.lG) && void 0 !== Bh ? Bh : 0, null !== (xh = null === Zh || void 0 === Zh ? void 0 : Zh.position) && void 0 !== xh ? xh : null), fb.onAfterRender(fh, bh), Ih.onMining(function(hh, bh) {
            var Bh, xh;
            const Vh = hh.getMiningBlock();
            if (!Vh) return null;
            const kh = (0, ph.i)(hh.getBlockId(Vh[0], Vh[1], Vh[2])),
              Oh = null !== (Bh = null === (xh = hh.eD(bh)) || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null,
              vh = hh.getItemStat(bh, kh.split("|")[0], "harvestLevel");
            return {
              block: kh,
              x: Vh[0],
              y: Vh[1],
              z: Vh[2],
              held: Oh,
              level: vh
            }
          }(fh, kh), fh.isMining(), performance.now()), "dropMap" === (null === (Vh = vh.get()) || void 0 === Vh ? void 0 : Vh.kind) && Yx(Oh[1]) && pb()
        },
        onPlayerChangeBlock: (hh, bh, Bh, xh, Vh, Oh) => {
          hh === kh && function(hh, bh, Bh, xh, Vh, kh, Oh) {
            const vh = wX(kh, Oh, hh.isPlayerCrouching(bh));
            if (null === vh) return;
            if (hh.rW(Bh, xh, Vh, vh), !hh.getClientOption(bh, "canPickUpItems")) return;
            const Zh = Ab[vh.split("|")[0]];
            var Rh, nh, oh;
            void 0 !== Zh && (Rh = hh.getInventoryItems(), nh = Zh, oh = ET.l.maxItemStackSize, hh.getInventoryFreeSlotCount(bh) > 0 || Rh.some((hh => null !== hh && hh.name === nh && null !== hh.amount && hh.amount < oh))) && hh.playSound(bh, (0, eX.e)("pickUp"), .5, 1)
          }(fh, hh, bh, Bh, xh, Vh, Oh)
        },
        onPlayerAltAction: (hh, bh, Bh, xh, Vh) => {
          var Oh, vh;
          if (!fh.getClientOption(kh, "canPickUpItems")) return;
          const Zh = null !== (Oh = null === (vh = fh.eD(kh)) || void 0 === vh ? void 0 : vh.name) && void 0 !== Oh ? Oh : null,
            Rh = function(hh, bh) {
              const Bh = hh.split("|")[0];
              return Ch(Bh) && bh !== yx && "Sky Pack" !== bh ? Bh : null
            }(Vh, Zh);
          if (null !== Rh) return void(Kb.tap(Rh, performance.now()) && sX(fh, kh, Rh, ih));
          if (!dx(Zh)) return;
          const nh = mb.isNewPress(performance.now()),
            oh = function(hh, bh, Bh) {
              return !dx(bh) || Bh ? null : qx(hh)
            }(Vh, Zh, fh.isPlayerCrouching(kh));
          null !== oh && nh && fh.rW(bh, Bh, xh, oh)
        },
        onPlayerAttemptAltAction: (hh, bh, Bh, xh, Vh) => {
          if (function(hh, bh, Bh, xh, Vh) {
              "Workbench" === xh.split("|")[0] && hh.getClientOption(Bh, "canCraft") && (gX.open("Workbench", Vh.get(), FX(hh)), bh.send("baf2WorkbenchOpened", null))
            }(fh, Xh, kh, Vh, ih), jX(fh, kh, Vh)) return "preventAction";
          dh.onAltAction(fh, kh, Vh)
        },
        onReceivedMessageFromServer: (hh, bh) => {
          if ("baf2MachineStatus" === hh) {
            var Bh, xh, Vh, Rh, nh, oh, Wh, Hh, Kh, mh, wh, Ch, Qh, ph, dh, Ih;
            const hh = bh,
              kh = hh.baf2MachineTaught;
            Oh.set(hh.baf2MachinePos, {
              status: hh.baf2MachineStatus,
              power: null !== (Bh = hh.baf2MachinePower) && void 0 !== Bh ? Bh : null,
              opLeftMs: null !== (xh = hh.baf2MachineOpLeftMs) && void 0 !== xh ? xh : null,
              dug: hh.baf2MachineYield ? {
                item: hh.baf2MachineYield,
                name: lh([hh.baf2MachineYield])[hh.baf2MachineYield]
              } : null,
              powerCap: null !== (Vh = hh.baf2MachinePowerCap) && void 0 !== Vh ? Vh : null,
              powerRates: null !== (Rh = hh.baf2MachinePowerRates) && void 0 !== Rh ? Rh : null,
              coupled: !0 === hh.baf2MachineCoupled,
              couplerLevel: null !== (nh = hh.baf2MachineCoupler) && void 0 !== nh ? nh : 1,
              taught: kh,
              taughtName: kh ? lh([kh])[kh] : null,
              tier: null !== (oh = hh.baf2MachineTier) && void 0 !== oh ? oh : null,
              input: null !== (Wh = hh.baf2MachineInput) && void 0 !== Wh ? Wh : null,
              inertCoupler: null !== (Hh = hh.baf2MachineInertCoupler) && void 0 !== Hh ? Hh : null,
              inputShort: null !== (Kh = hh.baf2MachineInputShort) && void 0 !== Kh ? Kh : null,
              field: null !== (mh = hh.baf2MachineField) && void 0 !== mh ? mh : null,
              noSeeds: !0 === hh.baf2MachineNoSeeds,
              fuelFed: !0 === hh.baf2MachineFuelFed,
              fuelFeeds: !0 === hh.baf2MachineFuelFeeds,
              coreFull: !0 === hh.baf2MachineCoreFull,
              waterUnpowered: !0 === hh.baf2MachineWaterUnpowered,
              powerShort: !0 === hh.baf2MachinePowerShort,
              powerWait: !0 === hh.baf2MachinePowerWait,
              reactorPowered: !0 === hh.baf2MachineReactorPowered,
              fuelLeftMs: null !== (wh = hh.baf2MachineFuelLeftMs) && void 0 !== wh ? wh : null,
              burning: null !== (Ch = hh.baf2MachineBurning) && void 0 !== Ch ? Ch : null,
              fuelKeep: null !== (Qh = hh.baf2MachineFuelKeep) && void 0 !== Qh ? Qh : null,
              water: null !== (ph = hh.baf2MachineWater) && void 0 !== ph ? ph : null,
              farm: null !== (dh = hh.baf2MachineFarm) && void 0 !== dh ? dh : null,
              cryo: null !== (Ih = hh.baf2MachineCryo) && void 0 !== Ih ? Ih : null
            })
          } else if ("baf2StationOpen" === hh) {
            const hh = bh.baf2Station;
            Kb.consumeServerOpen(hh, performance.now()) || sX(fh, kh, hh, ih)
          } else if ("baf2Power" === hh) {
            const hh = bh;
            gh.set(hh), hh.baf2PowerOpen && (Lb({
              kind: "power"
            }), (0, xV.H)())
          } else if (hh === kb.u) {
            const hh = bh;
            sh.set(hh), hh.baf2WaterOpen && (Lb({
              kind: "water"
            }), (0, xV.H)())
          } else if ("baf2RxPlans" === hh) {
            var Jh, Sh, Nh;
            const hh = bh;
            qh.jW(hh);
            const Bh = new Set(hh.baf2RxPlanList.map((hh => {
              let [bh, Bh, xh] = hh;
              return `${bh},${Bh},${xh}`
            })));
            rh.retain(Bh);
            const xh = null === (Jh = vh.get()) || void 0 === Jh ? void 0 : Jh.kind,
              Vh = "reactor" === xh ? null === (Sh = Dh.get()) || void 0 === Sh ? void 0 : Sh.status.baf2RxAt : "battery" === xh ? null === (Nh = Gh.get()) || void 0 === Nh ? void 0 : Nh.status.baf2BatAt : void 0;
            Vh && db.has(Vh.join(",")) && !Bh.has(Vh.join(",")) && pb(), db = Bh
          } else if ("baf2RxStatus" === hh) {
            const hh = bh;
            Dh.set(hh), hh.baf2RxOpen && (Lb({
              kind: "reactor"
            }), (0, xV.H)())
          } else if ("baf2BatStatus" === hh) {
            const hh = bh;
            Gh.set(hh), hh.baf2BatOpen && (Lb({
              kind: "battery"
            }), (0, xV.H)())
          } else if ("baf2RxAlarm" === hh) rh.jW(bh);
          else if ("baf2Bomb" === hh) Eh.jW(bh, fh.getPositionView(kh));
          else if ("baf2Fallout" === hh) hb.jW(bh);
          else if ("baf2ColBeams" === hh) Bb.onBeams(bh);
          else if ("baf2ColStatus" === hh) {
            const hh = bh;
            var zh, ch;
            if (Bb.onStatus(hh), hh.baf2ColOpen) Bb.onOpen(null !== (zh = null === (ch = fh.eD(kh)) || void 0 === ch ? void 0 : ch.name) && void 0 !== zh ? zh : null), Lb({
              kind: "collider"
            }), (0, xV.H)()
          } else if ("baf2Terminal" === hh) {
            const hh = bh;
            var jh;
            if (Fh.apply(hh)) hh.baf2TermReset && (Lb({
              kind: "terminal"
            }), (0, xV.H)());
            else "terminal" === (null === (jh = vh.get()) || void 0 === jh ? void 0 : jh.kind) && (vh.set(null), (0, xV.l)())
          } else if ("baf2Core" === hh) {
            var eh;
            const hh = bh;
            if (Zh(!0 === hh.baf2CoreNuclear), function(hh, bh) {
                return "core" === (null === hh || void 0 === hh ? void 0 : hh.kind) && bh.baf2CoreTier > hh.core.message.baf2CoreTier
              }(vh.get(), hh)) return void(0, xV.l)();
            if (hh.baf2CoreRefresh && "core" !== (null === (eh = vh.get()) || void 0 === eh ? void 0 : eh.kind)) return;
            Lb({
              kind: "core",
              core: UX(hh, lh)
            }), hh.baf2CoreRefresh || (0, xV.H)()
          } else if ("baf2WrenchUndo" === hh) {
            const {
              baf2WrenchPos: hh,
              baf2WrenchBlock: Bh
            } = bh;
            fh.rW(hh[0], hh[1], hh[2], Bh)
          } else if ("baf2Toast" === hh) {
            const hh = bh;
            yh.heard(performance.now(), hh.baf2ToastMs), Yh.show(hh)
          } else if ("baf2Area" === hh) Lh.arrive(bh, null !== vh.get());
          else if ("baf2Quest" === hh) {
            const hh = bh;
            Zh(!0 === hh.baf2QuestNuclear), ih.set(hh, function(hh, bh) {
              var Bh, xh, Vh, kh, Oh;
              const vh = [];
              for (const [, , nh, , , , , , oh, Wh] of hh.baf2QuestSteps) null !== nh && vh.push(nh), vh.push(...null !== oh && void 0 !== oh ? oh : [], ...null !== Wh && void 0 !== Wh ? Wh : []);
              hh.baf2QuestReward && vh.push(hh.baf2QuestReward);
              const Zh = null === (Bh = hh.baf2QuestSide) || void 0 === Bh ? void 0 : Bh[2][2];
              Zh && vh.push(Zh), vh.push(...null !== (xh = null === (Vh = hh.baf2QuestSide) || void 0 === Vh ? void 0 : Vh[2][8]) && void 0 !== xh ? xh : [], ...null !== (kh = null === (Oh = hh.baf2QuestSide) || void 0 === Oh ? void 0 : Oh[2][9]) && void 0 !== kh ? kh : []);
              for (const [nh] of null !== (Rh = hh.baf2QuestAlso) && void 0 !== Rh ? Rh : []) {
                var Rh;
                vh.push(nh)
              }
              return bh(vh)
            }(hh, lh)), cX(hh.baf2QuestTier)
          } else if ("baf2Route" === hh) ! function(hh, bh) {
            let {
              baf2RouteCells: Bh,
              baf2RouteInto: xh
            } = bh;
            0 !== Bh.length && xh ? hh.setRouteChevrons({
              cells: Bh.map(((hh, bh) => {
                const [Vh, , kh] = function(hh, bh, Bh) {
                  const xh = Bh + 1 < hh.length ? hh[Bh + 1] : bh;
                  return [xh[0] - hh[Bh][0], 0, xh[2] - hh[Bh][2]]
                }(Bh, xh, bh);
                return {
                  pos: hh,
                  way: [Vh, kh]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : hh.setRouteChevrons(null)
          }(fh, bh);
          else if ("baf2QuestBook" === hh) ih.setBook(bh);
          else if ("baf2Stalls" === hh) Th.set(bh.baf2StallCells);
          else if (hh === kB.o) th.onMoves(bh);
          else if (hh === kB.j) th.onLines(bh);
          else if ("baf2Labels" === hh) ah.jW(bh);
          else if ("baf2DropMap" === hh) Lb({
            kind: "dropMap",
            dropMap: bh
          }), (0, xV.H)();
          else if ("baf2Islands" === hh) {
            var Ph, Uh;
            const hh = bh;
            if (Xh.syncIslandEdits(hh.baf2IslandsAnswered), !hh.baf2IslandsOpen && "islands" !== (null === (Ph = vh.get()) || void 0 === Ph ? void 0 : Ph.kind)) return;
            if (hh.baf2IslandsOpen) {
              var Ah, Mh;
              const bh = OV.f.stack(),
                Bh = "other" !== (nb = {
                  askedAtMs: wb,
                  reaskedAtMs: lb,
                  nowMs: Date.now(),
                  panel: null !== (Ah = null === (Mh = vh.get()) || void 0 === Mh ? void 0 : Mh.kind) && void 0 !== Ah ? Ah : null,
                  inGameMenu: (0, vV.w)(bh),
                  everythingMenu: (0, vV.l)(bh, bB.o.SHOP) ? "shop" : (0, vV.i)(bh) ? "other" : null,
                  focusInvite: void 0 !== hh.baf2IslandsFocusInvite
                }).everythingMenu && (!!nb.focusInvite || "islands" === nb.panel && "clientGame" === nb.inGameMenu || !(nb.nowMs - nb.reaskedAtMs < lV.d) && (nb.nowMs - nb.askedAtMs < lV.d ? "core" === nb.panel && "clientGame" === nb.inGameMenu && null === nb.everythingMenu : "shop" === nb.everythingMenu || null === nb.inGameMenu));
              if (wb = -1 / 0, lb = -1 / 0, !Bh) return void Yb()
            }
            const Bh = (Ob = hh.baf2IslandsOpen, vb = "islands" === (null === (Uh = vh.get()) || void 0 === Uh ? void 0 : Uh.kind), Zb = Cb, Rb = Date.now(), Ob && !vb && Rb - Zb < lV.d);
            var uh;
            if (Lb({
                kind: "islands",
                islands: hh,
                arrivedAtMs: Date.now(),
                backToCore: ZR(vh.get())
              }), Bh && (Cb = -1 / 0, lb = Date.now(), Xh.send(bb, {
                baf2IslandsAction: "open"
              })), hh.baf2IslandsOpen) "clientGame" !== (null === (uh = OV.f.topDialog()) || void 0 === uh ? void 0 : uh.menu) && (0, kV.k)(), (0, xV.H)()
          } else if ("baf2CoopTransfer" === hh) {
            var xb;
            const hh = bh;
            hh.baf2TransferOn ? (Lb({
              kind: "transfer",
              transfer: hh,
              arrivedAtMs: Date.now()
            }), (0, xV.H)()) : "transfer" === (null === (xb = vh.get()) || void 0 === xb ? void 0 : xb.kind) && (0, xV.l)()
          } else if ("baf2IslandLeft" === hh) {
            var Vb;
            Lh.dropHeld(), null !== vh.get() && pb(), "inventory" === (null === (Vb = OV.f.topDialog()) || void 0 === Vb ? void 0 : Vb.menu) && (0, kV.k)()
          } else "baf2Arc" === hh ? Wb.jW(fh, bh) : "baf2Blade" === hh ? Tb.onBlade(fh, bh) : "baf2JetFlame" === hh ? Hb.jW(fh, bh) : "baf2GearPower" === hh && tb.jW(bh);
          var Ob, vb, Zb, Rb, nb
        }
      };
      return Jb
    }
  },
  66168: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => vh
    });
    var xh = Bh(133),
      Vh = Bh(39790),
      kh = Bh(6797);

    function Oh(hh) {
      const bh = (0, kh.b)(hh);
      return (0, xh.xb)(hh, void 0 === bh ? void 0 : (0, Vh.displayNameOf)(bh))
    }

    function vh(hh, bh) {
      return hh(Oh(bh))
    }
  },
  66198: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      const xh = new Set,
        Vh = new ResizeObserver(Bh),
        kh = () => {
          const bh = new Set(document.querySelectorAll(hh));
          let kh = !1;
          for (const hh of xh) bh.has(hh) || (Vh.unobserve(hh), xh.delete(hh), kh = !0);
          for (const hh of bh) xh.has(hh) || (Vh.observe(hh), Oh.observe(hh, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), xh.add(hh));
          kh && Bh()
        },
        Oh = new MutationObserver((bh => {
          bh.some((hh => "attributes" === hh.type)) && Bh(), bh.some((bh => function(hh, bh, Bh) {
            if ("childList" !== hh.type) return !1;
            for (const xh of hh.addedNodes)
              if (xh instanceof Element && (xh.matches(bh) || xh.querySelector(bh))) return !0;
            for (const xh of hh.removedNodes)
              if (xh instanceof Element)
                for (const hh of Bh)
                  if (xh.contains(hh)) return !0;
            return !1
          }(bh, hh, xh))) && kh()
        }));
      Oh.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const vh of bh) Vh.observe(vh);
      return window.addEventListener("resize", Bh), kh(), Bh(), () => {
        Vh.disconnect(), Oh.disconnect(), window.removeEventListener("resize", Bh)
      }
    }
    Bh.d(bh, {
      e: () => xh
    })
  },
  66172: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => kh,
      g: () => vh,
      h: () => Oh
    });
    var xh = Bh(1132);
    const Vh = "(max-height: 420px), (max-width: 650px)";

    function kh() {
      return (0, xh.b)(Vh)
    }

    function Oh(hh) {
      return (0, xh.i)(Vh, hh)
    }

    function vh() {
      return (0, xh.f)(Vh)
    }
  },
  66204: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh
    });
    var xh = Bh(889),
      Vh = Bh(54794);
    const kh = 1.2,
      Oh = {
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
        CR: .5,
        iBh: !1
      },
      vh = {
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
        CR: .5,
        iBh: !1
      },
      Zh = {
        physicsBodyDimensions: {
          width: xh.l.cH,
          height: xh.l.DH
        },
        hitBoxDimensions: {
          width: xh.l.cH + .4,
          height: xh.l.DH + .6
        },
        eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
        rideHeight: xh.l.DH - .3,
        CR: .5,
        iBh: !1
      },
      Rh = {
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
        CR: .5,
        iBh: !1
      },
      nh = {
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
        CR: .5,
        iBh: !1
      },
      oh = {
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
        CR: .5,
        iBh: !1
      },
      Wh = {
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
        CR: .5,
        iBh: !1
      },
      Th = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: Vh.b.CR,
          iBh: !0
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        Camel: {
          modelScale: kh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Cave Golem": Oh,
        "Draugr Zombie": {
          ...Zh,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Zh,
        "Frost Golem": Oh,
        "Frost Zombie": {
          ...Zh,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Zh,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          CR: .5,
          iBh: !1
        },
        Wolf: Rh,
        Bear: nh,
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
          CR: .5,
          iBh: !1
        },
        Stag: oh,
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
          CR: .5,
          iBh: !1
        },
        Gorilla: Wh,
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
          CR: .5,
          iBh: !1
        },
        "Draugr Huntress": Zh,
        "Magma Golem": Oh,
        "Spirit Golem": Oh,
        "Spirit Wolf": Rh,
        "Spirit Bear": nh,
        "Spirit Stag": oh,
        "Spirit Gorilla": Wh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: xh.l.cH,
            height: xh.l.DH
          },
          hitBoxDimensions: {
            width: xh.l.cH + .4,
            height: xh.l.DH + .6
          },
          eyeHeight: xh.l.DH * xh.l.playerEyeToHeightRatio,
          rideHeight: xh.l.DH - .1,
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        Zombie: {
          ...Zh,
          defaultPose: "zombie"
        },
        Skeleton: Zh,
        Mummy: {
          ...Zh,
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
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
          CR: .5,
          iBh: !1
        },
        "Iron Guardian": vh,
        "Gold Guardian": vh,
        "Diamond Guardian": vh,
        "Moonstone Guardian": vh,
        "Iron Goofy Golem": vh,
        "Gold Goofy Golem": vh,
        "Diamond Goofy Golem": vh,
        "Moonstone Goofy Golem": vh,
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
          CR: .5,
          iBh: !1
        }
      };

    function Hh(hh) {
      return Th[hh]
    }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
for (const hh in modules) Object.freeze(modules[hh]);