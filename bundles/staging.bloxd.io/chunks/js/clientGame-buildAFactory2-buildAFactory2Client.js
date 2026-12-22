export const id = 12;
export const ids = [12];
export const modules = {
  39130: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => hk,
      g: () => ck
    });
    const Qk = new Map;

    function hk(kk) {
      var mk;
      return null === kk ? null : null !== (mk = Qk.get(kk)) && void 0 !== mk ? mk : null
    }

    function ck(kk, mk) {
      return Qk.set(kk, mk), () => {
        Qk.get(kk) === mk && Qk.delete(kk)
      }
    }
  },
  65532: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk
    });
    var Qk = Gk(45244);
    const hk = [0, 0, 0];
    class ck {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk;
        this.pool = kk, this.origin = mk, this.count = 0, this.free = []
      }
      take() {
        var kk;
        const mk = null !== (kk = this.free.pop()) && void 0 !== kk ? kk : this.count++;
        return mk >= this.pool.capacity && this.pool.grow(Math.max(2 * this.pool.capacity, mk + 1)), this.hide(mk), mk
      }
      release(kk) {
        this.hide(kk), this.free.push(kk)
      }
      write(kk, mk, Gk, hk) {
        const {
          records: ck
        } = this.pool, {
          origin: xk
        } = this, Hk = kk * Qk.b;
        ck[Hk] = mk - xk[0], ck[Hk + 1] = Gk - xk[1], ck[Hk + 2] = hk - xk[2], ck[Hk + Qk.f] = 0, this.pool.markDirty(kk)
      }
      hide(kk) {
        this.pool.records[kk * Qk.b + Qk.f] = 1, this.pool.markDirty(kk)
      }
      commit() {
        this.pool.commit(this.count)
      }
      dispose() {
        this.pool.dispose()
      }
    }
    class xk {
      constructor(kk, mk, Gk) {
        this.api = kk, this.model = mk, this.initialCapacity = Gk, this.kinds = new Map, this.origin = [0, 0, 0]
      }
      kindOf(kk) {
        let mk = this.kinds.get(kk);
        if (void 0 === mk) {
          const Gk = this.api.createInstancePool({
            ...this.model,
            item: kk
          }, this.initialCapacity);
          null === Gk || void 0 === Gk || Gk.setOrigin(this.origin[0], this.origin[1], this.origin[2]), mk = Gk && new ck(Gk, this.origin), this.kinds.set(kk, mk)
        }
        return mk
      }
      follow(kk) {
        const {
          origin: mk
        } = this;
        if (Math.abs(kk[0] - mk[0]) <= 512 && Math.abs(kk[1] - mk[1]) <= 512 && Math.abs(kk[2] - mk[2]) <= 512) return !1;
        mk[0] = Math.floor(kk[0]), mk[1] = Math.floor(kk[1]), mk[2] = Math.floor(kk[2]);
        for (const Gk of this.kinds.values()) null === Gk || void 0 === Gk || Gk.pool.setOrigin(mk[0], mk[1], mk[2]);
        return !0
      }
      commit() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.commit()
      }
      dispose() {
        for (const kk of this.kinds.values()) null === kk || void 0 === kk || kk.dispose();
        this.kinds.clear()
      }
    }
  },
  65494: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      default: () => Fg
    });
    var Qk = Gk(68);
    const hk = [{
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
      ck = 10;
    let xk = !0;

    function Hk() {
      return xk
    }

    function Jk(kk) {
      xk = kk
    }
    const dk = {
      11: "uraniumLine",
      12: "centrifuge",
      13: "reactorOnline",
      14: "cryoCoolant",
      15: "moreLasers"
    };

    function Zk() {
      return xk ? hk.length : ck
    }

    function jk(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = hk[kk - 1]) || void 0 === Gk ? void 0 : Gk.reactorTier) && void 0 !== mk ? mk : 0
    }

    function Mk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jk(kk) > 0;
      return Gk && !xk ? "hidden" : kk <= mk ? "open" : Gk ? mk < 5 ? "hidden" : mk < ck ? "teaser" : "locked" : "locked"
    }

    function nk(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const {
        kind: Qk,
        n: hk
      } = Uk(kk);
      return {
        key: mk[Qk],
        params: {
          [Qk]: Gk ? String(hk) : hk
        }
      }
    }
    const ek = {
      tier: "coreTierName",
      stage: "coreStageName",
      atomic: "coreAtomicName"
    };

    function Xk(kk, mk) {
      return jk(kk) > 0 && mk < ck
    }

    function Uk(kk) {
      const mk = jk(kk);
      if (mk > 0) return {
        kind: "atomic",
        n: mk,
        short: `A${mk}`
      };
      const Gk = function(kk) {
        return kk >= 6 && kk <= 10 ? kk - 6 + 1 : 0
      }(kk);
      return Gk > 0 ? {
        kind: "stage",
        n: Gk,
        short: `S${Gk}`
      } : {
        kind: "tier",
        n: kk,
        short: String(kk)
      }
    }

    function gk(kk) {
      return hk[Math.max(1, Math.min(kk, hk.length)) - 1]
    }

    function lk(kk, mk) {
      return kk < mk ? function(kk) {
        var mk;
        return null !== (mk = hk[kk]) && void 0 !== mk ? mk : null
      }(kk) : null
    }
    const pk = "baf2CoreRequest";

    function qk(kk) {
      var mk;
      return null !== (mk = kk.baf2CoreOpen) && void 0 !== mk ? mk : ck
    }
    const Ck = ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"];

    function Rk(kk) {
      return Ck.includes(kk)
    }
    const Pk = (kk, mk) => mk.map((mk => [mk, [kk]])),
      Lk = Object.fromEntries([...Pk("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Pk("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Pk("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator", "Wire Mill", "Press", "Splitter", "Alloy Kiln", "Electric Drill", "Assembler", "Sorting Gate", "Belt Loader", "Storage Silo", "Solar Panel", "Charge Vault", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Fast Belt", "Charging Pad", "Crystal Vat", "Forge Hopper", "Recycler", "Belt Lift", "Belt Drop", "Crop Harvester", "Belt Tunnel"]), ...Pk("Parts Bench", ["Motor", "Logic Board", "Machine Hull", "Power Coupler", "Voltite Cell", "Star Alloy", "Starframe", "Comet Core"]), ...Pk("Tool Bench", ["Recall Beacon", "Wrench", "Iron Hammer", "Ore Lens", "Homing Beacon", "Pull Charm", "Vein Breaker", "Sky Pack", "Starbore Drill", "Arc Caster", "Voltplate Helmet", "Voltplate Chestplate", "Voltplate Gauntlets", "Voltplate Leggings", "Voltplate Boots"]), ...Pk("Machine Bench", ["Condenser", "Fluid Pipe", "Fluid Tank", "Centrifuge", "Synthesizer", "Coolant Mixer"]), ...Pk("Parts Bench", ["Heat Exchanger", "Containment Plate"]), ...Pk("Parts Bench", ["Focus Lens"]), ...Pk("Machine Bench", ["Laser", "Collider"]), ...Pk("Atomic Bench", ["Graphite Block", "Fuel Rod", "Coolant Channel", "Reactor Frame", "Reactor Glass", "Reactor Port", "Battery Cell", "Reactor Blueprint", "Atomic Bomb", "Nova Bomb"]), ...Pk("Tool Bench", ["Jet Chestplate", "Nova Helmet", "Nova Chestplate", "Nova Gauntlets", "Nova Leggings", "Nova Boots", "Nova Blade", "Nova Jet Chestplate", "Nova Multitool"]), ...Pk("Machine Bench", ["Express Belt", "Fast Loader", "Dense Silo", "Mob Farm", "Wireless Terminal", "Uranium Glass", "Glow Lamp"]), ...Pk("Parts Bench", ["Advanced Coupler", "Nova Coupler"]), ...Pk("Tool Bench", ["Mob Cage"]), ...Pk("Tool Bench", ["Pocket Terminal"]), ...Pk("Tool Bench", ["Comet Beacon"]), ...Pk("Tool Bench", ["Nova Wrench"])]);
    new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);

    function ik(kk) {
      var mk;
      return null !== (mk = Lk[kk]) && void 0 !== mk ? mk : ["Workbench"]
    }

    function Ik(kk) {
      return ik(kk)[0]
    }
    hk.slice(1).map(((kk, mk) => `Core Tier ${mk+2}`));
    var Tk = Gk(9761);
    const vk = ["on", "hud", "off"];

    function Sk(kk) {
      return "on" === kk
    }
    const uk = "baf2RxRequest";

    function Dk(kk, mk) {
      for (var Gk = arguments.length, Qk = new Array(Gk > 2 ? Gk - 2 : 0), hk = 2; hk < Gk; hk++) Qk[hk - 2] = arguments[hk];
      return {
        baf2RxAt: [kk[0], kk[1], kk[2]],
        baf2RxVerb: mk,
        baf2RxArgs: Qk
      }
    }
    const ak = 2,
      wk = 4,
      Ek = 8,
      Yk = 16,
      Ok = 32,
      Kk = 64,
      bk = 128,
      tk = 256,
      Bk = 512;
    var Nk = Gk(450);
    const Wk = "Mob Farm",
      Vk = {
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
      zk = ["Pig", "Cow", "Sheep", "Deer", "Stag"],
      Ak = {
        1: 20,
        2: 60,
        3: 120
      },
      yk = "Caged ",
      Fk = " Spawner Block";

    function fk(kk) {
      return `lifeform:${(0,Nk.dd)(kk)}`
    }

    function rk(kk) {
      if (!kk) return null;
      if (kk.startsWith(yk)) {
        const mk = kk.slice(6);
        return zk.includes(mk) ? mk : null
      }
      if (kk.endsWith(Fk)) {
        const mk = kk.slice(0, -14);
        return void 0 !== Vk[mk] ? mk : null
      }
      return null
    }

    function sk(kk) {
      return !0 === kk.mobFarm
    }

    function km(kk, mk) {
      return Ak[Vk[mk]] * kk.opMs / 1e3
    }
    const mm = new Map;
    const Gm = "baf2IslandsRequest",
      Qm = "baf2CoopRequest";

    function hm(kk) {
      const mk = hk.findIndex((mk => mk.unlocks.includes(kk)));
      return mk < 0 ? 1 : mk + 1
    }

    function cm(kk) {
      return Math.floor(kk).toLocaleString("en-US")
    }
    var xm = Gk(65512);
    const Hm = "baf2TerminalRequest";

    function Jm(kk, mk) {
      const Gk = "number" === typeof kk ? kk : "one" === kk ? 1 : "stack" === kk ? 99 : mk;
      return Math.min(mk, Gk)
    }
    const dm = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];

    function Zm(kk) {
      return [0, 1, 2, 3].map((mk => 0 !== (kk & 1 << mk)))
    }

    function jm(kk) {
      const mk = [];
      for (let Gk = 8; Gk + 2 < kk.length; Gk += 3) mk.push([kk[Gk], kk[Gk + 1], kk[Gk + 2]]);
      return {
        focus: [kk[0], kk[1], kk[2]],
        lasers: Zm(kk[3]),
        open: Zm(kk[4]),
        live: Zm(kk[5]),
        on: 1 === kk[6],
        state: dm[kk[7]],
        blockers: mk
      }
    }
    const Mm = "baf2ColRequest",
      nm = [{
        item: "Raw Voltite",
        chance: .55
      }, {
        item: "Raw Gold",
        chance: .43
      }, {
        item: "Diamond",
        chance: .02
      }],
      em = [{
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
    const Xm = "Biomass",
      Um = ["Dandelion", "Poppy", "Red Tulip", "Pink Tulip", "White Tulip", "Orange Tulip", "Daisy", "Bluebell", "Forget-me-not", "Allium", "Azure Bluet", "Lily of the Valley", "Shadow Rose", "Grass", "Tall Grass", "Pine Grass", "Spectral Grass", "Jungle Tall Grass", "Pine Fern", "Autumn Fern", "Dead Bush", "Cactus", "Red Mushroom", "Brown Mushroom", "Vines", "Aspen Sapling", "Maple Sapling", "Jungle Sapling", "Plum Sapling", "Pine Sapling", "Cedar Sapling", "Palm Sapling", "Pear Sapling", "Cherry Sapling", "Spectral Sapling", "Mango Sapling"];

    function gm(kk) {
      return {
        input: Xm,
        inputAmount: 1,
        output: kk,
        outputAmount: 1
      }
    }
    const lm = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthesizer", "Mob Farm", "Coolant Mixer"],
      pm = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
      qm = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
      Cm = function(kk, mk) {
        return {
          input: kk,
          inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
          output: mk,
          outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          bonus: arguments.length > 4 ? arguments[4] : void 0
        }
      },
      om = function(kk, mk) {
        return {
          ...Cm(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
          nuclear: !0
        }
      },
      Rm = pm.map((kk => om(kk, "Biomass", 2))),
      Pm = {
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
          recipes: [Cm("Raw Iron", "Iron Grit", 2, 1, {
            item: "Gold Grit",
            chance: .05
          }), Cm("Raw Copper", "Copper Grit", 2, 1, {
            item: "Iron Grit",
            chance: .1
          }), Cm("Raw Gold", "Gold Grit", 2), Cm("Messy Stone", "Sand"), Cm("Gravel", "Sand"), Cm("Raw Voltite", "Voltite Dust", 2), Cm("Moonstone", "Moonstone Dust", 4), Cm("Wheat Seeds", "Fertiliser"), Cm("Raw Uranium", "Uranium Grit", 2), om("Mossy Messy Stone", "Sand"), ...Rm],
          couplable: !0
        },
        Smelter: {
          kind: "Smelter",
          opMs: 2e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Cm("Iron Grit", "Iron Bar"), Cm("Copper Grit", "Copper Bar"), Cm("Gold Grit", "Gold Bar"), Cm("Raw Iron", "Iron Bar"), Cm("Raw Copper", "Copper Bar"), Cm("Raw Gold", "Gold Bar"), Cm("Sand", "Glass"), Cm("Messy Stone", "Stone"), ...Nk.yc.map((kk => Cm(kk, "Charcoal", 1, 4))), Cm("Wheat", "Bread", 1, 2), ...pm.map(((kk, mk) => om(kk, qm[mk])))],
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
          recipes: [Cm("Iron Bar", "Iron Plate"), Cm("Gold Bar", "Gold Plate")],
          powerPerOp: 24
        },
        "Wire Mill": {
          kind: "Wire Mill",
          opMs: 3e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Cm("Copper Bar", "Copper Wire", 3)],
          powerPerOp: 24
        },
        "Alloy Kiln": {
          kind: "Alloy Kiln",
          opMs: 4e3,
          inputSlot: 0,
          fuelSlot: 1,
          outputSlots: [2, 3, 4],
          recipes: [Cm("Iron Grit", "Steel Bar", 1, 2)],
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
          recipes: [Cm("Raw Iron", "Iron Grit", 3, 1, {
            item: "Gold Grit",
            chance: .05
          }), Cm("Raw Copper", "Copper Grit", 3, 1, {
            item: "Iron Grit",
            chance: .1
          }), Cm("Raw Gold", "Gold Grit", 3), Cm("Raw Voltite", "Voltite Dust", 3), Cm("Messy Stone", "Sand", 2), Cm("Gravel", "Sand", 2), Cm("Moonstone", "Moonstone Dust", 6), Cm("Raw Uranium", "Uranium Grit", 3), om("Mossy Messy Stone", "Sand", 2), ...Rm],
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
          table: nm
        },
        "Crystal Vat": {
          kind: "Crystal Vat",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [Cm("Coal", "Diamond", 1, 24), Cm("Voltite Dust", "Moonstone", 1, 12)],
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
        ...xm.h
      },
      Lm = {
        Crusher: [Cm("Spent Pellet", "Glow Dust"), Cm("Wheat Seeds", "Biomass"), Cm("Wheat", "Biomass"), Cm("Dead Bush", "Biomass"), Cm("Dusk Moss", "Biomass"), Cm("Rotten Flesh", "Biomass"), Cm("Bone", "Biomass", 2)],
        "Shatter Mill": [Cm("Spent Pellet", "Glow Dust"), Cm("Wheat Seeds", "Biomass"), Cm("Wheat", "Biomass"), Cm("Dead Bush", "Biomass"), Cm("Dusk Moss", "Biomass"), Cm("Rotten Flesh", "Biomass"), Cm("Bone", "Biomass", 2), ...Nk.yc.map((kk => Cm(kk, "Biomass")))],
        Smelter: [Cm("Biomass", "Fertiliser", 2)],
        Press: [Cm("Coal", "Graphite", 1, 4)]
      },
      im = "Power Coupler",
      Im = "Advanced Coupler",
      Tm = "Nova Coupler",
      Sm = [{
        item: im,
        level: 1,
        divisor: 2,
        powerPerS: 8
      }, {
        item: Im,
        level: 2,
        divisor: 4,
        powerPerS: 32
      }, {
        item: Tm,
        level: 3,
        divisor: 8,
        powerPerS: 128
      }];
    const um = new Map;

    function Dm(kk) {
      var mk, Gk;
      return null !== (mk = null !== (Gk = kk.fuelSlot) && void 0 !== Gk ? Gk : kk.couplerSlot) && void 0 !== mk ? mk : null
    }

    function am(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      if (!kk.couplable) throw new Error(`${kk.kind} takes no Power Coupler`);
      let Gk = um.get(kk);
      Gk || (Gk = [], um.set(kk, Gk));
      let Qk = Gk[mk];
      if (!Qk) {
        var hk;
        const {
          divisor: ck,
          powerPerS: xk
        } = Sm[mk - 1], Hk = kk.opMs / ck, Jk = void 0 !== kk.fluidMade || void 0 !== kk.cryoMade ? kk.powerPerOp : xk * Hk / 1e3;
        Qk = {
          ...kk,
          fuelSlot: null,
          couplerSlot: null !== (hk = Dm(kk)) && void 0 !== hk ? hk : void 0,
          opMs: Hk,
          powerPerOp: Jk,
          coupled: !0
        }, mk > 1 && (Qk = {
          ...Qk,
          couplerLevel: mk
        }), Gk[mk] = Qk
      }
      return Qk
    }
    const wm = new Map;
    const Em = new Map;

    function Ym(kk, mk) {
      if (null === mk || (Gk = mk, !Um.includes(Gk))) return kk;
      var Gk;
      let Qk = Em.get(mk);
      return Qk || (Qk = {
        ...kk,
        recipes: [gm(mk)]
      }, Em.set(mk, Qk)), Qk
    }

    function Om(kk) {
      return !0 === kk.synth
    }
    const Km = (kk, mk, Gk, Qk) => ({
        output: kk,
        outputAmount: mk,
        tier: Gk,
        inputs: Qk.map((kk => {
          let [mk, Gk] = kk;
          return {
            item: mk,
            amount: Gk
          }
        }))
      }),
      bm = Object.fromEntries([Km("Conveyor Belt", 4, 1, [
        ["Iron Bar", 2]
      ]), Km("Motor", 1, 2, [
        ["Iron Plate", 2],
        ["Copper Wire", 6],
        ["Iron Bar", 1]
      ]), Km("Splitter", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Km("Logic Board", 1, 3, [
        ["Gold Plate", 1],
        ["Copper Wire", 6],
        ["Glass", 1]
      ]), Km("Machine Hull", 1, 3, [
        ["Steel Bar", 4],
        ["Iron Plate", 2]
      ]), Km("Power Coupler", 1, 3, [
        ["Logic Board", 1],
        ["Copper Wire", 4],
        ["Iron Plate", 2]
      ]), Km("Sorting Gate", 2, 3, [
        ["Iron Plate", 2],
        ["Copper Wire", 4]
      ]), Km("Belt Loader", 1, 3, [
        ["Iron Plate", 2],
        ["Motor", 1]
      ]), Km("Voltite Cell", 1, 4, [
        ["Voltite Dust", 2],
        ["Steel Bar", 1],
        ["Copper Wire", 4]
      ]), Km("Fast Belt", 4, 4, [
        ["Conveyor Belt", 4],
        ["Motor", 1],
        ["Steel Bar", 1]
      ]), Km("Star Alloy", 1, 5, [
        ["Moonstone Dust", 1],
        ["Steel Bar", 2],
        ["Voltite Cell", 1]
      ]), Km("Starframe", 1, 10, [
        ["Star Alloy", 4],
        ["Machine Hull", 2]
      ]), Km("Comet Core", 1, 5, [
        ["Comet Shard", 8]
      ]), Km("Belt Lift", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 2]
      ]), Km("Belt Drop", 2, 2, [
        ["Conveyor Belt", 2],
        ["Iron Plate", 1]
      ]), Km("Belt Tunnel", 2, 6, [
        ["Conveyor Belt", 2],
        ["Steel Bar", 4],
        ["Machine Hull", 1]
      ]), Km("Fluid Pipe", 8, 11, [
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Km("Fluid Tank", 1, 11, [
        ["Glass", 4],
        ["Iron Plate", 2],
        ["Steel Bar", 1]
      ]), Km("Heat Exchanger", 1, 11, [
        ["Copper Wire", 4],
        ["Iron Plate", 2],
        ["Glass", 1]
      ]), Km("Containment Plate", 2, 11, [
        ["Steel Bar", 2],
        ["Star Alloy", 1]
      ]), Km("Focus Lens", 1, 14, [
        ["Diamond", 3],
        ["Moonstone", 2],
        ["Glass", 2],
        ["Glow Dust", 1]
      ]), Km("Graphite Block", 1, 12, [
        ["Graphite", 4]
      ]), Km("Fuel Rod", 1, 12, [
        ["Uranium Pellet", 1],
        ["Graphite", 1],
        ["Steel Bar", 2]
      ]), Km("Coolant Channel", 1, 12, [
        ["Heat Exchanger", 1],
        ["Steel Bar", 1]
      ]), Km("Reactor Frame", 4, 12, [
        ["Containment Plate", 1],
        ["Steel Bar", 1]
      ]), Km("Reactor Glass", 4, 12, [
        ["Glass", 2],
        ["Steel Bar", 1]
      ]), Km("Reactor Port", 1, 12, [
        ["Containment Plate", 2],
        ["Motor", 1],
        ["Logic Board", 1]
      ]), Km("Battery Cell", 1, 11, [
        ["Voltite Cell", 1],
        ["Containment Plate", 1],
        ["Logic Board", 1]
      ]), Km("Advanced Coupler", 1, 13, [
        ["Power Coupler", 1],
        ["Star Alloy", 1],
        ["Logic Board", 2]
      ]), Km("Nova Coupler", 1, 15, [
        ["Nova Matter", 1],
        ["Star Alloy", 2],
        ["Logic Board", 1]
      ])].map((kk => [kk.output, kk]))),
      tm = new Map;

    function Bm(kk, mk) {
      let Gk = Pm[kk];
      if (mk.atomic && (Gk = function(kk) {
          const mk = Lm[kk.kind];
          if (!mk) return kk;
          let Gk = wm.get(kk.kind);
          if (!Gk) {
            const Qk = new Set(mk.map((kk => kk.input))),
              hk = kk.recipes.filter((kk => !Qk.has(kk.input)));
            Gk = {
              ...kk,
              recipes: [...hk, ...mk]
            }, wm.set(kk.kind, Gk)
          }
          return Gk
        }(Gk)), Gk.synth) return Ym(Gk, mk.taught);
      if (mk.coupled && Gk.couplable) return am(Gk, mk.level);
      const Qk = Gk.inputSlots && null !== mk.taught ? bm[mk.taught] : void 0;
      if (!Qk) return Gk;
      const hk = `${kk}|${Qk.output}`;
      let ck = tm.get(hk);
      return ck || (ck = {
        ...Gk,
        bench: Qk
      }, tm.set(hk, ck)), ck
    }
    const Nm = ["Diamond", "Moonstone"];

    function Wm(kk) {
      return new Set(kk.flatMap((kk => kk.bonus ? [kk.output, kk.bonus.item] : [kk.output])).filter((kk => !Nm.includes(kk))))
    }
    const Vm = Object.values(Pm).flatMap((kk => kk.recipes));
    Wm(Vm.filter((kk => !0 !== kk.nuclear))), Wm([...Vm.filter((kk => !0 === kk.nuclear)), ...Object.values(Lm).flat()]);

    function zm(kk) {
      return null === kk.inputSlot && void 0 === kk.inputSlots && void 0 === kk.powerMade && void 0 === kk.fluidMade && !kk.treeCutter && void 0 === kk.table
    }

    function Am(kk) {
      return !0 === kk.treeCutter
    }
    const ym = ["Voltite Cell"];

    function Fm(kk) {
      var mk, Gk;
      return null !== (mk = null === (Gk = kk.fuels) || void 0 === Gk ? void 0 : Gk.some((kk => ym.includes(kk)))) && void 0 !== mk && mk
    }
    const fm = {
        Coal: 32e3,
        Charcoal: 32e3,
        ...Object.fromEntries(Nk.yc.map((kk => [kk, 8e3]))),
        ...Object.fromEntries(Nk.Mc.map((kk => [kk, 2e3]))),
        "Voltite Cell": 12e4
      },
      rm = {
        "Coal Deposit": "Coal",
        "Iron Deposit": "Raw Iron",
        "Stone Deposit": "Messy Stone",
        "Copper Deposit": "Raw Copper",
        "Gold Deposit": "Raw Gold",
        "Voltite Deposit": "Raw Voltite",
        "Uranium Deposit": "Raw Uranium"
      },
      sm = {
        "Uranium Deposit": 4e3
      };

    function kG(kk) {
      var mk;
      return null !== (mk = Object.keys(rm).find((mk => rm[mk] === kk))) && void 0 !== mk ? mk : null
    }

    function mG(kk) {
      return lm.includes(kk)
    }

    function GG(kk) {
      return !0 !== kk.nuclear || Hk()
    }
    var QG = Gk(439);
    var hG = Gk(9843),
      cG = Gk(9772),
      xG = Gk(9859),
      HG = Gk(9834);
    const JG = "Reactor Controller",
      dG = "Reactor Port",
      ZG = "Battery Cell",
      jG = ["fuel", "water", "waste"],
      MG = {
        fuel: dG,
        water: "Reactor Port|meta|rot1|Water",
        waste: "Reactor Port|meta|rot1|Waste"
      },
      nG = {
        1: [0, 0, 1],
        2: [1, 0, 0],
        3: [0, 0, -1],
        4: [-1, 0, 0]
      },
      eG = {
        reactor: {
          min: 4,
          max: 12
        },
        battery: {
          min: 2,
          max: 12
        }
      },
      XG = "Reactor Frame",
      UG = "Reactor Glass",
      gG = {
        edge: [XG],
        cap: [UG, dG],
        wall: [UG, dG],
        inside: ["Fuel Rod", "Graphite Block", "Coolant Channel", "Air"],
        ctrl: [JG]
      },
      lG = {
        edge: [ZG],
        cap: [ZG],
        wall: [ZG],
        inside: [ZG],
        ctrl: [ZG]
      },
      pG = ["edge", "cap", "wall", "inside"],
      qG = ["Reactor Slag"];

    function CG(kk) {
      return qG.includes(oG(kk))
    }

    function oG(kk) {
      const mk = kk.indexOf("|");
      return mk < 0 ? kk : kk.slice(0, mk)
    }

    function RG(kk) {
      return oG(kk) === JG ? "reactor" : null
    }

    function PG(kk) {
      return oG(kk) !== dG ? null : kk.endsWith("|Water") ? "water" : kk.endsWith("|Waste") ? "waste" : "fuel"
    }

    function LG(kk) {
      const mk = PG(kk);
      return null === mk ? null : TG(MG[jG[(jG.indexOf(mk) + 1) % jG.length]], function(kk) {
        return kk.includes(iG)
      }(kk))
    }
    const iG = "|meta|rot1|Formed",
      IG = new Set([XG, UG, dG]);

    function TG(kk, mk) {
      var Gk;
      const Qk = oG(kk);
      if (!IG.has(Qk)) return kk;
      if (Qk !== dG) return mk ? Qk + iG : Qk;
      const hk = null !== (Gk = PG(kk)) && void 0 !== Gk ? Gk : "fuel";
      return mk ? "fuel" === hk ? Qk + iG : `${Qk}${iG}|${"water"===hk?"Water":"Waste"}` : MG[hk]
    }

    function vG(kk, mk) {
      const Gk = yG(kk, mk);
      if ("Air" === Gk) return !1;
      const Qk = "reactor" === kk ? gG : lG;
      return pG.some((kk => Qk[kk].includes(Gk))) || "reactor" === kk && qG.includes(Gk)
    }

    function SG(kk) {
      return eG[kk]
    }

    function uG(kk) {
      var mk;
      return null !== (mk = nG[kk]) && void 0 !== mk ? mk : nG[1]
    }

    function DG(kk) {
      const [mk, , Gk] = uG(kk);
      return [Gk, 0, -mk]
    }

    function aG(kk, mk, Gk, Qk, hk, ck) {
      return {
        ctrl: [kk[0], kk[1], kk[2]],
        rot: nG[mk] ? mk : 1,
        w: Gk,
        h: Qk,
        d: hk,
        cu: ck[0],
        cv: ck[1]
      }
    }

    function wG(kk, mk) {
      return "reactor" === kk ? [Math.floor((mk - 1) / 2), 0] : [0, 0]
    }

    function EG(kk, mk, Gk, Qk, hk) {
      let ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kk.rot;
      if (Gk === kk.w && Qk === kk.h && hk === kk.d && ck === kk.rot) return kk;
      const [xk] = wG(mk, kk.w);
      if (kk.cu === xk && kk.cv <= 1) return aG(kk.ctrl, ck, Gk, Qk, hk, wG(mk, Gk));
      const Hk = (kk, mk) => Math.max(1, Math.min(mk, kk));
      return aG(kk.ctrl, ck, Gk, Qk, hk, [Hk(kk.cu, Gk - 2), 0 === kk.cv ? 0 : Hk(kk.cv, Qk - 2)])
    }
    const YG = 11,
      OG = 2 * YG + 1;
    new Uint8Array(OG * OG * OG);

    function KG(kk) {
      return kk.w * kk.h * kk.d
    }

    function bG(kk) {
      const mk = DG(kk.rot);
      return [kk.ctrl[0] - mk[0] * kk.cu, kk.ctrl[1] - kk.cv, kk.ctrl[2] - mk[2] * kk.cu]
    }

    function tG(kk) {
      return kk.cv * kk.d * kk.w + kk.cu
    }

    function BG(kk, mk) {
      const Gk = mk % kk.w,
        Qk = Math.floor(mk / kk.w) % kk.d;
      return [Gk, Math.floor(mk / (kk.w * kk.d)), Qk]
    }

    function NG(kk, mk) {
      const [Gk, Qk, hk] = BG(kk, mk), ck = bG(kk), xk = uG(kk.rot), Hk = DG(kk.rot);
      return [ck[0] + Hk[0] * Gk - xk[0] * hk, ck[1] + Qk, ck[2] + Hk[2] * Gk - xk[2] * hk]
    }

    function WG(kk, mk) {
      const Gk = bG(kk),
        Qk = uG(kk.rot),
        hk = DG(kk.rot),
        ck = mk[0] - Gk[0],
        xk = mk[2] - Gk[2],
        Hk = ck * hk[0] + xk * hk[2],
        Jk = -(ck * Qk[0] + xk * Qk[2]),
        dk = mk[1] - Gk[1];
      return Hk < 0 || Hk >= kk.w || dk < 0 || dk >= kk.h || Jk < 0 || Jk >= kk.d ? -1 : (dk * kk.d + Jk) * kk.w + Hk
    }

    function VG(kk, mk) {
      if (mk === tG(kk)) return "ctrl";
      const [Gk, Qk, hk] = BG(kk, mk), ck = 0 === Qk || Qk === kk.h - 1, xk = Number(0 === Gk || Gk === kk.w - 1) + Number(ck) + Number(0 === hk || hk === kk.d - 1);
      return xk >= 2 ? "edge" : 1 === xk ? ck ? "cap" : "wall" : "inside"
    }

    function zG(kk, mk) {
      const [Gk, Qk, hk] = BG(kk, mk);
      return 0 === Gk || Gk === kk.w - 1 || 0 === Qk || Qk === kk.h - 1 || 0 === hk || hk === kk.d - 1 ? -1 : ((Qk - 1) * (kk.d - 2) + (hk - 1)) * (kk.w - 2) + (Gk - 1)
    }

    function AG(kk, mk) {
      const Gk = kk.w - 2,
        Qk = kk.d - 2,
        hk = mk % Gk + 1,
        ck = Math.floor(mk / Gk) % Qk + 1;
      return ((Math.floor(mk / (Gk * Qk)) + 1) * kk.d + ck) * kk.w + hk
    }

    function yG(kk, mk) {
      const Gk = oG(mk);
      return "reactor" === kk && Gk === JG ? XG : Gk
    }

    function FG(kk, mk, Gk) {
      const Qk = "ctrl" === mk ? oG(Gk) : yG(kk, Gk);
      return ("reactor" === kk ? gG : lG)[mk].includes(Qk) ? "ok" : "Air" === Qk ? "missing" : vG(kk, Gk) ? "wrong" : "blocked"
    }

    function fG(kk, mk) {
      return "battery" === kk ? ZG : "inside" === mk ? null : function(kk, mk) {
        if ("inside" === mk || "ctrl" === mk || "battery" === kk) return null;
        return "edge" === mk ? XG : UG
      }(kk, mk)
    }
    const rG = {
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
      sG = "Collider",
      kQ = "Laser",
      mQ = "Star Alloy",
      GQ = "Glow Dust",
      QQ = [sG, "_Collider Focus"];

    function hQ(kk) {
      return QQ.indexOf(oG(kk))
    }

    function cQ(kk) {
      return oG(kk) === kQ
    }

    function xQ(kk) {
      return [
        [kk[0], kk[1], kk[2]],
        [kk[0], kk[1] + 1, kk[2]]
      ]
    }
    const HQ = [
      [0, 0, -1],
      [1, 0, 0],
      [0, 0, 1],
      [-1, 0, 0]
    ];

    function JQ(kk, mk, Gk) {
      const Qk = HQ[mk];
      return [kk[0] + Qk[0] * Gk, kk[1], kk[2] + Qk[2] * Gk]
    }

    function dQ(kk, mk) {
      if (mk[1] !== kk[1]) return null;
      const Gk = mk[0] - kk[0],
        Qk = mk[2] - kk[2];
      if (0 !== Gk === (0 !== Qk)) return null;
      const hk = Math.abs(Gk + Qk);
      if (hk > rG.LASER_D) return null;
      return {
        dir: Qk < 0 ? 0 : Gk > 0 ? 1 : Qk > 0 ? 2 : 3,
        Jj: hk
      }
    }

    function ZQ(kk, mk, Gk) {
      const Qk = mk => Math.abs(kk[0] - mk[0]) <= 1 && Math.abs(kk[1] - mk[1]) <= 1;
      return Qk(mk) || Qk(Gk)
    }

    function jQ(kk, mk) {
      return function(kk, mk, Gk, Qk) {
        return [0, 1, 2, 3].map((hk => {
          for (let ck = 1; ck <= rG.LASER_D; ck++) {
            const xk = JQ(kk, hk, ck);
            if (ZQ([xk[0], xk[2]], mk, Gk) || !Qk(xk)) return !1
          }
          return !0
        }))
      }(xQ(kk)[1], mk.spawnXZ, mk.coreXZ, (kk => kk[1] >= hG.q && kk[1] < hG.q + hG.t && kk[0] >= mk.minXZ[0] && kk[0] <= mk.maxXZ[0] && kk[2] >= mk.minXZ[1] && kk[2] <= mk.maxXZ[1]))
    }
    const MQ = ["Storage Silo", "Solar Panel", "Charge Vault", "Charging Pad", "Forge Hopper", "Fluid Tank", "Fluid Pipe", "Collider", "Laser", "Dense Silo", "Wireless Terminal"];

    function nQ(kk) {
      return Math.max(48 + 16 * kk, gk(kk).machineAllowance)
    }
    const eQ = ["_Solar Panel SE", "_Solar Panel NW", "_Solar Panel NE"];

    function XQ(kk) {
      const mk = kk.split("|")[0];
      return eQ.includes(mk) ? "Solar Panel" : mk === xG.e ? "Fluid Pipe" : hQ(mk) >= 0 ? "Collider" : (Gk = mk, MQ.includes(Gk) ? mk : null);
      var Gk
    }
    const UQ = "buildAFactory2Game:solarPanelDescription";
    const gQ = ["Wood Pickaxe", "Stone Pickaxe", "Iron Pickaxe", "Gold Pickaxe", "Diamond Pickaxe"];

    function lQ(kk, mk) {
      var Gk;
      return null !== (Gk = gQ.find((Gk => {
        var Qk;
        return (null !== (Qk = kk.level(Gk)) && void 0 !== Qk ? Qk : 0) >= mk
      }))) && void 0 !== Gk ? Gk : null
    }
    const pQ = "buildAFactory2Game:";
    let qQ = null;
    const CQ = {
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
      oQ = {
        "Mob Farm": "lookFarmEmpty",
        "Dense Silo": "lookDenseSilo",
        "Glow Lamp": "lookGlowLamp"
      },
      RQ = {
        "Forge Hopper": "lookForgeHopperNuclear"
      },
      PQ = {
        "Loot Chest": `${pQ}lookRuinChestName`
      };

    function LQ(kk, mk) {
      var Gk, Qk, hk;
      let ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mk;
      if ("Solar Panel" === XQ(mk)) return {
        name: (0, Nk.hd)(kk.displayName("Solar Panel")),
        detail: UQ,
        detailItem: null
      };
      const xk = mk.endsWith(" Ore"),
        Jk = (qQ ??= new Set([...Object.keys((0, cG.h)()), ...Object.keys((0, xG.x)())].map((kk => kk.split("|")[0]))), qQ).has(mk),
        dk = xk || Jk ? null : function(kk) {
          var mk;
          return kk.endsWith(" Log") && !kk.startsWith("Barkless ") ? "lookLog" : kk.endsWith(" Sapling") ? "lookSapling" : kk.startsWith("Wheat_stage") ? "lookWheatGrowing" : null !== (mk = CQ[kk]) && void 0 !== mk ? mk : null
        }(mk);
      if (!kk.isBlock(mk) || !xk && !Jk && null === dk) return null;
      const Zk = null !== (Gk = PQ[mk]) && void 0 !== Gk ? Gk : (0, Nk.Db)(mk, null !== (Qk = kk.displayName(ck)) && void 0 !== Qk ? Qk : kk.displayName(mk));
      if (null !== dk) return {
        name: Zk,
        detail: `${pQ}${dk}`,
        detailItem: null
      };
      const jk = null !== (hk = oQ[mk]) && void 0 !== hk ? hk : Hk() ? RQ[mk] : void 0;
      if (Jk && void 0 !== jk) return {
        name: Zk,
        detail: `${pQ}${jk}`,
        detailItem: null
      };
      const Mk = rm[mk];
      if (void 0 !== Mk) return {
        name: Zk,
        detail: `${pQ}lookDeposit`,
        detailItem: (0, Nk.Db)(Mk, kk.displayName(Mk))
      };
      const nk = kk.harvestLevel(mk);
      if (xk && "rock" === kk.harvestType(mk) && 0 !== nk) {
        const mk = lQ(kk, null !== nk && void 0 !== nk ? nk : 0);
        if (mk === gQ[0]) return {
          name: Zk,
          detail: `${pQ}lookAnyPickaxe`,
          detailItem: null
        };
        if (null !== mk) return {
          name: Zk,
          detail: `${pQ}lookPickaxe`,
          detailItem: (0, Nk.Db)(mk, kk.displayName(mk))
        }
      }
      return {
        name: Zk,
        detail: (0, Nk.hd)(kk.description(mk)),
        detailItem: null
      }
    }

    function iQ(kk) {
      return kk < hG.q - 24
    }
    const IQ = new Set(["Comet Ore", "Comet Heart", "Isotope Comet Ore", "Isotope Comet Heart"]);
    const TQ = "Wrench",
      vQ = "Nova Wrench";

    function SQ(kk) {
      return kk === TQ || kk === vQ
    }
    const uQ = [...hG.O, "Belt Lift", "Belt Drop"];
    const DQ = ["Belt Lift", "Belt Drop"],
      aQ = {
        leftRight: "leftFront",
        leftFront: "frontRight",
        frontRight: null
      };

    function wQ(kk) {
      return kk.split("|")[0]
    }

    function EQ(kk) {
      const mk = /\|rot(\d)/.exec(kk);
      return mk ? Number(mk[1]) : 1
    }

    function YQ(kk) {
      return kk % 4 + 1
    }

    function OQ(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
      return 1 === mk && "" === Gk ? kk : `${kk}|meta|rot${mk}${Gk}`
    }

    function KQ(kk) {
      return wQ(kk) === hG.D ? (0, hG.Y)(kk) ? "gateRight" : "gateLeft" : (0, hG.eb)(kk)
    }

    function bQ(kk) {
      const mk = wQ(kk),
        Gk = EQ(kk);
      if (hG.O.includes(mk)) return (0, hG.R)(mk, YQ(Gk), null);
      if (mk === hG.f) return (0, hG.ib)(YQ(Gk), (0, hG.ab)(kk));
      if (mk === hG.F) {
        const Qk = aQ[(0, hG.eb)(kk)];
        return null === Qk ? OQ(mk, YQ(Gk)) : OQ(mk, Gk, hG.G[Qk])
      }
      return mk === hG.D ? (0, hG.Y)(kk) ? OQ(mk, YQ(Gk)) : OQ(mk, Gk, hG.m) : HG.c.includes(mk) && !DQ.includes(mk) || mG(mk) ? OQ(mk, YQ(Gk)) : null
    }

    function tQ(kk) {
      return HG.c.includes(kk) || mG(kk) || null !== XQ(kk)
    }

    function BQ(kk) {
      return "Solar Panel" === XQ(kk)
    }
    const NQ = "buildAFactory2Game:",
      WQ = {
        leftFront: `${NQ}lookSplitDetail_leftFront`,
        frontRight: `${NQ}lookSplitDetail_frontRight`,
        gateRight: `${NQ}lookGateDetail_gateRight`
      };

    function VQ(kk, mk) {
      var Gk;
      let Qk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const hk = KQ(kk),
        ck = null === hk ? null : `${NQ}${hk.startsWith("gate")?"lookGateMode_":"lookSplitMode_"}${hk}`,
        xk = null === hk ? null : null !== (Gk = WQ[hk]) && void 0 !== Gk ? Gk : null;
      if (SQ(mk) && Qk) {
        const Gk = wQ(kk);
        return mk === vQ && Hk() && function(kk) {
          return uQ.includes(wQ(kk))
        }(kk) ? {
          mode: ck,
          detail: xk,
          next: `${NQ}lookNovaWrenchRun`,
          nextState: null
        } : {
          mode: ck,
          detail: xk,
          next: tQ(Gk) && !BQ(Gk) ? `${NQ}lookWrenchPickUp` : null,
          nextState: null
        }
      }
      const Jk = SQ(mk) ? bQ(kk) : null;
      if (null === Jk) return {
        mode: ck,
        detail: xk,
        next: null,
        nextState: null
      };
      const dk = KQ(Jk);
      return null === dk || EQ(Jk) !== EQ(kk) ? {
        mode: ck,
        detail: xk,
        next: `${NQ}lookWrenchTurn`,
        nextState: null
      } : {
        mode: ck,
        detail: xk,
        next: `${NQ}lookWrenchNext`,
        nextState: `${NQ}lookWrenchState_${dk}`
      }
    }
    const zQ = ["running", "noFuel", "noInput", "outputFull", "noDeposit", "badInput", "noPower", "powerFull", "notTaught", "noTree", "treeGrowing", "noSky", "noCrops", "cropsGrowing", "fluidFull", "noWater", "noSpring", "allVoided", "noOutlet"];
    const AQ = "Arc Caster",
      yQ = {
        Helmet: "Voltplate Helmet",
        Chestplate: "Voltplate Chestplate",
        Gauntlets: "Voltplate Gauntlets",
        Leggings: "Voltplate Leggings",
        Boots: "Voltplate Boots"
      },
      FQ = (Object.values(yQ), "Jet Chestplate"),
      fQ = "Nova Jet Chestplate",
      rQ = {
        Helmet: "Nova Helmet",
        Chestplate: "Nova Chestplate",
        Gauntlets: "Nova Gauntlets",
        Leggings: "Nova Leggings",
        Boots: "Nova Boots"
      },
      sQ = Object.values(rQ);

    function kh(kk, mk, Gk) {
      return Math.min(function(kk) {
        return Hk() && jk(kk) >= 5 ? 20 : 10
      }(Gk), Math.floor(function(kk, mk) {
        return Math.max(0, kk) + (Hk() ? Math.max(0, mk) : 0)
      }(kk, mk) / 5))
    }

    function mh(kk, mk, Gk) {
      const Qk = kh(mk, Gk, kk),
        hk = jk(kk),
        ck = (hk >= 3 ? 55 : hk >= 1 ? 50 : kk >= 8 ? 45 : 30) + Qk,
        xk = Math.max(100 + Qk, 2 * ck);
      return {
        arcDamage: ck,
        arcPierce: kk >= 7 ? 2 : 1,
        arcChain: kk >= 10,
        barrierMax: (hk >= 4 ? 100 : hk >= 2 ? 90 : kk >= 9 ? 80 : kk >= 6 ? 60 : 40) + 5 * Qk,
        barrierRegenPerS: hk >= 5 ? 20 : kk >= 9 ? 16 : 8,
        novaShieldMax: 150 + 5 * Qk,
        novaShieldRegenPerS: 32,
        bladeDamage: xk,
        bladePunch: Math.round(.5 * xk),
        forgeRank: Qk
      }
    }
    const Gh = {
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
    var Qh = Gk(39130),
      hh = Gk(4290),
      ch = Gk(4287),
      xh = Gk(19),
      Hh = Gk(2113),
      Jh = Gk(1298),
      dh = Gk(1307),
      Zh = Gk(1291),
      jh = Gk.n(Zh);

    function Mh(kk) {
      return !0 === kk.field
    }
    const nh = new Set(["Iron Bar", "Copper Bar", "Gold Bar", "Steel Bar", "Iron Plate", "Motor", "Logic Board", "Relay Coil", "Machine Hull", "Voltite Cell", "Diamond", "Comet Core", "Fluid Tank", "Uranium Pellet", "Spent Pellet", "Plutonium Pellet", "Heat Exchanger", "Battery Cell", "Containment Plate", "Focus Lens", "Fuel Rod"]);

    function eh(kk) {
      return nh.has(kk) ? `buildAFactory2Game:itemPlural_${(0,Nk.dd)(kk)}` : null
    }
    var Xh = Gk(1424),
      Uh = Gk(1807),
      gh = Gk(2748),
      lh = Gk(2548),
      ph = Gk(1835),
      qh = Gk(42474),
      Ch = Gk(27),
      oh = Gk(42469),
      Rh = Gk(45253);
    const Ph = "baf2QuestView",
      Lh = "baf2PlayerY",
      ih = new Set(["stepGoHomeFirst", "stepCometOwedFalling"]);
    class Ih {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => {};
        this.requestBook = kk, this.view = {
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
      set(kk, mk) {
        var Gk, Qk, hk, ck, xk, Hk, Jk, dk;
        const Zk = JSON.stringify(kk.baf2QuestName) === JSON.stringify(this.view.name),
          jk = new Set(this.view.rows.filter((kk => kk.done)).map((kk => kk.id))),
          Mk = new Set(this.view.rows.filter((kk => kk.justFinished)).map((kk => kk.id))),
          nk = kk.baf2QuestSide,
          ek = null !== nk && !0 === kk.baf2QuestSideFocus;
        let Xk = !1,
          Uk = 0;
        const gk = kk.baf2QuestSteps.map((kk => {
            const mk = Eh(kk, ih.has(kk[0]) ? kk[0] : "" + Uk++),
              Gk = Zk && mk.done && !jk.has(mk.id);
            return mk.justFinished = Gk || Zk && mk.done && Mk.has(mk.id), Xk ||= Gk, mk
          })),
          lk = wh(gk);
        lk >= 0 && !ek && (gk[lk].current = !0);
        const pk = !Zk && null !== kk.baf2QuestName,
          qk = JSON.stringify(nk && [nk[0], nk[1]]),
          Ck = qk === JSON.stringify(null !== (Gk = null === (Qk = this.view.side) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null),
          Rk = null !== nk && !this.sidesSeen.has(qk);
        Rk && this.sidesSeen.add(qk), this.serverTutorial = null !== (hk = kk.baf2QuestTutorial) && void 0 !== hk ? hk : "on", (null !== (ck = kk.baf2QuestTutorialSeq) && void 0 !== ck ? ck : 0) >= this.pickSeq && this.endPick();
        const Pk = !Zk || !Ck || kk.baf2QuestTier !== this.view.tier;
        this.view = {
          name: kk.baf2QuestName,
          rows: gk,
          reward: kk.baf2QuestReward,
          goal: kk.baf2QuestGoal,
          pulse: this.view.pulse + (Xk || pk ? 1 : 0),
          itemNames: mk,
          side: nk && {
            name: [nk[0], nk[1]],
            row: {
              ...Eh(nk[2], "side"),
              current: ek
            },
            goal: null !== (xk = nk[3]) && void 0 !== xk ? xk : null
          },
          sideCameUpAt: Rk ? Date.now() : this.view.sideCameUpAt,
          tier: kk.baf2QuestTier,
          core: kk.baf2QuestCore,
          chapters: this.view.chapters,
          also: null !== (Hk = kk.baf2QuestAlso) && void 0 !== Hk ? Hk : [],
          depth: null !== (Jk = kk.baf2QuestDepth) && void 0 !== Jk ? Jk : null,
          tutorial: null !== (dk = this.pickedTutorial) && void 0 !== dk ? dk : this.serverTutorial,
          tutorialKnown: !0
        }, this.Ij(), Xk && this.scheduleClear(), Pk && this.requestBook()
      }
      setTutorial(kk) {
        return this.endPick(), this.pickedTutorial = kk, this.pickSeq = Math.max(this.pickSeq + 1, Date.now()), this.pickTimer = setTimeout((() => {
          this.pickTimer = null, this.pickedTutorial = null, this.view = {
            ...this.view,
            tutorial: this.serverTutorial
          }, this.Ij()
        }), Rh.c), this.view = {
          ...this.view,
          tutorial: kk
        }, this.Ij(), this.pickSeq
      }
      onPlayerY(kk) {
        const mk = Math.floor(kk);
        mk !== this.playerY && (this.playerY = mk, this.view.depth && Ch.l.Ij(Lh, mk))
      }
      lastPlayerY() {
        return this.playerY
      }
      setBook(kk) {
        this.view = {
          ...this.view,
          chapters: kk.baf2BookChapters
        }, this.Ij()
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
            rows: this.view.rows.map((kk => kk.justFinished ? {
              ...kk,
              justFinished: !1
            } : kk))
          }, this.Ij()
        }), 2400)
      }
      Ij() {
        Ch.l.Ij(Ph, this.view, !0)
      }
    }

    function Th(kk, mk) {
      return kk.sideCameUpAt > 0 && mk - kk.sideCameUpAt < 2400
    }

    function vh(kk) {
      return (null === kk.name || Sh(kk)) && null === kk.side && null !== kk.chapters
    }

    function Sh(kk) {
      var mk;
      return "quest_forgeOngoing" === (null === (mk = kk.name) || void 0 === mk ? void 0 : mk[0])
    }

    function uh(kk) {
      return kk.filter((kk => !ih.has(kk.key)))
    }

    function Dh(kk) {
      return kk.key.startsWith("stepCraft")
    }

    function ah(kk, mk) {
      const Gk = new Set,
        Qk = kk.side ? [...kk.rows, kk.side.row] : kk.rows;
      for (const ck of Qk)
        if (!ck.done) {
          !ck.item || mk && !Dh(ck) || Gk.add(ck.item);
          for (const [kk, mk, Qk] of null !== (hk = ck.chips) && void 0 !== hk ? hk : []) {
            var hk;
            mk < Qk && Gk.add(kk)
          }
        } return Gk
    }

    function wh(kk) {
      const mk = kk.findIndex((kk => !kk.done && !kk.away));
      return mk >= 0 ? mk : kk.findIndex((kk => !kk.done))
    }

    function Eh(kk, mk) {
      let [Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk] = kk;
      return {
        id: mk,
        key: Gk,
        params: Qk,
        item: hk,
        amount: ck,
        total: xk,
        done: Hk,
        chips: null !== Jk && void 0 !== Jk ? Jk : null,
        current: !1,
        away: !0 === dk,
        madeFor: null !== Zk && void 0 !== Zk ? Zk : [],
        also: null !== jk && void 0 !== jk ? jk : [],
        justFinished: !1
      }
    }
    const Yh = "baf2QuestItems",
      Oh = new Set;
    let Kh = new Set,
      bh = null;

    function th(kk) {
      var mk;
      const Gk = Sk(kk.tutorial),
        Qk = Gk ? ah(kk, !0) : Oh;
      "inventory" === (null === (mk = Jh.f.topDialog()) || void 0 === mk ? void 0 : mk.menu) ? (bh = null, (0, oh.p)(Qk)) : bh = Qk;
      const hk = Gk ? ah(kk, !1) : Oh;
      (0, qh.b)(hk, Kh) || (Kh = hk, Ch.l.Ij(Yh, Kh))
    }

    function Bh() {
      const kk = Ch.l.subscribe(Ph, th),
        mk = Ch.l.subscribe("appManagerUpdated|menuStack", (kk => {
          "inventory" === (0, dh.p)(kk) && (() => {
            if (bh) {
              const kk = bh;
              bh = null, (0, oh.p)(kk)
            }
          })()
        }));
      return () => {
        Ch.l.unsubscribe(kk), Ch.l.unsubscribe(mk)
      }
    }

    function Nh() {
      return (0, ph.b)(Yh, (() => Kh))
    }
    var Wh = Gk(65502);
    const Vh = [{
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

    function zh(kk, mk) {
      return [`Deposit Seed (${kk})`, {
        item: rm[`${kk} Deposit`],
        amount: mk
      }]
    }
    const Ah = Object.fromEntries([zh("Coal", 8), zh("Iron", 8), zh("Copper", 8), zh("Gold", 6), zh("Voltite", 4), zh("Uranium", 4)]),
      yh = "Relay Coil",
      Fh = new Map;

    function fh(kk) {
      let mk = Fh.get(kk);
      if (!mk) {
        const Gk = Math.max(1, kk);
        mk = Vh.filter((kk => {
          var mk;
          return Gk >= kk.fromTier && Gk <= (null !== (mk = kk.untilTier) && void 0 !== mk ? mk : 1 / 0)
        })).map((kk => kk.later && Gk >= kk.later.tier ? {
          ...kk,
          weight: kk.later.weight
        } : kk)), Fh.set(kk, mk)
      }
      return mk
    }

    function rh(kk) {
      return fh(kk).some((kk => {
        let {
          item: mk
        } = kk;
        return mk === yh
      }))
    }

    function sh(kk, mk) {
      var Gk, Qk;
      const hk = null !== (Gk = null === (Qk = Vh.find((mk => mk.item === kk))) || void 0 === Qk ? void 0 : Qk.amount) && void 0 !== Gk ? Gk : 1;
      return mk && kk === yh ? 2 * hk : hk
    }

    function kc(kk) {
      return kk.startsWith("Deposit Seed (")
    }

    function mc(kk, mk) {
      const Gk = fh(kk);
      return mk ? Gk.filter((kk => mk(kk.item))) : Gk
    }

    function Gc(kk) {
      return kk.reduce(((kk, mk) => kk + mk.weight), 0)
    }

    function Qc(kk, mk) {
      const Gk = mc(kk, mk),
        Qk = Gc(Gk);
      return Gk.map((kk => ({
        find: kk,
        chance: kk.weight / Qk
      })))
    }
    const hc = 6e4,
      cc = new Intl.NumberFormat("en-US");

    function xc(kk, mk) {
      const Gk = kk >= 10 ? Math.round(kk) : Math.round(10 * kk) / 10;
      return 0 === Gk ? "0" : `${mk}${cc.format(Gk)}`
    }

    function Hc(kk) {
      return kk < (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e5) ? cc.format(kk) : kk < 1e6 ? `${kk<1e5?Math.floor(kk/100)/10:Math.floor(kk/1e3)}k` : Math.floor(kk / 1e5) / 10 + "M"
    }

    function Jc(kk) {
      return kk < 0 ? "\u2212" + -kk : String(kk)
    }

    function dc(kk, mk) {
      const Gk = Math.max(1, Math.round(mk));
      if (Gk < 60) return kk("buildAFactory2Game:durationSeconds", {
        seconds: String(Gk)
      });
      const Qk = Math.round(Gk / 60);
      if (Qk < 60) return kk("buildAFactory2Game:durationMinutes", {
        minutes: String(Qk)
      });
      const hk = String(Math.floor(Qk / 60));
      return Qk % 60 === 0 ? kk("buildAFactory2Game:durationWholeHours", {
        hours: hk
      }) : kk("buildAFactory2Game:durationHours", {
        hours: hk,
        minutes: String(Qk % 60)
      })
    }
    var Zc = Gk(65507),
      jc = Gk(1322);

    function Mc(kk, mk) {
      return null !== kk && kk > mk + 1
    }

    function nc(kk) {
      const mk = 100 * kk;
      return String(mk <= 0 || mk >= 1 ? Math.round(mk) : Math.max(.1, Math.round(10 * mk) / 10))
    }

    function ec(kk) {
      let {
        item: mk,
        amount: Gk
      } = kk;
      return (0, jc.jsxs)("span", {
        className: "Baf2RecipeItem",
        children: [(0, jc.jsx)("span", {
          className: "Baf2RecipeIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), Gk > 1 && (0, jc.jsxs)("span", {
          className: "Baf2RecipeAmount",
          children: ["\xd7", Gk]
        })]
      })
    }

    function Xc(kk) {
      let {
        label: mk,
        names: Gk
      } = kk;
      const [hk, ck] = (0, Qk.useState)(!1), xk = Gk.join(" / ");
      return (0, jc.jsxs)(jc.Fragment, {
        children: [(0, jc.jsx)("button", {
          type: "button",
          className: "Baf2RecipeMore",
          title: xk,
          "aria-expanded": hk,
          onClick: () => {
            ck(!hk)
          },
          children: mk
        }), hk && (0, jc.jsx)("span", {
          className: "Baf2RecipeAlts",
          children: xk
        })]
      })
    }

    function Uc(kk) {
      let {
        tier: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), {
        key: Qk,
        params: hk
      } = nk(mk, {
        tier: "recipeLockedTier",
        stage: "recipeLockedStage",
        atomic: "recipeLockedAtomic"
      }), ck = Gk(`buildAFactory2Game:${Qk}`, hk);
      return (0, jc.jsxs)("span", {
        className: "Baf2TierTag Baf2RecipeLock",
        children: [(0, jc.jsx)(Uh.c, {
          name: "lock"
        }), ck]
      })
    }
    const gc = (0, Qk.createContext)(null);

    function lc() {
      const {
        t: kk
      } = (0, Xh.F)(), mk = (0, Qk.useContext)(gc);
      return (0, Qk.useEffect)((() => null === mk || void 0 === mk ? void 0 : mk()), [mk]), (0, jc.jsx)("span", {
        className: "Baf2RecipeQuest",
        role: "img",
        title: kk("buildAFactory2Game:recipeForQuest"),
        "aria-label": kk("buildAFactory2Game:recipeForQuest"),
        children: "!"
      })
    }

    function pc(kk) {
      let {
        title: mk,
        count: Gk,
        children: hk,
        startOpen: ck = !0
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), [Hk, Jk] = (0, Qk.useState)((() => ck && !(0, Zc.c)())), [dk, Zk] = (0, Qk.useState)(0), jk = (0, Qk.useCallback)((() => (Zk((kk => kk + 1)), () => {
        Zk((kk => kk - 1))
      })), []);
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2Recipes", {
          Open: Hk
        }),
        children: [(0, jc.jsxs)("button", {
          type: "button",
          className: "Baf2RecipesToggle SmallTextBold",
          onClick: () => {
            Jk(!Hk)
          },
          "aria-expanded": Hk,
          children: [xk("buildAFactory2Game:recipesToggle", {
            title: mk,
            count: String(Gk)
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipesChevron",
            children: Hk ? "\u25be" : "\u25b8"
          })]
        }), Hk && (0, jc.jsxs)(gc.Provider, {
          value: jk,
          children: [(0, jc.jsx)("ul", {
            className: "Baf2RecipeList",
            children: hk
          }), dk > 0 && (0, jc.jsxs)("div", {
            className: "Baf2RecipeQuestNote",
            children: [(0, jc.jsx)("span", {
              className: "Baf2RecipeQuest",
              "aria-hidden": "true",
              children: "!"
            }), xk("buildAFactory2Game:recipeForQuest")]
          })]
        })]
      })
    }
    const qc = "buildAFactory2Game:",
      Cc = new Set(["Coal Deposit", "Iron Deposit", "Stone Deposit"]);
    const oc = {
        "Moonstone Dust": "Star Alloy",
        Fertiliser: "Crop Harvester"
      },
      Rc = {
        "Uranium Grit": ck,
        "Raw Uranium": ck
      };

    function Pc(kk) {
      var mk;
      return null !== (mk = Rc[kk]) && void 0 !== mk ? mk : Math.max(hm(kk), oc[kk] ? hm(oc[kk]) : 1, function(kk) {
        const mk = hk.findIndex((mk => mk.cost.some((mk => mk.item === kk))));
        return mk > ck ? mk : 1
      }(kk))
    }

    function Lc(kk, mk) {
      return ic(mk) ? Pc(mk) : function(kk) {
        if (Cc.has(kk)) return 1;
        const mk = hk.findIndex((mk => mk.newDeposits.some((mk => {
          let {
            block: Gk
          } = mk;
          return Gk === kk
        }))));
        return mk < 0 ? 1 : mk + 1
      }(kk)
    }

    function ic(kk) {
      return kk in Rc || jk(Pc(kk)) > 0
    }

    function Ic(kk, mk) {
      return Bm(kk, {
        coupled: !1,
        taught: null,
        atomic: Hk() && mk >= 11
      }).recipes
    }

    function Tc(kk, mk) {
      const Gk = Mk(kk, mk, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jk(kk) > 0);
      return "open" === Gk || "locked" === Gk
    }

    function vc(kk, mk) {
      return kk.map(((kk, Gk) => ({
        value: kk,
        idx: Gk,
        tier: mk(kk)
      }))).sort(((kk, mk) => kk.tier - mk.tier || kk.idx - mk.idx)).map((kk => {
        let {
          value: mk
        } = kk;
        return mk
      }))
    }

    function Sc(kk, mk, Gk) {
      const Qk = Mk(kk, mk);
      if ("hidden" === Qk || "open" === Qk) return null;
      if ("teaser" === Qk) return {
        tag: {
          translationKey: `${qc}${Gk?"craftLockAtomicTeaserShort":"craftLockAtomicTeaser"}`
        },
        reason: {
          translationKey: `${qc}recipeLockedAtomicTeaser`
        },
        hideIngredients: !0
      };
      const hk = nk(kk, {
          tier: Gk ? "craftLockTierShort" : "craftLockTier",
          stage: "craftLockStage",
          atomic: "craftLockAtomic"
        }),
        ck = nk(kk, {
          tier: "recipeLockedTier",
          stage: "recipeLockedStage",
          atomic: "recipeLockedAtomic"
        });
      return {
        tag: {
          translationKey: `${qc}${hk.key}`,
          params: hk.params
        },
        reason: {
          translationKey: `${qc}${ck.key}`,
          params: ck.params
        }
      }
    }

    function uc(kk) {
      return !kc(kk)
    }

    function Dc(kk) {
      let {
        seconds: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)();
      return (0, jc.jsx)(pc, {
        title: Gk("buildAFactory2Game:recipesCuts", {
          seconds: mk
        }),
        count: 1,
        children: (0, jc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jc.jsx)(ec, {
            item: "Maple Sapling",
            amount: 1
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jc.jsx)(ec, {
            item: "Maple Log",
            amount: 1
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gk("buildAFactory2Game:recipeAnyTree")
          })]
        })
      })
    }

    function ac(kk) {
      let {
        fertilised: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)();
      return (0, jc.jsxs)(pc, {
        title: Gk("buildAFactory2Game:recipesHarvests"),
        count: 2,
        children: [(0, jc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(0, jc.jsx)(ec, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jc.jsx)(ec, {
            item: "Wheat",
            amount: 1
          }), (0, jc.jsx)(ec, {
            item: "Wheat Seeds",
            amount: 1
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gk("buildAFactory2Game:recipeField")
          })]
        }), (0, jc.jsxs)("li", {
          className: jh()("Baf2Recipe", {
            InUse: mk
          }),
          children: [(0, jc.jsx)(ec, {
            item: "Fertiliser",
            amount: 1
          }), (0, jc.jsx)("span", {
            className: "Baf2RecipeName",
            children: Gk("buildAFactory2Game:recipeFieldFertiliser")
          })]
        })]
      })
    }

    function wc(kk) {
      let {
        tier: mk,
        seconds: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = function(kk) {
        return kk >= 5 ? em : nm
      }(mk);
      return (0, jc.jsx)(pc, {
        title: Qk("buildAFactory2Game:recipesBringsUp", {
          seconds: Gk
        }),
        count: hk.length,
        children: hk.map((kk => {
          let {
            item: mk,
            chance: Gk
          } = kk;
          return (0, jc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jc.jsx)(ec, {
              item: mk,
              amount: 1
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(Qk, mk)
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: Qk("buildAFactory2Game:recipeChance", {
                percent: nc(Gk)
              })
            })]
          }, mk)
        }))
      })
    }

    function Ec(kk) {
      let {
        tier: mk,
        seconds: Gk,
        noSeeds: Qk,
        doubleRelay: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), xk = Nh(), Hk = Qc(mk, Qk ? uc : void 0), Jk = Qk && Qc(mk).length > Hk.length, dk = rh(mk);
      return (0, jc.jsxs)(pc, {
        title: ck("buildAFactory2Game:recipesRecycles", {
          seconds: Gk
        }),
        count: Hk.length,
        children: [Hk.map((kk => {
          let {
            find: mk,
            chance: Gk
          } = kk;
          return (0, jc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [xk.has(mk.item) && (0, jc.jsx)(lc, {}), (0, jc.jsx)(ec, {
              item: mk.item,
              amount: sh(mk.item, hk)
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(ck, mk.item)
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeBonus",
              children: ck("buildAFactory2Game:recipeChance", {
                percent: nc(Gk)
              })
            })]
          }, mk.item)
        })), Jk && (0, jc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jc.jsx)("span", {
            className: "Baf2RecipeName",
            children: ck("buildAFactory2Game:recipesRecyclerNoSeeds")
          })
        }), dk && (0, jc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jc.jsx)("span", {
            className: "Baf2RecipeName",
            children: ck("buildAFactory2Game:recipesRecyclerPity", {
              amount: String(2)
            })
          })
        })]
      })
    }

    function Yc(kk) {
      let {
        tier: mk,
        seconds: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = Object.entries(Ah).filter((kk => {
        let [, {
          item: Gk
        }] = kk;
        return Tc(Pc(Gk), mk, ic(Gk))
      }));
      return (0, jc.jsx)(pc, {
        title: Qk("buildAFactory2Game:recipesRecyclesSeeds", {
          seconds: Gk
        }),
        count: hk.length,
        children: hk.map((kk => {
          let [mk, {
            item: Gk,
            amount: hk
          }] = kk;
          return (0, jc.jsxs)("li", {
            className: "Baf2Recipe",
            children: [(0, jc.jsx)(ec, {
              item: mk,
              amount: 1
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jc.jsx)(ec, {
              item: Gk,
              amount: hk
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(Qk, Gk)
            })]
          }, mk)
        }))
      })
    }

    function Oc(kk) {
      let {
        tier: mk,
        seconds: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = Nh(), ck = vc(Object.entries(rm).filter((kk => {
        let [Gk, Qk] = kk;
        return Tc(Lc(Gk, Qk), mk, ic(Qk))
      })), (kk => {
        let [mk, Gk] = kk;
        return Lc(mk, Gk)
      }));
      return (0, jc.jsx)(pc, {
        title: Qk("buildAFactory2Game:recipesDigs", {
          seconds: Gk
        }),
        count: ck.length,
        children: ck.map((kk => {
          let [Gk, ck] = kk;
          const xk = Lc(Gk, ck),
            Hk = xk > mk ? xk : null,
            Jk = sm[Gk],
            dk = null === Hk && hk.has(ck);
          return (0, jc.jsxs)("li", {
            className: jh()("Baf2Recipe", {
              Locked: null !== Hk,
              Far: Mc(Hk, mk)
            }),
            children: [dk && (0, jc.jsx)(lc, {}), (0, jc.jsx)(ec, {
              item: Gk,
              amount: 1
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jc.jsx)(ec, {
              item: ck,
              amount: 1
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(Qk, ck)
            }), void 0 !== Jk && (0, jc.jsx)("span", {
              className: "Baf2RecipeMore",
              children: Qk("buildAFactory2Game:recipesDigsFixed", {
                perMin: String(6e4 / Jk)
              })
            }), null !== Hk && (0, jc.jsx)(Uc, {
              tier: Hk
            })]
          }, Gk)
        }))
      })
    }

    function Kc(kk) {
      var mk;
      let {
        def: Gk,
        seconds: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)();
      return (0, jc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jc.jsxs)("li", {
          className: "Baf2Recipe",
          children: [(null !== (mk = Gk.fuels) && void 0 !== mk ? mk : []).map((kk => (0, jc.jsx)(ec, {
            item: kk,
            amount: 1
          }, kk))), (0, jc.jsx)("span", {
            className: "Baf2RecipeArrow",
            children: "\u2192"
          }), (0, jc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jc.jsx)(Uh.c, {
              name: "bolt"
            }), hk("buildAFactory2Game:recipePower", {
              power: cm(Gk.powerMade),
              seconds: Qk
            })]
          })]
        })
      })
    }

    function bc(kk) {
      let {
        def: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)();
      return (0, jc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jc.jsx)(Uh.c, {
              name: "bolt"
            }), Gk("buildAFactory2Game:recipeMixer", {
              cryo: xc((0, xm.G)(mk, mk.cryoMade), "")
            })]
          })
        })
      })
    }

    function tc(kk) {
      let {
        def: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)();
      return (0, jc.jsx)("ul", {
        className: "Baf2RecipeList Baf2GeneratorRecipe",
        children: (0, jc.jsx)("li", {
          className: "Baf2Recipe",
          children: (0, jc.jsxs)("span", {
            className: "Baf2RecipeName",
            children: [(0, jc.jsx)(Uh.c, {
              name: "bolt"
            }), Gk("buildAFactory2Game:recipeCondenser", {
              power: xc((0, xm.G)(mk, mk.powerPerOp), ""),
              water: xc((0, xm.G)(mk, mk.fluidMade), "")
            })]
          })
        })
      })
    }

    function Bc(kk) {
      let {
        kind: mk,
        def: Gk,
        input: Qk,
        tier: hk,
        noSeeds: ck = !1,
        doubleRelay: xk = !1
      } = kk;
      const Hk = String(Gk.opMs / 1e3);
      return Am(Gk) ? (0, jc.jsx)(Dc, {
        seconds: Hk
      }) : Gk.field ? (0, jc.jsx)(ac, {
        fertilised: null !== Qk
      }) : Gk.table ? (0, jc.jsx)(wc, {
        tier: hk,
        seconds: Hk
      }) : Gk.recycles ? (0, jc.jsxs)(jc.Fragment, {
        children: [(0, jc.jsx)(Ec, {
          tier: hk,
          seconds: Hk,
          noSeeds: ck,
          doubleRelay: xk
        }), (0, jc.jsx)(Yc, {
          tier: hk,
          seconds: Hk
        })]
      }) : zm(Gk) ? (0, jc.jsx)(Oc, {
        tier: hk,
        seconds: Hk
      }) : void 0 !== Gk.fluidMade ? (0, jc.jsx)(tc, {
        def: Gk
      }) : void 0 !== Gk.cryoMade ? (0, jc.jsx)(bc, {
        def: Gk
      }) : void 0 !== Gk.powerMade ? (0, jc.jsx)(Kc, {
        def: Gk,
        seconds: Hk
      }) : (0, jc.jsx)(Nc, {
        kind: mk,
        input: Qk,
        tier: hk,
        seconds: Hk
      })
    }

    function Nc(kk) {
      let {
        kind: mk,
        input: Gk,
        tier: Qk,
        seconds: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), xk = Nh(), Hk = vc(function(kk) {
        const mk = new Map;
        for (const hk of kk) {
          var Gk, Qk;
          const kk = [hk.output, hk.outputAmount, hk.inputAmount, null === (Gk = hk.bonus) || void 0 === Gk ? void 0 : Gk.item, null === (Qk = hk.bonus) || void 0 === Qk ? void 0 : Qk.chance].join("|"),
            ck = mk.get(kk);
          ck ? ck.inputs.push(hk.input) : mk.set(kk, {
            inputs: [hk.input],
            inputAmount: hk.inputAmount,
            output: hk.output,
            outputAmount: hk.outputAmount,
            bonus: hk.bonus
          })
        }
        return [...mk.values()]
      }(Ic(mk, Qk).filter(GG)), (kk => Pc(kk.output))).filter((kk => Tc(Pc(kk.output), Qk, ic(kk.output))));
      return (0, jc.jsx)(pc, {
        title: ck("buildAFactory2Game:recipesEach", {
          seconds: hk
        }),
        count: Hk.length,
        children: Hk.map((kk => {
          const mk = null !== Gk && kk.inputs.includes(Gk),
            hk = kk.inputs.length > 3 ? [mk ? Gk : kk.inputs[0]] : kk.inputs,
            Hk = Pc(kk.output) > Qk ? Pc(kk.output) : null,
            Jk = null === Hk && xk.has(kk.output);
          return (0, jc.jsxs)("li", {
            className: jh()("Baf2Recipe", {
              InUse: mk,
              Locked: null !== Hk,
              Far: Mc(Hk, Qk)
            }),
            children: [Jk && (0, jc.jsx)(lc, {}), hk.map(((mk, Gk) => (0, jc.jsxs)("span", {
              className: "Baf2RecipeInput",
              children: [Gk > 0 && (0, jc.jsx)("span", {
                className: "Baf2RecipeOr",
                children: "/"
              }), (0, jc.jsx)(ec, {
                item: mk,
                amount: kk.inputAmount
              })]
            }, mk))), hk.length < kk.inputs.length && (0, jc.jsx)(Xc, {
              label: ck("buildAFactory2Game:recipeMore", {
                count: String(kk.inputs.length - hk.length)
              }),
              names: kk.inputs.filter((kk => !hk.includes(kk))).map((kk => (0, Wh.h)(ck, kk)))
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2192"
            }), (0, jc.jsx)(ec, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(ck, kk.output)
            }), kk.bonus && (0, jc.jsxs)("span", {
              className: "Baf2RecipeBonus",
              children: [ck("buildAFactory2Game:recipeBonus", {
                percent: nc(kk.bonus.chance)
              }), (0, jc.jsx)(ec, {
                item: kk.bonus.item,
                amount: 1
              })]
            }), null !== Hk && (0, jc.jsx)(Uc, {
              tier: Hk
            })]
          }, `${kk.output}|${kk.inputs[0]}`)
        }))
      })
    }

    function Wc(kk) {
      let {
        taught: mk,
        tier: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = Nh(), ck = vc(Object.values(bm), (kk => kk.tier)).filter((kk => Tc(kk.tier, Gk)));
      return (0, jc.jsx)(pc, {
        title: Qk("buildAFactory2Game:benchCanMake"),
        count: ck.length,
        startOpen: !1,
        children: ck.map((kk => {
          const ck = kk.tier > Gk,
            xk = !ck && hk.has(kk.output);
          return (0, jc.jsxs)("li", {
            className: jh()("Baf2Recipe", {
              InUse: kk.output === mk,
              Locked: ck,
              Far: Mc(ck ? kk.tier : null, Gk)
            }),
            children: [xk && (0, jc.jsx)(lc, {}), (0, jc.jsx)(ec, {
              item: kk.output,
              amount: kk.outputAmount
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(Qk, kk.output)
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeArrow",
              children: "\u2190"
            }), kk.inputs.map((kk => (0, jc.jsx)(ec, {
              item: kk.item,
              amount: kk.amount
            }, kk.item))), ck && (0, jc.jsx)(Uc, {
              tier: kk.tier
            })]
          }, kk.output)
        }))
      })
    }
    var Vc, zc, Ac, yc, Fc;
    const fc = Pm.Generator,
      rc = ["buildAFactory2Game:powerCoupledName", "buildAFactory2Game:powerCoupledNameAdvanced", "buildAFactory2Game:powerCoupledNameNova"],
      sc = 1e3 * (null !== (Vc = fc.powerMade) && void 0 !== Vc ? Vc : 0) / fc.opMs,
      kx = Math.min(...(null !== (zc = fc.fuels) && void 0 !== zc ? zc : []).map((kk => fm[kk]))) / 1e3,
      mx = Pm["Volt Engine"],
      Gx = 1e3 * (null !== (Ac = mx.powerMade) && void 0 !== Ac ? Ac : 0) / mx.opMs,
      Qx = fm[null !== (yc = null === (Fc = mx.fuels) || void 0 === Fc ? void 0 : Fc[0]) && void 0 !== yc ? yc : ""] / 1e3;

    function hx(kk) {
      let {
        item: mk,
        label: Gk,
        value: Qk,
        note: hk,
        dim: ck
      } = kk;
      return (0, jc.jsxs)("li", {
        className: jh()("Baf2PowerRow", {
          Dim: ck
        }),
        children: [(0, jc.jsx)("span", {
          className: "Baf2PowerRowIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, jc.jsxs)("span", {
          className: "Baf2PowerRowText",
          children: [(0, jc.jsx)("span", {
            className: "Baf2PowerRowLabel",
            children: Gk
          }), hk && (0, jc.jsx)("span", {
            className: "Baf2PowerRowNote",
            children: hk
          })]
        }), (0, jc.jsx)("span", {
          className: "Baf2PowerRowValue",
          children: Qk
        })]
      })
    }

    function cx(kk, mk, Gk, Qk) {
      var hk;
      const ck = void 0 === Qk ? Pm[kk] : function(kk, mk) {
          if (null === mk) return kk;
          let Gk = mm.get(mk);
          return Gk || (Gk = {
            ...kk,
            powerPerOp: km(kk, mk),
            farmMob: mk
          }, mm.set(mk, Gk)), Gk
        }(Pm[kk], Qk),
        xk = mk && ck.couplable ? am(ck, Gk) : ck;
      return 1e3 * (null !== (hk = xk.powerPerOp) && void 0 !== hk ? hk : 0) / xk.opMs
    }

    function xx(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk, Jk;
      let {
        message: dk
      } = kk;
      const {
        t: Zk
      } = (0, Xh.F)(), jk = (kk, mk) => Zk("buildAFactory2Game:powerPerSecond", {
        rate: xc(kk, mk)
      }), [Mk, nk] = dk.baf2PowerGenerators, ek = dk.baf2PowerGeneratorFuel, Xk = dk.baf2PowerSunPanels, Uk = null !== (mk = dk.baf2PowerSunShare) && void 0 !== mk ? mk : 1, gk = dk.baf2PowerVaults, lk = dk.baf2PowerUsers, [pk, qk] = null !== (Gk = dk.baf2PowerEngines) && void 0 !== Gk ? Gk : [0, 0], Ck = null !== (Qk = dk.baf2PowerEngineCells) && void 0 !== Qk ? Qk : 0, Rk = null !== (hk = dk.baf2PowerPads) && void 0 !== hk ? hk : 0, Pk = null !== (ck = dk.baf2PowerCharge) && void 0 !== ck ? ck : 0, [Lk, ik] = null !== (xk = dk.baf2PowerReactors) && void 0 !== xk ? xk : [0, 0], [Ik, Tk] = null !== (Hk = dk.baf2PowerBatteries) && void 0 !== Hk ? Hk : [0, 0];
      let vk = Zk("buildAFactory2Game:powerEngineCells", {
        amount: String(Ck)
      });
      Ck > 0 && qk > 0 && (vk = Zk("buildAFactory2Game:powerEngineCellsTime", {
        amount: String(Ck),
        time: dc(Zk, Ck * Qx / qk)
      }));
      let Sk = Zk("buildAFactory2Game:powerGeneratorFuel", {
        amount: String(ek)
      });
      ek > 0 && nk > 0 && (Sk = Zk("buildAFactory2Game:powerGeneratorFuelTime", {
        amount: String(ek),
        time: dc(Zk, ek * kx / nk)
      }));
      const uk = Mk + pk + Xk + Lk;
      return (0, jc.jsxs)("div", {
        className: "Baf2PowerDetails",
        children: [(0, jc.jsxs)("section", {
          children: [(0, jc.jsxs)("h3", {
            children: [Zk("buildAFactory2Game:powerMaking"), (0, jc.jsx)("span", {
              children: jk(dk.baf2PowerMadePerS, "+")
            })]
          }), (0, jc.jsxs)("ul", {
            children: [0 === uk && (0, jc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Zk("buildAFactory2Game:powerNoMakers")
            }), Mk > 0 && (0, jc.jsx)(hx, {
              item: "Generator",
              label: `${(0,Wh.h)(Zk,"Generator")} \xd7${Mk}`,
              note: `${Zk("buildAFactory2Game:powerRunning",{amount:String(nk)})} \xb7 ${Sk}`,
              value: jk(nk * sc, "+"),
              dim: 0 === nk
            }), pk > 0 && (0, jc.jsx)(hx, {
              item: "Volt Engine",
              label: `${(0,Wh.h)(Zk,"Volt Engine")} \xd7${pk}`,
              note: `${Zk("buildAFactory2Game:powerRunning",{amount:String(qk)})} \xb7 ${vk}`,
              value: jk(qk * Gx, "+"),
              dim: 0 === qk
            }), Xk > 0 && (0, jc.jsx)(hx, {
              item: "Solar Panel",
              label: `${(0,Wh.h)(Zk,"Solar Panel")} \xd7${Xk}`,
              note: Zk(Uk < 1 ? "buildAFactory2Game:powerSunNoteNight" : "buildAFactory2Game:powerSunNote", {
                rate: String(4),
                night: String(2)
              }),
              value: jk(4 * Xk * Uk, "+")
            }), Lk > 0 && (0, jc.jsx)(hx, {
              item: "Reactor Frame",
              label: `${Zk("buildAFactory2Game:powerReactors")} \xd7${Lk}`,
              note: Zk("buildAFactory2Game:powerRunning", {
                amount: String(ik)
              }),
              value: jk(null !== (Jk = dk.baf2PowerReactorPerS) && void 0 !== Jk ? Jk : 0, "+"),
              dim: 0 === ik
            })]
          })]
        }), (0, jc.jsxs)("section", {
          children: [(0, jc.jsxs)("h3", {
            children: [Zk("buildAFactory2Game:powerStorage"), (0, jc.jsx)("span", {
              children: cm(dk.baf2PowerCap)
            })]
          }), (gk > 0 || Ik > 0) && (0, jc.jsxs)("ul", {
            children: [gk > 0 && (0, jc.jsx)(hx, {
              item: "Charge Vault",
              label: `${(0,Wh.h)(Zk,"Charge Vault")} \xd7${gk}`,
              value: `+${cm(8e3*gk)}`
            }), Ik > 0 && (0, jc.jsx)(hx, {
              item: "Battery Cell",
              label: `${Zk("buildAFactory2Game:powerBatteries")} \xd7${Ik}`,
              value: `+${cm(Tk)}`
            })]
          })]
        }), (0, jc.jsxs)("section", {
          children: [(0, jc.jsxs)("h3", {
            children: [Zk("buildAFactory2Game:powerUsing"), (0, jc.jsx)("span", {
              children: jk(dk.baf2PowerUsedPerS, "\u2212")
            })]
          }), (0, jc.jsxs)("ul", {
            children: [0 === lk.length && 0 === Rk && 0 === Pk && (0, jc.jsx)("li", {
              className: "Baf2PowerEmpty",
              children: Zk("buildAFactory2Game:powerNoUsers")
            }), lk.map((kk => {
              let [mk, Gk, Qk, hk, ck = 1, xk] = kk, Hk = Gk ? Zk(rc[ck - 1], {
                name: (0, Wh.h)(Zk, mk)
              }) : (0, Wh.h)(Zk, mk);
              return void 0 !== xk && (Hk = Zk("buildAFactory2Game:powerFarmName", {
                name: Hk,
                mob: Zk(fk(xk))
              })), (0, jc.jsx)(hx, {
                item: mk,
                label: `${Hk} \xd7${Qk}`,
                note: Zk("buildAFactory2Game:powerRunning", {
                  amount: String(hk)
                }),
                value: hk > 0 ? jk(hk * cx(mk, Gk, ck, xk), "\u2212") : Zk("buildAFactory2Game:powerIdle"),
                dim: 0 === hk
              }, `${mk}|${Gk}|${ck}|${xk}`)
            })), Rk > 0 && (0, jc.jsx)(hx, {
              item: "Charging Pad",
              label: `${(0,Wh.h)(Zk,"Charging Pad")} \xd7${Rk}`,
              value: Zk("buildAFactory2Game:powerPadRate", {
                amount: String(60)
              })
            }), Pk > 0 && (0, jc.jsx)(hx, {
              item: "Homestead Core",
              label: Zk("buildAFactory2Game:powerCharge"),
              value: jk(Pk, "\u2212")
            }), dk.baf2PowerStarved > 0 && (0, jc.jsxs)("li", {
              className: "Baf2PowerStarved",
              children: [(0, jc.jsx)(Uh.c, {
                name: "triangle-exclamation"
              }), Zk("buildAFactory2Game:powerStarved", {
                amount: String(dk.baf2PowerStarved)
              })]
            })]
          })]
        })]
      })
    }
    var Hx = Gk(6948),
      Jx = Gk(1913),
      dx = Gk(6615);
    class Zx extends dx.e {}

    function jx(kk, mk) {
      const Gk = () => {
          const Gk = kk.get();
          if (!Gk || !mk) return Gk;
          const [Qk, hk, ck] = Gk.baf2PowerAt;
          return Qk === mk[0] && hk === mk[1] && ck === mk[2] ? Gk : null
        },
        [hk, ck] = (0, Qk.useState)(Gk);
      return (0, Qk.useEffect)((() => (ck(Gk()), kk.subscribe((() => {
        ck(Gk())
      })))), [kk, ...null !== mk && void 0 !== mk ? mk : []]), hk
    }

    function Mx(kk) {
      return {
        stored: kk.baf2PowerStored,
        cap: kk.baf2PowerCap,
        madePerS: kk.baf2PowerMadePerS,
        usedPerS: kk.baf2PowerUsedPerS
      }
    }

    function nx(kk) {
      let {
        stored: mk,
        cap: Gk
      } = kk;
      return (0, jc.jsx)("div", {
        className: "Baf2PowerBar",
        children: (0, jc.jsx)("div", {
          style: {
            width: `${Math.min(100,100*mk/Math.max(1,Gk))}%`
          }
        })
      })
    }

    function ex(kk) {
      let {
        figures: mk,
        labelled: Gk = !1
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = mk.madePerS - mk.usedPerS, {
        text: ck,
        draining: xk
      } = function(kk, mk) {
        let {
          stored: Gk,
          cap: Qk,
          madePerS: hk,
          usedPerS: ck
        } = mk;
        const xk = hk - ck;
        return Gk >= Qk ? {
          text: kk("buildAFactory2Game:powerFull"),
          draining: !1
        } : xk > .05 ? {
          text: kk("buildAFactory2Game:powerFullIn", {
            time: dc(kk, (Qk - Gk) / xk)
          }),
          draining: !1
        } : xk < -.05 ? {
          text: kk("buildAFactory2Game:powerEmptyIn", {
            time: dc(kk, Gk / -xk)
          }),
          draining: !0
        } : {
          text: kk("buildAFactory2Game:powerSteady"),
          draining: !1
        }
      }(Qk, mk);
      return (0, jc.jsxs)("div", {
        className: "Baf2PowerHeadline",
        children: [(0, jc.jsx)(nx, {
          stored: mk.stored,
          cap: mk.cap
        }), (0, jc.jsxs)("div", {
          className: "Baf2PowerNumbers",
          children: [(0, jc.jsx)("span", {
            children: Qk(Gk ? "buildAFactory2Game:powerStoredLabelled" : "buildAFactory2Game:powerStored", {
              stored: cm(mk.stored),
              cap: cm(mk.cap)
            })
          }), (0, jc.jsxs)("span", {
            className: jh()("Baf2PowerNet", {
              Draining: xk
            }),
            children: [Qk("buildAFactory2Game:powerPerSecond", {
              rate: xc(Math.abs(hk), hk < 0 ? "\u2212" : "+")
            }), " \xb7 ", ck]
          })]
        })]
      })
    }

    function Xx(kk) {
      let {
        stored: mk,
        cap: Gk,
        rates: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)();
      return Qk ? (0, jc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jc.jsx)(ex, {
          figures: {
            stored: mk,
            cap: Gk,
            madePerS: Qk[0],
            usedPerS: Qk[1]
          },
          labelled: !0
        })
      }) : (0, jc.jsx)("div", {
        className: "Baf2PowerStrip",
        children: (0, jc.jsxs)("div", {
          className: "Baf2PowerHeadline",
          children: [(0, jc.jsx)(nx, {
            stored: mk,
            cap: Gk
          }), (0, jc.jsx)("div", {
            className: "Baf2PowerNumbers",
            children: (0, jc.jsx)("span", {
              children: hk("buildAFactory2Game:powerStoredLabelled", {
                stored: cm(mk),
                cap: cm(Gk)
              })
            })
          })]
        })
      })
    }

    function Ux(kk) {
      let {
        store: mk,
        close: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = jx(mk);
      return (0, jc.jsx)(Hx.b, {
        close: Gk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2PowerPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2PowerTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2PowerTitle",
                children: Qk("buildAFactory2Game:powerTitle")
              }), (0, jc.jsx)("p", {
                children: Qk("buildAFactory2Game:powerSubtitle")
              })]
            }), (0, jc.jsx)(Jx.g, {
              onClick: Gk
            })]
          }), hk && (0, jc.jsxs)("div", {
            className: "Baf2PowerBody",
            children: [(0, jc.jsx)(ex, {
              figures: Mx(hk)
            }), (0, jc.jsx)(xx, {
              message: hk
            })]
          })]
        })
      })
    }

    function gx(kk) {
      var mk;
      let {
        kind: Gk,
        def: hk,
        am: ck,
        power: xk,
        stored: Hk,
        cap: Jk
      } = kk;
      const {
        t: dk
      } = (0, Xh.F)(), Zk = jx(xk, ck), [jk, Mk] = (0, Qk.useState)(!1);
      return (0, jc.jsxs)("div", {
        className: "Baf2GeneratorPower",
        children: [(0, jc.jsx)(Bc, {
          kind: Gk,
          def: hk,
          input: null,
          tier: null !== (mk = null === Zk || void 0 === Zk ? void 0 : Zk.baf2PowerTier) && void 0 !== mk ? mk : 1
        }), (0, jc.jsx)("div", {
          className: "Baf2PowerCardTitle SmallTextBold",
          children: dk("buildAFactory2Game:powerTitle")
        }), Zk && (0, jc.jsx)(ex, {
          figures: Mx(Zk)
        }), !Zk && (0, jc.jsx)(Xx, {
          stored: Hk,
          cap: Jk,
          rates: null
        }), Zk && (0, jc.jsx)("button", {
          type: "button",
          className: "Baf2PowerDetailsToggle SmallTextBold",
          onClick: () => {
            Mk(!jk)
          },
          "aria-expanded": jk,
          children: dk(jk ? "buildAFactory2Game:powerHideDetails" : "buildAFactory2Game:powerDetails")
        }), Zk && jk && (0, jc.jsx)(xx, {
          message: Zk
        })]
      })
    }
    class lx {
      constructor(kk) {
        this.sendMessageToServer = kk, this.islandEdits = {
          count: 0,
          lastAtMs: -1 / 0
        }
      }
      send(kk, mk) {
        this.sendMessageToServer(kk, mk)
      }
      sendIslandEdit(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
        return this.islandEdits.count += 1, this.islandEdits.lastAtMs = Gk, this.send(kk, mk), this.islandEdits.count
      }
      syncIslandEdits(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const {
          islandEdits: Gk
        } = this, Qk = mk - Gk.lastAtMs < Rh.c;
        Gk.count = Qk ? Math.max(Gk.count, kk) : kk
      }
    }
    const px = (0, Qk.createContext)(null);

    function qx() {
      const kk = (0, Qk.useContext)(px);
      if (!kk) throw new Error("A Build a Factory 2 panel or pane outside Baf2RequestsRoot");
      return kk
    }

    function Cx(kk, mk) {
      return null !== mk && void 0 !== mk ? mk : 1 === kk
    }

    function ox(kk, mk) {
      return kk.every((kk => {
        var Gk;
        let [Qk, , hk] = kk;
        return !Cx(hk, null === (Gk = mk.get(Qk)) || void 0 === Gk ? void 0 : Gk.Sj)
      }))
    }

    function Rx(kk, mk, Gk) {
      if (0 === kk.size) return kk;
      const Qk = new Map(kk);
      for (const [hk, ck] of kk) {
        const kk = mk.find((kk => {
          let [mk] = kk;
          return mk === hk
        }));
        (!kk || ck.Sj === (1 === kk[2]) || ck.atMs < Gk) && Qk.delete(hk)
      }
      return Qk
    }

    function Px(kk) {
      var mk;
      let {
        am: Gk,
        input: hk,
        drops: ck,
        seconds: xk
      } = kk;
      const {
        t: Hk
      } = (0, Xh.F)(), Jk = qx(), [dk, Zk] = (0, Qk.useState)(new Map);
      (0, Qk.useEffect)((() => {
        ck && Zk((kk => Rx(kk, ck, Date.now() - Rh.c)))
      }), [ck]), (0, Qk.useEffect)((() => {
        const kk = function(kk, mk) {
          let Gk = null;
          for (const {
              atMs: Qk
            }
            of kk.values()) Gk = null === Gk ? Qk : Math.min(Gk, Qk);
          return null === Gk ? null : Gk + mk
        }(dk, Rh.c);
        if (null === kk || !ck) return;
        const mk = setTimeout((() => {
          Zk((kk => Rx(kk, ck, Date.now() - Rh.c)))
        }), Math.max(0, kk - Date.now()) + 1);
        return () => {
          clearTimeout(mk)
        }
      }), [dk, ck]);
      const jk = rk(hk),
        Mk = null !== jk && null !== ck && ox(ck, dk),
        nk = function(kk, mk, Gk) {
          return null === kk || null === mk || ox(mk, Gk) ? 0 : Ak[Vk[kk]]
        }(jk, ck, dk);
      return (0, jc.jsxs)(pc, {
        title: Hk("buildAFactory2Game:farmDropsTitle", {
          seconds: xk
        }),
        count: null !== (mk = null === ck || void 0 === ck ? void 0 : ck.length) && void 0 !== mk ? mk : 0,
        children: [nk > 0 && (0, jc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmPower SmallTextLight",
          children: Hk("buildAFactory2Game:farmDropsPower", {
            power: String(nk)
          })
        }), (null === jk || !ck) && (0, jc.jsx)("li", {
          className: "Baf2Recipe SmallTextLight",
          children: Hk("buildAFactory2Game:farmDropsEmpty")
        }), Mk && (0, jc.jsx)("li", {
          className: "Baf2Recipe Baf2FarmWarning SmallTextBold",
          children: Hk("buildAFactory2Game:farmDropsAllVoided")
        }), null !== jk && (null === ck || void 0 === ck ? void 0 : ck.map((kk => {
          var mk;
          let [Qk, hk, ck] = kk;
          const xk = hk < .1 ? "buildAFactory2Game:farmDropRateLow" : "buildAFactory2Game:farmDropRate",
            jk = Cx(ck, null === (mk = dk.get(Qk)) || void 0 === mk ? void 0 : mk.Sj);
          return (0, jc.jsxs)("li", {
            className: jh()("Baf2Recipe Baf2FarmDrop", {
              Voided: !jk
            }),
            children: [(0, jc.jsx)(ec, {
              item: Qk,
              amount: 1
            }), (0, jc.jsx)("span", {
              className: "Baf2RecipeName",
              children: (0, Wh.h)(Hk, Qk)
            }), (0, jc.jsx)("span", {
              className: "Baf2FarmRate",
              children: Hk(xk, {
                amount: String(hk)
              })
            }), (0, jc.jsx)("button", {
              type: "button",
              className: jh()("Baf2FarmToggle SmallTextBold", {
                Kept: jk
              }),
              "aria-pressed": jk,
              onClick: () => {
                Zk(new Map(dk).set(Qk, {
                  Sj: !jk,
                  atMs: Date.now()
                })), Jk.send("baf2FarmVoid", {
                  baf2FarmVoidAt: [Gk[0], Gk[1], Gk[2]],
                  baf2FarmVoidItem: Qk
                })
              },
              children: Hk(jk ? "buildAFactory2Game:farmDropKeep" : "buildAFactory2Game:farmDropVoid")
            })]
          }, Qk)
        })))]
      })
    }
    var Lx;
    const ix = String(null !== (Lx = Pm.Synthesizer.waterPerOp) && void 0 !== Lx ? Lx : 0);

    function Ix(kk) {
      let {
        am: mk,
        taught: Gk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), ck = qx(), [xk, Hk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        null !== xk && Gk === xk && Hk(null)
      }), [xk, Gk]);
      const Jk = null !== xk && void 0 !== xk ? xk : Gk;
      let dk = hk("buildAFactory2Game:synthPick");
      return null !== Jk && (dk = hk("buildAFactory2Game:synthGrows", {
        name: (0, Wh.h)(hk, Jk),
        input: (0, Wh.h)(hk, Xm),
        water: ix
      })), (0, jc.jsxs)("div", {
        className: "Baf2SynthPicker",
        children: [(0, jc.jsx)("div", {
          className: jh()("Baf2SynthHeader SmallTextBold", {
            Untaught: null === Jk
          }),
          children: dk
        }), (0, jc.jsx)("ul", {
          className: "Baf2SynthGrid",
          children: Um.map(((kk, Gk) => {
            const Qk = (0, Wh.h)(hk, kk),
              xk = kk === Jk;
            return (0, jc.jsx)("li", {
              children: (0, jc.jsx)("button", {
                type: "button",
                className: jh()("Baf2SynthTile", {
                  Selected: xk
                }),
                title: Qk,
                "aria-label": Qk,
                "aria-pressed": xk,
                onClick: () => {
                  xk || (Hk(kk), ck.send("baf2Synth", {
                    baf2SynthAt: [mk[0], mk[1], mk[2]],
                    baf2SynthChoice: Gk
                  }))
                },
                children: (0, jc.jsx)(gh.b, {
                  itemName: kk,
                  amount: 0
                })
              })
            }, kk)
          }))
        })]
      })
    }
    const Tx = ["buildAFactory2Game:machineCoupled", "buildAFactory2Game:machineCoupledAdvanced", "buildAFactory2Game:machineCoupledNova"];

    function vx(kk) {
      let {
        kind: mk,
        tier: Gk,
        coupled: Qk,
        level: hk,
        slot: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Jk = hm(im);
      if (!Qk && null !== Gk && Gk < Jk) return (0, jc.jsxs)("div", {
        className: "Baf2UpgradeSocket Locked",
        children: [(0, jc.jsx)("span", {
          className: "Baf2UpgradeLock",
          children: (0, jc.jsx)(Uh.c, {
            name: "lock"
          })
        }), (0, jc.jsx)("div", {
          className: "Baf2UpgradeCaption SmallTextLight",
          children: xk("buildAFactory2Game:upgradeLocked")
        }), (0, jc.jsx)("span", {
          className: "Baf2TierTag",
          children: xk("buildAFactory2Game:tierTag", {
            tier: String(Jk)
          })
        })]
      });
      const dk = function(kk, mk) {
          if (Hk() && "Crusher" !== kk && null !== mk) {
            if (Sx(Tm, mk)) return {
              item: Tm,
              emptyKey: "buildAFactory2Game:upgradeEmptyNova"
            };
            if (Sx(Im, mk)) return {
              item: Im,
              emptyKey: "buildAFactory2Game:upgradeEmptyAdvanced"
            }
          }
          return {
            item: im,
            emptyKey: "buildAFactory2Game:upgradeEmpty"
          }
        }(mk, Gk),
        Zk = xk(Qk ? Tx[hk - 1] : dk.emptyKey),
        jk = null !== Gk ? function(kk, mk, Gk, Qk) {
          if (!Hk() || !Gk || "Crusher" === kk || mk < 10) return null;
          const hk = hm(Tm);
          if (Qk < 3 && hk > 1 && (2 === Qk || mk >= hk)) return {
            tier: hk,
            lockedKey: "buildAFactory2Game:upgradeNovaLocked",
            nextKey: "buildAFactory2Game:upgradeNovaNext"
          };
          const ck = hm(Im);
          if (1 === Qk && ck > 1) return {
            tier: ck,
            lockedKey: "buildAFactory2Game:upgradeAdvancedLocked",
            nextKey: "buildAFactory2Game:upgradeAdvancedNext"
          };
          return null
        }(mk, Gk, Qk, hk) : null;
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2UpgradeSocket", {
          Fitted: Qk
        }),
        children: [(0, jc.jsxs)("div", {
          className: "Baf2UpgradeSlot",
          children: [Qk && ck, !Qk && (0, jc.jsx)("div", {
            className: "Baf2UpgradeGhost",
            children: (0, jc.jsx)(gh.b, {
              itemName: dk.item,
              amount: 0
            })
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2UpgradeText",
          children: [(0, jc.jsx)("div", {
            className: "Baf2UpgradeTitle SmallTextBold",
            children: xk("buildAFactory2Game:upgradeTitle")
          }), (0, jc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: Zk
          }), Qk && hk >= 2 && "Crusher" === mk && (0, jc.jsx)("div", {
            className: "Baf2UpgradeCaption SmallTextLight",
            children: xk("buildAFactory2Game:couplerCrusherHint")
          }), jk && null !== Gk && Gk < jk.tier && (0, jc.jsxs)("div", {
            className: "Baf2UpgradeNext Locked SmallTextLight",
            children: [(0, jc.jsx)("span", {
              className: "Baf2UpgradeLock",
              children: (0, jc.jsx)(Uh.c, {
                name: "lock"
              })
            }), xk(jk.lockedKey), (0, jc.jsx)("span", {
              className: "Baf2TierTag",
              children: xk("buildAFactory2Game:tierTag", {
                tier: String(jk.tier)
              })
            })]
          }), jk && null !== Gk && Gk >= jk.tier && (0, jc.jsx)("div", {
            className: "Baf2UpgradeNext SmallTextLight",
            children: xk(jk.nextKey)
          })]
        })]
      })
    }

    function Sx(kk, mk) {
      const Gk = hm(kk);
      return Gk > 1 && mk >= Gk
    }
    var ux = Gk(9752);
    const Dx = (0, xm.G)(Pm.Condenser, Pm.Condenser.fluidMade),
      ax = .05;
    class wx extends dx.e {}

    function Ex(kk) {
      return xc(kk, "")
    }

    function Yx(kk, mk, Gk) {
      return kk(mk ? "buildAFactory2Game:cryoPerS" : "buildAFactory2Game:waterPerS", {
        rate: Gk
      })
    }

    function Ox(kk, mk, Gk, Qk) {
      return Gk <= ax && Qk <= ax ? null : Qk <= ax || Gk <= ax ? Yx(kk, mk, Qk <= ax ? xc(Gk, "+") : xc(Qk, "\u2212")) : kk(mk ? "buildAFactory2Game:cryoRates" : "buildAFactory2Game:waterRates", {
        made: Ex(Gk),
        used: Ex(Qk)
      })
    }

    function Kx(kk, mk) {
      return Math.min(100, 100 * kk / Math.max(1, mk))
    }

    function bx(kk) {
      let {
        stored: mk,
        cap: Gk,
        netPerS: Qk,
        rates: hk,
        cryo: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Hk = function(kk, mk, Gk, Qk) {
        return Gk <= 0 ? kk("buildAFactory2Game:waterNoStorage") : mk >= Gk ? kk("buildAFactory2Game:powerFull") : Qk > ax ? kk("buildAFactory2Game:powerFullIn", {
          time: dc(kk, (Gk - mk) / Qk)
        }) : Qk < -.05 ? mk <= 0 ? kk("buildAFactory2Game:waterEmpty") : kk("buildAFactory2Game:powerEmptyIn", {
          time: dc(kk, mk / -Qk)
        }) : kk("buildAFactory2Game:powerSteady")
      }(xk, mk, Gk, Qk), Jk = Gk > 0 && mk < Gk && Math.abs(Qk) <= ax, dk = xk(ck ? "buildAFactory2Game:cryoNoFlow" : "buildAFactory2Game:waterNoFlow"), Zk = null !== hk ? `${hk} \xb7 ${Hk}` : Jk ? dk : `${dk} \xb7 ${Hk}`;
      return (0, jc.jsxs)(jc.Fragment, {
        children: [(0, jc.jsx)("div", {
          className: "Baf2WaterBar",
          children: (0, jc.jsx)("div", {
            style: {
              width: `${Kx(mk,Gk)}%`
            }
          })
        }), (0, jc.jsxs)("div", {
          className: "Baf2WaterNumbers",
          children: [(0, jc.jsx)("span", {
            children: Gk > 0 && xk("buildAFactory2Game:powerStored", {
              stored: (0, xm.Q)(mk),
              cap: (0, xm.Q)(Gk)
            })
          }), (0, jc.jsx)("span", {
            className: jh()("Baf2WaterNet", {
              Draining: Qk < -.05
            }),
            children: Zk
          })]
        })]
      })
    }

    function tx(kk) {
      let {
        water: mk,
        at: Gk,
        side: Qk = null
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), ck = qx(), [xk, Hk, Jk] = mk;
      return (0, jc.jsxs)("div", {
        className: "Baf2WaterStrip",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2WaterStripHead",
          children: [(0, jc.jsx)("span", {
            className: "Baf2WaterStripTitle SmallTextBold",
            children: hk(null === Qk ? "buildAFactory2Game:waterTitle" : `buildAFactory2Game:${Qk}`)
          }), (0, jc.jsx)("button", {
            type: "button",
            className: "Baf2WaterStripOpen SmallTextBold",
            onClick: () => {
              ck.send(xm.z, {
                baf2WaterAction: "open",
                baf2WaterOpenAt: [Gk[0], Gk[1], Gk[2]],
                baf2WaterOpenCryo: "cryoOut" === Qk
              })
            },
            children: hk("buildAFactory2Game:waterDetails")
          })]
        }), (0, jc.jsx)(bx, {
          stored: xk,
          cap: Hk,
          netPerS: Jk,
          rates: Yx(hk, "cryoOut" === Qk, xc(Math.abs(Jk), Jk < 0 ? "\u2212" : "+")),
          cryo: "cryoOut" === Qk
        })]
      })
    }

    function Bx(kk, mk) {
      var Gk, Qk, hk;
      const ck = !0 === mk.baf2WaterCryo,
        xk = null !== (Gk = null === (Qk = mk.baf2WaterMakers.find((kk => kk[0] === (ck ? xm.c : "Condenser")))) || void 0 === Qk ? void 0 : Qk[1]) && void 0 !== Gk ? Gk : 0,
        Hk = [],
        Jk = (mk, Gk, Qk) => {
          mk > 0 && Hk.push(kk(1 === mk ? Gk : Qk, {
            count: String(mk)
          }))
        };
      return ck ? Jk(xk, "buildAFactory2Game:cryoMixer", "buildAFactory2Game:cryoMixers") : Jk(xk, "buildAFactory2Game:waterCondenser", "buildAFactory2Game:waterCondensers"), Jk(null !== (hk = mk.baf2WaterPipes) && void 0 !== hk ? hk : 0, "buildAFactory2Game:waterPipe", "buildAFactory2Game:waterPipes"), Jk(mk.baf2WaterTanks, "buildAFactory2Game:waterTank", "buildAFactory2Game:waterTanks"), Hk.join(" \xb7 ")
    }

    function Nx(kk, mk) {
      if (!0 === mk.baf2WaterCryo) return function(kk, mk) {
        const Gk = Pm[xm.c];
        switch (mk.baf2WaterThis) {
          case "pipe":
            return {
              text: kk("buildAFactory2Game:cryoThisPipe"), bad: !1
            };
          case "condenserFull":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerFull"), bad: !1
            };
          case "condenserNoPower":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoPower"), bad: !0
            };
          case "condenserNoOutlet":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoOutlet"), bad: !0
            };
          case "mixerNoInput":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoInput"), bad: !0
            };
          case "mixerBadInput":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerBadInput"), bad: !0
            };
          case "mixerNoWater":
            return {
              text: kk("buildAFactory2Game:cryoThisMixerNoWater"), bad: !0
            };
          case "condenser": {
            var Qk;
            const [hk, ck] = null !== (Qk = mk.baf2WaterThisRates) && void 0 !== Qk ? Qk : [(0, xm.G)(Gk, Gk.cryoMade), (0, xm.G)(Gk, Gk.powerPerOp)];
            return !0 === mk.baf2WaterDriven ? {
              text: kk("buildAFactory2Game:cryoThisMixerDriven", {
                rate: Ex(hk)
              }),
              bad: !1
            } : {
              text: kk("buildAFactory2Game:cryoThisMixer", {
                rate: Ex(hk),
                power: Ex(ck)
              }),
              bad: !1
            }
          }
          default:
            return {
              text: kk("buildAFactory2Game:cryoThisUser"), bad: !1
            }
        }
      }(kk, mk);
      const Gk = !0 === mk.baf2WaterDriven,
        Qk = Pm.Condenser;
      switch (mk.baf2WaterThis) {
        case "pipe":
          return {
            text: kk("buildAFactory2Game:waterThisPipe"), bad: !1
          };
        case "condenserFull":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserFull"), bad: !1
          };
        case "condenserNoPower":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserNoPower"), bad: !0
          };
        case "condenserNoOutlet":
          return {
            text: kk("buildAFactory2Game:waterThisCondenserNoOutlet"), bad: !0
          };
        case "tank":
          return {
            text: kk("buildAFactory2Game:waterThisTank", {
              tank: (0, xm.Q)(xm.q),
              cap: (0, xm.Q)(mk.baf2WaterCap)
            }), bad: !1
          };
        case "condenser": {
          var hk;
          const [ck, xk] = null !== (hk = mk.baf2WaterThisRates) && void 0 !== hk ? hk : [Dx, (0, xm.G)(Qk, Qk.powerPerOp)];
          return Gk ? {
            text: kk("buildAFactory2Game:waterThisCondenserDriven", {
              rate: Ex(ck)
            }),
            bad: !1
          } : {
            text: kk("buildAFactory2Game:waterThisCondenser", {
              rate: Ex(ck),
              power: Ex(xk)
            }),
            bad: !1
          }
        }
        default:
          return {
            text: kk("buildAFactory2Game:waterThisUser"), bad: !1
          }
      }
    }

    function Wx(kk, mk) {
      const Gk = mk.baf2WaterMakers.some((kk => !0 === kk[5]));
      if (!0 === mk.baf2WaterCryo) {
        const Qk = mk.baf2WaterUsedPerS - mk.baf2WaterMadePerS,
          hk = Gk || Qk <= ax ? 0 : (0, xm.C)(Qk);
        return 0 === hk ? null : hk > 1 ? kk("buildAFactory2Game:cryoNextMixers", {
          mixers: String(hk)
        }) : kk("buildAFactory2Game:cryoNextOne")
      }
      const Qk = Gk ? null : function(kk, mk) {
        const Gk = mk - kk;
        return Gk <= ax ? null : Math.ceil(Gk / Dx)
      }(mk.baf2WaterMadePerS, mk.baf2WaterUsedPerS);
      return null === Qk ? null : Qk > 1 ? kk("buildAFactory2Game:waterNextCondensers", {
        condensers: String(Qk)
      }) : kk("buildAFactory2Game:waterNextOne")
    }

    function Vx(kk) {
      let {
        item: mk,
        label: Gk,
        note: Qk,
        value: hk,
        dim: ck,
        bad: xk
      } = kk;
      return (0, jc.jsxs)("li", {
        className: jh()("Baf2WaterRow", {
          Dim: ck,
          Bad: xk
        }),
        children: [(0, jc.jsx)("span", {
          className: "Baf2WaterRowIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, jc.jsxs)("span", {
          className: "Baf2WaterRowText",
          children: [(0, jc.jsx)("span", {
            className: "Baf2WaterRowLabel",
            children: Gk
          }), Qk && (0, jc.jsx)("span", {
            className: "Baf2WaterRowNote",
            children: Qk
          })]
        }), (0, jc.jsx)("span", {
          className: "Baf2WaterRowValue",
          children: hk
        })]
      })
    }

    function zx(kk) {
      return ux.f[kk] ? kk : "Reactor Port"
    }

    function Ax(kk) {
      let {
        message: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), Qk = !0 === mk.baf2WaterCryo, hk = (kk, mk) => Yx(Gk, Qk, xc(kk, mk));
      return (0, jc.jsxs)("div", {
        className: "Baf2WaterLists",
        children: [(0, jc.jsxs)("section", {
          children: [(0, jc.jsxs)("h3", {
            children: [Gk("buildAFactory2Game:waterMakes"), (0, jc.jsx)("span", {
              children: hk(mk.baf2WaterMadePerS, "+")
            })]
          }), (0, jc.jsxs)("ul", {
            children: [0 === mk.baf2WaterMakers.length && (0, jc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Gk(Qk ? "buildAFactory2Game:cryoNoMakers" : "buildAFactory2Game:waterNoMakers")
            }), mk.baf2WaterMakers.map((kk => {
              let [mk, Qk, ck, xk, Hk, Jk] = kk;
              const dk = Gk("buildAFactory2Game:powerRunning", {
                amount: String(ck)
              });
              let Zk = Hk > 0 ? Gk("buildAFactory2Game:waterMakerPower", {
                running: dk,
                power: Ex(Hk)
              }) : dk;
              return Jk && (Zk = Gk(0 === ck && xk <= 0 ? "buildAFactory2Game:waterMakerNoPower" : "buildAFactory2Game:waterMakerShort")), (0, jc.jsx)(Vx, {
                item: mk,
                label: `${(0,Wh.h)(Gk,mk)} \xd7${Qk}`,
                note: Zk,
                value: ck > 0 || Jk && xk > 0 ? hk(xk, "+") : Gk("buildAFactory2Game:powerIdle"),
                dim: 0 === ck && !Jk,
                bad: Jk
              }, mk)
            }))]
          })]
        }), (0, jc.jsxs)("section", {
          children: [(0, jc.jsxs)("h3", {
            children: [Gk("buildAFactory2Game:waterUses"), (0, jc.jsx)("span", {
              children: hk(mk.baf2WaterUsedPerS, "\u2212")
            })]
          }), (0, jc.jsxs)("ul", {
            children: [0 === mk.baf2WaterUsers.length && (0, jc.jsx)("li", {
              className: "Baf2WaterEmpty",
              children: Gk(Qk ? "buildAFactory2Game:cryoNoUsers" : "buildAFactory2Game:waterNoUsers")
            }), mk.baf2WaterUsers.map((kk => {
              let [mk, Qk, ck, xk] = kk;
              const Hk = ux.f[mk] ? (0, Wh.h)(Gk, mk) : mk;
              return (0, jc.jsx)(Vx, {
                item: zx(mk),
                label: Qk > 1 ? `${Hk} \xd7${Qk}` : Hk,
                note: xk ? Gk("buildAFactory2Game:waterPortFirst") : void 0,
                value: ck > 0 ? hk(ck, "\u2212") : Gk("buildAFactory2Game:powerIdle"),
                dim: 0 === ck
              }, mk)
            }))]
          })]
        })]
      })
    }

    function yx(kk) {
      var mk, Gk, Qk, hk, ck;
      let {
        store: xk,
        close: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Xh.F)(), dk = (0, dx.i)(xk), Zk = null !== (mk = null === dk || void 0 === dk ? void 0 : dk.baf2WaterStored) && void 0 !== mk ? mk : 0, jk = null !== (Gk = null === dk || void 0 === dk ? void 0 : dk.baf2WaterCap) && void 0 !== Gk ? Gk : 0, Mk = null !== (Qk = null === dk || void 0 === dk ? void 0 : dk.baf2WaterMadePerS) && void 0 !== Qk ? Qk : 0, nk = null !== (hk = null === dk || void 0 === dk ? void 0 : dk.baf2WaterUsedPerS) && void 0 !== hk ? hk : 0, ek = null !== (ck = null === dk || void 0 === dk ? void 0 : dk.baf2WaterNetPerS) && void 0 !== ck ? ck : Mk - nk, Xk = dk && Nx(Jk, dk), Uk = dk && Wx(Jk, dk), gk = !0 === (null === dk || void 0 === dk ? void 0 : dk.baf2WaterCryo);
      return (0, jc.jsx)(Hx.b, {
        close: Hk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2WaterPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2WaterTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              className: "Baf2WaterTitle",
              children: [null !== dk && jk <= 0 ? (0, jc.jsx)("span", {
                className: "Baf2TankIcon NoTank"
              }) : (0, jc.jsx)("span", {
                className: "Baf2TankIcon",
                children: (0, jc.jsx)(gh.b, {
                  itemName: gk ? xG.h : xm.j,
                  amount: 0
                })
              }), (0, jc.jsxs)("div", {
                children: [(0, jc.jsx)("h2", {
                  id: "baf2WaterTitle",
                  children: Jk(gk ? "buildAFactory2Game:cryoTitle" : "buildAFactory2Game:waterTitle")
                }), dk && (0, jc.jsx)("p", {
                  children: Bx(Jk, dk)
                })]
              })]
            }), (0, jc.jsx)(Jx.g, {
              onClick: Hk
            })]
          }), dk && Xk && (0, jc.jsxs)("div", {
            className: "Baf2WaterBody",
            children: [(0, jc.jsx)("div", {
              className: "Baf2WaterHead",
              children: (0, jc.jsx)(bx, {
                stored: Zk,
                cap: jk,
                netPerS: ek,
                cryo: gk,
                rates: Ox(Jk, gk, Mk, nk)
              })
            }), (0, jc.jsx)("div", {
              className: jh()("Baf2WaterThis", {
                Bad: Xk.bad
              }),
              children: Xk.text
            }), dk.baf2WaterDriven && (0, jc.jsxs)("div", {
              className: "Baf2WaterDriven",
              children: [(0, jc.jsx)(Uh.c, {
                name: "bolt"
              }), Jk(gk ? "buildAFactory2Game:cryoDriven" : "buildAFactory2Game:waterDriven")]
            }), Uk && (0, jc.jsx)("p", {
              className: "Baf2WaterNext",
              children: Uk
            }), (0, jc.jsx)(Ax, {
              message: dk
            })]
          })]
        })
      })
    }

    function Fx(kk) {
      let {
        requests: mk,
        children: Gk
      } = kk;
      return (0, jc.jsx)(px.Provider, {
        value: mk,
        children: (0, jc.jsx)("div", {
          style: {
            display: "contents"
          },
          onKeyDownCapture: kk => {
            kk.repeat && "Enter" === kk.key && (kk.preventDefault(), kk.stopPropagation())
          },
          children: Gk
        })
      })
    }
    class fx {
      constructor() {
        this.pos = null, this.view = null, this.updates = 0, this.listeners = new Set
      }
      set(kk, mk) {
        const Gk = this.get(kk);
        Gk && null === mk.opLeftMs && null === mk.fuelLeftMs && mk.status === Gk.status ? mk = {
          ...mk,
          opLeftMs: Gk.opLeftMs,
          fuelLeftMs: Gk.fuelLeftMs,
          burning: Gk.burning
        } : this.updates++, this.pos = kk, this.view = mk;
        for (const Qk of this.listeners) Qk()
      }
      get(kk) {
        return null !== this.pos && this.pos[0] === kk[0] && this.pos[1] === kk[1] && this.pos[2] === kk[2] ? this.view : null
      }
      forget(kk) {
        null !== this.get(kk) && (this.pos = null, this.view = null)
      }
      get updateCount() {
        return this.updates
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function rx(kk, mk, Gk, Qk) {
      return "noFuel" === mk && Qk && !Fm(Pm[kk]) ? "buildAFactory2Game:machineStatus_noFuelLine" : "outputFull" === mk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.coreFull) ? "buildAFactory2Game:machineStatus_outputFullCore" : "noWater" === mk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.waterUnpowered) ? "buildAFactory2Game:machineStatus_noWaterPower" : "noPower" === mk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.powerShort) ? "buildAFactory2Game:machineStatus_noPowerShort" : "noPower" === mk && !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.powerWait) ? "buildAFactory2Game:machineStatus_noPowerWait" : sx(mk, Gk) ? "buildAFactory2Game:machineStatus_noInputShort" : function(kk, mk) {
        const Gk = Pm[kk];
        if ("noFuel" === mk && void 0 !== Gk.fuels) return Fm(Gk) ? "buildAFactory2Game:machineStatus_noFuelCell" : "buildAFactory2Game:machineStatus_noFuelCoal";
        if (Gk.mobFarm && ("noInput" === mk || "badInput" === mk)) return `buildAFactory2Game:machineStatus_${mk}MobFarm`;
        if ("outputFull" === mk && (void 0 !== Gk.table || Gk.recycles)) return "buildAFactory2Game:machineStatus_outputFullSkyTap";
        if ("notTaught" === mk && Om(Gk)) return "buildAFactory2Game:machineStatus_notTaughtSynth";
        if (void 0 !== Gk.cryoMade && ("noInput" === mk || "noOutlet" === mk || "fluidFull" === mk)) return `buildAFactory2Game:machineStatus_${mk}Mixer`;
        return `buildAFactory2Game:machineStatus_${mk}`
      }(kk, mk)
    }

    function sx(kk, mk) {
      return "noInput" === kk && null !== mk && void 0 !== mk && mk.input && mk.inputShort ? {
        input: mk.input,
        short: mk.inputShort
      } : null
    }

    function kH(kk) {
      return Mh(kk) ? "buildAFactory2Game:machineInputFertiliser" : void 0 !== kk.cryoMade ? "buildAFactory2Game:machineInputBiomass" : "buildAFactory2Game:machineInput"
    }

    function mH(kk) {
      const mk = (0, Nk.dd)(kk);
      return `Baf2Pane Baf2Pane${mk.charAt(0).toUpperCase()}${mk.slice(1)}`
    }

    function GH(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)((() => kk.get(mk)));
      return (0, Qk.useEffect)((() => {
        hk(kk.get(mk));
        const Gk = kk.subscribe((() => {
          hk(kk.get(mk))
        }));
        return () => {
          Gk(), kk.forget(mk)
        }
      }), [kk, ...mk]), Gk
    }

    function QH(kk, mk, Gk, Qk) {
      const hk = Pm[kk],
        ck = mk && hk.couplable ? am(hk, Gk) : hk,
        xk = null !== Qk && zm(ck) ? function(kk, mk) {
          var Gk;
          return null !== (Gk = null !== mk && zm(kk) ? sm[mk] : void 0) && void 0 !== Gk ? Gk : kk.opMs
        }(ck, kG(Qk)) : ck.opMs;
      return xk === ck.opMs ? ck : {
        ...ck,
        opMs: xk
      }
    }

    function hH(kk) {
      let {
        running: mk,
        opMs: Gk,
        opLeftMs: Qk,
        updateCount: hk
      } = kk;
      return (0, jc.jsx)("div", {
        className: jh()("Baf2MachineProgress", {
          Running: mk
        }),
        children: (0, jc.jsx)("div", {
          className: "Baf2MachineProgressFill",
          style: {
            animationDuration: Gk / 1e3 + "s",
            animationDelay: null === Qk ? void 0 : (Qk - Gk) / 1e3 + "s"
          }
        }, hk)
      })
    }

    function cH(kk) {
      let {
        running: mk,
        leftMs: Gk,
        periodMs: Qk,
        updateCount: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), xk = Math.min(Math.max(null !== Gk && void 0 !== Gk ? Gk : 0, 0), Qk), Hk = mk && xk > 0, Jk = ck("buildAFactory2Game:machineBarFuel");
      return (0, jc.jsx)("div", {
        className: jh()("Baf2FuelBurn", {
          Draining: Hk
        }),
        role: "img",
        title: Jk,
        "aria-label": Jk,
        children: (0, jc.jsx)("div", {
          className: "Baf2FuelBurnFill",
          style: Hk ? {
            animationDuration: Qk / 1e3 + "s",
            animationDelay: (xk - Qk) / 1e3 + "s"
          } : {
            transform: `scaleY(${xk/Qk})`
          }
        }, hk)
      })
    }

    function xH(kk, mk, Gk) {
      let [Qk, hk] = Gk;
      const ck = 1 !== Qk ? eh(mk) : null;
      return {
        amount: Qk,
        have: hk,
        item: kk(ck || (0, Wh.d)(mk))
      }
    }

    function HH(kk) {
      return zm(kk) ? "buildAFactory2Game:machineBarMining" : Am(kk) ? "buildAFactory2Game:machineBarCutting" : void 0 !== kk.powerMade ? "buildAFactory2Game:machineBarPower" : "buildAFactory2Game:machineBarMaking"
    }

    function JH(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk, nk, ek, Xk, Uk, gk, lk, pk;
      let {
        kind: qk,
        am: Ck,
        store: Rk,
        power: Pk,
        renderSlot: Lk
      } = kk;
      const {
        t: ik
      } = (0, Xh.F)(), Ik = GH(Rk, Ck), Tk = Pm[qk], vk = null !== (mk = null === Ik || void 0 === Ik ? void 0 : Ik.coupled) && void 0 !== mk && mk, Sk = null !== (Gk = null === Ik || void 0 === Ik ? void 0 : Ik.couplerLevel) && void 0 !== Gk ? Gk : 1, uk = QH(qk, vk, Sk, null !== (Qk = null === Ik || void 0 === Ik || null === (hk = Ik.dug) || void 0 === hk ? void 0 : hk.item) && void 0 !== Qk ? Qk : null), Dk = null !== (ck = null === Ik || void 0 === Ik ? void 0 : Ik.status) && void 0 !== ck ? ck : null, ak = null !== (xk = null === Ik || void 0 === Ik ? void 0 : Ik.power) && void 0 !== xk ? xk : null, wk = null !== (Hk = null === Ik || void 0 === Ik ? void 0 : Ik.opLeftMs) && void 0 !== Hk ? Hk : null, Ek = null !== (Jk = null === Ik || void 0 === Ik ? void 0 : Ik.dug) && void 0 !== Jk ? Jk : null, Yk = null !== Ek && zm(Tk) ? sm[null !== (dk = kG(Ek.item)) && void 0 !== dk ? dk : ""] : void 0, Ok = void 0 === Yk ? null : 6e4 / Yk, Kk = null !== (Zk = null === Ik || void 0 === Ik ? void 0 : Ik.powerCap) && void 0 !== Zk ? Zk : 4e3, bk = null !== (jk = null === Ik || void 0 === Ik ? void 0 : Ik.tier) && void 0 !== jk ? jk : null, tk = void 0 !== uk.powerMade, Bk = null !== Tk.fuelSlot ? Lk(Tk.fuelSlot) : null, Nk = Dm(Tk), Wk = !vk && !0 === (null === Ik || void 0 === Ik ? void 0 : Ik.fuelFed), Vk = !vk && !0 === (null === Ik || void 0 === Ik ? void 0 : Ik.fuelFeeds), zk = null !== Tk.fuelSlot && !vk, Ak = null !== (Mk = null === Ik || void 0 === Ik ? void 0 : Ik.fuelLeftMs) && void 0 !== Mk ? Mk : null, yk = function(kk, mk, Gk) {
        var Qk;
        const hk = null === mk ? void 0 : fm[mk];
        return Math.max(null !== (Qk = null !== hk && void 0 !== hk ? hk : Gk) && void 0 !== Qk ? Qk : 0, kk.opMs)
      }(uk, null !== (nk = null === Ik || void 0 === Ik ? void 0 : Ik.burning) && void 0 !== nk ? nk : null, Ak), Fk = null !== (ek = null === Ik || void 0 === Ik ? void 0 : Ik.fuelKeep) && void 0 !== ek ? ek : null, fk = null === Dk ? null : rx(qk, Dk, Ik, Wk), rk = null === Dk ? null : sx(Dk, Ik);
      return (0, jc.jsxs)("div", {
        className: "Baf2MachinePane",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: ik((0, Wh.d)(qk))
          }), Ek && (0, jc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [ik("Tree Cutter" === qk ? "buildAFactory2Game:machineCutting" : "buildAFactory2Game:machineDigging"), (0, jc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jc.jsx)(gh.b, {
                itemName: Ek.item,
                amount: 0
              })
            }), (0, jc.jsx)(lh.d, {
              text: Ek.name
            })]
          }), null !== Ok && (0, jc.jsx)("div", {
            className: "Baf2MachineDugNote SmallTextLight",
            children: ik("buildAFactory2Game:machineDigsFixed", {
              perMin: String(Ok)
            })
          }), (null === Ik || void 0 === Ik ? void 0 : Ik.field) && (0, jc.jsxs)("div", {
            className: "Baf2MachineDug SmallTextBold",
            children: [(0, jc.jsx)("span", {
              className: "Baf2MachineDugIcon",
              children: (0, jc.jsx)(gh.b, {
                itemName: "Wheat",
                amount: 0
              })
            }), ik("buildAFactory2Game:machineField", {
              planted: String(Ik.field[0]),
              ripe: String(Ik.field[1])
            })]
          }), (0, jc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jc.jsxs)("div", {
              className: jh()("Baf2MachineColumn", {
                Baf2Burns: zk
              }),
              children: [null !== uk.inputSlot && (0, jc.jsxs)("div", {
                className: "Baf2MachineSlot",
                children: [(0, jc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ik(kH(uk))
                }), Lk(uk.inputSlot)]
              }), null !== Tk.fuelSlot && !vk && (0, jc.jsxs)("div", {
                className: jh()("Baf2MachineSlot", {
                  Baf2FuelFed: Wk
                }),
                children: [(0, jc.jsxs)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: [Wk && (0, jc.jsx)(Uh.c, {
                    name: "fire"
                  }), ik("buildAFactory2Game:machineFuel")]
                }), (0, jc.jsxs)("div", {
                  className: "Baf2FuelSlot",
                  children: [(0, jc.jsx)(cH, {
                    running: "running" === Dk,
                    leftMs: Ak,
                    periodMs: yk,
                    updateCount: Rk.updateCount
                  }), Bk]
                })]
              }), null !== Tk.fuelSlot && vk && (0, jc.jsxs)("div", {
                className: "Baf2MachineSlot Baf2FuelNotNeeded",
                children: [(0, jc.jsx)("div", {
                  className: "Baf2MachineLabel SmallTextLight",
                  children: ik("buildAFactory2Game:machineFuel")
                }), (0, jc.jsx)("div", {
                  className: "Baf2FuelNotNeededBox",
                  role: "img",
                  title: ik("buildAFactory2Game:upgradeFuelNotNeeded"),
                  "aria-label": ik("buildAFactory2Game:upgradeFuelNotNeeded"),
                  children: (0, jc.jsx)(Uh.c, {
                    name: "bolt"
                  })
                })]
              })]
            }), (0, jc.jsxs)("div", {
              className: "Baf2MachineMeter",
              children: [(0, jc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ik(HH(uk))
              }), (0, jc.jsx)(hH, {
                running: "running" === Dk,
                opMs: uk.opMs,
                opLeftMs: wk,
                updateCount: Rk.updateCount
              })]
            }), uk.outputSlots.length > 0 && (0, jc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: ik("buildAFactory2Game:machineOutput")
              }), (0, jc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: uk.outputSlots.map((kk => (0, jc.jsx)("div", {
                  children: Lk(kk)
                }, kk)))
              })]
            }), null !== ak && tk && (0, jc.jsx)("div", {
              className: "Baf2MachinePowerStore",
              children: (0, jc.jsx)("div", {
                style: {
                  height: 100 * ak / Kk + "%"
                }
              })
            })]
          }), zk && null !== Fk && (0, jc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jc.jsx)(Uh.c, {
              name: "arrows-rotate"
            }), ik(Am(uk) ? "buildAFactory2Game:machineFuelKeepCut" : "buildAFactory2Game:machineFuelKeepDig", {
              amount: String(Fk)
            })]
          }), (Wk || Vk) && (0, jc.jsxs)("div", {
            className: "Baf2FuelLine SmallTextLight",
            children: [(0, jc.jsx)(Uh.c, {
              name: "fire"
            }), ik(Wk ? "buildAFactory2Game:machineFuelFed" : "buildAFactory2Game:machineFuelFeeds")]
          }), Tk.couplable && (0, jc.jsx)(vx, {
            kind: qk,
            tier: bk,
            coupled: vk,
            level: Sk,
            slot: Nk === Tk.fuelSlot ? Bk : null !== Nk ? Lk(Nk) : null
          }), null !== ak && !tk && !0 === (null === Ik || void 0 === Ik ? void 0 : Ik.reactorPowered) && (0, jc.jsx)("div", {
            className: "Baf2PowerStrip SmallTextBold",
            children: ik("buildAFactory2Game:machineReactorPowered")
          }), null !== ak && !tk && !0 !== (null === Ik || void 0 === Ik ? void 0 : Ik.reactorPowered) && (0, jc.jsx)(Xx, {
            stored: ak,
            cap: Kk,
            rates: null !== (Xk = null === Ik || void 0 === Ik ? void 0 : Ik.powerRates) && void 0 !== Xk ? Xk : null
          }), (null === Ik || void 0 === Ik ? void 0 : Ik.water) && (0, jc.jsx)(tx, {
            water: Ik.water,
            at: Ck,
            side: Ik.cryo ? "waterIn" : null
          }), (null === Ik || void 0 === Ik ? void 0 : Ik.cryo) && (0, jc.jsx)(tx, {
            water: Ik.cryo,
            at: Ck,
            side: "cryoOut"
          }), null !== Ik && void 0 !== Ik && Ik.inertCoupler ? (0, jc.jsx)("div", {
            className: "Baf2MachineStatus Stalled SmallTextBold",
            children: ik("buildAFactory2Game:machineStatus_couplerOff", {
              item: (0, Wh.h)(ik, Ik.inertCoupler)
            })
          }) : null !== fk && (0, jc.jsx)("div", {
            className: jh()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== Dk
            }),
            children: ik(fk, rk ? xH(ik, rk.input, rk.short) : void 0)
          })]
        }), (0, jc.jsxs)("div", {
          className: jh()("Baf2MachineSide", {
            Baf2SynthSide: Om(Tk)
          }),
          children: [Om(Tk) && (0, jc.jsx)(Ix, {
            am: Ck,
            taught: null !== (Uk = null === Ik || void 0 === Ik ? void 0 : Ik.taught) && void 0 !== Uk ? Uk : null
          }, Ck.join(",")), tk && (0, jc.jsx)(gx, {
            kind: qk,
            def: uk,
            am: Ck,
            power: Pk,
            stored: null !== ak && void 0 !== ak ? ak : 0,
            cap: Kk
          }), sk(Tk) && (0, jc.jsx)(Px, {
            am: Ck,
            input: null !== (gk = null === Ik || void 0 === Ik ? void 0 : Ik.input) && void 0 !== gk ? gk : null,
            drops: null !== (lk = null === Ik || void 0 === Ik ? void 0 : Ik.farm) && void 0 !== lk ? lk : null,
            seconds: String(uk.opMs / 1e3)
          }), !tk && !sk(Tk) && !Om(Tk) && (0, jc.jsx)(Bc, {
            kind: qk,
            def: uk,
            input: null !== (pk = null === Ik || void 0 === Ik ? void 0 : Ik.input) && void 0 !== pk ? pk : null,
            tier: null !== bk && void 0 !== bk ? bk : 1,
            noSeeds: !0 === (null === Ik || void 0 === Ik ? void 0 : Ik.noSeeds),
            doubleRelay: !0 === (null === Ik || void 0 === Ik ? void 0 : Ik.doubleRelay)
          })]
        })]
      })
    }

    function dH(kk, mk, Gk, Qk) {
      var hk;
      const ck = Pm[kk],
        xk = [ck.inputSlot, ck.fuelSlot, ...null !== (hk = ck.inputSlots) && void 0 !== hk ? hk : []].filter((kk => null !== kk));
      return {
        render: hk => {
          let {
            am: ck,
            renderSlot: xk
          } = hk;
          return (0, jc.jsx)(Fx, {
            requests: Qk,
            children: (0, jc.jsx)(JH, {
              kind: kk,
              am: ck,
              store: mk,
              power: Gk,
              renderSlot: xk
            })
          })
        },
        quickMoveRange: xk.length > 0 ? [Math.min(...xk), Math.max(...xk) + 1] : [0, 0],
        className: mH(kk)
      }
    }
    const ZH = "Assembler";

    function jH(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk;
      let {
        am: Zk,
        store: jk,
        renderSlot: Mk
      } = kk;
      const {
        t: nk
      } = (0, Xh.F)(), ek = GH(jk, Zk), Xk = null !== (mk = null === ek || void 0 === ek ? void 0 : ek.tier) && void 0 !== mk ? mk : 1, Uk = null !== (Gk = null === ek || void 0 === ek ? void 0 : ek.taught) && void 0 !== Gk ? Gk : null, gk = Bm(ZH, {
        coupled: !1,
        taught: Uk
      }), lk = null !== (Qk = gk.bench) && void 0 !== Qk ? Qk : null, pk = null !== (hk = null === ek || void 0 === ek ? void 0 : ek.status) && void 0 !== hk ? hk : null, qk = null !== (ck = null === ek || void 0 === ek ? void 0 : ek.power) && void 0 !== ck ? ck : null, Ck = null !== (xk = null === ek || void 0 === ek ? void 0 : ek.powerCap) && void 0 !== xk ? xk : 4e3;
      return (0, jc.jsxs)("div", {
        className: "Baf2MachinePane Baf2BenchPane",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2MachineMain",
          children: [(0, jc.jsx)("div", {
            className: "InvenLeftSideHeader SmallTextBold",
            children: nk((0, Wh.d)(ZH))
          }), lk && (0, jc.jsxs)("div", {
            className: "Baf2BenchMakes SmallTextBold",
            children: [nk("buildAFactory2Game:benchMakes"), (0, jc.jsx)("span", {
              className: "Baf2BenchMakesIcon",
              children: (0, jc.jsx)(gh.b, {
                itemName: lk.output,
                amount: 0
              })
            }), (null === ek || void 0 === ek ? void 0 : ek.taughtName) && (0, jc.jsx)(lh.d, {
              text: ek.taughtName
            }), lk.outputAmount > 1 && (0, jc.jsxs)("span", {
              children: ["\xd7", lk.outputAmount]
            })]
          }), !lk && (0, jc.jsx)("div", {
            className: "Baf2BenchMakes Untaught SmallTextBold",
            children: nk("buildAFactory2Game:benchTeachHint")
          }), (0, jc.jsxs)("div", {
            className: "Baf2MachineRow",
            children: [(0, jc.jsx)("div", {
              className: "Baf2BenchInputs",
              children: (null !== (Hk = gk.inputSlots) && void 0 !== Hk ? Hk : []).map(((kk, mk) => {
                const Gk = null === lk || void 0 === lk ? void 0 : lk.inputs[mk];
                return (0, jc.jsxs)("div", {
                  className: jh()("Baf2BenchInput", {
                    Spare: !Gk
                  }),
                  children: [(0, jc.jsxs)("div", {
                    className: "Baf2BenchSlot",
                    children: [Mk(kk), Gk && (0, jc.jsx)("div", {
                      className: "Baf2BenchGhost",
                      children: (0, jc.jsx)(gh.b, {
                        itemName: Gk.item,
                        amount: 0
                      })
                    })]
                  }), (0, jc.jsx)("div", {
                    className: "Baf2BenchNeed SmallTextLight",
                    children: Gk ? `\xd7${Gk.amount}` : "\xa0"
                  })]
                }, kk)
              }))
            }), (0, jc.jsx)(hH, {
              running: "running" === pk,
              opMs: gk.opMs,
              opLeftMs: null !== (Jk = null === ek || void 0 === ek ? void 0 : ek.opLeftMs) && void 0 !== Jk ? Jk : null,
              updateCount: jk.updateCount
            }), (0, jc.jsxs)("div", {
              className: "Baf2MachineColumn",
              children: [(0, jc.jsx)("div", {
                className: "Baf2MachineLabel SmallTextLight",
                children: nk("buildAFactory2Game:machineOutput")
              }), (0, jc.jsx)("div", {
                className: "Baf2MachineOutputs",
                children: gk.outputSlots.map((kk => (0, jc.jsx)("div", {
                  children: Mk(kk)
                }, kk)))
              })]
            })]
          }), null !== qk && (0, jc.jsx)(Xx, {
            stored: qk,
            cap: Ck,
            rates: null !== (dk = null === ek || void 0 === ek ? void 0 : ek.powerRates) && void 0 !== dk ? dk : null
          }), null !== pk && (0, jc.jsx)("div", {
            className: jh()("Baf2MachineStatus SmallTextBold", {
              Stalled: "running" !== pk
            }),
            children: nk(rx(ZH, pk, ek, !1))
          }), lk && lk.inputs.length > 1 && (0, jc.jsx)("div", {
            className: "Baf2BenchTip SmallTextLight",
            children: nk("buildAFactory2Game:benchOneBeltEach")
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2MachineSide",
          children: [(0, jc.jsx)(Wc, {
            taught: Uk,
            tier: Xk
          }), lk && (0, jc.jsx)("div", {
            className: "Baf2BenchTeachTip SmallTextLight",
            children: nk("buildAFactory2Game:benchTeachHint")
          })]
        })]
      })
    }

    function MH(kk) {
      var mk;
      const Gk = null !== (mk = Pm[ZH].inputSlots) && void 0 !== mk ? mk : [];
      return {
        render: mk => {
          let {
            am: Gk,
            renderSlot: Qk
          } = mk;
          return (0, jc.jsx)(jH, {
            am: Gk,
            store: kk,
            renderSlot: Qk
          })
        },
        quickMoveRange: [Math.min(...Gk), Math.max(...Gk) + 1],
        className: mH(ZH)
      }
    }
    var nH = Gk(110),
      eH = Gk(1355),
      XH = Gk(3922);
    const UH = 600,
      gH = .5,
      lH = 4,
      pH = 1200,
      qH = 140,
      CH = 100,
      oH = 32,
      RH = 16,
      PH = 100.5,
      LH = 90,
      iH = 1.5,
      IH = 50;

    function TH(kk) {
      switch (oG(kk)) {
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
    const vH = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function SH(kk) {
      const mk = Math.ceil(60 * kk / CH);
      return {
        fuel: Math.max(oH, mk),
        waste: Math.max(RH, mk)
      }
    }

    function uH(kk, mk, Gk) {
      const [Qk, hk, ck] = [kk - 2, mk - 2, Gk - 2];
      return 2 * (Qk * hk + hk * ck + ck * Qk) * qH
    }

    function DH(kk, mk, Gk) {
      return Math.max(0, kk - 2) * Math.max(0, mk - 2) * Math.max(0, Gk - 2)
    }

    function aH(kk, mk) {
      const [Gk, Qk, hk] = kk, ck = Gk * Qk * hk, xk = new Float32Array(ck);
      let Hk = 0,
        Jk = 0,
        dk = 0,
        Zk = 0,
        jk = 0;
      const Mk = (kk, ck, xk) => kk < 0 || kk >= Gk || ck < 0 || ck >= Qk || xk < 0 || xk >= hk ? 0 : mk[(ck * hk + xk) * Gk + kk];
      for (let Uk = 0; Uk < Qk; Uk++)
        for (let kk = 0; kk < hk; kk++)
          for (let Qk = 0; Qk < Gk; Qk++) {
            const ck = (Uk * hk + kk) * Gk + Qk,
              nk = mk[ck];
            if (1 === nk) {
              Hk++;
              let mk = 0;
              for (const [Gk, hk, ck] of vH) {
                const xk = Mk(Qk + Gk, Uk + hk, kk + ck);
                1 !== xk && 2 !== xk || mk++
              }
              xk[ck] = UH * (1 + gH * Math.min(mk, lH)), Zk += xk[ck]
            } else if (2 === nk) Jk++;
            else if (3 === nk) {
              dk++;
              vH.some((mk => {
                let [Gk, hk, ck] = mk;
                return 1 === Mk(Qk + Gk, Uk + hk, kk + ck)
              })) && (jk += pH)
            }
          }
      const nk = uH(Gk + 2, Qk + 2, hk + 2),
        ek = Math.min(Zk, jk, nk),
        Xk = Hk > 0 ? Zk * CH / Hk : 0;
      return {
        rods: Hk,
        graphite: Jk,
        channels: dk,
        fuelHeat: Zk,
        cooling: jk,
        size: nk,
        max: ek,
        vol: ck,
        powerPerUnit: Xk,
        pelletsPerMin: Xk > 0 ? ek / Xk * 60 : 0,
        waterPerS: ek * xm.o,
        rodHeat: xk
      }
    }
    const wH = 0,
      EH = 1,
      YH = 6,
      OH = 7,
      KH = 8;

    function bH(kk, mk) {
      const [Gk, Qk, hk] = kk, ck = new Uint8Array(Gk * Qk * hk), xk = (kk, ck, xk) => kk < 0 || kk >= Gk || ck < 0 || ck >= Qk || xk < 0 || xk >= hk ? 0 : mk[(ck * hk + xk) * Gk + kk];
      for (let Hk = 0; Hk < Qk; Hk++)
        for (let kk = 0; kk < hk; kk++)
          for (let Qk = 0; Qk < Gk; Qk++) {
            const Jk = (Hk * hk + kk) * Gk + Qk,
              dk = mk[Jk];
            if (1 === dk) {
              let mk = 0;
              for (const [Gk, hk, ck] of vH) {
                const Jk = xk(Qk + Gk, Hk + hk, kk + ck);
                mk += 1 === Jk || 2 === Jk ? 1 : 0
              }
              ck[Jk] = EH + Math.min(mk, lH)
            } else if (3 === dk) {
              const mk = vH.some((mk => {
                let [Gk, hk, ck] = mk;
                return 1 === xk(Qk + Gk, Hk + hk, kk + ck)
              }));
              ck[Jk] = mk ? YH : OH
            } else 2 === dk && (ck[Jk] = KH)
          }
      return ck
    }

    function tH(kk) {
      return kk.fuelHeat <= kk.cooling && kk.fuelHeat <= kk.size ? "fuel" : kk.cooling <= kk.size ? "cooling" : "size"
    }
    const BH = LH;

    function NH(kk, mk, Gk) {
      return Math.round(kk * mk * Gk * 25e3 * (1 + .25 * (Math.min(kk, mk, Gk) - 2)))
    }

    function WH(kk) {
      return Math.max(0, Math.min(xm.f, kk))
    }

    function VH(kk, mk, Gk) {
      const Qk = mk * WH(Gk);
      return kk <= 0 ? 0 : Qk > 0 ? Math.min(200, 100 * kk / Qk) : 200
    }

    function zH(kk, mk) {
      const Gk = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? iH : 1;
      return Math.min(kk.fuelHeat * Gk, kk.cooling * WH(mk), kk.size * Gk)
    }

    function AH(kk) {
      return 2 + kk / 10
    }
    const yH = "buildAFactory2Game:";

    function FH(kk) {
      var mk;
      return null !== (mk = kk.baf2RxMood) && void 0 !== mk ? mk : function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "off";
        const Gk = [
          ["calm", 50],
          ["warm", BH],
          ["hot", PH]
        ];
        for (const [Qk, hk] of Gk)
          if (kk < hk + (Qk === mk ? 3 : 0)) return Qk;
        return "alarm"
      }(kk.baf2RxHeat)
    }
    const fH = 120;

    function rH(kk) {
      const mk = kk.baf2RxState;
      if ("running" === mk && kk.baf2RxHeat > PH) return {
        label: `${yH}rxState_tooHot`,
        tone: "bad",
        fix: `${yH}rxFix_tooHot`
      };
      switch (mk) {
        case "running":
          return {
            label: `${yH}rxState_running`, tone: "good", fix: null
          };
        case "idle":
          return {
            label: `${yH}rxState_idle`, tone: "off", fix: `${yH}rxFix_idle`
          };
        case "scram":
          return {
            label: `${yH}rxState_scram`, tone: "off", fix: kk.baf2RxHeat < IH ? `${yH}rxFix_scramCool` : `${yH}rxFix_scram`
          };
        case "paused":
        case "unformed":
          return {
            label: `${yH}rxState_${mk}`, tone: "off", fix: `${yH}rxFix_${mk}`
          };
        case "melted":
          return {
            label: `${yH}rxState_melted`, tone: "bad", fix: `${yH}rxFix_melted`
          };
        default:
          return {
            label: `${yH}rxState_${mk}`, tone: "warn", fix: `${yH}rxFix_${mk}`
          }
      }
    }

    function sH(kk) {
      const [mk, Gk, Qk] = kk.baf2RxStats;
      return {
        fuelHeat: mk,
        cooling: Gk * (kk.baf2RxCryo ? Math.max(1, WH(kk.baf2RxWater / 100)) : 1),
        size: Qk
      }
    }

    function kJ(kk) {
      var mk;
      const Gk = "idle" === kk.baf2RxState || "running" === kk.baf2RxState && kk.baf2RxHeat <= PH || "scram" === kk.baf2RxState && kk.baf2RxHeat < IH;
      if (0 === (kk.baf2RxFlags & Bk) || !kk.baf2RxFormed || !Gk) return null;
      const {
        fuelHeat: Qk,
        cooling: hk,
        size: ck
      } = sH(kk), xk = Math.min(Qk, hk, ck), Hk = tH({
        fuelHeat: Qk,
        cooling: hk,
        size: ck
      }), Jk = "cooling" === Hk && !0 === kk.baf2RxCryoOpen && !kk.baf2RxCryo, dk = null !== (mk = kk.baf2RxCells) && void 0 !== mk ? mk : "", Zk = ("fuel" === Hk || "cooling" === Hk && !0 === kk.baf2RxCryo) && dk.length > 0 && !dk.includes(String(0)), jk = Jk ? "Cryo" : "scram" === kk.baf2RxState ? "Off" : "";
      return xk < 12e3 ? {
        key: `${yH}rxGrow_${Zk?"full":Hk}${jk}`,
        amount: xk
      } : null
    }

    function mJ(kk, mk) {
      return kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
    }

    function GJ(kk) {
      return [...kk].sort(((kk, mk) => Number(mk[2] < mk[1]) - Number(kk[2] < kk[1])))
    }

    function QJ(kk, mk) {
      return mk.some((mk => {
        let [Gk, Qk] = mk;
        return !(Qk <= 0) && ["edge", "cap", "wall", "inside"].some((mk => Gk === fG(kk, mk)))
      }))
    }

    function hJ(kk, mk, Gk) {
      const Qk = kk.baf2RxFuel - kk.baf2RxPu > 0 ? Gk : 0;
      return {
        full: kk.baf2RxWaste > mk - 3,
        fullInS: Qk > 0 ? Math.max(0, mk - kk.baf2RxWaste) / Qk : null
      }
    }
    const cJ = {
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

    function xJ(kk) {
      return HJ[kk]
    }
    const HJ = {
      "Reactor Frame": "frame",
      "Reactor Glass": "casing",
      "Battery Cell": "cell",
      "Fuel Rod": "rod",
      "Coolant Channel": "channel",
      "Graphite Block": "graphite"
    };

    function JJ(kk) {
      let [mk, Gk, Qk] = kk;
      return Math.ceil(uH(mk, Gk, Qk) * xm.o)
    }

    function dJ(kk, mk) {
      return "battery" === kk ? mk[0] * mk[1] * mk[2] : function(kk) {
        let [mk, Gk, Qk] = kk;
        return mk * Gk * Qk - Math.max(0, mk - 2) * Math.max(0, Gk - 2) * Math.max(0, Qk - 2)
      }(mk) - 1
    }

    function ZJ(kk) {
      const mk = Math.max(0, kk);
      if (mk < 10) return String(Math.round(10 * mk) / 10);
      if (mk < 1e4) return Math.round(mk).toLocaleString("en-US");
      if (mk < 1e6) return `${mk<1e5?(Math.floor(mk/100)/10).toFixed(1):Math.floor(mk/1e3)}k`;
      const Gk = mk / 1e6;
      return `${Gk<10?(Math.floor(100*Gk)/100).toFixed(2):Gk<100?(Math.floor(10*Gk)/10).toFixed(1):Math.floor(Gk)}M`
    }

    function jJ(kk) {
      return kk <= 0 ? "0" : kk >= 10 ? String(Math.round(kk)) : kk.toFixed(kk >= 1 ? 1 : 2)
    }

    function MJ(kk) {
      const mk = NG(kk, 0),
        Gk = NG(kk, KG(kk) - 1);
      return {
        lo: [Math.min(mk[0], Gk[0]), Math.min(mk[1], Gk[1]), Math.min(mk[2], Gk[2])],
        hi: [Math.max(mk[0], Gk[0]) + 1, Math.max(mk[1], Gk[1]) + 1, Math.max(mk[2], Gk[2]) + 1]
      }
    }
    const nJ = "buildAFactory2Game:",
      eJ = [`${nJ}colNorth`, `${nJ}colEast`, `${nJ}colSouth`, `${nJ}colWest`];

    function XJ(kk) {
      return function(kk) {
        if (!Number.isFinite(kk)) return "";
        const mk = Math.max(1, Math.round(kk));
        if (mk < 60) return `${mk}s`;
        const Gk = mk % 60;
        return 0 === Gk ? mk / 60 + "m" : `${Math.floor(mk/60)}m ${Gk}s`
      }(function(kk) {
        const mk = rG.FOCUS_BY_LASERS[Math.max(0, Math.min(4, kk))];
        return mk > 0 ? rG.NOVA_FOCUS / mk : 1 / 0
      }(kk))
    }

    function UJ(kk) {
      const mk = Math.abs(Math.round(kk));
      return mk < 1e3 ? Math.round(kk).toLocaleString("en-US") : mk < 1e6 ? `${mk<1e5?(kk/1e3).toFixed(1).replace(/\.0$/,""):Math.round(kk/1e3)}k` : `${(kk/1e6).toFixed(mk<1e7?2:1).replace(/\.?0+$/,"")}M`
    }

    function gJ(kk, mk, Gk) {
      if (hQ(mk) >= 0) {
        const mk = function(kk, mk) {
          return kk.find((kk => {
            let {
              focus: Gk
            } = kk;
            return Gk[0] === mk[0] && Gk[2] === mk[2] && (mk[1] === Gk[1] || mk[1] === Gk[1] - 1)
          }))
        }(kk, Gk);
        if (!mk) return null;
        const hk = function(kk) {
          let mk = 0,
            Gk = 0;
          for (let Qk = 0; Qk < 4; Qk++) mk += kk.laser[Qk] ? 1 : 0, Gk += kk.live[Qk] ? 1 : 0;
          return {
            lasers: mk,
            live: Gk,
            focusPerS: rG.FOCUS_BY_LASERS[Gk],
            drawPerS: rG.LASER_DRAW * Gk
          }
        }({
          laser: mk.lasers,
          live: mk.live
        });
        if (0 === hk.lasers || "noLasers" === mk.state) return {
          key: `${nJ}lookColNoLasers`
        };
        if (0 === hk.live) return {
          key: `${nJ}lookColOff_blocked`
        };
        if (!(mk.on && hk.live > 0) && ("running" !== (Qk = mk.state) && "slowed" !== Qk)) return {
          key: `${nJ}lookColOff_${mk.state}`
        };
        if (hk.live < hk.lasers) return {
          key: `${nJ}lookColLasersSome`,
          params: {
            lasers: String(hk.lasers),
            live: String(hk.live)
          }
        };
        const ck = mk.open.filter(Boolean).length;
        return ck < 4 ? {
          key: `${nJ}lookColLasersSpots`,
          params: {
            live: String(hk.live),
            spots: String(ck),
            time: XJ(hk.live)
          }
        } : {
          key: `${nJ}lookColLasers`,
          params: {
            live: String(hk.live),
            time: XJ(hk.live)
          }
        }
      }
      var Qk;
      if (!cQ(mk)) return null;
      const hk = function(kk, mk) {
        for (const Gk of kk) {
          const kk = dQ(Gk.focus, [mk[0], mk[1], mk[2]]);
          if (kk && kk.Jj === rG.LASER_D && Gk.lasers[kk.dir]) return {
            entry: Gk,
            dir: kk.dir
          }
        }
        return null
      }(kk, Gk);
      if (!hk) return {
        key: `${nJ}lookLaserNoCollider`
      };
      const {
        entry: ck,
        dir: xk
      } = hk;
      return ck.open[xk] ? ck.live[xk] ? {
        key: ck.on ? `${nJ}lookLaserFiring` : `${nJ}lookLaserReady`
      } : {
        key: `${nJ}lookLaserBlocked`
      } : {
        key: `${nJ}lookLaserClosed`
      }
    }

    function lJ(kk, mk) {
      const Gk = [];
      for (let Qk = 1; Qk < rG.LASER_D; Qk++) kk & 1 << mk * (rG.LASER_D - 1) + Qk - 1 && Gk.push(Qk);
      return Gk
    }
    const pJ = {
      firing: `${nJ}colSlotFiring`,
      ready: `${nJ}colSlotReady`,
      blocked: `${nJ}colSlotBlocked`,
      empty: `${nJ}colSlotEmpty`,
      closed: `${nJ}colSlotClosed`
    };

    function qJ(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
      const ck = Zm(kk),
        xk = Zm(mk),
        Hk = Zm(Gk),
        Jk = Hk.filter(Boolean).length,
        dk = ck.filter(Boolean).length,
        Zk = [0, 1, 2, 3].map((kk => xk[kk] ? ck[kk] ? Hk[kk] ? Qk ? "firing" : "ready" : "blocked" : (kk => lJ(hk, kk).length > 0)(kk) ? "blocked" : "empty" : "closed")),
        jk = Zk.indexOf("blocked"),
        Mk = jk < 0 && dk > 0 ? Zk.indexOf("empty") : -1;
      return Zk.map(((kk, mk) => {
        const Gk = mk === jk ? {
          key: `${nJ}colSlotClear`
        } : mk === Mk ? {
          key: `${nJ}colSlotAdd`,
          params: {
            time: XJ(Math.min(4, Jk + 1))
          }
        } : null;
        return {
          dir: mk,
          tone: kk,
          title: {
            key: "blocked" !== kk || ck[mk] ? pJ[kk] : `${nJ}colSlotGap`,
            keys: {
              dir: eJ[mk]
            }
          },
          hint: Gk
        }
      }))
    }

    function CJ(kk) {
      var mk;
      return "noPower" === kk.baf2ColState && kk.baf2ColRxState ? rH({
        baf2RxState: kk.baf2ColRxState,
        baf2RxFlags: 0,
        baf2RxHeat: null !== (mk = kk.baf2ColRxHeat) && void 0 !== mk ? mk : 0
      }) : null
    }

    function oJ(kk) {
      const mk = Zm(kk.baf2ColSpots).filter(Boolean).length,
        Gk = Zm(kk.baf2ColLive);
      let Qk = 0,
        hk = 0;
      return Zm(kk.baf2ColLasers).forEach(((kk, mk) => {
        kk && (Qk++, hk += Gk[mk] ? 0 : 1)
      })), hk > 0 ? {
        key: `${nJ}colSubSome`,
        params: {
          blocked: String(hk),
          lasers: String(Qk)
        }
      } : mk < 4 ? {
        key: `${nJ}colSubSpots`,
        params: {
          lasers: String(Qk),
          spots: String(mk)
        }
      } : {
        key: `${nJ}colSub`,
        params: {
          lasers: String(Qk)
        }
      }
    }

    function RJ(kk) {
      const mk = CJ(kk);
      if ("idle" === kk.baf2ColRxState && mk) return {
        key: `${nJ}colState_noPowerIdle`
      };
      if (mk) return {
        key: `${nJ}colState_noPowerReactor`,
        keys: {
          state: mk.label
        }
      };
      if ("noInput" !== kk.baf2ColState) return {
        key: `${nJ}colState_${kk.baf2ColState}`
      };
      const Gk = String(Math.max(0, rG.NOVA_SA - kk.baf2ColSa)),
        Qk = String(Math.max(0, rG.NOVA_GD - kk.baf2ColGd));
      return "0" !== Gk && "0" !== Qk ? {
        key: `${nJ}colState_noInput`,
        params: {
          sa: Gk,
          gd: Qk
        }
      } : "0" !== Gk ? {
        key: `${nJ}colState_noStarAlloy`,
        params: {
          sa: Gk
        }
      } : "0" !== Qk ? {
        key: `${nJ}colState_noGlowDust`,
        params: {
          gd: Qk
        }
      } : {
        key: `${nJ}colState_running`
      }
    }

    function PJ(kk) {
      return kk.baf2ColP < 0 ? `${nJ}colNext` : function(kk) {
        const mk = kk.baf2ColState;
        return kk.baf2ColP >= 0 && ("blocked" === mk || "noLasers" === mk || "noPower" === mk)
      }(kk) ? `${nJ}colStalled` : null === LJ(kk) ? `${nJ}colMaking` : `${nJ}colNovaIn`
    }

    function LJ(kk) {
      if (kk.baf2ColP < 0 || kk.baf2ColWant <= 0) return null;
      const mk = kk.baf2ColFocusPerS * Math.min(1, kk.baf2ColDraw / kk.baf2ColWant);
      return mk > 0 ? Math.max(0, rG.NOVA_FOCUS - kk.baf2ColP) / mk : null
    }

    function iJ(kk, mk) {
      const Gk = [];
      for (let Qk = 1; Qk <= 3; Qk++) {
        const hk = [kk[0], kk[1] - Qk, kk[2]];
        if (!mk(hk)) return Gk;
        Gk.push(hk)
      }
      return []
    }

    function IJ(kk, mk) {
      const Gk = {
        free: [],
        blocked: [],
        gaps: [],
        supports: []
      };
      for (let Qk = 0; Qk < 4; Qk++) {
        const hk = Qk,
          ck = JQ(kk.focus, hk, rG.LASER_D);
        if (kk.lasers[Qk] || !kk.open[Qk] || !mk(ck)) continue;
        const xk = [];
        for (let Gk = 1; Gk < rG.LASER_D; Gk++) {
          const Qk = JQ(kk.focus, hk, Gk);
          mk(Qk) || xk.push(Qk)
        }
        Gk.supports.push(...iJ(ck, mk)), 0 === xk.length ? Gk.free.push(ck) : (Gk.blocked.push(ck), Gk.gaps.push(...xk))
      }
      return Gk
    }
    const TJ = rG.LASER_D - .25,
      vJ = 4,
      SJ = 2,
      uJ = 16;
    const DJ = {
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
        blendMode: XH.e.Standard,
        soft: !0
      },
      aJ = {
        green: DJ,
        pink: {
          ...DJ,
          colours: [
            [255, 60, 170],
            [225, 30, 120]
          ],
          alpha: .95
        }
      };

    function wJ(kk, mk) {
      const Gk = {
        ...mk.params
      };
      for (const [hk, ck] of Object.entries(null !== (Qk = mk.keys) && void 0 !== Qk ? Qk : {})) {
        var Qk;
        Gk[hk] = kk(ck)
      }
      return Gk
    }
    const EJ = "buildAFactory2Game:",
      YJ = 2 * rG.LASER_D + 1,
      OJ = rG.LASER_D;

    function KJ(kk) {
      return kk(`${EJ}colFocusTip`, {
        need: UJ(rG.NOVA_FOCUS)
      })
    }

    function bJ(kk, mk) {
      return kk(mk.key, wJ(kk, mk))
    }

    function tJ(kk) {
      const mk = kk.getStatus();
      return {
        status: mk,
        entry: mk ? kk.entryAtRoot(mk.baf2ColAt) : void 0
      }
    }

    function BJ(kk, mk) {
      return {
        left: 100 * (OJ + kk) / YJ + "%",
        top: 100 * (OJ + mk) / YJ + "%"
      }
    }

    function NJ(kk) {
      let {
        status: mk,
        entry: Gk
      } = kk;
      const Qk = Zm(mk.baf2ColLasers),
        hk = Zm(mk.baf2ColSpots),
        ck = Zm(mk.baf2ColLive),
        xk = !0 === (null === Gk || void 0 === Gk ? void 0 : Gk.on),
        Hk = rG.LASER_D,
        Jk = [];
      for (let nk = 0; nk < 4; nk++) {
        const [kk, , mk] = HQ[nk];
        if (ck[nk]) {
          const Gk = 100 * (Hk - 1) / YJ,
            Qk = kk + mk > 0 ? 100 * (OJ + 1) / YJ : 100 * (OJ - (Hk - 1)) / YJ,
            hk = 100 * (OJ + .35) / YJ,
            ck = 30 / YJ,
            dk = 0 !== kk ? {
              left: `${Qk}%`,
              width: `${Gk}%`,
              top: `${hk}%`,
              height: `${ck}%`
            } : {
              top: `${Qk}%`,
              height: `${Gk}%`,
              left: `${hk}%`,
              width: `${ck}%`
            };
          Jk.push((0, jc.jsx)("i", {
            className: jh()("Baf2ColDiagramBeam", {
              Off: !xk
            }),
            style: dk
          }, `beam${nk}`))
        }
        const Gk = Qk[nk] ? "Baf2ColDiagramLaser" : hk[nk] ? "Baf2ColDiagramGhost" : "Baf2ColDiagramClosed";
        Jk.push((0, jc.jsx)("i", {
          className: Gk,
          style: BJ(kk * Hk, mk * Hk)
        }, `spot${nk}`))
      }
      for (let nk = 0; nk < 4; nk++) {
        if (Qk[nk] || !hk[nk]) continue;
        const [kk, , Gk] = HQ[nk];
        for (const Qk of lJ(null !== (dk = mk.baf2ColGaps) && void 0 !== dk ? dk : 0, nk)) {
          var dk;
          Jk.push((0, jc.jsx)("i", {
            className: "Baf2ColDiagramBlocker",
            style: BJ(kk * Qk, Gk * Qk)
          }, `gap${nk},${Qk}`))
        }
      }
      for (const [nk, , ek] of null !== (Zk = null === Gk || void 0 === Gk ? void 0 : Gk.blockers) && void 0 !== Zk ? Zk : []) {
        var Zk, jk, Mk;
        const kk = nk - (null !== (jk = null === Gk || void 0 === Gk ? void 0 : Gk.focus[0]) && void 0 !== jk ? jk : 0),
          mk = ek - (null !== (Mk = null === Gk || void 0 === Gk ? void 0 : Gk.focus[2]) && void 0 !== Mk ? Mk : 0);
        Jk.push((0, jc.jsx)("i", {
          className: "Baf2ColDiagramBlocker",
          style: BJ(kk, mk)
        }, `block${kk},${mk}`))
      }
      return (0, jc.jsxs)("div", {
        className: "Baf2ColDiagram",
        "aria-hidden": "true",
        children: [Jk, (0, jc.jsx)("i", {
          className: "Baf2ColDiagramFocus"
        })]
      })
    }

    function WJ(kk) {
      let {
        status: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), Qk = Zm(mk.baf2ColLive).filter(Boolean).length;
      return (0, jc.jsxs)("div", {
        className: "Baf2ColLadder",
        children: [(0, jc.jsx)("span", {
          className: "Baf2ColLadderHead",
          title: KJ(Gk),
          children: Gk(`${EJ}colLadder`)
        }), (0, jc.jsx)("ul", {
          children: [1, 2, 3, 4].map((kk => (0, jc.jsx)("li", {
            className: jh()({
              On: kk === Qk
            }),
            children: Gk(`${EJ}colLadderChip`, {
              lasers: String(kk),
              time: XJ(kk)
            })
          }, kk)))
        })]
      })
    }

    function VJ(kk) {
      let {
        item: mk,
        held: Gk,
        need: Qk,
        cap: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), xk = Math.min(Gk, Qk);
      return (0, jc.jsxs)("li", {
        className: jh()("Baf2ColTile", {
          Short: Gk < Qk
        }),
        children: [(0, jc.jsx)(zJ, {
          item: mk
        }), (0, jc.jsx)("b", {
          className: "Baf2ColTileValue",
          children: ck(`${EJ}colOutOf`, {
            amount: String(xk),
            cap: String(Qk)
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2ColBar",
          children: (0, jc.jsx)("i", {
            style: {
              width: 100 * xk / Qk + "%"
            }
          })
        }), Gk > Qk && (0, jc.jsx)("span", {
          className: "Baf2ColTileSoft",
          children: ck(`${EJ}colIntakeHeld`, {
            amount: String(Gk),
            cap: String(hk)
          })
        })]
      })
    }

    function zJ(kk) {
      let {
        item: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)();
      return (0, jc.jsxs)("span", {
        className: "Baf2ColTileHead",
        children: [(0, jc.jsx)("span", {
          className: "Baf2ColItemIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2ColTileName",
          children: (0, Wh.h)(Gk, mk)
        })]
      })
    }

    function AJ(kk) {
      switch (kk.baf2ColState) {
        case "running":
          return "Good";
        case "hold":
          return "Off";
        default:
          return "Warn"
      }
    }

    function yJ(kk) {
      var mk, Gk, hk;
      let {
        store: ck,
        close: xk
      } = kk;
      const {
        t: Hk
      } = (0, Xh.F)(), Jk = qx(), {
        status: dk,
        entry: Zk
      } = function(kk) {
        const [mk, Gk] = (0, Qk.useState)((() => tJ(kk)));
        return (0, Qk.useEffect)((() => (Gk(tJ(kk)), kk.subscribe((() => {
          Gk(tJ(kk))
        })))), [kk]), mk
      }(ck), [jk, Mk] = (0, Qk.useState)(null), nk = null === dk || void 0 === dk ? void 0 : dk.baf2ColHold;
      (0, Qk.useEffect)((() => {
        Mk(null)
      }), [nk]);
      const ek = (0, Qk.useRef)({
          p: -1,
          n: 0
        }),
        Xk = null !== (mk = null === dk || void 0 === dk ? void 0 : dk.baf2ColP) && void 0 !== mk ? mk : -1;
      Xk < ek.current.p && ek.current.n++, ek.current.p = Xk;
      const Uk = (0, Qk.useRef)(null),
        [gk] = (0, Qk.useState)((() => {
          return (kk = ck.heldAtOpen()) === mQ || kk === GQ ? {
            key: `${nJ}colBeltItIn`,
            item: kk
          } : null;
          var kk
        }));
      if (!dk) return null;
      const lk = dk.baf2ColMember,
        pk = dk.baf2ColP >= 0,
        qk = function(kk, mk) {
          if (kk.baf2ColP >= 0 && kk.baf2ColDraw > 0) {
            const mk = kk.baf2ColWant > 0 ? Math.min(1, kk.baf2ColDraw / kk.baf2ColWant) : 0;
            return {
              focus: kk.baf2ColFocusPerS * mk,
              draw: kk.baf2ColDraw,
              beamsOn: !0
            }
          }
          return "running" === kk.baf2ColState && mk && mk.draw > 0 ? {
            ...mk,
            beamsOn: !0
          } : {
            focus: 0,
            draw: 0,
            beamsOn: !1
          }
        }(dk, Uk.current);
      Uk.current = qk.draw > 0 ? qk : null;
      const Ck = "slowed" === dk.baf2ColState || "noPower" === dk.baf2ColState,
        Rk = LJ(dk),
        Pk = null !== jk && void 0 !== jk ? jk : dk.baf2ColHold,
        Lk = function(kk) {
          var mk, Gk;
          return "idle" === kk.baf2ColRxState ? null : null !== (mk = null === (Gk = CJ(kk)) || void 0 === Gk ? void 0 : Gk.fix) && void 0 !== mk ? mk : null
        }(dk),
        ik = null === Lk && null === gk ? function(kk) {
          var mk;
          const Gk = kk.baf2ColSentTo;
          if (!Gk) return null;
          const Qk = null !== (mk = kk.baf2ColSentHeld) && void 0 !== mk ? mk : null;
          return {
            key: null === Qk ? `${nJ}colNovaSentToMachine` : `${nJ}colNovaSentTo`,
            target: Gk,
            held: Qk
          }
        }(dk) : null,
        Ik = pk ? Hk(`${EJ}colFocusOf`, {
          focus: UJ(dk.baf2ColP),
          need: UJ(rG.NOVA_FOCUS)
        }) : null;
      return (0, jc.jsx)(Hx.b, {
        close: xk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2ColOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2ColliderPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2ColTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              className: "Baf2ColTitle",
              children: [(0, jc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jc.jsx)(gh.b, {
                  itemName: sG,
                  amount: 0
                })
              }), (0, jc.jsxs)("div", {
                children: [(0, jc.jsx)("h2", {
                  id: "baf2ColTitle",
                  children: (0, Wh.h)(Hk, sG)
                }), (0, jc.jsx)("p", {
                  children: bJ(Hk, oJ(dk))
                })]
              })]
            }), (0, jc.jsx)(Jx.g, {
              onClick: xk
            })]
          }), (0, jc.jsxs)("div", {
            className: "Baf2ColBody",
            children: [(0, jc.jsxs)("div", {
              className: "Baf2ColMain",
              children: [(0, jc.jsxs)("div", {
                className: "Baf2ColHero",
                children: [(0, jc.jsx)("b", {
                  className: "Baf2ColHeroLine",
                  children: Hk(PJ(dk), {
                    time: null === Rk ? "" : dc(Hk, Rk)
                  })
                }), (0, jc.jsx)("span", {
                  className: "Baf2ColBar Big",
                  children: (0, jc.jsx)("i", {
                    style: {
                      width: (pk ? 100 * dk.baf2ColP / rG.NOVA_FOCUS : 0) + "%"
                    }
                  }, ek.current.n)
                }), (0, jc.jsxs)("div", {
                  className: "Baf2ColRate",
                  children: [(0, jc.jsxs)("span", {
                    title: KJ(Hk),
                    children: [(0, jc.jsx)("b", {
                      children: UJ(qk.focus)
                    }), " ", Hk(`${EJ}colFocusPerS`)]
                  }), (0, jc.jsxs)("span", {
                    className: jh()("Baf2ColDraw", {
                      Short: Ck
                    }),
                    children: [(0, jc.jsx)(Uh.c, {
                      name: "bolt"
                    }), Ck ? Hk(`${EJ}colDrawOf`, {
                      draw: UJ(dk.baf2ColDraw),
                      want: UJ(dk.baf2ColWant)
                    }) : Hk(`${EJ}colPowerPerS`, {
                      rate: UJ(qk.draw)
                    })]
                  }), null !== Ik && (0, jc.jsx)("span", {
                    className: "Soft",
                    children: Ik
                  })]
                })]
              }), (0, jc.jsx)("p", {
                className: jh()("Baf2ColState", AJ(dk)),
                children: bJ(Hk, RJ(dk))
              }), null !== Lk && (0, jc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Hk(Lk)
              }), null === Lk && null !== gk && (0, jc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Hk(gk.key, {
                  item: (0, Wh.h)(Hk, gk.item)
                })
              }), ik && (0, jc.jsx)("p", {
                className: "Baf2ColStateFix",
                children: Hk(ik.key, {
                  target: (0, Wh.h)(Hk, ik.target),
                  amount: String(null !== (Gk = ik.held) && void 0 !== Gk ? Gk : 0)
                })
              }), (0, jc.jsxs)("ul", {
                className: "Baf2ColTiles",
                children: [(0, jc.jsx)(VJ, {
                  item: mQ,
                  held: dk.baf2ColSa,
                  need: rG.NOVA_SA,
                  cap: rG.SA_CAP
                }), (0, jc.jsx)(VJ, {
                  item: GQ,
                  held: dk.baf2ColGd,
                  need: rG.NOVA_GD,
                  cap: rG.GD_CAP
                }), (0, jc.jsxs)("li", {
                  className: "Baf2ColTile",
                  children: [(0, jc.jsx)(zJ, {
                    item: "Nova Matter"
                  }), (0, jc.jsx)("b", {
                    className: "Baf2ColTileValue",
                    children: Hk(`${EJ}colNovaHeld`, {
                      amount: String(dk.baf2ColOut),
                      cap: String(rG.OUT_CAP)
                    })
                  }), lk && (0, jc.jsx)(Jx.k, {
                    className: "Baf2ColTake",
                    disabled: 0 === dk.baf2ColOut,
                    onClick: () => {
                      Jk.send(Mm, {
                        baf2ColAt: dk.baf2ColAt,
                        baf2ColAction: "takeOut"
                      })
                    },
                    children: Hk(`${EJ}colTake`)
                  })]
                })]
              }), lk && (0, jc.jsxs)("button", {
                type: "button",
                role: "switch",
                "aria-checked": Pk,
                className: jh()("Baf2ColHold", {
                  On: Pk
                }),
                onClick: kk => {
                  kk.detail > 0 && kk.currentTarget.blur(), Mk(!Pk), Jk.send(Mm, {
                    baf2ColAt: dk.baf2ColAt,
                    baf2ColAction: "hold",
                    baf2ColHold: !Pk
                  })
                },
                children: [(0, jc.jsx)("span", {
                  className: "Baf2ColHoldKnob"
                }), (0, jc.jsxs)("span", {
                  className: "Baf2ColHoldText",
                  children: [(0, jc.jsx)("b", {
                    children: Hk(`${EJ}colHold`)
                  }), (0, jc.jsx)("span", {
                    children: Hk(`${EJ}colHoldNote`)
                  })]
                })]
              })]
            }), (0, jc.jsxs)("div", {
              className: "Baf2ColSide",
              children: [(0, jc.jsx)(NJ, {
                status: dk,
                entry: Zk
              }), (0, jc.jsx)("ul", {
                className: "Baf2ColSlots",
                children: qJ(dk.baf2ColLasers, dk.baf2ColSpots, dk.baf2ColLive, qk.beamsOn, null !== (hk = dk.baf2ColGaps) && void 0 !== hk ? hk : 0).map((kk => (0, jc.jsxs)("li", {
                  className: kk.tone,
                  children: [(0, jc.jsx)("b", {
                    children: bJ(Hk, kk.title)
                  }), null !== kk.hint && (0, jc.jsx)("span", {
                    children: bJ(Hk, kk.hint)
                  })]
                }, kk.dir)))
              }), (0, jc.jsx)(WJ, {
                status: dk
              })]
            })]
          })]
        })
      })
    }
    const FJ = "buildAFactory2Game:",
      fJ = 36e5,
      rJ = 864e5;

    function sJ(kk, mk, Gk) {
      return Math.max(0, Math.ceil((kk + mk - Math.max(Gk, kk)) / 1e3))
    }

    function kd(kk) {
      return kk.trim().replace(/\s+/g, " ").slice(0, 24).trim()
    }

    function md(kk) {
      return "Homestead" === kk
    }

    function Gd(kk) {
      return function(kk) {
        let mk = 0;
        for (const Gk of kk) {
          const kk = /^Island ([1-9]\d{0,5})$/.exec(Gk);
          kk && (mk = Math.max(mk, Number(kk[1])))
        }
        return `Island ${mk+1}`
      }(kk.map((kk => kk.baf2IslandName)))
    }

    function Qd(kk, mk) {
      return function(kk) {
        return `${FJ}islandsBlocked${kk[0].toUpperCase()}${kk.slice(1)}`
      }("degraded" === kk && 0 === mk ? "stuck" : kk)
    }

    function hd(kk) {
      return kk.filter((kk => {
        var mk;
        return !kk.baf2IslandActive && void 0 === kk.baf2IslandUnreadable && void 0 === (null === (mk = kk.baf2IslandCoop) || void 0 === mk ? void 0 : mk.baf2CoopState)
      })).length
    }

    function cd(kk) {
      return "coopMoving" === kk || "coopUnreachable" === kk
    }

    function xd(kk, mk) {
      const Gk = mk > 0;
      return {
        change: null === kk && !Gk,
        switch: (null === kk || "degraded" === kk || cd(kk)) && !Gk,
        rename: "loading" !== kk && "degraded" !== kk && "stuck" !== kk
      }
    }

    function Hd(kk, mk) {
      return void 0 === kk || "corrupt" === kk && mk
    }
    const Jd = Rh.c + 15e3;

    function dd(kk, mk, Gk) {
      if (null !== kk && void 0 !== kk && kk.untilGone) {
        var Qk;
        return !("dismiss" === kk.untilGone && void 0 === (null === (Qk = mk.baf2IslandCoop) || void 0 === Qk ? void 0 : Qk.baf2CoopState)) && Gk - kk.atMs < Jd
      }
      return void 0 !== kk && Gk - kk.atMs < Rh.c && mk.baf2IslandName === kk.from
    }

    function Zd(kk) {
      return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.core : "islands" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? kk.backToCore : void 0
    }

    function jd(kk) {
      return `\0${kk}\0`
    }

    function Md(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = {
        ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {}
      };
      for (const ck of Object.keys(Gk)) Qk[ck] = jd(ck);
      let hk = Object.keys(Qk).length > 0 ? kk(mk, Qk) : kk(mk);
      for (const [ck, xk] of Object.entries(Gk)) hk = hk.split(jd(ck)).join(xk);
      return hk
    }

    function nd(kk, mk) {
      return kk ? mk ? "enabled" : "disabled" : "hidden"
    }
    const ed = {
      removed: `${FJ}islandsCoopRemoved`,
      deleted: `${FJ}islandsCoopDeleted`,
      notReady: `${FJ}islandsCoopNotReady`,
      gone: `${FJ}islandsCoopGone`
    };

    function Xd(kk) {
      var mk;
      return "member" !== (null === (mk = kk.baf2IslandCoop) || void 0 === mk ? void 0 : mk.baf2CoopRole) && "newer" !== kk.baf2IslandUnreadable
    }

    function Ud(kk, mk, Gk, Qk, hk, ck) {
      const xk = kk.baf2IslandActive,
        Hk = kk.baf2IslandUnreadable,
        Jk = kk.baf2IslandCoop,
        dk = function(kk, mk, Gk) {
          return {
            switch: kk.switch && void 0 === mk,
            delete: kk.change && Hd(mk, Gk)
          }
        }(mk, Hk, Qk),
        Zk = xk && void 0 !== Jk && void 0 === Jk.baf2CoopState && "coopUnreachable" === ck,
        jk = {
          switch: nd((!xk || Zk) && void 0 === Hk, Zk || dk.switch),
          switchLabel: Zk ? "tryAgain" : "switch",
          rename: nd(!0, mk.rename),
          delete: nd(!xk, dk.delete),
          deleteWaits: !xk && Hd(Hk, Qk),
          people: nd(void 0 !== kk.baf2IslandInvitable || hk && xk && void 0 === Hk && void 0 === Jk, !0),
          peopleLabel: "invite",
          leave: "hidden",
          dismiss: "hidden",
          unshare: "hidden",
          remove: !1,
          note: null
        },
        Mk = !xk && dk.delete;
      if (void 0 === Jk) return Gk ? {
        ...jk,
        delete: nd(!xk, !1),
        deleteWaits: !1,
        note: Mk ? {
          key: `${FJ}islandsCoopKeepOwn`
        } : null
      } : jk;
      const nk = Jk.baf2CoopState,
        ek = Jk.baf2CoopMembers.length > 1,
        Xk = {
          ...jk,
          switch: "hidden",
          rename: "hidden",
          delete: "hidden",
          deleteWaits: !1,
          people: "hidden"
        };
      if (void 0 !== nk && "member" === Jk.baf2CoopRole) return {
        ...Xk,
        dismiss: nd(!0, mk.rename),
        note: {
          key: ed[nk],
          names: {
            owner: Jk.baf2CoopOwner
          }
        }
      };
      if (void 0 !== nk) {
        let kk = {
          key: `${FJ}islandsCoopOwnLost`
        };
        return Mk && ek ? kk = {
          key: `${FJ}islandsCoopDeleteMembers`
        } : Mk && Gk && (kk = {
          key: `${FJ}islandsCoopKeepOwn`
        }), {
          ...Xk,
          delete: nd(!xk, dk.delete && !ek && !Gk),
          deleteWaits: jk.deleteWaits && !ek && !Gk,
          note: kk
        }
      }
      if ("member" === Jk.baf2CoopRole) return {
        ...jk,
        rename: "hidden",
        delete: "hidden",
        deleteWaits: !1,
        people: "hidden",
        leave: nd(!0, xk ? mk.switch : mk.rename)
      };
      const Uk = Jk.baf2CoopManageHere;
      let gk = null;
      var lk;
      Uk || xk ? Mk && ek ? gk = {
        key: `${FJ}islandsCoopDeleteMembers`
      } : Mk && Gk && (gk = {
        key: `${FJ}islandsCoopKeepOwn`
      }) : gk = {
        key: null !== (lk = Jk.baf2CoopLeft) && void 0 !== lk && lk.length ? `${FJ}islandsCoopManageThereClaim` : `${FJ}islandsCoopManageThere`
      };
      return {
        ...jk,
        rename: nd(!0, mk.rename && Uk),
        delete: nd(!xk, dk.delete && !ek && !Gk),
        deleteWaits: jk.deleteWaits && !ek && !Gk,
        people: "enabled",
        peopleLabel: "players",
        unshare: nd(Uk && xk && !ek, mk.change),
        remove: Uk,
        note: gk
      }
    }

    function gd(kk) {
      var mk;
      const Gk = kk.baf2IslandCoop;
      if ("owner" !== (null === Gk || void 0 === Gk ? void 0 : Gk.baf2CoopRole) || void 0 !== Gk.baf2CoopState || null === (mk = Gk.baf2CoopLeft) || void 0 === mk || !mk.length) return null;
      const Qk = kk.baf2IslandActive && Gk.baf2CoopManageHere;
      return {
        left: Gk.baf2CoopLeft,
        claim: Qk,
        goThere: !Qk && Gk.baf2CoopManageHere
      }
    }

    function ld(kk) {
      return kk.baf2CoopMembers.length >= kk.baf2CoopMax
    }

    function pd(kk, mk, Gk) {
      return void 0 !== kk && mk < kk.answer && Gk - kk.atMs < Rh.c
    }
    const qd = "buildAFactory2Game:";

    function Cd(kk, mk) {
      return {
        onKeyDown: Gk => {
          Gk.stopPropagation(), Gk.nativeEvent.isComposing || 229 === Gk.nativeEvent.keyCode || ("Enter" === Gk.key ? (Gk.preventDefault(), kk()) : "Escape" === Gk.key && (Gk.preventDefault(), mk()))
        }
      }
    }

    function od(kk) {
      return {
        onKeyDown: mk => {
          "Escape" !== mk.key || mk.nativeEvent.isComposing || (mk.preventDefault(), mk.stopPropagation(), kk())
        }
      }
    }

    function Rd(kk) {
      kk.currentTarget.select()
    }

    function Pd(kk, mk) {
      (0, Qk.useEffect)((() => {
        var Gk;
        kk && (null === (Gk = mk.current) || void 0 === Gk || Gk.scrollIntoView({
          block: "nearest"
        }))
      }), [kk, mk])
    }

    function Ld(kk) {
      const [mk, Gk] = (0, Qk.useState)(null);
      return (0, Qk.useEffect)((() => {
        const mk = document.querySelector(".UiRequests"),
          Qk = kk.current;
        if (!mk || !Qk || "undefined" === typeof ResizeObserver) return;
        const hk = () => {
          const kk = mk.getBoundingClientRect(),
            hk = Qk.getBoundingClientRect(),
            ck = Qk.parentElement,
            xk = ck && parseFloat(getComputedStyle(ck).paddingTop) || 0,
            Hk = function(kk, mk, Gk, Qk) {
              if (!kk || kk.height <= 0 || kk.right <= mk.left || kk.left >= mk.right) return null;
              const hk = Math.max(Qk, kk.bottom + 8);
              return {
                marginTop: Math.round(hk - Qk),
                maxHeight: Math.max(0, Math.floor(Gk - hk - Qk))
              }
            }(kk, hk, window.innerHeight, xk);
          Gk((kk => (null === kk || void 0 === kk ? void 0 : kk.marginTop) === (null === Hk || void 0 === Hk ? void 0 : Hk.marginTop) && (null === kk || void 0 === kk ? void 0 : kk.maxHeight) === (null === Hk || void 0 === Hk ? void 0 : Hk.maxHeight) ? kk : Hk))
        };
        hk();
        const ck = new ResizeObserver(hk);
        return ck.observe(mk), window.addEventListener("resize", hk), () => {
          ck.disconnect(), window.removeEventListener("resize", hk)
        }
      }), [kk]), mk
    }

    function Id() {
      (0, Qk.useLayoutEffect)((() => (document.documentElement.classList.add("Baf2IslandsOverlayShown"), () => {
        document.documentElement.classList.remove("Baf2IslandsOverlayShown")
      })), [])
    }

    function Td(kk) {
      (0, Qk.useEffect)((() => {
        var mk;
        null === (mk = kk.current) || void 0 === mk || mk.focus()
      }), [kk])
    }

    function vd(kk) {
      const [mk, Gk] = (0, Qk.useState)(Date.now);
      return (0, Qk.useEffect)((() => {
        const mk = window.setInterval((() => {
          Gk(Date.now())
        }), kk);
        return () => {
          window.clearInterval(mk)
        }
      }), [kk]), mk
    }

    function Sd(kk) {
      let {
        tier: mk,
        t: Gk
      } = kk;
      const {
        kind: Qk,
        short: hk
      } = Uk(mk), ck = nk(mk, ek), xk = Gk(`${qd}${ck.key}`, {
        ...ck.params,
        name: Gk(`${qd}${gk(mk).nameKey}`)
      });
      return (0, jc.jsxs)("span", {
        className: "Baf2IslandTier",
        children: [(0, jc.jsx)("span", {
          className: jh()("Baf2IslandTierPip", {
            Stage: "tier" !== Qk
          }),
          "aria-hidden": "true",
          children: hk
        }), xk]
      })
    }

    function ud(kk) {
      let {
        note: mk,
        className: Gk,
        t: Qk
      } = kk;
      return (0, jc.jsx)("p", {
        className: jh()("Baf2IslandNote", Gk),
        children: Md(Qk, mk.key, mk.names, mk.params)
      })
    }
    const Dd = "buildAFactory2Game:";

    function wd(kk) {
      let {
        message: mk,
        arrivedAtMs: Gk,
        close: hk,
        leave: ck
      } = kk;
      const xk = qx(),
        {
          t: Hk
        } = (0, Xh.F)(),
        Jk = vd(1e3),
        dk = (0, Qk.useRef)(null);
      Id(), (0, Qk.useEffect)((() => {
        var kk;
        null === (kk = dk.current) || void 0 === kk || kk.focus()
      }), []);
      const Zk = sJ(Gk, mk.baf2TransferInMs, Jk),
        jk = Gk + mk.baf2TransferInMs - 1e3,
        [Mk, nk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        const kk = window.setTimeout((() => {
          nk(jk)
        }), Math.max(0, jk - Date.now()));
        return () => {
          window.clearTimeout(kk)
        }
      }), [jk]);
      const ek = Mk === jk || Jk >= jk,
        Xk = mk.baf2TransferIsland,
        Uk = mk.baf2TransferOwner;
      return (0, jc.jsx)(Hx.b, {
        close: hk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jc.jsxs)("section", {
          ref: dk,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel Baf2TransferPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TransferTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2TransferTitle",
                children: void 0 === Uk ? Md(Hk, `${Dd}islandsTransferOwn`, {
                  island: Xk
                }) : Md(Hk, `${Dd}islandsTransfer`, {
                  island: Xk,
                  owner: Uk
                })
              }), (0, jc.jsx)("p", {
                children: ek ? Hk(`${Dd}islandsTransferNow`) : Hk(`${Dd}islandsTransferIn`, {
                  time: dc(Hk, Zk)
                })
              })]
            }), (0, jc.jsx)(Jx.g, {
              ariaLabel: Hk(`${Dd}islandsClose`),
              onClick: hk
            })]
          }), !ek && (0, jc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [(0, jc.jsx)("p", {
              className: "Baf2TransferNote",
              children: Hk(`${Dd}islandsTransferNote`)
            }), (0, jc.jsx)("div", {
              className: "Baf2IslandButtons",
              children: (0, jc.jsx)(Jx.d, {
                onClick: () => {
                  xk.send(Qm, {
                    baf2CoopAction: "stay"
                  }), ck()
                },
                children: Hk(`${Dd}islandsTransferStay`)
              })
            })]
          })]
        })
      })
    }
    var Ed = Gk(1905),
      Yd = Gk(1365),
      Od = Gk.n(Yd);
    const Kd = new Set(["stepItemForCore", "stepItemInCore", "stepBeltItem", "stepBeltItemCarried", "stepBeltCount", "stepBeltCountCarried", "stepHandOverItem", "stepTakeBars", "stepCharge", "stepChargePower", "stepCraftHxForCondenser", "stepCollectFromAssembler"]);
    const bd = "buildAFactory2Game:",
      td = {
        "--baf2-quest-step-flash": "1600ms",
        "--baf2-quest-step-pop": "600ms"
      };

    function Bd(kk, mk, Gk) {
      return void 0 === mk ? Gk : "string" === typeof mk ? mk : Array.isArray(mk) ? mk.map((mk => "string" === typeof mk ? mk : "translationKey" in mk ? kk(mk.translationKey) : "")).join("") : kk(mk.translationKey)
    }

    function Nd(kk) {
      const mk = {};
      for (const [Gk, Qk] of Object.entries(null !== kk && void 0 !== kk ? kk : {})) mk[Gk] = Qk < 0 ? Jc(Qk) : Qk.toLocaleString("en-US");
      return mk
    }

    function Wd(kk, mk) {
      const Gk = mk ? "touch" : "mouse";
      return {
        use: kk(`${bd}lookUse_${Gk}`),
        Use: kk(`${bd}lookUseStart_${Gk}`)
      }
    }
    const Vd = (0, Qk.memo)((function(kk) {
      let {
        item: mk
      } = kk;
      return (0, jc.jsx)("span", {
        className: "Baf2QuestStepIcon",
        "aria-hidden": "true",
        children: (0, jc.jsx)(gh.b, {
          itemName: mk,
          amount: 0
        })
      })
    }));

    function zd(kk) {
      let {
        label: mk,
        percent: Gk,
        progress: Qk
      } = kk;
      return (0, jc.jsxs)("span", {
        className: "Baf2QuestStepBar",
        children: [(0, jc.jsx)("span", {
          className: "Baf2QuestProgressBar",
          role: "progressbar",
          "aria-label": `${mk}: ${Qk}`,
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Gk,
          children: (0, jc.jsx)("span", {
            className: "Baf2QuestProgressBarFill",
            style: {
              width: `${Gk}%`
            }
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2QuestStepBarLabel",
          children: Qk
        })]
      })
    }

    function Ad(kk) {
      let {
        chips: mk
      } = kk;
      return (0, jc.jsx)("span", {
        className: "Baf2QuestChips",
        children: mk.map((kk => {
          let [mk, Gk, Qk] = kk;
          const hk = Gk >= Qk;
          return (0, jc.jsxs)("span", {
            className: jh()("Baf2QuestChip", {
              Met: hk
            }),
            children: [(0, jc.jsx)(Vd, {
              item: mk
            }), (0, jc.jsx)("span", {
              className: "Baf2QuestChipCount",
              children: hk ? `\u2713${Qk}` : `${Gk}/${Qk}`
            })]
          }, mk)
        }))
      })
    }

    function yd(kk, mk) {
      const {
        key: Gk,
        params: Qk
      } = nk(mk, {
        tier: "questChapter",
        stage: "questChapterStage",
        atomic: "questChapterAtomic"
      });
      return kk(`${bd}${Gk}`, {
        ...Qk,
        name: kk(`${bd}${gk(mk).nameKey}`)
      })
    }

    function Fd(kk) {
      let {
        core: mk,
        t: Gk
      } = kk;
      const [Qk, hk] = mk, ck = hk > 0 ? Math.floor(100 * Qk / hk) : 100;
      return (0, jc.jsxs)("span", {
        className: "Baf2QuestCore",
        role: "progressbar",
        "aria-label": Gk(`${bd}questCoreLabel`, {
          have: String(Qk),
          need: String(hk)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ck,
        children: [(0, jc.jsx)("span", {
          className: "Baf2QuestCoreText",
          children: Gk(`${bd}questCore`, {
            percent: String(ck)
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2QuestCoreBar",
          children: (0, jc.jsx)("span", {
            className: "Baf2QuestCoreBarFill",
            style: {
              width: `${ck}%`
            }
          })
        })]
      })
    }

    function fd(kk) {
      let {
        rows: mk,
        t: Gk
      } = kk;
      const Qk = mk.filter((kk => kk.done)).length;
      return (0, jc.jsx)("span", {
        className: "Baf2QuestSegments",
        role: "progressbar",
        "aria-label": Gk(`${bd}questStepsProgress`, {
          done: String(Qk),
          total: String(mk.length)
        }),
        "aria-valuemin": 0,
        "aria-valuemax": mk.length,
        "aria-valuenow": Qk,
        children: mk.map((kk => (0, jc.jsx)("span", {
          className: jh()("Baf2QuestSegment", {
            Done: kk.done,
            Current: kk.current
          })
        }, kk.id)))
      })
    }
    const rd = (0, Qk.memo)(kZ, sd);

    function sd(kk, mk) {
      const Gk = Gk => kk.view.itemNames[Gk] === mk.view.itemNames[Gk];
      return kk.t === mk.t && kk.extra === mk.extra && (null === kk.row.item || Gk(kk.row.item)) && kk.row.madeFor.every(Gk) && kk.row.also.every(Gk) && Od()(kk.row, mk.row)
    }

    function kZ(kk) {
      let {
        row: mk,
        view: Gk,
        t: Qk,
        extra: hk
      } = kk;
      const {
        isTouchScreen: ck
      } = (0, xh.o)(["isTouchScreen"]), xk = mk.item ? function(kk, mk, Gk) {
        return 1 !== Gk && Kd.has(kk) ? eh(mk) : null
      }(mk.key, mk.item, mk.total) : null, Hk = xk ? Qk(xk) : mk.item ? Bd(Qk, Gk.itemNames[mk.item], mk.item) : "", Jk = mk.also.map((kk => Bd(Qk, Gk.itemNames[kk], kk))), dk = Jk.join(", "), Zk = function(kk, mk) {
        var Gk;
        return mk.length < 2 ? null !== (Gk = mk[0]) && void 0 !== Gk ? Gk : "" : kk(`${bd}listAnd`, {
          rest: mk.slice(0, -1).join(kk(`${bd}listComma`)),
          last: mk[mk.length - 1]
        })
      }(Qk, [Hk, ...Jk]), jk = Qk(`${bd}${mk.key}`, {
        ...Wd(Qk, ck),
        ...Nd(mk.params),
        item: Hk,
        also: dk,
        itemList: Zk,
        total: String(mk.total)
      }), [Mk, ...nk] = jk.split("\n"), ek = mk.total > 1 && !mk.done && !mk.away;
      return (0, jc.jsxs)("li", {
        className: jh()("Baf2QuestStep", {
          Done: mk.done,
          Current: mk.current,
          JustFinished: mk.justFinished,
          Away: mk.away
        }),
        children: [!mk.done && null !== mk.item && (0, jc.jsx)(Vd, {
          item: mk.item
        }), (mk.done || null === mk.item) && (0, jc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: mk.done ? "\u2713" : "\u25cb"
        }), (0, jc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jc.jsx)("strong", {
            children: Mk
          }), nk.length > 0 && (0, jc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: nk.join(" ")
          }), !mk.done && mk.madeFor.length > 0 && (0, jc.jsx)("span", {
            className: "Baf2QuestStepNote",
            children: Qk("buildAFactory2Game:questRowFor", {
              items: mk.madeFor.map((kk => Bd(Qk, Gk.itemNames[kk], kk))).join(" \u2192 ")
            })
          }), ek && (0, jc.jsx)(zd, {
            label: Mk,
            percent: Math.round(100 * mk.amount / mk.total),
            progress: `${mk.amount.toLocaleString("en-US")}/${mk.total.toLocaleString("en-US")}`
          }), !mk.done && !mk.away && mk.chips && mk.chips.length > 0 && (0, jc.jsx)(Ad, {
            chips: mk.chips
          }), hk]
        })]
      })
    }
    const mZ = "buildAFactory2Game:",
      GZ = {
        on: "lightbulb",
        hud: "list",
        off: "eye-slash"
      },
      QZ = {
        on: `${mZ}tutorialButtonOn`,
        hud: `${mZ}tutorialButtonHud`,
        off: `${mZ}tutorialButtonOff`
      },
      hZ = {
        on: `${mZ}tutorialPickedOn`,
        hud: `${mZ}tutorialPickedHud`,
        off: `${mZ}tutorialPickedOff`
      };
    class cZ {
      constructor(kk, mk, Gk) {
        this.requests = kk, this.quests = mk, this.toasts = Gk
      }
      next() {
        const kk = function(kk) {
            return vk[(vk.indexOf(kk) + 1) % vk.length]
          }(this.quests.get().tutorial),
          mk = this.quests.setTutorial(kk);
        this.requests.send("baf2Tutorial", {
          baf2TutorialMode: kk,
          baf2TutorialSeq: mk
        }), this.toasts.show({
          baf2ToastText: [(0, Nk.Vc)({
            translationKey: hZ[kk]
          }, Nk.t.whiteUiText)],
          baf2ToastMs: 3e3,
          baf2ToastStyle: "baf2ToastInfo"
        })
      }
    }

    function xZ(kk, mk) {
      let [Gk, Qk] = mk;
      return kk(`${bd}${Gk}`, Nd(Qk))
    }

    function HZ(kk) {
      let [mk, Gk] = kk;
      return mk + JSON.stringify(Gk)
    }

    function JZ(kk) {
      let {
        goal: mk,
        t: Gk
      } = kk;
      return mk ? (0, jc.jsx)("span", {
        className: "Baf2BookGoal",
        children: Gk(`${bd}${mk}`)
      }) : null
    }

    function dZ(kk) {
      let {
        view: mk,
        t: Gk
      } = kk;
      if (!mk.name) return null;
      const Qk = uh(mk.rows);
      return (0, jc.jsxs)("li", {
        className: "Baf2BookQuest Current",
        children: [(0, jc.jsx)("span", {
          className: "Baf2BookEyebrow",
          children: Gk(`${bd}currentQuest`)
        }), (0, jc.jsx)("strong", {
          className: "Baf2BookTitle",
          children: xZ(Gk, mk.name)
        }), (0, jc.jsx)(JZ, {
          goal: mk.goal,
          t: Gk
        }), Qk.length > 1 && (0, jc.jsx)(fd, {
          rows: Qk,
          t: Gk
        }), (0, jc.jsx)("ul", {
          className: "Baf2QuestChecklist",
          children: mk.rows.map((kk => (0, jc.jsx)(rd, {
            row: kk,
            view: mk,
            t: Gk
          }, kk.id)))
        }), mk.reward && (0, jc.jsxs)("span", {
          className: "Baf2BookReward",
          children: [Gk(`${bd}questReward`), (0, jc.jsx)(Vd, {
            item: mk.reward
          }), Bd(Gk, mk.itemNames[mk.reward], mk.reward)]
        })]
      })
    }

    function ZZ(kk) {
      let {
        quest: mk,
        upcoming: Gk,
        t: Qk
      } = kk;
      return (0, jc.jsxs)("li", {
        className: jh()("Baf2BookQuest", {
          Done: mk[3],
          Upcoming: Gk
        }),
        children: [(0, jc.jsx)("span", {
          className: "Baf2BookMark",
          "aria-hidden": "true",
          children: mk[3] ? "\u2713" : "\u25cb"
        }), (0, jc.jsxs)("span", {
          className: "Baf2BookQuestText",
          children: [(0, jc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: xZ(Qk, mk)
          }), (0, jc.jsx)(JZ, {
            goal: mk[2],
            t: Qk
          })]
        })]
      })
    }

    function jZ(kk) {
      let {
        done: mk,
        total: Gk,
        t: Qk
      } = kk;
      const hk = Gk > 0 ? Math.round(100 * mk / Gk) : 0,
        ck = Qk(`${bd}questBookChapterProgress`, {
          done: String(mk),
          total: String(Gk)
        });
      return (0, jc.jsxs)("span", {
        className: "Baf2BookProgress",
        children: [(0, jc.jsx)("span", {
          className: "Baf2BookProgressBar",
          role: "progressbar",
          "aria-label": ck,
          "aria-valuemin": 0,
          "aria-valuemax": Gk,
          "aria-valuenow": mk,
          children: (0, jc.jsx)("span", {
            className: "Baf2BookProgressFill",
            style: {
              width: `${hk}%`
            }
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2BookProgressText",
          children: ck
        })]
      })
    }

    function MZ(kk) {
      let {
        view: mk,
        tier: Gk,
        quests: Qk,
        t: hk
      } = kk;
      const ck = Gk === mk.tier,
        xk = (null !== Qk && void 0 !== Qk ? Qk : []).filter((kk => !kk[4])),
        Hk = (null !== Qk && void 0 !== Qk ? Qk : []).filter((kk => kk[4])),
        Jk = xk.filter((kk => kk[3])).length,
        dk = ck && mk.name ? HZ(mk.name) : null,
        Zk = xk.findIndex((kk => !kk[3] && HZ(kk) === dk));
      return (0, jc.jsxs)("div", {
        className: "Baf2BookChapter",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2BookChapterHead",
          children: [(0, jc.jsx)("h3", {
            children: yd(hk, Gk)
          }), xk.length > 0 && (0, jc.jsx)(jZ, {
            done: Jk,
            total: xk.length,
            t: hk
          }), ck && mk.core && (0, jc.jsx)(Fd, {
            core: mk.core,
            t: hk
          })]
        }), (0, jc.jsxs)("ol", {
          className: "Baf2BookQuests",
          children: [null === Qk && ck && (0, jc.jsx)(dZ, {
            view: mk,
            t: hk
          }), xk.map(((kk, Gk) => Gk === Zk ? (0, jc.jsx)(dZ, {
            view: mk,
            t: hk
          }, HZ(kk)) : (0, jc.jsx)(ZZ, {
            quest: kk,
            upcoming: !kk[3],
            t: hk
          }, HZ(kk))))]
        }), ck && mk.side && (0, jc.jsxs)("div", {
          className: "Baf2BookSide",
          children: [(0, jc.jsx)("span", {
            className: "Baf2BookEyebrow",
            children: hk(`${bd}questSide`)
          }), (0, jc.jsx)("strong", {
            className: "Baf2BookTitle",
            children: xZ(hk, mk.side.name)
          }), (0, jc.jsx)(JZ, {
            goal: mk.side.goal,
            t: hk
          }), (0, jc.jsx)("ul", {
            className: "Baf2QuestChecklist",
            children: (0, jc.jsx)(rd, {
              row: mk.side.row,
              view: mk,
              t: hk
            })
          })]
        }), Hk.length > 0 && (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)("h4", {
            className: "Baf2BookSubhead",
            children: hk(`${bd}questBookSidesDone`)
          }), (0, jc.jsx)("ol", {
            className: "Baf2BookQuests",
            children: Hk.map((kk => (0, jc.jsx)(ZZ, {
              quest: kk,
              upcoming: !1,
              t: hk
            }, HZ(kk))))
          })]
        })]
      })
    }

    function nZ(kk) {
      var mk, Gk, ck;
      let {
        store: xk,
        tutorial: Hk,
        close: Jk
      } = kk;
      const {
        t: dk
      } = (0, Xh.F)(), jk = (0, Ed.k)(Ph, xk.get()), Mk = null !== (mk = jk.tier) && void 0 !== mk ? mk : 1, [nk, ek] = (0, Qk.useState)(null), gk = (null === nk || void 0 === nk ? void 0 : nk.at) === Mk ? nk.tier : Mk, lk = (0, Qk.useRef)(null), pk = null !== jk.chapters;
      (0, Qk.useEffect)((() => {
        var kk;
        lk.current && (lk.current.scrollTop = 0);
        const mk = null === (kk = lk.current) || void 0 === kk ? void 0 : kk.querySelector(".Baf2BookQuest.Current");
        if (lk.current && mk) {
          const kk = mk.getBoundingClientRect().bottom - lk.current.getBoundingClientRect().bottom;
          kk > 0 && (lk.current.scrollTop += Math.min(kk, mk.getBoundingClientRect().top - lk.current.getBoundingClientRect().top))
        }
      }), [gk, pk]);
      const qk = null === (Gk = jk.chapters) || void 0 === Gk ? void 0 : Gk.find((kk => {
        let [mk] = kk;
        return mk === gk
      }));
      return (0, jc.jsx)(Hx.b, {
        close: Jk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2QuestBook",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2QuestBookTitle",
          style: td,
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsx)("h2", {
              id: "baf2QuestBookTitle",
              children: dk(`${bd}questBookTitle`)
            }), (0, jc.jsx)(Jx.k, {
              className: "Baf2BookTutorialButton",
              disabled: !jk.tutorialKnown,
              ariaLabel: dk(QZ[jk.tutorial]),
              title: dk(QZ[jk.tutorial]),
              onClick: () => {
                Hk.next()
              },
              children: (0, jc.jsx)(Uh.c, {
                name: GZ[jk.tutorial]
              })
            }), (0, jc.jsx)(Jx.g, {
              onClick: Jk
            })]
          }), (0, jc.jsx)("ol", {
            className: "Baf2BookChapters",
            "aria-label": dk(`${bd}questBookChapters`),
            "data-pad-initial-area": !0,
            children: hk.slice(0, Zk()).map(((kk, mk) => {
              const Gk = mk + 1,
                {
                  kind: Qk,
                  short: hk
                } = Uk(Gk),
                ck = Xk(Gk, Mk),
                xk = ck ? dk(`${bd}coreAtomicHidden`) : yd(dk, Gk);
              return (0, jc.jsx)("li", {
                children: (0, jc.jsx)("button", {
                  type: "button",
                  className: jh()({
                    Stage: "tier" !== Qk,
                    Atomic: "atomic" === Qk,
                    Current: Gk === Mk,
                    Selected: Gk === gk
                  }),
                  disabled: Gk > Mk,
                  "aria-pressed": Gk === gk,
                  "aria-label": xk,
                  title: ck ? void 0 : xk,
                  onClick: () => {
                    ek({
                      tier: Gk,
                      at: Mk
                    })
                  },
                  children: ck ? "?" : hk
                })
              }, kk.nameKey)
            }))
          }), (0, jc.jsxs)("div", {
            ref: lk,
            className: "Baf2BookBody",
            children: [vh(jk) && gk === Mk && (0, jc.jsx)("p", {
              className: "Baf2BookEmpty",
              children: dk(`${bd}questBookAllDone`)
            }), (0, jc.jsx)(MZ, {
              view: jk,
              tier: gk,
              quests: null !== (ck = null === qk || void 0 === qk ? void 0 : qk[1]) && void 0 !== ck ? ck : null,
              t: dk
            })]
          })]
        })
      })
    }
    const eZ = "buildAFactory2Game:";

    function XZ(kk) {
      let {
        tiers: mk,
        from: Gk,
        tier: Qk,
        shown: hk,
        Ue: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Hk = mk.map(((kk, mk) => {
        const Hk = Gk + mk,
          {
            kind: Jk,
            short: dk
          } = Uk(Hk),
          Zk = Xk(Hk, Qk);
        return (0, jc.jsx)("li", {
          children: (0, jc.jsx)("button", {
            type: "button",
            className: jh()({
              Stage: "tier" !== Jk,
              Silhouette: Zk,
              Reached: Hk <= Qk,
              Current: Hk === Qk,
              Next: Hk === Qk + 1,
              Selected: Hk === hk
            }),
            disabled: Zk,
            "aria-pressed": Hk === hk,
            "aria-label": Zk ? xk(`${eZ}coreAtomicHidden`) : void 0,
            title: Zk ? void 0 : xk(`${eZ}${kk.nameKey}`),
            onClick: () => {
              ck(Hk)
            },
            children: Zk ? "?" : dk
          })
        }, kk.nameKey)
      }));
      return (0, jc.jsx)(jc.Fragment, {
        children: Hk
      })
    }

    function UZ(kk) {
      let {
        id: mk,
        label: Gk,
        tiers: Qk,
        from: hk,
        ...ck
      } = kk;
      return (0, jc.jsxs)("div", {
        className: "Baf2CoreLadderGroup",
        children: [(0, jc.jsx)("span", {
          id: mk,
          className: "Baf2CoreLadderLabel",
          children: Gk
        }), (0, jc.jsx)("ol", {
          "aria-labelledby": mk,
          children: (0, jc.jsx)(XZ, {
            ...ck,
            tiers: Qk,
            from: hk
          })
        })]
      })
    }

    function gZ(kk) {
      const {
        t: mk
      } = (0, Xh.F)(), Gk = hk.findIndex((kk => void 0 !== kk.stage)), Qk = hk.findIndex((kk => void 0 !== kk.reactorTier)), ck = Gk < 0 ? hk : hk.slice(0, Gk), xk = Gk < 0 ? [] : hk.slice(Gk, Qk < 0 ? void 0 : Qk), Jk = Qk < 0 || !Hk() ? [] : hk.slice(Qk);
      return (0, jc.jsxs)("div", {
        className: "Baf2CoreLadder",
        children: [(0, jc.jsx)(UZ, {
          ...kk,
          id: "baf2CoreTiersLabel",
          label: mk(`${eZ}coreTiersLabel`),
          tiers: ck,
          from: 1
        }), xk.length > 0 && (0, jc.jsx)(UZ, {
          ...kk,
          id: "baf2CoreStagesLabel",
          label: mk(`${eZ}coreStagesLabel`),
          tiers: xk,
          from: Gk + 1
        }), Jk.length > 0 && (0, jc.jsx)(UZ, {
          ...kk,
          id: "baf2CoreAtomicLabel",
          label: mk(`${eZ}coreAtomicLabel`),
          tiers: Jk,
          from: Qk + 1
        })]
      })
    }
    const lZ = "buildAFactory2Game:";

    function pZ(kk) {
      let {
        item: mk,
        itemNames: Gk,
        children: Qk
      } = kk;
      return (0, jc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, jc.jsx)(lh.d, {
          text: Gk[mk]
        }), Qk]
      })
    }

    function qZ(kk) {
      const mk = new Map;
      for (const {
          block: Qk
        }
        of kk.newDeposits) {
        var Gk;
        mk.set(Qk, (null !== (Gk = mk.get(Qk)) && void 0 !== Gk ? Gk : 0) + 1)
      }
      return [...mk]
    }

    function CZ(kk) {
      let {
        value: mk,
        label: Gk,
        more: Qk
      } = kk;
      return (0, jc.jsxs)("li", {
        children: [(0, jc.jsx)("strong", {
          children: mk
        }), (0, jc.jsx)("span", {
          children: Gk
        }), Qk > 0 && (0, jc.jsxs)("em", {
          children: ["+", Qk]
        })]
      })
    }

    function oZ(kk) {
      let {
        items: mk,
        itemNames: Gk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), [ck, xk] = (0, Qk.useState)(null), Hk = null !== ck && mk.includes(ck) ? ck : null;
      return (0, jc.jsxs)("div", {
        className: "Baf2CoreRecipes",
        children: [(0, jc.jsx)("div", {
          className: "Baf2CoreGainLabel",
          children: hk(`${lZ}coreRewardUnlocks`)
        }), (0, jc.jsx)("ul", {
          children: mk.map((kk => (0, jc.jsx)("li", {
            children: (0, jc.jsx)("button", {
              type: "button",
              className: jh()("Baf2PanelIcon", {
                Picked: kk === Hk
              }),
              title: (0, Wh.h)(hk, kk),
              "aria-label": (0, Wh.h)(hk, kk),
              "aria-pressed": kk === Hk,
              onClick: () => {
                xk(kk === Hk ? null : kk)
              },
              children: (0, jc.jsx)(gh.b, {
                itemName: kk,
                amount: 0
              })
            })
          }, kk)))
        }), (0, jc.jsxs)("p", {
          className: "Baf2CoreRecipeName",
          children: [null !== Hk && (0, jc.jsxs)(jc.Fragment, {
            children: [(0, jc.jsx)(lh.d, {
              text: Gk[Hk]
            }), " \xb7 ", (0, jc.jsx)(lh.d, {
              text: Gk[Ik(Hk)]
            })]
          }), null === Hk && hk(`${lZ}coreRecipeTap`)]
        })]
      })
    }

    function RZ(kk) {
      var mk, Gk;
      let {
        def: Qk,
        tier: hk,
        itemNames: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Hk = hk > 1 ? gk(hk - 1) : void 0, Jk = Math.round(2 * Qk.islandRadius), dk = Hk ? Math.round(2 * Hk.islandRadius) : Jk, Zk = hk >= 3 ? nQ(hk) : null;
      return (0, jc.jsxs)("div", {
        className: "Baf2CoreGains",
        children: [(0, jc.jsxs)("ul", {
          className: jh()("Baf2CoreStats", {
            Four: null !== Zk
          }),
          children: [(0, jc.jsx)(CZ, {
            value: `${Jk}\xd7${Jk}`,
            label: xk(`${lZ}coreStatIsland`),
            more: Jk - dk
          }), (0, jc.jsx)(CZ, {
            value: String(Qk.machineAllowance),
            label: xk(`${lZ}coreStatMachines`),
            more: Qk.machineAllowance - (null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.machineAllowance) && void 0 !== mk ? mk : Qk.machineAllowance)
          }), (0, jc.jsx)(CZ, {
            value: String(Qk.beltAllowance),
            label: xk(`${lZ}coreStatBelts`),
            more: Qk.beltAllowance - (null !== (Gk = null === Hk || void 0 === Hk ? void 0 : Hk.beltAllowance) && void 0 !== Gk ? Gk : Qk.beltAllowance)
          }), null !== Zk && (0, jc.jsx)(CZ, {
            value: String(Zk),
            label: xk(`${lZ}coreStatStorage`),
            more: Zk - (Hk ? nQ(hk - 1) : Zk)
          })]
        }), Qk.reward && (0, jc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xk(`${lZ}coreRewardItem`)
          }), (0, jc.jsx)(pZ, {
            item: Qk.reward,
            itemNames: ck
          })]
        }), Qk.newDeposits.length > 0 && (0, jc.jsxs)("div", {
          className: "Baf2CoreGainRow",
          children: [(0, jc.jsx)("div", {
            className: "Baf2CoreGainLabel",
            children: xk(Qk.newDeposits.length > 1 ? `${lZ}coreRewardDeposits` : `${lZ}coreRewardDeposit`)
          }), qZ(Qk).map((kk => {
            let [mk, Gk] = kk;
            return (0, jc.jsx)(pZ, {
              item: mk,
              itemNames: ck,
              children: Gk > 1 && ` \xd7${Gk}`
            }, mk)
          }))]
        }), Qk.unlocks.length > 0 && (0, jc.jsx)(oZ, {
          items: Qk.unlocks,
          itemNames: ck
        }), (0, jc.jsx)(PZ, {
          tier: hk
        })]
      })
    }

    function PZ(kk) {
      let {
        tier: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), Qk = Gh[mk];
      if (!Qk) return null;
      const hk = mh(mk, 0, 0).barrierMax !== mh(mk - 1, 0, 0).barrierMax;
      return (0, jc.jsxs)("span", {
        className: "Baf2CoreRewardItem",
        children: [(0, jc.jsx)("span", {
          className: "Baf2PanelIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: hk ? yQ.Chestplate : AQ,
            amount: 0
          })
        }), Gk(`${lZ}gearPerkLine`, {
          perk: Gk(`${lZ}${Qk}`)
        })]
      })
    }

    function LZ(kk, mk) {
      return null === kk ? mk : kk.value
    }

    function iZ(kk, mk, Gk, Qk) {
      return null === kk || Gk - kk.atMs >= Qk ? null : Object.is(kk.value, mk) ? kk.armed ? null : kk : kk.armed ? kk : {
        ...kk,
        armed: !0
      }
    }

    function IZ(kk, mk) {
      const Gk = mk.filter((mk => {
        var Gk;
        return !1 !== (null === (Gk = kk.get(mk)) || void 0 === Gk ? void 0 : Gk.value)
      }));
      for (const [Qk, hk] of kk) hk.value && !mk.includes(Qk) && Gk.push(Qk);
      return Gk
    }

    function TZ(kk, mk) {
      const [Gk, hk] = (0, Qk.useState)((() => new Map)), ck = () => {
        hk((mk => function(kk, mk, Gk, Qk) {
          var hk;
          let ck = null;
          for (const [xk, Hk] of kk) {
            const hk = iZ(Hk, mk(xk), Gk, Qk);
            hk !== Hk && (ck ??= new Map(kk), null === hk ? ck.delete(xk) : ck.set(xk, hk))
          }
          return null !== (hk = ck) && void 0 !== hk ? hk : kk
        }(mk, kk, Date.now(), Rh.c)))
      };
      (0, Qk.useEffect)((() => {
        ck()
      }), [mk]), (0, Qk.useEffect)((() => {
        if (0 === Gk.size) return;
        const kk = Math.min(...[...Gk.values()].map((kk => kk.atMs))),
          mk = setTimeout(ck, Math.max(0, kk + Rh.c - Date.now()) + 1);
        return () => {
          clearTimeout(mk)
        }
      }), [Gk, mk]);
      return [Gk, (mk, Gk) => {
        hk((Qk => {
          const hk = new Map(Qk);
          return hk.set(mk, function(kk, mk, Gk) {
            return {
              value: kk,
              atMs: Gk,
              armed: !Object.is(kk, mk)
            }
          }(Gk, kk(mk), Date.now())), hk
        }))
      }]
    }
    const vZ = "buildAFactory2Game:";

    function SZ(kk) {
      let {
        message: mk,
        itemNames: Gk
      } = kk;
      const hk = qx(),
        {
          t: ck
        } = (0, Xh.F)(),
        [xk, Hk] = (0, Qk.useState)(!1),
        [Jk, dk] = function(kk) {
          const [mk, Gk] = TZ((mk => kk.includes(mk)), kk);
          return [IZ(mk, kk), Gk]
        }(mk.baf2CoreBankPaused),
        Zk = new Set(Jk),
        jk = [...mk.baf2CoreBanked];
      for (const Qk of Zk) jk.some((kk => {
        let [mk] = kk;
        return mk === Qk
      })) || jk.push([Qk, 0]);
      return 0 === jk.length ? null : (0, jc.jsxs)("div", {
        className: "Baf2CoreBank",
        children: [(0, jc.jsxs)("button", {
          type: "button",
          className: "Baf2CoreBankSummary",
          "aria-expanded": xk,
          onClick: () => {
            Hk(!xk)
          },
          children: [(0, jc.jsx)("span", {
            className: "Baf2CoreBankTitle",
            children: ck(`${vZ}coreBankedLater`)
          }), (0, jc.jsx)("span", {
            className: "Baf2CoreBankIcons",
            children: jk.map((kk => {
              let [mk, Gk] = kk;
              const Qk = Zk.has(mk);
              return (0, jc.jsxs)("span", {
                className: jh()({
                  Paused: Qk
                }),
                title: Qk ? ck(`${vZ}coreBankPausedTag`) : void 0,
                children: [(0, jc.jsx)("span", {
                  className: "Baf2PanelIcon",
                  children: (0, jc.jsx)(gh.b, {
                    itemName: mk,
                    amount: 0
                  })
                }), Gk, Qk && (0, jc.jsx)(Uh.c, {
                  name: "pause"
                })]
              }, mk)
            }))
          }), (0, jc.jsx)(Uh.c, {
            name: xk ? "angle-up" : "angle-down"
          })]
        }), xk && (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)("ul", {
            children: jk.map((kk => {
              let [mk, Qk] = kk;
              const xk = Zk.has(mk);
              return (0, jc.jsxs)("li", {
                children: [(0, jc.jsxs)(pZ, {
                  item: mk,
                  itemNames: Gk,
                  children: [(0, jc.jsx)("span", {
                    className: "Baf2CoreBankAmount",
                    children: Qk
                  }), xk && (0, jc.jsx)("em", {
                    className: "Baf2CoreBankPausedTag",
                    children: ck(`${vZ}coreBankPausedTag`)
                  })]
                }), (0, jc.jsxs)("span", {
                  className: "Baf2CoreBankActions",
                  children: [(0, jc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton",
                    disabled: 0 === Qk,
                    onClick: () => {
                      hk.send(pk, {
                        baf2CoreAction: "withdraw",
                        baf2CoreItem: mk,
                        baf2CoreAmount: Qk
                      })
                    },
                    children: ck(`${vZ}coreTake`)
                  }), (0, jc.jsx)("button", {
                    type: "button",
                    className: "Baf2CoreBankButton Secondary",
                    onClick: () => {
                      hk.send(pk, {
                        baf2CoreAction: "bankPause",
                        baf2CoreItem: mk
                      }), dk(mk, !xk)
                    },
                    children: ck(xk ? `${vZ}coreBankResume` : `${vZ}coreBankStop`)
                  })]
                })]
              }, mk)
            }))
          }), (0, jc.jsx)("p", {
            className: "Baf2CoreHint",
            children: ck(`${vZ}coreBankNote`)
          })]
        })]
      })
    }
    const uZ = "buildAFactory2Game:";

    function DZ(kk) {
      const mk = Math.max(0, Math.floor(kk));
      return `${Math.floor(mk/60)}:${String(mk%60).padStart(2,"0")}`
    }

    function aZ(kk) {
      let {
        item: mk
      } = kk;
      return (0, jc.jsx)("div", {
        className: "Baf2PanelIcon",
        children: (0, jc.jsx)(gh.b, {
          itemName: mk,
          amount: 0
        })
      })
    }

    function wZ() {
      return (0, jc.jsx)("div", {
        className: "Baf2PanelIcon Baf2CoreChargeBolt",
        children: (0, jc.jsx)(Uh.c, {
          name: "bolt"
        })
      })
    }

    function EZ(kk) {
      let {
        charge: mk,
        hint: Gk,
        itemNames: Qk
      } = kk;
      const hk = qx(),
        {
          t: ck
        } = (0, Xh.F)(),
        [xk, Hk, Jk, dk, Zk, jk, Mk] = mk,
        [nk, ek] = function(kk) {
          var mk;
          const [Gk, Qk] = TZ((() => kk), kk);
          return [LZ(null !== (mk = Gk.get("")) && void 0 !== mk ? mk : null, kk), kk => {
            Qk("", kk)
          }]
        }(Mk),
        Xk = nk === Mk ? jk : !nk,
        Uk = dk >= Zk,
        gk = xk.find((kk => {
          let [, mk, Gk] = kk;
          return Gk < .9 * mk
        }));
      let lk = `${uZ}coreChargeWaiting`,
        qk = {};
      return Uk ? lk = `${uZ}coreChargeDone` : nk ? lk = `${uZ}coreChargeStopped` : Xk && Gk ? (lk = `${uZ}${Gk[0]}`, qk = {
        item: (0, Wh.h)(ck, Gk[1])
      }) : Xk && gk ? (lk = `${uZ}coreChargeShort`, qk = {
        item: (0, Wh.h)(ck, gk[0])
      }) : Xk && Hk > 0 && !Jk ? lk = `${uZ}coreChargePower` : Xk && (lk = `${uZ}coreChargeRunning`), (0, jc.jsxs)("div", {
        className: jh()("Baf2CoreCharge", {
          Waiting: !Xk && !Uk,
          Done: Uk
        }),
        children: [(0, jc.jsxs)("h4", {
          children: [ck(`${uZ}coreChargeTitle`), (0, jc.jsx)("span", {
            children: ck(`${uZ}coreChargeProgress`, {
              done: DZ(dk),
              need: DZ(Zk)
            })
          })]
        }), (0, jc.jsx)("div", {
          className: "Baf2CoreChargeProgress",
          children: (0, jc.jsx)("div", {
            style: {
              width: 100 * Math.min(dk, Zk) / Zk + "%"
            }
          })
        }), (0, jc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [xk.map((kk => {
            var mk;
            let [Gk, hk, xk] = kk;
            const Hk = xk >= .9 * hk;
            return (0, jc.jsxs)("li", {
              className: jh()({
                Done: Hk,
                Short: Xk && !Hk
              }),
              children: [(0, jc.jsx)(aZ, {
                item: Gk
              }), (0, jc.jsxs)("div", {
                className: "Baf2CoreNeedText",
                children: [(0, jc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jc.jsx)(lh.d, {
                    text: null !== (mk = Qk[Gk]) && void 0 !== mk ? mk : Gk
                  }), (0, jc.jsx)("span", {
                    children: ck(`${uZ}coreChargeItem`, {
                      now: String(xk),
                      need: String(hk)
                    })
                  })]
                }), (0, jc.jsx)("div", {
                  className: "Baf2CoreBar",
                  children: (0, jc.jsx)("div", {
                    style: {
                      width: `${Math.min(100,100*xk/hk)}%`
                    }
                  })
                })]
              })]
            }, Gk)
          })), Hk > 0 && (0, jc.jsxs)("li", {
            className: jh()("Baf2CoreChargePower", {
              Short: Xk && !Jk
            }),
            children: [(0, jc.jsx)(wZ, {}), (0, jc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jc.jsx)("span", {
                  children: ck(`${uZ}coreChargePowerRow`, {
                    power: cm(Hk)
                  })
                })
              })
            })]
          })]
        }), (0, jc.jsx)("p", {
          className: "Baf2CoreHint",
          children: ck(lk, qk)
        }), !Uk && (Xk || nk) && (0, jc.jsx)("button", {
          type: "button",
          className: jh()("Baf2CoreChargeToggle", {
            Stopped: nk
          }),
          onClick: () => {
            hk.send(pk, {
              baf2CoreAction: "chargePause"
            }), ek(!nk)
          },
          children: ck(nk ? `${uZ}coreChargeRestart` : `${uZ}coreChargeStop`)
        })]
      })
    }

    function YZ(kk) {
      let {
        charge: mk,
        reached: Gk,
        itemNames: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)();
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2CoreCharge", {
          Done: Gk
        }),
        children: [(0, jc.jsxs)("h4", {
          children: [hk(`${uZ}coreChargeTitle`), (0, jc.jsx)("span", {
            children: hk(`${uZ}coreChargeSpecTime`, {
              time: DZ(mk.seconds)
            })
          })]
        }), (0, jc.jsxs)("ul", {
          className: "Baf2CoreNeeds",
          children: [mk.items.map((kk => {
            var mk;
            let {
              item: ck,
              amount: xk
            } = kk;
            return (0, jc.jsxs)("li", {
              className: jh()({
                Done: Gk
              }),
              children: [(0, jc.jsx)(aZ, {
                item: ck
              }), (0, jc.jsx)("div", {
                className: "Baf2CoreNeedText",
                children: (0, jc.jsxs)("div", {
                  className: "Baf2CoreNeedName",
                  children: [(0, jc.jsx)(lh.d, {
                    text: null !== (mk = Qk[ck]) && void 0 !== mk ? mk : ck
                  }), (0, jc.jsx)("span", {
                    children: hk(`${uZ}coreChargeSpecItem`, {
                      need: String(xk)
                    })
                  })]
                })
              })]
            }, ck)
          })), mk.powerPerS > 0 && (0, jc.jsxs)("li", {
            className: "Baf2CoreChargePower",
            children: [(0, jc.jsx)(wZ, {}), (0, jc.jsx)("div", {
              className: "Baf2CoreNeedText",
              children: (0, jc.jsx)("div", {
                className: "Baf2CoreNeedName",
                children: (0, jc.jsx)("span", {
                  children: hk(`${uZ}coreChargePowerRow`, {
                    power: cm(mk.powerPerS)
                  })
                })
              })
            })]
          })]
        })]
      })
    }
    const OZ = "buildAFactory2Game:";

    function KZ(kk) {
      let {
        def: mk,
        reached: Gk,
        banked: Qk,
        itemNames: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)();
      return (0, jc.jsx)("ul", {
        className: "Baf2CoreCost",
        children: mk.cost.map((kk => {
          let {
            item: mk,
            amount: xk
          } = kk;
          const Hk = Gk ? 0 : Qk(mk);
          return (0, jc.jsx)("li", {
            children: (0, jc.jsx)(pZ, {
              item: mk,
              itemNames: hk,
              children: (0, jc.jsx)("span", {
                className: "Baf2CoreCostAmount",
                children: Hk > 0 ? ck(`${OZ}coreBankedFor`, {
                  amount: String(Hk),
                  total: String(xk)
                }) : `\xd7${xk}`
              })
            })
          }, mk)
        }))
      })
    }

    function bZ(kk, mk) {
      if (mk >= Zk()) return kk(`${OZ}coreMaxTier`);
      const Gk = dk[mk + 1];
      return Gk && !Gk.startsWith("upgradeCore") ? kk(`${OZ}coreGateQuest`, {
        quest: kk(`${OZ}quest_${Gk}`)
      }) : kk(`${OZ}coreGateClosed`)
    }

    function tZ() {
      const {
        t: kk
      } = (0, Xh.F)(), mk = qx(), Gk = (0, Qk.useRef)(null), hk = (0, Qk.useRef)(Date.now());
      return Pd(!0, Gk), (0, jc.jsx)("div", {
        ref: Gk,
        className: "Baf2CoreGrow",
        children: (0, jc.jsx)(Jx.k, {
          className: "Baf2CoreGrowButton",
          onClick: () => {
            Date.now() - hk.current >= 600 && mk.send(pk, {
              baf2CoreAction: "submit"
            })
          },
          children: kk(`${OZ}coreGrow`)
        })
      })
    }

    function BZ(kk) {
      let {
        message: mk,
        itemNames: Gk,
        next: Qk
      } = kk;
      const hk = qx(),
        {
          t: ck
        } = (0, Xh.F)(),
        xk = mk.baf2CoreTier,
        Hk = mk.baf2CoreReady,
        Jk = mk.baf2CoreNeeds.filter((kk => {
          let [, mk, Gk, Qk] = kk;
          return Qk > 0 && mk < Gk
        })),
        dk = mk.baf2CoreNeeds.every((kk => {
          let [, mk, Gk] = kk;
          return mk >= Gk
        })),
        Zk = mk.baf2CoreKeep;
      return (0, jc.jsxs)("div", {
        className: "Baf2CoreBody",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [Hk && (0, jc.jsx)(tZ, {}), (0, jc.jsx)("h3", {
            children: ck(`${OZ}coreBring`)
          }), (0, jc.jsx)("ul", {
            className: "Baf2CoreNeeds",
            children: mk.baf2CoreNeeds.map((kk => {
              let [mk, Qk, xk, Hk] = kk;
              return (0, jc.jsxs)("li", {
                className: jh()({
                  Done: Qk >= xk
                }),
                children: [(0, jc.jsx)("div", {
                  className: "Baf2PanelIcon",
                  children: (0, jc.jsx)(gh.b, {
                    itemName: mk,
                    amount: 0
                  })
                }), (0, jc.jsxs)("div", {
                  className: "Baf2CoreNeedText",
                  children: [(0, jc.jsxs)("div", {
                    className: "Baf2CoreNeedName",
                    children: [(0, jc.jsx)(lh.d, {
                      text: Gk[mk]
                    }), (0, jc.jsxs)("span", {
                      children: [Qk, "/", xk]
                    })]
                  }), (0, jc.jsxs)("div", {
                    className: "Baf2CoreBar",
                    children: [(0, jc.jsx)("div", {
                      style: {
                        width: 100 * Qk / xk + "%"
                      }
                    }), Hk > 0 && (0, jc.jsx)("div", {
                      className: "Baf2CoreBarHeld",
                      style: {
                        width: 100 * Hk / xk + "%"
                      }
                    })]
                  })]
                }), Hk > 0 && Qk < xk && (0, jc.jsx)("button", {
                  type: "button",
                  className: "Baf2CoreDepositButton",
                  onClick: () => {
                    hk.send(pk, {
                      baf2CoreAction: "deposit",
                      baf2CoreItem: mk
                    })
                  },
                  children: ck(`${OZ}coreDeposit`, {
                    amount: String(Hk)
                  })
                })]
              }, mk)
            }))
          }), mk.baf2CoreCharge && (0, jc.jsx)(EZ, {
            charge: mk.baf2CoreCharge,
            hint: mk.baf2CoreChargeHint,
            itemNames: Gk
          }), !Hk && Jk.length > 1 && (0, jc.jsx)(Jx.k, {
            className: "Baf2CoreHandOver",
            onClick: () => {
              hk.send(pk, {
                baf2CoreAction: "submit"
              })
            },
            children: ck(`${OZ}coreHandOver`)
          }), !Hk && void 0 !== Zk && (0, jc.jsx)("p", {
            className: "Baf2CoreHint",
            children: ck(`${OZ}coreKeepRest`, {
              item: (0, Wh.h)(ck, Zk)
            })
          }), !Hk && !dk && 0 === Jk.length && void 0 === Zk && (0, jc.jsx)("p", {
            className: "Baf2CoreHint",
            children: ck(`${OZ}coreNothingHeld`)
          }), (0, jc.jsx)(SZ, {
            message: mk,
            itemNames: Gk
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jc.jsx)("h3", {
            children: ck(`${OZ}coreRewards`)
          }), (0, jc.jsx)(RZ, {
            def: Qk,
            tier: xk + 1,
            itemNames: Gk
          })]
        })]
      })
    }

    function NZ(kk) {
      let {
        message: mk,
        itemNames: Gk,
        shown: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), ck = mk.baf2CoreTier, xk = gk(Qk), Hk = Qk <= ck, Jk = new Map(mk.baf2CoreBanked), dk = !lk(ck, qk(mk)) && Qk === ck;
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2CoreBody", {
          Locked: !Hk
        }),
        children: [(0, jc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jc.jsx)("h3", {
            children: hk(Hk ? `${OZ}coreItTook` : `${OZ}coreItNeeds`)
          }), 0 === xk.cost.length && (0, jc.jsx)("p", {
            className: "Baf2CoreHint",
            children: hk(`${OZ}coreTierStart`)
          }), xk.cost.length > 0 && (0, jc.jsx)(KZ, {
            def: xk,
            reached: Hk,
            banked: kk => {
              var mk;
              return function(kk, mk, Gk, Qk) {
                let hk = kk;
                for (let xk = mk + 2; xk <= Gk; xk++) {
                  var ck;
                  const kk = gk(xk).cost.find((kk => kk.item === Qk)),
                    mk = Math.min(hk, null !== (ck = null === kk || void 0 === kk ? void 0 : kk.amount) && void 0 !== ck ? ck : 0);
                  if (xk === Gk) return mk;
                  hk -= mk
                }
                return 0
              }(null !== (mk = Jk.get(kk)) && void 0 !== mk ? mk : 0, ck, Qk, kk)
            },
            itemNames: Gk
          }), xk.charge && (0, jc.jsx)(YZ, {
            charge: xk.charge,
            reached: Hk,
            itemNames: Gk
          }), dk && (0, jc.jsxs)(jc.Fragment, {
            children: [(0, jc.jsx)("p", {
              className: "Baf2CoreHint",
              children: bZ(hk, ck)
            }), (0, jc.jsx)(SZ, {
              message: mk,
              itemNames: Gk
            })]
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2CoreColumn",
          children: [(0, jc.jsx)("h3", {
            children: hk(Hk ? `${OZ}coreGave` : `${OZ}coreLockedRewards`)
          }), (0, jc.jsx)(RZ, {
            def: xk,
            tier: Qk,
            itemNames: Gk
          })]
        })]
      })
    }

    function WZ(kk, mk) {
      const {
        key: Gk,
        params: Qk
      } = nk(mk - 1, {
        tier: "coreLockedHint",
        stage: "coreLockedStageHint",
        atomic: "coreLockedAtomicHint"
      });
      return kk(`${OZ}${Gk}`, Qk)
    }
    const VZ = "buildAFactory2Game:",
      zZ = {
        coreTierReached: "coreStageReached",
        coreTierNext: "coreStageNext",
        coreTierLocked: "coreStageLocked"
      },
      AZ = {
        coreTierReached: "coreAtomicReached",
        coreTierNext: "coreAtomicNext",
        coreTierLocked: "coreAtomicLocked"
      };

    function yZ(kk) {
      let {
        view: mk,
        close: Gk,
        askIslands: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), [xk, Hk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        if (!xk) return;
        const kk = window.setTimeout((() => {
          Hk(!1)
        }), Rh.c);
        return () => {
          window.clearTimeout(kk)
        }
      }), [xk]);
      const {
        message: Jk,
        itemNames: dk
      } = mk, Zk = Jk.baf2CoreTier, jk = gk(Zk), Mk = lk(Zk, qk(Jk)), [Xk, Uk] = Jk.baf2CoreMachines, [pk, Ck] = Jk.baf2CoreBelts, Rk = Jk.baf2CoreStorage, Pk = Jk.baf2CoreReady, [Lk, ik] = (0, Qk.useState)(null), Ik = (null === Lk || void 0 === Lk ? void 0 : Lk.at) === Zk && Lk.ready === Pk ? Lk.tier : Mk ? Zk + 1 : Zk;
      let Tk = "coreTierLocked";
      Ik <= Zk ? Tk = "coreTierReached" : Ik === Zk + 1 && (Tk = "coreTierNext");
      const vk = ck(`${VZ}${gk(Ik).nameKey}`),
        Sk = Ik === Zk + 1 ? Mk : null,
        uk = nk(Ik, {
          tier: Tk,
          stage: zZ[Tk],
          atomic: AZ[Tk]
        }),
        Dk = ck(`${VZ}${uk.key}`, {
          ...uk.params,
          name: vk
        }),
        ak = nk(Zk, ek),
        wk = ck(`${VZ}${ak.key}`, {
          ...ak.params,
          name: ck(`${VZ}${jk.nameKey}`)
        });
      return (0, jc.jsx)(Hx.b, {
        close: Gk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2CoreOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2CorePanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2CoreTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2CoreTitle",
                children: ck(`${VZ}coreTitle`)
              }), void 0 !== Jk.baf2CoreIslandName && (0, jc.jsx)("p", {
                className: "Baf2CoreIsland",
                children: Jk.baf2CoreIslandName
              }), (0, jc.jsxs)("p", {
                className: "Baf2CoreStatus",
                children: [(0, jc.jsx)("span", {
                  children: wk
                }), (0, jc.jsx)("span", {
                  className: jh()({
                    Full: Xk >= Uk
                  }),
                  children: ck(`${VZ}coreMachineCount`, {
                    amount: String(Xk),
                    total: String(Uk)
                  })
                }), (0, jc.jsx)("span", {
                  className: jh()({
                    Full: pk >= Ck
                  }),
                  children: ck(`${VZ}coreBeltCount`, {
                    amount: String(pk),
                    total: String(Ck)
                  })
                }), void 0 !== Rk && (0, jc.jsx)("span", {
                  className: jh()({
                    Full: Rk[0] >= Rk[1]
                  }),
                  children: ck(`${VZ}coreStorageCount`, {
                    amount: String(Rk[0]),
                    total: String(Rk[1])
                  })
                })]
              })]
            }), (0, jc.jsxs)("div", {
              className: "Baf2CoreHeaderActions",
              children: [Jk.baf2CoreIslands && (0, jc.jsx)(Jx.d, {
                className: "Baf2CoreIslandsButton",
                disabled: xk,
                onClick: () => {
                  Hk(!0), hk()
                },
                children: ck(`${VZ}islandsOpenButton`)
              }), (0, jc.jsx)(Jx.g, {
                onClick: Gk
              })]
            })]
          }), (0, jc.jsx)(gZ, {
            tier: Zk,
            shown: Ik,
            Ue: kk => {
              ik({
                tier: kk,
                at: Zk,
                ready: Pk
              })
            }
          }), (0, jc.jsxs)("p", {
            className: "Baf2CoreLadderCaption",
            children: [Dk, Ik > Zk + 1 && (0, jc.jsx)("span", {
              className: "Baf2CoreLockedHint",
              children: WZ(ck, Ik)
            })]
          }), 6 === Ik && Ik > Zk && (0, jc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ck(`${VZ}coreStagesNote`)
          }), 11 === Ik && Ik > Zk && (0, jc.jsx)("p", {
            className: "Baf2CoreLadderCaption Baf2CoreStagesNote",
            children: ck(`${VZ}coreAtomicNote`)
          }), Sk && (0, jc.jsx)(BZ, {
            message: Jk,
            itemNames: dk,
            next: Sk
          }), !Sk && (0, jc.jsx)(NZ, {
            message: Jk,
            itemNames: dk,
            shown: Ik
          })]
        })
      })
    }
    const FZ = {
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
    const fZ = [{
      item: "Machine Parts",
      nameKey: "item:machineParts",
      useKey: "buildAFactory2Game:dropSalvageParts"
    }, {
      item: yh,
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

    function rZ(kk) {
      return kk.baf2DropCometOreOnly ? "dropCometOre" : kk.baf2DropCometIsotope ? "seed" === kk.baf2DropCometIsotope ? "dropCometIsotopeSeed" : "dropCometIsotope" : "dropCometDistance"
    }

    function sZ(kk) {
      let {
        message: mk,
        quests: Gk,
        close: hk,
        leave: ck
      } = kk;
      const xk = qx(),
        {
          t: Hk
        } = (0, Xh.F)(),
        Jk = (0, Ed.k)(Ph, Gk.get()),
        dk = function(kk) {
          var mk;
          if (!Sk(kk.tutorial)) return null;
          const Gk = kk.rows.find((kk => kk.current)),
            Qk = Gk ? FZ[Gk.key] : void 0;
          return null !== (mk = null !== Qk && void 0 !== Qk ? Qk : kk.side ? FZ[kk.side.row.key] : void 0) && void 0 !== mk ? mk : null
        }(Jk),
        Zk = null === Jk.tier || rh(Jk.tier),
        jk = Zk ? fZ : fZ.filter((kk => {
          let {
            item: mk
          } = kk;
          return mk !== yh
        })),
        [Mk, nk] = (0, Qk.useState)(null),
        ek = null !== Mk && void 0 !== Mk ? Mk : !mk.baf2DropFoundSalvage && Zk,
        Xk = mk.baf2DropRuinDistance,
        Uk = mk.baf2DropComet,
        gk = mk.baf2DropOldWorks,
        lk = mk.baf2DropGrove,
        pk = function(kk) {
          return 2 + Number(void 0 !== kk.baf2DropComet) + Number(!!kk.baf2DropOwedComet || void 0 !== kk.baf2DropOwedWaitMinutes) + Number(void 0 !== kk.baf2DropDigDistance) + Number(void 0 !== kk.baf2DropOldWorks) + Number(void 0 !== kk.baf2DropGrove)
        }(mk),
        qk = kk => {
          xk.send("baf2Drop", {
            baf2DropTo: kk
          }), ck()
        };
      let Ck = Hk("buildAFactory2Game:dropRuinNone");
      if (null !== Xk) {
        let kk = mk.baf2DropRuinUnderground ? "dropRuinUnderground" : "dropRuinSurface";
        mk.baf2DropRuinOldWorks && (kk = "dropRuinOldWorks");
        const Gk = void 0 === mk.baf2DropRuinCluster ? Hk("buildAFactory2Game:dropRuinOpen") : Hk("buildAFactory2Game:dropRuinCluster", {
          count: String(mk.baf2DropRuinCluster)
        });
        Ck = `${Hk(`buildAFactory2Game:${kk}`,{distance:String(Xk)})} ${Gk}`
      }
      let Rk = Hk("buildAFactory2Game:dropBelowDescription");
      void 0 !== mk.baf2DropBelowLook && (Rk = Hk("buildAFactory2Game:dropBelowLook", {
        look: Hk(mk.baf2DropBelowLook)
      }));
      const Pk = "buildAFactory2Game:wildsRegion_survivorGrove" === mk.baf2DropBelowLook ? "dropGroveMiddle" : "dropGroveDescription",
        Lk = dc(Hk, 60 * function(kk) {
          const [mk, Gk] = (0, Qk.useState)((() => Date.now())), [hk, ck] = (0, Qk.useState)(mk);
          return (0, Qk.useEffect)((() => {
            const kk = Date.now();
            Gk(kk), ck(kk)
          }), [kk]), (0, Qk.useEffect)((() => {
            const kk = window.setInterval((() => {
              ck(Date.now())
            }), 1e4);
            return () => {
              window.clearInterval(kk)
            }
          }), []), Math.max(1, kk.baf2DropRenewMinutes - Math.floor((hk - mk) / 6e4))
        }(mk)),
        ik = function(kk, mk, Gk) {
          return "ruin" === kk && !Gk || "owed" === kk && !mk.baf2DropOwedComet ? null : kk
        }(dk, mk, null !== Xk),
        Ik = function(kk) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          return jh()("Baf2DropTile", ...Gk, {
            Wanted: ik === kk
          })
        };
      return (0, jc.jsx)(Hx.b, {
        close: hk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay",
        children: (0, jc.jsxs)("section", {
          className: jh()("Baf2Panel Baf2DropMap", {
            Many: pk >= 5
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2DropMapTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2DropMapTitle",
                children: Hk("buildAFactory2Game:dropMapTitle")
              }), (0, jc.jsx)("p", {
                children: Hk("buildAFactory2Game:dropMapSubtitle")
              })]
            }), (0, jc.jsx)(Jx.g, {
              onClick: hk
            })]
          }), (0, jc.jsxs)("div", {
            className: "Baf2DropTiles",
            children: [void 0 !== Uk && (0, jc.jsxs)(Jx.B, {
              className: Ik("comet", "Baf2DropComet"),
              onClick: () => {
                qk("comet")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropComet")
              }), (0, jc.jsx)("span", {
                children: Hk(`buildAFactory2Game:${rZ(mk)}`, {
                  distance: String(Uk)
                })
              })]
            }), mk.baf2DropOwedComet && (0, jc.jsxs)(Jx.B, {
              className: Ik("owed", "Baf2DropComet"),
              onClick: () => {
                qk("owed")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropOwedComet")
              }), (0, jc.jsx)("span", {
                children: mk.baf2DropOwedIsotope ? Hk("buildAFactory2Game:dropOwedIsotopeDescription") : Hk("buildAFactory2Game:dropOwedCometDescription")
              })]
            }), void 0 !== mk.baf2DropOwedWaitMinutes && (0, jc.jsxs)(Jx.B, {
              className: Ik("owed", "Baf2DropComet"),
              disabled: !0,
              onClick: () => {},
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropOwedComet")
              }), (0, jc.jsx)("span", {
                children: Hk("buildAFactory2Game:dropOwedCometWait", {
                  minutes: String(mk.baf2DropOwedWaitMinutes)
                })
              })]
            }), (0, jc.jsxs)(Jx.d, {
              className: Ik("below"),
              onClick: () => {
                qk("below")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropBelow")
              }), (0, jc.jsx)("span", {
                children: Rk
              })]
            }), void 0 !== mk.baf2DropDigDistance && (0, jc.jsxs)(Jx.p, {
              className: Ik("dig"),
              onClick: () => {
                qk("dig")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropDig")
              }), (0, jc.jsx)("span", {
                children: Hk("buildAFactory2Game:dropDigDescription", {
                  distance: String(mk.baf2DropDigDistance),
                  y: Jc(mk.baf2DropDigY)
                })
              })]
            }), void 0 !== lk && (0, jc.jsxs)(Jx.p, {
              className: Ik("grove", "Baf2DropGrove"),
              onClick: () => {
                qk("grove")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropGrove")
              }), (0, jc.jsx)("span", {
                children: Hk(`buildAFactory2Game:${Pk}`, {
                  distance: String(lk)
                })
              })]
            }), (0, jc.jsxs)(Jx.k, {
              className: Ik("ruin"),
              disabled: null === Xk,
              onClick: () => {
                qk("ruin")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropRuin")
              }), (0, jc.jsx)("span", {
                children: Ck
              })]
            }), void 0 !== gk && (0, jc.jsxs)(Jx.S, {
              className: Ik("works"),
              onClick: () => {
                qk("works")
              },
              children: [(0, jc.jsx)("strong", {
                children: Hk("buildAFactory2Game:dropOldWorks")
              }), (0, jc.jsx)("span", {
                children: Hk("buildAFactory2Game:dropOldWorksDescription", {
                  distance: String(gk)
                })
              })]
            })]
          }), (0, jc.jsx)("p", {
            className: "Baf2DropRenew",
            children: Hk("buildAFactory2Game:dropRenew", {
              time: Lk
            })
          }), (0, jc.jsxs)("details", {
            className: "Baf2DropSalvage",
            open: ek,
            onToggle: kk => {
              kk.currentTarget.open !== ek && nk(kk.currentTarget.open)
            },
            children: [(0, jc.jsx)("summary", {
              children: Hk("buildAFactory2Game:dropSalvageWhat")
            }), (0, jc.jsx)("p", {
              children: Hk("buildAFactory2Game:dropSalvageIntro")
            }), (0, jc.jsx)("ul", {
              children: jk.map((kk => {
                let {
                  item: mk,
                  nameKey: Gk,
                  useKey: Qk,
                  params: hk
                } = kk;
                return (0, jc.jsxs)("li", {
                  children: [(0, jc.jsx)("span", {
                    className: "Baf2PanelIcon",
                    children: (0, jc.jsx)(gh.b, {
                      itemName: mk,
                      amount: 0
                    })
                  }), (0, jc.jsxs)("span", {
                    children: [(0, jc.jsx)("strong", {
                      children: Hk(Gk)
                    }), ": ", Hk(Qk, hk)]
                  })]
                }, mk)
              }))
            })]
          })]
        })
      })
    }
    const kj = "buildAFactory2Game:";

    function mj(kk, mk) {
      return kk.sendIslandEdit(Qm, {
        baf2CoopAction: "leave",
        baf2IslandId: mk.baf2IslandId
      })
    }

    function Gj(kk) {
      let {
        card: mk,
        canRename: Gk,
        done: hk,
        t: ck
      } = kk;
      const xk = qx(),
        [Hk, Jk] = (0, Qk.useState)(mk.baf2IslandName),
        dk = kd(Hk),
        Zk = "" === dk || md(dk),
        jk = () => {
          !Zk && Gk && (dk !== mk.baf2IslandName ? hk(xk.sendIslandEdit(Gm, {
            baf2IslandsAction: "rename",
            baf2IslandId: mk.baf2IslandId,
            baf2IslandName: dk
          })) : hk(null))
        },
        Mk = () => {
          hk(null)
        };
      return (0, jc.jsxs)("div", {
        className: "Baf2IslandForm",
        ...od(Mk),
        children: [(0, jc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [ck(`${kj}islandsRenameLabel`), (0, jc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Hk,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Rd,
            onChange: kk => {
              Jk(kk.target.value)
            },
            ...Cd(jk, Mk)
          })]
        }), "" === dk && (0, jc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ck(`${kj}islandsRenameEmpty`)
        }), md(dk) && (0, jc.jsx)("p", {
          className: "Baf2IslandFormNote",
          children: ck(`${kj}islandsNameReserved`)
        }), (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jc.jsx)(Jx.p, {
            disabled: Zk || !Gk,
            onClick: jk,
            children: ck(`${kj}islandsRenameSave`)
          }), (0, jc.jsx)(Jx.d, {
            onClick: Mk,
            children: ck(`${kj}islandsCancel`)
          })]
        })]
      })
    }

    function Qj(kk) {
      let {
        card: mk,
        canDelete: Gk,
        done: hk,
        t: ck
      } = kk;
      const xk = qx(),
        [Hk, Jk] = (0, Qk.useState)(""),
        dk = function(kk, mk) {
          return kd(kk).toLowerCase() === kd(mk).toLowerCase()
        }(Hk, mk.baf2IslandName),
        Zk = () => {
          dk && Gk && hk(xk.sendIslandEdit(Gm, {
            baf2IslandsAction: "deleteIsland",
            baf2IslandId: mk.baf2IslandId
          }))
        },
        jk = () => {
          hk(null)
        },
        Mk = jd("name"),
        [nk, ek = ""] = ck(`${kj}islandsDeleteConfirm`, {
          name: Mk
        }).split(Mk);
      return (0, jc.jsxs)("div", {
        className: "Baf2IslandForm Delete",
        ...od(jk),
        children: [(0, jc.jsxs)("label", {
          className: "Baf2IslandFormLabel",
          children: [(0, jc.jsxs)("span", {
            children: [nk, (0, jc.jsx)("strong", {
              children: mk.baf2IslandName
            }), ek]
          }), (0, jc.jsx)("input", {
            type: "text",
            className: "Baf2IslandInput",
            value: Hk,
            maxLength: 24,
            autoComplete: "off",
            spellCheck: !1,
            enterKeyHint: "done",
            autoFocus: !0,
            onFocus: Rd,
            onChange: kk => {
              Jk(kk.target.value)
            },
            ...Cd(Zk, jk)
          })]
        }), gd(mk) && (0, jc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ck(`${kj}islandsDeleteLeftBack`)
        }), (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons",
          children: [(0, jc.jsx)(Jx.S, {
            disabled: !dk || !Gk,
            onClick: Zk,
            children: ck(`${kj}islandsDeleteForGood`)
          }), (0, jc.jsx)(Jx.d, {
            onClick: jk,
            children: ck(`${kj}islandsCancel`)
          })]
        })]
      })
    }

    function hj(kk) {
      let {
        members: mk,
        t: Gk
      } = kk;
      const Qk = mk.length;
      return (0, jc.jsxs)("p", {
        className: "Baf2IslandMembers",
        children: [(0, jc.jsxs)("span", {
          children: [1 === Qk ? Gk(`${kj}islandsPlayersOne`) : Gk(`${kj}islandsPlayers`, {
            count: String(Qk)
          }), " "]
        }), mk.map(((kk, mk) => (0, jc.jsxs)("span", {
          className: jh()("Baf2IslandMember", {
            Here: kk.baf2MemberHere
          }),
          title: kk.baf2MemberHere ? Gk(`${kj}islandsPlayerHere`) : void 0,
          children: [kk.baf2MemberName, mk < Qk - 1 ? ", " : ""]
        }, kk.baf2MemberKey)))]
      })
    }

    function cj(kk) {
      let {
        card: mk,
        answered: Gk,
        nowMs: hk,
        t: ck
      } = kk;
      const xk = qx(),
        [Hk, Jk] = (0, Qk.useState)(new Map),
        dk = gd(mk);
      if (!dk) return null;
      return (0, jc.jsxs)("div", {
        className: "Baf2IslandLeft",
        children: [(0, jc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: ck(`${kj}islandsLeftTitle`)
        }), (0, jc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: dk.left.map((kk => {
            const Qk = kk.baf2LeftKey,
              Zk = pd(Hk.get(Qk), Gk, hk),
              jk = function(kk) {
                return 1 === kk ? [`${FJ}islandsLeftItemsOne`] : [`${FJ}islandsLeftItems`, {
                  count: String(kk)
                }]
              }(kk.baf2LeftItems);
            return (0, jc.jsx)("li", {
              className: jh()("Baf2IslandPerson", {
                Pending: Zk
              }),
              children: (0, jc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2LeftName
                }), (0, jc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: ck(jk[0], jk[1])
                }), dk.claim && (0, jc.jsx)(Jx.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: Zk,
                  onClick: () => {
                    (kk => {
                      const Gk = xk.sendIslandEdit(Qm, {
                        baf2CoopAction: "claim",
                        baf2IslandId: mk.baf2IslandId,
                        baf2LeftKey: kk
                      });
                      Jk((mk => new Map(mk).set(kk, {
                        atMs: Date.now(),
                        answer: Gk
                      })))
                    })(Qk)
                  },
                  children: ck(`${kj}islandsClaim`)
                })]
              })
            }, Qk)
          }))
        }), dk.goThere && (0, jc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: ck(`${kj}islandsClaimGoThere`)
        })]
      })
    }

    function xj(kk) {
      let {
        card: mk,
        view: Gk,
        blocked: hk,
        maxIslands: ck,
        answered: xk,
        nowMs: Hk,
        done: Jk,
        openSocial: dk,
        t: Zk
      } = kk;
      const jk = qx(),
        [Mk, nk] = (0, Qk.useState)(new Map),
        [ek, Xk] = (0, Qk.useState)(new Map),
        [Uk, gk] = (0, Qk.useState)(null),
        lk = (0, Qk.useRef)(null);
      Td(lk);
      const pk = mk.baf2IslandId,
        qk = mk.baf2IslandCoop,
        Ck = null !== qk && void 0 !== qk && qk.baf2CoopMembers.some((kk => kk.baf2MemberKey === Uk)) ? Uk : null,
        Rk = function(kk, mk) {
          const Gk = kk.baf2IslandCoop;
          return Gk && ld(Gk) || null !== mk ? void 0 : kk.baf2IslandInvitable
        }(mk, hk),
        Pk = function(kk, mk) {
          const Gk = kk.baf2IslandCoop;
          return Gk && ld(Gk) ? {
            key: `${FJ}islandsCoopFull`,
            params: {
              max: String(Gk.baf2CoopMax)
            }
          } : void 0 !== kk.baf2IslandInvitable && null === mk || Gk && !Gk.baf2CoopManageHere ? null : "degraded" === mk || "stuck" === mk ? {
            key: `${FJ}islandsInviteNotLoaded`
          } : null === mk || function(kk) {
            return "notHome" === kk || "wilds" === kk || "visiting" === kk
          }(mk) || cd(mk) ? {
            key: `${FJ}islandsInviteGoThere`
          } : {
            key: `${FJ}islandsInviteBusy`
          }
        }(mk, hk),
        Lk = () => {
          var kk;
          gk(null), null === (kk = lk.current) || void 0 === kk || kk.focus()
        };
      return (0, jc.jsxs)("div", {
        ref: lk,
        tabIndex: -1,
        className: "Baf2IslandForm Baf2IslandPeople",
        ...od(null === Ck ? Jk : Lk),
        children: [qk && (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)("p", {
            className: "Baf2IslandFormTitle",
            children: Zk(`${kj}islandsPlayersTitle`, {
              count: String(qk.baf2CoopMembers.length),
              max: String(qk.baf2CoopMax)
            })
          }), (0, jc.jsx)("ul", {
            className: "Baf2IslandPeopleList",
            children: qk.baf2CoopMembers.map(((kk, mk) => {
              const Qk = kk.baf2MemberKey,
                hk = pd(Mk.get(Qk), xk, Hk);
              return (0, jc.jsxs)("li", {
                className: jh()("Baf2IslandPerson", {
                  Pending: hk
                }),
                children: [(0, jc.jsxs)("div", {
                  className: "Baf2IslandPersonRow",
                  children: [(0, jc.jsx)("span", {
                    className: jh()("Baf2IslandPersonName", {
                      Here: kk.baf2MemberHere
                    }),
                    children: kk.baf2MemberName
                  }), kk.baf2MemberHere && (0, jc.jsx)("span", {
                    className: "Baf2IslandPersonTag",
                    children: Zk(`${kj}islandsPlayerHere`)
                  }), 0 === mk && (0, jc.jsx)("span", {
                    className: "Baf2IslandPersonTag Owner",
                    children: Zk(`${kj}islandsPlayerOwner`)
                  }), Gk.remove && mk > 0 && !hk && Ck !== Qk && (0, jc.jsx)(Jx.V, {
                    className: "Baf2IslandPersonButton",
                    onClick: () => {
                      var kk;
                      gk(Qk), null === (kk = lk.current) || void 0 === kk || kk.focus()
                    },
                    children: Zk(`${kj}islandsRemove`)
                  })]
                }), Ck === Qk && (0, jc.jsxs)("div", {
                  className: "Baf2IslandConfirm",
                  children: [(0, jc.jsx)("p", {
                    children: Md(Zk, `${kj}islandsRemoveConfirm`, {
                      player: kk.baf2MemberName
                    })
                  }), (0, jc.jsxs)("div", {
                    className: "Baf2IslandButtons",
                    children: [(0, jc.jsx)(Jx.S, {
                      onClick: () => {
                        (kk => {
                          const mk = jk.sendIslandEdit(Qm, {
                            baf2CoopAction: "removeMember",
                            baf2IslandId: pk,
                            baf2MemberKey: kk.baf2MemberKey
                          });
                          nk((Gk => new Map(Gk).set(kk.baf2MemberKey, {
                            atMs: Date.now(),
                            answer: mk
                          }))), Lk()
                        })(kk)
                      },
                      children: Zk(`${kj}islandsRemoveYes`)
                    }), (0, jc.jsx)(Jx.d, {
                      onClick: Lk,
                      children: Zk(`${kj}islandsCancel`)
                    })]
                  })]
                })]
              }, Qk)
            }))
          })]
        }), (void 0 !== Rk || null !== Pk) && (0, jc.jsx)("p", {
          className: "Baf2IslandFormTitle",
          children: Zk(`${kj}islandsInviteTitle`)
        }), !qk && (void 0 !== Rk || null !== Pk) && (0, jc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Zk(`${kj}islandsInviteShareNote`)
        }), 0 === (null === Rk || void 0 === Rk ? void 0 : Rk.length) && (0, jc.jsx)(Hj, {
          openSocial: dk,
          t: Zk
        }), void 0 !== Rk && Rk.length > 0 && (0, jc.jsx)("ul", {
          className: "Baf2IslandPeopleList",
          children: Rk.map((kk => {
            const mk = !0 === kk.baf2InvitableSent || pd(ek.get(kk.baf2InvitableId), xk, Hk);
            return (0, jc.jsx)("li", {
              className: "Baf2IslandPerson",
              children: (0, jc.jsxs)("div", {
                className: "Baf2IslandPersonRow",
                children: [(0, jc.jsx)("span", {
                  className: "Baf2IslandPersonName",
                  children: kk.baf2InvitableName
                }), kk.baf2InvitableFull && !mk && (0, jc.jsx)("span", {
                  className: "Baf2IslandPersonTag",
                  children: Zk(`${kj}islandsInviteTheirFull`, {
                    max: String(ck)
                  })
                }), (mk || !kk.baf2InvitableFull) && (0, jc.jsx)(Jx.p, {
                  className: "Baf2IslandPersonButton",
                  disabled: mk,
                  onClick: () => {
                    (kk => {
                      const mk = jk.sendIslandEdit(Qm, {
                        baf2CoopAction: "invite",
                        baf2IslandId: pk,
                        baf2InvitableId: kk
                      });
                      Xk((Gk => new Map(Gk).set(kk, {
                        atMs: Date.now(),
                        answer: mk
                      })))
                    })(kk.baf2InvitableId)
                  },
                  children: Zk(mk ? `${kj}islandsInvited` : `${kj}islandsInvite`)
                })]
              })
            }, kk.baf2InvitableId)
          }))
        }), Pk && (0, jc.jsx)(ud, {
          note: Pk,
          t: Zk
        }), (0, jc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jc.jsx)(Jx.d, {
            onClick: Jk,
            children: Zk(`${kj}islandsDone`)
          })
        })]
      })
    }

    function Hj(kk) {
      let {
        openSocial: mk,
        t: Gk
      } = kk;
      return (0, jc.jsxs)(jc.Fragment, {
        children: [(0, jc.jsx)("p", {
          className: "Baf2IslandFormNote Quiet",
          children: Gk(mk ? `${kj}islandsInviteNobody` : `${kj}islandsInviteNobodyGuest`)
        }), mk && (0, jc.jsx)("div", {
          className: "Baf2IslandButtons",
          children: (0, jc.jsx)(Jx.d, {
            onClick: mk,
            children: Gk("socialBar:social")
          })
        })]
      })
    }

    function Jj(kk) {
      let {
        className: mk,
        text: Gk,
        ConfirmButton: hk,
        confirmLabel: ck,
        canConfirm: xk,
        send: Hk,
        done: Jk,
        t: dk
      } = kk;
      const Zk = (0, Qk.useRef)(null);
      Td(Zk);
      const jk = () => {
        Jk(null)
      };
      return (0, jc.jsxs)("div", {
        ref: Zk,
        tabIndex: -1,
        className: jh()("Baf2IslandForm", mk),
        ...od(jk),
        children: [(0, jc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Gk
        }), (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jc.jsx)(hk, {
            disabled: !xk,
            onClick: () => {
              xk && Jk(Hk())
            },
            children: ck
          }), (0, jc.jsx)(Jx.d, {
            onClick: jk,
            children: dk(`${kj}islandsCancel`)
          })]
        })]
      })
    }

    function dj(kk) {
      return "hidden" !== kk
    }

    function Zj(kk) {
      var mk, Gk;
      let {
        card: hk,
        keepOwn: ck,
        blocked: xk,
        maxIslands: Hk,
        serverNowMs: Jk,
        nowMs: dk,
        actions: Zk,
        full: jk,
        waits: Mk,
        answered: nk,
        mode: ek,
        setMode: Xk,
        pending: Uk,
        onSent: gk,
        switchTo: lk,
        leave: pk,
        coopOn: qk,
        openSocial: Ck,
        t: Rk
      } = kk;
      const Pk = qx(),
        Lk = hk.baf2IslandActive,
        ik = Lk ? null : function(kk, mk) {
          if (kk <= 0) return null;
          const Gk = mk - kk;
          if (Gk < hc) return [`${FJ}islandsPlayedJustNow`];
          if (Gk < fJ) return [`${FJ}islandsPlayedMinutes`, {
            minutes: String(Math.floor(Gk / hc))
          }];
          if (Gk < rJ) return [`${FJ}islandsPlayedHours`, {
            hours: String(Math.floor(Gk / fJ))
          }];
          const Qk = Math.floor(Gk / rJ);
          return 1 === Qk ? [`${FJ}islandsPlayedDay`] : [`${FJ}islandsPlayedDays`, {
            days: String(Qk)
          }]
        }(hk.baf2IslandLastPlayedMs, Jk),
        Ik = void 0 === (Tk = hk.baf2IslandItems) ? null : 0 === Tk ? [`${FJ}islandsItemsNone`] : 1 === Tk ? [`${FJ}islandsItemsOne`] : [`${FJ}islandsItems`, {
          count: String(Tk)
        }];
      var Tk;
      const vk = function(kk) {
          return kk ? 1 === kk ? [`${FJ}islandsWaitingOne`] : [`${FJ}islandsWaiting`, {
            count: String(kk)
          }] : null
        }(hk.baf2IslandWaiting),
        Sk = hk.baf2IslandUnreadable,
        uk = hk.baf2IslandCoop,
        Dk = Ud(hk, Zk, ck, jk, qk, xk),
        ak = (0, Qk.useRef)(null);
      Pd(null !== ek, ak);
      const wk = () => {
          var kk;
          Xk(null), null === (kk = ak.current) || void 0 === kk || kk.focus()
        },
        Ek = (kk, mk) => {
          wk(), null !== kk && gk(kk, mk)
        },
        Yk = (kk, mk) => Rk(`${kj}${kk}`, {
          time: dc(Rk, mk)
        });
      return (0, jc.jsxs)("li", {
        ref: ak,
        tabIndex: -1,
        className: jh()("Baf2IslandCard", {
          Active: Lk,
          Pending: Uk,
          Shared: void 0 !== uk
        }),
        children: [(0, jc.jsxs)("div", {
          className: "Baf2IslandHead",
          children: [(0, jc.jsx)("strong", {
            className: "Baf2IslandName",
            children: hk.baf2IslandName
          }), Lk && (0, jc.jsx)("span", {
            className: "Baf2IslandBadge",
            children: Rk(`${kj}islandsOnThis`)
          }), uk && (0, jc.jsx)("span", {
            className: "Baf2IslandBadge Shared",
            children: Rk(`${kj}islandsShared`)
          })]
        }), "member" === (null === uk || void 0 === uk ? void 0 : uk.baf2CoopRole) && (0, jc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Md(Rk, `${kj}islandsSharedBy`, {
            owner: uk.baf2CoopOwner
          })
        }), void 0 !== Sk && (0, jc.jsx)("p", {
          className: "Baf2IslandUnreadable",
          children: Rk("newer" === Sk ? `${kj}islandsUnreadable` : `${kj}islandsDamaged`)
        }), "corrupt" === Sk && jk && (0, jc.jsx)("p", {
          className: "Baf2IslandStats",
          children: Rk(`${kj}islandsDamagedFull`)
        }), void 0 === Sk && (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)(Sd, {
            tier: hk.baf2IslandTier,
            t: Rk
          }), (0, jc.jsxs)("p", {
            className: "Baf2IslandStats",
            children: [(0, jc.jsx)("span", {
              children: 1 === hk.baf2IslandQuestsDone ? Rk(`${kj}islandsQuestsDoneOne`) : Rk(`${kj}islandsQuestsDone`, {
                count: String(hk.baf2IslandQuestsDone)
              })
            }), (0, jc.jsx)("span", {
              children: 1 === hk.baf2IslandMachines ? Rk(`${kj}islandsMachinesOne`) : Rk(`${kj}islandsMachines`, {
                count: String(hk.baf2IslandMachines)
              })
            }), Ik && (0, jc.jsx)("span", {
              children: Rk(Ik[0], Ik[1])
            }), vk && (0, jc.jsx)("span", {
              className: "Baf2IslandWaiting",
              children: Rk(vk[0], vk[1])
            }), ik && (0, jc.jsx)("span", {
              children: Rk(ik[0], ik[1])
            })]
          })]
        }), uk && void 0 === uk.baf2CoopState && "people" !== ek && (0, jc.jsx)(hj, {
          members: uk.baf2CoopMembers,
          t: Rk
        }), null === ek && (0, jc.jsx)(cj, {
          card: hk,
          answered: nk,
          nowMs: dk,
          t: Rk
        }), Dk.note && (0, jc.jsx)(ud, {
          note: Dk.note,
          className: jh()({
            Unreachable: void 0 !== (null === uk || void 0 === uk ? void 0 : uk.baf2CoopState)
          }),
          t: Rk
        }), "rename" === ek && (0, jc.jsx)(Gj, {
          card: hk,
          canRename: "enabled" === Dk.rename,
          done: Ek,
          t: Rk
        }), "delete" === ek && (0, jc.jsx)(Qj, {
          card: hk,
          canDelete: "enabled" === Dk.delete,
          done: kk => {
            Ek(kk, uk ? "delete" : void 0)
          },
          t: Rk
        }), "people" === ek && (0, jc.jsx)(xj, {
          card: hk,
          view: Dk,
          blocked: xk,
          maxIslands: Hk,
          answered: nk,
          nowMs: dk,
          done: wk,
          openSocial: Ck,
          t: Rk
        }), "leave" === ek && (0, jc.jsx)(Jj, {
          className: "Leave",
          text: Md(Rk, `${kj}islandsLeaveConfirm`, {
            island: hk.baf2IslandName,
            owner: null !== (mk = null === (Gk = hk.baf2IslandCoop) || void 0 === Gk ? void 0 : Gk.baf2CoopOwner) && void 0 !== mk ? mk : ""
          }),
          ConfirmButton: Jx.S,
          confirmLabel: Rk(`${kj}islandsLeaveYes`),
          canConfirm: "enabled" === Dk.leave,
          send: () => mj(Pk, hk),
          done: kk => {
            Ek(kk, "leave"), null !== kk && Lk && pk()
          },
          t: Rk
        }), "unshare" === ek && (0, jc.jsx)(Jj, {
          className: "Unshare",
          text: Md(Rk, `${kj}islandsStopSharingConfirm`, {
            island: hk.baf2IslandName
          }),
          ConfirmButton: Jx.p,
          confirmLabel: Rk(`${kj}islandsStopSharing`),
          canConfirm: "enabled" === Dk.unshare,
          send: () => Pk.sendIslandEdit(Qm, {
            baf2CoopAction: "unshare",
            baf2IslandId: hk.baf2IslandId
          }),
          done: kk => {
            Ek(kk), null !== kk && pk()
          },
          t: Rk
        }), null === ek && !Uk && (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": hk.baf2IslandName,
          children: [dj(Dk.switch) && (0, jc.jsx)(Jx.p, {
            disabled: "enabled" !== Dk.switch,
            onClick: lk,
            children: "tryAgain" === Dk.switchLabel ? Rk(`${kj}islandsTryAgain`) : Mk.switch > 0 ? Yk("islandsSwitchIn", Mk.switch) : Rk(`${kj}islandsSwitch`)
          }), dj(Dk.rename) && (0, jc.jsx)(Jx.d, {
            disabled: "enabled" !== Dk.rename,
            onClick: () => {
              Xk("rename")
            },
            children: Rk(`${kj}islandsRename`)
          }), dj(Dk.people) && (0, jc.jsx)(Jx.d, {
            disabled: "enabled" !== Dk.people,
            onClick: () => {
              Xk("people")
            },
            children: Rk("players" === Dk.peopleLabel ? `${kj}islandsPlayersButton` : `${kj}islandsInviteButton`)
          }), dj(Dk.unshare) && (0, jc.jsx)(Jx.d, {
            disabled: "enabled" !== Dk.unshare,
            onClick: () => {
              Xk("unshare")
            },
            children: Rk(`${kj}islandsStopSharing`)
          }), dj(Dk.dismiss) && (0, jc.jsx)(Jx.d, {
            disabled: "enabled" !== Dk.dismiss,
            onClick: () => {
              gk(mj(Pk, hk), "dismiss"), Lk && pk()
            },
            children: Rk(`${kj}islandsDismiss`)
          }), dj(Dk.leave) && (0, jc.jsx)(Jx.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Dk.leave,
            onClick: () => {
              Xk("leave")
            },
            children: Lk && Mk.switch > 0 ? Yk("islandsLeaveIn", Mk.switch) : Rk(`${kj}islandsLeave`)
          }), dj(Dk.delete) && (0, jc.jsx)(Jx.V, {
            className: "Baf2IslandDelete",
            disabled: "enabled" !== Dk.delete,
            onClick: () => {
              Xk("delete")
            },
            children: Mk.change > 0 && Dk.deleteWaits ? Yk("islandsDeleteIn", Mk.change) : Rk(`${kj}islandsDelete`)
          })]
        })]
      })
    }
    const jj = "buildAFactory2Game:";

    function Mj(kk) {
      let {
        invite: mk,
        actions: Gk,
        full: hk,
        maxIslands: ck,
        waitSeconds: xk,
        focus: Hk,
        focused: Jk,
        join: dk,
        decline: Zk,
        t: jk
      } = kk;
      const [Mk, nk] = (0, Qk.useState)(!1), ek = (0, Qk.useRef)(null);
      Pd(Mk, ek), (0, Qk.useEffect)((() => {
        var kk;
        Hk && (nk(!0), null === (kk = ek.current) || void 0 === kk || kk.focus(), Jk())
      }), [Hk, Jk]);
      const Xk = function(kk, mk, Gk, Qk, hk) {
          return Gk ? {
            join: !1,
            note: {
              key: `${FJ}islandsJoinTooMany`,
              params: {
                max: String(Qk)
              }
            }
          } : kk.baf2InvitePlayers >= hk ? {
            join: !1,
            note: {
              key: `${FJ}islandsJoinFull`
            }
          } : {
            join: mk.switch,
            note: null
          }
        }(mk, Gk, hk, ck, 10),
        Uk = mk.baf2InviteIsland,
        gk = mk.baf2InvitePlayers,
        lk = () => {
          var kk;
          nk(!1), null === (kk = ek.current) || void 0 === kk || kk.focus()
        },
        pk = xk > 0 && null === Xk.note ? jk(`${jj}islandsJoinIn`, {
          time: dc(jk, xk)
        }) : jk(`${jj}islandsJoin`);
      return (0, jc.jsxs)("li", {
        ref: ek,
        tabIndex: -1,
        className: "Baf2IslandCard Invite",
        ...Mk ? od(lk) : {},
        children: [(0, jc.jsx)("div", {
          className: "Baf2IslandHead",
          children: (0, jc.jsx)("strong", {
            className: "Baf2IslandName",
            children: Uk
          })
        }), (0, jc.jsx)("p", {
          className: "Baf2IslandSharedBy",
          children: Md(jk, `${jj}islandsInvitedBy`, {
            owner: mk.baf2InviteOwner
          })
        }), (0, jc.jsx)(Sd, {
          tier: mk.baf2InviteTier,
          t: jk
        }), (0, jc.jsx)("p", {
          className: "Baf2IslandStats",
          children: (0, jc.jsx)("span", {
            children: 1 === gk ? jk(`${jj}islandsPlayersCountOne`) : jk(`${jj}islandsPlayersCount`, {
              count: String(gk)
            })
          })
        }), Xk.note && (0, jc.jsx)(ud, {
          note: Xk.note,
          t: jk
        }), Mk && (0, jc.jsx)("p", {
          className: "Baf2IslandConfirmText",
          children: Md(jk, `${jj}islandsJoinConfirm`, {
            island: Uk
          })
        }), !Mk && (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons",
          role: "group",
          "aria-label": Uk,
          children: [(0, jc.jsx)(Jx.p, {
            disabled: !Xk.join,
            onClick: () => {
              var kk;
              nk(!0), null === (kk = ek.current) || void 0 === kk || kk.focus()
            },
            children: pk
          }), (0, jc.jsx)(Jx.d, {
            onClick: Zk,
            children: jk(`${jj}islandsDecline`)
          })]
        }), Mk && (0, jc.jsxs)("div", {
          className: "Baf2IslandButtons Stacked",
          children: [(0, jc.jsx)(Jx.p, {
            disabled: !Xk.join,
            onClick: dk,
            children: jk(`${jj}islandsJoinYes`)
          }), (0, jc.jsx)(Jx.d, {
            onClick: lk,
            children: jk(`${jj}islandsCancel`)
          })]
        })]
      })
    }

    function nj(kk) {
      let {
        invites: mk,
        actions: Gk,
        full: Qk,
        maxIslands: hk,
        waitSeconds: ck,
        focus: xk,
        focused: Hk,
        leave: Jk,
        declined: dk,
        t: Zk
      } = kk;
      const jk = qx();
      return (0, jc.jsxs)("section", {
        className: "Baf2IslandInvites",
        "aria-labelledby": "baf2IslandInvitesTitle",
        children: [(0, jc.jsx)("h3", {
          id: "baf2IslandInvitesTitle",
          children: Zk(`${jj}islandsInvitesTitle`)
        }), (0, jc.jsx)("ul", {
          className: "Baf2IslandCards",
          children: mk.map((kk => {
            const mk = kk.baf2InviteId;
            return (0, jc.jsx)(Mj, {
              invite: kk,
              actions: Gk,
              full: Qk,
              maxIslands: hk,
              waitSeconds: ck,
              focus: xk === mk,
              focused: Hk,
              join: () => {
                jk.send(Qm, {
                  baf2CoopAction: "accept",
                  baf2InviteId: mk
                }), Jk()
              },
              decline: () => {
                jk.send(Qm, {
                  baf2CoopAction: "decline",
                  baf2InviteId: mk
                }), dk(mk)
              },
              t: Zk
            }, mk)
          }))
        })]
      })
    }
    const ej = "buildAFactory2Game:";

    function Xj(kk) {
      let {
        cards: mk,
        activeName: Gk,
        canStart: hk,
        waitSeconds: ck,
        leave: xk,
        t: Hk
      } = kk;
      const Jk = qx(),
        [dk, Zk] = (0, Qk.useState)(!1),
        [jk, Mk] = (0, Qk.useState)(""),
        nk = (0, Qk.useRef)(null);
      Pd(dk, nk), (0, Qk.useEffect)((() => {
        var kk;
        dk && (null === (kk = nk.current) || void 0 === kk || kk.focus())
      }), [dk]);
      const ek = Gd(mk),
        Xk = kd(jk),
        Uk = md(Xk),
        gk = () => {
          hk && !Uk && (Jk.send(Gm, {
            baf2IslandsAction: "new",
            baf2IslandName: Xk === ek ? "" : Xk
          }), xk())
        },
        lk = () => {
          var kk;
          Zk(!1), null === (kk = nk.current) || void 0 === kk || kk.focus()
        };
      return (0, jc.jsxs)("li", {
        ref: nk,
        tabIndex: -1,
        className: "Baf2IslandCard New",
        ...dk ? od(lk) : {},
        children: [(0, jc.jsx)("strong", {
          className: "Baf2IslandName",
          children: Hk(`${ej}islandsNewTitle`)
        }), !dk && (0, jc.jsx)("p", {
          className: "Baf2IslandStats",
          children: Hk(`${ej}islandsNewNote`)
        }), dk && (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)("p", {
            className: "Baf2IslandNewConfirm",
            children: Md(Hk, `${ej}islandsNewConfirm`, {
              name: Gk
            })
          }), (0, jc.jsxs)("label", {
            className: "Baf2IslandFormLabel",
            children: [Hk(`${ej}islandsNewNameLabel`), (0, jc.jsx)("input", {
              type: "text",
              className: "Baf2IslandInput",
              value: jk,
              placeholder: ek,
              maxLength: 24,
              autoComplete: "off",
              spellCheck: !1,
              enterKeyHint: "go",
              onFocus: Rd,
              onChange: kk => {
                Mk(kk.target.value)
              },
              ...Cd(gk, lk)
            })]
          }), Uk && (0, jc.jsx)("p", {
            className: "Baf2IslandFormNote",
            children: Hk(`${ej}islandsNameReserved`)
          })]
        }), (0, jc.jsxs)("div", {
          className: jh()("Baf2IslandButtons", {
            Stacked: dk
          }),
          children: [(0, jc.jsx)(Jx.p, {
            disabled: !hk || dk && Uk,
            onClick: () => {
              if (!dk) return Mk(ek), void Zk(!0);
              gk()
            },
            children: ck > 0 ? Hk(`${ej}islandsNewIn`, {
              time: dc(Hk, ck)
            }) : Hk(dk ? `${ej}islandsNewConfirmButton` : `${ej}islandsNew`)
          }), dk && (0, jc.jsx)(Jx.d, {
            onClick: lk,
            children: Hk(`${ej}islandsCancel`)
          })]
        })]
      })
    }

    function Uj(kk) {
      var mk, Gk;
      let {
        message: hk,
        arrivedAtMs: ck,
        close: xk,
        leave: Hk,
        openSocial: Jk
      } = kk;
      const dk = qx(),
        {
          t: Zk
        } = (0, Xh.F)(),
        jk = vd(1e3),
        [Mk, nk] = (0, Qk.useState)(null),
        [ek, Xk] = (0, Qk.useState)(new Map),
        [Uk, gk] = (0, Qk.useState)(new Set),
        lk = hk.baf2IslandCards,
        pk = function(kk, mk, Gk, Qk) {
          return (null !== kk && void 0 !== kk ? kk : []).filter((kk => mk + kk.baf2InviteLeftMs > Gk && !Qk.has(kk.baf2InviteId)))
        }(hk.baf2IslandsInvites, ck, jk, Uk),
        qk = pk.map((kk => kk.baf2InviteId)).join(" "),
        Ck = (0, Qk.useRef)(null),
        Rk = Ld(Ck);
      Id(), (0, Qk.useEffect)((() => {
        var kk, mk;
        null !== (kk = Ck.current) && void 0 !== kk && kk.contains(document.activeElement) || (null === (mk = Ck.current) || void 0 === mk || mk.focus())
      }), [hk, qk]), (0, Qk.useEffect)((() => {
        Xk((kk => function(kk, mk, Gk, Qk) {
          const hk = new Map;
          for (const ck of mk) {
            const mk = kk.get(ck.baf2IslandId);
            mk && (void 0 !== mk.untilGone || Qk < mk.answer) && dd(mk, ck, Gk) && hk.set(ck.baf2IslandId, mk)
          }
          return hk.size === kk.size ? kk : hk
        }(kk, hk.baf2IslandCards, Date.now(), hk.baf2IslandsAnswered)))
      }), [hk]);
      const Pk = sJ(ck, hk.baf2IslandsWaitMs, jk),
        Lk = hk.baf2IslandsBlocked,
        ik = xd(Lk, Pk),
        Ik = function(kk, mk) {
          const Gk = xd(kk, 0);
          return {
            switch: Gk.switch ? mk : 0,
            change: Gk.change ? mk : 0
          }
        }(Lk, Pk),
        Tk = lk.length >= hk.baf2IslandsMax,
        vk = lk.length > 0,
        Sk = function(kk, mk, Gk) {
          return kk + Math.max(0, Gk - mk)
        }(hk.baf2IslandsNowMs, ck, jk),
        uk = null !== (mk = null === (Gk = lk.find((kk => kk.baf2IslandActive))) || void 0 === Gk ? void 0 : Gk.baf2IslandName) && void 0 !== mk ? mk : "",
        Dk = function(kk) {
          const mk = kk.filter(Xd).length;
          return mk <= 1 && mk < kk.length
        }(lk),
        ak = !0 === hk.baf2IslandsCoop,
        wk = function(kk, mk) {
          const Gk = kk.find((kk => kk.baf2IslandActive)),
            Qk = null === Gk || void 0 === Gk ? void 0 : Gk.baf2IslandCoop;
          return Gk && "member" === (null === Qk || void 0 === Qk ? void 0 : Qk.baf2CoopRole) ? {
            key: `${FJ}islandsKeepOwnMember`,
            names: {
              owner: Qk.baf2CoopOwner,
              island: Gk.baf2IslandName
            }
          } : {
            key: mk ? `${FJ}islandsKeepOwn` : `${FJ}islandsKeepOwnSolo`
          }
        }(lk, ak),
        [Ek, Yk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        void 0 !== hk.baf2IslandsFocusInvite && Yk(hk.baf2IslandsFocusInvite)
      }), [hk]);
      const Ok = (0, Qk.useCallback)((() => {
          Yk(null)
        }), []),
        Kk = Mk ? lk.find((kk => kk.baf2IslandId === Mk.id)) : void 0,
        bk = Mk && Kk && "hidden" !== Ud(Kk, ik, Dk, Tk, ak, Lk)[Mk.mode] ? Mk : null;
      return (0, jc.jsx)(Hx.b, {
        close: xk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2IslandsOverlay",
        children: (0, jc.jsxs)("section", {
          ref: Ck,
          tabIndex: -1,
          className: "Baf2Panel Baf2IslandsPanel",
          style: Rk ? {
            marginTop: `${Rk.marginTop}px`,
            maxHeight: `${Rk.maxHeight}px`
          } : void 0,
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2IslandsTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2IslandsTitle",
                children: Zk(`${ej}islandsTitle`)
              }), vk && (0, jc.jsx)("p", {
                children: Zk(`${ej}islandsSubtitle`, {
                  count: String(lk.length),
                  max: String(hk.baf2IslandsMax)
                })
              })]
            }), (0, jc.jsx)(Jx.g, {
              ariaLabel: Zk(`${ej}islandsClose`),
              onClick: xk
            })]
          }), (0, jc.jsxs)("div", {
            className: "Baf2IslandsBody",
            children: [null !== Lk && (0, jc.jsx)("p", {
              className: "Baf2IslandsBlocked",
              children: Md(Zk, Qd(Lk, hd(lk)), {
                island: uk
              })
            }), vk && pk.length > 0 && (0, jc.jsx)(nj, {
              invites: pk,
              actions: ik,
              full: Tk,
              maxIslands: hk.baf2IslandsMax,
              waitSeconds: Ik.switch,
              focus: Ek,
              focused: Ok,
              leave: Hk,
              declined: kk => {
                gk((mk => new Set(mk).add(kk)))
              },
              t: Zk
            }), vk && (0, jc.jsxs)(jc.Fragment, {
              children: [Tk && (0, jc.jsx)("p", {
                className: "Baf2IslandsNote Full",
                children: Zk(`${ej}islandsFull`, {
                  max: String(hk.baf2IslandsMax)
                })
              }), (0, jc.jsx)("p", {
                className: "Baf2IslandsNote",
                children: Md(Zk, wk.key, wk.names)
              }), (0, jc.jsxs)("ul", {
                className: "Baf2IslandCards",
                children: [lk.map((kk => {
                  const mk = kk.baf2IslandId;
                  return (0, jc.jsx)(Zj, {
                    card: kk,
                    keepOwn: Dk,
                    coopOn: ak,
                    openSocial: Jk,
                    blocked: Lk,
                    maxIslands: hk.baf2IslandsMax,
                    serverNowMs: Sk,
                    nowMs: jk,
                    actions: ik,
                    full: Tk,
                    waits: Ik,
                    answered: hk.baf2IslandsAnswered,
                    mode: (null === bk || void 0 === bk ? void 0 : bk.id) === mk ? bk.mode : null,
                    setMode: kk => {
                      nk(null === kk ? null : {
                        id: mk,
                        mode: kk
                      })
                    },
                    pending: dd(ek.get(mk), kk, jk),
                    onSent: (Gk, Qk) => {
                      Xk((hk => {
                        const ck = {
                          atMs: Date.now(),
                          from: kk.baf2IslandName,
                          answer: Gk
                        };
                        return new Map(hk).set(mk, Qk ? {
                          ...ck,
                          untilGone: Qk
                        } : ck)
                      }))
                    },
                    leave: Hk,
                    switchTo: () => {
                      dk.send(Gm, {
                        baf2IslandsAction: "switch",
                        baf2IslandId: mk
                      }), Hk()
                    },
                    t: Zk
                  }, mk)
                })), !Tk && (0, jc.jsx)(Xj, {
                  cards: lk,
                  activeName: uk,
                  canStart: ik.change,
                  waitSeconds: Ik.change,
                  leave: Hk,
                  t: Zk
                })]
              })]
            })]
          })]
        })
      })
    }
    var gj = Gk(5066);
    const lj = {
        all: "buildAFactory2Game:terminalChip_all",
        recent: "buildAFactory2Game:terminalChip_recent",
        kQ: "buildAFactory2Game:terminalChip_ores",
        bars: "buildAFactory2Game:terminalChip_bars",
        parts: "buildAFactory2Game:terminalChip_parts",
        nuclear: "buildAFactory2Game:terminalChip_nuclear",
        farm: "buildAFactory2Game:terminalChip_farm",
        other: "buildAFactory2Game:terminalChip_other"
      },
      pj = Object.keys(lj),
      qj = new Set([...Object.keys(bm), ...[...Pm.Press.recipes, ...Pm["Wire Mill"].recipes].map((kk => kk.output))]),
      Cj = /Uranium|Plutonium|Pellet|Glow Dust|Nova|Isotope|Graphite|Coolant|Nuclear/,
      oj = / Ore$|^Raw |^Coal$|Voltite|Diamond|Moonstone|Crystal/,
      Rj = / Bar$|Alloy$/,
      Pj = /Porkchop|Beef|Mutton|Venison|Steak/,
      Lj = /Wheat|Seed|Biomass|Fertiliser|Log$|Sapling|Planks|Wool|Leather|Bone|Moss|Bush|Melon|Carrot|Potato|Pumpkin|Apple|Flower/;
    const ij = (0, Qk.memo)((function(kk) {
      let {
        item: mk,
        name: Gk,
        amount: Qk,
        selected: hk,
        small: ck,
        onPick: xk
      } = kk;
      return (0, jc.jsxs)("button", {
        type: "button",
        className: jh()("Baf2TermTile", {
          On: hk,
          Small: ck
        }),
        "aria-label": `${Gk}: ${Qk}`,
        "aria-pressed": hk,
        onClick: () => {
          xk(mk)
        },
        children: [(0, jc.jsx)("span", {
          className: "Baf2TermIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2TermCount",
          children: Hc(Qk, 1e4)
        }), !ck && (0, jc.jsx)("span", {
          className: "Baf2TermName",
          children: Gk
        })]
      })
    }));

    function Ij(kk) {
      let {
        store: mk,
        close: Gk,
        send: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), {
        isTouchScreen: xk
      } = (0, xh.o)(["isTouchScreen"]);
      ! function(kk) {
        const [mk, Gk] = (0, Qk.useState)(kk.version);
        (0, Qk.useEffect)((() => (Gk(kk.version), kk.subscribe((() => {
          Gk(kk.version)
        })))), [kk])
      }(mk);
      const [Hk, Jk] = (0, Qk.useState)("all"), [dk, Zk] = (0, Qk.useState)(!1), [jk, Mk] = (0, Qk.useState)(""), [nk, ek] = (0, Qk.useState)(""), [Xk, Uk] = (0, Qk.useState)(null), [gk, lk] = (0, Qk.useState)(!1), [pk, qk, Ck] = function() {
        const kk = (0, Qk.useRef)(null),
          [mk, Gk] = (0, Qk.useState)(!1),
          hk = () => {
            const mk = kk.current;
            Gk(null !== mk && mk.scrollLeft + mk.clientWidth < mk.scrollWidth - 1)
          };
        return (0, Qk.useEffect)(hk), (0, Qk.useEffect)((() => {
          const mk = kk.current;
          if (!mk) return;
          const Gk = new ResizeObserver(hk);
          return Gk.observe(mk), () => {
            Gk.disconnect()
          }
        }), []), [kk, mk, hk]
      }(), Rk = (0, Qk.useMemo)((() => new Map), [ck]), Pk = kk => {
        let mk = Rk.get(kk);
        return void 0 === mk && (mk = function(kk, mk) {
          const Gk = /^(.+) \((.+)\)$/.exec(kk);
          return Gk ? mk(Gk[2], Gk[1]) : kk
        }((0, Wh.h)(ck, kk), ((kk, mk) => ck("buildAFactory2Game:terminalTileKind", {
          kind: kk,
          base: mk
        }))), Rk.set(kk, mk)), mk
      }, Lk = mk.isReadOnly(), ik = gk && !Lk, Ik = mk.recent(), Tk = mk.items(), vk = nk.trim().toLowerCase(), Sk = ik ? mk.heldItems(Xk) : ("recent" === Hk ? Ik : Tk).filter((kk => {
        const mk = Pk(kk);
        return ("all" === Hk || "recent" === Hk || function(kk) {
          return kc(kk) ? "farm" : Cj.test(kk) ? "nuclear" : Rj.test(kk) ? "bars" : Pj.test(kk) ? "farm" : oj.test(kk) ? "kQ" : qj.has(kk) ? "parts" : Lj.test(kk) ? "farm" : "other"
        }(kk) === Hk) && ("" === vk || mk.toLowerCase().includes(vk)) && ("" === jk || mk.toUpperCase().startsWith(jk))
      })), uk = new Set(Tk.map((kk => Pk(kk).charAt(0).toUpperCase()))), Dk = kk => ik ? mk.heldAmount(kk) : mk.amount(kk), ak = !ik && "recent" !== Hk && Ik.length > 0, wk = function(kk, mk) {
        return null !== kk && mk.includes(kk) ? kk : null
      }(Xk, ak ? [...Sk, ...Ik] : Sk), Ek = null === wk ? 0 : mk.amount(wk), Yk = null === wk ? 0 : Dk(wk), Ok = (0, Qk.useCallback)((kk => {
        Uk((mk => mk === kk ? null : kk))
      }), []), Kk = kk => Yk > 0 || ik && null === wk && "fill" === kk && Sk.length > 0, bk = ik ? [
        ["one", ck("buildAFactory2Game:terminalStoreOne")],
        ["stack", ck("buildAFactory2Game:terminalStoreStack", {
          amount: String(99)
        })],
        ["fill", ck(null === wk ? "buildAFactory2Game:terminalStoreEverything" : "buildAFactory2Game:terminalStoreAll")]
      ] : [
        ["one", ck("buildAFactory2Game:terminalTakeOne")],
        ["stack", ck("buildAFactory2Game:terminalTakeStack", {
          amount: String(99)
        })],
        ["fill", ck("buildAFactory2Game:terminalFill")]
      ], tk = ik ? ck("buildAFactory2Game:terminalStoreEmpty") : "" !== jk ? ck("buildAFactory2Game:terminalEmptyLetter", {
        letter: jk
      }) : "" !== vk ? ck("buildAFactory2Game:terminalEmptySearch", {
        query: nk
      }) : ck("buildAFactory2Game:terminalEmpty");
      return (0, jc.jsx)(Hx.b, {
        close: Gk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2TermOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2TerminalPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2TerminalTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              children: [(0, jc.jsx)("h2", {
                id: "baf2TerminalTitle",
                children: ck(mk.isPocket() ? "item:pocketTerminal" : "item:wirelessTerminal")
              }), (0, jc.jsxs)("p", {
                className: "Baf2TermSubtitle",
                children: [(0, jc.jsx)("span", {
                  className: jh()({
                    Off: ik
                  }),
                  children: ck("buildAFactory2Game:terminalSubtitle", {
                    count: String(mk.siloCount())
                  })
                }), !Lk && (0, jc.jsx)("span", {
                  className: jh()({
                    Off: !ik
                  }),
                  children: ck("buildAFactory2Game:terminalStoreSubtitle")
                })]
              })]
            }), !Lk && (0, jc.jsx)(gj.d, {
              className: "Baf2TermModes",
              options: [{
                value: "take",
                label: ck("buildAFactory2Game:terminalModeTake")
              }, {
                value: "store",
                label: ck("buildAFactory2Game:terminalModeStore")
              }],
              value: ik ? "store" : "take",
              onChange: kk => {
                lk("store" === kk), Uk(null)
              },
              ariaLabel: ck("buildAFactory2Game:terminalModes")
            }), (0, jc.jsx)(Jx.g, {
              onClick: Gk
            })]
          }), (0, jc.jsxs)("div", {
            className: "Baf2TermBody",
            children: [(0, jc.jsxs)("div", {
              className: jh()("Baf2TermTools", {
                Hidden: ik
              }),
              children: [(0, jc.jsx)("div", {
                ref: pk,
                className: jh()("Baf2TermChips", {
                  MoreRight: qk
                }),
                onScroll: Ck,
                children: dk ? (0, jc.jsxs)(jc.Fragment, {
                  children: [(0, jc.jsx)("button", {
                    type: "button",
                    "aria-label": ck("buildAFactory2Game:terminalCategories"),
                    onClick: () => {
                      Zk(!1), Mk("")
                    },
                    children: "\u2190"
                  }), [...uk].sort().map((kk => (0, jc.jsx)("button", {
                    type: "button",
                    className: jh()({
                      On: jk === kk
                    }),
                    onClick: () => {
                      Mk(jk === kk ? "" : kk)
                    },
                    children: kk
                  }, kk)))]
                }) : (0, jc.jsxs)(jc.Fragment, {
                  children: [(0, jc.jsx)("button", {
                    type: "button",
                    onClick: () => {
                      Zk(!0)
                    },
                    children: ck("buildAFactory2Game:terminalLetters")
                  }), pj.map((kk => (0, jc.jsx)("button", {
                    type: "button",
                    className: jh()({
                      On: Hk === kk
                    }),
                    onClick: () => {
                      Jk(kk)
                    },
                    children: ck(lj[kk])
                  }, kk)))]
                })
              }), !xk && (0, jc.jsx)("input", {
                className: "Baf2TermSearch",
                type: "search",
                value: nk,
                placeholder: ck("buildAFactory2Game:terminalSearch"),
                "aria-label": ck("buildAFactory2Game:terminalSearch"),
                onChange: kk => {
                  ek(kk.target.value)
                },
                onKeyDown: kk => {
                  kk.stopPropagation()
                }
              }), (0, jc.jsx)("button", {
                type: "button",
                className: "Baf2TermResort",
                "aria-label": ck("buildAFactory2Game:terminalResort"),
                title: ck("buildAFactory2Game:terminalResort"),
                onClick: () => {
                  mk.resort()
                },
                children: "\u21c5"
              })]
            }), ak && (0, jc.jsxs)("div", {
              className: "Baf2TermRecents",
              children: [(0, jc.jsx)("span", {
                children: ck(lj.recent)
              }), Ik.map((kk => (0, jc.jsx)(ij, {
                item: kk,
                name: Pk(kk),
                amount: mk.amount(kk),
                selected: wk === kk,
                small: !0,
                onPick: Ok
              }, kk)))]
            }), (0, jc.jsx)("div", {
              className: "Baf2TermTiles",
              children: Sk.length > 0 ? Sk.map((kk => (0, jc.jsx)(ij, {
                item: kk,
                name: Pk(kk),
                amount: Dk(kk),
                selected: wk === kk,
                onPick: Ok
              }, kk))) : (0, jc.jsx)("p", {
                className: "Baf2TermEmpty",
                children: tk
              })
            }), (0, jc.jsxs)("div", {
              className: jh()("Baf2TermActions", {
                Hidden: ik && 0 === Sk.length
              }),
              children: [(0, jc.jsx)("span", {
                className: "Baf2TermPicked",
                children: Lk ? (0, jc.jsxs)(jc.Fragment, {
                  children: [null !== wk && Ek > 0 ? Pk(wk) : ck("buildAFactory2Game:terminalVisiting"), (0, jc.jsx)("small", {
                    children: ck("buildAFactory2Game:terminalVisitorNote")
                  })]
                }) : null !== wk ? (0, jc.jsxs)(jc.Fragment, {
                  children: [Pk(wk), (0, jc.jsx)("small", {
                    children: ck("buildAFactory2Game:terminalStored", {
                      amount: Ek.toLocaleString()
                    })
                  })]
                }) : ck(ik ? "buildAFactory2Game:terminalStorePick" : "buildAFactory2Game:terminalPick")
              }), !Lk && bk.map((kk => {
                let [Gk, Qk] = kk;
                const ck = "fill" === Gk ? Jx.k : Jx.d;
                return (0, jc.jsx)(ck, {
                  className: "Baf2TermTake",
                  disabled: !Kk(Gk),
                  onClick: () => {
                    (kk => {
                      Kk(kk) && hk(null === wk ? mk.putAll() : ik ? mk.put(kk, wk) : mk.take(kk, wk))
                    })(Gk)
                  },
                  children: Qk
                }, Gk)
              }))]
            })]
          })]
        })
      })
    }

    function Tj(kk) {
      let {
        kind: mk,
        icon: Gk,
        label: Qk,
        number: hk,
        preview: ck,
        note: xk,
        tone: Hk = null,
        share: Jk,
        onExplain: dk
      } = kk;
      return (0, jc.jsxs)("button", {
        type: "button",
        className: jh()("NxLane", mk, {
          Warn: "warn" === Hk,
          Danger: "danger" === Hk
        }),
        onClick: dk,
        children: [(0, jc.jsxs)("span", {
          className: "NxLaneHead",
          children: [Gk, (0, jc.jsx)("span", {
            className: "NxLaneLabel",
            children: Qk
          })]
        }), (0, jc.jsxs)("span", {
          className: "NxLaneNum",
          children: [hk, ck && (0, jc.jsxs)("small", {
            className: "NxLanePreview",
            children: [" \u2192 ", ck]
          })]
        }), (0, jc.jsx)("span", {
          className: "NxLaneNote",
          children: xk
        }), void 0 !== Jk && (0, jc.jsx)("i", {
          className: "NxLaneFill",
          style: {
            width: 100 * Math.max(0, Math.min(1, Jk)) + "%"
          }
        })]
      })
    }

    function vj(kk) {
      let {
        kind: mk,
        step: Gk,
        short: Qk,
        planned: hk
      } = kk;
      return (0, jc.jsx)("i", {
        className: jh()("NxPipe", mk, `Step${Gk}`, {
          Short: Qk,
          Planned: hk
        }),
        "aria-hidden": "true"
      })
    }

    function Sj(kk) {
      let {
        max: mk,
        bands: Gk,
        ticks: Qk,
        now: hk,
        settle: ck,
        settleTone: xk,
        onExplain: Hk
      } = kk;
      const Jk = kk => Math.max(0, Math.min(mk, kk)) / mk * 100 + "%";
      let dk = 0;
      return (0, jc.jsxs)("button", {
        type: "button",
        className: "NxGauge",
        onClick: Hk,
        children: [(0, jc.jsxs)("span", {
          className: "NxGaugeTrack",
          children: [Gk.map((kk => {
            const mk = {
              bottom: Jk(dk),
              height: `calc(${Jk(kk.upTo)} - ${Jk(dk)})`
            };
            return dk = kk.upTo, (0, jc.jsx)("i", {
              className: jh()("NxGaugeBand", kk.kind),
              style: mk
            }, kk.kind)
          })), null !== hk && (0, jc.jsx)("i", {
            className: "NxGaugeNow",
            style: {
              bottom: Jk(hk)
            }
          }), void 0 !== ck && null !== ck && (0, jc.jsx)("i", {
            className: jh()("NxGaugeSettle", {
              Bad: "bad" === xk
            }),
            style: {
              bottom: Jk(ck)
            }
          })]
        }), (0, jc.jsx)("span", {
          className: "NxGaugeTicks",
          children: Qk.map((kk => (0, jc.jsx)("small", {
            style: {
              bottom: Jk(kk)
            },
            children: kk
          }, kk)))
        })]
      })
    }

    function uj(kk) {
      const [mk, Gk] = (0, Qk.useState)(null), [hk, ck] = (0, Qk.useState)((() => {
        try {
          return null === window.localStorage.getItem(kk)
        } catch {
          return !1
        }
      })), xk = (0, Qk.useRef)(null);
      (0, Qk.useEffect)((() => () => {
        null !== xk.current && clearTimeout(xk.current)
      }), []);
      const Hk = (0, Qk.useCallback)((mk => {
          Gk(mk), ck(!1);
          try {
            window.localStorage.setItem(kk, "1")
          } catch {}
          null !== xk.current && clearTimeout(xk.current), xk.current = setTimeout((() => {
            xk.current = null, Gk(null)
          }), 5e3)
        }), [kk]),
        Jk = (0, Qk.useCallback)(((mk, Gk) => {
          const Qk = `${kk}:${mk}`;
          try {
            if (null !== window.localStorage.getItem(Qk)) return;
            window.localStorage.setItem(Qk, "1")
          } catch {
            return
          }
          Hk(Gk)
        }), [Hk, kk]);
      return {
        explained: mk,
        hinting: hk,
        explain: Hk,
        explainOnce: Jk
      }
    }

    function Dj(kk) {
      let {
        text: mk,
        tone: Gk,
        explained: Qk
      } = kk;
      return (0, jc.jsxs)("p", {
        className: jh()("NxStatus", null === Qk ? Gk : "Explain"),
        "aria-live": "polite",
        children: [null !== Qk && (0, jc.jsx)("b", {
          className: "NxStatusWhy",
          children: "?"
        }), null !== Qk && void 0 !== Qk ? Qk : mk]
      })
    }
    const aj = [null, "Fuel Rod", "Graphite Block", "Coolant Channel"];

    function wj(kk, mk) {
      const Gk = Number(kk[mk]);
      return 1 === Gk || 2 === Gk || 3 === Gk ? Gk : 0
    }

    function Ej(kk) {
      return !!QJ("reactor", kk.baf2RxNeed) || void 0 !== kk.baf2RxLayout && kk.baf2RxNeed.some((kk => {
        let [mk, Gk] = kk;
        return Gk > 0 && aj.includes(mk)
      }))
    }
    const Yj = "buildAFactory2Game:";

    function Oj(kk) {
      let {
        status: mk,
        store: Gk,
        busy: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)();
      return function(kk) {
        return 0 !== (kk.baf2RxFlags & Yk) && (!kk.baf2RxFormed || void 0 !== kk.baf2RxLayout)
      }(mk) ? (0, jc.jsx)(Jx.k, {
        disabled: !Ej(mk) || Qk,
        onClick: () => {
          Gk.tap("fill", (() => {
            Gk.send("fill")
          }))
        },
        children: hk(void 0 !== mk.baf2RxLayout ? `${Yj}rxFillLayout` : `${Yj}rxFill`)
      }) : null
    }

    function Kj(kk) {
      let {
        status: mk,
        store: Gk,
        readOnly: hk,
        bare: ck = !1
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Hk = mk.baf2RxLayout, [Jk, dk, Zk] = mk.baf2RxDims, jk = (0, Qk.useMemo)((() => {
        if (void 0 === Hk) return 0;
        const kk = Uint8Array.from(Hk, ((kk, mk) => wj(Hk, mk)));
        return aH([Jk - 2, dk - 2, Zk - 2], kk).max
      }), [Hk, Jk, dk, Zk]);
      return void 0 === Hk ? null : (0, jc.jsxs)("div", {
        className: "Baf2RxRow",
        children: [!ck && (0, jc.jsx)("span", {
          className: "Baf2RxHint",
          children: xk(`${Yj}rxLayoutLine`, {
            amount: ZJ(jk)
          })
        }), !hk && (0, jc.jsx)(Jx.d, {
          onClick: () => {
            Gk.send("layout", 0)
          },
          children: xk(`${Yj}rxLayoutHide`)
        })]
      })
    }
    const bj = "buildAFactory2Game:",
      tj = {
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

    function Bj(kk) {
      let {
        id: mk,
        title: Gk,
        body: Qk,
        bodyParams: hk,
        yes: ck,
        cancel: xk,
        confirm: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Xh.F)();
      return (0, jc.jsxs)("div", {
        className: "Baf2RxConfirm",
        role: "alertdialog",
        "aria-labelledby": mk,
        children: [(0, jc.jsx)("h3", {
          id: mk,
          children: Jk(Gk)
        }), (0, jc.jsx)("p", {
          children: Jk(Qk, hk)
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxActions",
          children: [(0, jc.jsx)(Jx.f, {
            onClick: xk,
            children: Jk(`${bj}rxCancel`)
          }), (0, jc.jsx)(Jx.S, {
            onClick: Hk,
            children: Jk(ck)
          })]
        })]
      })
    }

    function Nj(kk) {
      const [mk, Gk] = (0, Qk.useState)((() => kk.get()));
      return (0, Qk.useEffect)((() => (Gk(kk.get()), kk.subscribe((() => {
        Gk(kk.get())
      })))), [kk]), mk
    }

    function Wj(kk) {
      let {
        kind: mk,
        cap: Gk,
        busy: hk = !1,
        whyNot: ck = null,
        apart: xk
      } = kk;
      const {
        t: Hk
      } = (0, Xh.F)(), [Jk, dk] = (0, Qk.useState)(!1), Zk = null !== ck, jk = (0, Qk.useRef)(null);
      if ((0, Qk.useEffect)((() => {
          Zk && dk(!1)
        }), [Zk]), (0, Qk.useLayoutEffect)((() => {
          var kk;
          const mk = null === (kk = jk.current) || void 0 === kk ? void 0 : kk.firstElementChild;
          Zk ? null === mk || void 0 === mk || mk.setAttribute("aria-disabled", "true") : hk || null === mk || void 0 === mk || mk.removeAttribute("aria-disabled")
        })), !Jk || Zk) return (0, jc.jsx)("span", {
        ref: jk,
        className: "Baf2RxApartWrap",
        children: (0, jc.jsx)(Jx.f, {
          disabled: hk,
          className: jh()({
            Baf2RxNotYet: Zk
          }),
          onClick: () => {
            ck ? ck() : dk(!0)
          },
          children: Hk(`${bj}rxApart`)
        })
      });
      const Mk = "battery" === mk,
        nk = void 0 === Gk ? `${bj}batApartConfirmBodyPlan` : `${bj}batApartConfirmBody`;
      return (0, jc.jsx)(Bj, {
        id: `baf2ApartTitle_${mk}`,
        title: Mk ? `${bj}batApartConfirmTitle` : `${bj}rxApartConfirmTitle`,
        body: Mk ? nk : `${bj}rxApartConfirmBody`,
        bodyParams: void 0 === Gk ? void 0 : {
          cap: Gk
        },
        yes: `${bj}rxApart`,
        cancel: () => {
          dk(!1)
        },
        confirm: () => {
          dk(!1), xk()
        }
      })
    }

    function Vj(kk) {
      let {
        mood: mk,
        big: Gk
      } = kk;
      const Qk = tj[mk],
        hk = [];
      return Qk.rows.forEach(((kk, mk) => {
        for (let Gk = 0; Gk < kk.length; Gk++) "." !== kk[Gk] && hk.push((0, jc.jsx)("rect", {
          x: Gk + 1,
          y: mk + 1,
          width: 1,
          height: 1,
          fill: "w" === kk[Gk] ? "#8fd3ff" : Qk.colour
        }, `${Gk},${mk}`))
      })), (0, jc.jsxs)("svg", {
        className: jh()("Baf2RxFace", {
          Big: Gk,
          Alarm: "alarm" === mk
        }),
        viewBox: "0 0 10 10",
        shapeRendering: "crispEdges",
        "aria-hidden": "true",
        children: [(0, jc.jsx)("rect", {
          width: 10,
          height: 10,
          fill: "#2f333a"
        }), (0, jc.jsx)("rect", {
          x: 1,
          y: 1,
          width: 8,
          height: 8,
          fill: "#14161b"
        }), hk]
      })
    }

    function zj(kk) {
      return xc(kk, "+").replace("+", "")
    }

    function Aj(kk) {
      let {
        kind: mk,
        dims: Gk,
        cap: Qk,
        disabled: hk,
        compact: ck,
        resize: xk
      } = kk;
      const {
        t: Hk
      } = (0, Xh.F)(), {
        min: Jk,
        max: dk
      } = SG(mk), Zk = Math.min(Qk, dk), jk = [`${bj}rxWide`, `${bj}rxTall`, `${bj}rxDeep`], Mk = {
        w: String(Gk[0]),
        h: String(Gk[1]),
        d: String(Gk[2]),
        blocks: String(dJ(mk, Gk))
      };
      return (0, jc.jsxs)("div", {
        className: "Baf2RxSteppersWrap",
        children: [(0, jc.jsx)("div", {
          className: "Baf2RxSteppers",
          children: Gk.map(((kk, mk) => {
            const ck = Qk => {
                const hk = [Gk[0], Gk[1], Gk[2]];
                hk[mk] = kk + Qk, xk(hk)
              },
              Mk = kk >= Zk;
            return (0, jc.jsxs)("div", {
              className: "Baf2RxStepper",
              children: [(0, jc.jsx)("button", {
                type: "button",
                "aria-label": Hk(`${bj}rxSmaller`),
                disabled: hk || kk <= Jk,
                onClick: () => {
                  ck(-1)
                },
                children: "\u2212"
              }), (0, jc.jsxs)("div", {
                className: "Baf2RxStepperValue",
                children: [kk, (0, jc.jsx)("small", {
                  children: Hk(jk[mk])
                })]
              }), (0, jc.jsx)("button", {
                type: "button",
                "aria-label": Hk(`${bj}rxBigger`),
                disabled: hk || Mk,
                onClick: () => {
                  ck(1)
                },
                children: Mk && Qk < dk ? "\ud83d\udd12" : "+"
              })]
            }, jk[mk])
          }))
        }), !ck && (0, jc.jsx)("span", {
          className: "Baf2RxHint",
          children: "reactor" === mk ? Hk(`${bj}rxSizeLine`, {
            ...Mk,
            water: String(JJ(Gk))
          }) : Hk(`${bj}batSizeLine`, Mk)
        })]
      })
    }

    function yj(kk) {
      let {
        on: mk,
        label: Gk,
        disabled: Qk,
        locked: hk,
        pending: ck,
        toggle: xk
      } = kk;
      return (0, jc.jsxs)("button", {
        type: "button",
        role: "switch",
        "aria-checked": mk,
        disabled: Qk,
        "aria-disabled": hk || void 0,
        className: jh()("Baf2RxSwitch", {
          On: mk,
          Locked: hk,
          Pending: ck
        }),
        onClick: xk,
        children: [(0, jc.jsx)("span", {
          className: "Baf2RxKnob"
        }), Gk]
      })
    }
    const Fj = "buildAFactory2Game:",
      fj = .95;

    function rj(kk, mk) {
      return 0 !== (kk.baf2RxFlags & mk)
    }

    function sj(kk) {
      return "cryo" === kk ? xm.n : xm.o
    }

    function kM(kk) {
      var mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk;
      return kk.baf2RxCryo ? {
        CM: "cryo",
        usePerS: null !== (hk = kk.baf2RxCryoUse) && void 0 !== hk ? hk : 0,
        needPerS: null !== (ck = kk.baf2RxCryoNeed) && void 0 !== ck ? ck : 0,
        inPerS: null !== (xk = kk.baf2RxCryoIn) && void 0 !== xk ? xk : 0,
        stored: null !== (Hk = kk.baf2RxCryoStored) && void 0 !== Hk ? Hk : 0,
        makersShort: null !== (Jk = kk.baf2RxMixersShort) && void 0 !== Jk ? Jk : 0,
        waterBeside: null !== (dk = kk.baf2RxWaterUse) && void 0 !== dk ? dk : 0,
        pct: kk.baf2RxWater
      } : {
        CM: "water",
        usePerS: null !== (mk = kk.baf2RxWaterUse) && void 0 !== mk ? mk : 0,
        needPerS: null !== (Gk = kk.baf2RxWaterNeed) && void 0 !== Gk ? Gk : 0,
        inPerS: kk.baf2RxWaterIn,
        stored: kk.baf2RxWaterStored,
        makersShort: null !== (Qk = kk.baf2RxCondensersShort) && void 0 !== Qk ? Qk : 0,
        waterBeside: 0,
        pct: kk.baf2RxWater
      }
    }

    function mM(kk) {
      const mk = "running" === kk.baf2RxState || "idle" === kk.baf2RxState;
      return kk.baf2RxFormed && kk.baf2RxTarget !== kk.baf2RxThrottle && mk ? GM(kk, kk.baf2RxTarget) : null
    }

    function GM(kk, mk) {
      const [Gk, Qk, hk, , , , ck, , xk] = kk.baf2RxStats, Hk = rj(kk, wk), Jk = kM(kk), dk = Jk.pct / 100, {
        gen: Zk,
        out: jk,
        load: Mk
      } = function(kk, mk, Gk, Qk) {
        const hk = Gk ? iH : 1,
          ck = Math.min(kk.fuelHeat * hk * Math.max(0, Math.min(1, mk)), kk.size * hk);
        return {
          gen: ck,
          out: ck,
          load: VH(ck, kk.cooling, Qk)
        }
      }({
        fuelHeat: Gk,
        cooling: Qk,
        size: hk
      }, mk / 100, Hk, dk), nk = AH(ck || DH(...kk.baf2RxDims)), ek = kk.baf2RxHeat, Xk = Math.abs(Mk - ek), Uk = function(kk, mk, Gk, Qk) {
        let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xm.o;
        const ck = Gk ? iH : 1,
          xk = Math.min(kk.fuelHeat * ck * mk / 100, kk.size * ck),
          Hk = xk,
          Jk = kk.fuelHeat * ck,
          dk = kk.cooling * WH(Qk.pct / 100),
          Zk = Jk > 0 && dk < kk.size * ck ? Math.floor(100 * dk / Jk) : 100,
          jk = xk * hk - Qk.inPerS;
        return {
          out: Hk,
          hotAbove: Zk >= 100 ? null : Math.max(0, Zk),
          waterSecs: Qk.pct >= 100 && jk > 1e-6 ? Math.max(0, Qk.stored) / jk : null
        }
      }({
        fuelHeat: Gk,
        cooling: Qk,
        size: hk
      }, mk, Hk, {
        pct: Jk.pct,
        inPerS: Jk.inPerS,
        stored: Jk.stored
      }, sj(Jk.CM));
      return {
        pct: mk,
        out: jk,
        coolPerS: Zk * sj(Jk.CM),
        pelletsPerMin: xk > 0 ? jk / xk * 60 : 0,
        settle: Mk,
        settleS: Xk > 2 ? nk * Math.log(Xk / 2) : 0,
        overheatS: Mk > 100 && ek < 100 ? nk * Math.log((Mk - ek) / (Mk - 100)) : null,
        hotAbove: Uk.hotAbove,
        coolantSecs: Uk.waterSecs
      }
    }

    function QM(kk) {
      return kk.baf2RxThrottle <= 0 && "running" !== kk.baf2RxState ? 0 : GM(kk, kk.baf2RxTarget).pelletsPerMin / 60
    }

    function hM(kk, mk) {
      if (kk <= 0 || mk <= 0) return 0;
      const Gk = kk / mk;
      return Gk < .25 ? 1 : Gk < .5 ? 2 : Gk < .8 ? 3 : 4
    }

    function cM(kk, mk) {
      const Gk = {};
      for (const [Qk, hk] of Object.entries(mk.params)) Gk[Qk] = "time" === Qk ? dc(kk, hk) : "amount" === Qk ? ZJ(hk) : String(Math.round(hk));
      return kk(mk.key, Gk)
    }

    function xM(kk, mk) {
      return {
        key: `${Fj}${kk}`,
        params: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tone: mk
      }
    }

    function HM(kk) {
      var mk;
      const Gk = rj(kk, wk),
        Qk = "running" === kk.baf2RxState,
        hk = rH(kk),
        ck = kk.baf2RxHeat;
      var xk;
      if (Qk && ck > PH) return {
        key: null !== (xk = hk.fix) && void 0 !== xk ? xk : `${Fj}rxFix_tooHot`,
        params: {},
        tone: "bad"
      };
      const Hk = Qk ? GM(kk, kk.baf2RxTarget).coolantSecs : null,
        Jk = "cryo" === kM(kk).CM;
      if (null !== Hk && Hk >= 1 && Hk <= 30) return xM(Jk ? "rxWarnCryo" : "rxWarnWater", "bad");
      const dk = SH(DH(...kk.baf2RxDims)).waste,
        Zk = Qk ? hJ(kk, dk, QM(kk)).fullInS : null;
      if (null !== Zk && Zk <= 120 && kk.baf2RxWaste >= .5 * dk) return xM("rxWarnWaste", "warn");
      if (null !== Hk && Hk >= 1) return xM(Jk ? "rxThrottleCryoOut" : "rxThrottleWaterOut", "warn", {
        time: Hk
      });
      const jk = "noWater" === kk.baf2RxState && ck > PH;
      if (kk.baf2RxDamage >= 1 && !jk) return xM("rxDamagedHeals", "warn", {
        pct: kk.baf2RxDamage
      });
      if (kk.baf2RxCryoCut) return xM("rxFix_cryoCut", "warn");
      const Mk = kM(kk);
      if ("noWater" === kk.baf2RxState && "cryo" === Mk.CM) return xM("noWater" === kk.baf2RxCryoStarved ? "rxFix_cryoLowWater" : "rxFix_noCryo", "warn");
      const nk = hk.fix === `${Fj}rxFix_scramCool` || "idle" === kk.baf2RxState && kk.baf2RxTarget <= 0;
      if (nk && kk.baf2RxFuel <= 0) return xM("rxFix_noFuel", "warn");
      if (nk && kk.baf2RxWaterIn <= 0 && (null !== (mk = kk.baf2RxCryoIn) && void 0 !== mk ? mk : 0) <= 0) return xM("rxFix_noWater", "warn");
      const ek = hk.fix === `${Fj}rxFix_scramCool` ? kJ(kk) : null;
      if (null !== ek) return {
        key: ek.key,
        params: {
          amount: ek.amount
        },
        tone: "info"
      };
      if ("running" !== kk.baf2RxState && "idle" !== kk.baf2RxState && null !== hk.fix) return {
        key: hk.fix,
        params: {},
        tone: "scram" === kk.baf2RxState ? "info" : jk ? "bad" : "warn"
      };
      var Xk;
      if ("idle" === kk.baf2RxState && kk.baf2RxTarget <= 0) return {
        key: null !== (Xk = hk.fix) && void 0 !== Xk ? Xk : `${Fj}rxFix_idle`,
        params: {},
        tone: "info"
      };
      const Uk = kk.baf2RxCryoStarved;
      if ("cryo" === Mk.CM && Uk && Mk.needPerS > 0 && Mk.usePerS < fj * Mk.needPerS) return xM("noWater" === Uk ? "rxFix_cryoLowWater" : "rxFix_cryoLow", "warn");
      const gk = "cryo" === Mk.CM,
        lk = Mk.needPerS > 0 && Mk.usePerS < fj * Mk.needPerS;
      if (gk ? lk || Mk.makersShort > 0 && Mk.pct < 100 : Mk.pct < 100) {
        const mk = gk && lk ? Math.floor(100 * Mk.usePerS / Mk.needPerS) : Math.min(100, Mk.pct);
        if (Mk.makersShort > 0) {
          return xM(`${gk?"rxCryoShortLine":"rxWaterShortLine"}${1===Mk.makersShort?"One":""}${!gk&&kk.baf2RxCryoOpen?"OrCryo":""}`, "warn", {
            pct: mk,
            count: Mk.makersShort
          })
        }
        return xM(gk ? "rxCryoShortPipe" : "rxWaterShortPipe", "warn", {
          pct: mk
        })
      }
      const pk = function(kk) {
        const [mk, Gk, Qk] = kk.baf2RxStats, hk = kM(kk), ck = zH({
          fuelHeat: mk,
          cooling: Gk,
          size: Qk
        }, "cryo" === hk.CM ? xm.f : 1, !0);
        return Math.max(0, ck * sj(hk.CM) - hk.inPerS)
      }(kk);
      if (Gk && pk > 0) return xM("cryo" === Mk.CM ? "rxOdShortCryo" : "rxOdShortWater", "warn", {
        rate: Math.ceil(pk)
      });
      if (ck >= BH) return xM("rxHotLine", "warn");
      const qk = GM(kk, kk.baf2RxTarget);
      var Ck;
      if (null !== qk.overheatS) return xM("rxWillOverheat", "bad", {
        pct: kk.baf2RxTarget,
        time: qk.overheatS,
        safe: null !== (Ck = qk.hotAbove) && void 0 !== Ck ? Ck : 100
      });
      if (Math.abs(qk.settle - ck) >= 3) return xM("rxSettling", "info", {
        pct: kk.baf2RxTarget,
        heat: Math.round(qk.settle),
        time: qk.settleS
      });
      const Rk = kJ(kk);
      if (null !== Rk) return {
        key: Rk.key,
        params: {
          amount: Rk.amount
        },
        tone: "info"
      };
      const Pk = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return null !== mk && ("running" !== mk || arguments.length > 2 && void 0 !== arguments[2] && !arguments[2] || arguments.length > 3 && void 0 !== arguments[3] && arguments[3]) ? null : 0 === kk.rods ? `${yH}rxLimitNoRods` : `${yH}rxLimit_${tH(kk)}`
      }({
        rods: kk.baf2RxStats[3],
        ...sH(kk)
      }, kk.baf2RxState, kk.baf2RxOut >= fj * kk.baf2RxMaxNow, !1);
      if (Pk === `${Fj}rxLimit_size`) {
        const [mk, , Gk, Qk] = kk.baf2RxStats, hk = Qk > 0 && mk > 0 ? Math.ceil(Gk / (mk / Qk) - 1e-9) : Qk, ck = kk.baf2RxDims.every((kk => kk >= SG("reactor").max));
        if (hk < Qk) return xM(ck ? "rxLimitSizeRodsMax" : "rxLimitSizeRods", "info", {
          rods: hk,
          have: Qk
        });
        if (ck) return xM("rxLimit_sizeMax", "info")
      }
      return null !== Pk ? {
        key: Pk,
        params: {},
        tone: "info"
      } : xM("rxSteady", "ok", {
        pct: kk.baf2RxTarget
      })
    }

    function JM(kk) {
      var mk;
      if (kk.melted) return xM("rxMeltedBody", "bad");
      if (-1 === kk.bad) return xM("rxFix_noRoom", "warn");
      if (kk.bad > 0) return xM(1 === kk.bad ? "rxBadOne" : "rxBad", "warn", {
        count: kk.bad
      });
      if (kk.left > 0) {
        const mk = 1 === kk.left ? "One" : "";
        return xM(kk.canFill ? `rxPlanLeft${mk}` : `rxPlanLeftNoFill${mk}`, "info", {
          count: kk.left
        })
      }
      if (0 === kk.rods) return xM("rxLimitNoRods", "warn");
      const Gk = null !== (mk = kk.idle) && void 0 !== mk ? mk : 0;
      return Gk > 0 ? xM(1 === Gk ? "rxIdleChannelOne" : "rxIdleChannels", "warn", {
        count: Gk
      }) : xM("rxPlanReady", "ok")
    }

    function dM(kk) {
      return Math.floor(Math.max(0, kk[1] - 1) / 2)
    }

    function ZM(kk) {
      if (kk >= EH && kk < YH) {
        const mk = kk - EH;
        return {
          key: 0 === mk ? `${Fj}rxWhy_rodAlone` : 1 === mk ? `${Fj}rxWhy_rodOne` : `${Fj}rxWhy_rod`,
          params: {
            count: String(mk),
            heat: String(UH * (1 + gH * mk))
          }
        }
      }
      return kk === YH ? {
        key: `${Fj}rxWhy_channel`,
        params: {
          amount: String(pH)
        }
      } : kk === OH ? {
        key: `${Fj}rxWhy_deadChannel`,
        params: {}
      } : kk === KH ? {
        key: `${Fj}rxWhy_graphite`,
        params: {}
      } : {
        key: `${Fj}rxWhy_core`,
        params: {}
      }
    }
    const jM = "buildAFactory2Game:";

    function MM(kk, mk) {
      return 0 !== (kk.baf2RxFlags & mk)
    }

    function nM(kk) {
      let {
        status: mk,
        pending: Gk,
        store: Qk,
        explain: hk
      } = kk;
      const {
        t: ck
      } = (0, Xh.F)(), xk = MM(mk, ak), Hk = mk.baf2RxTarget, Jk = mk.baf2RxThrottle, dk = function(kk) {
        return {
          press: () => {
            kk.throttlePress()
          },
          drag: mk => {
            kk.throttleDrag(mk)
          },
          release: () => {
            kk.throttleRelease()
          }
        }
      }(Qk), Zk = null === (jk = GM(mk, 100).hotAbove) ? {
        amber: 100,
        red: 100
      } : {
        amber: Math.max(0, jk - 10),
        red: jk
      };
      var jk;
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2RxThrottle", {
          Off: xk
        }),
        onClick: () => {
          xk && hk(`${jM}rxWhy_startFirst`)
        },
        children: [(0, jc.jsx)("span", {
          className: "HideNarrow",
          children: ck(`${jM}rxThrottle`)
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxSlider",
          children: [(0, jc.jsx)("input", {
            type: "range",
            min: 0,
            max: 100,
            step: 1,
            value: Hk,
            disabled: xk,
            style: xk ? {
              pointerEvents: "none"
            } : void 0,
            "aria-label": ck(`${jM}rxThrottle`),
            onPointerDown: () => {
              dk.press();
              const kk = () => {
                window.removeEventListener("pointerup", kk), window.removeEventListener("pointercancel", kk), dk.release()
              };
              window.addEventListener("pointerup", kk), window.addEventListener("pointercancel", kk)
            },
            onKeyUp: dk.release,
            onChange: kk => {
              dk.drag(Number(kk.target.value))
            }
          }), (0, jc.jsx)("i", {
            className: "Baf2RxZones",
            style: {
              background: `linear-gradient(90deg, #4cc46a 0 ${Zk.amber}%, #ffb020 ${Zk.amber}% ${Zk.red}%, #ff3b30 ${Zk.red}%)`
            },
            "aria-hidden": "true"
          }), (0, jc.jsx)("i", {
            className: "Baf2RxRodTick",
            style: {
              left: `calc(${Jk}% + ${8*(1-Jk/50)}px)`
            },
            "aria-hidden": "true"
          })]
        }), (0, jc.jsxs)("b", {
          children: [`${Hk}%`, (0, jc.jsx)("i", {
            className: jh()("Baf2RxPendingDot", {
              On: Gk
            }),
            "aria-hidden": "true"
          })]
        })]
      })
    }

    function eM(kk) {
      let {
        status: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), Qk = GM(mk, mk.baf2RxTarget), hk = kM(mk).CM, ck = Gk("cryo" === hk ? `${jM}rxRateCryo` : `${jM}rxRateWater`, {
        rate: zj(Qk.coolPerS)
      }), xk = Gk(`${jM}rxChain`, {
        pct: String(mk.baf2RxTarget),
        out: ZJ(Qk.out),
        heat: String(Math.round(Qk.settle)),
        coolant: ck
      }), Hk = null !== Qk.coolantSecs ? Qk.coolantSecs >= 1 ? Gk("cryo" === hk ? `${jM}rxThrottleCryoOut` : `${jM}rxThrottleWaterOut`, {
        time: dc(Gk, Qk.coolantSecs)
      }) : Gk("cryo" === hk ? `${jM}rxThrottleCryoDry` : `${jM}rxThrottleWaterDry`) : null;
      return (0, jc.jsxs)("p", {
        className: "Baf2RxChain",
        children: [xk, null !== Hk ? (0, jc.jsxs)("span", {
          className: "Baf2RxChainWarn",
          children: [" \xb7 ", Hk]
        }) : (0, jc.jsxs)("span", {
          children: [" \xb7 ", Gk(`${jM}rxChainPellets`, {
            amount: jJ(Qk.pelletsPerMin)
          })]
        })]
      })
    }

    function XM(kk) {
      let {
        view: mk,
        store: Gk,
        explain: hk,
        explainOnce: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), {
        status: Hk
      } = mk, [Jk, dk] = (0, Qk.useState)(!1), Zk = MM(Hk, ak), Mk = MM(Hk, wk), nk = !MM(Hk, Ok), ek = Hk.baf2RxHeat > 100;
      return (0, jc.jsxs)(jc.Fragment, {
        children: [(0, jc.jsxs)("div", {
          className: "Baf2RxCtl",
          children: [(0, jc.jsx)(nM, {
            status: Hk,
            pending: mk.throttlePending,
            store: Gk,
            explain: hk
          }), (0, jc.jsx)(yj, {
            on: Mk,
            label: Mk ? xk(`${jM}rxOdLeft`, {
              time: dc(xk, Hk.baf2RxOdLeft)
            }) : xk(`${jM}rxOverdrive`),
            locked: nk,
            pending: 0 !== (mk.pendingFlags & wk),
            toggle: () => {
              nk ? hk(`${jM}rxOverdriveTier`, {
                amount: String(jk(13))
              }) : Mk ? Gk.setFlag(wk, !1) : mk.odConfirmed ? Gk.setFlag(wk, !0) : dk(!0)
            }
          }), Zk || mk.startGuard ? (0, jc.jsx)(Jx.p, {
            disabled: mk.busy.has("start") || mk.startGuard,
            onClick: () => {
              Gk.tap("start", (() => {
                Gk.setFlag(ak, !1)
              }))
            },
            children: xk(mk.startGuard ? `${jM}rxStarting` : `${jM}rxStart`)
          }) : (0, jc.jsx)("span", {
            className: jh()("Baf2RxScram", {
              Pulse: ek
            }),
            children: (0, jc.jsx)(Jx.S, {
              onClick: () => {
                Gk.shutDown()
              },
              children: xk(`${jM}rxScram`)
            })
          })]
        }), (0, jc.jsx)(eM, {
          status: Hk
        }), Jk && (0, jc.jsx)(Bj, {
          id: "baf2RxOdTitle",
          title: `${jM}rxOdConfirmTitle`,
          body: `${jM}rxOdConfirmBody`,
          yes: `${jM}rxOdConfirm`,
          cancel: () => {
            dk(!1)
          },
          confirm: () => {
            dk(!1), Gk.tap("odConfirm", (() => {
              Gk.confirmOverdrive(), Gk.setFlag(wk, !0)
            })), ck(`${jM}rxWhy_overdrive`)
          }
        })]
      })
    }

    function UM(kk) {
      let {
        view: mk,
        store: Gk,
        keepSize: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), {
        status: ck
      } = mk;
      return (0, jc.jsxs)("div", {
        className: "Baf2RxCtl Baf2RxBuild",
        children: [(0, jc.jsx)(Aj, {
          kind: "reactor",
          dims: mk.dims,
          cap: ck.baf2RxSizeCap,
          disabled: !1,
          compact: !0,
          resize: kk => {
            Gk.resize(kk)
          }
        }), Qk ? (0, jc.jsx)(Jx.f, {
          onClick: Qk,
          children: hk(`${jM}rxKeepSize`)
        }) : (0, jc.jsxs)(jc.Fragment, {
          children: [(0, jc.jsx)(yj, {
            on: mk.guide,
            label: hk(`${jM}rxGuide`),
            toggle: () => {
              Gk.toggleGuide()
            }
          }), MM(ck, bk) && (0, jc.jsx)(yj, {
            on: mk.starter,
            label: hk(`${jM}rxStarter`),
            toggle: () => {
              Gk.toggleStarter()
            }
          }), (0, jc.jsx)(Oj, {
            status: ck,
            store: Gk,
            busy: mk.busy.has("fill")
          })]
        })]
      })
    }

    function gM(kk) {
      let {
        need: mk,
        kind: Gk = "reactor",
        explain: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), ck = mk.length <= 3, xk = mk.reduce(((kk, mk) => {
        let [, Gk] = mk;
        return kk + Gk
      }), 0);
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2RxParts", {
          Compact: !ck
        }),
        onClick: () => {
          Qk("battery" === Gk ? `${jM}batWhy_store` : `${jM}rxShellHint`)
        },
        children: [xk > 0 && (0, jc.jsx)("span", {
          className: "Baf2RxPartsSize",
          children: 1 === xk ? hk(`${jM}rxBlocksOne`) : hk(`${jM}rxBlocks`, {
            blocks: String(xk)
          })
        }), 0 === mk.length ? (0, jc.jsx)("span", {
          className: "Baf2RxShopHave Ok",
          children: hk("battery" === Gk ? `${jM}batPartsDone` : `${jM}rxShellDone`)
        }) : GJ(mk).map((kk => {
          let [mk, Gk, Qk] = kk;
          const xk = function(kk) {
            const mk = HJ[kk];
            if (void 0 === mk) return null;
            const [Gk, Qk, hk] = cJ[mk].colour.map((kk => Math.round(255 * kk)));
            return `rgb(${Gk}, ${Qk}, ${hk})`
          }(mk);
          return (0, jc.jsxs)("span", {
            className: "Baf2RxChip",
            title: (0, Wh.h)(hk, mk),
            children: [(0, jc.jsx)("i", {
              className: "Baf2RxShopSwatch",
              style: null === xk ? {
                visibility: "hidden"
              } : {
                background: xk
              },
              title: hk(`${jM}rxShopGhost`)
            }), (0, jc.jsx)("span", {
              className: "Baf2PanelIcon Baf2RxShopIcon",
              children: (0, jc.jsx)(gh.b, {
                itemName: mk,
                amount: 0
              })
            }), (0, jc.jsx)("span", {
              className: "Baf2RxChipName",
              children: ck ? `${Gk} ${Hk=(0,Wh.h)(hk,mk),Hk.replace(/^(Reactor|Battery) (?=\S)/,"")}` : Gk
            }), Qk >= Gk ? (0, jc.jsx)("span", {
              className: "Baf2RxShopHave Ok",
              children: "\u2713"
            }) : (0, jc.jsx)("span", {
              className: "Baf2RxShopHave Short",
              children: ck ? hk(`${jM}rxShopShort`, {
                count: String(Gk - Qk)
              }) : "\u2212" + (Gk - Qk)
            })]
          }, mk);
          var Hk
        }))]
      })
    }
    const lM = "buildAFactory2Game:";

    function pM(kk) {
      var mk, Gk, hk, ck, xk, Hk, Jk;
      let {
        store: dk,
        close: Zk
      } = kk;
      const {
        t: jk
      } = (0, Xh.F)(), Mk = qx(), nk = Nj(dk), {
        explained: ek,
        explain: Xk
      } = uj("baf2RxExplained"), Uk = (0, Qk.useCallback)(((kk, mk) => {
        Xk(jk(kk, mk))
      }), [Xk, jk]), gk = null === nk || void 0 === nk ? void 0 : nk.status, lk = !0 === (null === gk || void 0 === gk ? void 0 : gk.baf2BatReadOnly), pk = kk => {
        gk && Mk.send(uk, Dk(gk.baf2BatAt, kk))
      }, [qk, Ck, Rk] = null !== (mk = null === nk || void 0 === nk ? void 0 : nk.dims) && void 0 !== mk ? mk : [0, 0, 0], Pk = ZJ(null !== (Gk = null === nk || void 0 === nk ? void 0 : nk.capacity) && void 0 !== Gk ? Gk : 0), Lk = !0 === (null === gk || void 0 === gk ? void 0 : gk.baf2BatFormed), ik = null !== (hk = null === gk || void 0 === gk ? void 0 : gk.baf2BatStored) && void 0 !== hk ? hk : 0, Ik = Math.max(1, null !== (ck = null === gk || void 0 === gk ? void 0 : gk.baf2BatIslandCap) && void 0 !== ck ? ck : 1), Tk = Math.min(100, 100 * ik / Ik), vk = null === gk || void 0 === gk ? void 0 : gk.baf2BatNetPerS, Sk = function(kk, mk, Gk) {
        return Gk > 0 && mk >= Gk ? "full" : void 0 !== kk && kk >= .05 ? "charging" : void 0 !== kk && kk <= -.05 && mk > 0 ? "draining" : "steady"
      }(vk, ik, null !== (xk = null === gk || void 0 === gk ? void 0 : gk.baf2BatIslandCap) && void 0 !== xk ? xk : 0), ak = null !== (Hk = null === gk || void 0 === gk ? void 0 : gk.baf2BatMadePerS) && void 0 !== Hk ? Hk : 0, wk = null !== (Jk = null === gk || void 0 === gk ? void 0 : gk.baf2BatUsedPerS) && void 0 !== Jk ? Jk : 0;
      let Ek, Yk = {},
        Ok = "info";
      if (gk)
        if (Lk) "charging" === Sk ? (Ek = `${lM}batLine_charging`, Yk = {
          time: dc(jk, (Ik - ik) / Math.max(.05, null !== vk && void 0 !== vk ? vk : 0))
        }, Ok = "ok") : "draining" === Sk ? (Ek = `${lM}batLine_draining`, Yk = {
          time: dc(jk, ik / Math.max(.05, -(null !== vk && void 0 !== vk ? vk : 0)))
        }, Ok = "warn") : Ek = "full" === Sk ? `${lM}batLine_full` : ik <= 0 && wk > 0 ? `${lM}batLine_empty` : `${lM}batLine_steady`;
        else {
          var Kk;
          const kk = JM({
            left: gk.baf2BatNeed.reduce(((kk, mk) => {
              let [, Gk] = mk;
              return kk + Gk
            }), 0),
            bad: gk.baf2BatBad,
            rods: 1,
            canFill: !0 === gk.baf2BatCanFill,
            melted: !1
          });
          Ek = kk.key, Yk = {
            count: String(null !== (Kk = kk.params.count) && void 0 !== Kk ? Kk : 0)
          }, Ok = kk.tone
        }
      else Ek = `${lM}batLine_steady`;
      const bk = Math.max(ak, wk, 1);
      return (0, jc.jsx)(Hx.b, {
        close: Zk,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel Baf2BatPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2BatTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jc.jsx)("span", {
                className: "Baf2PanelIcon",
                children: (0, jc.jsx)(gh.b, {
                  itemName: "Battery Cell",
                  amount: 0
                })
              }), (0, jc.jsxs)("div", {
                children: [(0, jc.jsx)("h2", {
                  id: "baf2BatTitle",
                  children: jk(`${lM}batTitle`)
                }), gk && (0, jc.jsxs)("p", {
                  className: jh()("Baf2RxSubtitle", {
                    good: Lk && "charging" === Sk,
                    warn: Lk && "draining" === Sk
                  }),
                  children: [qk, "\xd7", Ck, "\xd7", Rk, " \xb7 ", jk(Lk ? `${lM}batState_${Sk}` : `${lM}rxSubPlanShort`)]
                })]
              })]
            }), (0, jc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [gk && !lk && (0, jc.jsx)(Wj, {
                kind: "battery",
                cap: Lk ? Pk : void 0,
                busy: null === nk || void 0 === nk ? void 0 : nk.busy.has("apart"),
                apart: () => {
                  dk.tap("apart", (() => {
                    pk("apart")
                  }))
                }
              }), (0, jc.jsx)(Jx.g, {
                onClick: Zk
              })]
            })]
          }), nk && gk && (0, jc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [(0, jc.jsxs)("div", {
              className: jh()("Baf2RxFlow Baf2BatFlow", {
                Plan: !Lk
              }),
              children: [(0, jc.jsx)(Tj, {
                kind: "Power",
                label: jk(`${lM}batMade`),
                number: Lk ? `\u26a1 ${ZJ(ak)}/s` : "\u2014",
                note: jk(`${lM}batMadeNote`),
                share: Lk ? ak / bk : void 0,
                onExplain: () => {
                  Uk(`${lM}batWhy_made`)
                }
              }), (0, jc.jsx)(vj, {
                kind: "Power",
                step: Lk ? hM(ak, bk) : 0,
                planned: !Lk
              }), (0, jc.jsxs)("div", {
                className: "Baf2RxCore Baf2BatCore",
                onClick: () => {
                  Uk(`${lM}batWhy_store`)
                },
                children: [(0, jc.jsx)(Sj, {
                  max: 100,
                  bands: [{
                    upTo: Lk ? Tk : 0,
                    kind: "Store"
                  }, {
                    upTo: 100,
                    kind: "Empty"
                  }],
                  ticks: [],
                  now: null
                }), (0, jc.jsxs)("span", {
                  className: "Baf2BatText",
                  children: [(0, jc.jsx)("b", {
                    className: "Baf2BatStored",
                    children: Lk ? jk(`${lM}batStoredOf`, {
                      amount: ZJ(ik),
                      cap: ZJ(gk.baf2BatIslandCap)
                    }) : jk(`${lM}batWillHold`, {
                      cap: Pk
                    })
                  }), (0, jc.jsx)("span", {
                    children: jk(`${lM}batAdds`, {
                      cap: Pk
                    })
                  }), Lk && (0, jc.jsx)("small", {
                    children: jk(`${lM}batBreakNote`, {
                      cap: Pk
                    })
                  })]
                })]
              }), (0, jc.jsx)(vj, {
                kind: "Power",
                step: Lk ? hM(wk, bk) : 0,
                planned: !Lk
              }), (0, jc.jsx)(Tj, {
                kind: "Power",
                label: jk(`${lM}batUsed`),
                number: Lk ? `\u26a1 ${ZJ(wk)}/s` : "\u2014",
                note: jk(`${lM}batUsedNote`),
                share: Lk ? wk / bk : void 0,
                onExplain: () => {
                  Uk(`${lM}batWhy_used`)
                }
              })]
            }), (0, jc.jsx)(Dj, {
              text: jk(Ek, Yk),
              tone: Ok,
              explained: ek
            }), lk ? (0, jc.jsx)("p", {
              className: "Baf2RxHint Baf2RxNotYours",
              children: jk(`${lM}rxNotYours`)
            }) : !Lk && (0, jc.jsxs)(jc.Fragment, {
              children: [(0, jc.jsxs)("div", {
                className: "Baf2RxCtl Baf2RxBuild",
                children: [(0, jc.jsx)(Aj, {
                  kind: "battery",
                  dims: nk.dims,
                  cap: gk.baf2BatSizeCap,
                  disabled: !1,
                  compact: !0,
                  resize: kk => {
                    dk.resize(kk)
                  }
                }), (0, jc.jsx)(yj, {
                  on: nk.guide,
                  label: jk(`${lM}rxGuide`),
                  toggle: () => {
                    dk.toggleGuide()
                  }
                }), gk.baf2BatCanFill && (0, jc.jsx)(Jx.k, {
                  disabled: !QJ("battery", gk.baf2BatNeed) || nk.busy.has("fill"),
                  onClick: () => {
                    dk.tap("fill", (() => {
                      pk("fill")
                    }))
                  },
                  children: jk(`${lM}rxFill`)
                })]
              }), (0, jc.jsx)(gM, {
                need: gk.baf2BatNeed,
                kind: "battery",
                explain: Uk
              })]
            })]
          })]
        })
      })
    }
    const qM = "buildAFactory2Game:",
      CM = ["#4d7a12", "#6a9e1a", "#8cc42a", "#acdf3c", "#d2ff63"];

    function oM(kk, mk) {
      return kk === wH ? null : mk ? "#4a4440" : kk < YH ? CM[kk - EH] : kk === YH ? "#3fd0f0" : kk === OH ? "#2c3e4c" : "#55585e"
    }

    function RM(kk) {
      let {
        inner: mk,
        looks: Gk,
        layer: Qk,
        setLayer: hk,
        glow: ck,
        melted: xk,
        explain: Hk
      } = kk;
      const {
        t: Jk
      } = (0, Xh.F)(), [dk, Zk, jk] = mk, Mk = Math.max(0, Math.min(Zk - 1, Qk)), nk = [];
      for (let Xk = 0; Xk < jk; Xk++)
        for (let kk = 0; kk < dk; kk++) {
          var ek;
          const mk = null !== (ek = Gk[(Mk * jk + Xk) * dk + kk]) && void 0 !== ek ? ek : wH,
            Qk = oM(mk, xk),
            hk = mk >= EH && mk < YH;
          nk.push(null === Qk ? (0, jc.jsx)("circle", {
            cx: kk + .5,
            cy: Xk + .5,
            r: .08,
            className: "Baf2RxMapAir"
          }, `${kk},${Xk}`) : (0, jc.jsx)("rect", {
            x: kk + .06,
            y: Xk + .06,
            width: .88,
            height: .88,
            fill: Qk,
            opacity: hk && !xk ? .5 + .5 * ck : 1,
            onClick: kk => {
              kk.stopPropagation();
              const Gk = ZM(mk);
              Hk(Gk.key, Gk.params)
            }
          }, `${kk},${Xk}`))
        }
      return (0, jc.jsxs)("div", {
        className: "Baf2RxMap",
        children: [(0, jc.jsx)("svg", {
          className: jh()("Baf2RxMapGrid", {
            Melted: xk
          }),
          viewBox: `0 0 ${Math.max(1,dk)} ${Math.max(1,jk)}`,
          shapeRendering: "crispEdges",
          role: "img",
          "aria-label": Jk(`${qM}rxWhy_core`),
          onClick: () => {
            Hk(`${qM}rxWhy_core`, {})
          },
          children: nk
        }), Zk > 1 && (0, jc.jsxs)("div", {
          className: "Baf2RxLayers",
          children: [(0, jc.jsx)("button", {
            type: "button",
            "aria-label": Jk(`${qM}rxLayerDown`),
            disabled: Mk <= 0,
            onClick: () => {
              hk(Mk - 1)
            },
            children: "\u25bc"
          }), (0, jc.jsxs)("span", {
            children: [(0, jc.jsx)("span", {
              className: "HideNarrow",
              children: Jk(`${qM}rxLayer`, {
                n: String(Mk + 1),
                of: String(Zk)
              })
            }), (0, jc.jsx)("span", {
              className: "ShowNarrow",
              children: Jk(`${qM}rxLayerShort`, {
                n: String(Mk + 1),
                of: String(Zk)
              })
            })]
          }), (0, jc.jsx)("button", {
            type: "button",
            "aria-label": Jk(`${qM}rxLayerUp`),
            disabled: Mk >= Zk - 1,
            onClick: () => {
              hk(Mk + 1)
            },
            children: "\u25b2"
          })]
        })]
      })
    }
    const PM = "buildAFactory2Game:",
      LM = [{
        upTo: 50,
        kind: "cold"
      }, {
        upTo: LH,
        kind: "warm"
      }, {
        upTo: 100,
        kind: "hot"
      }, {
        upTo: fH,
        kind: "red"
      }],
      iM = [50, LH, 100];

    function IM(kk) {
      let {
        stats: mk,
        t: Gk,
        explain: Qk
      } = kk;
      const hk = tH(mk),
        ck = Math.max(1, mk.fuelHeat, mk.cooling, mk.size),
        xk = [
          ["fuel", `${PM}rxBarRods`, mk.fuelHeat],
          ["cooling", `${PM}rxBarCooling`, mk.cooling],
          ["size", `${PM}rxBarSize`, mk.size]
        ];
      return (0, jc.jsxs)("button", {
        type: "button",
        className: "Baf2RxMost",
        onClick: () => {
          Qk(`${PM}rxWhy_bars`)
        },
        children: [(0, jc.jsx)("span", {
          className: "Baf2RxMostLine",
          children: Gk(`${PM}rxMost`, {
            amount: ZJ(Math.min(mk.fuelHeat, mk.cooling, mk.size))
          })
        }), (0, jc.jsx)("span", {
          className: "Baf2RxMostBars",
          children: xk.map((kk => {
            let [mk, Qk, xk] = kk;
            return (0, jc.jsxs)("span", {
              className: jh()("Baf2RxMostBar", mk, {
                Low: mk === hk
              }),
              children: [(0, jc.jsx)("small", {
                children: Gk(Qk)
              }), (0, jc.jsx)("i", {
                children: (0, jc.jsx)("b", {
                  style: {
                    width: 100 * xk / ck + "%"
                  }
                })
              })]
            }, mk)
          }))
        })]
      })
    }

    function TM(kk) {
      var mk;
      let {
        view: Gk,
        heat: hk,
        settle: ck,
        settleLine: xk,
        settleBad: Hk,
        explain: Jk
      } = kk;
      const {
        t: dk
      } = (0, Xh.F)(), {
        status: Zk
      } = Gk, jk = Zk.baf2RxAt.join(","), [Mk, nk] = (0, Qk.useState)((() => dM(Gk.inner)));
      (0, Qk.useEffect)((() => {
        nk(dM(Gk.inner))
      }), [jk, Gk.inner[1]]);
      const ek = null !== (mk = Gk.plan) && void 0 !== mk ? mk : sH(Zk),
        Xk = Gk.plan ? Gk.plan.powerPerUnit : Zk.baf2RxStats[8],
        Uk = null === hk ? null : "alarm" === (gk = FH(Zk)) ? "red" : "hot" === gk ? "hot" : "warm" === gk ? "warm" : "cold";
      var gk;
      const lk = !Zk.baf2RxFormed && function(kk, mk) {
          return 0 !== (kk.baf2RxFlags & mk)
        }(Zk, Ek),
        pk = Zk.baf2RxDamage,
        qk = Zk.baf2RxDamageTrend;
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2RxCore", null !== Uk && void 0 !== Uk ? Uk : "plan"),
        children: [(0, jc.jsxs)("div", {
          className: "Baf2RxCoreTop",
          children: [(0, jc.jsx)(RM, {
            inner: Gk.inner,
            looks: Gk.looks,
            layer: Mk,
            setLayer: nk,
            glow: Zk.baf2RxFormed ? Zk.baf2RxThrottle / 100 : 1,
            melted: lk,
            explain: Jk
          }), (0, jc.jsxs)("button", {
            type: "button",
            className: "Baf2RxHeatText",
            onClick: () => {
              Jk(`${PM}rxWhy_heat`)
            },
            children: [null !== hk ? (0, jc.jsxs)(jc.Fragment, {
              children: [(0, jc.jsx)("b", {
                children: dk(`${PM}rxHeatPct`, {
                  pct: String(hk)
                })
              }), (0, jc.jsx)("span", {
                className: jh()("Baf2RxBand", Uk),
                children: dk(`${PM}rxBand_${Uk}`)
              })]
            }) : (0, jc.jsx)("b", {
              children: dk(`${PM}rxHeat`)
            }), null !== xk && (0, jc.jsx)("span", {
              className: jh()("Baf2RxSettle", {
                Bad: Hk
              }),
              children: xk
            }), pk >= 1 && (0, jc.jsxs)("span", {
              className: jh()("Baf2RxDamage", qk),
              children: [dk(`${PM}rxDamageLine`, {
                pct: String(pk)
              }), " \xb7 ", dk(`${PM}rxDamage_${qk}`), (0, jc.jsx)("i", {
                children: (0, jc.jsx)("b", {
                  style: {
                    width: `${Math.min(100,pk)}%`
                  }
                })
              })]
            })]
          }), (0, jc.jsx)(Sj, {
            max: fH,
            bands: LM,
            ticks: iM,
            now: hk,
            settle: ck,
            settleTone: Hk ? "bad" : null,
            onExplain: () => {
              Jk(`${PM}rxWhy_heat`)
            }
          })]
        }), (0, jc.jsx)(IM, {
          stats: ek,
          t: dk,
          explain: Jk
        }), Xk > 0 && (0, jc.jsx)("button", {
          type: "button",
          className: "Baf2RxPerPellet",
          onClick: () => {
            Jk(`${PM}rxWhy_perPellet`)
          },
          children: dk(`${PM}rxPerPellet`, {
            amount: ZJ(Xk)
          })
        })]
      })
    }

    function vM(kk, mk) {
      var Gk;
      if (!kk.baf2RxStore) return {
        note: mk(`${PM}rxUpTo`, {
          amount: ZJ(kk.baf2RxMaxNow)
        }),
        share: void 0
      };
      const [Qk, hk] = kk.baf2RxStore, ck = hk > 0 ? Qk / hk : 0, xk = String(Math.floor(100 * ck)), Hk = null !== (Gk = kk.baf2RxStoreNetPerS) && void 0 !== Gk ? Gk : 0, Jk = function(kk) {
        var mk, Gk;
        const [Qk, hk] = null !== (mk = kk.baf2RxStore) && void 0 !== mk ? mk : [0, 0], ck = null !== (Gk = kk.baf2RxStoreNetPerS) && void 0 !== Gk ? Gk : 0;
        return hk > 0 && Qk >= hk - 1 ? "running" === kk.baf2RxState ? `${Fj}rxStoreFull` : `${Fj}rxStoreFullOnly` : ck > .05 ? `${Fj}rxStoreLine` : ck < -.05 ? "running" === kk.baf2RxState ? `${Fj}rxStoreUsesMore` : `${Fj}rxStoreDraining` : `${Fj}rxStorePct`
      }(kk);
      return {
        note: mk(Jk, Jk === `${PM}rxStoreLine` ? {
          pct: xk,
          time: dc(mk, (hk - Qk) / Hk)
        } : {
          pct: xk
        }),
        share: ck
      }
    }

    function SM(kk) {
      let {
        view: mk,
        explain: Gk,
        preview: Qk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), {
        status: ck
      } = mk, xk = SH(DH(...mk.dims)), Hk = QM(ck), Jk = Math.min(Math.round(ck.baf2RxFuel), xk.fuel), dk = "running" === ck.baf2RxState, Zk = dk ? hM(ck.baf2RxOut, ck.baf2RxMaxNow) : 0, jk = function(kk, mk, Gk) {
        const Qk = kM(kk),
          hk = "cryo" === Qk.CM,
          ck = Gk ? Gk.coolantSecs : Qk.pct >= 100 && kk.baf2RxOut >= 1 ? GM(kk, kk.baf2RxThrottle).coolantSecs : null;
        let xk, Hk = !1;
        if (Qk.pct < 100) {
          const Gk = 1 === Qk.makersShort,
            ck = !hk && kk.baf2RxCryoOpen ? "OrCryo" : "";
          xk = Qk.makersShort > 0 ? mk(hk ? `${PM}rxCryoAddMixer${Gk?"":"s"}` : `${PM}rxWaterAddCondenser${Gk?"":"s"}${ck}`, {
            count: String(Qk.makersShort)
          }) : mk(`${PM}rxWaterNeeds`, {
            rate: zj(Qk.needPerS)
          })
        } else if (null !== ck) xk = mk(`${PM}rxWaterRunsOut`, {
          time: dc(mk, ck)
        });
        else if (Qk.waterBeside > 0) xk = mk(`${PM}rxCryoPlusWater`, {
          rate: zj(Qk.waterBeside)
        });
        else {
          const kk = function(kk) {
            return kk.inPerS <= 0 ? "rxWaterNoSupply" : kk.stored > 0 ? "rxWaterOkStored" : "rxWaterOk"
          }(Qk);
          Hk = "rxWaterNoSupply" === kk, xk = mk(`${PM}${kk}`, {
            amount: ZJ(Qk.stored)
          })
        }
        return {
          kind: hk ? "Cryo" : "Water",
          label: mk(hk ? `${PM}rxCryo` : `${PM}rxWater`),
          number: `${zj(Qk.usePerS)}/s`,
          preview: Gk ? `${zj(Gk.coolPerS)}/s` : null,
          note: xk,
          tone: "noWater" === kk.baf2RxState ? "danger" : Hk ? "warn" : (Jk = Qk.pct, dk = ck, Jk < 100 ? "danger" : null === dk ? null : dk < 300 ? "danger" : "warn"),
          share: Qk.pct / 100,
          why: hk ? `${PM}rxWhy_cryo` : `${PM}rxWhy_water`,
          short: Qk.pct < 100
        };
        var Jk, dk
      }(ck, hk, Qk), Mk = hJ(ck, xk.waste, Hk), nk = vM(ck, hk), ek = GM(ck, ck.baf2RxTarget), Xk = dk && Math.abs(ek.settle - ck.baf2RxHeat) >= 3, Uk = Qk ? Qk.pelletsPerMin / 60 : null;
      return (0, jc.jsxs)("div", {
        className: "Baf2RxFlow",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jc.jsx)(Tj, {
            kind: "Fuel",
            label: hk(`${PM}rxFuel`),
            number: String(Jk),
            preview: null !== Uk && Uk > 0 && ck.baf2RxFuel > 0 ? dc(hk, ck.baf2RxFuel / Uk) : null,
            note: ck.baf2RxFuel <= 0 ? hk(`${PM}rxFuelEmpty`) : Hk > 0 ? hk(`${PM}rxFuelLeft`, {
              time: dc(hk, ck.baf2RxFuel / Hk)
            }) : hk(1 === Jk ? `${PM}rxFuelPellet` : `${PM}rxFuelPellets`),
            tone: "noFuel" === ck.baf2RxState ? "danger" : ck.baf2RxFuel < 2 ? "warn" : null,
            share: ck.baf2RxFuel / xk.fuel,
            onExplain: () => {
              Gk(`${PM}rxWhy_fuel`)
            }
          }), (0, jc.jsx)(Tj, {
            kind: jk.kind,
            label: jk.label,
            number: jk.number,
            preview: jk.preview,
            note: jk.note,
            tone: jk.tone,
            share: jk.share,
            onExplain: () => {
              Gk(jk.why)
            }
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jc.jsx)(vj, {
            kind: "Fuel",
            step: Zk,
            short: "noFuel" === ck.baf2RxState
          }), (0, jc.jsx)(vj, {
            kind: jk.kind,
            step: Zk,
            short: jk.short || "noWater" === ck.baf2RxState
          })]
        }), (0, jc.jsx)(TM, {
          view: mk,
          heat: ck.baf2RxHeat,
          settle: Math.min(fH, ek.settle),
          settleLine: Xk ? hk(`${PM}rxHeatSettles`, {
            pct: String(Math.round(ek.settle)),
            time: dc(hk, ek.settleS)
          }) : null,
          settleBad: ek.settle > 100,
          explain: Gk
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jc.jsx)(vj, {
            kind: "Power",
            step: Zk
          }), (0, jc.jsx)(vj, {
            kind: "Waste",
            step: dk && ck.baf2RxFuel - ck.baf2RxPu > 0 ? Zk : 0,
            short: Mk.full
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jc.jsx)(Tj, {
            kind: "Power",
            label: hk(`${PM}rxPowerOut`),
            number: `\u26a1 ${ZJ(ck.baf2RxOut)}/s`,
            preview: Qk ? ZJ(Qk.out) : null,
            note: nk.note,
            share: nk.share,
            onExplain: () => {
              Gk(`${PM}rxWhy_power`)
            }
          }), (0, jc.jsx)(Tj, {
            kind: "Waste",
            label: hk(`${PM}rxWaste`),
            number: `${Math.floor(ck.baf2RxWaste)}/${xk.waste}`,
            note: Mk.full ? hk(`${PM}rxWasteFull`) : null !== Mk.fullInS ? hk(`${PM}rxWasteFullIn`, {
              time: dc(hk, Mk.fullInS)
            }) : hk(`${PM}rxWasteSpent`),
            tone: "wasteFull" === ck.baf2RxState ? "danger" : Mk.full ? "warn" : null,
            share: ck.baf2RxWaste / xk.waste,
            onExplain: () => {
              Gk(`${PM}rxWhy_waste`)
            }
          })]
        })]
      })
    }

    function uM(kk) {
      let {
        view: mk,
        explain: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = mk.plan;
      if (!hk) return null;
      const ck = hk.fuelHeat <= 0 ? null : hk.cooling > 0 ? Math.min(fH, 100 * hk.fuelHeat / hk.cooling) : fH,
        xk = Qk(`${PM}rxPlanAtFull`);
      return (0, jc.jsxs)("div", {
        className: "Baf2RxFlow Plan",
        children: [(0, jc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jc.jsx)(Tj, {
            kind: "Fuel",
            label: Qk(`${PM}rxFuel`),
            number: Qk(`${PM}rxPlanPerMin`, {
              amount: jJ(hk.pelletsPerMin)
            }),
            note: Qk(`${PM}rxPlanPellets`),
            onExplain: () => {
              Gk(`${PM}rxWhy_fuel`)
            }
          }), (0, jc.jsx)(Tj, {
            kind: "Water",
            label: Qk(`${PM}rxWater`),
            number: `${zj(hk.waterPerS)}/s`,
            note: mk.status.baf2RxCryoOpen && hk.waterPerS > 0 ? Qk(`${PM}rxPlanOrCryo`, {
              rate: zj(zH(hk, xm.f) * xm.n)
            }) : xk,
            onExplain: () => {
              Gk(`${PM}rxWhy_water`)
            }
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jc.jsx)(vj, {
            kind: "Fuel",
            step: 0,
            planned: !0
          }), (0, jc.jsx)(vj, {
            kind: "Water",
            step: 0,
            planned: !0
          })]
        }), (0, jc.jsx)(TM, {
          view: mk,
          heat: null,
          settle: ck,
          settleLine: null === ck ? null : Qk(`${PM}rxPlanHeat`, {
            pct: String(Math.round(ck))
          }),
          settleBad: null !== ck && ck > 100,
          explain: Gk
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxPipes",
          children: [(0, jc.jsx)(vj, {
            kind: "Power",
            step: 0,
            planned: !0
          }), (0, jc.jsx)(vj, {
            kind: "Waste",
            step: 0,
            planned: !0
          })]
        }), (0, jc.jsxs)("div", {
          className: "Baf2RxLanes",
          children: [(0, jc.jsx)(Tj, {
            kind: "Power",
            label: Qk(`${PM}rxPowerOut`),
            number: `\u26a1 ${ZJ(hk.max)}/s`,
            note: xk,
            onExplain: () => {
              Gk(`${PM}rxWhy_power`)
            }
          }), (0, jc.jsx)(Tj, {
            kind: "Waste",
            label: Qk(`${PM}rxWaste`),
            number: Qk(`${PM}rxPlanPerMin`, {
              amount: jJ(hk.pelletsPerMin)
            }),
            note: Qk(`${PM}rxWasteSpent`),
            onExplain: () => {
              Gk(`${PM}rxWhy_waste`)
            }
          })]
        })]
      })
    }
    const DM = "buildAFactory2Game:";

    function aM(kk, mk) {
      return 0 !== (kk.baf2RxFlags & mk)
    }

    function wM(kk) {
      var mk, Gk;
      let {
        store: hk,
        close: ck
      } = kk;
      const {
        t: xk
      } = (0, Xh.F)(), Hk = Nj(hk), {
        explained: Jk,
        hinting: dk,
        explain: Zk,
        explainOnce: jk
      } = uj("baf2RxExplained"), Mk = (0, Qk.useCallback)(((kk, mk) => {
        Zk(xk(kk, mk))
      }), [Zk, xk]), nk = (0, Qk.useCallback)(((kk, mk) => {
        jk(kk, xk(kk, mk))
      }), [jk, xk]), [ek, Xk] = (0, Qk.useState)(!1), [Uk, gk] = (0, Qk.useState)(!1), lk = null === Hk || void 0 === Hk ? void 0 : Hk.status, pk = null === lk || void 0 === lk ? void 0 : lk.baf2RxAt.join(","), qk = !0 === (null === lk || void 0 === lk ? void 0 : lk.baf2RxFormed);
      (0, Qk.useEffect)((() => {
        gk(!1), Xk(!1)
      }), [pk, qk]), (0, Qk.useEffect)((() => () => {
        hk.closed()
      }), [hk]);
      const Ck = void 0 !== lk && aM(lk, Kk),
        Rk = lk ? qk ? FH(lk) : null !== Hk && void 0 !== Hk && Hk.plan ? function(kk, mk) {
          if (kk <= 0) return "off";
          if (mk <= 0) return "alarm";
          const Gk = 100 * kk / mk;
          return Gk < 50 ? "calm" : Gk < BH ? "warm" : Gk <= 100 ? "hot" : "alarm"
        }(Hk.plan.fuelHeat, Hk.plan.cooling) : "off" : "off",
        Pk = lk ? rH(lk) : null,
        Lk = Hk ? qk ? HM(Hk.status) : function(kk) {
          var mk, Gk;
          const {
            status: Qk
          } = kk;
          return JM({
            left: Qk.baf2RxNeed.reduce(((kk, mk) => {
              let [, Gk] = mk;
              return kk + Gk
            }), 0),
            bad: Qk.baf2RxBad,
            rods: null !== (mk = null === (Gk = kk.plan) || void 0 === Gk ? void 0 : Gk.rods) && void 0 !== mk ? mk : 0,
            canFill: aM(Qk, Yk),
            melted: aM(Qk, Ek),
            idle: kk.looks.reduce(((kk, mk) => kk + (mk === OH ? 1 : 0)), 0)
          })
        }(Hk) : null,
        ik = dk && null !== Lk && ("ok" === Lk.tone || "info" === Lk.tone),
        Ik = lk ? function(kk) {
          const mk = 0 !== (kk.baf2RxFlags & ak),
            Gk = kk.baf2RxHeat < IH;
          return 0 !== (kk.baf2RxFlags & Ek) || Gk && (mk || !kk.baf2RxFormed) ? null : kk.baf2RxFormed && !mk ? {
            key: `${yH}rxApartScram`,
            params: {}
          } : {
            key: `${yH}rxApartCooling`,
            params: {
              pct: String(IH)
            }
          }
        }(lk) : null,
        [Tk, vk, Sk] = null !== (mk = null === Hk || void 0 === Hk ? void 0 : Hk.dims) && void 0 !== mk ? mk : [0, 0, 0],
        uk = `${Tk}\xd7${vk}\xd7${Sk}`;
      return (0, jc.jsx)(Hx.b, {
        close: ck,
        togglePointerLock: !1,
        className: "Baf2PanelOverlay Baf2RxOverlay",
        children: (0, jc.jsxs)("section", {
          className: "Baf2Panel Baf2RxPanel",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "baf2RxTitle",
          children: [(0, jc.jsxs)("header", {
            className: "Baf2PanelHeader",
            children: [(0, jc.jsxs)("div", {
              className: "Baf2RxTitle",
              children: [(0, jc.jsx)(Vj, {
                mood: Rk
              }), (0, jc.jsxs)("div", {
                children: [(0, jc.jsx)("h2", {
                  id: "baf2RxTitle",
                  children: xk(`${DM}rxTitle`)
                }), Hk && (0, jc.jsxs)("p", {
                  className: jh()("Baf2RxSubtitle", qk && (null === Pk || void 0 === Pk ? void 0 : Pk.tone)),
                  children: [qk && !Ck ? (0, jc.jsxs)("button", {
                    type: "button",
                    className: "Baf2RxSizeButton",
                    "aria-label": xk(`${DM}rxChangeSize`),
                    onClick: () => {
                      if (!lk) return;
                      const kk = aM(lk, ak);
                      var mk;
                      (mk = {
                        scram: kk,
                        heat: lk.baf2RxHeat
                      }).scram && mk.heat < IH ? Xk(!0) : Mk(kk ? `${DM}rxResizeCooling` : `${DM}rxResizeHot`, {
                        pct: String(IH)
                      })
                    },
                    children: [uk, " \u270e"]
                  }) : uk, " \xb7 ", xk(qk ? null !== (Gk = null === Pk || void 0 === Pk ? void 0 : Pk.label) && void 0 !== Gk ? Gk : `${DM}rxState_running` : `${DM}rxSubPlanShort`)]
                })]
              })]
            }), (0, jc.jsxs)("div", {
              className: "Baf2RxHeadActions",
              children: [Hk && !Ck && (0, jc.jsx)(Wj, {
                kind: "reactor",
                busy: Hk.busy.has("apart"),
                whyNot: Ik ? () => {
                  Mk(Ik.key, Ik.params)
                } : null,
                apart: () => {
                  hk.tap("apart", (() => {
                    hk.send("apart")
                  }))
                }
              }), (0, jc.jsx)(Jx.g, {
                onClick: ck
              })]
            })]
          }), Hk && Lk && (0, jc.jsxs)("div", {
            className: "Baf2RxBody",
            children: [qk ? (0, jc.jsx)(SM, {
              view: Hk,
              explain: Mk,
              preview: mM(Hk.status)
            }) : (0, jc.jsx)(uM, {
              view: Hk,
              explain: Mk
            }), (0, jc.jsx)(Dj, {
              text: ik ? `${cM(xk,Lk)} ${xk(`${DM}rxTapHint`)}` : cM(xk, Lk),
              tone: Lk.tone,
              explained: Jk
            }), Ck ? (0, jc.jsxs)(jc.Fragment, {
              children: [(0, jc.jsx)("p", {
                className: "Baf2RxHint Baf2RxNotYours",
                children: xk(`${DM}rxNotYours`)
              }), (0, jc.jsx)(Kj, {
                status: Hk.status,
                store: hk,
                readOnly: !0
              })]
            }) : qk && !Uk ? (0, jc.jsxs)(jc.Fragment, {
              children: [(0, jc.jsx)(XM, {
                view: Hk,
                store: hk,
                explain: Mk,
                explainOnce: nk
              }), void 0 !== Hk.status.baf2RxLayout && Ej(Hk.status) && (0, jc.jsxs)("div", {
                className: "Baf2RxLayoutRow",
                children: [(0, jc.jsx)(Kj, {
                  status: Hk.status,
                  store: hk,
                  readOnly: !1,
                  bare: !0
                }), (0, jc.jsx)(Oj, {
                  status: Hk.status,
                  store: hk,
                  busy: Hk.busy.has("fill")
                })]
              })]
            }) : (0, jc.jsxs)(jc.Fragment, {
              children: [(0, jc.jsx)(UM, {
                view: Hk,
                store: hk,
                keepSize: qk ? () => {
                  gk(!1)
                } : void 0
              }), mJ(Hk.dims, Hk.status.baf2RxDims) && (0, jc.jsx)(gM, {
                need: Hk.status.baf2RxNeed,
                explain: Mk
              }), (0, jc.jsx)(Kj, {
                status: Hk.status,
                store: hk,
                readOnly: !1
              })]
            }), ek && (0, jc.jsx)(Bj, {
              id: "baf2ResizeTitle",
              title: `${DM}rxResizeConfirmTitle`,
              body: `${DM}rxResizeConfirmBody`,
              yes: `${DM}rxChangeSize`,
              cancel: () => {
                Xk(!1)
              },
              confirm: () => {
                Xk(!1), gk(!0)
              }
            })]
          })]
        })
      })
    }
    class EM {
      constructor() {
        this.view = null, this.listeners = new Set
      }
      set(kk) {
        this.view = kk;
        for (const mk of this.listeners) mk()
      }
      get() {
        return this.view
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function YM(kk) {
      let {
        requests: mk,
        store: Gk,
        power: hk,
        water: ck,
        reactor: xk,
        battery: Hk,
        collider: Jk,
        terminal: dk,
        quests: Zk,
        tutorial: jk,
        close: Mk,
        leave: nk,
        askIslands: ek,
        showCore: Xk,
        openSocial: Uk
      } = kk;
      const {
        userContext: gk
      } = (0, eH.b)(), lk = nH.featureFlags.useSocialFeatures && gk.isLoggedIn(), [pk, qk] = (0, Qk.useState)((() => Gk.get()));
      (0, Qk.useEffect)((() => Gk.subscribe((() => {
        qk(Gk.get())
      }))), [Gk]);
      const Ck = "islands" === (null === pk || void 0 === pk ? void 0 : pk.kind) ? pk.backToCore : void 0;
      return (0, jc.jsxs)(Fx, {
        requests: mk,
        children: ["core" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(yZ, {
          view: pk.core,
          close: Mk,
          askIslands: ek
        }), "dropMap" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(sZ, {
          message: pk.dropMap,
          quests: Zk,
          close: Mk,
          leave: nk
        }), "islands" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(Uj, {
          message: pk.islands,
          arrivedAtMs: pk.arrivedAtMs,
          close: Ck ? () => {
            Xk(Ck)
          } : Mk,
          leave: nk,
          openSocial: lk ? Uk : null
        }), "quests" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(nZ, {
          store: Zk,
          tutorial: jk,
          close: Mk
        }), "transfer" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(wd, {
          message: pk.transfer,
          arrivedAtMs: pk.arrivedAtMs,
          close: Mk,
          leave: nk
        }), "power" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(Ux, {
          store: hk,
          close: Mk
        }), "water" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(yx, {
          store: ck,
          close: Mk
        }), "reactor" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(wM, {
          store: xk,
          close: Mk
        }), "battery" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(pM, {
          store: Hk,
          close: Mk
        }), "collider" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(yJ, {
          store: Jk,
          close: Mk
        }), "terminal" === (null === pk || void 0 === pk ? void 0 : pk.kind) && (0, jc.jsx)(Ij, {
          store: dk,
          close: Mk,
          send: kk => {
            mk.send(Hm, kk)
          }
        })]
      })
    }
    var OM = Gk(65519);

    function KM(kk, mk) {
      return kk.distSq - mk.distSq
    }
    class bM {
      constructor() {
        this.list = [], this.pool = []
      }
      add(kk, mk, Gk, Qk) {
        let hk = this.pool[this.list.length];
        hk || (hk = {
          x: 0,
          y: 0,
          distSq: 0,
          element: mk,
          liftRem: Gk,
          dot: Qk
        }, this.pool.push(hk)), hk.x = kk.x, hk.y = kk.y, hk.distSq = kk.distSq, hk.element = mk, hk.liftRem = Gk, hk.dot = Qk, this.list.push(hk)
      }
    }
    class tM {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.hud = kk, this.sizes = new WeakMap, this.observer = new ResizeObserver((kk => {
          this.remPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
          for (const mk of kk) {
            const kk = mk.borderBoxSize[0];
            "dot" !== mk.target.dataset.crowded && 0 !== kk.inlineSize && 0 !== kk.blockSize && this.sizes.set(mk.target, {
              width: kk.inlineSize,
              height: kk.blockSize
            })
          }
        })), this.remPx = 16, this.Sj = [], this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100, this.Aq = () => {
          this.pxPerVw = window.innerWidth / 100, this.pxPerVh = window.innerHeight / 100
        }, window.addEventListener("resize", this.Aq)
      }
      observe(kk) {
        this.observer.observe(kk)
      }
      unobserve(kk) {
        this.observer.unobserve(kk)
      }
      run(kk) {
        const mk = kk.list;
        mk.sort(KM);
        const Gk = this.pxPerVw,
          Qk = this.pxPerVh;
        this.Sj.length = 0, this.hud && this.Sj.push(...this.hud.boxes(performance.now()));
        for (const ck of mk) {
          var hk;
          const kk = this.sizes.get(ck.element);
          let mk = "no";
          if (kk && kk.width > 0) {
            const hk = ck.x * Gk,
              xk = ck.y * Qk - ck.liftRem * this.remPx;
            this.fit(hk, xk, kk.width, kk.height) || (mk = ck.dot && this.fit(hk, xk, 1.2 * this.remPx, 1.4 * this.remPx) ? "dot" : "hidden")
          }(null !== (hk = ck.element.dataset.crowded) && void 0 !== hk ? hk : "no") !== mk && ("no" === mk ? delete ck.element.dataset.crowded : ck.element.dataset.crowded = mk), "hidden" !== mk && (0, OM.d)(ck.element, ck.x, ck.y)
        }
        mk.length = 0
      }
      fit(kk, mk, Gk, Qk) {
        const hk = kk - Gk / 2,
          ck = kk + Gk / 2,
          xk = mk - Qk,
          Hk = this.Sj;
        for (let Jk = 0; Jk < Hk.length; Jk += 4)
          if (hk < Hk[Jk + 1] - 2 && ck > Hk[Jk] + 2 && xk < Hk[Jk + 3] - 2 && mk > Hk[Jk + 2] + 2) return !1;
        return Hk.push(hk, ck, xk, mk), !0
      }
      dispose() {
        this.observer.disconnect(), window.removeEventListener("resize", this.Aq)
      }
    }
    const BM = ["Baf2QuestTracker", "BottomLeftIcons", "TopRightIconsContainer", "LeftMenuButtons"];
    class NM {
      constructor() {
        this.cards = BM.map((kk => document.getElementsByClassName(kk))), this.watched = BM.map((() => null)), this.hud = null, this.list = [], this.stale = !0, this.refreshedAt = -1 / 0, this.onChange = () => {
          this.stale = !0
        }, this.sizes = new ResizeObserver(this.onChange), this.hudStyle = new MutationObserver(this.onChange), window.addEventListener("resize", this.onChange)
      }
      boxes(kk) {
        kk - this.refreshedAt > 1e3 && (this.refreshedAt = kk, this.stale = !0);
        for (let Gk = 0; Gk < this.cards.length; Gk++) {
          var mk;
          const kk = null !== (mk = this.cards[Gk][0]) && void 0 !== mk ? mk : null;
          kk !== this.watched[Gk] && this.watch(Gk, kk)
        }
        return this.stale && (this.stale = !1, this.measure()), this.list
      }
      dispose() {
        for (let kk = 0; kk < this.watched.length; kk++) this.watch(kk, null);
        this.sizes.disconnect(), window.removeEventListener("resize", this.onChange)
      }
      measure() {
        const kk = this.list;
        kk.length = 0;
        for (const mk of this.watched) {
          if (!mk || mk.closest(".NoRoom")) continue;
          const Gk = mk.getBoundingClientRect();
          let Qk = Gk.top,
            hk = Gk.bottom;
          if (mk === this.watched[0] && this.hud) {
            const kk = this.hud.getBoundingClientRect();
            Qk = Math.max(Qk, kk.top), hk = Math.min(hk, kk.bottom)
          }
          Gk.width > 0 && hk > Qk && kk.push(Gk.left, Gk.right, Qk, hk)
        }
      }
      watch(kk, mk) {
        const Gk = this.watched[kk];
        var Qk, hk;
        (Gk && this.sizes.unobserve(Gk), this.watched[kk] = mk, this.stale = !0, mk && this.sizes.observe(mk), 0 === kk) && (null === (Qk = this.hud) || void 0 === Qk || Qk.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.hud = null !== (hk = null === mk || void 0 === mk ? void 0 : mk.closest(".Baf2QuestHud")) && void 0 !== hk ? hk : null, this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        })))
      }
    }
    var WM = Gk(65526);
    class VM {
      constructor(kk) {
        this.onElement = kk, this.markers = [], this.keys = new Set, this.elements = new Map, this.refs = new Map, this.listeners = new Set
      }
      set(kk) {
        const mk = [];
        for (let Gk = 0; Gk + 4 < kk.length; Gk += 5) {
          const Qk = [kk[Gk], kk[Gk + 1], kk[Gk + 2]];
          mk.push({
            key: Qk.join(","),
            pos: Qk,
            status: zQ[kk[Gk + 3]],
            kind: lm[kk[Gk + 4]]
          })
        }
        this.markers = mk, this.keys = new Set(mk.map((kk => {
          let {
            key: mk
          } = kk;
          return mk
        }))), this.notify()
      }
      covers(kk) {
        return this.keys.has(kk)
      }
      get() {
        return this.markers
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      bind(kk) {
        let mk = this.refs.get(kk);
        return mk || (mk = mk => {
          const Gk = this.elements.get(kk);
          var Qk, hk;
          Gk && (null === (Qk = this.onElement) || void 0 === Qk || Qk.call(this, Gk, !1));
          mk ? (this.elements.set(kk, mk), null === (hk = this.onElement) || void 0 === hk || hk.call(this, mk, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, mk)), mk
      }
      onAfterRender(kk, mk, Gk) {
        for (const Qk of this.markers) {
          const hk = this.elements.get(Qk.key);
          if (!hk) continue;
          const ck = (0, WM.b)(hk, kk, mk, Qk.pos, 1.05, 24);
          ck && Gk.add(ck, hk, .45, !0)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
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
    const AM = (0, Qk.memo)((function(kk) {
        let {
          status: mk,
          kind: Gk,
          bindRef: Qk
        } = kk;
        const {
          t: hk
        } = (0, Xh.F)(), ck = function(kk, mk) {
          var Gk;
          if ("noFuel" === kk) {
            var Qk, hk;
            const kk = null === (Qk = Pm[mk]) || void 0 === Qk || null === (hk = Qk.fuels) || void 0 === hk ? void 0 : hk.find((kk => ym.includes(kk)));
            return null !== kk && void 0 !== kk ? kk : zM.noFuel
          }
          return void 0 !== (null === (Gk = Pm[mk]) || void 0 === Gk ? void 0 : Gk.cryoMade) ? "noOutlet" === kk ? "Fluid Pipe" : "noInput" === kk ? "Biomass" : zM[kk] : zM[kk]
        }(mk, Gk);
        return (0, jc.jsxs)("div", {
          className: jh()("Baf2StallMarker", mk),
          ref: Qk,
          hidden: !0,
          children: [ck && (0, jc.jsx)("div", {
            className: "Baf2StallMarkerIcon",
            children: (0, jc.jsx)(gh.b, {
              itemName: ck,
              amount: 0
            })
          }), (0, jc.jsx)("span", {
            className: "Baf2StallMarkerBang",
            children: "notTaught" === mk ? "?" : "!"
          }), (0, jc.jsx)("span", {
            className: "Baf2StallMarkerTag SmallTextBold",
            children: hk(`buildAFactory2Game:stallTag_${mk}`)
          })]
        })
      })),
      yM = (0, Qk.memo)((function(kk) {
        let {
          controller: mk
        } = kk;
        const [Gk, hk] = (0, Qk.useState)((() => mk.get()));
        return (0, Qk.useEffect)((() => (hk(mk.get()), mk.subscribe((() => {
          hk(mk.get())
        })))), [mk]), (0, jc.jsx)("div", {
          className: "Baf2StallMarkers",
          children: Gk.map((kk => (0, jc.jsx)(AM, {
            status: kk.status,
            kind: kk.kind,
            bindRef: mk.bind(kk.key)
          }, kk.key)))
        })
      })),
      FM = HG.m + 150;
    class fM {
      constructor() {
        this.offset = null, this.sampledAt = 0
      }
      sample(kk, mk) {
        const Gk = mk - kk;
        null === this.offset || Gk < this.offset ? this.offset = Gk : this.offset = Math.min(Gk, this.offset + .02 * (mk - this.sampledAt)), this.sampledAt = mk
      }
      toLocal(kk) {
        var mk;
        return kk + (null !== (mk = this.offset) && void 0 !== mk ? mk : 0) + FM
      }
    }
    var rM = Gk(65532);
    const sM = 15 * Math.PI / 180,
      kn = Math.SQRT2,
      mn = [4, 2];

    function Gn(kk, mk) {
      const Gk = [1 / 0, 1 / 0, 1 / 0],
        Qk = [-1 / 0, -1 / 0, -1 / 0];
      for (const Jk of kk)
        for (let kk = 0; kk < 3; kk++) Gk[kk] = Math.min(Gk[kk], Jk[kk]), Qk[kk] = Math.max(Qk[kk], Jk[kk]);
      const hk = (Gk[0] + Qk[0]) / 2,
        ck = (Gk[1] + Qk[1]) / 2,
        xk = (Gk[2] + Qk[2]) / 2;
      let Hk = 0;
      for (const Jk of kk) Hk = Math.max(Hk, Math.hypot(Jk[0] - hk, Jk[1] - ck, Jk[2] - xk));
      return {
        x: hk,
        y: ck,
        z: xk,
        r: Hk + mk
      }
    }

    function Qn(kk, mk, Gk) {
      const Qk = mk.x - kk.x,
        hk = mk.y - kk.y,
        ck = mk.z - kk.z,
        xk = Math.sqrt(Qk * Qk + hk * hk + ck * ck);
      if (xk <= mk.r + 8) return 1;
      const Hk = mk.r / xk,
        Jk = Math.sqrt(1 - Hk * Hk),
        dk = Jk < -kk.cosHalf,
        Zk = (Qk * kk.dx + hk * kk.dy + ck * kk.dz) / xk;
      if (!dk && Zk < kk.cosHalf * Jk - kk.sinHalf * Hk) return 0;
      const jk = Gk * kn * kk.frameMs * kk.pxPerBlock / (xk - mk.r);
      for (let Mk = 0; Mk < mn.length; Mk++)
        if (jk * mn[Mk] <= 1) return mn[Mk];
      return 1
    }

    function hn(kk, mk) {
      return {
        name: kk,
        at: mk,
        kind: null,
        slot: -1,
        hidden: !0,
        drawn: NaN
      }
    }
    const cn = [0, 0, 0];

    function xn(kk, mk, Gk) {
      let [, Qk, hk, ck, xk, Hk] = mk;
      const Jk = HG.g * (null !== xk && void 0 !== xk ? xk : 1),
        dk = [];
      for (let nk = 0; nk < Qk.length; nk += 3) dk.push([Qk[nk] + .5, Qk[nk + 1] + .65, Qk[nk + 2] + .5]);
      const Zk = [];
      for (let nk = 0; nk < dk.length - 1; nk++) {
        const [kk, mk] = [dk[nk], dk[nk + 1]];
        Zk.push([(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2])
      }
      const jk = dk.slice(1, -1),
        Mk = new Uint8Array(jk.length);
      for (const nk of null !== Hk && void 0 !== Hk ? Hk : []) Mk[nk >> 1] |= 1 & nk ? 2 : 1;
      return {
        island: kk,
        length: jk.length,
        loop: ck,
        cellsPerMs: Jk,
        edges: Zk,
        Gw: jk,
        bounds: Gn([...Zk, ...jk], .3),
        changed: !0,
        culled: !1,
        hide: Mk,
        items: hk.map((kk => {
          let [mk, Qk] = kk;
          return hn(mk, (0, HG.C)(mk, Qk, Gk, Jk).at)
        }))
      }
    }

    function Hn(kk, mk) {
      const {
        items: Gk
      } = kk;
      if (0 === Gk.length) return;
      const Qk = kk.length / kk.cellsPerMs,
        hk = Math.floor((mk - Gk[0].at) / Qk) - 1;
      if (hk > 0)
        for (const ck of Gk) ck.at += hk * Qk
    }

    function Jn(kk, mk) {
      const Gk = Math.min(Math.floor(mk), kk.length - 1),
        Qk = kk.hide[Gk];
      return 0 !== Qk && 0 !== (Qk & (mk - Gk < .5 ? 1 : 2))
    }

    function dn(kk, mk) {
      const Gk = Math.min(Math.floor(mk), kk.length - 1),
        Qk = mk - Gk,
        hk = Qk < .5,
        ck = hk ? kk.edges[Gk] : kk.Gw[Gk],
        xk = hk ? kk.Gw[Gk] : kk.edges[Gk + 1],
        Hk = hk ? 2 * Qk : 2 * Qk - 1;
      cn[0] = ck[0] + (xk[0] - ck[0]) * Hk, cn[1] = ck[1] + (xk[1] - ck[1]) * Hk, cn[2] = ck[2] + (xk[2] - ck[2]) * Hk
    }
    const Zn = Math.PI / 4;
    class jn {
      constructor() {
        this.lines = new Map, this.shown = [], this.clock = new fM, this.pending = [], this.pendingHead = 0, this.lastPendingAt = -1 / 0, this.view = {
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
        }, this.frame = 0, this.lastRenderAt = 0, this.frameMs = 1e3 / 60, this.pool = null, this.cameraDir = [NaN, NaN, NaN], this.lastDir = [NaN, NaN, NaN], this.width = 0, this.height = 0, this.Aq = () => {
          this.width = window.innerWidth, this.height = window.innerHeight
        }
      }
      onLines(kk) {
        const mk = performance.now();
        this.clock.sample(kk.baf2BeltLinesAt, mk), this.queue(kk.baf2BeltLinesAt, kk, 0, null, null, 0), this.applyDue(mk)
      }
      onMoves(kk) {
        const mk = performance.now(),
          Gk = kk.baf2BeltMovesAt;
        this.clock.sample(Gk, mk);
        for (const [Qk, hk, ck, xk] of kk.baf2BeltMoveList) null === hk ? this.queue(Gk - ck, null, Qk, null, null, null !== xk && void 0 !== xk ? xk : 0) : this.queue(Gk - ck, null, Qk, hk, null !== xk && void 0 !== xk ? xk : null, 0);
        this.applyDue(mk)
      }
      start(kk) {
        this.pool = new rM.c(kk, {
          scale: .3,
          yaw: Zn
        }, 64), this.Aq(), window.addEventListener("resize", this.Aq)
      }
      onAfterRender(kk) {
        const {
          pool: mk
        } = this;
        if (!mk) return;
        const Gk = performance.now(),
          Qk = Gk - this.lastRenderAt;
        this.lastRenderAt = Gk, Qk < 100 && (this.frameMs += .1 * (Qk - this.frameMs));
        const hk = Gk + this.frameMs;
        this.applyDue(hk);
        const ck = kk.cameraPosition,
          xk = mk.follow(ck);
        this.setView(kk, ck);
        const Hk = this.frame++;
        for (let Jk = 0; Jk < this.shown.length; Jk++) {
          const kk = this.shown[Jk],
            Gk = Qn(this.view, kk.bounds, kk.cellsPerMs),
            Qk = kk.culled && 0 !== Gk;
          if (kk.culled = 0 === Gk, !xk && !kk.changed && !Qk && (0 === Gk || (Hk + Jk) % Gk !== 0)) continue;
          kk.changed = !1, kk.loop && (Hn(kk, hk), (0, HG.y)(kk.items, kk.length, hk, kk.cellsPerMs));
          let ck = kk.length;
          for (let Hk = 0; Hk < kk.items.length; Hk++) {
            const Gk = kk.items[Hk],
              Qk = (0, HG.G)(Gk.at, ck, hk, kk.cellsPerMs);
            if (ck = Qk - HG.s, Jn(kk, Qk)) {
              null === Gk.kind || Gk.hidden || (Gk.kind.hide(Gk.slot), Gk.hidden = !0);
              continue
            }
            let Jk = Gk.kind;
            if (null === Jk) {
              if (Jk = mk.kindOf(Gk.name), null === Jk) continue;
              Gk.kind = Jk, Gk.slot = Jk.take(), Gk.hidden = !0, Gk.drawn = NaN
            } else if (Qk === Gk.drawn && !Gk.hidden && !xk) continue;
            dn(kk, Qk), Jk.write(Gk.slot, cn[0], cn[1], cn[2]), Gk.hidden = !1, Gk.drawn = Qk
          }
        }
        mk.commit()
      }
      dispose() {
        var kk;
        window.removeEventListener("resize", this.Aq), this.lines.clear(), this.shown = [], this.pending.length = 0, this.pendingHead = 0, null === (kk = this.pool) || void 0 === kk || kk.dispose(), this.pool = null
      }
      setView(kk, mk) {
        const {
          cameraDir: Gk,
          lastDir: Qk
        } = this, hk = kk.cameraDirection;
        for (let Zk = 0; Zk < 3; Zk++) Qk[Zk] = Gk[Zk], Gk[Zk] = hk[Zk];
        const ck = Gk[0] * Qk[0] + Gk[1] * Qk[1] + Gk[2] * Qk[2],
          xk = Number.isNaN(ck) ? 0 : Math.acos(Math.min(1, Math.max(-1, ck))),
          {
            width: Hk,
            height: Jk
          } = this,
          dk = kk.tanHalfFovX;
        ! function(kk, mk, Gk, Qk, hk, ck, xk) {
          let Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
          kk.x = mk[0], kk.y = mk[1], kk.z = mk[2], kk.dx = Gk[0], kk.dy = Gk[1], kk.dz = Gk[2];
          const Jk = Math.min(Math.PI, Math.atan(Math.sqrt(Qk * Qk + hk * hk)) + sM + Hk);
          kk.cosHalf = Math.cos(Jk), kk.sinHalf = Math.sin(Jk), kk.pxPerBlock = ck / (2 * hk), kk.frameMs = xk
        }(this.view, mk, Gk, dk, dk * Jk / Hk, Jk * window.devicePixelRatio, this.frameMs, xk)
      }
      queue(kk, mk, Gk, Qk, hk, ck) {
        const xk = Math.max(this.clock.toLocal(kk), this.lastPendingAt);
        this.lastPendingAt = xk, this.pending.push({
          at: xk,
          lines: mk,
          line: Gk,
          name: Qk,
          pos: hk,
          idx: ck
        })
      }
      applyDue(kk) {
        const {
          pending: mk
        } = this;
        for (; this.pendingHead < mk.length && mk[this.pendingHead].at <= kk;) {
          const kk = mk[this.pendingHead++];
          if (kk.lines) this.applyLines(kk.lines, kk.at), kk.lines = null;
          else {
            const mk = this.lines.get(kk.line);
            mk && this.applyMove(mk, kk, kk.at)
          }
        }
        this.pendingHead === mk.length ? (mk.length = 0, this.pendingHead = 0) : this.pendingHead > 256 && 2 * this.pendingHead > mk.length && (mk.splice(0, this.pendingHead), this.pendingHead = 0)
      }
      applyLines(kk, mk) {
        this.clearIsland(kk.baf2BeltIsland);
        for (const Gk of kk.baf2BeltLineList) this.lines.set(Gk[0], xn(kk.baf2BeltIsland, Gk, mk));
        this.shown = [...this.lines.values()]
      }
      applyMove(kk, mk, Gk) {
        let {
          name: Qk,
          pos: hk,
          idx: ck
        } = mk;
        kk.changed = !0, kk.loop && (Hn(kk, Gk), (0, HG.y)(kk.items, kk.length, Gk, kk.cellsPerMs)), null !== Qk && null !== hk ? (0, HG.A)(kk.items, kk.length, hn(Qk, Gk), hk, Gk, kk.cellsPerMs) : null !== Qk ? kk.items.push(hn(Qk, Gk)) : kk.items.length > ck && this.release((0, HG.I)(kk.items, kk.length, Gk, kk.cellsPerMs, ck))
      }
      clearIsland(kk) {
        for (const [mk, Gk] of this.lines)
          if (Gk.island === kk) {
            for (const kk of Gk.items) this.release(kk);
            this.lines.delete(mk)
          }
      }
      release(kk) {
        null !== kk.kind && (kk.kind.release(kk.slot), kk.kind = null, kk.slot = -1, kk.hidden = !0, kk.drawn = NaN)
      }
    }
    var Mn = Gk(42350),
      nn = Gk(65537);

    function en(kk) {
      let {
        depth: mk,
        store: Gk,
        t: hk
      } = kk;
      const ck = function(kk) {
        const [mk, Gk] = (0, Qk.useState)(kk.lastPlayerY());
        return (0, Ed.h)(Lh, Gk), (0, Qk.useEffect)((() => {
          Gk(kk.lastPlayerY())
        }), [kk]), mk
      }(Gk);
      if (null === ck) return null;
      const [xk, Hk] = mk, Jk = ck > xk ? xk : null !== Hk && ck < Hk ? Hk : null, dk = {
        y: Jc(ck),
        target: null === Jk ? "" : Jc(Jk)
      };
      return (0, jc.jsx)("span", {
        className: jh()("Baf2QuestDepth", {
          Reached: null === Jk
        }),
        children: hk(`${bd}${null===Jk?"questDepthReached":"questDepth"}`, dk)
      })
    }

    function Xn(kk) {
      let {
        also: mk,
        view: Gk,
        t: Qk
      } = kk;
      return (0, jc.jsxs)("li", {
        className: "Baf2QuestStep Baf2QuestAlso",
        children: [(0, jc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "+"
        }), (0, jc.jsxs)("span", {
          className: "Baf2QuestStepBody",
          children: [(0, jc.jsx)("strong", {
            children: Qk(`${bd}questAlsoDownHere`)
          }), (0, jc.jsx)("span", {
            className: "Baf2QuestChips",
            children: mk.map((kk => {
              let [mk, hk, ck, xk] = kk;
              return (0, jc.jsxs)("span", {
                className: "Baf2QuestChip",
                "aria-label": Qk(`${bd}questAlsoItem`, {
                  item: Bd(Qk, Gk.itemNames[mk], mk),
                  have: String(hk),
                  need: String(ck)
                }),
                children: [(0, jc.jsx)(Vd, {
                  item: mk
                }), (0, jc.jsx)("span", {
                  className: "Baf2QuestChipCount",
                  children: `${hk}/${ck}`
                }), null !== xk && (0, jc.jsx)("span", {
                  className: "Baf2QuestChipDepth",
                  children: Qk(`${bd}questAlsoDepth`, {
                    y: Jc(xk)
                  })
                })]
              }, mk)
            }))
          })]
        })]
      })
    }

    function Un(kk) {
      const mk = kk.firstElementChild,
        Gk = mk ? mk.scrollHeight - mk.clientHeight : 0;
      return kk.getBoundingClientRect().height + Math.max(0, Gk)
    }

    function gn(kk, mk) {
      let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      if (mk.every((mk => mk.bottom <= kk))) return kk;
      let Qk = 0;
      for (const {
          bottom: hk
        }
        of mk) {
        if (hk > kk + Gk || hk <= Qk) continue;
        mk.some((kk => kk.top < hk - .5 && kk.bottom > hk + .5)) || (Qk = hk)
      }
      return Qk > 0 ? Qk : kk
    }

    function pn(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk;
      const Gk = kk.getBoundingClientRect().top,
        Qk = [],
        hk = document.createTreeWalker(mk, NodeFilter.SHOW_TEXT),
        ck = document.createRange(),
        xk = kk => {
          kk.height > 0 && Qk.push({
            top: kk.top - Gk,
            bottom: kk.bottom - Gk
          })
        };
      for (let dk = hk.nextNode(); dk; dk = hk.nextNode()) {
        var Hk, Jk;
        if (null !== (Hk = dk.textContent) && void 0 !== Hk && Hk.trim() && (null === (Jk = dk.parentElement) || void 0 === Jk || !Jk.closest(".Baf2QuestStepMark"))) {
          ck.selectNodeContents(dk);
          for (const kk of ck.getClientRects()) xk(kk)
        }
      }
      for (const dk of mk.querySelectorAll(".Baf2QuestChip, .Baf2QuestStepBar, .Baf2QuestToggle")) xk(dk.getBoundingClientRect());
      return Qk
    }
    var qn = Gk(6400),
      Cn = Gk(6863);

    function Rn(kk) {
      let {
        expanded: mk,
        inventoryOpen: Gk,
        children: hk
      } = kk;
      const ck = (0, Qk.useRef)(null);
      return (0, Qk.useEffect)((() => {
        const kk = ck.current,
          Qk = null === kk || void 0 === kk ? void 0 : kk.closest(".RightElements"),
          hk = null === kk || void 0 === kk ? void 0 : kk.firstElementChild;
        if (!kk || !Qk || !hk) return;
        const xk = ".TopRightIconsContainer, .TopRightElementsRight, .CondensedSocialBarInner, .HudInfo.TopRight",
          Hk = `${xk}, .TopRightElements, .TouchComponentsButtons .TouchKeyHit, .InventoryWrapper .Inventory`;
        return (0, nn.c)(Hk, [Qk, hk], (() => {
          const ck = [...document.querySelectorAll(xk)];
          if (0 === ck.length && !(0, Cn.e)()) return;
          const Hk = Qk.getBoundingClientRect(),
            Jk = 0 === ck.length ? Hk.top : Math.max(...ck.map((kk => kk.getBoundingClientRect().bottom))),
            dk = Gk ? document.querySelector(".InventoryWrapper .Inventory") : null;
          if (dk) {
            const mk = parseFloat(getComputedStyle(hk).marginLeft) + parseFloat(getComputedStyle(hk).marginRight),
              Gk = Hk.right - dk.getBoundingClientRect().right - 8 - mk;
            kk.style.setProperty("--baf2-quest-room", `${Gk}px`), kk.classList.toggle("NoRoom", Gk < 150)
          } else kk.style.removeProperty("--baf2-quest-room"), kk.classList.remove("NoRoom");
          const Zk = Jk - Hk.top + 8,
            jk = function(kk, mk, Gk) {
              const Qk = mk.getBoundingClientRect(),
                hk = kk.getBoundingClientRect(),
                ck = (0, qn.n)(hk.left, hk.right, Qk.top + Gk);
              if (null !== ck && ck < Qk.bottom) return ck - Qk.top;
              return Qk.height - (parseFloat(getComputedStyle(mk).paddingBottom) || 0)
            }(kk, Qk, Zk) - 8,
            Mk = window.innerHeight / 2 - Hk.top;
          kk.classList.remove("Tight");
          const nk = Un(hk),
            {
              top: ek,
              maxHeight: Xk
            } = function(kk, mk, Gk, Qk, hk) {
              const ck = Math.min(Gk, Math.max(0, mk - kk)),
                xk = hk ? kk : Math.max(kk, Math.min(Qk - ck / 2, mk - ck));
              return {
                top: xk,
                maxHeight: Math.max(0, mk - xk)
              }
            }(Zk, jk, nk, Mk, (0, Zc.c)());
          let Uk = Xk;
          if (!mk && nk > Xk) {
            Uk = nk <= Xk + 8 ? nk : gn(Xk, pn(hk), 8);
            const mk = hk.querySelector(".Baf2QuestTrackerBody:not(.Baf2QuestSideCard) .Baf2QuestStep.Current");
            if (mk && pn(hk, mk).some((kk => kk.bottom > Uk))) {
              kk.classList.add("Tight");
              const mk = Un(hk);
              Uk = mk <= Xk + 8 ? mk : gn(Xk, pn(hk), 8)
            }
          }
          kk.style.top = `${ek}px`, kk.style.maxHeight = `${Uk}px`
        }))
      }), [Gk, mk]), (0, jc.jsx)("div", {
        ref: ck,
        className: jh()("Baf2QuestHud", {
          Expanded: mk
        }),
        children: hk
      })
    }

    function Pn(kk) {
      let {
        amount: mk,
        t: Gk
      } = kk;
      return (0, jc.jsxs)("li", {
        className: "Baf2QuestStep Done Folded",
        children: [(0, jc.jsx)("span", {
          className: "Baf2QuestStepMark",
          "aria-hidden": "true",
          children: "\u2713"
        }), (0, jc.jsx)("span", {
          className: "Baf2QuestStepBody",
          children: Gk(`${bd}questStepsDone`, {
            amount: String(mk)
          })
        })]
      })
    }

    function Ln(kk) {
      let {
        pulse: mk
      } = kk;
      return 0 === mk ? null : (0, jc.jsx)("span", {
        className: "Baf2QuestTrackerPulse",
        "aria-hidden": "true"
      }, mk)
    }

    function In(kk) {
      var mk;
      let {
        store: Gk
      } = kk;
      const hk = (0, Ed.k)(Ph, Gk.get()),
        [ck, xk] = (0, Qk.useState)(!1),
        {
          t: Hk
        } = (0, Xh.F)(),
        Jk = (0, Zc.g)(),
        dk = (0, Jh.j)(),
        Zk = "inventory" === (0, dh.p)(dk),
        jk = dk.length > 0 && !Zk;
      if (! function(kk) {
          return null !== kk.name || null !== kk.side
        }(hk) || jk || "off" === hk.tutorial) return null;
      const Mk = uh(hk.rows),
        nk = Mk.filter((kk => kk.done)).length,
        ek = function(kk, mk) {
          const Gk = wh(kk);
          let Qk = 0;
          return kk.filter(((kk, hk) => !!kk.justFinished || !(kk.done || hk < Gk || Qk > mk) && (Qk++, !0)))
        }(hk.rows, Jk ? 0 : 2),
        Xk = Jk ? ek : function(kk, mk) {
          const Gk = mk.filter((kk => !kk.justFinished));
          if (Gk.length < 2) return [...mk];
          const Qk = kk.indexOf(Gk[0]),
            hk = kk.indexOf(Gk[Gk.length - 1]),
            ck = new Set(uh(kk));
          return kk.filter(((kk, Gk) => mk.includes(kk) || kk.done && ck.has(kk) && Gk > Qk && Gk < hk))
        }(hk.rows, ek),
        Uk = ck ? hk.rows : Xk,
        gk = ck || Jk ? [] : function(kk, mk) {
          const Gk = new Array(mk.length + 1).fill(0),
            Qk = new Set(uh(kk));
          let hk = 0;
          for (const ck of kk) hk < mk.length && ck === mk[hk] ? hk++ : ck.done && Qk.has(ck) && Gk[hk]++;
          return Gk
        }(hk.rows, Xk),
        lk = ck || Xk.length < hk.rows.length || null !== hk.reward,
        pk = Sh(hk),
        qk = pk ? Hk(`${bd}questLineComplete`) : hk.tier ? yd(Hk, hk.tier) : Hk(`${bd}currentQuest`),
        Ck = function(kk) {
          var mk, Gk;
          if (Sh(kk)) return null;
          const Qk = null === (mk = kk.chapters) || void 0 === mk ? void 0 : mk.find((mk => {
            let [Gk] = mk;
            return Gk === kk.tier
          }));
          if (!Qk) return null;
          const hk = Qk[1].filter((kk => !kk[4]));
          if (0 === hk.length) return null;
          const ck = null === (Gk = kk.name) || void 0 === Gk ? void 0 : Gk[0],
            xk = kk => hk.findIndex((mk => mk[0] === ck && (!kk || !mk[3]))),
            Hk = xk(!0),
            Jk = Hk >= 0 ? Hk : xk(!1);
          if (Jk >= 0) return [Jk + 1, hk.length];
          const dk = hk.filter((kk => kk[3])).length;
          return [Math.min(dk + 1, hk.length), hk.length]
        }(hk);
      return (0, jc.jsx)(Mn.g, {
        placement: "topRight",
        children: (0, jc.jsx)(Rn, {
          expanded: ck,
          inventoryOpen: Zk,
          children: (0, jc.jsxs)("div", {
            className: "Baf2QuestTracker",
            style: td,
            children: [null !== hk.name && (0, jc.jsxs)("div", {
              className: "Baf2QuestTrackerBody",
              children: [(0, jc.jsx)(Ln, {
                pulse: hk.pulse
              }), (0, jc.jsx)("div", {
                className: "Baf2QuestTrackerHead",
                children: (0, jc.jsxs)("span", {
                  className: "Baf2QuestEyebrow",
                  children: [qk, Ck && (0, jc.jsx)("span", {
                    className: "Baf2QuestPlace",
                    role: "img",
                    "aria-label": Hk(`${bd}questPlaceLabel`, {
                      n: String(Ck[0]),
                      total: String(Ck[1])
                    }),
                    children: Hk(`${bd}questPlace`, {
                      n: String(Ck[0]),
                      total: String(Ck[1])
                    })
                  }), hk.tier && hk.core && !pk && (0, jc.jsx)(Fd, {
                    core: hk.core,
                    t: Hk
                  })]
                })
              }), (0, jc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Hk(`${bd}${hk.name[0]}`, Nd(hk.name[1]))
              }), (Mk.length > 1 || lk) && (0, jc.jsxs)("div", {
                className: "Baf2QuestStepsLine",
                children: [Mk.length > 1 && (0, jc.jsx)(fd, {
                  rows: Mk,
                  t: Hk
                }), lk && (0, jc.jsxs)("button", {
                  type: "button",
                  className: "Baf2QuestToggle",
                  "aria-expanded": ck,
                  onClick: () => {
                    xk(!ck)
                  },
                  children: [(0, jc.jsx)("span", {
                    className: "Baf2QuestToggleCount",
                    children: Hk(`${bd}questStepsToggle`, {
                      done: String(nk),
                      total: String(Mk.length)
                    })
                  }), (0, jc.jsx)("span", {
                    className: "Baf2QuestToggleChevron",
                    "aria-hidden": "true",
                    children: ck ? "\u25b4" : "\u25be"
                  })]
                })]
              }), (0, jc.jsxs)("ul", {
                className: "Baf2QuestChecklist",
                children: [Uk.map(((kk, mk) => {
                  var ck;
                  const xk = kk.current && hk.depth;
                  return (0, jc.jsxs)(Qk.Fragment, {
                    children: [(null !== (ck = gk[mk]) && void 0 !== ck ? ck : 0) > 0 && (0, jc.jsx)(Pn, {
                      amount: gk[mk],
                      t: Hk
                    }), (0, jc.jsx)(rd, {
                      row: kk,
                      view: hk,
                      t: Hk,
                      extra: xk && (0, jc.jsx)(en, {
                        depth: xk,
                        store: Gk,
                        t: Hk
                      })
                    })]
                  }, kk.id)
                })), (null !== (mk = gk[Uk.length]) && void 0 !== mk ? mk : 0) > 0 && (0, jc.jsx)(Pn, {
                  amount: gk[Uk.length],
                  t: Hk
                }), hk.also.length > 0 && (0, jc.jsx)(Xn, {
                  also: hk.also,
                  view: hk,
                  t: Hk
                })]
              }), ck && hk.reward && (0, jc.jsxs)("span", {
                className: "Baf2QuestReward",
                children: [Hk(`${bd}questReward`), (0, jc.jsx)(Vd, {
                  item: hk.reward
                }), Bd(Hk, hk.itemNames[hk.reward], hk.reward)]
              })]
            }), hk.side && (0, jc.jsxs)("div", {
              className: "Baf2QuestTrackerBody Baf2QuestSideCard",
              children: [Th(hk, Date.now()) && (0, jc.jsx)(Ln, {
                pulse: hk.sideCameUpAt
              }), (0, jc.jsx)("span", {
                className: "Baf2QuestEyebrow",
                children: Hk(`${bd}questSide`)
              }), (0, jc.jsx)("strong", {
                className: "Baf2QuestTrackerTitle",
                children: Hk(`${bd}${hk.side.name[0]}`, Nd(hk.side.name[1]))
              }), (0, jc.jsx)("ul", {
                className: "Baf2QuestChecklist",
                children: (0, jc.jsx)(rd, {
                  row: hk.side.row,
                  view: hk,
                  t: Hk
                })
              })]
            })]
          })
        })
      })
    }
    const Tn = "baf2ToastView";
    class vn {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !1;
        this.covered = kk, this.view = null, this.nextId = 1, this.holdUntil = 0, this.pending = null, this.timer = null, this.pendingTimer = null, this.covering = null, this.coveredTimer = null
      }
      get() {
        return this.view
      }
      show(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.covered()) return this.covering = {
          message: kk,
          holdMs: mk
        }, void(this.coveredTimer ??= setInterval((() => {
          if (this.covered()) return;
          const kk = this.dropCovered();
          kk && this.show(kk.message, kk.holdMs)
        }), 250));
        const Gk = this.dropCovered();
        null !== Gk && (Gk.holdMs > 0 || "baf2ToastCelebrate" === Gk.message.baf2ToastStyle) && "baf2ToastCelebrate" !== kk.baf2ToastStyle && this.show(Gk.message, Gk.holdMs);
        const Qk = this.holdUntil - Date.now();
        if (null !== this.view && !this.view.leaving && "baf2ToastCelebrate" !== kk.baf2ToastStyle && Qk > 0) return this.pending = {
          message: kk,
          holdMs: mk
        }, void(this.pendingTimer ??= setTimeout((() => {
          this.pendingTimer = null;
          const kk = this.pending;
          this.pending = null, kk && this.present(kk.message, kk.holdMs)
        }), Qk));
        this.present(kk, mk)
      }
      dispose() {
        this.clearTimers(), this.dropCovered(), this.pending = null, this.view = null
      }
      present(kk, mk) {
        this.clearTimers(), this.pending = null;
        const Gk = null !== this.view && !this.view.leaving;
        this.view = {
          id: this.nextId++,
          text: kk.baf2ToastText,
          style: kk.baf2ToastStyle,
          swapped: Gk,
          leaving: !1
        }, this.holdUntil = Date.now() + ("baf2ToastCelebrate" === kk.baf2ToastStyle ? 1500 : mk), this.Ij();
        const Qk = Math.min(8e3, Math.max(1e3, kk.baf2ToastMs));
        this.timer = setTimeout((() => {
          this.leave()
        }), Qk)
      }
      leave() {
        this.view && (this.view = {
          ...this.view,
          leaving: !0
        }, this.Ij(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ij()
        }), 200))
      }
      clearTimers() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), null !== this.pendingTimer && (clearTimeout(this.pendingTimer), this.pendingTimer = null)
      }
      dropCovered() {
        null !== this.coveredTimer && (clearInterval(this.coveredTimer), this.coveredTimer = null);
        const kk = this.covering;
        return this.covering = null, kk
      }
      Ij() {
        Ch.l.Ij(Tn, this.view, !0)
      }
    }
    var Sn = Gk(87);
    const un = {
      baf2ToastInfo: "Info",
      baf2ToastWarn: "Warn",
      baf2ToastGold: "Gold",
      baf2ToastCelebrate: "Celebrate"
    };

    function Dn(kk) {
      let {
        store: mk
      } = kk;
      const Gk = (0, Ed.k)(Tn, mk.get()),
        Qk = null !== (0, Jh.q)(),
        hk = Gk && (0, jc.jsxs)("div", {
          className: jh()("Baf2Toast", un[Gk.style], {
            Swapped: Gk.swapped,
            Leaving: Gk.leaving
          }),
          role: "status",
          "data-passing-over-row": "",
          children: ["baf2ToastCelebrate" === Gk.style && (0, jc.jsx)("span", {
            className: "Baf2ToastStar",
            "aria-hidden": "true",
            children: "\u2605"
          }), (0, jc.jsx)("span", {
            className: "Baf2ToastText SmallTextBold",
            children: (0, jc.jsx)(lh.d, {
              text: Gk.text
            })
          })]
        }, Gk.id);
      return Qk ? (0, Sn.createPortal)((0, jc.jsx)("div", {
        className: "Baf2ToastAboveMenu",
        children: hk
      }), document.body) : (0, jc.jsx)(Mn.g, {
        children: hk
      })
    }
    const an = "baf2AreaView";
    class wn {
      constructor() {
        this.view = null, this.nextId = 1, this.timer = null, this.held = null
      }
      get() {
        return this.view
      }
      dropHeld() {
        this.held = null
      }
      arrive(kk, mk) {
        mk && function(kk) {
          return "home" === kk.baf2AreaPlace && void 0 !== kk.baf2AreaNameText
        }(kk) ? this.held = kk : this.show(kk)
      }
      release() {
        const kk = this.held;
        null !== kk && this.show(kk)
      }
      show(kk) {
        this.clearTimer(), this.held = null;
        const mk = void 0 === kk.baf2AreaResetMinutes ? 3800 : 5e3;
        this.view = {
          id: this.nextId++,
          area: kk,
          ms: mk
        }, this.Ij(), this.timer = setTimeout((() => {
          this.timer = null, this.view = null, this.Ij()
        }), mk)
      }
      dispose() {
        this.clearTimer(), this.held = null, this.view = null
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      Ij() {
        Ch.l.Ij(an, this.view, !0)
      }
    }

    function En(kk) {
      var mk;
      let {
        store: Gk
      } = kk;
      const {
        t: Qk
      } = (0, Xh.F)(), hk = (0, Ed.k)(an, Gk.get());
      if (!hk) return null;
      const {
        area: ck
      } = hk, xk = ck.baf2AreaResetMinutes;
      return (0, jc.jsxs)("div", {
        className: "Baf2AreaBanner",
        "data-baf2-place": ck.baf2AreaPlace,
        style: {
          "--baf2-area-ms": `${hk.ms}ms`
        },
        role: "status",
        "aria-live": "polite",
        children: [(0, jc.jsx)("div", {
          className: "Baf2AreaBannerBand",
          "aria-hidden": "true"
        }), ck.baf2AreaHeading && (0, jc.jsx)("span", {
          className: "Baf2AreaBannerHeading",
          children: Qk(ck.baf2AreaHeading)
        }), (0, jc.jsx)("strong", {
          className: "Baf2AreaBannerName",
          children: null !== (mk = ck.baf2AreaNameText) && void 0 !== mk ? mk : Qk(ck.baf2AreaName)
        }), ck.baf2AreaNote && (0, jc.jsx)("span", {
          className: "Baf2AreaBannerNote",
          children: Qk(ck.baf2AreaNote)
        }), void 0 !== xk && (0, jc.jsx)("span", {
          className: "Baf2AreaBannerReset",
          children: Qk("buildAFactory2Game:areaWildsReset", {
            time: dc(Qk, 60 * xk)
          })
        })]
      }, hk.id)
    }
    const Yn = "baf2GearGauge";
    class On {
      constructor() {
        this.view = null, this.lingerTimer = null
      }
      get() {
        return this.view
      }
      oM(kk) {
        var mk;
        if (this.clearLinger(), null === kk.gearPowerKind) return void this.set(null);
        const Gk = "jetpack" === kk.gearPowerKind && (Qk = kk.gearChargeState, hk = kk.gearCharge, "flying" === Qk || "charging" === Qk || "outOfCharge" === Qk || "ceiling" === Qk || "offPlot" === Qk || "noPower" === Qk && hk <= 0);
        var Qk, hk;
        const ck = !0 === (null === (mk = this.view) || void 0 === mk ? void 0 : mk.jetShown) && "jetpack" === this.view.gauge.gearPowerKind,
          xk = Gk || "jetpack" === kk.gearPowerKind && ck;
        this.set({
          gauge: kk,
          jetShown: xk
        }), xk && !Gk && (this.lingerTimer = setTimeout((() => {
          this.lingerTimer = null, this.view && this.set({
            ...this.view,
            jetShown: !1
          })
        }), 1500))
      }
      dispose() {
        this.clearLinger(), this.view = null
      }
      set(kk) {
        this.view = kk, Ch.l.Ij(Yn, kk, !0)
      }
      clearLinger() {
        null !== this.lingerTimer && (clearTimeout(this.lingerTimer), this.lingerTimer = null)
      }
    }
    const Kn = {
      charging: "buildAFactory2Game:gearJetCharging",
      noPower: "buildAFactory2Game:gearJetNoPower",
      offPlot: "buildAFactory2Game:gearJetOffPlotLine",
      ceiling: "buildAFactory2Game:gearJetCeilingLine"
    };

    function bn(kk) {
      let {
        store: mk
      } = kk;
      const Gk = (0, Ed.k)(Yn, mk.get());
      return Gk ? "jetpack" === Gk.gauge.gearPowerKind ? (0, jc.jsx)(tn, {
        view: Gk
      }) : (0, jc.jsx)(Bn, {
        gauge: Gk.gauge
      }) : null
    }

    function tn(kk) {
      let {
        view: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), {
        gauge: Qk
      } = mk, hk = Qk.gearChargeMax > 0 ? Math.max(0, Math.min(1, Qk.gearCharge / Qk.gearChargeMax)) : 0, ck = Kn[Qk.gearChargeState], xk = ck ? Gk(ck) : null;
      return (0, jc.jsxs)("div", {
        className: jh()("Baf2JetArc", {
          Shown: mk.jetShown,
          Low: hk < .2,
          Warm: hk >= .2 && hk < .5
        }),
        style: {
          "--baf2-jet-fill": "" + 100 * (1 - hk)
        },
        "aria-hidden": !mk.jetShown,
        children: [(0, jc.jsxs)("svg", {
          viewBox: "-50 -50 100 100",
          children: [(0, jc.jsx)("path", {
            className: "Baf2JetArcTrack",
            d: Nn,
            pathLength: 100
          }), (0, jc.jsx)("path", {
            className: "Baf2JetArcFill",
            d: Nn,
            pathLength: 100
          })]
        }), (0, jc.jsxs)("span", {
          className: "Baf2JetArcPct",
          children: [Math.round(100 * hk), "%"]
        }), xk && (0, jc.jsx)("span", {
          className: "Baf2JetArcLine SmallTextBold",
          children: xk
        })]
      })
    }

    function Bn(kk) {
      let {
        gauge: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), Qk = function(kk, mk) {
        switch (mk.gearPowerKind) {
          case "skyPack":
            return kk("buildAFactory2Game:gearSkyPack", {
              charge: mk.gearCharge,
              max: mk.gearChargeMax
            });
          case "arcCaster":
          case "novaBlade":
            return kk("buildAFactory2Game:gearIslandDraw", {
              power: cm(mk.gearIslandPower),
              cost: cm(mk.gearCostPerUse)
            });
          case "barrier":
            return kk("buildAFactory2Game:gearBarrier", {
              shield: Math.round(mk.gearCharge),
              max: mk.gearChargeMax,
              power: cm(mk.gearIslandPower)
            });
          default:
            return null
        }
      }(Gk, mk);
      return null === Qk ? null : (0, jc.jsx)(Mn.g, {
        children: (0, jc.jsx)("div", {
          className: jh()("Baf2GearPill SmallTextBold", {
            NoPower: "noPower" === mk.gearChargeState || "outOfCharge" === mk.gearChargeState
          }),
          role: "status",
          children: Qk
        })
      })
    }
    const Nn = (() => {
      const kk = kk => {
        const mk = kk * Math.PI / 180;
        return `${(40*Math.cos(mk)).toFixed(2)} ${(40*Math.sin(mk)).toFixed(2)}`
      };
      return `M ${kk(160)} A 40 40 0 1 1 ${kk(380)}`
    })();
    class Wn {
      constructor(kk) {
        this.onElement = kk, this.island = null, this.labels = new Map, this.snapshot = [], this.changes = 0, this.elements = new Map, this.refs = new Map, this.countElements = new Map, this.countRefs = new Map, this.countWords = String, this.listeners = new Set
      }
      oM(kk) {
        let mk = kk.baf2LabelsReset || kk.baf2LabelsIsland !== this.island;
        mk && (this.labels.clear(), this.island = kk.baf2LabelsIsland);
        for (const [Gk, Qk, hk, ck, xk] of kk.baf2LabelsList) {
          const kk = `${Gk},${Qk},${hk}`,
            Hk = this.labels.get(kk);
          null === ck ? mk = this.labels.delete(kk) || mk : Hk && Hk.item === ck && (Hk.count === xk || Hk.count >= 0 && xk >= 0) ? Hk.count !== xk && (Hk.count = xk, this.writeCount(kk, xk)) : (this.labels.set(kk, {
            key: kk,
            pos: [Gk, Qk, hk],
            item: ck,
            count: xk
          }), this.writeCount(kk, xk), mk = !0)
        }
        if (this.changes++, mk) {
          this.snapshot = [...this.labels.values()];
          for (const kk of this.listeners) kk()
        }
      }
      bindCount(kk) {
        const mk = `${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"bare"}|${kk}`;
        let Gk = this.countRefs.get(mk);
        return Gk || (Gk = Gk => {
          var Qk, hk;
          Gk ? (this.countElements.set(mk, Gk), this.writeCount(kk, null !== (Qk = null === (hk = this.labels.get(kk)) || void 0 === hk ? void 0 : hk.count) && void 0 !== Qk ? Qk : -1)) : (this.countElements.delete(mk), this.countRefs.delete(mk))
        }, this.countRefs.set(mk, Gk)), Gk
      }
      setCountWords(kk) {
        this.countWords = kk;
        for (const [mk, Gk] of this.labels) this.writePart(`words|${mk}`, kk(Gk.count), Gk.count)
      }
      writeCount(kk, mk) {
        this.writePart(`bare|${kk}`, Hc(mk), mk), this.countElements.has(`words|${kk}`) && this.writePart(`words|${kk}`, this.countWords(mk), mk)
      }
      writePart(kk, mk, Gk) {
        const Qk = this.countElements.get(kk);
        if (!Qk || Gk < 0) return;
        const hk = Qk.firstChild;
        hk && 3 === hk.nodeType && !hk.nextSibling ? hk.nodeValue !== mk && (hk.nodeValue = mk) : Qk.textContent !== mk && (Qk.textContent = mk)
      }
      list() {
        return this.snapshot
      }
      at(kk) {
        return this.labels.get(`${kk[0]},${kk[1]},${kk[2]}`)
      }
      version() {
        return this.changes
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      bind(kk) {
        let mk = this.refs.get(kk);
        return mk || (mk = mk => {
          const Gk = this.elements.get(kk);
          var Qk, hk;
          Gk && (null === (Qk = this.onElement) || void 0 === Qk || Qk.call(this, Gk, !1));
          mk ? (this.elements.set(kk, mk), null === (hk = this.onElement) || void 0 === hk || hk.call(this, mk, !0)) : (this.elements.delete(kk), this.refs.delete(kk))
        }, this.refs.set(kk, mk)), mk
      }
      onAfterRender(kk, mk, Gk, Qk) {
        for (const hk of this.snapshot) {
          const ck = this.elements.get(hk.key);
          if (!ck) continue;
          if (Qk(hk.key)) {
            (0, OM.g)(ck, !0);
            continue
          }
          const xk = (0, WM.b)(ck, kk, mk, hk.pos, 1.1, 24);
          xk && Gk.add(xk, ck, 0, !1)
        }
      }
    }
    const Vn = (0, Qk.memo)((function(kk) {
        let {
          item: mk
        } = kk;
        return (0, jc.jsx)("div", {
          className: "Baf2IslandLabelIcon",
          children: (0, jc.jsx)(gh.b, {
            itemName: mk,
            amount: 0
          })
        })
      })),
      zn = (0, Qk.memo)((function(kk) {
        let {
          label: mk,
          bindRef: Gk,
          countRef: Qk,
          wordsRef: hk
        } = kk;
        return (0, jc.jsxs)("div", {
          className: "Baf2IslandLabel",
          ref: Gk,
          hidden: !0,
          children: [(0, jc.jsx)(Vn, {
            item: mk.item
          }), mk.count >= 0 && (0, jc.jsxs)("span", {
            className: "Baf2IslandLabelCount SmallTextBold",
            children: [(0, jc.jsx)("span", {
              className: "Baf2IslandLabelWords",
              ref: hk
            }), (0, jc.jsx)("span", {
              className: "Baf2IslandLabelBare",
              ref: Qk
            })]
          })]
        })
      })),
      An = (0, Qk.memo)((function(kk) {
        let {
          store: mk
        } = kk;
        const {
          t: Gk
        } = (0, Xh.F)(), [hk, ck] = (0, Qk.useState)((() => mk.list()));
        return (0, Qk.useEffect)((() => (ck(mk.list()), mk.subscribe((() => {
          ck(mk.list())
        })))), [mk]), (0, Qk.useEffect)((() => {
          mk.setCountWords((kk => Gk("buildAFactory2Game:labelSiloCount", {
            count: Hc(kk)
          })))
        }), [mk, Gk]), (0, jc.jsx)("div", {
          className: "Baf2IslandLabels",
          children: hk.map((kk => -2 === kk.count ? null : (0, jc.jsx)(zn, {
            label: kk,
            bindRef: mk.bind(kk.key),
            countRef: mk.bindCount(kk.key),
            wordsRef: mk.bindCount(kk.key, "words")
          }, kk.key)))
        })
      })),
      yn = {
        read: () => !0,
        write: () => {}
      };

    function Fn(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }

    function fn(kk) {
      let [mk, Gk, Qk, hk, ck, xk, Hk, Jk, dk, Zk, jk, Mk] = kk;
      const nk = void 0 === jk || void 0 === Mk ? function(kk) {
        return [Math.floor((kk - 1) / 2), 0]
      }(ck) : [jk, Mk];
      return {
        kind: 0 === Jk ? "reactor" : "battery",
        box: aG([mk, Gk, Qk], hk, ck, xk, Hk, nk),
        formed: 1 === dk,
        level: Zk
      }
    }
    class rn {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yn;
        this.guideSetting = kk, this.plans = new Map, this.predicted = new Map, this.startersOff = new Set, this.layouts = new Map, this.listeners = new Set, this.version = 0, this.formed = null, this.guide = void 0, this.guide = kk.read()
      }
      oM(kk) {
        var mk;
        const Gk = new Map;
        for (const Qk of kk.baf2RxPlanList) {
          const kk = fn(Qk);
          Gk.set(Fn(kk.box.ctrl), kk)
        }
        this.plans = Gk, this.layouts = new Map((null !== (mk = kk.baf2RxLayouts) && void 0 !== mk ? mk : []).map((kk => {
          let [mk, Gk, Qk, hk] = kk;
          return [Fn([mk, Gk, Qk]), hk]
        }))), this.predicted.clear(), kk.baf2RxFormedAt && (this.formed = {
          ctrl: kk.baf2RxFormedAt,
          receivedAt: performance.now()
        });
        for (const Qk of [...this.startersOff]) {
          const kk = Gk.get(Qk);
          kk && !kk.formed || this.startersOff.delete(Qk)
        }
        this.changed()
      }
      all() {
        return [...this.plans.keys()].map((kk => this.planByKey(kk)))
      }
      planAt(kk) {
        return this.planByKey(Fn(kk))
      }
      predictSize(kk, mk) {
        this.predicted.set(Fn(kk), mk), this.changed()
      }
      unpredict(kk) {
        this.predicted.delete(Fn(kk)) && this.changed()
      }
      lastFormed() {
        return this.formed
      }
      layoutOf(kk) {
        var mk;
        const Gk = Fn(kk);
        return this.predicted.has(Gk) ? null : null !== (mk = this.layouts.get(Gk)) && void 0 !== mk ? mk : null
      }
      showsStarter(kk) {
        return !this.startersOff.has(Fn(kk))
      }
      setStarter(kk, mk) {
        const Gk = Fn(kk);
        mk ? this.startersOff.delete(Gk) : this.startersOff.add(Gk), this.changed()
      }
      guideOn() {
        return this.guide
      }
      setGuide(kk) {
        this.guide = kk, this.guideSetting.write(kk), this.changed()
      }
      getVersion() {
        return this.version
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.plans.clear(), this.predicted.clear(), this.startersOff.clear(), this.layouts.clear(), this.listeners.clear(), this.formed = null
      }
      planByKey(kk) {
        const mk = this.plans.get(kk);
        if (!mk) return null;
        const Gk = this.predicted.get(kk);
        return Gk ? {
          ...mk,
          box: EG(mk.box, mk.kind, Gk[0], Gk[1], Gk[2])
        } : mk
      }
      changed() {
        this.version++;
        for (const kk of this.listeners) kk()
      }
    }
    var sn = Gk(906),
      ke = Gk(65323);

    function me(kk, mk) {
      const Gk = kk.w - 2,
        Qk = kk.d - 2;
      return 1 === function(kk, mk, Gk, Qk) {
        const [hk, ck, xk] = kk;
        if (Number(hk <= 2) + Number(ck <= 2) + Number(xk <= 2) >= 2) return function(kk, mk, Gk) {
          return (kk + mk + Gk) % 2 === 0 ? 1 : 3
        }(mk, Gk, Qk);
        const [Hk, Jk] = hk >= ck && hk >= xk ? [Gk, Qk] : ck >= xk ? [mk, Qk] : [mk, Gk];
        return Hk % 2 === 0 && Jk % 2 === 0 ? 1 : 3
      }([Gk, kk.h - 2, Qk], mk % Gk, Math.floor(mk / (Gk * Qk)), Math.floor(mk / Gk) % Qk) ? "rod" : "channel"
    }

    function Ge(kk, mk, Gk) {
      if ("reactor" !== kk.kind || kk.formed || !mk) return !1;
      const Qk = KG(kk.box);
      for (let hk = 0; hk < Qk; hk++) {
        const kk = Gk(hk);
        if (null !== kk && CG(kk)) return !1
      }
      return !0
    }

    function Qe(kk, mk, Gk, Qk, hk) {
      var ck;
      let xk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
      const Hk = VG(kk.box, mk),
        Jk = FG(kk.kind, Hk, Gk);
      if ("wrong" === Jk || "blocked" === Jk) return "wrong";
      if (!hk) return null;
      if ("inside" === Hk && "reactor" === kk.kind && "Air" === oG(Gk)) {
        if (null !== xk) {
          var dk;
          const Gk = aj[wj(xk, zG(kk.box, mk))];
          return Gk && null !== (dk = xJ(Gk)) && void 0 !== dk ? dk : null
        }
        if (Qk) return me(kk.box, zG(kk.box, mk))
      }
      if ("missing" !== Jk) return null;
      const Zk = fG(kk.kind, Hk);
      return null === Zk ? null : null !== (ck = xJ(Zk)) && void 0 !== ck ? ck : null
    }
    const he = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ce(kk, mk, Gk) {
      const Qk = Gk => {
        const Qk = mk(NG(kk.box, Gk));
        return null !== Qk && function(kk, mk) {
          return "reactor" !== kk.kind || mk !== tG(kk.box) && "inside" !== VG(kk.box, mk)
        }(kk, Gk) && "ok" !== FG(kk.kind, VG(kk.box, Gk), Qk)
      };
      if (Gk) {
        const ck = WG(kk.box, [Math.floor(Gk[0]), Math.floor(Gk[1]), Math.floor(Gk[2])]);
        if (ck >= 0 && (Qk(ck) || (hk = ck, "reactor" === kk.kind && "inside" === VG(kk.box, hk) && "Air" === mk(NG(kk.box, hk))))) return ck
      }
      var hk;
      const ck = KG(kk.box);
      for (let xk = 0; xk < ck; xk++)
        if (Qk(xk)) return xk;
      return -1
    }

    function xe(kk, mk) {
      return Math.floor(mk / (kk.w * kk.d))
    }

    function He(kk, mk, Gk) {
      return Gk >= 0 && xe(kk, mk) > xe(kk, Gk)
    }

    function Je(kk, mk) {
      return mk >= 0 && kk.h >= 3 && xe(kk, mk) === kk.h - 1
    }

    function de(kk) {
      const mk = oG(kk);
      return mk === ZG || "Collider" === mk || "Laser" === mk || mk.startsWith("_Collider ")
    }

    function Ze(kk, mk, Gk, Qk) {
      if (Qk(kk)) return null;
      if (!he.every((mk => {
          let [Qk, hk, ck] = mk;
          const xk = Gk([kk[0] + Qk, kk[1] + hk, kk[2] + ck]);
          return null !== xk && !vG("reactor", xk) && "reactor" !== RG(xk)
        }))) return null;
      const hk = SG("reactor").min,
        ck = aG([kk[0], kk[1], kk[2]], function(kk, mk) {
          const Gk = mk[0] - (kk[0] + .5),
            Qk = mk[2] - (kk[2] + .5);
          return Math.abs(Gk) >= Math.abs(Qk) ? Gk >= 0 ? 2 : 4 : Qk >= 0 ? 1 : 3
        }(kk, mk), hk, hk, hk, wG("reactor", hk)),
        xk = tG(ck);
      let Hk = !0;
      for (let Jk = 0; Jk < KG(ck) && Hk; Jk++) {
        if (Jk === xk) continue;
        const kk = NG(ck, Jk),
          mk = Gk(kk);
        Hk = !Qk(kk) && (null === mk || !de(mk))
      }
      return {
        box: ck,
        fits: Hk
      }
    }
    const je = cJ,
      Me = "baf2Goal",
      ne = [
        [0, 0, 0],
        [1, 0, 0],
        [0, 0, 1],
        [1, 0, 1],
        [0, 1, 0],
        [1, 1, 0],
        [0, 1, 1],
        [1, 1, 1]
      ],
      ee = {
        rgb: [1, .93, .45],
        alpha: 1
      },
      Xe = .4;

    function Ue(kk, mk) {
      let [Gk, Qk, hk] = kk;
      const ck = (0, ke.r)([Gk - .02, Qk - .02, hk - .02], [Gk + 1.02, Qk + 1.02, hk + 1.02], .07);
      return mk && (ck.push([
        [Gk + .5, Qk + 1 + .7, hk + .5],
        [.08, 1.4, .08]
      ]), ck.push([
        [Gk + .5, Qk + 1 + 1.4 + .2, hk + .5],
        [Xe, Xe, Xe]
      ])), ck
    }

    function ge(kk, mk) {
      let [Gk, Qk, hk] = mk;
      return kk.isBlockInLoadedChunk(Gk, Qk, hk) ? kk.blockIdToBlockName(kk.getBlockId(Gk, Qk, hk)) : null
    }
    let le = null;
    const pe = new Set;
    let qe = null;

    function Ce(kk) {
      le = kk;
      for (const mk of pe) mk(kk)
    }
    class oe {
      constructor(kk) {
        var mk;
        this.plans = kk, this.lastCheckMs = -1 / 0, this.lastRescanMs = -1 / 0, this.storeVersion = -1, this.chunkVersions = new Map, this.shownKey = "", this.meshes = [], this.cues = [], this.goal = null, this.startsBattery = !1, this.unwatch = void 0, this.unwatch = (mk = kk => {
          var mk, Gk;
          this.setGoal(null !== (mk = null === kk || void 0 === kk ? void 0 : kk.goal) && void 0 !== mk ? mk : null, null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.startsBattery) && void 0 !== Gk && Gk)
        }, qe ??= [Ch.l.subscribe("setDirectionArrow", (kk => {
          let {
            id: mk,
            position: Gk,
            text: Qk
          } = kk;
          mk === Me && Ce({
            goal: [Math.floor(Gk[0]), Math.floor(Gk[1]), Math.floor(Gk[2])],
            startsBattery: JSON.stringify(null !== Qk && void 0 !== Qk ? Qk : null).includes("arrowStartBattery")
          })
        })), Ch.l.subscribe("clearDirectionArrow", (kk => {
          let {
            id: mk
          } = kk;
          null !== mk && mk !== Me || Ce(null)
        }))], pe.add(mk), mk(le), () => {
          pe.delete(mk)
        })
      }
      onAfterRender(kk, mk) {
        const Gk = performance.now();
        if (this.cues.length > 0) {
          const mk = .55 + .45 * Math.sin(Gk / 1100 * Math.PI * 2);
          for (const Gk of this.cues) kk.setGameMesh(Gk, {
            visibility: mk
          })
        }
        if (Gk - this.lastCheckMs < 150) return;
        this.lastCheckMs = Gk;
        const Qk = this.plans.all().filter((kk => {
            const [Gk, Qk, hk] = kk.box.ctrl;
            return (!kk.formed || null !== this.plans.layoutOf(kk.box.ctrl)) && (Gk - mk[0]) ** 2 + (Qk - mk[1]) ** 2 + (hk - mk[2]) ** 2 <= 2304
          })),
          hk = function(kk, mk) {
            const Gk = sn.f.Nj,
              Qk = new Map;
            for (const ck of mk) {
              const mk = NG(ck.box, 0),
                xk = NG(ck.box, KG(ck.box) - 1),
                Hk = [Math.min(mk[0], xk[0]), Math.min(mk[1], xk[1]), Math.min(mk[2], xk[2])].map((kk => Math.floor(kk / Gk))),
                Jk = [Math.max(mk[0], xk[0]), Math.max(mk[1], xk[1]), Math.max(mk[2], xk[2])].map((kk => Math.floor(kk / Gk)));
              for (let Gk = Hk[0]; Gk <= Jk[0]; Gk++)
                for (let mk = Hk[1]; mk <= Jk[1]; mk++)
                  for (let ck = Hk[2]; ck <= Jk[2]; ck++) {
                    var hk;
                    Qk.set(`${Gk},${mk},${ck}`, null !== (hk = kk.getChunkVersion(Gk, mk, ck)) && void 0 !== hk ? hk : -1)
                  }
            }
            return Qk
          }(kk, Qk);
        this.plans.getVersion() === this.storeVersion && (function(kk, mk) {
          if (kk.size !== mk.size) return !1;
          for (const [Gk, Qk] of kk)
            if (mk.get(Gk) !== Qk) return !1;
          return !0
        }(hk, this.chunkVersions) || Gk - this.lastRescanMs < 600) || (this.lastRescanMs = Gk, this.storeVersion = this.plans.getVersion(), this.chunkVersions = hk, this.redraw(kk, Qk))
      }
      dispose(kk) {
        this.unwatch(), le = null, this.clearMeshes(kk), this.chunkVersions.clear(), this.shownKey = ""
      }
      setGoal(kk, mk) {
        var Gk;
        (null === kk || void 0 === kk ? void 0 : kk.join()) === (null === (Gk = this.goal) || void 0 === Gk ? void 0 : Gk.join()) && mk === this.startsBattery || (this.goal = kk, this.startsBattery = mk, this.storeVersion = -1)
      }
      redraw(kk, mk) {
        const Gk = mk => ge(kk, mk),
          Qk = new Map,
          hk = [],
          ck = this.plans.guideOn();
        for (const dk of mk) {
          const kk = ck && Ge(dk, this.plans.showsStarter(dk.box.ctrl), (kk => Gk(NG(dk.box, kk)))),
            mk = "reactor" === dk.kind ? this.plans.layoutOf(dk.box.ctrl) : null,
            xk = ck && !dk.formed ? ce(dk, Gk, this.goal) : -1;
          xk >= 0 && hk.push([NG(dk.box, xk), Je(dk.box, xk)]);
          const Hk = KG(dk.box);
          for (let hk = 0; hk < Hk; hk++) {
            const Hk = NG(dk.box, hk),
              Jk = Gk(Hk),
              Zk = null === Jk ? null : Qe(dk, hk, Jk, kk, ck, mk);
            if (null !== Zk) {
              const kk = "wrong" !== Zk && He(dk.box, hk, xk),
                mk = kk ? `${Zk}Dim` : Zk;
              let Gk = Qk.get(mk);
              Gk || (Gk = {
                draw: {
                  ghost: Zk,
                  dim: kk
                },
                list: []
              }, Qk.set(mk, Gk)), Gk.list.push(Hk)
            }
          }
        }
        if (ck && this.startsBattery && this.goal) {
          const [kk, mk, hk] = this.goal, ck = [];
          for (const [Qk, xk, Hk] of ne) {
            const Jk = [kk + Qk, mk + xk, hk + Hk];
            "Air" === Gk(Jk) && ck.push(Jk)
          }
          if (ck.length > 0) {
            var xk;
            const kk = null !== (xk = Qk.get("cell")) && void 0 !== xk ? xk : {
              draw: {
                ghost: "cell",
                dim: !1
              },
              list: []
            };
            kk.list.push(...ck), Qk.set("cell", kk)
          }
        }
        const Hk = [...Qk.keys()].sort(),
          Jk = [...Hk.map((kk => `${kk}:${Qk.get(kk).list.join(";")}`)), `cue:${hk.join(";")}`].join("|");
        if (Jk !== this.shownKey) {
          this.shownKey = Jk, this.clearMeshes(kk);
          for (const mk of Hk) {
            const {
              draw: Gk,
              list: hk
            } = Qk.get(mk);
            this.meshes.push(this.build(kk, Gk, hk))
          }
          for (const [mk, Gk] of hk) this.cues.push((0, ke.n)(kk, Ue(mk, Gk), ee))
        }
      }
      build(kk, mk, Gk) {
        let {
          ghost: Qk,
          dim: hk
        } = mk;
        const {
          size: ck,
          colour: xk,
          alpha: Hk
        } = je[Qk], Jk = Gk[0], dk = [], Zk = [];
        for (const [jk, Mk, nk] of Gk)(0, ke.j)(dk, Zk, [jk - Jk[0] + .5, Mk - Jk[1] + .5, nk - Jk[2] + .5], [ck, ck, ck]);
        return kk.createGameMesh({
          positions: dk,
          indices: Zk
        }, {
          rgb: xk,
          alpha: Hk * (hk ? .3 : 1)
        }, Jk)
      }
      clearMeshes(kk) {
        for (const mk of [...this.meshes, ...this.cues]) kk.disposeGameMesh(mk);
        this.meshes = [], this.cues = []
      }
    }
    const Re = [.56, .83, 1],
      Pe = [1, .3, .25];
    class Le {
      constructor(kk) {
        this.plans = kk, this.meshes = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, mk, Gk) {
        var Qk;
        const hk = performance.now();
        if (hk - this.lastCheckMs < 150) return;
        this.lastCheckMs = hk;
        const ck = mk => ge(kk, mk),
          xk = null === (Qk = kk.zK(mk)) || void 0 === Qk ? void 0 : Qk.name,
          Hk = xk && "Reactor Frame" === oG(xk) ? kk.getTargetedBlock() : null,
          Jk = Hk ? [Hk.iD[0], Hk.iD[1], Hk.iD[2]] : null,
          dk = null !== Jk && "Air" === ck(Jk) && Jk.every(((kk, mk) => Math.abs(kk + .5 - Gk[mk]) <= 8)) ? Ze(Jk, Gk, ck, (kk => this.inPlan(kk))) : null,
          Zk = dk ? `${dk.box.ctrl.join()}|${dk.box.rot}|${dk.fits}` : "";
        Zk !== this.shownKey && this.show(kk, Zk, dk)
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      inPlan(kk) {
        return this.plans.all().some((mk => WG(mk.box, kk) >= 0))
      }
      show(kk, mk, Gk) {
        if (this.clear(kk), this.shownKey = mk, !Gk) return;
        const {
          box: Qk,
          fits: hk
        } = Gk, ck = hk ? Re : Pe, {
          lo: xk,
          hi: Hk
        } = MJ(Qk);
        this.meshes.push((0, ke.n)(kk, (0, ke.r)(xk, Hk, .05), {
          rgb: ck,
          alpha: 1
        }));
        const Jk = [],
          dk = NG(Qk, 0)[1];
        for (let Zk = 0; Zk < Qk.w * Qk.d; Zk++) {
          const [kk, , mk] = NG(Qk, Zk);
          Jk.push([
            [kk + .5, dk + .02 + .01, mk + .5],
            [.94, .04, .94]
          ])
        }
        this.meshes.push((0, ke.n)(kk, Jk, {
          rgb: ck,
          alpha: .25
        }))
      }
      clear(kk) {
        for (const mk of this.meshes) kk.disposeGameMesh(mk);
        this.meshes = []
      }
    }
    const ie = "buildAFactory2Game:";

    function Ie(kk, mk, Gk) {
      const Qk = kk => {
          const [Gk, Qk, hk] = kk.box.ctrl;
          return Gk === mk[0] && Qk === mk[1] && hk === mk[2]
        },
        hk = kk.find((kk => Qk(kk) || WG(kk.box, mk) >= 0));
      if (!hk) return null;
      const ck = function(kk, mk, Gk) {
        const {
          w: Qk,
          h: hk,
          d: ck
        } = kk.box, xk = "reactor" === kk.kind ? `${ie}rxTitle` : `${ie}batTitle`;
        if (kk.formed) return {
          key: `${ie}lookPlanFormed`,
          kindKey: xk,
          w: Qk,
          h: hk,
          d: ck,
          count: 0
        };
        let Hk = 0,
          Jk = 0;
        for (let Zk = 0; Zk < KG(kk.box); Zk++) {
          const mk = Gk(NG(kk.box, Zk)),
            Qk = null === mk ? "ok" : FG(kk.kind, VG(kk.box, Zk), mk);
          Hk += "missing" === Qk ? 1 : 0, Jk += "wrong" === Qk || "blocked" === Qk ? 1 : 0
        }
        const dk = function(kk, mk, Gk) {
          if (mk < 0 || null === Gk) return;
          const Qk = VG(kk.box, mk),
            hk = FG(kk.kind, Qk, Gk);
          return "blocked" === hk ? `${ie}lookWhy_blocked` : "wrong" === hk ? "ctrl" === Qk ? `${ie}lookWhy_ctrl` : `${ie}lookWhy_reactor_${Qk}` : void 0
        }(kk, WG(kk.box, mk), Gk([mk[0], mk[1], mk[2]]));
        if (Hk > 0) return {
          key: `${ie}lookPlanToBuild`,
          kindKey: xk,
          w: Qk,
          h: hk,
          d: ck,
          count: Hk,
          why: dk
        };
        if (Jk > 0) return {
          key: `${ie}lookPlanTakeOut`,
          kindKey: xk,
          w: Qk,
          h: hk,
          d: ck,
          count: Jk,
          why: dk
        };
        return {
          key: "reactor" === kk.kind ? `${ie}lookPlanNoRods` : `${ie}lookPlanDone`,
          kindKey: xk,
          w: Qk,
          h: hk,
          d: ck,
          count: 0
        }
      }(hk, mk, Gk);
      return "reactor" === hk.kind && Qk(hk) ? {
        ...ck,
        ctrl: !0
      } : ck
    }

    function Te(kk, mk) {
      return kk === mk || null !== kk && null !== mk && kk.key === mk.key && kk.kindKey === mk.kindKey && kk.w === mk.w && kk.h === mk.h && kk.d === mk.d && kk.count === mk.count && kk.why === mk.why && kk.ctrl === mk.ctrl
    }

    function ve() {
      return performance.now()
    }
    class Se {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ve;
        this.now = kk, this.sentAt = void 0, this.sentAt = kk()
      }
      answered() {
        return this.age() > Rh.c
      }
      age() {
        return this.now() - this.sentAt
      }
    }
    class ue {
      constructor() {
        this.echoes = []
      }
      add(kk) {
        this.echoes = this.echoes.filter((kk => !kk.answered())), this.echoes.push(kk)
      }
      answered() {
        var kk, mk;
        return null === (kk = null === (mk = this.echoes.at(-1)) || void 0 === mk ? void 0 : mk.answered()) || void 0 === kk || kk
      }
      agreeCounts() {
        return this.echoes.slice(0, -1).every((kk => kk.answered()))
      }
      age() {
        var kk, mk;
        return null !== (kk = null === (mk = this.echoes.at(-1)) || void 0 === mk ? void 0 : mk.age()) && void 0 !== kk ? kk : null
      }
      clear() {
        this.echoes = []
      }
    }
    class De {
      constructor(kk) {
        this.send = kk, this.value = null, this.sent = null, this.echoes = new ue, this.down = !1, this.timer = null
      }
      shown(kk) {
        return null === this.value ? kk : this.down || this.value !== this.sent ? this.value : kk === this.sent && this.echoes.agreeCounts() || this.echoes.answered() ? (this.value = null, this.sent = null, this.echoes.clear(), kk) : this.value
      }
      pendingFor(kk) {
        return null !== this.value && this.value === this.sent && kk !== this.value ? this.echoes.age() : null
      }
      assume(kk, mk) {
        this.disarm(), this.down = !1, this.value = kk, this.sent = kk, this.echoes.clear(), this.echoes.add(mk)
      }
      press() {
        this.down = !0
      }
      drag(kk) {
        this.value = kk, this.arm(this.down ? 1e3 : 400)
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
      arm(kk) {
        this.disarm(), this.timer = setTimeout((() => {
          this.timer = null, this.flush()
        }), kk)
      }
      disarm() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class ae {
      constructor() {
        this.pending = new Map
      }
      set(kk, mk, Gk) {
        var Qk;
        const hk = null !== (Qk = this.pending.get(kk)) && void 0 !== Qk ? Qk : {
          on: mk,
          echoes: new ue
        };
        hk.on = mk, hk.echoes.add(Gk), this.pending.set(kk, hk)
      }
      shown(kk) {
        let mk = kk;
        for (const [Gk, {
            on: Qk,
            echoes: hk
          }] of this.pending) 0 !== (kk & Gk) === Qk && hk.agreeCounts() || hk.answered() ? this.pending.delete(Gk) : mk = Qk ? mk | Gk : mk & ~Gk;
        return mk
      }
      pendingMask() {
        let kk = 0;
        for (const mk of this.pending.keys()) kk |= mk;
        return kk
      }
      pendingFor(kk) {
        let mk = null;
        for (const [Qk, {
            on: hk,
            echoes: ck
          }] of this.pending) {
          if (void 0 !== kk && 0 !== (kk & Qk) === hk) continue;
          const xk = ck.age();
          var Gk;
          if (null !== xk) mk = Math.max(null !== (Gk = mk) && void 0 !== Gk ? Gk : 0, xk)
        }
        return mk
      }
      clear() {
        this.pending.clear()
      }
    }
    class we {
      constructor() {
        this.dims = null, this.echoes = new ue, this.unmet = null
      }
      shown(kk) {
        var mk;
        return this.dims && (Ee(this.dims, kk) && this.echoes.agreeCounts() || this.echoes.answered()) && (Ee(this.dims, kk) || (this.unmet = this.dims), this.dims = null, this.echoes.clear()), null !== (mk = this.dims) && void 0 !== mk ? mk : kk
      }
      takeUnmet() {
        const kk = this.unmet;
        return this.unmet = null, kk
      }
      set(kk, mk) {
        this.dims = kk, this.echoes.add(mk)
      }
      pendingFor(kk) {
        return null === this.dims || kk && Ee(this.dims, kk) ? null : this.echoes.age()
      }
      clear() {
        this.dims = null, this.unmet = null, this.echoes.clear()
      }
    }

    function Ee(kk, mk) {
      return kk[0] === mk[0] && kk[1] === mk[1] && kk[2] === mk[2]
    }
    class Ye {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ve;
        this.now = kk, this.taps = new Map
      }
      tap(kk, mk, Gk) {
        return !this.busy(kk) && (this.taps.set(kk, {
          at: this.now(),
          done: mk
        }), Gk(), !0)
      }
      settle(kk) {
        for (const [mk, Gk] of [...this.taps]) Gk.done(kk) && this.taps.delete(mk)
      }
      busy(kk) {
        const mk = this.taps.get(kk);
        return !!mk && (!(this.now() - mk.at >= Rh.c) || (this.taps.delete(kk), !1))
      }
      busyIds() {
        const kk = new Set;
        for (const mk of [...this.taps.keys()]) this.busy(mk) && kk.add(mk);
        return kk
      }
      clear() {
        this.taps.clear()
      }
    }

    function Oe() {
      return performance.now()
    }

    function Ke(kk) {
      const mk = kk.baf2RxNeed.map((kk => {
        let [mk, Gk] = kk;
        return [mk, Gk]
      }));
      return JSON.stringify([kk.baf2RxFormed, mk, kk.baf2RxBad, kk.baf2RxCells])
    }

    function be(kk, mk) {
      const Gk = 0 !== (mk & ak),
        Qk = 0 !== (kk.baf2RxFlags & ak);
      return !Gk || Qk || "running" !== kk.baf2RxState && "idle" !== kk.baf2RxState ? !Gk && Qk && "scram" === kk.baf2RxState && kk.baf2RxFuel > 0 ? "idle" : kk.baf2RxState : "scram"
    }

    function te(kk) {
      return JSON.stringify([kk.baf2BatFormed, kk.baf2BatNeed, kk.baf2BatBad])
    }

    function Be(kk) {
      return kk.join(",")
    }
    class Ne {
      constructor() {
        this.listeners = new Set
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
      clear() {
        this.listeners.clear()
      }
    }
    class We {
      constructor() {
        this.lastAt = -1 / 0, this.lastUntil = -1 / 0
      }
      heard(kk, mk) {
        this.lastAt = kk, this.lastUntil = kk + mk
      }
      answered(kk) {
        return this.lastAt >= kk || kk < this.lastUntil
      }
    }
    class Ve {
      constructor(kk, mk) {
        this.send = kk, this.now = mk, this.hold = new we, this.picked = null, this.notTaken = null
      }
      shown(kk) {
        const mk = this.hold.shown(kk);
        if (this.hold.takeUnmet() && this.picked) {
          var Gk;
          const {
            plans: mk,
            ctrl: Qk,
            at: hk
          } = this.picked;
          this.picked = null, mk.unpredict(Qk), null === (Gk = this.notTaken) || void 0 === Gk || Gk.call(this, kk, hk)
        }
        return mk
      }
      pendingFor(kk) {
        return this.hold.pendingFor(kk)
      }
      Ue(kk, mk, Gk) {
        kk.predictSize(mk, Gk), this.picked = {
          plans: kk,
          ctrl: mk,
          at: this.now()
        }, this.send(Dk(mk, "plan", ...Gk)), this.hold.set(Gk, new Se(this.now))
      }
      clear() {
        this.hold.clear(), this.picked = null
      }
    }
    class ze {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Oe;
        this.plans = kk, this.readInterior = mk, this.sendRequest = Gk, this.now = Qk, this.view = null, this.raw = null, this.looksOf = null, this.odConfirmed = !1, this.startedAt = null, this.size = void 0, this.flags = new ae, this.throttle = void 0, this.oneShots = void 0, this.listeners = new Ne, this.redraw = null, this.size = new Ve(Gk, Qk), this.oneShots = new Ye(Qk), this.throttle = new De((kk => this.sendEchoed("throttle", kk)))
      }
      set(kk) {
        !kk.baf2RxOpen && this.raw && Be(this.raw.baf2RxAt) === Be(kk.baf2RxAt) || (this.size.clear(), this.flags.clear(), this.throttle.clear(), this.oneShots.clear(), this.startedAt = null), this.oneShots.settle(kk), this.Ij(kk)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.raw && (this.size.Ue(this.plans, this.raw.baf2RxAt, kk), this.Ij(this.raw))
      }
      toggleStarter() {
        if (!this.raw) return;
        const kk = this.raw.baf2RxAt;
        this.plans.setStarter(kk, !this.plans.showsStarter(kk)), this.Ij(this.raw)
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.raw && this.Ij(this.raw)
      }
      confirmOverdrive() {
        this.odConfirmed = !0, this.raw && this.Ij(this.raw)
      }
      send(kk) {
        if (this.raw) {
          for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
          this.sendRequest(Dk(this.raw.baf2RxAt, kk, ...Gk))
        }
      }
      tap(kk, mk) {
        this.raw && this.oneShots.tap(kk, function(kk, mk) {
          if ("start" === kk) return kk => 0 === (kk.baf2RxFlags & ak);
          if ("odConfirm" === kk) return kk => 0 !== (kk.baf2RxFlags & wk);
          const Gk = Ke(mk);
          return kk => Ke(kk) !== Gk
        }(kk, this.raw), mk) && ("start" === kk && (this.startedAt = this.now()), this.Ij(this.raw))
      }
      shutDown() {
        this.startGuard() || this.setFlag(ak, !0)
      }
      startGuard() {
        return null !== this.startedAt && this.now() - this.startedAt < 400
      }
      setFlag(kk, mk) {
        if (!this.raw) return;
        const Gk = kk === ak ? this.sendEchoed(mk ? "scram" : "start") : this.sendEchoed("od", mk ? 1 : 0);
        this.flags.set(kk, mk, Gk), mk && kk === ak && this.throttle.assume(0, Gk), this.Ij(this.raw)
      }
      throttlePress() {
        this.throttle.press()
      }
      throttleDrag(kk) {
        this.throttle.drag(kk), this.raw && this.Ij(this.raw)
      }
      throttleRelease() {
        this.throttle.release(), this.raw && this.Ij(this.raw)
      }
      subscribe(kk) {
        return this.listeners.subscribe(kk)
      }
      closed() {
        this.throttle.release()
      }
      dispose() {
        this.closed(), this.throttle.clear(), this.flags.clear(), this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.raw = null, this.looksOf = null, this.listeners.clear()
      }
      sendEchoed(kk) {
        for (var mk = arguments.length, Gk = new Array(mk > 1 ? mk - 1 : 0), Qk = 1; Qk < mk; Qk++) Gk[Qk - 1] = arguments[Qk];
        return this.sendRequest(Dk(this.raw.baf2RxAt, kk, ...Gk)), new Se(this.now)
      }
      Ij(kk) {
        var mk;
        this.raw = kk;
        const Gk = this.flags.shown(kk.baf2RxFlags),
          Qk = {
            ...kk,
            baf2RxFlags: Gk,
            baf2RxTarget: this.throttle.shown(kk.baf2RxTarget),
            baf2RxState: be(kk, Gk)
          },
          hk = this.size.shown(Qk.baf2RxDims),
          ck = this.throttle.pendingFor(),
          xk = [this.throttle.pendingFor(kk.baf2RxTarget), this.flags.pendingFor(kk.baf2RxFlags), this.size.pendingFor(kk.baf2RxDims)].some((kk => null !== kk)),
          Hk = this.oneShots.busyIds(),
          Jk = Qk.baf2RxAt;
        let dk, Zk, jk = null,
          Mk = [Math.max(0, hk[0] - 2), Math.max(0, hk[1] - 2), Math.max(0, hk[2] - 2)];
        if (Qk.baf2RxFormed) {
          const [kk, mk, Gk] = Qk.baf2RxDims;
          Mk = [Math.max(0, kk - 2), Math.max(0, mk - 2), Math.max(0, Gk - 2)], dk = Array.from(Qk.baf2RxCells, Number), Zk = `${Mk.join(",")}:${Qk.baf2RxCells}`
        } else {
          var nk;
          const kk = null === (nk = this.plans.planAt(Jk)) || void 0 === nk ? void 0 : nk.box,
            mk = kk ? EG(kk, "reactor", ...hk) : aG(Jk, 1, ...hk, wG("reactor", hk[0])),
            Gk = this.readInterior(mk);
          jk = aH(Mk, Gk), dk = Gk, Zk = `${Mk.join(",")}:${Gk.join("")}`
        }(null === (mk = this.looksOf) || void 0 === mk ? void 0 : mk.key) !== Zk && (this.looksOf = {
          key: Zk,
          looks: bH(Mk, dk)
        }), this.view = {
          status: Qk,
          dims: hk,
          plan: jk,
          inner: Mk,
          looks: this.looksOf.looks,
          starter: this.plans.showsStarter(Jk),
          odConfirmed: this.odConfirmed || 0 !== (Qk.baf2RxFlags & tk),
          guide: this.plans.guideOn(),
          throttlePending: null !== ck,
          pendingFlags: this.flags.pendingMask(),
          busy: Hk,
          startGuard: this.startGuard()
        }, this.listeners.notify(), (xk || Hk.size > 0 || this.startGuard()) && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.raw && this.Ij(this.raw)
        }), 250))
      }
    }
    class Ae {
      constructor(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oe;
        this.plans = kk, this.view = null, this.size = void 0, this.oneShots = void 0, this.listeners = new Ne, this.redraw = null, this.size = new Ve(mk, Gk), this.oneShots = new Ye(Gk)
      }
      set(kk) {
        !kk.baf2BatOpen && this.view && Be(this.view.status.baf2BatAt) === Be(kk.baf2BatAt) || (this.size.clear(), this.oneShots.clear()), this.oneShots.settle(kk), this.Ij(kk)
      }
      tap(kk, mk) {
        if (!this.view) return;
        const Gk = te(this.view.status);
        this.oneShots.tap(kk, (kk => te(kk) !== Gk), mk) && this.Ij(this.view.status)
      }
      get() {
        return this.view
      }
      onSizeNotTaken(kk) {
        this.size.notTaken = kk
      }
      resize(kk) {
        this.view && (this.size.Ue(this.plans, this.view.status.baf2BatAt, kk), this.Ij(this.view.status))
      }
      toggleGuide() {
        this.plans.setGuide(!this.plans.guideOn()), this.view && this.Ij(this.view.status)
      }
      subscribe(kk) {
        return this.listeners.subscribe(kk)
      }
      dispose() {
        this.oneShots.clear(), null !== this.redraw && (clearTimeout(this.redraw), this.redraw = null), this.view = null, this.listeners.clear()
      }
      Ij(kk) {
        const mk = this.size.shown(kk.baf2BatDims),
          Gk = this.oneShots.busyIds();
        this.view = {
          status: kk,
          dims: mk,
          capacity: mJ(mk, kk.baf2BatDims) ? kk.baf2BatCapacity : NH(...mk),
          guide: this.plans.guideOn(),
          busy: Gk
        }, this.listeners.notify(), Gk.size > 0 && null === this.redraw && (this.redraw = setTimeout((() => {
          this.redraw = null, this.view && this.Ij(this.view.status)
        }), 250))
      }
    }
    const ye = "buildAFactory2Game:";

    function Fe() {
      var kk;
      const mk = document.querySelector(".Baf2PanelOverlay .Baf2PanelHeader");
      if (!mk) return null;
      const Gk = mk.querySelector(".ExitButton");
      return function(kk, mk) {
        const Gk = mk ? mk.left - 8 : kk.right;
        return {
          left: kk.left,
          top: kk.top,
          width: Math.max(0, Gk - kk.left),
          height: kk.height
        }
      }(mk.getBoundingClientRect(), null !== (kk = null === Gk || void 0 === Gk ? void 0 : Gk.getBoundingClientRect()) && void 0 !== kk ? kk : null)
    }
    const fe = (0, Qk.memo)((function(kk) {
      let {
        store: mk
      } = kk;
      const {
        t: Gk
      } = (0, Xh.F)(), [hk, ck] = (0, Qk.useState)((() => mk.get())), [xk, Hk] = (0, Qk.useState)((() => performance.now()));
      (0, Qk.useEffect)((() => (ck(mk.get()), mk.subscribe((() => {
        ck(mk.get()), Hk(performance.now())
      })))), [mk]);
      const {
        alarm: Jk,
        boomAt: dk
      } = hk, Zk = null !== Jk && null !== Jk.secs, [jk, Mk] = (0, Qk.useState)(null);
      (0, Qk.useEffect)((() => {
        if (!Zk) return;
        Mk(Fe());
        const kk = setInterval((() => {
          Hk(performance.now()), Mk(Fe())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [Zk]);
      const [nk, ek] = (0, Qk.useState)(!1);
      return (0, Qk.useEffect)((() => {
        if (dk === -1 / 0) return;
        ek(!0);
        const kk = setTimeout((() => {
          ek(!1)
        }), 1300);
        return () => {
          clearTimeout(kk)
        }
      }), [dk]), (0, jc.jsxs)(jc.Fragment, {
        children: [null !== Jk && (0, jc.jsx)("div", {
          className: "Baf2RxSiren",
          role: "alert",
          children: Gk(Jk.hot ? `${ye}rxAlarmSiren` : `${ye}rxAlarmDamaged`, {
            amount: String(Jk.damage)
          })
        }), null !== Jk && null !== Jk.secs && (0, jc.jsx)("div", {
          className: jk ? "Baf2RxCountdown Docked" : "Baf2RxCountdown",
          style: null !== jk && void 0 !== jk ? jk : void 0,
          "aria-live": "assertive",
          children: Gk(`${ye}rxAlarmCountdown`, {
            amount: String((Xk = Jk.secs, Uk = xk - Jk.receivedAt, Math.max(1, Math.ceil(Xk - Uk / 1e3))))
          })
        }), nk && (0, jc.jsx)("div", {
          className: "Baf2RxBoom"
        })]
      });
      var Xk, Uk
    }));
    class re {
      constructor() {
        this.byReactor = new Map, this.snapshot = {
          alarm: null,
          boomAt: -1 / 0
        }, this.listeners = new Set
      }
      oM(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const Gk = kk.baf2RxAlarmAt.join(",");
        let Qk = this.snapshot.boomAt;
        if (kk.baf2RxAlarmBoom) this.byReactor.delete(Gk), Qk = mk;
        else if (kk.baf2RxAlarmDamage <= 0) this.byReactor.delete(Gk);
        else {
          var hk;
          this.byReactor.set(Gk, {
            damage: kk.baf2RxAlarmDamage,
            secs: null !== (hk = kk.baf2RxAlarmSecs) && void 0 !== hk ? hk : null,
            hot: !0 === kk.baf2RxAlarmHot,
            receivedAt: mk
          })
        }
        this.Ij(Qk)
      }
      retain(kk) {
        let mk = !1;
        for (const Gk of [...this.byReactor.keys()]) kk.has(Gk) || (this.byReactor.delete(Gk), mk = !0);
        mk && this.Ij(this.snapshot.boomAt)
      }
      has(kk) {
        return this.byReactor.has(kk)
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.byReactor.clear()
      }
      Ij(kk) {
        let mk = null;
        for (const Gk of this.byReactor.values())(!mk || Gk.damage > mk.damage) && (mk = Gk);
        this.snapshot = {
          alarm: mk,
          boomAt: kk
        };
        for (const Gk of this.listeners) Gk()
      }
    }
    const se = {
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

    function kX(kk) {
      return [kk[0], kk[1], kk[2]]
    }

    function mX(kk) {
      return `${kk[0]},${kk[1]},${kk[2]}`
    }
    class GX {
      constructor(kk) {
        if (this.plans = kk, this.flashedAt = 0, this.levels = new Map, this.glows = [], this.devLog = null, this.devAccessor = () => {
            var kk;
            return {
              active: this.glows.flatMap((kk => {
                let {
                  record: mk
                } = kk;
                return mk ? [mk] : []
              })),
              log: [...null !== (kk = this.devLog) && void 0 !== kk ? kk : []]
            }
          }, this.devLog && "undefined" !== typeof window) {
          window.baf2Glows = this.devAccessor
        }
      }
      glowLog() {
        var kk;
        return null !== (kk = this.devLog) && void 0 !== kk ? kk : []
      }
      check(kk, mk, Gk) {
        const Qk = new Set(mk.map((kk => mX(kk.box.ctrl))));
        for (const xk of function(kk, mk) {
            const Gk = [],
              Qk = new Map(kk);
            kk.clear();
            for (const hk of mk) {
              const mk = Fn(hk.box.ctrl),
                ck = hk.formed ? hk.level : 0;
              kk.set(mk, ck), ck > 0 && 0 === Qk.get(mk) && Gk.push(hk)
            }
            return Gk
          }(this.levels, this.plans.all())) Qk.has(mX(xk.box.ctrl)) && this.show(kk, xk, "on", Gk);
        const hk = this.plans.lastFormed();
        if (null === hk || hk.receivedAt <= this.flashedAt) return null;
        this.flashedAt = hk.receivedAt;
        const ck = function(kk, mk) {
          var Gk;
          const Qk = Fn(kk);
          return null !== (Gk = mk.find((kk => Fn(kk.box.ctrl) === Qk))) && void 0 !== Gk ? Gk : null
        }(hk.ctrl, mk);
        return ck && this.show(kk, ck, "formed", Gk), ck
      }
      fade(kk, mk) {
        0 !== this.glows.length && (this.glows = this.glows.filter((Gk => {
          let {
            mesh: Qk,
            glow: hk,
            startMs: ck,
            record: xk
          } = Gk;
          const Hk = (mk - ck) / se[hk].ms;
          return Hk >= 1 ? (kk.disposeGameMesh(Qk), xk && (xk.endMs = mk), !1) : (kk.setGameMesh(Qk, {
            visibility: "formed" === hk ? 1 - Hk : Math.sin(Math.PI * Hk)
          }), !0)
        })))
      }
      dispose(kk) {
        for (const {
            mesh: Gk
          }
          of this.glows) kk.disposeGameMesh(Gk);
        this.glows = [], this.levels.clear();
        const mk = "undefined" !== typeof window ? window : null;
        (null === mk || void 0 === mk ? void 0 : mk.baf2Glows) === this.devAccessor && delete mk.baf2Glows
      }
      show(kk, mk, Gk, Qk) {
        const {
          lo: hk,
          hi: ck
        } = MJ(mk.box);
        let xk = null;
        this.devLog && (xk = {
          glow: Gk,
          ctrl: kX(mk.box.ctrl),
          lo: kX(hk),
          hi: kX(ck),
          startMs: Qk,
          endMs: null
        }, this.devLog.push(xk), this.devLog.length > 64 && this.devLog.shift()), this.glows.push({
          mesh: this.build(kk, Gk, (0, ke.r)(hk, ck, se[Gk].thick)),
          glow: Gk,
          startMs: Qk,
          record: xk
        })
      }
      build(kk, mk, Gk) {
        const Qk = (0, ke.n)(kk, Gk, {
          rgb: se[mk].colour,
          alpha: 1
        });
        return kk.setGameMesh(Qk, {
          visibility: 0
        }), Qk
      }
    }
    const QX = 1 / .6,
      hX = {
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
        blendMode: XH.e.Standard,
        soft: !0
      },
      cX = {
        ...hX,
        size: [.25, .4],
        count: 2
      };

    function xX(kk) {
      return {
        colours: [kk, kk],
        alpha: 1,
        size: [.05, .08],
        life: [.4, .7],
        power: [.8, 1.4],
        lift: -3,
        spread: .6,
        count: 2,
        blendMode: XH.e.Add,
        soft: !1
      }
    }
    const HX = xX([150, 225, 255]),
      JX = xX([185, 145, 255]),
      dX = ["Deep Drill", "Shatter Mill", "Sky Tap"];

    function ZX(kk) {
      const mk = Pm[kk];
      return null === mk.fuelSlot || Fm(mk) ? dX.includes(kk) ? JX : HX : hX
    }
    const jX = {
        kind: "smokePuff"
      },
      MX = [.2, .025, .2];

    function nX(kk, mk) {
      const [
        [Gk, Qk, hk],
        [ck, xk, Hk]
      ] = kk.colours;
      return {
        texture: kk.soft ? jX : "square_particle",
        capacity: mk,
        minLifeTime: kk.life[0] / QX,
        maxLifeTime: kk.life[1] / QX,
        minEmitPower: kk.power[0] * QX,
        maxEmitPower: kk.power[1] * QX,
        minSize: kk.size[0],
        maxSize: kk.size[1],
        emitRate: 0,
        gravity: [0, kk.lift * QX * QX, 0],
        dir1: [-kk.spread, 1, -kk.spread],
        dir2: [kk.spread, 1, kk.spread],
        colorGradients: [{
          timeFraction: 0,
          minColor: [Gk, Qk, hk, kk.alpha],
          maxColor: [ck, xk, Hk, kk.alpha]
        }, {
          timeFraction: 1,
          minColor: [Gk, Qk, hk, 0],
          maxColor: [ck, xk, Hk, 0]
        }],
        blendMode: kk.blendMode
      }
    }
    class eX {
      constructor(kk) {
        this.fixed = kk, this.particles = new Map, this.lastFrame = -1, this.at = [0, 0, 0]
      }
      puff(kk, mk, Gk) {
        var Qk;
        if (Gk === this.lastFrame) return !1;
        this.lastFrame = Gk;
        const hk = this.at;
        hk[0] = mk[0] + .5, hk[1] = mk[1] + 1.025, hk[2] = mk[2] + .5;
        const ck = null !== (Qk = this.fixed) && void 0 !== Qk ? Qk : Hk() ? cX : hX;
        let xk = this.particles.get(ck);
        return xk || (xk = kk.createParticles(function(kk) {
          return nX(kk, Math.ceil(12 * kk.count * kk.life[1]) + kk.count)
        }(ck), {
          pos: hk,
          half: MX
        }), this.particles.set(ck, xk)), xk.moveTo(hk), xk.emit(ck.count), !0
      }
      dispose() {
        for (const kk of this.particles.values()) kk.stop();
        this.particles.clear()
      }
    }
    class XX {
      constructor() {
        this.pufferList = [], this.pufferIndexByStyle = new Map, this.pufferIndexById = new Uint8Array(65536), this.indexed = !1, this.hits = [], this.sources = [], this.found = [], this.origin = [0, 0, 0], this.scanRow = 0, this.cursor = 0, this.budget = 0, this.lastMs = 0, this.frame = 0
      }
      index(kk) {
        this.indexed = !0;
        for (const mk of lm) {
          const Gk = ZX(mk);
          for (let Qk = 1; Qk <= 4; Qk++) {
            const hk = kk.blockNameToBlockId(`${mk}|meta|rot${Qk}|Running`, !0);
            if (null === hk) continue;
            let ck = this.pufferIndexByStyle.get(Gk);
            void 0 === ck && (ck = this.pufferList.push(new eX(Gk === hX ? null : Gk)) - 1, this.pufferIndexByStyle.set(Gk, ck)), this.pufferIndexById[hk] = ck + 1
          }
        }
      }
      onAfterRender(kk, mk) {
        this.indexed || this.index(kk);
        const Gk = performance.now(),
          Qk = 0 === this.lastMs ? 0 : Math.min(Gk - this.lastMs, 250) / 1e3;
        this.lastMs = Gk, this.frame++, kk.particlesEnabled() ? (this.scan(kk, mk), this.puff(kk, Qk)) : this.sources = []
      }
      dispose() {
        for (const kk of this.pufferList) kk.dispose();
        this.sources = [], this.found = []
      }
      scan(kk, mk) {
        0 === this.scanRow && (this.origin = [Math.floor(mk[0]) - 12, Math.floor(mk[1]) - 6, Math.floor(mk[2]) - 12]);
        const Gk = Math.min(this.scanRow + 16, 325),
          [Qk, hk, ck] = this.origin,
          xk = this.hits;
        xk.length = 0;
        for (let Hk = this.scanRow; Hk < Gk; Hk++) {
          const mk = Qk + Hk % 25,
            Gk = hk + Math.floor(Hk / 25);
          kk.scanBlocks(mk, Gk, ck, mk + 1, Gk + 1, ck + 25, this.pufferIndexById, xk)
        }
        for (let Hk = 0; Hk < xk.length; Hk += 4) {
          const kk = xk[Hk + 3];
          this.found.push({
            pos: [xk[Hk], xk[Hk + 1], xk[Hk + 2]],
            vH: kk,
            puffer: this.pufferList[this.pufferIndexById[kk] - 1]
          })
        }
        this.scanRow = Gk, 325 === Gk && (this.sources = this.found, this.found = [], this.scanRow = 0)
      }
      puff(kk, mk) {
        const Gk = this.sources.length;
        if (0 !== Gk) {
          this.budget = Math.min(this.budget + Math.min(Gk / 1.2, 12) * mk, 2);
          for (let mk = 0; mk < Gk && this.budget >= 1; mk++) {
            const mk = this.sources[this.cursor % Gk];
            this.cursor = (this.cursor + 1) % Gk, kk.getBlockId(mk.pos[0], mk.pos[1], mk.pos[2]) === mk.vH && (mk.puffer.puff(kk, mk.pos, this.frame) && this.budget--)
          }
        } else this.budget = 0
      }
    }
    const UX = {
        ...xX([190, 255, 150]),
        size: [.16, .26],
        life: [.6, 1],
        power: [1, 1.8],
        count: 5
      },
      gX = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ];

    function lX(kk) {
      return 0 === kk.spots.length ? 0 : Math.min(1 * kk.level, 4)
    }

    function pX(kk) {
      return 0 === kk.glass.length ? 0 : Math.min(.75 * kk.level, 3)
    }

    function qX(kk) {
      return `${kk.ctrl.join(",")}:${kk.rot}:${kk.cu},${kk.cv}:${kk.w},${kk.h},${kk.d}`
    }

    function CX(kk, mk) {
      const Gk = mk.w - 2,
        Qk = mk.h - 2,
        hk = mk.d - 2,
        ck = [];
      for (let xk = 0; xk < Gk * Qk * hk; xk++) {
        const Hk = xk % Gk,
          Jk = Math.floor(xk / Gk) % hk,
          dk = Math.floor(xk / (Gk * hk));
        if (Hk > 0 && Hk < Gk - 1 && Jk > 0 && Jk < hk - 1 && dk > 0 && dk < Qk - 1) continue;
        const Zk = NG(mk, AG(mk, xk)),
          jk = ge(kk, Zk);
        if (null !== jk && "Fuel Rod" === oG(jk))
          for (const mk of gX) {
            const Gk = [Zk[0] + mk[0], Zk[1] + mk[1], Zk[2] + mk[2]];
            RX(kk, Gk) && ck.push(PX(Gk, mk))
          }
      }
      return ck
    }

    function oX(kk, mk) {
      const {
        lo: Gk,
        hi: Qk
      } = MJ(mk), hk = [];
      for (let ck = Gk[0]; ck < Qk[0]; ck++)
        for (let mk = Gk[1]; mk < Qk[1]; mk++) {
          const xk = ck === Gk[0] || ck === Qk[0] - 1 || mk === Gk[1] || mk === Qk[1] - 1 ? 1 : Math.max(1, Qk[2] - 1 - Gk[2]);
          for (let Hk = Gk[2]; Hk < Qk[2]; Hk += xk) {
            const xk = [ck, mk, Hk];
            if (!RX(kk, xk)) continue;
            const Jk = ck === Gk[0] ? gX[1] : ck === Qk[0] - 1 ? gX[0] : Hk === Gk[2] ? gX[5] : Hk === Qk[2] - 1 ? gX[4] : mk === Gk[1] ? gX[3] : gX[2];
            hk.push(PX(xk, Jk))
          }
        }
      return hk
    }

    function RX(kk, mk) {
      const Gk = ge(kk, mk);
      return null !== Gk && "Reactor Glass" === oG(Gk)
    }

    function PX(kk, mk) {
      return [
        [kk[0] + .5 + .55 * mk[0], kk[1] + .5 + .55 * mk[1], kk[2] + .5 + .55 * mk[2]],
        [0 === mk[0] ? .4 : .02, 0 === mk[1] ? .4 : .02, 0 === mk[2] ? .4 : .02]
      ]
    }
    class LX {
      constructor() {
        this.sparking = [], this.spots = new Map, this.emitter = null, this.lastFrame = -1
      }
      update(kk, mk, Gk, Qk) {
        const hk = [],
          ck = new Set;
        for (const dk of mk) {
          var xk, Hk, Jk;
          const {
            box: mk
          } = dk;
          if ("reactor" !== dk.kind || dk.level <= 0 || (mk.ctrl[0] - Gk[0]) ** 2 + (mk.ctrl[1] - Gk[1]) ** 2 + (mk.ctrl[2] - Gk[2]) ** 2 > 576) continue;
          const Zk = qX(mk);
          ck.add(Zk);
          let jk = this.spots.get(Zk);
          if ((!jk || Qk - jk.at > 3e3) && (jk = {
              at: Qk,
              spots: CX(kk, mk),
              glass: oX(kk, mk)
            }, this.spots.set(Zk, jk)), 0 === jk.spots.length && 0 === jk.glass.length) continue;
          const Mk = this.sparking.find((kk => kk.key === Zk));
          hk.push({
            key: Zk,
            level: dk.level,
            spots: jk.spots,
            glass: jk.glass,
            budget: null !== (xk = null === Mk || void 0 === Mk ? void 0 : Mk.budget) && void 0 !== xk ? xk : 0,
            cursor: null !== (Hk = null === Mk || void 0 === Mk ? void 0 : Mk.cursor) && void 0 !== Hk ? Hk : 0,
            glassBudget: null !== (Jk = null === Mk || void 0 === Mk ? void 0 : Mk.glassBudget) && void 0 !== Jk ? Jk : 0
          })
        }
        for (const dk of this.spots.keys()) ck.has(dk) || this.spots.delete(dk);
        this.sparking = hk
      }
      emit(kk, mk, Gk) {
        var Qk;
        if (0 === this.sparking.length || !kk.particlesEnabled() || Gk === this.lastFrame) return;
        this.lastFrame = Gk;
        let hk = 0,
          ck = 0;
        for (const ek of this.sparking) hk += lX(ek), ck += pX(ek);
        const xk = hk > 8 ? 8 / hk : 1,
          Hk = ck > 6 ? 6 / ck : 1;
        let Jk, dk = null,
          Zk = null;
        for (const ek of this.sparking) ek.budget = Math.min(ek.budget + lX(ek) * xk * mk, 2), ek.budget >= 1 && (!dk || ek.budget > dk.budget) && (dk = ek), ek.glassBudget = Math.min(ek.glassBudget + pX(ek) * Hk * mk, 2), ek.glassBudget >= 1 && (!Zk || ek.glassBudget > Zk.glassBudget) && (Zk = ek);
        if (dk) dk.budget--, Jk = dk.spots[dk.cursor++ % dk.spots.length];
        else {
          if (!Zk) return;
          Zk.glassBudget--, Jk = Zk.glass[Math.floor(Math.random() * Zk.glass.length)]
        }
        const [jk, Mk] = Jk, nk = null !== (Qk = this.emitter) && void 0 !== Qk ? Qk : this.create(kk, jk, Mk);
        nk.moveTo(jk, Mk), nk.emit(UX.count)
      }
      dispose() {
        var kk;
        null === (kk = this.emitter) || void 0 === kk || kk.dispose(), this.emitter = null, this.sparking = [], this.spots.clear()
      }
      create(kk, mk, Gk) {
        const Qk = Math.ceil(14 * UX.count * UX.life[1]) + UX.count;
        return this.emitter = kk.createParticles(nX(UX, Qk), {
          pos: mk,
          half: Gk
        }), this.emitter
      }
    }
    const iX = [2, 3.2],
      IX = 1 / 3,
      TX = 1 / .6,
      vX = {
        texture: jX,
        capacity: Math.ceil(18 * iX[1]) + 4,
        minLifeTime: iX[0] / TX,
        maxLifeTime: iX[1] / TX,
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
        blendMode: XH.e.Standard
      };
    class SX {
      constructor(kk) {
        this.plans = kk, this.lastCheckMs = -1 / 0, this.outline = void 0, this.plumes = [], this.plumeBudget = 0, this.plumeCursor = 0, this.lastMs = 0, this.steam = null, this.hums = new Map, this.sparks = new LX, this.frame = 0, this.outline = new GX(kk)
      }
      onAfterRender(kk, mk, Gk) {
        const Qk = performance.now(),
          hk = 0 === this.lastMs ? 0 : Math.min(Qk - this.lastMs, 250) / 1e3;
        if (this.lastMs = Qk, this.outline.fade(kk, Qk), this.puff(kk, hk, Gk), this.sparks.emit(kk, hk, this.frame++), Qk - this.lastCheckMs < 150) return;
        this.lastCheckMs = Qk;
        const ck = this.plans.all().filter((kk => kk.formed && uX(kk.box.ctrl, Gk) <= 4096));
        this.plumes = ck.filter((kk => "reactor" === kk.kind && kk.level > 0)).map((kk => ({
          box: kk.box,
          level: kk.level
        }))), this.updateHums(kk, mk, ck, Gk), this.sparks.update(kk, ck, Gk, Qk), this.chimeFormed(kk, mk, ck, Qk)
      }
      dispose(kk) {
        var mk;
        this.outline.dispose(kk), null === (mk = this.steam) || void 0 === mk || mk.dispose(), this.steam = null, this.sparks.dispose();
        for (const Gk of this.hums.values()) Gk.stop();
        this.hums.clear()
      }
      chimeFormed(kk, mk, Gk, Qk) {
        const hk = this.outline.check(kk, Gk, Qk);
        hk && kk.playSound(mk, "exp_levelup", .6, 1, {
          Ek: [hk.box.ctrl[0] + .5, hk.box.ctrl[1], hk.box.ctrl[2] + .5],
          maxHearDist: 64
        })
      }
      puff(kk, mk, Gk) {
        const Qk = this.plumes;
        if (0 === Qk.length || !kk.particlesEnabled()) return void(this.plumeBudget = 0);
        const hk = Qk.reduce(((kk, mk) => kk + 3 * mk.level), 0);
        if (this.plumeBudget = Math.min(this.plumeBudget + hk * mk, 3), this.plumeBudget < 1) return;
        this.plumeBudget--;
        let ck = this.plumeCursor % (hk / 3);
        this.plumeCursor++;
        let xk = Qk[0];
        for (const jk of Qk) {
          if (ck < jk.level) {
            xk = jk;
            break
          }
          ck -= jk.level
        }
        const {
          lo: Hk,
          hi: Jk
        } = MJ(xk.box);
        if (function(kk, mk, Gk) {
            const Qk = Math.max(kk[0] - Gk[0], 0, Gk[0] - mk[0]),
              hk = Math.max(kk[2] - Gk[2], 0, Gk[2] - mk[2]);
            return Math.hypot(Qk, Gk[1] - mk[1], hk)
          }(Hk, Jk, Gk) < 6 && Math.random() > IX) return;
        const dk = [(Hk[0] + Jk[0]) / 2, Jk[1] + .05, (Hk[2] + Jk[2]) / 2],
          Zk = [(Jk[0] - Hk[0]) / 2 - .5, .05, (Jk[2] - Hk[2]) / 2 - .5];
        this.steam ??= kk.createParticles(vX, {
          pos: dk,
          half: Zk
        }), this.steam.moveTo(dk, Zk), this.steam.emit(1)
      }
      updateHums(kk, mk, Gk, Qk) {
        const hk = new Map;
        for (const xk of Gk) "reactor" === xk.kind && xk.level > 0 && uX(xk.box.ctrl, Qk) <= 576 && hk.set(`${ck=xk.box.ctrl,`${ck[0]},${ck[1]},${ck[2]}`}:${xk.level}`, xk);
        var ck;
        for (const [xk, Hk] of this.hums) hk.has(xk) || (Hk.stop(), this.hums.delete(xk));
        for (const [xk, Hk] of hk) {
          if (this.hums.has(xk)) continue;
          const {
            lo: Gk,
            hi: Qk
          } = MJ(Hk.box), hk = [(Gk[0] + Qk[0]) / 2, Gk[1], (Gk[2] + Qk[2]) / 2], ck = kk.playSound(mk, "rocketEngineLoop", .08 + .06 * Hk.level, .55, {
            Ek: hk,
            maxHearDist: 26,
            refDistance: 4
          }, !0);
          ck && this.hums.set(xk, ck)
        }
      }
    }

    function uX(kk, mk) {
      return (kk[0] - mk[0]) ** 2 + (kk[1] - mk[1]) ** 2 + (kk[2] - mk[2]) ** 2
    }
    class DX {
      constructor() {
        this.snapshot = {
          fuse: null,
          blast: null
        }, this.listeners = new Set
      }
      oM(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : performance.now();
        const Qk = [kk.baf2BombAt[0], kk.baf2BombAt[1], kk.baf2BombAt[2]],
          hk = kk.baf2BombR;
        if (kk.baf2BombBoom) {
          const kk = Math.hypot(mk[0] - Qk[0], mk[1] - Qk[1], mk[2] - Qk[2]);
          this.Ij({
            fuse: null,
            blast: {
              at: Qk,
              r: hk,
              receivedAt: Gk,
              distance: kk,
              flash: kk <= 3 * hk
            }
          })
        } else this.Ij({
          ...this.snapshot,
          fuse: kk.baf2BombMs > 0 ? {
            at: Qk,
            r: hk,
            endsAt: Gk + kk.baf2BombMs
          } : null
        })
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.snapshot = {
          fuse: null,
          blast: null
        }
      }
      Ij(kk) {
        this.snapshot = kk;
        for (const mk of this.listeners) mk()
      }
    }
    const aX = (0, Qk.memo)((function(kk) {
      var mk;
      let {
        store: Gk
      } = kk;
      const {
        t: hk
      } = (0, Xh.F)(), [ck, xk] = (0, Qk.useState)((() => Gk.get())), [Hk, Jk] = (0, Qk.useState)((() => performance.now()));
      (0, Qk.useEffect)((() => (xk(Gk.get()), Gk.subscribe((() => {
        xk(Gk.get()), Jk(performance.now())
      })))), [Gk]);
      const {
        fuse: dk,
        blast: Zk
      } = ck;
      (0, Qk.useEffect)((() => {
        if (!dk) return;
        const kk = setInterval((() => {
          Jk(performance.now())
        }), 250);
        return () => {
          clearInterval(kk)
        }
      }), [dk]);
      const [jk, Mk] = (0, Qk.useState)(!1);
      (0, Qk.useEffect)((() => {
        if (null === Zk || void 0 === Zk || !Zk.flash) return;
        Mk(!0);
        const kk = setTimeout((() => {
          Mk(!1)
        }), 2500);
        return () => {
          clearTimeout(kk)
        }
      }), [Zk]);
      const nk = dk ? function(kk, mk) {
        return kk.endsAt <= mk ? 0 : Math.ceil((kk.endsAt - mk) / 1e3)
      }(dk, Hk) : 0;
      return (0, jc.jsxs)(jc.Fragment, {
        children: [nk > 0 && (0, jc.jsx)("div", {
          className: "Baf2RxSiren Baf2BombSiren",
          role: "alert",
          children: hk("buildAFactory2Game:bombCountdown", {
            amount: String(nk),
            radius: String(null !== (mk = null === dk || void 0 === dk ? void 0 : dk.r) && void 0 !== mk ? mk : 0)
          })
        }), jk && (0, jc.jsx)("div", {
          className: "Baf2RxBoom Baf2BombFlash"
        })]
      })
    }));

    function wX(kk) {
      const mk = Math.min(4, Math.max(1, kk / 32));
      return {
        capHeight: Math.min(160, Math.max(40, 5 * kk / 4)),
        capSpread: Math.min(5 * kk / 8, 24 * mk),
        capThick: 6 * mk,
        stemHalfWidth: 3 * mk,
        puffScale: mk
      }
    }
    class EX {
      constructor() {
        this.held = !1
      }
      hold(kk) {
        kk.getCameraFar() < 1e3 && (kk.setCameraFar(1e3), this.held = !0)
      }
      release(kk) {
        this.held && (this.held = !1, kk.setCameraFar(null))
      }
    }
    const YX = 1 / .6,
      OX = [.2, .1, .2],
      KX = [
        ["cannonFire1", 1, .3],
        ["cannonFire2", .8, .25]
      ],
      bX = {
        count: 200,
        fromMs: 0,
        toMs: 2e4,
        life: [8, 10],
        size: [3, 5],
        blend: XH.e.Standard,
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
      tX = {
        count: 280,
        fromMs: 2e3,
        toMs: 2e4,
        life: [10, 12],
        size: [7, 11],
        blend: XH.e.Standard,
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
      BX = {
        count: 100,
        fromMs: 0,
        toMs: 900,
        life: [4, 5.5],
        size: [2, 3.5],
        blend: XH.e.Standard,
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
      NX = {
        texture: jX,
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
        blendMode: XH.e.Add
      };
    class WX {
      constructor(kk) {
        this.store = kk, this.beacon = null, this.beaconBudget = 0, this.streams = [], this.cloud = null, this.shownBlast = null, this.lastMs = 0, this.ringAngle = 0, this.far = new EX, this.timers = []
      }
      onAfterRender(kk, mk) {
        const Gk = performance.now(),
          Qk = 0 === this.lastMs ? 0 : Math.min(Gk - this.lastMs, 250) / 1e3;
        this.lastMs = Gk;
        const {
          fuse: hk,
          blast: ck
        } = this.store.get();
        null !== ck && ck !== this.shownBlast && (this.shownBlast = ck, this.startBlast(kk, mk, ck, Gk));
        const xk = kk.particlesEnabled();
        null !== hk && hk.endsAt > Gk && xk ? this.emitBeacon(kk, hk, Qk, Gk) : this.beaconBudget = 0, null !== this.cloud && (Gk - this.cloud.startMs > 33e3 ? this.disposeCloud(kk) : (this.far.hold(kk), xk && this.emitCloud(kk, Qk, Gk)))
      }
      dispose(kk) {
        var mk;
        null === (mk = this.beacon) || void 0 === mk || mk.dispose(), this.beacon = null, this.disposeCloud(kk);
        for (const Gk of this.timers) clearTimeout(Gk);
        this.timers.length = 0
      }
      emitBeacon(kk, mk, Gk, Qk) {
        const hk = mk.endsAt - Qk < 5e3 ? 350 : 1e3,
          ck = .5 + .5 * Math.sin(2 * Math.PI * Qk / hk);
        if (this.beaconBudget = Math.min(this.beaconBudget + 40 * ck * Gk, 4), this.beaconBudget < 1) return;
        const xk = Math.floor(this.beaconBudget);
        this.beaconBudget -= xk;
        const [Hk, Jk, dk] = mk.at, Zk = [Hk + .5, Jk + 1.1, dk + .5];
        this.beacon ??= kk.createParticles(NX, {
          pos: Zk,
          half: OX
        }), this.beacon.moveTo(Zk), this.beacon.emit(xk)
      }
      startBlast(kk, mk, Gk, Qk) {
        var hk;
        null === (hk = this.beacon) || void 0 === hk || hk.dispose(), this.beacon = null, this.disposeCloud(kk);
        const ck = (0, nH.isMobile)() ? .5 : 1;
        this.streams = [bX, tX, BX].map((kk => {
          const mk = Math.round(kk.count * ck);
          return {
            spec: kk,
            particles: null,
            rate: mk / ((kk.toMs - kk.fromMs) / 1e3),
            budget: 0,
            left: mk
          }
        })), this.cloud = {
          blast: Gk,
          startMs: Qk
        };
        const xk = Math.max(.25, 1 - Gk.distance / (6 * Gk.r)),
          Hk = Gk.distance / 150 * 1e3;
        this.timers.push(setTimeout((() => {
          for (const [Gk, Qk, hk] of KX) zX(kk, mk, Gk, xk * Qk, hk)
        }), Hk))
      }
      emitCloud(kk, mk, Gk) {
        const {
          blast: Qk,
          startMs: hk
        } = this.cloud, ck = Gk - hk, [xk, Hk, Jk] = Qk.at, dk = wX(Qk.r);
        for (const Zk of this.streams) {
          const {
            spec: Gk
          } = Zk;
          if (Zk.left <= 0 || ck < Gk.fromMs) continue;
          Zk.budget += Zk.rate * mk;
          const hk = Math.min(Math.floor(Zk.budget), Zk.left);
          if (hk < 1) continue;
          Zk.budget -= hk, Zk.left -= hk;
          const jk = Zk.particles ??= this.createStream(kk, Gk, Qk);
          if (Gk === bX) {
            const kk = dk.stemHalfWidth;
            jk.moveTo([xk, Hk + 1, Jk], [kk, 1, kk])
          } else if (Gk === tX) {
            const kk = dk.capSpread * Math.min(1, (ck - Gk.fromMs) / 3e3),
              mk = Math.sqrt(Math.random()),
              Qk = 2 * Math.random() * Math.PI,
              hk = Math.cos(Qk) * mk,
              Zk = Math.sin(Qk) * mk,
              Mk = xk + hk * kk,
              nk = Jk + Zk * kk,
              ek = dk.capThick,
              Xk = Hk + dk.capHeight + ek * (1 - mk * mk) * 2;
            jk.setDirections([.7 * hk, .05, .7 * Zk], [hk, .2, Zk]), jk.moveTo([Mk, Xk, nk], [ek, ek, ek])
          } else {
            this.ringAngle += 2.39996;
            const kk = Math.cos(this.ringAngle),
              mk = Math.sin(this.ringAngle);
            jk.setDirections([kk, .05, mk], [kk, .1, mk]), jk.moveTo([xk + 2 * kk, Hk + .5, Jk + 2 * mk], [0, .5, 0])
          }
          jk.emit(hk)
        }
      }
      createStream(kk, mk, Gk) {
        const {
          r: Qk
        } = Gk, hk = Math.max(mk.life[0], Qk / 25), ck = mk === BX ? [.9 * hk, hk] : mk.life, xk = wX(Qk), Hk = mk === BX ? 1 : xk.puffScale, Jk = {
          texture: jX,
          capacity: mk.count + 4,
          minLifeTime: ck[0] / YX,
          maxLifeTime: ck[1] / YX,
          minSize: mk.size[0] * Hk,
          maxSize: mk.size[1] * Hk,
          minEmitPower: 0,
          maxEmitPower: 0,
          emitRate: 0,
          gravity: [0, mk.gravity * YX * YX, 0],
          colorGradients: [{
            timeFraction: 0,
            minColor: mk.from[0],
            maxColor: mk.from[1]
          }, {
            timeFraction: .6,
            minColor: VX(mk.from[0], mk.to[0]),
            maxColor: VX(mk.from[1], mk.to[1])
          }, {
            timeFraction: 1,
            minColor: mk.to[0],
            maxColor: mk.to[1]
          }],
          blendMode: mk.blend
        };
        if (mk === bX) {
          const kk = xk.capHeight / ((ck[0] + ck[1]) / 2);
          Jk.minEmitPower = .9 * kk * YX, Jk.maxEmitPower = 1.05 * kk * YX, Jk.dir1 = [-.1, 1, -.1], Jk.dir2 = [.1, 1, .1]
        } else mk === tX ? (Jk.minEmitPower = 1.2, Jk.maxEmitPower = 2, Jk.dir1 = [-1, .05, -1], Jk.dir2 = [1, .2, 1]) : (Jk.minEmitPower = 39.583333333333336, Jk.maxEmitPower = 41.66666666666667, Jk.dir1 = [1, 0, 0], Jk.dir2 = [1, 0, 0]);
        return kk.createParticles(Jk, {
          pos: Gk.at
        })
      }
      disposeCloud(kk) {
        for (const Gk of this.streams) {
          var mk;
          null === (mk = Gk.particles) || void 0 === mk || mk.dispose()
        }
        this.streams = [], this.cloud = null, this.far.release(kk)
      }
    }

    function VX(kk, mk) {
      return [(kk[0] + mk[0]) / 2, (kk[1] + mk[1]) / 2, (kk[2] + mk[2]) / 2, .75 * kk[3]]
    }

    function zX(kk, mk, Gk, Qk, hk) {
      try {
        kk.playSound(mk, Gk, Qk, hk)
      } catch (ck) {
        console.error(ck)
      }
    }
    const AX = {
        capacity: 720,
        perS: 100
      },
      yX = {
        capacity: 320,
        perS: 44
      };
    class FX {
      constructor() {
        this.zone = null, this.endsAt = 0
      }
      start(kk, mk) {
        this.zone = {
          centre: [...kk.centre],
          r: kk.r,
          band: kk.band ? [kk.band[0], kk.band[1]] : void 0
        }, this.endsAt = mk
      }
      stop() {
        this.zone = null
      }
      oM(kk, mk) {
        const {
          baf2FalloutMs: Gk,
          baf2FalloutAt: Qk,
          baf2FalloutR: hk,
          baf2FalloutY: ck
        } = kk;
        Gk > 0 && Qk && void 0 !== hk ? this.start({
          centre: Qk,
          r: hk,
          band: ck
        }, mk + Gk) : this.stop()
      }
      perS(kk, mk, Gk) {
        const Qk = this.zone;
        if (!Qk) return 0;
        const hk = this.endsAt - kk;
        return hk <= 0 ? (this.zone = null, 0) : Qk.band && (mk[1] < Qk.band[0] || mk[1] > Qk.band[1]) || Math.hypot(mk[0] - Qk.centre[0], mk[2] - Qk.centre[2]) > Qk.r ? 0 : Gk.perS * Math.min(1, hk / 5e3)
      }
    }
    const fX = [5, 7],
      rX = [24, 8, 24],
      sX = .5,
      kU = 1 / .6,
      mU = [{
        rgba: [150, 150, 140, .85],
        share: .7
      }, {
        rgba: [120, 225, 90, .9],
        share: .3
      }];
    class GU {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, nH.isMobile)();
        this.state = new FX, this.tier = void 0, this.systems = null, this.budget = 0, this.lastMs = 0, this.at = [0, 0, 0], this.amounts = [0, 0], this.tier = function(kk) {
          return kk ? yX : AX
        }(kk)
      }
      startFallout(kk, mk) {
        this.state.start(kk, mk)
      }
      stopFallout() {
        this.state.stop()
      }
      oM(kk) {
        this.state.oM(kk, performance.now())
      }
      onAfterRender(kk, mk) {
        var Gk;
        const Qk = performance.now(),
          hk = 0 === this.lastMs ? 0 : Math.min(Qk - this.lastMs, 250) / 1e3;
        this.lastMs = Qk;
        const ck = this.state.perS(Qk, mk, this.tier);
        if (ck <= 0 || !kk.particlesEnabled()) return void(this.budget = 0);
        this.budget = Math.min(this.budget + ck * hk, ck / 4);
        const xk = Math.floor(this.budget);
        if (xk < 1) return;
        this.budget -= xk;
        const Hk = this.at;
        Hk[0] = mk[0], Hk[1] = mk[1] + 12, Hk[2] = mk[2];
        const Jk = null !== (Gk = this.systems) && void 0 !== Gk ? Gk : this.create(kk, Hk),
          dk = this.amounts;
        dk[0] = 0, dk[1] = 0;
        for (let Zk = 0; Zk < xk; Zk++) dk[Math.random() < .3 ? 1 : 0]++;
        for (let Zk = 0; Zk < Jk.length; Zk++) dk[Zk] > 0 && (Jk[Zk].moveTo(Hk, rX), Jk[Zk].emit(dk[Zk]))
      }
      dispose() {
        for (const mk of null !== (kk = this.systems) && void 0 !== kk ? kk : []) {
          var kk;
          mk.dispose()
        }
        this.systems = null, this.state.stop()
      }
      create(kk, mk) {
        return this.systems = mU.map((Gk => {
          let {
            rgba: [Qk, hk, ck, xk],
            share: Hk
          } = Gk;
          const Jk = {
            texture: "square_particle",
            capacity: Math.ceil(this.tier.capacity * Hk),
            minLifeTime: fX[0] / kU,
            maxLifeTime: fX[1] / kU,
            minEmitPower: 1.3333333333333335,
            maxEmitPower: 1.3333333333333335,
            minSize: .16,
            maxSize: .36,
            emitRate: 0,
            gravity: [0, 0, 0],
            dir1: [-.5, -1, -.5],
            dir2: [sX, -1, sX],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Qk, hk, ck, 0]
            }, {
              timeFraction: .15,
              minColor: [Qk, hk, ck, xk]
            }, {
              timeFraction: .8,
              minColor: [Qk, hk, ck, xk]
            }, {
              timeFraction: 1,
              minColor: [Qk, hk, ck, 0]
            }],
            blendMode: XH.e.Standard
          };
          return kk.createParticles(Jk, {
            pos: mk,
            half: rX
          })
        })), this.systems
      }
    }
    const QU = {
      1: [0, 0, 1],
      2: [1, 0, 0],
      3: [0, 0, -1],
      4: [-1, 0, 0]
    };

    function hU(kk) {
      const mk = /\|rot(\d)/.exec(kk);
      return QU[mk ? Number(mk[1]) : 1]
    }
    var cU = Gk(741),
      xU = Gk(65545);
    const HU = new Set(cU.i);

    function JU(kk) {
      if (-2 !== kk.count) return null;
      const mk = rk(kk.item);
      return null !== mk && HU.has(mk) ? mk : null
    }

    function dU(kk) {
      const {
        width: mk,
        height: Gk
      } = (0, xU.c)(kk).hitBoxDimensions;
      return .55 / Math.max(mk, Gk)
    }

    function ZU(kk, mk, Gk) {
      if (!Gk) return !1;
      const Qk = kk[0] + .5 - mk[0],
        hk = kk[1] + .5 - mk[1],
        ck = kk[2] + .5 - mk[2];
      return Qk * Qk + hk * hk + ck * ck <= 576
    }

    function jU(kk, mk) {
      return Math.atan2(kk[0], kk[2]) + Math.PI + mk
    }

    function MU(kk, mk) {
      const Gk = 2 * Math.PI;
      return (kk + Gk * mk / 1e4) % Gk
    }
    class nU {
      constructor(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.labels = kk, this.now = mk, this.farms = new Map, this.unsubscribe = void 0, this.checkedMs = -1 / 0, this.frameMs = NaN, this.unsubscribe = kk.subscribe((() => {
          this.sync()
        }))
      }
      onAfterRender(kk, mk) {
        if (0 === this.farms.size) return;
        const Gk = this.now(),
          Qk = Number.isNaN(this.frameMs) ? 0 : Math.min(Gk - this.frameMs, 100);
        this.frameMs = Gk, Gk - this.checkedMs >= 1e3 && (this.checkedMs = Gk, this.check(kk, mk));
        for (const hk of this.farms.values()) hk.shown && hk.running && null !== hk.model && Qk > 0 && (hk.spin = MU(hk.spin, Qk), hk.model.setPose(hk.feet, jU(hk.front, hk.spin)))
      }
      dispose() {
        this.unsubscribe();
        for (const kk of this.farms.values()) this.drop(kk);
        this.farms.clear()
      }
      sync() {
        const kk = new Set;
        for (const mk of this.labels.list()) {
          const Gk = JU(mk);
          if (null === Gk) continue;
          kk.add(mk.key);
          const Qk = this.farms.get(mk.key);
          if ((null === Qk || void 0 === Qk ? void 0 : Qk.mob) === Gk) continue;
          Qk && this.drop(Qk);
          const [hk, ck, xk] = mk.pos;
          this.farms.set(mk.key, {
            pos: mk.pos,
            feet: [hk + .5, ck + 1, xk + .5],
            mob: Gk,
            model: null,
            shown: !1,
            running: !1,
            front: [0, 0, 1],
            spin: 0
          })
        }
        for (const [mk, Gk] of this.farms) kk.has(mk) || (this.drop(Gk), this.farms.delete(mk));
        this.checkedMs = -1 / 0
      }
      check(kk, mk) {
        for (const Gk of this.farms.values()) {
          const [Qk, hk, ck] = Gk.pos, xk = ge(kk, Gk.pos);
          null !== xk && oG(xk) === Wk && ZU(Gk.pos, mk, "Air" === ge(kk, [Qk, hk + 1, ck])) ? (Gk.running = xk.endsWith("|Running"), Gk.front = hU(xk), null === Gk.model && (Gk.model = kk.createMobModel(Gk.mob, dU(Gk.mob)), null === Gk.model) || (Gk.model.setPose(Gk.feet, jU(Gk.front, Gk.spin)), Gk.shown || (Gk.model.setVisible(!0), Gk.shown = !0))) : (Gk.shown && null !== Gk.model && Gk.model.setVisible(!1), Gk.shown = !1)
        }
      }
      drop(kk) {
        var mk;
        null === (mk = kk.model) || void 0 === mk || mk.dispose(), kk.model = null, kk.shown = !1
      }
    }
    class eU {
      constructor() {
        this.island = null, this.islandSite = null, this.views = [], this.status = null, this.openHeld = null, this.beamsVersion = 0, this.listeners = new Set
      }
      onBeams(kk) {
        var mk;
        this.island = kk.baf2ColIsland, this.islandSite = (mk = kk.baf2ColSite) && 8 === mk.length ? {
          spawnXZ: [mk[0], mk[1]],
          coreXZ: [mk[2], mk[3]],
          minXZ: [mk[4], mk[5]],
          maxXZ: [mk[6], mk[7]]
        } : null, this.views = kk.baf2ColList.map((kk => ({
          entry: jm(kk)
        }))), this.beamsVersion++, this.emit()
      }
      onStatus(kk) {
        this.status = kk, this.emit()
      }
      onOpen(kk) {
        this.openHeld = kk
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
        return this.views.map((kk => kk.entry))
      }
      entryAtRoot(kk) {
        var mk;
        return null === (mk = this.views.find((mk => {
          let {
            entry: Gk
          } = mk;
          return Gk.focus[0] === kk[0] && Gk.focus[1] === kk[1] + 1 && Gk.focus[2] === kk[2]
        }))) || void 0 === mk ? void 0 : mk.entry
      }
      getStatus() {
        return this.status
      }
      version() {
        return this.beamsVersion
      }
      lookLine(kk, mk) {
        return gJ(this.entries(), kk, mk)
      }
      lookSource() {
        return {
          handles: kk => hQ(kk) >= 0 || cQ(kk),
          line: (kk, mk) => this.lookLine(kk, mk),
          version: () => this.beamsVersion
        }
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.island = null, this.views = [], this.status = null, this.openHeld = null
      }
      emit() {
        for (const kk of this.listeners) kk()
      }
    }
    const XU = {
      positions: [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1].map((kk => kk / 2)),
      indices: [0, 4, 8, 12, 16, 20].flatMap((kk => [kk, kk + 1, kk + 2, kk, kk + 2, kk + 3]))
    };

    function UU(kk, mk, Gk, Qk, hk, ck, xk) {
      let Hk = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
      const Jk = Math.cos(Hk),
        dk = Math.sin(Hk),
        Zk = kk.positions.length / 3,
        {
          positions: jk,
          indices: Mk
        } = XU;
      for (let nk = 0; nk < jk.length; nk += 3) {
        const Hk = jk[nk] * hk,
          Zk = jk[nk + 2] * xk;
        kk.positions.push(mk + Hk * Jk + Zk * dk, Gk + jk[nk + 1] * ck, Qk - Hk * dk + Zk * Jk)
      }
      for (const nk of Mk) kk.indices.push(Zk + nk)
    }

    function gU(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      return mk < 1 ? {
        rgb: kk,
        alpha: mk
      } : {
        rgb: kk,
        alpha: 1,
        opaque: !0
      }
    }
    class lU {
      constructor(kk, mk) {
        this.style = kk, this.perSource = mk, this.particles = null, this.sources = [], this.budget = 0, this.cursor = 0
      }
      setSources(kk) {
        this.sources = kk, 0 === kk.length && (this.budget = 0)
      }
      kM(kk, mk, Gk) {
        const Qk = this.sources.length;
        if (0 !== Qk) {
          var hk, ck;
          this.budget = Math.min(this.budget + (hk = Qk, ck = this.perSource, Math.min(hk * ck, uJ) * mk), 2);
          for (let mk = 0; mk < Qk && this.budget >= 1; mk++) {
            const mk = this.sources[this.cursor % Qk];
            this.cursor = (this.cursor + 1) % Qk;
            if (!(Math.max(Math.abs(mk.x - Gk[0]), Math.abs(mk.y - Gk[1]), Math.abs(mk.z - Gk[2])) > 32)) return this.puff(kk, mk), void this.budget--
          }
        }
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.dispose(), this.particles = null, this.sources = []
      }
      puff(kk, mk) {
        let {
          x: Gk,
          y: Qk,
          z: hk,
          h: ck,
          faces: xk
        } = mk;
        const Hk = function(kk, mk, Gk, Qk, hk) {
            const [ck, xk, Hk] = hk[Math.floor(Math.random() * hk.length)], Jk = .04, dk = (kk, mk, Gk) => kk > 0 ? mk + Gk + Jk : kk < 0 ? mk - Jk : mk + .1, Zk = (kk, mk, Gk) => kk > 0 ? mk + Gk + Jk : kk < 0 ? mk - Jk : mk + Gk - .1, jk = [dk(ck, kk, 1), dk(xk, mk, Qk), dk(Hk, Gk, 1)], Mk = [Zk(ck, kk, 1), Zk(xk, mk, Qk), Zk(Hk, Gk, 1)];
            return {
              pos: [(jk[0] + Mk[0]) / 2, (jk[1] + Mk[1]) / 2, (jk[2] + Mk[2]) / 2],
              half: [(Mk[0] - jk[0]) / 2, (Mk[1] - jk[1]) / 2, (Mk[2] - jk[2]) / 2],
              out: [ck, xk, Hk]
            }
          }(Gk, Qk, hk, ck, xk),
          {
            style: Jk
          } = this,
          dk = this.particles ??= kk.createParticles(nX(Jk, Math.ceil(Jk.count * uJ * Jk.life[1]) + 4), Hk);
        dk.moveTo(Hk.pos, Hk.half);
        const [Zk, jk, Mk] = Hk.out, nk = Jk.spread;
        dk.setDirections([Zk - nk, .6 + jk, Mk - nk], [Zk + nk, 1 + jk, Mk + nk]), dk.emit(Jk.count)
      }
    }
    const pU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0]
    ];
    class qU {
      constructor() {
        this.green = new lU(aJ.green, vJ), this.pink = new lU(aJ.pink, SJ), this.colliders = [], this.lastMs = 0
      }
      setSources(kk) {
        this.colliders = kk;
        const mk = [],
          Gk = [];
        for (const Qk of kk) {
          const [kk, hk, ck] = Qk.focus;
          mk.push({
            x: kk,
            y: hk - 1,
            z: ck,
            h: 2,
            faces: pU
          });
          for (let mk = 0; mk < 4; mk++) {
            if (!Qk.live[mk]) continue;
            const [kk, hk, ck] = JQ(Qk.focus, mk, rG.LASER_D), [xk, , Hk] = HQ[mk], Jk = pU.filter((kk => kk[0] !== xk || kk[2] !== Hk || 0 !== kk[1]));
            Gk.push({
              x: kk,
              y: hk,
              z: ck,
              h: 1,
              faces: Jk
            })
          }
        }
        this.green.setSources(mk), this.pink.setSources(Gk)
      }
      onAfterRender(kk) {
        const mk = performance.now(),
          Gk = 0 === this.lastMs ? 0 : Math.min(mk - this.lastMs, 250) / 1e3;
        if (this.lastMs = mk, 0 === this.colliders.length || !kk.particlesEnabled()) return;
        const Qk = kk.getCameraPosition();
        this.green.kM(kk, Gk, Qk), this.pink.kM(kk, Gk, Qk)
      }
      dispose() {
        this.green.dispose(), this.pink.dispose(), this.colliders = []
      }
    }
    const CU = 1.04,
      oU = gU([1, 120 / 255, 220 / 255]),
      RU = gU([1, .25, .25], .35);
    class PU {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.beams = [], this.builtVersion = -1, this.glow = new qU
      }
      onAfterRender(kk) {
        this.store.version() !== this.builtVersion && this.rebuild(kk);
        const mk = performance.now();
        for (const Gk of this.beams) {
          const Qk = 1 + .35 * Math.sin(mk / 700 * Math.PI * 2 + Gk.phase);
          kk.setGameMesh(Gk.mesh, {
            scale: [Gk.alongX ? 1 : Qk, Qk, Gk.alongX ? Qk : 1]
          })
        }
        this.glow.onAfterRender(kk)
      }
      dispose(kk) {
        this.clear(kk), this.glow.dispose(), this.builtVersion = -1
      }
      rebuild(kk) {
        this.clear(kk), this.builtVersion = this.store.version();
        const mk = [];
        for (const {
            entry: Gk
          }
          of this.store.colliders()) Gk.on && Gk.live.some(Boolean) && (this.addBeams(kk, Gk), mk.push(Gk)), Gk.blockers.length > 0 && this.addMarkers(kk, Gk);
        this.glow.setSources(mk)
      }
      addBeams(kk, mk) {
        const [Gk, Qk, hk] = mk.focus, ck = TJ - .25, xk = (.25 + TJ) / 2;
        for (let Hk = 0; Hk < 4; Hk++) {
          if (!mk.live[Hk]) continue;
          const [Jk, , dk] = HQ[Hk], Zk = 0 !== Jk, jk = {
            positions: [],
            indices: []
          };
          UU(jk, 0, 0, 0, Zk ? ck : .2, .2, Zk ? .2 : ck);
          const Mk = [Gk + .5 + Jk * xk, Qk + .5, hk + .5 + dk * xk],
            nk = kk.createGameMesh(jk, oU, Mk);
          this.meshes.push(nk), this.beams.push({
            mesh: nk,
            alongX: Zk,
            phase: Hk * Math.PI / 2
          })
        }
      }
      addMarkers(kk, mk) {
        const Gk = mk.blockers[0],
          Qk = {
            positions: [],
            indices: []
          };
        for (const [hk, ck, xk] of mk.blockers) UU(Qk, hk - Gk[0] + .5, ck - Gk[1] + .5, xk - Gk[2] + .5, CU, CU, CU);
        this.meshes.push(kk.createGameMesh(Qk, RU, Gk))
      }
      clear(kk) {
        for (const mk of this.meshes) kk.disposeGameMesh(mk);
        this.meshes = [], this.beams = []
      }
    }
    const LU = [.56, .83, 1],
      iU = [1, .73, .08],
      IU = [1, .25, .25],
      TU = [.85, .85, .85],
      vU = [.3, .45, .6];

    function SU(kk, mk, Gk, Qk) {
      let hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .9,
        ck = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : .05;
      const xk = hk / 2,
        Hk = hk + ck;
      for (const Jk of [-xk, xk])
        for (const hk of [-xk, xk]) UU(kk, mk, Gk + Jk, Qk + hk, Hk, ck, ck), UU(kk, mk + Jk, Gk, Qk + hk, ck, Hk, ck), UU(kk, mk + Jk, Gk + hk, Qk, ck, ck, Hk)
    }

    function uU(kk) {
      return mk => kk.isBlockInLoadedChunk(mk[0], mk[1], mk[2]) && 0 === kk.getBlockId(mk[0], mk[1], mk[2])
    }

    function DU(kk) {
      return kk.map((kk => {
        let {
          free: mk,
          blocked: Gk,
          gaps: Qk,
          supports: hk
        } = kk;
        return `${mk.join(";")}|${Gk.join(";")}|${Qk.join(";")}|${hk.join(";")}`
      })).join("/")
    }

    function aU(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : .9,
        hk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : .05;
      const ck = mk[0],
        xk = {
          positions: [],
          indices: []
        };
      for (const [Hk, Jk, dk] of mk) SU(xk, Hk - ck[0] + .5, Jk - ck[1] + .5, dk - ck[2] + .5, Qk, hk);
      return kk.createGameMesh(xk, Gk, ck)
    }
    class wU {
      constructor(kk) {
        this.store = kk, this.meshes = [], this.pulses = [], this.shownKey = "", this.lastCheckMs = -1 / 0
      }
      onAfterRender(kk, mk, Gk) {
        var Qk;
        const hk = null === (Qk = kk.zK(mk)) || void 0 === Qk ? void 0 : Qk.name;
        if (hk !== kQ && hk !== sG) return void("" !== this.shownKey && this.show(kk, "", []));
        const ck = performance.now();
        if (ck - this.lastCheckMs >= 200 && (this.lastCheckMs = ck, hk === kQ ? this.check(kk, Gk) : this.preview(kk, Gk)), this.pulses.length > 0) {
          const mk = 1 + .12 * Math.sin(ck / 1e3 * 1.25 * Math.PI * 2),
            Gk = [mk, mk, mk];
          for (const Qk of this.pulses) kk.setGameMesh(Qk, {
            scale: Gk
          })
        }
      }
      dispose(kk) {
        this.clear(kk), this.shownKey = ""
      }
      check(kk, mk) {
        const Gk = uU(kk),
          Qk = [];
        for (const {
            entry: ck
          }
          of this.store.colliders()) {
          ck.focus.every(((kk, Gk) => Math.abs(kk + .5 - mk[Gk]) <= rG.GHOST_REACH)) && Qk.push(IJ(ck, Gk))
        }
        const hk = DU(Qk);
        hk !== this.shownKey && this.show(kk, hk, Qk)
      }
      preview(kk, mk) {
        const Gk = kk.getTargetedBlock(),
          Qk = Gk ? [Gk.iD[0], Gk.iD[1], Gk.iD[2]] : null,
          hk = null !== Qk && Qk.every(((kk, Gk) => Math.abs(kk + .5 - mk[Gk]) <= 8)),
          ck = this.store.site(),
          xk = hk && ck ? function(kk, mk, Gk) {
            const Qk = xQ(kk);
            if (!Qk.every(mk)) return null;
            const hk = jQ(kk, Gk);
            return {
              column: Qk,
              spots: IJ({
                focus: Qk[1],
                lasers: [!1, !1, !1, !1],
                open: hk,
                live: [!1, !1, !1, !1],
                on: !1,
                state: "noLasers",
                blockers: []
              }, mk),
              fits: hk.filter(Boolean).length >= rG.MIN_SPOTS
            }
          }(Qk, uU(kk), ck) : null,
          Hk = xk ? [xk.spots] : [],
          Jk = xk ? `preview ${Qk.join(",")}|${xk.fits}|${DU(Hk)}` : "";
        var dk, Zk;
        Jk !== this.shownKey && this.show(kk, Jk, Hk, null !== (dk = null === xk || void 0 === xk ? void 0 : xk.column) && void 0 !== dk ? dk : [], null === (Zk = null === xk || void 0 === xk ? void 0 : xk.fits) || void 0 === Zk || Zk)
      }
      show(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
          hk = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        this.clear(kk), this.shownKey = mk, Qk.length > 0 && this.meshes.push(aU(kk, Qk, gU(hk ? TU : IU)));
        for (const {
            free: ck,
            blocked: xk,
            gaps: Hk,
            supports: Jk
          }
          of Gk) {
          for (const [mk, Gk, Qk] of ck) {
            const hk = {
              positions: [],
              indices: []
            };
            SU(hk, 0, 0, 0);
            const ck = kk.createGameMesh(hk, gU(LU), [mk + .5, Gk + .5, Qk + .5]);
            this.meshes.push(ck), this.pulses.push(ck)
          }
          xk.length > 0 && this.meshes.push(aU(kk, xk, gU(iU))), Hk.length > 0 && this.meshes.push(aU(kk, Hk, gU(IU), 1.06, .07)), Jk.length > 0 && this.meshes.push(aU(kk, Jk, gU(vU)))
        }
      }
      clear(kk) {
        for (const mk of this.meshes) kk.disposeGameMesh(mk);
        this.meshes = [], this.pulses = []
      }
    }
    class EU {
      constructor() {
        this.stored = new Map, this.held = new Map, this.pending = [], this.order = [], this.recents = [], this.seq = 0, this.silos = 0, this.readOnly = !0, this.pocket = !1, this.listeners = new Set, this.version = 0
      }
      apply(kk) {
        if (!kk.baf2TermOpen) return !1;
        kk.baf2TermReset && (this.stored.clear(), this.pending = []);
        for (const [mk, Gk] of kk.baf2TermItems) Gk > 0 ? this.stored.set(mk, Gk) : this.stored.delete(mk);
        if (kk.baf2TermHeld && (this.held = new Map(kk.baf2TermHeld)), this.pending = this.pending.filter((mk => mk.seq > kk.baf2TermAcked)), this.silos = kk.baf2TermSilos, this.readOnly = kk.baf2TermReadOnly, this.pocket = !0 === kk.baf2TermPocket, kk.baf2TermReset) this.resort();
        else {
          const kk = new Set(this.order);
          for (const mk of this.stored.keys()) kk.has(mk) || this.order.push(mk)
        }
        return this.changed(), !0
      }
      resort() {
        this.order = [...this.stored.keys()].sort(((kk, mk) => this.amount(mk) - this.amount(kk) || kk.localeCompare(mk))), this.changed()
      }
      take(kk, mk) {
        const Gk = Jm(kk, this.amount(mk));
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: mk,
          amount: Gk,
          put: !1
        }), this.recents = [mk, ...this.recents.filter((kk => kk !== mk))].slice(0, 6), this.changed(), {
          baf2TerminalAction: "takeOut",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: mk
        }
      }
      put(kk, mk) {
        return this.seq++, this.pending.push({
          seq: this.seq,
          item: mk,
          amount: Jm(kk, this.heldAmount(mk)),
          put: !0
        }), this.changed(), {
          baf2TerminalAction: "put",
          baf2TerminalSeq: this.seq,
          baf2TerminalTake: kk,
          baf2TerminalItem: mk
        }
      }
      putAll() {
        this.seq++;
        for (const kk of this.heldItems()) this.pending.push({
          seq: this.seq,
          item: kk,
          amount: this.heldAmount(kk),
          put: !0
        });
        return this.changed(), {
          baf2TerminalAction: "putAll",
          baf2TerminalSeq: this.seq
        }
      }
      amount(kk) {
        var mk;
        let Gk = null !== (mk = this.stored.get(kk)) && void 0 !== mk ? mk : 0;
        for (const Qk of this.pending) Qk.item === kk && (Gk += Qk.put ? Qk.amount : -Qk.amount);
        return Math.max(0, Gk)
      }
      heldAmount(kk) {
        var mk;
        let Gk = null !== (mk = this.held.get(kk)) && void 0 !== mk ? mk : 0;
        for (const Qk of this.pending) Qk.put && Qk.item === kk && (Gk -= Qk.amount);
        return Math.max(0, Gk)
      }
      heldItems() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return this.order.filter((mk => mk === kk || this.heldAmount(mk) > 0))
      }
      items() {
        return this.order.filter((kk => this.amount(kk) > 0))
      }
      recent() {
        return this.recents.filter((kk => this.amount(kk) > 0))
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
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      changed() {
        this.version++;
        for (const kk of this.listeners) kk()
      }
    }
    var YU = Gk(65548);
    const OU = {
      isBlock: kk => void 0 !== Tk.g[kk],
      harvestType: kk => {
        var mk;
        return null === (mk = Tk.g[kk]) || void 0 === mk ? void 0 : mk.harvestType
      },
      harvestLevel: kk => {
        var mk;
        return null === (mk = Tk.g[kk]) || void 0 === mk ? void 0 : mk.harvestLevel
      },
      dropsNothing: kk => {
        var mk;
        return null === (null === (mk = Tk.g[kk]) || void 0 === mk ? void 0 : mk.drops)
      },
      displayName: kk => {
        var mk;
        return null === (mk = ux.f[kk]) || void 0 === mk ? void 0 : mk.displayName
      },
      description: kk => {
        var mk;
        return null === (mk = ux.f[kk]) || void 0 === mk ? void 0 : mk.description
      },
      harvests: kk => {
        var mk;
        return null === (mk = ux.f[kk]) || void 0 === mk ? void 0 : mk.harvests
      },
      level: kk => {
        var mk;
        return null === (mk = ux.f[kk]) || void 0 === mk ? void 0 : mk.level
      }
    };

    function KU(kk, mk, Gk) {
      return function(kk, mk, Gk, Qk) {
        var hk, ck;
        const xk = mk.split("|")[0],
          Hk = kk.isBlock(mk) ? mk : kk.isBlock(xk) ? xk : null;
        if (null === Hk || "rock" !== kk.harvestType(Hk) || kk.dropsNothing(Hk) && !IQ.has(xk)) return null;
        const Jk = Gk && "rock" === kk.harvests(Gk) ? null !== (hk = kk.level(Gk)) && void 0 !== hk ? hk : 0 : null,
          dk = null !== (ck = null !== Qk && void 0 !== Qk ? Qk : kk.harvestLevel(Hk)) && void 0 !== ck ? ck : 0;
        return (null !== Jk ? dk <= Jk : 0 === kk.harvestLevel(Hk)) ? null : lQ(kk, dk)
      }(OU, kk, mk, Gk)
    }

    function bU(kk, mk) {
      return function(kk, mk, Gk) {
        if (mk === gQ[0]) return [(0, Nk.Vc)({
          translationKey: "buildAFactory2Game:toolNeededAny"
        }, Nk.t.whiteUiText)];
        const Qk = Gk.split("|")[0],
          hk = kk.isBlock(Qk) ? kk.displayName(Qk) : void 0,
          ck = "string" === typeof hk ? hk : hk && "translationKey" in hk ? `$t(${hk.translationKey})` : Qk;
        return [(0, Nk.Vc)({
          translationKey: "buildAFactory2Game:toolNeeded",
          params: {
            block: ck
          }
        }, Nk.t.whiteUiText), (0, Nk.Vc)({
          translationKey: `item:${(0,Nk.dd)(mk)}`
        }, Nk.t.yellowUiText)]
      }(OU, kk, mk)
    }
    const tU = "buildAFactory2Game:";
    const BU = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function NU(kk) {
      return kk.endsWith(" Ore")
    }
    const WU = {
        mode: null,
        detail: null,
        next: null,
        nextState: null
      },
      VU = [],
      zU = {
        info: null,
        visible: !1,
        tool: null,
        live: null,
        wrench: WU,
        plan: null,
        atomic: VU
      },
      AU = "buildAFactory2Game:",
      yU = new Set(["Splitter", "Sorting Gate"]),
      FU = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1]
      ];
    class fU {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => null,
          Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => null;
        this.live = kk, this.planAt = mk, this.tierOf = Gk, this.vH = 0, this.missesMaker = !1, this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.afloatByRoot = new Map, this.besideMakerById = new Map, this.held = null, this.express = !1, this.crouching = !1, this.tier = null, this.snapshot = zU, this.rowsByKey = new Map, this.byRootId = new Map, this.listeners = new Set, this.livePos = [NaN, NaN, NaN], this.liveVersion = -1, this.targetsLive = !1, this.planPos = "", this.planMs = -1 / 0, this.plan = null
      }
      onAfterRender(kk, mk, Gk) {
        var Qk, hk, ck;
        let xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
        const Hk = null !== (Qk = null === (hk = kk.zK(mk)) || void 0 === hk ? void 0 : hk.name) && void 0 !== Qk ? Qk : null,
          Jk = kk.isPlayerCrouching(mk),
          dk = 0 === Gk ? null : this.resolve(kk, Gk),
          Zk = null !== dk && null !== xk && yU.has(dk.rootName) && function(kk, mk) {
            return FU.some((Gk => {
              let [Qk, hk] = Gk;
              const ck = kk.getBlockId(mk[0] + Qk, mk[1], mk[2] + hk);
              return 0 !== ck && "Express Belt" === kk.getMetaInfo(ck).rootName
            }))
          }(kk, xk),
          jk = this.updatePlan(0 === Gk ? null : xk),
          Mk = this.tierOf(),
          nk = null === xk ? null : (0, YU.i)(Gk),
          ek = null !== nk && null !== xk && (0, YU.j)(function(kk) {
            return (mk, Gk, Qk) => kk.getBlockId(mk, Gk, Qk)
          }(kk), xk[0], xk[1], xk[2], nk),
          Xk = this.readAfloat(kk, Gk, xk);
        if (Gk === this.vH && ek === this.missesMaker && Xk === this.afloat && Hk === this.held && Jk === this.crouching && Zk === this.express && Mk === this.tier && !jk && (!this.targetsLive || !this.liveMoved(xk))) return;
        this.vH = Gk, this.missesMaker = ek, this.afloat = Xk, this.held = Hk, this.crouching = Jk, this.express = Zk;
        const Uk = Zk && dk ? function(kk) {
          if (null === kk.info) return null;
          return kk.express ??= {
            ...kk.info,
            detail: `${AU}lookKeepsUpExpress`,
            detailItem: null
          }, kk.express
        }(dk) : null !== dk && ek && null !== nk ? this.besideMaker(dk, Gk, nk) : null !== dk && Xk ? this.hanging(dk) : null !== (ck = null === dk || void 0 === dk ? void 0 : dk.info) && void 0 !== ck ? ck : null;
        this.tier = Mk;
        const gk = dk && Uk ? function(kk, mk) {
          var Gk, Qk;
          const hk = Tk.g[kk];
          if (!kk.endsWith(" Ore") || "rock" !== (null === hk || void 0 === hk ? void 0 : hk.harvestType) || 0 === hk.harvestLevel) return null;
          const ck = null !== (Gk = hk.harvestLevel) && void 0 !== Gk ? Gk : 0,
            xk = mk ? ux.f[mk] : void 0;
          if ("rock" === (null === xk || void 0 === xk ? void 0 : xk.harvests) && (null !== (Qk = xk.level) && void 0 !== Qk ? Qk : 0) >= ck) return null;
          const Hk = (Jk = ck, lQ(OU, Jk));
          var Jk;
          if (null === Hk) return null;
          const dk = (0, Wh.d)(Hk),
            Zk = /^[AEIOU]/.test(Hk) ? "An" : "";
          if ("rock" === (null === xk || void 0 === xk ? void 0 : xk.harvests) && mk) return {
            key: `${AU}lookToolTooWeak${Zk}`,
            held: (0, Wh.d)(mk),
            needed: dk
          };
          return {
            key: Hk === gQ[0] ? `${AU}lookNeedAnyPickaxe` : `${AU}lookNeedPickaxe${Zk}`,
            held: null,
            needed: dk
          }
        }(dk.rootName, Hk) : null;
        this.targetsLive = !0 === (null === dk || void 0 === dk ? void 0 : dk.live) && null !== xk;
        let lk = null;
        this.targetsLive && dk && xk && this.live && (this.livePos[0] = xk[0], this.livePos[1] = xk[1], this.livePos[2] = xk[2], this.liveVersion = this.live.version(), lk = this.live.line(dk.rootName, xk));
        const pk = null === Uk ? WU : function(kk, mk, Gk) {
            const Qk = function(kk, mk, Gk) {
              const Qk = PG(kk);
              if (null === Qk) return null;
              const hk = `${tU}lookPortMode_${Qk}`,
                ck = SQ(mk);
              if (ck && Gk) return {
                mode: null,
                detail: hk,
                next: `${tU}lookWrenchPickUp`,
                nextState: null
              };
              const xk = LG(kk),
                Hk = null === xk ? null : PG(xk);
              return null === Hk ? {
                mode: null,
                detail: hk,
                next: null,
                nextState: null
              } : {
                mode: null,
                detail: hk,
                next: ck ? `${tU}lookWrenchNext` : `${tU}lookPortWrench`,
                nextState: `${tU}lookPortState_${Hk}`
              }
            }(kk, mk, Gk);
            if (null !== Qk) return Qk;
            const hk = VQ(kk, mk, Gk);
            return null === hk.mode && null === hk.next ? WU : hk
          }(kk.blockIdToBlockName(Gk), Hk, Jk),
          qk = this.plan,
          Ck = dk && Uk ? this.rowsOf(dk.rootName, Mk) : VU,
          Rk = this.snapshot;
        if (!(null === Uk ? !Rk.visible : Rk.visible && Uk === Rk.info && (Pk = gk, Lk = Rk.tool, Pk === Lk || null !== Pk && null !== Lk && Pk.key === Lk.key && Pk.held === Lk.held && Pk.needed === Lk.needed) && function(kk, mk) {
            return kk === mk || null !== kk && null !== mk && kk.key === mk.key && JSON.stringify([kk.params, kk.keys]) === JSON.stringify([mk.params, mk.keys])
          }(lk, Rk.live) && function(kk, mk) {
            return kk.mode === mk.mode && kk.detail === mk.detail && kk.next === mk.next && kk.nextState === mk.nextState
          }(pk, Rk.wrench) && Te(qk, Rk.plan) && Ck === Rk.atomic)) {
          var Pk, Lk;
          this.snapshot = null === Uk ? {
            ...Rk,
            visible: !1
          } : {
            info: Uk,
            visible: !0,
            tool: gk,
            live: lk,
            wrench: pk,
            plan: qk,
            atomic: Ck
          };
          for (const kk of this.listeners) kk()
        }
      }
      get() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.listeners.clear(), this.byRootId.clear(), this.besideMakerById.clear(), this.missesMaker = !1, this.afloatByRoot.clear(), this.afloat = !1, this.afloatKey = "", this.afloatAt = -1 / 0, this.rowsByKey.clear(), this.snapshot = zU, this.vH = 0, this.held = null, this.express = !1, this.crouching = !1, this.targetsLive = !1, this.plan = null, this.planPos = ""
      }
      readAfloat(kk, mk, Gk) {
        if (null === Gk || 0 === mk || !Hk() || !NU(this.resolve(kk, mk).rootName)) return !1;
        const Qk = `${Gk[0]},${Gk[1]},${Gk[2]},${mk}`,
          hk = performance.now();
        return Qk === this.afloatKey && hk - this.afloatAt < rU ? this.afloat : (this.afloatKey = Qk, this.afloatAt = hk, function(kk, mk) {
          for (const [Gk, Qk, hk] of BU) {
            const ck = mk(kk[0] + Gk, kk[1] + Qk, kk[2] + hk);
            if (void 0 === ck || null !== ck && !NU(ck)) return !1
          }
          return !0
        }(Gk, ((mk, Gk, Qk) => function(kk, mk, Gk, Qk) {
          if (!kk.isBlockInLoadedChunk(mk, Gk, Qk)) return;
          const hk = kk.getBlockId(mk, Gk, Qk);
          return 0 === hk ? null : kk.getMetaInfo(hk).rootName
        }(kk, mk, Gk, Qk))))
      }
      liveMoved(kk) {
        var mk;
        const {
          livePos: Gk
        } = this;
        return null === kk || kk[0] !== Gk[0] || kk[1] !== Gk[1] || kk[2] !== Gk[2] || (null === (mk = this.live) || void 0 === mk ? void 0 : mk.version()) !== this.liveVersion
      }
      updatePlan(kk) {
        const mk = null === kk ? "" : kk.join(","),
          Gk = performance.now();
        if (mk === this.planPos && Gk - this.planMs < 250) return !1;
        this.planPos = mk, this.planMs = Gk;
        const Qk = null === kk ? null : this.planAt([kk[0], kk[1], kk[2]]),
          hk = !Te(Qk, this.plan);
        return this.plan = Qk, hk
      }
      besideMaker(kk, mk, Gk) {
        let {
          info: Qk
        } = kk;
        if (null === Qk) return null;
        let hk = this.besideMakerById.get(mk);
        if (void 0 === hk) {
          const kk = "cryo" === Gk ? "lookPipeMixerSide" : "lookPipeCondenserSide";
          hk = {
            ...Qk,
            detail: `${AU}${kk}`,
            detailItem: null
          }, this.besideMakerById.set(mk, hk)
        }
        return hk
      }
      hanging(kk) {
        let {
          info: mk,
          rootName: Gk
        } = kk;
        if (null === mk) return null;
        let Qk = this.afloatByRoot.get(Gk);
        return void 0 === Qk && (Qk = {
          ...mk,
          detail: `${AU}lookOreAfloat`,
          detailItem: null
        }, this.afloatByRoot.set(Gk, Qk)), Qk
      }
      rowsOf(kk, mk) {
        if (null === mk) return VU;
        const Gk = `${kk}|${mk}`;
        let Qk = this.rowsByKey.get(Gk);
        if (void 0 === Qk) {
          const hk = function(kk, mk) {
            var Gk;
            if (!(kk in Pm)) return [];
            const Qk = null !== (Gk = Lm[kk]) && void 0 !== Gk ? Gk : [],
              hk = new Map;
            for (const xk of Ic(kk, mk))
              if ((Qk.includes(xk) || ic(xk.output) && Pc(xk.output) > hm(kk)) && Pc(xk.output) <= mk) {
                var ck;
                const kk = null !== (ck = hk.get(xk.output)) && void 0 !== ck ? ck : [];
                kk.push(xk.input), hk.set(xk.output, kk)
              } return vc([...hk], (kk => {
              let [mk] = kk;
              return -Pc(mk)
            })).map((kk => {
              let [mk, Gk] = kk;
              return {
                output: mk,
                inputs: Gk
              }
            }))
          }(kk, mk);
          Qk = hk.length > 0 ? hk : VU, this.rowsByKey.set(Gk, Qk)
        }
        return Qk
      }
      resolve(kk, mk) {
        const {
          rootId: Gk,
          rootName: Qk
        } = kk.getMetaInfo(mk), hk = (0, xG.n)(Qk) ? mk : Gk;
        let ck = this.byRootId.get(hk);
        const xk = Hk();
        if (void 0 === ck || ck.nuclear !== xk) {
          var Jk;
          const Gk = function(kk) {
            return LQ(OU, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk)
          }(Qk, kk.blockIdToBlockName(mk));
          ck = {
            info: Gk,
            rootName: Qk,
            live: null !== Gk && !0 === (null === (Jk = this.live) || void 0 === Jk ? void 0 : Jk.handles(Qk)),
            nuclear: xk
          }, this.byRootId.set(hk, ck)
        }
        return ck
      }
    }
    const rU = 500;
    var sU = Gk(13034);
    const kg = (0, Qk.memo)((function(kk) {
        var mk, Gk;
        let {
          store: hk
        } = kk;
        const {
          t: ck
        } = (0, Xh.F)(), [xk, Hk] = (0, Qk.useState)(null), {
          top: Jk
        } = (0, sU.O)(xk), [dk, Zk] = (0, Qk.useState)((() => hk.get()));
        (0, Qk.useEffect)((() => (Zk(hk.get()), hk.subscribe((() => {
          Zk(hk.get())
        })))), [hk]);
        const jk = null !== dk.info;
        (0, Qk.useEffect)((() => {
          if (null === Jk || !jk) return;
          const kk = document.documentElement;
          return kk.style.setProperty("--baf2-look-target-top", `${Jk}px`), () => {
            kk.style.removeProperty("--baf2-look-target-top")
          }
        }), [Jk, jk]);
        const {
          isTouchScreen: Mk
        } = (0, xh.o)(["isTouchScreen"]), nk = (0, Jh.j)().length > 0, {
          info: ek,
          tool: Xk,
          live: Uk,
          wrench: gk,
          atomic: lk
        } = dk, pk = dk.visible && !nk;
        if (null === ek) return null;
        const qk = null !== gk.detail ? ck(gk.detail) : null !== (mk = dk.plan) && void 0 !== mk && mk.ctrl ? ck("buildAFactory2Game:lookPlanCtrl") : null !== ek.detail ? ck(ek.detail, null === ek.detailItem ? void 0 : {
          item: ck(ek.detailItem)
        }) : null;
        return (0, jc.jsxs)("div", {
          ref: Hk,
          className: jh()("Baf2LookTarget", {
            Visible: pk
          }),
          style: null === Jk ? void 0 : {
            top: Jk
          },
          "aria-hidden": !pk,
          children: [(0, jc.jsx)("div", {
            className: "Baf2LookTargetName SmallTextBold",
            children: ck(ek.name)
          }), null !== dk.plan && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ck(dk.plan.key, {
              kind: ck(dk.plan.kindKey),
              w: String(dk.plan.w),
              h: String(dk.plan.h),
              d: String(dk.plan.d),
              count: String(dk.plan.count)
            })
          }), void 0 !== (null === (Gk = dk.plan) || void 0 === Gk ? void 0 : Gk.why) && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ck(dk.plan.why)
          }), null !== gk.mode && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ck(gk.mode)
          }), null !== Xk ? (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail Warning",
            children: ck(Xk.key, {
              item: ck(Xk.needed),
              held: null === Xk.held ? "" : ck(Xk.held)
            })
          }) : null !== Uk ? (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ck(Uk.key, wJ(ck, Uk))
          }) : null !== qk && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: qk
          }), lk.length > 0 && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ck("buildAFactory2Game:lookAtomicRecipes", {
              list: lk.map((kk => {
                let {
                  output: mk,
                  inputs: Gk
                } = kk;
                const Qk = Gk.length > 1 ? ` ${ck("buildAFactory2Game:recipeMore",{count:String(Gk.length-1)})}` : "";
                return `${ck((0,Wh.d)(Gk[0]))}${Qk} \u2192 ${ck((0,Wh.d)(mk))}`
              })).join(", ")
            })
          }), null !== gk.next && (0, jc.jsx)("div", {
            className: "Baf2LookTargetDetail",
            children: ck(gk.next, {
              state: null === gk.nextState ? "" : ck(gk.nextState),
              use: ck(Mk ? "buildAFactory2Game:lookUse_touch" : "buildAFactory2Game:lookUse_mouse")
            })
          })]
        })
      })),
      mg = [],
      Gg = [
        [0, -1, 0]
      ];

    function Qg(kk) {
      const mk = [kk];
      for (let Gk = 1; Gk <= 4; Gk++) Gk > 1 && mk.push(`${kk}|meta|rot${Gk}`), mk.push(`${kk}|meta|rot${Gk}|Running`);
      return mk
    }

    function hg(kk, mk) {
      return [Math.floor(kk[0] / mk), Math.floor(kk[1] / mk), Math.floor(kk[2] / mk)]
    }

    function cg(kk, mk, Gk) {
      return `${kk},${mk},${Gk}`
    }

    function xg(kk) {
      const mk = kk.split("|")[0];
      if (!mG(mk)) return mg;
      const Gk = Pm[mk];
      if (zm(Gk)) return Gg;
      const Qk = hU(kk);
      return Am(Gk) ? [
        [-Qk[0], -Qk[1], -Qk[2]]
      ] : Mh(Gk) ? function(kk, mk) {
        const Gk = kk[0] - 2 * mk[0],
          Qk = kk[2] - 2 * mk[2],
          hk = [];
        for (let ck = -1; ck <= 1; ck++)
          for (let mk = -1; mk <= 1; mk++) hk.push([Gk + ck, kk[1], Qk + mk]);
        return hk
      }([0, 0, 0], Qk) : mg
    }
    const Hg = [.5, .5, .5],
      Jg = [.2, .8, .3],
      dg = [.45, 1, .5];
    class Zg {
      constructor() {
        this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
      }
      index(kk) {
        this.indexed = !0;
        for (const mk of lm)
          for (const Gk of Qg(mk)) {
            const mk = kk.blockNameToBlockId(Gk, !0),
              Qk = xg(Gk);
            null !== mk && Qk.length > 0 && (this.offsetsList.push(Qk), this.offsetsIndexById[mk] = this.offsetsList.length)
          }
      }
      onAfterRender(kk, mk) {
        this.indexed || this.index(kk);
        const Gk = performance.now();
        if (Gk - this.lastCheckMs < 100) return;
        this.lastCheckMs = Gk, this.checks++;
        const Qk = sn.f.Nj,
          [hk, ck, xk] = hg(mk, Qk);
        let Hk = !1;
        const Jk = [];
        let dk = 0;
        for (let Zk = hk - 2; Zk <= hk + 2; Zk++)
          for (let mk = ck - 1; mk <= ck + 1; mk++)
            for (let hk = xk - 2; hk <= xk + 2; hk++) {
              const ck = dk++,
                xk = cg(Zk, mk, hk),
                jk = kk.getChunkVersion(Zk, mk, hk);
              let Mk = this.chunks.get(xk);
              null !== jk ? (Mk || (Mk = {
                checkedVersion: -1,
                scannedVersion: -1,
                scannedAt: -1 / 0,
                machines: [],
                cellChunks: [],
                seenAt: 0
              }, this.chunks.set(xk, Mk)), Mk.seenAt = this.checks, Mk.checkedVersion !== jk && (Mk.checkedVersion = jk, Hk = !0), Mk.scannedVersion !== jk && Gk - Mk.scannedAt >= 500 && Jk.push({
                slot: ck,
                entry: Mk,
                origin: [Zk * Qk, mk * Qk, hk * Qk]
              })) : (Hk ||= void 0 !== Mk, this.chunks.delete(xk))
            }
        this.scanDue(kk, Jk) && (Hk = !0);
        for (const [Zk, jk] of this.chunks) jk.seenAt !== this.checks && (Hk ||= jk.machines.length > 0, this.chunks.delete(Zk));
        for (const Zk of this.chunks.values())
          for (const [mk, Gk, Qk] of Zk.cellChunks)(Math.abs(mk - hk) > 2 || Math.abs(Gk - ck) > 1 || Math.abs(Qk - xk) > 2) && this.watchCellChunk(kk, mk, Gk, Qk) && (Hk = !0);
        for (const [Zk, jk] of this.cellChunks) jk.seenAt !== this.checks && this.cellChunks.delete(Zk);
        Hk && this.refresh(kk)
      }
      dispose(kk) {
        this.clearMeshes(kk), this.chunks.clear(), this.cellChunks.clear(), this.shownKey = ""
      }
      scanDue(kk, mk) {
        const Gk = Math.max(mk.findIndex((kk => {
          let {
            slot: mk
          } = kk;
          return mk >= this.scanFrom
        })), 0);
        let Qk = 96;
        for (let hk = 0; hk < mk.length; hk++) {
          const {
            slot: ck,
            entry: xk,
            origin: Hk
          } = mk[(Gk + hk) % mk.length];
          if (Qk -= this.scan(kk, xk, Hk), Qk <= 0) {
            this.scanFrom = ck + 1;
            break
          }
        }
        return mk.length > 0
      }
      scan(kk, mk, Gk) {
        let [Qk, hk, ck] = Gk;
        const xk = sn.f.Nj,
          Hk = this.hits;
        Hk.length = 0;
        const Jk = kk.scanBlocks(Qk, hk, ck, Qk + xk, hk + xk, ck + xk, this.offsetsIndexById, Hk),
          dk = [];
        for (let Zk = 0; Zk < Hk.length; Zk += 4) dk.push({
          pos: [Hk[Zk], Hk[Zk + 1], Hk[Zk + 2]],
          offsets: this.offsetsList[this.offsetsIndexById[Hk[Zk + 3]] - 1]
        });
        return mk.machines = dk, mk.cellChunks = function(kk, mk) {
          const Gk = new Set,
            Qk = [];
          for (const {
              pos: hk,
              offsets: ck
            }
            of kk)
            for (const [kk, xk, Hk] of ck) {
              const ck = hg([hk[0] + kk, hk[1] + xk, hk[2] + Hk], mk),
                Jk = cg(...ck);
              Gk.has(Jk) || (Gk.add(Jk), Qk.push(ck))
            }
          return Qk
        }(dk, xk), mk.scannedVersion = mk.checkedVersion, mk.scannedAt = performance.now(), Math.max(Jk, 1)
      }
      watchCellChunk(kk, mk, Gk, Qk) {
        const hk = cg(mk, Gk, Qk),
          ck = kk.getChunkVersion(mk, Gk, Qk),
          xk = this.cellChunks.get(hk);
        return null === ck ? this.cellChunks.delete(hk) : (null === xk || void 0 === xk ? void 0 : xk.version) === ck ? (xk.seenAt = this.checks, !1) : (this.cellChunks.set(hk, {
          version: ck,
          seenAt: this.checks
        }), !0)
      }
      refresh(kk) {
        const mk = function(kk, mk) {
            const Gk = new Set,
              Qk = [];
            for (const {
                pos: hk,
                offsets: ck
              }
              of kk)
              for (const [kk, xk, Hk] of ck) {
                const ck = hk[0] + kk,
                  Jk = hk[1] + xk,
                  dk = hk[2] + Hk,
                  Zk = `${ck},${Jk},${dk}`;
                Gk.has(Zk) || (Gk.add(Zk), mk(ck, Jk, dk) && Qk.push([ck, Jk, dk]))
              }
            return Qk
          }([...this.chunks.values()].flatMap((kk => kk.machines)), ((mk, Gk, Qk) => kk.isBlockInLoadedChunk(mk, Gk, Qk) && 0 === kk.getBlockId(mk, Gk, Qk))),
          Gk = mk.join(";");
        Gk !== this.shownKey && (this.shownKey = Gk, this.clearMeshes(kk), mk.length > 0 && (this.meshes = [this.build(kk, mk, !1), this.build(kk, mk, !0)]))
      }
      build(kk, mk, Gk) {
        const Qk = mk[0],
          hk = [],
          ck = [];
        for (const [xk, Hk, Jk] of mk)(0, ke.h)(hk, ck, [xk - Qk[0] + .5, Hk - Qk[1] + .5, Jk - Qk[2] + .5], Hg, Gk);
        return kk.createGameMesh({
          positions: hk,
          indices: ck
        }, {
          rgb: Gk ? dg : Jg,
          alpha: .4
        }, Qk)
      }
      clearMeshes(kk) {
        for (const mk of this.meshes) kk.disposeGameMesh(mk);
        this.meshes = []
      }
    }
    const jg = 1 / .6,
      Mg = 200,
      ng = {
        colours: [
          [127, 233, 255],
          [180, 140, 255]
        ],
        life: [.12, .22],
        size: [.12, .2],
        perBlock: 3
      },
      eg = {
        colours: [
          [120, 255, 150],
          [200, 255, 120]
        ],
        life: [.3, .5],
        size: [.25, .4],
        perBlock: 6
      },
      Xg = 2 * Math.PI / 3;
    class Ug {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ng;
        this.style = kk, this.particles = null, this.points = new Float32Array(800), this.budget = Mg, this.lastMs = 0
      }
      static blade() {
        return new Ug(eg)
      }
      oM(kk, mk) {
        const Gk = Math.min(mk.arcStruck, mk.arcPoints.length);
        this.draw(kk, [mk.arcFrom, ...mk.arcPoints], mk.arcPoints.slice(0, Gk))
      }
      onBlade(kk, mk) {
        const [Gk, Qk, hk] = mk.bladeCentre, [ck, xk] = mk.bladeFacing, Hk = Gk - 1.5 * ck, Jk = hk - 1.5 * xk, dk = Math.atan2(xk, ck), Zk = [];
        for (let jk = 0; jk <= 8; jk++) {
          const kk = dk - Xg / 2 + Xg * jk / 8;
          Zk.push([Hk + 2.5 * Math.cos(kk), Qk, Jk + 2.5 * Math.sin(kk)])
        }
        this.draw(kk, Zk, mk.bladeStruck)
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null
      }
      draw(kk, mk, Gk) {
        if (!kk.particlesEnabled() || mk.length < 2) return;
        const Qk = performance.now();
        this.budget = Math.min(Mg, this.budget + (Qk - this.lastMs) / 1e3 * Mg), this.lastMs = Qk;
        const hk = [];
        let ck = 0,
          xk = mk[0];
        for (const gk of mk.slice(1)) {
          const kk = Math.min(48, Math.round(Math.hypot(gk[0] - xk[0], gk[1] - xk[1], gk[2] - xk[2]) * this.style.perBlock));
          hk.push([xk, gk, kk]), ck += kk, xk = gk
        }
        const Hk = Gk.length;
        ck += 10 * Hk;
        const Jk = ck > this.budget ? this.budget / ck : 1;
        if (0 === ck || Jk * ck < 1) return;
        const dk = mk[0],
          [Zk, jk, Mk] = dk,
          nk = this.points;
        let ek = 0;
        const Xk = (kk, mk, Gk, Qk) => {
          const hk = 4 * ek;
          nk[hk] = kk - Zk, nk[hk + 1] = mk - jk, nk[hk + 2] = Gk - Mk, nk[hk + 3] = Qk, ek++
        };
        hk.forEach(((kk, mk) => {
          let [Gk, Qk, hk] = kk;
          const ck = Math.min(Math.floor(hk * Jk), Mg - ek),
            xk = Math.hypot(Qk[0] - Gk[0], Qk[1] - Gk[1], Qk[2] - Gk[2]),
            Hk = 0 === mk && xk > 0 ? Math.min(.5, .1 * xk) / xk : 0;
          for (let Jk = 0; Jk < ck; Jk++) {
            const kk = Hk + (Jk + .5) / ck * (1 - Hk);
            Xk(Gk[0] + (Qk[0] - Gk[0]) * kk, Gk[1] + (Qk[1] - Gk[1]) * kk, Gk[2] + (Qk[2] - Gk[2]) * kk, .15)
          }
        }));
        const Uk = Math.floor(10 * Jk);
        for (let gk = 0; gk < Hk; gk++) {
          const [kk, mk, Qk] = Gk[gk];
          for (let Gk = 0; Gk < Uk && ek < Mg; Gk++) Xk(kk, mk, Qk, 2.5)
        }
        this.budget -= ek, this.particles ??= kk.createParticles(function(kk) {
          const [mk, Gk] = kk.colours;
          return {
            texture: "square_particle",
            capacity: 400,
            minLifeTime: kk.life[0] / jg,
            maxLifeTime: kk.life[1] / jg,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            minEmitPower: 1,
            maxEmitPower: 1,
            emitRate: 0,
            colorGradients: [{
              timeFraction: 0,
              minColor: [mk[0], mk[1], mk[2], 1],
              maxColor: [Gk[0], Gk[1], Gk[2], 1]
            }, {
              timeFraction: 1,
              minColor: [mk[0], mk[1], mk[2], 0],
              maxColor: [Gk[0], Gk[1], Gk[2], 0]
            }],
            blendMode: XH.e.Add
          }
        }(this.style), {
          pos: dk
        }), this.particles.emitPoints(dk, nk, ek)
      }
    }
    const gg = new Set(["Sky Spring"]);

    function lg(kk, mk, Gk) {
      const Qk = kk.split("|")[0];
      return "Air" !== mk || Gk || ! function(kk) {
        const mk = kk.split("|")[0];
        return void 0 !== rm[mk] || gg.has(mk)
      }(Qk) ? null : kk
    }
    class pg {
      constructor() {
        this.lastTapAt = -1 / 0
      }
      isNewPress(kk) {
        const mk = kk - this.lastTapAt >= 300;
        return this.lastTapAt = kk, mk
      }
    }
    class qg {
      constructor() {
        this.presses = new pg, this.predicted = null
      }
      tap(kk, mk) {
        const Gk = this.presses.isNewPress(mk);
        return Gk && (this.predicted = {
          station: kk,
          at: mk
        }), Gk
      }
      consumeServerOpen(kk, mk) {
        const Gk = this.predicted;
        return !(null === Gk || Gk.station !== kk || mk - Gk.at > 2e3) && (this.predicted = null, !0)
      }
    }
    class Cg {
      constructor() {
        this.thrustAt = -1 / 0
      }
      lit(kk, mk) {
        return kk && (this.thrustAt = mk), mk - this.thrustAt < 200
      }
    }
    const og = [.1, .05, .1],
      Rg = {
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
        blendMode: XH.e.OneOne
      };
    class Pg {
      constructor() {
        this.flames = new Map, this.lit = new Set, this.hold = new Cg, this.pos = [0, 0, 0], this.camera = [0, 0, 0], this.at = [0, 0, 0]
      }
      oM(kk, mk) {
        for (const [Gk, Qk] of mk.baf2JetFlames) kk.isLocalPlayer(Gk) || (Qk ? this.lit.add(Gk) : this.lit.delete(Gk))
      }
      onAfterRender(kk, mk) {
        const Gk = performance.now(),
          Qk = this.hold.lit(this.selfThrusting(kk, mk), Gk);
        for (const [hk, ck] of this.flames)(hk === mk ? Qk : this.lit.has(hk)) || this.setEmitting(ck, !1), hk === mk || kk.getPositionView(hk) ? !ck.emitting && Gk - ck.offAt >= 1300 && (ck.particles.stop(), this.flames.delete(hk)) : (ck.particles.dispose(), this.flames.delete(hk), this.lit.delete(hk));
        Qk && this.draw(kk, mk, mk);
        for (const hk of this.lit) this.draw(kk, mk, hk)
      }
      dispose() {
        for (const kk of this.flames.values()) kk.particles.dispose();
        this.flames.clear(), this.lit.clear()
      }
      selfThrusting(kk, mk) {
        var Gk;
        const Qk = kk.getLocalPlayerMovement();
        return !!Qk && (null !== (hk = {
          option: null !== (Gk = kk.getClientOption(mk, "jumpHoldThrust")) && void 0 !== Gk ? Gk : null,
          jumping: Qk.jumpHeld,
          onGround: Qk.onGround,
          alive: kk.isAlive(mk)
        }).option && hk.option.maxUpSpeed >= 0 && hk.jumping && !hk.onGround && hk.alive);
        var hk
      }
      draw(kk, mk, Gk) {
        var Qk, hk;
        const ck = this.pos;
        if (!kk.readDrawnPosition(Gk, ck)) return;
        const xk = kk.readDrawnPosition(mk, this.camera) ? this.camera : ck;
        if (!((ck[0] - xk[0]) ** 2 + (ck[1] - xk[1]) ** 2 + (ck[2] - xk[2]) ** 2 < 1600) || !kk.particlesEnabled()) {
          const kk = this.flames.get(Gk);
          return void(kk && this.setEmitting(kk, !1))
        }
        const Hk = null !== (Qk = this.flames.get(Gk)) && void 0 !== Qk ? Qk : this.create(kk, Gk, ck),
          Jk = null !== (hk = kk.getDrawnHeading(Gk)) && void 0 !== hk ? hk : 0,
          dk = this.at;
        dk[0] = ck[0] - .35 * Math.sin(Jk), dk[1] = ck[1] + 1.05, dk[2] = ck[2] - .35 * Math.cos(Jk), Hk.particles.moveTo(dk), this.setEmitting(Hk, !0)
      }
      setEmitting(kk, mk) {
        kk.emitting !== mk && (kk.emitting = mk, mk || (kk.offAt = performance.now()), kk.particles.setEmitRate(mk ? 60 : 0))
      }
      create(kk, mk, Gk) {
        const Qk = {
          particles: kk.createParticles(Rg, {
            pos: Gk,
            half: og
          }),
          emitting: !1,
          offAt: performance.now()
        };
        return this.flames.set(mk, Qk), Qk
      }
    }

    function Lg(kk) {
      return "Reactor Frame" === yG("reactor", kk)
    }

    function ig(kk) {
      return vG("reactor", kk) && !Lg(kk) && (kk.startsWith("Reactor Glass") || kk.startsWith("Reactor Port"))
    }
    const Ig = "baf2Goal";
    class Tg {
      constructor() {
        this.goal = null, this.open = null, this.checkedAt = -1 / 0, this.subs = [Ch.l.subscribe("setDirectionArrow", (kk => {
          let {
            id: mk,
            position: Gk
          } = kk;
          mk === Ig && (this.goal = Gk, this.checkedAt = -1 / 0)
        })), Ch.l.subscribe("clearDirectionArrow", (kk => {
          let {
            id: mk
          } = kk;
          null !== mk && mk !== Ig || (this.goal = null, this.open = null)
        }))]
      }
      dispose() {
        for (const kk of this.subs) Ch.l.unsubscribe(kk)
      }
      sideOf(kk, mk, Gk, Qk) {
        const hk = this.goal;
        if (!hk) return 0;
        Gk - this.checkedAt > 1e3 && (this.checkedAt = Gk, this.open = function(kk, mk) {
          const [Gk, Qk, hk] = kk.map(Math.floor);
          if (!ig(mk(Gk, Qk, hk))) return null;
          for (const [ck, xk] of [
              [1, 0],
              [0, 1]
            ]) {
            const kk = mk(Gk + ck, Qk, hk + xk),
              Hk = mk(Gk - ck, Qk, hk - xk);
            if (Lg(Hk) && ig(kk)) return [ck, 0, xk];
            if (Lg(kk) && ig(Hk)) return [0 - ck, 0, 0 - xk]
          }
          return null
        }(hk, ((mk, Gk, Qk) => kk.blockIdToBlockName(kk.getBlockId(mk, Gk, Qk)))));
        const ck = this.open;
        if (!ck) return 0;
        const xk = Qk(hk);
        if (Math.abs(xk.x - mk.x) > .05 || Math.abs(xk.y - mk.y) > .05) return 0;
        const Hk = Qk([hk[0] + ck[0], hk[1], hk[2] + ck[2]]).x - xk.x;
        return Math.abs(Hk) < .3 ? 0 : Hk > 0 ? 1 : -1
      }
    }
    class vg {
      constructor() {
        this.arrows = document.getElementsByClassName("DirectionArrow"), this.trackers = document.getElementsByClassName("Baf2QuestTracker"), this.statBars = document.getElementsByClassName("BottomScreenStatBarList"), this.toasts = document.getElementsByClassName("Baf2Toast"), this.moved = new Map, this.sideLabels = new Map, this.labelOffsets = new WeakMap, this.side = new Tg, this.project = null, this.api = null, this.anchors = new WeakMap, this.halfWidths = new WeakMap, this.labels = new Set, this.queued = !1, this.Xe = !1, this.em = 12, this.refreshedAt = -1 / 0, this.tracker = null, this.hud = null, this.box = null, this.boxStale = !0, this.bars = null, this.barsStale = !0, this.toastEl = null, this.toast = null, this.onChange = () => {
          this.boxStale = !0
        }, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight, this.Aq = () => {
          this.boxStale = !0, this.barsStale = !0, this.innerWidth = window.innerWidth, this.innerHeight = window.innerHeight
        }, this.sizes = new ResizeObserver((kk => {
          for (const mk of kk) mk.target === this.tracker ? this.boxStale = !0 : this.halfWidths.set(mk.target, mk.borderBoxSize[0].inlineSize / 2)
        })), this.hudStyle = new MutationObserver(this.onChange), this.run = () => {
          this.queued = !1, this.Xe || this.clear()
        }, window.addEventListener("resize", this.Aq)
      }
      onAfterRender(kk, mk) {
        var Gk;
        this.api = kk, this.project = null !== (Gk = null === mk || void 0 === mk ? void 0 : mk.projectWorldPosToScreenPos) && void 0 !== Gk ? Gk : null, this.queued || this.Xe || (this.queued = !0, queueMicrotask(this.run))
      }
      dispose() {
        this.Xe = !0;
        for (const kk of this.moved.keys()) kk.style.transform = "";
        this.moved.clear();
        for (const kk of this.sideLabels.keys()) kk.style.transform = "";
        this.sideLabels.clear(), this.side.dispose(), this.watch(null), this.sizes.disconnect(), window.removeEventListener("resize", this.Aq)
      }
      clear() {
        for (const ck of this.moved.keys()) ck.isConnected || this.moved.delete(ck);
        for (const ck of this.sideLabels.keys()) ck.isConnected || this.sideLabels.delete(ck);
        if (0 === this.arrows.length) return;
        const kk = performance.now(),
          mk = kk - this.refreshedAt > 1e3;
        mk && (this.refreshedAt = kk, this.boxStale = !0, this.barsStale = !0, this.forgetGoneLabels());
        const Gk = this.trackerBox(),
          Qk = this.barsBox(),
          hk = this.toastBox(mk);
        (Gk || Qk || hk) && mk && (this.em = parseFloat(getComputedStyle(this.arrows[0]).fontSize) || this.em);
        for (let ck = 0; ck < this.arrows.length; ck++) {
          const mk = this.arrows[ck];
          this.labelOffsets.set(mk, this.runLabelAside(mk, kk));
          const xk = (Gk ? this.shiftLeftOf(mk, Gk) : 0) || this.shiftOnScreen(mk),
            Hk = Math.min(Qk ? this.liftAbove(mk, Qk, xk) : 0, hk ? this.liftAbove(mk, hk, xk) : 0),
            Jk = this.moved.get(mk);
          if (0 !== xk || 0 !== Hk) {
            const kk = 0 === Hk ? `translateX(${xk}px)` : `translate(${xk}px, ${Hk}px)`;
            Jk !== kk && (mk.style.transform = kk, this.moved.set(mk, kk))
          } else void 0 !== Jk && (mk.style.transform = "", this.moved.delete(mk))
        }
      }
      trackerBox() {
        var kk, mk;
        const Gk = null !== (kk = this.tracker) && void 0 !== kk && kk.isConnected ? this.tracker : null !== (mk = this.trackers[0]) && void 0 !== mk ? mk : null;
        if (Gk !== this.tracker && this.watch(Gk), this.boxStale && Gk) {
          var Qk, hk, ck;
          this.boxStale = !1;
          const kk = Gk.closest(".NoRoom") ? null : Gk.getBoundingClientRect(),
            mk = kk && kk.width > 0 ? null === (Qk = this.hud) || void 0 === Qk ? void 0 : Qk.getBoundingClientRect() : void 0,
            xk = kk && mk ? Math.max(kk.top, mk.top) : null !== (hk = null === kk || void 0 === kk ? void 0 : kk.top) && void 0 !== hk ? hk : 0,
            Hk = kk && mk ? Math.min(kk.bottom, mk.bottom) : null !== (ck = null === kk || void 0 === kk ? void 0 : kk.bottom) && void 0 !== ck ? ck : 0;
          this.box = kk && kk.width > 0 && Hk > xk ? {
            left: kk.left,
            top: xk,
            right: kk.right,
            bottom: Hk
          } : null
        }
        return Gk ? this.box : null
      }
      barsBox() {
        if (this.barsStale) {
          var kk;
          this.barsStale = !1;
          const mk = null === (kk = this.statBars[0]) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
          this.bars = mk && mk.width > 0 && mk.height > 0 ? {
            left: mk.left,
            top: mk.top,
            right: mk.right,
            bottom: mk.bottom
          } : null
        }
        return this.bars
      }
      toastBox(kk) {
        var mk;
        const Gk = null !== (mk = this.toasts[0]) && void 0 !== mk ? mk : null;
        if (Gk !== this.toastEl || kk && Gk) {
          this.toastEl = Gk;
          const kk = null === Gk || void 0 === Gk ? void 0 : Gk.getBoundingClientRect();
          this.toast = kk && kk.width > 0 && kk.height > 0 ? {
            left: kk.left,
            top: kk.top,
            right: kk.right,
            bottom: kk.bottom
          } : null
        }
        return this.toast
      }
      liftAbove(kk, mk, Gk) {
        var Qk;
        const hk = this.anchorOf(kk);
        if (!hk) return 0;
        const ck = hk.x + Gk + (null !== (Qk = this.labelOffsets.get(kk)) && void 0 !== Qk ? Qk : 0),
          {
            halfWidth: xk,
            labelled: Hk
          } = this.extentOf(kk),
          Jk = hk.y + this.em * (Hk ? 6.2 : 3);
        return Jk < mk.top - 6 || ck + xk < mk.left - 6 || ck - xk > mk.right + 6 ? 0 : mk.top - 6 - Jk
      }
      watch(kk) {
        var mk, Gk;
        this.tracker && this.sizes.unobserve(this.tracker), null === (mk = this.hud) || void 0 === mk || mk.removeEventListener("scroll", this.onChange), this.hudStyle.disconnect(), this.tracker = kk, this.hud = null !== (Gk = null === kk || void 0 === kk ? void 0 : kk.closest(".Baf2QuestHud")) && void 0 !== Gk ? Gk : null, this.box = null, this.boxStale = !0, kk && this.sizes.observe(kk), this.hud && (this.hud.addEventListener("scroll", this.onChange, {
          passive: !0
        }), this.hudStyle.observe(this.hud, {
          attributes: !0,
          attributeFilter: ["style", "class"]
        }))
      }
      shiftLeftOf(kk, mk) {
        var Gk;
        const Qk = this.anchorOf(kk);
        if (!Qk) return 0;
        const {
          y: hk
        } = Qk, ck = Qk.x + (null !== (Gk = this.labelOffsets.get(kk)) && void 0 !== Gk ? Gk : 0), xk = this.em, {
          halfWidth: Hk,
          labelled: Jk
        } = this.extentOf(kk), dk = hk - xk, Zk = ck + Hk;
        return hk + xk * (Jk ? 6.2 : 3) < mk.top || dk > mk.bottom || Zk < mk.left - 6 || ck - Hk > mk.right ? 0 : Math.max(mk.left - 6 - Zk, 6 - (ck - Hk))
      }
      shiftOnScreen(kk) {
        var mk;
        const Gk = this.anchorOf(kk);
        if (!Gk) return 0;
        const {
          halfWidth: Qk
        } = this.extentOf(kk), hk = Gk.x + (null !== (mk = this.labelOffsets.get(kk)) && void 0 !== mk ? mk : 0), ck = hk + Qk - (this.innerWidth - 6);
        return ck > 0 ? -ck : Math.max(0, 6 - (hk - Qk))
      }
      runLabelAside(kk, mk) {
        var Gk;
        let Qk = null;
        for (let xk = 0; xk < kk.children.length; xk++) kk.children[xk].classList.contains("DirectionArrowLabel") && (Qk = kk.children[xk]);
        if (!Qk) return 0;
        const hk = kk.classList.contains("DirectionArrowOnScreen") && this.project ? this.anchorOf(kk) : null,
          ck = (hk && this.api ? this.side.sideOf(this.api, {
            x: hk.x / this.innerWidth * 100,
            y: hk.y / this.innerHeight * 100
          }, mk, this.project) : 0) * this.halfWidthOf(Qk);
        return ck !== (null !== (Gk = this.sideLabels.get(Qk)) && void 0 !== Gk ? Gk : 0) && (Qk.style.transform = 0 === ck ? "" : `translateX(-50%) translateX(${ck}px)`, 0 === ck ? this.sideLabels.delete(Qk) : this.sideLabels.set(Qk, ck)), ck
      }
      extentOf(kk) {
        let mk = this.em,
          Gk = !1;
        for (let Qk = 0; Qk < kk.children.length; Qk++) {
          const hk = kk.children[Qk],
            ck = hk.classList.contains("DirectionArrowLabel");
          Gk ||= ck, (ck || hk.classList.contains("DirectionArrowDistance")) && (mk = Math.max(mk, this.halfWidthOf(hk)))
        }
        return {
          halfWidth: mk,
          labelled: Gk
        }
      }
      halfWidthOf(kk) {
        let mk = this.halfWidths.get(kk);
        return void 0 === mk && (mk = kk.offsetWidth / 2, this.halfWidths.set(kk, mk), this.sizes.observe(kk), this.labels.add(kk)), mk
      }
      forgetGoneLabels() {
        for (const kk of this.labels) kk.isConnected || (this.sizes.unobserve(kk), this.halfWidths.delete(kk), this.labels.delete(kk))
      }
      anchorOf(kk) {
        const mk = kk.style.translate,
          Gk = this.anchors.get(kk);
        if (Gk && Gk.translate === mk && Gk.innerWidth === this.innerWidth && Gk.innerHeight === this.innerHeight) return Gk;
        const Qk = /^(-?[\d.]+)vw (-?[\d.]+)vh$/.exec(mk);
        if (!Qk) return null;
        const hk = {
          translate: mk,
          x: parseFloat(Qk[1]) / 100 * this.innerWidth,
          y: parseFloat(Qk[2]) / 100 * this.innerHeight,
          innerWidth: this.innerWidth,
          innerHeight: this.innerHeight
        };
        return this.anchors.set(kk, hk), hk
      }
    }
    const Sg = "Baf2ArrowText";

    function ug(kk, mk) {
      const Gk = kk.rows.find((kk => kk.current));
      return Sk(kk.tutorial) && null !== Gk && void 0 !== Gk && Gk.item && Dh(Gk) && ik(Gk.item).includes(mk) ? Gk.item : null
    }
    const Dg = new class {
      constructor(kk) {
        this.select = kk, this.picks = new Map
      }
      open(kk, mk, Gk) {
        const Qk = ug(mk, kk);
        null !== Qk && this.Ue(kk, Qk, Gk)
      }
      follow(kk, mk) {
        if (Hk())
          for (const [Gk, {
              item: Qk,
              had: hk
            }] of this.picks) {
            const ck = ug(kk, Gk);
            ck !== Qk && (null !== ck && mk(Qk) > hk ? this.Ue(Gk, ck, mk) : this.picks.delete(Gk))
          } else this.picks.clear()
      }
      clear() {
        this.picks.clear()
      }
      Ue(kk, mk, Gk) {
        this.picks.set(kk, {
          item: mk,
          had: Gk(mk)
        }), this.select(kk, mk)
      }
    }(oh.m);

    function ag(kk) {
      return mk => {
        let Gk = 0;
        for (const Qk of kk.getInventoryItems())(null === Qk || void 0 === Qk ? void 0 : Qk.name) === mk && (Gk += null === Qk.amount ? 1 : Math.max(Qk.amount, 0));
        return Gk
      }
    }

    function wg(kk, mk, Gk, Qk) {
      var hk;
      kk.getClientOption(mk, "canCraft") && "inventory" !== (null === (hk = Jh.f.topDialog()) || void 0 === hk ? void 0 : hk.menu) && (Dg.open(Gk, Qk.get(), ag(kk)), Jh.f.toggleDialog("inventory", Gk))
    }
    let Eg = null,
      Yg = !1;

    function Og(kk) {
      const mk = (0, Zc.c)();
      kk === Eg && mk === Yg || (Eg = kk, Yg = mk, (0, oh.o)(function(kk, mk) {
        const Gk = new Map;
        for (let Qk = kk + 1; Qk <= hk.length; Qk++) {
          const hk = Sc(Qk, kk, mk);
          if (hk)
            for (const mk of gk(Qk).unlocks) Gk.set(mk, {
              ...hk,
              stepsAway: Qk - kk
            })
        }
        return Gk
      }(kk, mk)))
    }

    function Kg() {
      return (0, oh.r)(vc(Object.keys(Lk), Pc)), () => {
        (0, oh.r)([])
      }
    }

    function bg(kk, mk, Gk) {
      var Qk, hk;
      const ck = kk.getTargetedBlock();
      if (!ck || ! function(kk, mk, Gk) {
          if ("Chest" !== mk) return !1;
          const Qk = kk.split("|")[0];
          if (!mG(Qk) || 0 === Pm[Qk].outputSlots.length) return !1;
          const hk = hU(kk);
          return Gk[0] === hk[0] && Gk[1] === hk[1] && Gk[2] === hk[2]
        }(Gk, null === (Qk = kk.zK(mk)) || void 0 === Qk ? void 0 : Qk.name, ck.normal)) return !1;
      const [xk, Hk, Jk] = ck.iD, dk = kk.getBlockId(xk, Hk, Jk);
      return 0 === dk || !0 === (null === (hk = Tk.g[dk]) || void 0 === hk ? void 0 : hk.canBePlacedOver)
    }
    var tg = Gk(13480);
    const Bg = new Set(HG.c);
    class Ng {
      constructor(kk) {
        this.toasts = kk, this.lastAt = -1 / 0
      }
      onAltAction(kk, mk, Gk) {
        const Qk = kk.getTargetedBlock();
        if (!Qk || function(kk) {
            const mk = kk.split("|")[0];
            return mG(mk) || null !== XQ(mk) || Rk(mk) || HG.c.includes(mk)
          }(Gk) && !Bg.has(Gk.split("|")[0])) return;
        const hk = kk.zK(mk);
        if (!hk || !Bg.has(hk.name.split("|")[0]) || Date.now() - this.lastAt < 4e3) return;
        const ck = hk.typeObj.id,
          [xk, Hk, Jk] = Qk.iD,
          dk = kk.getBlockId(xk, Hk, Jk),
          Zk = Tk.g[dk];
        (0 === dk || null !== Zk && void 0 !== Zk && Zk.CM || null !== Zk && void 0 !== Zk && Zk.canBePlacedOver) && kk.isSolidToPlayerBlockId(ck) && kk.canModifyBlockAt(xk, Hk, Jk) && kk.Xmk(xk, Hk, Jk, ck) && !kk.Xmk(xk, Hk, Jk, ck, mk) && (this.lastAt = Date.now(), this.toasts.show({
          baf2ToastText: [(0, Nk.Vc)({
            translationKey: "buildAFactory2Game:beltStepBack"
          }, Nk.t.whiteUiText)],
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastInfo"
        }))
      }
    }
    class Wg {
      constructor(kk) {
        this.show = kk, this.started = null, this.gatedThisHold = new Set, this.hintedAt = new Map
      }
      onMining(kk, mk, Gk) {
        var Qk;
        if (!mk) return this.started = null, void this.gatedThisHold.clear();
        if (!kk) return void(this.started = null);
        const hk = `${kk.x},${kk.y},${kk.z},${kk.held}`;
        if (hk === this.started) return;
        this.started = hk;
        const ck = iQ(kk.y) ? KU(kk.block, kk.held, kk.level) : null;
        if (null === ck || this.gatedThisHold.has(hk)) return;
        this.gatedThisHold.add(hk);
        const xk = kk.block.split("|")[0];
        Gk - (null !== (Qk = this.hintedAt.get(xk)) && void 0 !== Qk ? Qk : -1 / 0) < 5e3 || (this.hintedAt.set(xk, Gk), this.show({
          baf2ToastText: bU(ck, kk.block),
          baf2ToastMs: 2500,
          baf2ToastStyle: "baf2ToastWarn"
        }))
      }
    }
    var Vg = Gk(39);

    function zg(kk, mk) {
      const Gk = [...kk.baf2CoreBankPaused];
      for (const [hk] of kk.baf2CoreBanked) Gk.push(hk);
      for (const xk of hk) {
        for (const {
            item: kk
          }
          of xk.cost) Gk.push(kk);
        for (const kk of xk.newDeposits) Gk.push(kk.block);
        for (const kk of xk.unlocks) Gk.push(kk, Ik(kk));
        xk.reward && Gk.push(xk.reward);
        for (const {
            item: kk
          }
          of null !== (Qk = null === (ck = xk.charge) || void 0 === ck ? void 0 : ck.items) && void 0 !== Qk ? Qk : []) {
          var Qk, ck;
          Gk.push(kk)
        }
      }
      return {
        message: kk,
        itemNames: mk([...new Set(Gk)])
      }
    }
    const Ag = "baf2MultiblockGuide";
    const yg = new Map;
    const Fg = function(kk, mk, Gk, hk) {
      let {
        localPlayerId: ck
      } = hk;
      const xk = new fx,
        Hk = new EM,
        dk = new NM,
        Zk = new tM(dk),
        jk = (kk, mk) => {
          mk ? Zk.observe(kk) : Zk.unobserve(kk)
        },
        Mk = new bM,
        nk = new VM(jk),
        ek = kk => nk.covers(kk),
        Xk = new jn;
      let Uk;
      const gk = new lx(((kk, mk) => {
          Uk.sendMessageToServer(kk, mk)
        })),
        lk = () => {
          gk.send("baf2QuestBookRequest", null)
        },
        qk = kk => {
          gk.send(uk, kk)
        },
        Ck = kk => function(kk, mk, Gk) {
          const Qk = {};
          for (const hk of Gk) {
            let Gk = yg.get(hk);
            void 0 === Gk && (Gk = kk.getItemStat(mk, hk, "displayName"), yg.set(hk, Gk)), Qk[hk] = Gk
          }
          return Qk
        }(Uk, ck, kk),
        Pk = new Ih(lk),
        Lk = new vn((() => xh.b.get("loadingOverlayVisible") || null !== document.querySelector(".ControlsTutorialDiv:not(.Covered)"))),
        ik = new cZ(gk, Pk, Lk),
        Ik = new wn,
        vk = new Ng(Lk),
        Sk = new Wg((kk => {
          Lk.show(kk, kk.baf2ToastMs)
        })),
        ak = new Wn(jk),
        wk = new nU(ak),
        Ek = new Zx,
        Yk = new EU,
        Ok = new wx,
        Kk = new rn({
          read: () => !1 !== Vg.j.getItem(Ag),
          write: kk => {
            Vg.j.setItem(Ag, kk)
          }
        }),
        bk = new oe(Kk),
        tk = new Le(Kk),
        Bk = new ze(Kk, (kk => function(kk, mk) {
          const Gk = DH(mk.w, mk.h, mk.d),
            Qk = new Uint8Array(Gk);
          for (let hk = 0; hk < Gk; hk++) {
            const Gk = ge(kk, NG(mk, AG(mk, hk)));
            Qk[hk] = null === Gk ? 0 : TH(Gk)
          }
          return Qk
        }(Uk, kk)), qk),
        Vk = new Ae(Kk, qk),
        zk = new We,
        Ak = (kk, mk) => {
          let [Gk, Qk, hk] = kk;
          zk.answered(mk) || Lk.show({
            baf2ToastText: [(0, Nk.Vc)({
              translationKey: "buildAFactory2Game:rxSizeNotTaken",
              params: {
                w: Gk,
                h: Qk,
                d: hk
              }
            }, Nk.t.whiteUiText)],
            baf2ToastMs: 4e3,
            baf2ToastStyle: "baf2ToastWarn"
          })
        };
      Bk.onSizeNotTaken(Ak), Vk.onSizeNotTaken(Ak);
      const yk = new re,
        Fk = new SX(Kk),
        sk = new DX,
        km = new WX(sk),
        mm = new GU,
        Qm = new eU,
        hm = new PU(Qm),
        cm = new wU(Qm),
        Jm = Qm.lookSource(),
        dm = new fU({
          handles: kk => Jm.handles(kk) || kk === Wk,
          line: (kk, mk) => kk === Wk ? function(kk, mk, Gk) {
            var Qk;
            const hk = rk(null === (Qk = mk.at(Gk)) || void 0 === Qk ? void 0 : Qk.item);
            return null === hk ? {
              key: `${AU}lookFarmEmpty`
            } : {
              key: kk.blockIdToBlockName(kk.getBlockId(Gk[0], Gk[1], Gk[2])).endsWith("|Running") ? `${AU}lookFarmRunning` : `${AU}lookFarmWaiting`,
              keys: {
                mob: fk(hk)
              }
            }
          }(Uk, ak, mk) : Jm.line(kk, mk),
          version: () => Jm.version() + ak.version()
        }, (kk => Ie(Kk.all(), kk, (kk => ge(Uk, kk)))), (() => Pk.get().tier)),
        Zm = new XX,
        jm = new Zg,
        nm = new Ug,
        em = Ug.blade(),
        Xm = new Pg,
        Um = new On,
        gm = new vg,
        pm = new qg,
        qm = new pg;
      let Cm = -1 / 0,
        om = -1 / 0,
        Rm = -1 / 0;
      const Lm = () => {
          gk.send(Gm, {
            baf2IslandsAction: "close"
          }), Rm = Date.now()
        },
        im = [];

      function Im(kk) {
        var mk, Gk, Qk, hk, ck, xk, Jk;
        "core" === (null === (mk = Hk.get()) || void 0 === mk ? void 0 : mk.kind) && "core" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && gk.send(pk, {
          baf2CoreAction: "close"
        }), "power" === (null === (Gk = Hk.get()) || void 0 === Gk ? void 0 : Gk.kind) && "power" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && gk.send("baf2PowerClose", null), "water" === (null === (Qk = Hk.get()) || void 0 === Qk ? void 0 : Qk.kind) && "water" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && gk.send(xm.z, {
          baf2WaterAction: "close"
        }), "terminal" === (null === (hk = Hk.get()) || void 0 === hk ? void 0 : hk.kind) && "terminal" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && gk.send(Hm, {
          baf2TerminalAction: "close"
        }), "islands" === (null === (ck = Hk.get()) || void 0 === ck ? void 0 : ck.kind) && "islands" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && Lm();
        const dk = Qm.getStatus();
        "collider" === (null === (xk = Hk.get()) || void 0 === xk ? void 0 : xk.kind) && "collider" !== (null === kk || void 0 === kk ? void 0 : kk.kind) && dk && gk.send(Mm, {
          baf2ColAt: dk.baf2ColAt,
          baf2ColAction: "close"
        });
        const Zk = kk => "reactor" === kk || "battery" === kk;
        if (Zk(null === (Jk = Hk.get()) || void 0 === Jk ? void 0 : Jk.kind) && !Zk(null === kk || void 0 === kk ? void 0 : kk.kind)) {
          var jk, Mk, nk;
          const kk = "reactor" === (null === (jk = Hk.get()) || void 0 === jk ? void 0 : jk.kind) ? null === (Mk = Bk.get()) || void 0 === Mk ? void 0 : Mk.status.baf2RxAt : null === (nk = Vk.get()) || void 0 === nk ? void 0 : nk.status.baf2BatAt;
          kk && qk(Dk(kk, "close"))
        }
        "quests" === (null === kk || void 0 === kk ? void 0 : kk.kind) && lk(), Hk.set(kk), null === kk && Ik.release()
      }

      function Tm() {
        (0, ch.p)(), Im(null)
      }
      let Sm = new Set,
        um = !1;
      const Dm = {
        onCreate: kk => {
          Uk = kk, Uk.setGroundArrowStyle({
            width: .6,
            alpha: .5,
            endAtSolidFace: !0
          });
          for (const mk of lm) {
            const kk = Pm[mk].inputSlots ? MH(xk) : dH(mk, xk, Ek, gk);
            im.push((0, Qh.g)(mk, kk))
          }
          im.push((0, ch.S)((0, Qk.createElement)(Qk.Fragment, null, (0, Qk.createElement)(yM, {
            controller: nk
          }), (0, Qk.createElement)(An, {
            store: ak
          }), (0, Qk.createElement)(kg, {
            store: dm
          }), (0, Qk.createElement)(In, {
            store: Pk
          }), (0, Qk.createElement)(Dn, {
            store: Lk
          }), (0, Qk.createElement)(En, {
            store: Ik
          }), (0, Qk.createElement)(bn, {
            store: Um
          }), (0, Qk.createElement)(fe, {
            store: yk
          }), (0, Qk.createElement)(aX, {
            store: sk
          })), {
            content: (0, Qk.createElement)(YM, {
              requests: gk,
              store: Hk,
              power: Ek,
              water: Ok,
              reactor: Bk,
              battery: Vk,
              collider: Qm,
              terminal: Yk,
              quests: Pk,
              tutorial: ik,
              close: ch.r,
              leave: () => {
                Ik.dropHeld(), (0, ch.p)()
              },
              askIslands: () => {
                Rm = -1 / 0, Cm = Date.now(), gk.send(Gm, {
                  baf2IslandsAction: "open"
                })
              },
              openSocial: () => {
                (0, ch.p)(), Jh.f.openPage(QG.p.SOCIAL)
              },
              showCore: kk => {
                Im({
                  kind: "core",
                  core: kk
                }), gk.send(pk, {
                  baf2CoreAction: "reopen"
                })
              }
            }),
            onClose: () => {
              Im(null)
            }
          })), im.push((0, hh.u)({
            id: "baf2Quests",
            labelKey: "buildAFactory2Game:questBookTitle",
            icon: {
              kind: "item",
              name: "Book"
            },
            className: "Baf2QuestsButton",
            onClick: () => {
              Im({
                kind: "quests"
              }), (0, ch.E)()
            }
          })), im.push(function(kk, mk) {
            let Gk = null,
              Qk = () => {};
            const hk = mk => {
              var hk;
              let {
                tutorial: ck,
                tutorialKnown: xk
              } = mk;
              (null === (hk = Gk) || void 0 === hk ? void 0 : hk.tutorial) === ck && Gk.tutorialKnown === xk || (Gk = {
                tutorial: ck,
                tutorialKnown: xk
              }, Qk = (0, hh.u)({
                id: "baf2Tutorial",
                order: -1,
                labelKey: QZ[ck],
                icon: {
                  kind: "icon",
                  name: GZ[ck]
                },
                iconOnly: !0,
                disabled: !xk,
                className: "Baf2TutorialButton",
                onClick: () => {
                  kk.next()
                }
              }))
            };
            hk(mk.get());
            const ck = Ch.l.subscribe(Ph, hk);
            return () => {
              Ch.l.unsubscribe(ck), Qk()
            }
          }(ik, Pk)), um = !1, im.push((0, Zc.k)((() => {
            null !== Eg && Og(Eg)
          }))), im.push(Kg()), im.push(Bh()), im.push(function(kk) {
            const mk = ag(kk),
              Gk = Ch.l.subscribe(Ph, (kk => {
                Dg.follow(kk, mk)
              }));
            return () => {
              Ch.l.unsubscribe(Gk), Dg.clear()
            }
          }(Uk)), im.push(function() {
            const kk = document.documentElement,
              mk = (0, nn.c)(".InvenBodyRight", [], (() => {
                const mk = document.querySelector(".InvenBodyRight");
                mk && kk.style.setProperty("--baf2-backpack-width", `${mk.offsetWidth}px`)
              }));
            return () => {
              mk(), kk.style.removeProperty("--baf2-backpack-width")
            }
          }()), im.push(function() {
            const kk = document.documentElement;
            return kk.classList.add(Sg), () => {
              kk.classList.remove(Sg)
            }
          }()), im.push((() => {
            Zk.dispose(), dk.dispose()
          })), Xk.start(Uk), im.push((() => {
            Xk.dispose(), Xm.dispose(), wk.dispose()
          }))
        },
        onClose: () => {
          (0, oh.p)([]), bh = null, Kh = new Set, Eg = null, (0, oh.o)(new Map), yg.clear();
          for (const kk of im) kk();
          Pk.dispose(), dm.dispose(), Lk.dispose(), Ik.dispose(), Zm.dispose(), jm.dispose(Uk), bk.dispose(Uk), tk.dispose(Uk), Fk.dispose(Uk), km.dispose(Uk), sk.dispose(), mm.dispose(), Kk.dispose(), Bk.dispose(), Vk.dispose(), yk.dispose(), nm.dispose(), em.dispose(), Um.dispose(), hm.dispose(Uk), cm.dispose(Uk), Qm.dispose(), gm.dispose()
        },
        onAfterRender: (kk, mk) => {
          var Gk, Qk, hk;
          try {
            Xk.onAfterRender(mk)
          } catch (dk) {
            console.error("Error drawing BAF2 belt items", dk)
          }
          try {
            Xm.onAfterRender(Uk, ck)
          } catch (dk) {
            console.error("Error drawing BAF2 jet flames", dk)
          }
          um || (um = !0, gk.send("baf2ClientReady", null));
          const xk = Uk.getPositionView(ck);
          nk.onAfterRender(mk, xk, Mk), ak.onAfterRender(mk, xk, Mk, ek), Zk.run(Mk), Zm.onAfterRender(Uk, xk), jm.onAfterRender(Uk, xk), wk.onAfterRender(Uk, xk), bk.onAfterRender(Uk, xk), tk.onAfterRender(Uk, ck, xk), Fk.onAfterRender(Uk, ck, xk), km.onAfterRender(Uk, ck), mm.onAfterRender(Uk, xk), Pk.onPlayerY(xk[1]), hm.onAfterRender(Uk), cm.onAfterRender(Uk, ck, xk);
          const Jk = Uk.getTargetedBlock();
          dm.onAfterRender(Uk, ck, null !== (Gk = null === Jk || void 0 === Jk ? void 0 : Jk.CB) && void 0 !== Gk ? Gk : 0, null !== (Qk = null === Jk || void 0 === Jk ? void 0 : Jk.position) && void 0 !== Qk ? Qk : null), gm.onAfterRender(Uk, mk), Sk.onMining(function(kk, mk) {
            var Gk, Qk;
            const hk = kk.getMiningBlock();
            if (!hk) return null;
            const ck = (0, Tk.f)(kk.getBlockId(hk[0], hk[1], hk[2])),
              xk = null !== (Gk = null === (Qk = kk.zK(mk)) || void 0 === Qk ? void 0 : Qk.name) && void 0 !== Gk ? Gk : null,
              Hk = kk.getItemStat(mk, ck.split("|")[0], "harvestLevel");
            return {
              block: ck,
              x: hk[0],
              y: hk[1],
              z: hk[2],
              held: xk,
              level: Hk
            }
          }(Uk, ck), Uk.isMining(), performance.now()), "dropMap" === (null === (hk = Hk.get()) || void 0 === hk ? void 0 : hk.kind) && iQ(xk[1]) && Tm()
        },
        onPlayerChangeBlock: (kk, mk, Gk, Qk, hk, xk) => {
          kk === ck && function(kk, mk, Gk, Qk, hk, ck, xk) {
            const Hk = lg(ck, xk, kk.isPlayerCrouching(mk));
            if (null === Hk) return;
            if (kk.IM(Gk, Qk, hk, Hk), !kk.getClientOption(mk, "canPickUpItems")) return;
            const Jk = rm[Hk.split("|")[0]];
            var dk, Zk, jk;
            void 0 !== Jk && (dk = kk.getInventoryItems(), Zk = Jk, jk = sn.f.maxItemStackSize, kk.getInventoryFreeSlotCount(mk) > 0 || dk.some((kk => null !== kk && kk.name === Zk && null !== kk.amount && kk.amount < jk))) && kk.playSound(mk, (0, tg.f)("pickUp"), .5, 1)
          }(Uk, kk, mk, Gk, Qk, hk, xk)
        },
        onPlayerAltAction: (kk, mk, Gk, Qk, hk) => {
          var xk, Hk;
          if (!Uk.getClientOption(ck, "canPickUpItems")) return;
          const Jk = null !== (xk = null === (Hk = Uk.zK(ck)) || void 0 === Hk ? void 0 : Hk.name) && void 0 !== xk ? xk : null,
            dk = function(kk, mk) {
              const Gk = kk.split("|")[0];
              return Rk(Gk) && mk !== AQ && "Sky Pack" !== mk ? Gk : null
            }(hk, Jk);
          if (null !== dk) return void(pm.tap(dk, performance.now()) && wg(Uk, ck, dk, Pk));
          if (!SQ(Jk)) return;
          const Zk = qm.isNewPress(performance.now()),
            jk = function(kk, mk, Gk) {
              return !SQ(mk) || Gk ? null : bQ(kk)
            }(hk, Jk, Uk.isPlayerCrouching(ck));
          null !== jk && Zk && Uk.IM(mk, Gk, Qk, jk)
        },
        onPlayerAttemptAltAction: (kk, mk, Gk, Qk, hk) => {
          if (function(kk, mk, Gk, Qk, hk) {
              "Workbench" === Qk.split("|")[0] && kk.getClientOption(Gk, "canCraft") && (Dg.open("Workbench", hk.get(), ag(kk)), mk.send("baf2WorkbenchOpened", null))
            }(Uk, gk, ck, hk, Pk), bg(Uk, ck, hk)) return "preventAction";
          vk.onAltAction(Uk, ck, hk)
        },
        onReceivedMessageFromServer: (kk, mk) => {
          if ("baf2MachineStatus" === kk) {
            var Gk, Qk, hk, dk, Zk, jk, Mk, ek, lk, pk, qk, Rk, ik, Tk, vk, Sk;
            const kk = mk,
              ck = kk.baf2MachineTaught;
            xk.set(kk.baf2MachinePos, {
              status: kk.baf2MachineStatus,
              power: null !== (Gk = kk.baf2MachinePower) && void 0 !== Gk ? Gk : null,
              opLeftMs: null !== (Qk = kk.baf2MachineOpLeftMs) && void 0 !== Qk ? Qk : null,
              dug: kk.baf2MachineYield ? {
                item: kk.baf2MachineYield,
                name: Ck([kk.baf2MachineYield])[kk.baf2MachineYield]
              } : null,
              powerCap: null !== (hk = kk.baf2MachinePowerCap) && void 0 !== hk ? hk : null,
              powerRates: null !== (dk = kk.baf2MachinePowerRates) && void 0 !== dk ? dk : null,
              coupled: !0 === kk.baf2MachineCoupled,
              couplerLevel: null !== (Zk = kk.baf2MachineCoupler) && void 0 !== Zk ? Zk : 1,
              taught: ck,
              taughtName: ck ? Ck([ck])[ck] : null,
              tier: null !== (jk = kk.baf2MachineTier) && void 0 !== jk ? jk : null,
              input: null !== (Mk = kk.baf2MachineInput) && void 0 !== Mk ? Mk : null,
              inertCoupler: null !== (ek = kk.baf2MachineInertCoupler) && void 0 !== ek ? ek : null,
              inputShort: null !== (lk = kk.baf2MachineInputShort) && void 0 !== lk ? lk : null,
              field: null !== (pk = kk.baf2MachineField) && void 0 !== pk ? pk : null,
              noSeeds: !0 === kk.baf2MachineNoSeeds,
              doubleRelay: !0 === kk.baf2MachineDoubleRelay,
              fuelFed: !0 === kk.baf2MachineFuelFed,
              fuelFeeds: !0 === kk.baf2MachineFuelFeeds,
              coreFull: !0 === kk.baf2MachineCoreFull,
              waterUnpowered: !0 === kk.baf2MachineWaterUnpowered,
              powerShort: !0 === kk.baf2MachinePowerShort,
              powerWait: !0 === kk.baf2MachinePowerWait,
              reactorPowered: !0 === kk.baf2MachineReactorPowered,
              fuelLeftMs: null !== (qk = kk.baf2MachineFuelLeftMs) && void 0 !== qk ? qk : null,
              burning: null !== (Rk = kk.baf2MachineBurning) && void 0 !== Rk ? Rk : null,
              fuelKeep: null !== (ik = kk.baf2MachineFuelKeep) && void 0 !== ik ? ik : null,
              water: null !== (Tk = kk.baf2MachineWater) && void 0 !== Tk ? Tk : null,
              farm: null !== (vk = kk.baf2MachineFarm) && void 0 !== vk ? vk : null,
              cryo: null !== (Sk = kk.baf2MachineCryo) && void 0 !== Sk ? Sk : null
            })
          } else if ("baf2StationOpen" === kk) {
            const kk = mk.baf2Station;
            pm.consumeServerOpen(kk, performance.now()) || wg(Uk, ck, kk, Pk)
          } else if ("baf2Power" === kk) {
            const kk = mk;
            Ek.set(kk), kk.baf2PowerOpen && (Im({
              kind: "power"
            }), (0, ch.E)())
          } else if (kk === xm.v) {
            const kk = mk;
            Ok.set(kk), kk.baf2WaterOpen && (Im({
              kind: "water"
            }), (0, ch.E)())
          } else if ("baf2RxPlans" === kk) {
            var uk, Dk, wk;
            const kk = mk;
            Kk.oM(kk);
            const Gk = new Set(kk.baf2RxPlanList.map((kk => {
              let [mk, Gk, Qk] = kk;
              return `${mk},${Gk},${Qk}`
            })));
            yk.retain(Gk);
            const Qk = null === (uk = Hk.get()) || void 0 === uk ? void 0 : uk.kind,
              hk = "reactor" === Qk ? null === (Dk = Bk.get()) || void 0 === Dk ? void 0 : Dk.status.baf2RxAt : "battery" === Qk ? null === (wk = Vk.get()) || void 0 === wk ? void 0 : wk.status.baf2BatAt : void 0;
            hk && Sm.has(hk.join(",")) && !Gk.has(hk.join(",")) && Tm(), Sm = Gk
          } else if ("baf2RxStatus" === kk) {
            const kk = mk;
            Bk.set(kk), kk.baf2RxOpen && (Im({
              kind: "reactor"
            }), (0, ch.E)())
          } else if ("baf2BatStatus" === kk) {
            const kk = mk;
            Vk.set(kk), kk.baf2BatOpen && (Im({
              kind: "battery"
            }), (0, ch.E)())
          } else if ("baf2RxAlarm" === kk) yk.oM(mk);
          else if ("baf2Bomb" === kk) sk.oM(mk, Uk.getPositionView(ck));
          else if ("baf2Fallout" === kk) mm.oM(mk);
          else if ("baf2ColBeams" === kk) Qm.onBeams(mk);
          else if ("baf2ColStatus" === kk) {
            const kk = mk;
            var bk, tk;
            if (Qm.onStatus(kk), kk.baf2ColOpen) Qm.onOpen(null !== (bk = null === (tk = Uk.zK(ck)) || void 0 === tk ? void 0 : tk.name) && void 0 !== bk ? bk : null), Im({
              kind: "collider"
            }), (0, ch.E)()
          } else if ("baf2Terminal" === kk) {
            const kk = mk;
            var Nk;
            if (Yk.apply(kk)) kk.baf2TermReset && (Im({
              kind: "terminal"
            }), (0, ch.E)());
            else "terminal" === (null === (Nk = Hk.get()) || void 0 === Nk ? void 0 : Nk.kind) && (Hk.set(null), (0, ch.p)())
          } else if ("baf2Core" === kk) {
            var Wk;
            const kk = mk;
            if (Jk(!0 === kk.baf2CoreNuclear), function(kk, mk) {
                return "core" === (null === kk || void 0 === kk ? void 0 : kk.kind) && mk.baf2CoreTier > kk.core.message.baf2CoreTier
              }(Hk.get(), kk)) return void(0, ch.p)();
            if (kk.baf2CoreRefresh && "core" !== (null === (Wk = Hk.get()) || void 0 === Wk ? void 0 : Wk.kind)) return;
            Im({
              kind: "core",
              core: zg(kk, Ck)
            }), kk.baf2CoreRefresh || (0, ch.E)()
          } else if ("baf2WrenchUndo" === kk) {
            const {
              baf2WrenchPos: kk,
              baf2WrenchBlock: Gk
            } = mk;
            Uk.IM(kk[0], kk[1], kk[2], Gk)
          } else if ("baf2Toast" === kk) {
            const kk = mk;
            zk.heard(performance.now(), kk.baf2ToastMs), Lk.show(kk)
          } else if ("baf2Area" === kk) Ik.arrive(mk, null !== Hk.get());
          else if ("baf2Quest" === kk) {
            const kk = mk;
            Jk(!0 === kk.baf2QuestNuclear), Pk.set(kk, function(kk, mk) {
              var Gk, Qk, hk, ck, xk;
              const Hk = [];
              for (const [, , Zk, , , , , , jk, Mk] of kk.baf2QuestSteps) null !== Zk && Hk.push(Zk), Hk.push(...null !== jk && void 0 !== jk ? jk : [], ...null !== Mk && void 0 !== Mk ? Mk : []);
              kk.baf2QuestReward && Hk.push(kk.baf2QuestReward);
              const Jk = null === (Gk = kk.baf2QuestSide) || void 0 === Gk ? void 0 : Gk[2][2];
              Jk && Hk.push(Jk), Hk.push(...null !== (Qk = null === (hk = kk.baf2QuestSide) || void 0 === hk ? void 0 : hk[2][8]) && void 0 !== Qk ? Qk : [], ...null !== (ck = null === (xk = kk.baf2QuestSide) || void 0 === xk ? void 0 : xk[2][9]) && void 0 !== ck ? ck : []);
              for (const [Zk] of null !== (dk = kk.baf2QuestAlso) && void 0 !== dk ? dk : []) {
                var dk;
                Hk.push(Zk)
              }
              return mk(Hk)
            }(kk, Ck)), Og(kk.baf2QuestTier)
          } else if ("baf2Route" === kk) ! function(kk, mk) {
            let {
              baf2RouteCells: Gk,
              baf2RouteInto: Qk
            } = mk;
            0 !== Gk.length && Qk ? kk.setRouteChevrons({
              cells: Gk.map(((kk, mk) => {
                const [hk, , ck] = function(kk, mk, Gk) {
                  const Qk = Gk + 1 < kk.length ? kk[Gk + 1] : mk;
                  return [Qk[0] - kk[Gk][0], 0, Qk[2] - kk[Gk][2]]
                }(Gk, Qk, mk);
                return {
                  pos: kk,
                  way: [hk, ck]
                }
              })),
              colour: "#ffd640",
              alpha: .8
            }) : kk.setRouteChevrons(null)
          }(Uk, mk);
          else if ("baf2QuestBook" === kk) Pk.setBook(mk);
          else if ("baf2Stalls" === kk) nk.set(mk.baf2StallCells);
          else if (kk === HG.o) Xk.onMoves(mk);
          else if (kk === HG.i) Xk.onLines(mk);
          else if ("baf2Labels" === kk) ak.oM(mk);
          else if ("baf2DropMap" === kk) Im({
            kind: "dropMap",
            dropMap: mk
          }), (0, ch.E)();
          else if ("baf2Islands" === kk) {
            var Ak, Fk;
            const kk = mk;
            if (gk.syncIslandEdits(kk.baf2IslandsAnswered), !kk.baf2IslandsOpen && "islands" !== (null === (Ak = Hk.get()) || void 0 === Ak ? void 0 : Ak.kind)) return;
            if (kk.baf2IslandsOpen) {
              var fk, rk;
              const mk = Jh.f.stack(),
                Gk = "other" !== (jm = {
                  askedAtMs: Cm,
                  reaskedAtMs: om,
                  nowMs: Date.now(),
                  panel: null !== (fk = null === (rk = Hk.get()) || void 0 === rk ? void 0 : rk.kind) && void 0 !== fk ? fk : null,
                  inGameMenu: (0, dh.p)(mk),
                  everythingMenu: (0, dh.g)(mk, QG.p.SHOP) ? "shop" : (0, dh.e)(mk) ? "other" : null,
                  focusInvite: void 0 !== kk.baf2IslandsFocusInvite
                }).everythingMenu && (!!jm.focusInvite || "islands" === jm.panel && "clientGame" === jm.inGameMenu || !(jm.nowMs - jm.reaskedAtMs < Rh.c) && (jm.nowMs - jm.askedAtMs < Rh.c ? "core" === jm.panel && "clientGame" === jm.inGameMenu && null === jm.everythingMenu : "shop" === jm.everythingMenu || null === jm.inGameMenu));
              if (Cm = -1 / 0, om = -1 / 0, !Gk) return void Lm()
            }
            const Gk = (Hm = kk.baf2IslandsOpen, Jm = "islands" === (null === (Fk = Hk.get()) || void 0 === Fk ? void 0 : Fk.kind), dm = Rm, Zm = Date.now(), Hm && !Jm && Zm - dm < Rh.c);
            var km;
            if (Im({
                kind: "islands",
                islands: kk,
                arrivedAtMs: Date.now(),
                backToCore: Zd(Hk.get())
              }), Gk && (Rm = -1 / 0, om = Date.now(), gk.send(Gm, {
                baf2IslandsAction: "open"
              })), kk.baf2IslandsOpen) "clientGame" !== (null === (km = Jh.f.topDialog()) || void 0 === km ? void 0 : km.menu) && (0, Hh.h)(), (0, ch.E)()
          } else if ("baf2CoopTransfer" === kk) {
            var hm;
            const kk = mk;
            kk.baf2TransferOn ? (Im({
              kind: "transfer",
              transfer: kk,
              arrivedAtMs: Date.now()
            }), (0, ch.E)()) : "transfer" === (null === (hm = Hk.get()) || void 0 === hm ? void 0 : hm.kind) && (0, ch.p)()
          } else if ("baf2IslandLeft" === kk) {
            var cm;
            Ik.dropHeld(), null !== Hk.get() && Tm(), "inventory" === (null === (cm = Jh.f.topDialog()) || void 0 === cm ? void 0 : cm.menu) && (0, Hh.h)()
          } else "baf2Arc" === kk ? nm.oM(Uk, mk) : "baf2Blade" === kk ? em.onBlade(Uk, mk) : "baf2JetFlame" === kk ? Xm.oM(Uk, mk) : "baf2GearPower" === kk && Um.oM(mk);
          var Hm, Jm, dm, Zm, jm
        }
      };
      return Dm
    }
  },
  65502: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => Hk
    });
    var Qk = Gk(450),
      hk = Gk(39146),
      ck = Gk(6291);

    function xk(kk) {
      const mk = (0, ck.e)(kk);
      return (0, Qk.Db)(kk, void 0 === mk ? void 0 : (0, hk.displayNameOf)(mk))
    }

    function Hk(kk, mk) {
      return kk(xk(mk))
    }
  },
  65537: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      const Qk = new Set,
        hk = new ResizeObserver(Gk),
        ck = () => {
          const mk = new Set(document.querySelectorAll(kk));
          let ck = !1;
          for (const kk of Qk) mk.has(kk) || (hk.unobserve(kk), Qk.delete(kk), ck = !0);
          for (const kk of mk) Qk.has(kk) || (hk.observe(kk), xk.observe(kk, {
            attributes: !0,
            attributeFilter: ["class", "style"]
          }), Qk.add(kk));
          ck && Gk()
        },
        xk = new MutationObserver((mk => {
          mk.some((kk => "attributes" === kk.type)) && Gk(), mk.some((mk => function(kk, mk, Gk) {
            if ("childList" !== kk.type) return !1;
            for (const Qk of kk.addedNodes)
              if (Qk instanceof Element && (Qk.matches(mk) || Qk.querySelector(mk))) return !0;
            for (const Qk of kk.removedNodes)
              if (Qk instanceof Element)
                for (const kk of Gk)
                  if (Qk.contains(kk)) return !0;
            return !1
          }(mk, kk, Qk))) && ck()
        }));
      xk.observe(document.body, {
        childList: !0,
        subtree: !0
      });
      for (const Hk of mk) hk.observe(Hk);
      return window.addEventListener("resize", Gk), ck(), Gk(), () => {
        hk.disconnect(), xk.disconnect(), window.removeEventListener("resize", Gk)
      }
    }
    Gk.d(mk, {
      c: () => Qk
    })
  },
  65507: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck,
      g: () => Hk,
      k: () => xk
    });
    var Qk = Gk(1118);
    const hk = "(max-height: 420px), (max-width: 650px)";

    function ck() {
      return (0, Qk.d)(hk)
    }

    function xk(kk) {
      return (0, Qk.i)(hk, kk)
    }

    function Hk() {
      return (0, Qk.h)(hk)
    }
  },
  65545: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek
    });
    var Qk = Gk(906),
      hk = Gk(54207);
    const ck = 1.2,
      xk = {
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
        ZJ: .5,
        CGk: !1
      },
      Hk = {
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
        ZJ: .5,
        CGk: !1
      },
      Jk = {
        physicsBodyDimensions: {
          width: Qk.f.de,
          height: Qk.f.Ze
        },
        hitBoxDimensions: {
          width: Qk.f.de + .4,
          height: Qk.f.Ze + .6
        },
        eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
        rideHeight: Qk.f.Ze - .3,
        ZJ: .5,
        CGk: !1
      },
      dk = {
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
        ZJ: .5,
        CGk: !1
      },
      Zk = {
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
        ZJ: .5,
        CGk: !1
      },
      jk = {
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
        ZJ: .5,
        CGk: !1
      },
      Mk = {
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
        ZJ: .5,
        CGk: !1
      },
      nk = {
        Player: {
          defaultName: "Player",
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: hk.e.ZJ,
          CGk: !0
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        Camel: {
          modelScale: ck,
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        "Cave Golem": xk,
        "Draugr Zombie": {
          ...Jk,
          defaultPose: "zombie"
        },
        "Draugr Skeleton": Jk,
        "Frost Golem": xk,
        "Frost Zombie": {
          ...Jk,
          defaultPose: "zombie"
        },
        "Frost Skeleton": Jk,
        "Draugr Knight": {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: 2.8
          },
          eyeHeight: 1.9,
          rideHeight: 1.8,
          ZJ: .5,
          CGk: !1
        },
        Wolf: dk,
        Bear: Zk,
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
          ZJ: .5,
          CGk: !1
        },
        Stag: jk,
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
          ZJ: .5,
          CGk: !1
        },
        Gorilla: Mk,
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
          ZJ: .5,
          CGk: !1
        },
        "Draugr Huntress": Jk,
        "Magma Golem": xk,
        "Spirit Golem": xk,
        "Spirit Wolf": dk,
        "Spirit Bear": Zk,
        "Spirit Stag": jk,
        "Spirit Gorilla": Mk,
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        NPC: {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        "Bobino Musculino": {
          physicsBodyDimensions: {
            width: Qk.f.de,
            height: Qk.f.Ze
          },
          hitBoxDimensions: {
            width: Qk.f.de + .4,
            height: Qk.f.Ze + .6
          },
          eyeHeight: Qk.f.Ze * Qk.f.playerEyeToHeightRatio,
          rideHeight: Qk.f.Ze - .1,
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        Zombie: {
          ...Jk,
          defaultPose: "zombie"
        },
        Skeleton: Jk,
        Mummy: {
          ...Jk,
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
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
          ZJ: .5,
          CGk: !1
        },
        "Iron Guardian": Hk,
        "Gold Guardian": Hk,
        "Diamond Guardian": Hk,
        "Moonstone Guardian": Hk,
        "Iron Goofy Golem": Hk,
        "Gold Goofy Golem": Hk,
        "Diamond Goofy Golem": Hk,
        "Moonstone Goofy Golem": Hk,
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
          ZJ: .5,
          CGk: !1
        }
      };

    function ek(kk) {
      return nk[kk]
    }
  },
  9903: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Qk
    });
    const Qk = {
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
for (const kk in modules) Object.freeze(modules[kk]);